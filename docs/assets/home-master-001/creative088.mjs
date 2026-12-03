/* OZ-WEB-088: shared slot-machine motion and history-entry snapshots. */
import {stageFor} from "../../oz-031/oz-pnb-stage.mjs";
export const randomInt = n => Math.floor(Math.random() * n);
export function shuffle(values) {
  const out = [...values];
  for(let i=out.length-1;i>0;i--){const j=randomInt(i+1);[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
export function webVisible(root){return root.isConnected && !root.closest('[hidden], [data-oz-pnb-staging]') && document.documentElement.dataset.ozSurface!=='client' && !document.hidden;}
export function initialSnapshot(root){
  const stage=stageFor(root);
  const pending=stage ? stage.transition : globalThis.ozCreativeTransition088;
  const s=pending?.restore;
  return s?.route===root.dataset.oz32Page?s:null;
}
export function registerSnapshot(root, signal, read, restore, fresh, surface){
  const api={route:root.dataset.oz32Page, read:()=>({...read(),route:root.dataset.oz32Page,scroll:scrollY}),restore,fresh,surface};
  const stage=stageFor(root);
  if(stage) stage.defer(()=>{if(signal?.aborted)return;const previous=globalThis.ozCreative088;globalThis.ozCreative088=api;return ()=>{if(globalThis.ozCreative088===api)globalThis.ozCreative088=previous;};},{reversible:true});
  else globalThis.ozCreative088=api;
  const save=()=>{
    if(signal?.aborted||!webVisible(root)||location.pathname!==api.route)return;
    try{
      let entry=history.state?.ozCreativeEntry088;
      if(!entry){entry=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);history.replaceState({...history.state,ozCreativeEntry088:entry},'');}
      sessionStorage.setItem('oz.creative088.'+entry,JSON.stringify(api.read()));
      // Keep only the newest 80 session entries; explicit client return is separately captured in history.
      const ids=JSON.parse(sessionStorage.getItem('oz.creative088.entries')||'[]');
      if(!ids.includes(entry)){ids.push(entry);while(ids.length>80)sessionStorage.removeItem('oz.creative088.'+ids.shift());sessionStorage.setItem('oz.creative088.entries',JSON.stringify(ids));}
    }catch{try{history.replaceState({...history.state,ozCreative088:api.read()},'');}catch{}}
  };
  let scrollTimer=0;
  const onScroll=()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(save,160);};
  addEventListener('scroll',onScroll,{passive:true,signal});
  addEventListener('pagehide',save,{signal});
  signal?.addEventListener('abort',()=>{clearTimeout(scrollTimer);if(globalThis.ozCreative088===api)delete globalThis.ozCreative088;},{once:true});
  return save;
}
/* A single canonical run per lane. A second run is a visual repeat only when
   required to cover a wide window. No shared clock, no scroll snapping. */
function mountLanes(host,master,{signal,select,claimSelect,active,enabled=()=>true}={}){
  const doc=host.ownerDocument,view=doc.defaultView,media=view.matchMedia('(prefers-reduced-motion: reduce)');
  const root=doc.createElement('div');root.className='oz088-lanes';root.dir=master.locale.direction;
  host.append(root);
  const lanes=[];let raf=0,previous=0;
  signal?.addEventListener('abort',()=>{view.cancelAnimationFrame(raf);root.remove();},{once:true});
  const listen=(el,event,fn,opts={})=>el.addEventListener(event,fn,{...opts,signal});
  const make=(tag,cls,text)=>{const n=doc.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  for(const family of ['roles','intentions','moods','editorial']){
    const editorial=family==='editorial',row=make('div','oz088-lane');row.dataset.lane=family;
    const prefix=master.ui.pnbPrefixes?.[family];
    const kicker=make('a','oz088-lane-label',editorial?master.ui.tickerHeading:(prefix||master.families[family].label));
    kicker.dir=master.locale.direction;
    kicker.href=editorial?master.destinations.opportunities.href:master.families[family].href;
    // A context label belongs to its row, outside the moving identity track.
    // Each locale supplies a heading that can precede its unchanged creative names.
    if(!editorial){kicker.classList.add('oz088-context-prefix');kicker.title=master.families[family].label;kicker.setAttribute('aria-label',(prefix?prefix+' ':'')+master.families[family].label);}
    const frame=make('div','oz088-lane-window'),track=make('div','oz088-lane-track');
    frame.dir=master.locale.direction;frame.append(track);row.append(kicker,frame);root.append(row);
    const items=editorial?master.ticker.items:master.scenes.filter(s=>s.family===family);
    const lane={family,row,frame,track,items,offset:0,held:false,pressed:false,focus:false,velocity:{moods:.078,intentions:.091,roles:.067,editorial:.049}[family]};lanes.push(lane);
    const itemNode=(item,repeat=false)=>{
      const a=make('a',editorial?'oz088-invitation':'oz088-chip');a.dataset.identity=item.id;
      if(editorial){const d=master.destinations[item.destination];a.href=d.href;const label=make('b','',d.label);label.translate=false;a.append(label,make('span','',item.text));}
      else {a.href=item.canonical.href;for(const [k,v] of Object.entries({...item.left.style.variables,...master.locale.typographyOverrides}))a.style.setProperty(k,v);
        const em=make('span','oz088-chip-emoji',item.left.emoji);em.setAttribute('aria-hidden','true');a.append(em,doc.createTextNode(' '+item.left.name));

      }
      if(repeat){a.tabIndex=-1;a.setAttribute('aria-hidden','true');a.dataset.repeat='true';}
      return a;
    };
    lane.reset=()=>{lane.offset=0;lane.order=shuffle(items);track.replaceChildren(...lane.order.map(i=>itemNode(i)));track.style.transform='';frame.scrollLeft=0;};
    lane.reset();
    // Measured pitch is independent of CSS gaps, tilt and varying localized label widths.
    lane.fill=()=>{if(media.matches)return;const width=frame.clientWidth;if(!width)return;let guard=0;while(track.scrollWidth<width+Math.max(260,track.firstElementChild?.offsetWidth||0)&&guard++<3){for(const i of lane.order)track.append(itemNode(i,true));}};
    if(!editorial)listen(track,'click',e=>{
      const chip=e.target.closest('a[data-identity]');
      if(!chip||!track.contains(chip)||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      // The coordinator accepts only a pure, route-bound eligibility claim.
      // If unavailable or declined, preserve the original synchronous path.
      try {
        const claim=claimSelect?.(chip.dataset.identity),adapter=globalThis.ozPnbInPlace;
        if(claim && adapter?.offer({target:chip.href,trigger:chip,claim})===true){
          e.preventDefault();e.stopPropagation();return;
        }
      } catch {}
      if(select?.(chip.dataset.identity)){e.preventDefault();e.stopPropagation();}
    });
    listen(frame,'pointerenter',e=>{if(e.pointerType==='mouse')lane.held=true;});
    listen(frame,'pointerleave',()=>lane.held=false);
    listen(frame,'pointerdown',()=>lane.pressed=true);
    listen(view,'pointerup',()=>lane.pressed=false);listen(view,'pointercancel',()=>lane.pressed=false);
    listen(frame,'focusin',e=>{if(e.target.matches(':focus-visible')){lane.focus=true;frame.scrollLeft=0;const r=frame.getBoundingClientRect(),b=e.target.getBoundingClientRect();if(b.left<r.left||b.right>r.right){let guard=0;while(track.firstElementChild!==e.target&&guard++<track.children.length)track.append(track.firstElementChild);lane.offset=0;track.style.transform='';}}});
    listen(frame,'focusout',e=>{if(!frame.contains(e.relatedTarget))lane.focus=false;});
    listen(frame,'keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const forward=(master.locale.direction==='rtl'?'ArrowLeft':'ArrowRight')===e.key;const nodes=[...track.querySelectorAll('a:not([data-repeat])')];const i=nodes.indexOf(doc.activeElement);nodes[(i+(forward?1:-1)+nodes.length)%nodes.length]?.focus({preventScroll:true});});
  }
  function highlight(id=active?.()){for(const lane of lanes)if(lane.family!=='editorial')for(const a of lane.track.children){if(a.dataset.identity===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');}}
  function tick(now){
    raf=0;const running=webVisible(root)&&enabled()&&!media.matches;
    if(running){const dt=previous?Math.min(100,now-previous):0;
      for(const l of lanes){if(!l.frame.clientWidth||((l.held||l.pressed||l.focus)&&!root.classList.contains('oz-pnb-focus-active')))continue;l.fill();l.offset+=dt*l.velocity;let guard=0;
        while(l.track.firstElementChild&&guard++<l.track.children.length){const first=l.track.firstElementChild, pitch=first.offsetWidth+8;if(!pitch||l.offset<pitch)break;l.offset-=pitch;l.track.append(first);}
        l.track.style.transform=`translate3d(${(master.locale.direction==='rtl'?1:-1)*l.offset}px,0,0)`;
      }
    }
    previous=running?now:0;
    if(!signal?.aborted)raf=view.requestAnimationFrame(tick);
  }
  listen(media,'change',()=>{if(media.matches)for(const l of lanes){l.offset=0;l.track.style.transform='';for(const a of l.track.querySelectorAll('[data-repeat]'))a.remove();}});
  highlight();raf=view.requestAnimationFrame(tick);
  return {root,highlight,reset(){for(const l of lanes)l.reset();highlight();}};
}

// The route can supply a new callback while the same four lanes continue in
// the mast. Route cancellation drops its callbacks but leaves the conveyor alive.
const pnbDocuments = new WeakMap();
const localePath = {"he":"he","ru":"ru","ja":"ja","zh-hans":"zh","ko":"ko","es":"es","pt-br":"pt","hi":"hi",
                    "zh":"zh","pt":"pt","en":"en","de":"de","fr":"fr","it":"it","pl":"pl","uk":"uk","nl":"nl","el":"el","cs":"cs","sv":"sv"};

function broker(doc) {
  let state=pnbDocuments.get(doc);
  if(!state){
    state={host:null,key:"",route:null,engine:null,lifetime:null,decks:new Map()};
    pnbDocuments.set(doc,state);
  }
  return state;
}

function bindPnbHost(state, host, key) {
  if(state.host!==host){
    state.host=host;
    state.route=null;
  }
  if(state.key!==key){
    state.lifetime?.abort();
    state.lifetime=null;
    state.engine=null;
    state.key=key;
  }
  if(state.engine && state.engine.root.parentElement!==host)host.append(state.engine.root);
}

function bootPnb(state, master) {
  if(!state.engine){
    const lifetime=new AbortController();
    let engine;
    try{engine=mountLanes(state.host,master,{
      signal:lifetime.signal,
      select:id=>state.route?.enabled() && state.route.select?.(id),
      claimSelect:id=>{
        const route=state.route;
        const valid=()=>state.route===route && !route?.signal?.aborted && !!route?.enabled();
        if(!valid() || route.canSelect?.(id)!==true)return null;
        return {signal:route.signal,valid,eligible:()=>valid() && route.canSelect?.(id)===true,
          prepare:()=>route.prepareSelect?.(id),select:()=>valid() && route.select?.(id)===true};
      },
      active:()=>state.route?.enabled() ? state.route.active?.() : null,
    });}catch(error){lifetime.abort();throw error;}
    engine.root.dataset.ozPnbEngine="";
    state.engine=engine;
    state.lifetime=lifetime;
  }
  return state.engine;
}

export async function bindPersistentLanes(host, language) {
  if (!host?.isConnected) return;
  const state=broker(host.ownerDocument);
  const key=localePath[language] || localePath[host.dataset.ozPnbLanguage] || "en";
  bindPnbHost(state,host,key);
  if(state.engine) {
    state.engine.highlight(state.route?.active?.() || null);
    return;
  }
  if(!state.decks.has(key)){
    const path="/assets/home-master-001/"+key+".json";
    const releasePath=globalThis.ozShipping?.url("web",path) || path;
    const reading=fetch(releasePath,{credentials:"same-origin"}).then(response=>{
      if(!response.ok)throw Error("OZ ticker catalog unavailable");
      return response.json();
    }).catch(error=>{
      if(state.decks.get(key)===reading)state.decks.delete(key);
      throw error;
    });
    state.decks.set(key,reading);
  }
  const master = await state.decks.get(key);
  if(state.host===host && state.key===key && host.isConnected)bootPnb(state,master);
}

// Reversible lane callback takeover. The shared host retains the live mast and
// activates this lease inside its synchronous canvas commit.
function activateStagedLanes(host,master,{signal,select,canSelect,prepareSelect,active,enabled}){
  const doc=host.ownerDocument;
  const shared=doc.querySelector('body > [data-oz-pnb] [data-oz-pnb-tickers]') || (host.closest('#oz-web-root')||doc).querySelector('[data-oz-pnb-tickers]');
  if(!shared?.isConnected)throw Error('Staged route has no connected ticker host');
  const state=broker(doc);
  if(state.host && state.host!==shared)throw Error('Staged route did not retain the ticker host');
  const previous={host:state.host,key:state.key,route:state.route,engine:state.engine,lifetime:state.lifetime};
  const key=localePath[shared.dataset.ozPnbLanguage] || localePath[master.locale.language?.toLowerCase()] || 'en';
  const route={select,canSelect,prepareSelect,active,enabled,signal};let engine,rolledBack=false;
  function rollback(){
    if(rolledBack)return;rolledBack=true;
    if(state.lifetime && state.lifetime!==previous.lifetime)state.lifetime.abort();
    Object.assign(state,previous);
    if(previous.engine){
      if(previous.host && previous.engine.root.parentElement!==previous.host)previous.host.append(previous.engine.root);
      previous.engine.highlight(previous.route?.enabled() ? previous.route.active?.() : null);
    }
  }
  try{
    state.host=shared;state.route=route;
    if(state.key!==key){state.key=key;state.engine=null;state.lifetime=null;}
    engine=bootPnb(state,master);
    const highlight=(id=active?.())=>{if(state.route===route)engine.highlight(enabled()?id:null);};
    signal?.addEventListener('abort',()=>{if(state.route===route){state.route=null;engine.highlight(null);}},{once:true});
    highlight();
    return {api:{root:engine.root,persistent:true,highlight,reset(){highlight();}},rollback,
      finalize(){if(!rolledBack && previous.lifetime && previous.lifetime!==state.lifetime)previous.lifetime.abort();}};
  }catch(error){rollback();throw error;}
}

export function createLanes(host,master,{signal,select,canSelect,prepareSelect,active,enabled=()=>true}={}){
  const stage=stageFor(host);
  if(stage){
    let delegate;const waiting=[];
    stage.defer(()=>{
      if(signal?.aborted)throw Error("Staged lane route aborted");
      const action=activateStagedLanes(host,master,{signal,select,canSelect,prepareSelect,active,enabled});
      delegate=action.api;
      try{for(const ready of waiting)ready(delegate.root);waiting.length=0;}
      catch(error){action.rollback();delegate=undefined;throw error;}
      return {rollback(){action.rollback();delegate=undefined;},finalize:action.finalize};
    },{reversible:true});
    return {persistent:true,get root(){return delegate?.root??host;},onRoot(fn){if(delegate)fn(delegate.root);else waiting.push(fn);},highlight(...args){return delegate?.highlight(...args);},reset(){return delegate?.reset();}};
  }
  const doc=host.ownerDocument;
  const shared=doc.querySelector('body > [data-oz-pnb] [data-oz-pnb-tickers]') || (host.closest('#oz-web-root') || doc).querySelector('[data-oz-pnb-tickers]');
  if(!shared){
    const valid=()=>!signal?.aborted && enabled();
    const claimSelect=id=>valid() && canSelect?.(id)===true
      ? {signal,valid,eligible:()=>valid() && canSelect?.(id)===true,prepare:()=>prepareSelect?.(id),select:()=>valid() && select?.(id)===true} : null;
    return mountLanes(host,master,{signal,select,claimSelect,active,enabled});
  }
  if(signal?.aborted)throw signal.reason;
  const state=broker(doc);
  const key=localePath[shared.dataset.ozPnbLanguage] ||
    localePath[master.locale.language?.toLowerCase()] || "en";
  bindPnbHost(state,shared,key);
  const route={select,canSelect,prepareSelect,active,enabled,signal};
  state.route=route;
  const engine=bootPnb(state,master);
  function highlight(id=active?.()) {
    if(state.route===route)engine.highlight(enabled() ? id : null);
  }
  signal?.addEventListener("abort",()=>{
    if(state.route===route){
      state.route=null;
      engine.highlight(null);
    }
  },{once:true});
  highlight();
  return {
    root:engine.root,
    persistent:true,
    highlight,
    reset(){highlight();},
  };
}

/* OZ resource 106 */
