import {runtime as ozRuntime, localStorage, navigator} from "../_host/runtime.mjs";
// OZ-CLIENT-075. Shared-client presentation; no network, catalog or Persona state.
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
const readPreference = () => {
 try {
  if (localStorage.getItem(defaultMigrationKey) !== '1') {
   localStorage.setItem(preferenceKey, '1');
   localStorage.setItem(defaultMigrationKey, '1');
   return true;
  }
  return localStorage.getItem(preferenceKey) !== '0';
 } catch { return true; }
};
const savePreference = enabled => { try { localStorage.setItem(preferenceKey, enabled ? '1' : '0'); } catch {} };
let previous = null, retained = null, controller = null, frame = 0;
let scopeKey = '', scopeChoice = 'persona';
const placements = new Map();
const anchoredDialogs = new Map();
const labels = {
 en:['Fullscreen HUD','Return to Classic client'], he:['תצוגת HUD במסך מלא','חזרה לתצוגה הקלאסית'], ru:['Полноэкранный HUD','Вернуться к классическому клиенту'], es:['HUD a pantalla completa','Volver al cliente clásico'], pt:['HUD em tela cheia','Voltar ao cliente clássico'], hi:['पूर्ण स्क्रीन HUD','क्लासिक क्लाइंट पर लौटें'], ja:['フルスクリーン HUD','クラシック表示に戻る'], ko:['전체 화면 HUD','클래식 클라이언트로 돌아가기'], zh:['全屏 HUD','返回经典客户端']
};
const scopeNames = {en:['Persona','Spot','Topic'],he:['פרסונה','ספוט','נושא'],ru:['Персона','Спот','Тема'],es:['Persona','Spot','Tema'],pt:['Persona','Spot','Tópico'],hi:['पर्सोना','स्पॉट','विषय'],ja:['ペルソナ','スポット','トピック'],ko:['페르소나','스팟','주제'],zh:['角色','地点','话题']};
function locale() { return (controller?.locale?.() || 'en').toLowerCase().split(/[-_]/)[0]; }
function label() {
 const toggle = id('oz-hud-toggle'); if (!toggle) return;
 const copy = (labels[locale()] || labels.en)[isHud() ? 1 : 0];
 toggle.title = copy; toggle.setAttribute('aria-label', copy);
}
function edges() {
 const d = id('device'), style = getComputedStyle(d), edge = parseFloat(style.getPropertyValue('--hud-edge')) || 8;
 const safe = side => Math.max(edge, parseFloat(style.getPropertyValue('--hud-safe-' + side)) || 0);
 const viewport = window.visualViewport;
 const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
 const width = Math.min(innerWidth, viewport?.width || innerWidth), height = Math.min(innerHeight, viewport?.height || innerHeight);
 return {left:safe('left'), right:safe('right'), top:safe('top'), bottom:safe('bottom'), viewport:{left,top,right:left+width,bottom:top+height,width,height}};
}
function canSplit(prospectiveHeight) {
 if (!isHud()) return false;
 const content = id('content'), r = rect(content); if (!r) return false;
 // Eligibility uses the prospective split padding, never the current layout's
 // padding: switching grid modes must not change its own eligibility threshold.
 const splitPadding = parseFloat(getComputedStyle(id('device')).getPropertyValue('--hud-split-padding')) || 16;
 const width = r.width - 2 * splitPadding;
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

// Reparent original nodes and restore their exact position in Classic, including
// dynamically rendered descendants. No clones or duplicate controls.
function move(node, target, before = null, controlledHidden = false) {
 if (!node || !target || node === target) return;
 let entry = placements.get(node);
 if (!entry) {
  const marker = document.createComment('OZ075 origin ' + (node.id || node.className || node.nodeName));
  node.parentNode?.insertBefore(marker, node);
  entry = {marker, hidden:node.hidden, controlledHidden}; placements.set(node, entry);
 }
 if (node.parentNode !== target || (before && node.nextSibling !== before)) target.insertBefore(node, before);
}
function retireReplacedNodes() {
 for (const [node, entry] of placements) if (!entry.marker.isConnected) {
  // Its original renderer replaced the source subtree; never resurrect old UI.
  node.remove(); placements.delete(node);
 }
}
function restoreNodes() {
 for (const [node, entry] of [...placements].reverse()) {
  if (entry.controlledHidden) {
   const topicExpressions=node.id==='oz75-topic-expressions'||node.classList.contains('oz47-topic-hud');
   setHidden(node,topicExpressions?controller?.route?.().screen!=='topic'||!!id('oz47-topic-gamebar')?.hidden:entry.hidden);
  }
  if (entry.marker.isConnected) entry.marker.replaceWith(node); else node.remove();
  node.removeAttribute('data-oz-hud-catalog-tabs');
 }
 placements.clear();
}
function syncOwnedGroups() {
 if (!isHud()) return;
 retireReplacedNodes();
 const route = controller?.route?.() || {};
 const topic = id('oz75-topic-expressions') || id('oz47-topic-gamebar')?.querySelector('.oz47-topic-hud');
 if (topic) {
  move(topic, id('oz-hud-gamebar-slot'), null, true);
  setHidden(topic, route.screen !== 'topic' || !!id('oz47-topic-gamebar')?.hidden);
 }
 const catalog = id('catalog')?.querySelector('.catalog-tabs') || id('main-submenus')?.querySelector('[data-oz-hud-catalog-tabs]');
 if (catalog) {
  move(catalog, id('main-submenus'), null, true); catalog.setAttribute('data-oz-hud-catalog-tabs','');
  setHidden(catalog, route.screen !== 'catalog');
 }
}
function syncScope() {
 const d = id('device'), toggle = id('oz-gamebar-scope'), spot = id('spot-expression-gamebar'), topic = id('oz47-topic-gamebar'), persona = id('gamebar-expressions');
 if (!d || !toggle || !spot || !topic || !persona) return;
 const route = controller?.route?.() || {}, screen = route.screen, owner = controller?.owner?.();
 const topicExpressions = id('oz75-topic-expressions') || topic.querySelector('.oz47-topic-hud');
 const kind = screen === 'spot-detail' && !id('spot-gamebar')?.hidden && spot.querySelector('[data-spot-expression]') ? 'spot' : screen === 'topic' && !topic.hidden && topicExpressions?.querySelector('[data-oz47-hud]') ? 'topic' : '';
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
function queueLayout() {
 if (frame) return;
 frame = requestAnimationFrame(() => {
  frame = 0; syncOwnedGroups(); syncScope();
  if (isHud()) layout();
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
function layout(reflowing=false) {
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
 const utilities = [id('personaSwitch'),header.querySelector('.catalog-language'),id('saved-shortcut'),id('people-filter-open'),id('oz-mute')].filter(hasBox);
 const submenuChildren = [...sub.children].filter(rendered);
 const subVisible = submenuChildren.length > 0;
 d.toggleAttribute('data-oz-hud-sub-active', subVisible);
 const {widths:measured,headerGap} = intrinsicWidths(d, [identity, ...utilities, nav, sub, game, pin]);
 const identityWidth = measured[0], rightWidth = measured.slice(1, 1 + utilities.length).reduce((sum,n) => sum+n,0) + Math.max(0, utilities.length-1)*headerGap;
 const offset = 1 + utilities.length;
 const navNatural = measured[offset], subNatural = subVisible ? measured[offset+1] : 0, gameNatural = measured[offset+2], pinNatural = measured[offset+3];
 const usableWidth = Math.max(0, w-edge.left-edge.right);
 const compact = identityWidth + rightWidth + 12 > usableWidth;
 d.toggleAttribute('data-oz-hud-header-compact', compact);
 const topLeft = edge.left + identityWidth + gap, topRight = w-edge.right-rightWidth-gap;
 const navWidth = Math.min(navNatural, usableWidth);
 const navInline = !compact && navNatural <= topRight-topLeft;
 const subTop = subVisible && navInline && navNatural+gap+subNatural <= topRight-topLeft;
 d.toggleAttribute('data-oz-hud-sub-bottom', subVisible && !subTop);
 const combined = navNatural + (subTop ? gap+subNatural : 0);
 const navLeft = navInline ? Math.max(topLeft,Math.min((w-combined)/2,topRight-combined)) : edge.left+(usableWidth-navWidth)/2;
 const headerBottom = rect(header).bottom-bounds.top;
 const navTop = navInline ? rect(header).top-bounds.top : Math.ceil(headerBottom+gap);
 css(d,'--hud-nav-left',Math.round(navLeft)+'px'); css(d,'--hud-nav-top',navTop+'px');
 if (subTop) { css(d,'--hud-sub-left',Math.round(navLeft+navNatural+gap)+'px'); css(d,'--hud-sub-top',navTop+'px'); }
 const pinWidth = Math.min(pinNatural, Math.max(0,usableWidth));
 css(d,'--hud-pin-width',pinWidth+'px');
 css(d,'--hud-pin-height',(hasBox(pin)?Math.ceil(rect(pin).height):36)+'px');
 const networkWidth = w<600 ? Math.max(62,Math.min(110,Math.floor(w*.20))) : Math.max(118,Math.min(172,Math.floor(w*.13)));
 css(d,'--hud-meter-width',networkWidth+'px');
 const instrumentWidth = pinWidth + networkWidth + 9;
 const inlineGameWidth = Math.max(0, usableWidth-instrumentWidth-gap);
 const stacked = gameNatural > inlineGameWidth;
 d.toggleAttribute('data-oz-hud-game-stacked',stacked);
 css(d,'--hud-game-max-width',(stacked?usableWidth:inlineGameWidth)+'px');
 const instrumentHeight = Math.max(hasBox(pin)?rect(pin).height:36,hasBox(net)?rect(net).height:10);
 const gameBottom = baseBottom+(stacked?instrumentHeight+gap:0);
 css(d,'--hud-game-bottom',Math.ceil(gameBottom)+'px');
 const gameHeight = hasBox(game)?rect(game).height:0;
 const instrumentsTop = h-Math.max(baseBottom+instrumentHeight,gameBottom+gameHeight);
 let occupiedTop = instrumentsTop;
 // A bottom submenu/action group may occupy a real central gap; otherwise stack
 // a whole readable group above the instruments. Never shrink its labels to fit.
 const centerLeft = stacked ? edge.left : edge.left+(hasBox(game)?rect(game).width:0)+gap;
 const centerRight = w-edge.right-instrumentWidth-gap;
 let centerFree = !stacked && centerRight>centerLeft;
 const bottomGroup = (node,prefix,shown) => {
  if (!shown || !hasBox(node)) return;
  const r=rect(node), natural=Math.max(r.width,node.scrollWidth||0);
  const inline=centerFree && natural<=centerRight-centerLeft;
  const bottom=inline?baseBottom:Math.ceil(h-occupiedTop+gap);
  const available=Math.min(r.width,usableWidth);
  const left=inline?Math.max(centerLeft,Math.min((w-available)/2,centerRight-available)):edge.left+(usableWidth-available)/2;
  css(d,'--hud-'+prefix+'-bottom',bottom+'px'); css(d,'--hud-'+prefix+'-left',Math.round(left)+'px');
  occupiedTop=Math.min(occupiedTop,h-bottom-r.height); centerFree=false;
 };
 const actionChildren=[...context.children].filter(n=>n.id!=='live-actions'&&rendered(n)&&(n.id!=='navigator-dock'||[...n.children].some(c=>rendered(c)&&c.childElementCount>0)));
 const actions=actionChildren.length>0;
 d.toggleAttribute('data-oz-hud-context-actions',actions);
 bottomGroup(sub,'sub',subVisible&&!subTop); bottomGroup(context,'context-action',actions);
 let top=Math.max(headerBottom,navTop+rect(nav).height,subTop?navTop+rect(sub).height:0), noticeReserve=0;
 for (const message of [id('memory-restore-result'),id('memory-warning'),id('app-update')].filter(hasBox)) {
  css(message,'--hud-notice-top',Math.ceil(top+6)+'px'); const reserve=rect(message).height+6; top+=reserve;noticeReserve+=reserve;
 }
 const pad=w<600?8:16, referenceGap=w>=960?Math.min(28,h*.035):0;
 css(d,'--hud-content-top',Math.ceil(top+pad+referenceGap)+'px');
 css(d,'--hud-content-bottom',Math.ceil(h-occupiedTop+pad+referenceGap)+'px');
 const route=controller?.route?.()||{},owner=controller?.owner?.();
 let fits=false;
 if(owner&&retained?.owner===owner&&(!route.owner||route.owner===owner)&&isDetail(route)) {
  const prospective=prospectivePeerSubmenu(d,sub);
  if(prospective) {
   const atTop=navInline&&navNatural+gap+prospective.natural<=topRight-topLeft;
   let limit=instrumentsTop,free=!stacked&&centerRight>centerLeft;
   const reserveBottom=(natural,height)=>{
    const inline=free&&natural<=centerRight-centerLeft;
    const bottom=inline?baseBottom:Math.ceil(h-limit+gap);
    limit=Math.min(limit,h-bottom-height);free=false;
   };
   if(!atTop)reserveBottom(prospective.natural,prospective.height);
   if(actions&&hasBox(context))reserveBottom(Math.max(rect(context).width,context.scrollWidth||0),rect(context).height);
   const prospectiveTop=Math.max(headerBottom,navTop+rect(nav).height,atTop?navTop+prospective.height:0)+noticeReserve;
   // The required peer submenu is included even while the current single-pane
   // controller hides it. Showing/hiding that group cannot change eligibility.
   const prospectiveHeight=h-Math.ceil(prospectiveTop+pad+referenceGap)-Math.ceil(h-limit+pad+referenceGap);
   fits=canSplit(prospectiveHeight);
  }
 }
 if(setSplit(route,owner,fits)) {
  Promise.resolve(controller?.refresh?.()).catch(console.error);
  // The original controller synchronously exposes the retained list/menu.
  // Settle their actual placement before paint; later async updates still queue.
  if(!reflowing)layout(true);
 }
}
function apply(enabled) {
 const device=id('device'), pin=id('oz51-pin-bar'), host=id('oz-hud-pin-anchor');
 if (!device || !pin || !host) return;
 if (enabled) {
  device.setAttribute('data-oz-hud',''); host.hidden=false;
  move(pin,host); move(id('navControls'),id('content'),id('content')?.firstChild);
  move(id('explore-tabs'),id('main-submenus'));
  move(id('spot-radar-range'),id('gamebar-context'));
  move(id('spot-expression-gamebar'),id('oz-hud-gamebar-slot'));
  syncOwnedGroups();
 } else {
  restoreNodes(); host.hidden=true; device.removeAttribute('data-oz-hud');
  for (const attr of [...device.attributes].map(a=>a.name)) if (attr.startsWith('data-oz-hud-')) device.removeAttribute(attr);
  for (const name of [...device.style]) if (name.startsWith('--hud-')) device.style.removeProperty(name);
  for (const notice of [id('memory-restore-result'),id('memory-warning'),id('app-update')]) notice?.style.removeProperty('--hud-notice-top');
  if (controller?.route?.().screen!=='peers' && id('peers')) id('peers').hidden=true;
  for (const [dialog] of anchoredDialogs) clearDialogGeometry(dialog);
 }
 id('oz-hud-toggle')?.setAttribute('aria-pressed',String(enabled)); label();
 if (enabled) syncHud068Route(controller?.route?.()||{},controller?.owner?.());
 queueLayout();
}
export function installHud068(options) {
 controller=options;
 const device=id('device'), toggle=id('oz-hud-toggle'); if (!device || !toggle) return;
 id('oz-gamebar-scope').onclick=()=>{const kind=device.getAttribute('data-oz-game-context');if(kind){scopeChoice=scopeChoice==='persona'?kind:'persona';syncScope();queueLayout();}};
 apply(readPreference());
 toggle.onclick=()=>{
  const top=hud068ScrollHost()?.scrollTop||0, enabled=!isHud();
  apply(enabled);savePreference(enabled);
  Promise.resolve(options.refresh()).catch(console.error).finally(()=>requestAnimationFrame(()=>{const host=hud068ScrollHost();if(host)host.scrollTop=top;queueLayout();}));
 };
 const resize=new ResizeObserver(queueLayout);
 for(const node of [device,id('chrome'),id('main-submenus'),id('client-navigation'),id('oz-hud-gamebar-slot'),id('gamebar-expressions'),id('persona-gamebar'),id('spot-gamebar'),id('oz47-topic-gamebar'),id('gamebar-context'),id('spot-radar-range'),id('oz-hud-pin-anchor'),id('app-update'),id('memory-restore-result'),id('memory-warning')]) if(node)resize.observe(node);
 const mutations=new MutationObserver(queueLayout);
 mutations.observe(device,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','aria-pressed','class','dir','disabled','inert','open','data-screen']});
 addEventListener('resize',queueLayout);
 window.visualViewport?.addEventListener('resize',queueLayout);
 window.visualViewport?.addEventListener('scroll',queueLayout);
 addEventListener('oz:language',()=>{label();queueLayout();});
 addEventListener('hashchange',queueLayout);
 queueLayout();
}

function clearDialogGeometry(dialog) {
 dialog.removeAttribute('data-oz-hud-anchored'); dialog.removeAttribute('data-oz-hud-down');
 for(const name of [...dialog.style]) if(name.startsWith('--hud-dialog-'))dialog.style.removeProperty(name);
}
function anchorLocator(anchor) {
 if(anchor.id) return ()=>id(anchor.id);
 const root=anchor.parentElement?.closest('[id]')||anchor.closest('dialog');
 const keys=['data-expression','data-oz47-hud','data-spot-expression','data-pick','data-filter','data-roles-popup','data-pc'];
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
 if(!anchor){dialog.close();return;}
 const edge=edges(), viewport=edge.viewport;
 const left=viewport.left+edge.left,right=viewport.right-edge.right,top=viewport.top+edge.top,bottom=viewport.bottom-edge.bottom;
 dialog.setAttribute('data-oz-hud-anchored','');
 const anchorRect=rect(anchor), gap=8;
 const below=Math.max(0,bottom-anchorRect.bottom-gap),above=Math.max(0,anchorRect.top-gap-top);
 const naturalHeight=Math.min(dialog.scrollHeight||rect(dialog).height,360);
 let down=anchorRect.top<(top+bottom)/2;
 if((down?below:above)<Math.min(180,naturalHeight)&&(down?above:below)>(down?below:above))down=!down;
 const available=Math.max(48,down?below:above);
 css(dialog,'--hud-dialog-height',Math.floor(available)+'px');
 css(dialog,'--hud-dialog-width',Math.max(0,right-left)+'px');
 dialog.toggleAttribute('data-oz-hud-down',down);
 const width=Math.min(rect(dialog).width||440,right-left);
 const rightAligned=anchor.id==='personaSwitch'||anchor.id==='oz51-pin-switch'||anchor.closest('#chrome');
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
 if(!isHud()||!dialog?.open||!anchor?.closest?.('#chrome,#context-dock,#chat-transmitter,#main-submenus,dialog[data-oz-hud-anchored]'))return;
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

/* OZ resource 076 */
