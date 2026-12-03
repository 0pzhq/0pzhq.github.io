import {createLanes,initialSnapshot,registerSnapshot,webVisible,randomInt} from "../home-master-001/creative088.mjs";
import {paintRide} from '../expression067/ride.mjs';
import {stageFor} from '../../oz-031/oz-pnb-stage.mjs';
import {composeDetail} from '../discovery106/detail.mjs';
import {measureVariants} from '../discovery106/spatial.mjs';

function shuffled(values) {
  const deck = [...values];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i],deck[j]] = [deck[j],deck[i]];
  }
  return deck;
}

// Groups enter from the right. Retiring their measured width keeps the next
// group at the same screen coordinate. Only the visible run and buffer exist.
function conveyor(nav) {
  const belt = nav.querySelector('.ex-ticker-track');
  const frame = nav.querySelector('.ex-ticker-window');
  const original = Array.from(belt.querySelectorAll('a'));
  const document = nav.ownerDocument;
  let deck = [], position = 0, active = false, travelSinceFill = 0;
  let previous = new Set();
  function add() {
    const count = 2 + Math.floor(Math.random() * 5);
    const group = document.createElement('div');
    group.className = 'ex-ticker-group';
    const chosen = new Set();
    for (let n = 0; n < count; n++) {
      if (!deck.length) {
        deck = shuffled(original);
        deck.sort((a,b) => Number(previous.has(b) || chosen.has(b)) - Number(previous.has(a) || chosen.has(a)));
      }
      const item = deck.pop();
      group.append(item.cloneNode(true));
      chosen.add(item);
    }
    previous = chosen;
    belt.append(group);
  }
  function fill() {
    const width = frame.clientWidth;
    for (let n = 0; n < 12 && (belt.children.length < 2 || belt.offsetWidth + position < width + 140); n++) add();
  }
  function mode(moving) {
    if (moving === active) return;
    active = moving;
    const focusId = document.activeElement?.closest('.ex-chip')?.dataset.art;
    position = 0;
    travelSinceFill = 0;
    belt.style.transform = '';
    nav.toggleAttribute('data-animated', moving);
    belt.replaceChildren();
    frame.scrollLeft = 0;
    if (moving) {
      deck = [];
      previous = new Set();
      fill();
    } else {
      const group = document.createElement('div');
      group.className = 'ex-ticker-group';
      group.append(...original);
      belt.append(group);
    }
    if (focusId) {
      const target = belt.querySelector('[data-art="'+CSS.escape(focusId)+'"]');
      target?.focus({preventScroll:true});
      if(target && !moving) frame.scrollLeft = Math.max(0,target.offsetLeft - frame.clientWidth/3);
    }
  }
  function advance(delta) {
    if (!active) return;
    const first = belt.firstElementChild;
    if (!first || !first.offsetWidth) return;
    const distance = delta * .04;
    position -= distance;
    travelSinceFill += distance;
    if (position <= -first.offsetWidth) {
      position += first.offsetWidth;
      first.remove();
    }
    if (travelSinceFill >= 80 || belt.children.length < 2) {
      travelSinceFill = 0;
      fill();
    }
    belt.style.transform = 'translate3d('+position.toFixed(2)+'px,0,0)';
  }
  return {mode,advance,fill:()=>{if(active)fill();}};
}

/** Native host adapter. The same DOM/resources work without any OZ globals. */
export default async function mount({document:scope, signal} = {}) {
  const cover = scope?.querySelector('.ex-scene');
  if (!cover || cover.dataset.exReady) return;
  cover.dataset.exReady = 'true';
  const root=cover.closest('.ex-viewport-page');
  const doc = cover.ownerDocument, view = doc.defaultView;
  const fields = JSON.parse(cover.querySelector('.ex-data').textContent);
  const ticker = cover.querySelector('.ex-ticker');
  const button = cover.querySelector('.ex-motion-toggle');
  const refresh = cover.querySelector('.ex-refresh');
  const canvas = cover.querySelector('.ex-ride'), ctx = canvas?.getContext('2d');
  const media = view.matchMedia('(prefers-reduced-motion: reduce)');
  const timers=new Set();
  let saveSnapshot=()=>{},suspended=false;
  const restoration=initialSnapshot(root);
  const code=({"il-he":"he","global-ru":"ru","jp-ja":"ja","global-zh-hans":"zh","kr-ko":"ko","global-es":"es","br-pt":"pt","in-hi":"hi"})[fields.edition]||fields.edition;
  const path='/assets/home-master-001/'+code+'.json';
  const response=await fetch(globalThis.ozShipping?.url('web',path)||path,{signal,credentials:'same-origin'});
  if(!response.ok)throw Error('Creative catalog unavailable');
  const master=await response.json();if(signal?.aborted||!cover.isConnected)return;
  const lanes=createLanes(cover,master,{signal,active:()=>fields.id,enabled:()=>!suspended});
  cover.querySelector('.ex-refresh')?.after(button);button.classList.add('oz088-detail-pause');ticker.hidden=true;
  const rail={mode(){},advance(){},fill(){}};
  let paused=false, hover=false, touched=false, pointer=false, inView=true;
  let previous=0, lastDraw=0, runTime=0, raf=0, resizeFrame=0, width=0, height=0, lastMeasure="", openingKey="", takes=0;
  const encounter = cover.nextElementSibling;
  const composition=composeDetail(cover,encounter,{signal});
  const groups = composition?[cover]:[cover, encounter].filter(Boolean);
  const visibleGroups = new Set([cover]);
  const interval=key=>['slogans','interpretations','thoughts','echo'].includes(key)?1000:2000;
  const lists = groups.flatMap(group => [...group.querySelectorAll('[data-ex-text]')].map(node => {
    const key = node.dataset.exText;
    return {key, period:interval(key), elapsed:0, hover:false, node, group,
      source:key==='echo'?'thoughts':key, deck:[]};
  }));
  function listen(target,type,listener,options={}) {
    target?.addEventListener(type,listener,{...options,signal});
  }
  function later(fn,ms) {
    const id=view.setTimeout(()=>{timers.delete(id);if(cover.isConnected && !signal?.aborted)fn();},ms);
    timers.add(id);
  }
  const fixedText = new Set([...cover.querySelectorAll('.ex-name,.ex-origin,.ex-headline,.ex-definition')].map(n=>n.textContent.trim()));
  function next(entry) {
    if(!entry.deck.length)entry.deck=shuffled(fields[entry.source]);
    const visible = new Set([...fixedText,cover.querySelector('.oz106-demo-echo')?.textContent.trim(), ...lists.flatMap(e=>[e.node.textContent.trim(), e.pendingValue])]);
    let i=entry.deck.findIndex(t=>!visible.has(t));
    if(i<0){entry.deck=shuffled(fields[entry.source]);i=entry.deck.findIndex(t=>!visible.has(t));}
    return entry.deck.splice(Math.max(0,i),1)[0] || entry.node.textContent;
  }
  function replace(entry,manual=false) {
    const value=next(entry);
    entry.elapsed=0;entry.period=interval(entry.key);
    entry.node.textContent=value;entry.pendingValue=null;entry.node.classList.remove('ex-changing');saveSnapshot();
  }

  function measureCopy() {
    // Reserve the actual tallest variant at this width. Reading never jumps on rotation.
    for(const entry of lists)measureVariants(entry.node,fields[entry.source],{reserve:true});
  }
  function paint(seconds) {
    if(!ctx || !width || !height)return;
    ctx.clearRect(0,0,width,height);
    paintRide(ctx,fields.recipe,width,height,seconds,.9);
  }
  function fitOpening(protect=false) {
    const page=cover.closest('.ex-viewport-page');
    if(!page)return;
    // The host retains the mast outside the route canvas. Resolve the live mast
    // on each fit; a staged route's temporary header is never layout authority.
    const header=doc.querySelector('body > [data-oz-pnb]') || page.querySelector('header.oz-mast');
    const crumb=header?.querySelector('.ex-breadcrumb');
    const identity=cover.querySelector('.ex-identity'),slot=cover.querySelector('.ex-identity-slot');
    if(!identity||!slot||!header||!slot.clientWidth)return;
    const style=view.getComputedStyle(cover),color=style.getPropertyValue('--ex-ink').trim(),paper=style.getPropertyValue('--ex-paper').trim();
    if(color){page.style.setProperty('--ex-breadcrumb-ink',color);page.style.setProperty('--ex-cont-ink',color);}
    if(paper){page.style.setProperty('--ex-header-shadow',paper);page.style.setProperty('--ex-cont-paper',paper);}
    const sceneTop=cover.getBoundingClientRect().top+view.scrollY;
    const safe=Math.ceil(Math.max(header.getBoundingClientRect().bottom,crumb?.getBoundingClientRect().bottom||0)-sceneTop+16);
    page.style.setProperty('--ex-header-safe',Math.max(66,safe)+'px');
    const mobile=view.innerWidth<=760;
    const viewportKey=view.innerWidth+'x'+view.innerHeight;
    if(viewportKey!==openingKey){openingKey=viewportKey;slot.style.removeProperty('--oz106-art-min');}
    identity.style.setProperty('--ex-fit-scale','1');
    identity.style.setProperty('--ex-fit-x','0px');identity.style.setProperty('--ex-fit-y','0px');
    const bounds=slot.getBoundingClientRect();
    // Title, emoji and both caption lines share a single rotation. Fit their actual
    // painted rectangles, including the reserved longest slogan, into their slot.
    const pad=mobile?7:12,name=identity.querySelector('.ex-name');
    const geometry=()=>{
      const rects=[...identity.querySelectorAll('.ex-name,.ex-name > span,.ex-scene-emoji,.ex-origin,.ex-slogan')].map(n=>n.getBoundingClientRect());
      const left=Math.min(...rects.map(r=>r.left))-bounds.left,right=Math.max(...rects.map(r=>r.right))-bounds.left;
      const top=Math.min(...rects.map(r=>r.top))-bounds.top,bottom=Math.max(...rects.map(r=>r.bottom))-bounds.top;
      const w=Math.max(1,right-left),h=Math.max(1,bottom-top);
      return {left,top,w,h,scale:Math.min(1,Math.max(1,bounds.width-2*pad)/w,mobile?1:Math.max(1,bounds.height-2*pad)/h)};
    };
    // Long, multi-line lettering yields space before its captions do. Preserve
    // each creative face and angle while keeping the supporting copy readable.
    name.style.removeProperty('font-size');
    let box=geometry(),captionSize=Infinity;
    if(composition){
      captionSize=Math.min(...[...identity.querySelectorAll('.ex-origin,.ex-slogan')].map(n=>parseFloat(view.getComputedStyle(n).fontSize)));
      const protectedScale=Math.min(1,Math.max(.88,15/captionSize));
      if(box.scale<protectedScale){
        let high=parseFloat(view.getComputedStyle(name).fontSize),low=Math.min(26,high);
        name.style.setProperty('font-size',low+'px','important');
        let smallest=geometry();
        // After protecting the title's territory, a single enlarged translated
        // phrase may still squeeze its captions. Its painted font sets the floor.
        if(smallest.scale*captionSize<14&&slot.style.getPropertyValue('--oz106-art-min')){
          const sole=name.children.length===1?name.firstElementChild:null;
          const multiplier=sole?parseFloat(view.getComputedStyle(sole).fontSize)/low:1;
          low=Math.min(26/Math.max(1,multiplier),high);
          name.style.setProperty('font-size',low+'px','important');
          smallest=geometry();
        }
        const achievable=Math.min(protectedScale,smallest.scale);
        for(let i=0;i<8;i++){
          const size=(low+high)/2;
          name.style.setProperty('font-size',size+'px','important');
          if(geometry().scale>=achievable-.00001)low=size;else high=size;
        }
        name.style.setProperty('font-size',low.toFixed(2)+'px','important');
        box=geometry();
      }
    }
    const {left,top,h,scale}=box;
    // When a long translation would crush the complete lockup, protect its
    // territory and let the existing density fitter give supporting text room.
    // This fallback stays stable until the viewport changes.
    if(protect&&composition&&!mobile&&view.innerHeight>560&&captionSize*scale<14&&
       !slot.style.getPropertyValue('--oz106-art-min')){
      slot.style.setProperty('--oz106-art-min','270px');lastMeasure='';queueResize();
    }
    const used=h*scale;
    if(mobile){const height=Math.ceil(used+2*pad);if(slot.style.getPropertyValue('--ex-identity-height')!==height+'px')slot.style.setProperty('--ex-identity-height',height+'px');}
    const dx=pad-left*scale;
    const dy=(mobile?pad:Math.max(pad,(bounds.height-used)/2))-top*scale;
    identity.style.setProperty('--ex-fit-scale',String(scale));
    identity.style.setProperty('--ex-fit-x',dx.toFixed(2)+'px');identity.style.setProperty('--ex-fit-y',dy.toFixed(2)+'px');
  }
  function resize() {
    // Shadow staging is for readiness only. Its inherited styles and header are
    // not the visible viewport; do not carry its measurements into the canvas.
    if(!cover.isConnected || stageFor(cover) || cover.closest('[hidden]'))return;
    const box=canvas.getBoundingClientRect();
    width=Math.round(box.width);height=Math.round(box.height);
    const scale=Math.min(view.devicePixelRatio||1,1.5);
    if(width && height){
      const pxWidth=Math.round(width*scale),pxHeight=Math.round(height*scale);
      if(canvas.width!==pxWidth || canvas.height!==pxHeight){
        canvas.width=pxWidth;canvas.height=pxHeight;
        ctx?.setTransform(scale,0,0,scale,0,0);
      }
      paint(runTime/1000);
    }
    rail.fill();
    fitOpening();
    const measureKey=cover.clientWidth+'x'+view.innerHeight+'x'+root.style.getPropertyValue('--ex-header-safe');
    if(measureKey!==lastMeasure){lastMeasure=measureKey;composition?.fit(fields,lists,true);measureCopy();}
    fitOpening(true);
  }
  function rotate(delta) {
    if(pointer || !view.getSelection()?.isCollapsed)return;
    for(const entry of lists){
      if(!visibleGroups.has(entry.group) || entry.node.closest("details:not([open])"))continue;
      entry.elapsed+=delta;
      if(entry.elapsed>=entry.period)replace(entry);
    }
  }
  function moving(){return !suspended && webVisible(cover) && inView && !media.matches && !paused && !signal?.aborted;}
  function schedule(){if(!raf && moving())raf=view.requestAnimationFrame(tick);}
  function tick(time){
    raf=0;
    if(!moving()){previous=0;return;}
    if(!previous)previous=time;
    const delta=time-previous;
    if(delta>=32){
      previous=time;
      const step=Math.min(delta,100);runTime+=step;
      if(visibleGroups.has(cover) && !hover && !touched && !ticker.matches(':focus-within'))rail.advance(step);
      // Copy follows elapsed viewing time even when drawing is throttled.
      // Visual travel stays bounded so a delayed frame cannot jump the ticker.
      rotate(delta);
      if(visibleGroups.has(cover) && time-lastDraw>=62){paint(runTime/1000);lastDraw=time;}
    }
    schedule();
  }
  function restart(){
    if(raf)view.cancelAnimationFrame(raf);
    raf=0;previous=0;
    rail.mode(!media.matches);
    button.hidden=false;
    cover.toggleAttribute('data-ex-paused',paused||media.matches||doc.hidden||!inView);
    if(!moving()){
      timers.forEach(id=>view.clearTimeout(id));timers.clear();
      for(const entry of lists){entry.generation=(entry.generation||0)+1;entry.pendingValue=null;entry.node.classList.remove('ex-changing');}
    }
    if(media.matches)paint(0);
    schedule();
  }
  listen(button,'click',()=>{
    paused=!paused;
    button.setAttribute('aria-pressed',String(paused));
    button.setAttribute('aria-label',paused?fields.controls.resume:fields.controls.pause);
    button.firstElementChild.textContent=paused?'▷':'Ⅱ';
    restart();saveSnapshot();
  });
  refresh.hidden=false;
  // The website supplies its native micro-demo adapter. Other hosts get the
  // same local behavior here, without importing any website or client state.
  if(!view.OZTraining){
    for(const demo of root.querySelectorAll('.ex-demo')){
      const choices=[...demo.querySelectorAll('[data-oz33-option]')];
      const output=demo.querySelector('[data-oz33-explanation]');
      const choose=selected=>{choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===selected)));output.textContent=selected.dataset.explanation;};
      choices.forEach((choice,i)=>{
        listen(choice,'click',()=>choose(choice));
        listen(choice,'keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();
          const n=event.key==='Home'?0:event.key==='End'?choices.length-1:(i+(event.key==='ArrowLeft'?-1:1)+choices.length)%choices.length;
          choices[n].focus();choose(choices[n]);
        });
      });
    }
  }
  listen(refresh,'click',()=>{
    for(const entry of lists)replace(entry,true);
    const status=cover.querySelector('.ex-refresh-status');
    status.textContent=fields.controls.another+' '+(++takes)+'. '+lists.find(e=>e.key==='interpretations').node.textContent;
  });
  listen(ticker,'pointerenter',e=>{if(e.pointerType!=='touch')hover=true;});
  listen(ticker,'pointerleave',()=>{hover=false;});
  listen(ticker,'pointerdown',()=>{touched=true;});
  listen(view,'pointerup',()=>{touched=false;pointer=false;});
  listen(view,'pointercancel',()=>{touched=false;pointer=false;});
  listen(cover,'pointerdown',()=>{pointer=true;});
  for(const entry of lists){
    listen(entry.node,'pointerenter',e=>{if(e.pointerType!=='touch')entry.hover=true;});
    listen(entry.node,'pointerleave',()=>{entry.hover=false;});
  }
  listen(doc,'visibilitychange',restart);listen(media,'change',restart);
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)visibleGroups.add(entry.target);
      else visibleGroups.delete(entry.target);
    }
    inView=visibleGroups.size>0;
    restart();
  });
  groups.forEach(group=>visibility.observe(group));
  function queueResize() {
    if(resizeFrame || signal?.aborted || !cover.isConnected)return;
    resizeFrame=view.requestAnimationFrame(()=>{resizeFrame=0;resize();});
  }
  // Defer sizing writes beyond the ResizeObserver delivery cycle. In particular,
  // late typeface metrics can change the intrinsic height of the title's own slot.
  const size=new ResizeObserver(queueResize);
  size.observe(canvas);size.observe(cover.querySelector('.ex-identity-slot'));
  let measuredHeader=null;
  function committedGeometry() {
    if(stageFor(cover) || signal?.aborted || !cover.isConnected)return;
    const header=doc.querySelector('body > [data-oz-pnb]') || root.querySelector('header.oz-mast');
    if(header!==measuredHeader){
      if(measuredHeader)size.unobserve(measuredHeader);
      measuredHeader=header;if(header)size.observe(header);
    }
    lastMeasure='';queueResize();
  }
  function bindLaneFrame(frame) {
    if(signal?.aborted)return;
    listen(frame,'focusin',e=>{if(!media.matches && e.target.matches(':focus-visible') && ticker.hasAttribute('data-animated'))rail.mode(false);});
    listen(frame,'focusout',e=>{
      if(!media.matches && !frame.contains(e.relatedTarget))queueMicrotask(()=>{if(!signal?.aborted && !frame.contains(doc.activeElement))rail.mode(true);});
    });
    size.observe(frame);
  }
  if(lanes.onRoot)lanes.onRoot(bindLaneFrame);else bindLaneFrame(lanes.root);
  listen(view,'resize',queueResize);
  // Emitted by direct, ticker and history navigation after the visible canvas
  // and persistent mast have been committed. The frame follows scroll restore.
  listen(view,'oz:website-position',committedGeometry);
  if(view.visualViewport)listen(view.visualViewport,'resize',queueResize);
  doc.fonts?.ready.then(()=>{if(!signal?.aborted && cover.isConnected){lastMeasure="";queueResize();}});
  signal?.addEventListener('abort',()=>{
    view.cancelAnimationFrame(raf);view.cancelAnimationFrame(resizeFrame);timers.forEach(id=>view.clearTimeout(id));
    visibility.disconnect();size.disconnect();delete cover.dataset.exReady;
  },{once:true});
  function snapshot(){return {kind:'detail',id:fields.id,paused,texts:lists.map(e=>e.node.textContent)};}
  function syncPause(){button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',paused?fields.controls.resume:fields.controls.pause);button.firstElementChild.textContent=paused?'▷':'Ⅱ';}
  function restore(state){if(state?.kind!=='detail'||state.id!==fields.id||state.texts?.length!==lists.length)return false;paused=Boolean(state.paused);for(let i=0;i<lists.length;i++){const e=lists[i];if(fields[e.source].includes(state.texts[i]))e.node.textContent=state.texts[i];e.elapsed=0;e.deck=shuffled(fields[e.source]);}syncPause();restart();return true;}
  function fresh(){paused=false;for(const e of lists){e.deck=[];replace(e,true);e.elapsed=randomInt(Math.max(1,e.period/3));}lanes.reset();syncPause();restart();}
  function surface(isWeb){suspended=!isWeb;restart();}
  saveSnapshot=registerSnapshot(root,signal,snapshot,restore,fresh,surface);
  if(!restore(restoration))fresh();
  cover.dataset.oz088Ready='true';restart();committedGeometry();resize();saveSnapshot();
}

/* OZ resource 106 */
