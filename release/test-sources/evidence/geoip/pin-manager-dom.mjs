// Focused application-event tests with a limited DOM adapter, not browser/visual QA.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
import {makeEnvironment} from '../../work/support076/qualification/bootstrap/dom_environment.mjs';
const root=path.resolve(process.argv[2]??'work/client078'),reportPath=path.resolve(process.argv[3]??'evidence/geoip/pin-manager-dom-results.json');
const checks=[];const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function test(name,fn){try{await fn();checks.push({name,result:'PASS'});}catch(error){checks.push({name,result:'FAIL',error:error.stack});}}
async function eventually(fn,ms=1000){const end=Date.now()+ms;while(!fn()&&Date.now()<end)await sleep(1);assert.ok(fn(),'condition did not settle');}
const alphabet='0123456789bcdefghjkmnpqrstuvwxyz';
function encode(lat,lon,precision){let a=[-90,90],b=[-180,180],value=0,bits=0,hash='',even=true;while(hash.length<precision){const r=even?b:a,n=even?lon:lat,mid=(r[0]+r[1])/2;value=(value<<1)+(n>=mid?1:0);r[n>=mid?0:1]=mid;even=!even;if(++bits===5){hash+=alphabet[value];bits=0;value=0;}}return hash;}
function bounds(hash){let a=[-90,90],b=[-180,180],even=true;for(const ch of hash){const v=alphabet.indexOf(ch);if(v<0)throw Error('invalid hash');for(let k=4;k>=0;k--){const r=even?b:a;r[(v>>k)&1?0:1]=(r[0]+r[1])/2;even=!even;}}return{south:a[0],north:a[1],west:b[0],east:b[1]};}
class Store{constructor(){this.values=new Map();}get length(){return this.values.size;}key(i){return [...this.values.keys()][i]??null;}getItem(k){return this.values.get(k)??null;}setItem(k,v){this.values.set(k,String(v));}removeItem(k){this.values.delete(k);}}
class Area extends EventTarget{snapshot={state:'IDLE',area:null};context(){const area=this.snapshot.area,age=Date.now()-area?.acquiredAt;return area?.status==='stale'||area?.source==='device'&&(age>=900000||age < -5000)?undefined:area;}explain(){}clear(){this.snapshot={state:'IDLE',area:null};this.dispatchEvent(new Event('change'));}setManual(hash){this.snapshot={state:'MANUAL',area:{source:'manual',geohash:hash,precision:hash.length,acquiredAt:Date.now()}};this.dispatchEvent(new Event('change'));return true;}}
class Geo extends EventTarget{snapshot={state:'idle'};requests=[];requestLocation(options){this.requests.push(options);this.snapshot={state:'querying'};this.dispatchEvent(new Event('change'));}set(snapshot){this.snapshot=snapshot;this.dispatchEvent(new Event('change'));}}
function augmentDOM(env){const proto=env.Element.prototype;
  Object.defineProperty(proto,'innerHTML',{configurable:true,set(value){this.replaceChildren();const stack=[this],voids=new Set(['input','br','hr','img','meta','link']);for(const token of String(value).match(/<[^>]+>|[^<]+/g)??[]){if(token.startsWith('</')){const tag=token.slice(2,-1).trim().toUpperCase();while(stack.length>1){const last=stack.pop();if(last.tagName===tag)break;}continue;}if(token.startsWith('<')){const match=/^<([\w-]+)([\s\S]*?)\/?\s*>$/.exec(token);if(!match)continue;const node=this.ownerDocument.createElement(match[1]);for(const a of match[2].matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))node.setAttribute(a[1],a[2]??a[3]??a[4]??'');stack.at(-1).append(node);if(!voids.has(match[1]))stack.push(node);}else stack.at(-1).append(token);}}});
  Object.defineProperty(proto,'options',{configurable:true,get(){return this.children.filter(child=>child.tagName==='OPTION');}});
  Object.defineProperty(proto,'valueAsNumber',{configurable:true,get(){return this.value===''?NaN:Number(this.value);}});
  const originalRemove=proto.remove;proto.remove=function(index){if(index!==undefined&&this.tagName==='SELECT'){this.options[index]?.remove();return;}return originalRemove.call(this);};
  proto.add=function(option){this.append(option);};proto.select=function(){};
  env.document.createTextNode=text=>{const node=env.document.createElement('text');node.nodeType=3;node.textContent=text;return node;};
  const Option=function(text,value=text){const node=env.document.createElement('option');node.textContent=text;node.value=String(value);return node;};return Option;
}
async function fixture({prepare,failMap=false}={}){
  const env=makeEnvironment({tag:'html',attrs:{},children:[{tag:'body',attrs:{},children:[{tag:'section',attrs:{id:'area'},children:[]}]}]});
  const Option=augmentDOM(env),maps=[],store=new Store(),area=new Area(),geo=new Geo(),subscriptions=new EventTarget();subscriptions.status=()=>[];
  const locks={tail:Promise.resolve(),request(_name,fn){const next=this.tail.catch(()=>{}).then(fn);this.tail=next.catch(()=>{});return next;}};
  const globals={};for(const key of ['document','window','Element','HTMLElement','HTMLDialogElement','location','ResizeObserver','addEventListener','removeEventListener'])globals[key]=globalThis[key];
  const context=vm.createContext({...globals,Option,console,EventTarget,Event,CustomEvent,AbortController,AbortSignal,TextEncoder,TextDecoder,Uint8Array,URL,Response,Intl,crypto:webcrypto,setTimeout,clearTimeout,queueMicrotask});
  const modules=new Map();
  function synthetic(file,exports){const mod=new vm.SyntheticModule(Object.keys(exports),function(){for(const [key,value]of Object.entries(exports))this.setExport(key,value);},{context,identifier:file});modules.set(file,mod);return mod;}
  async function moduleFor(file){file=path.resolve(file);if(modules.has(file))return modules.get(file);
    if(file.endsWith('/_host/runtime.mjs'))return synthetic(file,{runtime:{},navigator:{locks,clipboard:{async writeText(){}}}});
    if(file.endsWith('/assets/index.js'))return synthetic(file,{aw:encode,X:bounds,at:hash=>{const b=bounds(hash);return{width:(b.east-b.west)*111,height:(b.north-b.south)*111};}});
    if(file.endsWith('/assets/preference.js'))return synthetic(file,{s:()=> 'en'});
    if(file.endsWith('/pin-map/leaflet-1.6.0.js'))return synthetic(file,{});
    if(file.endsWith('/pin-map/map.js'))return synthetic(file,{createPinMap(options){if(failMap)throw Error('Controlled tile/map resource failure');const record={options,draws:[],views:[],disposed:false};maps.push(record);return{draw:(point,hash)=>record.draws.push({point,hash}),centerView:(point,zoom)=>record.views.push({point,zoom}),fitArea:hash=>record.hash=hash,chooseCenter:()=>options.select({lat:10.1,lon:20.2}),dispose:()=>record.disposed=true};}});
    const mod=new vm.SourceTextModule(await fs.readFile(file,'utf8'),{context,identifier:file,importModuleDynamically:async(specifier,referencing)=>{const target=await moduleFor(path.resolve(path.dirname(referencing.identifier),specifier));if(target.status==='unlinked')await target.link(link);if(target.status==='linked')await target.evaluate();return target;}});modules.set(file,mod);await mod.link(link);return mod;
  }
  async function link(specifier,referencing){return moduleFor(path.resolve(path.dirname(referencing.identifier),specifier));}
  async function load(name){const mod=await moduleFor(path.join(root,'app/assets',name));if(mod.status!=='evaluated')await mod.evaluate();return mod.namespace;}
  const {PinCollection}=await load('pins.js'),pins=new PinCollection({store,area,encode,bounds,paths:hash=>['/oz/geohash/'+hash],freshForMs:900000});await pins.init();await prepare?.({pins,area,geo});
  const {installPinManager}=await load('pin-manager.js');const rootNode=env.document.querySelector('#area');installPinManager({root:rootNode,pins,area,geoip:geo,subscriptions,acquire(){},pause(){}});
  const get=id=>rootNode.querySelector('#'+id),edit=id=>rootNode.querySelector('[data-pin-id="'+id+'"] .oz-pin-edit').onclick();
  const submit=()=>get('pin-form').onsubmit(new Event('submit',{cancelable:true}));
  return{env,pins,area,geo,maps,get,edit,submit,async add(){get('pin-add').onclick();await sleep(1);}};
}
const hash='sv8wp',box=bounds(hash),geoLocation={source:'geoip',pinUsable:true,geohash:hash,country:'Israel',countryCode:'IL',provider:'DB-IP',accuracyKm:null,coordinateSource:'server-geohash-cell'};

await test('New manual Pin Save generates one real identifier and ignores a duplicate submit while persistence is busy',async()=>{
  const f=await fixture();await f.add();f.get('pin-name').value='Manual test';f.get('pin-latitude').value='31.987654321';f.get('pin-longitude').value='34.876543219';f.get('pin-latitude').oninput();let release;const original=f.pins.saveWithLock.bind(f.pins);f.pins.saveWithLock=async value=>{await new Promise(resolve=>release=resolve);return original(value);};const first=f.submit();await eventually(()=>!!release);assert.equal(f.get('pin-save').disabled,true);await f.submit();release();await first;const saved=f.pins.list().find(pin=>pin.name==='Manual test');assert.match(saved.id,/^[0-9a-f-]{36}$/);assert.equal(saved.lat,31.987654321);assert.equal(f.pins.list().length,2);assert.equal(f.get('pin-editor').open,false);
});
await test('Rename of an existing Pin preserves its exact full-precision coordinates',async()=>{
  let id;const f=await fixture({prepare:async({pins})=>{id=(await pins.saveWithLock({name:'Before',lat:31.987654321,lon:34.876543219,precision:4})).id;}});f.edit(id);f.get('pin-name').value='After';await f.submit();assert.equal(f.pins.get(id).lat,31.987654321);assert.equal(f.pins.get(id).lon,34.876543219);assert.equal(f.pins.get(id).name,'After');
});
await test('Geo-IP HOME prefill uses the source point rather than shifting to its wide routing-cell center',async()=>{
  const f=await fixture({prepare:({pins})=>pins.bootstrapLocation(geoLocation)});await f.add();assert.equal(Number(f.get('pin-latitude').value),f.pins.get('home').lat);assert.equal(Number(f.get('pin-longitude').value),f.pins.get('home').lon);f.get('pin-name').value='Same starting point';await f.submit();const pin=f.pins.list().find(pin=>pin.name==='Same starting point');assert.equal(pin.location.geohash,hash);assert.equal(pin.lat,f.pins.get('home').lat);
});
await test('City shortcut commits coordinates and Save succeeds even after tile failure',async()=>{
  const f=await fixture();await f.add();await eventually(()=>f.maps.length===1);f.get('pin-city').value='Tokyo';f.get('pin-city-go').onclick();const chosen={lat:Number(f.get('pin-latitude').value),lon:Number(f.get('pin-longitude').value)};assert.ok(chosen.lat>35&&chosen.lat<36);assert.ok(chosen.lon>139&&chosen.lon<140);f.maps[0].options.tileError();assert.ok(f.get('pin-map-status').textContent.includes('still save'));f.get('pin-name').value='Tokyo test';await f.submit();const pin=f.pins.list().find(pin=>pin.name==='Tokyo test');assert.equal(pin.lat,chosen.lat);assert.equal(pin.lon,chosen.lon);
});
await test('HOME opens the map editor and an explicit map choice persists as its fixed point',async()=>{
  const f=await fixture({prepare:({pins})=>pins.bootstrapLocation(geoLocation)});f.edit('home');assert.equal(f.get('pin-editor').open,true);assert.ok(f.get('pin-home-location'));await f.get('pin-open-map').onclick();f.maps[0].options.select({lat:48.85661234,lon:2.35221234});await f.submit();assert.equal(f.pins.get('home').centerMode,'fixed');assert.equal(f.pins.get('home').lat,48.856612);assert.equal(f.pins.get('home').location,undefined);
});
await test('Late Geo-IP reply does not replace manually typed coordinates or name',async()=>{
  const f=await fixture();await f.add();f.get('pin-name').value='Chosen';f.get('pin-name').oninput();f.get('pin-latitude').value='48.85';f.get('pin-longitude').value='2.35';f.get('pin-latitude').oninput();f.geo.set({state:'ready',location:geoLocation});assert.equal(f.get('pin-latitude').value,'48.85');assert.equal(f.get('pin-longitude').value,'2.35');assert.equal(f.get('pin-name').value,'Chosen');await f.submit();assert.equal(f.pins.list().find(pin=>pin.name==='Chosen').lat,48.85);
});
await test('Map creation failure still exposes coordinate fields and permits a valid Save',async()=>{
  const f=await fixture({failMap:true});await f.add();await eventually(()=>f.get('pin-coordinates').open);assert.ok(f.get('pin-map-status').textContent.includes('Enter coordinates'));f.get('pin-name').value='Map unavailable';f.get('pin-latitude').value='12.5';f.get('pin-longitude').value='13.5';f.get('pin-latitude').oninput();await f.submit();assert.ok(f.pins.list().some(pin=>pin.name==='Map unavailable'));
});
await test('Disabled country fallback HOME retains source-level controls and can be renamed without reactivation',async()=>{
  const f=await fixture({prepare:async({pins})=>{await pins.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'IL',country:'Israel'});await pins.saveWithLock({id:'home',enabled:false});}});const before=f.pins.get('home');f.edit('home');assert.equal(f.get('pin-precision').options.length,1);assert.equal(f.get('pin-precision').value,'3');f.get('pin-name').value='Paused home';await f.submit();assert.equal(f.pins.get('home').enabled,false);assert.equal(f.pins.get('home').location.geohash,before.location.geohash);assert.equal(f.pins.get('home').lat,before.lat);
});
await test('Location progress and retry button follow bounded bootstrap status',async()=>{
  const f=await fixture();f.geo.set({state:'querying'});assert.ok(f.get('pin-location-status').textContent.includes('Finding'));assert.equal(f.get('pin-location-retry').hidden,true);f.geo.set({state:'unresolved',error:'database_unavailable'});assert.equal(f.get('pin-location-retry').hidden,false);f.get('pin-location-retry').onclick();assert.deepEqual(JSON.parse(JSON.stringify(f.geo.requests.at(-1))),{retry:true});assert.equal(f.get('pin-location-retry').hidden,true);assert.ok(f.get('pin-location-status').textContent.includes('Finding'));
});

await test('Disabled fixed HOME editor shows its saved center even when a separate device/manual area exists',async()=>{
  const f=await fixture({prepare:async({pins,area})=>{area.setManual('u09tv');await pins.saveWithLock({id:'home',lat:31.987654321,lon:34.876543219,enabled:false});}});f.edit('home');assert.equal(Number(f.get('pin-latitude').value),31.987654321);assert.equal(Number(f.get('pin-longitude').value),34.876543219);
});

await test('Rename retains an explicitly saved requested range when source resolution is coarser',async()=>{
  let id;const f=await fixture({prepare:async({pins})=>{await pins.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'IL',country:'Israel'});id=pins.list().find(pin=>pin.name==='IL-1').id;await pins.saveWithLock({id,precision:5});}});f.edit(id);assert.equal(f.get('pin-precision').value,'3');f.get('pin-name').value='Renamed regional area';await f.submit();assert.equal(f.pins.get(id).precision,5);assert.equal(f.pins.resolve(id).precision,3);
});
await test('Stale device context cannot replace a disabled country fallback in the editor',async()=>{
  const f=await fixture({prepare:async({pins,area})=>{await pins.bootstrapLocation({source:'geoip',pinUsable:false,countryCode:'IL',country:'Israel'});await pins.saveWithLock({id:'home',enabled:false});area.snapshot={state:'STALE',area:{source:'device',status:'stale',geohash:'u09tv',precision:5,acquiredAt:Date.now()-1000000}};}});f.edit('home');assert.equal(Number(f.get('pin-latitude').value),f.pins.get('home').lat);assert.equal(f.get('pin-precision').options.length,1);
});
await test('Manual area persistence error is visible instead of leaving an unhandled submit failure',async()=>{
  const f=await fixture();f.pins.useHomeAreaWithLock=async()=>{throw Error('Controlled storage failure');};f.get('area-manual').value='sv8wp';await f.get('area-manual-form').onsubmit(new Event('submit',{cancelable:true}));assert.ok(f.get('area-action').textContent.includes('Save failed'));
});
const sourceHashes={};for(const name of ['pin-manager.js','pins.js'])sourceHashes[name]=createHash('sha256').update(await fs.readFile(path.join(root,'app/assets',name))).digest('hex');
const report={suite:'OZ-CLIENT-078 Pin manager DOM/event contracts',result:checks.every(row=>row.result==='PASS')?'PASS':'FAIL',checks,sourceHashes,actualUIAndPinModules:true,domAdapter:'limited dependency-free DOM with HTML-template parsing, input/select/dialog adapters',mapAdapter:'controlled callback adapter; no native Leaflet or rendering',browserExecuted:false,visualQA:false};await fs.writeFile(reportPath,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({result:report.result,checks:checks.length,failed:checks.filter(row=>row.result==='FAIL')}));process.exitCode=report.result==='PASS'?0:1;
