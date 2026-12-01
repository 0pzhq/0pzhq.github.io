/* OZ-040 website-only presentation. Mounted by the original OZ runtime on each route. */
export default function({document:d,window:w,requestAnimationFrame,setTimeout:later}) {
 const root=d.body;
 const active=()=>!root.hidden && globalThis.document.documentElement.dataset.ozSurface==='web';
 const reduce=()=>globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const basket=()=>root.querySelector('.oz-workspace-tools button[aria-label^="Basket"],.oz-workspace-tools button[aria-label^="Saved"]');
 function bump(b){if(!b||reduce()||!active())return;b.classList.remove('oz36-bump');void b.offsetWidth;b.classList.add('oz36-bump');later(()=>b.classList.remove('oz36-bump'),700)}
 d.addEventListener('click',e=>{
  if(!active())return;
  const star=e.target.closest?.('.oz-bookmark');
  if(star){
   root.querySelector('.oz-workspace-tools')?.classList.remove('oz38-tuck');
   const was=star.getAttribute('aria-pressed')==='true',rect=star.getBoundingClientRect();
   if(!was){const mo=new MutationObserver(()=>{if(!star.isConnected||!active()){mo.disconnect();return}if(star.getAttribute('aria-pressed')!=='true')return;mo.disconnect();
    star.classList.add('oz36-burst');later(()=>star.classList.remove('oz36-burst'),1000);
    if(reduce())return;const b=basket();if(!b)return;
    const host=star.closest('.oz32-spark,.oz32-bridge');if(host){host.classList.remove('oz36-flash');void host.offsetWidth;host.classList.add('oz36-flash');later(()=>host.classList.remove('oz36-flash'),1200)}
    const t=b.getBoundingClientRect(),sx=rect.left+rect.width/2,sy=rect.top+rect.height/2,dx=t.left+22-sx,dy=t.top+t.height/2-sy;
    const f=d.createElement('span');f.className='oz36-fly';f.setAttribute('aria-hidden','true');f.textContent='★';f.style.left=sx+'px';f.style.top=sy+'px';root.append(f);
    const a=f.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.45-70}px)) scale(1.6)`,opacity:1,offset:.45},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.45)`,opacity:.2}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)'});a.onfinish=()=>{f.remove();bump(b)};a.oncancel=()=>f.remove();
   });mo.observe(star,{attributes:true,attributeFilter:['aria-pressed']});globalThis.setTimeout(()=>mo.disconnect(),4000)}
  }
  const btn=e.target.closest?.('[data-oz39-k]'),sc=btn?.closest('[data-oz39-scene]');if(!sc)return;const k=btn.getAttribute('data-oz39-k'),v=btn.getAttribute('data-oz39-v');sc.setAttribute('data-s-'+k,v);sc.querySelectorAll('[data-oz39-k="'+k+'"]').forEach(o=>o.setAttribute('aria-pressed',String(o.getAttribute('data-oz39-v')===v)));
 },true);
 d.addEventListener('input',e=>{if(!active())return;const r=e.target;if(r.matches?.('[data-oz39-range]'))r.closest('[data-oz39-scene]')?.style.setProperty('--i',(r.value/100).toFixed(3))});
 function atlas(e){if(!active())return;const card=e.target.closest?.('.oz39-atlas .entrance-card');if(!card||card.classList.contains('oz39-on'))return;card.parentNode.querySelectorAll('.entrance-card.oz39-on').forEach(c=>c.classList.remove('oz39-on'));card.classList.add('oz39-on')}
 d.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')atlas(e)});d.addEventListener('focusin',atlas);
 let lastY=globalThis.scrollY,idle=0;
 w.addEventListener('scroll',()=>{if(!active()||!globalThis.matchMedia('(max-width:700px)').matches)return;const t=root.querySelector('.oz-workspace-tools');if(!t)return;const y=globalThis.scrollY;if(y>lastY+6&&y>120&&!t.contains(globalThis.document.activeElement))t.classList.add('oz38-tuck');else if(y<lastY-6)t.classList.remove('oz38-tuck');lastY=y;clearTimeout(idle);idle=later(()=>t.classList.remove('oz38-tuck'),900)},{passive:true});
}

/* OZ resource 060 */
