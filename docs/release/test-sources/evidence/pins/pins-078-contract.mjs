import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
import {setMaxListeners} from 'node:events';
const root=path.resolve(process.argv[2]||'/workspace/scratch/56307e109374/work/client078/app');
const out=path.resolve(process.argv[3]||'/workspace/scratch/56307e109374/evidence/pins/pins-078-results.json');
const checks=[];
const plain=value=>JSON.parse(JSON.stringify(value));
const deepEqual=(actual,expected)=>assert.deepEqual(plain(actual),plain(expected));
async function test(name,fn){try{await fn();checks.push({name,result:'PASS'});}catch(error){checks.push({name,result:'FAIL',error:error.stack});}}
class Store{constructor(values=new Map()){this.values=values;}get length(){return this.values.size;}key(i){return [...this.values.keys()][i]??null;}getItem(k){return this.values.get(k)??null;}setItem(k,v){this.values.set(k,String(v));}removeItem(k){this.values.delete(k);}}
class Area extends EventTarget{context(){return this.value??null;}set(value){this.value=value;this.dispatchEvent(new Event('change'));}}
const locks={tails:new Map(),request(name,callback){const previous=this.tails.get(name)||Promise.resolve();const result=previous.catch(()=>{}).then(callback);this.tails.set(name,result.catch(()=>{}));return result;}};
const bus=new EventTarget();setMaxListeners(0,bus);
const context=vm.createContext({console,EventTarget,Event,CustomEvent,AbortController,AbortSignal,TextEncoder,TextDecoder,Uint8Array,URL,Response,crypto:webcrypto,setTimeout,clearTimeout,queueMicrotask,addEventListener:bus.addEventListener.bind(bus)});
const modules=new Map();
async function moduleFor(file){const absolute=path.resolve(file);if(modules.has(absolute))return modules.get(absolute);let m;
 if(absolute.endsWith('/_host/runtime.mjs'))m=new vm.SyntheticModule(['runtime','navigator'],function(){this.setExport('runtime',{});this.setExport('navigator',{locks});},{context,identifier:absolute});
 else m=new vm.SourceTextModule(await fs.readFile(absolute,'utf8'),{context,identifier:absolute});modules.set(absolute,m);if(m instanceof vm.SourceTextModule)await m.link(s=>moduleFor(path.resolve(path.dirname(absolute),s)));return m;}
async function load(file){const m=await moduleFor(path.join(root,'assets',file));if(m.status!=='evaluated')await m.evaluate();return m.namespace;}
const {PinCollection}=await load('pins.js');
const {countryCodes,countryAnchor,resolveCountryCode}=await load('country-anchors-078.js');
const {districtGrid}=await load('pin-grid-078.js');
const alphabet='0123456789bcdefghjkmnpqrstuvwxyz';
function encode(lat,lon,precision){let a=[-90,90],b=[-180,180],v=0,bits=0,hash='',even=true;while(hash.length<precision){const r=even?b:a,n=even?lon:lat,mid=(r[0]+r[1])/2;v=(v<<1)+(n>=mid?1:0);r[n>=mid?0:1]=mid;even=!even;if(++bits===5){hash+=alphabet[v];bits=0;v=0;}}return hash;}
function bounds(hash){let a=[-90,90],b=[-180,180],even=true;for(const ch of hash){const v=alphabet.indexOf(ch);if(v<0)throw Error('invalid hash');for(let k=4;k>=0;k--){const r=even?b:a;r[(v>>k)&1?0:1]=(r[0]+r[1])/2;even=!even;}}return{south:a[0],north:a[1],west:b[0],east:b[1]};}
const geometry={encode,bounds},location={source:'geoip',pinUsable:true,geohash:'sv8wp',country:'Israel',countryCode:'IL',accuracyKm:null,resolvedAt:Date.now(),provider:'DB-IP'};
async function pins(store=new Store(),area=new Area()){const p=new PinCollection({store,area,...geometry,paths:(hash,topic)=>['/oz/geohash/'+hash+(topic?'/'+topic:'')],freshForMs:60000});await p.init();return p;}
const districts=p=>p.list().filter(row=>row.district);
const place=(lat,lon,cc,country)=>({...location,geohash:encode(lat,lon,5),countryCode:cc,country});
const key=id=>'oz.geo.pin.'+id;

await test('Fresh startup creates HOME and four enabled country-labelled max-range adjacent cells',async()=>{
 const p=await pins();assert.equal(p.needsBootstrap(),true);const result=await p.bootstrapLocation(location);
 assert.equal(result.complete,true);assert.equal(result.created,4);assert.equal(result.repaired,1);assert.equal(result.pin.id,'home');assert.equal(p.list().length,5);
 deepEqual(p.list().map(row=>row.name),['HOME','IL-1','IL-2','IL-3','IL-4']);assert.ok(p.list().every(row=>row.precision===3&&row.enabled));
 assert.equal(new Set(districts(p).map(row=>p.resolve(row.id).geohash)).size,4);assert.equal(p.defaultId(),'home');assert.ok(p.resolve('home'));assert.equal(p.needsBootstrap(),false);
 assert.ok(districts(p).some(row=>p.resolve(row.id).geohash===p.resolve('home').geohash));
 assert.equal(new Set(p.routes('topic')).size,4);assert.ok(p.routes('topic').every(route=>/^\/oz\/geohash\/[a-z0-9]{3}\/topic$/.test(route)));
});
await test('Grid quadrants are consistent, adjacent, contain HOME, and unique across borders/poles',()=>{
 let tested=0;
 for(const lat of [-90,-89.999,-89,-54.421667,-33,0,31.96,48.85,89,89.999,90])for(const lon of [-180,-179.999,-179,-122.42,0,2.35,34.8,179,179.999,180]){
  const rows=districtGrid({lat,lon},geometry),[nw,ne,sw,se]=rows.map(row=>bounds(row.geohash));
  assert.equal(rows.length,4);assert.equal(new Set(rows.map(row=>row.geohash)).size,4);
  deepEqual(rows.map(row=>row.quadrant),['NW','NE','SW','SE']);assert.equal(nw.south,sw.north);assert.equal(ne.south,se.north);assert.equal(nw.north,ne.north);assert.equal(sw.south,se.south);
  assert.ok(nw.east===ne.west||(nw.east===180&&ne.west===-180));assert.ok(sw.east===se.west||(sw.east===180&&se.west===-180));
  assert.ok(rows.every(row=>row.geohash.length===3&&encode(row.lat,row.lon,3)===row.geohash));
  const normalizedLon=lon===180?-180:lon;assert.ok(rows.some(row=>{const b=bounds(row.geohash);return lat>=b.south&&lat<=b.north&&normalizedLon>=b.west&&normalizedLon<=b.east;}));tested++;
 }
 assert.equal(tested,110);
});
await test('All 249 ISO countries/territories have sourced bounded representative anchors and usable Pins',async()=>{
 assert.equal(countryCodes.length,249);
 for(const code of countryCodes){const anchor=countryAnchor(code);assert.equal(anchor.countryCode,code);assert.ok(Math.abs(anchor.lat)<=90&&Math.abs(anchor.lon)<=180);assert.match(anchor.sourceUrl,/^https:\/\//);
  const p=await pins(),result=await p.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:code});assert.equal(result.complete,true,code);assert.equal(result.location.countryFallback,true,code);assert.equal(result.location.geohash.length,3,code);
  assert.equal(p.list().length,5,code);deepEqual(districts(p).map(row=>row.name),[1,2,3,4].map(i=>code+'-'+i));
 }
});
await test('Country-only fallback is explicitly approximate, sourced, persisted, and never claims GPS accuracy',async()=>{
 const p=await pins();const result=await p.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'IL',country:'Israel',ip:'8.8.8.8',requestId:'secret',accuracyKm:1});
 assert.equal(result.location.coordinateSource,'country-representative');assert.equal(result.location.accuracyKm,null);assert.equal(result.location.gridRadiusKm,null);
 assert.match(result.location.accuracyLabel,/not your location/);assert.match(result.location.representativeSourceUrl,/iana/);
 const q=await pins(p.store);assert.equal(q.get('home').location.countryFallback,true);assert.ok(districts(q).every(row=>row.location.countryFallback&&row.location.coordinateSource==='discovery-grid'));
 assert.ok(!JSON.stringify([...p.store.values]).includes('8.8.8.8'));assert.ok(!JSON.stringify([...p.store.values]).includes('secret'));
});
await test('Country names normalize exact known countries while unknown metadata creates no invented country Pins',async()=>{
 for(const [country,cc] of [['Israel','IL'],['United States','US'],['South Korea','KR'],['Türkiye','TR'],['Côte d’Ivoire','CI']])assert.equal(resolveCountryCode({country}),cc);
 const p=await pins();const result=await p.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'ZZ',country:'Nowhere'});
 assert.equal(result.complete,false);assert.equal(result.countryCode,null);assert.equal(result.location,undefined);assert.equal(p.list().length,1);assert.equal(p.resolve('home'),undefined);assert.equal(p.needsBootstrap(),true);
});
await test('Usable Geo-IP with missing country repairs HOME but leaves district bootstrap honestly incomplete',async()=>{
 const p=await pins();const result=await p.bootstrapLocation({...location,country:undefined,countryCode:undefined});assert.ok(p.resolve('home'));assert.equal(result.complete,false);assert.equal(p.list().length,1);assert.equal(p.needsBootstrap(),true);
 await p.bootstrapLocation(location);assert.equal(p.list().length,5);assert.equal(p.needsBootstrap(),false);
});
await test('New manual Pin with undefined ID receives a UUID, valid location, and maximum default range',async()=>{
 const p=await pins(),row=await p.saveWithLock({id:undefined,name:'Manual area',lat:48.85,lon:2.35});assert.match(row.id,/^[a-f0-9-]{36}$/);assert.equal(row.precision,3);assert.ok(p.resolve(row.id));
 for(const patch of [{lat:undefined,lon:undefined},{lat:'48',lon:2},{lat:91,lon:0},{lat:0,lon:181},{lat:null,lon:0},{lat:NaN,lon:0}])assert.throws(()=>p.save({name:'Bad',...patch}));
 assert.throws(()=>p.save({name:'Overprecise',lat:48,lon:2,precision:6}));
});
await test('Invalid HOME coordinates are rejected; unconfigured HOME name/range/disabled edits remain valid',async()=>{
 const p=await pins();p.save({id:'home',enabled:false,precision:4});assert.equal(p.get('home').enabled,false);assert.equal(p.get('home').precision,4);
 for(const patch of [{lat:91,lon:0},{lat:'0',lon:0},{lat:null,lon:0},{lat:0,lon:NaN}])assert.throws(()=>p.save({id:'home',...patch}));
 await p.bootstrapLocation(location);assert.equal(p.get('home').enabled,false);assert.equal(p.get('home').precision,4);assert.equal(p.resolve('home'),undefined);assert.equal(districts(p).length,4);
});
await test('Existing valid manually configured Pins and HOME remain byte-identical including disabled/range six',async()=>{
 const store=new Store(),p=await pins(store);const manual=[];
 for(const precision of [3,4,5])manual.push(await p.saveWithLock({name:'Saved '+precision,lat:48+precision,lon:2,precision,enabled:precision!==4}));
 const legacyId=webcrypto.randomUUID();store.setItem(key(legacyId),JSON.stringify({id:legacyId,name:'Legacy six',source:'designated',precision:6,enabled:false,lat:48,lon:2}));
 await p.saveWithLock({id:'home',lat:48.85,lon:2.35,precision:4,enabled:false});const before=new Map([...store.values].filter(([k])=>k.startsWith('oz.geo.pin.')));
 const q=await pins(store);assert.equal(q.needsBootstrap(),true);await q.bootstrapLocation(location);
 for(const [k,v] of before)assert.equal(store.getItem(k),v,k);assert.equal(q.list().length,9);assert.equal(q.get('home').centerMode,'fixed');assert.equal(q.needsBootstrap(),false);
});
await test('Known existing HOME country provenance controls HOME-anchored labels; lookup does not relocate it',async()=>{
 const store=new Store(),home={id:'home',name:'HOME',source:'home',precision:3,enabled:true,...(()=>{const b=bounds('u09tv');return{lat:(b.south+b.north)/2,lon:(b.west+b.east)/2};})(),location:place(48.85,2.35,'FR','France')};
 // Use identical source hash/point to preserve provenance.
 home.location={...home.location,geohash:'u09tv'};store.setItem(key('home'),JSON.stringify(home));const before=store.getItem(key('home'));
 const p=await pins(store),result=await p.bootstrapLocation(location);assert.equal(result.countryCode,'FR');deepEqual(districts(p).map(row=>row.name),['FR-1','FR-2','FR-3','FR-4']);assert.equal(store.getItem(key('home')),before);
 assert.ok(districts(p).every(row=>row.location.countryCode==='FR'&&row.location.country==='France'));
});
await test('Every identifiable unconfigured legacy Pin is repaired while choices and source ceiling remain intact',async()=>{
 const store=new Store();const ids=[];
 for(const [precision,lat,lon] of [[3,undefined,undefined],[4,'bad',0],[6,91,181]]){const id=webcrypto.randomUUID();ids.push(id);store.setItem(key(id),JSON.stringify({id,name:'Legacy '+precision,source:'designated',precision,enabled:false,lat,lon}));}
 const p=await pins(store),result=await p.bootstrapLocation(location);assert.equal(result.repaired,4);assert.ok(ids.every(id=>Number.isFinite(p.get(id).lat)));deepEqual(ids.map(id=>p.get(id).precision),[3,4,6]);assert.ok(ids.every(id=>!p.get(id).enabled));
 for(const id of ids)await p.saveWithLock({id,enabled:true});assert.ok(ids.every(id=>p.resolve(id).precision<=5));assert.equal(p.needsBootstrap(),false);
});
await test('Pre-existing unconfigured country-named Pins are repaired into four separate planned grid cells',async()=>{
 const store=new Store(),ids=[];
 for(let i=1;i<=4;i++){const id=webcrypto.randomUUID();ids.push(id);store.setItem(key(id),JSON.stringify({id,name:'IL-'+i,source:'designated',precision:3,enabled:i!==2}));}
 const p=await pins(store);await p.bootstrapLocation(location);assert.equal(p.list().length,5);assert.ok(ids.every(id=>p.get(id)));assert.equal(new Set(ids.map(id=>p.get(id).location.geohash)).size,4);assert.equal(p.get(ids[1]).enabled,false);assert.equal(p.needsBootstrap(),false);
});
await test('Valid manually existing country-named Pin is adopted without overwriting or a duplicate name',async()=>{
 const p=await pins();const existing=await p.saveWithLock({name:'IL-1',lat:48.85,lon:2.35,precision:5,enabled:false});const before=p.store.getItem(key(existing.id));await p.bootstrapLocation(location);
 assert.equal(p.list().length,5);assert.equal(p.list().filter(row=>row.name==='IL-1').length,1);assert.equal(p.store.getItem(key(existing.id)),before);
 await p.removeWithLock(existing.id);await p.bootstrapLocation(location);assert.equal(p.get(existing.id),undefined);assert.equal(p.list().length,4);
});
await test('Duplicate replies, reloads, and twenty concurrent collections produce a single stable four-slot set',async()=>{
 const values=new Map(),collections=await Promise.all(Array.from({length:20},()=>pins(new Store(values))));const results=await Promise.all(collections.map(p=>p.bootstrapLocation(location)));
 assert.equal(results.reduce((sum,row)=>sum+row.created,0),4);const p=await pins(new Store(values));const before=JSON.stringify(p.list());await p.bootstrapLocation(place(40,-74,'US','United States'));assert.equal(JSON.stringify(p.list()),before);
 for(let i=0;i<5;i++){const q=await pins(new Store(values));await q.bootstrapLocation(location);assert.equal(JSON.stringify(q.list()),before);assert.equal(q.needsBootstrap(),false);}
});
await test('Editing, moving, disabling and deleting generated Pins never reverts or resurrects across reload/retry',async()=>{
 const p=await pins();await p.bootstrapLocation(location);const [a,b,c,d]=districts(p);
 await p.saveWithLock({id:a.id,name:'My renamed area'});await p.saveWithLock({id:b.id,lat:52.52,lon:13.4,precision:5});await p.saveWithLock({id:c.id,enabled:false});await p.removeWithLock(d.id);
 const before=new Map(p.store.values),q=await pins(p.store);assert.equal(q.needsBootstrap(),false);const result=await q.bootstrapLocation(place(40,-74,'US','United States'));
 assert.equal(result.created,0);assert.equal(result.repaired,0);for(const [k,v] of before)assert.equal(p.store.getItem(k),v,k);
 assert.equal(q.get(a.id).name,'My renamed area');assert.equal(q.resolve(b.id).geohash,encode(52.52,13.4,5));assert.equal(q.get(c.id).enabled,false);assert.equal(q.get(d.id),undefined);assert.equal(JSON.parse(p.store.getItem(key(d.id))).deleted,true);
});
await test('Plan-loss recovery recognizes moved/renamed/disabled Pins and tombstones by preserved district provenance',async()=>{
 const p=await pins();await p.bootstrapLocation(location);const [a,b,c,d]=districts(p);await p.saveWithLock({id:a.id,name:'Renamed'});await p.saveWithLock({id:b.id,lat:40,lon:-74});await p.saveWithLock({id:c.id,enabled:false});await p.removeWithLock(d.id);
 const before=new Map([...p.store.values].filter(([k])=>k.startsWith('oz.geo.pin.')));p.store.removeItem('oz.geo.districts.078');const q=await pins(p.store);await q.bootstrapLocation(location);
 for(const [k,v] of before)assert.equal(p.store.getItem(k),v);assert.equal(q.list().length,4);assert.equal(q.needsBootstrap(),false);
});
await test('Corrupt, missing or unconfigured planned rows are repaired with the same IDs; valid tombstones stay absent',async()=>{
 const p=await pins();await p.bootstrapLocation(location);const [a,b,c,d]=districts(p);p.store.setItem(key(a.id),'{');p.store.removeItem(key(b.id));p.store.setItem(key(c.id),JSON.stringify({...c,lat:'bad',lon:999,enabled:false}));await p.removeWithLock(d.id);
 const q=await pins(p.store);assert.equal(q.needsBootstrap(),true);await q.bootstrapLocation(location);assert.ok(q.get(a.id)&&q.get(b.id)&&q.get(c.id));assert.equal(q.get(c.id).enabled,false);assert.equal(q.get(d.id),undefined);assert.equal(q.needsBootstrap(),false);assert.equal(q.list().length,4);
});
await test('Interruption at every storage-write boundary resumes the same planned IDs without duplicates',async()=>{
 for(let stop=1;stop<=6;stop++){
  const store=new Store(),p=await pins(store),set=store.setItem.bind(store);let writes=0;
  store.setItem=(k,v)=>{if(++writes===stop)throw Error('simulated storage interruption');set(k,v);};await assert.rejects(p.bootstrapLocation(location));
  const plan=store.getItem('oz.geo.districts.078');const ids=plan?JSON.parse(plan).slots.map(row=>row.id):null;store.setItem=set;
  const q=await pins(store),result=await q.bootstrapLocation(location);assert.equal(result.complete,true);assert.equal(q.list().length,5);assert.equal(new Set(q.list().map(row=>row.id)).size,5);if(ids)deepEqual(districts(q).map(row=>row.id),ids);
 }
});
await test('Concurrent manual HOME edit and bootstrap preserve the user chosen HOME and source metadata',async()=>{
 const values=new Map(),manual=await pins(new Store(values)),auto=await pins(new Store(values));await Promise.all([manual.saveWithLock({id:'home',lat:48.85,lon:2.35,location:null,precision:4}),auto.bootstrapLocation(location)]);
 const q=await pins(new Store(values));assert.equal(q.get('home').lat,48.85);assert.equal(q.get('home').lon,2.35);assert.equal(q.get('home').precision,4);assert.equal(q.get('home').centerMode,'fixed');assert.equal(q.get('home').location,undefined);assert.equal(q.list().length,5);
});
await test('Manual HOME map fix outranks an old active area, keeps Geo-IP fallback, and persists on reload',async()=>{
 const area=new Area(),p=await pins(new Store(),area);await p.bootstrapLocation(location);area.set({geohash:'u33dc',source:'manual'});
 await p.saveWithLock({id:'home',lat:48.85,lon:2.35,location:null});assert.equal(p.resolve('home').geohash,encode(48.85,2.35,3));assert.equal(p.get('home').location,undefined);assert.equal(p.get('home').homeFallback.geohash,'sv8wp');
 const q=await pins(p.store,area);assert.equal(q.resolve('home').geohash,encode(48.85,2.35,3));assert.equal(q.get('home').centerMode,'fixed');
});
await test('Explicit device/manual area only releases fixed HOME after a valid fix; expiry uses saved Geo-IP',async()=>{
 const area=new Area(),p=await pins(new Store(),area);await p.bootstrapLocation(location);await p.saveWithLock({id:'home',lat:48.85,lon:2.35,location:null});assert.equal(await p.useHomeAreaWithLock(),false);assert.equal(p.get('home').centerMode,'fixed');
 area.set({geohash:'u33dc',source:'device',acquiredAt:Date.now()-120000});assert.equal(await p.useHomeAreaWithLock(),false);assert.equal(p.get('home').centerMode,'fixed');
 area.set({geohash:'u33dc',source:'device',acquiredAt:Date.now()});await p.useHomeAreaWithLock();assert.equal(p.resolve('home').geohash,'u33');assert.equal(p.get('home').location.geohash,'sv8wp');
 area.set({geohash:'u33dc',source:'device',acquiredAt:Date.now()-120000});assert.equal(p.resolve('home').geohash,'sv8');
 area.set({geohash:'u09tv',source:'manual'});await p.useHomeAreaWithLock();assert.equal(p.resolve('home').geohash,'u09');
});
await test('Toggling HOME and changing its name/range preserves a valid fixed center',async()=>{
 const p=await pins();await p.saveWithLock({id:'home',lat:48.85,lon:2.35,location:null});await p.saveWithLock({id:'home',name:'My HOME',precision:4,enabled:false});assert.equal(p.get('home').lat,48.85);assert.equal(p.get('home').centerMode,'fixed');assert.equal(p.resolve('home'),undefined);await p.saveWithLock({id:'home',enabled:true});assert.equal(p.resolve('home').geohash,encode(48.85,2.35,4));
});
await test('Generated cell resolution never invents finer source precision when range changes',async()=>{
 const p=await pins();await p.bootstrapLocation({...location,geohash:'sv8'});for(const row of p.list()){await p.saveWithLock({id:row.id,precision:5});assert.equal(p.resolve(row.id).precision,3);}const d=districts(p)[0];await p.saveWithLock({id:d.id,lat:48.85,lon:2.35});assert.equal(p.resolve(d.id).precision,5);assert.equal(p.get(d.id).location,undefined);
});
await test('Stale cross-tab editors cannot recreate a deleted generated Pin',async()=>{
 const store=new Store(),a=await pins(store);await a.bootstrapLocation(location);const b=await pins(store),row=districts(b)[0];await a.removeWithLock(row.id);await assert.rejects(b.saveWithLock({id:row.id,name:'Stale edit'}));assert.equal(JSON.parse(store.getItem(key(row.id))).deleted,true);const q=await pins(store);assert.equal(q.needsBootstrap(),false);
});
await test('An actual still-open 077 collection deletes a newly generated 078 Pin without resurrection',async()=>{
 const oldModule=await moduleFor(path.resolve(root,'../../parent077/app/assets/pins.js'));if(oldModule.status!=='evaluated')await oldModule.evaluate();
 const LegacyPins=oldModule.namespace.PinCollection;
 const store=new Store(),p=await pins(store);await p.bootstrapLocation(location);const target=districts(p)[0];assert.equal(target.bootstrapCompleted,true);
 const legacy=new LegacyPins({store,area:new Area(),...geometry,paths:(hash,topic)=>['/oz/geohash/'+hash+(topic?'/'+topic:'')],freshForMs:60000});await legacy.init();
 assert.equal(legacy.get(target.id).bootstrapCompleted,true);assert.equal(await legacy.removeWithLock(target.id),true);
 const raw=JSON.parse(store.getItem(key(target.id)));assert.equal(raw.deleted,true);assert.equal(raw.bootstrapCompleted,true);
 const loaded=await pins(store);assert.equal(loaded.needsBootstrap(),false);await loaded.bootstrapLocation(location);assert.equal(loaded.get(target.id),undefined);assert.equal(loaded.list().length,4);
});
await test('Private export/import keeps bounded provenance and disabled imported choices without stale IP',async()=>{
 const p=await pins();await p.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'IL',ip:'8.8.8.8'});const snapshot=p.exportPrivate();assert.equal(p.validPrivate(snapshot),true);const q=await pins();const added=await q.restorePrivateWithLock(snapshot);assert.equal(added,4);assert.ok(districts(q).every(row=>row.enabled===false&&row.location.countryFallback));await q.bootstrapLocation(location);assert.equal(q.list().length,5);assert.ok(districts(q).every(row=>!row.enabled));assert.ok(!JSON.stringify([...q.store.values]).includes('8.8.8.8'));
});
const sourceHashes={};for(const name of ['pins.js','pin-grid-078.js','country-anchors-078.js'])sourceHashes[name]=createHash('sha256').update(await fs.readFile(path.join(root,'assets',name))).digest('hex');
const report={suite:'OZ-CLIENT-078 Pins, country fallback, durable four-cell grid',at:new Date().toISOString(),sourceRoot:root,result:checks.every(row=>row.result==='PASS')?'PASS':'FAIL',execution:'Actual modules under controlled storage, shared Web Locks and independent standard GeoHash adapter; no external network',countryAnchorCoverage:249,browserExecuted:false,sourceHashes,checks};
await fs.writeFile(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({result:report.result,checks:checks.length,failed:checks.filter(row=>row.result==='FAIL')},null,2));process.exitCode=report.result==='PASS'?0:1;
