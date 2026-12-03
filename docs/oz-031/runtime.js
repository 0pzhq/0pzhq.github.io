import "../assets/oz-analytics-092.js";
import {resolveHomepageLanguage,rememberExplicitLanguage,preferredLanguage,choiceURL,supportedLanguage} from "./language-entry.mjs";
import {explicitHome,introDestination,isIntro,rememberIntro,shouldIntroduce} from "./intro-route.mjs";
import { websiteRoute053, stageWebsiteRoute053 } from "./website-loader.mjs";
import {createPnbStage,stageFor} from "./oz-pnb-stage.mjs";
import {installPnbMoment,createPnbSurface,preparePnbImages} from "./oz-pnb-moment.mjs";
import {attachPnbTickers} from "../assets/oz-pnb-tickers.mjs";
import {webText,loadWebMessages} from "./web-text.mjs";
import {attachStyle as ir,selectStyles as Nt} from "./surface-styles.mjs";
import {siteTopicHref} from "./topic-navigation.mjs";
window.OZTopicHref=(id,source=location.pathname)=>siteTopicHref(id,source);
import {installExpansion} from "./expansion-runtime.mjs";
import {anchorTopic,editionDestination,entryOrigin,updateWebsiteHead,websiteAnchor,websiteReturn} from "./website-navigation.mjs";
var ot="oz.website.basket.v1",or="live.personas",zn="live.foreground",Ut=typeof BroadcastChannel=="function"?new BroadcastChannel("oz.workspace.028"):null,Dt=new EventTarget;function Mt(){Dt.dispatchEvent(new Event("change"))}Ut&&(Ut.onmessage=Mt);addEventListener("storage",e=>{(e.key===ot||e.key===null)&&Mt()});function ct(){Mt(),Ut?.postMessage(1)}var at=e=>new Promise((t,i)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>i(e.error)}),ar=e=>new Promise((t,i)=>{e.oncomplete=()=>t(),e.onabort=()=>i(e.error??Error("Workspace transaction failed"))}),J=e=>e.source+":"+e.key,Kt=e=>{let t=JSON.parse(e??"[]");if(!Array.isArray(t))throw Error("Workspace data unavailable");return t};function Nn(){let e=Kt(localStorage.getItem(ot));if(e.some(t=>!t||t.source!=="semantic"||!t.key||!Number.isFinite(t.addedAt)))throw Error("Temporary basket unavailable");return e}async function sr(){return indexedDB.databases&&!(await indexedDB.databases()).some(e=>e.name==="oz-client")?null:new Promise((e,t)=>{let i=indexedDB.open("oz-client"),n=!1,r=!1;i.onupgradeneeded=o=>{n=o.oldVersion===0,i.transaction.abort()},i.onerror=()=>{r||(r=!0,n?e(null):t(Error("Workspace unavailable")))},i.onblocked=()=>{r=!0,t(Error("Workspace busy"))},i.onsuccess=()=>{r?i.result.close():e(i.result)}})}async function cr(e){let[t,i,n,r,o]=await Promise.all(["defaultPersona",or,zn,"oz.portability.rollback","oz.persona.deletion.pending"].map(s=>at(e.get(s))));if(r||o||!t)throw Error("Workspace is not available");let a=[t,...Kt(i)];if(a.some(s=>!s||typeof s.id!="string"||!s.id||typeof s.name!="string")||new Set(a.map(s=>s.id)).size!==a.length)throw Error("Persona roster unavailable");let c=await Promise.all(a.map(async s=>{let u=await at(e.get("live.persona.profile."+s.id)),g=u?JSON.parse(u):s;return{id:s.id,name:g.name??s.name}}));if(n&&!c.some(s=>s.id===n))throw Error("Selected Persona unavailable");return{owners:c,owner:n??t.id}}async function lt(e,t,i=!1){if(!navigator.locks)throw Error("Workspace locking unavailable");return navigator.locks.request("oz-persona-portability-window",{mode:"shared",ifAvailable:!0},async n=>{if(!n)throw Error("Workspace busy");let r=await sr();if(!r){if(i)return t(null,null);throw Error("Workspace not initialized")}try{let o=r.transaction("settings",e),a=o.objectStore("settings"),c=ar(o);c.catch(()=>{});try{let s=await t(a,await cr(a));return await c,s}catch(s){try{o.abort()}catch{}throw s}}finally{r.close()}})}var Un=e=>"live.interests."+e;function st(e,t){if(!e.owners.some(i=>i.id===t))throw Error("Persona unavailable")}async function Me(e,t){let i=Kt(await at(e.get(Un(t))));if(i.some(n=>!n||!["text","semantic"].includes(n.source)||typeof n.key!="string"||typeof n.label!="string"))throw Error("Saved Interests unavailable");return i}async function dt(){return lt("readonly",async(e,t)=>e?{...t,state:"existing",rows:await Me(e,t.owner)}:{state:"first",owners:[],rows:Nn()},!0)}function Vt(e,t,i,n,r){let o=Un(t),a=Date.now();e.put(JSON.stringify(i),o),e.put(a,"oz.memory.clock."+o);let c="oz.removed.interest."+t+"."+J(n);r?e.delete(c):e.put(a,c)}async function Vn(e){await lt("readwrite",async(t,i)=>{st(i,e);let n=await at(t.get("live.foreground.history")),r=[...new Set([e,i.owner,...Array.isArray(n)?n:[]])];t.put(r.filter(o=>i.owners.some(a=>a.id===o)),"live.foreground.history"),t.put(e,zn)}),ct()}async function ut(e,t,i){let n=await lt("readwrite",async(r,o)=>{st(o,e);let a=await Me(r,e),c=a.findIndex(s=>J(s)===J(t));return c>=0!==i&&(i?a.push({...t,addedAt:t.addedAt??Date.now()}):a.splice(c,1),Vt(r,e,a,t,i)),a});return ct(),n}async function Dn(e,t,i){e!==t&&(await lt("readwrite",async(n,r)=>{st(r,e),st(r,t);let[o,a]=await Promise.all([Me(n,e),Me(n,t)]),c=o.find(s=>J(s)===J(i));if(c){if(a.some(s=>J(s)===J(i))||Vt(n,t,[...a,c],c,!0),!(await Me(n,t)).some(s=>J(s)===J(i)))throw Error("Destination write failed");Vt(n,e,o.filter(s=>J(s)!==J(i)),c,!1)}}),ct())}async function ft(e,t){await navigator.locks.request(ot,async()=>{if((await dt()).state!=="first")throw Error("Workspace changed. Select the current Persona.");let n=Nn(),r=n.findIndex(o=>J(o)===J(e));t&&r<0?n.push({...e,addedAt:Date.now()}):!t&&r>=0&&n.splice(r,1),localStorage.setItem(ot,JSON.stringify(n))}),ct()}function Mn(e){return e.map((t,i)=>({v:t,i})).sort((t,i)=>(i.v.addedAt??0)-(t.v.addedAt??0)||i.i-t.i).map(t=>t.v)}function Kn(e){rememberExplicitLanguage(e)}
const portalLabels = {
  "en": "sha256-cReRe7rWLELIxnJzxiDraEmEn2qOdzMsx6zvuRM0bwA=",
  "es": "sha256-+79fLYGZ8k74kQCaYI+VW5Qxka11lF87Sz5l/ygQXYo=",
  "he": "sha256-YjGO/dCVppDPKG8TIU5XmWMp+b8mkDz1a5SRkdBCFm4=",
  "hi": "sha256-/u8qXMqOycX2YhKog9EuI+PCih2zvEWhj5F9Y33l2Ho=",
  "ja": "sha256-v70SKwK6TcVMamtYIE9Vpr3AK3YEsHqU1UiqGjcarWc=",
  "ko": "sha256-S4eHdVCmqKrJy7mJE2rXi8OchFUClAFtQXCFZ5ylPwM=",
  "pt-br": "sha256-aGE8dlfpdgJaDiVj8ZJSYARaV6iV9eRn13Z/p9LjmY0=",
  "ru": "sha256-7nwcCn/1/mh7xFeQgFcfYUllJ1LnSN+hZABqsP5CKWs=",
  "zh-hans": "sha256-+1YkJUE6YrX4vmmf3C+uvKR6IMUFqN8c/D8xro+/v8A=",
  "de": "sha256-oUJwZOuscUyVHkySVdMcb7qJsglqSoVOs6rdzuDQ600=",
  "fr": "sha256-qY+/ytgq5zMslqlq5YzkhpEbrFuEOa97ipdrCAgxAOw=",
  "it": "sha256-WaJZZHuOXczZIc5HuYyDZy9qX1wKrtWekGGkO6X6LZM=",
  "pl": "sha256-nAAitCxI7WAVIdPXr2ta1OE5e7DbmmJP79o5pQLY1uY=",
  "uk": "sha256-0V9/M55KGZZ7OSC030fkijxMgbCAA+ecLVGJh8FPgd4=",
  "nl": "sha256-G0vszLeLlz9OCx2ri/UhKS5ctmKgpJ5n6grwbESxMjM=",
  "el": "sha256-PbbwICcINGo9rytkQ1yh9BPft2sKf/2+lSlhS8FgVeg=",
  "cs": "sha256-zy0oVfqvtUVWDYR0/WBhhSVwZFaPHPkmRC81vwKdmvY=",
  "sv": "sha256-zi3HLqUtsZikZLHoN93r+JLolm0YLcfITrBLXCX4Sd4="
};
const pt = new Map();
function Gt(locale = "en") {
  if (!Object.hasOwn(portalLabels, locale)) return Promise.reject(Error("Unknown catalog label edition"));
  if (!pt.has(locale)) {
    const url = new URL((["de","fr","it","pl","uk","nl","el","cs","sv"].includes(locale) ? "/assets/oz-europe-taxonomy/topics/" : "/oz-031/topics/") + locale + ".json", location.origin);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost","127.0.0.1","[::1]"].includes(url.hostname)))
      return Promise.reject(Error("Catalog labels require HTTPS"));
    pt.set(locale, fetch(url, {credentials:"omit", redirect:"error", integrity:portalLabels[locale],
      signal:AbortSignal.timeout(12000)}).then(response => {
      if (!response.ok) throw Error("Catalog labels unavailable");
      return response.json();
    }).catch(error => { pt.delete(locale); throw error; }));
  }
  return pt.get(locale);
}
function Pt(e,t){let i=document.createElement(e);return i.textContent=t,i}async function Pn(e,t,i,n,r){const _ozT=(s,v)=>webText(i,s,v);let o=t.rows.some(row=>row.source==="semantic")?await Gt(i).catch(()=>({})): {},a=document.createElement("div"),c=(s,u)=>{let g=Pt("button",s);return g.type="button",g.onclick=async()=>{g.disabled=!0;try{await u()}catch(f){r(f.message)}finally{g.disabled=!1}},g};for(let s of Mn(t.rows)){let u=document.createElement("div");u.className="oz-saved-row";let g=s.source==="semantic"?o[s.key]:void 0,f=g?.[0]??s.label;if(u.append(c(f,()=>n(s))),g?.[1]&&u.append(Pt("small",g[1])),g){let d=c("\u29C9",async()=>{await navigator.clipboard.writeText(new URL(window.OZTopicHref(s.key),location.origin).href),r(_ozT("Topic link copied"))});d.ariaLabel=_ozT("Copy Topic Link"),d.title=d.ariaLabel,u.append(d)}if(t.state==="existing"&&t.owners.length>1){let d=document.createElement("select");d.ariaLabel=_ozT("Move {label} to Persona",{label:f}),d.add(new Option(_ozT("Move to…"),""));for(let b of t.owners)b.id!==t.owner&&d.add(new Option(b.name,b.id));d.onchange=async()=>{d.disabled=!0;try{await Dn(t.owner,d.value,s)}catch(b){r(b.message)}finally{d.disabled=!1,d.value=""}},u.append(d)}let l=c("\xD7",()=>t.state==="first"?ft(s,!1):ut(t.owner,s,!1));l.ariaLabel=_ozT("Remove {label}",{label:f}),u.append(l),a.append(u)}t.rows.length||a.append(Pt("p",_ozT("No saved interests yet."))),e.replaceChildren(a)}var Ee=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;function Se(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Ke(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("positive integer expected, got "+e)}function te(e,...t){if(!Se(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function gt(e){if(typeof e!="function"||typeof e.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");Ke(e.outputLen),Ke(e.blockLen)}function Te(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function Fn(e,t){te(e);let i=t.outputLen;if(e.length<i)throw new Error("digestInto() expects output buffer of length at least "+i)}function Ie(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function ht(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function ne(e,t){return e<<32-t|e>>>t}var $n=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",lr=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function se(e){if(te(e),$n)return e.toHex();let t="";for(let i=0;i<e.length;i++)t+=lr[e[i]];return t}var ae={_0:48,_9:57,A:65,F:70,a:97,f:102};function Gn(e){if(e>=ae._0&&e<=ae._9)return e-ae._0;if(e>=ae.A&&e<=ae.F)return e-(ae.A-10);if(e>=ae.a&&e<=ae.f)return e-(ae.a-10)}function Ae(e){if(typeof e!="string")throw new Error("hex string expected, got "+typeof e);if($n)return Uint8Array.fromHex(e);let t=e.length,i=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(i);for(let r=0,o=0;r<i;r++,o+=2){let a=Gn(e.charCodeAt(o)),c=Gn(e.charCodeAt(o+1));if(a===void 0||c===void 0){let s=e[o]+e[o+1];throw new Error('hex string expected, got non-hex character "'+s+'" at index '+o)}n[r]=a*16+c}return n}function mt(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function Pe(e){return typeof e=="string"&&(e=mt(e)),te(e),e}function Z(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];te(r),t+=r.length}let i=new Uint8Array(t);for(let n=0,r=0;n<e.length;n++){let o=e[n];i.set(o,r),r+=o.length}return i}var Ce=class{};function Zn(e){let t=n=>e().update(Pe(n)).digest(),i=e();return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.create=()=>e(),t}function Be(e=32){if(Ee&&typeof Ee.getRandomValues=="function")return Ee.getRandomValues(new Uint8Array(e));if(Ee&&typeof Ee.randomBytes=="function")return Uint8Array.from(Ee.randomBytes(e));throw new Error("crypto.getRandomValues must be defined")}function dr(e,t,i,n){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,i,n);let r=BigInt(32),o=BigInt(4294967295),a=Number(i>>r&o),c=Number(i&o),s=n?4:0,u=n?0:4;e.setUint32(t+s,a,n),e.setUint32(t+u,c,n)}function Wn(e,t,i){return e&t^~e&i}function Yn(e,t,i){return e&t^e&i^t&i}var bt=class extends Ce{constructor(t,i,n,r){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=t,this.outputLen=i,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(t),this.view=ht(this.buffer)}update(t){Te(this),t=Pe(t),te(t);let{view:i,buffer:n,blockLen:r}=this,o=t.length;for(let a=0;a<o;){let c=Math.min(r-this.pos,o-a);if(c===r){let s=ht(t);for(;r<=o-a;a+=r)this.process(s,a);continue}n.set(t.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===r&&(this.process(i,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){Te(this),Fn(t,this),this.finished=!0;let{buffer:i,view:n,blockLen:r,isLE:o}=this,{pos:a}=this;i[a++]=128,Ie(this.buffer.subarray(a)),this.padOffset>r-a&&(this.process(n,0),a=0);for(let f=a;f<r;f++)i[f]=0;dr(n,r-8,BigInt(this.length*8),o),this.process(n,0);let c=ht(t),s=this.outputLen;if(s%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let u=s/4,g=this.get();if(u>g.length)throw new Error("_sha2: outputLen bigger than state");for(let f=0;f<u;f++)c.setUint32(4*f,g[f],o)}digest(){let{buffer:t,outputLen:i}=this;this.digestInto(t);let n=t.slice(0,i);return this.destroy(),n}_cloneInto(t){t||(t=new this.constructor),t.set(...this.get());let{blockLen:i,buffer:n,length:r,finished:o,destroyed:a,pos:c}=this;return t.destroyed=a,t.finished=o,t.length=r,t.pos=c,r%i&&t.buffer.set(n),t}clone(){return this._cloneInto()}},ce=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var ur=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ge=new Uint32Array(64),Ft=class extends bt{constructor(t=32){super(64,t,8,!1),this.A=ce[0]|0,this.B=ce[1]|0,this.C=ce[2]|0,this.D=ce[3]|0,this.E=ce[4]|0,this.F=ce[5]|0,this.G=ce[6]|0,this.H=ce[7]|0}get(){let{A:t,B:i,C:n,D:r,E:o,F:a,G:c,H:s}=this;return[t,i,n,r,o,a,c,s]}set(t,i,n,r,o,a,c,s){this.A=t|0,this.B=i|0,this.C=n|0,this.D=r|0,this.E=o|0,this.F=a|0,this.G=c|0,this.H=s|0}process(t,i){for(let f=0;f<16;f++,i+=4)ge[f]=t.getUint32(i,!1);for(let f=16;f<64;f++){let l=ge[f-15],d=ge[f-2],b=ne(l,7)^ne(l,18)^l>>>3,w=ne(d,17)^ne(d,19)^d>>>10;ge[f]=w+ge[f-7]+b+ge[f-16]|0}let{A:n,B:r,C:o,D:a,E:c,F:s,G:u,H:g}=this;for(let f=0;f<64;f++){let l=ne(c,6)^ne(c,11)^ne(c,25),d=g+l+Wn(c,s,u)+ur[f]+ge[f]|0,w=(ne(n,2)^ne(n,13)^ne(n,22))+Yn(n,r,o)|0;g=u,u=s,s=c,c=a+d|0,a=o,o=r,r=n,n=d+w|0}n=n+this.A|0,r=r+this.B|0,o=o+this.C|0,a=a+this.D|0,c=c+this.E|0,s=s+this.F|0,u=u+this.G|0,g=g+this.H|0,this.set(n,r,o,a,c,s,u,g)}roundClean(){Ie(ge)}destroy(){this.set(0,0,0,0,0,0,0,0),Ie(this.buffer)}};var yt=Zn(()=>new Ft);var wt=class extends Ce{constructor(t,i){super(),this.finished=!1,this.destroyed=!1,gt(t);let n=Pe(i);if(this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let r=this.blockLen,o=new Uint8Array(r);o.set(n.length>r?t.create().update(n).digest():n);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=t.create();for(let a=0;a<o.length;a++)o[a]^=106;this.oHash.update(o),Ie(o)}update(t){return Te(this),this.iHash.update(t),this}digestInto(t){Te(this),te(t,this.outputLen),this.finished=!0,this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){let t=new Uint8Array(this.oHash.outputLen);return this.digestInto(t),t}_cloneInto(t){t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:i,iHash:n,finished:r,destroyed:o,blockLen:a,outputLen:c}=this;return t=t,t.finished=r,t.destroyed=o,t.blockLen=a,t.outputLen=c,t.oHash=i._cloneInto(t.oHash),t.iHash=n._cloneInto(t.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},$t=(e,t,i)=>new wt(e,t).update(i).digest();$t.create=(e,t)=>new wt(e,t);var Yt=BigInt(0),Wt=BigInt(1);function Ge(e,t=""){if(typeof e!="boolean"){let i=t&&`"${t}"`;throw new Error(i+"expected boolean, got type="+typeof e)}return e}function he(e,t,i=""){let n=Se(e),r=e?.length,o=t!==void 0;if(!n||o&&r!==t){let a=i&&`"${i}" `,c=o?` of length ${t}`:"",s=n?`length=${r}`:`type=${typeof e}`;throw new Error(a+"expected Uint8Array"+c+", got "+s)}return e}function Fe(e){let t=e.toString(16);return t.length&1?"0"+t:t}function Jn(e){if(typeof e!="string")throw new Error("hex string expected, got "+typeof e);return e===""?Yt:BigInt("0x"+e)}function le(e){return Jn(se(e))}function Jt(e){return te(e),Jn(se(Uint8Array.from(e).reverse()))}function je(e,t){return Ae(e.toString(16).padStart(t*2,"0"))}function Xt(e,t){return je(e,t).reverse()}function z(e,t,i){let n;if(typeof t=="string")try{n=Ae(t)}catch(o){throw new Error(e+" must be hex string or Uint8Array, cause: "+o)}else if(Se(t))n=Uint8Array.from(t);else throw new Error(e+" must be hex string or Uint8Array");let r=n.length;if(typeof i=="number"&&r!==i)throw new Error(e+" of length "+i+" expected, got "+r);return n}var Zt=e=>typeof e=="bigint"&&Yt<=e;function $e(e,t,i){return Zt(e)&&Zt(t)&&Zt(i)&&t<=e&&e<i}function Xn(e,t,i,n){if(!$e(t,i,n))throw new Error("expected valid "+e+": "+i+" <= n < "+n+", got "+t)}function xt(e){let t;for(t=0;e>Yt;e>>=Wt,t+=1);return t}var me=e=>(Wt<<BigInt(e))-Wt;function Qn(e,t,i){if(typeof e!="number"||e<2)throw new Error("hashLen must be a number");if(typeof t!="number"||t<2)throw new Error("qByteLen must be a number");if(typeof i!="function")throw new Error("hmacFn must be a function");let n=d=>new Uint8Array(d),r=d=>Uint8Array.of(d),o=n(e),a=n(e),c=0,s=()=>{o.fill(1),a.fill(0),c=0},u=(...d)=>i(a,o,...d),g=(d=n(0))=>{a=u(r(0),d),o=u(),d.length!==0&&(a=u(r(1),d),o=u())},f=()=>{if(c++>=1e3)throw new Error("drbg: tried 1000 values");let d=0,b=[];for(;d<t;){o=u();let w=o.slice();b.push(w),d+=o.length}return Z(...b)};return(d,b)=>{s(),g(d);let w;for(;!(w=b(f()));)g();return s(),w}}function Ze(e,t,i={}){if(!e||typeof e!="object")throw new Error("expected valid options object");function n(r,o,a){let c=e[r];if(a&&c===void 0)return;let s=typeof c;if(s!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${s}`)}Object.entries(t).forEach(([r,o])=>n(r,o,!1)),Object.entries(i).forEach(([r,o])=>n(r,o,!0))}function Qt(e){let t=new WeakMap;return(i,...n)=>{let r=t.get(i);if(r!==void 0)return r;let o=e(i,...n);return t.set(i,o),o}}var G=BigInt(0),P=BigInt(1),ke=BigInt(2),ni=BigInt(3),ii=BigInt(4),ri=BigInt(5),fr=BigInt(7),oi=BigInt(8),pr=BigInt(9),ai=BigInt(16);function X(e,t){let i=e%t;return i>=G?i:t+i}function Q(e,t,i){let n=e;for(;t-- >G;)n*=n,n%=i;return n}function ei(e,t){if(e===G)throw new Error("invert: expected non-zero number");if(t<=G)throw new Error("invert: expected positive modulus, got "+t);let i=X(e,t),n=t,r=G,o=P,a=P,c=G;for(;i!==G;){let u=n/i,g=n%i,f=r-a*u,l=o-c*u;n=i,i=g,r=a,o=c,a=f,c=l}if(n!==P)throw new Error("invert: does not exist");return X(r,t)}function en(e,t,i){if(!e.eql(e.sqr(t),i))throw new Error("Cannot find square root")}function si(e,t){let i=(e.ORDER+P)/ii,n=e.pow(t,i);return en(e,n,t),n}function gr(e,t){let i=(e.ORDER-ri)/oi,n=e.mul(t,ke),r=e.pow(n,i),o=e.mul(t,r),a=e.mul(e.mul(o,ke),r),c=e.mul(o,e.sub(a,e.ONE));return en(e,c,t),c}function hr(e){let t=be(e),i=ci(e),n=i(t,t.neg(t.ONE)),r=i(t,n),o=i(t,t.neg(n)),a=(e+fr)/ai;return(c,s)=>{let u=c.pow(s,a),g=c.mul(u,n),f=c.mul(u,r),l=c.mul(u,o),d=c.eql(c.sqr(g),s),b=c.eql(c.sqr(f),s);u=c.cmov(u,g,d),g=c.cmov(l,f,b);let w=c.eql(c.sqr(g),s),A=c.cmov(u,g,w);return en(c,A,s),A}}function ci(e){if(e<ni)throw new Error("sqrt is not defined for small field");let t=e-P,i=0;for(;t%ke===G;)t/=ke,i++;let n=ke,r=be(e);for(;ti(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(i===1)return si;let o=r.pow(n,t),a=(t+P)/ke;return function(s,u){if(s.is0(u))return u;if(ti(s,u)!==1)throw new Error("Cannot find square root");let g=i,f=s.mul(s.ONE,o),l=s.pow(u,t),d=s.pow(u,a);for(;!s.eql(l,s.ONE);){if(s.is0(l))return s.ZERO;let b=1,w=s.sqr(l);for(;!s.eql(w,s.ONE);)if(b++,w=s.sqr(w),b===g)throw new Error("Cannot find square root");let A=P<<BigInt(g-b-1),S=s.pow(f,A);g=b,f=s.sqr(S),l=s.mul(l,f),d=s.mul(d,S)}return d}}function mr(e){return e%ii===ni?si:e%oi===ri?gr:e%ai===pr?hr(e):ci(e)}var br=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function tn(e){let t={ORDER:"bigint",MASK:"bigint",BYTES:"number",BITS:"number"},i=br.reduce((n,r)=>(n[r]="function",n),t);return Ze(e,i),e}function yr(e,t,i){if(i<G)throw new Error("invalid exponent, negatives unsupported");if(i===G)return e.ONE;if(i===P)return t;let n=e.ONE,r=t;for(;i>G;)i&P&&(n=e.mul(n,r)),r=e.sqr(r),i>>=P;return n}function _t(e,t,i=!1){let n=new Array(t.length).fill(i?e.ZERO:void 0),r=t.reduce((a,c,s)=>e.is0(c)?a:(n[s]=a,e.mul(a,c)),e.ONE),o=e.inv(r);return t.reduceRight((a,c,s)=>e.is0(c)?a:(n[s]=e.mul(a,n[s]),e.mul(a,c)),o),n}function ti(e,t){let i=(e.ORDER-P)/ke,n=e.pow(t,i),r=e.eql(n,e.ONE),o=e.eql(n,e.ZERO),a=e.eql(n,e.neg(e.ONE));if(!r&&!o&&!a)throw new Error("invalid Legendre symbol result");return r?1:o?0:-1}function vt(e,t){t!==void 0&&Ke(t);let i=t!==void 0?t:e.toString(2).length,n=Math.ceil(i/8);return{nBitLength:i,nByteLength:n}}function be(e,t,i=!1,n={}){if(e<=G)throw new Error("invalid field: expected ORDER > 0, got "+e);let r,o,a=!1,c;if(typeof t=="object"&&t!=null){if(n.sqrt||i)throw new Error("cannot specify opts in two arguments");let l=t;l.BITS&&(r=l.BITS),l.sqrt&&(o=l.sqrt),typeof l.isLE=="boolean"&&(i=l.isLE),typeof l.modFromBytes=="boolean"&&(a=l.modFromBytes),c=l.allowedLengths}else typeof t=="number"&&(r=t),n.sqrt&&(o=n.sqrt);let{nBitLength:s,nByteLength:u}=vt(e,r);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");let g,f=Object.freeze({ORDER:e,isLE:i,BITS:s,BYTES:u,MASK:me(s),ZERO:G,ONE:P,allowedLengths:c,create:l=>X(l,e),isValid:l=>{if(typeof l!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof l);return G<=l&&l<e},is0:l=>l===G,isValidNot0:l=>!f.is0(l)&&f.isValid(l),isOdd:l=>(l&P)===P,neg:l=>X(-l,e),eql:(l,d)=>l===d,sqr:l=>X(l*l,e),add:(l,d)=>X(l+d,e),sub:(l,d)=>X(l-d,e),mul:(l,d)=>X(l*d,e),pow:(l,d)=>yr(f,l,d),div:(l,d)=>X(l*ei(d,e),e),sqrN:l=>l*l,addN:(l,d)=>l+d,subN:(l,d)=>l-d,mulN:(l,d)=>l*d,inv:l=>ei(l,e),sqrt:o||(l=>(g||(g=mr(e)),g(f,l))),toBytes:l=>i?Xt(l,u):je(l,u),fromBytes:(l,d=!0)=>{if(c){if(!c.includes(l.length)||l.length>u)throw new Error("Field.fromBytes: expected "+c+" bytes, got "+l.length);let w=new Uint8Array(u);w.set(l,i?0:w.length-l.length),l=w}if(l.length!==u)throw new Error("Field.fromBytes: expected "+u+" bytes, got "+l.length);let b=i?Jt(l):le(l);if(a&&(b=X(b,e)),!d&&!f.isValid(b))throw new Error("invalid field element: outside of range 0..ORDER");return b},invertBatch:l=>_t(f,l),cmov:(l,d,b)=>b?d:l});return Object.freeze(f)}function li(e){if(typeof e!="bigint")throw new Error("field order must be bigint");let t=e.toString(2).length;return Math.ceil(t/8)}function nn(e){let t=li(e);return t+Math.ceil(t/2)}function Et(e,t,i=!1){let n=e.length,r=li(t),o=nn(t);if(n<16||n<o||n>1024)throw new Error("expected "+o+"-1024 bytes of input, got "+n);let a=i?Jt(e):le(e),c=X(a,t-P)+P;return i?Xt(c,r):je(c,r)}var qe=BigInt(0),Le=BigInt(1);function We(e,t){let i=t.negate();return e?i:t}function It(e,t){let i=_t(e.Fp,t.map(n=>n.Z));return t.map((n,r)=>e.fromAffine(n.toAffine(i[r])))}function pi(e,t){if(!Number.isSafeInteger(e)||e<=0||e>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+e)}function rn(e,t){pi(e,t);let i=Math.ceil(t/e)+1,n=2**(e-1),r=2**e,o=me(e),a=BigInt(e);return{windows:i,windowSize:n,mask:o,maxNumber:r,shiftBy:a}}function di(e,t,i){let{windowSize:n,mask:r,maxNumber:o,shiftBy:a}=i,c=Number(e&r),s=e>>a;c>n&&(c-=o,s+=Le);let u=t*n,g=u+Math.abs(c)-1,f=c===0,l=c<0,d=t%2!==0;return{nextN:s,offset:g,isZero:f,isNeg:l,isNegF:d,offsetF:u}}function wr(e,t){if(!Array.isArray(e))throw new Error("array expected");e.forEach((i,n)=>{if(!(i instanceof t))throw new Error("invalid point at index "+n)})}function xr(e,t){if(!Array.isArray(e))throw new Error("array of scalars expected");e.forEach((i,n)=>{if(!t.isValid(i))throw new Error("invalid scalar at index "+n)})}var on=new WeakMap,gi=new WeakMap;function an(e){return gi.get(e)||1}function ui(e){if(e!==qe)throw new Error("invalid wNAF")}var St=class{constructor(t,i){this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=i}_unsafeLadder(t,i,n=this.ZERO){let r=t;for(;i>qe;)i&Le&&(n=n.add(r)),r=r.double(),i>>=Le;return n}precomputeWindow(t,i){let{windows:n,windowSize:r}=rn(i,this.bits),o=[],a=t,c=a;for(let s=0;s<n;s++){c=a,o.push(c);for(let u=1;u<r;u++)c=c.add(a),o.push(c);a=c.double()}return o}wNAF(t,i,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let r=this.ZERO,o=this.BASE,a=rn(t,this.bits);for(let c=0;c<a.windows;c++){let{nextN:s,offset:u,isZero:g,isNeg:f,isNegF:l,offsetF:d}=di(n,c,a);n=s,g?o=o.add(We(l,i[d])):r=r.add(We(f,i[u]))}return ui(n),{p:r,f:o}}wNAFUnsafe(t,i,n,r=this.ZERO){let o=rn(t,this.bits);for(let a=0;a<o.windows&&n!==qe;a++){let{nextN:c,offset:s,isZero:u,isNeg:g}=di(n,a,o);if(n=c,!u){let f=i[s];r=r.add(g?f.negate():f)}}return ui(n),r}getPrecomputes(t,i,n){let r=on.get(i);return r||(r=this.precomputeWindow(i,t),t!==1&&(typeof n=="function"&&(r=n(r)),on.set(i,r))),r}cached(t,i,n){let r=an(t);return this.wNAF(r,this.getPrecomputes(r,t,n),i)}unsafe(t,i,n,r){let o=an(t);return o===1?this._unsafeLadder(t,i,r):this.wNAFUnsafe(o,this.getPrecomputes(o,t,n),i,r)}createCache(t,i){pi(i,this.bits),gi.set(t,i),on.delete(t)}hasCache(t){return an(t)!==1}};function hi(e,t,i,n){let r=t,o=e.ZERO,a=e.ZERO;for(;i>qe||n>qe;)i&Le&&(o=o.add(r)),n&Le&&(a=a.add(r)),r=r.double(),i>>=Le,n>>=Le;return{p1:o,p2:a}}function mi(e,t,i,n){wr(i,e),xr(n,t);let r=i.length,o=n.length;if(r!==o)throw new Error("arrays of points and scalars must have equal length");let a=e.ZERO,c=xt(BigInt(r)),s=1;c>12?s=c-3:c>4?s=c-2:c>0&&(s=2);let u=me(s),g=new Array(Number(u)+1).fill(a),f=Math.floor((t.BITS-1)/s)*s,l=a;for(let d=f;d>=0;d-=s){g.fill(a);for(let w=0;w<o;w++){let A=n[w],S=Number(A>>BigInt(d)&u);g[S]=g[S].add(i[w])}let b=a;for(let w=g.length-1,A=a;w>0;w--)A=A.add(g[w]),b=b.add(A);if(l=l.add(b),d!==0)for(let w=0;w<s;w++)l=l.double()}return l}function fi(e,t,i){if(t){if(t.ORDER!==e)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return tn(t),t}else return be(e,{isLE:i})}function bi(e,t,i={},n){if(n===void 0&&(n=e==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${e} CURVE object`);for(let s of["p","n","h"]){let u=t[s];if(!(typeof u=="bigint"&&u>qe))throw new Error(`CURVE.${s} must be positive bigint`)}let r=fi(t.p,i.Fp,n),o=fi(t.n,i.Fn,n),c=["Gx","Gy","a",e==="weierstrass"?"b":"d"];for(let s of c)if(!r.isValid(t[s]))throw new Error(`CURVE.${s} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:r,Fn:o}}var yi=(e,t)=>(e+(e>=0?t:-t)/wi)/t;function _r(e,t,i){let[[n,r],[o,a]]=t,c=yi(a*e,i),s=yi(-r*e,i),u=e-c*n-s*o,g=-c*r-s*a,f=u<ue,l=g<ue;f&&(u=-u),l&&(g=-g);let d=me(Math.ceil(xt(i)/2))+He;if(u<ue||u>=d||g<ue||g>=d)throw new Error("splitScalar (endomorphism): failed, k="+e);return{k1neg:f,k1:u,k2neg:l,k2:g}}function cn(e){if(!["compact","recovered","der"].includes(e))throw new Error('Signature format must be "compact", "recovered", or "der"');return e}function sn(e,t){let i={};for(let n of Object.keys(t))i[n]=e[n]===void 0?t[n]:e[n];return Ge(i.lowS,"lowS"),Ge(i.prehash,"prehash"),i.format!==void 0&&cn(i.format),i}var ln=class extends Error{constructor(t=""){super(t)}},de={Err:ln,_tlv:{encode:(e,t)=>{let{Err:i}=de;if(e<0||e>256)throw new i("tlv.encode: wrong tag");if(t.length&1)throw new i("tlv.encode: unpadded data");let n=t.length/2,r=Fe(n);if(r.length/2&128)throw new i("tlv.encode: long form length too big");let o=n>127?Fe(r.length/2|128):"";return Fe(e)+o+r+t},decode(e,t){let{Err:i}=de,n=0;if(e<0||e>256)throw new i("tlv.encode: wrong tag");if(t.length<2||t[n++]!==e)throw new i("tlv.decode: wrong tlv");let r=t[n++],o=!!(r&128),a=0;if(!o)a=r;else{let s=r&127;if(!s)throw new i("tlv.decode(long): indefinite length not supported");if(s>4)throw new i("tlv.decode(long): byte length is too big");let u=t.subarray(n,n+s);if(u.length!==s)throw new i("tlv.decode: length bytes not complete");if(u[0]===0)throw new i("tlv.decode(long): zero leftmost byte");for(let g of u)a=a<<8|g;if(n+=s,a<128)throw new i("tlv.decode(long): not minimal encoding")}let c=t.subarray(n,n+a);if(c.length!==a)throw new i("tlv.decode: wrong value length");return{v:c,l:t.subarray(n+a)}}},_int:{encode(e){let{Err:t}=de;if(e<ue)throw new t("integer: negative integers are not allowed");let i=Fe(e);if(Number.parseInt(i[0],16)&8&&(i="00"+i),i.length&1)throw new t("unexpected DER parsing assertion: unpadded hex");return i},decode(e){let{Err:t}=de;if(e[0]&128)throw new t("invalid signature integer: negative");if(e[0]===0&&!(e[1]&128))throw new t("invalid signature integer: unnecessary leading zero");return le(e)}},toSig(e){let{Err:t,_int:i,_tlv:n}=de,r=z("signature",e),{v:o,l:a}=n.decode(48,r);if(a.length)throw new t("invalid signature: left bytes after parsing");let{v:c,l:s}=n.decode(2,o),{v:u,l:g}=n.decode(2,s);if(g.length)throw new t("invalid signature: left bytes after parsing");return{r:i.decode(c),s:i.decode(u)}},hexFromSig(e){let{_tlv:t,_int:i}=de,n=t.encode(2,i.encode(e.r)),r=t.encode(2,i.encode(e.s)),o=n+r;return t.encode(48,o)}},ue=BigInt(0),He=BigInt(1),wi=BigInt(2),At=BigInt(3),vr=BigInt(4);function ye(e,t){let{BYTES:i}=e,n;if(typeof t=="bigint")n=t;else{let r=z("private key",t);try{n=e.fromBytes(r)}catch{throw new Error(`invalid private key: expected ui8a of size ${i}, got ${typeof t}`)}}if(!e.isValidNot0(n))throw new Error("invalid private key: out of range [1..N-1]");return n}function Er(e,t={}){let i=bi("weierstrass",e,t),{Fp:n,Fn:r}=i,o=i.CURVE,{h:a,n:c}=o;Ze(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",wrapPrivateKey:"boolean"});let{endo:s}=t;if(s&&(!n.is0(o.a)||typeof s.beta!="bigint"||!Array.isArray(s.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let u=_i(n,r);function g(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function f(O,m,h){let{x:p,y}=m.toAffine(),x=n.toBytes(p);if(Ge(h,"isCompressed"),h){g();let E=!n.isOdd(y);return Z(xi(E),x)}else return Z(Uint8Array.of(4),x,n.toBytes(y))}function l(O){he(O,void 0,"Point");let{publicKey:m,publicKeyUncompressed:h}=u,p=O.length,y=O[0],x=O.subarray(1);if(p===m&&(y===2||y===3)){let E=n.fromBytes(x);if(!n.isValid(E))throw new Error("bad point: is not on curve, wrong x");let v=w(E),_;try{_=n.sqrt(v)}catch(V){let C=V instanceof Error?": "+V.message:"";throw new Error("bad point: is not on curve, sqrt error"+C)}g();let I=n.isOdd(_);return(y&1)===1!==I&&(_=n.neg(_)),{x:E,y:_}}else if(p===h&&y===4){let E=n.BYTES,v=n.fromBytes(x.subarray(0,E)),_=n.fromBytes(x.subarray(E,E*2));if(!A(v,_))throw new Error("bad point: is not on curve");return{x:v,y:_}}else throw new Error(`bad point: got length ${p}, expected compressed=${m} or uncompressed=${h}`)}let d=t.toBytes||f,b=t.fromBytes||l;function w(O){let m=n.sqr(O),h=n.mul(m,O);return n.add(n.add(h,n.mul(O,o.a)),o.b)}function A(O,m){let h=n.sqr(m),p=w(O);return n.eql(h,p)}if(!A(o.Gx,o.Gy))throw new Error("bad curve params: generator point");let S=n.mul(n.pow(o.a,At),vr),T=n.mul(n.sqr(o.b),BigInt(27));if(n.is0(n.add(S,T)))throw new Error("bad curve params: a or b");function L(O,m,h=!1){if(!n.isValid(m)||h&&n.is0(m))throw new Error(`bad point coordinate ${O}`);return m}function j(O){if(!(O instanceof k))throw new Error("ProjectivePoint expected")}function N(O){if(!s||!s.basises)throw new Error("no endo");return _r(O,s.basises,r.ORDER)}let M=Qt((O,m)=>{let{X:h,Y:p,Z:y}=O;if(n.eql(y,n.ONE))return{x:h,y:p};let x=O.is0();m==null&&(m=x?n.ONE:n.inv(y));let E=n.mul(h,m),v=n.mul(p,m),_=n.mul(y,m);if(x)return{x:n.ZERO,y:n.ZERO};if(!n.eql(_,n.ONE))throw new Error("invZ was invalid");return{x:E,y:v}}),ie=Qt(O=>{if(O.is0()){if(t.allowInfinityPoint&&!n.is0(O.Y))return;throw new Error("bad point: ZERO")}let{x:m,y:h}=O.toAffine();if(!n.isValid(m)||!n.isValid(h))throw new Error("bad point: x or y not field elements");if(!A(m,h))throw new Error("bad point: equation left != right");if(!O.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function oe(O,m,h,p,y){return h=new k(n.mul(h.X,O),h.Y,h.Z),m=We(p,m),h=We(y,h),m.add(h)}class k{constructor(m,h,p){this.X=L("x",m),this.Y=L("y",h,!0),this.Z=L("z",p),Object.freeze(this)}static CURVE(){return o}static fromAffine(m){let{x:h,y:p}=m||{};if(!m||!n.isValid(h)||!n.isValid(p))throw new Error("invalid affine point");if(m instanceof k)throw new Error("projective point not allowed");return n.is0(h)&&n.is0(p)?k.ZERO:new k(h,p,n.ONE)}static fromBytes(m){let h=k.fromAffine(b(he(m,void 0,"point")));return h.assertValidity(),h}static fromHex(m){return k.fromBytes(z("pointHex",m))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(m=8,h=!0){return ve.createCache(this,m),h||this.multiply(At),this}assertValidity(){ie(this)}hasEvenY(){let{y:m}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(m)}equals(m){j(m);let{X:h,Y:p,Z:y}=this,{X:x,Y:E,Z:v}=m,_=n.eql(n.mul(h,v),n.mul(x,y)),I=n.eql(n.mul(p,v),n.mul(E,y));return _&&I}negate(){return new k(this.X,n.neg(this.Y),this.Z)}double(){let{a:m,b:h}=o,p=n.mul(h,At),{X:y,Y:x,Z:E}=this,v=n.ZERO,_=n.ZERO,I=n.ZERO,B=n.mul(y,y),V=n.mul(x,x),C=n.mul(E,E),R=n.mul(y,x);return R=n.add(R,R),I=n.mul(y,E),I=n.add(I,I),v=n.mul(m,I),_=n.mul(p,C),_=n.add(v,_),v=n.sub(V,_),_=n.add(V,_),_=n.mul(v,_),v=n.mul(R,v),I=n.mul(p,I),C=n.mul(m,C),R=n.sub(B,C),R=n.mul(m,R),R=n.add(R,I),I=n.add(B,B),B=n.add(I,B),B=n.add(B,C),B=n.mul(B,R),_=n.add(_,B),C=n.mul(x,E),C=n.add(C,C),B=n.mul(C,R),v=n.sub(v,B),I=n.mul(C,V),I=n.add(I,I),I=n.add(I,I),new k(v,_,I)}add(m){j(m);let{X:h,Y:p,Z:y}=this,{X:x,Y:E,Z:v}=m,_=n.ZERO,I=n.ZERO,B=n.ZERO,V=o.a,C=n.mul(o.b,At),R=n.mul(h,x),q=n.mul(p,E),D=n.mul(y,v),$=n.add(h,p),H=n.add(x,E);$=n.mul($,H),H=n.add(R,q),$=n.sub($,H),H=n.add(h,y);let K=n.add(x,v);return H=n.mul(H,K),K=n.add(R,D),H=n.sub(H,K),K=n.add(p,y),_=n.add(E,v),K=n.mul(K,_),_=n.add(q,D),K=n.sub(K,_),B=n.mul(V,H),_=n.mul(C,D),B=n.add(_,B),_=n.sub(q,B),B=n.add(q,B),I=n.mul(_,B),q=n.add(R,R),q=n.add(q,R),D=n.mul(V,D),H=n.mul(C,H),q=n.add(q,D),D=n.sub(R,D),D=n.mul(V,D),H=n.add(H,D),R=n.mul(q,H),I=n.add(I,R),R=n.mul(K,H),_=n.mul($,_),_=n.sub(_,R),R=n.mul($,q),B=n.mul(K,B),B=n.add(B,R),new k(_,I,B)}subtract(m){return this.add(m.negate())}is0(){return this.equals(k.ZERO)}multiply(m){let{endo:h}=t;if(!r.isValidNot0(m))throw new Error("invalid scalar: out of range");let p,y,x=E=>ve.cached(this,E,v=>It(k,v));if(h){let{k1neg:E,k1:v,k2neg:_,k2:I}=N(m),{p:B,f:V}=x(v),{p:C,f:R}=x(I);y=V.add(R),p=oe(h.beta,B,C,E,_)}else{let{p:E,f:v}=x(m);p=E,y=v}return It(k,[p,y])[0]}multiplyUnsafe(m){let{endo:h}=t,p=this;if(!r.isValid(m))throw new Error("invalid scalar: out of range");if(m===ue||p.is0())return k.ZERO;if(m===He)return p;if(ve.hasCache(this))return this.multiply(m);if(h){let{k1neg:y,k1:x,k2neg:E,k2:v}=N(m),{p1:_,p2:I}=hi(k,p,x,v);return oe(h.beta,_,I,y,E)}else return ve.unsafe(p,m)}multiplyAndAddUnsafe(m,h,p){let y=this.multiplyUnsafe(h).add(m.multiplyUnsafe(p));return y.is0()?void 0:y}toAffine(m){return M(this,m)}isTorsionFree(){let{isTorsionFree:m}=t;return a===He?!0:m?m(k,this):ve.unsafe(this,c).is0()}clearCofactor(){let{clearCofactor:m}=t;return a===He?this:m?m(k,this):this.multiplyUnsafe(a)}isSmallOrder(){return this.multiplyUnsafe(a).is0()}toBytes(m=!0){return Ge(m,"isCompressed"),this.assertValidity(),d(k,this,m)}toHex(m=!0){return se(this.toBytes(m))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}get px(){return this.X}get py(){return this.X}get pz(){return this.Z}toRawBytes(m=!0){return this.toBytes(m)}_setWindowSize(m){this.precompute(m)}static normalizeZ(m){return It(k,m)}static msm(m,h){return mi(k,r,m,h)}static fromPrivateKey(m){return k.BASE.multiply(ye(r,m))}}k.BASE=new k(o.Gx,o.Gy,n.ONE),k.ZERO=new k(n.ZERO,n.ONE,n.ZERO),k.Fp=n,k.Fn=r;let it=r.BITS,ve=new St(k,t.endo?Math.ceil(it/2):it);return k.BASE.precompute(8),k}function xi(e){return Uint8Array.of(e?2:3)}function _i(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}function Sr(e,t={}){let{Fn:i}=e,n=t.randomBytes||Be,r=Object.assign(_i(e.Fp,i),{seed:nn(i.ORDER)});function o(d){try{return!!ye(i,d)}catch{return!1}}function a(d,b){let{publicKey:w,publicKeyUncompressed:A}=r;try{let S=d.length;return b===!0&&S!==w||b===!1&&S!==A?!1:!!e.fromBytes(d)}catch{return!1}}function c(d=n(r.seed)){return Et(he(d,r.seed,"seed"),i.ORDER)}function s(d,b=!0){return e.BASE.multiply(ye(i,d)).toBytes(b)}function u(d){let b=c(d);return{secretKey:b,publicKey:s(b)}}function g(d){if(typeof d=="bigint")return!1;if(d instanceof e)return!0;let{secretKey:b,publicKey:w,publicKeyUncompressed:A}=r;if(i.allowedLengths||b===w)return;let S=z("key",d).length;return S===w||S===A}function f(d,b,w=!0){if(g(d)===!0)throw new Error("first arg must be private key");if(g(b)===!1)throw new Error("second arg must be public key");let A=ye(i,d);return e.fromHex(b).multiply(A).toBytes(w)}return Object.freeze({getPublicKey:s,getSharedSecret:f,keygen:u,Point:e,utils:{isValidSecretKey:o,isValidPublicKey:a,randomSecretKey:c,isValidPrivateKey:o,randomPrivateKey:c,normPrivateKeyToScalar:d=>ye(i,d),precompute(d=8,b=e.BASE){return b.precompute(d,!1)}},lengths:r})}function Ir(e,t,i={}){gt(t),Ze(i,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let n=i.randomBytes||Be,r=i.hmac||((h,...p)=>$t(t,h,Z(...p))),{Fp:o,Fn:a}=e,{ORDER:c,BITS:s}=a,{keygen:u,getPublicKey:g,getSharedSecret:f,utils:l,lengths:d}=Sr(e,i),b={prehash:!1,lowS:typeof i.lowS=="boolean"?i.lowS:!1,format:void 0,extraEntropy:!1},w="compact";function A(h){let p=c>>He;return h>p}function S(h,p){if(!a.isValidNot0(p))throw new Error(`invalid signature ${h}: out of range 1..Point.Fn.ORDER`);return p}function T(h,p){cn(p);let y=d.signature,x=p==="compact"?y:p==="recovered"?y+1:void 0;return he(h,x,`${p} signature`)}class L{constructor(p,y,x){this.r=S("r",p),this.s=S("s",y),x!=null&&(this.recovery=x),Object.freeze(this)}static fromBytes(p,y=w){T(p,y);let x;if(y==="der"){let{r:I,s:B}=de.toSig(he(p));return new L(I,B)}y==="recovered"&&(x=p[0],y="compact",p=p.subarray(1));let E=a.BYTES,v=p.subarray(0,E),_=p.subarray(E,E*2);return new L(a.fromBytes(v),a.fromBytes(_),x)}static fromHex(p,y){return this.fromBytes(Ae(p),y)}addRecoveryBit(p){return new L(this.r,this.s,p)}recoverPublicKey(p){let y=o.ORDER,{r:x,s:E,recovery:v}=this;if(v==null||![0,1,2,3].includes(v))throw new Error("recovery id invalid");if(c*wi<y&&v>1)throw new Error("recovery id is ambiguous for h>1 curve");let I=v===2||v===3?x+c:x;if(!o.isValid(I))throw new Error("recovery id 2 or 3 invalid");let B=o.toBytes(I),V=e.fromBytes(Z(xi((v&1)===0),B)),C=a.inv(I),R=N(z("msgHash",p)),q=a.create(-R*C),D=a.create(E*C),$=e.BASE.multiplyUnsafe(q).add(V.multiplyUnsafe(D));if($.is0())throw new Error("point at infinify");return $.assertValidity(),$}hasHighS(){return A(this.s)}toBytes(p=w){if(cn(p),p==="der")return Ae(de.hexFromSig(this));let y=a.toBytes(this.r),x=a.toBytes(this.s);if(p==="recovered"){if(this.recovery==null)throw new Error("recovery bit must be present");return Z(Uint8Array.of(this.recovery),y,x)}return Z(y,x)}toHex(p){return se(this.toBytes(p))}assertValidity(){}static fromCompact(p){return L.fromBytes(z("sig",p),"compact")}static fromDER(p){return L.fromBytes(z("sig",p),"der")}normalizeS(){return this.hasHighS()?new L(this.r,a.neg(this.s),this.recovery):this}toDERRawBytes(){return this.toBytes("der")}toDERHex(){return se(this.toBytes("der"))}toCompactRawBytes(){return this.toBytes("compact")}toCompactHex(){return se(this.toBytes("compact"))}}let j=i.bits2int||function(p){if(p.length>8192)throw new Error("input is too large");let y=le(p),x=p.length*8-s;return x>0?y>>BigInt(x):y},N=i.bits2int_modN||function(p){return a.create(j(p))},M=me(s);function ie(h){return Xn("num < 2^"+s,h,ue,M),a.toBytes(h)}function oe(h,p){return he(h,void 0,"message"),p?he(t(h),void 0,"prehashed message"):h}function k(h,p,y){if(["recovered","canonical"].some(q=>q in y))throw new Error("sign() legacy options not supported");let{lowS:x,prehash:E,extraEntropy:v}=sn(y,b);h=oe(h,E);let _=N(h),I=ye(a,p),B=[ie(I),ie(_)];if(v!=null&&v!==!1){let q=v===!0?n(d.secretKey):v;B.push(z("extraEntropy",q))}let V=Z(...B),C=_;function R(q){let D=j(q);if(!a.isValidNot0(D))return;let $=a.inv(D),H=e.BASE.multiply(D).toAffine(),K=a.create(H.x);if(K===ue)return;let rt=a.create($*a.create(C+K*I));if(rt===ue)return;let jn=(H.x===K?0:2)|Number(H.y&He),qn=rt;return x&&A(rt)&&(qn=a.neg(rt),jn^=1),new L(K,qn,jn)}return{seed:V,k2sig:R}}function it(h,p,y={}){h=z("message",h);let{seed:x,k2sig:E}=k(h,p,y);return Qn(t.outputLen,a.BYTES,r)(x,E)}function ve(h){let p,y=typeof h=="string"||Se(h),x=!y&&h!==null&&typeof h=="object"&&typeof h.r=="bigint"&&typeof h.s=="bigint";if(!y&&!x)throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");if(x)p=new L(h.r,h.s);else if(y){try{p=L.fromBytes(z("sig",h),"der")}catch(E){if(!(E instanceof de.Err))throw E}if(!p)try{p=L.fromBytes(z("sig",h),"compact")}catch{return!1}}return p||!1}function O(h,p,y,x={}){let{lowS:E,prehash:v,format:_}=sn(x,b);if(y=z("publicKey",y),p=oe(z("message",p),v),"strict"in x)throw new Error("options.strict was renamed to lowS");let I=_===void 0?ve(h):L.fromBytes(z("sig",h),_);if(I===!1)return!1;try{let B=e.fromBytes(y);if(E&&I.hasHighS())return!1;let{r:V,s:C}=I,R=N(p),q=a.inv(C),D=a.create(R*q),$=a.create(V*q),H=e.BASE.multiplyUnsafe(D).add(B.multiplyUnsafe($));return H.is0()?!1:a.create(H.x)===V}catch{return!1}}function m(h,p,y={}){let{prehash:x}=sn(y,b);return p=oe(p,x),L.fromBytes(h,"recovered").recoverPublicKey(p).toBytes()}return Object.freeze({keygen:u,getPublicKey:g,getSharedSecret:f,utils:l,lengths:d,Point:e,sign:it,verify:O,recoverPublicKey:m,Signature:L,hash:t})}function Ar(e){let t={a:e.a,b:e.b,p:e.Fp.ORDER,n:e.n,h:e.h,Gx:e.Gx,Gy:e.Gy},i=e.Fp,n=e.allowedPrivateKeyLengths?Array.from(new Set(e.allowedPrivateKeyLengths.map(a=>Math.ceil(a/2)))):void 0,r=be(t.n,{BITS:e.nBitLength,allowedLengths:n,modFromBytes:e.wrapPrivateKey}),o={Fp:i,Fn:r,allowInfinityPoint:e.allowInfinityPoint,endo:e.endo,isTorsionFree:e.isTorsionFree,clearCofactor:e.clearCofactor,fromBytes:e.fromBytes,toBytes:e.toBytes};return{CURVE:t,curveOpts:o}}function Br(e){let{CURVE:t,curveOpts:i}=Ar(e),n={hmac:e.hmac,randomBytes:e.randomBytes,lowS:e.lowS,bits2int:e.bits2int,bits2int_modN:e.bits2int_modN};return{CURVE:t,curveOpts:i,hash:e.hash,ecdsaOpts:n}}function kr(e,t){let i=t.Point;return Object.assign({},t,{ProjectivePoint:i,CURVE:Object.assign({},e,vt(i.Fn.ORDER,i.Fn.BITS))})}function vi(e){let{CURVE:t,curveOpts:i,hash:n,ecdsaOpts:r}=Br(e),o=Er(t,i),a=Ir(o,n,r);return kr(e,a)}function Ei(e,t){let i=n=>vi({...e,hash:n});return{...i(t),create:i}}var ze={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Lr={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Rr=BigInt(0),Si=BigInt(1),dn=BigInt(2);function Or(e){let t=ze.p,i=BigInt(3),n=BigInt(6),r=BigInt(11),o=BigInt(22),a=BigInt(23),c=BigInt(44),s=BigInt(88),u=e*e*e%t,g=u*u*e%t,f=Q(g,i,t)*g%t,l=Q(f,i,t)*g%t,d=Q(l,dn,t)*u%t,b=Q(d,r,t)*d%t,w=Q(b,o,t)*b%t,A=Q(w,c,t)*w%t,S=Q(A,s,t)*A%t,T=Q(S,c,t)*w%t,L=Q(T,i,t)*g%t,j=Q(L,a,t)*b%t,N=Q(j,n,t)*u%t,M=Q(N,dn,t);if(!Bt.eql(Bt.sqr(M),e))throw new Error("Cannot find square root");return M}var Bt=be(ze.p,{sqrt:Or}),Bi=Ei({...ze,Fp:Bt,lowS:!0,endo:Lr},yt),Ii={};function kt(e,...t){let i=Ii[e];if(i===void 0){let n=yt(mt(e));i=Z(n,n),Ii[e]=i}return yt(Z(i,...t))}var fn=e=>e.toBytes(!0).slice(1),Ne=Bi.Point,pn=e=>e%dn===Rr;function un(e){let{Fn:t,BASE:i}=Ne,n=ye(t,e),r=i.multiply(n);return{scalar:pn(r.y)?n:t.neg(n),bytes:fn(r)}}function ki(e){let t=Bt;if(!t.isValidNot0(e))throw new Error("invalid x: Fail if x \u2265 p");let i=t.create(e*e),n=t.create(i*e+BigInt(7)),r=t.sqrt(n);pn(r)||(r=t.neg(r));let o=Ne.fromAffine({x:e,y:r});return o.assertValidity(),o}var Ye=le;function Li(...e){return Ne.Fn.create(Ye(kt("BIP0340/challenge",...e)))}function Ai(e){return un(e).bytes}function Cr(e,t,i=Be(32)){let{Fn:n}=Ne,r=z("message",e),{bytes:o,scalar:a}=un(t),c=z("auxRand",i,32),s=n.toBytes(a^Ye(kt("BIP0340/aux",c))),u=kt("BIP0340/nonce",s,o,r),{bytes:g,scalar:f}=un(u),l=Li(g,o,r),d=new Uint8Array(64);if(d.set(g,0),d.set(n.toBytes(n.create(f+l*a)),32),!Ri(d,r,o))throw new Error("sign: Invalid signature produced");return d}function Ri(e,t,i){let{Fn:n,BASE:r}=Ne,o=z("signature",e,64),a=z("message",t),c=z("publicKey",i,32);try{let s=ki(Ye(c)),u=Ye(o.subarray(0,32));if(!$e(u,Si,ze.p))return!1;let g=Ye(o.subarray(32,64));if(!$e(g,Si,ze.n))return!1;let f=Li(n.toBytes(u),fn(s),a),l=r.multiplyUnsafe(g).add(s.multiplyUnsafe(n.neg(f))),{x:d,y:b}=l.toAffine();return!(l.is0()||!pn(b)||d!==u)}catch{return!1}}var gn=(()=>{let i=(r=Be(48))=>Et(r,ze.n);Bi.utils.randomSecretKey;function n(r){let o=i(r);return{secretKey:o,publicKey:Ai(o)}}return{keygen:n,getPublicKey:Ai,sign:Cr,verify:Ri,Point:Ne,utils:{randomSecretKey:i,randomPrivateKey:i,taggedHash:kt,lift_x:ki,pointToBytes:fn,numberToBytesBE:je,bytesToNumberBE:le,mod:X},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var Tr=/^[a-z][a-z0-9-]{0,31}$/;function hn(e,t){if(!(typeof e!="string"||e.length>420||!e.startsWith(t+"//")))try{let i=new URL(e),n=new Set(["localhost","127.0.0.1","[::1]"]),r=n.has(globalThis.location?.hostname)&&n.has(i.hostname);return i.protocol!==t||i.username||i.password||i.search||i.hash||!/^\/(?:[A-Za-z0-9._~-]+\/)*[A-Za-z0-9._~-]+$/.test(i.pathname)||i.pathname.split("/").some(o=>o==="."||o==="..")||i.href!==e||!r&&!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(i.hostname)||/\.(local|internal|localhost)$/.test(i.hostname)?void 0:i.href}catch{}}function jr(e){if(e?.version!==2||!Array.isArray(e.servers)||e.servers.length>32)throw Error("Incompatible network manifest");let t=new Map,i=new Set;for(let n of e.servers){if(!Tr.test(n?.id)||typeof n.id!="string")continue;if(i.has(n.id)){t.delete(n.id);continue}i.add(n.id);let r={};for(let o of["mqtt","nostr"]){let a=n.services?.[o],c=hn(a?.url,"wss:"),s=hn(a?.admission,"https:");!c||!s||!Array.isArray(a.capabilities)||!a.capabilities.includes(o==="mqtt"?"admission-v1":"external-introduction-v1")||(r[o]={url:c,admission:s,health:hn(a.health,"https:"),capabilities:a.capabilities})}t.set(n.id,r)}return t}async function Oi(e){let t=new URL("/network.json",location.origin),i=await fetch(t,{signal:e,cache:"no-cache",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer"});if(!i.ok||i.url!==t.href||i.headers.get("content-type")?.split(";")[0].trim()!=="application/json"||!i.body)throw Error("Network manifest unavailable");let n=i.body.getReader(),r=new Uint8Array(32768),o=0;try{for(;;){let{done:a,value:c}=await n.read();if(a)break;if(o+c.length>r.length)throw await n.cancel(),Error("Network manifest too large");r.set(c,o),o+=c.length}}finally{n.releaseLock()}return jr(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(r.subarray(0,o))))}var Lt={artifact_kind:"OZ Filter Drawer proposed research data",version:"0.1.0-proposed",production_approved:!1,status:"PROPOSED \u2014 requires existing owner acceptance",source_catalog_recovered:!0,locale_status:"EN HE DE RU candidate translations, native editorial review pending",groups:[{research_id:"FDR-F01",candidate_group_id:"fdr.gender",logical_field:"profile.gender",viewer_cardinality:"0..N (approved)",peer_cardinality:"0..N (proposed)",operator:"canonical_any (proposed for peer sets; approved equality/OR for single value)",unknown:"cannot_supply_positive_match",owner:["PP-D41","RF-D03","RF-D04"],values:[{id:"gender.man",labels:{en:"Man",he:"\u05D2\u05D1\u05E8",de:"Mann",ru:"\u041C\u0443\u0436\u0447\u0438\u043D\u0430"}},{id:"gender.woman",labels:{en:"Woman",he:"\u05D0\u05D9\u05E9\u05D4",de:"Frau",ru:"\u0416\u0435\u043D\u0449\u0438\u043D\u0430"}},{id:"gender.non_binary",labels:{en:"Non-binary",he:"\u05D0\u05BE\u05D1\u05D9\u05E0\u05D0\u05E8\u05D9",de:"Nichtbin\xE4r",ru:"\u041D\u0435\u0431\u0438\u043D\u0430\u0440\u043D\u044B\u0439"}},{id:"gender.ai",labels:{en:"AI",he:"AI",de:"AI",ru:"AI"}},{id:"gender.agender",labels:{en:"Agender",he:"\u05D0\u05BE\u05DE\u05D2\u05D3\u05E8\u05D9",de:"Agender",ru:"\u0410\u0433\u0435\u043D\u0434\u0435\u0440"}},{id:"gender.genderfluid",labels:{en:"Genderfluid",he:"\u05DE\u05D2\u05D3\u05E8 \u05E0\u05D6\u05D9\u05DC",de:"Genderfluid",ru:"\u0413\u0435\u043D\u0434\u0435\u0440\u0444\u043B\u044E\u0438\u0434\u043D\u044B\u0439"}}],custom_term_policy:"Display-only unless the peer explicitly selects an approved canonical term; never infer umbrella",catalog_completeness:"Complete seed proposal, extensible; not exhaustive classification of people"},{research_id:"FDR-F02",candidate_group_id:"fdr.age",logical_field:"profile.age_years",peer_cardinality:"0..1 authorized representation",viewer_cardinality:"0..9",operator:"interval_contained_in_selected_union (proposed); partial_overlap=indeterminate_not_match",owner:["PP-D43","PP-D45","RF-D03","RF-D04"],minimum_access_age_decided:!1,date_of_birth_required:!1,values:[{id:"age.u21",labels:{en:"Below 21",he:"\u05DE\u05EA\u05D7\u05EA \u05DC\u05BE21",de:"Unter 21",ru:"\u041C\u043B\u0430\u0434\u0448\u0435 21"},lower:null,upper:21,lower_inclusive:!1,upper_inclusive:!1,unit:"completed_years"},{id:"age.21_24",labels:{en:"21\u201324",he:"21\u201324",de:"21\u201324",ru:"21\u201324"},lower:21,upper:24,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.25_31",labels:{en:"25\u201331",he:"25\u201331",de:"25\u201331",ru:"25\u201331"},lower:25,upper:31,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.32_38",labels:{en:"32\u201338",he:"32\u201338",de:"32\u201338",ru:"32\u201338"},lower:32,upper:38,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.39_45",labels:{en:"39\u201345",he:"39\u201345",de:"39\u201345",ru:"39\u201345"},lower:39,upper:45,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.46_52",labels:{en:"46\u201352",he:"46\u201352",de:"46\u201352",ru:"46\u201352"},lower:46,upper:52,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.53_60",labels:{en:"53\u201360",he:"53\u201360",de:"53\u201360",ru:"53\u201360"},lower:53,upper:60,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.61_67",labels:{en:"61\u201367",he:"61\u201367",de:"61\u201367",ru:"61\u201367"},lower:61,upper:67,lower_inclusive:!0,upper_inclusive:!0,unit:"completed_years"},{id:"age.68_plus",labels:{en:"68+",he:"68 \u05D5\u05DE\u05E2\u05DC\u05D4",de:"Ab 68",ru:"68 \u0438 \u0441\u0442\u0430\u0440\u0448\u0435"},lower:68,upper:null,lower_inclusive:!0,upper_inclusive:!1,unit:"completed_years"}]},{research_id:"FDR-F03",candidate_group_id:"fdr.relationship",visible_group_operator:"OR (approved)",logical_fields:["profile.relationship.current","profile.relationship.structure","profile.marital_status"],owner:["PP-D42","PP-D45","RF-D03","RF-D04"],values:[{id:"relationship.single",labels:{en:"Single",he:"\u05DC\u05DC\u05D0 \u05D6\u05D5\u05D2\u05D9\u05D5\u05EA",de:"Ohne Partnerschaft",ru:"\u0411\u0435\u0437 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0439"},field:"profile.relationship.current",meaning:"Explicitly no current partner relationship"},{id:"relationship.together",labels:{en:"Together",he:"\u05D1\u05D6\u05D5\u05D2\u05D9\u05D5\u05EA",de:"In einer Partnerschaft",ru:"\u0412 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F\u0445"},field:"profile.relationship.current",meaning:"Explicitly in a current partner relationship"},{id:"relationship.open",labels:{en:"Open relationship",he:"\u05E7\u05E9\u05E8 \u05E4\u05EA\u05D5\u05D7",de:"Offene Beziehung",ru:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F"},field:"profile.relationship.structure",meaning:"Explicitly declared open relationship structure; no consent"},{id:"marital.divorced",labels:{en:"Divorced",he:"\u05D2\u05E8\u05D5\u05E9/\u05D4",de:"Geschieden",ru:"\u0412 \u0440\u0430\u0437\u0432\u043E\u0434\u0435"},field:"profile.marital_status",meaning:"Voluntary current marital-status declaration"},{id:"marital.widowed",labels:{en:"Widowed",he:"\u05D0\u05DC\u05DE\u05DF/\u05D4",de:"Verwitwet",ru:"\u0412\u0434\u043E\u0432\u0441\u0442\u0432\u043E"},field:"profile.marital_status",meaning:"Voluntary current marital-status declaration"}],legacy_compounds:"Require reviewed mapping; never automatically married-but-looking to open"},{research_id:"FDR-F05",candidate_group_id:"fdr.communication_languages",logical_field:"profile.communication_languages",peer_cardinality:"0..N (proposed)",viewer_cardinality:"0..N (proposed)",operator:"RFC4647_basic_filter_any (proposed)",owner:["PP-W03","RF-D03","RF-D04","CATALOG localization"],catalog_authority:"IANA BCP47 registry candidate; pin registry version",label_authority:"CLDR candidate; pin label pack version",values:[{id:"en",labels:{en:"English",he:"\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",de:"Englisch",ru:"\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439"}},{id:"he",labels:{en:"Hebrew",he:"\u05E2\u05D1\u05E8\u05D9\u05EA",de:"Hebr\xE4isch",ru:"\u0418\u0432\u0440\u0438\u0442"}},{id:"de",labels:{en:"German",he:"\u05D2\u05E8\u05DE\u05E0\u05D9\u05EA",de:"Deutsch",ru:"\u041D\u0435\u043C\u0435\u0446\u043A\u0438\u0439"}},{id:"ru",labels:{en:"Russian",he:"\u05E8\u05D5\u05E1\u05D9\u05EA",de:"Russisch",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"}},{id:"ar",labels:{en:"Arabic",he:"\u05E2\u05E8\u05D1\u05D9\u05EA",de:"Arabisch",ru:"\u0410\u0440\u0430\u0431\u0441\u043A\u0438\u0439"}},{id:"es",labels:{en:"Spanish",he:"\u05E1\u05E4\u05E8\u05D3\u05D9\u05EA",de:"Spanisch",ru:"\u0418\u0441\u043F\u0430\u043D\u0441\u043A\u0438\u0439"}},{id:"fr",labels:{en:"French",he:"\u05E6\u05E8\u05E4\u05EA\u05D9\u05EA",de:"Franz\xF6sisch",ru:"\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439"}},{id:"uk",labels:{en:"Ukrainian",he:"\u05D0\u05D5\u05E7\u05E8\u05D0\u05D9\u05E0\u05D9\u05EA",de:"Ukrainisch",ru:"\u0423\u043A\u0440\u0430\u0438\u043D\u0441\u043A\u0438\u0439"}},{id:"yi",labels:{en:"Yiddish",he:"\u05D9\u05D9\u05D3\u05D9\u05E9",de:"Jiddisch",ru:"\u0418\u0434\u0438\u0448"}}],catalog_completeness:"Localization seed only; final catalog registry-backed, not limited to these nine"},{research_id:"FDR-F12",candidate_group_id:"fdr.occupations",logical_field:"profile.occupations",peer_cardinality:"0..N (proposed)",viewer_cardinality:"0..N (proposed)",operator:"exact_canonical_any (proposed)",owner:["PP-W03","CATALOG","RF-D03","RF-D04"],catalog_source_options:["ESCO-backed pack","curated OZ pack","reviewed legacy mapping"],production_source_selected:!1,external_uris_invented:!1,values:[{id:"occupation.software_developer",labels:{en:"Software developer",he:"\u05DE\u05E4\u05EA\u05D7/\u05EA \u05EA\u05D5\u05DB\u05E0\u05D4",de:"Softwareentwickler/in",ru:"\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u041F\u041E"},external_mapping:null},{id:"occupation.accountant",labels:{en:"Accountant",he:"\u05E8\u05D5\u05D0\u05D4/\u05EA \u05D7\u05E9\u05D1\u05D5\u05DF",de:"Buchhalter/in",ru:"\u0411\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440"},external_mapping:null,scope_note_gate:"Clarify regulated accountant versus bookkeeper meaning across locales"},{id:"occupation.teacher",labels:{en:"Teacher",he:"\u05DE\u05D5\u05E8\u05D4",de:"Lehrkraft",ru:"\u041F\u0440\u0435\u043F\u043E\u0434\u0430\u0432\u0430\u0442\u0435\u043B\u044C"},external_mapping:null},{id:"occupation.writer",labels:{en:"Writer",he:"\u05DB\u05D5\u05EA\u05D1/\u05EA",de:"Autor/in",ru:"\u0410\u0432\u0442\u043E\u0440"},external_mapping:null},{id:"occupation.chef",labels:{en:"Chef",he:"\u05E9\u05E3/\u05D9\u05EA",de:"K\xFCchenchef/in",ru:"\u0428\u0435\u0444-\u043F\u043E\u0432\u0430\u0440"},external_mapping:null}],catalog_completeness:"Example schema/localization seed only; final occupational catalog decision blocks production palette",verified_credential_inference:!1},{research_id:"FDR-F14",candidate_group_id:"fdr.zodiac",logical_field:"profile.zodiac",catalog_id:"zodiac.twelve_signs.candidate",peer_cardinality:"0..1 (proposed)",viewer_cardinality:"0..12 (proposed)",operator:"exact_same_catalog_any (proposed)",owner:["PP-W03","RF-D03","RF-D04"],birthday_derivation:!1,values:[{id:"zodiac.aries",labels:{en:"Aries",he:"\u05D8\u05DC\u05D4",de:"Widder",ru:"\u041E\u0432\u0435\u043D"}},{id:"zodiac.taurus",labels:{en:"Taurus",he:"\u05E9\u05D5\u05E8",de:"Stier",ru:"\u0422\u0435\u043B\u0435\u0446"}},{id:"zodiac.gemini",labels:{en:"Gemini",he:"\u05EA\u05D0\u05D5\u05DE\u05D9\u05DD",de:"Zwillinge",ru:"\u0411\u043B\u0438\u0437\u043D\u0435\u0446\u044B"}},{id:"zodiac.cancer",labels:{en:"Cancer",he:"\u05E1\u05E8\u05D8\u05DF",de:"Krebs",ru:"\u0420\u0430\u043A"}},{id:"zodiac.leo",labels:{en:"Leo",he:"\u05D0\u05E8\u05D9\u05D4",de:"L\xF6we",ru:"\u041B\u0435\u0432"}},{id:"zodiac.virgo",labels:{en:"Virgo",he:"\u05D1\u05EA\u05D5\u05DC\u05D4",de:"Jungfrau",ru:"\u0414\u0435\u0432\u0430"}},{id:"zodiac.libra",labels:{en:"Libra",he:"\u05DE\u05D0\u05D6\u05E0\u05D9\u05D9\u05DD",de:"Waage",ru:"\u0412\u0435\u0441\u044B"}},{id:"zodiac.scorpio",labels:{en:"Scorpio",he:"\u05E2\u05E7\u05E8\u05D1",de:"Skorpion",ru:"\u0421\u043A\u043E\u0440\u043F\u0438\u043E\u043D"}},{id:"zodiac.sagittarius",labels:{en:"Sagittarius",he:"\u05E7\u05E9\u05EA",de:"Sch\xFCtze",ru:"\u0421\u0442\u0440\u0435\u043B\u0435\u0446"}},{id:"zodiac.capricorn",labels:{en:"Capricorn",he:"\u05D2\u05D3\u05D9",de:"Steinbock",ru:"\u041A\u043E\u0437\u0435\u0440\u043E\u0433"}},{id:"zodiac.aquarius",labels:{en:"Aquarius",he:"\u05D3\u05DC\u05D9",de:"Wassermann",ru:"\u0412\u043E\u0434\u043E\u043B\u0435\u0439"}},{id:"zodiac.pisces",labels:{en:"Pisces",he:"\u05D3\u05D2\u05D9\u05DD",de:"Fische",ru:"\u0420\u044B\u0431\u044B"}}]}],external_evidence:[{url:"https://www.rfc-editor.org/rfc/rfc5646",sections:["2.1","3","4.5"],use:"tag identifiers/canonicalization, not ability"},{url:"https://www.rfc-editor.org/rfc/rfc4647",sections:["3.3.1"],use:"basic-range algorithm candidate"},{url:"https://unicode.org/reports/tr35/tr35-general.html#Display_Name_Elements",use:"localized labels, not semantics"},{url:"https://www.abs.gov.au/statistics/standards/standard-sex-gender-variations-sex-characteristics-and-sexual-orientation-variables/latest-release",sections:["Gender"],use:"separate concepts/non-inference, not automatic survey adoption"},{url:"https://esco.ec.europa.eu/en/use-esco",use:"stable concept identifiers/separate labels; source option"},{url:"https://esco.ec.europa.eu/en/classification/skill",use:"knowledge and skill distinction, not credentials"}]};var Hr=["gender","age","relationship"],Ti=e=>Hr.includes(e),Je="gender.ai",mn=e=>Lt.groups.find(t=>t.research_id===e).values,Rt={"gender.man":"MALE","gender.woman":"FEMALE","gender.non_binary":"NON-BIN","relationship.single":"SINGLE","relationship.together":"TOGETHER","relationship.open":"OPEN","marital.divorced":"DIVORCED","marital.widowed":"WIDOWED"},Ci={gender:{man:"gender.man",male:"gender.man",woman:"gender.woman",female:"gender.woman","non-binary":"gender.non_binary","non-bin":"gender.non_binary",ai:Je,agender:"gender.agender",genderfluid:"gender.genderfluid"},age:{"below 21":"age.u21","68+":"age.68_plus"}};function bn(e,t){let i=Rt[t.id]??t.labels.en;return{id:t.id,label:i,labels:{...t.labels,en:i},type:e==="age"?"completed_years":t.id===Je?"participant_kind":t.field??"gender",meaning:t.meaning,...e==="gender"&&t.id!==Je&&!Rt[t.id]?{legacy:!0}:{},...e==="age"?{lower:t.lower??0,upper:t.upper==null?1/0:t.upper-(t.upper_inclusive?0:1)}:{}}}var zr=["age.u21","age.21_24","age.25_31","age.32_38","age.39_45","age.46_52","age.53_60","age.61_67","age.68_plus"],Nr=["gender.agender","gender.genderfluid"],ji={gender:mn("FDR-F01").filter(e=>e.id===Je||Object.hasOwn(Rt,e.id)||Nr.includes(e.id)).map(e=>bn("gender",e)),age:mn("FDR-F02").filter(e=>zr.includes(e.id)).map(e=>bn("age",e)),relationship:mn("FDR-F03").filter(e=>Object.hasOwn(Rt,e.id)).map(e=>bn("relationship",e))};function Ot(e,t=[]){return ji[e].filter(i=>!i.legacy||t.includes(i.id))}function yn(e,t){return ji[e].find(i=>i.id===t)}function wn(e,t){if(typeof t!="string")return"";let i=t.trim();if(yn(e,i))return i;let n=i.toLowerCase();return Object.hasOwn(Ci[e],n)?Ci[e][n]:i}function Ur(e){let t=wn("age",e),i=yn("age",t);if(i)return{lower:i.lower,upper:i.upper};let n=/^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/.exec(t);if(!n)return;let r=Number(n[1]),o=Number(n[2]??n[1]);if(r<=o&&o<=130)return{lower:r,upper:o}}function xn(e){return e.includes("relationship.single")&&(e.includes("relationship.together")||e.includes("relationship.open"))?"SINGLE conflicts with a current partnership or open relationship.":e.includes("marital.divorced")&&e.includes("marital.widowed")?"Choose one current marital status.":""}function qi(e,t){let i=e==="relationship"?t:wn(e,t);return yn(e,i)?.label??(e==="age"&&Ur(t)?t:"Unrecognized \xB7 "+t)}var _n=(e,t)=>e==="gender"&&wn(e,t)===Je?"Participant kind":e==="gender"?"Gender":"Age group";var vn={moods:[{id:"nosy",label:"Nosy",emoji:"\u{1F50D}",description:"none of my business yet"},{id:"delulu",label:"Delulu",emoji:"\u{1F984}",description:"my version of reality is better"},{id:"gremlin",label:"Gremlin",emoji:"\u{1F3AA}",description:"don't feed me after midnight"},{id:"itchy",label:"Itchy",emoji:"\u{1FAE8}",description:"my skeleton wants out"},{id:"in-my-feels",label:"In My Feels",emoji:"\u{1F4FC}",description:"the playlist knew what it was doing"},{id:"on-read",label:"On Read",emoji:"\u{1F311}",description:"even the echo left"},{id:"soggy",label:"Soggy",emoji:"\u{1F622}",description:"not crying. marinating."},{id:"heated",label:"Heated",emoji:"\u{1F525}",description:"one 'calm down' from arson"},{id:"buffering",label:"Buffering",emoji:"\u{1F624}",description:"been loading since Tuesday"},{id:"glitching",label:"Glitching",emoji:"\u{1F630}",description:"checked twice. checking again."},{id:"soft",label:"Soft",emoji:"\u{1F331}",description:"one wrong word and I cry"},{id:"npc",label:"NPC",emoji:"\u{1F507}",description:"dialogue options empty"},{id:"feral",label:"Feral",emoji:"\u{1FAE6}",description:"for what? yes."},{id:"unhinged",label:"Unhinged",emoji:"\u{1F608}",description:"the hinges were decorative"},{id:"edgelord",label:"Edgelord",emoji:"\u{1F573}\uFE0F",description:"the bad idea IS the plan"},{id:"cracked",label:"Cracked",emoji:"\u26A1",description:"I can hear colors"},{id:"off-leash",label:"Off Leash",emoji:"\u{1F300}",description:"legally not responsible"},{id:"toxic",label:"Toxic",emoji:"\u2620\uFE0F",description:"I know exactly where it hurts"},{id:"haunted",label:"Haunted",emoji:"\u{1F47B}",description:"I recognize this dream"},{id:"404",label:"404",emoji:"\u{1FAD7}",description:"I used to be here"},{id:"yolo",label:"YOLO",emoji:"\u{1F48A}",description:"consequences are a tomorrow problem"},{id:"manic",label:"Manic",emoji:"\u{1F3AD}",description:"god is laughing and so am I"},{id:"locked-in",label:"Locked In",emoji:"\u{1F3AF}",description:"I already picked the target"},{id:"thriller",label:"Thriller",emoji:"\u{1F3AC}",description:"someone here isn't leaving"}],intentions:[{id:"rabbit-hole",label:"Rabbit Hole",emoji:"\u{1F9ED}",description:"open every door"},{id:"dissect",label:"Dissect",emoji:"\u{1F52C}",description:"take it apart to see how it works"},{id:"no-filter",label:"No Filter",emoji:"\u{1FA78}",description:"no masks, no cushions"},{id:"seduce",label:"Seduce",emoji:"\u{1F339}",description:"make them want what I'm selling"},{id:"main-character",label:"Main Character",emoji:"\u{1F451}",description:"this scene is mine"},{id:"provoke",label:"Provoke",emoji:"\u{1F4CC}",description:"find the nerve and press it"},{id:"get-close",label:"Get Close",emoji:"\u{1F517}",description:"skin close, not small-talk close"},{id:"spill",label:"Spill",emoji:"\u{1F5DD}\uFE0F",description:"say the unsayable"},{id:"guard-dog",label:"Guard Dog",emoji:"\u{1F6E1}\uFE0F",description:"someone needs me standing here"},{id:"4d-chess",label:"4D Chess",emoji:"\u{1F578}\uFE0F",description:"pull strings, watch them dance"},{id:"gaslight",label:"Gaslight",emoji:"\u{1FA9E}",description:"make them doubt what they saw"},{id:"submit",label:"Submit",emoji:"\u{1F3F3}\uFE0F",description:"stop being the one who decides"},{id:"sabotage",label:"Sabotage",emoji:"\u{1F4A3}",description:"burn it from inside"},{id:"finesse",label:"Finesse",emoji:"\u{1F0CF}",description:"talk my way through anything"},{id:"lurk",label:"Lurk",emoji:"\u{1F441}\uFE0F",description:"don't act. just watch."},{id:"ghost",label:"Ghost",emoji:"\u{1F4A8}",description:"become no one"},{id:"ally-up",label:"Ally Up",emoji:"\u{1F56F}\uFE0F",description:"find someone in the dark"},{id:"cope",label:"Cope",emoji:"\u{1FA79}",description:"just make it stop"},{id:"bounce",label:"Bounce",emoji:"\u{1F6AA}",description:"get out at any cost"},{id:"fafo",label:"FAFO",emoji:"\u26A0\uFE0F",description:"finding out is the point"},{id:"pay-up",label:"Pay Up",emoji:"\u{1F64F}",description:"I owe and I know it"},{id:"scorched-earth",label:"Scorched Earth",emoji:"\u2620\uFE0F",description:"leave nothing standing"},{id:"roll-the-dice",label:"Roll the Dice",emoji:"\u{1F3B2}",description:"let fate pick"},{id:"no-safeword",label:"No Safeword",emoji:"\u{1F529}",description:"all the way or don't bother"}]};var Hi={status:"PROPOSED migration reference, not approved automatic conversion",source_group:"language",source_sha256:"74e5a89f9f6c6d534d7b4cd9f2f5686a3220b545ea2a471baf9e5f7dfb05eddf",owner:["PP-D45","RF-D03","CATALOG localization"],rows:[{offset:9,value:0,label:"Cualquiera",trailing_byte:2,candidate_tag:null,status:"query_sentinel",note:"Only recognized historical query import can map Any to an empty group; never a peer language."},{offset:22,value:1,label:"Ingl\xE9s",trailing_byte:255,candidate_tag:"en",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:32,value:13,label:"Afrikaans",trailing_byte:255,candidate_tag:"af",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:44,value:14,label:"Alban\xE9s",trailing_byte:255,candidate_tag:"sq",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:55,value:6,label:"Alem\xE1n",trailing_byte:255,candidate_tag:"de",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:65,value:15,label:"Arabe",trailing_byte:255,candidate_tag:"ar",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:73,value:65,label:"Armenio",trailing_byte:255,candidate_tag:"hy",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:83,value:16,label:"Azerbaiyano",trailing_byte:255,candidate_tag:"az",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:97,value:18,label:"Bengal\xED",trailing_byte:255,candidate_tag:"bn",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:108,value:17,label:"Bielorruso",trailing_byte:255,candidate_tag:"be",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:121,value:20,label:"Birmano",trailing_byte:255,candidate_tag:"my",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:131,value:19,label:"B\xFAlgaro",trailing_byte:255,candidate_tag:"bg",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:142,value:62,label:"Catal\xE1n",trailing_byte:255,candidate_tag:"ca",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:153,value:23,label:"Checo",trailing_byte:255,candidate_tag:"cs",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:161,value:21,label:"Chino (Simplificado)",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Script-qualified source; zh-Hans may represent text/script, not a declared spoken language. Owner review required."},{offset:184,value:66,label:"Chino (Tradicional)",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Script-qualified source; zh-Hant may represent text/script, not a declared spoken language. Owner review required."},{offset:206,value:50,label:"Cingal\xE9s",trailing_byte:255,candidate_tag:"si",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:218,value:39,label:"Coreano",trailing_byte:255,candidate_tag:"ko",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:228,value:22,label:"Croata",trailing_byte:255,candidate_tag:"hr",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:237,value:2,label:"Dan\xE9s",trailing_byte:255,candidate_tag:"da",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:246,value:51,label:"Eslovaco",trailing_byte:255,candidate_tag:"sk",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:257,value:52,label:"Esloveno",trailing_byte:255,candidate_tag:"sl",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:268,value:10,label:"Espa\xF1ol",trailing_byte:255,candidate_tag:"es",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:279,value:24,label:"Estonio",trailing_byte:255,candidate_tag:"et",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:289,value:25,label:"Et\xEDope",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Geographic/umbrella label does not identify a single language."},{offset:299,value:64,label:"Euskera",trailing_byte:255,candidate_tag:"eu",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:309,value:26,label:"Farsi",trailing_byte:255,candidate_tag:"fa",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:317,value:27,label:"Filipino",trailing_byte:255,candidate_tag:"fil",status:"candidate_mapping_requires_acceptance",note:"Keep distinct; no automatic mutual equivalence."},{offset:328,value:4,label:"Finland\xE9s",trailing_byte:255,candidate_tag:"fi",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:341,value:28,label:"Flamenco",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Regional variety meaning needs explicit reviewed relation; do not silently substitute unspecified Dutch."},{offset:352,value:5,label:"Franc\xE9s",trailing_byte:255,candidate_tag:"fr",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:363,value:60,label:"Gal\xE9s",trailing_byte:255,candidate_tag:"cy",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:372,value:29,label:"Ga\xE9lico",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Ambiguous Irish versus Scottish Gaelic or broader meaning."},{offset:383,value:30,label:"Georgiano",trailing_byte:255,candidate_tag:"ka",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:395,value:31,label:"Griego",trailing_byte:255,candidate_tag:"el",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:404,value:32,label:"Gujarati",trailing_byte:255,candidate_tag:"gu",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:415,value:33,label:"Hebreo",trailing_byte:255,candidate_tag:"he",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:424,value:34,label:"Hindi",trailing_byte:255,candidate_tag:"hi",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:432,value:3,label:"Holand\xE9s",trailing_byte:255,candidate_tag:"nl",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:444,value:35,label:"H\xFAngaro",trailing_byte:255,candidate_tag:"hu",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:455,value:37,label:"Indonesio",trailing_byte:255,candidate_tag:"id",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:467,value:36,label:"Island\xE9s",trailing_byte:255,candidate_tag:"is",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:479,value:7,label:"Italiano",trailing_byte:255,candidate_tag:"it",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:490,value:38,label:"Japon\xE9s",trailing_byte:255,candidate_tag:"ja",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:501,value:40,label:"Let\xF3n",trailing_byte:255,candidate_tag:"lv",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:510,value:41,label:"Lituano",trailing_byte:255,candidate_tag:"lt",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:520,value:42,label:"Macedonio",trailing_byte:255,candidate_tag:"mk",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:532,value:43,label:"Malayo",trailing_byte:255,candidate_tag:"ms",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:541,value:44,label:"Marathi",trailing_byte:255,candidate_tag:"mr",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:551,value:45,label:"Nepal\xE9s",trailing_byte:255,candidate_tag:"ne",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:562,value:8,label:"Noruego",trailing_byte:255,candidate_tag:"no",status:"candidate_mapping_requires_acceptance",note:"Broad no declaration does not imply nb or nn specificity."},{offset:572,value:46,label:"Polaco",trailing_byte:255,candidate_tag:"pl",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:581,value:9,label:"Portugu\xE9s",trailing_byte:255,candidate_tag:"pt",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:594,value:53,label:"Punjabi",trailing_byte:255,candidate_tag:"pa",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:604,value:47,label:"Rumano",trailing_byte:255,candidate_tag:"ro",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:613,value:48,label:"Ruso",trailing_byte:255,candidate_tag:"ru",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:620,value:49,label:"Serbio",trailing_byte:255,candidate_tag:"sr",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:629,value:11,label:"Sueco",trailing_byte:255,candidate_tag:"sv",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:637,value:63,label:"Tagalog",trailing_byte:255,candidate_tag:"tl",status:"candidate_mapping_requires_acceptance",note:"Keep distinct; no automatic mutual equivalence."},{offset:647,value:56,label:"Tai",trailing_byte:255,candidate_tag:null,status:"unresolved_mapping",note:"Retain source label; intended modern language needs verification."},{offset:653,value:54,label:"Tamil",trailing_byte:255,candidate_tag:"ta",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:661,value:55,label:"Telugu",trailing_byte:255,candidate_tag:"te",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:670,value:12,label:"Turco",trailing_byte:255,candidate_tag:"tr",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:678,value:57,label:"Ucraniano",trailing_byte:255,candidate_tag:"uk",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:690,value:58,label:"Urdu",trailing_byte:255,candidate_tag:"ur",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:697,value:59,label:"Vietnamita",trailing_byte:255,candidate_tag:"vi",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{offset:710,value:61,label:"Yoruba",trailing_byte:255,candidate_tag:"yo",status:"candidate_mapping_requires_acceptance",note:"Identity mapping candidate from explicit historical label; no ability inferred from locale."}]};var zi={version:"source-recovery-2026-11-20",status:"Provisional historical choices for 006B testing; English labels require editorial review",sourceSha256:"74e5a89f9f6c6d534d7b4cd9f2f5686a3220b545ea2a471baf9e5f7dfb05eddf",values:[{id:"odigo-4-b689-es:occupation:29",label:"Lawyer",sourceLabel:"Abogado",sourceValue:29},{id:"odigo-4-b689-es:occupation:10",label:"Nonprofit work",sourceLabel:"Actividad no lucrativa",sourceValue:10},{id:"odigo-4-b689-es:occupation:19",label:"Actor",sourceLabel:"Actor",sourceValue:19},{id:"odigo-4-b689-es:occupation:32",label:"Network administrator",sourceLabel:"Administrador de Redes",sourceValue:32},{id:"odigo-4-b689-es:occupation:1",label:"Administration",sourceLabel:"Administrativo",sourceValue:1},{id:"odigo-4-b689-es:occupation:2",label:"Artist",sourceLabel:"Artista",sourceValue:2},{id:"odigo-4-b689-es:occupation:38",label:"Elected official",sourceLabel:"Cargo electivo",sourceValue:38},{id:"odigo-4-b689-es:occupation:42",label:"Scientist",sourceLabel:"Cient\xEDfico",sourceValue:42},{id:"odigo-4-b689-es:occupation:27",label:"Merchant",sourceLabel:"Comerciante",sourceValue:27},{id:"odigo-4-b689-es:occupation:5",label:"Construction",sourceLabel:"Construcci\xF3n",sourceValue:5},{id:"odigo-4-b689-es:occupation:47",label:"Athlete",sourceLabel:"Deportista",sourceValue:47},{id:"odigo-4-b689-es:occupation:50",label:"Doctor",sourceLabel:"Doctor",sourceValue:50},{id:"odigo-4-b689-es:occupation:28",label:"Economist",sourceLabel:"Economista",sourceValue:28},{id:"odigo-4-b689-es:occupation:3",label:"Education",sourceLabel:"Educaci\xF3n",sourceValue:3},{id:"odigo-4-b689-es:occupation:23",label:"Executive",sourceLabel:"Ejecutivo",sourceValue:23},{id:"odigo-4-b689-es:occupation:51",label:"Nursing",sourceLabel:"Enfermer\xEDa",sourceValue:51},{id:"odigo-4-b689-es:occupation:30",label:"Finance",sourceLabel:"Finanzas",sourceValue:30},{id:"odigo-4-b689-es:occupation:21",label:"Photographer",sourceLabel:"Fot\xF3grafo",sourceValue:21},{id:"odigo-4-b689-es:occupation:17",label:"Office manager",sourceLabel:"Gerente de Oficina",sourceValue:17},{id:"odigo-4-b689-es:occupation:6",label:"Government",sourceLabel:"Gobierno",sourceValue:6},{id:"odigo-4-b689-es:occupation:9",label:"Industry",sourceLabel:"Industria",sourceValue:9},{id:"odigo-4-b689-es:occupation:4",label:"Computing",sourceLabel:"Inform\xE1tica",sourceValue:4},{id:"odigo-4-b689-es:occupation:35",label:"Engineer",sourceLabel:"Ingeniero",sourceValue:35},{id:"odigo-4-b689-es:occupation:31",label:"Systems engineer",sourceLabel:"Ingeniero en Sistemas",sourceValue:31},{id:"odigo-4-b689-es:occupation:43",label:"Real estate",sourceLabel:"Inmobiliaria",sourceValue:43},{id:"odigo-4-b689-es:occupation:25",label:"Marketing",sourceLabel:"Marketing",sourceValue:25},{id:"odigo-4-b689-es:occupation:49",label:"Military",sourceLabel:"Militar",sourceValue:49},{id:"odigo-4-b689-es:occupation:20",label:"Musician",sourceLabel:"M\xFAsico",sourceValue:20},{id:"odigo-4-b689-es:occupation:40",label:"Journalist",sourceLabel:"Periodista",sourceValue:40},{id:"odigo-4-b689-es:occupation:37",label:"Police",sourceLabel:"Polic\xEDa",sourceValue:37},{id:"odigo-4-b689-es:occupation:11",label:"Specialist professional",sourceLabel:"Profesional Especializado",sourceValue:11},{id:"odigo-4-b689-es:occupation:34",label:"Professor",sourceLabel:"Profesor",sourceValue:34},{id:"odigo-4-b689-es:occupation:18",label:"Filmmaker",sourceLabel:"Realizador de pel\xEDculas",sourceValue:18},{id:"odigo-4-b689-es:occupation:16",label:"Receptionist",sourceLabel:"Receptionista",sourceValue:16},{id:"odigo-4-b689-es:occupation:8",label:"Human resources",sourceLabel:"Recursos Humanos",sourceValue:8},{id:"odigo-4-b689-es:occupation:41",label:"Religion",sourceLabel:"Religi\xF3n",sourceValue:41},{id:"odigo-4-b689-es:occupation:52",label:"Restaurador",sourceLabel:"Restaurador",sourceValue:52},{id:"odigo-4-b689-es:occupation:7",label:"Healthcare",sourceLabel:"Salud",sourceValue:7},{id:"odigo-4-b689-es:occupation:44",label:"Security",sourceLabel:"Seguridad",sourceValue:44},{id:"odigo-4-b689-es:occupation:45",label:"Insurance",sourceLabel:"Seguros",sourceValue:45},{id:"odigo-4-b689-es:occupation:39",label:"Civil service",sourceLabel:"Servicio Civil",sourceValue:39},{id:"odigo-4-b689-es:occupation:12",label:"Services",sourceLabel:"Servicios",sourceValue:12},{id:"odigo-4-b689-es:occupation:46",label:"Travel services",sourceLabel:"Servicios de Viaje",sourceValue:46},{id:"odigo-4-b689-es:occupation:14",label:"Technology",sourceLabel:"Tecnolog\xEDa",sourceValue:14},{id:"odigo-4-b689-es:occupation:26",label:"Transport",sourceLabel:"Transporte",sourceValue:26}]};var Ni=e=>{let t=Lt.groups.find(i=>i.research_id===e);return t?t.values.map(i=>({id:i.id,label:i.labels.en})):[]},Ct=Ni("FDR-F05"),Kr=new Intl.DisplayNames(["en"],{type:"language"});for(let e of Hi.rows){let t=e.candidate_tag;t&&!Ct.some(i=>i.id===t)&&Ct.push({id:t,label:Kr.of(t)??t})}Ct.sort((e,t)=>e.label.localeCompare(t.label));var Pr={gender:Ot("gender"),age:Ot("age"),relationship:Ot("relationship"),languages:Ct,occupation:[...Ni("FDR-F12"),...zi.values.map(({id:e,label:t})=>({id:e,label:t}))].sort((e,t)=>e.label.localeCompare(t.label))},Tt={gender:"Gender",age:"Age group",relationship:"Relationship type",languages:"Languages",occupation:"Occupation",capabilities:"Skills / capabilities",relevants:"Shared interests",roles:"Opportunity roles",iam:"I AM",want:"WHAT I WANT",emojis:"Emojis",mode:"Virtual / IRL"};function Gr(e,t=[]){return e==="capabilities"?t.map(i=>({id:i.source+":"+i.key,label:i.label})):Pr[e]}function En(e,t,i=[]){return Ti(e)?qi(e,t):Gr(e,i).find(n=>n.id===t)?.label??t}var Ue={iam:vn.moods,want:vn.intentions},Ui={iam:["Soft","Locked In","Curious","Playful","Intense"],want:["Dissect","Ally Up","Challenge","Surprise","Debate","Flirt"]},_a={iam:[...Ue.iam.map(e=>e.id),...Ui.iam],want:[...Ue.want.map(e=>e.id),...Ui.want]};function Sn(e,t){return Ue[e].find(i=>i.id===t||i.label===t)}var Vi=[["\u{1F460}","High heel"],["\u{1F525}","Fire"],["\u{1F608}","Smiling devil"],["\u{1F339}","Rose"],["\u{1F3B2}","Game die"],["\u{1F3AD}","Theatre"],["\u{1F94A}","Boxing glove"],["\u{1FAF6}","Heart hands"],["\u{1F4AC}","Speech"],["\u{1F34A}","Orange"],["\u{1F91D}","Handshake"],["\u2728","Sparkles"]];var Di=e=>e.replaceAll("-"," ").toUpperCase();var Ea=Math.PI/180;var La=(2<<20)-4096,Mi=new TextEncoder,Ra=new TextDecoder("utf-8",{fatal:!0});var Oa=480*6e4;var $r=[["looking-for","seek-help","answers"],["offering","offer-help","expertise"],["expressing","opinions","experiences"],["exploring","learning","debating"],["connecting","companionship","networking"],["creating","collaborating","organizing"]],Ca=$r.flat(),Zr=e=>Array.from(e instanceof Uint8Array?e:new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("");var Wr=async e=>Zr(await crypto.subtle.digest("SHA-256",e));function Ki(e){return e.normalize("NFKC").toLowerCase().normalize("NFKC").replace(/\p{White_Space}+/gu," ").trim()}var Pi=(e,t)=>typeof e=="string"&&e.trim().length>0&&Mi.encode(e).length<=t&&!/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(e),Yr=e=>/^(?:oz|act|l2):[a-z0-9][a-z0-9:._/-]{0,190}$/.test(e);function Gi(e,t){return Pi(t,192)&&(e==="semantic"?Yr(t):e==="text"&&Ki(t)===t)}async function Fi(e,t,i=t){let n=e==="text"?Ki(t):t;if(!Gi(e,n))throw Error("Enter a valid topic.");return{source:e,key:n,label:Pi(i,192)?i.trim():n,hash:(await Wr(Mi.encode(n))).slice(0,16)}}var $i=e=>!!e&&typeof e=="object"&&!Array.isArray(e),jt=(e,t)=>$i(e)&&Object.keys(e).every(i=>t.includes(i)),re=(e,t=256)=>typeof e=="string"&&!!e.trim()&&e.length<=t&&!/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(e),Xe=(e,t,i)=>Array.isArray(e)&&e.length>=t&&e.length<=i&&new Set(e).size===e.length&&e.every(n=>re(n));function fe(e,t){if(!e)throw Error(t)}function Jr(e){return fe($i(e)&&Xe(e.moods,0,3)&&Xe(e.intentions,0,3)&&Xe(e.emojis,0,5),"Choose up to 3 moods, 3 intentions and up to 5 emojis."),{moods:e.moods.slice(),intentions:e.intentions.slice(),emojis:e.emojis.slice()}}function Zi(e){if(fe(jt(e,["presentation","name","fields","interests","spots","roles","role","moods","intentions","emojis","reference"])&&(e.presentation==="anonymous"?e.name===void 0:e.presentation==="persona"&&re(e.name)),"Review the visiting card identity."),Jr(e),e.fields!==void 0){fe(jt(e.fields,["gender","age","relationship","languages","occupation","capabilities"]),"Review the selected card fields.");for(let[i,n]of Object.entries(e.fields))fe(["gender","age"].includes(i)?re(n):Xe(n,0,32),"Review the selected card values.")}for(let i of["interests","spots"])e[i]!==void 0&&fe(Array.isArray(e[i])&&e[i].every(n=>jt(n,["id","label"])&&re(n.id,512)&&re(n.label,512))&&new Set(e[i].map(n=>n.id)).size===e[i].length,"Review the shared contexts.");if(e.roles!==void 0&&fe(Xe(e.roles,0,64),"Review the selected role."),e.role!==void 0&&fe(re(e.role),"Review the selected role."),e.reference!==void 0){let i=e.reference;fe(jt(i,["kind","id","label","value"])&&re(i.kind,32)&&re(i.label,1024)&&(i.id===void 0||re(i.id,512))&&(i.value===void 0||re(i.value,512)),"Review the Introduction reference.")}return fe(JSON.stringify(e).length<=1e5,"This visiting card exceeds the private packet size."),structuredClone(e)}var An=new TextEncoder,Xr=new TextDecoder("utf-8",{fatal:!0}),Yi=e=>Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join(""),qt=e=>Uint8Array.from(e.match(/../g),t=>parseInt(t,16)),Qr=e=>btoa(String.fromCharCode(...new Uint8Array(e))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");function In(e){if(typeof e!="string"||!/^[a-zA-Z0-9_-]+$/.test(e))throw Error("Invalid Introduction link");let t=Uint8Array.from(atob(e.replaceAll("-","+").replaceAll("_","/")),i=>i.charCodeAt(0));if(Qr(t)!==e)throw Error("Invalid Introduction link");return t}var Wi=e=>An.encode(JSON.stringify(e)),eo=async e=>new Uint8Array(await crypto.subtle.digest("SHA-256",e)),Ji=()=>Math.floor(Date.now()/1e3),Xi=e=>An.encode("oz.introduction.1/"+e),W=(e,t="Invalid Introduction")=>{if(!e)throw Error(t)};async function to(e,t){let i=await crypto.subtle.importKey("raw",e,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:Xi(t),info:An.encode("content")},i,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function no(e,t,i,n){return new Promise((r,o)=>{let a=new WebSocket(e,["oz-nostr-v1","ozcap."+t]),c=!1,s=(g,f)=>{if(!c){c=!0,clearTimeout(u);try{a.close(1e3)}catch{}g?o(g):r(f)}},u=setTimeout(()=>s(Error("Introduction relay timed out")),9e3);a.onopen=()=>{if(a.protocol!=="oz-nostr-v1")return s(Error("Unexpected relay"));a.send(JSON.stringify(i))},a.onmessage=g=>{try{W(typeof g.data=="string"&&g.data.length<54e3),n(JSON.parse(g.data),f=>s(null,f))}catch(f){s(f)}},a.onerror=()=>s(Error("Introduction relay unavailable")),a.onclose=()=>s(Error("Introduction retrieval or publication did not complete"))})}function io(e){let t=e.split(".");W(t.length===4&&t[0]==="1"&&/^[a-z][a-z0-9-]{0,31}$/.test(t[1])&&t[2].length===126&&t[3].length===43,"Invalid Introduction link");let i=In(t[2]),n=In(t[3]);W(i.length===94&&i[0]===1&&i[1]===114&&n.length===32);let r=Number(new DataView(i.buffer).getBigUint64(6));return W(Number.isSafeInteger(r)),W(r>Ji(),"This Introduction link has expired"),{relay:t[1],cap:t[2],id:Yi(i.slice(30,62)),expiration:r,secret:n}}async function ro(e,t,i){if(typeof WebAssembly>"u")return gn.verify(i,e,t);let n="/oz-031/verify-schnorr.mjs",r;try{r=await import(n)}catch{return gn.verify(i,e,t)}return r.verifySchnorr(e,qt(t),qt(i))}async function Qi(e){let t=io(e),i=(await Oi(AbortSignal.timeout(5e3))).get(t.relay)?.nostr;W(i,"Introduction relay unavailable");let n;await no(i.url,t.cap,["REQ","intro",{ids:[t.id]}],(N,M)=>{if(N[0]==="EVENT"&&N[1]==="intro"&&!n){n=N[2];return}W(N[0]==="EOSE"&&N[1]==="intro"),W(n,"Introduction unavailable"),M()});let{pubkey:r,kind:o,tags:a,created_at:c,content:s,sig:u}=n;W(n.id===t.id&&o===1064&&/^[0-9a-f]{64}$/.test(r)&&/^[0-9a-f]{128}$/.test(u)&&Number.isSafeInteger(c)&&c+86400===t.expiration&&JSON.stringify(a)===JSON.stringify([["expiration",String(t.expiration)]]));let g=await eo(Wi([0,r,c,o,a,s]));W(Yi(g)===t.id&&await ro(g,r,u),"Introduction signature is invalid");let f=In(s),l=await to(t.secret,t.relay),d=await crypto.subtle.decrypt({name:"AES-GCM",iv:f.slice(0,12),additionalData:Xi(t.relay)},l,f.slice(12)),[b,w]=JSON.parse(Xr.decode(d));W(Array.isArray(b)&&b.length===8&&b[0]==="oz.external.1"&&b[1]===t.relay&&b[2]===r&&b[3]===t.expiration&&/^[0-9a-f-]{36}$/.test(b[4]));let[,,,,A,S,T,L]=b;W(S?.server===t.relay&&/^04[0-9a-f]{128}$/.test(S.sign)&&/^04[0-9a-f]{128}$/.test(S.box)&&/^[0-9a-f]{128}$/.test(w));let j=await crypto.subtle.importKey("raw",qt(S.sign),{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]);return W(await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},j,qt(w),Wi(b)),"Sender signature is invalid"),W(T.reference===void 0&&T.spots===void 0&&t.expiration>Ji()),{invite:A,route:S,card:Zi(T),proof:L,expires:t.expiration}}var Qe=(e="")=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ht(e,t=!1){return e==="emojis"?Vi.map(([i,n])=>({id:i,label:n,emoji:i})):t?[{id:"neutral",label:"Neutral",emoji:"\u25CB"},...Ue[e]]:Ue[e]}var Ya={moods:Ht("iam",!0),intentions:Ht("want",!0),emojis:Ht("emojis")};function er(e,t){if(t==="neutral")return"Neutral";let i=Sn(e==="moods"?"iam":"want",t);return i?i.emoji+" "+i.label:t}function tr(e,_ozT=s=>s){
  // Translate only finite schema vocabulary; signed/user-written names and values stay intact.
  const fieldValue=(field,value)=>{
    if(Ti(field)){
      const identity=field==="relationship"?value:wn(field,value), known=yn(field,identity);
      return known?_ozT(known.label):(field==="age"&&Ur(value)?value:_ozT("Unrecognized")+" · "+value);
    }
    const known=Gr(field,[]).find(option=>option.id===value);
    return known?_ozT(known.label):value;
  };
  const stateValue=(field,value)=>{
    if(value==="neutral")return _ozT("Neutral");
    const group=field==="moods"?"iam":"want",known=Sn(group,value);
    if(known)return known.emoji+" "+_ozT(known.label);
    return Ui[group].includes(value)?_ozT(value):value;
  };
  const pairs=[];
  for(const[field,value]of Object.entries(e.fields||{})){
    if(!Object.hasOwn(Tt,field))continue;
    const values=Array.isArray(value)?value:[value];
    const label=field==="gender"||field==="age"?_n(field,values[0]??""):Tt[field];
    const conflict=field==="relationship"&&xn(values)?" · "+_ozT("conflicting declaration"):"";
    pairs.push([_ozT(label),values.map(item=>fieldValue(field,item)).join(" · ")+conflict]);
  }
  if(e.interests?.length)pairs.push([_ozT("Interests"),e.interests.map(item=>item.label).join(" · ")]);
  if(e.spots?.length)pairs.push([_ozT("Spots"),e.spots.map(item=>item.label).join(" · ")]);
  const roles=e.roles??(e.role?[e.role]:[]);
  if(roles.length)pairs.push([_ozT("Opportunity role"),roles.map(role=>Ca.includes(role)?_ozT(Di(role)):Di(role)).join(" · ")]);
  pairs.push([_ozT("Mood"),(e.moods??[]).map(value=>stateValue("moods",value)).join(" · ")]);
  pairs.push([_ozT("Intention"),(e.intentions??[]).map(value=>stateValue("intentions",value)).join(" · ")]);
  if(e.emojis?.length)pairs.push([_ozT("Emojis"),e.emojis.join(" ")]);
  if(e.reference)pairs.push([_ozT("Reason")+" · "+e.reference.kind,e.reference.label]);
  return `<article class="oz-intro-card"><div class="oz-intro-identity"><span class="oz-person-icon" aria-hidden="true">◇</span><strong>${Qe(e.presentation==="persona"?e.name:_ozT("Anonymous"))}</strong></div><dl>${pairs.map(([label,value])=>`<div><dt>${Qe(label)}</dt><dd>${Qe(value)}</dd></div>`).join("")}</dl></article>`;
}
var oo=31,Ve="/oz-031/",pe=e=>e.pathname==="/app/"||e.pathname==="/app",U=document.getElementById("oz-web-root"),F,zt=!1,_e="",ee,Bn=()=>{},Ln=null,xe=0,we,et,On,Cn=()=>{},ao="OZ \xB7 Opportunity Zone",Y=e=>new URL(e,location.origin),Re=(e,t)=>{let i=document.createElement("button");return i.type="button",i.textContent=e,i.onclick=t,i},Tn=async e=>{let t=await fetch(e,{credentials:"omit",redirect:"error",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw Error("Page unavailable");return t.json()};function so(){let e=document.querySelector("body > .page");if(e){F=document.createElement("div"),F.id="oz-client-root",e.before(F);for(let t of[e,...document.querySelectorAll("body > dialog,body > #workspace-opening")])t&&F.append(t)}}
// Keep the active surface's PWA and appearance metadata correct across history transitions.
const clientHeadLinks = [
  {rel:"manifest", href:"/app/manifest.webmanifest"},
  {rel:"icon", href:"/app/favicon.ico", sizes:"16x16 32x32 48x48"},
  {rel:"apple-touch-icon", href:"/app/icon192.png"}
];
let websiteHeadState;
function selectClientHead(active) {
  const head = document.head;
  if (active && !websiteHeadState) {
    const theme = head.querySelector('meta[name="theme-color"]');
    const ownedLinks = new Map(), siteLinks = new Map();
    const absolute = link => new URL(link.getAttribute("href"),document.baseURI);
    for (const link of head.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="manifest"]')) {
      const url = absolute(link);
      const definition = clientHeadLinks.find(item => link.rel===item.rel && url.origin===location.origin && url.pathname===item.href);
      if (definition) {
        link.href=definition.href;
        link.dataset.ozClientHead="";
        ownedLinks.set(definition.rel,link);
      } else {
        siteLinks.set(link,link.rel);
        link.removeAttribute("rel");
      }
    }
    for (const definition of clientHeadLinks) {
      if (ownedLinks.has(definition.rel)) continue;
      const link=document.createElement("link");
      for (const [key,value] of Object.entries(definition)) link.setAttribute(key,value);
      link.dataset.ozClientHead="";
      head.append(link);
    }
    const directClient=ownedLinks.has("manifest") || theme?.hasAttribute("data-oz-client-theme");
    websiteHeadState={siteLinks, hadTheme:!!theme || directClient, theme:directClient ? "#080e17" : theme?.content};
    const color=theme || document.createElement("meta");
    color.name="theme-color";
    color.content="#000000";
    if (!theme) head.append(color);
    return;
  }
  if (active || !websiteHeadState) return;
  const state=websiteHeadState; websiteHeadState=undefined;
  head.querySelectorAll("link[data-oz-client-head]").forEach(link=>link.remove());
  for (const [link,rel] of state.siteLinks) if (link.isConnected) link.rel=rel;
  const color=head.querySelector('meta[name="theme-color"]');
  if (color) {
    color.removeAttribute("data-oz-client-theme");
    if (state.hadTheme) color.content=state.theme ?? "#080e17";
    else color.remove();
  }
}

// Entry locale is ephemeral. The client keeps its manual preference independently.
function websiteEntryLanguage() { return supportedLanguage(document.documentElement.lang) || "en"; }
function decorateClientLinks(root) {
  const lang=websiteEntryLanguage();
  const links = root.matches?.('a[href]') ? [root, ...root.querySelectorAll('a[href]')] : root.querySelectorAll('a[href]');
  for(const link of links) {
    let url; try { url=new URL(link.href,location.href); } catch { continue; }
    if(url.origin !== location.origin || !pe(url)) continue;
    if(url.searchParams.get("ozWebsiteLanguage")===lang) continue;
    url.searchParams.set("ozWebsiteLanguage",lang);
    link.href=url.href;
  }
}
// Transfer return state without putting website query or fragment into a request.
const OZ_ENTRY_TOKEN_KEY="oz.website.entry.return.v1.";
const OZ_ENTRY_TOKEN_TTL=5*60*1000;
function prepareClientReturnLink(link) {
  let dest; try { dest=new URL(link.href,location.href); } catch { return; }
  if(dest.origin!==location.origin || !pe(dest)) return;
  const current=Y(location.href);
  const origin=current.pathname==="/i/" ? Y("/") : entryOrigin(current,link);
  const safe=websiteReturn(origin.pathname+origin.search+origin.hash,location.origin);
  if(!safe) return;
  let creative=null;
  try { if(globalThis.ozCreative088?.route===current.pathname) creative=globalThis.ozCreative088.read(); } catch {}
  try {
    for(let i=localStorage.length-1;i>=0;i--) {
      const key=localStorage.key(i); if(!key?.startsWith(OZ_ENTRY_TOKEN_KEY)) continue;
      try { const old=JSON.parse(localStorage.getItem(key)); if(!Number.isFinite(old?.at) || Date.now()-old.at>OZ_ENTRY_TOKEN_TTL) localStorage.removeItem(key); }
      catch { localStorage.removeItem(key); }
    }
    const previous=dest.searchParams.get("ozWebsiteToken");
    if(previous && /^[0-9a-f-]{36}$/i.test(previous)) localStorage.removeItem(OZ_ENTRY_TOKEN_KEY+previous);
    const token=crypto.randomUUID();
    const record={at:Date.now(),website:safe.pathname+safe.search+safe.hash,...(creative?.route===safe.pathname?{creative}:{})};
    localStorage.setItem(OZ_ENTRY_TOKEN_KEY+token,JSON.stringify(record));
    setTimeout(()=>{try{localStorage.removeItem(OZ_ENTRY_TOKEN_KEY+token);}catch{}},OZ_ENTRY_TOKEN_TTL);
    dest.searchParams.set("ozWebsiteToken",token);
    link.href=dest.href;
  } catch { dest.searchParams.delete("ozWebsiteToken"); link.href=dest.href; }
}
function consumeClientReturnLink() {
  const url=Y(location.href); if(!pe(url)) return;
  const token=url.searchParams.get("ozWebsiteToken"); if(token===null) return;
  url.searchParams.delete("ozWebsiteToken");
  let state=history.state;
  try {
    if(/^[0-9a-f-]{36}$/i.test(token)) {
      const key=OZ_ENTRY_TOKEN_KEY+token, raw=localStorage.getItem(key);
      localStorage.removeItem(key);
      if(raw && raw.length<100000) {
        const saved=JSON.parse(raw), age=Date.now()-saved.at;
        const safe=websiteReturn(saved.website,location.origin);
        if(Number.isFinite(age) && age>=0 && age<=OZ_ENTRY_TOKEN_TTL && safe) {
          state={...state,ozWebsiteReturn:safe.pathname+safe.search+safe.hash};
          if(saved.creative?.route===safe.pathname) state.ozCreativeReturn088=saved.creative;
        }
      }
    }
  } catch {}
  history.replaceState(state,"",url);
}
function Rn(){pnbMoment.cancel();if(pnbMast)pnbMast.hidden=true;selectClientHead(true);updateWebsiteHead(document);_e="client",document.documentElement.dataset.ozSurface="client",document.documentElement.lang=globalThis.ozWebsiteEntryLanguage||"en",document.documentElement.dir=globalThis.ozWebsiteEntryLanguage==="he"?"rtl":"ltr",document.documentElement.dataset.theme="dark",document.body.className="",document.body.style.cssText="";for(let e of Object.keys(document.body.dataset))e.startsWith("oz")&&delete document.body.dataset[e];U.hidden=!0,F.hidden=!1,F.inert=!1,Nt(!1),document.title=ao,syncWebsiteReturnLink()}function co(){try{let e=preferredLanguage();return tt[e]??"/"}catch{return"/"}}var tt={};// The host owns the return location. Client entry URLs still carry only the existing intent.
let creativeReturn088=null;
function historyCreative088(){try{const entry=history.state?.ozCreativeEntry088;if(entry){const value=JSON.parse(sessionStorage.getItem('oz.creative088.'+entry)||'null');if(value)return value;}}catch{}return history.state?.ozCreative088||null;}
function captureCreative088(){const a=globalThis.ozCreative088;if(a?.route!==location.pathname)return null;try{const snap=a.read();history.replaceState({...history.state,ozCreative088:snap},"");return snap;}catch{return null;}}
function restoreWebsiteReturn(state) {
  const saved = websiteReturn(state?.ozWebsiteReturn, location.origin);
  if(saved&&saved.href!==On){creativeReturn088=null;On=saved.href;Ln=null;}
  if(saved&&state?.ozCreativeReturn088?.route===saved.pathname)creativeReturn088=state.ozCreativeReturn088;
}
function syncWebsiteReturnLink() {
  const link = document.querySelector("#oz-website-link");
  if (!link) return;
  link.href = On ?? co();
  link.onclick = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void nt(Y(On ?? co()), true);
  };
}
function returnState() {
  const saved = On ? Y(On) : null;
  return saved ? {ozWebsiteReturn: saved.pathname + saved.search + saved.hash, ...(creativeReturn088?{ozCreativeReturn088:creativeReturn088}:{})} : {};
}
function rememberWebsiteReturn() {
  const saved = returnState().ozWebsiteReturn;
  if (saved && (history.state?.ozWebsiteReturn !== saved || (creativeReturn088&&!history.state?.ozCreativeReturn088))) {
    history.replaceState({...history.state,...returnState()}, "");
  }
}
async function De(e,t=!0,i,entry) {
  let n=++xe,r=_e==="web";
  const entryLanguage = r ? (pe(Y(location.href)) ? supportedLanguage(history.state?.ozWebsiteEntryLanguage) : websiteEntryLanguage()) : null;
  if(entryLanguage) globalThis.ozWebsiteEntryLanguage=entryLanguage;
  if(r){
    // A Forward traversal already moved the URL to /app/ and restored its saved entry.
    if (!pe(Y(location.href))) creativeReturn088=captureCreative088();
    globalThis.ozCreative088?.surface(false);
    const current = Y(location.href);
    if(!pe(current)){
      const origin = current.pathname === "/i/" ? Y("/") : entryOrigin(current, entry);
      if (current.pathname !== "/i/" && origin.href !== current.href) history.replaceState(history.state, "", origin);
      On = origin.href;
    }
    Ln=window.scrollY;
    U.querySelector("dialog[open]")?.close();
  }
  let o=e;
  if(t&&!e.search&&!e.hash&&!i&&r&&we&&pe(Y(we.url)))o=Y(we.url);
  if(!pe(o))o=Y("/app/"+o.search+o.hash);
  if(t)history.pushState({...(o===e?null:we?.state)??{},ozSurface:"client",...returnState(),...(entryLanguage?{ozWebsiteEntryLanguage:entryLanguage}:{})},"",o);
  else if(location.pathname!=="/app/")history.replaceState({ozSurface:"client",...returnState()},"",o);
  we={url:o.href,state:history.state};
  if(zt){
    Rn();
    if(entryLanguage) dispatchEvent(new CustomEvent("oz:website-entry-language",{detail:entryLanguage}));
    dispatchEvent(new CustomEvent("oz:enter-client",{detail:{url:o.href,offer:i,resumeOnly:!t||o!==e}}));
    dispatchEvent(new HashChangeEvent("hashchange"));
  }else{
    try {
      await window.ozShipping.prepare("client");
      let a=await Tn(window.ozShipping.url("client","/app/shell.json"));
      if(n!==xe)return;
      if(a.hostContract!==1)throw Error("Reload to update OZ");
      F=document.createElement("div"),F.id="oz-client-root",F.innerHTML=a.body,document.body.append(F);
      for(let c of F.querySelectorAll('[src^="./"],[href^="./"]'))
        for(let s of ["src","href"])c.getAttribute(s)?.startsWith("./")&&c.setAttribute(s,"/app/"+c.getAttribute(s).slice(2));
      for(let c of a.css)ir(c,"ozClientStyle");
      window.ozInitialOffer=i,zt=!0,Rn();
      for(let c of a.modules)await import(window.ozShipping.url("client",c));
    }catch(error){
      if(n!==xe)return;
      zt=false;
      if(F){F.remove();F=undefined;}
      let back=Y(On||"/");
      history.replaceState({ozWebsite:true,ozCreative088:creativeReturn088},"",back);
      await nt(back,false);
      window.ozShipping.failure("client",error,o.href);
      const recovery = document.querySelector('[data-oz-delivery-error="client"]');
      recovery?.querySelector("a").addEventListener("click", event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        recovery.remove();
        void De(o,true,i);
      }, {capture: true});
    }
  }
}
function lo(e,t,failed){const guard=callback=>function(...args){if(t.aborted)return;try{const result=typeof callback==="function"?callback.apply(this,args):callback.handleEvent(...args);if(result&&typeof result.then==="function")result.catch(failed);return result;}catch(error){failed(error);}};let i=new Set,n=new Set,r=new Set,o=(f,...l)=>{let[d,b,w]=l;f.addEventListener(d,guard(b),{...typeof w=="boolean"?{capture:w}:w??{},signal:t})},a=Object.create(null);a.OZAnalyticsTransport = {
  track(name, data = {}) {
    const route = ee;
    if(t.aborted || stageFor(e) || _e !== "web" || !route || e.hidden || document.hidden || location.pathname !== route.route) return;
    try { if(name) globalThis.OZGTM?.track(name,data); else globalThis.OZGTM?.page(route.route,route.tag); } catch {}
  },
};
Object.assign(a,{ResizeObserver:globalThis.ResizeObserver,addEventListener:(...f)=>o(globalThis,...f)});let c={body:e,querySelector:f=>e.querySelector(f)||(!stageFor(e)?pnbMast?.matches(f)?pnbMast:pnbMast?.querySelector(f):null),querySelectorAll:f=>e.querySelectorAll(f),getElementById:f=>e.querySelector("#"+CSS.escape(f)),createElement:(...f)=>document.createElement(...f),createTreeWalker:(...f)=>document.createTreeWalker(...f),addEventListener:(...f)=>o(e,...f),get hidden(){return !!stageFor(e)||e.hidden||document.hidden}};class s extends ResizeObserver{constructor(l){super(guard(l)),i.add(this)}}a.ResizeObserver=s;let u=f=>{let l=requestAnimationFrame(d=>{n.delete(l),t.aborted||guard(f)(d)});return n.add(l),l},g=(f,l)=>{let d=setTimeout(()=>{r.delete(d),t.aborted||guard(f)()},l);return r.add(d),d};return t.addEventListener("abort",()=>{i.forEach(f=>f.disconnect()),n.forEach(cancelAnimationFrame),r.forEach(clearTimeout)},{once:!0}),{document:c,window:a,addEventListener:a.addEventListener,ResizeObserver:s,requestAnimationFrame:u,setTimeout:g,signal:t}}function kn(e,t){let i=document.createElement("template");i.innerHTML="<section "+t+"></section>";let n=i.content.firstElementChild;e.className=n.className,e.style.cssText=n.style.cssText;for(let r of Object.keys(e.dataset))r.startsWith("oz")&&delete e.dataset[r];Object.assign(e.dataset,n.dataset)}function rr(root, lang, onWorkspace, bookmarks = true, signal) {
  const translate = (source, values) => webText(lang, source, values);
  const bar = document.createElement("div");
  bar.className = "oz-workspace-tools";
  bar.setAttribute("data-private-ui", "");
  const rail = root.querySelector("[data-oz-pnb-workspace]") || (!stageFor(root) ? pnbMast?.querySelector("[data-oz-pnb-workspace]") : null);
  const personaFallback = rail?.querySelector("[data-oz-pnb-persona-fallback]");
  const basketFallback = rail?.querySelector(".oz-pnb-saved");
  (rail ?? root.querySelector(".oz-mast") ?? root).append(bar);
  if (rail) bar.classList.add("oz-pnb-workspace-live");
  const status = document.createElement("span");
  status.className = "oz-site-status";
  status.setAttribute("role", "status");
  bar.append(status);

  // The feedback region stays outside the mobile toolbar's scrolling transform.
  const saveStatus = document.createElement("span");
  saveStatus.className = "oz-site-status";
  saveStatus.setAttribute("role", "status");
  if (bookmarks) root.append(saveStatus);
  let feedbackTimer;
  signal?.addEventListener("abort", () => clearTimeout(feedbackTimer), {once: true});
  function notify(message, phase) {
    if (!phase) {
      status.textContent = translate(message);
      return;
    }
    clearTimeout(feedbackTimer);
    saveStatus.dataset.ozSaveStatus = phase;
    saveStatus.textContent = translate(message);
    if (phase === "success" || phase === "failure") {
      feedbackTimer = setTimeout(() => {
        delete saveStatus.dataset.ozSaveStatus;
        saveStatus.textContent = "";
      }, phase === "success" ? 4500 : 7000);
    }
  }

  const persona = document.createElement("select");
  persona.ariaLabel = translate("Receiving Persona");
  const saved = Re(translate("Saved"), () => dialog.showModal());
  saved.dataset.ozBasket = "";
  const dialog = document.createElement("dialog");
  dialog.className = "oz-saved-dialog";
  dialog.setAttribute("data-private-ui", "");
  const heading = document.createElement("h2"), rows = document.createElement("div");
  dialog.append(heading, rows, Re(translate("Close"), () => dialog.close()));
  root.append(dialog);
  const open = Re(translate("GO"), () => De(Y("/app/#saved")));
  open.hidden = true;
  open.className = "oz-go-saved";
  open.ariaLabel = translate("Open Saved Interests");
  if (rail) {
    persona.hidden = true;
    saved.hidden = true;
    bar.append(persona, saved);
    dialog.append(open);
  } else {
    bar.append(persona, saved, open);
  }
  persona.onchange = async () => {
    try { await Vn(persona.value); await paint(); }
    catch (error) { notify(error.message); }
  };

  let revision = 0, latestPaint;
  const updateBookmarks = bookmarks ? installExpansion({
    lang, translate, root, bar, readWorkspace: dt, basketChange: ft, setInterest: ut,
    catalogLabels: Gt, topic: Fi, notify, paint, signal
  }) : () => {};
  function paint() {
    const serial = ++revision;
    latestPaint = (async () => {
      try {
        const state = await dt();
        if (!bar.isConnected || signal?.aborted) return null;
        if (serial !== revision) return latestPaint;
        if (status.textContent === translate("Local workspace unavailable")) notify("");
        const existing = state.state === "existing";
        const count = state.rows.length;
        const label = translate(existing ? "Saved" : "Basket");
        saved.disabled = false;
        if (rail) {
          saved.hidden = false;
          if (basketFallback) basketFallback.hidden = true;
          if (personaFallback) personaFallback.hidden = existing;
        }
        persona.hidden = !existing;
        persona.replaceChildren(...state.owners.map(item => new Option(item.name, item.id)));
        if (existing) persona.value = state.owner;
        open.hidden = false;
        saved.classList.toggle("has-saved", !!count);
        saved.textContent = rail ? "★" + (count ? " " + count : "") :
          count ? "★".repeat(Math.min(7, count)) + (count > 7 ? " +" + (count - 7) : "") : label;
        saved.ariaLabel = label + " · " + count;
        heading.textContent = existing ? label + " · " + state.owners.find(item => item.id === state.owner).name : translate("Website basket");
        updateBookmarks(state);
        const output = document.createElement("div");
        await Pn(output, state, lang, async item => {
          dialog.close();
          const prefix = {he: "/he", ru: "/ru", ja: "/ja", "zh-hans": "/zh", ko: "/ko", es: "/es", "pt-br": "/pt", hi: "/hi", de: "/de", fr: "/fr", it: "/it", pl: "/pl", uk: "/uk", nl: "/nl", el: "/el", cs: "/cs", sv: "/sv"}[lang] ?? "";
          await nt(Y(item.source === "semantic" ? window.OZTopicHref(item.key) : prefix + "/interests/"), true);
        }, notify);
        if (!bar.isConnected || signal?.aborted) return null;
        if (serial !== revision) return latestPaint;
        rows.replaceChildren(...output.childNodes);
        onWorkspace?.(state);
        return state;
      } catch {
        if (!bar.isConnected || signal?.aborted) return null;
        if (serial !== revision) return latestPaint;
        open.hidden = true;
        persona.hidden = true;
        saved.disabled = true;
        if (rail) {
          saved.hidden = true;
          if (personaFallback) personaFallback.hidden = false;
          if (basketFallback) basketFallback.hidden = false;
        }
        updateBookmarks(null);
        notify("Local workspace unavailable");
        return null;
      }
    })();
    return latestPaint;
  }
  const staged=stageFor(root);
  if(staged)staged.defer(()=>{const previous=Cn;Cn=paint;return ()=>{Cn=previous;};},{reversible:true});else Cn=paint;
  void paint();
}
Dt.addEventListener("change", () => void Cn());
async function uo(e,t){const _ozLang=preferredLanguage()??"en",_ozT=s=>webText(_ozLang,s);await loadWebMessages(_ozLang).catch(error=>console.warn("OZ website Introduction vocabulary",error));document.documentElement.lang=_ozLang==="he"?"he-IL":_ozLang,document.documentElement.dir=_ozLang==="he"?"rtl":"ltr";document.body.className="oz-landing-body",document.title=_ozT("Introduction")+" \xB7 Opportunity Zone",Nt(!0,[Ve+"portal.css"]),U.innerHTML='<main class="intro-landing"><h1>Introduction</h1><p role="status">Opening Introduction\u2026</p></main>';let i=U.firstElementChild;i.querySelector("h1").textContent=_ozT("Introduction"),i.querySelector("p").textContent=_ozT("Opening Introduction…");et=null;try{let n=await Qi(e.hash.slice(1));if(t!==xe)return;et=n,i.querySelector("p").remove();let r=document.createElement("section");r.innerHTML=tr(n.card,_ozT),i.append(r);let o=Re(_ozT("ENTER OZ"),async()=>{if(et){o.disabled=!0;try{await De(Y("/app/"),!0,et)}catch(a){o.disabled=!1,i.append(_ozT(a.message))}}});i.append(o),rr(U,preferredLanguage()??"en",void 0,!1)}catch(n){t===xe&&(i.querySelector("p").textContent=_ozT(n.message||"Introduction unavailable"))}}function updateEditionLinks(route) {
  const current = Y(location.href);
  for (const link of [...U.querySelectorAll("a[data-choice-language]"),...(pnbMast?.querySelectorAll("a[data-choice-language]")||[])]) {
    const destination = editionDestination(current, route, link.dataset.choiceLanguage, U);
    if (destination) link.href = choiceURL(destination.url, link.dataset.choiceLanguage).href;
  }
}
function applyWebsitePosition(url, route, expectedTopic, rememberedScroll) {
  let anchor = websiteAnchor(U, url.hash);
  if (expectedTopic && anchorTopic(anchor) !== expectedTopic) anchor = null;
  // Edition navigation has an explicit counterpart request. Clear unavailable anchors on its landing page.
  if (url.hash && !anchor && expectedTopic !== undefined) {
    url.hash = "";
    history.replaceState(history.state, "", url);
    On = url.href;
  }
  updateEditionLinks(route);
  dispatchEvent(new Event("oz:website-position"));
  if (rememberedScroll !== null && rememberedScroll !== undefined) scrollTo(0, rememberedScroll);
  else if (anchor) anchor.scrollIntoView();
  else scrollTo(0, 0);
}
function commitWebsitePage(route) {
  if (isIntro(route.route) && !rememberIntro(U)) return;
  try { globalThis.OZGTM?.page(route.route,route.tag); } catch {}
}
// An optional route-module retry can finish after the shell's first commit.
document.addEventListener("oz:intro-ready", event => {
  if (_e === "web" && ee?.route === location.pathname && U?.dataset.ozInitialized === "yes" && U.contains(event.target)) {
    commitWebsitePage(ee);
  }
});
// The universal mast is mounted once. Canvas route lifetimes never own its lanes.
let pnbMast=null;
function websiteContains(node){return !!node&&(U?.contains(node)||pnbMast?.contains(node));}
function retainPnbMast(root){
  const next=root.querySelector('[data-oz-pnb]');if(!next)return;
  if(!pnbMast){pnbMast=next;document.body.append(pnbMast);}
  else if(next!==pnbMast){
    for(const side of ['.oz-pnb-left','.oz-pnb-right']){
      const incoming=next.querySelector(side),current=pnbMast.querySelector(side);
      if(incoming&&current)current.replaceChildren(...incoming.childNodes);
    }
    const incoming=next.querySelector('[data-oz-pnb-tickers]'),current=pnbMast.querySelector('[data-oz-pnb-tickers]');
    if(incoming&&current)for(const [name,value]of Object.entries(incoming.dataset))current.dataset[name]=value;
    next.remove();
  }
  pnbMast.hidden=false;decorateClientLinks(pnbMast);
}
async function preparePnbRoute(target,{signal,live,kind,claim}){
  if(kind==='in-place'){
    if(!claim?.valid()||!claim.eligible())throw Error('PNB selection changed');
    await claim.prepare?.();
    if(signal.aborted||!live()||!claim.valid()||!claim.eligible())throw new DOMException('Aborted','AbortError');
    return {kind,claim};
  }
  let url=Y(target);
  if(url.pathname==='/'&&!explicitHome(url))url=(await resolveHomepageLanguage(url)).url;
  if(shouldIntroduce(url))url=introDestination(url);
  const route=await Tn(window.ozShipping.url('web',Ve+'routes'+url.pathname+(url.pathname.endsWith('/')?'page.json':'.page.json')));
  if(signal.aborted||!live())throw new DOMException('Aborted','AbortError');
  const life=new AbortController(),abort=()=>life.abort();signal.addEventListener('abort',abort,{once:true});
  let surface,stage,prepared,committed=false;
  const dispose=()=>{if(!committed){life.abort();stage?.dispose();surface?.dispose();}signal.removeEventListener('abort',abort);};
  try{
    surface=await createPnbSurface(route,{signal:life.signal,resource:path=>window.ozShipping.url('web',path)});
    stage=createPnbStage(surface.root,{signal:life.signal,transition:{restore:null},destination:url.href});
    prepared=await stageWebsiteRoute053({url,root:surface.root,signal:life.signal,current:()=>(committed||live())&&!life.signal.aborted,
      fetchRoute:path=>path===route.route?Promise.resolve(route):Tn(window.ozShipping.url('web',Ve+'routes'+path+(path.endsWith('/')?'page.json':'.page.json'))),
      scope:(s,fail)=>lo(surface.root,s,fail),
      mount(value){kn(surface.root,value.attrs);surface.root.dataset.ozPnbStaging='';kn(surface.body,value.attrs);surface.html.lang=value.tag;surface.html.dir=value.lang==='he'?'rtl':'ltr';surface.root.innerHTML=value.content;decorateClientLinks(surface.root);},
      workspace(value){rr(surface.root,value.lang,undefined,true,life.signal);},
      finish(){surface.root.dataset.ozInitialized='yes';},enter:()=>De(Y('/app/'))
    });
    await preparePnbImages(surface.root,life.signal);
    if(!live()||!prepared.ready())throw Error('PNB destination lost readiness');
    return {url,route:prepared.route,surface,stage,life,ready:prepared.ready,dispose,
      take(){committed=true;signal.removeEventListener('abort',abort);}};
  }catch(error){dispose();throw error;}
}
function commitPnbRoute(target,prepared,{signal,live,kind,claim}){
  if(signal.aborted||!live())return false;
  if(kind==='in-place'){
    if(!claim?.valid()||!claim.eligible()||claim.select()!==true)throw Error('PNB selection unavailable');
    return U;
  }
  if(!prepared.ready())throw Error('PNB destination unavailable');
  const {url,route,surface,stage,life}=prepared;
  const old={root:U,route:ee,abort:Bn,body:document.body.getAttribute('style'),bodyClass:document.body.className,htmlLang:document.documentElement.lang,htmlDir:document.documentElement.dir,title:document.title};
  const mastRails=pnbMast?[...pnbMast.querySelectorAll(':scope > .oz-pnb-left,:scope > .oz-pnb-right')].map(node=>({node,children:[...node.childNodes]})):[];
  try{
    captureCreative088();
    old.root.removeAttribute('id');U=surface.root;U.style.opacity='0';document.body.insertBefore(U,old.root);
    retainPnbMast(U);ee=route;et=null;kn(document.body,route.attrs);
    document.documentElement.removeAttribute('data-theme');document.documentElement.lang=route.tag;document.documentElement.dir=route.lang==='he'?'rtl':'ltr';
    const title=document.createElement('textarea');title.innerHTML=route.title;document.title=title.value;
    Nt(true,[...route.css,Ve+'portal.css']);updateWebsiteHead(document,route);
    document.body.dataset.ozRelease=U.dataset.ozRelease='OZ-WEB-'+window.ozShipping.selected.web;
    stage.activate();
    // History and pageview commit only after all route/module activation succeeds.
    history.pushState({ozWebsite:true},'',url);On=url.href;Bn=()=>life.abort();
    prepared.take();stage.finalize();old.abort();old.root.remove();surface.dispose();
    attachPnbTickers(U,route.lang);decorateClientLinks(pnbMast);
    const brand=pnbMast?.querySelector('a.brand');if(brand)brand.title='OZ-WEB '+window.ozShipping.selected.web;
    applyWebsitePosition(url,route,undefined,null);commitWebsitePage(route);globalThis.ozCreativeTransition088=null;
    return U;
  }catch(error){
    stage.rollback();life.abort();surface.root.remove();surface.dispose();
    U=old.root;U.id='oz-web-root';ee=old.route;Bn=old.abort;
    for(const {node,children}of mastRails)node.replaceChildren(...children);
    document.body.className=old.bodyClass;if(old.body===null)document.body.removeAttribute('style');else document.body.setAttribute('style',old.body);
    document.documentElement.lang=old.htmlLang;document.documentElement.dir=old.htmlDir;document.title=old.title;
    if(ee){Nt(true,[...ee.css,Ve+'portal.css']);updateWebsiteHead(document,ee);attachPnbTickers(U,ee.lang);}
    throw error;
  }
}
const pnbMoment=installPnbMoment({root:()=>U,prepare:preparePnbRoute,commit:commitPnbRoute,failed:error=>console.warn('OZ PNB selection retained the current canvas',error)});
globalThis.ozPnbInPlace={offer({target,trigger,claim}){
  if(_e!=='web'||!claim?.valid()||!claim.eligible())return false;
  void pnbMoment.navigate(target,trigger,{kind:'in-place',claim});return true;
}};

async function nt(e,t=!1,{edition=false,topic,entry,historyTraversal=false}={}){
  pnbMoment.cancel();
  let i=Y(e);
  if(i.origin!==location.origin)return;
  const n=++xe;
  if(t&&_e==="web")captureCreative088();
  const historyRestore=historyTraversal||(!t&&performance.getEntriesByType("navigation")[0]?.type==="back_forward");
  const clientReturn=_e==="client"&&(creativeReturn088?.route===i.pathname||On===i.href);
  if(i.pathname==="/" && !clientReturn && !historyRestore && !explicitHome(i)){
    const decision=await resolveHomepageLanguage(i);
    if(n!==xe)return;
    if(!t && location.pathname===i.pathname && location.search===i.search) decision.url.hash=location.hash;
    if(decision.url.href!==i.href){
      i=decision.url;
      if(!t)history.replaceState(history.state??{},"",i);
    }
  }
  if (!clientReturn && !historyRestore && shouldIntroduce(i)) {
    i=introDestination(i);
    if(!t)history.replaceState(history.state??{},"",i);
  }
  if(pe(i)){await De(i,t,undefined,entry);return}
  let r=_e==="client";
  const previousCreative=historyCreative088();
  const restoration=r&&i.pathname===creativeReturn088?.route?creativeReturn088:((historyRestore||(!t&&r))&&previousCreative?.route===i.pathname?previousCreative:null);
  globalThis.ozCreativeTransition088={restore:restoration};
  const rememberedScroll = restoration?.scroll ?? (r && i.href === On ? Ln : null);
  if(r&&F){
    pe(Y(location.href))&&(we={url:location.href,state:history.state});
    for(let o of F.querySelectorAll("dialog[open]"))o.close();
    F.hidden=!0,F.inert=!0;
  }
  if(t)history.pushState({ozWebsite:!0,...(restoration?{ozCreative088:restoration}:{})},"",i);
  selectClientHead(false);
  _e="web";On=i.pathname==="/i/"?"/":i.href;
  document.documentElement.dataset.ozSurface="web";U.hidden=!1;if(pnbMast)pnbMast.hidden=false;
  if(i.pathname==="/i/"){if(pnbMast)pnbMast.hidden=true;try{globalThis.OZGTM?.page(i.href);}catch{} Bn();ee=null;updateWebsiteHead(document, {pageHead:{robots:"noindex,nofollow",alternates:{}}});await uo(i,n);return}
  if(ee?.route===i.pathname&&U.dataset.ozInitialized==="yes"&&!U.querySelector("[data-oz-retry]")){
    Nt(!0,[...ee.css,Ve+"portal.css"]);
    kn(document.body,ee.attrs);
    document.body.dataset.ozRelease=U.dataset.ozRelease="OZ-WEB-"+window.ozShipping.selected.web;
    document.documentElement.lang=ee.tag;
    document.documentElement.dir=ee.lang==="he"?"rtl":"ltr";
    const title=document.createElement("textarea");title.innerHTML=ee.title;document.title=title.value;
    updateWebsiteHead(document,ee);
    const creative=globalThis.ozCreative088;
    if(creative?.route===i.pathname){if(restoration)creative.restore(restoration);else if(t&&!i.hash)creative.fresh();creative.surface(true);}
    void Cn();
    applyWebsitePosition(i,ee,edition ? topic ?? null : undefined,rememberedScroll);
    commitWebsitePage(ee);
    return;
  }
Bn();delete U.dataset.ozInitialized;const controller=new AbortController();Bn=()=>controller.abort();
await websiteRoute053({
  url:i, root:U, signal:controller.signal, current:()=>n===xe&&_e==="web",
  fetchRoute:path=>Tn(window.ozShipping.url("web",Ve+"routes"+path+(path.endsWith("/")?"page.json":".page.json"))),
  scope:(signal,fail)=>lo(U,signal,fail),
  mount(route){
    ee=route;et=null;kn(U,route.attrs);kn(document.body,route.attrs);
    document.documentElement.removeAttribute("data-theme");document.documentElement.lang=route.tag;
    document.documentElement.dir=route.lang==="he"?"rtl":"ltr";
    const title=document.createElement("textarea");title.innerHTML=route.title;document.title=title.value;
    updateWebsiteHead(document, route);
    document.body.dataset.ozRelease=U.dataset.ozRelease="OZ-WEB-"+window.ozShipping.selected.web;
    const restoreBypassFocus = !t && document.activeElement === U.querySelector("main#main");
    U.innerHTML=route.content;retainPnbMast(U);decorateClientLinks(U);Nt(true,[...route.css,Ve+"portal.css"]);
    attachPnbTickers(U,route.lang);
    if (restoreBypassFocus) U.querySelector("main#main")?.focus({preventScroll: true});
  },
  workspace(route){rr(U,route.lang,undefined,true,controller.signal);},
  finish(route){
    U.dataset.ozInitialized="yes";
    const brand=pnbMast?.querySelector("a.brand")||U.querySelector("header a.brand");if(brand)brand.title="OZ-WEB "+window.ozShipping.selected.web;
    const pref=preferredLanguage(),href=route.equivalents[pref];
    if(pref&&pref!==route.lang&&href){const link=document.createElement("a");link.href=href;link.dataset.choiceLanguage=pref;link.className="oz-language-shortcut";link.textContent=pref.toUpperCase()+" →";(pnbMast?.querySelector(".oz-edition-picker")||U.querySelector(".oz-edition-picker"))?.after(link);}
    applyWebsitePosition(i,route,edition ? topic ?? null : undefined,rememberedScroll);
    commitWebsitePage(route);
    globalThis.ozCreativeTransition088=null;
  },
  enter:()=>De(Y("/app/"))
});}
// Capture the current scene immediately before new-tab or context-menu navigation.
for(const type of ["pointerdown","contextmenu","click","auxclick"]) document.addEventListener(type,event=>{
  if(_e!=="web") return;
  const link=event.target.closest?.("a[href]");
  if(link && websiteContains(link)) prepareClientReturnLink(link);
},{capture:true});
// Keep links created after the initial mount usable for new-tab and copied-link entry.
new MutationObserver(records => {
  if(_e!=="web" || !U) return;
  for(const record of records) for(const node of record.addedNodes)
    if(node.nodeType===1 && U.contains(node)) decorateClientLinks(node);
}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click", event => {
  if (event.defaultPrevented) return;
  const link = event.target.closest("a[href]");
  if (!link || !websiteContains(link) || link.hasAttribute("download")) return;
  const language = link.dataset.choiceLanguage;
  if (language && _e !== "client") {Kn(language);link.href=choiceURL(Y(link.href),language).href;}
  if (_e !== "web" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank") return;
  if (link.matches('.skip-link[href="#main"]')) {
    const main = U.querySelector("main#main");
    if (main) {
      event.preventDefault();
      main.focus({preventScroll: true});
      main.scrollIntoView();
      return;
    }
  }
  let url = Y(link.href);
  if (url.origin===location.origin && pe(url)) {
    url.searchParams.delete("ozWebsiteLanguage");
    const token=url.searchParams.get("ozWebsiteToken");
    if(token && /^[0-9a-f-]{36}$/i.test(token)) try {localStorage.removeItem(OZ_ENTRY_TOKEN_KEY+token);} catch {}
    url.searchParams.delete("ozWebsiteToken");
  }
  if (url.origin !== location.origin || !url.pathname.endsWith("/") && !pe(url)) return;
  const destination = language && ee && editionDestination(Y(location.href), ee, language, U);
  if (destination) url = choiceURL(destination.url, language);
  event.preventDefault();
  if(link.matches(".oz088-lane-track > a")&&!destination&&!pe(url))void pnbMoment.navigate(url,link);
  else void nt(url, true, {edition: !!destination, topic: destination?.topic, entry: link});
});
document.addEventListener("auxclick", event => {
  if (_e === "client" || event.defaultPrevented || event.button !== 1) return;
  const link=event.target.closest("a[data-choice-language]");
  if (link && websiteContains(link)) {Kn(link.dataset.choiceLanguage);link.href=choiceURL(Y(link.href),link.dataset.choiceLanguage).href;}
});
addEventListener("hashchange", () => {
  if (_e === "client" && pe(Y(location.href))) {
    rememberWebsiteReturn();
    we = {url: location.href, state: history.state};
  } else if (_e === "web" && ee) {
    On = location.href;
    updateEditionLinks(ee);
    dispatchEvent(new Event("oz:website-position"));
  }
});
addEventListener("popstate", event => {
  const url = Y(location.href);
  if (pe(url)) {
    restoreWebsiteReturn(event.state);
    if (_e === "client") {
      syncWebsiteReturnLink();
      we = {url: url.href, state: history.state};
      return;
    }
  }
  void nt(url, false,{historyTraversal:true});
});
var nr=!1;async function fo(){if(!nr){nr=!0,consumeClientReturnLink(),U||(U=document.createElement("div"),U.id="oz-web-root",document.body.append(U)),pe(new URL(location.href))&&(so(),F&&(zt=!0,restoreWebsiteReturn(history.state),Rn()));try{tt=await Tn(window.ozShipping.url("web",Ve+"editions.json"))}catch(error){console.warn("OZ 053 website editions",error);tt={en:"/",he:"/he/",ru:"/ru/",hi:"/hi/",ko:"/ko/",ja:"/ja/","zh-hans":"/zh/",es:"/es/","pt-br":"/pt/",de:"/de/",fr:"/fr/",it:"/it/",pl:"/pl/",uk:"/uk/",nl:"/nl/",el:"/el/",cs:"/cs/",sv:"/sv/"}}if(!zt){let e=new URL(location.href);await nt(e)}}}await fo();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/utils.js:
@noble/curves/esm/abstract/modular.js:
@noble/curves/esm/abstract/curve.js:
@noble/curves/esm/abstract/weierstrass.js:
@noble/curves/esm/_shortw_utils.js:
@noble/curves/esm/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/

/* OZ resource 102 */
