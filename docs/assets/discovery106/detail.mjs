import {allocateTerritories,measureVariants} from './spatial.mjs';

/** Native detail composition. Existing nodes, creative data and event handlers
    retain their identities; only their semantic grouping changes. */
export function composeDetail(cover,encounter,{signal}={}){
  if(cover.dataset.discovery==='106')return null;
  const doc=cover.ownerDocument,view=doc.defaultView;
  const layout=cover.querySelector('.ex-layout');
  if(!layout||!encounter?.classList.contains('ex-encounter'))return null;
  const make=(tag,cls)=>{const el=doc.createElement(tag);el.className=cls;return el;};
  const left=make('div','oz106-personal'),right=make('div','oz106-discovery');
  const supporting=make('div','oz106-personal-notes'),controls=make('div','oz106-controls');
  const headline=cover.querySelector('.ex-headline'),identity=cover.querySelector('.ex-identity-slot');
  const definition=cover.querySelector('.ex-definition'),voice=cover.querySelector('.ex-voice');
  const interpretation=cover.querySelector('.ex-description'),situation=cover.querySelector('.ex-situation');
  const demo=cover.querySelector('.ex-demo'),reading=demo?.querySelector('.ex-demo-reading');
  const refresh=cover.querySelector('.ex-refresh'),pause=cover.querySelector('.ex-motion-toggle');
  const status=cover.querySelector('.ex-refresh-status');
  const starter=encounter.querySelector('.ex-starter');
  controls.append(...[refresh,pause,status].filter(Boolean));
  const echo=make('p','ex-demo-reading oz106-demo-echo');
  if(reading)echo.textContent=reading.textContent;
  const demoVariants=[...demo?.querySelectorAll('[data-explanation]')||[]].map(n=>n.dataset.explanation);
  supporting.append(...[voice,reading&&echo,definition].filter(Boolean));
  left.append(...[headline,identity,supporting].filter(Boolean));
  right.append(...[interpretation,situation,encounter,starter,controls].filter(Boolean));
  if(starter)starter.open=true;
  if(demo){
    // The fold carries the current authored example. The complete original
    // demonstrator remains available immediately below it, with its own controls.
    const detail=make('details','oz106-demo-full');
    const summary=make('summary','oz106-demo-summary');
    summary.textContent=demo.getAttribute('aria-label')||demo.querySelector('.ex-demo-label')?.textContent.trim()||'';
    detail.append(summary,demo);cover.after(detail);
    if(reading){
      const echoSelection=new MutationObserver(()=>{echo.textContent=reading.textContent;});
      echoSelection.observe(reading,{childList:true,characterData:true,subtree:true});
      signal?.addEventListener('abort',()=>echoSelection.disconnect(),{once:true});
    }
  }
  layout.replaceChildren(left,right);
  cover.dataset.discovery='106';
  let lastKey='',lastSplit=.48;
  function fit(fields,entries,force=false){
    if(!cover.isConnected||!layout.clientWidth)return;
    const key=[view.innerWidth,view.innerHeight,layout.clientWidth,doc.fonts?.status].join(':');
    if(key===lastKey&&!force)return;
    lastKey=key;
    const mobile=view.innerWidth<=760;
    cover.style.setProperty('--oz106-density','1');
    if(mobile){
      cover.style.removeProperty('--oz106-split');cover.dataset.density='comfortable';
      for(const e of entries)measureVariants(e.node,fields[e.source],{reserve:true});
      if(reading)measureVariants(echo,demoVariants,{reserve:true});
      return;
    }
    const measure=()=>{
      for(const e of entries)measureVariants(e.node,fields[e.source],{reserve:true});
      if(reading)measureVariants(echo,demoVariants,{reserve:true});
      const demand=column=>[...column.children].flatMap(el=>view.getComputedStyle(el).display==='contents'?[...el.children]:[el]).reduce((sum,el)=>{
        if(el===identity){const rects=[...el.querySelectorAll('.ex-name,.ex-origin,.ex-slogan')].map(n=>n.getBoundingClientRect());return sum+Math.max(180,Math.max(...rects.map(r=>r.bottom))-Math.min(...rects.map(r=>r.top)));}
        return sum+el.getBoundingClientRect().height;
      },0);
      return {left:demand(left),right:demand(right)};
    };
    // Start from the last complete composition, then solve from the actual
    // line metrics. Demand includes the identity's protected visual territory.
    cover.style.setProperty('--oz106-split',(lastSplit*100).toFixed(3)+'%');
    const initial=measure();
    const allocation=allocateTerritories({width:layout.clientWidth,height:layout.clientHeight,
      leftDemand:initial.left*left.clientWidth,
      rightDemand:initial.right*right.clientWidth,
      family:cover.dataset.family});
    lastSplit=allocation.split;
    cover.style.setProperty('--oz106-split',(lastSplit*100).toFixed(3)+'%');
    cover.style.setProperty('--oz106-seam-top',(allocation.top*100).toFixed(3)+'%');
    cover.style.setProperty('--oz106-seam-bottom',(allocation.bottom*100).toFixed(3)+'%');
    let used=1;
    for(const density of [1,.94,.88,.82,.76,.70,.64,.58]){
      used=density;cover.style.setProperty('--oz106-density',String(density));
      measure();
      const lr=left.getBoundingClientRect(),rr=right.getBoundingClientRect();
      const bottom=Math.max(...[...left.children,...right.children].filter(e=>view.getComputedStyle(e).display!=='contents').map(e=>e.getBoundingClientRect().bottom));
      if(left.scrollHeight<=lr.height+2&&right.scrollHeight<=rr.height+2&&bottom<=cover.getBoundingClientRect().top+view.innerHeight-12)break;
    }
    cover.dataset.density=used===1?'comfortable':'compact';
    // Never hide overflow. At extreme zoom/very short heights the document
    // grows naturally; readable content wins over a forced one-screen result.
  }
  return {fit,reset(){lastKey='';},left,right};
}

/* OZ resource 106 */
