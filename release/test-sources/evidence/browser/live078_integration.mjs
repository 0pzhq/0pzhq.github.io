import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import readline from 'node:readline';
import vm from 'node:vm';
import {createHash, webcrypto} from 'node:crypto';
import {setMaxListeners} from 'node:events';

const root = path.resolve(process.argv[2] || 'work/client078');
const version = process.argv[3] || '078';
const reference = version === '077';
const directory = path.dirname(new URL(import.meta.url).pathname);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const tests = [], providers = [], clients = [];
const locks = {tails:new Map(), request(name, callback) {const prior=this.tails.get(name)||Promise.resolve();const result=prior.catch(()=>{}).then(callback);this.tails.set(name,result.catch(()=>{}));return result;}};
const bus = new EventTarget(); setMaxListeners(0, bus);
const context = vm.createContext({console, EventTarget, Event, CustomEvent, AbortController, AbortSignal, TextEncoder, TextDecoder, Uint8Array, ArrayBuffer, URL, Response, crypto:webcrypto, setTimeout, clearTimeout, queueMicrotask, fetch, addEventListener:bus.addEventListener.bind(bus)});
const modules = new Map();
const loadedHashes = {};
async function moduleFor(file) {
  const absolute=path.resolve(file); if(modules.has(absolute)) return modules.get(absolute);
  if(absolute.endsWith('/_host/runtime.mjs')) {
    const m=new vm.SyntheticModule(['runtime','navigator'],function(){this.setExport('runtime',{});this.setExport('navigator',{locks});},{context,identifier:absolute});modules.set(absolute,m);return m;
  }
  const source=await fs.readFile(absolute,'utf8');loadedHashes[path.relative(root,absolute)]=createHash('sha256').update(source).digest('hex');
  const m=new vm.SourceTextModule(source,{context,identifier:absolute});modules.set(absolute,m);
  await m.link(specifier=>moduleFor(path.resolve(path.dirname(absolute),specifier)));return m;
}
async function load(file) {const m=await moduleFor(path.join(root,'app/assets',file));if(m.status!=='evaluated')await m.evaluate();return m.namespace;}
const {PinCollection}=await load('pins.js');
const {GeoIpBootstrap}=await load('geoip-bootstrap.js');
const {createGeoIpService}=await load('geoip-mqtt.js');
const {createPublicIpDiscovery}=await load('public-ip.js');
const configSource=await fs.readFile(path.join(root,'app/runtime-config.json'),'utf8');loadedHashes['app/runtime-config.json']=createHash('sha256').update(configSource).digest('hex');
const config=JSON.parse(configSource);
const index=await fs.readFile(path.join(root,'app/assets/index.js'),'utf8');
loadedHashes['app/assets/index.js']=createHash('sha256').update(index).digest('hex');
const geometrySource=index.slice(index.indexOf('const be = '),index.indexOf('\nconst et ='));
const geometryContext={Math,Number,RangeError};vm.runInNewContext(geometrySource+'\nthis.api={encode:Mt,bounds:Qe};',geometryContext);
const {encode,bounds}=geometryContext.api;
const codecSource=index.slice(index.indexOf('const be = '),index.indexOf('\nconst H = []'));
const constants=index.slice(index.indexOf('const ye = '),index.indexOf('\nfunction ne('));
const verify=index.slice(index.indexOf('async function ue('),index.indexOf('\nasync function Da('));
const codecContext={crypto:webcrypto,TextEncoder,TextDecoder,Uint8Array,ArrayBuffer,Date,Math,console};
vm.runInNewContext(codecSource+'\n'+constants+'\n'+verify+'\nthis.api={identity:Oa,topic:Ut,paths:$t,unsigned:La,sign:qa,decode:ka};',codecContext);
const codec=codecContext.api;
class Store {
  constructor(values=new Map()){this.values=values;}
  get length(){return this.values.size;}
  key(i){return [...this.values.keys()][i]??null;}
  getItem(k){return this.values.get(k)??null;}
  setItem(k,v){this.values.set(k,String(v));}
  removeItem(k){this.values.delete(k);}
}
class Area extends EventTarget {context(){return undefined;}}
async function collection(store=new Store()) {const pins=new PinCollection({store,area:new Area(),encode,bounds,paths:codec.paths,freshForMs:60000});await pins.init();return pins;}
class Bridge {
  constructor() {
    this.pending=new Map();this.transports=new Map();this.serial=0;this.stderr='';
    this.process=spawn('python3',[path.join(directory,'live078_bridge.py')],{stdio:['pipe','pipe','pipe']});
    this.ready=new Promise((resolve,reject)=>{this.resolveReady=resolve;this.rejectReady=reject;});
    this.process.stderr.on('data',data=>{this.stderr+=data.toString();});
    this.lines=readline.createInterface({input:this.process.stdout});
    this.lines.on('line',line=>{
      const message=JSON.parse(line);
      if(message.event==='ready'){this.info=message;this.resolveReady(message);}
      else if(message.reply){const task=this.pending.get(message.reply);if(task){this.pending.delete(message.reply);clearTimeout(task.timer);message.ok?task.resolve(message):task.reject(Error(message.error));}}
      else if(message.event==='message')this.transports.get(message.peer)?.incoming(message);
    });
    this.process.on('exit',code=>{this.rejectReady(Error('Production bridge ended '+code+' '+this.stderr.slice(-1200)));for(const task of this.pending.values()){clearTimeout(task.timer);task.reject(Error('Production bridge ended'));}});
  }
  command(op,peer,extra={}) {
    const command=++this.serial;
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{this.pending.delete(command);reject(Error('Bridge operation deadline: '+op));},22000);
      this.pending.set(command,{resolve,reject,timer});
      this.process.stdin.write(JSON.stringify({command,op,peer,...extra})+'\n');
    });
  }
  async close(){this.process.stdin.end(JSON.stringify({op:'shutdown'})+'\n');await new Promise(resolve=>this.process.once('exit',resolve));}
}
class Transport extends EventTarget {
  constructor(bridge,label){super();Object.assign(this,{bridge,label,messages:[],publications:[],topics:new Map()});bridge.transports.set(label,this);this.row={id:'oz001',state:'STOPPED',generation:1,lastConnection:0};}
  async connect(origin){await this.bridge.command('connect',this.label,{source:origin});this.row.state='READY';this.row.lastConnection=Date.now();this.dispatchEvent(new Event('status'));}
  status(){return [{...this.row,subscriptions:[...this.topics.values()].map(t=>({topic:t.topic,owners:[...t.owners],status:t.status,granted:t.granted}))}];}
  incoming(message){const event={server:'oz001',topic:message.topic,payload:new Uint8Array(Buffer.from(message.payload,'base64')),retain:message.retain,qos:message.qos,connection:this.row.lastConnection};this.messages.push(event);this.dispatchEvent(new CustomEvent('message',{detail:event}));}
  subscribe(options){
    let entry=this.topics.get(options.topic);
    if(!entry){entry={topic:options.topic,owners:new Set(),status:'pending'};this.topics.set(options.topic,entry);this.bridge.command('subscribe',this.label,{topic:options.topic}).then(result=>{if(this.topics.get(options.topic)===entry){entry.status=result.grants[0]===0?'acknowledged':'SUBACK rejected';entry.granted=result.grants[0];this.dispatchEvent(new Event('status'));}}).catch(()=>{entry.status='failed';this.dispatchEvent(new Event('status'));});}
    entry.owners.add(options.owner);this.dispatchEvent(new Event('status'));let released=false;
    const release=()=>{if(released)return;released=true;entry.owners.delete(options.owner);if(!entry.owners.size&&this.topics.get(options.topic)===entry){this.topics.delete(options.topic);this.bridge.command('unsubscribe',this.label,{topic:options.topic}).catch(()=>{});}this.dispatchEvent(new Event('status'));};
    options.signal?.addEventListener('abort',release,{once:true});return release;
  }
  async publish(options){assert.equal(options.qos,0);assert.equal(options.retain,false);this.publications.push({...options,payload:JSON.parse(options.payload)});await this.bridge.command('publish',this.label,{topic:options.topic,payload:options.payload,retain:false});return 'sent';}
  async ping(){assert.equal((await this.bridge.command('ping',this.label)).pingresp,true);}
  async close(){if(this.row.state==='STOPPED')return;await this.bridge.command('close',this.label);this.row.state='STOPPED';this.dispatchEvent(new Event('status'));}
}
async function test(name,fn){try{const detail=await fn();tests.push({name,result:'PASS',...detail});console.log((detail?.result??'PASS')+' '+name);}catch(error){tests.push({name,result:'FAIL',error:error.message});console.error('FAIL '+name+': '+error.message);}}
async function waitAck(t,topic){const until=Date.now()+5000;while(Date.now()<until){if(t.status()[0].subscriptions.some(s=>s.topic===topic&&s.status==='acknowledged'))return;await delay(5);}throw Error('SUBACK deadline');}
async function waitTerminal(geo){const deadline=Date.now()+25000;while(['idle','locating','awaiting-connection','querying','rate-limited'].includes(geo.snapshot.state)&&Date.now()<deadline)await delay(10);return geo.snapshot;}
function latestReply(t){for(const packet of [...t.messages].reverse()){if(packet.topic==='/oz/geoip/v1/reply')return JSON.parse(new TextDecoder().decode(packet.payload));}}
function controlledProvider(ip){let calls=0;return {discover:async()=>{calls++;return ip?{ok:true,ip}:{ok:false};},forget(){},get calls(){return calls;}};}
function liveProvider(live,t,origin){
  const evidence={origin,requests:0,status:null,cors_origin:null,request_privacy_options_verified:false};providers.push(evidence);
  const discovery=createPublicIpDiscovery(config.publicIp,{fetch:async(url,options)=>{
    evidence.requests++;assert.equal(options.method,'GET');assert.equal(options.credentials,'omit');assert.equal(options.referrer,'');assert.equal(options.redirect,'error');assert.equal(options.body,undefined);assert.equal(options.headers,undefined);evidence.request_privacy_options_verified=true;
    let response;try{response=await live.command('provider',t.label,{url,origin});}catch(error){evidence.failure_type=error.message;throw error;}
    evidence.status=response.status;evidence.cors_origin=response.cors_origin;
    if(response.cors_origin!=='*'&&response.cors_origin!==origin)throw Error('Provider response would fail browser CORS');
    return new Response(response.body,{status:response.status,headers:{'access-control-allow-origin':response.cors_origin}});
  }});
  return {discovery,evidence};
}
function pinSummary(pins){return pins.list().map(pin=>({id:pin.id==='home'?'home':'redacted-uuid',name:pin.name,enabled:pin.enabled,precision:pin.precision,resolved:!!pins.resolve(pin.id),countryCode:pin.location?.countryCode??null,districtIndex:pin.district?.index??null,countryFallback:pin.location?.countryFallback===true}));}
function checkFresh(pins){
  assert.equal(pins.list().length,reference?1:5);
  assert.equal(pins.enabled().length,reference?1:5);
  assert.equal(pins.resolve('home').precision,3);
  const cc=pins.get('home').location.countryCode;
  assert(/^[A-Z]{2}$/.test(cc));
  if(!reference){
    const districts=pins.list().filter(p=>p.id!=='home');assert.equal(districts.length,4);
    assert.deepEqual(Array.from(districts,p=>p.name).sort(),[1,2,3,4].map(i=>cc+'-'+i));
    assert(districts.every(p=>p.precision===3&&p.enabled&&pins.resolve(p.id)));
    assert.equal(new Set(districts.map(p=>pins.resolve(p.id).geohash)).size,4);
  }
}

const live=new Bridge();await live.ready;
const origins=['https://0pz.me','https://0pz.pages.dev','https://0pzhq.github.io'];
const transports=origins.map((origin,i)=>new Transport(live,'ORIGIN_'+i));
const omitted=new Transport(live,'CONNECTION_FALLBACK');
const existingTransport=new Transport(live,'EXISTING_PROFILE');
const fixtureTransports=[],fixtureBootstraps=[];
try {
  for(let i=0;i<origins.length;i++) await test('Fresh startup on '+origins[i]+' obtains country and resolves automatic Pins',async()=>{
    const transport=transports[i],origin=origins[i],pins=await collection();assert.equal(pins.enabled().length,0);
    const p=liveProvider(live,transport,origin);
    const geo=new GeoIpBootstrap({pins,transport,encode,bounds,config,provider:p.discovery});
    const states=[];geo.addEventListener('change',()=>states.push(geo.snapshot.state));
    const started=geo.start();await transport.connect(origin);await started;await waitTerminal(geo);
    assert.equal(geo.snapshot.state,'ready');checkFresh(pins);
    const request=transport.publications.find(p=>p.topic==='/oz/geoip/v1/request')?.payload;
    assert(request);if(request.ip)assert(!JSON.stringify([...pins.store.values]).includes(request.ip));
    assert.equal(p.evidence.requests,1);assert.equal(latestReply(transport).ip_source,request.ip?'client':'connection');await transport.ping();
    const result={pins,geo,provider:p,transport,origin};clients.push(result);
    return {origin,states,connack:0,mqtt_pingresp:true,ip_provider_available:!!request.ip,request_included_ip:!!request.ip,public_ip_family:request.ip?(request.ip.includes(':')?6:4):null,reply_ip_source:latestReply(transport).ip_source,country_code:geo.snapshot.location.countryCode,provider:geo.snapshot.location.provider,database_version:geo.snapshot.location.databaseVersion,pins:pinSummary(pins),reference_missing_four_districts:reference};
  });
  if(!reference){
    await test('Live public-IP availability and address inclusion are reported accurately',async()=>{
      assert.equal(clients.length,3);
      const included=clients.filter(c=>c.transport.publications.find(p=>p.topic==='/oz/geoip/v1/request').payload.ip).length;
      return {result:included?'PASS':'BLOCKED_PROVIDER',provider:'ipify',requests_per_startup:1,live_provider_successes:included,connection_fallbacks:3-included,raw_ip_persisted:false,...(included?{}:{reason:'Live provider unavailable during all three startup windows; server connection-address fallback validated separately'})};
    });
    await test('Each automatic grid subscribes through its maximum-range routes and two clients discover each other',async()=>{
      assert(clients.length>=2);
      const topic=await codec.topic('text','oz 078 qualification '+webcrypto.randomUUID());
      let pair;
      for(let i=0;i<clients.length&&!pair;i++)for(let j=i+1;j<clients.length&&!pair;j++)if(clients[i].pins.routes(topic.hash).some(route=>clients[j].pins.routes(topic.hash).includes(route)))pair=[clients[i],clients[j]];
      let locationInput='actual public-IP or connection-source Geo-IP for both independently bootstrapped clients';
      if(!pair){
        locationInput='controlled known public DNS IPv4 input 8.8.8.8; exact client bootstrap and production DB/MQTT, used because execution egress locations did not overlap';
        pair=[];
        for(let i=0;i<2;i++){
          const transport=new Transport(live,'SAME_AREA_FIXTURE_'+i);fixtureTransports.push(transport);
          const pins=await collection(),provider=controlledProvider('8.8.8.8'),geo=new GeoIpBootstrap({pins,transport,encode,bounds,config,provider});fixtureBootstraps.push(geo);
          const started=geo.start();await transport.connect(origins[i]);await started;await waitTerminal(geo);assert.equal(geo.snapshot.state,'ready');checkFresh(pins);
          pair.push({pins,geo,transport,origin:origins[i]});
        }
      }
      const [x,y]=pair;
      const routesX=x.pins.routes(topic.hash),routesY=y.pins.routes(topic.hash);
      assert.equal(routesX.length,4);assert.equal(routesY.length,4);
      const common=routesX.filter(r=>routesY.includes(r));assert(common.length>0,'Live provider locations have no common discovery grid');
      const route=common[0],cell=route.split('/')[3];assert.equal(cell.length,3);
      const releases=[...routesX.map(topic=>x.transport.subscribe({owner:'qualification078',topic,qos:0})),...routesY.map(topic=>y.transport.subscribe({owner:'qualification078',topic,qos:0}))];
      try{
        await Promise.all([...routesX.map(r=>waitAck(x.transport,r)),...routesY.map(r=>waitAck(y.transport,r))]);
        const [ia,ib]=await Promise.all([codec.identity(),codec.identity()]);assert.notEqual(ia.token,ib.token);
        const receive=async(receiver,token,action,sequence)=>{const until=Date.now()+8000;while(Date.now()<until){for(const packet of receiver.messages.filter(p=>p.topic===route)){const event=await codec.decode(packet.payload,route,packet.retain);if(event?.token===token&&event.action===action&&event.sequence===sequence)return;}await delay(10);}throw Error('Signed peer observation deadline '+action);};
        const send=async(sender,identity,action,sequence)=>{const at=Date.now();const event=await codec.sign(codec.unsigned(topic,{mode:'VIRTUAL',roles:['exploring'],relevants:[]},identity,cell,1,sequence,at,at+30000,action),identity.privateKey);await sender.publish({topic:route,payload:JSON.stringify(event),qos:0,retain:false});};
        await Promise.all([send(x.transport,ia,'upsert',1),send(y.transport,ib,'upsert',1)]);await Promise.all([receive(y.transport,ia.token,'upsert',1),receive(x.transport,ib.token,'upsert',1)]);
        await Promise.all([send(x.transport,ia,'withdraw',2),send(y.transport,ib,'withdraw',2)]);await Promise.all([receive(y.transport,ia.token,'withdraw',2),receive(x.transport,ib.token,'withdraw',2)]);
      }finally{releases.forEach(release=>release());}
      return {origins:[x.origin,y.origin],location_input:locationInput,routes_per_client:4,subscriptions_acknowledged:8,default_precision:3,common_routes:common.length,random_test_topic:true,qos:0,retained:false,lease_ms:30000,signatures_verified_both_directions:true,withdrawals_verified_both_directions:true,scope:'PinCollection routes, actual MQTT SUBACK and actual signed discovery codec; transport adapter directly owns subscriptions, not graphical coordinator'};
    });
    await test('Persisted Pins reload without duplicate grid or another IP/Geo-IP lookup',async()=>{
      assert.equal(clients.length,3);
      for(const client of clients){
        const before=client.transport.publications.length,keys=[...client.pins.store.values.keys()].sort();
        const pins=await collection(client.pins.store),provider=controlledProvider('8.8.8.8');
        const geo=new GeoIpBootstrap({pins,transport:client.transport,encode,bounds,config,provider});await geo.start();
        assert.equal(geo.snapshot.state,'preserved');checkFresh(pins);assert.equal(provider.calls,0);assert.equal(client.transport.publications.length,before);assert.deepEqual([...pins.store.values.keys()].sort(),keys);geo.stop();
      }
      return {profiles:3,pins_per_profile:5,additional_ip_queries:0,additional_geoip_requests:0,new_persistent_keys:0};
    });
    await test('Production server resolves known public IPv4 and IPv6 with exact client service',async()=>{
      const [v4,v6]=await Promise.all([createGeoIpService(transports[0],config.geoip.contract).lookup({ip:'8.8.8.8',timeoutMs:8000}),createGeoIpService(transports[1],config.geoip.contract).lookup({ip:'2001:4860:4860::8888',timeoutMs:8000})]);
      assert.equal(v4.pinUsable,true);assert.equal(v6.pinUsable,true);assert.equal(v4.geohash.length,5);assert.equal(v6.geohash.length,5);
      return {ipv4:{ok:true,country_code:v4.countryCode,provider:v4.provider},ipv6:{ok:true,country_code:v6.countryCode,provider:v6.provider},test_addresses:'known public DNS test literals, not visitor addresses'};
    });
    await test('Connection-directed Geo-IP result stays private to requesting MQTT connection',async()=>{
      const other=transports[1],release=other.subscribe({owner:'qualification-private-reply',topic:'/oz/geoip/v1/reply',qos:0});await waitAck(other,'/oz/geoip/v1/reply');const before=other.messages.filter(p=>p.topic==='/oz/geoip/v1/reply').length;
      try{await createGeoIpService(transports[0],config.geoip.contract).lookup({ip:'8.8.8.8',timeoutMs:8000});await other.ping();assert.equal(other.messages.filter(p=>p.topic==='/oz/geoip/v1/reply').length,before);}finally{release();}
      return {connection_directed:true,other_subscriber_received_result:false};
    });
    await test('Unavailable IP provider falls back to live connection Geo-IP and still creates five Pins',async()=>{
      const pins=await collection(),provider=controlledProvider();const geo=new GeoIpBootstrap({pins,transport:omitted,encode,bounds,config,provider});
      const started=geo.start();await omitted.connect(origins[0]);await started;await waitTerminal(geo);
      assert.equal(geo.snapshot.state,'ready');checkFresh(pins);assert.equal(latestReply(omitted).ip_source,'connection');assert(!Object.hasOwn(omitted.publications.at(-1).payload,'ip'));await omitted.ping();geo.stop();
      return {provider:'controlled unavailable result',live_geoip:true,request_omitted_ip:true,reply_ip_source:'connection',pins:pinSummary(pins),mqtt_pingresp:true};
    });
    await test('Existing manual Pin is preserved while missing country grid is seeded through live Geo-IP',async()=>{
      const pins=await collection(),manual=await pins.saveWithLock({name:'Saved manual QA',lat:31.78,lon:35.22,precision:4,enabled:false});
      const before=JSON.stringify(pins.get(manual.id)),p=liveProvider(live,existingTransport,origins[0]);
      const geo=new GeoIpBootstrap({pins,transport:existingTransport,encode,bounds,config,provider:p.discovery});const started=geo.start();await existingTransport.connect(origins[0]);await started;await waitTerminal(geo);
      assert.equal(geo.snapshot.state,'ready');assert.equal(pins.list().length,6);assert.equal(pins.enabled().length,5);assert.equal(JSON.stringify(pins.get(manual.id)),before);assert.equal(pins.list().filter(p=>p.district).length,4);geo.stop();
      return {existing_manual_pin_preserved:true,manual_precision:4,manual_enabled:false,district_pins:4,total_pins:6};
    });
  }
}finally{
  clients.forEach(c=>c.geo.stop());fixtureBootstraps.forEach(geo=>geo.stop());await Promise.allSettled([...transports,omitted,existingTransport,...fixtureTransports].map(t=>t.close()));await live.close();
}
const hashes={};for(const name of ['geoip-mqtt.js','geoip-bootstrap.js','pins.js','public-ip.js','index.js'])hashes[name]=createHash('sha256').update(await fs.readFile(path.join(root,'app/assets',name))).digest('hex');
for(const name of ['pin-grid-078.js','country-anchors-078.js']){try{hashes[name]=createHash('sha256').update(await fs.readFile(path.join(root,'app/assets',name))).digest('hex');}catch{}}
hashes['runtime-config.json']=createHash('sha256').update(await fs.readFile(path.join(root,'app/runtime-config.json'))).digest('hex');
const changedDuringRun=[];for(const [name,hash] of Object.entries(loadedHashes))if(createHash('sha256').update(await fs.readFile(path.join(root,name))).digest('hex')!==hash)changedDuringRun.push(name);
const result={checked_at:new Date().toISOString(),client_version:version,scope:'Exact client modules and codec with Storage-compatible adapters, real public-IP HTTPS and real signed-admission public TLS/MQTT against production054. Does not prove graphical browser/SharedWorker integration.',server:live.info,providers,tests,loaded_sha256:loadedHashes,client_sha256:hashes,source_changed_during_run:changedDuringRun,result:tests.every(t=>t.result==='PASS')?'PASS':tests.every(t=>['PASS','BLOCKED_PROVIDER'].includes(t.result))?'PASS_WITH_BLOCKED_PROVIDER':'FAIL',raw_public_ip_saved:false,admission_credentials_saved:false,native_graphical_browser:false};
await fs.writeFile(path.join(directory,'live-'+version+'-results.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));if(result.result==='FAIL')process.exitCode=1;
