export default function({document,window,addEventListener,requestAnimationFrame,ResizeObserver,setTimeout}){
// A small website-native Persona anatomy fragment, not an app screen.
(()=>{
 const personas=[{name:'Persona 1',mark:'1',color:'#cce8d9',topic:'Build an AI Agent',peer:'A collaborator'},{name:'Persona 2',mark:'2',color:'#d4c9f6',topic:'Play Chess',peer:'A chess partner'},{name:'Persona 3',mark:'3',color:'#f5bfaa',topic:'Make a Track Together',peer:'A fellow musician'}];
 const linked=t=>{const h=window.OZLabelDestinations?.[t.toLowerCase()];return h?`<a class="oz-title-link" href="${h}" data-topic-id="${window.OZSite.topic(t) ?? ''}" data-scenario-id="${h}" data-scenario-placement="persona-example" data-scenario-select>${t} <span class="title-arrow" aria-hidden="true">↗</span></a>`:t;};
 const markup=(selected=0,context='')=>{const p=personas[selected]||personas[0];return `<div class="demo-personas" data-demo-personas><div class="dp-caption">Three contexts, one participant</div><div class="dp-roster" role="group" aria-label="Choose an example Persona">${personas.map((x,i)=>`<button type="button" class="dp-persona" data-persona-index="${i}" aria-pressed="${i===selected}" style="--pc:${x.color}"><span class="dp-sigil">${x.mark}</span><span><strong>${x.name}</strong><small>${x.topic}</small></span><i class="dp-dot" aria-label="Active example"></i></button>`).join('')}</div><div class="dp-view" aria-live="polite"><span class="dp-caption">Selected context</span><strong>${p.name} · ${linked(p.topic)}</strong><small>${p.peer}</small></div><small class="dp-foot">Switching does not deactivate the other Personas. Local example only.</small></div>`;};
 window.OZDemo={persona:markup};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-persona-index]');if(!b)return;const root=b.closest('[data-demo-personas]');if(!root)return;const n=Number(b.dataset.personaIndex);if(!personas[n])return;const next=document.createElement('div');next.innerHTML=window.OZSite.markup(markup(n));const actual=next.firstElementChild;root.replaceWith(actual);actual.querySelector(`[data-persona-index="${n}"]`)?.focus({preventScroll:true});});
 document.addEventListener('click',e=>{const btn=e.target.closest('[data-view]');if(!btn)return;const scope=btn.closest('[data-demo-switch]');if(!scope)return;const target=btn.dataset.view;for(const b of scope.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===target));for(const panel of scope.querySelectorAll('[data-view-panel]'))panel.hidden=panel.dataset.viewPanel!==target;});
 for(const mount of document.querySelectorAll('[data-persona-mount]'))mount.innerHTML=window.OZSite.markup(markup());
})();

}

/* OZ resource 060 */
