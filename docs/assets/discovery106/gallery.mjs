import {measureVariants} from './spatial.mjs';

/** The gallery keeps all authored identities and its existing rotating previews.
    Reserve their longest copy and clear the persistent mast on direct/SPA entry. */
export function composeGallery(gallery,{signal}){
  const doc=gallery.ownerDocument,view=doc.defaultView;
  gallery.dataset.discovery106='gallery';
  let frame=0,lastWidth=0;
  function fit(){
    if(signal.aborted||!gallery.isConnected)return;
    const header=doc.querySelector('body > [data-oz-pnb]')||gallery.closest('.oz32-page')?.querySelector('header.oz-mast');
    const height=Math.max(91,header?.getBoundingClientRect().height||92);
    gallery.style.setProperty('--oz106-gallery-header',height+'px');
    for(const tile of gallery.querySelectorAll('.ex-tile')){
      const caption=tile.querySelector('.ex-tile-caption');
      let values=[];try{values=JSON.parse(tile.dataset.previews);}catch{}
      measureVariants(caption,values,{reserve:true});
    }
  }
  const queue=()=>{view.cancelAnimationFrame(frame);frame=view.requestAnimationFrame(fit);};
  const size=new ResizeObserver(()=>{if(gallery.clientWidth!==lastWidth){lastWidth=gallery.clientWidth;queue();}});size.observe(gallery);
  view.addEventListener('resize',queue,{signal});view.addEventListener('oz:website-position',queue,{signal});
  doc.fonts.ready.then(queue);
  signal.addEventListener('abort',()=>{size.disconnect();view.cancelAnimationFrame(frame);},{once:true});
  queue();
}

/* OZ resource 106 */
