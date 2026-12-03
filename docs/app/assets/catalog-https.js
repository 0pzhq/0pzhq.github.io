import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
/* OZ-052 catalog workflow. HTTPS authority, immutable verified bytes, atomic IDB
 * installation. No MQTT subscriptions, peer offers, rendezvous or supplier loop.
 * State: local -> index -> receiving -> validating -> installing -> ready.
 * Triggers: activation, browser reconnect, language change, explicit refresh.
 */
const INDEX = new URL(ozRuntime.appURL("catalog/releases/index.json"));
const BOOTSTRAP = new URL(ozRuntime.appURL("catalog/bootstrap/manifest.json"));
const MAX_INDEX = 512 * 1024, MAX_OBJECT = 20 * 1024 * 1024;
const ozCatalogStatus = {"en":["Catalog","Requested","Catalog not yet available","DOWNLOADING"],"he":["קטלוג","מבוקש","הקטלוג עדיין אינו זמין","מוריד"],"ru":["Каталог","Запрошено","Каталог пока недоступен","ЗАГРУЗКА"],"ja":["カタログ","選択した言語","カタログはまだ利用できません","ダウンロード中"],"ko":["카탈로그","요청한 언어","카탈로그를 아직 사용할 수 없습니다","다운로드 중"],"zh-hans":["目录","请求语言","目录暂不可用","正在下载"],"es":["Catálogo","Solicitado","El catálogo aún no está disponible","DESCARGANDO"],"pt-br":["Catálogo","Solicitado","O catálogo ainda não está disponível","BAIXANDO"],"hi":["कैटलॉग","अनुरोधित","कैटलॉग अभी उपलब्ध नहीं है","डाउनलोड हो रहा है"],"de":["Katalog","Angefordert","Katalog noch nicht verfügbar","WIRD GELADEN"],"fr":["Catalogue","Demandé","Catalogue pas encore disponible","TÉLÉCHARGEMENT"],"it":["Catalogo","Richiesto","Catalogo non ancora disponibile","DOWNLOAD IN CORSO"],"pl":["Katalog","Wybrano","Katalog nie jest jeszcze dostępny","POBIERANIE"],"uk":["Каталог","Запитано","Каталог ще недоступний","ЗАВАНТАЖЕННЯ"],"nl":["Catalogus","Gevraagd","Catalogus nog niet beschikbaar","DOWNLOADEN"],"el":["Κατάλογος","Ζητήθηκε","Ο κατάλογος δεν είναι ακόμη διαθέσιμος","ΛΗΨΗ"],"cs":["Katalog","Požadováno","Katalog zatím není dostupný","STAHOVÁNÍ"],"sv":["Katalog","Begärt","Katalogen är ännu inte tillgänglig","HÄMTAR"]};
export function catalogStatus(locale) {
  const [catalog, requested, notYet, downloading] = ozCatalogStatus[locale] ?? ozCatalogStatus.en;
  return {catalog, requested, notYet, downloading};
}
const pending = new Map();
let inventory;
const abortError = () => new DOMException("Catalog workflow cancelled", "AbortError");
const sameRelease = (a, b) => a.id === b.id && a.release === b.release && a.descriptor.hash === b.descriptor.hash;
const sha256 = async bytes => [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map(x => x.toString(16).padStart(2, "0")).join("");

function authorizedURL(href) {
  const url = new URL(String(href).startsWith("/app/") ? ozRuntime.appURL(href) : href, INDEX);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.origin !== INDEX.origin || url.username || url.password || url.hash ||
      !(url.protocol === "https:" || local && url.protocol === "http:")) {
    throw Error("Catalog resources must use the website's authenticated HTTPS origin");
  }
  return url;
}

async function boundedStream(stream, limit, signal, progress) {
  if (!stream) throw Error("Empty catalog response");
  const reader = stream.getReader(), chunks = [];
  let length = 0;
  const cancel = () => reader.cancel().catch(() => {});
  signal?.addEventListener("abort", cancel, {once: true});
  try {
    while (true) {
      if (signal?.aborted) throw abortError();
      const {done, value} = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) throw Error("Catalog exceeds its declared size limit");
      chunks.push(value); progress?.(length);
    }
    if (signal?.aborted) throw abortError();
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return bytes;
  } finally {
    signal?.removeEventListener("abort", cancel);
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

// Equivalent callers share one bounded operation. Cancellation releases only
// that caller; the underlying request ends when the final owner leaves.
function coalesce(key, load, signal) {
  if (signal?.aborted) return Promise.reject(abortError());
  let slot = pending.get(key);
  if (!slot) {
    if (pending.size >= 16) return Promise.reject(Error("Catalog download capacity reached"));
    const controller = new AbortController();
    slot = {controller, owners: 0, done: false};
    const timer = setTimeout(() => controller.abort(), 60000);
    slot.promise = Promise.resolve().then(() => load(controller.signal)).finally(() => {
      clearTimeout(timer); slot.done = true;
      if (pending.get(key) === slot) pending.delete(key);
    });
    pending.set(key, slot);
  }
  slot.owners++;
  return new Promise((resolve, reject) => {
    let finished = false;
    const release = () => {
      if (finished) return false;
      finished = true; signal?.removeEventListener("abort", cancel);
      if (--slot.owners === 0 && !slot.done) {
        if (pending.get(key) === slot) pending.delete(key);
        slot.controller.abort();
      }
      return true;
    };
    const cancel = () => { if (release()) reject(abortError()); };
    signal?.addEventListener("abort", cancel, {once: true});
    slot.promise.then(value => { if (release()) resolve(value); }, error => { if (release()) reject(error); });
  });
}

async function fetchBytes(href, limit, signal, progress, mutable = false) {
  const response = await fetch(authorizedURL(href), {
    signal, redirect: "error", credentials: "omit", cache: mutable ? "no-cache" : "default"
  });
  if (!response.ok) throw Error("HTTPS catalog request failed (" + response.status + ")");
  const announced = Number(response.headers.get("content-length"));
  if (announced > limit) {
    await response.body?.cancel();
    throw Error("Catalog response is larger than permitted");
  }
  return boundedStream(response.body, limit, signal, progress);
}

export async function bootstrapResource(entry, validateEntry, signal) {
  const index = await coalesce("bootstrap-index", async ownedSignal => {
    const bytes = await fetchBytes(BOOTSTRAP.href, MAX_INDEX, ownedSignal, undefined, true);
    return JSON.parse(new TextDecoder("utf-8", {fatal: true}).decode(bytes));
  }, signal);
  const item = index?.packages?.[entry.locale];
  if (index?.schema !== "oz.bootstrap-index.v1" || !validateEntry(item?.entry) ||
      !sameRelease(item.entry, entry) || item.entry.locale !== entry.locale ||
      item.file !== entry.locale + "." + entry.descriptor.hash + ".json.gz" ||
      !Number.isSafeInteger(item.compressedBytes) || item.compressedBytes < 1 ||
      item.compressedBytes > MAX_OBJECT || !/^[a-f0-9]{64}$/.test(item.compressedSha256))
    throw Error("Bootstrap descriptor is incompatible");
  return {href: new URL(item.file, BOOTSTRAP).href, encoding: "gzip",
    transferBytes: item.compressedBytes, transferSha256: item.compressedSha256};
}

export async function loadCatalogIndex(signal, refresh = false) {
  if (!refresh && inventory && inventory.until > Date.now()) return inventory.value;
  return coalesce("index", async ownedSignal => {
    const bytes = await fetchBytes(INDEX.href, MAX_INDEX, ownedSignal, undefined, true);
    const value = JSON.parse(new TextDecoder("utf-8", {fatal: true}).decode(bytes));
    if (value.schema !== "oz.https-catalog-index.v1" || !Array.isArray(value.entries) ||
        value.entries.length > 128 || !value.resources || typeof value.resources !== "object" ||
        Object.keys(value.resources).length > 256) throw Error("Unsupported HTTPS catalog index");
    const seen = new Set();
    for (const entry of value.entries) {
      const descriptor = entry?.descriptor, resource = value.resources[descriptor?.hash];
      if (!descriptor || !/^[a-f0-9]{64}$/.test(descriptor.hash) ||
          !Number.isSafeInteger(descriptor.size) || descriptor.size < 1 || descriptor.size > MAX_OBJECT ||
          !resource || !Number.isSafeInteger(resource.transferBytes) || resource.transferBytes < 1 ||
          resource.transferBytes > MAX_OBJECT || !/^[a-f0-9]{64}$/.test(resource.transferSha256) ||
          !["identity", "gzip"].includes(resource.encoding)) throw Error("Invalid catalog resource manifest");
      authorizedURL(resource.href);
      const key = entry.id + "\0" + entry.locale;
      if (seen.has(key)) throw Error("Ambiguous catalog release");
      seen.add(key);
    }
    inventory = {value, until: Date.now() + 300000};
    return value;
  }, signal);
}

export async function downloadCatalog(entry, resource, signal, progress) {
  const key = JSON.stringify([entry.descriptor.hash, entry.descriptor.size, authorizedURL(resource.href).href,
    resource.encoding, resource.transferSha256, resource.transferBytes]);
  return coalesce("object:" + key, async ownedSignal => {
    let bytes = await fetchBytes(resource.href, resource.transferBytes, ownedSignal,
      n => progress?.(Math.min(1, n / resource.transferBytes)));
    if (bytes.length !== resource.transferBytes || await sha256(bytes) !== resource.transferSha256)
      throw Error("Catalog download integrity mismatch");
    if (resource.encoding === "gzip") {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      bytes = await boundedStream(stream, entry.descriptor.size, ownedSignal);
    }
    if (bytes.length !== entry.descriptor.size || await sha256(bytes) !== entry.descriptor.hash)
      throw Error("Catalog content integrity mismatch");
    return bytes;
  }, signal);
}

export class HTTPSCatalogController extends EventTarget {
  checked = false;
  graphReady = false;
  online = navigator.onLine;
  plan = [];
  resources = {};
  initialPlanDone = false;
  state = {phase: "local", message: "Checking the installed Navigator…"};
  constructor({store, isGraph, validateEntry, eligible, prepareGraph, onStoreChange, storeEvents, language}) {
    super(); Object.assign(this, {store, isGraph, validateEntry, eligible, prepareGraph, onStoreChange, storeEvents, language});
    this.lifetime = new AbortController();
    const options = {signal: this.lifetime.signal};
    window.addEventListener("online", () => this.connectivity(), options);
    window.addEventListener("offline", () => this.connectivity(), options);
    window.addEventListener("oz:language", () => this.connectivity(), options);
    storeEvents.addEventListener("change", () => { void this.localChange(); }, options);
  }
  show(phase, message, detail = {}) {
    this.state = {phase, message, ...detail}; this.dispatchEvent(new Event("change"));
  }
  async start() {
    try {
      // Recheck if language changed while the installed graph was loading.
      let locale;
      do { locale = this.language(); await this.localChange(); } while (locale !== this.language());
      this.checked = true; this.locale = locale; this.advance();
    } catch {
      this.show("blocked", "Local catalog storage could not be opened.", {action: "reload"});
    }
  }
  async localChange() {
    const locale = this.language();
    const entries = await (await this.store()).installed();
    const matching = entries.some(entry => this.isGraph(entry) && this.eligible(entry));
    const graph = matching && await this.prepareGraph().catch(() => null);
    if (locale !== this.language()) return;
    this.graphReady = !!graph;
    this.dispatchEvent(new Event("change"));
  }
  connectivity() {
    const online = navigator.onLine, changed = this.online !== online;
    const languageChanged = this.locale !== this.language();
    this.online = online; this.locale = this.language();
    if (!this.checked || !changed && !languageChanged) return;
    if (!online || languageChanged) { this.job?.abort(); this.job = undefined; }
    if (languageChanged) {
      // Retain the old installed graph on disk while the requested language is
      // unavailable, but never claim that it is ready for the new language.
      this.graphReady = false;
      void this.localChange().catch(() => {});
      if (this.pending && !this.eligible(this.pending)) this.pending = undefined;
      this.plan = this.plan.filter(entry => this.eligible(entry));
    }
    this.advance();
  }
  advance() {
    if (!this.checked || this.job) return;
    if (this.online) void this.run();
    else this.show(this.graphReady ? "ready" : "interrupted", this.graphReady ? "Installed Navigator is available offline" : "Connect to download Navigator");
  }
  inventory(entries) {
    this.plan = entries.filter(entry => this.validateEntry(entry) && this.eligible(entry));
    return this.plan;
  }
  async run(selected, refresh = false) {
    if (!this.checked || !this.online || this.job) return;
    const owner = this.job = new AbortController(), signal = owner.signal;
    const show = (...args) => { if (!signal.aborted) this.show(...args); };
    try {
      if (!selected) {
        show("index", "Checking the HTTPS catalog list…");
        const index = await loadCatalogIndex(signal, refresh);
        this.resources = index.resources; this.inventory(index.entries); this.initialPlanDone = true;
        if (this.pending) {
          selected = this.plan.find(entry => sameRelease(entry, this.pending));
          if (!selected) { this.pending = undefined; throw Error("The selected catalog release is no longer published"); }
        } else {
          const offered = this.plan.find(entry => this.isGraph(entry) && this.eligible(entry));
          const installed = (await (await this.store()).installed()).find(this.isGraph);
          if (offered && (!this.graphReady || !installed || !sameRelease(offered, installed))) selected = offered;
          else if (!offered && (!installed || !this.eligible(installed)))
            throw Error(catalogStatus(this.language()).notYet + ": " + this.language());
        }
      }
      if (selected && this.eligible(selected) && this.plan.some(entry => sameRelease(entry, selected)))
        await this.acquire(selected, signal, show);
      if (signal.aborted) return;
      this.pending = undefined;
      show("ready", this.graphReady ? "Navigator is ready" : "Catalog list is ready");
    } catch (error) {
      if (!signal.aborted) show("blocked", error.name === "QuotaExceededError" ? "Device storage is full." : error.message,
        {action: this.pending ? "retry" : "refresh"});
    } finally {
      if (this.job === owner) { this.job = undefined; this.dispatchEvent(new Event("change")); }
    }
  }
  async acquire(entry, signal, show) {
    const store = await this.store();
    let prepared = false;
    const target = store.forCatalog(entry, {
      canActivate: () => this.eligible(entry),
      afterActivate: async () => {
        if (!this.isGraph(entry)) return;
        await this.prepareGraph();
        if (signal.aborted || !this.eligible(entry)) throw abortError();
        prepared = true;
      },
      onPhase: phase => show(phase, phase === "validating" ? "Validating catalog content…" : "Installing the verified package…")
    });
    await navigator.locks.request(store.name + ":acquire", {signal}, async () => {
      show("checking", "Checking the selected package…");
      let bytes = (await target.getActive())?.bytes, changed = false;
      if (!bytes) {
        const resource = this.resources[entry.descriptor.hash];
        if (!resource) throw Error("The catalog resource is not published");
        show("receiving", "Downloading the catalog over HTTPS…");
        bytes = await downloadCatalog(entry, resource, signal, progress => show("receiving", "Downloading the catalog over HTTPS…", {
          progress, detail: Math.floor(progress * 100) + "% received"
        }));
        changed = true;
      }
      if (changed || !(await store.installed()).some(item => sameRelease(item, entry))) {
        await target.commit(bytes, entry.descriptor, signal); changed = true;
      }
      if (this.isGraph(entry)) {
        show("preparing", "Preparing Navigator…");
        if (!prepared) await this.prepareGraph();
        if (signal.aborted || !this.eligible(entry)) throw abortError();
        this.graphReady = true;
      }
      if (changed) this.onStoreChange();
      this.lastInstall = (entry.displayName || entry.id) + " · " + entry.release;
    });
  }
  install(entry) {
    if (!this.eligible(entry) || this.busy || !this.graphReady || !this.online || !this.plan.some(item => sameRelease(item, entry))) return;
    this.pending = entry; void this.run(entry);
  }
  refresh() {
    if (!this.checked || !this.online || this.busy) return;
    void this.run(undefined, true);
  }
  stop() {
    this.job?.abort(); this.job = undefined; this.lifetime.abort();
  }
  get busy() { return !!this.job; }
}

/* OZ resource 091 */
