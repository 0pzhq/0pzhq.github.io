/* OZ-WEB-106: stable, content-weighted power territories.
   Geometry allocates space; it never clips text or changes reading order. */
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const area=poly=>Math.abs(poly.reduce((sum,p,i)=>{const q=poly[(i+1)%poly.length];return sum+p[0]*q[1]-q[0]*p[1];},0))/2;

function halfPlane(poly,a,b,c){
  const out=[];
  for(let i=0;i<poly.length;i++){
    const p=poly[i],q=poly[(i+1)%poly.length];
    const dp=a*p[0]+b*p[1]-c,dq=a*q[0]+b*q[1]-c;
    if(dp<=1e-8)out.push(p);
    if((dp<=0)!==(dq<=0)){
      const t=dp/(dp-dq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
    }
  }
  return out;
}

/** Clipped, additively weighted Voronoi cells (power distance). */
export function powerCells(seeds,width=1,height=1){
  return seeds.map((p,i)=>{
    let poly=[[0,0],[width,0],[width,height],[0,height]];
    for(let j=0;j<seeds.length&&poly.length;j++){
      if(i===j)continue;
      const q=seeds[j];
      poly=halfPlane(poly,2*(q.x-p.x),2*(q.y-p.y),q.x*q.x+q.y*q.y-p.x*p.x-p.y*p.y+(p.weight||0)-(q.weight||0));
    }
    return poly;
  });
}

/** Demands are measured content areas, normally including every authored variant.
    The square-root ratio dampens exceptional translations. A fixed family seed
    arrangement and bounded weights keep each identity stable during rotation. */
export function allocateTerritories({width=1,height=1,leftDemand=1,rightDemand=1,family='moods'}={}){
  const left=Math.sqrt(Math.max(1,leftDemand)),right=Math.sqrt(Math.max(1,rightDemand));
  const target=clamp(left/(left+right),.43,.57);
  const dy=family==='roles'?.035:family==='intentions'?-.025:.025;
  const seeds=[{x:.25,y:.5-dy,weight:0},{x:.75,y:.5+dy,weight:0}];
  let low=-.4,high=.4,polys;
  for(let n=0;n<24;n++){
    seeds[0].weight=(low+high)/2;
    polys=powerCells(seeds);
    if(area(polys[0])<target)low=seeds[0].weight;else high=seeds[0].weight;
  }
  const seamY=y=>clamp((seeds[1].x**2+seeds[1].y**2-seeds[0].x**2-seeds[0].y**2+seeds[0].weight-2*(seeds[1].y-seeds[0].y)*y)/(2*(seeds[1].x-seeds[0].x)),.35,.65);
  return {split:seamY(.5),top:seamY(0),bottom:seamY(1),target,
    left:polys[0].map(([x,y])=>[x*width,y*height]),right:polys[1].map(([x,y])=>[x*width,y*height]),seeds};
}

// A node sees only a handful of widths/type scales during allocation. Cache
// those measured envelopes, and invalidate them when the font set changes.
const variantMeasurements=new WeakMap(),fontEpochs=new WeakMap();
const textGeometry=[
  'font-family','font-size','font-weight','font-style','font-stretch','font-variant',
  'font-kerning','font-feature-settings','font-variation-settings','font-optical-sizing',
  'font-size-adjust','font-synthesis','line-height','letter-spacing','word-spacing',
  'text-transform','text-indent','text-align','text-align-last','text-rendering',
  'text-wrap-mode','text-wrap-style','white-space','word-break','overflow-wrap',
  'line-break','hyphens','tab-size','direction','writing-mode','text-orientation',
  'box-sizing','padding-top','padding-right','padding-bottom','padding-left',
  'border-top-width','border-right-width','border-bottom-width','border-left-width',
  'border-top-style','border-right-style','border-bottom-style','border-left-style',
  'min-width','max-width','display'
];
function fontEpoch(doc){
  let state=fontEpochs.get(doc);
  if(!state){
    state={epoch:0};fontEpochs.set(doc,state);
    doc.fonts?.addEventListener('loadingdone',()=>{state.epoch++;});
    doc.fonts?.addEventListener('loadingerror',()=>{state.epoch++;});
  }
  return state.epoch+':'+(doc.fonts?.status||'loaded');
}

/** Measure all variants in the actual typeface, line breaks and available width.
    Batched probes share one layout read, rather than reflowing the page for each
    rotating sentence. Frozen text metrics preserve positional selector rules. */
export function measureVariants(node,values,{reserve=false}={}){
  const width=node?.clientWidth;
  if(!width)return 0;
  const doc=node.ownerDocument,view=doc.defaultView;
  const variants=values?.length?values:[node.textContent];
  const style=view.getComputedStyle(node);
  const key=JSON.stringify([width,fontEpoch(doc),textGeometry.map(p=>style.getPropertyValue(p)),variants]);
  let cache=variantMeasurements.get(node);
  if(!cache){cache=new Map();variantMeasurements.set(node,cache);}
  if(cache.has(key)){
    const max=cache.get(key);if(reserve)node.style.minHeight=max+'px';return max;
  }
  const probe=node.cloneNode(false);
  probe.removeAttribute('id');probe.removeAttribute('data-ex-text');
  probe.setAttribute('aria-hidden','true');
  probe.style.cssText='position:absolute!important;visibility:hidden!important;pointer-events:none!important;inset:0 auto auto 0!important;min-height:0!important;max-height:none!important;height:auto!important;margin:0!important;transform:none!important;contain:layout style!important;width:'+width+'px!important;';
  node.parentElement.append(probe);
  // Read the single original probe's cascade, including :last-child styling,
  // before appending siblings. Every variant gets that same geometry.
  const measuredStyle=view.getComputedStyle(probe);
  const frozen=textGeometry.map(p=>[p,measuredStyle.getPropertyValue(p)]);
  const inFlowPseudo=['::before','::after'].some(p=>{
    const css=view.getComputedStyle(probe,p);
    return !['none','normal',''].includes(css.content)&&!['absolute','fixed'].includes(css.position);
  });
  let max=0;
  if(inFlowPseudo){
    // Rare generated text can depend on a positional selector. Keep the exact
    // single-probe semantics there; the bounded cache still removes repeats.
    for(const value of variants){probe.textContent=value;max=Math.max(max,probe.offsetHeight);}
    probe.remove();
  }else{
    for(const [property,value] of frozen)if(value)probe.style.setProperty(property,value,'important');
    probe.remove();
    const fragment=doc.createDocumentFragment(),probes=[];
    for(const value of variants){
      const item=probe.cloneNode(false);item.textContent=value;probes.push(item);fragment.append(item);
    }
    node.parentElement.append(fragment);
    for(const item of probes)max=Math.max(max,item.offsetHeight);
    for(const item of probes)item.remove();
  }
  max=Math.ceil(max);
  if(cache.size>=8)cache.delete(cache.keys().next().value);
  cache.set(key,max);
  if(reserve)node.style.minHeight=max+'px';
  return max;
}

/* OZ resource 106 */
