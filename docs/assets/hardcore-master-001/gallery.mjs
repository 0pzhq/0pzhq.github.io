// Preserve the independent Mood/Intention gallery and the authored Expert
// experience. Qualified pages concatenate them; legacy pages keep their mode.
import {createLanes, initialSnapshot, registerSnapshot, webVisible} from '../home-master-001/creative088.mjs';
import {attachHardcore} from './host.mjs';
import {stageFor,waitForStage} from '../../oz-031/oz-pnb-stage.mjs';
import {attachFoldFlow} from '../fold-flow-103.mjs';

const MODE_KEY = 'oz.website.fold.mode';
const mounts = new WeakMap();

export default async function mountGallery({document: scoped, signal}) {
  const page = scoped.querySelector('.oz-hardcore-gallery');
  if (!page || signal.aborted || mounts.get(page) === signal) return;
  mounts.set(page, signal);

  const hard = page.querySelector('[data-oz-hardcore]');
  const regular = page.querySelector('main#main');
  const continuous = page.dataset.ozFoldFlow === 'easy-expert-content';
  const easy = page.querySelector('.ex-gallery');
  const stage = stageFor(page);
  const mast=page.querySelector('[data-oz-pnb]') || (!stageFor(page) ? page.ownerDocument.querySelector('body > [data-oz-pnb]') : null);
  const regularButton = page.querySelector('[data-home="regular-button"]') || mast?.querySelector('[data-home="regular-button"]');
  const hardcoreButton = page.querySelector('[data-home="hardcore-button"]') || mast?.querySelector('[data-home="hardcore-button"]');
  const skip = page.querySelector('.skip-link');
  const currentDoc = page.ownerDocument;
  const getMode = () => {
    try { return localStorage.getItem(MODE_KEY) === 'hardcore' ? 'hardcore' : 'regular'; }
    catch { return 'regular'; }
  };
  let mode = 'regular', suspended = false, lanes, foldFlow, tickerHost;
  let save = () => {};
  const route = page.dataset.ozHardcoreRoute || page.dataset.oz32Page;
  const snapshotRoot = route === page.dataset.oz32Page ? page : {
    dataset: {oz32Page: route},
    get isConnected() { return page.isConnected; },
    closest: selector => page.closest(selector),
  };
  const restoration = initialSnapshot(snapshotRoot);
  // Register the PNB lease while a staged route is still writable. Expert's
  // renderer and scenarios can then load lazily without stealing a later route.
  let creativeMaster;
  if (continuous) {
    const path=hard.dataset.hardcoreMaster || '/assets/home-master-001/en.json';
    const response=await fetch(globalThis.ozShipping?.url('web',path) || path,{signal,credentials:'same-origin'});
    if(!response.ok)throw Error('Gallery creative resources are unavailable');
    creativeMaster=await response.json();
    if(signal.aborted || !page.isConnected)return;
  }
  const runtime = attachHardcore(hard, {
    signal, master:creativeMaster,
    onReady(master, host) {
      if (!host) throw new Error('Missing Hardcore ticker host');
      tickerHost=host;
      if(!continuous)lanes=bindLanes(host,master);
      refresh();
    },
    onChange() {
      if(active())lanes?.highlight(runtime.activeIdentity());
      save();
    },
  });
  function bindLanes(host,master) {
    return createLanes(host,master,{
      signal,
      active:()=>runtime.activeIdentity(),
      enabled:()=>active(),
      canSelect:id=>runtime.canSelectIdentity(id),
      prepareSelect:()=>runtime.prewarm(),
      select:id=>runtime.selectIdentity(id),
    });
  }
  function active() { return (continuous ? Boolean(foldFlow?.isExpertActive()) : mode==='hardcore') && !suspended && webVisible(hard); }
  function refresh() {
    const playing=active();
    runtime.setActive(playing);
    if(continuous && lanes){
      const host=playing && tickerHost ? tickerHost : easy;
      if(!lanes.persistent && lanes.root.parentElement!==host)host.append(lanes.root);
      lanes.highlight(playing ? runtime.activeIdentity() : null);
    }
  }
  function setMode(next, persist = true) {
    if(continuous){refresh();save();return;}
    mode = next === 'hardcore' ? 'hardcore' : 'regular';
    page.dataset.mode = mode;
    regular.hidden = mode === 'hardcore';
    hard.hidden = mode !== 'hardcore';
    regularButton.setAttribute('aria-pressed', String(mode === 'regular'));
    hardcoreButton.setAttribute('aria-pressed', String(mode === 'hardcore'));
    if (skip) skip.href = mode === 'hardcore' ? '#home-hardcore' : '#main';
    if (persist) {
      try { localStorage.setItem(MODE_KEY, mode); } catch {}
    }
    refresh();
    save();
  }
  function restore(state) {
    if (state?.kind !== 'hardcore-gallery') return false;
    runtime.restore(state.hardcore);
    setMode(state.mode, false);
    return true;
  }
  save = registerSnapshot(snapshotRoot, signal, () => ({kind:'hardcore-gallery', mode, hardcore:runtime.read()}),
    restore, () => setMode(continuous ? 'regular' : getMode(), false), isWeb => {
      suspended = !isWeb;
      refresh();
    });
  if(continuous){
    page.dataset.mode='regular';
    regular.hidden=false;
    hard.hidden=false;
    lanes=bindLanes(easy,creativeMaster);
    foldFlow=attachFoldFlow({root:page,easy,expert:hard,signal,
      onChange(){refresh();save();},
      onApproach(){void runtime.prewarm().catch(()=>{});},
    });
  }else{
    regularButton.addEventListener('click', () => setMode('regular'), {signal});
    hardcoreButton.addEventListener('click', () => setMode('hardcore'), {signal});
  }
  skip?.addEventListener('click', () => {
    if (!continuous && mode === 'hardcore') hard.focus({preventScroll:true});
  }, {signal});
  currentDoc.addEventListener('visibilitychange', refresh, {signal});
  globalThis.addEventListener('storage', event => {
    if (!continuous && event.key === MODE_KEY) setMode(getMode(), false);
  }, {signal});
  if (!restore(restoration)) setMode(continuous ? 'regular' : getMode(), false);
  if(stage){
    if(!continuous && mode==='hardcore')await waitForStage(runtime.prewarm(),signal);
    stage.defer(()=>({finalize(){foldFlow?.refresh?.();refresh();}}),{reversible:true});
  }
}

/* OZ resource 103 */
