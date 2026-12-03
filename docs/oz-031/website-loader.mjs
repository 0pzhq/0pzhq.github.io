import {webText,registerWebMessages} from "./web-text.mjs";
import {stageFor} from "./oz-pnb-stage.mjs";
// OZ-WEBSITE-PUBLICATION-RECOVERY-001
// An uncached lazy route may belong to a publication the origin has retired.
// Only the host may commit a replacement; never mix its new bytes into this one.
const publicationUpdates = new Set();
async function refreshWebsitePublication(active) {
  const shipping=window.ozShipping, pinned=shipping?.selected?.web;
  if(!pinned || !active() || typeof shipping.published!=="function" || typeof shipping.update!=="function")return false;
  try {
    const published=await shipping.published("web");
    if(!active() || !published?.version || published.version===pinned)return false;
    const transition=pinned+":"+published.version;
    if(publicationUpdates.has(transition))return false;
    publicationUpdates.add(transition);
    await shipping.update("web");
    // update reloads only after a different complete snapshot has been verified.
    // Same-version or failed staging must leave the existing retry UI available.
    return !!shipping.available?.web && shipping.available.web!==(shipping.running?.web || pinned);
  } catch {return false;}
}
const localized = {"hi":{"url":"/assets/locale-hi.mjs","legacy":["/assets/copy-hi.js.mjs","/assets/edition-in-hi.js.mjs"]},"es":{"url":"/assets/locale-es.mjs","legacy":["/assets/copy-es.js.mjs","/assets/edition-global-es.js.mjs"]},"ko":{"url":"/assets/locale-ko.mjs","legacy":["/assets/copy-ko.js.mjs","/assets/edition-kr-ko.js.mjs"]},"ja":{"url":"/assets/locale-ja.mjs","legacy":["/assets/copy-ja.js.mjs","/assets/edition-jp-ja.js.mjs"]},"zh-hans":{"url":"/assets/locale-zh-hans.mjs","legacy":["/assets/copy-zh-hans.js.mjs","/assets/edition-global-zh-hans.js.mjs"]},"pt-br":{"url":"/assets/locale-pt-br.mjs","legacy":["/assets/copy-pt.js.mjs","/assets/edition-br-pt.js.mjs"]}};
// Route modules run inside their own abortable scope and share only this route's website state.
const object = value => !!value && typeof value === "object" && !Array.isArray(value);
const isLocale = path => /\/(?:localization\.|oz-042-(?:en|he|ru|locale-core)\.)/.test(path);
const importResource = (path, attempt) => import(window.ozShipping.url("web", path)+(attempt ? "?oz-retry="+attempt : ""));
function localeFor(path) {
  const first=path.split("/")[1];
  return ({pt:"pt-br",zh:"zh-hans"})[first] || (["hi","es","ko","ja","ru","he","de","fr","it","pl","uk","nl","el","cs","sv"].includes(first) ? first : "en");
}
export async function websiteRoute053({url,root,signal,current,fetchRoute,scope,mount,workspace,finish,enter,suppressReports=false}) {
  const requested=localeFor(url.pathname);
  let generation=0, fallback=false, effective=requested, routeScope, publicationChecked=false;
  const aborted=()=>signal.aborted || !current();
  signal.addEventListener("abort",()=>routeScope?.abort(),{once:true});
  function report(error,stage,resource,recovered=false) {
    if(!suppressReports)try { globalThis.OZGTM?.failure("web","module"); } catch {}
    console.warn("OZ website initialization",{version:window.ozShipping.selected.web,requested,effective,stage,resource,
      fallbackAttempted:fallback,fallbackSucceeded:recovered,exception:error?.name,stack:error?.stack},error);
  }
  function recovery(action,message,container=root) {
    const status=document.createElement("aside");status.className="oz-site-recovery";status.dataset.ozRetry="";
    status.dataset.ozRecovery=message==="Showing English. The selected language is unavailable." ? "fallback" : "failure";
    const label=document.createElement("span");label.textContent=webText(requested,message);
    const retry=document.createElement("button");retry.type="button";retry.textContent=webText(requested,"Retry");
    retry.onclick=async()=>{retry.disabled=true;try {await action();}finally{retry.disabled=false;}};
    const entry=document.createElement("a");entry.href="/app/";entry.textContent=webText(requested,"ENTER OZ");
    entry.onclick=event=>{event.preventDefault();event.stopPropagation();enter();};
    status.append(label,retry,entry);container.append(status);return status;
  }
  function validate(route) {
    if(route?.version!==31 || typeof route.content!=="string" || typeof route.title!=="string" || !object(route.equivalents) ||
       !Array.isArray(route.css) || !Array.isArray(route.modules) || !route.modules.every(p=>typeof p==="string"&&p.startsWith("/assets/"))) throw Error("Incompatible website route");
    return route;
  }
  async function display(path, attempt=0) {
    const run=++generation;
    let route, stage="route", resource=path;
    const active=()=>run===generation&&!aborted();
    try {
      route=validate(await fetchRoute(path));
      if(!active())return;
      effective=route.lang;
      const bundle=localized[route.lang];
      // Load the translation resources before mounting their dependants. A failed
      // retry leaves the working English route and its handlers in place.
      const state=Object.create(null), initializers=new Map();
      if(bundle){
        stage="language";resource=bundle.url;
        const {messages,edition}=await importResource(resource,attempt);
        if(!object(messages)||!Object.values(messages).every(v=>typeof v==="string")||!object(edition?.routes)||!Array.isArray(edition.substitutions))throw TypeError("Expected website messages and edition routes");
        registerWebMessages(route.lang,messages);
        Object.assign(state,{OZLanguageMessages:messages,OZEditionData:edition});
      }
      const modules=route.modules.filter(p=>!bundle?.legacy.includes(p));
      for(const path of modules.filter(isLocale)){
        stage="language";resource=path;const mod=await importResource(path,attempt);
        if(typeof mod.default!=="function")throw TypeError("Expected website locale initializer");initializers.set(path,mod.default);
      }
      if(!active())return;
      routeScope?.abort();routeScope=new AbortController();
      stage="shell";resource=route.route;mount(route);
      root.dataset.requestedLanguage=requested;root.dataset.effectiveLanguage=route.lang;
      const parent=routeScope, failed=new Map();
      let bar;
      function showFailures(){
        if(bar||!failed.size||parent.signal.aborted)return;
        bar=recovery(async()=>{
          for(const [path,tries] of [...failed]){
            if(!active())return;
            failed.delete(path);
            try{await initialize(path,tries+1);}catch(error){failed.set(path,tries+1);report(error,"module retry",path);}
          }
          if(!failed.size){bar.remove();bar=undefined;}
        },"Some website features could not open.");
      }
      async function initialize(path,tries=0){
        const child=new AbortController(),stop=()=>child.abort();
        function deferred(error){
          if(parent.signal.aborted||child.signal.aborted||!active())return;
          stop();parent.signal.removeEventListener("abort",stop);report(error,"deferred module",path);
          if(isLocale(path)&&route.lang!=="en"){
            fallback=true;void display(route.equivalents.en??"/",attempt);return;
          }
          failed.set(path,tries);showFailures();
        }
        parent.signal.addEventListener("abort",stop,{once:true});
        try {
          const init=initializers.get(path)??(await importResource(path,tries)).default;
          if(!active()||parent.signal.aborted){stop();return;}
          if(typeof init!=="function")throw TypeError("Expected callable default export");
          const ctx=scope(child.signal,deferred),local=ctx.window;
          ctx.window=new Proxy(state,{get:(target,key)=>Object.hasOwn(local,key)?local[key]:target[key],set:(target,key,value)=>{target[key]=value;return true;}});
          await init(ctx);

        } catch(error){stop();parent.signal.removeEventListener("abort",stop);throw error;}
      }
      for(const path of modules){
        if(!active())return;
        try{await initialize(path);}catch(error){
          if(!active())return;
          if(isLocale(path)){stage="language";resource=path;throw error;}
          report(error,"optional module",path);failed.set(path,0);
        }
      }
      if(!active())return;
      function controls(){
        try{workspace(route);finish(route);return true;}
        catch(error){report(error,"website controls",route.route);return false;}
      }
      if(!controls()){const retry=recovery(()=>{if(active()&&controls())retry.remove();},"Some website controls could not open.");}
      showFailures();
      if(fallback&&route.lang==="en"&&requested!=="en"){
        report(undefined,"English fallback",route.route,true);
        recovery(()=>{fallback=false;return display(url.pathname,attempt+1);},"Showing English. The selected language is unavailable.");
      }
    }catch(error){
      if(!active())return;
      if(stage==="route" && !publicationChecked){
        publicationChecked=true;
        if(await refreshWebsitePublication(active))return;
        if(!active())return;
      }
      report(error,stage,resource);fallback=true;
      if(requested!=="en"&&effective!=="en"&&path!=="/"&&localeFor(path)!=="en"){
        const english=route?.equivalents?.en??(path.replace(/^\/[^/]+(?=\/|$)/,"")||"/");
        await display(english,attempt);return;
      }
      root.dataset.requestedLanguage=requested;
      if(!root.querySelector("[data-oz-retry]"))recovery(()=>{fallback=false;return display(url.pathname,attempt+1);},"The website could not finish opening.");
    }
  }
  await display(url.pathname);
}
/* OZ resource 096 */

// Prepare a connected destination for the shared PNB host. Mount and workspace
// are scoped to the candidate; only the host commits its history and page head.
export async function stageWebsiteRoute053(options) {
  const {root,signal,current}=options;
  if(!root?.isConnected)throw Error('Website route candidate must be connected');
  let prepared=null,finished=false;
  await websiteRoute053({...options,suppressReports:true,
    mount(route){options.mount(route);prepared=route;},
    workspace(route){options.workspace(route);},
    finish(route){options.finish?.(route);finished=true;},
  });
  const ready=()=>!signal.aborted && current() && finished && !!prepared && !root.querySelector('[data-oz-retry]:not([data-oz-recovery="fallback"])');
  if(signal.aborted||!current())throw new DOMException('Aborted','AbortError');
  if(!ready())throw Error('Website route candidate did not initialize cleanly');
  const stage=stageFor(root);
  if(stage)stage.defer(()=>({finalize(){if(!signal.aborted)root.dispatchEvent(new Event('visibilitychange'));}}),{reversible:true});
  return {route:prepared,ready};
}

/* OZ resource 102 */
