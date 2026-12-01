import {createBootstrapIpDiscovery,validatePublicIp} from './public-ip.js';
import {resolveCountryCode} from './country-anchors-078.js';
import {createGeoIpService,GeoIpError} from './geoip-mqtt.js';

const text=value=>typeof value==='string'&&value.trim()&&value.length<=2048?value.trim():undefined;
const connected=row=>['CONNECTED','RESTORING','READY'].includes(row?.state);
const timestamp=value=>typeof value==='string'?Date.parse(value):value;
const retryable=new Set(['timeout','lookup_failed','rate_limited','transport_error']);
const connectionFallback=new Set(['invalid_address','non_public_address','address_not_found','location_unavailable','lookup_failed']);
const publicIpFailures=new Set(['disabled','invalid-provider','unavailable','timeout','http-error','invalid-response','invalid-address','discarded']);
export const GEOIP_WAIT_WINDOWS_MS=Object.freeze([2000,4000,8000]);
function provenanceUrl(value){
  try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:undefined;}catch{return;}
}
// Internal form of the authoritative 053 response. Raw IP is never included.
export function normalizeGeoIp(input,{encode,bounds}){
  if(!input||typeof input!=='object'||input.pinUsable!==true&&input.pinUsable!==false)return null;
  const result={source:'geoip',approximate:true,pinUsable:input.pinUsable,resolutionSource:'GEO-IP'};
  for(const key of ['country','countryCode','region','regionCode','city','continent','continentCode','timeZone','provider','databaseVersion','attribution']){
    const value=text(input[key]);if(value)result[key]=value;
  }
  if(result.countryCode){
    const code=result.countryCode.toUpperCase();
    if(/^[A-Z]{2}$/.test(code))result.countryCode=code;else delete result.countryCode;
  }
  for(const key of ['accuracyKm','gridRadiusKm']){
    if(input[key]===null)result[key]=null;
    else if(Number.isFinite(input[key])&&input[key]>=0)result[key]=input[key];
  }
  for(const key of ['resolvedAt','databaseBuiltAt']){
    const value=timestamp(input[key]);
    // Preserve server provenance even when the local wall clock is skewed.
    if(Number.isFinite(value)&&value>0)result[key]=value;
  }
  for(const key of ['attributionUrl','licenseUrl']){const value=provenanceUrl(input[key]);if(value)result[key]=value;}
  if(['client','connection'].includes(input.ipSource))result.ipSource=input.ipSource;
  if(Array.isArray(input.regions))result.regions=Object.freeze(input.regions.slice(0,32).map(region=>Object.freeze({code:text(region?.code)??null,name:text(region?.name)??null})));
  if(input.pinUsable){
    const hash=typeof input.geohash==='string'?input.geohash.toLowerCase():'';
    if(!/^[0-9bcdefghjkmnpqrstuvwxyz]{1,5}$/.test(hash)||!Number.isFinite(input.latitude)||Math.abs(input.latitude)>90||!Number.isFinite(input.longitude)||Math.abs(input.longitude)>180)return null;
    try{
      const box=bounds(hash);
      if(![box.south,box.north,box.west,box.east].every(Number.isFinite)||
          input.latitude<box.south||input.latitude>box.north||input.longitude<box.west||input.longitude>box.east)return null;
      result.geohash=hash;result.coordinateSource='server-geohash-cell';result.coordinateRepresentation='geohash_cell_center';
    }catch{return null;}
  }
  return result.geohash||result.country||result.countryCode||result.region||result.city?Object.freeze(result):null;
}
function pause(ms,signal){
  return new Promise((resolve,reject)=>{
    const cancel=()=>{clearTimeout(timer);signal.removeEventListener('abort',cancel);reject(signal.reason??new GeoIpError('cancelled'));};
    const timer=setTimeout(()=>{signal.removeEventListener('abort',cancel);resolve();},ms);
    signal.addEventListener('abort',cancel,{once:true});if(signal.aborted)cancel();
  });
}
export class GeoIpBootstrap extends EventTarget {
  constructor({pins,transport,encode,bounds,config={},provider,service,sleep=pause,random=Math.random,now=Date.now}){
    super();Object.assign(this,{pins,transport,encode,bounds,config,sleep,random,now});
    this.providerFactory=()=>createBootstrapIpDiscovery(config.publicIp);
    this.provider=provider??this.providerFactory();this.ownsProvider=!provider;
    this.service=service===undefined?(config.geoip?.enabled===false?null:createGeoIpService(transport,config.geoip?.contract)):service;
    this.snapshot=Object.freeze({state:'idle',attempts:0});this.connectionStates=new Map();this.sequences=new Map();
  }
  set(state,extra={}){this.snapshot=Object.freeze({state,attempts:this.snapshot.attempts,...(this.publicIpStatus?{publicIpStatus:this.publicIpStatus}:{}),...extra});this.dispatchEvent(new Event('change'));}
  jitter(){return Math.max(0,Math.min(1,Number(this.random())||0));}
  needsLocation(){return !!this.requested || !!this.countryCheckPending || this.pins.needsBootstrap();}
  start(){
    if(this.started)return this.started;
    this.active=true;this.countryCheckPending=this.pins.needsCountryCheck?.()===true;
    this.onStatus=()=>{this.refreshConnections();void this.maybeRun();};
    this.onPins=()=>{if(!this.applying&&!this.needsLocation()){
      this.cancel?.abort(new GeoIpError('preserved'));
      this.provider.forget();this.address=null;
      if(!this.running&&!this.initializing){if(!this.snapshot.location)this.set('preserved',{location:this.pins.appliedLocation?.(),countryCode:resolveCountryCode(this.pins.appliedLocation?.())});this.detach();}
    }};
    this.attach();
    return this.started=this.initialize();
  }
  attach(){
    this.transport.addEventListener('status',this.onStatus);this.pins.addEventListener?.('change',this.onPins);
    this.refreshConnections();
  }
  requestLocation({retry=false}={}){
    if(!retry&&this.snapshot.state==='ready'&&this.snapshot.location?.pinUsable&&!this.pins.needsBootstrap())return this.snapshot.location;
    this.requested=true;
    if(!this.started){void this.start();return;}
    if(!this.active)return;
    this.attach();
    if(this.initializing||this.running)return;
    // An explicit request may retry a previously exhausted sequence once;
    // an owned provider is recreated only for a deliberate retry.
    if(retry||['unresolved','coarse-context','contract-unavailable'].includes(this.snapshot.state)){
      this.sequences.clear();
      if(this.ownsProvider){this.provider.forget();this.provider=this.providerFactory();this.providerComplete=false;this.address=null;}
    }
    void this.initialize();
  }
  async initialize(){
    if(!this.needsLocation()){if(!this.snapshot.location)this.set('preserved',{location:this.pins.appliedLocation?.(),countryCode:resolveCountryCode(this.pins.appliedLocation?.())});this.detach();return;}
    if(!this.service){this.publicIpStatus='not-requested';this.provider.forget();this.address=null;this.set('contract-unavailable',{error:this.config.geoip?.enabled===false?'disabled':'invalid_contract'});this.detach();return;}
    if(this.providerComplete)return this.maybeRun();
    if(this.initializing)return this.initializing;
    this.set('locating');
    this.initializing=(async()=>{
      try{this.address=await this.provider.discover();}catch{this.address={ok:false};}
      const address=this.address?.ok?validatePublicIp(this.address.ip):null;
      this.publicIpStatus=address?'available':publicIpFailures.has(this.address?.reason)?this.address.reason:'unavailable';
      this.address=address?{ok:true,ip:address.ip,countryCode:this.address?.provider==='host-trace'?resolveCountryCode(this.address):null}:{ok:false};
      this.providerComplete=true;
      if(!this.active){this.provider.forget();this.address=null;return;}
      return this.maybeRun();
    })();
    try{return await this.initializing;}finally{this.initializing=null;}
  }
  detach(){this.transport.removeEventListener('status',this.onStatus);this.pins.removeEventListener?.('change',this.onPins);}
  stop(){this.active=false;this.cancel?.abort(new GeoIpError('cancelled'));this.detach();this.provider.forget();this.address=null;this.set('cancelled');}
  refreshConnections(){
    const rows=this.transport.status(),seen=new Set();
    for(const row of rows){
      seen.add(row.id);const old=this.connectionStates.get(row.id)??{epoch:0,connected:false};
      const live=connected(row),epoch=old.epoch+(live&&!old.connected?1:0);
      this.connectionStates.set(row.id,{...row,connected:live,epoch,key:row.id+':'+(row.lastConnection??'socket')+':'+epoch});
    }
    for(const [id,row] of this.connectionStates)if(!seen.has(id))this.connectionStates.set(id,{...row,connected:false});
    if(this.runningConnection&&(!this.connectionStates.get(this.runningConnection.id)?.connected||
        this.connectionStates.get(this.runningConnection.id)?.key!==this.runningConnection.key))
      this.cancel?.abort(new GeoIpError('connection_changed'));
  }
  async maybeRun(){
    if(!this.active||!this.providerComplete||!this.service)return;
    if(!this.needsLocation()){this.cancel?.abort(new GeoIpError('preserved'));if(!this.snapshot.location)this.set('preserved',{location:this.pins.appliedLocation?.(),countryCode:resolveCountryCode(this.pins.appliedLocation?.())});this.detach();this.provider.forget();this.address=null;return;}
    if(this.running)return this.running;
    const connection=[...this.connectionStates.values()].find(row=>row.connected&&(!this.service.serverId||row.id===this.service.serverId)&&this.sequences.get(row.id)!==row.key);
    if(!connection){if(![...this.connectionStates.values()].some(row=>row.connected&&(!this.service.serverId||row.id===this.service.serverId)))this.set('awaiting-connection');return;}
    this.sequences.set(connection.id,connection.key);this.runningConnection=connection;
    this.running=this.runSequence(connection).finally(()=>{
      this.running=null;this.runningConnection=null;
      if(this.active)void this.maybeRun();
    });
    return this.running;
  }
  // A hosting-edge country estimate describes HTTP egress, not verified physical
  // location. Send its exact IP to MQTT; never borrow city coordinates from a
  // different country or from a connection-address reply on a different path.
  classify(location, address, traceCountry) {
    const serverCountry=resolveCountryCode(location);
    if(traceCountry){
      if(address && location?.ipSource==='client' && serverCountry===traceCountry)
        return {...location,countryEvidence:'host-trace',reportedCountryCode:serverCountry,countryConflict:false};
      return {source:'geoip',approximate:true,pinUsable:false,countryCode:traceCountry,countryEvidence:'host-trace',
        reportedCountryCode:serverCountry??undefined,countryConflict:!!serverCountry&&serverCountry!==traceCountry,
        resolutionSource:'HOST-COUNTRY',provider:'Cloudflare',resolvedAt:this.now()};
    }
    return location?{...location,countryEvidence:address&&location.ipSource==='client'?'server-client':'server-connection'}:null;
  }
  async applyLocation(location,attempt){
    // Country-only replies deliberately reach Pins. That layer supplies a
    // labelled country representative when the server has no usable city cell,
    // and arbitrates existing/manual Pins and the four persistent district slots.
    this.applying=true;
    let outcome;
    try{outcome=await this.pins.bootstrapLocation(location);}
    catch{throw new GeoIpError('pin_persistence_failed');}
    finally{this.applying=false;}
    if(!this.active)return false;
    const effective=outcome?.location??location;
    const complete=outcome?.complete??!this.pins.needsBootstrap();
    const pin=outcome?.pin??(outcome?.id?outcome:undefined);
    if(!complete)return {location:effective,complete:false};
    this.requested=false;this.countryCheckPending=false;
    this.set('ready',{attempts:attempt,location:effective,observedCountryCode:resolveCountryCode(location),countryCode:outcome?.countryCode??resolveCountryCode(effective),countryConflict:effective?.countryConflict===true,provisional:effective?.countryEvidence!=='host-trace'||effective?.countryConflict===true,complete:true,
      ...(pin?{pinId:pin.id}:{}),...(outcome?.districtsComplete!==undefined?{districtsComplete:outcome.districtsComplete}:{}),
      ...(outcome?.created!==undefined?{created:outcome.created}:{}),...(outcome?.repaired!==undefined?{repaired:outcome.repaired}:{})});
    return {location:effective,complete:true};
  }
  async runSequence(connection){
    const cancel=new AbortController();this.cancel=cancel;
    const traceCountry=this.address?.countryCode;
    let address=this.address?.ok?this.address.ip:undefined;
    const maximum=Math.max(1,Math.min(3,Math.floor(Number(this.config.geoip?.maxAttempts)||3)));
    let lastLocation;
    try{
      for(let attempt=1;attempt<=maximum&&!cancel.signal.aborted;attempt++){
        if(!this.needsLocation()){this.set('preserved');return;}
        if(!this.connectionStates.get(connection.id)?.connected||this.connectionStates.get(connection.id)?.key!==connection.key){this.set('awaiting-connection');return;}
        const timeoutMs=Math.round(GEOIP_WAIT_WINDOWS_MS[attempt-1]*(0.8+this.jitter()*0.4));
        this.set('querying',{attempts:attempt,ipAvailable:!!address});
        try{
          const reply=await this.service.lookup({ip:address,requestId:crypto.randomUUID(),startedAt:this.now(),serverId:connection.id,connection:connection.lastConnection,signal:cancel.signal,timeoutMs});
          // A non-cooperative transport must not apply a reply after cancellation.
          if(cancel.signal.aborted||!this.active)break;
          const location=this.classify(normalizeGeoIp(reply,this),address,traceCountry);
          if(location){
            lastLocation=location;
            const outcome=await this.applyLocation(location,attempt);
            if(!this.active)return;
            if(outcome?.complete)return;
            lastLocation=outcome?.location??location;
          }
          // The public echo and MQTT can use different egress/IP families.
          // A missing/insufficient lookup gets one connection-address route,
          // inside the existing three-attempt budget and existing connection.
          if(address&&attempt<maximum){address=undefined;continue;}
          this.requested=false;
          this.set('unresolved',{attempts:attempt,error:!location?'invalid_location':!location.country&&!location.countryCode?'country_unavailable':'pin_location_unavailable',...(lastLocation?{location:lastLocation}:{})});return;
        }catch(error){
          if(cancel.signal.aborted)break;
          const code=error?.code??'transport_error';
          const suppliedFallback=!!address&&(connectionFallback.has(code)||code==='timeout');
          if(code==='connection_changed'){this.set('awaiting-connection',{attempts:attempt});return;}
          if(attempt===maximum||!suppliedFallback&&!retryable.has(code)){
            if(traceCountry&&code!=='pin_persistence_failed'){const fallback=this.classify(null,undefined,traceCountry);const outcome=await this.applyLocation(fallback,attempt);if(outcome?.complete)return;}
            this.set('unresolved',{attempts:attempt,error:code,...(lastLocation?{location:lastLocation}:{})});return;}
          if(suppliedFallback)address=undefined;
          if(code==='rate_limited'){
            const minimum=Math.max(10000,Number(error.retryAfterMs)||10000);
            this.set('rate-limited',{attempts:attempt});await this.sleep(Math.ceil(minimum*(1+this.jitter()*0.2)),cancel.signal);
          }
        }
      }
      this.set(!this.active?'cancelled':!this.needsLocation()?'preserved':'awaiting-connection');
    }catch(error){
      this.set(!this.active?'cancelled':!this.needsLocation()?'preserved':error?.code==='connection_changed'?'awaiting-connection':'unresolved',{error:error?.code??'transport_error',...(lastLocation?{location:lastLocation}:{})});
    }finally{
      this.provider.forget();this.address=null;address=undefined;
      if(this.cancel===cancel)this.cancel=null;
    }
  }
}

/* OZ resource 079 */
