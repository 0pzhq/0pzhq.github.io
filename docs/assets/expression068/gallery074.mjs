import {composeGallery} from '../discovery106/gallery.mjs';
/** WEB-072 gallery with independent local-language previews on visible tiles. */
export default function mount({document:scope, signal}) {
  const gallery = scope.querySelector('.ex-gallery');
  if (!gallery || gallery.dataset.exReady) return;
  const doc = gallery.ownerDocument;
  const view = doc.defaultView;
  composeGallery(gallery,{signal});
  const motion = view.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = gallery.querySelector('.ex-gallery-motion');
  const entries = new Map();
  let paused = false;

  function reset(item) {
    view.clearTimeout(item.timer);
    if (!item.visible || item.hover || item.node.matches(':focus-within') ||
        doc.hidden || paused || motion.matches || signal.aborted) return;
    item.timer = view.setTimeout(() => {
      if (!item.deck.length) {
        item.deck = [...item.lines];
        for (let i = item.deck.length-1; i>0; i--) {
          const j = Math.floor(Math.random()*(i+1));
          [item.deck[i],item.deck[j]] = [item.deck[j],item.deck[i]];
        }
      }
      const next = item.deck.findIndex(line => line !== item.caption.textContent);
      if (next >= 0) item.caption.textContent = item.deck.splice(next,1)[0];
      else item.deck.length = 0;
      reset(item);
    }, 3000 + Math.random()*4000);
  }

  const observer = new IntersectionObserver(changes => {
    for (const change of changes) {
      const item = entries.get(change.target);
      item.visible = change.isIntersecting;
      reset(item);
    }
  });
  for (const tile of gallery.querySelectorAll('.ex-tile')) {
    const item = {node:tile,caption:tile.querySelector('.ex-tile-caption'),lines:JSON.parse(tile.dataset.previews),
      deck:[],timer:0,visible:false,hover:false};
    entries.set(tile,item);
    observer.observe(tile);
    tile.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){item.hover=true;reset(item);}}, {signal});
    tile.addEventListener('pointerleave',()=>{item.hover=false;reset(item);}, {signal});
    tile.addEventListener('focusin',()=>reset(item),{signal});
    tile.addEventListener('focusout',()=>queueMicrotask(()=>reset(item)),{signal});
  }
  function sync() {
    toggle.hidden = motion.matches;
    toggle.setAttribute('aria-pressed',String(paused));
    toggle.setAttribute('aria-label',paused ? toggle.dataset.resume : toggle.dataset.pause);
    toggle.title = toggle.getAttribute('aria-label');
    toggle.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
    entries.forEach(reset);
  }
  toggle.addEventListener('click',()=>{paused=!paused;sync();},{signal});
  doc.addEventListener('visibilitychange',sync,{signal});
  motion.addEventListener('change',sync,{signal});
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    entries.forEach(item=>view.clearTimeout(item.timer));
    delete gallery.dataset.exReady;
  },{once:true});
  gallery.dataset.exReady = 'true';
  sync();
}

/* OZ resource 106 */
