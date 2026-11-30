import {createPublicIpDiscovery} from './public-ip.js';
import {createGeoIpService,GeoIpError} from './geoip-mqtt.js';

const text=value=>typeof value==='string'&&value.trim()&&value.length<=2048?value.trim():undefined;
const connected=row=>['CONNECTED','RESTORING','READY'].includes(row?.state);
const timestamp=value=>typeof value==='string'?Date.parse(value):value;
const retryable=new Set(['timeout','lookup_failed','rate_limited','transport_error']);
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
    this.provider=provider??createPublicIpDiscovery(config.publicIp);
    this.service=service===undefined?(config.geoip?.enabled===false?null:createGeoIpService(transport,config.geoip?.contract)):service;
    this.snapshot=Object.freeze({state:'idle',attempts:0});this.connectionStates=new Map();this.sequences=new Map();
  }
  set(state,extra={}){this.snapshot=Object.freeze({state,attempts:this.snapshot.attempts,...extra});this.dispatchEvent(new Event('change'));}
  jitter(){return Math.max(0,Math.min(1,Number(this.random())||0));}
  needsLocation(){return !!this.requested || !!this.recoverAtStartup && this.pins.needsBootstrap();}
  start(){
    if(this.started)return this.started;
    this.active=true;
    this.recoverAtStartup=this.pins.needsBootstrap();
    this.onStatus=()=>{this.refreshConnections();void this.maybeRun();};
    this.onPins=()=>{if(!this.needsLocation()){
      this.cancel?.abort(new GeoIpError('preserved'));
      if(!this.running&&!this.initializing){if(!this.snapshot.location)this.set('preserved');this.detach();}
    }};
    this.attach();
    return this.started=this.initialize();
  }
  attach(){
    this.transport.addEventListener('status',this.onStatus);this.pins.addEventListener?.('change',this.onPins);
    this.refreshConnections();
  }
  requestLocation(){
    if(this.snapshot.location?.pinUsable)return this.snapshot.location;
    this.requested=true;
    if(!this.started){void this.start();return;}
    if(!this.active)return;
    this.attach();
    if(this.initializing||this.running)return;
    // An explicit Add Pin may retry a previously exhausted sequence once;
    // the once-only public-IP facility is never recreated.
    if(['unresolved','coarse-context'].includes(this.snapshot.state))this.sequences.clear();
    void this.initialize();
  }
  async initialize(){
    if(!this.needsLocation()){if(!this.snapshot.location)this.set('preserved');this.detach();return;}
    if(!this.service){this.set('contract-unavailable');this.detach();return;}
    if(this.providerComplete)return this.maybeRun();
    if(this.initializing)return this.initializing;
    this.set('locating');
    this.initializing=(async()=>{
      try{this.address=await this.provider.discover();}catch{this.address={ok:false};}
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
    if(this.runningConnection&&!this.connectionStates.get(this.runningConnection.id)?.connected||
        this.runningConnection&&this.connectionStates.get(this.runningConnection.id)?.key!==this.runningConnection.key)
      this.cancel?.abort(new GeoIpError('connection_changed'));
  }
  async maybeRun(){
    if(!this.active||!this.providerComplete||!this.service)return;
    if(!this.needsLocation()){this.cancel?.abort(new GeoIpError('preserved'));if(!this.snapshot.location)this.set('preserved');this.detach();this.provider.forget();this.address=null;return;}
    if(this.running)return this.running;
    const connection=[...this.connectionStates.values()].find(row=>row.connected&&(!this.service.serverId||row.id===this.service.serverId));
    if(!connection){this.set('awaiting-connection');return;}
    if(this.sequences.get(connection.id)===connection.key)return;
    this.sequences.set(connection.id,connection.key);this.runningConnection=connection;
    this.running=this.runSequence(connection).finally(()=>{
      this.running=null;this.runningConnection=null;
      if(this.active)void this.maybeRun();
    });
    return this.running;
  }
  async runSequence(connection){
    const cancel=new AbortController();this.cancel=cancel;
    const requestId=crypto.randomUUID(),startedAt=this.now();
    let address=this.address?.ok?this.address.ip:undefined;
    const maximum=Math.max(1,Math.min(3,Number(this.config.geoip?.maxAttempts)||3));
    try{
      for(let attempt=1;attempt<=maximum&&!cancel.signal.aborted;attempt++){
        if(!this.needsLocation()){this.set('preserved');return;}
        if(!this.connectionStates.get(connection.id)?.connected||this.connectionStates.get(connection.id)?.key!==connection.key){this.set('awaiting-connection');return;}
        const timeoutMs=Math.round(GEOIP_WAIT_WINDOWS_MS[attempt-1]*(0.8+this.jitter()*0.4));
        this.set('querying',{attempts:attempt,ipAvailable:!!address});
        try{
          const reply=await this.service.lookup({ip:address,requestId,startedAt,serverId:connection.id,connection:connection.lastConnection,signal:cancel.signal,timeoutMs});
          const location=normalizeGeoIp(reply,this);
          if(!location){this.set('unresolved',{attempts:attempt,error:'invalid_location'});return;}
          if(!location.pinUsable){this.requested=false;this.set('coarse-context',{attempts:attempt,location});return;}
          const pin=this.recoverAtStartup?await this.pins.bootstrapLocation(location):undefined;
          this.recoverAtStartup=false;this.requested=false;
          this.set('ready',{attempts:attempt,location,...(pin?{pinId:pin.id}:{})});return;
        }catch(error){
          if(cancel.signal.aborted)break;
          const code=error?.code??'transport_error';
          const suppliedFallback=!!address&&['invalid_address','non_public_address'].includes(code);
          if(code==='connection_changed'){this.set('awaiting-connection',{attempts:attempt});return;}
          if(attempt===maximum||!suppliedFallback&&!retryable.has(code)){this.set('unresolved',{attempts:attempt,error:code});return;}
          if(suppliedFallback)address=undefined;
          if(code==='rate_limited'){
            const minimum=Math.max(10000,Number(error.retryAfterMs)||10000);
            this.set('rate-limited',{attempts:attempt});await this.sleep(Math.ceil(minimum*(1+this.jitter()*0.2)),cancel.signal);
          }
        }
      }
      this.set(!this.active?'cancelled':!this.needsLocation()?'preserved':'awaiting-connection');
    }catch(error){
      this.set(!this.active?'cancelled':!this.needsLocation()?'preserved':error?.code==='connection_changed'?'awaiting-connection':'unresolved');
    }finally{
      this.provider.forget();this.address=null;address=undefined;
      if(this.cancel===cancel)this.cancel=null;
    }
  }
}

/* OZ resource 077 */
