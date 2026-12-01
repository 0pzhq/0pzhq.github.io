import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {getEventListeners} from 'node:events';
const root=path.resolve(process.argv[2]??'work/client078');
const out=path.resolve(process.argv[3]??'evidence/geoip/geoip-contract-results.json');
const {createGeoIpService,geoIpContractReady,validGeoIpResult,GeoIpError,OZ_GEOIP_053_CONTRACT}=await import(pathToFileURL(path.join(root,'app/assets/geoip-mqtt.js')));
const {GeoIpBootstrap,normalizeGeoIp,GEOIP_WAIT_WINDOWS_MS}=await import(pathToFileURL(path.join(root,'app/assets/geoip-bootstrap.js')));
const checks=[];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function eventually(fn,ms=1000){const until=Date.now()+ms;while(!fn()&&Date.now()<until)await sleep(1);assert.ok(fn(),'condition did not settle');}
async function test(name,fn){try{await fn();checks.push({name,result:'PASS'});}catch(error){checks.push({name,result:'FAIL',error:error.stack});}}
const alphabet='0123456789bcdefghjkmnpqrstuvwxyz';
function bounds(hash){let a=[-90,90],b=[-180,180],even=true;for(const ch of hash){const v=alphabet.indexOf(ch);if(v<0)throw Error('bad hash');for(let k=4;k>=0;k--){const r=even?b:a;r[(v>>k)&1?0:1]=(r[0]+r[1])/2;even=!even;}}return{south:a[0],north:a[1],west:b[0],east:b[1]};}
const box=bounds('sv8wp'),lat=(box.south+box.north)/2,lon=(box.west+box.east)/2;
const internal={source:'geoip',resolutionSource:'GEO-IP',pinUsable:true,geohash:'sv8wp',latitude:lat,longitude:lon,country:'Israel',countryCode:'IL',city:'Synthetic locality',accuracyKm:null,gridRadiusKm:3,resolvedAt:new Date().toISOString(),provider:'DB-IP',attribution:'IP Geolocation by DB-IP',attributionUrl:'https://db-ip.com/',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',regions:[{code:'M',name:'Synthetic region'}]};
function result(id,overrides={}){
  const body={v:'oz-geoip-1',kind:'OZ_GEOIP_RESULT',id,ok:true,error:null,ip_source:'connection',retry_after_seconds:null,source:'GEO-IP',resolved_at:new Date().toISOString(),
    country_code:'IL',country_name:'Israel',region_code:null,region:null,regions:null,city:'Synthetic locality',continent_code:null,continent_name:null,time_zone:null,
    latitude:lat,longitude:lon,geohash:'sv8wp',accuracy_radius_km:null,coordinate_representation:'geohash_cell_center',grid_radius_km:3,pin_usable:true,
    database_version:'OZ-SYNTHETIC-City:20261130T000000Z',database_built_at:'2026-11-30T00:00:00Z',provider:null,attribution:null,attribution_url:null,license_url:null,...overrides};
  if(body.error!==null){body.ok=false;body.latitude=null;body.longitude=null;body.geohash=null;body.coordinate_representation=null;body.grid_radius_km=null;body.pin_usable=false;}
  return body;
}
class Transport extends EventTarget{
  constructor(state='CONNECTED'){super();this.rows=[{id:'test',state,lastConnection:1000,subscriptions:[]}];this.published=[];this.subscribed=[];this.releases=0;this.listeners=new Map();this.autoAck=true;}
  addEventListener(type,fn,opts){super.addEventListener(type,fn,opts);const set=this.listeners.get(type)??new Set();set.add(fn);this.listeners.set(type,set);}
  removeEventListener(type,fn,opts){super.removeEventListener(type,fn,opts);this.listeners.get(type)?.delete(fn);}
  status(){return this.rows;}
  signalStatus(){this.dispatchEvent(new Event('status'));}
  state(value,epoch){this.rows[0].state=value;if(epoch!==undefined)this.rows[0].lastConnection=epoch;this.signalStatus();}
  acknowledge(){for(const row of this.rows)for(const sub of row.subscriptions)sub.status='acknowledged';this.signalStatus();}
  subscribe(options){if(this.subscriptionError)throw Error('fixture subscribe rejected');this.subscribed.push(options);const row=this.rows.find(row=>row.id===options.servers[0]);const sub={topic:options.topic,owners:[options.owner],status:'pending'};row.subscriptions.push(sub);if(this.autoAck)queueMicrotask(()=>this.acknowledge());let released=false;return()=>{if(released)return;released=true;this.releases++;row.subscriptions=row.subscriptions.filter(s=>s!==sub);};}
  async publish(options){this.published.push(options);if(this.publicationError)throw Error('fixture publish rejected');await this.onPublish?.(options);return 'sent';}
  emit(body,extra={}){this.dispatchEvent(new CustomEvent('message',{detail:{server:'test',topic:'/oz/geoip/v1/reply',connection:this.rows[0].lastConnection,retain:false,payload:JSON.stringify(body),...extra}}));}
  reply(request,overrides={}){this.emit(result(JSON.parse(request.payload).id,overrides));}
  clean(){return this.rows.every(row=>row.subscriptions.length===0)&&[...this.listeners.values()].every(set=>set.size===0);}
}
class Pins extends EventTarget{
  constructor(){super();this.needed=true;this.created=[];}
  needsBootstrap(){return this.needed;}
  async bootstrapLocation(location){if(!this.needed||location.pinUsable!==true)return;const pin={id:'fixture-pin',location};this.created.push(pin);this.needed=false;this.dispatchEvent(new Event('change'));return pin;}
  manual(){this.needed=false;this.dispatchEvent(new Event('change'));}
}
function provider(value={ok:true,ip:'8.8.8.8'}){return{calls:0,forgotten:0,async discover(){this.calls++;return value;},forget(){this.forgotten++;}};}
function controller({service,transport=new Transport(),pins=new Pins(),pr=provider(),...options}={}){const value=new GeoIpBootstrap({pins,transport,bounds,encode:()=>{throw Error('053 must use supplied server cell');},provider:pr,service,random:()=>0.5,...options});return{value,pins,transport,pr};}
const contract={...OZ_GEOIP_053_CONTRACT,server:'test'};

await test('Actual 053 contract enabled by default; unknown, unverified, wildcard and alternate field protocols rejected',()=>{
  assert.ok(geoIpContractReady());assert.ok(createGeoIpService(new Transport()));assert.equal(createGeoIpService(new Transport(),null),null);
  for(const bad of [{verified:false},{version:'invented'},{id:'fixture'},{requestTopic:'/oz/geoip/#'},{responseTopic:'private/{requestId}'},{qos:1}])assert.equal(geoIpContractReady({...contract,...bad}),false);
});
await test('Complete and country-only authoritative response shapes are accepted',()=>{
  assert.ok(validGeoIpResult(result('id'),{requestId:'id'}));
  assert.ok(validGeoIpResult(result('id',{pin_usable:false,latitude:null,longitude:null,geohash:null,coordinate_representation:null,grid_radius_km:null}),{requestId:'id'}));
  assert.ok(validGeoIpResult(result('id',{error:'database_unavailable'}),{requestId:'id'}));
});
await test('Malformed, inconsistent and overprecise response shapes are rejected',()=>{
  for(const change of [{v:'wrong'},{kind:'other'},{id:'other'},{ok:'true'},{pin_usable:'true'},{source:'GPS'},{geohash:'sv8wpk'},{latitude:null},{longitude:181},{accuracy_radius_km:-1},{regions:[{name:1,code:null}]},{database_built_at:'bad'},{resolved_at:'not-an-RFC3339-timestamp'},{provider:'invented'},{error:'made-up'},{ok:false,error:null},{error:'rate_limited',retry_after_seconds:1}])assert.equal(validGeoIpResult(result('id',change),{requestId:'id',startedAt:Date.now()}),false,JSON.stringify(change));
  const absent=result('id');delete absent.country_name;assert.equal(validGeoIpResult(absent,{requestId:'id'}),false);
});
for(const [label,offset] of [['ahead',3600000],['behind',-3600000]])await test('Actual MQTT adapter accepts valid server timestamp when client clock is one hour '+label,async()=>{
  const originalNow=Date.now,serverAt=originalNow(),transport=new Transport();
  transport.onPublish=request=>transport.reply(request,{resolved_at:new Date(serverAt).toISOString(),database_built_at:new Date(serverAt-60000).toISOString()});
  Date.now=()=>serverAt+offset;
  try{
    const reply=await createGeoIpService(transport,contract).lookup({timeoutMs:200});
    assert.equal(Date.parse(reply.resolvedAt),serverAt);assert.equal(Date.parse(reply.databaseBuiltAt),serverAt-60000);assert.ok(transport.clean());
  }finally{Date.now=originalNow;}
});
await test('General incoming handler and exact owned SUBACK precede non-retained QoS-zero request',async()=>{
  const t=new Transport('UNAVAILABLE');t.autoAck=false;const pending=createGeoIpService(t,contract).lookup({ip:'8.8.8.8',timeoutMs:300});
  await sleep(2);assert.equal(t.subscribed.length,0);t.state('CONNECTED');await eventually(()=>t.subscribed.length===1);
  assert.equal(t.published.length,0);assert.equal(t.listeners.get('message').size,1);t.onPublish=request=>t.reply(request);t.acknowledge();
  const response=await pending;assert.equal(response.pinUsable,true);assert.equal(response.geohash,'sv8wp');assert.equal(response.accuracyKm,null);
  assert.equal(t.subscribed[0].topic,'/oz/geoip/v1/reply');assert.equal(t.published[0].topic,'/oz/geoip/v1/request');assert.equal(t.published[0].retain,false);assert.equal(t.published[0].qos,0);
  const request=JSON.parse(t.published[0].payload);assert.deepEqual(Object.keys(request),['v','id','ip']);assert.equal(request.v,'oz-geoip-1');assert.equal(request.ip,'8.8.8.8');assert.ok(t.clean());
});
await test('Retained/wrong connection/topic/broker/version/kind/ID and malformed replies are ignored',async()=>{
  const t=new Transport();t.onPublish=request=>{const id=JSON.parse(request.payload).id,body=result(id);
    for(const extra of [{retain:true},{server:'other'},{topic:'/wrong'},{connection:999},{payload:'{'},{payload:' '.repeat(20000)},{payload:JSON.stringify({...body,kind:'wrong'})},{payload:JSON.stringify({...body,v:'wrong'})},{payload:JSON.stringify({...body,id:'wrong'})},{payload:JSON.stringify({...body,pin_usable:'yes'})}])t.emit(body,extra);
    setTimeout(()=>t.reply(request),5);
  };const response=await createGeoIpService(t,contract).lookup({timeoutMs:200});assert.equal(response.country,'Israel');assert.ok(t.clean());
});
await test('Omitted public IP remains omitted in actual request JSON',async()=>{
  const t=new Transport();t.onPublish=request=>t.reply(request);await createGeoIpService(t,contract).lookup({timeoutMs:200});assert.equal(Object.hasOwn(JSON.parse(t.published[0].payload),'ip'),false);assert.ok(t.clean());
});
await test('Caller correlation ID is reused exactly; no installation identifier or replyTo is sent',async()=>{
  const t=new Transport();t.onPublish=request=>t.reply(request);const service=createGeoIpService(t,contract);
  for(let n=0;n<2;n++)await service.lookup({requestId:'same-unpredictable-sequence-id',timeoutMs:200});
  assert.deepEqual(t.published.map(row=>Object.keys(JSON.parse(row.payload))),[['v','id'],['v','id']]);assert.equal(new Set(t.published.map(row=>JSON.parse(row.payload).id)).size,1);assert.ok(t.clean());
});
await test('Wire error codes and rate hint are carried without leaking addresses',async()=>{
  const t=new Transport();t.onPublish=request=>t.reply(request,{error:'rate_limited',retry_after_seconds:10});
  await assert.rejects(createGeoIpService(t,contract).lookup({timeoutMs:200}),error=>error.code==='rate_limited'&&error.retryAfterMs===10000);assert.ok(t.clean());
});
await test('Offline, missing SUBACK and reply timeouts release all leases and listeners',async()=>{
  for(const mode of ['offline','suback','reply']){const t=new Transport(mode==='offline'?'UNAVAILABLE':'CONNECTED');t.autoAck=mode!=='suback';await assert.rejects(createGeoIpService(t,contract).lookup({timeoutMs:15}),error=>error.code==='timeout');assert.ok(t.clean(),mode);}
});
await test('Cancellation and connection changes clean up promptly',async()=>{
  for(const mode of ['cancel','disconnect','new epoch']){const t=new Transport(),abort=new AbortController(),pending=createGeoIpService(t,contract).lookup({signal:abort.signal,timeoutMs:200});await eventually(()=>t.published.length===1);
    if(mode==='cancel')abort.abort();else if(mode==='disconnect')t.state('UNAVAILABLE');else t.state('CONNECTED',2000);
    await assert.rejects(pending);assert.ok(t.clean(),mode);assert.equal(getEventListeners(abort.signal,'abort').length,0);}
});
await test('Subscribe/publish/server failures do not cause unhandled promise rejection',async()=>{
  const unhandled=[],listener=error=>unhandled.push(error);process.on('unhandledRejection',listener);
  try{for(const mode of ['subscribe','publish','server']){const t=new Transport();t.subscriptionError=mode==='subscribe';t.publicationError=mode==='publish';if(mode==='server')t.onPublish=request=>t.reply(request,{error:'address_not_found'});await assert.rejects(createGeoIpService(t,contract).lookup({timeoutMs:50}));assert.ok(t.clean(),mode);}await sleep(2);assert.equal(unhandled.length,0);}finally{process.removeListener('unhandledRejection',listener);}
});
await test('Metadata normalization preserves nullable accuracy, separate grid uncertainty and provider provenance',()=>{
  const value=normalizeGeoIp({...internal,regionCode:'M',region:'Synthetic region',continent:'Asia',continentCode:'AS',timeZone:'Asia/Jerusalem',databaseVersion:'DB-IP-City-Lite:20261130T000000Z',databaseBuiltAt:'2026-11-30T00:00:00Z',ip:'8.8.8.8'}, {bounds});
  assert.equal(value.accuracyKm,null);assert.equal(value.gridRadiusKm,3);assert.equal(value.provider,'DB-IP');assert.equal(value.attributionUrl,'https://db-ip.com/');assert.equal(value.regions[0].name,'Synthetic region');assert.ok(value.databaseBuiltAt>0);assert.equal(value.latitude,undefined);assert.equal(value.ip,undefined);assert.equal(value.geohash.length,5);assert.ok(Object.isFrozen(value));
});
await test('Normalizer rejects inconsistent coordinate/hash pairs and never fabricates a country-only Pin',()=>{
  assert.equal(normalizeGeoIp({...internal,latitude:0,longitude:0},{bounds}),null);assert.equal(normalizeGeoIp({...internal,geohash:'sv8wpk'},{bounds}),null);
  const coarse=normalizeGeoIp({pinUsable:false,country:'Israel',accuracyKm:null},{bounds});assert.equal(coarse.pinUsable,false);assert.equal(coarse.geohash,undefined);assert.equal(coarse.accuracyKm,null);
});
await test('Existing Pins skip provider and server operation',async()=>{
  const pins=new Pins();pins.manual();let calls=0;const {value,pr}=controller({pins,service:{lookup(){calls++;}}});await value.start();assert.equal(pr.calls,0);assert.equal(calls,0);assert.equal(value.snapshot.state,'preserved');value.stop();
});
await test('Explicit disabled/unavailable contract remains nonblocking and forgets provider result',async()=>{
  const {value,pins,pr}=controller({service:null});await value.start();assert.equal(value.snapshot.state,'contract-unavailable');assert.equal(pr.calls,0);assert.ok(pr.forgotten>=1);assert.equal(pins.created.length,0);value.stop();
});
await test('Provider discovers concurrently while offline; no MQTT operation attempted until connected',async()=>{
  let calls=0;const t=new Transport('UNAVAILABLE'),{value,pr}=controller({transport:t,service:{async lookup(){calls++;return internal;}}});await value.start();assert.equal(pr.calls,1);assert.equal(calls,0);assert.equal(value.snapshot.state,'awaiting-connection');t.state('CONNECTED',2000);await eventually(()=>value.snapshot.state==='ready');assert.equal(calls,1);value.stop();
});
await test('Supplied IP success creates once, repeated startup coalesces, address is forgotten',async()=>{
  const requests=[],{value,pins,pr}=controller({service:{async lookup(request){requests.push(request);return internal;}}});await Promise.all([value.start(),value.start()]);await value.start();assert.equal(requests.length,1);assert.equal(requests[0].ip,'8.8.8.8');assert.equal(pins.created.length,1);assert.equal(value.snapshot.state,'ready');assert.equal(pr.calls,1);assert.ok(pr.forgotten>=1);assert.ok(!JSON.stringify(value.snapshot).includes('8.8.8.8'));value.stop();
});
await test('Provider failure queries connection address with the same existing MQTT transport',async()=>{
  const requests=[],{value}=controller({pr:provider({ok:false}),service:{async lookup(request){requests.push(request);return internal;}}});await value.start();assert.equal(requests[0].ip,undefined);assert.equal(value.snapshot.state,'ready');value.stop();
});
await test('Transient failures use three bounded 2/4/8-second windows and one unpredictable sequence ID',async()=>{
  const requests=[],{value,pr}=controller({service:{async lookup(request){requests.push(request);throw new GeoIpError('timeout');}}});await value.start();assert.equal(requests.length,3);assert.deepEqual(requests.map(row=>row.timeoutMs),[2000,4000,8000]);assert.equal(new Set(requests.map(row=>row.requestId)).size,1);assert.match(requests[0].requestId,/^[A-Za-z0-9_-]{1,64}$/);assert.ok(requests.every(row=>row.ip==='8.8.8.8'));assert.equal(pr.calls,1);assert.equal(value.snapshot.state,'unresolved');value.stop();
});
await test('Independent jitter keeps each response window within the authoritative ±20 percent',async()=>{
  const values=[0,1,0.5],requests=[],{value}=controller({random:()=>values.shift(),service:{async lookup(request){requests.push(request);throw new GeoIpError('lookup_failed');}}});await value.start();assert.deepEqual(requests.map(row=>row.timeoutMs),[1600,4800,8000]);assert.deepEqual(GEOIP_WAIT_WINDOWS_MS,[2000,4000,8000]);value.stop();
});
await test('Invalid or non-public supplied address retries omitted with same correlation ID',async()=>{
  for(const code of ['invalid_address','non_public_address']){const requests=[],{value,pr}=controller({service:{async lookup(request){requests.push(request);if(requests.length===1)throw new GeoIpError(code);return internal;}}});await value.start();assert.deepEqual(requests.map(row=>row.ip),['8.8.8.8',undefined]);assert.equal(requests[0].requestId,requests[1].requestId);assert.equal(pr.calls,1);assert.equal(value.snapshot.state,'ready');value.stop();}
});
await test('Connection-address failure and permanent server/protocol errors stop the sequence',async()=>{
  for(const code of ['database_unavailable','address_not_found','location_unavailable','invalid_request','unsupported_version','retain_not_allowed','qos_not_allowed','non_public_address']){let calls=0;const {value}=controller({pr:provider({ok:false}),service:{async lookup(){calls++;throw new GeoIpError(code);}}});await value.start();assert.equal(calls,1,code);assert.equal(value.snapshot.error,code);value.stop();}
});
await test('Rate rejection honors at least ten seconds and nonnegative jitter within remaining budget',async()=>{
  const waits=[],requests=[],{value}=controller({sleep:async ms=>waits.push(ms),random:()=>0.5,service:{async lookup(request){requests.push(request);if(requests.length<3)throw new GeoIpError('rate_limited',10000);return internal;}}});await value.start();assert.deepEqual(waits,[11000,11000]);assert.equal(requests.length,3);assert.equal(new Set(requests.map(row=>row.requestId)).size,1);value.stop();
});
await test('Country-only result reaches PinCollection and its honest representative location becomes ready',async()=>{
  let calls=0;const pins=new Pins();let supplied;
  pins.bootstrapLocation=async location=>{supplied=location;pins.needed=false;pins.dispatchEvent(new Event('change'));return{pin:{id:'home'},location:{...location,pinUsable:true,geohash:'sv8',coordinateSource:'country-representative',countryFallback:true},complete:true,districtsComplete:true,created:4,repaired:1};};
  const {value}=controller({pins,service:{async lookup(){calls++;return{pinUsable:false,country:'Israel',countryCode:'il',accuracyKm:null,provider:'DB-IP',attribution:'IP Geolocation by DB-IP',attributionUrl:'https://db-ip.com/'};}}});
  await value.start();assert.equal(calls,1);assert.equal(supplied.pinUsable,false);assert.equal(supplied.countryCode,'IL');assert.equal(supplied.geohash,undefined);assert.equal(value.snapshot.state,'ready');assert.equal(value.snapshot.location.coordinateSource,'country-representative');assert.equal(value.snapshot.pinId,'home');assert.equal(value.snapshot.districtsComplete,true);assert.equal(value.snapshot.created,4);value.stop();
});
await test('Reconnect after unresolved bootstrap starts fresh sequence with no provider requery',async()=>{
  const requests=[],t=new Transport(),{value,pr}=controller({transport:t,service:{async lookup(request){requests.push(request);if(requests.length===1)throw new GeoIpError('database_unavailable');return internal;}}});await value.start();t.signalStatus();await sleep(2);assert.equal(requests.length,1);t.state('RECONNECTING');t.state('CONNECTED',2000);await eventually(()=>value.snapshot.state==='ready');assert.equal(requests.length,2);assert.notEqual(requests[0].requestId,requests[1].requestId);assert.equal(requests[1].ip,undefined);assert.equal(pr.calls,1);value.stop();
});
await test('Observed reconnect advances sequence even if lastConnection timestamp is retained',async()=>{
  const requests=[],transport=new Transport(),{value,pr}=controller({transport,service:{async lookup(request){requests.push(request);if(requests.length===1)throw new GeoIpError('database_unavailable');return internal;}}});
  await value.start();transport.state('RECONNECTING');transport.state('CONNECTED');await eventually(()=>value.snapshot.state==='ready');
  assert.equal(requests.length,2);assert.notEqual(requests[0].requestId,requests[1].requestId);assert.equal(pr.calls,1);assert.equal(requests[1].ip,undefined);value.stop();
});
await test('Successful ready snapshot retains Pin ID and metadata after sequence cleanup',async()=>{
  const {value,transport}=controller({service:{async lookup(){return internal;}}});await value.start();await sleep(1);
  assert.equal(value.snapshot.state,'ready');assert.equal(value.snapshot.pinId,'fixture-pin');assert.equal(value.snapshot.location.provider,'DB-IP');
  assert.equal(transport.listeners.get('status')?.size??0,0);value.stop();
});
await test('Reconnect after successful Pin does not start a new sequence',async()=>{
  let calls=0;const t=new Transport(),{value}=controller({transport:t,service:{async lookup(){calls++;return internal;}}});await value.start();t.state('RECONNECTING');t.state('CONNECTED',2000);await sleep(2);assert.equal(calls,1);value.stop();
});
await test('Manual Pin during retry backoff cancels the remaining operation',async()=>{
  const pins=new Pins();let calls=0;const {value}=controller({pins,sleep:async()=>pins.manual(),service:{async lookup(){calls++;throw new GeoIpError('rate_limited',10000);}}});await value.start();assert.equal(calls,1);assert.equal(value.snapshot.state,'preserved');assert.equal(pins.created.length,0);value.stop();
});
await test('Stopping bootstrap aborts inflight request and releases the provider address',async()=>{
  let signal;const {value,pr}=controller({service:{lookup(request){signal=request.signal;return new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}));}}});const done=value.start();await eventually(()=>!!signal);value.stop();await done;assert.ok(signal.aborted);assert.equal(value.snapshot.state,'cancelled');assert.ok(pr.forgotten>=1);
});
await test('Actual service and bootstrap integrate with a complete synthetic 053 response',async()=>{
  const transport=new Transport();transport.onPublish=request=>transport.reply(request,{provider:'DB-IP',attribution:'IP Geolocation by DB-IP',attribution_url:'https://db-ip.com/',license_url:'https://creativecommons.org/licenses/by/4.0/',regions:[{code:'M',name:'Synthetic region'}]});
  const {value,pins}=controller({transport});await value.start();assert.equal(value.snapshot.state,'ready');assert.equal(pins.created[0].location.provider,'DB-IP');assert.equal(pins.created[0].location.regions[0].code,'M');assert.equal(pins.created[0].location.accuracyKm,null);value.stop();assert.ok(transport.clean());
});

await test('Missing supplied address or incomplete lookup falls back to observed address within the same connection and budget',async()=>{
  for(const code of ['address_not_found','location_unavailable','lookup_failed']){
    const requests=[],{value}=controller({service:{async lookup(request){requests.push(request);if(requests.length===1)throw new GeoIpError(code);return internal;}}});
    await value.start();assert.deepEqual(requests.map(row=>row.ip),['8.8.8.8',undefined]);assert.equal(requests[0].requestId,requests[1].requestId);assert.equal(requests[0].connection,requests[1].connection);assert.equal(value.snapshot.state,'ready');value.stop();
  }
});
await test('Countryless result can repair from the observed connection instead of remaining stuck',async()=>{
  const requests=[],pins=new Pins();pins.bootstrapLocation=async location=>{if(!location.countryCode)return{location,complete:false};pins.needed=false;return{pin:{id:'home'},location,complete:true,districtsComplete:true};};
  const {value}=controller({pins,service:{async lookup(request){requests.push(request);return requests.length===1?{pinUsable:false,city:'Unknown test locality'}:internal;}}});
  await value.start();assert.deepEqual(requests.map(row=>row.ip),['8.8.8.8',undefined]);assert.equal(value.snapshot.state,'ready');assert.equal(value.snapshot.location.countryCode,'IL');value.stop();
});
await test('Pin persistence failure is visible; network success never pretends saved Pins exist',async()=>{
  let calls=0;const pins=new Pins();pins.bootstrapLocation=async()=>{throw Error('quota test');};
  const {value}=controller({pins,service:{async lookup(){calls++;return internal;}}});await value.start();
  assert.equal(calls,1);assert.equal(value.snapshot.state,'unresolved');assert.equal(value.snapshot.error,'pin_persistence_failed');assert.equal(value.snapshot.location.countryCode,'IL');assert.equal(pins.needsBootstrap(),true);value.stop();
});
await test('Incomplete country anchor remains unresolved, bounded and manually retryable',async()=>{
  const requests=[],pins=new Pins();pins.bootstrapLocation=async location=>({location,complete:false,districtsComplete:false});
  const {value,transport,pr}=controller({pins,service:{async lookup(request){requests.push(request);return{pinUsable:false,countryCode:'XX',country:'Unknown test country'};}}});
  await value.start();assert.equal(requests.length,2);assert.equal(value.snapshot.state,'unresolved');assert.equal(value.snapshot.error,'pin_location_unavailable');transport.signalStatus();await sleep(2);assert.equal(requests.length,2);
  value.requestLocation({retry:true});await eventually(()=>requests.length===3&&!value.running);assert.equal(value.snapshot.state,'unresolved');assert.equal(pr.calls,1);assert.equal(requests[2].ip,undefined);value.stop();
});
await test('Explicit retry after exhaustion starts one fresh sequence without requerying the IP echo',async()=>{
  let succeeds=false;const requests=[],{value,pr}=controller({service:{async lookup(request){requests.push(request);if(!succeeds)throw new GeoIpError('database_unavailable');return internal;}}});
  await value.start();assert.equal(value.snapshot.state,'unresolved');succeeds=true;value.requestLocation({retry:true});await eventually(()=>value.snapshot.state==='ready');
  assert.equal(requests.length,2);assert.notEqual(requests[0].requestId,requests[1].requestId);assert.equal(requests[1].ip,undefined);assert.equal(pr.calls,1);value.stop();
});
await test('Stopped bootstrap cannot commit a late response from a non-cooperative transport',async()=>{
  let resolve;const {value,pins}=controller({service:{lookup(){return new Promise(done=>resolve=done);}}});const done=value.start();await eventually(()=>!!resolve);value.stop();resolve(internal);await done;
  assert.equal(value.snapshot.state,'cancelled');assert.equal(pins.created.length,0);
});
await test('Public IP failure reason is bounded metadata and never copied as arbitrary diagnostic text',async()=>{
  const {value}=controller({pr:provider({ok:false,reason:'address 8.8.8.8 failed'}),service:{async lookup(){return internal;}}});await value.start();assert.equal(value.snapshot.publicIpStatus,'unavailable');assert.ok(!JSON.stringify(value.snapshot).includes('8.8.8.8'));value.stop();
});
await test('Delayed SUBACK keeps the reply lease alive throughout the complete response window',async()=>{
  const transport=new Transport();transport.autoAck=false;const original=transport.subscribe.bind(transport);
  transport.subscribe=options=>{const release=original(options);const timer=setTimeout(release,options.expires-Date.now());return()=>{clearTimeout(timer);release();};};
  transport.onPublish=request=>setTimeout(()=>{if(transport.rows[0].subscriptions.length)transport.reply(request);},50);
  const response=createGeoIpService(transport,contract).lookup({timeoutMs:75});await eventually(()=>transport.subscribed.length===1);await sleep(40);transport.acknowledge();
  assert.equal((await response).countryCode,'IL');assert.ok(transport.clean());
});
const sourceHashes={};for(const file of ['geoip-mqtt.js','geoip-bootstrap.js','public-ip.js'])sourceHashes[file]=createHash('sha256').update(await fs.readFile(path.join(root,'app/assets',file))).digest('hex');
const report={suite:'OZ-CLIENT-078 Geo-IP controller and authoritative OZ-SERVER-053 MQTT contract',at:new Date().toISOString(),sourceRoot:root,sourceHashes,result:checks.every(row=>row.result==='PASS')?'PASS':'FAIL',checks,
  contract:'GEOIP-PROTOCOL-053.md / oz-geoip-1',actualContract:true,syntheticResponses:true,realServer:false,liveGeoIpIntegration:false,actualPublicIpRecorded:false};
await fs.writeFile(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({result:report.result,checks:checks.length,failed:checks.filter(row=>row.result==='FAIL')}));process.exitCode=report.result==='PASS'?0:1;
