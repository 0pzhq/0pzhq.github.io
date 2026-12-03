// Hosting contract 1. A public website visit never prepares or imports OZ-CLIENT.
const selected=Object.create(null), running=Object.create(null), available=Object.create(null);
const pending=new Map(), endpoints={client:"/app/build-info.json",web:"/website-release.json"};
let controlling,workerRevision;
const isApp=()=>/^\/app\/?$/.test(location.pathname);
const controllerRecoveryKey = "oz.host.controller-recovery.v1";
class ControllerRecoveryNavigation extends Error {}
function recoverControllerOnce() {
  // Chromium can bypass an activated worker for a hard reload. A new normal
  // navigation joins the existing registration and leaves user data intact.
  if (running.web || running.client) return false;
  try {
    if (sessionStorage.getItem(controllerRecoveryKey) === location.href) return false;
    sessionStorage.setItem(controllerRecoveryKey, location.href);
  } catch { return false; }
  location.reload();
  return true;
}
function clearControllerRecovery() {
  try { sessionStorage.removeItem(controllerRecoveryKey); } catch {}
}
async function connectHost(signal) {
  const service=navigator.serviceWorker;
  if (!service) throw Error("A secure connection with Service Worker support is required for the live client");
  const hostRevision = "?oz-host=077";
  const ready = () => service.controller?.scriptURL.endsWith(hostRevision);
  const legacy=await service.getRegistration("/app/");
  signal.throwIfAborted();
  if (legacy && new URL(legacy.scope).pathname === "/app/") {
    await service.register("/app/sw.js" + hostRevision, {scope:"/app/",updateViaCache:"none"}).catch(()=>{});
  }
  signal.throwIfAborted();
  await service.register("/oz-sw.js" + hostRevision, {scope:"/",updateViaCache:"none"});
  signal.throwIfAborted();
  if (!ready()) {
    const registration = await service.getRegistration(location.href);
    signal.throwIfAborted();
    const matchingActive = () => {
      if (registration?.active?.state !== "activated") return false;
      const script = new URL(registration.active.scriptURL);
      return script.origin === location.origin &&
        ["/oz-sw.js", "/app/sw.js"].includes(script.pathname) && script.search === hostRevision;
    };
    await new Promise((resolve,reject)=>{
      const repair = setTimeout(()=>{
        if (!service.controller && matchingActive() && recoverControllerOnce()) {
          done();
          reject(new ControllerRecoveryNavigation());
        }
      },1500);
      function done(){
        clearTimeout(repair);
        service.removeEventListener("controllerchange",change);
        signal.removeEventListener("abort",abort);
      }
      function change(){if(ready()){done();resolve();}}
      function abort(){done();reject(signal.reason);}
      service.addEventListener("controllerchange",change);
      signal.addEventListener("abort",abort,{once:true});
      change();
    });
  }
  clearControllerRecovery();
}
async function controller() {
  if (controlling) return controlling;
  const deadline=new AbortController();
  let timer;
  const timeout=new Promise((_,reject)=>{
    timer=setTimeout(()=>{
      const error=Error("Timed out waiting for the OZ host");
      deadline.abort(error);
      reject(error);
    },15000);
  });
  controlling=Promise.race([connectHost(deadline.signal),timeout])
    .finally(()=>clearTimeout(timer))
    .catch(err=>{controlling=null;throw err;});
  return controlling;
}
async function command(op,name) {
  await controller();
  async function send(worker){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>finish(null,Error("OZ host did not respond")),45000);
      function finish(value,error){clearTimeout(timer);channel.port1.close();if(error)reject(error);else resolve(value);}
      channel.port1.onmessage=event=>event.data.error?finish(null,Error(event.data.error)):finish(event.data);
      worker.postMessage({op,name},[channel.port2]);
    });
  }
  return send(navigator.serviceWorker.controller);
}
async function prepare(name) {
  if (selected[name]) return selected[name];
  if (!pending.has(name)) {
    const task = (async () => {
      let result = await command("prepare", name);
      if (name === "web") {
        const current = await published(name).catch(() => null);
        if (current && current.version !== result.version) {
          await command("update", name);
          result = await command("prepare", name);
          if (result.version !== current.version) throw Error("The website changed during startup. Reload to open the current release.");
        }
      } else {
        workerRevision = result.workerRevision;
      }
      return selected[name] = result.version;
    })();
    pending.set(name, task.finally(() => pending.delete(name)));
  }
  return pending.get(name);
}
function url(name,path) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (!selected[name]) throw Error("OZ "+name+" has not been prepared");
  return "/_oz/run/"+name+"/"+selected[name]+path;
}
async function published(name) {
  const response=await fetch(endpoints[name],{cache:"no-store",signal:AbortSignal.timeout(6000)});
  if(!response.ok)throw Error("Release information unavailable");
  const data=await response.json();
  if(data.component!==name || data.hostContract!==1 || !/^\d{3,}$/.test(data.version)) throw Error("Incompatible hosting contract");
  available[name]=data.version;
  return data;
}
function active(name) {
  running[name]=selected[name];
  document.documentElement.dataset[name==="web"?"ozWebVersion":"ozClientVersion"]=running[name];
  dispatchEvent(new CustomEvent("oz:component-active",{detail:{name,version:running[name]}}));
}
async function update(name) {
  const {version:ready}=await command("update",name);
  available[name]=ready;
  if (ready!==running[name]) location.reload();
}
function failure(name,error,link=location.href) {
  if (error instanceof ControllerRecoveryNavigation) return;
  try{globalThis.OZGTM?.failure(name,"delivery");}catch{}
  console.warn("OZ "+name+" startup",error);
  const box=document.createElement("aside");box.setAttribute("role","status");box.dataset.ozDeliveryError=name;
  const label=document.createElement("span");label.textContent=(name==="client"?"OZ client":"Website features")+" could not open. ";
  const retry=document.createElement("a");retry.textContent="Retry";retry.href=link;
  retry.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();location.assign(retry.href);});
  box.append(label,retry);document.body.prepend(box);
}
window.ozShipping={hostContract:1,get workerRevision(){return workerRevision;},
  workerURL(path){if(!workerRevision)throw Error("Worker graph not prepared");return new URL("/_oz/workers/"+workerRevision+"/app/assets/"+path,location.origin);},
  selected,running,available,prepare,published,active,update,url,failure,
  async status(){await Promise.allSettled(Object.keys(running).map(published));return {running:{...running},published:{...available},hostContract:1};}};
addEventListener("oz:client-ready",()=>active("client"),{once:true});
async function directClient() {
  await prepare("client");
  const res=await fetch(url("client","/app/shell.json"));
  if(!res.ok) throw Error("Client shell is unavailable");
  const shell=await res.json();
  if(shell.hostContract!==1) throw Error("Incompatible client shell");
  // The static document can come from an older ordinary navigation or an offline fallback.
  document.body.innerHTML=shell.body;
  for (const stylesheet of document.querySelectorAll("link[rel=stylesheet]")) stylesheet.remove();
  for (const href of shell.css) {
    const link=document.createElement("link");link.rel="stylesheet";link.href=href;link.dataset.ozClientStyle="";document.head.append(link);
  }
  try{
    const old=sessionStorage.getItem("oz.host.migrationOffer");
    if(old){window.ozInitialOffer=JSON.parse(old);sessionStorage.removeItem("oz.host.migrationOffer");}
  }catch{}
  const address=new URL(location.href);
  if(address.searchParams.has("oz-upgrade")){address.searchParams.delete("oz-upgrade");history.replaceState(history.state,"",address);}
  for(const path of shell.modules) await import(url("client",path));

}
async function website() {
  await prepare("web");
  await import(url("web","/oz-031/runtime.js"));
  active("web");
}
// A client can open and render with an unavailable website. A direct public page already contains its full content.
if(isApp()){
  let retrying = false;
  try{await directClient();}catch(error){retrying=error instanceof ControllerRecoveryNavigation;failure("client",error);}
  if (!retrying) try{await website();}catch(error){failure("web",error);}
}else{
  try{await website();}catch(error){failure("web",error);}
}
