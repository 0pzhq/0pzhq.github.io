import {paintRide} from './ride.mjs';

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

export default function mount({document:scope, signal}) {
  const cover = scope.querySelector('.ex-cover');
  if (!cover || cover.dataset.exReady) return;
  cover.dataset.exReady = 'true';
  const doc = cover.ownerDocument, view = doc.defaultView;
  const fields = JSON.parse(cover.querySelector('.ex-data').textContent);
  const ticker = cover.querySelector('.ex-ticker'), button = cover.querySelector('.ex-motion-toggle');
  const canvas = cover.querySelector('.ex-ride'), ctx = canvas.getContext('2d');
  const media = view.matchMedia('(prefers-reduced-motion: reduce)');
  const rail = conveyor(ticker);
  let paused = false, hover = false, touched = false, copyHover = false, pointer = false;
  let inView = true, previous = 0, lastDraw = 0, runTime = 0, raf = 0, width = 0, height = 0;
  const lists = Object.entries({slogans:29,interpretations:37,thoughts:23}).map(([key,seconds]) => {
    const node = cover.querySelector('[data-ex-text="'+key+'"]');
    const deck = shuffled(fields[key]);
    if (!(key==='slogans' && cover.dataset.expression==='yolo')) node.textContent=deck.pop();
    return {key,node,deck,elapsed:0,period:seconds*1000};
  });
  function paint(seconds) {
    if (!ctx || width < 1 || height < 1) return;
    ctx.clearRect(0,0,width,height);
    paintRide(ctx,fields.recipe,width,height,seconds,.9);
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = Math.round(box.width); height = Math.round(box.height);
    const scale = Math.min(view.devicePixelRatio || 1,1.5);
    if (width && height) {
      canvas.width = Math.round(width*scale); canvas.height = Math.round(height*scale);
      ctx?.setTransform(scale,0,0,scale,0,0);
      paint(runTime/1000);
    }
    rail.fill();
  }
  function rotate(delta) {
    if (copyHover || pointer || cover.matches(':focus-within') || !view.getSelection()?.isCollapsed) return;
    for (const entry of lists) {
      entry.elapsed += delta;
      if (entry.elapsed < entry.period) continue;
      entry.elapsed = 0;
      if (!entry.deck.length) {
        entry.deck=shuffled(fields[entry.key]);
        const tail=entry.deck.length-1;
        if(entry.deck[tail]===entry.node.textContent && tail>0) [entry.deck[0],entry.deck[tail]]=[entry.deck[tail],entry.deck[0]];
      }
      entry.node.textContent = entry.deck.pop();
    }
  }
  function moving() {
    return cover.isConnected && !doc.hidden && inView && !media.matches && !paused && !signal?.aborted;
  }
  function schedule() {
    if (!raf && moving()) raf=view.requestAnimationFrame(tick);
  }
  function tick(time) {
    raf=0;
    if (!moving()) {previous=0;return;}
    if(!previous) previous=time;
    const delta=time-previous;
    if(delta >= 32){
      previous=time;
      const step=Math.min(delta,100);
      runTime+=step;
      if(!hover && !touched && !ticker.matches(':focus-within')) rail.advance(step);
      rotate(step);
      if(time-lastDraw>=62){paint(runTime/1000);lastDraw=time;}
    }
    schedule();
  }
  function restart() {
    if (raf) view.cancelAnimationFrame(raf);
    raf=0; previous=0;
    rail.mode(!media.matches);
    button.hidden=media.matches;
    if(media.matches) paint(0);
    schedule();
  }
  function listen(target,type,listener,options={}) {
    target.addEventListener(type,listener,{...options,signal});
  }
  listen(button,'click',()=>{
    paused=!paused;
    button.setAttribute('aria-pressed',String(paused));
    button.setAttribute('aria-label',paused?'Resume motion and text rotation':'Pause motion and text rotation');
    button.firstElementChild.textContent=paused?'▷':'Ⅱ';
    restart();
  });
  listen(ticker,'pointerenter',e=>{if(e.pointerType!=='touch')hover=true;});
  listen(ticker,'pointerleave',()=>{hover=false;});
  listen(ticker,'pointerdown',()=>{touched=true;});
  listen(view,'pointerup',()=>{touched=false;pointer=false;});
  listen(view,'pointercancel',()=>{touched=false;pointer=false;});
  listen(cover,'pointerdown',()=>{pointer=true;});
  for(const node of cover.querySelectorAll('.ex-reading,.ex-lettering')){
    listen(node,'pointerenter',e=>{if(e.pointerType!=='touch')copyHover=true;});
    listen(node,'pointerleave',()=>{copyHover=false;});
  }
  // Keyboard visitors get the complete, stationary shelf with native scrolling.
  const frame=ticker.querySelector('.ex-ticker-window');
  listen(frame,'focusin',e=>{
    if(!media.matches && e.target.matches(':focus-visible') && ticker.hasAttribute('data-animated')) rail.mode(false);
  });
  listen(frame,'focusout',e=>{
    if(!media.matches && !frame.contains(e.relatedTarget)) queueMicrotask(()=>{if(!signal?.aborted && !frame.contains(doc.activeElement))rail.mode(true);});
  });
  listen(doc,'visibilitychange',restart);
  listen(media,'change',restart);
  const visibility=new IntersectionObserver(entries=>{inView=entries.some(e=>e.isIntersecting);restart();});
  visibility.observe(cover);
  const size=new ResizeObserver(resize);size.observe(canvas);size.observe(frame);
  signal?.addEventListener('abort',()=>{
    view.cancelAnimationFrame(raf);visibility.disconnect();size.disconnect();
    delete cover.dataset.exReady;
  },{once:true});
  restart();
  resize();
}

/* OZ resource 067 */
