import {paintRide} from '../expression067/ride.mjs';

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
export default function mount({document:scope, signal} = {}) {
  const cover = scope?.querySelector('.ex-scene');
  if (!cover || cover.dataset.exReady) return;
  cover.dataset.exReady = 'true';
  const doc = cover.ownerDocument, view = doc.defaultView;
  const fields = JSON.parse(cover.querySelector('.ex-data').textContent);
  const ticker = cover.querySelector('.ex-ticker');
  const button = cover.querySelector('.ex-motion-toggle');
  const refresh = cover.querySelector('.ex-refresh');
  const canvas = cover.querySelector('.ex-ride'), ctx = canvas?.getContext('2d');
  const media = view.matchMedia('(prefers-reduced-motion: reduce)');
  const rail = conveyor(ticker), timers = new Set();
  let paused=false, hover=false, touched=false, pointer=false, inView=true;
  let previous=0, lastDraw=0, runTime=0, raf=0, resizeFrame=0, width=0, height=0, lastMeasure="", takes=0;
  const encounter = cover.nextElementSibling;
  const groups = [cover, encounter].filter(Boolean);
  const visibleGroups = new Set([cover]);
  const interval = () => 3000 + Math.random() * 4000;
  const lists = groups.flatMap(group => [...group.querySelectorAll('[data-ex-text]')].map(node => {
    const key = node.dataset.exText;
    return {key, period:interval(), elapsed:0, hover:false, node, group,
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
    const visible = new Set([...fixedText, ...lists.flatMap(e=>[e.node.textContent.trim(), e.pendingValue])]);
    let i=entry.deck.findIndex(t=>!visible.has(t));
    if(i<0){entry.deck=shuffled(fields[entry.source]);i=entry.deck.findIndex(t=>!visible.has(t));}
    return entry.deck.splice(Math.max(0,i),1)[0] || entry.node.textContent;
  }
  function replace(entry,manual=false) {
    const value=next(entry);
    const generation=(entry.generation||0)+1;entry.generation=generation;
    entry.pendingValue=value;
    entry.elapsed=0;
    entry.period=interval();
    if(media.matches || paused || manual){entry.node.textContent=value;entry.pendingValue=null;entry.node.classList.remove('ex-changing');return;}
    entry.node.classList.add('ex-changing');
    later(()=>{if(entry.generation!==generation)return;entry.node.textContent=value;entry.pendingValue=null;entry.node.classList.remove('ex-changing');},200);
  }
  function measureCopy() {
    // Reserve the actual tallest variant at this width. Reading never jumps on rotation.
    for(const entry of lists){
      if(!entry.node || !entry.node.clientWidth)continue;
      const probe=entry.node.cloneNode(false);
      probe.removeAttribute('data-ex-text');
      probe.setAttribute('aria-hidden','true');
      probe.style.cssText='position:absolute!important;visibility:hidden!important;pointer-events:none!important;min-height:0!important;height:auto!important;max-height:none!important;inset:0 auto auto 0!important;width:'+entry.node.clientWidth+'px!important;margin:0!important;transform:none!important;';
      entry.node.parentElement.append(probe);
      let max=0;
      for(const value of fields[entry.source]){probe.textContent=value;max=Math.max(max,probe.offsetHeight);}
      probe.remove();
      entry.node.style.minHeight=Math.ceil(max)+'px';
    }
  }
  function paint(seconds) {
    if(!ctx || !width || !height)return;
    ctx.clearRect(0,0,width,height);
    paintRide(ctx,fields.recipe,width,height,seconds,.9);
  }
  function fitOpening() {
    const page=cover.closest('.ex-viewport-page');
    if(!page)return;
    const header=page.querySelector('header.oz-mast'),crumb=header?.querySelector('.ex-breadcrumb');
    const identity=cover.querySelector('.ex-identity'),slot=cover.querySelector('.ex-identity-slot');
    if(!identity||!slot||!header||!slot.clientWidth)return;
    const style=view.getComputedStyle(cover),color=style.getPropertyValue('--ex-ink').trim(),paper=style.getPropertyValue('--ex-paper').trim();
    if(color){page.style.setProperty('--ex-breadcrumb-ink',color);page.style.setProperty('--ex-cont-ink',color);}
    if(paper){page.style.setProperty('--ex-header-shadow',paper);page.style.setProperty('--ex-cont-paper',paper);}
    const sceneTop=cover.getBoundingClientRect().top;
    const safe=Math.ceil(Math.max(header.getBoundingClientRect().bottom,crumb?.getBoundingClientRect().bottom||0)-sceneTop+16);
    page.style.setProperty('--ex-header-safe',Math.max(66,safe)+'px');
    const mobile=view.innerWidth<=700;
    identity.style.setProperty('--ex-fit-scale','1');
    identity.style.setProperty('--ex-fit-x','0px');identity.style.setProperty('--ex-fit-y','0px');
    const bounds=slot.getBoundingClientRect();
    // Title, emoji and both caption lines share a single rotation. Fit their actual
    // painted rectangles, including the reserved longest slogan, into their slot.
    const rects=[...identity.querySelectorAll('.ex-name,.ex-name > span,.ex-scene-emoji,.ex-origin,.ex-slogan')].map(n=>n.getBoundingClientRect());
    const left=Math.min(...rects.map(r=>r.left))-bounds.left,right=Math.max(...rects.map(r=>r.right))-bounds.left;
    const top=Math.min(...rects.map(r=>r.top))-bounds.top,bottom=Math.max(...rects.map(r=>r.bottom))-bounds.top;
    const w=Math.max(1,right-left),h=Math.max(1,bottom-top),pad=mobile?7:12;
    const scale=Math.min(1,Math.max(1,bounds.width-2*pad)/w,mobile?1:Math.max(1,bounds.height-2*pad)/h);
    const used=h*scale;
    if(mobile){const height=Math.ceil(used+2*pad);if(slot.style.getPropertyValue('--ex-identity-height')!==height+'px')slot.style.setProperty('--ex-identity-height',height+'px');}
    const dx=pad-left*scale;
    const dy=(mobile?pad:Math.max(pad,(bounds.height-used)/2))-top*scale;
    identity.style.setProperty('--ex-fit-scale',String(scale));
    identity.style.setProperty('--ex-fit-x',dx.toFixed(2)+'px');identity.style.setProperty('--ex-fit-y',dy.toFixed(2)+'px');
  }
  function resize() {
    if(!cover.isConnected)return;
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
    const measureKey=cover.clientWidth+'x'+view.innerHeight;
    if(measureKey!==lastMeasure){lastMeasure=measureKey;measureCopy();}
    fitOpening();
  }
  function rotate(delta) {
    if(pointer || !view.getSelection()?.isCollapsed)return;
    for(const entry of lists){
      if(entry.hover || !visibleGroups.has(entry.group) || entry.node.closest("details:not([open])"))continue;
      entry.elapsed+=delta;
      if(entry.elapsed>=entry.period)replace(entry);
    }
  }
  function moving(){return cover.isConnected && !doc.hidden && inView && !media.matches && !paused && !signal?.aborted;}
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
    button.hidden=media.matches;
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
    restart();
  });
  refresh.hidden=false;
  // The website supplies its native micro-demo adapter. Other hosts get the
  // same local behavior here, without importing any website or client state.
  if(!view.OZTraining){
    for(const demo of cover.querySelectorAll('.ex-demo')){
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
  const frame=ticker.querySelector('.ex-ticker-window');
  listen(frame,'focusin',e=>{if(!media.matches && e.target.matches(':focus-visible') && ticker.hasAttribute('data-animated'))rail.mode(false);});
  listen(frame,'focusout',e=>{
    if(!media.matches && !frame.contains(e.relatedTarget))queueMicrotask(()=>{if(!signal?.aborted && !frame.contains(doc.activeElement))rail.mode(true);});
  });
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
  size.observe(canvas);size.observe(frame);size.observe(cover.querySelector('.ex-identity-slot'));
  listen(view,'resize',queueResize);
  if(view.visualViewport)listen(view.visualViewport,'resize',queueResize);
  doc.fonts?.ready.then(()=>{if(!signal?.aborted && cover.isConnected){lastMeasure="";queueResize();}});
  signal?.addEventListener('abort',()=>{
    view.cancelAnimationFrame(raf);view.cancelAnimationFrame(resizeFrame);timers.forEach(id=>view.clearTimeout(id));
    visibility.disconnect();size.disconnect();delete cover.dataset.exReady;
  },{once:true});
  restart();resize();
}
/* OZ resource 074 */
