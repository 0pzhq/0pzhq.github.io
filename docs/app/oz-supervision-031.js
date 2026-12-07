const healthCache="oz-network-supervision-028", stateKey=new URL("/app/.network-health",self.location.origin).href;
let checked=0;
self.addEventListener("message",e=>{
 if(e.data?.type!=="oz-031-health" || !e.source?.url || new URL(e.source.url).origin!==self.location.origin)return;
 const {state,lastRx,at,worker,generation}=e.data;
 e.waitUntil(caches.open(healthCache).then(c=>c.put(stateKey,Response.json({state,lastRx,at,worker,generation}))));
});
async function supervise(force){
 if(!force && Date.now()-checked<30000)return;checked=Date.now();
 const m=await(await caches.open(healthCache)).match(stateKey),s=m&&await m.json();
 if(s?.state==="READY" && Date.now()-s.lastRx<45000 && Date.now()-s.worker<30000 && !force)return;
 const windows=await clients.matchAll({type:"window",includeUncontrolled:true});for(const w of windows)w.postMessage({type:"oz-031-validate"});
 try{const {loadManifest}=await importManifest();const net=await loadManifest(AbortSignal.timeout(4500));
 const health=[...net.values()].find(s=>s.mqtt?.health)?.mqtt.health;if(health){const r=await fetch(health,{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(4500)});await r.text();}}catch{}
}
const importManifest=async()=>({loadManifest:self.ozLoadManifest});
self.addEventListener("activate",e=>e.waitUntil(supervise(true)));
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.waitUntil(supervise(false))});
self.addEventListener("sync",e=>{if(e.tag==="oz-031-network")e.waitUntil(supervise(true))});

/* OZ resource 691591209686572369 */
