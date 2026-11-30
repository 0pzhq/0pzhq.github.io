(async () => {
'use strict';
const NS='http://www.w3.org/2000/svg', D2R=Math.PI/180, RED='#ff5a4e';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const f1=v=>Number(v).toFixed(1);
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const svg=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.append(e);return e;};
const poly=pts=>'M'+pts.map(p=>`${f1(p.x)},${f1(p.y)}`).join('L')+'Z';
const $=s=>document.querySelector('#fold016 '+s);
const worldEl=$('#world'), svgRoot=$('#map'), nodesEl=$('#nodes');
let narrow=false,box,cam,world,pinObjs=[],landFaces=[],cones=[],gGround,gFoot,gCone,gPeople,gArcs,gDots,gPins,gLabels,defs;
// Geographic rendering extracted from the supplied oz-fold-009.mjs (Claude 009).
// Camera and map functions are reused; semantic layout is new in 010.
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const v3 = { sub: (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }), dot: (a, b) => a.x * b.x + a.y * b.y + a.z * b.z,
    cross: (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }),
    norm: a => { const l = Math.hypot(a.x, a.y, a.z) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l }; } };

  const CAMERA = { wide: { yaw: 16, pitch: 27, dist: 1500, W: 1200, D: 820 }, narrow: { yaw: 6, pitch: 36, dist: 1350, W: 560, D: 1000 } };
  function makeCam(spec) {
    const yaw = spec.yaw * D2R, pitch = spec.pitch * D2R, c = Math.cos(yaw), sn = Math.sin(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    const f = { x: sn, y: c }, g = { x: c, y: -sn };                     // f: across the ground toward the viewer · g: screen-right
    const v = { x: f.x * cp, y: f.y * cp, z: sp };                       // from the target toward the eye
    const u = { x: -f.x * sp, y: -f.y * sp, z: cp };                     // camera up
    const T0 = { x: spec.W / 2, y: spec.D / 2, z: 0 };
    return { W: spec.W, D: spec.D, f, g, v, u, r: { x: g.x, y: g.y, z: 0 }, sp, cp, s: 1, ox: 0, oy: 0,
      eye: { x: T0.x + v.x * spec.dist, y: T0.y + v.y * spec.dist, z: v.z * spec.dist } };
  }
  const proj = (x, y, z) => {
    const dx = x - cam.eye.x, dy = y - cam.eye.y, dz = z - cam.eye.z;
    const xc = dx * cam.r.x + dy * cam.r.y, yc = dx * cam.u.x + dy * cam.u.y + dz * cam.u.z, zc = Math.max(1, -(dx * cam.v.x + dy * cam.v.y + dz * cam.v.z));
    return { x: cam.ox + cam.s * xc / zc, y: cam.oy - cam.s * yc / zc, d: -zc };
  };
  const MAT = {
    slab: ['#060c11', '#0e1820'], street: '#0b141b', field: '#111e1c', plate: ['#0d1820', '#13202a'], plaza: ['#101c24', '#17252e'],
    bldg: ['#0e1820', '#2b3d48'], house: ['#0f1a21', '#2d3c45'], roof: ['#101a21', '#35454e'],
    park: ['#11251f', '#1f3730'], tree: ['#142b25', '#365748'], water: '#0a1c28',
  };
  let LIGHT = null;
  const shadeOf = (mat, n) => { const k = clamp(v3.dot(n, LIGHT), 0, 1); return mix(mat[0], mat[1], .12 + .88 * k); };

  // An organic town (or the rural edge of one): a warped street mesh with gaps, curved main roads, a winding river,
  // parks or fields. Flat: streets are lines on one quiet surface.
  const catmull = (pts, k = 6) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let s2 = 0; s2 < k; s2++) {
        const t = s2 / k, t2 = t * t, t3 = t2 * t;
        out.push({ x: .5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: .5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3) });
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  };
  const blob = (cx, cy, r, R, n = 9) => [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2, rr = r * (.75 + R() * .4); return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr * (.8 + R() * .3) }; });
  function genWorld(sc, R, pinsXY) {
    const W = cam.W, D = cam.D, MX = narrow ? 520 : 900, MB = 1100, MF = narrow ? 240 : 260, back = -cam.f.y >= 0;
    const x0 = -MX, x1 = W + MX, y0 = back ? -MF : -MB, y1 = back ? D + MB : D + MF;
    const w = { W, D, x0, x1, y0, y1, items: [], flats: [], shadows: [], foot: [], lines: [], water: null };
    const rural = !!sc.rural, step = rural ? 170 : 108;
    const ph = [0, 1, 2, 3].map(() => R() * 6);
    const warp = (x, y) => ({ x: x + 40 * Math.sin(y / 280 + ph[0]) + 18 * Math.sin(y / 101 + ph[1]), y: y + 36 * Math.sin(x / 320 + ph[2]) + 16 * Math.sin(x / 117 + ph[3]) });
    const nx = Math.ceil((x1 - x0) / step) + 1, ny = Math.ceil((y1 - y0) / step) + 1, N = [];
    for (let i = 0; i < nx; i++) { N[i] = []; for (let j = 0; j < ny; j++) N[i][j] = warp(x0 + i * step + (R() - .5) * step * .42, y0 + j * step + (R() - .5) * step * .42); }
    const mainRows = [Math.floor(ny * .36), Math.floor(ny * .72)], mainCol = Math.floor(nx * .46) + (sc.seed % 3) - 1;
    const nearPin = (a, b) => pinsXY.some(p => Math.hypot((a.x + b.x) / 2 - p.x, (a.y + b.y) / 2 - p.y) < 52);
    const drop = rural ? .52 : .2;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      if (i < nx - 1 && !mainRows.includes(j) && R() > drop && !nearPin(N[i][j], N[i + 1][j])) w.lines.push({ pts: [N[i][j], N[i + 1][j]], w: 1 });
      if (j < ny - 1 && i !== mainCol && R() > drop && !nearPin(N[i][j], N[i][j + 1])) w.lines.push({ pts: [N[i][j], N[i][j + 1]], w: 1 });
      // now and then a lane cuts across a block
      if (!rural && i < nx - 1 && j < ny - 1 && R() < .07) w.lines.push({ pts: [N[i][j], N[i + 1][j + 1]], w: 1 });
    }
    for (const j of mainRows) w.lines.push({ pts: catmull(N.map(c => c[j])), w: 2 });
    w.lines.push({ pts: catmull(N[mainCol]), w: 2 });
    if (sc.river) {
      const yc = x => D * .46 + 90 * Math.sin(x / 420 + ph[1]) + 30 * Math.sin(x / 150 + ph[2]), half = 22;
      const c = []; for (let x = x0; x <= x1; x += 30) c.push({ x, y: yc(x) });
      w.water = { yc, half, pts: [...c.map(p => ({ x: p.x, y: p.y - half })), ...c.reverse().map(p => ({ x: p.x, y: p.y + half }))] };
    }
    // green: parks in town, fields at its rural edge
    const nG = rural ? 10 : 5;
    for (let k = 0; k < nG; k++) {
      const cx = x0 + R() * (x1 - x0), cy = y0 + R() * (y1 - y0);
      if (pinsXY.some(p => Math.hypot(cx - p.x, cy - p.y) < 150)) continue;
      let pts;
      if (rural) { const a = R() * .6, l = 120 + R() * 120, d = 80 + R() * 90, ca = Math.cos(a), sa = Math.sin(a); pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => ({ x: cx + ca * u * l - sa * v * d, y: cy + sa * u * l + ca * v * d })); }
      else pts = blob(cx, cy, 60 + R() * 60, R);
      w.flats.push({ pts: pts.map(p => P3(p.x, p.y, 0)), fill: rural && k % 2 ? MAT.field : MAT.park[1] });
    }
    // Town fabric: generated in the same perspective as the existing map. Never represent actual addresses.
    if(sc.extended==='around'){
      const den=sc.scale<2?1:sc.scale===2?.45:.25;
      for(let i=1;i<nx-1;i++)for(let j=1;j<ny-1;j++){
        const p=N[i][j],q=N[i+1][j+1],cx=(p.x+q.x)/2,cy=(p.y+q.y)/2;
        if(R()>den*.64||!((cx>-500)&&(cx<W+500)&&(cy>-650)&&(cy<D+200)))continue;
        if(pinsXY.some(p=>Math.hypot(cx-p.x,cy-p.y)<65))continue;
        if(w.water&&Math.abs(cy-w.water.yc(cx))<64)continue;
        const size=15+R()*19,sz=11+R()*16,ht=8+R()*16;
        if(sc.scale<2){
          if(R()<.68)addHouse(w,cx,cy,size*1.25,sz,ht,ht*.43,undefined);
          else addBox(w,cx-size*.6,cy-sz*.6,cx+size*.6,cy+sz*.6,0,ht*1.5,MAT.bldg,undefined);
          if(R()<.65)addTree(w,cx+size*.8,cy+sz*.7,7+R()*6,17+R()*10,undefined);
        }else if(R()<.65){addHouse(w,cx,cy,size,sz,ht,ht*.4,undefined);addHouse(w,cx+size*1.3,cy+sz*.7,size*.7,sz*.7,ht*.8,ht*.4,undefined);}
        else addTree(w,cx,cy,11,28,undefined);
      }
    }
    return w;
  }

  // a polyhedron face: world points, outward normal, material, and whether it belongs to a landmark
  function face(item, pts, mat, ref, land) {
    const n0 = v3.norm(v3.cross(v3.sub(pts[1], pts[0]), v3.sub(pts[2], pts[0])));
    const c = pts.reduce((a, p) => ({ x: a.x + p.x / pts.length, y: a.y + p.y / pts.length, z: a.z + p.z / pts.length }), { x: 0, y: 0, z: 0 });
    const n = v3.dot(n0, v3.sub(c, ref)) < 0 ? { x: -n0.x, y: -n0.y, z: -n0.z } : n0;
    item.faces.push({ pts, n, mat, land, c });
  }
  const P3 = (x, y, z) => ({ x, y, z });
  function addBox(w, x0, y0, x1, y1, z0, h, mat, land, topMat) {
    const it = { faces: [], c: P3((x0 + x1) / 2, (y0 + y1) / 2, z0 + h / 2) }, z1 = z0 + h, ref = it.c;
    face(it, [P3(x0, y0, z1), P3(x1, y0, z1), P3(x1, y1, z1), P3(x0, y1, z1)], topMat || mat, ref, land);
    face(it, [P3(x0, y0, z0), P3(x1, y0, z0), P3(x1, y0, z1), P3(x0, y0, z1)], mat, ref, land);
    face(it, [P3(x0, y1, z0), P3(x1, y1, z0), P3(x1, y1, z1), P3(x0, y1, z1)], mat, ref, land);
    face(it, [P3(x0, y0, z0), P3(x0, y1, z0), P3(x0, y1, z1), P3(x0, y0, z1)], mat, ref, land);
    face(it, [P3(x1, y0, z0), P3(x1, y1, z0), P3(x1, y1, z1), P3(x1, y0, z1)], mat, ref, land);
    w.items.push(it);
    if (z0 === 0) w.shadows.push({ x0, y0, x1, y1, h }), w.foot.push({ x0, y0, x1, y1 });
    return it;
  }
  function addHouse(w, cx, cy, sx, sy, h, rh, land) {
    const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2;
    const it = addBox(w, x0, y0, x1, y1, 0, h, MAT.house, land, MAT.roof);
    it.faces.shift();                                     // the flat top gives way to a gabled roof
    const ref = P3(cx, cy, h), top = h + rh;
    if (sx >= sy) {
      face(it, [P3(x0, y0, h), P3(x1, y0, h), P3(x1, cy, top), P3(x0, cy, top)], MAT.roof, ref, land);
      face(it, [P3(x0, y1, h), P3(x1, y1, h), P3(x1, cy, top), P3(x0, cy, top)], MAT.roof, ref, land);
      face(it, [P3(x0, y0, h), P3(x0, y1, h), P3(x0, cy, top)], MAT.house, ref, land);
      face(it, [P3(x1, y0, h), P3(x1, y1, h), P3(x1, cy, top)], MAT.house, ref, land);
    } else {
      face(it, [P3(x0, y0, h), P3(x0, y1, h), P3(cx, y1, top), P3(cx, y0, top)], MAT.roof, ref, land);
      face(it, [P3(x1, y0, h), P3(x1, y1, h), P3(cx, y1, top), P3(cx, y0, top)], MAT.roof, ref, land);
      face(it, [P3(x0, y0, h), P3(x1, y0, h), P3(cx, y0, top)], MAT.house, ref, land);
      face(it, [P3(x0, y1, h), P3(x1, y1, h), P3(cx, y1, top)], MAT.house, ref, land);
    }
    it.c = P3(cx, cy, h / 2);
  }
  function addTree(w, x, y, r, h, land) {
    const it = { faces: [], c: P3(x, y, h / 3) }, k = 5, ap = P3(x, y, h + 4), rot = (x * 7 + y * 3) % 6;
    for (let i = 0; i < k; i++) {
      const a = rot + i / k * Math.PI * 2, b = rot + (i + 1) / k * Math.PI * 2;
      face(it, [P3(x + r * Math.cos(a), y + r * Math.sin(a), 4), P3(x + r * Math.cos(b), y + r * Math.sin(b), 4), ap], MAT.tree, P3(x, y, h * .25), land);
    }
    w.items.push(it);
  }
  const flat = (w, x0, y0, x1, y1, fill, land) => w.flats.push({ pts: [P3(x0, y0, 0), P3(x1, y0, 0), P3(x1, y1, 0), P3(x0, y1, 0)], fill, land });

  // one quiet landmark where a pin hovers
  function landmark(w, land, cx, cy, L, R) {
    if (land === 'home') addHouse(w, cx, cy, 58, 44, 15, 13, L);
    else if (land === 'office') addBox(w, cx - 30, cy - 28, cx + 30, cy + 28, 0, 70, MAT.bldg, L);
    else if (land === 'business') { addBox(w, cx - 36, cy - 26, cx + 2, cy + 12, 0, 84, MAT.bldg, L); addBox(w, cx + 10, cy - 20, cx + 40, cy + 10, 0, 56, MAT.bldg, L); }
    else if (land === 'school') { addBox(w, cx - 46, cy - 22, cx + 34, cy + 16, 0, 22, MAT.bldg, L); addBox(w, cx + 34, cy - 22, cx + 52, cy - 4, 0, 42, MAT.bldg, L); }
    else if (land === 'park') { w.flats.push({ pts: blob(cx, cy, 78, R).map(p => P3(p.x, p.y, 0)), fill: MAT.park[1], land: L }); for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + .4; addTree(w, cx + Math.cos(a) * 34, cy + Math.sin(a) * 30, 10, 24, L); } }
    else if (land === 'cafe') { addBox(w, cx - 24, cy - 20, cx + 22, cy + 14, 0, 15, MAT.house, L, MAT.roof); addBox(w, cx - 26, cy + 14, cx + 24, cy + 26, 11, 2, MAT.roof, L); }
  }


function drawGround(){
    const gx = world, inView = q => q.x > box.l - 60 && q.x < box.l + box.w + 60 && q.y > box.t - 80 && q.y < box.t + box.h + 60;
    svg('path', { d: poly([P3(gx.x0, gx.y0, 0), P3(gx.x1, gx.y0, 0), P3(gx.x1, gx.y1, 0), P3(gx.x0, gx.y1, 0)].map(p => proj(p.x, p.y, 0))), fill: MAT.street }, gGround);

    // landmark faces carry data-land: hovering (or tapping) a landmark shows what feeds its pin
    const mark = (e, land) => { e.setAttribute('data-land', land); e.setAttribute('pointer-events', 'visiblePainted'); };
    if (world.water) svg('path', { d: poly(world.water.pts.map(p => proj(p.x, p.y, 0))), fill: MAT.water, stroke: '#16394a', 'stroke-width': .8 }, gGround);
    for (const fl of world.flats) {
      const fq = fl.pts.map(p => proj(p.x, p.y, p.z));
      if (!fq.some(inView)) continue;
      const e = svg('path', { d: poly(fq), fill: fl.fill }, gGround);
      if (fl.land !== undefined) { mark(e, fl.land); landFaces.push({ el: e, base: fl.fill, flat: true, pin: fl.land }); }
    }
    // A park's looping footpath. This is scenery, not a network wire.
    if(sc.extended==='around')for(const p of pinObjs.filter(p=>p.pd.land==='park')){
      const path=Array.from({length:29},(_,i)=>{const a=i/28*Math.PI*2;return proj(p.x+Math.cos(a)*50,p.y+Math.sin(a)*34,0);});
      svg('path',{d:'M'+path.map(q=>f1(q.x)+','+f1(q.y)).join('L'),fill:'none',stroke:'#9caa8d','stroke-opacity':'.30','stroke-width':2.2,'stroke-linecap':'round'},gGround);
    }
    // streets: thin lines on the surface; main roads a little wider
    for (const [wd, col] of [[1, '#22394a'], [2, '#30505f']]) {
      const d = world.lines.filter(l => l.w === wd).map(l => { const q = l.pts.map(p => proj(p.x, p.y, 0)); return q.some(inView) ? 'M' + q.map(p => `${f1(p.x)},${f1(p.y)}`).join('L') : ''; }).join('');
      svg('path', { d, fill: 'none', stroke: col, 'stroke-width': wd === 2 ? 2.4 : 1.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gGround);
    }
    // building shadows: footprint swept along the light, on the ground
    const sx = -LIGHT.x / LIGHT.z, sy = -LIGHT.y / LIGHT.z;
    const hull = pts => { pts = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y); const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); const lo = [], up = []; for (const p of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of pts.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
    const shadowD = world.shadows.filter(b => inView(proj((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, 0))).map(b => { const c = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]]; return 'M' + hull(c.flatMap(([x, y]) => [proj(x, y, 0), proj(x + sx * b.h * .55, y + sy * b.h * .55, 0)])).map(p => `${f1(p.x)},${f1(p.y)}`).join('L') + 'Z'; }).join('');
    svg('path', { d: shadowD, fill: '#03070a', opacity: '.42' }, gGround);
    // solids, far to near; inside each solid, its visible faces far to near
    const solids = world.items.map(it => ({ it, q: proj(it.c.x, it.c.y, it.c.z) })).filter(o => inView(o.q)).map(o => ({ it: o.it, d: o.q.d })).sort((a, b) => a.d - b.d);
    for (const { it } of solids) {
      const vis = it.faces.filter(fc => v3.dot(fc.n, v3.sub(cam.eye, fc.c)) > .002).map(fc => ({ fc, d: proj(fc.c.x, fc.c.y, fc.c.z).d })).sort((a, b) => a.d - b.d);
      for (const { fc } of vis) {
        const fill = shadeOf(fc.mat, fc.n), top = fc.n.z > .5;
        const e = svg('path', { d: poly(fc.pts.map(p => proj(p.x, p.y, p.z))), fill, stroke: mix(fill, '#5b7584', top ? .28 : .1), 'stroke-width': .5, 'stroke-linejoin': 'round' }, gGround);
        if (fc.land !== undefined) { mark(e, fc.land); landFaces.push({ el: e, base: fill, top, pin: fc.land }); }
        if(sc.extended==='around'&&!top&&Math.abs(fc.n.z)<.12&&fc.pts.length===4&&(fc.mat===MAT.house||fc.mat===MAT.bldg)){
          const [a,b,c,d]=fc.pts;const dh=d.z-a.z;
          if(dh>8){const along=(u,v)=>proj(a.x+(b.x-a.x)*u+(d.x-a.x)*v,a.y+(b.y-a.y)*u+(d.y-a.y)*v,a.z+(b.z-a.z)*u+dh*v);
            const lit=fc.land!==undefined||Math.sin(fc.c.x*43.24+fc.c.y*7.23)>.45;
            for(const u of [.29,.63]){const w=.13,lo=.29,hi=.57;const q=[along(u-w/2,lo),along(u+w/2,lo),along(u+w/2,hi),along(u-w/2,hi)];svg('path',{d:poly(q),fill:lit?'#c9ad78':'#14202a',opacity:lit?(fc.land!==undefined?.63:.28):'.55'},gGround);}
          }
        }
      }
    }


}
function drawCones(){
    const ring = (x, y, r, n = 72) => { const out = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; out.push(proj(x + r * Math.cos(a), y + r * Math.sin(a), 0)); } return out; };
    const hull2 = pts => { pts = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y); const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); const lo = [], up = []; for (const p of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of pts.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
    pinObjs.forEach((p, i) => {
      const rim0 = ring(p.x, p.y, p.R), C = proj(p.x, p.y, 0);
      const tip = proj(p.x, p.y, p.z);                                      // the marker's tip: the apex of the cone
      const hl = hull2([tip, ...rim0]), ai = hl.indexOf(tip);
      const t1 = hl[(ai + 1) % hl.length], t2 = hl[(ai + hl.length - 1) % hl.length];
      const ys = rim0.map(q => q.y), xs = rim0.map(q => q.x);
      const gid = `oz10-cone-${i}`, gr = svg('linearGradient', { id: gid, gradientUnits: 'userSpaceOnUse', x1: f1(tip.x), y1: f1(tip.y), x2: f1(C.x), y2: f1(Math.max(...ys)) }, svgRoot.querySelector('defs'));
      svg('stop', { offset: '0', 'stop-color': RED, 'stop-opacity': '.18' }, gr);
      svg('stop', { offset: '1', 'stop-color': RED, 'stop-opacity': '.03' }, gr);
      const fill = svg('path', { d: poly(rim0), fill: RED, opacity: '.04' }, gFoot);
      const rim = svg('path', { d: poly(rim0), fill: 'none', stroke: RED, 'stroke-width': 1, opacity: '.6' }, gFoot);
      const pulse = svg('path', { fill: 'none', stroke: RED, 'stroke-width': 1, opacity: '0' }, gFoot);
      const body = svg('path', { d: poly(hl), fill: `url(#${gid})` }, gCone);
      const sides = svg('path', { d: `M${f1(t1.x)},${f1(t1.y)}L${f1(tip.x)},${f1(tip.y)}L${f1(t2.x)},${f1(t2.y)}`, fill: 'none', stroke: RED, 'stroke-width': 1, opacity: '.22' }, gCone);
      cones.push({ fill, rim, pulse, body, sides, C, p, rx: (Math.max(...xs) - Math.min(...xs)) / 2, ry: (Math.max(...ys) - Math.min(...ys)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2, ring });
      p.tip = tip;
    });


}

// Custom pictograms: a common drawing grammar, no platform-dependent emoji.
const icons={
 person:'<circle cx="12" cy="7" r="3.5"/><path d="M5 20v-2a7 7 0 0 1 14 0v2Z"/>',
 money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h1M17 15h1"/>',
 learn:'<path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
 friends:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2 20v-2a6 6 0 0 1 12 0v2H2ZM16 13c4 0 6 2 6 6h-5"/>',
 love:'<path d="M12 20 4 12C-1 6 7 1 12 7c5-6 13-1 8 5Z"/>',
 work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12c5 3 13 3 18 0M10 13h4v3h-4z"/>',
 family:'<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><circle cx="12" cy="13" r="2.4"/><path d="M2 17v-2c0-5 6-6 8-2M22 17v-2c0-5-6-6-8-2M8 21v-2a4 4 0 0 1 8 0v2"/>',
 sport:'<circle cx="12" cy="12" r="9"/><path d="m12 7 5 4-2 6H9l-2-6 5-4ZM12 7V3M17 11l4-1M15 17l3 4M9 17l-3 4M7 11l-4-1"/>',
 games:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8" cy="8" r=".7"/><circle cx="16" cy="8" r=".7"/><circle cx="12" cy="12" r=".7"/><circle cx="8" cy="16" r=".7"/><circle cx="16" cy="16" r=".7"/>',
 home:'<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
 office:'<path d="M6 21V3h12v18M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1"/>',
 park:'<path d="M12 21v-5M12 3 5 13h4l-4 4h14l-4-4h4L12 3Z"/>',
 school:'<path d="m3 9 9-6 9 6M5 9v12h14V9M9 21v-6h6v6M12 9v3"/>',
 cafe:'<path d="M3 7h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V7ZM17 8h2a3 3 0 0 1 0 6h-2M3 21h17"/>',
 pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 5 11 7-11 7Z"/>',next:'<path d="m9 5 7 7-7 7"/>',
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]||icons.person}</svg>`;
// Client ENROL vocabulary: canonical values remain distinct from compact display words.
const ROLES={
 'looking-for':{label:'LOOKING FOR',short:'LOOKING',color:'#e7c48b',refinements:['SEEK HELP','ANSWERS']},
 offering:{label:'OFFERING',short:'OFFERING',color:'#9bd9b4',refinements:['OFFER HELP','EXPERTISE']},
 expressing:{label:'EXPRESSING',short:'EXPRESSING',color:'#dfabc3',refinements:['OPINIONS','EXPERIENCES']},
 exploring:{label:'EXPLORING',short:'EXPLORING',color:'#91d6e7',refinements:['LEARNING','DEBATING']},
 connecting:{label:'CONNECTING',short:'CONNECTING',color:'#c8b8ee',refinements:['COMPANIONSHIP','NETWORKING']},
 creating:{label:'CREATING',short:'CREATING',color:'#9fbef0',refinements:['COLLABORATING','ORGANIZING']}
};
const roleWord=i=>i.refinement||ROLES[i.role].short;
const ROLE_KIND={LOOKING:'looking-for','SEEK HELP':'looking-for',ANSWERS:'looking-for',OFFERING:'offering','OFFER HELP':'offering',EXPERTISE:'offering',EXPRESSING:'expressing',OPINIONS:'expressing',EXPERIENCES:'expressing',EXPLORING:'exploring',LEARNING:'exploring',DEBATING:'exploring',CONNECTING:'connecting',COMPANIONSHIP:'connecting',NETWORKING:'connecting',CREATING:'creating',COLLABORATING:'creating',ORGANIZING:'creating'};
// Topic-specific illustrative compatibility, NOT a new client matching contract.
const SEEK_OFFER=[['LOOKING','OFFERING']];
const MATCH={JOB:SEEK_OFFER,MONEY:SEEK_OFFER,TEAM:SEEK_OFFER,LOVE:[['LOOKING','LOOKING']],DATE:[['LOOKING','LOOKING']],
 SKILLS:[...SEEK_OFFER,['LEARNING','EXPERTISE'],['ANSWERS','EXPERTISE']],HELP:[['SEEK HELP','OFFER HELP'],...SEEK_OFFER],
 FRIEND:[['CONNECTING','CONNECTING'],['COMPANIONSHIP','COMPANIONSHIP']],WALK:[['COMPANIONSHIP','COMPANIONSHIP'],['CONNECTING','CONNECTING']],FAMILY:[['CONNECTING','CONNECTING'],['COMPANIONSHIP','COMPANIONSHIP']],PARENTS:[['CONNECTING','CONNECTING'],['NETWORKING','NETWORKING']],
 STARTUP:[['COLLABORATING','COLLABORATING'],['CREATING','CREATING']],IDEA:[['COLLABORATING','COLLABORATING'],['CREATING','CREATING']],
 MUSIC:[['CREATING','COLLABORATING'],['LEARNING','EXPERTISE'],['EXPLORING','EXPRESSING']],ART:[['EXPLORING','EXPRESSING'],['LEARNING','EXPERTISE']],
 LOCAL:[['ANSWERS','EXPERTISE'],...SEEK_OFFER],SCHOOL:[['DEBATING','OPINIONS'],['LEARNING','EXPERTISE'],['EXPLORING','EXPRESSING']],
 PLAY:[['ORGANIZING','LOOKING'],['COLLABORATING','COLLABORATING'],['CREATING','CREATING']],SPORT:SEEK_OFFER,GAMES:[...SEEK_OFFER,['CONNECTING','CONNECTING']],
 BUSINESS:[['NETWORKING','NETWORKING'],...SEEK_OFFER],KNOWLEDGE:[['LEARNING','EXPERTISE']],DEBATE:[['DEBATING','OPINIONS']],EVENT:[['ORGANIZING','LOOKING']],
 TRAVEL:[['EXPLORING','EXPERIENCES'],['COMPANIONSHIP','COMPANIONSHIP']],BOOKS:[['EXPLORING','OPINIONS'],['LEARNING','EXPERTISE']],COOKING:[['LEARNING','EXPERTISE'],['EXPLORING','EXPERIENCES']]};
const itemFor=(item,word)=>{const role=ROLE_KIND[word];return {...item,role,refinement:word===ROLES[role].short?undefined:word};};
const pairableItems=(a,b)=>a.what===b.what&&a.sym===b.sym&&(!a.mode||!b.mode||a.mode===b.mode)&&(MATCH[a.what]||[]).some(([x,y])=>(roleWord(a)===x&&roleWord(b)===y)||(roleWord(a)===y&&roleWord(b)===x));
const counterpart=i=>{const w=roleWord(i);const p=(MATCH[i.what]||[]).find(([x,y])=>x===w||y===w);return p?(p[0]===w?p[1]:p[0]):(w==='LOOKING'?'OFFERING':'LOOKING');};
const C={money:'#a6dc87',learn:'#8cd4e9',friends:'#e3c481',love:'#f399b2',work:'#94baff',family:'#c9b9f0',sport:'#efad80',games:'#e4ca85'};
const P=(id,name,color,side)=>({id,name,color,side});
const Pin=(id,name,land,icon,r)=>({id,name,land,icon,r});
const T=(what,role,sym,refinement)=>({what,role,sym,refinement,color:C[sym]||'#c4dfdc'});
const L=(person,pin,items)=>({person,pin,items});
const seek=(w,s,r)=>T(w,'looking-for',s,r),offer=(w,s,r)=>T(w,'offering',s,r),connect=(w,s,r)=>T(w,'connecting',s,r),explore=(w,s,r)=>T(w,'exploring',s,r),create=(w,s,r)=>T(w,'creating',s,r),express=(w,s,r)=>T(w,'expressing',s,r);
const me='#e4d59e',peer='#a0c5d9';
// Open Horizons / creative prototype. The 019 runtime, map, scheduler and coupling are shared.
const person=(id,name,color,side,face,variant)=>({...P(id,name,color,side),face,variant});
const intent=(what,role,sym,refinement,mode)=>({...T(what,role,sym,refinement),mode});
Object.assign(MATCH,{
 'DOG WALK':[['COMPANIONSHIP','COMPANIONSHIP']], 'BOOKS':[['EXPERIENCES','EXPERIENCES'],['OPINIONS','OPINIONS']], 'TENNIS':[['LOOKING','LOOKING']], 'GARDENING':[['SEEK HELP','OFFER HELP'],['LEARNING','EXPERTISE']], 'PHOTOGRAPHY':[['COMPANIONSHIP','COMPANIONSHIP'],['LEARNING','EXPERTISE']], 'HIKING':[['COMPANIONSHIP','COMPANIONSHIP']], 'BIRDWATCHING':[['LEARNING','EXPERTISE']], 'RAILWAYS':[['EXPERIENCES','EXPERIENCES']], 'REPAIR':[['SEEK HELP','OFFER HELP']], 'JAZZ':[['OPINIONS','OPINIONS'],['EXPERIENCES','EXPERIENCES']]
});
const U=()=>person('u1','You',me,'left',null,0);
const A=(name,face=4)=>person('a',name,peer,'right',face,2);
const B=(name,face=1)=>person('b',name,'#b7cda7','right',face,3);
const walk=()=>connect('DOG WALK','friends','COMPANIONSHIP');
const books=()=>express('BOOKS','learn','EXPERIENCES');
const pin=(id,name,land,r)=>({...Pin(id,name,land,'',r)});
Object.assign(MATCH,{
 ROBOT:[['COLLABORATING','COLLABORATING']],ELECTRONICS:[['LOOKING','OFFERING'],['ANSWERS','EXPERTISE']],MECHANICS:[['LOOKING','OFFERING'],['ANSWERS','EXPERTISE']],
 REPAIR:[['LEARNING','EXPERTISE'],['SEEK HELP','OFFER HELP']],COMPUTERS:[['LEARNING','EXPERTISE']],
 ANIMATION:[['LEARNING','EXPERTISE'],['COLLABORATING','COLLABORATING']],FILM:[['COLLABORATING','COLLABORATING']],SOUND:[['COLLABORATING','COLLABORATING']],
 ENGLISH:[['LEARNING','EXPERTISE']],ITALIAN:[['LEARNING','EXPERTISE']]
});
const HOME=[
 {tab:'My possibilities',seed:11,personas:[P('u1','You',me,'left'),P('v1','Peer',peer,'right')],pins:[Pin('home','My neighbourhood','park','park',.30)],order:['home'],links:[
 L('u1','home',[seek('JOB','work'),seek('MONEY','money'),offer('SKILLS','learn','EXPERTISE'),connect('FRIEND','friends'),seek('LOVE','love'),seek('DATE','love'),explore('MUSIC','learn','LEARNING')]),
 L('v1','home',[offer('JOB','work'),offer('MONEY','money'),seek('SKILLS','learn','ANSWERS'),connect('FRIEND','friends'),seek('LOVE','love'),seek('DATE','love'),express('MUSIC','learn','EXPERIENCES')])],sr:'Two people with one persona each send independent streams toward one illustrative geographic area.'},
 {tab:'My life, my places',seed:23,river:true,rural:true,personas:[P('u1','You',me,'left'),P('v1','Peer',peer,'right')],pins:[Pin('home','My neighbourhood','park','park',.20),Pin('work','City centre','office','office',.19),Pin('park','West district','park','park',.20)],order:['home','work','park'],links:[
 L('u1','home',[connect('FRIEND','friends'),seek('HELP','friends','SEEK HELP'),offer('LOCAL','learn','EXPERTISE'),explore('ART','learn')]),L('v1','home',[connect('FRIEND','friends'),offer('HELP','friends','OFFER HELP'),seek('LOCAL','learn','ANSWERS'),express('ART','learn','OPINIONS')]),
 L('u1','work',[seek('JOB','work'),offer('SKILLS','learn','EXPERTISE'),create('IDEA','money','COLLABORATING')]),L('v1','work',[offer('JOB','work'),seek('SKILLS','learn'),create('IDEA','money','COLLABORATING')]),
 L('u1','park',[connect('FAMILY','family'),seek('SPORT','sport'),connect('WALK','friends')]),L('v1','park',[connect('FAMILY','family'),offer('SPORT','sport'),connect('WALK','friends')])],sr:'One persona on each side takes part across several geographic areas. Each wire has its own topic and role stream.'},
 {tab:'Different sides of me',seed:37,personas:[P('u1','Work','#94baff','left'),P('u2','Parent','#c9b9f0','left'),P('u3','Private','#f399b2','left'),P('v1','Work','#94baff','right'),P('v2','Parent','#c9b9f0','right'),P('v3','Private','#f399b2','right')],pins:[Pin('home','My neighbourhood','park','park',.30)],order:['home'],links:[
 L('u1','home',[seek('JOB','work'),offer('SKILLS','learn'),create('STARTUP','money')]),L('v1','home',[offer('JOB','work'),seek('SKILLS','learn'),create('STARTUP','money')]),
 L('u2','home',[connect('PARENTS','family'),create('PLAY','sport','ORGANIZING'),explore('SCHOOL','learn','DEBATING')]),L('v2','home',[connect('PARENTS','family'),create('PLAY','sport','ORGANIZING'),express('SCHOOL','learn','OPINIONS')]),
 L('u3','home',[seek('LOVE','love'),seek('DATE','love'),connect('FRIEND','friends')]),L('v3','home',[seek('LOVE','love'),seek('DATE','love'),connect('FRIEND','friends')])],sr:'Each human has three distinct persona contexts. The grouping illustrates each owner’s own private configuration; it is not information visible to other people.'},
 {tab:'My different worlds',seed:53,river:true,personas:[P('u1','Founder','#a6dc87','left'),P('u2','Parent','#c9b9f0','left'),P('u3','Social','#e3c481','left'),P('v1','Founder','#a6dc87','right'),P('v2','Parent','#c9b9f0','right'),P('v3','Social','#e3c481','right')],pins:[Pin('home','My neighbourhood','park','park',.21),Pin('biz','Business district','business','office',.18),Pin('school','North district','school','school',.18),Pin('cafe','East district','cafe','cafe',.17)],order:['biz','home','school','cafe'],links:[
 L('u1','biz',[seek('MONEY','money'),seek('TEAM','work'),offer('SKILLS','learn')]),L('v1','biz',[offer('MONEY','money'),offer('TEAM','work'),seek('SKILLS','learn')]),
 L('u1','home',[create('STARTUP','money'),seek('MONEY','money')]),L('v1','home',[create('STARTUP','money'),offer('MONEY','money')]),
 L('u2','home',[connect('PARENTS','family'),offer('HELP','family')]),L('v2','home',[connect('PARENTS','family'),seek('HELP','family')]),
 L('u2','school',[connect('PARENTS','family'),create('PLAY','sport'),explore('SCHOOL','learn')]),L('v2','school',[connect('PARENTS','family'),create('PLAY','sport'),express('SCHOOL','learn')]),
 L('u3','home',[connect('FRIEND','friends'),seek('DATE','love')]),L('v3','home',[connect('FRIEND','friends'),seek('DATE','love')]),
 L('u3','cafe',[connect('FRIEND','friends'),seek('GAMES','games'),seek('LOVE','love')]),L('v3','cafe',[connect('FRIEND','friends'),offer('GAMES','games'),seek('LOVE','love')])],sr:'Three personas on each side feed multiple places. Shared map anchors illustrate a possible shared area, not shared private pin ownership.'}
];
// 018: additional examples; existing four definitions and enrichment remain unchanged.
MATCH['WALK MY DOG']=[['COMPANIONSHIP','COMPANIONSHIP'],['CONNECTING','CONNECTING']];
MATCH['JAZZ MUSIC']=[['LEARNING','EXPERTISE'],['EXPLORING','EXPERIENCES']];
HOME.push(
 {tab:'Shared worlds',seed:71,river:true,extended:'network',personas:[person('u1','You',me,'left',null,0),person('a','Peer A',peer,'right',0,2),person('b','Peer B','#c9b9f0','right',1,0),person('c','Peer C','#a6dc87','right',5,1)],
 pins:[Pin('quarter','My neighbourhood','park','park',.19),Pin('city','City centre','cafe','cafe',.19)],order:['quarter','city'],links:[
 L('u1','quarter',[connect('FRIEND','friends','COMPANIONSHIP'),explore('ART','learn','LEARNING')]),
 L('a','quarter',[connect('FRIEND','friends','COMPANIONSHIP'),offer('ART','learn','EXPERTISE')]),
 L('a','city',[create('MUSIC','learn','COLLABORATING'),connect('BUSINESS','work','NETWORKING')]),
 L('b','city',[create('MUSIC','learn','CREATING'),connect('BUSINESS','work','NETWORKING')]),
 L('c','quarter',[connect('FRIEND','friends','COMPANIONSHIP'),express('ART','learn','EXPRESSING')]),
 L('c','city',[create('MUSIC','learn','CREATING'),connect('BUSINESS','work','NETWORKING')])],sr:'Four independent people participate in two geographic areas. Peer A and Peer C each connect to both areas. Shared relevance creates a network of possible encounters, not a pre-existing friendship chain.'},
 {tab:'Explore or do',seed:83,rural:true,extended:'modes',personas:[person('u1','You',me,'left',null,0),person('walker','Dog walker','#afd7a6','right',1,2),person('jazzman','Paris jazz musician','#b6bde6','right',3,4)],
 pins:[Pin('neighbourhood','My neighbourhood','dog-vignette','park',.20),Pin('paris','Rue des Lombards, Paris','jazz-vignette','cafe',.20)],order:['neighbourhood','paris'],links:[
 L('u1','neighbourhood',[intent('WALK MY DOG','connecting','friends','COMPANIONSHIP','DO'),intent('WALK MY DOG','connecting','friends',undefined,'DO')]),
 L('walker','neighbourhood',[intent('WALK MY DOG','connecting','friends','COMPANIONSHIP','DO'),intent('WALK MY DOG','connecting','friends',undefined,'DO')]),
 L('u1','paris',[intent('JAZZ MUSIC','exploring','learn','LEARNING','EXPLORE'),intent('JAZZ MUSIC','exploring','learn',undefined,'EXPLORE')]),
 L('jazzman','paris',[intent('JAZZ MUSIC','offering','learn','EXPERTISE','EXPLORE'),intent('JAZZ MUSIC','expressing','learn','EXPERIENCES','EXPLORE')])],sr:'One person takes part in two geographically independent worlds: walking the dog locally, and exploring jazz in Rue des Lombards, Paris. A different illustrative peer participates in each area. The musician is fictional; no real celebrity or live presence is implied.'}
);
HOME.forEach(s=>s.personas.forEach((p,i)=>{if(!s.extended&&s.personas.length>2){p.face=p.side==='left'?2:3;p.variant=(i%3)+1;}}));
HOME[0].caption="A reason to meet.";
HOME[1].caption="My interests can live in different places.";
HOME[2].caption="Different sides of the same person.";
HOME[3].caption="Independent Personas, independent places.";
HOME[4].caption="Shared areas connect different human worlds.";
HOME[5].caption="Explore an interest. Do something together.";

const HORIZONS=[
 {tab:'Build together',seed:107,personas:[person('u1','You',me,'left',null,0),person('a','Maker',peer,'right',2,2)],pins:[Pin('workshop','My city','school','office',.30)],order:['workshop'],links:[
 L('u1','workshop',[create('ROBOT','work','COLLABORATING'),offer('ELECTRONICS','learn','EXPERTISE'),seek('MECHANICS','learn','ANSWERS')]),
 L('a','workshop',[create('ROBOT','work','COLLABORATING'),seek('ELECTRONICS','learn','ANSWERS'),offer('MECHANICS','learn','EXPERTISE')])],
 matchSequence:[{what:'ROBOT'},{what:'MECHANICS'},{what:'ELECTRONICS'}],sr:'You and a maker bring complementary skills to the same city. Electronics and mechanics can complement one another as you collaborate on a robot.'},
 {tab:'Knowledge travels',seed:123,extended:'reach',personas:[person('u1','You',me,'left',null,0),person('walker','Local learner','#afd7a6','right',4,2),person('jazzman','Distant learner','#b6bde6','right',1,3)],pins:[Pin('neighbourhood','My neighbourhood','school','home',.19),Pin('paris','Lisbon, Portugal','cafe','cafe',.19)],order:['neighbourhood','paris'],links:[
 L('u1','neighbourhood',[offer('REPAIR','learn','OFFER HELP'),offer('COMPUTERS','learn','EXPERTISE')]),L('walker','neighbourhood',[seek('REPAIR','learn','SEEK HELP'),explore('COMPUTERS','learn','LEARNING')]),
 L('u1','paris',[offer('REPAIR','learn','EXPERTISE'),offer('COMPUTERS','learn','EXPERTISE')]),L('jazzman','paris',[explore('REPAIR','learn','LEARNING'),explore('COMPUTERS','learn','LEARNING')])],
 matchSequence:[{pin:'neighbourhood'},{pin:'paris'}],sr:'Your computer-repair knowledge could help one person in your neighbourhood and another in Lisbon. The distant encounter can take place online; each geographic Pin remains a place.'},
 {tab:'Beyond your circle',seed:139,river:true,extended:'network',personas:[person('u1','You',me,'left',null,0),person('a','Animator',peer,'right',0,2),person('b','Filmmaker','#c9b9f0','right',1,0),person('c','Sound artist','#a6dc87','right',5,1)],pins:[Pin('quarter','My neighbourhood','park','park',.19),Pin('city','City centre','cafe','cafe',.19)],order:['quarter','city'],links:[
 L('u1','quarter',[explore('ANIMATION','learn','LEARNING'),create('SOUND','work','COLLABORATING')]),L('a','quarter',[offer('ANIMATION','learn','EXPERTISE'),create('SOUND','work','COLLABORATING')]),
 L('a','city',[create('FILM','work','COLLABORATING'),create('SOUND','work','COLLABORATING')]),L('b','city',[create('FILM','work','COLLABORATING'),create('SOUND','work','COLLABORATING')]),
 L('c','quarter',[create('SOUND','work','COLLABORATING')]),L('c','city',[create('SOUND','work','COLLABORATING')])],
 matchSequence:[{people:['u1','a'],what:'ANIMATION'},{people:['a','b'],what:'FILM'},{people:['u1','c'],what:'SOUND'},{people:['c','b'],what:'SOUND'}],sr:'Four independent people participate in two areas. An animator and a sound artist each have reasons to participate in both. Separate compatible encounters reveal how a wider topology of opportunity can exist; no automatic sharing of contacts is implied.'},
 {tab:'Exchange possibilities',seed:151,personas:[person('u1','You',me,'left',null,0),person('a','Language partner',peer,'right',3,3)],pins:[Pin('city','City centre','cafe','cafe',.30)],order:['city'],links:[
 L('u1','city',[offer('ENGLISH','learn','EXPERTISE'),explore('ITALIAN','learn','LEARNING')]),L('a','city',[explore('ENGLISH','learn','LEARNING'),offer('ITALIAN','learn','EXPERTISE')])],
 matchSequence:[{what:'ENGLISH'},{what:'ITALIAN'}],sr:'A language exchange: you offer English expertise and want to learn Italian; your peer offers Italian expertise and wants to learn English. Both sides independently choose their intentions.'}
];
HORIZONS[0].caption="Two strengths. One new direction.";
HORIZONS[1].caption="Something ordinary to you could be valuable elsewhere.";
HORIZONS[2].caption="Expand beyond your usual circle.";
HORIZONS[3].caption="You could be someone\u2019s missing piece.";
const AROUND=[
 {tab:'Neighbourhood',seed:419,extended:'around',scale:0,caption:'A walk is a reason to meet.',personas:[U(),A('Dog walker'),B('Book lover')],pins:[pin('you','My neighbourhood','park',.105),pin('near','West district','cafe',.105),pin('far','East district','school',.075)],order:['you','near','far'],links:[
 L('u1','you',[walk(),books()]),L('a','near',[walk()]),L('b','far',[books()])],matchSequence:[{what:'DOG WALK'}],sr:'Your neighbourhood coverage overlaps the dog walker’s chosen area. A book lover has a compatible interest but their chosen area does not overlap yours. Only the overlapping compatible intentions can match.'},
 {tab:'City',seed:419,extended:'around',scale:1,caption:'A wider area opens another possibility.',personas:[U(),A('Dog walker'),B('Book lover')],pins:[pin('you','My city','park',.265),pin('near','West district','cafe',.105),pin('far','East district','school',.075)],order:['you','near','far'],links:[
 L('u1','you',[walk(),books()]),L('a','near',[walk()]),L('b','far',[books()])],matchSequence:[{what:'BOOKS'},{what:'DOG WALK'}],sr:'The same people choose the same geographic areas as before, but you now participate across a wider area. Both the dog walker and the book lover can have compatible overlapping encounters.'},
 {tab:'Region',seed:441,extended:'around',scale:2,rural:true,river:true,caption:'Some interests deserve a wider circle.',personas:[U(),A('Hiking partner',0),B('Birdwatcher',3)],pins:[pin('you','My region','park',.265),pin('near','River valley','park',.105),pin('far','Northern hills','park',.075)],order:['you','near','far'],links:[
 L('u1','you',[connect('HIKING','sport','COMPANIONSHIP'),explore('BIRDWATCHING','learn','LEARNING')]),L('a','near',[connect('HIKING','sport','COMPANIONSHIP')]),L('b','far',[offer('BIRDWATCHING','learn','EXPERTISE')])],matchSequence:[{what:'HIKING'},{what:'BIRDWATCHING'}],sr:'Choosing a region can reveal compatible hiking and birdwatching intentions in other parts of that region. Each person still chooses their own geographic coverage.'},
 {tab:'Country',seed:467,extended:'around',scale:3,rural:true,river:true,caption:'Your interests can reach across the country.',personas:[U(),A('Jazz enthusiast',5),B('Rail enthusiast',2)],pins:[pin('you','My country','business',.265),pin('near','Western region','cafe',.105),pin('far','Eastern region','school',.075)],order:['you','near','far'],links:[
 L('u1','you',[express('JAZZ','friends','OPINIONS'),express('RAILWAYS','learn','EXPERIENCES')]),L('a','near',[express('JAZZ','friends','OPINIONS')]),L('b','far',[express('RAILWAYS','learn','EXPERIENCES')])],matchSequence:[{what:'JAZZ'},{what:'RAILWAYS'}],sr:'A broad chosen area can connect you to people who share a less common interest. Geography indicates an area of participation, never a home address or exact location.'}
];
// First-pass, fictional section stories. Canonical roles; geographic Pins only.
const mk=(id,name,color,side,face,variant=0,owner=id)=>({...person(id,name,color,side,face,variant),owner});
const you=()=>mk('u1','You',me,'left',null,0,'you');
const your=(id,name,variant,color=me)=>mk(id,name,color,'left',2,variant,'you');
const other=(id,name,face=1,color=peer,variant=2)=>mk(id,name,color,'right',face,variant,id);
const area=(id,name,land='park',r=.24)=>Pin(id,name,land,'',r);
const scene=(tab,seed,caption,personas,pins,links,matchSequence=[],extra={})=>({tab,seed,caption,sr:caption,extended:'gallery',personas,pins,order:pins.map(p=>p.id),links,matchSequence,...extra});
const co=(w,s='work')=>create(w,s,'COLLABORATING');
const comp=(w,s='friends')=>connect(w,s,'COMPANIONSHIP');
const learning=(w,s='learn')=>explore(w,s,'LEARNING');
const expert=(w,s='learn')=>offer(w,s,'EXPERTISE');
const ask=(w,s='learn')=>seek(w,s,'ANSWERS');
const help=(w,s='friends')=>seek(w,s,'SEEK HELP');
const give=(w,s='friends')=>offer(w,s,'OFFER HELP');
const opinions=(w,s='learn')=>express(w,s,'OPINIONS');
const local=i=>({...i,mode:'LOCAL'}), virtual=i=>({...i,mode:'VIRTUAL'});
Object.assign(MATCH,{
 'ROBOTICS':[['COLLABORATING','COLLABORATING']], 'SINGING':[['COMPANIONSHIP','COMPANIONSHIP'],['LEARNING','EXPERTISE']], 'POETRY':[['EXPERIENCES','EXPERIENCES'],['LEARNING','EXPERTISE']],
 'RADIO':[['LEARNING','EXPERTISE'],['COMPANIONSHIP','COMPANIONSHIP']], 'CHESS':[['COMPANIONSHIP','COMPANIONSHIP'],['LEARNING','EXPERTISE']], 'BAKING':[['LEARNING','EXPERTISE']],
 'BEEKEEPING':[['LEARNING','EXPERTISE']], 'PERFUME':[['LEARNING','EXPERTISE']], 'CAVING':[['COMPANIONSHIP','COMPANIONSHIP'],['LEARNING','EXPERTISE']], 'MAGIC':[['LEARNING','EXPERTISE']],
 'SEWING':[['COLLABORATING','COLLABORATING'],['SEEK HELP','OFFER HELP']], 'DRILL':[['SEEK HELP','OFFER HELP']], 'KOREAN':[['LEARNING','EXPERTISE']],
 'PROGRAMMING':[['LEARNING','EXPERTISE']], 'ELECTRONICS':[['LEARNING','EXPERTISE'],['ANSWERS','EXPERTISE']], 'AI':[['LEARNING','EXPERTISE']], 'GAME DESIGN':[['COLLABORATING','COLLABORATING']],
 'BOARD GAMES':[['COMPANIONSHIP','COMPANIONSHIP']], 'CERAMICS':[['LEARNING','EXPERTISE']], 'ASTRONOMY':[['LEARNING','EXPERTISE']], 'FILM':[['COLLABORATING','COLLABORATING']], 'GUITAR':[['LEARNING','EXPERTISE']],
 'BREAD':[['LEARNING','EXPERTISE']], 'LANGUAGES':[['LEARNING','EXPERTISE']], 'READING':[['COMPANIONSHIP','COMPANIONSHIP']], 'HISTORY':[['OPINIONS','OPINIONS']], 'TRAILS':[['COMPANIONSHIP','COMPANIONSHIP']]
});
const PERSONAS=[
 scene('Different sides',201,'One person. Different reasons to meet.',[your('u1','Inventor',1,'#a6dc87'),your('u2','Singer',3,'#e3c481'),other('a','Maker',0),other('b','Music lover',4,'#c9b9f0')],[area('city','My city','business')],[L('u1','city',[co('ROBOTICS')]),L('u2','city',[comp('SINGING')]),L('a','city',[co('ROBOTICS')]),L('b','city',[comp('SINGING')])],[{what:'ROBOTICS'},{what:'SINGING'}],{ownerView:true}),
 scene('Different places',203,'Each Persona chooses its own world.',[your('u1','Founder',1,'#a6dc87'),your('u2','Parent',2,'#c9b9f0'),other('a','Collaborator',0),other('b','Parent peer',4,'#c9b9f0')],[area('city','City centre','business'),area('district','My neighbourhood','park')],[L('u1','city',[co('STARTUP'),connect('BUSINESS','work','NETWORKING')]),L('u2','district',[connect('PARENTS','family')]),L('a','city',[co('STARTUP'),connect('BUSINESS','work','NETWORKING')]),L('b','district',[connect('PARENTS','family')])],[{what:'STARTUP'},{what:'PARENTS'}],{ownerView:true}),
 scene('Keep worlds open',205,'All these interests can participate independently.',[your('u1','Work self',1,'#a6dc87'),your('u2','Poet',3,'#dfabc3'),your('u3','Chess player',2,'#e3c481'),other('a','Reader',4),other('b','Chess rival',1,'#c9b9f0')],[area('city','My city','cafe')],[L('u1','city',[seek('JOB','work'),co('STARTUP')]),L('u2','city',[learning('POETRY')]),L('u3','city',[comp('CHESS')]),L('a','city',[expert('POETRY')]),L('b','city',[comp('CHESS')])],[{what:'POETRY'},{what:'CHESS'}],{ownerView:true}),
 scene('Choose what to share',207,'A peer encounters only the Persona relevant to that encounter.',[your('u1','Radio hobbyist',2,'#e3c481'),your('u2','Professional',1,'#a6dc87'),other('a','Radio enthusiast',3)],[area('region','My region','park')],[L('u1','region',[learning('RADIO')]),L('u2','region',[co('STARTUP')]),L('a','region',[expert('RADIO')])],[{what:'RADIO'}],{ownerView:true,caption2:'Private owner view · Personas are not publicly linked.'})
];
const DISCOVERY=[
 scene('Try something',231,'A reason to meet may be hiding in plain sight.',[you(),other('a','Caving guide',0),other('b','Book lover',1,'#b7cda7')],[area('region','My region','park')],[L('u1','region',[learning('CAVING'),learning('BEEKEEPING')]),L('a','region',[expert('CAVING')]),L('b','region',[opinions('BOOKS')])],[{what:'CAVING'}],{reveal:true}),
 scene('Learn something',233,'Find knowledge through a shared curiosity.',[you(),other('a','Perfume maker',4),other('b','Beekeeper',3,'#b7cda7')],[area('city','My city','cafe')],[L('u1','city',[learning('PERFUME'),learning('BEEKEEPING')]),L('a','city',[expert('PERFUME')]),L('b','city',[expert('BEEKEEPING')])],[{what:'PERFUME'},{what:'BEEKEEPING'}],{reveal:true}),
 scene('Find your crowd',235,'A shared activity can reveal more than one possible companion.',[you(),other('a','Chess player',1),other('b','Chess player',4,'#c9b9f0')],[area('district','My neighbourhood','park')],[L('u1','district',[comp('CHESS')]),L('a','district',[comp('CHESS')]),L('b','district',[comp('CHESS')])],[{people:['u1','a']},{people:['u1','b']}],{reveal:true}),
 scene('Unexpected encounter',237,'What someone knows could become your next obsession.',[you(),other('a','Radio hobbyist',5),other('b','Magician',0,'#c9b9f0')],[area('city','My city','school'),area('region','Northern district','cafe')],[L('u1','city',[learning('RADIO')]),L('u1','region',[learning('MAGIC')]),L('a','city',[expert('RADIO')]),L('b','region',[expert('MAGIC')])],[{what:'RADIO'},{what:'MAGIC'}],{reveal:true})
];
const WORLDS=[
 scene('Technology',251,'One interest contains many smaller worlds.',[you(),other('a','Technology enthusiast',3)],[area('city','My city','business')],[L('u1','city',[learning('PROGRAMMING'),learning('ELECTRONICS'),learning('AI'),co('ROBOTICS')]),L('a','city',[expert('PROGRAMMING'),expert('ELECTRONICS'),expert('AI'),co('ROBOTICS')])],[{what:'ELECTRONICS'},{what:'ROBOTICS'},{what:'AI'}],{branches:['Technology','Programming','Electronics','AI','Robotics']}),
 scene('Create & play',253,'Even a game can become a world of its own.',[you(),other('a','Game maker',5)],[area('district','City centre','cafe')],[L('u1','district',[co('GAME DESIGN','games'),comp('BOARD GAMES','games'),comp('CHESS','games')]),L('a','district',[co('GAME DESIGN','games'),comp('BOARD GAMES','games'),comp('CHESS','games')])],[{what:'GAME DESIGN'},{what:'CHESS'}],{branches:['Games','Game design','Board games','Chess']}),
 scene('Discover a passion',255,'There are worlds you have never thought to search for.',[you(),other('a','Artist',4),other('b','Astronomer',0,'#b7cda7')],[area('region','My region','park')],[L('u1','region',[learning('CERAMICS'),learning('ASTRONOMY'),learning('GUITAR')]),L('a','region',[expert('CERAMICS'),expert('GUITAR')]),L('b','region',[expert('ASTRONOMY')])],[{what:'ASTRONOMY'},{what:'CERAMICS'}],{branches:['Curiosity','Ceramics','Astronomy','Guitar']}),
 scene('Everyday possibilities',257,'Big ambitions and little everyday things belong in the same world.',[you(),other('a','Neighbour',1),other('b','Colleague',2,'#b7cda7')],[area('local','My neighbourhood','park'),area('city','City centre','business')],[L('u1','local',[comp('DOG WALK'),help('DRILL'),seek('LOVE','love')]),L('u1','city',[seek('JOB','work'),connect('BUSINESS','work','NETWORKING')]),L('a','local',[comp('DOG WALK'),give('DRILL'),seek('LOVE','love')]),L('b','city',[offer('JOB','work'),connect('BUSINESS','work','NETWORKING')])],[{what:'DOG WALK'},{what:'JOB'},{what:'DRILL'}],{branches:['Life','Companionship','Help','Work']})
];
const MODES=[
 scene('Local',271,'A reason to meet right around the corner.',[you(),other('a','Neighbour',1)],[area('district','My neighbourhood','park')],[L('u1','district',[local(help('DRILL')),local(comp('DOG WALK'))]),L('a','district',[local(give('DRILL')),local(comp('DOG WALK'))])],[{what:'DRILL'},{what:'DOG WALK'}],{caption2:'Local · meet in person.'}),
 scene('Virtual',273,'Your kitchen here. Their kitchen in another country.',[you(),other('a','Baker',4)],[area('city','Lisbon, Portugal','cafe')],[L('u1','city',[virtual(learning('BREAD')),virtual(learning('BAKING'))]),L('a','city',[virtual(expert('BREAD')),virtual(expert('BAKING'))])],[{what:'BREAD'}],{caption2:'Virtual · share an experience online, with a chosen geographic area.'}),
 scene('Both ways',275,'One interest, two different ways to take part.',[you(),other('a','Local chess player',1),other('b','Paris chess player',5,'#c9b9f0')],[area('local','My neighbourhood','park'),area('paris','Paris, France','cafe')],[L('u1','local',[local(comp('CHESS'))]),L('u1','paris',[virtual(comp('CHESS'))]),L('a','local',[local(comp('CHESS'))]),L('b','paris',[virtual(comp('CHESS'))])],[{pin:'local'},{pin:'paris'}],{caption2:'Local or virtual · same Topic, independent choices.',separateMaps:true}),
 scene('Choose how',277,'A shared interest is not enough if you want different kinds of encounters.',[you(),other('a','Online learner',4),other('b','Local learner',3,'#b7cda7')],[area('city','My city','school')],[L('u1','city',[local(expert('GUITAR'))]),L('a','city',[virtual(learning('GUITAR'))]),L('b','city',[local(learning('GUITAR'))])],[{people:['u1','b'],what:'GUITAR'}],{caption2:'A compatible participation mode matters too.'})
];


// Collection 002: only the six subject folds are enriched. HOME stays exactly as in 001.
// Every path has one Persona source and one geographic receiving area. A chain
// is a sequence of independent compatible encounters, never a forwarded packet.
const topoP=(id,name,face=1,col=peer,side='right',variant=2,owner=id)=>mk(id,name,col,side,face,variant,owner);
const topoColors=['#a0c5d9','#b5d3b0','#c9b9f0','#e3b59c'];
const geo3=(names,lands=['park','school','cafe'])=>names.map((name,i)=>area('z'+i,name,lands[i],.18));
const localPlaces=()=>geo3(['My neighbourhood','City centre','North district']);
const widePlaces=()=>geo3(['My city','Lisbon, Portugal','Turin, Italy'],['school','cafe','business']);
const e=(id,z,...items)=>L(id,'z'+z,items);
const steps=(...xs)=>xs.map(([a,b,what,pin])=>({people:[a,b],what,...(pin!==undefined?{pin:'z'+pin}:{})}));
const top=(base,people,places,links,sequence,layout='chain',extra={})=>({...base,extended:'topology',topology:true,topologyLayout:layout,personas:people,pins:places,order:places.map(p=>p.id),links,matchSequence:sequence,...extra});
// Make a readable 3-zone chain with an optional upper/lower bridge, not a generic dense graph.
function chain(base,names,places,terms,opts={}){
 const people=[you(),...names.map((name,i)=>topoP(['a','b','c','d'][i],name,(i+1)%6,topoColors[i],'right',(i%4)+1))];
 const links=[],sequence=[];const ids=['u1','a','b','c'];
 terms.forEach(([x,y],i)=>{links.push(e(ids[i],i,x),e(ids[i+1],i,y));sequence.push([ids[i],ids[i+1],x.what,i]);});
 if(opts.bridge){const [i,j,x,y]=opts.bridge;links.push(e('d',i,x),e('d',j,y));for(const [k,item] of [[i,x],[j,y]]){const ix=terms[k].findIndex(q=>pairableItems(q,item));if(ix>=0)sequence.push([ids[k+ix],'d',item.what,k]);}}
 return top(base,people,places,links,steps(...sequence),'chain',{caption:opts.caption||base.caption,sr:opts.sr||base.sr,separateMaps:!!opts.separateMaps});
}
// Open Horizons: each new area has its own purpose, not a chain of forwarded messages.
HORIZONS[0]=chain(HORIZONS[0],['Electronics maker','Mechanic','Robot builder','Designer'],localPlaces(),[[learning('ELECTRONICS'),expert('ELECTRONICS')],[ask('MECHANICS'),expert('MECHANICS')],[co('ROBOT'),co('ROBOT')]],{bridge:[0,2,expert('ELECTRONICS'),co('ROBOT')],caption:'Different strengths. A bigger possibility.',sr:'The electronics maker also has a reason to meet a mechanic; the mechanic and designer independently collaborate on a robot. Each relationship has its own compatible intentions and geographic participation.'});
HORIZONS[1]=chain(HORIZONS[1],['Local learner','Repair mentor','Distant learner'],widePlaces(),[[expert('COMPUTERS'),learning('COMPUTERS')],[learning('REPAIR'),expert('REPAIR')],[expert('COMPUTERS'),learning('COMPUTERS')]],{separateMaps:true,caption:'Knowledge opens doors in other places.',sr:'Knowledge reaches different selected geographic areas. Each encounter is independent.'});
HORIZONS[2]=chain(HORIZONS[2],['Animator','Filmmaker','Producer','Sound artist'],localPlaces(),[[learning('ANIMATION'),expert('ANIMATION')],[co('FILM'),co('FILM')],[co('SOUND'),co('SOUND')]],{bridge:[0,2,expert('ANIMATION'),co('SOUND')],caption:'One connection opens another world.',sr:'An animator and filmmaker each have their own compatible encounters across geographic areas. The sound artist participates in more than one area. No access to private contacts is implied.'});
HORIZONS[3]=chain(HORIZONS[3],['Language partner','Italian speaker','English learner','Bilingual peer'],widePlaces(),[[expert('ENGLISH'),learning('ENGLISH')],[learning('ITALIAN'),expert('ITALIAN')],[expert('ENGLISH'),learning('ENGLISH')]],{bridge:[0,2,learning('ENGLISH'),expert('ENGLISH')],separateMaps:true,caption:'What you know is somebody else’s missing piece.',sr:'Language exchange creates several independent learning opportunities across chosen places.'});
// Personas: three private variants of a single human, never grouped publicly.
function personaWorld(base,names,others,terms,places=localPlaces(),extra={}){
 const colors=['#a6dc87','#c9b9f0','#e3c481'];
 const ps=names.map((name,i)=>your('u'+(i+1),name,i+1,colors[i]));
 const peers=others.map((name,i)=>topoP(['a','b','c'][i],name,(i+3)%6,topoColors[i],'right',i+1));
 const links=terms.flatMap(([x,y],i)=>[e(ps[i].id,i,x),e(peers[i].id,i,y)]);
 // An independent peer may have another context; never connect your Personas to one another.
 if(extra.bridge)links.push(e('b',extra.bridge[0],extra.bridge[1]));
 return top(base,[...ps,...peers],places,links,steps(...terms.map(([x],i)=>[ps[i].id,peers[i].id,x.what,i])),'parallel',{ownerView:true,caption:extra.caption||base.caption,caption2:'Your private view · separate Personas, separate participation.',sr:'Three independent Personas of the same owner participate in distinct opportunity networks. The owner grouping is private; it is not an identity link visible to peers.'});
}
PERSONAS[0]=personaWorld(PERSONAS[0],['Inventor','Singer','Chess player'],['Maker','Music lover','Chess player'],[[co('ROBOTICS'),co('ROBOTICS')],[comp('SINGING'),comp('SINGING')],[comp('CHESS'),comp('CHESS')]],geo3(['My neighbourhood','City centre','My city']),{bridge:[2,comp('CHESS')],caption:'One person. Three independent worlds.'});
PERSONAS[1]=personaWorld(PERSONAS[1],['Founder','Parent','Musician'],['Collaborator','Parent peer','Guitarist'],[[co('STARTUP'),co('STARTUP')],[connect('PARENTS','family'),connect('PARENTS','family')],[learning('GUITAR'),expert('GUITAR')]],geo3(['Business district','My neighbourhood','East district']),{bridge:[2,expert('GUITAR')],caption:'Choose a different geography for each side of you.'});
PERSONAS[2]=personaWorld(PERSONAS[2],['Work self','Poet','Chess player'],['Recruiter','Reader','Chess rival'],[[seek('JOB','work'),offer('JOB','work')],[learning('POETRY'),expert('POETRY')],[comp('CHESS'),comp('CHESS')]],localPlaces(),{bridge:[0,offer('JOB','work')],caption:'Your interests do not have to share an identity.'});
PERSONAS[3]=personaWorld(PERSONAS[3],['Radio hobbyist','Professional','Artist'],['Radio enthusiast','Co-founder','Ceramic artist'],[[learning('RADIO'),expert('RADIO')],[co('STARTUP'),co('STARTUP')],[learning('CERAMICS'),expert('CERAMICS')]],localPlaces(),{bridge:[2,expert('CERAMICS')],caption:'Each encounter sees only its relevant Persona.'});
// Discovery: show the existing constellation immediately. Only your own compatible
// arrivals reveal a possible peer to you; other illustrative encounters do not.
function discover(base,people,places,links,seq,caption){return top(base,people,places,links,seq,'fan',{reveal:true,caption,caption2:'Illustration · relevance is not access to another person’s contacts.',sr:'Several independent human contexts are visible in this illustrative world. A peer becomes relevant to you only after compatible intentions arrive in overlapping coverage.'});}
DISCOVERY[0]=discover(DISCOVERY[0],[you(),topoP('a','Caving guide',0),topoP('b','Beekeeper',3,topoColors[1]),topoP('c','Trail explorer',4,topoColors[2]),topoP('d','Book lover',2,topoColors[3])],geo3(['My region','River valley','Northern hills']),[e('u1',0,learning('CAVING'),learning('BEEKEEPING')),e('u1',1,comp('TRAILS')),e('a',0,expert('CAVING')),e('a',1,comp('TRAILS')),e('b',0,expert('BEEKEEPING')),e('b',2,learning('BEEKEEPING')),e('c',1,comp('TRAILS')),e('c',2,expert('BEEKEEPING')),e('d',2,comp('CHESS'))],steps(['u1','a','CAVING',0],['u1','b','BEEKEEPING',0],['u1','c','TRAILS',1],['b','c','BEEKEEPING',2]),'The right people emerge from a reason to meet.');
DISCOVERY[1]=discover(DISCOVERY[1],[you(),topoP('a','Perfume maker',4),topoP('b','Beekeeper',3,topoColors[1]),topoP('c','Baker',5,topoColors[2]),topoP('d','Chess player',2,topoColors[3])],localPlaces(),[e('u1',0,learning('PERFUME')),e('u1',1,learning('BEEKEEPING')),e('a',0,expert('PERFUME')),e('a',2,learning('BAKING')),e('b',1,expert('BEEKEEPING')),e('b',2,learning('BAKING')),e('c',2,expert('BAKING')),e('d',1,comp('CHESS'))],steps(['u1','a','PERFUME',0],['u1','b','BEEKEEPING',1],['a','c','BAKING',2]),'Curiosity connects you to particular people.');
DISCOVERY[2]=discover(DISCOVERY[2],[you(),topoP('a','Chess player',1),topoP('b','Chess player',4,topoColors[1]),topoP('c','Game maker',5,topoColors[2]),topoP('d','Walker',3,topoColors[3])],localPlaces(),[e('u1',0,comp('CHESS')),e('u1',1,comp('BOARD GAMES')),e('a',0,comp('CHESS')),e('a',1,comp('BOARD GAMES')),e('b',0,comp('CHESS')),e('b',2,co('GAME DESIGN','games')),e('c',1,comp('BOARD GAMES')),e('c',2,co('GAME DESIGN','games')),e('d',2,comp('DOG WALK'))],steps(['u1','a','CHESS',0],['u1','b','CHESS',0],['u1','c','BOARD GAMES',1],['b','c','GAME DESIGN',2]),'A shared activity can reveal more than one companion.');
DISCOVERY[3]=discover(DISCOVERY[3],[you(),topoP('a','Radio hobbyist',5),topoP('b','Magician',0,topoColors[1]),topoP('c','Film maker',2,topoColors[2]),topoP('d','Runner',4,topoColors[3])],localPlaces(),[e('u1',0,learning('RADIO')),e('u1',1,learning('MAGIC')),e('a',0,expert('RADIO')),e('a',2,co('FILM')),e('b',1,expert('MAGIC')),e('b',2,co('FILM')),e('c',2,co('FILM')),e('d',1,comp('TRAILS'))],steps(['u1','a','RADIO',0],['u1','b','MAGIC',1],['a','c','FILM',2]),'Your next curiosity may lead to an unexpected encounter.');
// World of Possibilities: the same network can host different semantic branches.
WORLDS[0]=chain(WORLDS[0],['Programmer','Electronics maker','AI enthusiast','Robotics maker'],localPlaces(),[[learning('PROGRAMMING'),expert('PROGRAMMING')],[learning('ELECTRONICS'),expert('ELECTRONICS')],[learning('AI'),expert('AI')]],{bridge:[0,2,expert('PROGRAMMING'),expert('AI')],caption:'One interest. Many reasons to meet.'});
WORLDS[0].links[4].items.push(co('ROBOTICS'));WORLDS[0].links[5].items.push(co('ROBOTICS'));WORLDS[0].matchSequence.push({people:['b','c'],what:'ROBOTICS'});
WORLDS[1]=chain(WORLDS[1],['Game maker','Board gamer','Chess player','Game enthusiast'],localPlaces(),[[co('GAME DESIGN','games'),co('GAME DESIGN','games')],[comp('BOARD GAMES','games'),comp('BOARD GAMES','games')],[comp('CHESS','games'),comp('CHESS','games')]],{bridge:[0,2,co('GAME DESIGN','games'),comp('CHESS','games')],caption:'Play, create, learn: a whole world inside one interest.'});
WORLDS[2]=chain(WORLDS[2],['Ceramic artist','Astronomer','Guitarist','Curious maker'],localPlaces(),[[learning('CERAMICS'),expert('CERAMICS')],[learning('ASTRONOMY'),expert('ASTRONOMY')],[learning('GUITAR'),expert('GUITAR')]],{bridge:[0,2,expert('CERAMICS'),expert('GUITAR')],caption:'There are interests you haven’t discovered yet.'});
WORLDS[3]=chain(WORLDS[3],['Dog walker','Helpful neighbour','Colleague','Entrepreneur'],localPlaces(),[[comp('DOG WALK'),comp('DOG WALK')],[help('DRILL'),give('DRILL')],[seek('JOB','work'),offer('JOB','work')]],{bridge:[0,2,comp('DOG WALK'),offer('JOB','work')],caption:'Small everyday things. Big life ambitions. One network.'});
// Keep the mode on the intention, never on a Pin. Geography is still mandatory in the illustration.
MODES[0]=chain(MODES[0],['Neighbour','Dog walker','Walking partner'],localPlaces(),[[local(help('DRILL')),local(give('DRILL'))],[local(comp('DOG WALK')),local(comp('DOG WALK'))],[local(comp('WALK')),local(comp('WALK'))]],{caption:'Local · meet in person across your chosen areas.'});
MODES[1]=chain(MODES[1],['Lisbon baker','Rome chef','Paris cook'],geo3(['Lisbon, Portugal','Rome, Italy','Paris, France']),[[virtual(learning('BREAD')),virtual(expert('BREAD'))],[virtual(learning('BAKING')),virtual(expert('BAKING'))],[virtual(learning('COOKING')),virtual(expert('COOKING'))]],{separateMaps:true,caption:'Virtual · connect online, even across distant places.'});
MODES[2]=chain(MODES[2],['Local chess player','Paris chess player','Rome chess player','Chess enthusiast'],geo3(['My neighbourhood','Paris, France','Rome, Italy']),[[local(comp('CHESS')),local(comp('CHESS'))],[virtual(comp('CHESS')),virtual(comp('CHESS'))],[virtual(learning('CHESS')),virtual(expert('CHESS'))]],{bridge:[0,2,local(comp('CHESS')),virtual(expert('CHESS'))],separateMaps:true,caption:'Same Topic. Local and virtual worlds can coexist.'});
MODES[3]=top(MODES[3],[you(),topoP('a','Local learner',1),topoP('b','Online learner',4,topoColors[1]),topoP('c','Guitar teacher',2,topoColors[2]),topoP('d','Online musician',3,topoColors[3])],localPlaces(),[e('u1',0,local(expert('GUITAR'))),e('u1',1,local(comp('CHESS'))),e('a',0,local(learning('GUITAR'))),e('a',1,local(comp('CHESS'))),e('b',0,virtual(learning('GUITAR'))),e('b',2,virtual(learning('GUITAR'))),e('c',1,local(comp('CHESS'))),e('c',2,virtual(expert('GUITAR'))),e('d',2,virtual(learning('GUITAR')))],steps(['u1','a','GUITAR',0],['u1','c','CHESS',1],['b','c','GUITAR',2]),'fan',{caption:'Same interest is not enough. How you meet matters.',caption2:'Local and virtual are choices on each intention.',sr:'Your local guitar expertise does not match a virtual learner in the same geographic area. A different virtual teacher can match that learner independently.'});
// Around You: keep all three approved centres and radii, add a peer participating
// in both adjacent areas. The first two tabs still differ by your radius only.
for(const s of AROUND){
 const near=s.links.find(l=>l.person==='a').items[0],far=s.links.find(l=>l.person==='b').items[0];
 const inv=i=>itemFor(i,counterpart(i));
 s.topology=true;s.personas.push(topoP('c',s.scale<2?'Neighbourhood peer':s.scale===2?'Nature enthusiast':'Culture enthusiast',5,topoColors[2]));
 s.links.push(L('c','near',[inv(near)]),L('c','far',[inv(far)]));
 s.matchSequence=[...s.matchSequence.map(x=>({...x,people:['u1',x.what===near.what?'a':'b']})),{people:['a','c'],what:near.what},{people:['b','c'],what:far.what}];
 s.caption=s.scale===0?'Your area intersects one world. Other worlds keep living.':s.scale===1?'Expand your area. Discover another part of the network.':s.scale===2?'A wider region brings more worlds within reach.':'An interest can connect people across an entire country.';
 s.sr+=' An independent peer participates in both adjacent areas. Its own compatible encounters do not grant you access to a private network.';
}

const SECTIONS={
 home:{title:'',scenes:HOME},'open-horizons':{title:'Open Horizons',scenes:HORIZONS},personas:{title:'Personas',scenes:PERSONAS},discovery:{title:'Discovery',scenes:DISCOVERY},'world-of-possibilities':{title:'World of Possibilities',scenes:WORLDS},'local-virtual':{title:'Local & Virtual',scenes:MODES},geo:{title:'Around You',scenes:AROUND}
};
// External English MASTER. The canonical records, not the old prototype factories, drive every scene.
const response=await fetch(new URL('catalog.en.json',document.baseURI),{cache:'no-cache'});
if(!response.ok)throw new Error('Fold catalog unavailable: '+response.status);
const catalog=await response.json();
const byId=(list)=>new Map(list.map(x=>[x.id,x]));
const topics=byId(catalog.vocabulary.topics),roles=byId(catalog.vocabulary.role_selections),strings=catalog.localization.strings;
for(const k of Object.keys(MATCH))delete MATCH[k];
for(const r of catalog.vocabulary.compatibility_rules){const what=topics.get(r.topic_id).source_what_key;(MATCH[what]??=[]).push(r.role_selection_ids.map(id=>roles.get(id).source_role_word));}
const sceneRecords=byId(catalog.scenarios);
for(const sec of catalog.sections){const key=sec.source_section_key; if(!SECTIONS[key])throw new Error('Unknown section '+key);
 SECTIONS[key].scenes=sec.scenario_ids.map(id=>{
  const c=sceneRecords.get(id),s=structuredClone(c.renderer.scene),wires=byId(c.wires),tx=byId(c.transmissions),pins=byId(c.pins),people=byId(c.personas),enc=byId(c.encounters);
  const byAlias=new Map(c.wires.map(w=>[w.renderer_alias,w]));
  s.catalogId=id;s.personas.forEach(p=>{p.index=s.personas.filter(q=>q.side===p.side).indexOf(p)+1;});
  for(const l of s.links){const w=byAlias.get(l.id);if(!w)throw new Error('Missing wire '+id+'/'+l.id);
   l.domain=pins.get(w.pin_id).geographic_domain_id;l.human=people.get(w.persona_id).human_id;
   l.items=w.transmission_ids.map(tid=>{const t=tx.get(tid);return {...t.renderer_item,txId:tid,topicId:t.topic_id,interest:t.interest_mode,participation:t.participation_mode};});
  }
  s.encounterOrder=c.choreography.coordinated_encounter_order.map(eid=>{const p=enc.get(eid);return {id:eid,items:p.transmission_ids.slice(),wires:p.wire_ids.map(wid=>wires.get(wid).renderer_alias)};});
  return s;
 });
}
let sectionKey='home',SCENES=SECTIONS.home.scenes;
const semanticPair=(a,b,x,y)=>a.link.human!==b.link.human&&a.link.domain===b.link.domain&&x.topicId===y.topicId&&x.interest===y.interest&&x.participation===y.participation&&pairableItems(x,y)&&!!overlapPoint(a.cone.p,b.cone.p);
// One random seed per visit, stable across resize and explicit test seeks.
const visitSeed=(Math.random()*4294967296)>>>0;
let timeline=[],plannedUntil=0,plannerRng,serial=0,matchCandidates=[],extendedMatchIx=0;
const PREVIEW=.88,PERSON_GAP=1.38,PAIR_DURATION=2.9,PULSE_DURATION=1.05;
const rand=()=>plannerRng();
const pick=a=>a[Math.floor(rand()*a.length)];
const travel=e=>e.len/packetSpeed();
const edgeGap=e=>Math.max(narrow?2.7:2.25,(narrow?73:104)/packetSpeed(),travel(e)/4);
function canLaunch(e,t){return !timeline.some(p=>((p.edge===e&&Math.abs(p.launch-t)<edgeGap(e))||(p.edge.a===e.a&&Math.abs(p.launch-t)<PERSON_GAP)));}
function addPacket(e,item,launch,pairId=null,alt=null){const p={edge:e,item,launch,time:launch+travel(e),pairId,alt:alt||counterpart(item),id:'p'+(++serial),side:e.link.side,cycle:serial,packet:serial};timeline.push(p);return p;}
function makeCandidates(){return sc.encounterOrder.map(p=>{const a=edges.find(e=>e.link.id===p.wires[0]),b=edges.find(e=>e.link.id===p.wires[1]);const x=a?.link.items.find(i=>i.txId===p.items[0]),y=b?.link.items.find(i=>i.txId===p.items[1]);if(!a||!b||!x||!y||!semanticPair(a,b,x,y))throw new Error('Invalid planned encounter: '+p.id);return {a,b,x,y,encounterId:p.id};});}
function planThrough(t){
 while(plannedUntil<t){
  const start=plannedUntil,end=start+60,maxT=Math.max(...edges.map(travel));
  // Reserve two visible launches whose actual arrivals coincide. No synthetic arrival events.
  let target=Math.max(start+maxT+.4, start<0?(sectionKey!=='home'?1.65:4):0)+(start<0?(sectionKey!=='home'?rand()*.25:rand()*1.3):rand()*2);
  while(target<end-1&&matchCandidates.length){
   for(let tries=0;tries<45;tries++){
    const q=matchCandidates[extendedMatchIx%matchCandidates.length],la=target-travel(q.a),lb=target-travel(q.b);
    if(la<start||lb<start||!canLaunch(q.a,la)||!canLaunch(q.b,lb))continue;
    const id='m'+(++serial);const p=addPacket(q.a,q.x,la,id,roleWord(q.y)),r=addPacket(q.b,q.y,lb,id,roleWord(q.x));
    p.time=r.time=target;extendedMatchIx++;break;
   }
   target+=sc.topology?3.8+rand()*1.4:7.5+rand()*5;
  }
  // Start subject folds with legible, genuinely in-flight intentions, not empty wires.
  // These are normal packets with actual launch/arrival times and obey source spacing.
  if(sectionKey!=='home'&&start<0){
   for(const e of edges.slice().sort((a,b)=>b.len-a.len)){
    if(timeline.some(p=>p.edge===e&&p.launch<=0&&p.time>0&&-p.launch/travel(e)>.24&&-p.launch/travel(e)<.78))continue;
    for(const f of [.52,.39,.65,.28,.76]){const launch=-travel(e)*f;
     if(launch>=start&&canLaunch(e,launch)){addPacket(e,e.link.items[0],launch);break;}
    }
   }
  }
  // Regular traffic interleaves independently between reserved dispatches.
  const jobs=[];for(const e of edges){const gap=edgeGap(e);let x=start+rand()*gap;while(x<end){jobs.push({e,t:x});x+=gap*(sc.topology?(1.65+rand()*.4):(1.03+rand()*.28));}}
  jobs.sort((a,b)=>a.t-b.t);
  for(const j of jobs){let t=j.t;for(let n=0;n<5&&!canLaunch(j.e,t);n++)t+=.29;if(t>=end||!canLaunch(j.e,t))continue;
   const prev=timeline.filter(p=>p.edge===j.e&&p.launch<t).sort((a,b)=>b.launch-a.launch)[0];
   const options=j.e.link.items.filter(i=>!prev||i.what!==prev.item.what||roleWord(i)!==roleWord(prev.item));
   addPacket(j.e,pick(options.length?options:j.e.link.items),t);
  }
  timeline.sort((a,b)=>a.launch-b.launch);plannedUntil=end;
 }
}
function initTimeline(){timeline=[];serial=0;extendedMatchIx=0;plannerRng=rng(visitSeed^sc.seed);matchCandidates=makeCandidates();plannedUntil=-Math.max(...edges.map(travel))-.8;planThrough(phase+25);}
function roleText(i){return roleWord(i);}
const humanWord=w=>String(w||'').toLowerCase().replace(/^./,c=>c.toUpperCase());

let gPairs,arrivalHistory=[],pairHistory=[],pending=[],activePair=null,latestArrival=null,eventCursor=0,pairSerial=0;
let sceneIx=0,sc=SCENES[0],nodes=[],edges=[],groundPeople=[],autoStart=performance.now(),selection=null,hover=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,phase=0,focusKey='',frame=0,resizeFrame=0,lastTime=performance.now(),runId=0;
const tabs=$('.tabs');
function buildTabs(){tabs.replaceChildren();SCENES.forEach((s,i)=>{const b=document.createElement('button');b.className='tab';b.type='button';b.id=`tab-${i}`;b.setAttribute('role','tab');b.setAttribute('aria-controls','world');b.textContent=s.tab;b.addEventListener('click',()=>{if(sceneIx!==i)select(i);else autoStart=performance.now();});b.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select((sceneIx+(e.key==='ArrowRight'?1:SCENES.length-1))%SCENES.length);tabs.children[sceneIx].focus({preventScroll:true});}});tabs.append(b);});}
$('#next').innerHTML=icon('next');$('#next').onclick=()=>select((sceneIx+1)%SCENES.length);
function updatePlay(){$('#play').innerHTML=icon(paused?'play':'pause');$('#play').setAttribute('aria-label',paused?'Play motion':'Pause motion');$('#play').title=paused?'Play motion':'Pause motion';}
$('#play').onclick=()=>{paused=!paused;lastTime=performance.now();updatePlay();wake();};updatePlay();
const motion=matchMedia('(prefers-reduced-motion: reduce)');motion.addEventListener('change',e=>{paused=e.matches;updatePlay();wake();});
function unproject(x,y,z){const U=(x-cam.ox)/cam.s,V=-(y-cam.oy)/cam.s;const d={x:cam.r.x*U+cam.u.x*V-cam.v.x,y:cam.r.y*U+cam.u.y*V-cam.v.y,z:cam.u.z*V-cam.v.z};const t=(z-cam.eye.z)/d.z;return{x:cam.eye.x+t*d.x,y:cam.eye.y+t*d.y,z};}
function ringScreen(p,r){return Array.from({length:72},(_,i)=>{const a=i*Math.PI/36;return proj(p.x+r*Math.cos(a),p.y+r*Math.sin(a),0)});}
function rectNode(type,d,x,y,w,h){const n={type,id:d.id,data:d,x,y,w,h,color:d.color||RED};nodes.push(n);return n;}
function node(type,id){return nodes.find(n=>n.type===type&&n.id===id);}
function layoutLegacyExtended(w,h){
 narrow=matchMedia('(max-width:720px)').matches;box={l:0,t:0,w,h};cam=makeCam(narrow?CAMERA.narrow:CAMERA.wide);
 cam.s=narrow?w*1.78:Math.min(w*1.19,h*2.8);cam.ox=w*.5;cam.oy=h*.60;
 const network=sc.extended==='network';
 const poses=network?(narrow?{u1:[.115,.18],a:[.865,.49],b:[.115,.82],c:[.865,.065]}:{u1:[.075,.69],a:[.50,.72],b:[.925,.69],c:[.50,.10]}):(narrow?{u1:[.12,.45],walker:[.87,.18],jazzman:[.87,.71]}:{u1:[.075,.46],walker:[.91,.22],jazzman:[.91,.73]});
 const wh=narrow?Math.min(48,w*.135):Math.min(64,w*.09),ph=narrow?28:38;
 sc.personas.forEach(pd=>{const [x,y]=poses[pd.id];rectNode('persona',pd,x*w,y*h,wh,ph);});
 const places=network?(narrow?[[.46,.31],[.48,.68]]:[[.275,.43],[.725,.43]]):(narrow?[[.49,.23],[.49,.68]]:[[.43,.26],[.65,.73]]);
 const target=narrow?Math.min(w*.19,h*.125):Math.min(w*(network?.137:.158),h*.19);
 pinObjs=sc.pins.map((pd,i)=>{
  const [fx,fy]=places[i],cx=fx*w,cy=fy*h,base=unproject(cx,cy,0);
  let R=target*1400/cam.s; // refine by measured projected ring width
  for(let k=0;k<4;k++){const q=ringScreen(base,R),rw=(Math.max(...q.map(v=>v.x))-Math.min(...q.map(v=>v.x)))/2;R*=target/Math.max(1,rw);}
  const z=network?Math.min(116,h*.21*1400/cam.s):Math.min(90,h*.145*1400/cam.s);
  const p={kind:'pin',ix:i,pd,x:base.x,y:base.y,z,R,r:12,k:.88};
  for(let k=0;k<18&&!ringScreen(p,p.R).every(q=>q.x>4&&q.x<w-4&&q.y>4&&q.y<h-6);k++)p.R*=.91;
  p.tip=proj(p.x,p.y,p.z);
  const labelY=network?p.tip.y-27:Math.max(15,Math.min(p.tip.y-31,cy-(narrow?66:85)));
  p.node=rectNode('pin',pd,p.tip.x,labelY,narrow?Math.min(w*.52,170):Math.min(w*.35,240),24);p.node.world=p;return p;
 });
 for(const n of nodes)if(n.type==='persona')n.world=unproject(n.x,n.y,0);
 contentTop=0;contentBottom=h;liftFrac=0;
 const R=rng(sc.seed*13+(narrow?500:0));world=genWorld(sc,R,pinObjs);
 if(network||sc.extended==='reach')pinObjs.forEach((p,i)=>landmark(world,p.pd.land,p.x,p.y,i,R));
 LIGHT=v3.norm({x:-.55*cam.g.x+.28*cam.f.x,y:-.55*cam.g.y+.28*cam.f.y,z:.95});
}

function layoutTopology(w,h){
 narrow=matchMedia('(max-width:720px)').matches;box={l:0,t:0,w,h};cam=makeCam(narrow?CAMERA.narrow:CAMERA.wide);
 cam.s=narrow?w*1.82:Math.min(w*1.17,h*2.75);cam.ox=w*.5;cam.oy=h*.60;
 const type=sc.topologyLayout||'chain',parallel=type==='parallel';
 let spots,poses;
 if(parallel){
  spots=narrow?[[.49,.19],[.51,.49],[.49,.79]]:[[.45,.19],[.55,.49],[.45,.80]];
  poses={u1:[.10,.13],u2:[.10,.43],u3:[.10,.73],a:[.90,.13],b:[.90,.43],c:[.90,.73]};
  if(narrow)poses={u1:[.135,.10],u2:[.135,.40],u3:[.135,.70],a:[.865,.10],b:[.865,.40],c:[.865,.70]};
 }else if(type==='fan'){
  spots=narrow?[[.47,.20],[.50,.50],[.48,.80]]:[[.30,.34],[.40,.74],[.76,.54]];
  poses=narrow?{u1:[.14,.33],a:[.86,.06],b:[.86,.36],c:[.86,.69],d:[.14,.72]}:{u1:[.07,.50],a:[.51,.09],b:[.63,.26],c:[.94,.45],d:[.74,.84]};
 }else{
  spots=narrow?[[.48,.21],[.52,.50],[.48,.79]]:[[.285,.53],[.50,.60],[.715,.53]];
  poses=narrow?{u1:[.14,.06],a:[.86,.26],b:[.14,.53],c:[.86,.81],d:[.14,.81]}:{u1:[.075,.69],a:[.37,.11],b:[.63,.11],c:[.925,.69],d:[.50,.86]};
 }
 const pw=narrow?Math.min(42,w*.125):57,ph=narrow?29:42;
 for(const pd of sc.personas){const [x,y]=poses[pd.id]||[.9,.83];rectNode('persona',pd,w*x,h*y,pw,ph);}
 const target=parallel?Math.min(w*(narrow?.175:.125),h*(narrow?.125:.142)):Math.min(w*(narrow?.155:.099),h*(narrow?.12:.205));
 pinObjs=sc.pins.map((pd,i)=>{const [fx,fy]=spots[i],base=unproject(fx*w,fy*h,0);let R=target*1400/cam.s;
  for(let j=0;j<4;j++){const q=ringScreen(base,R),rw=(Math.max(...q.map(v=>v.x))-Math.min(...q.map(v=>v.x)))/2;R*=target/Math.max(1,rw);}
  const p={kind:'pin',ix:i,pd,x:base.x,y:base.y,z:Math.min(105,h*(parallel?.14:.19)*1400/cam.s),R,r:12,k:.88};
  // Preserve the geographic footprint and move only its floating pin when necessary.
  const rimTop=Math.min(...ringScreen(p,p.R).map(q=>q.y));
  while(p.z>8&&proj(p.x,p.y,p.z).y<34)p.z-=4;
  while(p.z<160&&proj(p.x,p.y,p.z).y>rimTop-15&&proj(p.x,p.y,p.z).y>40)p.z+=4;
  p.tip=proj(p.x,p.y,p.z);p.node=rectNode('pin',pd,p.tip.x,p.tip.y-28,narrow?Math.min(w*.47,155):174,24);p.node.world=p;return p;
 });
 for(const n of nodes.filter(n=>n.type==='persona'))n.world=unproject(n.x,n.y,0);
 contentTop=0;contentBottom=h;liftFrac=0;
 const R=rng(sc.seed*13+(narrow?500:0));world=genWorld(sc,R,pinObjs);pinObjs.forEach((p,i)=>landmark(world,p.pd.land,p.x,p.y,i,R));
 LIGHT=v3.norm({x:-.55*cam.g.x+.28*cam.f.x,y:-.55*cam.g.y+.28*cam.f.y,z:.95});
}

function layoutGallery(w,h){
 narrow=matchMedia('(max-width:720px)').matches;box={l:0,t:0,w,h};cam=makeCam(narrow?CAMERA.narrow:CAMERA.wide);
 cam.s=narrow?w*1.83:Math.min(w*1.17,h*2.75);cam.ox=w*.50;cam.oy=h*.60;
 const np=sc.pins.length,ls=sc.personas.filter(p=>p.side==='left'),rs=sc.personas.filter(p=>p.side==='right');
 const width=narrow?Math.min(44,w*.14):62,ph=narrow?28:44;
 for(const [group,side] of [[ls,'left'],[rs,'right']]){
  const x=side==='left'?(narrow?.14:.10):(narrow?.86:.90);
  const row=group.length===1?[np===1?.48:.42]:group.length===2?[.22,.72]:[.10,.43,.76];
  group.forEach((p,i)=>rectNode('persona',p,w*x,h*row[i],width,ph));
 }
 const spots=np===1?[[.5,.53]]:narrow?[[.49,.30],[.51,.74]]:[[.43,.29],[.60,.76]];
 const target=np===1?Math.min(w*(narrow?.24:.23),h*.40):Math.min(w*(narrow?.205:.18),h*.235);
 pinObjs=sc.pins.map((pd,i)=>{const [fx,fy]=spots[i],cx=fx*w,cy=fy*h,base=unproject(cx,cy,0);let R=target*1400/cam.s;
  for(let j=0;j<4;j++){const q=ringScreen(base,R),rw=(Math.max(...q.map(v=>v.x))-Math.min(...q.map(v=>v.x)))/2;R*=target/Math.max(1,rw);}
  const p={kind:'pin',ix:i,pd,x:base.x,y:base.y,z:Math.min(110,h*(np===1?.24:.18)*1400/cam.s),R,r:12,k:.88};
  for(let j=0;j<20&&!ringScreen(p,p.R).every(q=>q.x>6&&q.x<w-6&&q.y>4&&q.y<h-5);j++)p.R*=.91;
  while(p.z>8&&proj(p.x,p.y,p.z).y<34)p.z-=4;
  p.tip=proj(p.x,p.y,p.z);p.node=rectNode('pin',pd,p.tip.x,p.tip.y-28,narrow?Math.min(w*.51,155):184,24);p.node.world=p;return p;
 });
 for(const n of nodes.filter(n=>n.type==='persona'))n.world=unproject(n.x,n.y,0);
 contentTop=0;contentBottom=h;liftFrac=0;
 const R=rng(sc.seed*13+(narrow?500:0));world=genWorld(sc,R,pinObjs);pinObjs.forEach((p,i)=>landmark(world,p.pd.land,p.x,p.y,i,R));
 LIGHT=v3.norm({x:-.55*cam.g.x+.28*cam.f.x,y:-.55*cam.g.y+.28*cam.f.y,z:.95});
}

function layoutExtended(w,h){
 if(sc.extended!=='around'){if(sc.extended==='topology')layoutTopology(w,h);else if(sc.extended==='gallery')layoutGallery(w,h);else layoutLegacyExtended(w,h);return;}
 narrow=matchMedia('(max-width:720px)').matches;box={l:0,t:0,w,h};cam=makeCam(narrow?CAMERA.narrow:CAMERA.wide);
 cam.s=narrow?w*2.0:Math.min(w*1.23,h*2.7);cam.ox=w*.50;cam.oy=h*.56;
 const poses=narrow?{u1:[.15,.09],a:[.83,.12],b:[.79,.82],c:[.14,.76]}:{u1:[.105,.48],a:[.90,.18],b:[.90,.73],c:[.55,.13]};
 const pw=narrow?38:52,ph=narrow?30:43;
 for(const pd of sc.personas){const [x,y]=poses[pd.id];rectNode('persona',pd,w*x,h*y,pw,ph);}
 // Keep centers stable when switching Neighbourhood -> City. Coverage, not people, changes.
 const base=unproject(w*(narrow?.45:.39),h*(narrow?.41:.54),0);
 const unit=Math.min(w*(narrow?.65:.50),h*(narrow?.45:.68))*1500/cam.s;
 const ax=cam.g.x,ay=cam.g.y,fx=cam.f.x,fy=cam.f.y;
 const centers=narrow?[base,{x:base.x+ax*unit*.34+fx*unit*.54,y:base.y+ay*unit*.34+fy*unit*.54},{x:base.x-ax*unit*.32+fx*unit*.91,y:base.y-ay*unit*.32+fy*unit*.91}]:[base,{x:base.x+ax*unit*.54-fx*unit*.34,y:base.y+ay*unit*.54-fy*unit*.34},{x:base.x+ax*unit*.91+fx*unit*.32,y:base.y+ay*unit*.91+fy*unit*.32}];
 // Distances and radii use the same ground coordinate system. In the first scene only near overlaps.
 const rr=[sc.scale===0?.40: .80,.30,.235];
 const makePin=(pd,i)=>{const c=centers[i],p={kind:'pin',ix:i,pd,x:c.x,y:c.y,z:Math.min(narrow?94:128,h*.17*1500/cam.s),R:rr[i]*unit,r:12,k:.88};return p;};
 pinObjs=sc.pins.map(makePin);
 // Preserve overlap ratios while fitting all circles together. A shared transform, never independent scaling.
 for(let tries=0;tries<30;tries++){
  const q=pinObjs.flatMap(p=>ringScreen(p,p.R));
  if(q.every(p=>p.x>9&&p.x<w-9&&p.y>12&&p.y<h-12))break;
  for(const p of pinObjs){p.x=base.x+(p.x-base.x)*.94;p.y=base.y+(p.y-base.y)*.94;p.R*=.94;}
 }
 for(const p of pinObjs){
  const rimTop=Math.min(...ringScreen(p,p.R).map(q=>q.y));
  for(let k=0;k<28&&proj(p.x,p.y,p.z).y>rimTop-18&&proj(p.x,p.y,p.z).y>52;k++)p.z+=6;
  const tip=p.tip=proj(p.x,p.y,p.z);const labelY=tip.y-30;p.node=rectNode('pin',p.pd,tip.x,labelY,narrow?Math.min(145,w*.45):160,24);p.node.world=p;}
 for(const n of nodes)if(n.type==='persona')n.world=unproject(n.x,n.y,0);
 contentTop=0;contentBottom=h;liftFrac=0;
 const R=rng(sc.seed*13+(narrow?500:0));world=genWorld(sc,R,pinObjs);
 for(const [i,p] of pinObjs.entries())landmark(world,p.pd.land,p.x,p.y,i,R);
 LIGHT=v3.norm({x:-.55*cam.g.x+.28*cam.f.x,y:-.55*cam.g.y+.28*cam.f.y,z:.95});
}
function layout(w,h){
 if(sc.extended){layoutExtended(w,h);return;}
 narrow=matchMedia('(max-width:720px)').matches;
 box={l:0,t:0,w,h};
 cam=makeCam(narrow?CAMERA.narrow:CAMERA.wide);
 cam.s=narrow?w*1.78:Math.min(w*1.19,h*2.8);
 cam.ox=w*.51;cam.oy=h*(narrow?.59:.60);
 const targetH=Math.min(cam.eye.z*.44,h*.23*(narrow?1350:1500)/(cam.s*cam.cp));
 const npi=sc.pins.length,np=sc.personas.length/2;
 let pinLayout={};
 const pw=narrow?(w<340?50:58):clamp(w*.14,94,126),ph=narrow?30:38,gap=narrow?15:22,LEVEL_TIGHT=true;
 const pos=npi===1?[[.5,.37]]:npi===3?[[.46,.15],[.54,.36],[.46,.57]]:[[.45,.12],[.55,.28],[.45,.48],[.55,.62]];
 const mp=npi===1?[[.5,.31]]:npi===3?[[.48,.13],[.54,.32],[.48,.52]]:[[.46,.07],[.55,.24],[.46,.41],[.55,.58]];
 const coords=narrow?mp:pos;
 sc.order.forEach((id,i)=>{pinLayout[id]={x:coords[i][0]*w,y:coords[i][1]*h,w:narrow?Math.min(84,w*.24):clamp(w*.106,87,112),h:narrow?28:31};});
 // Persona rows share an owner frame; ports face the map. No Topic nodes.
 const ownerY=(np===1?.31:.40)*h-(narrow?.07*h:0);
 for(const side of ['left','right']){
  const ps=sc.personas.filter(p=>p.side===side),x=side==='left'?pw/2+(narrow?7:15):w-pw/2-(narrow?7:15);
  const spread=np===1?0:Math.min(h*.235,ph+gap+(narrow?53:44));
  for(let i=0;i<ps.length;i++)rectNode('persona',ps[i],x,ownerY+(i-(np-1)/2)*spread,pw,ph);
 }
 // Preserve one common height and the ratio of world-space geographic radii. Fit the entire set, not independent screen circles.
 const refR=npi===1?.30:.19,desiredPx=narrow?(npi===1?Math.min(w*.29,122):w*(npi===4?.155:.185)):(npi===1?Math.min(w*.155,h*.29):Math.min(w*.11,h*.23));
 const radiusUnit=desiredPx*(narrow?1350:1500)/cam.s/refR;
 const specs=sc.pins.map(pd=>{const p=pinLayout[pd.id],n=rectNode('pin',pd,p.x,p.y,p.w,p.h);return{pd,n,tip:{x:n.x,y:n.y+n.h/2+23}};});
 const heightStart=targetH*(npi===1?1:npi===3?.74:.64);
 const candidate=(z,rscale)=>specs.map(({pd,n,tip},ix)=>{const pos=unproject(tip.x,tip.y,z);return{kind:'pin',ix,pd,x:pos.x,y:pos.y,z,R:pd.r*radiusUnit*rscale,r:12,k:.88,node:n,tip};});
 const inside=p=>ringScreen(p,p.R).every(q=>q.x>=7&&q.x<=w-7&&q.y>=12&&q.y<=h-10);
 let H=heightStart,fit=null;
 for(let rs=1;rs>=.55&&!fit;rs-=.05){for(let hs=1;hs>=.42;hs-=.04){const z=heightStart*hs;const all=candidate(z,rs);if(all.every(inside)){H=z;fit=all;break;}}}
 if(!fit){H=heightStart*.42;fit=candidate(H,.55);for(const p of fit){for(let tries=0;tries<24&&!inside(p);tries++)p.R*=.9;}}
 pinObjs=fit;
 // Personas sit on the line of the radius points their wires touch: Persona - radius side - Persona.
 // Each Persona targets the average height of the side points of the radii it feeds; a group keeps its order and spacing.
 {
  const S=np===1?0:(narrow?ph+gap+(LEVEL_TIGHT?30:53):ph+gap+44);
  const below=narrow?32:40,above=np===1?(narrow?14:12):(narrow?26:30);
  for(const side of ['left','right']){
   const ps=nodes.filter(n=>n.type==='persona'&&n.data.side===side);
   const t=ps.map(n=>{const ys=sc.links.filter(l=>l.person===n.id).map(l=>{const p=pinObjs.find(q=>q.pd.id===l.pin),ring=ringScreen(p,p.R);return ring.reduce((m,q)=>side==='left'?(q.x<m.x?q:m):(q.x>m.x?q:m)).y;});return ys.reduce((a,b)=>a+b,0)/ys.length;});
   let ys=t.slice();
   for(let k=0;k<40;k++)for(let i=1;i<ys.length;i++){const d=S-(ys[i]-ys[i-1]);if(d>0){ys[i-1]-=d/2;ys[i]+=d/2;}}
   const lo=above+ps[0].h/2+6,hi=h-below-ps[0].h/2-6,shift=Math.max(0,lo-ys[0])-Math.max(0,ys.at(-1)-hi);
   ps.forEach((n,i)=>{n.y=ys[i]+shift;});
  }
 }
 // Panel centres remain on the same semantic plane; layout is intentionally readability-first.
 {
  const pinTop=Math.min(...nodes.filter(n=>n.type==='pin').map(n=>n.y-n.h/2));
  const perTop=Math.min(...nodes.filter(n=>n.type==='persona').map(n=>n.y-n.h/2-(np===1?4:(narrow?24:28))));
  const top0=Math.min(pinTop,perTop);
  let bottom=0;for(const p of pinObjs)for(const q of ringScreen(p,p.R))bottom=Math.max(bottom,q.y);
  for(const n of nodes)if(n.type==='persona')bottom=Math.max(bottom,n.y+n.h/2+(narrow?34:42));
  const free=h-(bottom-top0),dy=top0-Math.max(narrow?8:12,free*(narrow?.42:.46));
  cam.oy-=dy;for(const n of nodes)n.y-=dy;liftFrac=dy/h;
  contentTop=top0-dy;contentBottom=bottom-dy;
 }
 for(const n of nodes){n.world=unproject(n.x,n.y,H);if(n.type==='pin')n.world=pinObjs.find(p=>p.pd.id===n.id);}
 const R=rng(sc.seed*13+(narrow?500:0));world=genWorld(sc,R,pinObjs);pinObjs.forEach((p,i)=>landmark(world,p.pd.land,p.x,p.y,i,R));
 LIGHT=v3.norm({x:-.55*cam.g.x+.28*cam.f.x,y:-.55*cam.g.y+.28*cam.f.y,z:.95});
}
let liftFrac=0,contentBottom=0,contentTop=0;
let stage={x:0,y:0,w:0,h:0};
function stageLayout(W,H){
 const wr=worldEl.getBoundingClientRect(), head=document.querySelector('#around-heading').getBoundingClientRect();
 const phone=W<721,top=Math.max(0,head.bottom-wr.top)+(phone?16:23),side=phone?8:Math.min(44,W*.04),bottom=phone?74:65;
 stage={x:side,y:top,w:W-2*side,h:Math.max(160,H-top-bottom)};
 layout(stage.w,stage.h);cam.ox+=stage.x;cam.oy+=stage.y;for(const n of nodes){n.x+=stage.x;n.y+=stage.y;}
 box={l:0,t:0,w:W,h:H};
}
// The map runs under the whole fold. It stays faint under the questions and fades out under the header.
function fadeXStops(w){if(!stage.x)return [[0,0],[.06,1],[.94,1],[1,0]];const a=stage.x/w,b=(stage.x+stage.w)/w;return [[0,.18],[a*.7,.4],[a+.05,1],[b-.05,1],[1-a*.7,.4],[1,.18]];}
function fadeYStops(h){const t=stage.y+contentTop,b=stage.y+contentBottom,P=f=>Math.min(.99,Math.max(.001,(t+(b-t)*f)/h)),y0=stage.y/h,end=(stage.y+stage.h)/h;
 return narrow?[[0,0],[y0,0],[P(.05),.12],[P(.55),1],[end,1],[1,.3]]:[[0,0],[y0,0],[P(.02),.2],[P(.5),1],[.97,1],[1,.75]];}

function makeDefs(w,h){defs=svg('defs',{},svgRoot);const fadeX=svg('linearGradient',{id:'fadeX',x1:0,x2:1,y1:0,y2:0},defs);fadeXStops(w).forEach(([o,a])=>svg('stop',{offset:o,'stop-color':'white','stop-opacity':a},fadeX));const fadeY=svg('linearGradient',{id:'fadeY',x1:0,x2:0,y1:0,y2:1},defs);fadeYStops(h).forEach(([o,a])=>svg('stop',{offset:o,'stop-color':'white','stop-opacity':a},fadeY));const mx=svg('mask',{id:'maskX',maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h},defs);svg('rect',{x:0,y:0,width:w,height:h,fill:'url(#fadeX)'},mx);const m=svg('mask',{id:'mapMask',maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h},defs);svg('rect',{x:0,y:0,width:w,height:h,fill:'url(#fadeY)',mask:'url(#maskX)'},m);const bl=svg('filter',{id:'lineBlur',x:'-100%',y:'-100%',width:'300%',height:'300%'},defs);svg('feGaussianBlur',{stdDeviation:2},bl);}
function titleAt(x,y,text){const t=svg('text',{x,y,class:'group-title','text-anchor':'middle'},gLabels);t.textContent=text;}
function drawPeople(){const R=rng(sc.seed*197);for(const p of pinObjs){p.people=[];for(let i=0,tries=0;i<5&&tries<60;tries++){const a=R()*Math.PI*2,r=p.R*(.38+R()*.46);const x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(world.foot.some(b=>x>b.x0-4&&x<b.x1+4&&y>b.y0-4&&y<b.y1+4))continue;if(world.water&&Math.abs(y-world.water.yc(x))<world.water.half+5)continue;const q=proj(x,y,0);if(q.x<12||q.x>box.w-12||q.y<12||q.y>box.h-14||p.people.some(a=>Math.hypot(a.q.x-q.x,a.q.y-q.y)<12))continue;const g=svg('g',{transform:`translate(${f1(q.x)} ${f1(q.y)})`,opacity:'.64',class:'ground-person'},gPeople);const ring=svg('ellipse',{cx:0,cy:1.7,rx:6,ry:2.6,fill:'none',stroke:'#bcd4cc','stroke-width':1,opacity:0},g);const figure=svg('path',{d:'M0,-11a2.5,2.5 0 1 1 0,5a2.5,2.5 0 1 1 0,-5zM-3,0v-3.2a3,3 0 0 1 6,0V0z',fill:'#9cadb6'},g);const person={q,g,ring,figure,pin:p.ix};p.people.push(person);groundPeople.push(person);i++;}}}
const PIN_D='M0,0 C-2.6,-7 -11,-11.5 -11,-19.5 A11,11 0 1 1 11,-19.5 C11,-11.5 2.6,-7 0,0Z';
function drawVignettes(){
 if(sc.extended!=='modes')return;
 for(const c of cones){
  c.body.setAttribute('display','none');c.sides.setAttribute('display','none');
  c.p.people=[];const q=c.C, scale=Math.min(narrow?.88:1.14,c.rx/79,c.ry/35),g=svg('g',{class:'place-vignette',transform:`translate(${f1(q.x)} ${f1(q.y-c.ry*.21)}) scale(${scale})`,'pointer-events':'none'},gCone);
  const path=(d,fill,stroke='none',sw=.8)=>svg('path',{d,fill,stroke,'stroke-width':sw,'stroke-linejoin':'round','stroke-linecap':'round'},g);
  const rect=(x,y,width,height,fill,rx=0)=>svg('rect',{x,y,width,height,fill,rx},g);
  const textAt=(x,y,label,size,col)=>{const t=svg('text',{x,y,'font-family':'Segoe UI,Arial,sans-serif','font-size':size,'font-weight':600,'text-anchor':'middle',fill:col},g);t.textContent=label;};
  svg('ellipse',{cx:5,cy:11,rx:63,ry:23,fill:'#03080c',opacity:.62},g);
  path('M-62 -5L5 24L62 0L-5 -29L-62 -5V2L5 31L62 7V0','#293b41');
  if(c.p.pd.id==='neighbourhood'){
   path('M-62 -5L5 24L62 0L-5 -29Z','#425f50','#657b65');
   path('M-51 -7L-16 9L-1 3L-36 -13Z M-1 3L11 8L44 -7L32 -12Z M11 8L31 17L42 12L22 3Z','#a6a58d');
   for(const [x,y] of [[-36,-15],[-12,-19],[24,-12],[40,-2],[-23,5]]){path(`M${x} ${y}v-13`,'none','#8d8870',2);svg('ellipse',{cx:x,cy:y-15,rx:7,ry:10,fill:'#68876e',stroke:'#8aa18a','stroke-width':.5},g);}
   path('M-7 0v-17l14 6v16z','#9aa9a1');path('M7 -11l14 -7V-2L7 5Z','#697f7d');path('M-11 -17l15 -12 21 10L7 -9Z','#b4b49e');
   path('M-19 8l-2 -7 2 -5 3 5v7m-2-3 6 3 4 1','none','#e2d6ba',1.5);svg('circle',{cx:-19,cy:-5,r:2.6,fill:'#e2d6ba'},g);
   path('M-10 10l5 -3 5 1 1 -3 3 3 -1 5 -2 -2 -4 1 -1 3 -2 -3 -3 1z','#d3b18c');
   textAt(-47,-37,'DO',11,'#c0e0b5');
  }else{
   path('M-62 -5L5 24L62 0L-5 -29Z','#53534f','#77746b');
   path('M-44 -10L-44 -43L4 -23V13Z','#65564d');path('M4 -23L49 -42V-6L4 13Z','#3e3e43');path('M-44 -43L0 -62L49 -42L4 -23Z','#8b7c70','#9f8e7c');
   path('M-40 -17V-35L-10 -22V-4Z','#24232a');path('M8 -17L45 -33V-16L8 0Z','#a78c61');
   path('M13 -15L40 -27V-21L13 -9Z','#cfad70');path('M8 -3L45 -19V-11L8 5Z','#604942');
   path('M-40 -29L-13 -17','none','#cfad70',2.6);path('M-31 -27V-17M-21 -23V-13','none','#d6be91',1);
   path('M-24 6L-12 1L-3 5L-15 10Z','#a58c65');path('M-17 8v5M-7 5v4','none','#c4a982',1.2);
   path('M22 5l7 -3 5 2 -7 4z','#a58c65');path('M27 7v4','none','#c4a982',1.2);
   textAt(1,-41,'JAZZ',11,'#ffe2a9');path('M-45 -27L-11 -13L-4 -19L-37 -33Z','#c2a078','#d0b392');path('M-44 -27L-42 -23M-34 -23L-31 -19M-24 -19L-21 -15M-14 -15L-11 -11','none','#ead2a8',1.2);textAt(0,40,'EXPLORE',10,'#bfd4ea');
  }
  c.vignette=g; // pairing text avoids the raised miniature
 }
}
function drawPins(){for(const p of pinObjs){const t=p.tip=proj(p.x,p.y,p.z);const g=svg('g',{transform:`translate(${f1(t.x)} ${f1(t.y)}) scale(.88)`,class:'pin-body'},gPins);svg('path',{d:PIN_D,fill:RED,stroke:'#ffaaa0','stroke-width':'.7'},g);svg('circle',{cx:0,cy:-19.5,r:4,fill:'#fff4f2'},g);p.g=g;}}

// 014: two private illustrative owner groupings; choose distinct human faces once per page load.
const AVATAR_CAST=[
 {id:'ginger',skin:'#dec1a2',light:'#f0d4b3',shade:'#b89478',hair:'#92634c',hairHi:'#c18764',shirt:'#6e8e9a',style:'sweep'},
 {id:'blonde',skin:'#ead0bc',light:'#f7e0ca',shade:'#c7a38f',hair:'#c6a66c',hairHi:'#ead39b',shirt:'#858fa7',style:'bob'},
 {id:'silver',skin:'#d7bfab',light:'#eed5bf',shade:'#b69480',hair:'#a9adb0',hairHi:'#d9d9d2',shirt:'#789d90',style:'sweep'},
 {id:'dark',skin:'#b98f74',light:'#d4ad8d',shade:'#956c59',hair:'#34444b',hairHi:'#59686d',shirt:'#8493a6',style:'crop'},
 {id:'auburn',skin:'#d4aa96',light:'#ecc6b0',shade:'#ac8274',hair:'#865f58',hairHi:'#b18073',shirt:'#889da2',style:'bob'},
 {id:'curly',skin:'#b4876e',light:'#cba084',shade:'#936551',hair:'#37444a',hairHi:'#56666a',shirt:'#729486',style:'curl'}
];
const castByScene=SCENES.map(()=>{
 const a=Math.floor(Math.random()*AVATAR_CAST.length);
 const b=(a+1+Math.floor(Math.random()*(AVATAR_CAST.length-1)))%AVATAR_CAST.length;
 return {left:AVATAR_CAST[a],right:AVATAR_CAST[b]};
});
const silhouetteSVG=()=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" opacity=".84" d="M24 5a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM8 42v-4c0-7 6.4-13.5 16-13.5S40 31 40 38v4Z"/><path d="M11 39c.5-5 4-9 9-10" stroke="#fff" stroke-opacity=".14" stroke-width="1" stroke-linecap="round" fill="none"/></svg>`;
function portraitSVG(face,variant){
 const f=face,s=f.style;
 const back=s==='bob'?`<path fill="${f.hair}" d="M13 20Q12 5 29 4Q47 4 48 21L49 41Q45 45 35 41H24Q15 45 11 40Z"/>`:'';
 const front=s==='bob'?`<path fill="${f.hair}" d="M13 23Q11 5 30 4Q49 6 47 25L41 20Q32 17 27 11Q22 17 14 23Z"/><path fill="none" stroke="${f.hairHi}" stroke-width="2" stroke-linecap="round" d="M16 17Q20 9 27 8M32 8Q41 11 43 19"/>`:s==='curl'?`<path fill="${f.hair}" d="M14 24Q8 20 13 13Q10 8 17 6Q19 1 25 5Q31 0 35 4Q42 1 44 8Q51 11 46 18L46 25L41 17Q34 19 26 14L17 20Z"/><path fill="none" stroke="${f.hairHi}" stroke-width="1.5" stroke-linecap="round" d="M17 11q5-5 9-2M30 8q4-4 8 0"/>`:s==='crop'?`<path fill="${f.hair}" d="M14 24V16Q14 4 30 4Q47 4 47 17L45 24L41 15Q28 19 18 15Z"/><path d="M18 11Q29 6 41 11" fill="none" stroke="${f.hairHi}" stroke-width="2" stroke-linecap="round"/>`:`<path fill="${f.hair}" d="M14 25Q9 17 14 9Q23 0 36 5Q46 1 47 16L45 24L41 16Q34 20 23 13L17 19Z"/><path d="M17 12Q25 4 36 9M23 9Q31 14 40 10" fill="none" stroke="${f.hairHi}" stroke-width="1.7" stroke-linecap="round"/>`;
 // Slightly exaggerated accessories are the entire point of the second look.
 const moustache=`<path d="M30 32C25 25 21 27 15 30C9 33 5 28 8 24C3 24 1 30 5 34C11 40 23 35 30 33C37 35 49 40 55 34C59 30 57 24 52 24C55 28 51 33 45 30C39 27 35 25 30 32Z" fill="#35424a"/><path d="M7 30Q9 35 17 33M43 33Q51 35 53 30" stroke="#778589" stroke-width="1.1" stroke-linecap="round" fill="none"/>`;
 const cap=`<path d="M10 19L11 13Q12 2 30 1Q48 1 49 14L49 20Z" fill="#92a8b1"/><path d="M12 15Q30 8 48 15L49 20H10Z" fill="#657f8d"/><path d="M30 1Q24 5 24 14" fill="none" stroke="#c1d0d4" stroke-width="1" opacity=".8"/><path d="M12 18Q29 14 49 18L57 22Q60 25 51 26L20 23Q9 23 8 21Z" fill="#bacbcf"/><path d="M28 7l3-2 3 2v4h-6z" fill="#e2ece8"/>`;
 const sunglasses=`<path d="M11 19L27 19Q30 20 30 24Q30 31 24 32L18 31Q12 30 11 23ZM33 19H49L49 24Q48 31 42 32L36 31Q31 30 31 24Q31 20 33 19Z" fill="#24343c" stroke="#a5b6bd" stroke-width=".7"/><path d="M27 21Q30 18 33 21M10 20H13M47 20H51" stroke="#26363e" stroke-width="2.5" fill="none"/><path d="M15 22L21 20M35 22L42 20" stroke="#cedfe3" stroke-opacity=".65" stroke-width="1.4" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 60 52" aria-hidden="true">${back}<path d="M7 51V48Q8 42 22 39H38Q52 42 53 48V51Z" fill="${f.shirt}"/><path d="M22 38L30 47L38 38" fill="#e2e5df" opacity=".82"/><path d="M25 35H35V41L30 45L25 41Z" fill="${f.shade}"/><path d="M16 23Q10 20 13 27Q14 30 18 29M44 23Q50 20 47 27Q46 30 42 29" fill="${f.shade}"/><path d="M15 16Q16 7 30 7Q44 7 45 16L44 28Q42 38 30 40Q18 38 16 28Z" fill="${f.skin}"/><path d="M17 18Q19 11 30 10L29 37Q20 35 18 28Z" fill="${f.light}" opacity=".45"/><path d="M31 22L33 28H29" fill="none" stroke="${f.shade}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 34Q30 36 36 33" stroke="#835f55" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M19 18Q23 16 26 18M34 18Q38 16 41 18" fill="none" stroke="${f.hair}" stroke-width="1.6" stroke-linecap="round"/><circle cx="23" cy="22" r="1.55" fill="#39454a"/><circle cx="37" cy="22" r="1.55" fill="#39454a"/>${front}${variant===1?moustache:variant===2?cap:variant===4?`<path d="M7 17Q30 11 53 17L52 20Q30 23 8 20Z" fill="#716b65"/><path d="M16 16L19 3Q24 0 30 3Q36 0 41 3L45 16Z" fill="#908279"/><path d="M16 13Q30 15 44 13L45 17H16Z" fill="#3e454c"/>${sunglasses}<path d="M47 29L48 43Q48 49 53 49Q57 49 57 44V39L60 38V44Q60 52 53 52Q45 52 45 43L45 29Z" fill="#c7a467"/>`:sunglasses}</svg>`;
}

function card(n){
 const b=document.createElement('button');b.className='node '+n.type+(n.type==='persona'?' side-'+n.data.side:'');b.type='button';
 b.style.left=`${n.x}px`;b.style.top=`${n.y}px`;b.style.width=`${n.w}px`;b.style.height=`${n.h}px`;b.style.setProperty('--accent',n.color);b.dataset.id=n.id;b.dataset.type=n.type;b.setAttribute('aria-pressed','false');
 const d=n.data;
 if(n.type==='pin')b.innerHTML=`<span class="words"><span class="name">${d.name}</span></span>`;
 else {
  const single=sc.extended||sc.personas.length===2,who=d.side==='left'?'YOU':'PEER';
  const face=d.face==null?null:AVATAR_CAST[d.face],art=face?portraitSVG(face,d.variant):silhouetteSVG();
  b.classList.toggle('single-persona',single);
  b.dataset.avatar=face?face.id+'-'+d.variant:'silhouette';
  b.innerHTML=`<span class="avatar-caption${single?' owner-name':''}">${d.name}</span><span class="avatar" style="color:var(--accent)">${art}</span><i class="port persona-port"></i><span class="source-display" aria-hidden="true"><span class="departure"><span></span></span><span class="role-chips"><span class="role-chip"></span><span class="role-chip"></span></span></span>`;
 }
 b.setAttribute('aria-label',n.type==='persona'?d.name:`Place: ${d.name}`);
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover={type:n.type,id:n.id};refresh();}});
 b.addEventListener('pointerleave',()=>{hover=null;refresh();});b.addEventListener('focus',()=>{hover={type:n.type,id:n.id};refresh();});b.addEventListener('blur',()=>{hover=null;refresh();});
 b.addEventListener('click',()=>{selection=selection?.type===n.type&&selection?.id===n.id?null:{type:n.type,id:n.id};refresh();});nodesEl.append(b);n.el=b;
}
function ownerFrames(){
 if(sc.ownerView){const ns=nodes.filter(n=>n.type==='persona'&&n.data.owner==='you');if(ns.length){const t=document.createElement('div');t.className='private-owner-label';t.textContent='Your Personas';t.style.left=ns[0].x+'px';t.style.top=Math.max(2,ns[0].y-ns[0].h/2-30)+'px';nodesEl.append(t);}return;}
 if(sc.extended||sc.personas.length===2)return;
 for(const side of ['left','right']){
  const ps=nodes.filter(n=>n.type==='persona'&&n.data.side===side),x=ps[0].x,w=ps[0].w,top=ps[0].y-ps[0].h/2,bottom=ps.at(-1).y+ps.at(-1).h/2;
  const g=document.createElement('div');g.className='owner-frame side-'+side;g.style.cssText=`left:${x-w/2-4}px;top:${top-25}px;width:${w+8}px;height:${bottom-top+30}px`;
  g.innerHTML=`<div class="owner-head"><span>${silhouetteSVG()}</span>${side==='left'?'You':'Peer'}</div>`;nodesEl.append(g);
 }
}
// The receiving port is on the actual SVG footprint, not the label.
const packetSpeed=()=>narrow?24:Math.max(32,box.w/32);
const pointInside=(q,poly)=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a.y>q.y)!==(b.y>q.y)&&q.x<(b.x-a.x)*(q.y-a.y)/(b.y-a.y)+a.x)inside=!inside;}return inside;};
function wireEnd(a,c,sign){
 const start={x:a.x+sign*a.w/2,y:a.y},L=c.rim.getTotalLength(),ring=ringScreen(c.p,c.p.R);
 const otherPorts=edges.filter(e=>e.cone===c).map(e=>e.end);
 const obstacles=nodes.filter(n=>n!==a).map(n=>({l:n.x-n.w/2-3,r:n.x+n.w/2+3,t:n.y-n.h/2-3,b:n.y+n.h/2+3}));
 let best=null,bs=Infinity;
 for(let i=0;i<144;i++){
  const q=c.rim.getPointAtLength(L*i/144),dx=q.x-start.x,dy=q.y-start.y,m=start.x+dx*.5;
  // Facing perimeter, avoid other endpoints and UI panels. Maintain the original gentle cubic.
  let cost=Math.hypot(dx,dy)+Math.abs(dy)*.10;
  cost+=Math.max(0,sign*(q.x-c.C.x))*4+Math.max(0,18-sign*dx)*5;
  for(const t of otherPorts)cost+=Math.max(0,(narrow?13:21)-Math.hypot(t.x-q.x,t.y-q.y))*12;
  for(let j=1;j<=23;j++){
   const t=j/24,u=1-t,pt={x:u*u*u*start.x+3*u*u*t*m+3*u*t*t*m+t*t*t*q.x,y:u*u*u*start.y+3*u*u*t*start.y+3*u*t*t*q.y+t*t*t*q.y};
   if(obstacles.some(o=>pt.x>o.l&&pt.x<o.r&&pt.y>o.t&&pt.y<o.b))cost+=90;
   if(j<22&&pointInside(pt,ring))cost+=80;
  }
  if(cost<bs){best={x:q.x,y:q.y};bs=cost;}
 }
 return best;
}
function edge(a,b,link){
 const sign=sc.extended?(cones.find(c=>c.p.pd.id===link.pin).C.x>=a.x?1:-1):link.side==='left'?1:-1,x1=a.x+sign*a.w/2,y1=a.y;
 const cone=cones.find(c=>c.p.pd.id===link.pin),end=wireEnd(a,cone,sign),x2=end.x,y2=end.y;
 const m=x1+(x2-x1)*.5,d=`M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`;
 const col=a.color;
 const gl=svg('path',{d,stroke:col,class:'edge-glow'},gArcs),path=svg('path',{d,stroke:col,class:'edge',opacity:'.56','data-wire':link.id},gArcs);
 const endDot=svg('circle',{cx:x2,cy:y2,r:2.1,fill:col,opacity:'.8',class:'radius-port'},gArcs);
 const len=path.getTotalLength(),count=sc.topology?(narrow?2:3):5,packets=[];
 for(let j=0;j<count;j++){
  const g=svg('g',{class:'ticker-packet','aria-hidden':'true'},gDots);
  const what=svg('text',{x:0,y:-7,'text-anchor':'middle',class:'ticker-what'},g);
  const role=svg('text',{x:0,y:12,'text-anchor':'middle',class:'ticker-role'},g);
  const dot=svg('circle',{r:1.8,cx:0,cy:0,fill:col,class:'ticker-dot'},g);
  packets.push({g,what,role,dot,last:-1});
 }
 const matchPulse=svg('path',{d,fill:'none',stroke:col,'stroke-width':2.2,'stroke-linecap':'round',opacity:0,'pointer-events':'none'},gArcs);
 const e={a,b,link,cone,end,endDot,path,gl,len,packets,matchPulse};edges.push(e);
}
// Arrival, radius and BOTH participating wires share one event clock.

function overlapPoint(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
 if(d>=a.R+b.R-.01)return null;
 if(d<1e-6)return {x:a.x,y:a.y};
 const lo=Math.max(-a.R,d-b.R),hi=Math.min(a.R,d+b.R),t=(lo+hi)/2;
 return {x:a.x+dx*t/d,y:a.y+dy*t/d};
}
function compatible(a,b){return semanticPair(a.edge,b.edge,a.item,b.item);}

const revealed=new Set();
function receive(event){
 const c=event.edge.cone;c.lastArrival=event;event.edge.lastArrival=event;latestArrival=event;
 arrivalHistory.push(event);if(arrivalHistory.length>200)arrivalHistory.shift();
 // Only reserved compatible arrivals couple. Random traffic is ordinary traffic.
 pending=pending.filter(a=>event.time-a.time<.1&&!a.used);
 if(!event.pairId)return;
 const other=pending.find(a=>a.pairId===event.pairId&&compatible(event,a));
 if(!other){pending.push(event);return;}
 const where=overlapPoint(c.p,other.edge.cone.p);if(!where)return;
 event.used=other.used=true;const left=sc.extended?(event.edge.a.x<=other.edge.a.x?event:other):event.side==='left'?event:other,right=sc.extended?(left===event?other:event):event.side==='right'?event:other;
 activePair={id:++pairSerial,time:event.time,left,right,where,what:event.item.what,color:event.item.color};
 if(sc.reveal&&(!sc.topology||[left,right].some(x=>x.edge.a.data.owner==='you'))){for(const x of [left,right])revealed.add(x.edge.a.id);}
 pairHistory.push(activePair);if(pairHistory.length>64)pairHistory.shift();
 for(const a of [left,right]){a.edge.cone.lastPair={time:event.time,color:ROLES[a.item.role].color};a.edge.lastPair={time:event.time,color:ROLES[a.item.role].color};}
}
function advanceArrivals(from,to){
 if(to<=from)return;planThrough(to+25);
 const all=timeline.filter(p=>p.time>from&&p.time<=to).sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id));for(const p of all)receive(p);
}
function resetEvents(){
 arrivalHistory=[];pairHistory=[];pending=[];activePair=null;latestArrival=null;pairSerial=0;eventCursor=0;
 for(const c of cones){c.lastArrival=null;c.lastPair=null;}for(const e of edges){e.lastArrival=null;e.lastPair=null;}
 initTimeline();if(phase>0)advanceArrivals(0,phase);eventCursor=phase;
}

let pairVisual=null;
function pairPacket(parent){const g=svg('g',{class:'pair-packet',opacity:0},parent);const w=svg('text',{class:'ticker-what','text-anchor':'middle',y:-7},g),r=svg('text',{class:'ticker-role','text-anchor':'middle',y:12},g),line=svg('path',{d:'M-15 0H15',fill:'none','stroke-width':.8},g);svg('circle',{r:2,fill:'#e9f5ed'},g);return{g,w,r,line};}
function buildPairVisual(){
 const root=svg('g',{class:'pair-effect',opacity:0,'aria-hidden':'true'},gPairs),paths=[0,1].map(()=>svg('path',{fill:'none','stroke-width':.8,'stroke-dasharray':'2 5',opacity:0},root));
 const packets=[pairPacket(root),pairPacket(root)],joined=svg('g',{class:'pair-joined',opacity:0},root);
 const halo=svg('ellipse',{rx:28,ry:10,fill:'none','stroke-width':1,opacity:0},joined);
 const core=svg('circle',{r:3.2,fill:'#f5ebd6'},joined);
 const label=svg('text',{class:'ticker-what','text-anchor':'middle',y:-10},joined);
 const roles=svg('text',{class:'ticker-role','text-anchor':'middle',y:15,fill:'#e3ebdf'},joined);
 const leftDot=svg('circle',{cx:-9,cy:0,r:2.7},joined),rightDot=svg('circle',{cx:9,cy:0,r:2.7},joined);
 pairVisual={root,paths,packets,joined,halo,core,label,roles,leftDot,rightDot};
}
function landBox(i){const c=cones[i];if(c.landBox!==undefined)return c.landBox;let b=null;for(const lf of landFaces){if(lf.pin!==i||lf.flat)continue;const r=lf.el.getBBox();b=b?{l:Math.min(b.l,r.x),t:Math.min(b.t,r.y),r:Math.max(b.r,r.x+r.width),b:Math.max(b.b,r.y+r.height)}:{l:r.x,t:r.y,r:r.x+r.width,b:r.y+r.height};}c.landBox=b;return b;}
function pairSpot(p){
 if(p.spot)return p.spot;
 const g=proj(p.where.x,p.where.y,0);if(sc.extended==='modes'){const c=p.left.edge.cone;g.y=c.cy+c.ry*.72;}const roles=roleWord(p.left.item).length+roleWord(p.right.item).length+3;
 const hw=Math.max(p.what.length*(narrow?7:8),roles*(narrow?4.6:5.3))/2+8,up=narrow?20:23,down=narrow?18:20;
 if(sc.extended==='modes'||sc.extended==='around'){p.spot={x:clamp(g.x,hw+4,box.w-hw-4),y:g.y,hw,up,down};return p.spot;}const wb=worldEl.getBoundingClientRect(),obs=[];
 pinObjs.forEach((c,i)=>{const b=landBox(i);if(b)obs.push(b);if(cones[i].vignette){const v=cones[i].vignette.getBBox(),m=cones[i].vignette.getCTM();if(m)obs.push({l:v.x*m.a+m.e,r:(v.x+v.width)*m.a+m.e,t:v.y*m.d+m.f,b:(v.y+v.height)*m.d+m.f});}const t=proj(c.x,c.y,c.z);obs.push({l:t.x-12,r:t.x+12,t:t.y-26,b:t.y+2});});
 for(const n of nodes)for(const el of [n.el,n.el?.querySelector('.source-display')]){if(!el)continue;const r=el.getBoundingClientRect();obs.push({l:r.left-wb.left,r:r.right-wb.left,t:r.top-wb.top,b:r.bottom-wb.top});}
 let best={x:g.x,y:g.y},bs=Infinity;
 for(const dx of narrow?[0,-16,16,-32,32]:[0])for(const dy of [0,6,12,18,24,30,36,42,48,-6,-12,56,64]){
  const x=clamp(g.x+dx,hw+4,box.w-hw-4),y=g.y+dy,r={l:x-hw,r:x+hw,t:y-up,b:y+down};let cost=Math.abs(dy)*.6+Math.abs(x-g.x)*.6;
  for(const o of obs){const ox=Math.min(r.r,o.r)-Math.max(r.l,o.l),oy=Math.min(r.b,o.b)-Math.max(r.t,o.t);if(ox>0&&oy>0)cost+=ox*oy;}
  if(r.b>box.h-4||r.t<4)cost+=1e5;
  if(cost<bs){bs=cost;best={x,y};}
 }
 best.hw=hw;best.up=up;best.down=down;p.spot=best;return best;
}
function updateEffects(){
 for(const c of cones){
  const last=[c.lastArrival&&{time:c.lastArrival.time,color:ROLES[c.lastArrival.item.role].color},c.lastPair].filter(Boolean).sort((a,b)=>b.time-a.time)[0];
  const u=last?(phase-last.time)/PULSE_DURATION:2,env=u>=0&&u<1?Math.pow(1-u,1.35):0;
  c.rim.setAttribute('stroke',env?mix(RED,last.color,env*.9):RED);c.rim.setAttribute('stroke-width',f1(1+env*.65));
  if(env){c.pulse.setAttribute('d',poly(c.ring(c.p.x,c.p.y,c.p.R*(.86+.14*u),72)));c.pulse.setAttribute('stroke',last.color);c.pulse.setAttribute('opacity',f1(env*.9));}
  else c.pulse.setAttribute('opacity','0');
 }
 for(const e of edges){const u=e.lastArrival?phase-e.lastArrival.time:2,env=u>=0&&u<.7?1-u/.7:0;e.endDot.setAttribute('fill',env?ROLES[e.lastArrival.item.role].color:e.a.color);e.endDot.setAttribute('r',f1(2.1+env*1.2));e.endDot.setAttribute('opacity',f1(.7+env*.3));}
 // A subtle synchronized pulse on each of the two actual Persona-to-radius paths.
 for(const e of edges){const p=e.lastPair,age=p?phase-p.time:99,env=age>=0&&age<PAIR_DURATION?Math.sin(Math.PI*clamp(age/.24,0,.5))*Math.pow(1-age/PAIR_DURATION,.55):0;
  e.matchPulse.setAttribute('opacity',f1(env*.78));e.matchPulse.setAttribute('stroke',p?.color||e.a.color);
  const seg=Math.min(e.len,Math.max(24,e.len*.40));e.matchPulse.setAttribute('stroke-dasharray',`${seg} ${e.len+seg}`);e.matchPulse.setAttribute('stroke-dashoffset',f1(-(e.len+seg-(e.len+seg)*clamp(age/1.3,0,1))));
  if(env){e.gl.style.opacity=String(.09+env*.27);e.path.setAttribute('opacity','1');}else{e.gl.style.opacity=e.on?'.07':'0';e.path.setAttribute('opacity',sc.reveal&&e.a.data.side==='right'&&!revealed.has(e.a.id)?(sc.topology?'.30':'.16'):e.on?(sc.topology?'.75':'.65'):sc.topology?'.47':'.27');}
 }
 if(!pairVisual)return;const v=pairVisual,p=activePair,age=p?phase-p.time:99;
 if(!p||age<0||age>=PAIR_DURATION){v.root.setAttribute('opacity',0);return;}
 const center=pairSpot(p),u=clamp(age/1.12,0,1),ease=u*u*(3-2*u),arrivals=[p.left,p.right];
 v.root.setAttribute('opacity','1');v.root.setAttribute('data-pair',p.what);
 arrivals.forEach((a,i)=>{const from=a.edge.end,color=ROLES[a.item.role].color,pk=v.packets[i],dx=center.x-from.x,dy=center.y-from.y;
  const x=from.x+dx*ease,y=from.y+dy*ease-(i===0?1:-1)*Math.sin(Math.PI*ease)*8;
  v.paths[i].setAttribute('d',`M${f1(from.x)},${f1(from.y)} Q${f1((from.x+center.x)/2)},${f1((from.y+center.y)/2+(i===0?-10:10))} ${f1(center.x)},${f1(center.y)}`);
  v.paths[i].setAttribute('stroke',color);v.paths[i].setAttribute('opacity',f1(.40*(1-u)));
  pk.w.textContent=humanWord(a.item.what);pk.w.setAttribute('fill',a.item.color);pk.r.textContent=roleWord(a.item).toLowerCase();pk.r.setAttribute('fill',color);pk.line.setAttribute('stroke',color);
  pk.g.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);
  // Text gently yields to the shared word before the two labels collide.
  pk.g.setAttribute('opacity',f1(clamp((1-u)*3.2,0,1)));
 });
 const merged=clamp((age-.68)/.45,0,1)*clamp((PAIR_DURATION-age)/.85,0,1);v.rect=merged>.05?{l:center.x-center.hw,r:center.x+center.hw,t:center.y-center.up,b:center.y+center.down}:null;
 v.joined.setAttribute('transform',`translate(${f1(center.x)} ${f1(center.y)})`);v.joined.setAttribute('opacity',f1(merged));v.label.textContent=humanWord(p.what);v.label.setAttribute('fill',p.color);v.roles.textContent=roleWord(p.left.item).toLowerCase()+' + '+roleWord(p.right.item).toLowerCase();
 v.leftDot.setAttribute('fill',ROLES[p.left.item.role].color);v.rightDot.setAttribute('fill',ROLES[p.right.item.role].color);v.halo.setAttribute('stroke',p.color);v.halo.setAttribute('opacity',f1(.64*merged));v.halo.setAttribute('rx',f1(23+12*clamp((age-1)/1.8,0,1)));v.halo.setAttribute('ry',f1(8+5*clamp((age-1)/1.8,0,1)));
}
function render(){
 const w=worldEl.clientWidth,h=worldEl.clientHeight;if(w<10||h<10)return;
 runId++;nodes=[];edges=[];pinObjs=[];landFaces=[];cones=[];groundPeople=[];svgRoot.replaceChildren();nodesEl.replaceChildren();svgRoot.setAttribute('viewBox',`0 0 ${w} ${h}`);stageLayout(w,h);makeDefs(w,h);
 gGround=svg('g',{mask:'url(#mapMask)',class:'map-ground'},svgRoot);gFoot=svg('g',{},svgRoot);gCone=svg('g',{},svgRoot);gPeople=svg('g',{},svgRoot);gArcs=svg('g',{},svgRoot);gDots=svg('g',{},svgRoot);gPairs=svg('g',{'pointer-events':'none'},svgRoot);gPins=svg('g',{},svgRoot);gLabels=svg('g',{},svgRoot);
 drawGround();drawCones();
 for(let i=1;i<cones.length&&sc.extended==='around';i++){
  const a=cones[0],b=cones[i],where=overlapPoint(a.p,b.p);if(!where)continue;
  const clip=svg('clipPath',{id:'shared-area-'+i},defs);svg('path',{d:poly(ringScreen(b.p,b.p.R))},clip);
  const lens=svg('path',{d:poly(ringScreen(a.p,a.p.R)),fill:'#f0d6a2',opacity:'.08','clip-path':'url(#shared-area-'+i+')','pointer-events':'none'},gFoot);
 }
 if(sc.extended==='reach'||sc.extended==='modes'||sc.separateMaps){
 const md=svg('mask',{id:'oz018-local-worlds',maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h},defs);
 for(const [i,c] of cones.entries()){const grad=svg('radialGradient',{id:'oz018-place-fade-'+i},defs);svg('stop',{offset:0,'stop-color':'white','stop-opacity':'.82'},grad);svg('stop',{offset:'.53','stop-color':'white','stop-opacity':'.62'},grad);svg('stop',{offset:1,'stop-color':'white','stop-opacity':0},grad);svg('ellipse',{cx:c.C.x,cy:c.C.y,rx:c.rx*2.15,ry:Math.min(h*.27,Math.max(c.ry*2.6,95)),fill:'url(#oz018-place-fade-'+i+')'},md);}
 gGround.setAttribute('mask','url(#oz018-local-worlds)');if(sc.extended==='modes')drawVignettes();else drawPeople();
 }else drawPeople();drawPins();
 for(const l of sc.links)edge(node('persona',l.person),node('pin',l.pin),l);
 buildPairVisual();resetEvents();
 // Ground hit zones and landmarks select geographic coverage, without inserting matching routes.
 for(const lf of landFaces){lf.el.classList.add('map-landmark','ground-hit');lf.el.style.pointerEvents='visiblePainted';lf.el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover={type:'pin',id:pinObjs[lf.pin].pd.id};refresh();}});lf.el.addEventListener('pointerleave',()=>{hover=null;refresh();});lf.el.addEventListener('click',()=>{selection={type:'pin',id:pinObjs[lf.pin].pd.id};refresh();});}
 cones.forEach((c,i)=>{c.rim.classList.add('foot-ring');c.fill.style.pointerEvents='visiblePainted';c.fill.classList.add('ground-hit');c.fill.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover={type:'pin',id:c.p.pd.id};refresh();}});c.fill.addEventListener('pointerleave',()=>{hover=null;refresh();});c.fill.addEventListener('click',()=>{selection=selection?.id===c.p.pd.id&&selection.type==='pin'?null:{type:'pin',id:c.p.pd.id};refresh();});});
 // No engineering annotation over the illustration.
 ownerFrames();nodes.forEach(card);focusKey='';refresh();wake();
}
function focus(){
 const f=hover||selection;
 if(f){const ls=sc.links.filter(l=>f.type==='persona'?l.person===f.id:l.pin===f.id);return {f,ls,pins:new Set(ls.map(l=>l.pin)),ps:new Set(ls.map(l=>l.person)),pair:null,arrival:null};}
 const pair=activePair&&phase-activePair.time<PAIR_DURATION?activePair:null;
 const arrival=latestArrival&&phase-latestArrival.time<2.2?latestArrival:null;
 const ls=pair?[pair.left.edge.link,pair.right.edge.link]:arrival?[arrival.edge.link]:sc.topology?sc.links:sc.links.slice(0,2);
 return{f:{type:'auto',id:pair?'pair'+pair.id:arrival?arrival.id:'idle'},ls,pins:new Set(ls.map(l=>l.pin)),ps:new Set(ls.map(l=>l.person)),pair,arrival};
}
function refresh(){
 if(!nodes.length)return;const {f,ls,ps,pins,pair,arrival}=focus(),ids=new Set(ls.map(l=>l.id));
 const key=[...revealed].join(',')+':'+f.type+':'+f.id+':'+(selection?selection.type+selection.id:'');if(key===focusKey)return;focusKey=key;
 for(const n of nodes){const on=n.type==='persona'?ps.has(n.id):pins.has(n.id);n.el?.classList.toggle('is-on',on);n.el?.classList.toggle('undiscovered',!!sc.reveal&&n.type==='persona'&&n.data.side==='right'&&!revealed.has(n.id));n.el?.setAttribute('aria-pressed',String(selection?.type===n.type&&selection?.id===n.id));}
 for(const e of edges){e.on=ids.has(e.link.id);e.path.setAttribute('opacity',sc.reveal&&e.a.data.side==='right'&&!revealed.has(e.a.id)?(sc.topology?'.30':'.16'):e.on?(sc.topology?'.75':'.65'):sc.topology?'.47':'.27');e.gl.style.opacity=e.on?'.07':'0';}
 for(const c of cones){const on=pins.has(c.p.pd.id);c.rim.setAttribute('opacity',on?'.92':'.58');c.fill.setAttribute('opacity',on?'.07':'.035');c.body.setAttribute('opacity',on?'1':'.62');c.sides.setAttribute('opacity',on?'.46':'.22');c.p.g.setAttribute('opacity',on?'1':'.88');}
 for(const lf of landFaces){const on=pins.has(pinObjs[lf.pin].pd.id);lf.el.setAttribute('fill',on?mix(lf.base,'#d8c29b',lf.flat?.19:lf.top?.37:.24):lf.base);}
 const color=pair?.color||arrival?.item.color||ls[0]?.items[0]?.color||'#e4d59e';
 for(const p of pinObjs){const on=pins.has(p.pd.id),chosen=(pair||arrival||f.type!=='auto')?p.people[(pair?.id||arrival?.cycle||0)%Math.max(1,p.people.length)]:null;for(const fig of p.people){const hot=on&&fig===chosen;fig.g.setAttribute('opacity',hot?'1':'.64');fig.ring.setAttribute('opacity',hot?'1':'0');fig.ring.setAttribute('stroke',color);fig.figure.setAttribute('fill',hot?color:'#9cadb6');}}
 const place=sc.pins.find(p=>p.id===[...pins][0]);
 $('#possible-text').textContent=pair?`${pair.what} · ${roleWord(pair.left.item)} + ${roleWord(pair.right.item)} · ${pair.left.edge.link.pin===pair.right.edge.link.pin?place.name:'Shared area'}`:arrival?`${arrival.item.what} · ${roleWord(arrival.item)} · ${place.name}`:f.type==='persona'?'Persona · '+pins.size+' place'+(pins.size!==1?'s':''):f.type==='pin'?place?.name+' · '+ls.length+' streams':'Explore possibilities';
 $('#possible-text').parentElement.title='Illustrative compatibility, not a live match';$('#possible').querySelector('.signal-light').style.background=color;$('#hint').textContent=selection?'Click to release':'Explore the streams';
 const topicPath={money:'opportunities',learn:'discovery',friends:'moods',love:'moods',family:'intentions',work:'opportunities',sport:'interests',games:'interests'};
 const t=pair?pair.left.item:arrival?.item||ls[0]?.items[0];document.querySelectorAll('[data-path]').forEach(a=>a.classList.toggle('lit',['geo','personas',t&&topicPath[t.sym]].includes(a.dataset.path)));const ids2=new Set(['where',t&&({money:'need',work:'need',learn:'curiosity',friends:'feel',love:'feel',family:'want',sport:'curiosity',games:'curiosity'}[t.sym])]);
}
const collision=(a,b,pad=2)=>a.l<b.r+pad&&a.r>b.l-pad&&a.t<b.b+pad&&a.b>b.t-pad;
function updateChips(){
 for(const n of nodes.filter(n=>n.type==='persona')){
  const chip=n.el?.querySelector('.role-chips'),board=n.el?.querySelector('.departure');if(!chip||!board)continue;
  const sends=timeline.filter(p=>p.edge.a===n);
  const next=sends.find(p=>p.launch>=phase&&p.launch-phase<=PREVIEW),last=[...sends].reverse().find(p=>p.launch<=phase);
  const p=next||last||sends.find(p=>p.launch>phase);if(!p)continue;
  const lead=p.launch-phase,word=roleWord(p.item),other=p.alt===word?(sc.extended?({COMPANIONSHIP:'CONNECTING',CONNECTING:'COMPANIONSHIP',NETWORKING:'CONNECTING',CREATING:'COLLABORATING',COLLABORATING:'CREATING'}[word]||'EXPLORING'):['LOOKING','OFFERING','CONNECTING','EXPLORING'].find(r=>r!==word)):p.alt;
  if(board.dataset.packet!==p.id){board.dataset.packet=p.id;board.querySelector('span').textContent=(p.item.mode?humanWord(p.item.mode)+' · ':'')+humanWord(p.item.what);board.classList.remove('rolling');void board.offsetWidth;if(!paused&&!motion.matches&&lead>0)board.classList.add('rolling');}
  const flip=p.cycle%2,vals=flip?[other,word]:[word,other],switched=lead<=.38;
  for(let i=0;i<2;i++){const c=chip.children[i];if(c.textContent!==vals[i].toLowerCase())c.textContent=vals[i].toLowerCase();c.classList.toggle('active',i===(switched?flip:1-flip));}
  chip.classList.toggle('firing',Math.abs(lead)<.19);chip.dataset.role=switched?word:other;chip.dataset.packet=p.id;chip.dataset.stage=lead>.38?'reveal':lead>0?'switch':'sent';
 }
}
const wideMQ=matchMedia('(min-width:1700px)');function wideType(){return wideMQ.matches;}
function animatePackets(){
 updateChips();const used=[],fixed=nodes.flatMap(n=>{const r={l:n.x-n.w/2,r:n.x+n.w/2,t:n.y-n.h/2,b:n.y+n.h/2};const c=n.el?.querySelector('.source-display');if(!c)return [r];const a=c.getBoundingClientRect(),b=worldEl.getBoundingClientRect();const cap=n.el?.querySelector('.avatar-caption')?.getBoundingClientRect();return [r,{l:a.left-b.left,r:a.right-b.left,t:a.top-b.top,b:a.bottom-b.top},...(sc.topology&&cap?[{l:cap.left-b.left,r:cap.right-b.left,t:cap.top-b.top,b:cap.bottom-b.top}]:[])];});
 for(const c of pinObjs){const t=c.tip||proj(c.x,c.y,c.z);fixed.push({l:t.x-11,r:t.x+11,t:t.y-25,b:t.y+1});}if(sc.extended==='modes')for(const c of cones){const r=c.vignette.getBoundingClientRect(),b=worldEl.getBoundingClientRect();fixed.push({l:r.left-b.left,r:r.right-b.left,t:r.top-b.top,b:r.bottom-b.top});}if(pairVisual?.rect&&Number(pairVisual.root.getAttribute('opacity'))>0)fixed.push(pairVisual.rect);
 const ordered=edges.slice().sort((a,b)=>Number(b.on)-Number(a.on)||a.link.id.localeCompare(b.link.id,undefined,{numeric:true}));
 for(const e of ordered){
  const flight=timeline.filter(p=>p.edge===e&&p.launch<=phase&&p.time>phase).sort((a,b)=>Number(!!b.pairId)-Number(!!a.pairId)||a.launch-b.launch);
  for(let j=0;j<e.packets.length;j++){
   const pk=e.packets[j],p=flight[j];if(!p){pk.g.setAttribute('opacity','0');continue;}
   const item=p.item,r=ROLES[item.role],label=roleWord(item),d=clamp((phase-p.launch)*packetSpeed(),0,e.len);
   if(pk.last!==p.id){pk.last=p.id;pk.what.textContent=(sectionKey==='local-virtual'&&item.mode&&(!sc.topology||sceneIx>=2)?(narrow&&sc.topology?item.mode==='LOCAL'?'Local · ':'Online · ':humanWord(item.mode)+' · '):'')+humanWord(item.what);pk.role.textContent=label.toLowerCase();pk.role.setAttribute('fill',r.color);pk.what.setAttribute('fill',item.color);pk.dot.setAttribute('fill',r.color);}
   const pt=e.path.getPointAtLength(d),a=e.path.getPointAtLength(Math.max(0,d-2)),b=e.path.getPointAtLength(Math.min(e.len,d+2));
   let deg=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;if(deg>90)deg-=180;if(deg<-90)deg+=180;deg=clamp(deg,-24,24);
   const half=Math.max(pk.what.textContent.length*(narrow?3.15:wideType()?3.95:3.65),label.length*(narrow?2.55:wideType()?3.1:2.9))+3,hh=13+Math.abs(Math.sin(deg*Math.PI/180))*half;
   const bbox={l:pt.x-half,r:pt.x+half,t:pt.y-hh,b:pt.y+hh};
   const hit=bbox.l<2||bbox.r>box.w-2||bbox.t<15||bbox.b>box.h-3||fixed.some(n=>collision(bbox,n,1))||used.some(n=>collision(bbox,n,2));if(!hit)used.push(bbox);
   pk.g.setAttribute('transform',`translate(${f1(pt.x)} ${f1(pt.y)}) rotate(${f1(deg)})`);const fade=clamp(d/10,0,1)*clamp((e.len-d)/10,0,1);
   pk.g.setAttribute('opacity',hit?'0':f1((e.on?1:.91)*fade));
  }
 }
}

function tick(now){frame=0;const dt=Math.min(.25,Math.max(0,(now-lastTime)/1000));lastTime=now;if(!paused&&!document.querySelector('#kiosk')?.classList.contains('has-panel'))phase+=dt;if(phase>eventCursor){advanceArrivals(eventCursor,phase);eventCursor=phase;}refresh();animatePackets();updateEffects();if(!paused&&!document.hidden&&visible){if(!tabs.matches(':hover')&&!tabs.querySelector(':focus-visible')&&!selection&&!hover&&!document.querySelector('details[open]')&&phase>=27){select((sceneIx+1)%SCENES.length);return;}frame=requestAnimationFrame(tick);}}
let visible=true;function wake(){if(frame)cancelAnimationFrame(frame);lastTime=performance.now();tick(lastTime);}
function select(i){revealed.clear();sceneIx=(i+SCENES.length)%SCENES.length;sc=SCENES[sceneIx];document.querySelector('#around-caption').textContent=sectionKey==='home'?'':sc.caption||'';document.querySelector('#collection-sub').textContent=sc.caption2||(sc.ownerView?'Private owner view · separate Personas.':sectionKey==='geo'?'Choose your area, not your address.':'');const branch=document.querySelector('#branch-trail');branch.replaceChildren();if(sc.branches){sc.branches.forEach((word,i)=>{const x=document.createElement('span');x.textContent=word;branch.append(x);});}branch.hidden=!sc.branches;window.dispatchEvent(new CustomEvent('oz017-scene',{detail:sceneIx}));selection=hover=null;phase=0;autoStart=performance.now();$('#scene-number').textContent=String(sceneIx+1).padStart(2,'0');$('#scene-facts').textContent=sc.facts;$('#scene-description').textContent=sc.sr+' Illustrative, not live. '+sc.links.map(l=>{const p=sc.personas.find(p=>p.id===l.person);return `${p.name} to ${sc.pins.find(p=>p.id===l.pin).name}: ${l.items.map(t=>t.what+' '+ROLES[t.role].label).join(', ')}`;}).join('. ');tabs.children[sceneIx]?.setAttribute('aria-selected','true');[...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',String(j===sceneIx));b.tabIndex=j===sceneIx?0:-1;});render();}
const ro=new ResizeObserver(()=>{if(resizeFrame)cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;render();});});ro.observe(worldEl);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake();});io.observe(worldEl);document.addEventListener('visibilitychange',wake);document.addEventListener('keydown',e=>{if(e.key==='Escape'){selection=hover=null;refresh();}if(e.key.toLowerCase()==='t'&&!e.altKey&&!e.ctrlKey&&!e.metaKey)document.body.classList.toggle('no-text');});
const eventInfo=a=>({id:a.id,time:a.time,side:a.side,pin:a.edge.link.pin,what:a.item.what,role:a.item.role,displayRole:roleWord(a.item),mode:a.item.mode||null,person:a.edge.a.id,launch:a.launch,pairId:a.pairId,wire:a.edge.link.id,txId:a.item.txId});
const pairInfo=p=>({id:p.id,time:p.time,what:p.what,left:eventInfo(p.left),right:eventInfo(p.right),where:p.where});
window.ozFold016={select,scene:(i,ms=0)=>{paused=true;select(i);phase=Math.max(0,Number(ms)||0)/1000;resetEvents();focusKey='';wake();updatePlay();},play:()=>{paused=false;updatePlay();wake();},pause:()=>{paused=true;updatePlay();wake();},text:(visible)=>document.body.classList.toggle('no-text',!visible),get state(){return {contentBottom,worldHeight:box.h,scene:sceneIx,paused,time:phase,selection,nodes:nodes.map(n=>({id:n.id,type:n.type,x:n.x,y:n.y,w:n.w,h:n.h,z:n.world.z})),pins:pinObjs.map(p=>({id:p.pd.id,x:p.x,y:p.y,z:p.z,radius:p.R,screen:proj(p.x,p.y,p.z),ring:ringScreen(p,p.R)})),edges:edges.map(e=>({id:e.link.id,from:e.a.id,to:e.b.id,length:e.len,side:e.link.side,endpoint:e.end,svgEnd:{x:e.path.getPointAtLength(e.len).x,y:e.path.getPointAtLength(e.len).y},rimDistance:Math.min(...Array.from({length:721},(_,i)=>{const q=e.cone.rim.getPointAtLength(e.cone.rim.getTotalLength()*i/720);return Math.hypot(q.x-e.end.x,q.y-e.end.y);})),items:e.link.items,visiblePackets:e.packets.filter(p=>Number(p.g.getAttribute('opacity'))>0).length})),arrivals:arrivalHistory.map(eventInfo),pairs:pairHistory.map(pairInfo),pulses:cones.map(c=>({pin:c.p.pd.id,opacity:Number(c.pulse.getAttribute('opacity')),stroke:c.rim.getAttribute('stroke')})),pairVisible:Number(pairVisual?.root.getAttribute('opacity')||0),wirePulses:edges.filter(e=>Number(e.matchPulse.getAttribute('opacity'))>0).map(e=>e.link.id),planned:timeline.filter(p=>p.time>=0&&p.time<phase+30).map(eventInfo),chips:nodes.filter(n=>n.type==='persona').map(n=>({id:n.id,role:n.el?.querySelector('.role-chips')?.dataset.role,packet:n.el?.querySelector('.role-chips')?.dataset.packet,topic:n.el?.querySelector('.departure')?.textContent,stage:n.el?.querySelector('.role-chips')?.dataset.stage}))};}};

window.ozFold012=window.ozFold016; // legacy inspection hook
function goSection(key){if(!Object.hasOwn(SECTIONS,key))key='home';sectionKey=key;SCENES=SECTIONS[key].scenes;const title=SECTIONS[key].title;document.body.dataset.section=key;document.body.classList.toggle('topology',key!=='home');const heading=document.querySelector('#around-heading h1');heading.textContent=title;heading.hidden=!title;document.title=(title||'Opportunity Zone')+' · Illustrative scenarios';document.querySelectorAll('header [data-local-section]').forEach(a=>{if(a.dataset.localSection===key&&a.closest('nav'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});document.querySelectorAll('header details[open]').forEach(d=>d.open=false);buildTabs();select(0);}
function route(){goSection(location.hash.slice(1)||'home');}
window.addEventListener('hashchange',route);document.querySelectorAll('[data-local-section]').forEach(a=>a.addEventListener('click',ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;if(location.hash==='#'+a.dataset.localSection){ev.preventDefault();goSection(a.dataset.localSection);}}));
window.ozFold016.goSection=goSection;window.ozFold016.sections=Object.keys(SECTIONS);window.ozFold016.section=()=>sectionKey;
route();
// Native page keeps its own navigation and editorial content; reveal only after a successful scene mount.
try{const frame=window.frameElement;const mount=frame?.closest('[data-oz-catalog-fold]');if(mount&&mount.dataset.ozCatalogFold===sectionKey){mount.parentElement.classList.add('oz-catalog-ready');mount.removeAttribute('aria-hidden');frame.removeAttribute('tabindex');}}catch(error){console.warn('OZ fold host unavailable',error);}
})().catch(error=>{console.error('OZ fold catalog',error);const h=document.querySelector('#fold016');if(h)h.setAttribute('aria-label','Interactive illustration unavailable');if(window.parent!==window)window.parent.postMessage({type:'oz-fold-catalog-error'},location.origin);});
/* OZ resource 073 */
