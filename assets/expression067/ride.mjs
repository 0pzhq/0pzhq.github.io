/**
 * OZ Expression System 001. Stateless canvas primitives adapted from Dream Ride Aquarium.
 * Hosts own the surface, rendering clock and lifecycle. No global state, loads or timers.
 */
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function hashString(value) {
  let hash = 2166136261;
  const text = String(value || '');
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seeded(seed, salt = 0) {
  let x = (seed + Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return (x >>> 0) / 4294967295;
}

const shapeGenerators = {
  wave(target, w, h, seed) {
    target.beginPath(); target.moveTo(0, h);
    const amp = 20 + seeded(seed, 1) * 34;
    const freq = .004 + seeded(seed, 2) * .009;
    const baseY = h * (.58 + seeded(seed, 3) * .24);
    for (let x = 0; x <= w; x += 5) target.lineTo(x, baseY + Math.sin(x * freq + seed) * amp);
    target.lineTo(w, h); target.closePath();
  },
  hills(target, w, h, seed) {
    target.beginPath(); target.moveTo(0, h);
    const count = 2 + Math.floor(seeded(seed, 1) * 3);
    const baseY = h * (.55 + seeded(seed, 2) * .26);
    for (let x = 0; x <= w; x += 5) {
      let y = baseY;
      for (let i = 0; i < count; i += 1) {
        const cx = w * (i + .5) / count;
        const spread = w / count * .62;
        const height = 30 + seeded(seed, i + 10) * 58;
        const distance = (x - cx) / spread;
        y -= height * Math.exp(-distance * distance);
      }
      target.lineTo(x, y);
    }
    target.lineTo(w, h); target.closePath();
  },
  jagged(target, w, h, seed) {
    target.beginPath(); target.moveTo(0, h);
    const baseY = h * (.5 + seeded(seed, 1) * .34);
    const step = 16 + seeded(seed, 2) * 25;
    for (let x = 0; x <= w; x += step) target.lineTo(x, baseY + (seeded(seed + Math.floor(x), 3) - .5) * 70);
    target.lineTo(w, h); target.closePath();
  },
  diagonal(target, w, h, seed) {
    target.beginPath();
    const left = seeded(seed, 1) > .5;
    const topY = h * (.18 + seeded(seed, 2) * .38);
    const bottomY = h * (.6 + seeded(seed, 3) * .28);
    if (left) { target.moveTo(0, topY); target.lineTo(w, bottomY); target.lineTo(w, h); target.lineTo(0, h); }
    else { target.moveTo(w, topY); target.lineTo(0, bottomY); target.lineTo(0, h); target.lineTo(w, h); }
    target.closePath();
  },
  stripes(target, w, h, seed) {
    const count = 3 + Math.floor(seeded(seed, 1) * 4);
    const stripeH = h / (count * 2);
    target.beginPath();
    for (let i = 0; i < count; i += 1) target.rect(0, h * (i + .5) / count, w, stripeH);
  },
  corner(target, w, h, seed) {
    target.beginPath();
    const corner = Math.floor(seeded(seed, 1) * 4);
    const size = Math.min(w, h) * (.3 + seeded(seed, 2) * .38);
    if (corner === 0) { target.moveTo(0, 0); target.lineTo(size, 0); target.lineTo(0, size); }
    else if (corner === 1) { target.moveTo(w, 0); target.lineTo(w - size, 0); target.lineTo(w, size); }
    else if (corner === 2) { target.moveTo(w, h); target.lineTo(w - size, h); target.lineTo(w, h - size); }
    else { target.moveTo(0, h); target.lineTo(size, h); target.lineTo(0, h - size); }
    target.closePath();
  },
  tunnel(target, w, h, seed) {
    const cx = w / 2, cy = h / 2;
    const outer = Math.max(w, h) * .7;
    const inner = outer * (.58 + seeded(seed, 1) * .18);
    target.beginPath(); target.rect(0, 0, w, h); target.moveTo(cx + inner, cy);
    for (let angle = 0; angle <= Math.PI * 2 + .1; angle += .1) target.lineTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner * .7);
    target.closePath();
  },
  arch(target, w, h, seed) {
    target.beginPath();
    const archW = w * (.4 + seeded(seed, 1) * .38);
    const archH = h * (.3 + seeded(seed, 2) * .38);
    const cx = w / 2;
    target.moveTo(cx - archW / 2, h);
    target.quadraticCurveTo(cx - archW / 2, h - archH, cx, h - archH);
    target.quadraticCurveTo(cx + archW / 2, h - archH, cx + archW / 2, h);
    target.lineTo(w, h); target.lineTo(w, 0); target.lineTo(0, 0); target.lineTo(0, h); target.closePath();
  },
  progressive(target, w, h, seed) {
    const steps = 4 + Math.floor(seeded(seed, 1) * 4);
    const stepW = w / steps;
    target.beginPath(); target.moveTo(0, h);
    for (let i = 0; i <= steps; i += 1) {
      const y = h - (h * .6 * i / steps) - seeded(seed, i + 2) * 20;
      target.lineTo(i * stepW, y);
      if (i < steps) target.lineTo((i + 1) * stepW, y);
    }
    target.lineTo(w, h); target.closePath();
  },
  flat() {},
};

const rgb = color => {
  const c = Array.isArray(color) ? color : [.55, .7, .82];
  return [0, 1, 2].map(index => Math.round(clamp(Number(c[index] ?? .5), 0, 1) * 255));
};

const densityCount = (density, dense, medium, sparse, minimal = 5) => density === 'dense' ? dense : density === 'medium' ? medium : density === 'sparse' ? sparse : minimal;

const effects = {
  drift_particles(target, w, h, config, time, seedBase) {
    const count = densityCount(config.effect_density, 48, 26, 13, 7);
    const [r, g, b] = rgb(config.effect_color);
    target.save();
    for (let i = 0; i < count; i += 1) {
      const seed = (seedBase + i * 7919) >>> 0;
      const speedMul = .6 + seeded(seed, 1) * .8;
      const t = time * Number(config.effect_speed || .5) * speedMul;
      let x; let y;
      if (config.effect_direction === 'up') {
        x = seeded(seed, 2) * w;
        y = h - ((t * 38 + seeded(seed, 3) * h) % (h + 50)) + Math.sin(t * 2 + seed) * 8;
      } else if (config.effect_direction === 'down') {
        x = seeded(seed, 2) * w;
        y = ((t * 38 + seeded(seed, 3) * h) % (h + 50)) - 25 + Math.sin(t * 2 + seed) * 8;
      } else {
        x = ((t * 25 + seeded(seed, 2) * w) % (w + 50)) - 25;
        y = seeded(seed, 3) * h + Math.sin(t * 1.5 + seed) * 12;
      }
      const radius = 1.2 + seeded(seed, 4) * 3.1;
      target.globalAlpha = Number(config.effect_opacity || .15) * (.22 + seeded(seed, 5) * .58);
      target.fillStyle = `rgb(${r},${g},${b})`;
      target.beginPath(); target.arc(x, y, radius, 0, Math.PI * 2); target.fill();
    }
    target.restore();
  },
  zigzag_lines(target, w, h, config, time, seedBase) {
    const count = densityCount(config.effect_density, 8, 5, 3, 2);
    const [r, g, b] = rgb(config.effect_color);
    target.save(); target.globalAlpha = Number(config.effect_opacity || .15);
    for (let line = 0; line < count; line += 1) {
      const offset = time * Number(config.effect_speed || 2) * 74 + line * (h / count);
      const baseY = (offset % (h + 110)) - 55;
      const freq = .026 + line * .008 + seeded(seedBase, line) * .005;
      const amp = 8 + line * 4;
      const phase = time * Number(config.effect_speed || 2) * 2.6 + line * 1.7;
      target.strokeStyle = `rgba(${r},${g},${b},.3)`; target.lineWidth = 3; target.beginPath();
      for (let x = 0; x < w; x += 7) { const y = baseY + Math.sin(x * freq + phase) * amp; x ? target.lineTo(x, y) : target.moveTo(x, y); }
      target.stroke();
      target.strokeStyle = `rgb(${r},${g},${b})`; target.lineWidth = .8; target.beginPath();
      for (let x = 0; x < w; x += 7) { const y = baseY + Math.sin(x * freq + phase) * amp; x ? target.lineTo(x, y) : target.moveTo(x, y); }
      target.stroke();
    }
    target.restore();
  },
  pulse_ring(target, w, h, config, time) {
    const [r, g, b] = rgb(config.effect_color);
    const speed = Number(config.effect_speed || .8);
    const opacity = Number(config.effect_opacity || .12);
    target.save();
    for (let i = 0; i < 3; i += 1) {
      const phase = (time * speed + i * .8) % (Math.PI * 2);
      const radius = (Math.sin(phase) * .5 + .5) * Math.min(w, h) * (.2 + i * .15);
      target.globalAlpha = Math.max(0, opacity * (.3 + Math.sin(phase) * .3) * (1 - i * .25));
      target.strokeStyle = `rgb(${r},${g},${b})`; target.lineWidth = 1.5 - i * .3;
      target.beginPath(); target.arc(w / 2, h / 2, Math.max(1, radius), 0, Math.PI * 2); target.stroke();
    }
    target.restore();
  },
  static_grain(target, w, h, config, time, seedBase) {
    const opacity = Number(config.effect_opacity || .06);
    const count = densityCount(config.effect_density, 96, 76, 48, 32);
    target.save(); target.globalAlpha = opacity;
    for (let i = 0; i < count; i += 1) {
      const seed = seedBase + i * 3571 + Math.floor(time * 2) * 13;
      const value = Math.floor(seeded(seed, 1) * 210 + 25);
      target.fillStyle = `rgb(${value},${value},${value})`;
      target.fillRect(seeded(seed, 2) * w, seeded(seed, 3) * h, 1.2, 1.2);
    }
    target.restore();
  },
  rain_lines(target, w, h, config, time, seedBase) {
    const count = densityCount(config.effect_density, 78, 48, 28, 18);
    const [r, g, b] = rgb(config.effect_color);
    const speed = Number(config.effect_speed || 1);
    const opacity = Number(config.effect_opacity || .1);
    const wind = Math.sin(time * .3) * 2;
    target.save();
    for (let i = 0; i < count; i += 1) {
      const seed = seedBase + i * 3571;
      const len = 10 + seeded(seed, 1) * 25;
      const speedMul = .7 + seeded(seed, 2) * .6;
      const x = seeded(seed, 3) * w + wind * (1 + Math.floor(seeded(seed, 4) * 5));
      const y = ((time * speed * speedMul * 180 + seeded(seed, 5) * h) % (h + len)) - len;
      target.globalAlpha = opacity * (.3 + seeded(seed, 6) * .7);
      target.strokeStyle = `rgb(${r},${g},${b})`; target.lineWidth = .35 + seeded(seed, 7) * .8;
      target.beginPath(); target.moveTo(x, y); target.lineTo(x + wind, y + len); target.stroke();
    }
    target.restore();
  },
  ember_float(target, w, h, config, time, seedBase) {
    const count = densityCount(config.effect_density, 30, 16, 9, 6);
    const [r, g, b] = rgb(config.effect_color);
    const speed = Number(config.effect_speed || .4);
    const opacity = Number(config.effect_opacity || .15);
    target.save();
    for (let i = 0; i < count; i += 1) {
      const seed = seedBase + i * 4931;
      const t = time * speed * (.3 + seeded(seed, 1) * .7);
      const x = seeded(seed, 2) * w + Math.sin(t * 1.5 + seed) * 15;
      const y = h - ((t * 35 + seeded(seed, 3) * h) % (h + 60));
      const lifePos = ((t * 20 + seeded(seed, 4) * 200) % 200) / 200;
      const fade = lifePos < .1 ? lifePos / .1 : lifePos > .8 ? (1 - lifePos) / .2 : 1;
      const radius = 1 + seeded(seed, 5) * 3;
      target.globalAlpha = opacity * fade * .8;
      const gradient = target.createRadialGradient(x, y, 0, x, y, radius * 3);
      gradient.addColorStop(0, `rgba(${r},${g},${b},.45)`); gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
      target.fillStyle = gradient; target.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);
      target.fillStyle = `rgb(${r},${g},${b})`; target.beginPath(); target.arc(x, y, radius * .45, 0, Math.PI * 2); target.fill();
    }
    target.restore();
  },
  void_pull(target, w, h, config, time) {
    const speed = Number(config.effect_speed || .5);
    const opacity = Number(config.effect_opacity || .2);
    for (let i = 0; i < 2; i += 1) {
      const phase = (time * speed * (.8 + i * .3)) % (Math.PI * 2);
      const strength = .25 + Math.sin(phase) * .12 + i * .05;
      target.save(); target.globalAlpha = opacity * (.6 + i * .4);
      const gradient = target.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * strength);
      gradient.addColorStop(0, 'rgba(0,0,0,0)'); gradient.addColorStop(.7, 'rgba(0,0,0,0)'); gradient.addColorStop(1, 'rgba(0,0,0,1)');
      target.fillStyle = gradient; target.fillRect(0, 0, w, h); target.restore();
    }
  },
  breath_expand(target, w, h, config, time) {
    const [r, g, b] = rgb(config.effect_color);
    const phase = (time * Number(config.effect_speed || .3)) % (Math.PI * 2);
    const scale = .95 + Math.sin(phase) * .05;
    const gradient = target.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * scale * .5);
    gradient.addColorStop(0, `rgba(${r},${g},${b},.3)`); gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
    target.save(); target.globalAlpha = Number(config.effect_opacity || .08) * (.5 + Math.sin(phase) * .5); target.fillStyle = gradient; target.fillRect(0, 0, w, h); target.restore();
  },
};

/**
 * Paint one transparent overlay frame in CSS coordinates. Draw into a separately
 * cleared motion layer. Every effect stays inside the recipe's art-directed region.
 * The source aquarium's spectral bands also carry the recipes with no particles.
 */
export function paintRide(target, recipe, width, height, seconds = 0, intensity = 1) {
  if (!target || !recipe || width <= 0 || height <= 0 || intensity <= 0) return;
  const strength = clamp(intensity, 0, 1);
  const [x, y, rw, rh] = recipe.region;
  const w = rw * width, h = rh * height;
  const time = Math.max(0, seconds) * recipe.tempo;
  const seed = hashString(recipe.source);
  target.save();
  try {
    target.translate(x * width, y * height);
    target.beginPath();
    target.rect(0, 0, w, h);
    target.clip();
    const wash = target.createLinearGradient(0, 0, w, h);
    wash.addColorStop(0, recipe.gradient[0]);
    wash.addColorStop(1, recipe.gradient[1]);
    const shape = shapeGenerators[recipe.shape];
    if (shape && recipe.shape !== 'flat') {
      target.fillStyle = wash;
      target.globalAlpha = 0.14 * strength;
      shape(target, w, h, seed);
      target.fill(recipe.shape === 'tunnel' ? 'evenodd' : 'nonzero');
    }
    const [r, g, b] = rgb(recipe.color);
    const speed = .11 + recipe.speed * .09;
    target.strokeStyle = `rgb(${r},${g},${b})`;
    target.lineWidth = Math.max(.8, Math.min(w, h) * .002);
    target.globalAlpha = .29 * strength;
    for (let band = 0; band < 3; band += 1) {
      target.beginPath();
      const step = Math.max(8, w / 60);
      for (let dx = 0; dx <= w + step; dx += step) {
        const dy = h * (.28 + band * .22)
          + Math.sin(dx * .006 + time * speed * (3.4 + band * .35) + band * 1.9) * h * (.026 + band * .007)
          + Math.cos(dx * .0024 - time * speed * 2.1) * h * .012;
        if (dx === 0) target.moveTo(dx, dy);
        else target.lineTo(dx, dy);
      }
      target.stroke();
    }
    const effect = effects[recipe.effect];
    if (effect) {
      effect(target, w, h, {
        effect_speed: recipe.speed,
        effect_opacity: recipe.opacity * strength,
        effect_color: recipe.color,
        effect_density: recipe.density,
        effect_direction: recipe.direction
      }, time, seed);
    }
  } finally {
    target.restore();
  }
}

/* OZ resource 067 */
