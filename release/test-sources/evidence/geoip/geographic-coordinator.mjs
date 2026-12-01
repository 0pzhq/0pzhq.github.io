// Actual Pd coordinator/GeoHash source under VM with final PinCollection.
// Controlled transport/storage only; this is not SharedWorker or browser execution.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
import {setMaxListeners} from 'node:events';
const root=path.resolve(process.argv[2]??'work/client078'),output=path.resolve(process.argv[3]??'evidence/geoip/geographic-coordinator-results.json');
const checks=[],plain=value=>JSON.parse(JSON.stringify(value)),sha=value=>createHash('sha256').update(value).digest('hex');
async function test(name,fn){try{await fn();checks.push({name,result:'PASS'});}catch(error){checks.push({name,result:'FAIL',error:error.stack});}}
async function eventually(fn){const until=Date.now()+1000;while(!fn()&&Date.now()<until)await new Promise(resolve=>setTimeout(resolve,1));assert.ok(fn(),'condition did not settle');}
const indexSource=await fs.readFile(path.join(root,'app/assets/index.js'),'utf8'),dataSource=await fs.readFile(path.join(root,'app/assets/data.js'),'utf8');
function between(source,start,end){const a=source.indexOf(start),b=source.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,'exact production source markers must exist');return source.slice(a,b);}
const geometrySource=between(indexSource,'const be = "0123456789bcdefghjkmnpqrstuvwxyz",','\nconst et =');
const pathSource=between(indexSource,'const $t = (e, t) =>','\n\nasync function Oa()');
const coordinatorSource=between(dataSource,'const vl = "geo-area";','\nconst Ye = new kd(new Id()),');
assert.equal((coordinatorSource.match(/class Pd extends EventTarget/g)??[]).length,1);
const locks={tails:new Map(),request(name,fn){const next=(this.tails.get(name)??Promise.resolve()).catch(()=>{}).then(fn);this.tails.set(name,next.catch(()=>{}));return next;}};
const bus=new EventTarget();setMaxListeners(0,bus);
const context=vm.createContext({console,EventTarget,Event,CustomEvent,AbortController,AbortSignal,TextEncoder,TextDecoder,Uint8Array,URL,Intl,crypto:webcrypto,setTimeout,clearTimeout,queueMicrotask,addEventListener:bus.addEventListener.bind(bus)});
// Bodies are copied byte-for-byte from final assets. Only the import alias/export
// bridge is supplied by this harness; no reconciliation logic is reimplemented.
vm.runInContext(geometrySource+'\n'+pathSource+'\nconst Yn=$t;\n'+coordinatorSource+'\nthis.production={encode:Mt,bounds:Qe,paths:$t,GeographicCoordinator:Pd};',context,{filename:'data.js-exact-geographic-coordinator'});
const {encode,bounds,paths,GeographicCoordinator}=context.production;
const modules=new Map();
async function moduleFor(file){file=path.resolve(file);if(modules.has(file))return modules.get(file);if(file.endsWith('/_host/runtime.mjs')){const mod=new vm.SyntheticModule(['runtime','navigator'],function(){this.setExport('runtime',{});this.setExport('navigator',{locks});},{context,identifier:file});modules.set(file,mod);return mod;}const mod=new vm.SourceTextModule(await fs.readFile(file,'utf8'),{context,identifier:file});modules.set(file,mod);await mod.link(specifier=>moduleFor(path.resolve(path.dirname(file),specifier)));return mod;}
async function load(name){const mod=await moduleFor(path.join(root,'app/assets',name));if(mod.status!=='evaluated')await mod.evaluate();return mod.namespace;}
const {PinCollection}=await load('pins.js'),{GeoIpBootstrap}=await load('geoip-bootstrap.js');
class Store{constructor(values=new Map()){this.values=values;}get length(){return this.values.size;}key(i){return [...this.values.keys()][i]??null;}getItem(k){return this.values.get(k)??null;}setItem(k,v){this.values.set(k,String(v));}removeItem(k){this.values.delete(k);}}
class Area extends EventTarget{context(){return undefined;}}
class Transport extends EventTarget{
  leases=new Map();calls=[];releases=[];serial=0;
  subscribe(options){const id=++this.serial;this.calls.push({...options});this.leases.set(id,{...options});this.dispatchEvent(new Event('status'));let released=false;return()=>{if(released)return;released=true;this.leases.delete(id);this.releases.push(options.topic);this.dispatchEvent(new Event('status'));};}
  status(){const topics=new Map();for(const lease of this.leases.values()){const row=topics.get(lease.topic)??{topic:lease.topic,owners:[],status:'acknowledged',granted:0};if(!row.owners.includes(lease.owner))row.owners.push(lease.owner);topics.set(lease.topic,row);}return[{id:'controlled',state:'CONNECTED',lastConnection:1000,subscriptions:[...topics.values()]}];}
  topics(){return [...this.leases.values()].map(lease=>lease.topic).sort();}
}
const box=bounds('sv8wp'),location={source:'geoip',pinUsable:true,geohash:'sv8wp',latitude:(box.south+box.north)/2,longitude:(box.west+box.east)/2,countryCode:'IL',country:'Israel',accuracyKm:null,provider:'DB-IP',resolvedAt:new Date().toISOString()};
async function fixture(store=new Store()){
  const pins=new PinCollection({store,area:new Area(),encode,bounds,paths,freshForMs:900000}),transport=new Transport(),coordinator=new GeographicCoordinator(pins,transport);let lookups=0,echoes=0;
  // Match production initialization order: coordinator subscribes to Pin change
  // before PinCollection loads the persisted workspace.
  await pins.init();
  const bootstrap=new GeoIpBootstrap({pins,transport,encode,bounds,random:()=>0.5,provider:{async discover(){echoes++;return{ok:false,reason:'disabled'};},forget(){}},service:{async lookup(){lookups++;return location;}}});
  return{pins,transport,coordinator,bootstrap,store,get lookups(){return lookups;},get echoes(){return echoes;}};
}
function consistent(f){const expected=[...f.pins.routes()].sort(),actual=f.transport.topics();assert.deepEqual(actual,expected);assert.equal(new Set(actual).size,actual.length,'each desired route owns one lease');assert.deepEqual(plain(f.coordinator.status().map(row=>row.topic).sort()),expected);for(const topic of actual)assert.equal(f.coordinator.permits(topic),true);for(const row of f.coordinator.status())assert.equal(row.brokers[0].state,'subscribed');}

await test('Geo-IP bootstrap change automatically creates four deduplicated geographic leases for HOME plus four regional Pins',async()=>{
  const f=await fixture();assert.equal(f.transport.leases.size,0);await f.bootstrap.start();assert.equal(f.bootstrap.snapshot.state,'ready');assert.equal(f.pins.list().length,5);assert.equal(f.transport.leases.size,4);assert.equal(f.transport.calls.length,4);assert.equal(f.transport.releases.length,0);assert.ok(f.transport.calls.every(row=>row.owner==='geo-area'&&row.servers==='all'&&row.qos===0&&row.expires===Infinity));consistent(f);assert.equal(f.coordinator.context().id,'home');f.bootstrap.stop();f.coordinator.suspend();assert.equal(f.transport.leases.size,0);
});
await test('Moving, disabling, enabling and deleting a generated Pin reconcile the exact production coordinator routes',async()=>{
  const f=await fixture();await f.bootstrap.start();const homeHash=f.pins.resolve('home').geohash,pin=f.pins.list().find(row=>row.district&&f.pins.resolve(row.id).geohash!==homeHash),oldPath=paths(f.pins.resolve(pin.id).geohash)[0];
  await f.pins.saveWithLock({id:pin.id,lat:48.8566,lon:2.3522,location:null});const newPath=paths(encode(48.8566,2.3522,3))[0];assert.notEqual(oldPath,newPath);assert.equal(f.coordinator.permits(oldPath),false);assert.equal(f.coordinator.permits(newPath),true);assert.equal(f.transport.calls.length,5);assert.equal(f.transport.releases.filter(topic=>topic===oldPath).length,1);consistent(f);
  await f.pins.saveWithLock({id:pin.id,enabled:false});assert.equal(f.transport.leases.size,3);assert.equal(f.coordinator.permits(newPath),false);consistent(f);
  await f.pins.saveWithLock({id:pin.id,enabled:true});assert.equal(f.transport.leases.size,4);assert.equal(f.coordinator.permits(newPath),true);consistent(f);
  await f.pins.removeWithLock(pin.id);assert.equal(f.transport.leases.size,3);assert.equal(f.coordinator.permits(newPath),false);consistent(f);f.bootstrap.stop();f.coordinator.suspend();
});
await test('Removing the generated Pin overlapping HOME keeps HOME’s shared subscription alive',async()=>{
  const f=await fixture();await f.bootstrap.start();const homeHash=f.pins.resolve('home').geohash,pin=f.pins.list().find(row=>row.district&&f.pins.resolve(row.id).geohash===homeHash),homePath=paths(homeHash)[0];assert.ok(pin);const calls=f.transport.calls.length,releases=f.transport.releases.length;
  await f.pins.removeWithLock(pin.id);assert.equal(f.transport.leases.size,4);assert.equal(f.transport.calls.length,calls);assert.equal(f.transport.releases.length,releases);assert.equal(f.coordinator.permits(homePath),true);consistent(f);
  await f.pins.saveWithLock({id:'home',enabled:false});assert.equal(f.transport.leases.size,3);assert.equal(f.coordinator.permits(homePath),false);consistent(f);f.bootstrap.stop();f.coordinator.suspend();
});
await test('Reload and explicit Geo-IP retry preserve route identities without duplicate leases or resurrecting deleted Pins',async()=>{
  const first=await fixture();await first.bootstrap.start();const homeHash=first.pins.resolve('home').geohash,removed=first.pins.list().find(row=>row.district&&first.pins.resolve(row.id).geohash!==homeHash);await first.pins.removeWithLock(removed.id);const expectedTopics=first.transport.topics(),expectedIds=first.pins.list().map(row=>row.id);first.bootstrap.stop();first.coordinator.suspend();assert.equal(first.transport.leases.size,0);
  const restored=await fixture(new Store(first.store.values));assert.deepEqual(restored.transport.topics(),expectedTopics);assert.equal(restored.transport.calls.length,expectedTopics.length);await restored.bootstrap.start();assert.equal(restored.echoes,0);assert.equal(restored.lookups,0);assert.equal(restored.bootstrap.snapshot.state,'preserved');const count=restored.transport.calls.length;
  restored.bootstrap.requestLocation({retry:true});await eventually(()=>restored.bootstrap.snapshot.state==='ready'&&!restored.bootstrap.running);assert.equal(restored.lookups,1);assert.equal(restored.transport.calls.length,count);assert.deepEqual(restored.transport.topics(),expectedTopics);assert.deepEqual(plain(restored.pins.list().map(row=>row.id)),plain(expectedIds));assert.equal(restored.pins.get(removed.id),undefined);consistent(restored);
  for(let n=0;n<3;n++)restored.coordinator.resume();assert.equal(restored.transport.calls.length,count);consistent(restored);restored.bootstrap.stop();restored.coordinator.suspend();assert.equal(restored.transport.leases.size,0);
});
const sourceHashes={};for(const name of ['data.js','index.js','pins.js','pin-grid-078.js','country-anchors-078.js','geoip-bootstrap.js'])sourceHashes[name]=sha(await fs.readFile(path.join(root,'app/assets',name)));
const report={suite:'OZ-CLIENT-078 actual geographic coordinator and Pins route integration',result:checks.every(row=>row.result==='PASS')?'PASS':'FAIL',checks,sourceRoot:root,sourceHashes,extractedSourceHashes:{PdAndVl:sha(coordinatorSource),GeoHashCodec:sha(geometrySource),YnPathCodec:sha(pathSource)},actualProductionCoordinator:true,coordinatorClass:'Pd',coordinatorOwner:'geo-area',actualPinCollection:true,actualGeoHashAndPathCodec:true,execution:'Exact source extracts and actual modules under Node VM with controlled transport, storage and Web Locks',sharedWorkerExecuted:false,browserExecuted:false,realServer:false,actualPublicIpRecorded:false};
await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({result:report.result,checks:checks.length,failed:checks.filter(row=>row.result==='FAIL'),dataSha256:sourceHashes['data.js']}));process.exitCode=report.result==='PASS'?0:1;
