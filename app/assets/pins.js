import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
import {countryAnchor, resolveCountryCode} from './country-anchors-078.js';
import {districtGrid} from './pin-grid-078.js';
// Local geographic configuration. Only resolved GeoHash prefixes enter the wire protocol.
const storagePrefix = 'oz.geo.pin.';
const scopeKey = 'oz.geo.pins.workspace';
const districtKey = 'oz.geo.districts.078';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const cellPattern = /^[0-9bcdefghjkmnpqrstuvwxyz]{3,6}$/;
const sourceCellPattern = /^[0-9bcdefghjkmnpqrstuvwxyz]{3,5}$/;
export const widestPinPrecision = 3;
const bootstrapKey = 'oz.geo.bootstrap.076';
const homeDefault = Object.freeze({id:'home', name:'HOME', source:'home', precision:widestPinPrecision, enabled:true});
const hasCenter = pin => Number.isFinite(pin?.lat) && Math.abs(pin.lat) <= 90 && Number.isFinite(pin?.lon) && Math.abs(pin.lon) <= 180;

function validPin(pin, allowUnconfigured = false) {
  if (!pin || typeof pin.name !== 'string' || !pin.name.trim() || pin.name.length > 80 ||
      typeof pin.enabled !== 'boolean' || !Number.isInteger(pin.precision) || pin.precision < 3 || pin.precision > 6) return false;
  if (pin.id === 'home') return pin.source === 'home' && (allowUnconfigured || hasCenter(pin));
  return typeof pin.id === 'string' && uuid.test(pin.id) && pin.source === 'designated' && (allowUnconfigured || hasCenter(pin));
}
function validDistrict(value) {
  return value?.version === 1 && resolveCountryCode({countryCode:value.countryCode}) === value.countryCode &&
    Number.isInteger(value.index) && value.index >= 1 && value.index <= 4 &&
    value.quadrant === ['NW','NE','SW','SE'][value.index - 1] && sourceCellPattern.test(value.anchorGeohash);
}
function cleanLocation(value) {
  if (value?.source !== 'geoip' || !sourceCellPattern.test(value.geohash)) return undefined;
  // Bounded, allowlisted provenance only. IP addresses and request identifiers never persist.
  const location = {source:'geoip', approximate:true, pinUsable:true, geohash:value.geohash};
  for (const key of ['country','countryCode','region','regionCode','city','continent','continentCode','timeZone','provider','resolutionSource','coordinateSource','coordinateRepresentation','accuracyLabel','ipSource','databaseVersion','attribution','representativePlace','countryAnchorVersion'])
    if (typeof value[key] === 'string' && value[key].length <= 160) location[key] = value[key];
  for (const key of ['accuracyKm','gridRadiusKm','resolvedAt','databaseBuiltAt'])
    if (Number.isFinite(value[key]) && value[key] >= 0) location[key] = value[key];
    else if (value[key] === null) location[key] = null;
  for (const key of ['attributionUrl','licenseUrl','representativeSourceUrl']) {
    try { const url = new URL(value[key]); if (url.protocol === 'https:' && !url.username && !url.password && url.href.length <= 2048) location[key] = url.href; } catch {}
  }
  if (Array.isArray(value.regions)) location.regions = Object.freeze(value.regions.slice(0,32).map(region => Object.freeze({
    code:typeof region?.code === 'string' ? region.code.slice(0,160) : null,
    name:typeof region?.name === 'string' ? region.name.slice(0,160) : null
  })));
  if (value.countryFallback === true) location.countryFallback = true;
  return Object.freeze(location);
}
function definition(pin) {
  const {id, name, source, precision, enabled} = pin;
  const row = {id, name:name.trim(), source, precision, enabled};
  if (pin.bootstrapCompleted === true) row.bootstrapCompleted = true;
  if (hasCenter(pin)) Object.assign(row, {lat:pin.lat, lon:pin.lon});
  const location = hasCenter(pin) ? cleanLocation(pin.location) : undefined;
  if (location) row.location = location;
  if (id === 'home') {
    const fallback = cleanLocation(pin.homeFallback);
    if (fallback) row.homeFallback = fallback;
    if (pin.centerMode === 'fixed' || pin.centerMode === 'area') row.centerMode = pin.centerMode;
    else if (hasCenter(pin) && !location) row.centerMode = 'fixed';
  }
  if (validDistrict(pin.district)) {
    const {version,countryCode,index,quadrant,anchorGeohash} = pin.district;
    row.district = Object.freeze({version,countryCode,index,quadrant,anchorGeohash});
  }
  return Object.freeze(row);
}

export class PinCollection extends EventTarget {
  #rows = new Map([['home',homeDefault]]);
  #scope;
  #initialized;
  #resolved;
  #plan;
  #history = [];

  constructor({store, area, encode, bounds, paths, freshForMs}) {
    super();
    Object.assign(this, {store,area,encode,bounds,paths,freshForMs});
    area.addEventListener('change', () => this.#changed());
    addEventListener('oz:scoped-storage', event => {
      if (!this.#scope || (event.key !== null && !event.key.startsWith(storagePrefix) && ![scopeKey,bootstrapKey,districtKey].includes(event.key))) return;
      this.#reload(); this.#changed();
    });
  }
  init() {
    return this.#initialized ??= navigator.locks.request('oz.geo.pins.init', () => {
      let scope = this.store.getItem(scopeKey);
      if (!scope || !uuid.test(scope)) { scope = crypto.randomUUID(); this.store.setItem(scopeKey,scope); }
      this.#scope = scope; this.#reload(); this.#changed();
    });
  }
  #clean(row) {
    const clean = definition(row);
    if (clean.location && this.encode(clean.lat,clean.lon,clean.location.geohash.length) !== clean.location.geohash) {
      const {location,...rest} = clean; return Object.freeze(rest);
    }
    return clean;
  }
  #reload() {
    const next = new Map([['home',homeDefault]]);
    this.#scope = this.store.getItem(scopeKey); this.#history = []; this.#plan = undefined;
    for (let i = 0; i < this.store.length; i++) {
      const key = this.store.key(i);
      if (!key?.startsWith(storagePrefix)) continue;
      const id = key.slice(storagePrefix.length);
      try {
        const row = JSON.parse(this.store.getItem(key));
        if (row?.id !== id) throw Error('Invalid Pin');
        if (uuid.test(id) && validDistrict(row.district)) this.#history.push({id,district:row.district});
        if (uuid.test(id) && row.deleted === true && (row.bootstrapCompleted === true || validDistrict(row.district))) continue;
        if (!validPin(row,true)) throw Error('Invalid Pin');
        // Keep identifiable legacy Pins with missing/bad coordinates, for authorized Geo-IP repair.
        next.set(id,this.#clean(row));
      } catch {
        if (id === 'home') next.set(id,Object.freeze({...homeDefault,enabled:false}));
      }
    }
    this.#rows = next;
    try {
      const plan = JSON.parse(this.store.getItem(districtKey));
      if (plan?.version === 1 && resolveCountryCode({countryCode:plan.countryCode}) === plan.countryCode &&
          Array.isArray(plan.slots) && plan.slots.length === 4 && new Set(plan.slots.map(pin => pin.id)).size === 4 &&
          plan.slots.every((pin,index) => validPin(pin) && validDistrict(pin.district) && pin.district.index === index + 1 &&
            pin.district.countryCode === plan.countryCode && pin.precision === 3 && pin.name === plan.countryCode + '-' + (index + 1))) {
        this.#plan = {version:1,countryCode:plan.countryCode,location:cleanLocation(plan.location),slots:plan.slots.map(pin => this.#clean(pin))};
      }
    } catch {}
    this.#resolved = undefined;
  }
  #changed() { this.#resolved = undefined; this.dispatchEvent(new Event('change')); }
  get workspaceId() { return this.#scope; }
  list() {
    return [...this.#rows.values()].sort((a,b) => a.id === b.id ? 0 : a.id === 'home' ? -1 : b.id === 'home' ? 1 : a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }
  get(id) { return this.#rows.get(id); }
  defaultId() { return this.resolve('home') ? 'home' : this.enabled()[0]?.id ?? ''; }
  #homeArea(pin = this.#rows.get('home')) {
    if (pin?.centerMode === 'fixed') return undefined;
    const area = this.area.context();
    return area && cellPattern.test(area.geohash) && (area.source !== 'device' || area.acquiredAt + this.freshForMs > Date.now()) ? area : undefined;
  }
  #point(location) {
    if (!sourceCellPattern.test(location?.geohash)) return undefined;
    const box = this.bounds(location.geohash);
    return {lat:(box.south + box.north)/2,lon:(box.west + box.east)/2};
  }
  #homeCenter() {
    const home = this.#rows.get('home'), area = this.#homeArea(home);
    if (area) { const box = this.bounds(area.geohash); return {lat:(box.south+box.north)/2,lon:(box.west+box.east)/2}; }
    if (hasCenter(home)) return {lat:home.lat,lon:home.lon};
    return this.#point(home?.homeFallback);
  }
  #hasLocation(pin) { return pin.id === 'home' ? !!this.#homeCenter() : hasCenter(pin); }
  #slotComplete(seed) {
    const live = this.#rows.get(seed.id);
    if (live && hasCenter(live)) return true;
    try {
      const raw = JSON.parse(this.store.getItem(storagePrefix + seed.id));
      return raw?.id === seed.id && raw.deleted === true && (raw.bootstrapCompleted === true ||
        validDistrict(raw.district) && raw.district.countryCode === seed.district.countryCode && raw.district.index === seed.district.index);
    } catch { return false; }
  }
  #districtsComplete() { return !!this.#plan && this.#plan.slots.every(pin => this.#slotComplete(pin)); }
  needsBootstrap() { return !!this.#scope && (!this.#districtsComplete() || this.list().some(pin => !this.#hasLocation(pin))); }
  #effectiveLocation(input) {
    if (input?.source !== 'geoip') return undefined;
    const countryCode = resolveCountryCode(input);
    if (input.pinUsable === true && sourceCellPattern.test(input.geohash))
      return cleanLocation({...input,...(countryCode ? {countryCode} : {})});
    const anchor = countryAnchor(input);
    if (!anchor) return undefined;
    return cleanLocation({...input,source:'geoip',pinUsable:true,country:anchor.country,countryCode:anchor.countryCode,
      geohash:this.encode(anchor.lat,anchor.lon,3),countryFallback:true,accuracyKm:null,gridRadiusKm:null,
      coordinateSource:'country-representative',coordinateRepresentation:'country_representative_cell',
      accuracyLabel:'Country only — representative discovery area; not your location',representativePlace:anchor.place,
      representativeSourceUrl:anchor.sourceUrl,countryAnchorVersion:anchor.version});
  }
  #makePlan(countryCode, location) {
    const center = this.#homeCenter() || this.#point(location);
    if (!center) return false;
    const anchorGeohash = this.encode(center.lat,center.lon,3);
    const homeLocation = this.#rows.get('home')?.location;
    const provenance = resolveCountryCode(homeLocation) === countryCode ? homeLocation : location;
    const slots = districtGrid(center,this).map(cell => {
      const name = countryCode + '-' + cell.index;
      // Existing matching names and previous generated IDs belong to the user; adopt without rewriting.
      const prior = this.#history.find(item => item.district.countryCode === countryCode && item.district.index === cell.index);
      const existing = this.list().find(pin => pin.id !== 'home' && pin.name.toUpperCase() === name);
      const id = prior?.id || existing?.id || crypto.randomUUID();
      const source = cleanLocation({...provenance,source:'geoip',pinUsable:true,geohash:cell.geohash,countryCode,
        coordinateSource:'discovery-grid',coordinateRepresentation:'adjacent_discovery_cell',accuracyKm:null,gridRadiusKm:null,
        accuracyLabel:provenance?.countryFallback ? 'Country only — adjacent representative discovery area; not your location' : 'Adjacent discovery area; not a user location'});
      // 077 already understands this durable-deletion marker. A still-open 077
      // tab can remove a generated Pin without erasing its completion tombstone.
      return definition({id,name,source:'designated',precision:3,enabled:true,bootstrapCompleted:true,lat:cell.lat,lon:cell.lon,location:source,
        district:{version:1,countryCode,index:cell.index,quadrant:cell.quadrant,anchorGeohash}});
    });
    const plan = {version:1,countryCode,location,slots};
    // Commit the stable IDs before individual rows. Missing writes resume after a crash;
    // explicit deletion writes a tombstone, so an intentional removal is never resumed.
    this.store.setItem(districtKey,JSON.stringify(plan)); this.#plan = plan; return true;
  }
  async bootstrapLocation(input) {
    return navigator.locks.request('oz.geo.pins.mutate', () => {
      this.#reload();
      const location = this.#effectiveLocation(input) || this.#plan?.location;
      const countryCode = this.#plan?.countryCode || resolveCountryCode(this.#rows.get('home')?.location) || resolveCountryCode(location);
      let first, repaired = 0, created = 0, changed = false;
      try {
        const repair = (pin,source) => {
          const row = {...pin,...this.#point(source),location:source};
          if (pin.id === 'home') delete row.centerMode;
          if (!validPin(row)) return;
          const saved = this.#write(row); first ??= saved; repaired++; changed = true;
        };
        if (location) {
          const home = this.#rows.get('home');
          if (!this.#hasLocation(home)) repair(home,location);
        }
        if (!this.#plan && countryCode && location) changed = this.#makePlan(countryCode,location) || changed;
        if (location) for (const pin of this.list()) {
          if (this.#hasLocation(pin) || this.#plan?.slots.some(seed => seed.id === pin.id)) continue;
          repair(pin,location);
        }
        if (this.#plan) for (const seed of this.#plan.slots) {
          if (this.#slotComplete(seed)) continue;
          const old = this.#rows.get(seed.id);
          if (old) { repair({...old,district:seed.district},seed.location); continue; }
          const hadRecord = this.store.getItem(storagePrefix + seed.id) !== null;
          const saved = this.#write(seed); first ??= saved;
          if (hadRecord) repaired++; else created++;
          changed = true;
        }
        return {pin:first || this.#rows.get('home'),location,countryCode:countryCode || null,
          complete:!this.needsBootstrap(),districtsComplete:this.#districtsComplete(),created,repaired};
      } finally { if (changed) this.#changed(); }
    });
  }
  saveWithLock(input) { return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.save(input); }); }
  removeWithLock(id) { return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.remove(id); }); }
  restorePrivateWithLock(snapshot) { return navigator.locks.request('oz.geo.pins.mutate', () => { this.#reload(); return this.restorePrivate(snapshot); }); }
  useHomeAreaWithLock() {
    return navigator.locks.request('oz.geo.pins.mutate', () => {
      this.#reload();
      const home = this.#rows.get('home'), area = this.area.context();
      // Only release a fixed HOME after a replacement area actually exists.
      if (!area || !cellPattern.test(area.geohash) || (area.source === 'device' && !(area.acquiredAt + this.freshForMs > Date.now()))) return false;
      const row = {...home,centerMode:'area'};
      if (home.homeFallback) Object.assign(row,this.#point(home.homeFallback),{location:home.homeFallback});
      const saved = this.#write(row); this.#changed(); return saved;
    });
  }
  #write(row) {
    const clean = this.#clean(row);
    this.store.setItem(storagePrefix + row.id,JSON.stringify(clean)); this.#rows.set(row.id,clean); return clean;
  }
  save(input) {
    if (!this.#scope) throw Error('Pins are unavailable.');
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Invalid Pin.');
    const patch = Object.fromEntries(Object.entries(input).filter(([,value]) => value !== undefined));
    const old = patch.id && this.#rows.get(patch.id);
    if (patch.id && !old) throw Error('This Pin was removed.');
    if (old && old.id !== 'home' && !this.store.getItem(storagePrefix + old.id)) throw Error('This Pin was removed.');
    const row = {...(old || {id:crypto.randomUUID(),source:'designated',enabled:true,precision:widestPinPrecision}),...patch};
    if (row.precision > 5 && old?.precision !== row.precision) throw Error('New Pins support a maximum GeoHash precision of five.');
    const moved = Object.hasOwn(patch,'lat') || Object.hasOwn(patch,'lon');
    if (old?.location?.source === 'geoip' && !Object.hasOwn(patch,'location') && (row.lat !== old.lat || row.lon !== old.lon)) delete row.location;
    if (row.id === 'home' && moved) {
      if (old?.location && !old.homeFallback) row.homeFallback = old.location;
      if (patch.location?.source === 'geoip') delete row.centerMode;
      else row.centerMode = 'fixed';
    }
    const allowUnconfigured = !!old && !hasCenter(old) && !moved;
    if (!validPin(row,allowUnconfigured)) throw Error('Choose a name, a valid center and a precision from 3 to 6.');
    const saved = this.#write(row); this.#changed(); return saved;
  }
  remove(id) {
    if (!this.#scope || id === 'home' || !this.#rows.has(id)) return false;
    const pin = this.#rows.get(id), district = pin.district || this.#plan?.slots.find(seed => seed.id === id)?.district;
    if (pin.bootstrapCompleted === true || district)
      this.store.setItem(storagePrefix + id,JSON.stringify({id,deleted:true,...(pin.bootstrapCompleted ? {bootstrapCompleted:true} : {}),...(district ? {district} : {})}));
    else this.store.removeItem(storagePrefix + id);
    this.#rows.delete(id); this.#changed(); return true;
  }
  #resolve(pin) {
    if (!pin.enabled) return;
    const area = pin.id === 'home' ? this.#homeArea(pin) : undefined;
    if (area) {
      const cell = area.geohash.slice(0,pin.precision);
      if (!cellPattern.test(cell)) return;
      const box = this.bounds(cell);
      return Object.freeze({...pin,...area,geohash:cell,precision:cell.length,lat:(box.south+box.north)/2,lon:(box.west+box.east)/2,
        expires:area.source === 'device' ? area.acquiredAt + this.freshForMs : Infinity});
    }
    if (!this.#hasLocation(pin)) return;
    if (!hasCenter(pin) && pin.id === 'home') pin = {...pin,...this.#point(pin.homeFallback),location:pin.homeFallback};
    const geohash = pin.location?.source === 'geoip' ? pin.location.geohash.slice(0,pin.precision) : this.encode(pin.lat,pin.lon,pin.precision);
    if (!cellPattern.test(geohash)) return;
    return Object.freeze({...pin,geohash,precision:geohash.length,acquiredAt:pin.location?.resolvedAt ?? 0,expires:Infinity});
  }
  enabled() {
    if (!this.#scope) return [];
    this.#resolved ??= [...this.#rows.values()].map(pin => this.#resolve(pin)).filter(Boolean);
    const now = Date.now();
    if (this.#resolved.some(pin => pin.id === 'home' && pin.expires <= now)) this.#resolved = [...this.#rows.values()].map(pin => this.#resolve(pin)).filter(Boolean);
    return this.#resolved.filter(pin => pin.expires > now);
  }
  resolve(id) { return this.enabled().find(pin => pin.id === id); }
  routes(topicHash,ids) {
    const selected = ids == null ? null : new Set(ids), routes = new Set();
    for (const pin of this.enabled()) if (!selected || selected.has(pin.id)) for (const path of this.paths(pin.geohash,topicHash)) routes.add(path);
    return [...routes];
  }
  match(cellOrPath) {
    if (typeof cellOrPath !== 'string') return [];
    const path = cellOrPath.startsWith('/oz/geohash/'), cell = path ? cellOrPath.split('/')[3] : cellOrPath;
    if (!cellPattern.test(cell)) return [];
    return this.enabled().filter(pin => pin.geohash.startsWith(cell) || (!path && cell.startsWith(pin.geohash)));
  }
  exportPrivate() { return {version:1,workspaceId:this.#scope,pins:this.list()}; }
  validPrivate(snapshot) {
    return snapshot?.version === 1 && typeof snapshot.workspaceId === 'string' && uuid.test(snapshot.workspaceId) &&
      Array.isArray(snapshot.pins) && snapshot.pins.every(pin => validPin(pin,true)) && new Set(snapshot.pins.map(pin => pin.id)).size === snapshot.pins.length;
  }
  restorePrivate(snapshot) {
    if (!this.#scope || !this.validPrivate(snapshot)) throw Error('Invalid private Pins configuration.');
    let added = 0;
    try {
      for (const pin of snapshot.pins) {
        if (pin.id === 'home' || this.#rows.has(pin.id) || this.store.getItem(storagePrefix + pin.id)) continue;
        this.#write({...pin,enabled:false}); added++;
      }
    } finally { if (added) this.#changed(); }
    return added;
  }
}

/* OZ resource 078 */
