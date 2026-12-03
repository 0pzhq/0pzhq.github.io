import {runtime as ozRuntime, localStorage, navigator} from "../_host/runtime.mjs";
// OZ-EMERGENCY-FIX-001. HUD is the sole client presentation; no network, catalog or Persona state.
// Filename and preference key intentionally retain their original public identity.
const id = name => document.getElementById(name);
const isHud = () => !!id('device')?.hasAttribute('data-oz-hud');
const preferenceKey = 'oz.client.hud.068';
const rect = node => node?.getBoundingClientRect();
const setHidden = (node, value) => { if (node && node.hidden !== value) node.hidden = value; };
const rendered = node => !!node && !!node.getClientRects().length && rect(node).width > 0 && rect(node).height > 0;
const hasBox = node => !!node && !!node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden' && rect(node).width > 0 && rect(node).height > 0;
const css = (node, name, value) => { if (node?.style.getPropertyValue(name) !== value) node?.style.setProperty(name, value); };
const setAttr = (node, name, value) => { if (node?.getAttribute(name) !== value) node?.setAttribute(name, value); };
const defaultMigrationKey = 'oz.client.hud.default.076';
// Preserve the existing preference keys while migrating every saved Classic
// preference. The layout no longer has a mode switch or a reverse path.
function migratePresentation() {
 try {
  localStorage.setItem(preferenceKey, '1');
  localStorage.setItem(defaultMigrationKey, '1');
 } catch {}
}
let previous = null, retained = null, controller = null, frame = 0;
let scopeKey = '', scopeChoice = 'persona';
const placements = new Map();
const anchoredDialogs = new Map();
const scopeNames = {en:['Persona','Spot','Topic'],he:['פרסונה','ספוט','נושא'],ru:['Персона','Спот','Тема'],es:['Persona','Spot','Tema'],pt:['Persona','Spot','Tópico'],hi:['पर्सोना','स्पॉट','विषय'],ja:['ペルソナ','スポット','トピック'],ko:['페르소나','스팟','주제'],zh:['角色','地点','话题'],de:["Persona","Spot","Thema"],fr:["Persona","Spot","Sujet"],it:["Persona","Spot","Argomento"],pl:["Persona","Spot","Temat"],uk:["Персона","Спот","Тема"],nl:["Persona","Spot","Topic"],el:["Περσόνα","Spot","Θέμα"],cs:["Persona","Spot","Téma"],sv:["Persona","Spot","Ämne"]};
function locale() { return (controller?.locale?.() || 'en').toLowerCase().split(/[-_]/)[0]; }
function edges() {
 const d = id('device'), style = getComputedStyle(d), edge = parseFloat(style.getPropertyValue('--hud-edge')) || 8;
 const safe = side => Math.max(edge, parseFloat(style.getPropertyValue('--hud-safe-' + side)) || 0);
 const viewport = window.visualViewport;
 const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
 const width = Math.min(innerWidth, viewport?.width || innerWidth), height = Math.min(innerHeight, viewport?.height || innerHeight);
 return {left:safe('left'), right:safe('right'), top:safe('top'), bottom:safe('bottom'), viewport:{left,top,right:left+width,bottom:top+height,width,height}};
}
function canSplit(prospectiveHeight, prospectiveWidth) {
 if (!isHud()) return false;
 const content = id('content'), r = rect(content); if (!r) return false;
 // Eligibility uses the prospective split padding, never the current layout's
 // padding: switching grid modes must not change its own eligibility threshold.
 const splitPadding = parseFloat(getComputedStyle(id('device')).getPropertyValue('--hud-split-padding')) || 16;
 const width = (prospectiveWidth ?? r.width) - 2 * splitPadding;
 const height = prospectiveHeight - 2 * splitPadding;
 // Existing panes require 320 + 420 pixels and their 20-pixel gutter.
 return width >= 760 && height >= 220;
}
function isDetail(route) { return route.screen === 'single-peer' || (route.screen === 'chats' && !!route.conversation && route.question === undefined); }
function setSplit(route, owner, fits) {
 const d = id('device'); if (!d) return false;
 const enabled = isHud() && (fits ?? d.hasAttribute('data-oz-hud-split')) && !!owner && (!route.owner || route.owner === owner) && isDetail(route) && retained?.owner === owner;
 const changed = d.hasAttribute('data-oz-hud-split') !== enabled;
 d.toggleAttribute('data-oz-hud-split', enabled);
 if (!enabled && route.screen !== 'peers' && id('peers')) setHidden(id('peers'), true);
 return changed;
}
// Retain only an actual same-Persona peer list, never another page or stale HTML.
export function syncHud068Route(route, owner) {
 if (!id('device')) return;
 const matching = !!owner && (!route.owner || route.owner === owner);
 if (!matching || !isDetail(route)) retained = null;
 else if (previous?.owner === owner && previous.screen === 'peers') retained = {owner};
 else if (previous?.owner !== owner) retained = null;
 if (matching && route.screen === 'single-peer' && history.state?.ozPeerSource?.owner === owner && /^#peers(?:\/|$)/.test(history.state.ozPeerSource.from || '')) retained = {owner};
 previous = {screen:route.screen, owner};
 setSplit(route, owner); queueLayout();
}
export function hud068PeerList(route, owner) {
 return isHud() && !!owner && retained?.owner === owner && (!route.owner || route.owner === owner) && isDetail(route) && !!id('device')?.hasAttribute('data-oz-hud-split');
}
export function hud068ScrollHost() {
 const device = id('device');
 return device?.hasAttribute('data-oz-hud-split') ? id(device.dataset.screen) || id('content') : id('content');
}

// Reparent original controls without cloning. Source markers identify dynamic
// render ownership, so replacement of a source subtree retires its old controls.
function move(node, target, before = null) {
 if (!node || !target || node === target) return;
 let entry = placements.get(node);
 if (!entry) {
  const marker = document.createComment('OZ075 origin ' + (node.id || node.className || node.nodeName));
  node.parentNode?.insertBefore(marker, node);
  entry = {marker}; placements.set(node, entry);
 }
 if (before===node)return;
 if (node.parentNode !== target || (before && node.nextSibling !== before)) {
  const focused=node.contains(document.activeElement)?document.activeElement:null;
  target.insertBefore(node, before);
  if(focused?.isConnected)focused.focus({preventScroll:true});
 }
}
function retireReplacedNodes() {
 for (const [node, entry] of placements) if (!entry.marker.isConnected) {
  // Its original renderer replaced the source subtree; never resurrect old UI.
  node.remove(); placements.delete(node);
 }
}
// Move the original controls, retaining their event handlers and render ownership.
const leaveLabels081={en:'LEAVE',he:'עזיבה',ru:'ВЫЙТИ',es:'SALIR',pt:'SAIR',hi:'छोड़ें',ja:'退出',ko:'나가기',zh:'退出',de:"VERLASSEN",fr:"QUITTER",it:"ESCI",pl:"OPUŚĆ",uk:"ВИЙТИ",nl:"VERLATEN",el:"ΑΠΟΧΩΡΗΣΗ",cs:"OPUSTIT",sv:"LÄMNA"};
function actionRow081(name,parent,before) {
 if(!parent)return null;
 let row=id(name);
 if(!row){row=document.createElement('div');row.id=name;row.className='oz081-primary-actions';parent.insertBefore(row,before??null);}
 setHidden(row,false);return row;
}
function syncPrimaryActions081() {
 const topic=id('topic');
 const topicRow=actionRow081('oz081-topic-actions',topic,topic?.firstChild);
 for(const name of ['v9-enrol-action','topic-unenrol']){const button=id(name);if(button&&button.parentNode!==topicRow&&!button.closest('.hud095-rail'))topicRow.append(button);}
 // Spot primary actions have permanent header positions in the shell.
 for(const name of ['topic-unenrol']) {
  const button=id(name);if(!button)continue;
  let label=button.querySelector('[data-oz081-leave-label]');
  if(!label){label=document.createElement('span');label.dataset.oz081LeaveLabel='';button.append(label);}
  const copy=leaveLabels081[locale()]||leaveLabels081.en;if(label.textContent!==copy)label.textContent=copy;
 }
 const chip=id('topic-enrol-chip'),head=id('v9-enrol-head');
 if(chip&&head&&chip.parentNode!==head)head.append(chip);
 const page=id('topic-editor')?.querySelector('.oz46-enrol'),disconnect=id('topic-disconnect');
 if(page&&disconnect&&disconnect.parentNode!==page&&!disconnect.closest('.hud095-rail'))page.prepend(disconnect);
}
function syncOwnedGroups() {
 if (!isHud()) return;
 retireReplacedNodes();
 syncPrimaryActions081();
 const route = controller?.route?.() || {};
 const topic = id('oz75-topic-expressions') || id('oz47-topic-gamebar')?.querySelector('.oz47-topic-hud');
 if (topic) {
  move(topic, id('oz-hud-gamebar-slot'));
  setHidden(topic, route.screen !== 'topic' || !!id('oz47-topic-gamebar')?.hidden);
 }
 const catalog = id('catalog')?.querySelector('.catalog-tabs') || id('main-submenus')?.querySelector('[data-oz-hud-catalog-tabs]');
 if (catalog) {
  move(catalog, id('main-submenus')); catalog.setAttribute('data-oz-hud-catalog-tabs','');
  setHidden(catalog, route.screen !== 'catalog');
 }
}
function syncScope() {
 const d = id('device'), toggle = id('oz-gamebar-scope'), spot = id('spot-expression-gamebar'), topic = id('oz47-topic-gamebar'), persona = id('gamebar-expressions');
 if (!d || !toggle || !spot || !topic || !persona) return;
 const route = controller?.route?.() || {}, screen = route.screen, owner = controller?.owner?.();
 const topicExpressions = id('oz75-topic-expressions') || topic.querySelector('.oz47-topic-hud');
 const kind = screen === 'spot-detail' && !id('spot-withdraw')?.hidden && !id('spot-gamebar')?.hidden && spot.querySelector('[data-spot-expression]') ? 'spot' : screen === 'topic' && !id('topic-unenrol')?.hidden && !topic.hidden && topicExpressions?.querySelector('[data-oz47-hud]') ? 'topic' : '';
 const nextKey = JSON.stringify([owner,screen,route.id,route.key,location.hash,kind]);
 if (nextKey !== scopeKey) { scopeKey = nextKey; scopeChoice = kind || 'persona'; }
 if (!kind) scopeChoice = 'persona';
 const available = !!kind && !!persona.querySelector('[data-expression]') && !id('persona-gamebar')?.hidden;
 if (!available && kind) scopeChoice = kind;
 setAttr(d, 'data-oz-game-scope', scopeChoice); setAttr(d, 'data-oz-game-context', kind);
 setHidden(toggle, !available);
 const names = scopeNames[locale()] || scopeNames.en;
 const current = names[scopeChoice === 'spot' ? 1 : scopeChoice === 'topic' ? 2 : 0], alternate = names[scopeChoice === 'persona' ? (kind === 'spot' ? 1 : 2) : 0];
 const copy = current + ' ⇄'; if (toggle.textContent !== copy) toggle.textContent = copy;
 setAttr(toggle, 'aria-label', current + ' → ' + alternate); toggle.title = current + ' → ' + alternate;
}
const roleMeasurements100=new WeakMap();
function fitRoles100(){
 for(const row of id('content')?.querySelectorAll('.oz51-role-row')??[]){
  if(!row.closest('#topic-editor,#spot-configure-fields,#spot-draft')||!hasBox(row))continue;
  const buttons=[...row.children].filter(node=>node.matches('button'));
  const width=Math.floor(row.clientWidth);if(width<1||!buttons.length)continue;
  const signature=JSON.stringify([width,buttons.map(b=>[b.textContent,b.getAttribute('aria-pressed')])]);
  if(roleMeasurements100.get(row)===signature)continue;roleMeasurements100.set(row,signature);
  // Measure all actual options once. Restore selected-first ordering already
  // supplied by the role renderer. No labels or selected states are synthesized.
  for(const b of buttons)setHidden(b,false);
  const gap=parseFloat(getComputedStyle(row).columnGap)||0;
  const sizes=buttons.map(b=>{const style=getComputedStyle(b);return Math.ceil(b.getBoundingClientRect().width+(parseFloat(style.marginInlineStart)||0)+(parseFloat(style.marginInlineEnd)||0));});
  let used=0,count=0;
  buttons.forEach((b,i)=>{if(b.getAttribute('aria-pressed')==='true'){used+=sizes[i]+(count?gap:0);count++;}});
  buttons.forEach((b,i)=>{if(b.getAttribute('aria-pressed')==='true')return;const next=used+sizes[i]+(count?gap:0),fits=next<=width;setHidden(b,!fits);if(fits){used=next;count++;}});
 }
}
function queueLayout() {
 if (frame) return;
 frame = requestAnimationFrame(() => {
  frame = 0; syncOwnedGroups(); syncScope();
  if (isHud()) {layout();fitRoles100();}
  positionDialogs();
 });
}
function intrinsicWidths(device, nodes) {
 // CSS temporarily releases size caps. The attribute is removed before paint.
 device.setAttribute('data-oz-hud-measuring','');
 try { return {widths:nodes.map(node => hasBox(node) ? Math.ceil(Math.max(rect(node).width, node.scrollWidth || 0)) : 0), headerGap:parseFloat(getComputedStyle(id('chrome')).columnGap) || 8}; }
 finally { device.removeAttribute('data-oz-hud-measuring'); }
}
function prospectivePeerSubmenu(device, submenu) {
 const menu=id('people-submenu'); if(!menu)return null;
 const display=menu.style.getPropertyValue('display'), priority=menu.style.getPropertyPriority?.('display')||'';
 const measuring=device.hasAttribute('data-oz-hud-measuring');
 try {
  // Measure the existing source group without changing its logical hidden state.
  // Inline !important overrides the shared [hidden] display rule only for this
  // synchronous pass; no cloned controls or temporary hidden-attribute events.
  menu.style.setProperty('display','flex','important');
  device.setAttribute('data-oz-hud-measuring','');
  const natural=Math.ceil(Math.max(rect(submenu).width,submenu.scrollWidth||0,rect(menu).width,menu.scrollWidth||0));
  device.removeAttribute('data-oz-hud-measuring');
  const group=rect(submenu);
  return {natural,width:group.width,height:group.height};
 } finally {
  if(display)menu.style.setProperty('display',display,priority);else menu.style.removeProperty('display');
  if(measuring)device.setAttribute('data-oz-hud-measuring','');else device.removeAttribute('data-oz-hud-measuring');
 }
}
// HUD 2.1: bilateral, route-owned instrument groups. Real nodes retain their
// controls, accessible names, data and handlers. The responsive fallback uses
// the same instances in their original 094 locations, never duplicated UI.
let bilateral = null;
function restore095(node) {
 const entry=placements.get(node);
 if(!node||!entry||!entry.marker.isConnected)return;
 if(node.parentNode!==entry.marker.parentNode||node.previousSibling!==entry.marker)
  entry.marker.after(node);
 entry.marker.remove();placements.delete(node);
}
function initBilateral095(){
 if(bilateral)return bilateral;
 const dock=id('context-dock');if(!dock)return null;
 bilateral={};
 for(const side of ['left','right']){
  const rail=document.createElement('aside');rail.id=`hud095-${side}`;rail.className='hud095-rail';rail.hidden=true;
  // Keep the physical sides invariant, with each original control's own direction.
  dock.append(rail);
  for(const zone of ['top','middle','bottom']){
   const section=document.createElement('div');section.id=`hud095-${side}-${zone}`;section.className=`hud095-zone hud095-${zone}`;
   rail.append(section);bilateral[`${side}-${zone}`]=section;
  }
  bilateral[side]=rail;
 }
 // Keep the LIVE groups within their original delegated-event/translation owner.
 const live=id('live-tabs'),dest=live?.querySelector('.oz-live-destinations');
 if(dest){
  const upper=document.createElement('div'),lower=document.createElement('div');upper.id='hud095-live-views';lower.id='hud095-live-management';
  for(const child of [...dest.children]) (child.id==='spot-create'||child.dataset.spotMode==='my'?lower:upper).append(child);
  dest.append(upper,lower);
 }
 const title=id('live-now-controls')?.querySelector('b');if(title)title.id='hud095-live-title';
 const save=id('topic-save');if(save){const star=document.createElement('span');star.dataset.oz097Star='';star.setAttribute('aria-hidden','true');star.textContent=save.getAttribute('aria-pressed')==='true'?'★':'☆';const label=document.createElement('span');label.dataset.oz097SaveLabel='';label.textContent=save.getAttribute('aria-label')||'Save';save.append(star,label);}
 const people=id('people-submenu');
 for(const [selector,name] of [['.oz-peers-online','hud096-people-online'],['[data-peers-filter]','hud096-people-filter']]){
  const node=people?.querySelector(selector);if(node)node.id=name;
 }
 const health=document.createElement('section');health.id='oz102-pin-health';health.hidden=true;bilateral['right-middle'].append(health);
 const saving=document.createElement('div');saving.id='oz098-saving';saving.hidden=true;saving.setAttribute('role','status');saving.setAttribute('aria-live','polite');saving.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-7h8v7"/></svg><span></span>';bilateral['right-top'].append(saving);
 const join=document.createElement('button');join.id='oz098-join-shortcut';join.type='button';join.hidden=true;join.onclick=()=>{const screen=controller?.route?.()?.screen,button=id(screen==='topic'?'v9-enrol-action':screen==='spot-detail'?'spot-enrol':'');if(button&&!button.hidden&&!button.disabled)button.click();};bilateral['right-bottom'].append(join);
 const done=document.createElement('button');done.type='button';done.id='oz098-edit-done';done.hidden=true;done.onclick=()=>controller?.doneEditing?.();bilateral['left-top'].append(done);
 const floater=document.createElement('div');floater.id='hud096-floater-right';floater.hidden=true;dock.append(floater);bilateral.floater=floater;
 return bilateral;
}
// First-pass placements are deliberately explicit; future founder refinements
// change slot assignments, not the layout engine. Move full source-owned groups
// when possible. A detached route control is restored before another route.
function syncBilateral095(desktop){
 const d=id('device'),rail=initBilateral095();if(!rail)return;
 const screen=controller?.route?.()?.screen||d.dataset.screen||'';
 const sub=id('main-submenus'),context=id('gamebar-context'),explore=id('explore-tabs'),lower=id('hud094-explore-actions'),questions=id('navigator-questions');
 const owner=controller?.owner?.(),people=id('people-submenu');
 const liveAround=!!controller?.route?.()?.liveAround;
 const live=(['live','spots'].includes(screen)||liveAround)&&!id('live-tabs')?.hidden;
 const spot=screen==='spot-detail'&&!id('spot-gamebar')?.hidden;
 const topicEnrol=screen==='enrol'&&!history.state?.ozSpotEnrolReturn;
 const navActive=(['explore','topic'].includes(screen)||topicEnrol)&&!id('navControls')?.hidden;
 d.toggleAttribute('data-oz095-bilateral',desktop);
 for(const side of ['left','right'])setHidden(rail[side],!desktop);
 const splitControls=['spot-create','live-now-controls','hud096-people-online','hud096-people-filter','spot-configure-action','spot-update','oz93-spot-roles','oz93-topic-roles','oz097-topic-participation','spot-actions','spot-join-scope','oz082-spot-primary','oz081-topic-actions','oz-gamebar-scope','topic-disconnect','topic-editor-star','oz097-enrol-mode','oz097-enrol-visibility','oz097-enrol-pins','oz098-editor-roles','oz098-spot-edit-roles','oz098-spot-edit-mode','oz098-spot-edit-visibility','oz098-topic-mode','oz098-topic-visibility','oz098-topic-edit','topic-unenrol','spot-withdraw','oz100-enrol-roles','oz100-hide-empty','oz101-only-new','oz101-topic-hide','oz100-around-pins','nav-all-topics','oz101-spot-placement-pins'];
 const my=id('live-tabs')?.querySelector('[data-spot-mode=my]');
 const peerManagement=id('single-peer')?.querySelector('.oz-peer-management')||rail['right-bottom'].querySelector('.oz-peer-management');
 const enrol=screen==='enrol'&&!id('enrol')?.hidden;
 const topic=screen==='topic';
 // Editor buttons are source-owned, including those regenerated by paint().
 const spotEdit=screen==='spot-configure',editor=id(spotEdit?'spot-configure-fields':'topic-editor');
 const placementPins=id('spot-pin-options')?.closest('fieldset');if(placementPins&&!placementPins.id)placementPins.id='oz101-spot-placement-pins';
 const editorFields=spotEdit?[['.oz46-row:has([data-field=mode])','oz098-spot-edit-mode'],['.oz053-visibility','oz098-spot-edit-visibility']]:[['.oz46-row:has([data-field=mode])','oz097-enrol-mode'],['.oz053-visibility','oz097-enrol-visibility'],['.oz49-enrol-pins','oz097-enrol-pins']];
 if(enrol||spotEdit){for(const [selector,name] of editorFields){
  const node=editor?.querySelector(selector);if(node){if(node.id!==name)node.id=name;if(node.dataset.oz097Owner!==editor.id)node.dataset.oz097Owner=editor.id;}
 }}
 const done=id('oz098-edit-done'),saving=id('oz098-saving'),join=id('oz098-join-shortcut'),sourceJoin=topic?id('v9-enrol-action'):null;
 if(join){setHidden(join,!desktop||!sourceJoin||sourceJoin.hidden);if(sourceJoin){if(join.textContent!==sourceJoin.textContent)join.textContent=sourceJoin.textContent;if(join.disabled!==sourceJoin.disabled)join.disabled=sourceJoin.disabled;}}
 const memberEdit=spotEdit||enrol&&!!id('topic-disconnect'),authoredEdit=screen==='spot-draft'&&id('spot-draft-actions')?.hidden===true;
 if(done){setHidden(done,!desktop||!(memberEdit||authoredEdit));const label=controller?.copy?.('done')||'DONE';if(done.textContent!==label)done.textContent=label;}
 if(saving){const label=controller?.copy?.('saving')||'SAVING';if(saving.lastElementChild.textContent!==label)saving.lastElementChild.textContent=label;setHidden(saving,!desktop||!controller?.saving?.());}

 const spotMode=id('spot-membership');if(spotMode)spotMode.dataset.hud097Mode='';
 if(!desktop){
  for(const name of ['main-submenus','gamebar-context','people-submenu','oz54-list-controls','hud095-live-title','oz61-sort','nav-active','nav-around-topics','spot-membership','topic-save','oz50-topic-qualify','refresh',...splitControls])restore095(id(name));
  restore095(peerManagement);restore095(my);restore095(rail['right-bottom'].querySelector('.oz-radar-zoom'));move(explore,sub);move(lower,explore);move(id('spot-radar-range'),context);
  if(questions&&['topic','explore'].includes(screen)){const target=id(screen);if(questions.parentNode!==target)target.insertBefore(questions,id(topic?'topic-people':'nav-rows'));}
  if((spot&&!id('spot-withdraw')?.hidden||topic&&!id('topic-unenrol')?.hidden)&&!id('oz-gamebar-scope')?.hidden)move(id('oz-gamebar-scope'),context);
  setHidden(lower,false);setHidden(id('hud094-context-pins'),true);setHidden(rail.floater,true);
  return;
 }
 const assignNode=(node,slot,condition=true)=>{if(condition)move(node,rail[slot]);else restore095(node);};
 const assign=(name,slot,condition=true)=>assignNode(id(name),slot,condition);
 assign('main-submenus','left-top');
 assign('gamebar-context','left-bottom',!!owner&&!id('persona-gamebar')?.hidden);
 assign('people-submenu','left-top');
 const peopleVisible=!!people&&!people.hidden;
 assign('hud096-people-online','right-top',peopleVisible);
 assign('hud096-people-filter','right-bottom',peopleVisible);
 if(live)move(my,id('hud095-live-views'));else restore095(my);
 assign('spot-create','right-bottom',live);
 assign('oz54-list-controls','right-top',['live','spots'].includes(screen));
 assign('live-now-controls','right-bottom',screen==='live'&&!id('live-now-controls')?.hidden&&!id('oz54-list-controls')?.hidden);
 if(live&&id('live-now-controls')?.parentNode===rail['right-bottom'])move(id('live-now-controls'),rail['right-bottom'],id('spot-create'));
 if(screen==='live'&&!id('live-now-controls')?.hidden)move(id('hud095-live-title'),id('live'),id('live').firstChild===id('hud095-live-title')?null:id('live').firstChild);else restore095(id('hud095-live-title'));
 // Founder refinement: ACTIVE upper-left, activities middle-left, sorting lower-left.
 assign('nav-all-topics','left-top',navActive&&!liveAround&&!id('nav-all-topics')?.hidden);
 assign('nav-active','left-top',navActive&&!liveAround&&!id('nav-active')?.hidden);
 assign('nav-around-topics','left-top',navActive&&!liveAround&&!id('nav-around-topics')?.hidden);
 assign('oz100-hide-empty','right-top',screen==='explore'&&navActive&&!id('oz100-hide-empty')?.hidden);
 assign('oz101-only-new','right-top',screen==='explore'&&navActive&&!id('oz101-only-new')?.hidden);
 assign('oz61-sort','right-top',screen==='explore'&&navActive&&!id('oz61-sort')?.hidden);
 assign('oz100-around-pins','right-middle',screen==='explore'&&navActive&&!id('oz100-around-pins')?.hidden);
 assign('hud094-explore-actions','right-bottom');
 setHidden(lower,screen!=='explore'||explore.hidden||![...lower.children].some(child=>!child.hidden));
 if(questions&&['topic','explore'].includes(screen)){const target=id(screen);if(questions.parentNode!==target)target.insertBefore(questions,id(topic?'topic-people':'nav-rows'));}
 assign('refresh','left-bottom',screen==='catalog'&&!id('catalog')?.hidden);
 assign('topic-save','right-top',topic&&navActive&&!id('topic-save')?.hidden);
 assign('oz50-topic-qualify','left-top',(topic||topicEnrol)&&navActive&&!id('oz50-topic-qualify')?.hidden);
 assign('oz098-topic-edit','left-top',topic&&!id('oz098-topic-edit')?.hidden);
 assign('explore-tabs','left-middle');
 assign('spot-radar-range','right-top',screen==='spots'&&!id('spot-radar-range')?.hidden);
 // Spot and Topic participation: commands outside the central discovery list.
 assign('spot-membership','left-middle',spot&&!id('spot-membership')?.hidden);
 assign('spot-configure-action','left-top',spot&&!id('spot-configure-action')?.hidden);
 assign('spot-update','left-top',spot&&!id('spot-update')?.hidden);
 assign('spot-actions','right-bottom',spot&&!id('spot-actions')?.hidden);
 restore095(id('oz082-spot-primary'));restore095(id('oz081-topic-actions'));
 assign('spot-withdraw','right-top',spot&&!id('spot-withdraw')?.hidden);
 assign('topic-unenrol','right-bottom',topic&&!id('topic-unenrol')?.hidden);
 assign('oz101-topic-hide','right-bottom',topic&&!id('oz101-topic-hide')?.hidden);
 assign('spot-join-scope','right-bottom',spot);
 assign('oz101-spot-placement-pins','right-middle',screen==='spot-draft'&&!id('spot-draft')?.hidden);
 restore095(id('oz93-spot-roles'));
 restore095(id('oz93-topic-roles'));
 restore095(id('oz097-topic-participation'));
 assign('oz098-topic-mode','left-middle',topic&&!id('oz098-topic-mode')?.hidden);
 assign('oz098-topic-visibility','right-middle',topic&&!id('oz098-topic-visibility')?.hidden);

 // Peer actions are handled by the existing route-guarded document delegate.
 assignNode(peerManagement,'right-bottom',screen==='single-peer'&&(!controller?.route?.()?.owner||controller.route().owner===owner));
 // Existing enrollment review remains a genuine consent step. Its real fields
 // move to the same instrument positions, retaining the original editor delegate.
 restore095(id('oz100-enrol-roles'));
 for(const [name,zone] of [['oz097-enrol-mode','left-middle'],['oz097-enrol-visibility','right-middle'],['oz097-enrol-pins','right-middle']])assign(name,zone,enrol);
 for(const [name,zone] of [['oz098-spot-edit-mode','left-middle'],['oz098-spot-edit-visibility','right-middle']])assign(name,zone,spotEdit);
 assign('topic-disconnect','right-bottom',enrol&&!id('topic-disconnect')?.hidden);
 assign('topic-editor-star','right-top',enrol&&!id('topic-editor-star')?.hidden);
 // Move the Spot/Persona scope switch, not the expression controls themselves.
 assign('oz-gamebar-scope','right-bottom',(spot&&!id('spot-withdraw')?.hidden||topic&&!id('topic-unenrol')?.hidden)&&!id('oz-gamebar-scope')?.hidden);
 const zoom=id('radar-view')?.querySelector('.oz-radar-zoom')||rail['right-bottom'].querySelector('.oz-radar-zoom');
 if(zoom){if(screen==='spots'&&!id('radar-view')?.hidden)move(zoom,rail['right-bottom']);else restore095(zoom);}
}
function renderContextPins095(desktop=true){
 const d=id('device'),rail=bilateral,middle=id('hud094-context-pins');if(!middle||!rail)return;
 const screen=controller?.route?.()?.screen||d.dataset.screen||'';
 let model=null;try{model=controller?.contextPins?.()??null;}catch(error){console.warn('Context Pins unavailable',error);}
 const outside=desktop&&!['spot-detail','spot-configure','topic','enrol'].includes(screen)&&!model?.editable&&d.hasAttribute('data-oz096-inset');
 const bare=outside;
 const mobileTarget=id(screen);const mobileEditable=!desktop&&!!model?.editable&&!!mobileTarget;
 if(mobileEditable)move(middle,mobileTarget,mobileTarget.firstChild);
 else move(middle,outside?rail.floater:rail['right-middle']);
 setHidden(rail.floater,!outside||!model?.rows?.length);
 const signature=JSON.stringify([model,bare]);
 if(middle.dataset.model!==signature){
  const focused=middle.contains(document.activeElement)?document.activeElement?.dataset.pinId:null;
  middle.dataset.model=signature;middle.replaceChildren();middle.toggleAttribute('data-oz096-bare',bare);middle.toggleAttribute('data-oz101-editable',!!model?.editable);
  if(model?.rows?.length||model?.editable){
   if(!bare){const head=document.createElement('div');head.className='hud096-pin-heading';const heading=document.createElement('h3');heading.textContent=model.label;head.append(heading);middle.append(head);}
   for(const item of model.rows){
    if(model.editable){const row=document.createElement('label');row.className='oz100-toggle oz101-context-pin';const name=document.createElement('bdi');name.textContent=item.name;const input=document.createElement('input');input.type=model.single?'radio':'checkbox';if(model.single)input.name='oz101-spot-pin';else input.setAttribute('role','switch');input.className='oz-switch';input.dataset.pinId=item.id;input.checked=item.active;input.disabled=!!item.disabled;input.setAttribute('aria-label',item.name);input.onchange=()=>{const changed=controller?.toggleContextPin?.(item.id,model.scope);if(!changed){middle.dataset.model='';input.checked=item.active;}queueLayout();};row.append(name,input);middle.append(row);}
    else{const row=document.createElement('div');row.className='hud094-context-pin';row.dataset.active=String(item.active!==false);const name=document.createElement('bdi');name.textContent=item.name;row.append(name);middle.append(row);}
   }
  }
  if(focused)middle.querySelector('[data-pin-id="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
 }
 setHidden(middle,(!desktop&&!mobileEditable)||(!model?.rows?.length&&!model?.editable));
 renderPinHealth102(desktop,screen,model);
}
function renderPinHealth102(desktop,screen,context){
 const node=id('oz102-pin-health');if(!node)return;let health;try{health=controller?.pinHealth?.();}catch(error){console.warn('Pin readiness unavailable',error);return;}if(!health)return;
 // Avoid duplicating a contextual list or changing its selection semantics.
 const existing=!!context?.rows?.length||!!id('oz100-around-pins')&&!id('oz100-around-pins').hidden&&screen==='explore'||screen==='enrol'&&!!id('oz097-enrol-pins')||screen==='spot-draft'&&!!id('spot-pin-options');
 const allReady=health.rows.length>0&&health.rows.every(row=>row.ready);
 const showRows=desktop&&!existing;
 const signature=JSON.stringify([health,showRows]);
 if(desktop){const parent=bilateral['right-middle'];if(node.parentNode!==parent||node!==parent.firstChild)move(node,parent,parent.firstChild);}
 else{const target=id(screen);if(target&&(node.parentNode!==target||node!==target.firstChild))move(node,target,target.firstChild);}
 if(node.dataset.model!==signature){node.dataset.model=signature;node.replaceChildren();
  if(!health.rows.length){if(health.pending){const status=document.createElement('div');status.className='oz102-acquiring';status.setAttribute('role','status');status.textContent=health.acquiring;node.append(status);}else{const add=document.createElement('button');add.type='button';add.className='oz102-add-pin';add.textContent='+ '+health.add;add.title=health.none;add.onclick=()=>window.dispatchEvent(new CustomEvent('oz:pin-edit-context',{detail:{anchor:add}}));node.append(add);}}
  else if(showRows){const title=document.createElement('div');title.className='oz102-pin-title';title.textContent=health.label;node.append(title);for(const item of health.rows){const row=document.createElement('div');row.className='oz102-pin-status';row.dataset.ready=String(item.ready);row.title=item.ready?health.ready:health.waiting;const name=document.createElement('bdi');name.textContent=item.name;row.append(name);const mark=document.createElement('span');mark.setAttribute('aria-hidden','true');mark.textContent=item.ready?'✓':'·';row.append(mark);node.append(row);}}
  else if(health.rows.length){const count=document.createElement('div');count.className='oz102-pin-count';count.textContent=health.label+' · '+health.rows.filter(row=>row.ready).length+'/'+health.rows.length;count.title=allReady?health.ready:health.waiting;node.append(count);}
  if(health.rows.length&&!allReady){const status=document.createElement('small');status.className='oz102-pin-wait';status.setAttribute('role','status');status.textContent=health.waiting;node.append(status);}
 }
 // No Pins/pending is always visible, even on mobile. Existing contextual
 // lists need no second copy of configured Pin names.
 setHidden(node,false);
}
function layoutDesktop095(reflowing=false){
 const d=id('device'),bounds=rect(d);if(!bounds?.width||!bounds.height)return;
 syncBilateral095(true);
 for(const attr of ['data-oz094-rail','data-oz094-lower','data-oz-hud-sub-side','data-oz-hud-sub-bottom'])d.removeAttribute(attr);
 const w=bounds.width,h=bounds.height,edge=edges(),gap=8;
 const header=id('chrome'),identity=header?.querySelector('.identity'),nav=id('client-navigation'),sub=id('main-submenus'),game=id('oz-hud-gamebar-slot'),pin=id('oz-hud-pin-anchor'),net=d.querySelector('.oz-network-row'),context=id('gamebar-context');
 if(!header||!identity||!nav||!sub||!game||!pin||!context)return;
 // Reserve a stable shared frame. The rails themselves are transparent and
 // empty groups paint nothing. Narrow desktops retain a usable workspace.
 const railWidth=Math.min(144,Math.max(w>=960?112:92,Math.floor(w*.078))),edgeLeft=Math.max(edge.left,8),edgeRight=Math.max(edge.right,8);
 // Freeze the accepted 095 top/bottom frame; wide desktop moves both rails
 // into that frame, leaving the exterior clear. Narrow desktops retain 095
 // spatial packing to avoid collapsing the center or clipping controls.
 const outerLeft=edgeLeft+railWidth+gap,outerRight=edgeRight+railWidth+gap;
 const inset=w>=960;
 d.toggleAttribute('data-oz096-inset',inset);
 const leftEdge=inset?outerLeft:edgeLeft,rightEdge=inset?outerRight:edgeRight;
 const contentLeft=leftEdge+railWidth+gap,contentRight=rightEdge+railWidth+gap;
 const workspaceWidth=Math.max(0,w-contentLeft-contentRight),outerWidth=Math.max(0,w-outerLeft-outerRight),baseBottom=edge.bottom+Math.max(0,bounds.bottom-edge.viewport.bottom);
 renderContextPins095();
 for(const [key,value] of Object.entries({'--hud-content-left':contentLeft,'--hud-content-right':contentRight,'--hud-bottom-left':contentLeft,'--hud-bottom-right':contentRight,'--hud097-outer-left':outerLeft,'--hud097-outer-right':outerRight,'--hud096-outer-width':outerWidth,'--hud096-exterior-left':edgeLeft,'--hud096-exterior-right':edgeRight,'--hud095-left-edge':leftEdge,'--hud095-right-edge':rightEdge,'--hud095-rail-width':railWidth,'--hud-command-width':railWidth,'--hud-visible-bottom':baseBottom-edge.bottom,'--hud-visible-height':edge.viewport.height,'--hud-bottom':edge.bottom,'--hud-top':Math.max(edge.top,edge.viewport.top-bounds.top+edge.top),'--hud095-workspace-width':workspaceWidth}))css(d,key,value+'px');
 const utilities=[id('personaSwitch'),header.querySelector('.catalog-language'),id('saved-shortcut'),id('people-filter-open'),id('oz-mute'),id('oz51-pin-edit')].filter(hasBox);
 const {widths:measured,headerGap}=intrinsicWidths(d,[identity,...utilities,nav,sub,game,pin]);
 const identityWidth=measured[0],rightWidth=measured.slice(1,1+utilities.length).reduce((sum,n)=>sum+n,0)+Math.max(0,utilities.length-1)*headerGap,offset=1+utilities.length;
 const navNatural=measured[offset],gameNatural=measured[offset+2],pinNatural=measured[offset+3];
 const compact=identityWidth+rightWidth+12>outerWidth;
 d.toggleAttribute('data-oz-hud-header-compact',compact);
 const navWidth=Math.min(navNatural,outerWidth),navLeft=outerLeft+(outerWidth-navWidth)/2;
 const navInline=!compact&&navLeft>=outerLeft+identityWidth+gap&&navLeft+navWidth<=w-outerRight-rightWidth-gap;
 const headerBottom=rect(header).bottom-bounds.top,navTop=navInline?rect(header).top-bounds.top:Math.ceil(headerBottom+gap);
 css(d,'--hud-nav-left',Math.round(navLeft)+'px');css(d,'--hud-nav-top',navTop+'px');
 const pinWidth=0;
 css(d,'--hud-pin-width',pinWidth+'px');css(d,'--hud-pin-height',Math.max(22,Math.ceil(rect(game)?.height||32))+'px');
 const networkWidth=Math.max(62,Math.min(240,Math.floor(workspaceWidth*.23)));
 css(d,'--hud-meter-width',networkWidth+'px');
 const instrumentWidth=networkWidth,inlineGameWidth=Math.max(0,workspaceWidth-instrumentWidth-gap),stacked=gameNatural>inlineGameWidth;
 d.toggleAttribute('data-oz-hud-game-stacked',stacked);css(d,'--hud-game-max-width',(stacked?workspaceWidth:inlineGameWidth)+'px');
 const instrumentHeight=Math.max(22,hasBox(net)?rect(net).height:32),gameBottom=baseBottom+(stacked?instrumentHeight+gap:0);
 css(d,'--hud-game-bottom',Math.ceil(gameBottom)+'px');
 const gameHeight=hasBox(game)?rect(game).height:0,occupiedTop=h-Math.max(baseBottom+instrumentHeight,gameBottom+gameHeight);
 let top=Math.max(headerBottom,navTop+rect(nav).height);
 for(const message of [id('memory-restore-result'),id('memory-warning'),id('app-update')].filter(hasBox)){
  css(message,'--hud-notice-top',Math.ceil(top+6)+'px');top+=rect(message).height+6;
 }
 const pad=16,referenceGap=w>=960?Math.min(28,h*.035):0;
 const topY=Math.ceil(top+pad+referenceGap),bottomY=Math.ceil(h-occupiedTop+pad+referenceGap);
 css(d,'--hud-content-top',topY+'px');css(d,'--hud-content-bottom',bottomY+'px');
 css(d,'--hud-command-height',Math.max(40,h-topY-bottomY)+'px');
 const subVisible=[...sub.children].some(rendered);d.toggleAttribute('data-oz-hud-sub-active',subVisible);
 const actions=!!controller?.owner?.()&&[...context.children].some(n=>n.id!=='live-actions'&&!n.hidden&&(n.id!=='navigator-dock'||[...n.children].some(c=>!c.hidden&&c.childElementCount)));
 d.toggleAttribute('data-oz-hud-context-actions',actions);
 // Preserve retained split view using the actual new available width. Both rails
 // have stable geometry, so showing the peer filters cannot oscillate eligibility.
 const route=controller?.route?.()||{},owner=controller?.owner?.();
 const fits=canSplit(h-topY-bottomY,workspaceWidth);
 if(setSplit(route,owner,fits)){
  Promise.resolve(controller?.refresh?.()).catch(console.error);
  if(!reflowing)layoutDesktop095(true);
 }
}

function layout(reflowing=false){
 const d=id('device');if(!d)return;
 if(rect(d).width>600)return layoutDesktop095(reflowing);
 d.removeAttribute('data-oz096-inset');syncBilateral095(false);return layout094Mobile(reflowing);
}
function layout094Mobile(reflowing=false) {
 const d = id('device'), bounds = rect(d); if (!bounds?.width || !bounds.height) return;
 const w = bounds.width, h = bounds.height, edge = edges(), gap = 8;
 const visibleBottom = Math.max(0, bounds.bottom - edge.viewport.bottom);
 const baseBottom = edge.bottom + visibleBottom;
 css(d, '--hud-visible-bottom', visibleBottom + 'px');
 css(d, '--hud-visible-height', edge.viewport.height + 'px');
 css(d, '--hud-bottom', edge.bottom + 'px');
 css(d, '--hud-top', Math.max(edge.top, edge.viewport.top - bounds.top + edge.top) + 'px');
 const header = id('chrome'), identity = header?.querySelector('.identity'), nav = id('client-navigation'), sub = id('main-submenus');
 const game = id('oz-hud-gamebar-slot'), pin = id('oz-hud-pin-anchor'), net = d.querySelector('.oz-network-row'), context = id('gamebar-context');
 if (!header || !identity || !nav || !sub || !game || !pin || !context) return;
 const utilities = [id('personaSwitch'),header.querySelector('.catalog-language'),id('saved-shortcut'),id('people-filter-open'),id('oz-mute'),id('oz51-pin-edit')].filter(hasBox);
 const desktop = w > 600;
 const lowerExplore=id('hud094-explore-actions'), explore=id('explore-tabs');
 if(lowerExplore&&explore){const parent=desktop?d:explore;if(lowerExplore.parentElement!==parent)parent.append(lowerExplore);setHidden(lowerExplore,desktop&&(explore.hidden||![...lowerExplore.children].some(child=>!child.hidden)));}
 const submenuChildren = [...sub.children].filter(rendered);
 const exploreActions=desktop&&lowerExplore&&!lowerExplore.hidden;
 const actionChildren=[...context.children].filter(n=>n.id!=='live-actions'&&rendered(n)&&(n.id!=='navigator-dock'||[...n.children].some(c=>rendered(c)&&[...c.children].some(child=>rendered(child)))));
 const actions=actionChildren.length>0;
 renderContextPins095(false);
 const hasPins=false;
 d.toggleAttribute('data-oz094-rail',desktop&&(submenuChildren.length>0||actions||hasPins||exploreActions));
 d.toggleAttribute('data-oz094-lower',desktop&&actions);
 const subVisible = submenuChildren.length > 0;
 d.toggleAttribute('data-oz-hud-sub-active', subVisible);
 const {widths:measured,headerGap} = intrinsicWidths(d, [identity, ...utilities, nav, sub, game, pin]);
 const identityWidth = measured[0], rightWidth = measured.slice(1, 1 + utilities.length).reduce((sum,n) => sum+n,0) + Math.max(0, utilities.length-1)*headerGap;
 const offset = 1 + utilities.length;
 const navNatural = measured[offset], gameNatural = measured[offset+2], pinNatural = measured[offset+3];
 const usableWidth = Math.max(0, w-edge.left-edge.right);
 const compact = identityWidth + rightWidth + 12 > usableWidth;
 d.toggleAttribute('data-oz-hud-header-compact', compact);
 const topLeft = edge.left + identityWidth + gap, topRight = w-edge.right-rightWidth-gap;
 const navWidth = Math.min(navNatural, usableWidth);
 const navInline = !compact && navNatural <= topRight-topLeft;
 // Desktop contextual commands always occupy the physical right edge, including
 // ultrawide screens. Constrained mobile widths retain a scrollable bottom group.
 const subSide = desktop && subVisible;
 d.toggleAttribute('data-oz-hud-sub-side',subSide);
 d.toggleAttribute('data-oz-hud-sub-bottom',!desktop && subVisible);
 // Measure the unchanged content gutters, then reserve only the extra width
 // needed by the compact command stack. Physical right is intentional in RTL.
 css(d,'--hud-content-left','max(var(--hud-side),var(--hud-safe-left))');
 css(d,'--hud-content-right','max(var(--hud-side),var(--hud-safe-right))');
 const contentStyle=getComputedStyle(id('content'));
 const contentLeft=parseFloat(contentStyle.left)||edge.left;
 const baseContentRight=parseFloat(contentStyle.right)||edge.right;
 const commandWidth=w>=1000?116:96;
 const contentRight=desktop&&(subVisible||actions||hasPins||exploreActions)?Math.max(baseContentRight,edge.right+commandWidth+gap):baseContentRight;
 css(d,'--hud-content-left',contentLeft+'px');
 css(d,'--hud-content-right',contentRight+'px');
 css(d,'--hud-command-width',commandWidth+'px');
 const bottomLeft=desktop?contentLeft:edge.left,bottomRight=desktop?contentRight:edge.right;
 const bottomWidth=Math.max(0,w-bottomLeft-bottomRight);
 css(d,'--hud-bottom-left',bottomLeft+'px');css(d,'--hud-bottom-right',bottomRight+'px');
 // Commands retain complete localized names for assistive technology and hover.
 // Existing icon-only labels remain authoritative.
 for(const button of sub.querySelectorAll('button,.nav-facet,.oz-peers-online')) {
  const text=button.textContent.trim().replace(/\s+/g,' ');
  if(text&&(!button.hasAttribute('aria-label')||button.hasAttribute('data-oz-hud-command-label'))) {
   setAttr(button,'aria-label',text);setAttr(button,'title',text);setAttr(button,'data-oz-hud-command-label','');
  }else if(button.getAttribute('aria-label'))setAttr(button,'title',button.getAttribute('aria-label'));
 }
 const navLeft = navInline ? Math.max(topLeft,Math.min((w-navNatural)/2,topRight-navNatural)) : edge.left+(usableWidth-navWidth)/2;
 const headerBottom = rect(header).bottom-bounds.top;
 const navTop = navInline ? rect(header).top-bounds.top : Math.ceil(headerBottom+gap);
 css(d,'--hud-nav-left',Math.round(navLeft)+'px'); css(d,'--hud-nav-top',navTop+'px');
 const pinWidth = 0;
 css(d,'--hud-pin-width',pinWidth+'px');
 css(d,'--hud-pin-height',Math.max(22,Math.ceil(rect(game)?.height||32))+'px');
 const networkWidth = w<600 ? Math.max(62,Math.min(110,Math.floor(w*.20))) : Math.max(118,Math.min(172,Math.floor(w*.13)));
 css(d,'--hud-meter-width',networkWidth+'px');
 const instrumentWidth = networkWidth;
 const inlineGameWidth = Math.max(0, bottomWidth-instrumentWidth-gap);
 const stacked = gameNatural > inlineGameWidth;
 d.toggleAttribute('data-oz-hud-game-stacked',stacked);
 css(d,'--hud-game-max-width',(stacked?bottomWidth:inlineGameWidth)+'px');
 const instrumentHeight = Math.max(22,hasBox(net)?rect(net).height:32);
 const gameBottom = baseBottom+(stacked?instrumentHeight+gap:0);
 css(d,'--hud-game-bottom',Math.ceil(gameBottom)+'px');
 const gameHeight = hasBox(game)?rect(game).height:0;
 const instrumentsTop = h-Math.max(baseBottom+instrumentHeight,gameBottom+gameHeight);
 let occupiedTop = instrumentsTop;
 // A bottom submenu/action group may occupy a real central gap; otherwise stack
 // a whole readable group above the instruments. Never shrink its labels to fit.
 const centerLeft = stacked ? bottomLeft : bottomLeft+(hasBox(game)?rect(game).width:0)+gap;
 const centerRight = w-bottomRight-instrumentWidth-gap;
 let centerFree = !stacked && centerRight>centerLeft;
 const bottomGroup = (node,prefix,shown) => {
  if (!shown || !hasBox(node)) return;
  const r=rect(node), natural=Math.max(r.width,node.scrollWidth||0);
  const inline=centerFree && natural<=centerRight-centerLeft;
  const bottom=inline?baseBottom:Math.ceil(h-occupiedTop+gap);
  const available=Math.min(r.width,bottomWidth);
  const left=inline?Math.max(centerLeft,Math.min((w-available)/2,centerRight-available)):bottomLeft+(bottomWidth-available)/2;
  css(d,'--hud-'+prefix+'-bottom',bottom+'px'); css(d,'--hud-'+prefix+'-left',Math.round(left)+'px');
  occupiedTop=Math.min(occupiedTop,h-bottom-r.height); centerFree=false;
 };
 d.toggleAttribute('data-oz-hud-context-actions',actions);
 bottomGroup(sub,'sub',!desktop&&subVisible); bottomGroup(context,'context-action',!desktop&&actions);
 let top=Math.max(headerBottom,navTop+rect(nav).height), noticeReserve=0;
 for (const message of [id('memory-restore-result'),id('memory-warning'),id('app-update')].filter(hasBox)) {
  css(message,'--hud-notice-top',Math.ceil(top+6)+'px'); const reserve=rect(message).height+6; top+=reserve;noticeReserve+=reserve;
 }
 const pad=w<600?8:16, referenceGap=w>=960?Math.min(28,h*.035):0;
 css(d,'--hud-content-top',Math.ceil(top+pad+referenceGap)+'px');
 css(d,'--hud-content-bottom',Math.ceil(h-occupiedTop+pad+referenceGap)+'px');
 if(desktop&&(subVisible||actions||hasPins||exploreActions)) {
  css(d,'--hud-sub-left',Math.round(w-contentRight+gap)+'px');
  css(d,'--hud-sub-top',Math.ceil(top+pad+referenceGap)+'px');
  css(d,'--hud-command-height',Math.max(40,Math.floor(occupiedTop-top-pad-referenceGap))+'px');
 }
 if(desktop&&(subVisible||actions||hasPins||exploreActions)){
  const box=rect(id('content')), lower=id('hud094-explore-actions');
  const topY=Math.ceil(top+pad+referenceGap), bottomY=Math.ceil(h-occupiedTop+pad+referenceGap);
  css(d,'--hud094-bottom',bottomY+'px');
  const lowerHeight=actions&&hasBox(context)?rect(context).height:0;
  css(d,'--hud094-explore-bottom',(bottomY+lowerHeight+(lowerHeight?gap:0))+'px');
  const exploreHeight=hasBox(lower)?rect(lower).height:0;
  const end=h-bottomY-lowerHeight-exploreHeight-(lowerHeight&&exploreHeight?gap:0)-8;
  css(d,'--hud094-top-height',Math.max(40,Math.round(end-topY-(hasPins?Math.min(110,middle.scrollHeight+8):0)))+'px');
  const topHeight=subVisible?rect(sub).height:0;
  const start=topY+topHeight+8;
  const midHeight=hasPins?Math.min(middle.scrollHeight,Math.max(0,end-start)):0;
  css(d,'--hud094-middle-top',Math.round(start+Math.max(0,(end-start-midHeight)/2))+'px');
  css(d,'--hud094-middle-height',Math.max(0,end-start)+'px');
 }
 const route=controller?.route?.()||{},owner=controller?.owner?.();
 let fits=false;
 if(owner&&retained?.owner===owner&&(!route.owner||route.owner===owner)&&isDetail(route)) {
  const prospective=prospectivePeerSubmenu(d,sub);
  if(prospective) {
   let limit=instrumentsTop,free=!stacked&&centerRight>centerLeft;
   const reserveBottom=(natural,height)=>{
    const inline=free&&natural<=centerRight-centerLeft;
    const bottom=inline?baseBottom:Math.ceil(h-limit+gap);
    limit=Math.min(limit,h-bottom-height);free=false;
   };
   if(!desktop)reserveBottom(prospective.natural,prospective.height);
   if(!desktop&&actions&&hasBox(context))reserveBottom(Math.max(rect(context).width,context.scrollWidth||0),rect(context).height);
   const prospectiveTop=Math.max(headerBottom,navTop+rect(nav).height)+noticeReserve;
   // The required peer submenu is included even while the current single-pane
   // controller hides it. Showing/hiding that group cannot change eligibility.
   const prospectiveHeight=h-Math.ceil(prospectiveTop+pad+referenceGap)-Math.ceil(h-limit+pad+referenceGap);
   const prospectiveRight=desktop?Math.max(baseContentRight,edge.right+commandWidth+gap):baseContentRight;
   fits=canSplit(prospectiveHeight,w-contentLeft-prospectiveRight);
  }
 }
 if(setSplit(route,owner,fits)) {
  Promise.resolve(controller?.refresh?.()).catch(console.error);
  // The original controller synchronously exposes the retained list/menu.
  // Settle their actual placement before paint; later async updates still queue.
  if(!reflowing)layout(true);
 }
}
function applyHud() {
 const device=id('device'), pin=id('oz51-pin-bar'), host=id('oz-hud-pin-anchor');
 if (!device || !pin || !host) return;
 device.setAttribute('data-oz-hud',''); host.hidden=true;initBilateral095();
 move(pin,host);move(id('oz51-pin-edit'),id('chrome'));setHidden(pin,true); move(id('navControls'),id('content'),id('content')?.firstChild);
 move(id('explore-tabs'),id('main-submenus'));
 move(id('spot-radar-range'),id('gamebar-context'));
 move(id('spot-expression-gamebar'),id('oz-hud-gamebar-slot'));
 syncOwnedGroups();
 syncHud068Route(controller?.route?.()||{},controller?.owner?.());
 queueLayout();
}
export function installHud068(options) {
 controller=options;
 const device=id('device'); if (!device) return;
 const scope=id('oz-gamebar-scope');
 if(scope)scope.onclick=()=>{const kind=device.getAttribute('data-oz-game-context');if(kind){scopeChoice=scopeChoice==='persona'?kind:'persona';syncScope();queueLayout();}};
 migratePresentation();
 applyHud();
 const resize=new ResizeObserver(queueLayout);
 for(const node of [device,id('chrome'),id('main-submenus'),id('client-navigation'),id('oz-hud-gamebar-slot'),id('gamebar-expressions'),id('persona-gamebar'),id('spot-gamebar'),id('oz47-topic-gamebar'),id('gamebar-context'),id('spot-radar-range'),id('oz-hud-pin-anchor'),id('app-update'),id('memory-restore-result'),id('memory-warning'),id('hud095-left'),id('hud095-right'),id('hud095-left-top'),id('hud095-left-bottom'),id('hud095-right-top'),id('hud095-right-bottom')]) if(node)resize.observe(node);
 const mutations=new MutationObserver(queueLayout);
 mutations.observe(device,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','aria-pressed','class','dir','disabled','inert','open','data-screen']});addEventListener('resize',queueLayout);document.fonts?.ready?.then(()=>{for(const row of id('content')?.querySelectorAll('.oz51-role-row')??[])roleMeasurements100.delete(row);queueLayout();});
 window.visualViewport?.addEventListener('resize',queueLayout);
 window.visualViewport?.addEventListener('scroll',queueLayout);
 addEventListener('oz:language',queueLayout);
 addEventListener('oz:peers-presence',queueLayout);addEventListener('oz:private-change',queueLayout);addEventListener('oz:default-pin',queueLayout);
 addEventListener('hashchange',queueLayout);addEventListener('oz:participation-pending',queueLayout);addEventListener('oz:pin-health',queueLayout);
 queueLayout();
}

function clearDialogGeometry(dialog) {
 dialog.removeAttribute('data-oz-hud-anchored'); dialog.removeAttribute('data-oz-hud-down');
 for(const name of [...dialog.style]) if(name.startsWith('--hud-dialog-'))dialog.style.removeProperty(name);
}
function anchorLocator(anchor) {
 if(anchor.id) return ()=>id(anchor.id);
 const root=anchor.parentElement?.closest('[id]')||anchor.closest('dialog');
 const keys=['data-expression','data-oz47-hud','data-spot-expression','data-pick','data-filter','data-roles-popup','data-intro-more','data-hud094-family','data-pc'];
 const key=keys.find(name=>anchor.hasAttribute(name));
 if(!root||!key)return ()=>anchor;
 const rootId=root.id;
 const attributes=[key,...(key==='data-pc'?['data-family','data-value','data-ping-id','data-conversation-id'].filter(name=>anchor.hasAttribute(name)):[])];
 const selector=attributes.map(name=>'['+name+'="'+CSS.escape(anchor.getAttribute(name))+'"]').join('');
 return ()=> (rootId?id(rootId):root)?.querySelector(selector);
}
function currentAnchor(record) {
 if(record.owner!==controller?.owner?.())return null;
 if(record.contextual&&record.hash!==location.hash)return null;
 const anchor=record.anchor.isConnected?record.anchor:record.find();
 if(!anchor || !hasBox(anchor) || anchor.closest('[inert]'))return null;
 record.anchor=anchor;return anchor;
}
function positionDialog(dialog,record) {
 if(!isHud() || !dialog.open)return;
 const anchor=currentAnchor(record);
 if(!anchor&&(record.owner!==controller?.owner?.()||(record.contextual&&record.hash!==location.hash))){if(!dialog.matches(':modal'))dialog.close();return;}
 if(!anchor&&!record.lastRect)return;
 const edge=edges(), viewport=edge.viewport;
 const left=viewport.left+edge.left,right=viewport.right-edge.right,top=viewport.top+edge.top,bottom=viewport.bottom-edge.bottom;
 dialog.setAttribute('data-oz-hud-anchored','');
 const anchorRect=anchor?rect(anchor):record.lastRect, gap=8;record.lastRect=anchorRect;
 const below=Math.max(0,bottom-anchorRect.bottom-gap),above=Math.max(0,anchorRect.top-gap-top);
 const naturalHeight=Math.min(dialog.scrollHeight||rect(dialog).height,360);
 let down=anchorRect.top<(top+bottom)/2;
 if((down?below:above)<Math.min(180,naturalHeight)&&(down?above:below)>(down?below:above))down=!down;
 const available=Math.max(48,down?below:above);
 css(dialog,'--hud-dialog-height',Math.floor(available)+'px');
 css(dialog,'--hud-dialog-width',Math.max(0,right-left)+'px');
 dialog.toggleAttribute('data-oz-hud-down',down);
 const width=Math.min(rect(dialog).width||440,right-left);
 const rightAligned=record.anchor.id==='personaSwitch'||record.anchor.id==='oz51-pin-switch'||record.anchor.closest('#chrome');
 const x=Math.max(left,Math.min(rightAligned?anchorRect.right-width:anchorRect.left,right-width));
 css(dialog,'--hud-dialog-left',Math.round(x)+'px');
 css(dialog,'--hud-dialog-top',Math.round(Math.min(bottom-48,Math.max(top,anchorRect.bottom+gap)))+'px');
 css(dialog,'--hud-dialog-bottom',Math.round(Math.max(innerHeight-bottom,innerHeight-anchorRect.top+gap))+'px');
}
function positionDialogs() {
 for(const [dialog,record] of anchoredDialogs) {
  if(!dialog.isConnected||!dialog.open){clearDialogGeometry(dialog);anchoredDialogs.delete(dialog);continue;}
  if(isHud())positionDialog(dialog,record);
 }
}
// Register from the existing showModal lifecycle. Modal callbacks, Escape,
// selection limits and workflow semantics remain with their original controllers.
export function anchorHud068Dialog(dialog,anchor) {
 if(!isHud()||!dialog?.open||!anchor?.closest?.('#device'))return;
 let record=anchoredDialogs.get(dialog);
 if(!record) {
  const global=!!anchor.closest('#chrome,#oz-hud-pin-anchor');
  record={anchor,find:anchorLocator(anchor),owner:controller?.owner?.(),hash:location.hash,contextual:!global};
  anchoredDialogs.set(dialog,record);
  dialog.addEventListener('close',()=>{
   const latest=anchoredDialogs.get(dialog);anchoredDialogs.delete(dialog);clearDialogGeometry(dialog);
   const target=latest&&currentAnchor(latest);
   if(target && !document.querySelector('dialog[open]'))target.focus({preventScroll:true});
  },{once:true});
  // Backdrop dismissal requests the same cancellable close as Escape. It never
  // submits, deletes or commits the selector's draft.
  let outside=false;
  const isOutside=event=>{const r=rect(dialog);return event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom);};
  const down=event=>{outside=isOutside(event);};
  const up=event=>{if(outside&&isOutside(event)&&dialog.open){const cancel=new Event('cancel',{cancelable:true});if(dialog.dispatchEvent(cancel))dialog.close();}outside=false;};
  dialog.addEventListener('pointerdown',down);dialog.addEventListener('pointerup',up);
  dialog.addEventListener('close',()=>{dialog.removeEventListener('pointerdown',down);dialog.removeEventListener('pointerup',up);},{once:true});
 } else {record.anchor=anchor;record.find=anchorLocator(anchor);record.owner=controller?.owner?.();record.hash=location.hash;record.contextual=!anchor.closest('#chrome,#oz-hud-pin-anchor');}
 positionDialog(dialog,record);queueLayout();
}

// Only nonmodal, reversible inspectors use outside dismissal. Native modal
// confirmations keep their normal keyboard/cancellation and consent semantics.
export function showHudSelector(dialog,anchor){
 if(dialog.open)return;
 if(anchor?.closest('dialog:modal'))dialog.showModal();else dialog.show();
 anchorHud068Dialog(dialog,anchor);
 const top=()=>[...document.querySelectorAll('dialog[open]')].at(-1)===dialog;
 const outside=event=>{if(dialog.open&&top()&&!dialog.contains(event.target)&&!anchor?.contains(event.target)&&!document.querySelector('dialog:modal'))dialog.close();};
 const escape=event=>{if(event.key==='Escape'&&dialog.open&&top()){event.preventDefault();event.stopImmediatePropagation();dialog.close();}};
 if(!dialog.matches(':modal')){document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',escape,true);}
 dialog.addEventListener('close',()=>{document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',escape,true);},{once:true});
}

/* OZ resource 102 */
