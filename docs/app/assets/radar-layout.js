export const radarZoomMin = 0.8;
export const radarZoomMax = 1.2;

const turn = 2 * Math.PI;

export function radarMarkerSize(diameter, contacts) {
  const available = Math.PI * Math.max(0, diameter / 2 - 24) ** 2;
  return contacts * 32 ** 2 > available * 0.70 ? 24 : 27;
}

export function sharedGeohashPrecision(origin, cell, ceiling) {
  const limit = Math.min(origin.length, cell.length, ceiling);
  let precision = 0;
  while (precision < limit && origin[precision] === cell[precision]) precision++;
  return precision;
}

function capacity(radius, pitch) {
  // Chord length gives usable separation even on the innermost ring.
  if (radius * 2 < pitch) return 1;
  return Math.floor(Math.PI / Math.asin(pitch / (2 * radius)));
}

function radiiFor(count, inner, outer) {
  return Array.from({length: count}, (_, index) =>
    count === 1 ? inner : inner + (outer - inner) * index / (count - 1));
}

function distribute(groups, radii, pitch) {
  let offset = 0;
  return groups.map(group => {
    const slots = radii.slice(offset, offset + group.rings).map(radius => capacity(radius, pitch));
    offset += group.rings;
    return slots;
  });
}

function splitGroup(groups, inner, outer, maximumRings, pitch) {
  let count = groups.length;
  while (count < maximumRings) {
    const slots = distribute(groups, radiiFor(count, inner, outer), pitch);
    let candidate;
    let highestLoad = 0.82;
    for (const [index, group] of groups.entries()) {
      if (group.rings >= group.contacts.length) continue;
      const load = group.contacts.length / slots[index].reduce((sum, value) => sum + value, 0);
      if (load <= highestLoad) continue;
      highestLoad = load;
      candidate = group;
    }
    if (!candidate) break;
    candidate.rings++;
    count++;
  }
  return radiiFor(count, inner, outer);
}

function stagger(rings, radius, count, pitch) {
  const origin = -0.82 + rings.length * 2.3999632297;
  const step = turn / count;
  const close = rings.filter(ring => radius - ring.radius < pitch);
  let phase = origin;
  let best = -Infinity;
  // Rings have equal angular spacing. Compare each candidate with its
  // nearest marker on neighboring rings, without testing every pair.
  for (let sample = 0; sample < (close.length ? 12 : 1); sample++) {
    const start = origin + step * sample / 12;
    let gap = Infinity;
    for (const ring of close) {
      const otherStep = turn / ring.contacts.length;
      for (let index = 0; index < count; index++) {
        const angle = start + step * index - ring.phase;
        const delta = angle - otherStep * Math.round(angle / otherStep);
        const distance = (radius - ring.radius) ** 2 + 4 * radius * ring.radius * Math.sin(delta / 2) ** 2;
        gap = Math.min(gap, distance);
      }
    }
    if (gap > best) {
      best = gap;
      phase = start;
    }
  }
  return phase;
}

export function radarLayout(contacts, origin, {diameter, zoom = 1, ceiling = 5}) {
  // Union radar: rank each contact by its closest configured Pin (shared
  // geohash precision). The placement preference is not a radar origin.
  const origins = Array.isArray(origin) ? origin : [origin];
  const bins = new Map();
  for (const contact of contacts) {
    const precision = origins.reduce((best, cell) => Math.max(best, sharedGeohashPrecision(cell ?? "", contact.cell ?? "", ceiling)), 0);
    if (!bins.has(precision)) bins.set(precision, []);
    bins.get(precision).push(contact);
  }
  const groups = [...bins].sort(([a], [b]) => b - a).map(([precision, group]) => ({
    precision,
    contacts: group.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
    rings: 1
  }));
  if (!groups.length) return [];

  const marker = radarMarkerSize(diameter, contacts.length);
  const pitch = marker + 5;
  const outer = Math.max(0, diameter / 2 - marker / 2 - 11) / radarZoomMax;
  const inner = Math.min(outer, Math.max(33, Math.min(41, diameter * 0.112)));
  const maximumRings = Math.max(groups.length, 1 + Math.floor((outer - inner) / (pitch * 0.75)));
  const radii = splitGroup(groups, inner, outer, maximumRings, pitch);
  const slots = distribute(groups, radii, pitch);
  const magnification = Math.min(radarZoomMax, Math.max(radarZoomMin, zoom));
  const rings = [];
  let index = 0;
  for (const [groupIndex, group] of groups.entries()) {
    const capacities = slots[groupIndex];
    let remainingCapacity = capacities.reduce((sum, value) => sum + value, 0);
    let first = 0;
    for (const [ringIndex, available] of capacities.entries()) {
      const unassigned = group.contacts.length - first;
      const reserve = capacities.length - ringIndex - 1;
      const count = Math.min(unassigned - reserve, Math.max(1, Math.round(unassigned * available / remainingCapacity)));
      const radius = radii[rings.length] * magnification;
      const phase = stagger(rings, radius, count, pitch);
      const items = group.contacts.slice(first, first + count).map((contact, slot) => {
        const angle = phase + turn * slot / count;
        return {...contact, index: ++index, x: radius * Math.cos(angle), y: radius * Math.sin(angle)};
      });
      rings.push({precision: group.precision, radius, phase, contacts: items});
      remainingCapacity -= available;
      first += count;
    }
  }
  return rings;
}

/* OZ resource 088 */
