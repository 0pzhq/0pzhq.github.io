// Both worker scopes share these caches. Only completed component snapshots are published.
const metadata = {web: "/website-release.json", client: "/app/build-info.json"};
const controlCache = "oz-delivery-control-v1", objectCache = "oz-delivery-objects-v1";
const sharedCache = "oz-delivery-host-v1";
const sharedShellPaths = ["/_oz/boot.mjs", "/_oz/legacy.mjs"];
const introductionResources = {
  "/oz-031/verify-schnorr.mjs":"86c7910f8d1650f9f6bea2ef334fafd831f6972e0b30e1ddfc1f13e28414623a",
  "/oz-031/secp256k1.wasm":"5cbbcb8adc7acc3b78a3fd31c76d573302705ff5fd714d03f5a2602591197cb5"
};
const isSharedPath = path => sharedShellPaths.includes(path) || Object.hasOwn(introductionResources,path);
const staged = new Map(), acquiring = new Map(), snapshots = new Map(), pins = new Map();
// OZ-WEBSITE-QUOTA-RECOVERY-001
const quotaExceeded = error => error?.name === "QuotaExceededError";
const virtual = /^\/_oz\/run\/(web|client)\/(\d{3,})(\/.*)$/;
const delay = ms => AbortSignal.timeout(ms);
const key = (name, version) => "/_oz/state/" + name + "/" + version;
const assetKey = (name, revision, path) => "/_oz/objects/"+name+"/"+revision+path;
const json = value => new Response(JSON.stringify(value), {headers: {"Content-Type":"application/json"}});
async function stored(path) {
  const entry = await (await caches.open(controlCache)).match(path);
  return entry ? entry.json() : null;
}
async function remember(path, data) {
  await (await caches.open(controlCache)).put(path, json(data));
}
function documentPin(id, component) { return "/_oz/windows/"+id+"/"+component; }
async function bind(id, component, version) {
  if (!id) return;
  const path=documentPin(id,component);
  pins.set(path,version);
  try { await remember(path,version); }
  catch(error) {
    if (component!=="web" || !quotaExceeded(error)) throw error;
    // Reclaim only records of closed website clients, never live pins or snapshots.
    await prunePins("web");
    await remember(path,version);
  }
}
async function bound(id,name) {
  if (!id) return null;
  const path=documentPin(id,name);
  if (pins.has(path)) return pins.get(path);
  const saved=await stored(path);
  if (saved) { pins.set(path,saved); return saved; }
  const client=await self.clients.get(id);
  const match=client && virtual.exec(new URL(client.url).pathname);
  return match && match[1]===name ? match[2] : null;
}
async function published(name) {
  const response=await fetch(metadata[name], {cache:"no-store", redirect:"error",signal:delay(12000)});
  if (!response.ok) throw Error("Cannot read "+name+" release");
  const manifest=await response.json();
  const path=name==="web"?"/oz-031/web-resources.json":"/app/resources.json";
  if (manifest.schema!==1 || manifest.component!==name || manifest.hostContract!==1 ||
      !/^\d{3,}$/.test(manifest.version) || manifest.resources!==path) throw Error("Incompatible "+name+" release");
  return manifest;
}
async function inventory(name,meta) {
  const response=await fetch(meta.resources,{cache:"no-store",redirect:"error",signal:delay(15000)});
  if (!response.ok) throw Error("Resource list unavailable");
  const data=await response.json();
  if(data.component!==name || data.version!==meta.version || !data.files || !Array.isArray(data.core) ||
     !data.core.every(p=>typeof p==="string" && p.startsWith("/") && Object.hasOwn(data.files,p))) throw Error("Incomplete resource list");
  return data;
}
async function snapshot(name,version) {
  const tag=key(name,version);
  if (!snapshots.has(tag)) {
    const manifest=await stored(tag);
    if (!manifest) throw Error("Snapshot unavailable: "+name+" "+version);
    snapshots.set(tag,manifest);
  }
  return snapshots.get(tag);
}
// Read exact HTML bytes through the binary endpoint, outside HTML edge transforms.
function rawPath(path) { return path === "/app/index.html" ? "/app/_host/index.bin" : path.endsWith("/index.html") ? path.slice(0, -"index.html".length) : path; }
async function obtain(name,manifest,path,staging=false) {
  const details=manifest.files[path];
  if (!details) throw Error("Unknown resource "+path);
  const [revision,size]=details, id=assetKey(name,revision,path);
  const cache=await caches.open(objectCache);
  if (await cache.match(id)) return;
  if (acquiring.has(id)) return acquiring.get(id);
  const task=(async()=>{
    // A missing old lazy resource can be repaired from a newer publication only when its revision agrees.
    const markedData=path==="/app/shell.json" || path.startsWith("/oz-031/routes/");
    const marked=markedData || /\.(?:m?js|css|html)$/.test(path);
    let observed;
    if (!staging && !marked) {
      const meta=await published(name);
      observed=meta.version;
      const current=meta.version===manifest.version ? manifest : await snapshot(name,meta.version).catch(()=>inventory(name,meta));
      if (current.files[path]?.[0]!==revision) throw Error("Resource retired in current publication: "+path);
    }
    const response=await fetch(rawPath(path),{cache:"no-store",redirect:"error",signal:delay(25000)});
    if (!response.ok) throw Error("Missing "+path);
    const bytes=await response.arrayBuffer();
    if (bytes.byteLength!==size) throw Error("Incomplete "+path);
    const headers=new Headers(response.headers);
    if (/\.(m?js|css|html)$/.test(path)) {
      const tail=new TextDecoder().decode(bytes.slice(-75));
      const expected=path.endsWith(".html") ? "<!-- OZ resource "+revision+" -->" : "/* OZ resource "+revision+" */";
      if (!tail.trimEnd().endsWith(expected)) throw Error("Wrong resource revision "+path);
      if (/\.m?js$/.test(path) && !/(javascript|ecmascript)/i.test(headers.get("content-type")||"")) throw Error("Invalid module type "+path);
    } else if (markedData) {
      const parsed=JSON.parse(new TextDecoder().decode(bytes));
      if (parsed && !Array.isArray(parsed) && typeof parsed==="object" && parsed._ozResource!==revision) throw Error("Wrong data revision "+path);
    }
    if (observed && (await published(name)).version!==observed) throw Error("Publication changed during data transfer");
    if (path.endsWith(".html")) headers.set("Content-Type", "text/html; charset=utf-8");
    headers.delete("Content-Encoding"); headers.delete("Content-Length");
    headers.set("Cache-Control","no-store");
    try { await cache.put(id,new Response(bytes,{headers})); }
    catch(error) {
      if (name!=="web" || staging || !quotaExceeded(error)) throw error;
      // All validation above still applies. Keep bytes only for these callers;
      // a later request must fetch and validate again if storage remains full.
      return {bytes,headers,cacheError:error};
    }
  })();
  acquiring.set(id,task);
  try {return await task;} finally {acquiring.delete(id);}
}
async function stage(name) {
  if (staged.has(name)) return staged.get(name);
  const task=(async()=>{
    const meta=await published(name), version=meta.version;
    const current=await stored(key(name,"current"));
    const committed=await stored(key(name,version));
    const candidate=committed || await inventory(name,meta);
    const queue=[...candidate.core];
    async function next() {
      while (queue.length) {
        const transient=await obtain(name,candidate,queue.pop(),true);
        // A staging call can join an existing lazy acquisition. It must not
        // count an uncached response as a durably prepared core resource.
        if (transient) throw transient.cacheError;
      }
    }
    await Promise.all(Array.from({length:6},next));
    if (!committed) {
      const confirmation=await published(name);
      if (version!==confirmation.version) throw Error("Publication changed while preparing");
      await remember(key(name,version),candidate);
    }
    if (candidate.workers) {
      await remember(key("workers",candidate.workerRevision),{version:candidate.version, files:candidate.workers});
    }
    snapshots.set(key(name,version),candidate);
    if (current!==version) {
      if (current) await remember(key(name,"previous"),current);
      await remember(key(name,"current"),version);
    }
    return version;
  })();
  staged.set(name,task);
  try { return await task; } finally { staged.delete(name); }
}
async function ready(name) {
  try { return await stage(name); }
  catch(error) {
    const previous=await stored(key(name,"current"));
    // A previous snapshot still permits offline use. When a new website
    // publication can be read, surface its staging error on the current page.
    if (previous && name === "web") {
      const online = await published(name).catch(() => null);
      if (online && online.version !== previous) throw error;
    }
    if (previous) return previous;
    throw error;
  }
}
async function resource(name,version,path) {
  return fromSnapshot(name,await snapshot(name,version),path);
}
async function fromSnapshot(name,manifest,path) {
  if (isSharedPath(path)) return shared(path);
  const transient=await obtain(name,manifest,path);
  if (transient) return new Response(transient.bytes,{headers:transient.headers});
  const resp=await (await caches.open(objectCache)).match(assetKey(name,manifest.files[path][0],path));
  if (!resp) throw Error("Missing cached resource "+path);
  // A synthetic response keeps the virtual module URL as import.meta.url for nested imports and workers.
  return new Response(resp.body,{headers:resp.headers});
}
async function introductionResource(cache,path) {
  const digest=introductionResources[path];
  const id="/_oz/host-objects/"+digest+path;
  const saved=await cache.match(id);
  if (saved) return saved;
  if (!acquiring.has(id)) {
    const task=(async()=>{
      async function verified(response) {
        if (!response?.ok) return null;
        const bytes=await response.arrayBuffer();
        const hash=await crypto.subtle.digest("SHA-256",bytes);
        const hex=Array.from(new Uint8Array(hash),byte=>byte.toString(16).padStart(2,"0")).join("");
        if (hex!==digest) return null;
        const headers=new Headers(response.headers);
        headers.delete("Content-Encoding"); headers.delete("Content-Length");
        return new Response(bytes,{headers});
      }
      // An earlier host may already have the same verifier. Check it before reuse.
      const inherited=await verified(await cache.match(path));
      const response=inherited || await verified(await fetch(path,{
        cache:"no-store",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:delay(4500)
      }));
      if (!response) throw Error("Introduction verifier integrity check failed: "+path);
      await cache.put(id,response);
    })().finally(()=>acquiring.delete(id));
    acquiring.set(id,task);
  }
  await acquiring.get(id);
  return cache.match(id);
}
async function shared(path) {
  const cache=await caches.open(sharedCache);
  const saved=Object.hasOwn(introductionResources,path) ? await introductionResource(cache,path) : await cache.match(path);
  if (saved) {
    const headers=new Headers(saved.headers);
    headers.delete("Content-Encoding"); headers.delete("Content-Length");
    return new Response(saved.body,{headers});
  }
  throw Error("Host contract resource missing "+path);
}
async function prunePins(component) {
  const live=new Set((await self.clients.matchAll({includeUncontrolled:true,type:"all"})).map(c=>c.id));
  const db=await caches.open(controlCache);
  for (const req of await db.keys()){
    const path=new URL(req.url).pathname;
    if (path.startsWith("/_oz/windows/") && (!component || path.endsWith("/"+component)) && !live.has(path.split("/")[3])) {
      // Quota recovery must also preserve clients that appeared after matchAll.
      if (component && await self.clients.get(path.split("/")[3])) continue;
      await db.delete(req); pins.delete(path);
    }
  }
}
const storageLock="oz-delivery-snapshots-v1";
const guarded=fn=>self.navigator.locks ? self.navigator.locks.request(storageLock,{mode:"shared"},fn) : fn();
async function trimSnapshots() {
  if (!self.navigator.locks) return;
  await self.navigator.locks.request(storageLock,{mode:"exclusive",ifAvailable:true},async lock=>{
    if (!lock) return;
    const stamp="/_oz/state/last-cleanup";
    if (Date.now() - Number(await stored(stamp)) < 86400000) return;
    await prunePins();
    const db=await caches.open(controlCache), objects=await caches.open(objectCache);
    const state=(await db.keys()).map(r=>new URL(r.url).pathname);
    const retain=new Set(), workerRevisions=new Set(), resources=new Set();
    for(const name of ["web","client"]){
      for(const position of ["current","previous"]){
        const version=await stored(key(name,position));
        if(version)retain.add(key(name,version));
      }
      for(const pin of state.filter(path=>path.startsWith("/_oz/windows/") && path.endsWith("/"+name))){
        const version=await stored(pin);
        if(version)retain.add(key(name,version));
      }
    }
    for(const client of await self.clients.matchAll({includeUncontrolled:true,type:"all"})){
      const path=new URL(client.url).pathname, module=virtual.exec(path);
      if(module)retain.add(key(module[1],module[2]));
      const worker=/^\/_oz\/workers\/(\d+)\//.exec(path);
      if(worker)workerRevisions.add(worker[1]);
    }
    function keepFiles(name,files){
      for(const [path,[revision]] of Object.entries(files)) resources.add(assetKey(name,revision,path));
    }
    for(const path of retain){
      const manifest=await stored(path);
      if(!manifest)continue;
      keepFiles(manifest.component,manifest.files);
      if(manifest.workerRevision)workerRevisions.add(manifest.workerRevision);
    }
    for(const rev of workerRevisions){
      const path=key("workers",rev);
      retain.add(path);
      const worker=await stored(path);
      if(worker)keepFiles("client",worker.files);
    }
    for(const path of state){
      if(/^\/_oz\/state\/(web|client|workers)\/\d+$/.test(path) && !retain.has(path)){
        await db.delete(path); snapshots.delete(path);
      }
    }
    for(const request of await objects.keys()){
      if(!resources.has(new URL(request.url).pathname))await objects.delete(request);
    }
    await remember(stamp,Date.now());
  });
}

self.addEventListener("install",event=>event.waitUntil(guarded(async()=>{
  const cache=await caches.open(sharedCache);
  await cache.addAll(sharedShellPaths.map(path=>new Request(path,{cache:"reload"})));
  if (new URL(self.registration.scope).pathname==="/app/") await stage("client");
  await self.skipWaiting();
})));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  await self.clients.claim();
  await prunePins();
  if (new URL(self.registration.scope).pathname==="/app/") {
    for (const client of await self.clients.matchAll({type:"window"})) {
      const url=new URL(client.url);
      if (url.pathname==="/app/" && url.searchParams.has("oz-upgrade")) {
        url.searchParams.delete("oz-upgrade"); await client.navigate(url.href).catch(()=>{});
      }
    }
  }
})()));
self.addEventListener("message",event=>{
  const {op,name}=event.data||{}, port=event.ports[0];
  if (!port || !Object.hasOwn(metadata,name) || !["prepare","update"].includes(op)) return;
  event.waitUntil(guarded(async()=>{
    try {
      const version=op==="update"?await stage(name):await ready(name);
      if (op==="prepare") await bind(event.source.id,name,version);
      const manifest=await snapshot(name,version);
      port.postMessage({version,workerRevision:manifest.workerRevision});
    } catch(error) {port.postMessage({error:String(error.message||error)});}
  }).then(()=>trimSnapshots()).catch(error=>console.warn("OZ delivery maintenance",error.message)));
});
function pagePath(path){ return path.endsWith("/") ? path+"index.html" : path; }
async function navigation(event,path) {
  try {
    const response=await fetch(event.request,{cache:"no-cache"});
    if (response.ok || response.status<500) return response;
    throw Error("Offline");
  } catch(error) {
    const name=path.startsWith("/app/") || path==="/app"?"client":"web";
    const version=await stored(key(name,"current"));
    if (!version) throw error;
    const main=name==="client"?"/app/index.html":"/index.html";
    const target=pagePath(path), mf=await snapshot(name,version);
    if (mf.files[target]) {
      try {return await resource(name,version,target);} catch {}
    }
    return resource(name,version,main);
  }
}
async function legacy(event,path) {
  for (const cacheName of (await caches.keys()).filter(n=>n.startsWith("oz-shell::"))) {
    const saved=await (await caches.open(cacheName)).match(new URL(path,self.location.origin));
    if (saved) return saved;
  }
  const response=await fetch(event.request);
  if (response.ok && !/text\/html/i.test(response.headers.get("Content-Type")||"")) return response;
  const tab=event.clientId && await self.clients.get(event.clientId);
  if (tab?.type==="window" && new URL(tab.url).pathname==="/app/" && !await bound(tab.id,"client")) {
    try {await stage("client");await tab.navigate(tab.url);} catch {}
  }
  return new Response("Previous OZ resource is unavailable",{status:410});
}
async function deliver(event,url) {
  const path=url.pathname, match=virtual.exec(path);
  if (match) return resource(match[1],match[2],match[3]);
  const worker=/^\/_oz\/workers\/(\d{3,})(\/app\/assets\/.*)$/.exec(path);
  if (worker) {
    const graph=await stored(key("workers",worker[1]));
    if(!graph?.files[worker[2]]) throw Error("Unknown network worker dependency");
    return fromSnapshot("client",graph,worker[2]);
  }
  if (isSharedPath(path)) return shared(path);
  if (event.request.mode==="navigate") return navigation(event,path);
  if (path===metadata.web || path===metadata.client) return fetch(event.request,{cache:"no-store"});
  if (path.startsWith("/app/catalog/") || path.startsWith("/oz-031/topics/") || path==="/network.json") return fetch(event.request);
  if (/\.[0-9a-f]{12,}\.(js|mjs|css)$/.test(path)) return legacy(event,path);
  const name=path.startsWith("/app/")?"client":"web";
  const version=await bound(event.clientId,name);
  if (version) {
    if ((await snapshot(name,version)).files[path]) return resource(name,version,path);
    if (/^\/(?:app\/assets|assets|oz-031)\/.+\.(?:m?js|css|wasm)$/.test(path)) throw Error("Resource outside the active component");
  }
  return fetch(event.request);
}
self.addEventListener("fetch",event=>{
  const url=new URL(event.request.url);
  if (event.request.method!=="GET" || url.origin!==self.location.origin) return;
  event.respondWith(guarded(()=>deliver(event,url)).catch(error=>new Response(error.message,{status:503,headers:{"Cache-Control":"no-store","Content-Type":"text/plain"}})));
});
