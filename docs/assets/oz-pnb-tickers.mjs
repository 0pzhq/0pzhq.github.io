import {bindPersistentLanes} from './home-master-001/creative088.mjs';
let observer=null;
function theme(mast,page){
  const visible=element=>element&&!element.closest('[hidden]');
  const intro=page.querySelector('[data-oz-intro]'),hard=page.querySelector('[data-oz-hardcore]'),spread=page.querySelector('[data-home="spread"]'),detail=page.querySelector('.ex-scene');
  const flow=page.matches?.('[data-oz-fold-flow]')?page:page.querySelector('[data-oz-fold-flow]');
  const expressive=visible(intro)?intro:visible(hard)&&(!flow||flow.dataset.ozFoldActive==='expert')?hard:null;
  const creative=expressive||(visible(spread)?spread:visible(detail)?detail:null),style=creative&&getComputedStyle(creative);
  const vars=expressive?['--paper','--intro-ink','--accent']:['--ex-paper','--ex-ink','--ex-accent'];
  for(const [i,name]of ['--pnb-paper','--pnb-ink','--pnb-accent'].entries()){
    const value=style?.getPropertyValue(vars[i]).trim()||'';
    if(mast.style.getPropertyValue(name)!==value)mast.style.setProperty(name,value);
  }
}
export function attachPnbTickers(shell,language){
  if(!shell)return;const mast=globalThis.document.querySelector('body > [data-oz-pnb]')||shell.querySelector('[data-oz-pnb]'),host=mast?.querySelector('[data-oz-pnb-tickers]');
  observer?.disconnect();observer=null;
  if(mast&&host){
    let queued=false;const refresh=()=>{if(!queued){queued=true;queueMicrotask(()=>{queued=false;if(shell.isConnected&&mast.isConnected)theme(mast,shell);});}};
    observer=new MutationObserver(refresh);observer.observe(shell,{childList:true,subtree:true,attributes:true,attributeFilter:['data-mode','data-oz-fold-active','data-skin','style','hidden']});refresh();
    void bindPersistentLanes(host,language).catch(error=>{if(host.isConnected)console.warn('OZ navigation tickers unavailable',error);});
  }
}

/* OZ resource 103 */
