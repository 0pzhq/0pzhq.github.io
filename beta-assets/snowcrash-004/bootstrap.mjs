/* OZ Snow Crash 004 + 006 betas: document-local attachment to hosting contract 1.
   No production component, manifest, worker or client resource is changed. */
import mount004 from './oz-fold-004.mjs';
import mount006 from '../snowcrash-006/oz-fold-006.mjs';

const variants = [
  {slug: 'beta', fold: '004', mount: mount004},
  {slug: 'beta2', fold: '006', mount: mount006},
];
const betaEntries = new Map();
const betaResources = new Map();
for (const variant of variants) {
  const {slug, fold} = variant;
  const base = `/beta-assets/snowcrash-${fold}/`;
  for (const path of [`/${slug}.html`, `/${slug}`, `/${slug}/`]) {
    betaEntries.set(path, variant);
  }
  for (const path of [`${slug}.html.page.json`, `${slug}.page.json`, `${slug}/page.json`]) {
    betaResources.set('/oz-031/routes/' + path, base + 'route.json');
  }
  betaResources.set(`/assets/oz-snowcrash-${fold}-beta.mjs`, base + `oz-fold-${fold}.mjs`);
}
const entry = betaEntries.get(location.pathname);

// Pages may serve an HTML document at its extensionless address. Keep one
// runtime route identity, while accepting either public entry address.
if (entry && location.pathname !== `/${entry.slug}.html`) {
  history.replaceState(history.state, '', `/${entry.slug}.html` + location.search + location.hash);
}

// The full static English page is useful before the native runtime is ready.
// The native route initializer destroys this instance when it mounts its copy.
const initial = new AbortController();
const initialRoot = document.getElementById('oz-web-root');
const initialKiosk = initialRoot?.querySelector('#kiosk');
try {
  entry?.mount({document: {body: initialRoot}, signal: initial.signal});
} catch (error) {
  console.warn('OZ beta first frame', error);
}
// Retire the static first frame even if the first native destination is a
// different page. Observe the root only: fold artwork lives inside the kiosk.
if (initialRoot && initialKiosk) {
  const firstFrameObserver = new MutationObserver(() => {
    if (initialRoot.contains(initialKiosk)) return;
    initial.abort();
    firstFrameObserver.disconnect();
  });
  firstFrameObserver.observe(initialRoot, {childList: true});
}

function attachBeta(shipping) {
  const ordinaryURL = shipping.url;
  shipping.url = function (component, path) {
    if (component === 'web' && betaResources.has(path)) return betaResources.get(path);
    return ordinaryURL.call(this, component, path);
  };
  return shipping;
}

// boot.mjs creates ozShipping before its first await. Intercept that single
// assignment, then restore the normal data property immediately. Only the
// finite beta aliases above use this document's unregistered experimental files.
if (window.ozShipping) {
  attachBeta(window.ozShipping);
} else {
  Object.defineProperty(window, 'ozShipping', {
    configurable: true,
    enumerable: true,
    set(shipping) {
      Object.defineProperty(window, 'ozShipping', {
        value: attachBeta(shipping), writable: true, configurable: true, enumerable: true,
      });
    },
  });
}

// A fresh client document only knows registered website routes. Persist an
// equivalent production-home return before a reload can begin, while leaving
// the native runtime's in-memory beta return intact for the direct round trip.
// Traversing client history may consequently return to the normal homepage.
function persistRegisteredReturn() {
  if (!/^\/app\/?$/.test(location.pathname)) return;
  const state = history.state;
  const saved = state?.ozWebsiteReturn;
  if (typeof saved !== 'string' || !saved.startsWith('/') || saved.startsWith('//')) return;
  const url = new URL(saved, location.origin);
  if (url.origin !== location.origin || !betaEntries.has(url.pathname)) return;
  try {
    history.replaceState({...state, ozWebsiteReturn: '/' + url.search + url.hash}, '');
  } catch { /* Leave the native runtime usable if history cannot be updated. */ }
}
let returnQueued = false;
function queueRegisteredReturn() {
  if (returnQueued) return;
  returnQueued = true;
  queueMicrotask(() => { returnQueued = false; persistRegisteredReturn(); });
}
// Watch surface changes during initialization as well as normal navigation.
const surfaceObserver = new MutationObserver(queueRegisteredReturn);
surfaceObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['data-oz-surface']});

await import('/_oz/boot.mjs');
// Register AFTER native boot: a native DOM event may run a microtask checkpoint
// between listeners. Native return/history handlers must run before ours.
for (const event of ['oz:client-ready', 'oz:enter-client', 'hashchange', 'popstate']) {
  addEventListener(event, queueRegisteredReturn);
}
// Bubbling phase follows the native document click handler.
document.addEventListener('click', queueRegisteredReturn);
queueRegisteredReturn();
