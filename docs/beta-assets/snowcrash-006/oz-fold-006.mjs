/* OZ homepage · Fold 006
   A neighborhood map. Each use-case tab is a scene: an invented street map, a reach radius, 3–5 geo pins.
   People stand on the pins as silhouettes; one person can have two pins, one per persona (home and work).
   Every person carries a few topics. When two pins share a topic, it lights on both and a route runs along the
   streets from one pin to the other: you could find, you could be found, you could connect.
   Every scene is an illustration — invented streets, no names, counts, times or live presence. */
// The map and scene choreography are Fold 006; lifetime belongs to the native website page.
let activeInstance = null;

export default function initializeFold006(ctx = {}) {
  const document = globalThis.document;
  const window = globalThis.window;
  activeInstance?.destroy();
  if (window.ozFold006?.destroy) window.ozFold006.destroy();
  const root = ctx.document?.body;
  const signal = ctx.signal;
  if (!root?.querySelector || signal?.aborted) return;

  let disposed = false, layoutRaf = 0;
  const observers = new Set(), listeners = [], generated = [];
  const originalStyles = new Map(), originalHighlights = new Map();
  let originalFold = null;
  const layoutProperties = ['--f6-tabs-top', '--f6-fold-h', '--f6-rails-top'];
  const listen = (target, event, callback, options) => {
    target.addEventListener(event, callback, options);
    listeners.push(() => target.removeEventListener(event, callback, options));
  };
  const observe = (observer, target, options) => {
    observers.add(observer);
    observer.observe(target, options);
    return observer;
  };
  const highlight = (element, lit) => {
    if (!originalHighlights.has(element)) originalHighlights.set(element, element.classList.contains('oz-f6-lit'));
    element.classList.toggle('oz-f6-lit', lit);
  };

  const NS = 'http://www.w3.org/2000/svg';
  const C = { you: '#f3d98b', blue: '#c3dced', peach: '#f5bfaa', lav: '#d4c9f6', mint: '#b6d8ca', route: '#d8f47a', street: '#8fb6bf' };
  const VERB = { find: '<i>you could</i> <b>find</b>', found: '<i>you could</i> <b>be found</b>', connect: '<i>you could</i> <b>connect</b> <i>them</i>' };
  const GRID = [8, 6];

  // ---- scenes: pins sit on street corners [column, row] of an 8 × 6 grid -----------------------------
  // person: [role, color, isYou]; pin: [person, persona, col, row, topics]; route: [from pin, to pin, topic, verb, menu]
  const SCENES = [
    { tab: 'Start a band', seed: 7, center: 0,
      people: { you: ['you', 'you', 1], nb: ['someone near you', 'blue'], fd: ['a new founder', 'peach'], ng: ['your neighbor', 'lav'] },
      pins: [['you', 'as a songwriter', 2, 4, ['music', 'cooking']], ['you', 'as a designer', 5, 1, ['design', 'startups']],
        ['nb', 'as a guitarist', 5, 4, ['music', 'cycling']], ['fd', 'as a first-time founder', 7, 3, ['startups', 'coffee']], ['ng', 'as a retired teacher', 0, 2, ['chess', 'gardens']]],
      routes: [[0, 2, 'music', 'find', '/interests/'], [3, 1, 'startups', 'found', '/opportunities/']] },
    { tab: 'Grandma’s recipe', seed: 19, center: 1,
      people: { st: ['someone near you', 'blue'], you: ['you', 'you', 1], rn: ['someone', 'mint'] },
      pins: [['st', 'as a student cook', 5, 2, ['cooking', 'soup']], ['you', 'as a grandchild', 2, 3, ['cooking', 'family']],
        ['you', 'as an early runner', 1, 1, ['running', 'mornings']], ['rn', 'as a slow runner', 6, 4, ['running', 'dogs']]],
      routes: [[0, 1, 'cooking', 'found', '/intentions/'], [2, 3, 'running', 'find', '/intentions/']] },
    { tab: 'Morning walks', seed: 31, center: 2,
      people: { ng: ['your neighbor', 'lav'], cl: ['your colleague', 'peach'], you: ['you', 'you', 1] },
      pins: [['ng', 'as an early riser', 1, 3, ['walking', 'dogs']], ['cl', 'new in town', 6, 3, ['walking', 'design']],
        ['you', 'knows them both', 3, 1, ['walking', 'coffee']], ['cl', 'at the office', 7, 5, ['design', 'lunch']]],
      routes: [[0, 1, 'walking', 'connect', '/geo/']], bridge: 2 },
    { tab: 'Grandma’s language', seed: 43, center: 0,
      people: { you: ['you', 'you', 1], fa: ['someone far away', 'blue'], nb: ['someone near you', 'mint'] },
      pins: [['you', 'as a learner', 3, 3, ['Hebrew', 'cooking']], ['fa', 'as a native speaker', 7, 0, ['Hebrew', 'music'], 'far'],
        ['nb', 'as a home cook', 1, 4, ['cooking', 'gardens']]],
      routes: [[0, 1, 'Hebrew', 'find', '/local-virtual/'], [2, 0, 'cooking', 'found', '/intentions/']] },
    { tab: 'A first startup', seed: 57, center: 1,
      people: { fd: ['a new founder', 'peach'], you: ['you', 'you', 1], co: ['someone near you', 'mint'] },
      pins: [['fd', 'looking for a mentor', 6, 2, ['startups', 'product']], ['you', 'as a mentor', 3, 1, ['startups', 'design']],
        ['you', 'as a parent', 2, 4, ['football', 'kids']], ['co', 'as a youth coach', 5, 4, ['football', 'kids']]],
      routes: [[0, 1, 'startups', 'found', '/opportunities/'], [2, 3, 'football', 'find', '/interests/']] },
  ];
  const SR_TEXT = 'An illustrated neighborhood: people on map pins, each with a few topics. When two pins share a topic, OZ connects them. Choose a use case to see a scene.';

  // ---- timing (ms) within one scene ----
  const DUR = 11800, ROUTE_AT = [1500, 5600], OUT_AT = 10900;
  const R_LIGHT = 600, R_DRAW = 1300, R_HOLD = 1900;

  // ---- helpers ----
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ramp = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
  const ease = x => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const bump = (d, w) => Math.max(0, 1 - Math.abs(d) / w);
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.append(e); return e; };
  const svg = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const SILHOUETTE = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="3.1" fill="currentColor"/><path d="M2.2 15c.4-3.6 2.9-5.6 5.8-5.6s5.4 2 5.8 5.6z" fill="currentColor"/></svg>';

  // ---- state ----
  let kiosk, points, intro, mast, down, layer, tabsEl, svgRoot, gMap, gReach, gPins, gRoutes, gTop, probe;
  let narrow = false, reduce = false, box = null, built = -1;
  let tags = [], cards = [], pinEls = [], routeEls = [], pulses = [], twin = null, bridgeEls = [];
  let sceneIx = 0, sceneT = 0, last = 0, raf = 0, paused = false, visible = true, started = false;
  const mqNarrow = window.matchMedia('(max-width: 1100px)');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------------------------------------------
  function build() {
    kiosk.dataset.ozFold = '006';
    if (intro && !intro.querySelector('.oz-f6-sr')) { const sr = el('p', 'oz-f6-sr', intro); generated.push(sr); sr.textContent = SR_TEXT; }

    tabsEl = el('div', 'oz-f6-tabs');
    generated.push(tabsEl);
    tabsEl.setAttribute('role', 'tablist');
    tabsEl.setAttribute('aria-label', 'Use cases');
    SCENES.forEach((sc, i) => {
      const b = el('button', 'oz-f6-tab', tabsEl);
      b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = sc.tab;
      listen(b, 'click', () => select(i));
      listen(b, 'keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); const j = (i + (e.key === 'ArrowRight' ? 1 : SCENES.length - 1)) % SCENES.length;
        select(j); tabsEl.children[j].focus();
      });
    });

    layer = el('div', 'oz-f6');
    generated.push(layer);
    layer.setAttribute('aria-hidden', 'true');
    kiosk.querySelector('.portal-core').after(layer);
    layer.after(tabsEl);
    svgRoot = svg('svg', { class: 'oz-f6-svg' }, layer);
    const defs = svg('defs', {}, svgRoot);
    const fade = svg('radialGradient', { id: 'oz-f6-fade', cx: '50%', cy: '50%', r: '50%' }, defs);
    svg('stop', { offset: '.62', 'stop-color': '#fff', 'stop-opacity': '1' }, fade);
    svg('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': '0' }, fade);
    const mask = svg('mask', { id: 'oz-f6-mask', maskUnits: 'userSpaceOnUse' }, defs);
    svg('rect', { id: 'oz-f6-mask-r', fill: 'url(#oz-f6-fade)' }, mask);
    const reach = svg('radialGradient', { id: 'oz-f6-reach' }, defs);
    svg('stop', { offset: '0', 'stop-color': '#8fd7c2', 'stop-opacity': '.10' }, reach);
    svg('stop', { offset: '1', 'stop-color': '#8fd7c2', 'stop-opacity': '.03' }, reach);
    const soft = svg('filter', { id: 'oz-f6-soft', x: '-200%', y: '-200%', width: '500%', height: '500%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '2.4' }, soft);
    const line = svg('filter', { id: 'oz-f6-line', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '3.2' }, line);

    gMap = svg('g', { mask: 'url(#oz-f6-mask)' }, svgRoot);
    gReach = svg('g', { mask: 'url(#oz-f6-mask)' }, svgRoot);
    gRoutes = svg('g', {}, svgRoot);
    gPins = svg('g', {}, svgRoot);
    gTop = svg('g', {}, svgRoot);
    for (let i = 0; i < 4; i++) {
      const g = svg('g', { opacity: '0' }, gTop);
      svg('circle', { r: '9', fill: C.route, opacity: '.7', filter: 'url(#oz-f6-soft)' }, g);
      svg('circle', { r: '3.2', fill: '#fbfff9' }, g);
      pulses.push(g);
    }
    probe = el('div', '', kiosk);
    generated.push(probe);
    probe.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:100svh;visibility:hidden;pointer-events:none';
  }

  // ---- geometry: the field box between the rails, under the tabs, above "What else could you want?" ----
  function railEdges(cx, k) {
    let left = 0, right = kiosk.clientWidth;
    for (const p of points ? points.querySelectorAll('.point') : []) {
      const r = p.getBoundingClientRect();
      if (!r.width) continue;
      const lb = (p.querySelector('.label') || p).getBoundingClientRect();
      if (r.left + r.width / 2 - k.left < cx) left = Math.max(left, lb.right - k.left);
      else right = Math.min(right, r.left - k.left);
    }
    return { left, right };
  }

  function layout() {
    if (disposed || !kiosk?.isConnected) return;
    narrow = mqNarrow.matches;
    const W = kiosk.clientWidth, k = kiosk.getBoundingClientRect();
    const h1 = intro && intro.querySelector('h1');
    const H = h1 ? h1.getBoundingClientRect().bottom - k.top : 110;
    kiosk.style.setProperty('--f6-tabs-top', Math.round(H + 12) + 'px');
    const T = H + 12 + tabsEl.offsetHeight + 8;
    if (narrow) {
      const headerBottom = mast ? mast.getBoundingClientRect().bottom - k.top : 60;
      const view = probe.offsetHeight || innerHeight;
      const mapH = clamp(view - T - 60, 430, 600);
      const foldH = T + mapH + 60;
      box = { l: 6, t: T, w: W - 12, h: mapH };
      kiosk.style.setProperty('--f6-fold-h', Math.round(foldH) + 'px');
      kiosk.style.setProperty('--f6-rails-top', Math.max(0, Math.round(foldH - headerBottom)) + 'px');
    } else {
      kiosk.style.removeProperty('--f6-fold-h');
      kiosk.style.removeProperty('--f6-rails-top');
      const P = down ? down.getBoundingClientRect().top - k.top : kiosk.clientHeight - 50;
      const e = railEdges(W / 2, k);
      const l = e.left + 18, r = e.right - 18;
      box = { l, t: T, w: r - l, h: P - 8 - T };
    }
    const mr = svgRoot.querySelector('#oz-f6-mask-r');
    mr.setAttribute('x', box.l - box.w * .1); mr.setAttribute('y', box.t - box.h * .14);
    mr.setAttribute('width', box.w * 1.2); mr.setAttribute('height', box.h * 1.28);
    built = -1;
    render();
  }

  // ---- one scene: streets, reach, pins, people, routes -------------------------------------------
  function buildScene(sc) {
    for (const g of [gMap, gReach, gRoutes, gPins]) g.replaceChildren();
    for (const e of [...cards, ...tags]) e.remove();
    cards = []; tags = []; pinEls = []; routeEls = []; twin = null; bridgeEls = [];
    const R = rng(sc.seed), b = box;
    // street grid with a little irregularity, one avenue, a river, a park
    const xs = [...Array(GRID[0])].map((_, i) => b.l + b.w * ((i + .5) / GRID[0] + (R() - .5) * .03));
    const ys = [...Array(GRID[1])].map((_, j) => b.t + b.h * ((j + .5) / GRID[1] + (R() - .5) * .04));
    const ext = 30;
    const park = { i: 1 + Math.floor(R() * 5), j: Math.floor(R() * 4) };
    svg('rect', { x: xs[park.i] + 5, y: ys[park.j] + 5, width: xs[park.i + 1] - xs[park.i] - 10, height: ys[park.j + 1] - ys[park.j] - 10, rx: 6, fill: '#2e5a46', opacity: '.22' }, gMap);
    const ry = b.t + b.h * (.25 + R() * .5);
    svg('path', { d: `M${b.l - ext},${ry} C${b.l + b.w * .3},${ry - b.h * .25} ${b.l + b.w * .6},${ry + b.h * .3} ${b.l + b.w + ext},${ry - b.h * .05}`,
      fill: 'none', stroke: '#1f4e63', 'stroke-width': narrow ? 10 : 16, opacity: '.55', 'stroke-linecap': 'round' }, gMap);
    for (const x of xs) svg('line', { x1: x, y1: b.t - ext, x2: x, y2: b.t + b.h + ext, stroke: C.street, 'stroke-width': 4, opacity: '.10' }, gMap);
    for (const y of ys) svg('line', { x1: b.l - ext, y1: y, x2: b.l + b.w + ext, y2: y, stroke: C.street, 'stroke-width': 4, opacity: '.10' }, gMap);
    for (const x of xs) svg('line', { x1: x, y1: b.t - ext, x2: x, y2: b.t + b.h + ext, stroke: C.street, 'stroke-width': .7, opacity: '.22', 'stroke-dasharray': '3 6' }, gMap);
    for (const y of ys) svg('line', { x1: b.l - ext, y1: y, x2: b.l + b.w + ext, y2: y, stroke: C.street, 'stroke-width': .7, opacity: '.22', 'stroke-dasharray': '3 6' }, gMap);
    const a0 = Math.floor(R() * 3);
    svg('line', { x1: xs[a0], y1: b.t - ext, x2: xs[a0 + 5], y2: b.t + b.h + ext, stroke: C.street, 'stroke-width': 7, opacity: '.09' }, gMap);
    // small block lights: the city is full of other possibilities
    for (let n = 0; n < 34; n++) {
      const i = Math.floor(R() * (GRID[0] - 1)), j = Math.floor(R() * (GRID[1] - 1));
      const x = xs[i] + (xs[i + 1] - xs[i]) * (.2 + R() * .6), y = ys[j] + (ys[j + 1] - ys[j]) * (.2 + R() * .6);
      svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.8 + R() * 1.1).toFixed(2), fill: '#cfe7df', opacity: (.08 + R() * .16).toFixed(2) }, gMap);
    }

    // pins on street corners; a 'far' pin sits beyond the reach, joined online
    const pos = sc.pins.map(p => ({ x: xs[p[2]], y: ys[p[3]], far: p[5] === 'far' }));
    const near = pos.filter(p => !p.far);
    const cpin = { x: near.reduce((a, p) => a + p.x, 0) / near.length, y: near.reduce((a, p) => a + p.y, 0) / near.length };
    const reach = Math.max(...near.map(p => Math.hypot(p.x - cpin.x, p.y - cpin.y))) + (narrow ? 22 : 34);
    svg('circle', { cx: cpin.x, cy: cpin.y, r: reach, fill: 'url(#oz-f6-reach)', stroke: '#8fd7c2', 'stroke-width': 1, 'stroke-dasharray': '4 6', opacity: '.75' }, gReach);
    svg('circle', { cx: cpin.x, cy: cpin.y, r: 3, fill: '#8fd7c2', opacity: '.5' }, gReach);

    // the same person on two pins: a quiet dotted tie between their pins
    const byPerson = {};
    sc.pins.forEach((p, i) => (byPerson[p[0]] = byPerson[p[0]] || []).push(i));
    for (const [pk, list] of Object.entries(byPerson)) if (list.length > 1) {
      const [a, c] = list.map(i => pos[i]);
      const col = colorOf(sc.people[pk]);
      twin = svg('path', { d: `M${a.x},${a.y} Q${(a.x + c.x) / 2 + (c.y - a.y) * .25},${(a.y + c.y) / 2 - (c.x - a.x) * .25} ${c.x},${c.y}`,
        fill: 'none', stroke: col, 'stroke-width': 1.2, 'stroke-dasharray': '1 5', 'stroke-linecap': 'round', opacity: '0' }, gReach);
    }

    // routes along the streets (or a light arc online, for the far pin)
    for (const r of sc.routes) {
      const A = pos[r[0]], B = pos[r[1]];
      let d;
      if (A.far || B.far) d = `M${A.x},${A.y} Q${(A.x + B.x) / 2 - (B.y - A.y) * .35},${(A.y + B.y) / 2 + (B.x - A.x) * .1} ${B.x},${B.y}`;
      else {
        const horizFirst = Math.abs(B.x - A.x) > Math.abs(B.y - A.y);
        const cx = horizFirst ? B.x : A.x, cy = horizFirst ? A.y : B.y;
        const rad = 14, dx1 = Math.sign(cx - A.x), dy1 = Math.sign(cy - A.y), dx2 = Math.sign(B.x - cx), dy2 = Math.sign(B.y - cy);
        d = `M${A.x},${A.y} L${cx - dx1 * rad},${cy - dy1 * rad} Q${cx},${cy} ${cx + dx2 * rad},${cy + dy2 * rad} L${B.x},${B.y}`;
      }
      const online = A.far || B.far;
      const base = svg('path', { d, fill: 'none', stroke: C.route, 'stroke-width': 1, 'stroke-dasharray': online ? '2 6' : '0', opacity: '0' }, gRoutes);
      const glow = svg('path', { d, fill: 'none', stroke: C.route, 'stroke-width': 7, 'stroke-linecap': 'round', filter: 'url(#oz-f6-line)', opacity: '0' }, gRoutes);
      const lit = svg('path', { d, fill: 'none', stroke: C.route, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': online ? '6 5' : '0', opacity: '0' }, gRoutes);
      const len = lit.getTotalLength();
      if (!online) for (const e of [lit, glow]) e.setAttribute('stroke-dasharray', `${len} ${len}`);
      else glow.setAttribute('stroke-dasharray', `${len} ${len}`);
      const tag = el('span', 'oz-f6-tag', layer);
      tag.innerHTML = VERB[r[3]]; tag.style.setProperty('--rc', C.route);
      tags.push(tag);
      routeEls.push({ base, glow, lit, len, online, tag, r });
    }

    // the person who knows both: dotted ties to the two people they could introduce
    if (sc.bridge != null) for (const end of [sc.routes[0][0], sc.routes[0][1]]) {
      const A = pos[sc.bridge], B = pos[end];
      bridgeEls.push(svg('path', { d: `M${A.x},${A.y} Q${(A.x + B.x) / 2},${Math.min(A.y, B.y) - 30} ${B.x},${B.y}`, fill: 'none', stroke: C.you,
        'stroke-width': 1.3, 'stroke-dasharray': '1 5', 'stroke-linecap': 'round', opacity: '0' }, gRoutes));
    }

    // pins and people cards
    sc.pins.forEach((p, i) => {
      const person = sc.people[p[0]], col = colorOf(person), q = pos[i];
      const g = svg('g', { transform: `translate(${q.x} ${q.y})`, opacity: '0' }, gPins);
      svg('ellipse', { cx: 0, cy: 1, rx: 7, ry: 2.4, fill: '#000', opacity: '.45' }, g);
      const ring = svg('circle', { cx: 0, cy: 0, r: 5, fill: 'none', stroke: col, 'stroke-width': 1.4, opacity: '0' }, g);
      const body = svg('g', {}, g);
      svg('path', { d: 'M0,0 C-2,-6 -9,-10 -9,-17 A9,9 0 1 1 9,-17 C9,-10 2,-6 0,0Z', fill: col, stroke: '#08131a', 'stroke-width': 1.2 }, body);
      svg('circle', { cx: 0, cy: -17, r: 3.4, fill: '#08131a' }, body);
      const card = el('div', 'oz-f6-card', layer);
      const who = el('div', 'oz-f6-who' + (person[2] ? ' is-you' : ''), card);
      who.style.setProperty('--pc', col);
      who.innerHTML = SILHOUETTE; el('span', '', who).textContent = person[0];
      el('span', 'oz-f6-persona', card).textContent = p[1];
      const chips = el('div', 'oz-f6-chips', card);
      const chipEls = p[4].map(t => { const c = el('span', 'oz-f6-chip', chips); c.textContent = t; return c; });
      cards.push(card);
      pinEls.push({ g, ring, body, card, chipEls, q, topics: p[4] });
    });
    placeCards(pos);
  }
  const colorOf = person => person[2] ? C.you : C[person[1]] || C.mint;

  function placeCards(pos) {
    const placed = [];
    const PAD = 8;
    const hit = (a, b) => a.l < b.r + PAD && a.r > b.l - PAD && a.t < b.b + PAD / 2 && a.b > b.t - PAD / 2;
    const k = kiosk.getBoundingClientRect();
    const tabsR = tabsEl.getBoundingClientRect();
    placed.push({ l: tabsR.left - k.left, r: tabsR.right - k.left, t: tabsR.top - k.top, b: tabsR.bottom - k.top + 4 });
    pinEls.forEach(pe => {
      const card = pe.card, q = pe.q;
      card.classList.remove('is-below');
      const w = card.offsetWidth, h = card.offsetHeight;
      const opts = [];
      for (const dx of [0, -.42, .42, -.75, .75]) for (const below of [false, true]) {
        const x = clamp(q.x + dx * w, box.l + w / 2, box.l + box.w - w / 2);
        const t = below ? q.y + 10 : q.y - 30 - h;
        opts.push({ x, below, b: { l: x - w / 2, r: x + w / 2, t, b: t + h } });
      }
      // Score padded intersection areas, never negative values from boxes which only nearly touch.
      const score = o => (o.b.t < box.t - 6 || o.b.b > box.t + box.h + 6 ? 1e6 : 0)
        + placed.reduce((acc, z) => acc
          + Math.max(0, Math.min(o.b.r, z.r + PAD) - Math.max(o.b.l, z.l - PAD))
          * Math.max(0, Math.min(o.b.b, z.b + PAD / 2) - Math.max(o.b.t, z.t - PAD / 2)), 0);
      let best = opts[0], bs = score(best);
      for (const o of opts) { const sc2 = score(o); if (sc2 < bs - .5) { best = o; bs = sc2; } if (bs === 0) break; }
      const bx = best.b;
      card.classList.toggle('is-below', best.below);
      card.style.left = best.x + 'px'; card.style.top = (best.below ? q.y + 10 : q.y - 30) + 'px';
      placed.push(bx);
    });
    // verbs: at the middle of each route, nudged off the line
    routeEls.forEach(re => {
      re.tag.style.left = '0px'; re.tag.style.top = '0px';
      const w = re.tag.offsetWidth, h = re.tag.offsetHeight;
      let pick = null, fb = null;
      for (const f of [.5, .38, .62, .27, .73, .18, .82]) {
        const m = re.lit.getPointAtLength(re.len * f);
        for (const [ox, oy] of [[-w / 2, -h - 6], [-w / 2, 8], [10, -h / 2], [-w - 10, -h / 2]]) {
          const l = clamp(m.x + ox, box.l, box.l + box.w - w), t = clamp(m.y + oy, box.t, box.t + box.h - h);
          const b = { l, r: l + w, t, b: t + h };
          if (!fb) fb = b;
          if (!placed.some(o => hit(b, o))) { pick = b; break; }
        }
        if (pick) break;
      }
      pick = pick || fb;
      re.tag.style.left = pick.l + 'px'; re.tag.style.top = pick.t + 'px';
      placed.push(pick);
    });
  }

  // ---- the scene over time --------------------------------------------------------------------------
  let pulseIx = 0;
  function pulse(re, q) {
    for (const [back, a] of [[0, 1], [14, .45], [28, .18]]) {
      if (pulseIx >= pulses.length) return;
      const d = clamp(q * re.len - back, 0, re.len);
      if (q * re.len - back <= 0) continue;
      const p = re.lit.getPointAtLength(d), g = pulses[pulseIx++];
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${(1 - back / 50).toFixed(2)})`);
      g.setAttribute('opacity', a);
    }
  }

  function render() {
    if (disposed || !box) return;
    const sc = SCENES[sceneIx];
    if (built !== sceneIx) {
      built = sceneIx; buildScene(sc);
      [...tabsEl.children].forEach((b, i) => { b.setAttribute('aria-selected', String(i === sceneIx)); b.tabIndex = i === sceneIx ? 0 : -1; });
      const sel = tabsEl.children[sceneIx];
      if (sel && tabsEl.scrollWidth > tabsEl.clientWidth) tabsEl.scrollTo({ left: sel.offsetLeft - (tabsEl.clientWidth - sel.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    const u = reduce ? 9000 : sceneT;
    tabsEl.children[sceneIx].style.setProperty('--p', reduce ? 0 : (u / DUR).toFixed(3));
    const out = 1 - ramp(u, OUT_AT, DUR - 120);
    gMap.setAttribute('opacity', (ramp(u, 0, 500) * out).toFixed(3));
    gReach.setAttribute('opacity', (ramp(u, 250, 800) * out).toFixed(3));
    if (twin) twin.setAttribute('opacity', (.75 * ramp(u, 700, 1300) * out).toFixed(3));

    // which topic each pin is showing right now
    const onTopic = new Map(), lit = new Set(['/geo/']);
    if (sc.pins.some((p, i) => sc.pins.findIndex(x => x[0] === p[0]) !== i)) lit.add('/personas/');
    pulseIx = 0;
    routeEls.forEach((re, ri) => {
      const s = u - ROUTE_AT[ri];
      const [a, bIx, topic, , nav] = re.r;
      const light = s >= 0 || reduce ? ramp(s, 0, 350) * out : 0;
      if (light > 0) { onTopic.set(a, topic); onTopic.set(bIx, topic); lit.add(nav); if (sc.bridge != null && ri === 0) onTopic.set(sc.bridge, topic); }
      if (ri === 0) for (const be of bridgeEls) be.setAttribute('opacity', (.85 * (reduce ? 1 : ramp(s, 0, 500)) * out).toFixed(3));
      const draw = reduce ? 1 : ease(ramp(s, R_LIGHT, R_LIGHT + R_DRAW));
      re.base.setAttribute('opacity', (re.online ? .4 * light : .25 * light).toFixed(3));
      re.lit.setAttribute('stroke-dashoffset', re.online ? (-u / 40 % 11).toFixed(1) : (re.len * (1 - draw)).toFixed(1));
      re.lit.setAttribute('opacity', ((re.online ? draw : (draw > 0 ? 1 : 0)) * .95 * out).toFixed(3));
      re.glow.setAttribute('stroke-dashoffset', (re.len * (1 - draw)).toFixed(1));
      re.glow.setAttribute('opacity', ((draw > 0 ? .3 + .5 * bump(s - R_LIGHT - R_DRAW, 900) : 0) * out).toFixed(3));
      if (!reduce && s > R_LIGHT && s < R_LIGHT + R_DRAW) pulse(re, ease((s - R_LIGHT) / R_DRAW));
      re.tag.style.opacity = (reduce ? 1 : ramp(s, R_LIGHT + 300, R_LIGHT + 900) * out).toFixed(3);
      re.tag.classList.toggle('is-on', s > R_LIGHT + R_DRAW - 200 && s < R_LIGHT + R_DRAW + R_HOLD);
      // the found pin answers when the route arrives
      const arrive = reduce ? 0 : bump(s - R_LIGHT - R_DRAW - 100, 500);
      const ring = pinEls[bIx].ring, k2 = clamp((s - R_LIGHT - R_DRAW) / 800, 0, 1);
      if (!reduce && k2 > 0 && k2 < 1) { ring.setAttribute('r', (5 + 18 * k2).toFixed(1)); ring.setAttribute('opacity', (.9 * (1 - k2)).toFixed(3)); }
      else ring.setAttribute('opacity', '0');
      pinEls[bIx].pop = Math.max(pinEls[bIx].pop || 0, arrive);
      pinEls[a].pop = Math.max(pinEls[a].pop || 0, reduce ? 0 : bump(s - R_LIGHT + 100, 400));
    });
    for (let i = pulseIx; i < pulses.length; i++) pulses[i].setAttribute('opacity', '0');

    // pins drop in one by one; people appear with them
    pinEls.forEach((pe, i) => {
      const a = reduce ? 1 : ease(ramp(u, 300 + i * 160, 700 + i * 160)) * out;
      const pop = pe.pop || 0; pe.pop = 0;
      pe.g.setAttribute('opacity', a.toFixed(3));
      pe.body.setAttribute('transform', `translate(0 ${((1 - a) * -14).toFixed(1)}) scale(${(1 + .22 * pop).toFixed(3)})`);
      pe.card.style.opacity = (reduce ? 1 : ramp(u, 500 + i * 160, 1000 + i * 160) * out).toFixed(3);
      const t = onTopic.get(i);
      pe.chipEls.forEach((c, j) => { c.classList.toggle('is-on', t === pe.topics[j]); c.classList.toggle('is-dim', !!t && t !== pe.topics[j]); });
    });

    const key = [...lit].sort().join(' ');
    if (key !== render.litKey) {
      render.litKey = key;
      for (const a of kiosk.querySelectorAll('.kiosk-nav > a, .nav-mobile .nav-pop > a')) {
        let path = a.getAttribute('href');
        try { path = new URL(path, window.location.href).pathname; } catch {}
        highlight(a, lit.has(path));
      }
      const rails = new Set(['where', lit.has('/personas/') ? 'persona' : '', lit.has('/interests/') ? 'curiosity' : '', lit.has('/intentions/') ? 'want' : '', lit.has('/opportunities/') ? 'need' : '', lit.has('/local-virtual/') ? 'filters' : '']);
      if (points) for (const p of points.querySelectorAll('.point')) highlight(p, rails.has(p.dataset.id));
    }
  }

  // ---- clock: continuous, stopped while hidden, away from the fold or behind a panel ----
  function select(i) {
    if (disposed || !started) return;
    sceneIx = i; sceneT = 0; render(); wake();
  }
  function canAnimate() {
    return started && !disposed && !paused && !reduce && visible && !document.hidden
      && kiosk.isConnected && !kiosk.classList.contains('has-panel');
  }
  function tick(now) {
    raf = 0;
    if (disposed) return;
    if (!kiosk.isConnected) { destroy(); return; }
    if (!canAnimate()) { last = 0; return; }
    const dt = last ? Math.min(64, now - last) : 0;
    last = now;
    sceneT += dt;
    if (sceneT >= DUR) { sceneT -= DUR; sceneIx = (sceneIx + 1) % SCENES.length; }
    render();
    if (canAnimate()) raf = requestAnimationFrame(tick);
  }
  function wake() {
    if (disposed) return;
    if (started && !kiosk.isConnected) { destroy(); return; }
    if (!canAnimate()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; last = 0;
      return;
    }
    if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
  }
  function relayout() {
    if (disposed || layoutRaf) return;
    layoutRaf = requestAnimationFrame(() => {
      layoutRaf = 0;
      if (disposed) return;
      if (started && !kiosk.isConnected) { destroy(); return; }
      layout();
    });
  }

  function start() {
    if (disposed) return false;
    if (started) return true;
    kiosk = root.matches?.('#kiosk') ? root : root.querySelector('#kiosk');
    if (!kiosk || !kiosk.querySelector('.portal-core')) return false;
    originalFold = kiosk.getAttribute('data-oz-fold');
    for (const property of layoutProperties) originalStyles.set(property, {
      value: kiosk.style.getPropertyValue(property), priority: kiosk.style.getPropertyPriority(property)
    });
    started = true;
    points = kiosk.querySelector('#points');
    intro = kiosk.querySelector('.oz40-home-intro');
    mast = kiosk.querySelector('.oz-mast, .mast');
    down = kiosk.querySelector('.oz32-home-down');
    reduce = mqReduce.matches;
    build();
    layout();
    observe(new ResizeObserver(relayout), kiosk);
    if (points) observe(new MutationObserver(() => {
      if (disposed) return;
      render.litKey = null;
      relayout();
    }), points, { childList: true });
    listen(mqNarrow, 'change', relayout);
    listen(mqReduce, 'change', () => {
      if (disposed) return;
      reduce = mqReduce.matches;
      render();
      wake();
    });
    // A resolved font promise must never resurrect a page after route disposal.
    if (document.fonts?.ready) document.fonts.ready.then(relayout, () => {});
    observe(new IntersectionObserver(([entry]) => {
      if (disposed) return;
      if (!kiosk.isConnected) { destroy(); return; }
      visible = entry.intersectionRatio > .2;
      wake();
    }, { threshold: [0, .2, .5] }), kiosk);
    listen(document, 'visibilitychange', wake);
    observe(new MutationObserver(wake), kiosk, { attributes: true, attributeFilter: ['class'] });
    window.ozFold006 = api;
    wake();
    return true;
  }

  function destroy() {
    if (disposed) return;
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    if (layoutRaf) cancelAnimationFrame(layoutRaf);
    raf = layoutRaf = 0;
    for (const observer of observers) observer.disconnect();
    observers.clear();
    for (const unlisten of listeners) unlisten();
    listeners.length = 0;
    for (const element of generated) element.remove();
    generated.length = 0;
    for (const [element, wasLit] of originalHighlights) element.classList.toggle('oz-f6-lit', wasLit);
    originalHighlights.clear();
    if (started && kiosk) {
      if (originalFold === null) kiosk.removeAttribute('data-oz-fold');
      else kiosk.setAttribute('data-oz-fold', originalFold);
      for (const [property, previous] of originalStyles) {
        if (previous.value) kiosk.style.setProperty(property, previous.value, previous.priority);
        else kiosk.style.removeProperty(property);
      }
    }
    originalStyles.clear();
    if (window.ozFold006 === api) delete window.ozFold006;
    if (activeInstance === api) activeInstance = null;
  }

  const api = {
    seek(ms) {
      if (disposed || !started) return;
      paused = true;
      wake();
      const value = Number(ms);
      const t = Number.isFinite(value) ? Math.max(0, value) : 0;
      sceneIx = Math.floor(t / DUR) % SCENES.length;
      sceneT = t % DUR;
      render();
    },
    play() { if (!disposed) { paused = false; wake(); } },
    layout, destroy, get time() { return sceneIx * DUR + sceneT; },
  };
  activeInstance = api;
  if (signal) listen(signal, 'abort', destroy, { once: true });

  try {
    if (!start()) {
      const pending = observe(new MutationObserver(() => {
        if (!disposed && start()) { pending.disconnect(); observers.delete(pending); }
      }), root, { childList: true, subtree: true });
    }
  } catch (error) {
    destroy();
    throw error;
  }
  return api;
}
