(()=>{
"use strict";
if(globalThis.OZGTM?.implementation===2)return;
const w=globalThis,d=document,ID="GTM-M3LDHTRK",GA="G-319GGPYNHF",KEY="oz.analytics.disabled",LEGACY="umami.disabled";
let state="idle",last=null,ready=false,lastError=0;
const languages=new Set(["en","he","ru","ja","zh","ko","es","pt","hi","de","fr","it","pl","uk","nl","el","cs","sv"]);
function optedOut(){try{if(localStorage.getItem(LEGACY)){localStorage.setItem(KEY,"1");localStorage.removeItem(LEGACY);}return !!localStorage.getItem(KEY);}catch{return true;}}
function allowed(){return location.protocol==="https:"&&location.hostname==="0pz.me"&&!location.port&&/^\/app\/(?:index\.html)?$/.test(location.pathname)&&navigator.doNotTrack!=="1"&&navigator.globalPrivacyControl!==true&&!optedOut();}
function language(value){const l=String(value||"").toLowerCase().split(/[-_]/)[0];return languages.has(l)?l:"en";}
function screen(r){
  switch(r?.screen){
    case "live":return r.view==="around"?"live/around":"live";
    case "explore":return r.liveAround?"live/around":["active","around","sports","explorer"].includes(r.placement)?"explore/"+r.placement:"explore";
    case "spots":return "spots/"+(["joined","visible","radar","my"].includes(r.view)?r.view:"visible");
    case "topic":case "saved":case "enrol":case "review":case "area":case "personas":case "network":case "questions":return r.screen;
    case "spot-draft":return "spot/create";
    case "spot-review":return "spot/review";
    case "spot-detail":return "spot/detail";
    case "spot-configure":return "spot/configure";
    case "topic-entry-page":return "topic-entry";
    case "peers":return r.mode==="online"?"peers/active":"peers/contacts";
    case "single-peer":return "peers/detail";
    case "intro-editor":return "chats/introduction/editor";
    case "chats":return r.tab==="private"?"chats/private":r.tab==="spot"?"chats/spot":"chats/introductions";
    case "catalog":return r.tab==="installed"?"catalog/installed":"catalog/discover";
    default:return "";
  }
}
function referrer(){try{const u=new URL(d.referrer);return ["http:","https:"].includes(u.protocol)?u.origin+"/":"";}catch{return "";}}
function init(ctx){
  if(!allowed())return false;
  w.dataLayer=w.dataLayer||[];w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
  w["ga-disable-"+GA]=false;
  if(state!=="idle")return true;
  const tagURL=location.origin+"/metrics/?id="+ID;
  const present=Array.from(d.querySelectorAll("script[src]")).some(s=>{try{const u=new URL(s.src);return (u.origin===location.origin&&u.pathname==="/metrics/"||u.origin==="https://www.googletagmanager.com"&&u.pathname==="/gtm.js")&&u.searchParams.get("id")===ID;}catch{return false;}});
  if(present||w.google_tag_manager?.[ID]){state="ready";return true;}
  w.gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("set",{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:ctx.page_location,page_referrer:ctx.page_referrer,page_title:ctx.page_title});
  w.dataLayer.push(ctx,{"gtm.start":Date.now(),event:"gtm.js"});
  const tag=d.createElement("script");tag.async=true;tag.referrerPolicy="no-referrer";tag.src=tagURL;
  const nonce=d.getElementById("oz-gtm-bootstrap")?.nonce;if(nonce)tag.nonce=nonce;
  tag.addEventListener("load",()=>{state="loaded";},{once:true});
  tag.addEventListener("error",()=>{state="error";},{once:true});
  state="loading";d.head.append(tag);return true;
}
function emit(ctx,name){
  if(!init(ctx))return false;
  const optional={oz_family:"",oz_identity:"",oz_placement:"client",oz_destination:"",oz_action:"",oz_source:""};
  if(name==="page_view")w.gtag("set",{page_location:ctx.page_location,page_referrer:ctx.page_referrer,page_title:ctx.page_title});
  w.dataLayer.push({...optional,...ctx,event:name==="page_view"?"oz_analytics_page":"oz_analytics_event",oz_event_name:name==="page_view"?name:"oz_"+name,oz_analytics_schema:"1"});
  return true;
}
function client(route,locale){
  if(!allowed())return;
  const s=screen(route),lang=language(locale);
  if(!s)return;
  const path="/app/"+s+"/",release=d.documentElement.dataset.ozClientVersion||"138";
  const ctx={page_path:path,page_location:location.origin+path,page_referrer:last?.page_location||referrer(),page_title:"OZ Client · "+s,oz_surface:"client",oz_language:lang,oz_release:release,oz_screen:s};
  if(last?.page_path===path&&last?.oz_language===lang)return;
  if(!emit(ctx,"page_view"))return;last=ctx;
  if(!ready){ready=emit(ctx,"client_ready");}
}
function setOptOut(value){try{localStorage.removeItem(LEGACY);if(value)localStorage.setItem(KEY,"1");else localStorage.removeItem(KEY);w["ga-disable-"+GA]=!!value;if(value&&state!=="idle")w.gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});return true;}catch{return false;}}
function failure(){if(last&&Date.now()-lastError>10000){lastError=Date.now();emit(last,"runtime_error");}}
w.OZGTM={schema:1,implementation:2,client,optedOut,setOptOut,failure,get tagStatus(){return w.google_tag_manager?.[ID]?"ready":state;}};
w.addEventListener("error",failure);w.addEventListener("unhandledrejection",failure);
})();

/* OZ resource 616444463824872433 */
