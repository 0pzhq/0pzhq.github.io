/* OZ-PNB-CANVAS-001. The host owns routes, history and analytics. */
export function installPnbMoment({root,prepare,commit,failed=console.warn}) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let serial=0,active=null,hold=0,release=0,focused=null;
  const emit=(name,run)=>dispatchEvent(new CustomEvent('oz:pnb-transition-'+name,{detail:{id:run.id,target:run.target,trigger:run.trigger}}));
  function clearFocus(){clearTimeout(hold);clearTimeout(release);hold=release=0;if(focused){focused.deck.classList.remove('oz-pnb-focus-active','oz-pnb-focus-dimmed');focused.chip.classList.remove('oz-pnb-focus-picked');focused=null;}}
  function focus(chip){clearFocus();const deck=chip?.closest('.oz088-lanes');if(deck){focused={deck,chip};deck.classList.add('oz-pnb-focus-active','oz-pnb-focus-dimmed');chip.classList.add('oz-pnb-focus-picked');}}
  function unfocus(run){if(active!==run)return;focused?.deck.classList.remove('oz-pnb-focus-dimmed');focused?.chip.classList.remove('oz-pnb-focus-picked');release=setTimeout(()=>{if(active===run){clearFocus();active=null;}},motion.matches?0:200);emit('release',run);}
  function restoreBackground(run){for(const restore of (run.backgroundRestores||[]).reverse())restore();run.backgroundRestores=[];}
  function paper(canvas){
    const flow=canvas.querySelector('[data-oz-fold-flow]');
    const scene=flow
      ? (flow.dataset.ozFoldActive==='expert'?flow.querySelector('[data-oz-hardcore]'):
          flow.querySelector('[data-home="spread"], .ex-scene')||flow.querySelector('[data-oz-fold-easy]'))
      : canvas.querySelector('[data-oz-intro], [data-oz-hardcore]:not([hidden]), [data-home="spread"], .ex-scene');
    const style=getComputedStyle(scene||canvas.firstElementChild||canvas);
    return style.getPropertyValue('--ex-paper').trim()||style.getPropertyValue('--paper').trim()||style.backgroundColor||getComputedStyle(document.body).backgroundColor;
  }
  function backdrop(run,canvas,color){const prior=canvas.style.getPropertyValue('background-color');canvas.style.backgroundColor=color;(run.backgroundRestores??=[]).push(()=>{if(prior)canvas.style.backgroundColor=prior;else canvas.style.removeProperty('background-color');});}
  function cancel(){const run=active;active=null;if(run){run.controller.abort();run.animation?.cancel();run.prepared?.dispose?.();run.canvas?.style.removeProperty('opacity');run.canvas?.classList.remove('oz-pnb-transition-canvas');restoreBackground(run);emit('cancel',run);}clearFocus();}
  async function fade(run,canvas,from,to,ms){
    run.canvas=canvas;canvas.classList.add('oz-pnb-transition-canvas');canvas.style.opacity=String(to);
    if(motion.matches)return;
    const animation=canvas.animate([{opacity:from},{opacity:to}],{duration:ms,easing:to?'ease-out':'ease-in',fill:'both'});run.animation=animation;
    const abort=()=>animation.cancel();run.controller.signal.addEventListener('abort',abort,{once:true});
    try{await animation.finished;}finally{run.controller.signal.removeEventListener('abort',abort);animation.cancel();if(run.animation===animation)run.animation=null;}
  }
  async function navigate(target,trigger,options={}) {
    cancel();const run={id:++serial,target:String(target),trigger,controller:new AbortController()};active=run;
    const signal=run.controller.signal,live=()=>active===run&&!signal.aborted;
    focus(trigger);emit('start',run);
    let readinessTimer;
    try{
      const loading=Promise.resolve(prepare(target,{...options,signal,live}));
      loading.then(value=>{if(!live())value?.dispose?.();},()=>{});
      run.prepared=await Promise.race([loading,new Promise((_,reject)=>{readinessTimer=setTimeout(()=>reject(Error('PNB destination preparation timed out')),15000);})]);
      clearTimeout(readinessTimer);if(!live()){run.prepared?.dispose?.();return false;}
      const outgoing=root(),oldPaper=paper(outgoing);backdrop(run,outgoing,oldPaper);await fade(run,outgoing,1,0,120);if(!live())return false;
      const incoming=await commit(target,run.prepared,{...options,signal,live});if(!live())return false;
      if(!incoming)throw Error('PNB destination did not commit');
      run.prepared=null;
      backdrop(run,incoming,paper(incoming));backdrop(run,document.body,oldPaper);
      await fade(run,incoming,0,1,180);if(!live())return false;
      incoming.style.removeProperty('opacity');incoming.classList.remove('oz-pnb-transition-canvas');restoreBackground(run);
      emit('arrive',run);
      hold=setTimeout(()=>{hold=0;unfocus(run);},motion.matches?0:600);
      return true;
    }catch(error){
      if(live()){cancel();failed(error);}
      return false;
    }finally{clearTimeout(readinessTimer);}
  }
  return {navigate,cancel,get currentId(){return active?.id??null;},cancelIf(id){if(active?.id===id)cancel();}};
}

// Shadow staging isolates destination styles while preserving real geometry and
// connected DOM for existing route initializers. It is never a second document.
export async function createPnbSurface(route,{signal,resource=x=>x}) {
  const host=document.createElement('div');host.setAttribute('aria-hidden','true');host.inert=true;
  host.style.cssText='position:fixed;left:-200vw;top:0;width:100vw;min-height:100vh;visibility:hidden;pointer-events:none;contain:layout paint;';
  const shadow=host.attachShadow({mode:'open'}),html=document.createElement('html'),body=document.createElement('body'),root=document.createElement('div');
  html.lang=route.tag;html.dir=route.lang==='he'?'rtl':'ltr';root.id='oz-web-root';root.dataset.ozPnbStaging='';
  html.append(body);body.append(root);shadow.append(html);document.body.append(host);
  const dispose=()=>host.remove();signal.addEventListener('abort',dispose,{once:true});
  try{
    await Promise.all([...new Set([...route.css,'/oz-031/portal.css'])].map(path=>new Promise((resolve,reject)=>{
      const link=document.createElement('link');link.rel='stylesheet';link.href=resource(path);
      const abort=()=>{link.remove();reject(new DOMException('Aborted','AbortError'));};
      signal.addEventListener('abort',abort,{once:true});
      link.onload=()=>{signal.removeEventListener('abort',abort);resolve();};
      link.onerror=()=>{signal.removeEventListener('abort',abort);reject(Error('PNB destination stylesheet unavailable: '+path));};
      shadow.prepend(link);
    })));
    if(signal.aborted)throw signal.reason;
    return {host,shadow,html,body,root,dispose};
  }catch(error){dispose();throw error;}
}

export async function preparePnbImages(root,signal) {
  const visible=node=>!node.closest('[hidden]');
  const urls=new Set();
  for(const node of root.querySelectorAll('*'))if(visible(node)){
    for(const match of getComputedStyle(node).backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g))urls.add(match[1]);
  }
  const images=[...root.querySelectorAll('img[src]')].filter(visible);
  for(const url of urls){const image=new Image();image.src=url;images.push(image);}
  // An offscreen staging surface cannot satisfy lazy-loading intersection.
  // Request images eagerly for readiness, then restore their authored loading hint.
  await Promise.all(images.map(image=>{
    const loading=image.getAttribute('loading');image.loading='eager';
    return new Promise((resolve,reject)=>{
    const abort=()=>{cleanup();reject(signal.reason||new DOMException('Aborted','AbortError'));};
    const cleanup=()=>signal.removeEventListener('abort',abort);
    if(signal.aborted)return abort();signal.addEventListener('abort',abort,{once:true});
    image.decode().then(()=>{cleanup();resolve();},error=>{cleanup();reject(error);});
    }).finally(()=>{if(loading===null)image.removeAttribute('loading');else image.setAttribute('loading',loading);});
  }));
}

/* OZ resource 103 */
