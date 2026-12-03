import {composeDiscovery} from './discovery106.mjs';
import {randomInt,shuffle,webVisible,initialSnapshot,registerSnapshot,createLanes} from "./creative088.mjs";
import {stageFor,waitForStage} from "../../oz-031/oz-pnb-stage.mjs";
import {attachHardcore} from "../hardcore-master-001/host.mjs";
import {attachFoldFlow} from "../fold-flow-103.mjs";
/* Shared Regular fold. A route owns its listeners, animation clock and preference view. */
const MODE_KEY = 'oz.website.fold.mode';
const HOMEPAGE_INTERVAL = 3000;
const TICKER_IDENTITY_LOCK_MS = 30000;
function preferredMode() {
  try { return localStorage.getItem(MODE_KEY) === 'hardcore' ? 'hardcore' : 'regular'; }
  catch { return 'regular'; }
}
const mounts = new WeakMap();
export default function mountHomepage({document: scoped, signal}) {
  const home = scoped.querySelector('.oz-home-master');
  if (!home || signal.aborted) return;
  const mounting = mounts.get(home);
  if (mounting && !mounting.signal.aborted) return mounting.ready;
  const ready = mountCreativeFold(home, signal);
  mounts.set(home, {signal, ready});
  const release = () => {
    if (mounts.get(home)?.ready === ready) mounts.delete(home);
  };
  signal.addEventListener('abort', release, {once:true});
  ready.catch(release);
  return ready;
}
async function mountCreativeFold(home, signal) {
  const stage=stageFor(home);
  const targetURL=stage?.destination ? new URL(stage.destination,location.href) : new URL(location.href);
  const doc = globalThis.document;
  const mast = () => home.querySelector('[data-oz-pnb]') || (!stageFor(home) ? doc.querySelector('body > [data-oz-pnb]') : null);
  const $ = name => home.querySelector(`[data-home="${name}"]`) || mast()?.querySelector(`[data-home="${name}"]`);
  const all = selector => [...home.querySelectorAll(selector), ...(!home.querySelector('[data-oz-pnb]') ? mast()?.querySelectorAll(selector) || [] : [])];
  const continuous = home.dataset.ozFoldFlow === 'easy-expert-content';
  const canChangeMode = !continuous && Boolean($('regular-button') && $('hardcore-button'));
  const asset = path => globalThis.ozShipping?.url('web', path) || path;
  const read = async path => {
    const response = await fetch(asset(path), {signal, credentials:'same-origin'});
    if (!response.ok) throw new Error('Homepage content unavailable');
    return response.json();
  };
  const [master, mapDeck, contexts] = await Promise.all([
    read(home.dataset.homeContent),
    read(home.dataset.homeMaps),
    home.dataset.foldContent ? read(home.dataset.foldContent) : null
  ]);
  const page = contexts?.pages[home.dataset.foldPage];
  if (contexts && !page) throw new Error('Missing Regular fold context');
  if (signal.aborted || !home.isConnected) return;
  if (master.schema !== 'oz.home.master/1' || !Array.isArray(master.scenes) || !master.scenes.length || !mapDeck.maps.length) throw new Error('Invalid creative content package');
  const families=master.families || {moods:{familyLabel:'moodFamily',moreLabel:'moreMood'},intentions:{familyLabel:'intentionFamily',moreLabel:'moreIntention'}};
  if(master.scenes.some(scene=>!families[scene.family]) || new Set(master.scenes.map(scene=>scene.id)).size!==master.scenes.length) throw new Error('Invalid creative identity registry');
  const family=home.dataset.homeFamily, pinned=home.dataset.homeRole;
  const nativeEditorial=home.dataset.homePresentation==='editorial';
  const byId = new Map(master.scenes.map(scene => [scene.id,scene]));
  const activeIds = master.rotation.activeHomepageIds;
  if (!family && (!Array.isArray(activeIds) || activeIds.length !== 66 ||
      new Set(activeIds).size !== 66 || activeIds.some(id => !['moods','intentions','roles'].includes(byId.get(id)?.family)))) {
    throw new Error('Invalid active homepage identity registry');
  }
  const selectedScenes = family
    ? master.scenes.filter(scene => scene.family === family && (!pinned || scene.id === pinned))
    : activeIds.map(id => byId.get(id));
  if(!selectedScenes.length)throw new Error('Unknown creative context');
  for(const root of [home,$('regular')]) {
    root.dir=master.locale.direction;root.lang=master.locale.language;
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const contextUi=master.contextualManufacturing?.contexts?.[pinned?'role':family||'home']?.ui || {};
  const ui = {...master.ui,...contextUi, ...master.locale.editorialOverrides};
  const typography = master.locale.typographyOverrides || {};
  const deck = shuffle(selectedScenes), spread = $('spread'), track = $('rail-track'), rail = $('rail-window');
  const holds = new Set(), tickerHolds = new Set(), takes = new Map();
  let index=0, mode='regular', paused=motion.matches, tickerPaused=motion.matches;
  let laneController, saveSnapshot=()=>{}, sloganTake=0, rightTake=0, sloganTimer=0, scenarioTimer=0;
  let suspended=false;
  // Legacy aliases use the canonical source layout. The browser entry owns
  // its own snapshot and must return to its actual current URL.
  const route = home.dataset.ozHardcoreRoute;
  const snapshotRoot = route === home.dataset.oz32Page ? home : {
    dataset: {oz32Page:route},
    get isConnected() { return home.isConnected; },
    closest: selector => home.closest(selector),
  };
  const restoration=initialSnapshot(snapshotRoot);
  const hardcoreHost = $('hardcore');
  const regularGallery = nativeEditorial ? home.querySelector('main#main') : null;
  const skip = home.querySelector('.skip-link');
  let hardcoreTickerHost, foldFlow;
  const expertContext = () => continuous ? Boolean(foldFlow?.isExpertActive()) : mode==='hardcore';
  const hardcore = attachHardcore(hardcoreHost, {
    signal, master,
    onReady(_master, host) {
      if (!host) throw new Error('Missing Hardcore ticker host');
      hardcoreTickerHost = host;
      refreshHardcore();
    },
    onChange() {
      if (expertContext()) laneController?.highlight(hardcore.activeIdentity());
      saveSnapshot();
    },
  });
  function refreshHardcore() {
    const active = expertContext();
    if (laneController) {
      const laneHost = active && hardcoreTickerHost ? hardcoreTickerHost : $('regular');
      if (!laneController.persistent && laneController.root.parentElement !== laneHost) laneHost.append(laneController.root);
      laneController.highlight(active ? hardcore.activeIdentity() : deck[index].id);
    }
    hardcore.setActive(active && !suspended && webVisible(hardcoreHost));
  }
  onSkipHardcore();
  function onSkipHardcore() {
    skip?.addEventListener('click', () => {
      if (!continuous && mode==='hardcore') hardcoreHost.focus({preventScroll:true});
    }, {signal});
  }
  let userPauseChoice=null, tickerPauseChoice=null;
  let timer = 0, deadline = 0, visible = true, currentTake = 0;
  let identityLockUntil=0;
  let activeTouch = false;
  let resizeTimer=0, arrivalTimer=0;
  const on = (target,event,handler,options={}) => target?.addEventListener(event,handler,{...options,signal});
  const pad = value => String(value).padStart(2,'0');
  const node = (tag,cls,text) => {const el=doc.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
  const emoji = text => {const el=node('span','ohm-emoji',text);el.setAttribute('aria-hidden','true');return el;};
  const sceneById = new Map(deck.map((scene,n)=>[scene.id,n]));
  const label = (key,values={}) => (ui[key] || key).replace(/\{(\w+)\}/g,(_,key)=>values[key]??'');
  for(const el of all('[data-home-ui]')) el.textContent=label(el.dataset.homeUi);
  for(const el of all('[data-home-ui-label]')) el.setAttribute('aria-label',label(el.dataset.homeUiLabel));
  const theme = (el,vars) => {for(const [key,value] of Object.entries(vars)) el.style.setProperty(key,value);};
  // Decode every small existing SVG before rotation. No new palette ever keeps old art.
  const art = new Map();
  const artReady = new Map();
  const preload=scene=>{
    if(artReady.has(scene.id))return artReady.get(scene.id);
    const job=(async()=>{
    const image=new Image();image.src=asset(scene.left.artwork);art.set(scene.id,image);
    try {await image.decode();return true;} catch {return false;}
    })();artReady.set(scene.id,job);return job;
  };
  // Create references immediately, decode the opening identity before showing it.
  const openingId=restoration?.id||targetURL.hash.match(/^#expression=([a-z0-9-]+)$/)?.[1];
  const opening=deck.find(s=>s.id===openingId)||deck[0];
  void preload(opening);
  if(signal.aborted || !home.isConnected)return;

  // Retire the mixed static rail. Keep its controls in the canvas, separate from all four lanes.
  const legacyRail=track.closest('.ohm-rail');
  const legacyTicker=$('ticker-track').closest('.ohm-ticker');
  const contentControls=$('pause').parentElement;
  contentControls.classList.add('oz088-content-controls');
  const actions=spread.querySelector('.ohm-actions');
  if(actions)actions.append(contentControls);else spread.append(contentControls);
  legacyRail.hidden=true; legacyTicker.hidden=true;
  const discovery=composeDiscovery(home,{signal,master,page,pinned});
  laneController=createLanes($('regular'),master,{signal,active:()=>expertContext()?hardcore.activeIdentity():deck[index].id,
    enabled:()=>!suspended,canSelect:id=>expertContext()?hardcore.canSelectIdentity(id):!pinned&&sceneById.has(id),prepareSelect:id=>expertContext()?hardcore.prewarm():preload(deck[sceneById.get(id)]).then(ok=>{if(!ok)throw Error('Selected artwork unavailable');}),select:id=>{
    if(expertContext())return hardcore.selectIdentity(id);
    if(pinned||!sceneById.has(id))return false;
    // Manual recognition holds only the selected subject; internal content and lanes keep moving.
    identityLockUntil=Date.now()+TICKER_IDENTITY_LOCK_MS;
    select(sceneById.get(id));return true;
  }});
  function sync() {
    const button=$('pause');button.textContent=paused?'▷':'Ⅱ';
    button.setAttribute('aria-label',label(paused?'play':'pause'));
    button.setAttribute('aria-pressed',String(paused));
    const tickerButton=$('ticker-pause');tickerButton.textContent=tickerPaused?'▷':'Ⅱ';
    tickerButton.setAttribute('aria-label',label(tickerPaused?'tickerPlay':'tickerPause'));
    tickerButton.setAttribute('aria-pressed',String(tickerPaused));
  }
  function canRotate() {return (continuous||mode==='regular')&&!paused&&!suspended&&webVisible(home)&&visible&&!holds.size;}
  function clearClocks(){clearTimeout(timer);clearTimeout(sloganTimer);clearTimeout(scenarioTimer);timer=sloganTimer=scenarioTimer=0;deadline=0;}
  function schedule() {
    home.dataset.rotationState=!continuous&&mode!=='regular'?'hardcore':paused?'paused':!canRotate()?'reading':'playing';
    if(!canRotate()){clearClocks();return;}
    // Identity clock may wait for a recognition lock; the other two clocks never consult it.
    const remaining=Math.max(0,identityLockUntil-Date.now());
    if(deck.length>1&&!timer){
      const wait=remaining||HOMEPAGE_INTERVAL;
      timer=setTimeout(()=>{timer=0;if(canRotate()&&Date.now()>=identityLockUntil){identityLockUntil=0;render(index+1);}schedule();},wait);
    }
    if(!sloganTimer)sloganTimer=setTimeout(()=>{sloganTimer=0;if(canRotate()){sloganTake++;renderSlogan();saveSnapshot();}schedule();},1000);
    if(!scenarioTimer)scenarioTimer=setTimeout(()=>{scenarioTimer=0;if(canRotate()){rightTake++;renderRight();saveSnapshot();}schedule();},2000);
  }
  function centerChip(){} // lanes circulate independently; never recenter or reset on scene changes.
  function renderSlogan(){const scene=deck[index];const link=node('a','oz088-strap-link',scene.left.slogans[sloganTake%scene.left.slogans.length]);link.href=pinned?'#role-story':scene.canonical.href;$('strap').replaceChildren(link);spread.dataset.sloganTake=String(sloganTake);if(pinned)$('counter').textContent=$('rail-index').textContent=`${pad(sloganTake%scene.left.slogans.length+1)} / ${scene.left.slogans.length}`;}
  function renderRight(){
    const scene=deck[index],take=rightTake;
    const variant=scene.right.variants?.[take%scene.right.variants.length]||{};
    const right={...scene.right,...variant};
    currentTake=take;spread.dataset.rightTake=String(take);
    if(page){renderPossibility(scene.id,take);}else{
      const heading=node('a','',right.headline);heading.href=pinned?'#role-story':scene.canonical.href;$('scene-title').replaceChildren(heading);
      const doors=right.navigation.map(item=>{const dest=master.destinations[item.destination],a=node('a','ohm-door');a.href=dest.href;a.append(node('span','ohm-door-label',dest.label),node('strong','',item.text));return a;});
      // Non-role content has authored case lists rather than variant records. Change which comes first, not their semantic destinations.
      if(doors.length>1&&take%doors.length)doors.push(...doors.splice(0,take%doors.length));
      $('scene-menu').dataset.count=String(doors.length);$('scene-menu').replaceChildren(...doors);
      const cases=right.useCases.map(item=>{const a=node('a','ohm-case',item.text);a.href=item.href;a.dataset.homeTopic=item.topic;if(item.href.startsWith('/app/')){a.dataset.ozEnter='home-master';a.dataset.canonical=item.topic;a.dataset.ozNoStar='';}return a;});
      if(cases.length>1&&take%cases.length)cases.push(...cases.splice(0,take%cases.length));$('scene-cases').replaceChildren(...cases);
    }
    const combo=$('scene-combination');if(combo){combo.replaceChildren();combo.hidden=!right.combination||Boolean(page);if(right.combination&&!page){const item=right.combination,a=node('a','ohm-combination-link');a.href=item.href;a.append(node('span','ohm-combination-label',item.label),node('strong','',item.text));combo.append(a);}}
  }
  function render(n,manual=false,variantStep=1,exact=null) {
    index=(n%deck.length+deck.length)%deck.length;
    const scene=deck[index],left=scene.left;
    sloganTake=exact?.sloganTake??randomInt(left.slogans.length);
    rightTake=exact?.rightTake??randomInt(page?page.expressions[scene.id].length:Math.max(1,scene.right.variants?.length||scene.right.useCases.length));
    // Keep art and content atomic. Opening artwork is decoded before reveal; later art is preloaded.
    theme(spread,{...left.style.variables,...typography});spread.dataset.art=scene.id;spread.dataset.scene=scene.id;
    const motif=$('motif');motif.hidden=true;const artJob=preload(scene);motif.src=art.get(scene.id)?.src||asset(left.artwork);
    void artJob.then(ok=>{if(ok&&!signal.aborted&&spread.dataset.scene===scene.id)motif.hidden=false;});
    // Prepare the next two identities only; do not flood a new visitor's connection.
    if(deck.length>1){void preload(deck[(index+1)%deck.length]);void preload(deck[(index+2)%deck.length]);}
    $('family').textContent=label(families[scene.family].familyLabel);
    $('counter').textContent=$('rail-index').textContent=pinned?`${pad(sloganTake%left.slogans.length+1)} / ${left.slogans.length}`:family?`${pad(master.scenes.filter(s=>s.family===family).findIndex(s=>s.id===scene.id)+1)} / ${deck.length}`:`${pad(master.scenes.findIndex(s=>s.id===scene.id)+1)} / ${master.scenes.length}`;
    $('expression').dataset.compose=left.style.composition;spread.dataset.family=scene.family;
    const word=$('word');word.dataset.long=String(left.name.length>10);
    const punctuation=['ja','zh','zh-hans'].includes(master.locale.language)?'。':master.locale.language==='hi'?'।':'.';
    const wordLink=node('a','oz088-identity-link');wordLink.href=pinned?'#role-story':scene.canonical.href;
    wordLink.append(emoji(left.emoji),doc.createTextNode(' '+left.name+(left.name==='404'?'':punctuation)));word.replaceChildren(wordLink);
    const more=$('expression-link');more.href=pinned?'#role-story':scene.canonical.href;more.textContent=label(pinned?'moreRoleStory':families[scene.family].moreLabel);
    renderSlogan();renderRight();
    const map=mapDeck.maps.find(item=>item.id===scene.geography.map);$('map').hidden=scene.geography.enabled===false;$('map').innerHTML=map?.svg||'';
    const svg=$('map').firstElementChild;if(svg){svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');}
    const bridge=$('role-bridge'),invitation=master.contextualRoles?.[scene.id];if(bridge){bridge.hidden=!invitation;if(invitation){bridge.href=master.destinations.roles.href+invitation.roleId+'/';bridge.textContent=invitation.text;}}
    discovery.update(scene);
    if (!expertContext()) laneController.highlight(scene.id);
    clearTimeout(arrivalTimer);spread.classList.remove('ohm-arriving');if(!motion.matches&&!exact){void spread.offsetWidth;spread.classList.add('ohm-arriving');arrivalTimer=setTimeout(()=>spread.classList.remove('ohm-arriving'),180);}
    const mast=home.querySelector('header.oz-mast');if(mast){mast.style.setProperty('--oz088-header-ink',left.style.variables['--ex-ink']);mast.style.setProperty('--oz088-header-paper',left.style.variables['--ex-paper']);}
    if(manual)$('status').textContent=label('sceneStatus',{name:left.name,index:index+1,total:deck.length});
    clearClocks();saveSnapshot();schedule();
  }
  function select(n,manual=true,variantStep=1){if(pinned){rightTake+=variantStep;sloganTake=(sloganTake+variantStep+deck[index].left.slogans.length)%deck[index].left.slogans.length;rightTake=(rightTake+Math.max(1,deck[index].right.variants?.length||1))%Math.max(1,deck[index].right.variants?.length||1);renderSlogan();renderRight();saveSnapshot();}else render(n,manual);sync();schedule();}
  function setHold(set, key, value, notify) {
    if (set.has(key) === value) return;
    if (value) set.add(key);
    else set.delete(key);
    notify();
  }
  function lock(element, set, key, notify, hoverTarget = null) {
    if (!element) return;
    const change = (suffix, engaged) => setHold(set, key + suffix, engaged, notify);
    on(element, 'pointerover', event => {
      if (event.pointerType === 'mouse' && key!=='scene')
        change(':hover', !hoverTarget || Boolean(event.target.closest(hoverTarget)));
    });
    on(element, 'pointerout', event => {
      if (!element.contains(event.relatedTarget) ||
          (hoverTarget && !event.relatedTarget?.closest?.(hoverTarget))) change(':hover', false);
    });
    on(element, 'focusin', event => change(':focus', !activeTouch && event.target.matches(':focus-visible')));
    on(element, 'focusout', event => {
      if (!element.contains(event.relatedTarget)) change(':focus', false);
    });
    on(element, 'pointerdown', event => {
      activeTouch = event.pointerType !== 'mouse';
      change(':press', true);
    }, {capture:true});
    const release = () => { activeTouch = false; change(':press', false); };
    on(globalThis, 'pointerup', release);
    on(globalThis, 'pointercancel', release);
    on(globalThis, 'blur', release);
  }
  lock(spread, holds, 'scene', schedule, 'a,button');

  function renderPossibility(sceneId, take) {
    const variants = page.expressions[sceneId];
    const choice = ((take % variants.length) + variants.length) % variants.length;
    const match = variants[choice], scenario = page.units[match.scenario];
    spread.dataset.scenario = match.scenario;
    spread.dataset.editorial = match.editorial.join(' ');
    const headingLink = node('a', '', scenario.title);
    headingLink.href = scenario.href;
    $('scene-title').replaceChildren(headingLink);
    $('scenario-body').textContent = scenario.body;
    $('scenario-index').textContent = `${choice + 1} / ${variants.length}`;
    $('scene-cases').replaceChildren(...match.editorial.map(id => {
      const item = page.units[id];
      const link = node('a', 'ohm-case ohm-context-link');
      link.href = item.href;
      link.dataset.unit = id;
      link.append(node('strong', '', item.title));
      if (item.body && item.body !== item.title) link.append(node('span', '', item.body));
      if (item.topic && item.href.startsWith('/app/')) {
        Object.assign(link.dataset, {ozEnter:'regular-fold', canonical:item.topic, ozNoStar:''});
      }
      if (!item.appHref || item.href === item.appHref) return link;
      const row = node('div', 'ohm-context-row');
      const enter = node('a', 'ohm-context-enter', '↗');
      enter.href = item.appHref;
      enter.setAttribute('aria-label', label('enter') + ' · ' + item.title);
      Object.assign(enter.dataset, {ozEnter:'regular-fold', canonical:item.topic, ozNoStar:''});
      row.append(link, enter);
      return row;
    }));
  }
  function stepPossibility(delta) {
    const id = deck[index].id;
    rightTake=(rightTake+delta+page.expressions[id].length)%page.expressions[id].length;renderRight();saveSnapshot();
    $('status').textContent = $('scene-title').textContent;
  }
  on($('scenario-previous'), 'click', () => stepPossibility(-1));
  on($('scenario-next'), 'click', () => stepPossibility(1));
  on($('previous'),'click',()=>select(index-1,true,-1));on($('next'),'click',()=>select(index+1));
  on($('pause'),'click',()=>{paused=!paused;userPauseChoice=paused;sync();schedule();saveSnapshot();});
  function setMode(next, save = true) {
    if (!canChangeMode) return;
    if(next===mode)return;
    mode=next;home.dataset.mode=mode;
    if (save) { try { localStorage.setItem(MODE_KEY, mode); } catch {} }
    $('regular').hidden=mode!=='regular';$('hardcore').hidden=mode!=='hardcore';
    $('regular-button').setAttribute('aria-pressed',String(mode==='regular'));
    $('hardcore-button').setAttribute('aria-pressed',String(mode==='hardcore'));
    if(regularGallery)regularGallery.hidden=mode==='hardcore';
    if(skip)skip.href=mode==='hardcore'?'#home-hardcore':'#main';
    refreshHardcore();
    schedule();saveSnapshot();
  }
  on($('regular-button'),'click',()=>setMode('regular'));on($('hardcore-button'),'click',()=>setMode('hardcore'));
  for(const link of home.querySelectorAll('[data-home-discover]'))on(link,'click',()=>{
    paused=true;userPauseChoice=true;sync();schedule();saveSnapshot();
    home.querySelector('#editorial-content')?.focus({preventScroll:true});
  });
  on(globalThis, 'storage', event => {
    if (!continuous && event.key === MODE_KEY) setMode(preferredMode(), false);
  });
  on(doc,'visibilitychange',()=>{schedule();refreshHardcore();saveSnapshot();});
  on(motion,'change',()=>{
    paused=motion.matches||userPauseChoice===true;
    tickerPaused=motion.matches||tickerPauseChoice===true;
    sync();schedule();saveSnapshot();
  });
  on(globalThis,'resize',()=>{
    clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
      if(!signal.aborted){centerChip();}
    },120);
  });
  // Observe the complete scene, not only its upper half on tall mobile layouts.
  const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;schedule();saveSnapshot();
  },{threshold:0});observer.observe($('regular'));
  signal.addEventListener('abort',()=>{
    clearClocks();clearTimeout(resizeTimer);clearTimeout(arrivalTimer);
    observer.disconnect();delete home.dataset.homeMounted;
  },{once:true});
  mountCreativeTiles(home,master,signal,motion,ui,()=>saveSnapshot());
  function snapshot(){return {kind:'fold',id:deck[index].id,sloganTake,rightTake,paused,mode,hardcore:hardcore.read(),identityLockUntil:identityLockUntil>Date.now()?identityLockUntil:0};}
  function restore(state){if(state?.kind!=='fold'||!sceneById.has(state.id))return false;identityLockUntil=Math.min(Date.now()+TICKER_IDENTITY_LOCK_MS,Math.max(0,Number(state.identityLockUntil)||0));paused=Boolean(state.paused)||motion.matches;userPauseChoice=paused;render(sceneById.get(state.id),false,1,state);hardcore.restore(state.hardcore);setMode(state.mode||'regular',false);refreshHardcore();sync();clearClocks();schedule();return true;}
  function fresh(){identityLockUntil=0;paused=motion.matches;userPauseChoice=null;laneController.reset();render(deck.length>1?(index+1+randomInt(deck.length-1))%deck.length:0);sync();schedule();}
  function surface(isWeb){suspended=!isWeb;clearClocks();schedule();refreshHardcore();}
  saveSnapshot=registerSnapshot(snapshotRoot,signal,snapshot,restore,fresh,surface);
  if (continuous) {
    // Both authored folds remain mounted. Their clocks and pause choices are
    // independent; the reading position selects only the shared PNB target.
    $('regular').hidden=false;
    hardcoreHost.hidden=false;
    if(regularGallery)regularGallery.hidden=false;
    home.dataset.mode='regular';
    foldFlow=attachFoldFlow({root:home,easy:$('regular'),expert:hardcoreHost,signal,
      onChange(){refreshHardcore();saveSnapshot();},
      onApproach(){void hardcore.prewarm().catch(()=>{});},
    });
  }
  const requested=targetURL.hash.match(/^#expression=([a-z0-9-]+)$/)?.[1];
  if(!restore(restoration)){if(requested&&sceneById.has(requested)){index=sceneById.get(requested);paused=true;userPauseChoice=true;}render(index,false);if(!continuous)setMode(preferredMode(),false);}
  if(stage){
    if(!continuous&&mode==='hardcore')await waitForStage(hardcore.prewarm(),signal);
    else if(!await waitForStage(preload(deck[index]),signal))throw Error('Opening artwork unavailable');
    if(!home.isConnected)throw Error('Staged page disconnected');
    if(continuous)stage.defer(()=>({finalize(){foldFlow?.refresh?.();refreshHardcore();schedule();}}),{reversible:true});
  }
  if(continuous)refreshHardcore();
  home.dataset.homeMounted='true';home.dataset.oz088Ready='true';sync();schedule();saveSnapshot();

}
// A shared editorial surface for any creative family. Static cards remain links without JS.
function mountCreativeTiles(home,master,signal,motion,ui,saveSnapshot=()=>{}){
  const cards=[...home.querySelectorAll('[data-creative-tile]')];
  if(!cards.length)return;
  const scenes=new Map(master.scenes.map(s=>[s.id,s]));
  let paused=motion.matches,userPauseChoice=null,position=randomInt(10000),timer=0;
  const button=home.querySelector('[data-creative-tile-pause]');
  for(const card of cards){const scene=scenes.get(card.dataset.creativeTile),text=card.querySelector('[data-creative-tile-line]');if(scene&&text)text.textContent=scene.left.slogans[randomInt(scene.left.slogans.length)];}
  const sync=()=>{if(button){button.textContent=paused?ui.tilePlay:ui.tilePause;button.setAttribute('aria-pressed',String(paused));}};
  const schedule=()=>{clearTimeout(timer);if(!paused&&webVisible(home)&&!signal.aborted)timer=setTimeout(()=>{
    position++;
    for(const card of cards){if(card.matches(':hover,:focus-within'))continue;const scene=scenes.get(card.dataset.creativeTile),text=card.querySelector('[data-creative-tile-line]');if(scene&&text)text.textContent=scene.left.slogans[position%scene.left.slogans.length];}
    schedule();
  },1800);};
  button?.addEventListener('click',()=>{paused=!paused;userPauseChoice=paused;sync();schedule();saveSnapshot();},{signal});
  motion.addEventListener('change',()=>{paused=motion.matches||userPauseChoice===true;sync();schedule();},{signal});
  globalThis.document.addEventListener('visibilitychange',schedule,{signal});
  signal.addEventListener('abort',()=>clearTimeout(timer),{once:true});sync();schedule();
}

/* OZ resource 106 */
