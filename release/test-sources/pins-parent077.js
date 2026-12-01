import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
// Local geographic configuration. Only resolved GeoHash prefixes enter the wire protocol.
const storagePrefix = 'oz.geo.pin.';
const scopeKey = 'oz.geo.pins.workspace';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const cellPattern = /^[0-9bcdefghjkmnpqrstuvwxyz]{3,6}$/;
// Shorter prefixes cover a larger area. Three is the existing widest routed
// scope; it is a range default, not permission for finer location disclosure.
export const widestPinPrecision = 3;
const bootstrapKey = 'oz.geo.bootstrap.076';
const homeDefault = Object.freeze({id: 'home', name: 'HOME', source: 'home', precision: widestPinPrecision, enabled: true});

const hasCenter = pin => Number.isFinite(pin?.lat) && Math.abs(pin.lat) <= 90 &&
  Number.isFinite(pin?.lon) && Math.abs(pin.lon) <= 180;

function validPin(pin, allowUnconfigured = false) {
  if (!pin || typeof pin.name !== 'string' || !pin.name.trim() || pin.name.length > 80 ||
      typeof pin.enabled !== 'boolean' || !Number.isInteger(pin.precision) || pin.precision < 3 || pin.precision > 6) return false;
  if (pin.id === 'home') return pin.source === 'home';
  return typeof pin.id === 'string' && uuid.test(pin.id) && pin.source === 'designated' &&
    (allowUnconfigured || hasCenter(pin));
}

function definition(pin) {
  const {id, name, source, precision, enabled} = pin;
  const row = {id, name: name.trim(), source, precision, enabled};
  if (pin.bootstrapCompleted === true) row.bootstrapCompleted = true;
  if (hasCenter(pin)) Object.assign(row, {lat: pin.lat, lon: pin.lon});
  if (hasCenter(pin) && pin.location?.source === 'geoip' && /^[0-9bcdefghjkmnpqrstuvwxyz]{3,5}$/.test(pin.location.geohash)) {
    // Only normalized, bounded provenance is persisted. Never store the IP.
    const location = {source:'geoip', approximate:true, geohash:pin.location.geohash};
    for (const key of ['country','countryCode','region','regionCode','city','continent','continentCode','timeZone','provider','resolutionSource','coordinateSource','coordinateRepresentation','accuracyLabel','ipSource','databaseVersion','attribution'])
      if (typeof pin.location[key] === 'string' && pin.location[key].length <= 160) location[key] = pin.location[key];
    for (const key of ['accuracyKm','gridRadiusKm','resolvedAt','databaseBuiltAt'])
      if (Number.isFinite(pin.location[key]) && pin.location[key] >= 0) location[key] = pin.location[key];
      else if (pin.location[key] === null) location[key] = null;
    for (const key of ['attributionUrl','licenseUrl']) {
      try { const url = new URL(pin.location[key]); if (url.protocol === 'https:' && !url.username && !url.password && url.href.length <= 2048) location[key] = url.href; } catch {}
    }
    if (Array.isArray(pin.location.regions)) location.regions = pin.location.regions.slice(0,32).map(region => ({
      code:typeof region?.code === 'string' ? region.code.slice(0,160) : null,
      name:typeof region?.name === 'string' ? region.name.slice(0,160) : null
    }));
    if (typeof pin.location.pinUsable === 'boolean') location.pinUsable = pin.location.pinUsable;
    row.location = Object.freeze(location);
  }
  return Object.freeze(row);
}

export class PinCollection extends EventTarget {
  #rows = new Map([['home', homeDefault]]);
  #scope;
  #initialized;
  #resolved;
  #bootstrapCompleted = false;

  constructor({store, area, encode, bounds, paths, freshForMs}) {
    super();
    Object.assign(this, {store, area, encode, bounds, paths, freshForMs});
    area.addEventListener('change', () => this.#changed());
    addEventListener("oz:scoped-storage", event => {
      if (!this.#scope || (event.key !== null && !event.key.startsWith(storagePrefix) && event.key !== scopeKey && event.key !== bootstrapKey)) return;
      this.#reload();
      this.#changed();
    });
  }

  init() {
    return this.#initialized ??= navigator.locks.request('oz.geo.pins.init', () => {
      let scope = this.store.getItem(scopeKey);
      if (!scope || !uuid.test(scope)) {
        scope = crypto.randomUUID();
        this.store.setItem(scopeKey, scope);
      }
      this.#scope = scope;
      this.#reload();
      this.#changed();
    });
  }

  #reload() {
    const next = new Map([['home', homeDefault]]);
    this.#bootstrapCompleted = !!this.store.getItem(bootstrapKey);
    this.#scope = this.store.getItem(scopeKey);
    for (let i = 0; i < this.store.length; i++) {
      const key = this.store.key(i);
      if (!key?.startsWith(storagePrefix)) continue;
      const id = key.slice(storagePrefix.length);
      try {
        const row = JSON.parse(this.store.getItem(key));
        if (row?.id === id && row.bootstrapCompleted === true && uuid.test(id)) {
          this.#bootstrapCompleted = true;
          if (row.deleted === true) continue;
        }
        if (!validPin(row, true) || row.id !== id) throw Error('Invalid Pin');
        // Preserve identifiable legacy Pins even if their coordinates are absent or invalid.
        const clean = definition(row);
        if (clean.location && this.encode(clean.lat, clean.lon, clean.location.geohash.length) !== clean.location.geohash) {
          const {location, ...rest} = clean;
          next.set(id, Object.freeze(rest));
        } else next.set(id, clean);
      } catch {
        if (id === 'home') next.set(id, Object.freeze({...homeDefault, enabled: false}));
      }
    }
    this.#rows = next;
  }

  #changed() {
    this.#resolved = undefined;
    this.dispatchEvent(new Event('change'));
  }

  get workspaceId() { return this.#scope; }

  list() {
    return [...this.#rows.values()].sort((a, b) => a.id === b.id ? 0 : a.id === 'home' ? -1 :
      b.id === 'home' ? 1 : a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }

  get(id) { return this.#rows.get(id); }

  defaultId() { return this.resolve('home') ? 'home' : this.enabled()[0]?.id ?? ''; }

  #homeArea() {
    const area = this.area.context();
    return area && cellPattern.test(area.geohash) && (area.source !== 'device' || area.acquiredAt + this.freshForMs > Date.now()) ? area : undefined;
  }

  #hasLocation(pin) {
    if (pin.id === 'home' && this.#homeArea()) return true;
    // HOME can retain an approximate Geo-IP fallback while the existing device
    // and manual provider remains authoritative whenever it has a usable area.
    return hasCenter(pin) && (pin.id !== 'home' || pin.location?.source === 'geoip');
  }

  needsBootstrap() {
    return !!this.#scope && this.list().some(pin => !this.#hasLocation(pin));
  }

  async bootstrapLocation(location) {
    return navigator.locks.request('oz.geo.pins.mutate', () => {
      this.#reload();
      if (!this.needsBootstrap()) return undefined;
      if (location?.source !== 'geoip' || location.pinUsable !== true || !/^[0-9bcdefghjkmnpqrstuvwxyz]{3,5}$/.test(location.geohash)) return undefined;
      const box = this.bounds(location.geohash);
      const lat = (box.south + box.north) / 2, lon = (box.west + box.east) / 2;
      let first;
      // Keep each existing Pin's ID, name, enabled state and explicitly saved
      // precision. HOME is already the implicit first Pin on a new install.
      // Old completion markers must not suppress repairs of other Pins.
      for (const pin of this.list()) {
        if (this.#hasLocation(pin)) continue;
        const precision = Math.min(pin.precision, location.geohash.length);
        const row = {...pin, lat, lon, location, precision};
        if (!validPin(row)) continue;
        const saved = this.#write(row);
        first ??= saved;
      }
      if (first) this.#changed();
      return first;
    });
  }

  saveWithLock(input) {
    return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.save(input); });
  }

  removeWithLock(id) {
    return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.remove(id); });
  }

  restorePrivateWithLock(snapshot) {
    return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.restorePrivate(snapshot); });
  }

  #write(row) {
    const clean = definition(row);
    this.store.setItem(storagePrefix + row.id, JSON.stringify(clean));
    this.#rows.set(row.id, clean);
    return clean;
  }

  save(input) {
    if (!this.#scope) throw Error('Pins are unavailable.');
    const old = input.id && this.#rows.get(input.id);
    if (input.id && !old) throw Error('This Pin was removed.');
    if (old && old.id !== 'home' && !this.store.getItem(storagePrefix + old.id)) throw Error('This Pin was removed.');
    const row = {...(old || {id: crypto.randomUUID(), source: 'designated', enabled: true, precision: widestPinPrecision}), ...input};
    if (!input.id && !row.id) row.id = crypto.randomUUID();
    if (row.precision > 5 && old?.precision !== row.precision) throw Error('New Pins support a maximum GeoHash precision of five.');
    if (old?.location?.source === 'geoip' && !Object.hasOwn(input,'location') &&
        (row.lat !== old.lat || row.lon !== old.lon)) delete row.location;
    if (!validPin(row, !!old && !hasCenter(old) && !Object.hasOwn(input,'lat') && !Object.hasOwn(input,'lon'))) throw Error('Choose a name, a valid center and a precision from 3 to 6.');
    const saved = this.#write(row);
    this.#changed();
    return saved;
  }

  remove(id) {
    if (!this.#scope || id === 'home' || !this.#rows.has(id)) return false;
    if (this.#rows.get(id).bootstrapCompleted === true)
      this.store.setItem(storagePrefix + id, JSON.stringify({id, deleted:true, bootstrapCompleted:true}));
    else this.store.removeItem(storagePrefix + id);
    this.#rows.delete(id);
    this.#changed();
    return true;
  }

  #resolve(pin) {
    if (!pin.enabled) return;
    const area = pin.id === 'home' ? this.#homeArea() : undefined;
    if (pin.id !== 'home' || !area) {
      if (!this.#hasLocation(pin)) return;
      const geohash = pin.location?.source === 'geoip' ? pin.location.geohash.slice(0,pin.precision) : this.encode(pin.lat, pin.lon, pin.precision);
      if (!cellPattern.test(geohash)) return;
      return Object.freeze({...pin, geohash, precision:geohash.length, acquiredAt:pin.location?.resolvedAt ?? 0, expires:Infinity});
    }
    const cell = area.geohash.slice(0, pin.precision);
    if (!cellPattern.test(cell)) return;
    const bounds = this.bounds(cell);
    return Object.freeze({...pin, ...area, geohash: cell, precision: cell.length,
      lat: (bounds.south + bounds.north) / 2, lon: (bounds.west + bounds.east) / 2,
      expires: area.source === 'device' ? area.acquiredAt + this.freshForMs : Infinity});
  }

  enabled() {
    if (!this.#scope) return [];
    this.#resolved ??= [...this.#rows.values()].map(pin => this.#resolve(pin)).filter(Boolean);
    const now = Date.now();
    // A previously active device fix may expire while the durable fallback stays valid.
    if (this.#resolved.some(pin => pin.id === "home" && pin.expires <= now))
      this.#resolved = [...this.#rows.values()].map(pin => this.#resolve(pin)).filter(Boolean);
    return this.#resolved.filter(pin => pin.expires > now);
  }

  resolve(id) { return this.enabled().find(pin => pin.id === id); }

  routes(topicHash, ids) {
    const selected = ids == null ? null : new Set(ids);
    const routes = new Set();
    for (const pin of this.enabled()) {
      if (!selected || selected.has(pin.id)) for (const path of this.paths(pin.geohash, topicHash)) routes.add(path);
    }
    return [...routes];
  }

  match(cellOrPath) {
    if (typeof cellOrPath !== 'string') return [];
    const path = cellOrPath.startsWith('/oz/geohash/');
    const cell = path ? cellOrPath.split('/')[3] : cellOrPath;
    if (!cellPattern.test(cell)) return [];
    return this.enabled().filter(pin => pin.geohash.startsWith(cell) || (!path && cell.startsWith(pin.geohash)));
  }

  exportPrivate() { return {version: 1, workspaceId: this.#scope, pins: this.list()}; }

  validPrivate(snapshot) {
    return snapshot?.version === 1 && typeof snapshot.workspaceId === 'string' && uuid.test(snapshot.workspaceId) &&
      Array.isArray(snapshot.pins) && snapshot.pins.every(pin => validPin(pin, true)) &&
      new Set(snapshot.pins.map(pin => pin.id)).size === snapshot.pins.length;
  }

  restorePrivate(snapshot) {
    if (!this.#scope || !this.validPrivate(snapshot)) throw Error('Invalid private Pins configuration.');
    let added = 0;
    try {
      for (const pin of snapshot.pins) {
        if (pin.id === 'home' || this.#rows.has(pin.id) || this.store.getItem(storagePrefix + pin.id)) continue;
        this.#write({...pin, enabled: false});
        added++;
      }
    } finally {
      if (added) this.#changed();
    }
    return added;
  }
}

/* OZ resource 077 */
