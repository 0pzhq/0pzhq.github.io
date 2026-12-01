export default function({document,window,addEventListener,requestAnimationFrame,ResizeObserver,setTimeout}){
(()=>{
 const fold=document.querySelector('[data-subject-fold]');if(!fold)return;
 const panel=fold.querySelector('.fold-panel'),body=fold.querySelector('[data-fold-body]'),leader=fold.querySelector('.fold-connector path');
 const buttons=[...fold.querySelectorAll('[data-fold-point]')];let anchor=null;
 const clamp=(v,a,b)=>Math.min(Math.max(v,a),Math.max(a,b));
 function place(){
  if(!anchor||panel.hidden)return;
  const f=fold.getBoundingClientRect(),a=anchor.getBoundingClientRect(),w=fold.clientWidth,h=fold.clientHeight,pad=13,gap=14;
  const viewportTop=Math.max(pad,-f.top+pad),viewportBottom=Math.min(h-pad,innerHeight-f.top-pad);
  const avail=viewportBottom-viewportTop;
  if(avail<160){close(false);return;}
  panel.style.width=Math.min(w<761?370:445,w-pad*2)+'px';panel.style.maxHeight=Math.min(620,avail)+'px';
  const pw=panel.offsetWidth,ax=a.left-f.left,ay=a.top-f.top,aw=a.width,ah=a.height;
  const left=ax-gap-pad,right=w-ax-aw-gap-pad;
  let x,y,side;
  if(w>=761&&(left>=pw||right>=pw)){
   side=right>=pw?'right':'left';x=side==='right'?ax+aw+gap:ax-gap-pw;y=clamp(ay-10,viewportTop,viewportBottom-panel.offsetHeight);
  }else{
   const below=viewportBottom-ay-ah-gap,above=ay-gap-viewportTop;side=below>=above?'below':'above';
   const space=Math.max(below,above);
   if(space>=180&&(!body.querySelector('[data-practice]')||space>=480)){panel.style.maxHeight=Math.min(620,space)+'px';y=side==='below'?ay+ah+gap:ay-gap-panel.offsetHeight;}
   else{y=clamp(ay+(side==='below'?ah+gap:-panel.offsetHeight-gap),viewportTop,viewportBottom-panel.offsetHeight);}
   x=clamp(ax,pad,w-pw-pad);
  }
  x=clamp(x,pad,w-pw-pad);y=clamp(y,viewportTop,viewportBottom-panel.offsetHeight);panel.style.left=x+'px';panel.style.top=y+'px';
  const ph=panel.offsetHeight;let sx,sy,ex,ey;
  if(side==='right'||side==='left'){sx=side==='right'?ax+aw:ax;sy=ay+ah*.4;ex=side==='right'?x:x+pw;ey=clamp(sy,y+10,y+ph-10)}
  else{sx=ax+8;sy=side==='below'?ay+ah:ay;ex=clamp(sx,x+10,x+pw-10);ey=side==='below'?y:y+ph;}
  leader.setAttribute('d',`M${sx} ${sy} L${ex} ${ey}`);
 }
 function close(restore=true){if(!anchor)return;const old=anchor;anchor=null;old.setAttribute('aria-expanded','false');panel.hidden=true;body.replaceChildren();fold.classList.remove('has-fold-panel');leader.setAttribute('d','');if(restore)old.focus({preventScroll:true});}
 function open(btn){if(anchor===btn){close();return;}if(anchor)anchor.setAttribute('aria-expanded','false');anchor=btn;anchor.setAttribute('aria-expanded','true');const t=fold.querySelector(`template[data-fold-template="${btn.dataset.foldPoint}"]`);if(!t){close();return;}
  panel.style.setProperty('--panel-accent',getComputedStyle(btn).getPropertyValue('--accent').trim());panel.querySelector('[data-fold-kicker]').textContent=t.dataset.question;const heading=panel.querySelector('#fold-panel-title'),headingLink=document.createElement('a');headingLink.className='oz-title-link';if(t.dataset.href)headingLink.href=t.dataset.href;else headingLink.setAttribute('aria-disabled','true');headingLink.textContent=t.dataset.title+' ↗';heading.append(headingLink);heading.replaceChildren(headingLink);const action=panel.querySelector('[data-fold-link]');if(t.dataset.href){action.href=t.dataset.href;action.removeAttribute('aria-disabled');}else{action.removeAttribute('href');action.setAttribute('aria-disabled','true');}body.replaceChildren(t.content.cloneNode(true));for(const m of body.querySelectorAll('[data-persona-mount]'))m.innerHTML=window.OZSite.markup(window.OZDemo.persona());window.OZTraining?.mount(body);body.scrollTop=0;panel.hidden=false;fold.classList.add('has-fold-panel');const link=panel.querySelector('[data-fold-link]');if(btn.dataset.scenarioId){link.dataset.scenarioId=btn.dataset.scenarioId;link.dataset.scenarioPlacement='floater';link.setAttribute('data-scenario-select','');}else{delete link.dataset.scenarioId;delete link.dataset.scenarioPlacement;link.removeAttribute('data-scenario-select');}window.OZAnalytics?.floater(`fold/${btn.dataset.foldPoint}`,btn);place();panel.querySelector('.fold-close').focus({preventScroll:true});
 }
 buttons.forEach(b=>b.addEventListener('click',()=>open(b)));panel.addEventListener('click',e=>{const link=e.target.closest('a[href]');if(link?.getAttribute('href')?.startsWith('#'))close(false)});panel.querySelector('.fold-close').addEventListener('click',()=>close());panel.querySelector('[data-fold-done]').addEventListener('click',()=>close());document.addEventListener('pointerdown',e=>{if(anchor&&!panel.contains(e.target)&&!e.target.closest('[data-fold-point]'))close(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&anchor){e.preventDefault();close()}});
 // This is a deliberately fictional demo: range controls one local set, the two views share it.
 function geoUpdate(demo){const n=Number(demo.querySelector('[data-geo-range]').value);const words={4:'Widest',5:'Wider',6:'Nearest'};demo.querySelector('[data-geo-label]').textContent=window.OZSite.text('{n} · {range}',{n,range:window.OZSite.text(words[n])});demo.querySelector('[data-geo-coverage]').dataset.geoCoverage=String(n);for(const el of demo.querySelectorAll('[data-geo-level]'))el.hidden=Number(el.dataset.geoLevel)<n;const count=[...demo.querySelectorAll('[data-geo-list] [data-geo-level]')].filter(el=>!el.hidden).length;demo.querySelector('[data-geo-count]').textContent=window.OZSite.text('{count} example Spots',{count});}
 body.addEventListener('input',e=>{if(e.target.matches('[data-geo-range]'))geoUpdate(e.target.closest('[data-geo-demo]'))});body.addEventListener('click',e=>{const b=e.target.closest('[data-geo-view]');if(!b)return;const d=b.closest('[data-geo-demo]');for(const x of d.querySelectorAll('[data-geo-view]'))x.setAttribute('aria-pressed',String(x===b));d.querySelector('[data-geo-map]').hidden=b.dataset.geoView!=='radar';d.querySelector('[data-geo-list]').hidden=b.dataset.geoView!=='list';geoUpdate(d);place();});
 let scheduled=false;function queue(){if(scheduled||!anchor)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;place()})}addEventListener('resize',queue);addEventListener('scroll',queue,{passive:true});new ResizeObserver(queue).observe(fold);new ResizeObserver(queue).observe(body);
})();

}

/* OZ resource 060 */
