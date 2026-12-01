/* OZ homepage · Fold 004
   A living field of possibilities around the ENTER OZ ring.
   Three relationships are always present, each with one identity color from its origin, through the ring,
   to its other end: you could FIND (peach), you could BE FOUND (green), you could CONNECT two people you know (lavender).
   In turn, each relationship plays a connection moment: its path lights from origin through ENTER OZ to the other end.
   Every YOU node carries the same yellow mark; their halos breathe together.
   Every label is a possibility, never live activity: no names, counts, times or presence. */
// This initializer is shared by the static beta fold and the native website mount.
// The visual design and content below are Fold 004; lifetime belongs to the page.
let activeInstance = null;

export default function initializeFold004(ctx = {}) {
  const document = globalThis.document;
  const window = globalThis.window;
  activeInstance?.destroy();
  // Also handles two module URLs resolving to the same beta implementation.
  if (window.ozFold004?.destroy) window.ozFold004.destroy();
  const root = ctx.document?.body;
  const signal = ctx.signal;
  if (!root?.querySelector || signal?.aborted) return;

  let disposed = false, layoutRaf = 0;
  const observers = new Set(), listeners = [], generated = [];
  const originalStyles = new Map(), originalHighlights = new Map();
  let originalFold = null;
  const layoutProperties = ['--f4-fold-h', '--f4-rails-top', '--f4-cy', '--f4-you-pulse', '--f4-you-scale', '--f4-rim', '--f4-rim-c'];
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
    if (!originalHighlights.has(element)) originalHighlights.set(element, element.classList.contains('oz-f4-lit'));
    element.classList.toggle('oz-f4-lit', lit);
  };

  const NS = 'http://www.w3.org/2000/svg';
  const COLOR = { find: '#f5bfaa', found: '#d8f47a', connect: '#d4c9f6', you: '#f3d98b', someone: '#c3dced', known: '#d4c9f6',
    wish: '#f5bfaa', offer: '#d8f47a', thread: '#8fd7c2', quiet: '#9fd9cc' };
  const RAIL = { '/interests/': 'curiosity', '/intentions/': 'want', '/moods/': 'feel', '/geo/': 'where', '/local-virtual/': 'filters',
    '/world-of-possibilities/': 'depth', '/opportunities/': 'need', '/open-horizons/': 'offer', '/discovery/': 'curiosity', '/personas/': 'persona' };

  // ---- content: [dimension, role A, what A, role B, what B] --------------------------------------
  const FIND = [ // you wish → someone could answer
    ['/interests/', 'you', 'have songs that need a guitarist', 'someone near you', 'plays guitar, misses being in a band'],
    ['/world-of-possibilities/', 'you', 'have never seen Saturn', 'someone nearby', 'has a telescope and a dark rooftop'],
    ['/local-virtual/', 'you', 'want to learn Grandma’s language', 'someone far away', 'grew up speaking it'],
    ['/intentions/', 'you', 'are starting to run again', 'someone', 'runs slowly and hates running alone'],
    ['/open-horizons/', 'you', 'just moved here and know nobody', 'someone', 'knows the café where everyone talks'],
    ['/opportunities/', 'you', 'have an idea and no co-founder', 'someone', 'is ready to build something'],
  ];
  const FOUND = [ // someone wishes → you could answer
    ['/intentions/', 'someone near you', 'wants the soup recipe nobody wrote down', 'you', 'remember how it was made'],
    ['/discovery/', 'a student', 'is stuck on calculus the night before', 'you', 'still love explaining it'],
    ['/geo/', 'someone on your street', 'needs a hand moving a sofa', 'you', 'have a free Saturday'],
    ['/opportunities/', 'a new founder', 'needs someone who has failed before', 'you', 'have, and learned'],
    ['/moods/', 'a grandfather', 'wants to video-call his grandkids', 'you', 'are patient with screens'],
    ['/interests/', 'a teenager', 'wants to build a robot', 'you', 'know how to solder'],
  ];
  const CONNECT = [ // two people you know
    ['/geo/', 'your neighbor', 'walks alone every morning', 'your colleague', 'wants a walking partner'],
    ['/open-horizons/', 'your cousin', 'is moving to Lisbon', 'an old friend', 'has lived there for years'],
    ['/opportunities/', 'your sister', 'is opening a bakery', 'a friend', 'designs beautiful labels'],
    ['/interests/', 'your father', 'plays chess every evening', 'your teammate', 'wants to learn chess'],
    ['/moods/', 'a friend', 'just retired and misses being needed', 'your neighbor', 'runs the community garden'],
    ['/personas/', 'your brother', 'wants to try stand-up', 'a friend', 'hosts an open mic'],
  ];
  const PAIRS = [ // quieter possibilities that meet each other
    ['practice Spanish', 'practice Spanish'], ['a quiet place to write', 'an empty studio'],
    ['a ride to the coast', 'an empty seat'], ['first trip to Japan', 'grew up in Osaka'],
    ['looking for a band', 'a drummer next door'], ['wants to paint outdoors', 'knows where the light falls'],
    ['a dog that needs walks', 'loves dogs, has no yard'], ['learning to sail', 'a boat and a free Sunday'],
  ];
  const OPEN = ['someone to start something with', 'a reason to go outside', 'a choir to join', 'a second opinion', 'a table of strangers'];
  const TAG_HTML = {
    find: '<i>could</i> <b>find</b>', found: '<i>could</i> <b>be found</b>',
    connect: '<i>could</i> <b>connect</b> <i>them</i>', connectShort: '<i>could</i> <b>connect</b>',
  };
  const SR_TEXT = 'In OZ you could find someone for something you’d love, be found for something you could offer, or connect two people you know.';

  // ---- layout grammar: slot = [x, y] in units of the field's half-width / half-height, label side ----
  const WIDE = {
    fa: [-.40, -.64, 'above'], fb: [.40, .64, 'below'], ba: [.40, -.64, 'above'], bb: [-.40, .64, 'below'],
    ca: [-.76, .02, 'below'], cb: [.76, -.02, 'below'], cy: [0, .86, 'below'],
    a0: [0, -.80, 'above'], a1: [-.88, -.56, 'below'], a2: [-.88, .58, 'below'], a3: [.88, -.56, 'below'], a4: [.88, .58, 'below'],
  };
  const NARROW = {
    fa: [-.50, -.70, 'above'], ba: [.50, -.70, 'above'], fb: [.50, .60, 'below'], bb: [-.50, .60, 'below'],
    ca: [-.80, .0, 'below'], cb: [.80, .0, 'below'], cy: [0, .98, 'below'],
  };
  const FEATURED = ['fa', 'fb', 'ba', 'bb', 'ca', 'cb', 'cy'];
  const AMBIENT = ['a0', 'a1', 'a2', 'a3', 'a4'];
  // origin → through ENTER OZ → other end(s)
  const RELS = [
    { id: 'find', pool: FIND, from: ['fa'], to: ['fb'], rk: ['you', 'someone'] },
    { id: 'found', pool: FOUND, from: ['ba'], to: ['bb'], rk: ['someone', 'you'] },
    { id: 'connect', pool: CONNECT, from: ['cy'], to: ['ca', 'cb'], rk: ['known', 'known'] },
  ];
  const SEG_REL = { fa: 'find', fb: 'find', ba: 'found', bb: 'found', ca: 'connect', cb: 'connect', cy: 'connect' };

  // ---- timing (ms) ----
  // a round: find, be found, connect — then all three together (the chord) — then a breath
  const M_FIRST = 1500, M_STEP = 3600, CHORD_AT = 3 * M_STEP + 300, CHORD_LEN = 2600, M_CYCLE = 3 * M_STEP + 300 + CHORD_LEN + 1700;
  const OPEN_START = 1400, OPEN_CYCLE = 7600;

  // ---- helpers ----
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ramp = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
  const ease = x => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const bump = (d, w) => Math.max(0, 1 - Math.abs(d) / w);
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.append(e); return e; };
  const svg = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
  const ROLE_COLOR = { you: COLOR.you, someone: COLOR.someone, known: COLOR.known };

  // ---- state ----
  let kiosk, portal, field, points, intro, mast, down, layer, top, svgRoot, svgTop, probe, gWorlds, halo, rimGlow;
  let narrow = false, reduce = false, geo = null;
  const nodes = {}, segs = {}, worlds = {}, tags = {}, pulses = [], pings = {}, notches = {};
  let t = 0, last = 0, raf = 0, paused = false, visible = true, started = false;
  const mqNarrow = window.matchMedia('(max-width: 1100px)');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------------------------------------------
  function build() {
    kiosk.dataset.ozFold = '004';
    if (intro && !intro.querySelector('.oz-f4-sr')) { const sr = el('p', 'oz-f4-sr', intro); generated.push(sr); sr.textContent = SR_TEXT; }

    layer = el('div', 'oz-f4');
    generated.push(layer);
    layer.setAttribute('aria-hidden', 'true');
    kiosk.querySelector('.portal-core').after(layer);

    svgRoot = svg('svg', { class: 'oz-f4-svg' }, layer);
    const defs = svg('defs', {}, svgRoot);
    const rg = (id, color, a0, a1) => {
      const g = svg('radialGradient', { id }, defs);
      svg('stop', { offset: '0', 'stop-color': color, 'stop-opacity': a0 }, g);
      svg('stop', { offset: '.72', 'stop-color': color, 'stop-opacity': a1 }, g);
      svg('stop', { offset: '1', 'stop-color': color, 'stop-opacity': '0' }, g);
    };
    for (const k of ['find', 'found', 'connect']) rg('oz-f4-w-' + k, COLOR[k], '.10', '.06');
    rg('oz-f4-halo', COLOR.thread, '.22', '.06');
    const blur = svg('filter', { id: 'oz-f4-soft', x: '-200%', y: '-200%', width: '500%', height: '500%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '2.4' }, blur);
    const blurLine = svg('filter', { id: 'oz-f4-line', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '3' }, blurLine);

    gWorlds = svg('g', {}, svgRoot);
    for (const id of FEATURED) {
      const g = svg('g', {}, gWorlds);
      const fill = svg('circle', { fill: `url(#oz-f4-w-${SEG_REL[id]})` }, g);
      const rim = svg('circle', { fill: 'none', stroke: COLOR[SEG_REL[id]], 'stroke-width': '1', opacity: '.10' }, g);
      worlds[id] = { fill, rim };
    }
    halo = svg('circle', { fill: 'url(#oz-f4-halo)' }, svgRoot);

    const gBase = svg('g', {}, svgRoot), gGlow = svg('g', {}, svgRoot), gLit = svg('g', {}, svgRoot), gMid = svg('g', {}, svgRoot);
    for (const id of [...FEATURED, ...AMBIENT]) {
      const amb = id[0] === 'a', c = amb ? COLOR.quiet : COLOR[SEG_REL[id]];
      const base = svg('path', { fill: 'none', stroke: amb ? '#4d7680' : c, 'stroke-width': '1', 'stroke-dasharray': amb ? '1 6' : '2 5', 'stroke-linecap': 'round', opacity: amb ? '.38' : '.32' }, gBase);
      const glow = svg('path', { fill: 'none', stroke: c, 'stroke-width': amb ? '3' : '6', 'stroke-linecap': 'round', filter: 'url(#oz-f4-line)', opacity: '0' }, gGlow);
      const lit = svg('path', { fill: 'none', stroke: c, 'stroke-width': amb ? '1.1' : '1.8', 'stroke-linecap': 'round', opacity: '0' }, gLit);
      segs[id] = { base, glow, lit, len: 0, entry: 0, color: c };
      pings[id] = svg('circle', { r: '5', fill: 'none', stroke: c, 'stroke-width': '1.4', opacity: '0' }, gMid);
    }
    for (let i = 0; i < 14; i++) {
      const g = svg('g', { opacity: '0' }, gMid);
      const outer = svg('circle', { r: '9', fill: '#9fe9d3', opacity: '.7', filter: 'url(#oz-f4-soft)' }, g);
      svg('circle', { r: '3.2', fill: '#fbfff9' }, g);
      pulses.push({ g, outer, color: '' });
    }

    // overlay on the ring: rim light in the color of the relationship passing through, and its crossing points
    top = el('div', 'oz-f4-top');
    generated.push(top);
    top.setAttribute('aria-hidden', 'true');
    layer.after(top);
    svgTop = svg('svg', { width: '100%', height: '100%', style: 'position:absolute;inset:0;overflow:visible' }, top);
    const tdefs = svg('defs', {}, svgTop);
    const tb = svg('filter', { id: 'oz-f4-rim', x: '-50%', y: '-50%', width: '200%', height: '200%' }, tdefs);
    svg('feGaussianBlur', { stdDeviation: '3.5' }, tb);
    rimGlow = svg('circle', { fill: 'none', 'stroke-width': '5', filter: 'url(#oz-f4-rim)', opacity: '0' }, svgTop);
    for (const id of FEATURED) {
      const c = COLOR[SEG_REL[id]];
      const g = svg('g', { opacity: '.5' }, svgTop);
      svg('circle', { r: '8', fill: c, opacity: '.45', filter: 'url(#oz-f4-soft)' }, g);
      svg('circle', { r: '2.6', fill: c }, g);
      notches[id] = g;
    }

    for (const id of [...FEATURED, ...AMBIENT]) {
      const amb = id[0] === 'a';
      const dot = el('i', 'oz-f4-dot' + (amb ? ' is-amb' : ''), layer);
      const label = el('div', 'oz-f4-label' + (amb ? ' is-amb' : ''), layer);
      const role = el('span', 'oz-f4-role', label), what = el('span', 'oz-f4-what', label);
      nodes[id] = { dot, label, role, what, key: null, dim: '' };
    }
    for (const r of RELS) { tags[r.id] = el('span', 'oz-f4-tag', layer); tags[r.id].style.setProperty('--rc', COLOR[r.id]); }

    probe = el('div', '', kiosk);
    generated.push(probe);
    probe.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:100svh;visibility:hidden;pointer-events:none';
  }

  // ---- geometry ------------------------------------------------------------------------------------
  const rect = (e, k) => { const r = e.getBoundingClientRect(); return { l: r.left - k.left, t: r.top - k.top, r: r.right - k.left, b: r.bottom - k.top, w: r.width, h: r.height }; };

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
    const W = kiosk.clientWidth;
    let k = kiosk.getBoundingClientRect();
    const h1 = intro && intro.querySelector('h1');
    const H = h1 ? h1.getBoundingClientRect().bottom - k.top : 110;
    let cx = W / 2, cy, hw, hh, minX = 8, maxX = W - 8;

    if (narrow) {
      const headerBottom = mast ? mast.getBoundingClientRect().bottom - k.top : 60;
      const extTop = v => .70 * v + 64, extBot = v => .98 * v + 62;
      const minFold = H + 14 + extTop(170) + extBot(170) + 10 + 52;
      const view = probe.offsetHeight || innerHeight;
      const foldH = clamp(view, minFold, minFold + 170);
      const P = foldH - 52;
      hh = clamp((P - 10 - (H + 14) - 126) / 1.68, 150, 260);
      hw = Math.min((W - 24) / 2, 300);
      const slack = (P - 10) - (H + 14) - (extTop(hh) + extBot(hh));
      cy = H + 14 + extTop(hh) + Math.max(0, slack) * .45;
      kiosk.style.setProperty('--f4-fold-h', Math.round(foldH) + 'px');
      kiosk.style.setProperty('--f4-rails-top', Math.max(0, Math.round(foldH - headerBottom)) + 'px');
    } else {
      kiosk.style.removeProperty('--f4-fold-h');
      kiosk.style.removeProperty('--f4-rails-top');
      const P = down ? down.getBoundingClientRect().top - k.top : kiosk.clientHeight - 50;
      const extTop = v => Math.max(.64 * v + 66, .80 * v + 40), extBot = v => Math.max(.86 * v + 62, .64 * v + 66);
      const room = (P - 8) - (H + 12);
      let v = 150;
      while (v < 340 && extTop(v + 2) + extBot(v + 2) <= room) v += 2;
      hh = v;
      cy = H + 12 + extTop(v) + Math.max(0, room - extTop(v) - extBot(v)) / 2;
      const edges = railEdges(cx, k);
      minX = edges.left + 10; maxX = edges.right - 10;
      hw = Math.min(cx - edges.left - 16, edges.right - cx - 16, 2.15 * hh);
    }
    kiosk.style.setProperty('--f4-cy', Math.round(cy) + 'px');

    k = kiosk.getBoundingClientRect();
    const p = (field || portal).getBoundingClientRect();
    cx = p.left + p.width / 2 - k.left; cy = p.top + p.height / 2 - k.top;
    const R = p.width / 2;
    const S = narrow ? NARROW : WIDE;
    const g = { cx, cy, R, hw, hh, W, minX, maxX, pts: {} };
    g.featW = narrow ? clamp(W * .40, 128, 190) : clamp(hw * .44, 150, 230);
    g.ambW = narrow ? 0 : clamp(hw * .34, 118, 180);

    for (const id of [...FEATURED, ...AMBIENT]) {
      const s = S[id], n = nodes[id], sg = segs[id];
      if (!s) { n.dot.hidden = n.label.hidden = true; sg.base.style.display = sg.lit.style.display = sg.glow.style.display = 'none'; continue; }
      n.dot.hidden = n.label.hidden = false; sg.base.style.display = sg.lit.style.display = sg.glow.style.display = '';
      const x = cx + s[0] * hw, y = cy + s[1] * hh;
      g.pts[id] = { x, y, side: s[2] };
      n.dot.style.left = x + 'px'; n.dot.style.top = y + 'px';
      // path: node → ring centre, gently curved (the whole field turns the same way)
      const dx = cx - x, dy = cy - y, len = Math.hypot(dx, dy), bend = .11;
      const mx = (x + cx) / 2 - dy * bend, my = (y + cy) / 2 + dx * bend;
      const d = `M${x.toFixed(1)},${y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}`;
      for (const e of [sg.base, sg.glow, sg.lit]) e.setAttribute('d', d);
      sg.len = sg.lit.getTotalLength();
      for (const e of [sg.glow, sg.lit]) e.setAttribute('stroke-dasharray', `${sg.len} ${sg.len}`);
      let entry = sg.len;
      for (let i = 0; i <= 90; i++) {
        const a = sg.lit.getPointAtLength(sg.len * i / 90);
        if (Math.hypot(a.x - cx, a.y - cy) <= R) { entry = sg.len * i / 90; break; }
      }
      sg.entry = entry;
      const ep = sg.lit.getPointAtLength(entry);
      if (notches[id]) notches[id].setAttribute('transform', `translate(${ep.x.toFixed(1)} ${ep.y.toFixed(1)})`);
      pings[id].setAttribute('cx', x); pings[id].setAttribute('cy', y);
      if (worlds[id]) worlds[id].base = { x, y, r: Math.min(len * .74, (narrow ? 1.05 : .95) * hh) };
    }
    halo.setAttribute('cx', cx); halo.setAttribute('cy', cy); halo.setAttribute('r', R * 2.1);
    rimGlow.setAttribute('cx', cx); rimGlow.setAttribute('cy', cy); rimGlow.setAttribute('r', (R * .97).toFixed(1));
    geo = g;
    placeLabels();
    render(t);
  }

  // labels: placed beside their dot, kept inside the field and clear of the ring; quieter items hide if they would collide
  function placeLabels() {
    const g = geo, boxes = [];
    const hit = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const k = kiosk.getBoundingClientRect();
    if (intro) { const h1 = intro.querySelector('h1'); if (h1) { const r = rect(h1, k); boxes.push({ l: r.l - 6, r: r.r + 6, t: r.t - 4, b: r.b + 8 }); } }
    const ringBox = { l: g.cx - g.R - 6, r: g.cx + g.R + 6, t: g.cy - g.R - 6, b: g.cy + g.R + 6 };
    boxes.push(ringBox);
    const put = (id, optional) => {
      const n = nodes[id], p = g.pts[id];
      if (!p) return;
      n.label.style.transform = 'none'; n.label.style.left = '0px'; n.label.style.top = '0px';
      n.what.style.maxWidth = (id[0] === 'a' ? g.ambW : g.featW) + 'px';
      let w = n.label.offsetWidth, h = n.label.offsetHeight, l, tp, align = 'center';
      if (p.side === 'above') { l = p.x - w / 2; tp = p.y - 15 - h; }
      else { l = p.x - w / 2; tp = p.y + 15; }
      l = clamp(l, g.minX, g.maxX - w);
      if (!optional && hit({ l, r: l + w, t: tp, b: tp + h }, ringBox)) {
        const room = p.x < g.cx ? ringBox.l - g.minX : g.maxX - ringBox.r;
        if (w > room) {
          n.what.style.maxWidth = Math.max(80, room) + 'px';
          w = n.label.offsetWidth; h = n.label.offsetHeight;
          if (p.side === 'above') tp = p.y - 15 - h;
        }
        l = Math.max(g.minX, p.x < g.cx ? ringBox.l - w : ringBox.r);
      }
      n.label.style.left = l + 'px'; n.label.style.top = tp + 'px'; n.label.style.textAlign = align;
      n.what.style.marginInline = 'auto';
      const b = { l, r: l + w, t: tp, b: tp + h };
      n.off = optional && boxes.some(o => hit(b, o));
      if (!n.off) boxes.push({ l: b.l - 4, r: b.r + 4, t: b.t - 3, b: b.b + 3 });
    };
    for (const id of FEATURED) put(id, false);
    // the verb sits on its relationship's path, near the YOU end
    for (const r of RELS) {
      const tag = tags[r.id];
      const html = r.id === 'connect' && narrow ? TAG_HTML.connectShort : TAG_HTML[r.id];
      if (tag.innerHTML !== html) tag.innerHTML = html;
      const segIds = r.id === 'find' ? ['fa'] : r.id === 'found' ? ['bb'] : ['ca', 'cb', 'cy'];
      tag.hidden = false; tag.style.left = '0px'; tag.style.top = '0px';
      const w = tag.offsetWidth, h = tag.offsetHeight;
      let placed = false;
      for (const segId of segIds) for (const f of [.52, .4, .64, .3]) {
        if (placed) break;
        const sg = segs[segId];
        for (const side of [1, -1]) {
          const d = Math.max(sg.entry * f, 1);
          const a = sg.lit.getPointAtLength(d), b2 = sg.lit.getPointAtLength(Math.min(sg.len, d + 2));
          const tx = b2.x - a.x, ty = b2.y - a.y, tl = Math.hypot(tx, ty) || 1;
          const nx = -ty / tl * side, ny = tx / tl * side;
          const off = 10 + Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2;
          const cxT = a.x + nx * off, cyT = a.y + ny * off;
          const bx = { l: cxT - w / 2, r: cxT + w / 2, t: cyT - h / 2, b: cyT + h / 2 };
          if (bx.l < g.minX || bx.r > g.maxX || boxes.some(o => hit(bx, o))) continue;
          tag.style.left = bx.l + 'px'; tag.style.top = bx.t + 'px';
          boxes.push(bx); placed = true; break;
        }
      }
      tag.hidden = !placed;
    }
    for (const id of AMBIENT) put(id, true);
  }

  // ---- primitives ------------------------------------------------------------------------------------
  function setNode(id, spec, opacity, dotOpacity, flare = 0) {
    const n = nodes[id];
    if (!geo || !geo.pts[id]) return;
    const key = spec ? spec.kind + '|' + spec.role + '|' + spec.what : '';
    // render() switches the key at the fade midpoint; do not require a frame
    // inside the roughly 5 ms low-opacity window to accept that new text.
    if (key !== n.key) {
      n.key = key; n.dim = spec && spec.dim || '';
      n.role.textContent = spec ? spec.role : '';
      n.what.textContent = spec ? spec.what : '';
      const you = !!spec && spec.rk === 'you';
      n.role.classList.toggle('is-you', you);
      n.label.style.setProperty('--rk', ROLE_COLOR[spec && spec.rk] || COLOR.thread);
      n.dot.style.setProperty('--k', COLOR[spec ? spec.kind : 'thread']);
      n.dot.classList.toggle('is-you', you);
      n.dirty = true;
    }
    n.label.style.opacity = (n.off ? 0 : opacity).toFixed(3);
    n.dot.style.opacity = dotOpacity.toFixed(3);
    const f = flare > .01 ? `scale(${(1 + .45 * flare).toFixed(3)})` : '';
    if (n.dot.style.transform !== f) n.dot.style.transform = f;
  }
  // draw 0..1 of a segment, from its node end ('in') or from the ring end ('out')
  function stroke(e, len, draw, opacity, from) {
    e.setAttribute('stroke-dashoffset', (from === 'in' ? len * (1 - draw) : -len * (1 - draw)).toFixed(2));
    e.setAttribute('opacity', (draw > 0 ? opacity : 0).toFixed(3));
  }
  function setLit(id, draw, opacity, from = 'in') { const s = segs[id]; if (s.len) stroke(s.lit, s.len, draw, opacity, from); }
  function setGlow(id, draw, opacity, from = 'in') { const s = segs[id]; if (s.len) stroke(s.glow, s.len, draw, opacity, from); }
  let pulseIx = 0;
  function pulse(route, q, color, tail = true) { // route: [[seg, 'in'|'out'], ...]; the traveller hides inside the ring
    const total = route.reduce((s, [id]) => s + segs[id].len, 0);
    const steps = tail ? [[0, 1], [11, .5], [22, .22]] : [[0, 1]];
    let head = null;
    for (const [back, alpha] of steps) {
      const qq = q - back / total;
      if (qq <= 0 || qq >= 1 || pulseIx >= pulses.length) continue;
      let d = qq * total;
      for (const [id, dir] of route) {
        const len = segs[id].len;
        if (d <= len) {
          const P = pulses[pulseIx++];
          if (P.color !== color) { P.outer.setAttribute('fill', color); P.color = color; }
          const along = dir === 'in' ? d : len - d;
          const pt = segs[id].lit.getPointAtLength(along);
          const sc = back ? (1 - back / 40) : 1;
          P.g.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${sc.toFixed(2)})`);
          P.g.setAttribute('opacity', alpha.toFixed(2));
          if (!back) head = { id, along };
          break;
        }
        d -= len;
      }
    }
    return head;
  }
  function ping(id, u) {
    const k = clamp(u / 750, 0, 1), c = pings[id];
    if (u < 0 || k >= 1) return;
    c.setAttribute('r', (6 + 20 * k).toFixed(1));
    c.setAttribute('opacity', (.9 * (1 - k)).toFixed(3));
  }

  // ---- the field over time ------------------------------------------------------------------------
  function specFor(rel, idx, side) {
    const e = rel.pool[idx % rel.pool.length];
    const i = side === 'a' ? 0 : 1;
    return { dim: e[0], role: e[1 + i * 2], what: e[2 + i * 2], kind: rel.id, rk: rel.rk[i] };
  }

  function render(time) {
    if (disposed || !geo) return;
    pulseIx = 0;
    for (const id in pings) pings[id].setAttribute('opacity', '0');
    const lit = new Set();
    let rim = 0, rimColor = '';

    // worlds breathe; each pair of worlds carries its relationship's color
    for (const id of FEATURED) {
      const w = worlds[id], b = w.base;
      if (!b) continue;
      const i = FEATURED.indexOf(id), ph = i * 1.7, per = 11000 + i * 1300;
      const s = 1 + .035 * Math.sin(time / per * 2 * Math.PI + ph);
      const x = b.x + 4 * Math.sin(time / (per * 1.3) * 2 * Math.PI + ph), y = b.y + 4 * Math.cos(time / (per * 1.1) * 2 * Math.PI + ph);
      for (const c of [w.fill, w.rim]) { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', (b.r * s).toFixed(1)); }
    }
    halo.setAttribute('opacity', (.75 + .25 * Math.sin(time / 5200 * 2 * Math.PI)).toFixed(3));
    // the YOU marks breathe together: one visitor, three perspectives
    const yb = reduce ? .5 : .5 + .5 * Math.sin(time / 4200 * 2 * Math.PI);
    kiosk.style.setProperty('--f4-you-pulse', (.25 + .45 * yb).toFixed(3));
    kiosk.style.setProperty('--f4-you-scale', (1 + .14 * yb).toFixed(3));

    // the round: each relationship in turn, then all three together; examples change just before their moment
    const n0 = time < M_FIRST - 900 ? -1 : Math.floor((time - M_FIRST + 900) / M_CYCLE);
    const roundT = time - (M_FIRST + n0 * M_CYCLE);                // time within the current round
    const chordU = n0 < 0 ? -1 : roundT - CHORD_AT;
    const chord = reduce || chordU < 0 || chordU > CHORD_LEN ? 0 : Math.min(ease(ramp(chordU, 0, 700)), 1 - ease(ramp(chordU, 1500, CHORD_LEN)));
    let active = -1;
    RELS.forEach((rel, ri) => { const u = roundT - ri * M_STEP; if (n0 >= 0 && u >= -350 && u < 3300) active = ri; });

    RELS.forEach((rel, ri) => {
      const first = M_FIRST + ri * M_STEP;
      let n = Math.floor((time - first + 700) / M_CYCLE);
      if (time < first - 700) n = -1;
      const s = n < 0 ? -1e9 : time - (first + n * M_CYCLE);
      const idx = n <= 0 ? 0 : (s >= -200 ? n : n - 1);
      const changing = n >= 1 && s < 0 && s >= -700;
      const fresh = n >= 1;
      const inMoment = !reduce && s >= 0 && s < 3300;
      const other = active >= 0 && active !== ri;                // another relationship holds the stage
      const A = specFor(rel, idx, 'a'), B = specFor(rel, idx, 'b');
      lit.add(A.dim);

      const focus = inMoment ? Math.min(ramp(s, 0, 300), 1 - ramp(s, 2700, 3300)) : 0;
      const rest = other ? .72 : .84;
      let labOp = rest + (1 - rest) * Math.max(focus, chord);
      if (changing) labOp = s < -200 ? rest * (1 - ramp(s, -700, -200)) : rest * ramp(s, -200, 0);

      const tIn = 950, tCross = 330, tOut = 800, tArrive = tIn + tCross + tOut;
      const pIn = !inMoment ? 1 : ease(ramp(s, 0, tIn));
      const pOut = !inMoment ? 1 : ease(ramp(s, tIn + tCross, tArrive));
      const steady = other ? .4 : .6;
      const lineOp = changing ? steady * (1 - ramp(s, -700, -300)) : steady + .35 * chord;
      const drawIn = fresh && inMoment ? pIn : (changing && s > -300 ? 0 : 1);
      const drawOut = fresh && inMoment ? pOut : (changing && s > -300 ? 0 : 1);
      const glowOp = Math.max(inMoment ? .8 * (1 - ramp(s, 2200, 3300)) : 0, .45 * chord);
      const pathOp = Math.max(lineOp, inMoment ? .95 * (1 - .4 * ramp(s, 2200, 3300)) : 0);
      for (const id of rel.from) { setLit(id, drawIn, pathOp, 'in'); setGlow(id, inMoment ? pIn : chord > 0 ? 1 : 0, glowOp, 'in'); }
      for (const id of rel.to) { setLit(id, drawOut, pathOp, 'out'); setGlow(id, inMoment ? pOut : chord > 0 ? 1 : 0, glowOp, 'out'); }

      // anticipation at the origin, release on the way, resolution at the far end
      const antic = !reduce && s >= -350 && s < 0 ? ramp(s, -350, 0) : 0;
      const flA = inMoment ? Math.max(bump(s - 60, 380), 0) : .35 * antic;
      const flB = inMoment ? bump(s - tArrive - 140, 560) : 0;
      const dotOp = (other ? .62 : .78) + .22 * Math.max(focus, chord);
      if (rel.id === 'connect') {
        setNode('ca', A, labOp, dotOp, flB);
        setNode('cb', B, labOp, dotOp, flB);
        setNode('cy', { dim: A.dim, role: 'you', what: 'know them both', kind: 'connect', rk: 'you' }, rest + (1 - rest) * Math.max(focus, chord), 1, flA);
      } else {
        setNode(rel.from[0], A, labOp, dotOp, flA);
        setNode(rel.to[0], B, labOp, dotOp, flB);
      }
      if (inMoment) { for (const id of rel.from) ping(id, s - 40); for (const id of rel.to) ping(id, s - tArrive - 60); }

      // the two worlds of this relationship light up together
      for (const id of [...rel.from, ...rel.to]) worlds[id].fill.setAttribute('opacity', (.6 + .4 * Math.max(focus, chord * .7) - (other ? .12 : 0)).toFixed(3));

      if (inMoment) {
        const q1 = s / tIn, q2 = (s - tIn - tCross) / tOut;
        if (q1 > 0 && q1 < 1.06) for (const id of rel.from) pulse([[id, 'in']], Math.min(.999, ease(Math.min(1, q1)) * (segs[id].entry / segs[id].len)), COLOR[rel.id]);
        if (q2 > 0 && q2 < 1) for (const id of rel.to) pulse([[id, 'out']], (1 - segs[id].entry / segs[id].len) + ease(q2) * (segs[id].entry / segs[id].len), COLOR[rel.id]);
        const r = bump(s - (tIn + tCross / 2), 560) + .3 * (1 - ramp(s, tArrive, 2800)) * ramp(s, tIn, tIn + 200);
        if (r > rim) { rim = r; rimColor = COLOR[rel.id]; }
      }
      const notchOp = (changing ? .5 * (1 - ramp(s, -700, -300)) : other ? .35 : .5) + .5 * chord
        + (inMoment ? .5 * Math.max(bump(s - tIn, 500), bump(s - tIn - tCross, 500), .6 * (1 - ramp(s, 1900, 3200))) : 0);
      for (const id of [...rel.from, ...rel.to]) notches[id].setAttribute('opacity', clamp(notchOp, 0, 1).toFixed(3));

      const tag = tags[rel.id];
      tag.style.opacity = (changing ? Math.max(0, 1 - ramp(s, -700, -300)) : fresh && s >= 0 && s < 900 ? ramp(s, 200, 900) : other ? .78 : 1).toFixed(3);
      tag.classList.toggle('is-on', (inMoment && s > 250 && s < 2900) || chord > .4);
    });
    // the chord: all three relationships meet in ENTER OZ at once
    if (chord > rim * .8) { rim = Math.max(rim, .75 * chord); rimColor = '#dff7ee'; }
    rimGlow.setAttribute('opacity', rim.toFixed(3));
    if (rimColor) rimGlow.setAttribute('stroke', rimColor);
    kiosk.style.setProperty('--f4-rim', (Math.min(1, rim) * .9).toFixed(3));
    if (rimColor) kiosk.style.setProperty('--f4-rim-c', rimColor);

    // quieter possibilities: they change while the main relationships speak, and one pair meets during the chord
    if (!narrow) {
      [['a1', 'a4'], ['a2', 'a3']].forEach(([x, y], pi) => {
        const n = Math.max(0, n0), mine = (n % 2) === pi;
        // texts swap quietly in the middle of their round (during the be-found moment)
        const swapU = roundT - (M_STEP + 600);
        let c = 0;
        for (let m = 1; m <= n0; m++) if (m % 2 === pi && (m < n0 || swapU >= 0)) c++;
        const idx = pi * 4 + c;
        const op = n0 < 1 || !mine ? 1 : 1 - Math.min(1, bump(swapU, 800) * 1.7);
        const pair = PAIRS[idx % PAIRS.length];
        setNode(x, { kind: 'quiet', role: '', what: pair[0] }, Math.max(.0, op) * (active >= 0 ? .82 : 1), .5 + .35 * op);
        setNode(y, { kind: 'quiet', role: '', what: pair[1] }, Math.max(.0, op) * (active >= 0 ? .82 : 1), .5 + .35 * op);
        const meet = mine && chordU >= 0 ? chordU : -1;
        const cross = meet < 0 ? 0 : ease(ramp(meet, 100, 900)) * (1 - ramp(meet, CHORD_LEN + 300, CHORD_LEN + 1200));
        const dx = Math.max(.3, Math.min(1, cross * 2)), dy = Math.max(.3, Math.max(0, cross * 2 - 1));
        setLit(x, dx, cross > 0 ? .5 : .32, 'in');
        setLit(y, dy, cross > 0 ? .5 : .32, cross > 0 ? 'out' : 'in');
        setGlow(x, 0, 0); setGlow(y, 0, 0);
        const q = meet < 0 ? -1 : ramp(meet, 900, 2100);
        if (q > 0 && q < 1 && !reduce) { pulse([[x, 'in'], [y, 'out']], q, COLOR.quiet, false); pulse([[y, 'in'], [x, 'out']], q, COLOR.quiet, false); }
      });
      let oi = 0, ou = -1;
      if (time >= OPEN_START) { const n = Math.floor((time - OPEN_START) / OPEN_CYCLE); ou = time - OPEN_START - n * OPEN_CYCLE; oi = n + 1; }
      const oop = ou < 0 ? 1 - ramp(time, OPEN_START - 900, OPEN_START - 150) : Math.min(ramp(ou, 0, 700), 1 - ramp(ou, 6400, 7200));
      setNode('a0', { kind: 'quiet', role: '', what: OPEN[oi % OPEN.length] }, oop * (active >= 0 ? .82 : 1), .35 + .5 * oop);
      setLit('a0', ou < 0 ? .45 : .45 * ease(ramp(ou, 300, 1700)), .4 * oop, 'in');
      setGlow('a0', 0, 0);
    }
    for (let i = pulseIx; i < pulses.length; i++) pulses[i].g.setAttribute('opacity', '0');

    // menu and rails: the dimensions of the examples in view
    const key = [...lit].sort().join(' ');
    if (key !== render.litKey) {
      render.litKey = key;
      for (const a of kiosk.querySelectorAll('.kiosk-nav > a, .nav-mobile .nav-pop > a')) {
        let path = '';
        try { path = new URL(a.getAttribute('href'), document.baseURI).pathname; } catch { /* Ignore non-URL items. */ }
        highlight(a, lit.has(path));
      }
      const rails = new Set([...lit].map(d => RAIL[d]));
      if (points) for (const p of points.querySelectorAll('.point')) highlight(p, rails.has(p.dataset.id));
    }
    // a new text can change a label's size: re-place labels once text settles
    if (FEATURED.concat(AMBIENT).some(id => nodes[id].dirty)) {
      for (const id in nodes) nodes[id].dirty = false;
      placeLabels();
    }
  }

  // ---- clock: continuous, paused when hidden, scrolled away or behind an open panel ----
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
    t += dt;
    render(t);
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
    portal = kiosk && kiosk.querySelector('.portal-core .oz-portal');
    if (!kiosk || !portal) return false;
    originalFold = kiosk.getAttribute('data-oz-fold');
    for (const property of layoutProperties) originalStyles.set(property, {
      value: kiosk.style.getPropertyValue(property), priority: kiosk.style.getPropertyPriority(property)
    });
    started = true;
    field = portal.querySelector('.portal-field');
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
      if (reduce) { t = 0; render(0); }
      wake();
    });
    // Font promises cannot be cancelled; relayout() rejects work after disposal.
    if (document.fonts?.ready) document.fonts.ready.then(relayout, () => {});
    observe(new IntersectionObserver(([entry]) => {
      if (disposed) return;
      if (!kiosk.isConnected) { destroy(); return; }
      visible = entry.intersectionRatio > .2;
      wake();
    }, { threshold: [0, .2, .5] }), kiosk);
    listen(document, 'visibilitychange', wake);
    observe(new MutationObserver(wake), kiosk, { attributes: true, attributeFilter: ['class'] });
    window.ozFold004 = api;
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
    for (const [element, wasLit] of originalHighlights) element.classList.toggle('oz-f4-lit', wasLit);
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
    if (window.ozFold004 === api) delete window.ozFold004;
    if (activeInstance === api) activeInstance = null;
  }

  const api = {
    seek(ms) {
      if (disposed || !started) return;
      paused = true;
      wake();
      const value = Number(ms);
      t = Number.isFinite(value) ? Math.max(0, value) : 0;
      render(t);
    },
    play() { if (!disposed) { paused = false; wake(); } },
    layout, destroy, get time() { return t; },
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
