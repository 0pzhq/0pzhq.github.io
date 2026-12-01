export default function({document,window,addEventListener,requestAnimationFrame,ResizeObserver,setTimeout}){
// OZ-WEB-011 · Minimal Umami Cloud bridge. No new cookies, identifiers, app data or network service.
(()=>{
 'use strict';
 const MAX_QUEUE=32, allowedCampaign=new Set(['utm_source','utm_medium','utm_campaign','utm_content','utm_term']);
 const ownOrigin=location.origin;
 const isProduction=()=>location.protocol==='https:'&&(!location.port||location.port==='443')&&!/^(localhost|127\.|0\.0\.0\.0|\[::1\]|::1$)/i.test(location.hostname)&&!location.hostname.endsWith('.localhost')&&!/^\/(app|preview)(\/|$)/.test(location.pathname);
 const optedOut=()=>{try{return !!localStorage.getItem('umami.disabled');}catch{return false;}};
 const enabled=()=>isProduction()&&!optedOut()&&navigator.doNotTrack!=='1'&&navigator.globalPrivacyControl!==true;
 // Tracker's before-send callback is installed before Umami initializes. Restrict URLs to public paths and explicit campaign labels.
 function sanitizeUrl(value,keepCampaign=false){
  if(typeof value!=='string'||!value)return '';
  try{const u=new URL(value,ownOrigin);if(!['https:','http:'].includes(u.protocol))return '';const query=new URLSearchParams();if(keepCampaign)for(const [k,v] of u.searchParams)if(allowedCampaign.has(k)&&/^[A-Za-z0-9._~-]{1,80}$/.test(v))query.set(k,v);
   return (value.startsWith('/')?u.pathname:u.origin+u.pathname)+(query.size?'?'+query:'');
  }catch{return '';}
 }
 window.ozAnalyticsBeforeSend=(type,payload)=>{
  if(!enabled()||!payload||typeof payload!=='object')return false;
  const safe={...payload};if('url' in safe)safe.url=sanitizeUrl(safe.url,true);if('referrer' in safe)safe.referrer=sanitizeUrl(safe.referrer,false);
  return safe;
 };
 let failed=false;const pending=[];
 function deliver(name,data){if(!enabled()||failed)return;if(typeof window.umami?.track!=='function'){if(pending.length<MAX_QUEUE)pending.push([name,data]);return;}try{Promise.resolve(window.umami.track(name,data)).catch(()=>{});}catch{}}
 function flush(){if(!enabled()){pending.length=0;return;}if(typeof window.umami?.track!=='function')return;for(const args of pending.splice(0))deliver(...args);}
 const script=document.querySelector('script[data-website-id][src="https://cloud.umami.is/script.js"]');
 script?.addEventListener('load',flush,{once:true});script?.addEventListener('error',()=>{failed=true;pending.length=0;},{once:true});
 window.addEventListener('load',flush,{once:true});
 const events=new Set(['navigate','floater-open','scenario-impression','scenario-select','demo-interact','enter-oz','horizontal-discovery']);
 const textKey=v=>typeof v==='string'&&v.length<=180&&/^[\p{L}\p{N} _.:/#&'’+@(),!?–-]+$/u.test(v)?v:null;
 function track(name,props){if(!events.has(name))return;const page=document.body.dataset;
  const data={region:page.ozRegion,language:page.ozLanguage,edition:page.ozEdition,
    content:page.ozContent,adaptation:page.ozAdaptation,release:page.ozRelease};
  for(const [k,v] of Object.entries(props||{})){const t=textKey(v);if(t)data[k]=t;}deliver(name,data);}
 const seenImpressions=new Set(),seenSelections=new Set(),seenDemos=new Set();
 const scenarioId=node=>{const id=node?.dataset?.scenarioId;return typeof id==='string'&&/^\/[a-z0-9/-]*\/(?:#scenario-[12])?$/.test(id)&&id.length<180?id:null;};
 const placement=node=>node?.dataset?.scenarioPlacement||'story-card';
 const scenarioKey=(id,p)=>`${id}|${p}`;
 function impression(node){const id=scenarioId(node),p=placement(node);if(!id)return;const key=scenarioKey(id,p);if(seenImpressions.has(key))return;seenImpressions.add(key);track('scenario-impression',{scenario:id,placement:p});}
 function selectScenario(node){const id=scenarioId(node),p=placement(node);if(!id)return;const key=scenarioKey(id,p);impression(node);if(seenSelections.has(key))return;seenSelections.add(key);track('scenario-select',{scenario:id,placement:p});}
 function floater(id,node){const scenario=scenarioId(node);track('floater-open',scenario?{floater:id,scenario}:{floater:id});}
 window.OZAnalytics={floater};
 // Capture navigation before a floater can close or a normal anchor changes documents. No artificial delay.
 function navSource(a){if(a.dataset.scenarioPlacement)return a.dataset.scenarioPlacement;if(a.closest('.oz-mast'))return 'header';if(a.closest('.fold-panel,#panel'))return 'floater';if(a.closest('.web-footer,.foot'))return 'footer';if(a.closest('.continuation-start'))return 'first-step';if(a.closest('.explore-next'))return 'related-navigation';return 'editorial';}
 function navigate(e){if(e.type==='auxclick'&&e.button!==1)return;if(e.type==='click'&&e.button!==0)return;const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||a.classList.contains('skip-link'))return;
  if(a.dataset.ozEnter){track('enter-oz',{placement:a.dataset.ozEnter});return;}
  let u;try{u=new URL(a.href,ownOrigin);}catch{return;}if(u.origin!==ownOrigin)return;
  if(a.hasAttribute('data-scenario-select'))selectScenario(a.closest('[data-scenario-id]'));
  if(a.dataset.scenarioPlacement==='horizontal-discovery')track('horizontal-discovery',{destination:u.pathname,category:a.closest('[data-relationship]')?.dataset.relationship||'crossing'});
  const hash=u.hash&&/^#[a-z0-9-]{1,60}$/.test(u.hash)?u.hash:'';
  track('navigate',{destination:u.pathname+hash,source:navSource(a),topic:a.dataset.topicId});
 }
 document.addEventListener('click',navigate,true);document.addEventListener('auxclick',navigate,true);
 // Fixed control identifiers only. Never read input text, contents of messages, selections from the real OZ app, or arbitrary form values.
 function demo(name,action){if(!textKey(name)||!textKey(action))return;const key=`${name}|${action}`;if(seenDemos.has(key))return;seenDemos.add(key);track('demo-interact',{demo:name,action});}
 document.addEventListener('click',e=>{const b=e.target.closest?.('button,summary');if(!b||b.disabled)return;
  if(b.matches('[data-practice-action]')){const p=b.closest('[data-practice]');if(p)demo(p.dataset.practice,`${b.dataset.practiceAction}:${b.dataset.value||'select'}`);}
  else if(b.matches('[data-persona-index]'))demo('persona',`switch:${b.dataset.personaIndex}`);
  else if(b.matches('[data-choice]'))demo(b.closest('#panel')?.querySelector('[data-choice]')?.closest('.choices')?'kiosk-expression':'expression',`select:${b.dataset.choice}`);
  else if(b.matches('[data-filter]'))demo('kiosk-filter',`${b.dataset.filter}:${b.dataset.value}`);
  else if(b.matches('[data-mode]'))demo('kiosk-mode',`select:${b.dataset.mode}`);
  else if(b.matches('[data-geo-view]'))demo('area',`view:${b.dataset.geoView}`);
  else if(b.matches('[data-view]'))demo('schematic',`select:${b.dataset.view}`);
  else if(b.matches('.practice-disclosure > summary')&&!b.parentElement.open)demo('kiosk-practice','open');
  else if(b.matches('.entrance-card > summary')&&!b.parentElement.open){const name=b.querySelector('strong')?.textContent;demo('catalog',`open:${name||'entrance'}`);}
 },true);
 document.addEventListener('change',e=>{if(e.target.matches?.('[data-geo-range]'))demo('area',`range:${e.target.value}`);},true);
 // A card counts as seen after a full second with at least half its area in the viewport. A genuine click also proves exposure.
 if('IntersectionObserver' in window){
  const timers=new Map(),visible=new Set(),observed=new Set();
  const cancel=node=>{const id=timers.get(node);if(id!==undefined)clearTimeout(id);timers.delete(node);};
  const arm=node=>{if(timers.has(node)||document.hidden||!node.isConnected||!visible.has(node)||seenImpressions.has(scenarioKey(scenarioId(node),placement(node))))return;
    timers.set(node,setTimeout(()=>{timers.delete(node);if(visible.has(node)&&node.isConnected&&!document.hidden&&node.getClientRects().length)impression(node);},1000));};
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){const n=entry.target;if(entry.isIntersecting&&entry.intersectionRatio>=.5){visible.add(n);arm(n);}else{visible.delete(n);cancel(n);}}},{threshold:[0,.5]});
  function observe(root){if(root.nodeType!==1&&root.nodeType!==9)return;const nodes=[...(root.matches?.('[data-scenario-id]')?[root]:[]),...root.querySelectorAll('[data-scenario-id]')];for(const n of nodes){if(!observed.has(n)&&scenarioId(n)){observed.add(n);observer.observe(n);}}}
  observe(document);new MutationObserver(mutations=>{for(const m of mutations){if(m.type==='attributes'){observe(m.target);}for(const n of m.addedNodes)observe(n);}for(const n of observed){if(!n.isConnected){observer.unobserve(n);observed.delete(n);visible.delete(n);cancel(n);}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-scenario-id']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const n of timers.keys())cancel(n);else for(const n of visible)arm(n);});
 }
 const toggle=document.querySelector('[data-analytics-optout]'),status=document.querySelector('[data-analytics-status]');
 if(toggle){const update=()=>{const off=optedOut();toggle.textContent=window.OZSite.text(off?'Enable website analytics':'Disable website analytics');if(status)status.textContent=window.OZSite.text(off?'Analytics disabled in this browser for this website.':'Analytics preference applies to this website in this browser.');};
  toggle.hidden=false;update();toggle.addEventListener('click',()=>{try{if(optedOut())localStorage.removeItem('umami.disabled');else localStorage.setItem('umami.disabled','1');pending.length=0;update();}catch{if(status)status.textContent=window.OZSite.text('Browser storage is unavailable. Use your browser privacy controls.');}});}
})();

}

/* OZ resource 060 */
