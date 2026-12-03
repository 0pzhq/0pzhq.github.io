// Shared website scene continuity. The client and the host contract are unchanged.
import {stageFor} from "../oz-031/oz-pnb-stage.mjs";
export default function ({document, window, requestAnimationFrame, signal}) {
  const root = document.querySelector('.oz32-page');
  if (!root) return;
  const stage=stageFor(root);
  const portals = [...root.querySelectorAll('[data-oz-context-entry]')].map(link => ({
    link, href: link.getAttribute('href'), label: link.getAttribute('aria-label'),
    word: link.querySelector('.portal-word'), wordHTML: link.querySelector('.portal-word')?.innerHTML,
    firstText: link.firstChild?.nodeType === 3 ? link.firstChild.nodeValue : null
  }));
  const copyNode = root.querySelector('[data-oz65-copy]');
  const copy = copyNode ? JSON.parse(copyNode.textContent) : {};
  const text = (key, values = {}) => (copy[key] || key).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  const data = root.querySelector('[data-oz64-dynamic-scenes]');
  const dynamic = data ? JSON.parse(data.textContent) : {};
  const normalize = value => String(value || '').replace(/\s+/g, ' ').trim();
  const set = (element, name, value) => {
    if (value === null) element.removeAttribute(name);
    else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  };

  function selectedScene() {
    try {
      const hash=stage && stage.phase!=='committed' && stage.destination ? new URL(stage.destination,location.href).hash : location.hash;
      const anchor = root.querySelector('#' + CSS.escape(decodeURIComponent(hash.slice(1))));
      return anchor?.closest('[data-oz32-topic][data-oz-scene-label]') || null;
    } catch { return null; }
  }

  function syncPosition() {
    if (!root.isConnected) return;
    const scene = selectedScene();
    root.setAttribute('data-oz-position-applied', '');
    for (const preview of root.querySelectorAll('.oz64-scene-context')) {
      preview.toggleAttribute('data-oz-selected', preview === scene);
    }
    const id = scene?.dataset.oz32Topic;
    const label = scene?.dataset.ozSceneLabel;
    for (const item of portals) {
      const {link, word} = item;
      const caption = link.querySelector('[data-oz-context-topic]');
      set(link, 'href', id ? '/app/?topic=' + encodeURIComponent(id) : item.href);
      set(link, 'data-canonical', id || null);
      set(link, 'aria-label', id ? text('Enter OZ · {topic}', {topic: label}) : item.label);
      if (caption) {
        const value = id ? (copyNode ? text('{topic}', {topic: label}) : ' · ' + label) : '';
        if (caption.textContent !== value) caption.textContent = value;
      }
      if (word) {
        if (id) {
          const value = text('ENTER OZ');
          if (word.textContent !== value) word.textContent = value;
        } else if (word.innerHTML !== item.wordHTML) word.innerHTML = item.wordHTML;
      } else {
        const first = link.firstChild;
        const value = id ? text('ENTER OZ') : item.firstText;
        if (first?.nodeType === 3 && first.nodeValue !== value) first.nodeValue = value;
      }
    }
    if ((!stage || stage.phase==='committed') && scene?.classList.contains('oz64-scene-context')) scene.focus({preventScroll: true});
  }

  function syncDynamic() {
    if (!root.isConnected) { observer?.disconnect(); return; }
    for (const link of root.querySelectorAll('a.oz32-dream[data-topic-id]')) {
      if (link.hasAttribute('data-oz-scene-link')) continue;
      const href = dynamic[link.dataset.topicId + '\n' + normalize(link.textContent)];
      if (href) {
        set(link, 'href', href);
        set(link, 'data-oz-scene-link', href.split('#')[1]);
      }
    }
  }

  // This observer only reconciles dynamically opened kiosk invitations.
  const observer = Object.keys(dynamic).length ? new MutationObserver(syncDynamic) : null;
  observer?.observe(root.querySelector('#panel-body') || root, {childList: true, subtree: true});
  signal?.addEventListener('abort', () => observer?.disconnect(), {once: true});
  window.addEventListener('oz:website-position', syncPosition);
  window.addEventListener('hashchange', syncPosition);
  syncDynamic();
  syncPosition();
  requestAnimationFrame(syncPosition);
  if(stage)stage.defer(()=>({finalize(){if(!signal?.aborted)syncPosition();}}),{reversible:true});
}

/* OZ resource 102 */
