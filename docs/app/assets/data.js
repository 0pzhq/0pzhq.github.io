import {runtime as ozRuntime, localStorage, sessionStorage, indexedDB, navigator, BroadcastChannel} from "../_host/runtime.mjs";
import {admissionFailure076,transportFailure076} from './transport-errors-076.js';
import {sameDisclosureScope,rememberFields,observeSource,sourceObservations} from "./peer-knowledge.js";
import {s as pinLocale} from "./preference.js";
import {controllers052,validateSilence052,transportFailureEvidence052,reconcileSubscriptions052,nativeCapacity052,loadBrokerManifest052,NetworkMemoryController052,introController052} from "./protocol-controllers.js";
import {CustodyCleanupController052} from "./custody-cleanup.js";
import {PinCollection} from "./pins.js";
import {peerOrder as oz45PeerOrder, stableCompare as oz45StableCompare} from "./peer-order.js";
import { r as ut, av as Ec, d as Tn, b as je, X as ui, aw as Sc, as as gr, ad as Tr, ax as Ac, ay as xc, az as kc, a8 as $r, a9 as Ms, L as Bs, u as Ic, K as Ns, aA as Vn, V as js, W as Us, aB as Jn, R as Yn, T as Pc, O as Tc, P as Qn, aC as Oc, c as ci, m as Rc, g as Ls, aD as Cc, G as Mc, af as Bc, a6 as Ds, ah as Nc, ag as jc, p as ps } from "./index.js";

const Fr = new Promise((l, e) => {
    const t = indexedDB.open("oz-private-memory", 1);
    t.onupgradeneeded = () => t.result.createObjectStore("sealed"), t.onsuccess = () => l(t.result), t.onerror = () => e(t.error);
  }),
  or = new TextEncoder();

async function On(l, e) {
  const t = await Fr;
  return new Promise((r, s) => {
    const o = t.transaction("sealed", e === void 0 ? "readonly" : "readwrite", {
        durability: "strict"
      }),
      i = o.objectStore("sealed"),
      n = e === void 0 ? i.get(l) : i.put(e, l);
    o.oncomplete = () => r(n.result), o.onabort = () => s(o.error || Error("Private memory could not be saved.")), o.onerror = () => {};
  });
}

let Uc;

function ds() {
  return Uc ??= navigator.locks.request("oz-private-memory-key", async () => {
    const l = await On("key");
    if (l) return l;
    const e = await Fr;
    if (await new Promise((s, o) => {
      const i = e.transaction("sealed").objectStore("sealed").count();
      i.onsuccess = () => s(i.result), i.onerror = () => o(i.error);
    })) throw Error("The original device memory key is unavailable.");
    const r = await crypto.subtle.generateKey({
      name: "AES-GCM",
      length: 256
    }, !1, ["encrypt", "decrypt"]);
    return await On("key", r), r;
  });
}

async function Fs(l) {
  const e = await On("persona/" + l);
  if (e === void 0) return;
  const t = await crypto.subtle.decrypt({
    name: "AES-GCM",
    iv: e.iv,
    additionalData: or.encode(l)
  }, await ds(), e.body);
  return JSON.parse(new TextDecoder("utf-8", {
    fatal: !0
  }).decode(t));
}

async function qd(l, e) {
  const t = crypto.getRandomValues(new Uint8Array(12)),
    r = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv: t,
      additionalData: or.encode(l)
    }, await ds(), or.encode(JSON.stringify(e)));
  await On("persona/" + l, {
    iv: t,
    body: r
  });
}

async function Ws(l) {
  const e = await crypto.subtle.digest("SHA-256", or.encode(l));
  return "intro/" + Array.from(new Uint8Array(e), t => t.toString(16).padStart(2, "0")).join("");
}

async function qs(l, e) {
  const t = crypto.getRandomValues(new Uint8Array(12)),
    r = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv: t,
      additionalData: or.encode(l)
    }, await ds(), or.encode(JSON.stringify(e)));
  return {
    iv: t,
    body: r
  };
}

const cleanupStorage052 = {
  async load(limit) {
    const db = await Fr;
    const entries = await new Promise((resolve, reject) => {
      const tx = db.transaction('sealed'), store = tx.objectStore('sealed');
      const range = IDBKeyRange.bound('cleanup/052/', 'cleanup/052/\uffff');
      const keys = store.getAllKeys(range, limit), values = store.getAll(range, limit);
      tx.oncomplete = () => resolve(keys.result.map((key, index) => [key, values.result[index]]));
      tx.onabort = () => reject(tx.error ?? Error('Private cleanup queue is unavailable.'));
    });
    if (!entries.length) return [];
    const key = await ds(), decoder = new TextDecoder('utf-8', {fatal: true});
    return Promise.all(entries.map(async ([id, sealed]) => JSON.parse(decoder.decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: sealed.iv, additionalData: or.encode(id)}, key, sealed.body)))));
  },
  async exists(keys) {
    const db = await Fr;
    return new Promise((resolve,reject) => {
      const tx=db.transaction('sealed'), store=tx.objectStore('sealed');
      const requests=keys.map(key=>store.getKey('cleanup/052/'+key));
      tx.oncomplete=()=>resolve(requests.map(request=>request.result!==undefined));
      tx.onabort=()=>reject(tx.error ?? Error('Private cleanup lookup failed.'));
    });
  },
  async write(rows, removed, limits = {}) {
    if (!rows.length && !removed.length) return;
    const prefix='cleanup/052/', budgetKey='budget/cleanup/052';
    const maxEntries=limits.maxEntries??4096, maxBytes=limits.maxBytes??4*1024*1024;
    const changes=await Promise.all(rows.map(async row=>{
      const key=prefix+row.queueKey, sealed=await qs(key,row);
      sealed.charge=JSON.stringify({...row,nextAt:Number.MAX_SAFE_INTEGER,attempts:1000000}).length*2+96;
      return {key,sealed};
    }));
    for(const key of removed)changes.push({key:prefix+key});
    const db=await Fr;
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('sealed','readwrite',{durability:'strict'}), store=tx.objectStore('sealed');
      const range=IDBKeyRange.bound(prefix,prefix+'\uffff');
      const budget=store.get(budgetKey), count=store.count(range);
      let failure, migrated=false;
      tx.oncomplete=resolve;tx.onabort=()=>reject(failure??tx.error??Error('Private cleanup queue could not be saved.'));
      // Older envelopes have no saved size. Their encrypted byte length is a
      // conservative estimate until that individual entry is rewritten.
      const charge=value=>Number.isSafeInteger(value?.charge)&&value.charge>0 ? value.charge : 2*(value.body.byteLength+24)+96;
      const apply=usage=>{
        const next={count:usage.count,bytes:usage.bytes}, writes=[];
        let remaining=changes.length;
        for(const change of changes){
          const previous=store.get(change.key);
          previous.onsuccess=()=>{
            const old=previous.result;
            // A delayed failure from another window must never recreate a
            // settled entry; duplicate admission preserves its retry state.
            const admission=change.sealed && limits.admit;
            const write=admission ? !old : !!old;
            if(write){
              writes.push(change);
              next.count+=(change.sealed?1:0)-(old?1:0);
              next.bytes+=(change.sealed?charge(change.sealed):0)-(old?charge(old):0);
            }
            if(--remaining)return;
            if((next.count>maxEntries && next.count>usage.count)||(next.bytes>maxBytes && next.bytes>usage.bytes)){
              failure=Error('Private cleanup queue is full; relay custody is preserved.');tx.abort();return;
            }
            for(const item of writes){
              if(item.sealed)store.put(item.sealed,item.key);
              else store.delete(item.key);
            }
            if(writes.length || migrated)store.put(next,budgetKey);
          };
        }
      };
      count.onsuccess=()=>{
        const saved=budget.result;
        if(saved?.count===count.result && Number.isSafeInteger(saved.bytes) && saved.bytes>=0){apply(saved);return;}
        // One-time migration (also repairs count drift if an older tab wrote).
        // The cursor visits encrypted records one at a time without decryption.
        migrated=true;
        const usage={count:0,bytes:0}, cursor=store.openCursor(range);
        cursor.onsuccess=()=>{
          const row=cursor.result;
          if(!row){apply(usage);return;}
          usage.count++;usage.bytes+=charge(row.value);row.continue();
        };
      };
    });

  }
};

async function Kd(l, e, t, r = Date.now(), s = !1) {
  const o = await qs(l, e),
    i = "binding/" + l,
    n = await qs(i, {
      name: t,
      at: r
    }),
    a = await Fr;
  !s && ut.has(Il(t) ?? "") || (await new Promise((u, h) => {
    const p = a.transaction("sealed", "readwrite"),
      g = p.objectStore("sealed");
    g.put(o, "persona/" + l), g.put(n, "persona/" + i), p.oncomplete = () => u(), p.onabort = () => h(p.error);
  }));
}

async function Lc() {
  const l = await Fr;
  return new Promise((e, t) => {
    const r = l.transaction("sealed").objectStore("sealed").getAllKeys(IDBKeyRange.bound("persona/intro/", "persona/intro/￿"));
    r.onsuccess = () => e(r.result.map(s => String(s).slice(8))), r.onerror = () => t(r.error);
  });
}

function Il(l) {
  if (!l) return;
  const e = /^intro\.settings\.rc10\.(.+)\.(sender|recipient)$/.exec(l);
  if (e) return e[1];
  if (l.startsWith("intro.draft.rc10.")) try {
    const t = JSON.parse(l.slice(17));
    if (Array.isArray(t) && t.length === 3 && typeof t[0] == "string") return t[0];
  } catch {}
}

async function Dc(l, e = !1) {
  const t = new Set();
  for (const n of ["sender", "recipient"]) t.add(await Ws("intro.settings.rc10." + l + "." + n));
  const r = await Fs(l).catch(() => {});
  for (const n of Object.values(r?.requests ?? {})) n?.id && t.add(await Ws("intro.draft.rc10." + JSON.stringify([l, "recipient", n.id])));
  const s = [];
  let o = !1;
  const i = await Fr;
  e && (o = (await new Promise((a, u) => {
    const h = i.transaction("sealed").objectStore("sealed").getAllKeys();
    h.onsuccess = () => a(h.result), h.onerror = () => u(h.error);
  })).some(a => typeof a == "string" && /^persona\/[^/]+$/.test(a) && a !== "persona/" + l));
  for (const n of await Lc()) {
    if (t.has(n)) continue;
    const a = await Fs("binding/" + n).catch(() => {}),
      u = typeof a?.name == "string" ? Il(a.name) : void 0;
    u === l ? t.add(n) : u ? o = !0 : s.push(n);
  }
  if (e && !o) for (const n of s) t.add(n);
  return await new Promise((n, a) => {
    const u = i.transaction("sealed", "readwrite"),
      h = u.objectStore("sealed");
    h.delete("persona/" + l);
    for (const p of t) h.delete("persona/" + p), h.delete("persona/binding/" + p);
    u.oncomplete = () => n(), u.onabort = () => a(u.error);
  }), e && !o ? 0 : s.length;
}

let Pl = () => "allow",
  ys = () => "";

function zd(l, e) {
  ys = l, Pl = e;
}

function hi(l, e = ys()) {
  return e ? Pl(e, l) : "allow";
}

function Ot(l, e = ys()) {
  return hi(l, e) === "allow";
}

const gs = l => JSON.stringify([l.kind, l.source, l.key, l.token]);

class et extends Error {
  constructor(e) {
    let t;
    e instanceof Error ? t = e.message : typeof e == "string" ? t = e : t = "", super(t), this.name = this.constructor.name;
  }
}

class yt extends et {}

class Xn extends et {}

class Hr extends et {}

class Fc extends et {}

class Wc extends et {}

class qc extends et {}

class Kc extends et {}

class zc extends et {}

class $c extends et {}

class Hc extends et {}

class jn extends et {}

const Gc = {},
  Vc = Jc(globalThis, Gc);

function Jc(l, e) {
  return new Proxy(l, {
    get(t, r, s) {
      return r in e ? e[r] : l[r];
    },
    set(t, r, s) {
      return r in e && delete e[r], l[r] = s, !0;
    },
    deleteProperty(t, r) {
      let s = !1;
      return r in e && (delete e[r], s = !0), r in l && (delete l[r], s = !0), s;
    },
    ownKeys(t) {
      const r = Reflect.ownKeys(l),
        s = Reflect.ownKeys(e),
        o = new Set(s);
      return [...r.filter(i => !o.has(i)), ...s];
    },
    defineProperty(t, r, s) {
      return r in e && delete e[r], Reflect.defineProperty(l, r, s), !0;
    },
    getOwnPropertyDescriptor(t, r) {
      return r in e ? Reflect.getOwnPropertyDescriptor(e, r) : Reflect.getOwnPropertyDescriptor(l, r);
    },
    has(t, r) {
      return r in e || r in l;
    }
  });
}

async function Yc() {
  if (Vc !== void 0 && globalThis.crypto !== void 0) return globalThis.crypto.subtle;
  try {
    const {
      webcrypto: l
    } = await Ec(async () => {
      const {
        webcrypto: e
      } = await import("./browser-external.js");
      return {
        webcrypto: e
      };
    }, [], import.meta.url);
    return l.subtle;
  } catch (l) {
    throw new jn(l);
  }
}

class Un {
  constructor() {
    Object.defineProperty(this, "_api", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    });
  }
  async _setup() {
    this._api === void 0 && (this._api = await Yc());
  }
}

const At = {
    Base: 0,
    Psk: 1,
    Auth: 2,
    AuthPsk: 3
  },
  rr = {
    DhkemP256HkdfSha256: 16,
    DhkemP384HkdfSha384: 17,
    DhkemP521HkdfSha512: 18
  },
  Tl = {
    Aes128Gcm: 1,
    ExportOnly: 65535
  },
  Rn = 8192,
  Qc = 268435456,
  Ks = 32,
  Ne = new Uint8Array(0),
  Xc = new Uint8Array([75, 69, 77, 0, 0]),
  br = l => typeof l == "object" && l !== null && typeof l.privateKey == "object" && typeof l.publicKey == "object";

function nr(l, e) {
  if (e <= 0) throw new Error("i2Osp: too small size");
  if (l >= 256 ** e) throw new Error("i2Osp: too large integer");
  const t = new Uint8Array(e);
  for (let r = 0; r < e && l; r++) t[e - (r + 1)] = l % 256, l = Math.floor(l / 256);
  return t;
}

function tr(...l) {
  let e = 0;
  for (const s of l) e += s.length;
  const t = new Uint8Array(e);
  let r = 0;
  for (const s of l) t.set(s, r), r += s.length;
  return t;
}

function Zc(l) {
  const e = l.replace(/-/g, "+").replace(/_/g, "/"),
    t = atob(e),
    r = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s++) r[s] = t.charCodeAt(s);
  return r;
}

function eh(l, e) {
  if (l.byteLength !== e.byteLength) throw new Error("xor: different length inputs");
  const t = new Uint8Array(l.byteLength);
  for (let r = 0; r < l.byteLength; r++) t[r] = l[r] ^ e[r];
  return t;
}

const zs = new Uint8Array([72, 80, 75, 69, 45, 118, 49]);

function th(l) {
  return new Uint8Array(He(l));
}

function He(l) {
  return l instanceof ArrayBuffer ? l : ArrayBuffer.isView(l) ? new Uint8Array(l.buffer, l.byteOffset, l.byteLength).slice().buffer : new Uint8Array(l).slice().buffer;
}

class rh extends Un {
  constructor(e) {
    super(), Object.defineProperty(this, "id", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 1
    }), Object.defineProperty(this, "hashSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 0
    }), Object.defineProperty(this, "_suiteId", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: Ne
    }), Object.defineProperty(this, "algHash", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: {
        name: "HMAC",
        hash: "SHA-256",
        length: 256
      }
    }), Object.defineProperty(this, "_fallbackExtract", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this._fallbackExtract = e;
  }
  init(e) {
    this._suiteId = e;
  }
  buildLabeledIkm(e, t) {
    return this._checkInit(), tr(zs, this._suiteId, e, t);
  }
  buildLabeledInfo(e, t, r) {
    return this._checkInit(), tr(new Uint8Array([r >> 8, r]), zs, this._suiteId, e, t);
  }
  async extract(e, t) {
    await this._setup();
    const r = e.byteLength === 0 ? new ArrayBuffer(this.hashSize) : He(e),
      s = He(t);
    if (r.byteLength !== this.hashSize && this._fallbackExtract !== void 0) return this._fallbackExtract(new Uint8Array(r), new Uint8Array(s)).buffer;
    const o = await this._api.importKey("raw", r, {
      name: this.algHash.name,
      hash: this.algHash.hash
    }, !1, ["sign"]);
    return await this._api.sign("HMAC", o, s);
  }
  async expand(e, t, r) {
    if (await this._setup(), r > 255 * this.hashSize) throw new Error("Entropy limit reached");
    const s = He(e),
      o = await this._api.importKey("raw", s, this.algHash, !1, ["sign"]),
      i = new Uint8Array(r);
    let n = Ne;
    const a = th(t);
    for (let u = 1, h = 0; h < i.length; u++) {
      const p = new Uint8Array(n.length + a.length + 1);
      p.set(n), p.set(a, n.length), p[p.length - 1] = u, n = new Uint8Array(await this._api.sign("HMAC", o, p));
      const g = n.subarray(0, Math.min(n.length, i.length - h));
      i.set(g, h), h += g.length;
    }
    return i.buffer;
  }
  async extractAndExpand(e, t, r, s) {
    await this._setup();
    const o = He(t),
      i = await this._api.importKey("raw", o, "HKDF", !1, ["deriveBits"]);
    return await this._api.deriveBits({
      name: "HKDF",
      hash: this.algHash.hash,
      salt: He(e),
      info: He(r)
    }, i, s * 8);
  }
  async labeledExtract(e, t, r) {
    return await this.extract(e, this.buildLabeledIkm(t, r));
  }
  async labeledExpand(e, t, r, s) {
    return await this.expand(e, this.buildLabeledInfo(t, r, s), s);
  }
  _checkInit() {
    if (this._suiteId === Ne) throw new Error("Not initialized. Call init()");
  }
}

class Ol extends rh {
  constructor() {
    super(...arguments), Object.defineProperty(this, "id", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 1
    }), Object.defineProperty(this, "hashSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 32
    }), Object.defineProperty(this, "algHash", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: {
        name: "HMAC",
        hash: "SHA-256",
        length: 256
      }
    });
  }
}

const nh = new Uint8Array([101, 97, 101, 95, 112, 114, 107]),
  ih = new Uint8Array([115, 104, 97, 114, 101, 100, 95, 115, 101, 99, 114, 101, 116]);

class oh {
  constructor(e, t, r) {
    Object.defineProperty(this, "id", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "secretSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 0
    }), Object.defineProperty(this, "encSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 0
    }), Object.defineProperty(this, "publicKeySize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 0
    }), Object.defineProperty(this, "privateKeySize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 0
    }), Object.defineProperty(this, "_prim", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_kdf", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this.id = e, this._prim = t, this._kdf = r;
    const s = new Uint8Array(Xc);
    s.set(nr(this.id, 2), 3), this._kdf.init(s);
  }
  async serializePublicKey(e) {
    return await this._prim.serializePublicKey(e);
  }
  async deserializePublicKey(e) {
    return await this._prim.deserializePublicKey(He(e));
  }
  async serializePrivateKey(e) {
    return await this._prim.serializePrivateKey(e);
  }
  async deserializePrivateKey(e) {
    return await this._prim.deserializePrivateKey(He(e));
  }
  async importKey(e, t, r = !0) {
    return await this._prim.importKey(e, t, r);
  }
  async generateKeyPair() {
    return await this._prim.generateKeyPair();
  }
  async deriveKeyPair(e) {
    const t = He(e);
    if (t.byteLength > Rn) throw new yt("Too long ikm");
    return await this._prim.deriveKeyPair(t);
  }
  async encap(e) {
    let t;
    e.ekm === void 0 ? t = await this.generateKeyPair() : br(e.ekm) ? t = e.ekm : t = await this.deriveKeyPair(e.ekm);
    const r = await this._prim.serializePublicKey(t.publicKey),
      s = await this._prim.serializePublicKey(e.recipientPublicKey);
    let o = Ne,
      i = Ne,
      n = Ne;
    try {
      i = new Uint8Array(await this._prim.dh(t.privateKey, e.recipientPublicKey)), o = i;
      let a = Ne;
      if (e.senderKey !== void 0) {
        const p = br(e.senderKey) ? e.senderKey.privateKey : e.senderKey;
        n = new Uint8Array(await this._prim.dh(p, e.recipientPublicKey)), o = tr(i, n), i.fill(0), n.fill(0);
        const g = br(e.senderKey) ? e.senderKey.publicKey : await this._prim.derivePublicKey(e.senderKey);
        a = new Uint8Array(await this._prim.serializePublicKey(g));
      }
      const u = tr(new Uint8Array(r), new Uint8Array(s), a),
        h = await this._generateSharedSecret(o, u);
      return {
        enc: r,
        sharedSecret: h
      };
    } catch (a) {
      throw new Fc(a);
    } finally {
      o.fill(0), i.fill(0), n.fill(0);
    }
  }
  async decap(e) {
    const t = He(e.enc),
      r = await this._prim.deserializePublicKey(t),
      s = br(e.recipientKey) ? e.recipientKey.privateKey : e.recipientKey,
      o = br(e.recipientKey) ? e.recipientKey.publicKey : await this._prim.derivePublicKey(e.recipientKey),
      i = await this._prim.serializePublicKey(o);
    let n = Ne,
      a = Ne,
      u = Ne;
    try {
      a = new Uint8Array(await this._prim.dh(s, r)), n = a;
      let h = Ne;
      e.senderPublicKey !== void 0 && (u = new Uint8Array(await this._prim.dh(s, e.senderPublicKey)), n = tr(a, u), a.fill(0), u.fill(0), h = new Uint8Array(await this._prim.serializePublicKey(e.senderPublicKey)));
      const p = tr(new Uint8Array(t), new Uint8Array(i), h);
      return await this._generateSharedSecret(n, p);
    } catch (h) {
      throw new Wc(h);
    } finally {
      n.fill(0), a.fill(0), u.fill(0);
    }
  }
  async _generateSharedSecret(e, t) {
    const r = this._kdf.buildLabeledIkm(nh, e);
    try {
      const s = this._kdf.buildLabeledInfo(ih, t, this.secretSize);
      return await this._kdf.extractAndExpand(Ne, r, s, this.secretSize);
    } finally {
      r.fill(0);
    }
  }
}

const Gr = ["deriveBits"],
  sh = new Uint8Array([100, 107, 112, 95, 112, 114, 107]),
  ah = new Uint8Array([99, 97, 110, 100, 105, 100, 97, 116, 101]),
  lh = {
    namedCurve: "P-256",
    size: 32,
    bitmask: 255,
    pkcs8AlgId: new Uint8Array([48, 65, 2, 1, 0, 48, 19, 6, 7, 42, 134, 72, 206, 61, 2, 1, 6, 8, 42, 134, 72, 206, 61, 3, 1, 7, 4, 39, 48, 37, 2, 1, 1, 4, 32]),
    n: 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n
  },
  uh = {
    namedCurve: "P-384",
    size: 48,
    bitmask: 255,
    pkcs8AlgId: new Uint8Array([48, 78, 2, 1, 0, 48, 16, 6, 7, 42, 134, 72, 206, 61, 2, 1, 6, 5, 43, 129, 4, 0, 34, 4, 55, 48, 53, 2, 1, 1, 4, 48]),
    n: 0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973n
  },
  ch = {
    namedCurve: "P-521",
    size: 66,
    bitmask: 1,
    pkcs8AlgId: new Uint8Array([48, 96, 2, 1, 0, 48, 16, 6, 7, 42, 134, 72, 206, 61, 2, 1, 6, 5, 43, 129, 4, 0, 35, 4, 73, 48, 71, 2, 1, 1, 4, 66]),
    n: 0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409n
  };

function hh(l, e) {
  const t = new Uint8Array(e);
  let r = l;
  for (let s = e - 1; s >= 0; s--) t[s] = Number(r & 0xffn), r >>= 8n;
  if (r !== 0n) throw new Error("Invalid coordinate length");
  return t;
}

function fh(l, e) {
  for (let t = 0; t < l.length; t++) if (l[t] !== e[t]) return l[t] < e[t];
  return !1;
}

function ph(l) {
  let e = 0;
  for (let t = 0; t < l.length; t++) e |= l[t];
  return e === 0;
}

class dh extends Un {
  constructor(e, t) {
    super(), Object.defineProperty(this, "_hkdf", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_curve", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_alg", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_nPk", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_nSk", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this._hkdf = t, this._curve = e, this._alg = {
      name: "ECDH",
      namedCurve: e.namedCurve
    }, this._nPk = 1 + e.size * 2, this._nSk = e.size;
  }
  async serializePublicKey(e) {
    await this._setup();
    try {
      return await this._api.exportKey("raw", e);
    } catch (t) {
      throw new Xn(t);
    }
  }
  async deserializePublicKey(e) {
    await this._setup();
    try {
      return await this._importRawKey(He(e), !0);
    } catch (t) {
      throw new Hr(t);
    }
  }
  async serializePrivateKey(e) {
    await this._setup();
    try {
      const t = await this._api.exportKey("jwk", e);
      if (!("d" in t)) throw new Error("Not private key");
      return Zc(t.d).buffer;
    } catch (t) {
      throw new Xn(t);
    }
  }
  async deserializePrivateKey(e) {
    await this._setup();
    try {
      return await this._importRawKey(He(e), !1);
    } catch (t) {
      throw new Hr(t);
    }
  }
  async importKey(e, t, r) {
    await this._setup();
    try {
      if (e === "raw") return await this._importRawKey(t, r);
      if (t instanceof ArrayBuffer) throw new Error("Invalid jwk key format");
      return await this._importJWK(t, r);
    } catch (s) {
      throw new Hr(s);
    }
  }
  async generateKeyPair() {
    await this._setup();
    try {
      return await this._api.generateKey(this._alg, !0, Gr);
    } catch (e) {
      throw new jn(e);
    }
  }
  async deriveKeyPair(e) {
    await this._setup();
    try {
      const t = He(e),
        r = await this._hkdf.labeledExtract(Ne, sh, new Uint8Array(t)),
        s = hh(this._curve.n, this._nSk);
      let o;
      for (let i = 0; o === void 0; i++) {
        if (i > 255) throw new Error("Faild to derive a key pair");
        const n = new Uint8Array(await this._hkdf.labeledExpand(r, ah, nr(i, 1), this._nSk));
        n[0] = n[0] & this._curve.bitmask, !ph(n) && fh(n, s) && (o = await this._deserializePkcs8Key(n)), n.fill(0);
      }
      return {
        privateKey: o,
        publicKey: await this.derivePublicKey(o)
      };
    } catch (t) {
      throw new Hc(t);
    }
  }
  async derivePublicKey(e) {
    await this._setup();
    const t = this._api;
    try {
      let r;
      try {
        r = await t.exportKey("jwk", e);
      } catch {
        r = await t.exportKey("jwk", await t.importKey("pkcs8", await t.exportKey("pkcs8", e), this._alg, !0, Gr));
      }
      return delete r.d, delete r.key_ops, await t.importKey("jwk", r, this._alg, !0, []);
    } catch (r) {
      throw new Hr(r);
    }
  }
  async dh(e, t) {
    try {
      return await this._setup(), await this._api.deriveBits({
        name: "ECDH",
        public: t
      }, e, this._nSk * 8);
    } catch (r) {
      throw new Xn(r);
    }
  }
  async _importRawKey(e, t) {
    if (t && e.byteLength !== this._nPk) throw new Error("Invalid public key for the ciphersuite");
    if (!t && e.byteLength !== this._nSk) throw new Error("Invalid private key for the ciphersuite");
    return t ? await this._api.importKey("raw", e, this._alg, !0, []) : await this._deserializePkcs8Key(new Uint8Array(e));
  }
  async _importJWK(e, t) {
    if (typeof e.crv > "u" || e.crv !== this._alg.namedCurve) throw new Error(`Invalid crv: ${e.crv}`);
    if (t) {
      if (typeof e.d < "u") throw new Error("Invalid key: `d` should not be set");
      return await this._api.importKey("jwk", e, this._alg, !0, []);
    }
    if (typeof e.d > "u") throw new Error("Invalid key: `d` not found");
    return await this._api.importKey("jwk", e, this._alg, !0, Gr);
  }
  async _deserializePkcs8Key(e) {
    const t = this._curve.pkcs8AlgId,
      r = new Uint8Array(t.length + e.length);
    r.set(t, 0), r.set(e, t.length);
    try {
      return await this._api.importKey("pkcs8", r, this._alg, !0, Gr);
    } finally {
      r.fill(0);
    }
  }
}

function yh(l) {
  switch (l) {
    case rr.DhkemP256HkdfSha256:
      return lh;
    case rr.DhkemP384HkdfSha384:
      return uh;
    case rr.DhkemP521HkdfSha512:
      return ch;
    default:
      throw new jn(`Unsupported KEM ID for Ec: ${l}`);
  }
}

let gh = class extends dh {
  constructor(e, t) {
    super(yh(e), t);
  }
};

const bh = ["encrypt", "decrypt"];

class mh extends Un {
  constructor(e) {
    super(), Object.defineProperty(this, "_rawKey", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_key", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this._rawKey = e;
  }
  async seal(e, t, r) {
    await this._setupKey();
    const s = {
      name: "AES-GCM",
      iv: e,
      additionalData: r
    };
    return await this._api.encrypt(s, this._key, t);
  }
  async open(e, t, r) {
    await this._setupKey();
    const s = {
      name: "AES-GCM",
      iv: e,
      additionalData: r
    };
    return await this._api.decrypt(s, this._key, t);
  }
  async _setupKey() {
    if (this._key !== void 0) return;
    await this._setup();
    const e = await this._importKey(this._rawKey);
    new Uint8Array(this._rawKey).fill(0), this._key = e;
  }
  async _importKey(e) {
    return await this._api.importKey("raw", e, {
      name: "AES-GCM"
    }, !0, bh);
  }
}

class wh {
  constructor() {
    Object.defineProperty(this, "id", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: Tl.Aes128Gcm
    }), Object.defineProperty(this, "keySize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 16
    }), Object.defineProperty(this, "nonceSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 12
    }), Object.defineProperty(this, "tagSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 16
    });
  }
  createEncryptionContext(e) {
    return new mh(e);
  }
}

function $s() {
  return new Promise((l, e) => {
    e(new jn("Not supported"));
  });
}

const vh = new Uint8Array([115, 101, 99]);

class bs {
  constructor(e, t, r) {
    Object.defineProperty(this, "_api", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "exporterSecret", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_kdf", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this._api = e, this._kdf = t, this.exporterSecret = r;
  }
  async seal(e, t) {
    return await $s();
  }
  async open(e, t) {
    return await $s();
  }
  async export(e, t) {
    if (e.byteLength > Rn) throw new yt("Too long exporter context");
    try {
      return await this._kdf.labeledExpand(this.exporterSecret, vh, new Uint8Array(e), t);
    } catch (r) {
      throw new qc(r);
    }
  }
}

class _h extends bs {}

class Eh extends bs {
  constructor(e, t, r, s) {
    super(e, t, r), Object.defineProperty(this, "enc", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), this.enc = s;
  }
}

class Rl extends bs {
  constructor(e, t, r) {
    if (super(e, t, r.exporterSecret), Object.defineProperty(this, "_aead", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_nK", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_nN", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_nT", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_ctx", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), r.key === void 0 || r.baseNonce === void 0 || r.seq === void 0) throw new Error("Required parameters are missing");
    this._aead = r.aead, this._nK = this._aead.keySize, this._nN = this._aead.nonceSize, this._nT = this._aead.tagSize;
    const s = this._aead.createEncryptionContext(r.key);
    this._ctx = {
      key: s,
      baseNonce: r.baseNonce,
      seq: r.seq
    };
  }
  computeNonce(e) {
    const t = nr(e.seq, e.baseNonce.byteLength);
    return eh(e.baseNonce, t).buffer;
  }
  incrementSeq(e) {
    if (e.seq > Number.MAX_SAFE_INTEGER) throw new $c("Message limit reached");
    e.seq += 1;
  }
}

var Sh = function (l, e, t, r) {
    if (t === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
    if (typeof e == "function" ? l !== e || !r : !e.has(l)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return t === "m" ? r : t === "a" ? r.call(l) : r ? r.value : e.get(l);
  },
  Ah = function (l, e, t, r, s) {
    if (r === "m") throw new TypeError("Private method is not writable");
    if (r === "a" && !s) throw new TypeError("Private accessor was defined without a setter");
    if (typeof e == "function" ? l !== e || !s : !e.has(l)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return r === "a" ? s.call(l, t) : s ? s.value = t : e.set(l, t), t;
  },
  en;

class Cl {
  constructor() {
    en.set(this, Promise.resolve());
  }
  async lock() {
    let e;
    const t = new Promise(s => {
        e = s;
      }),
      r = Sh(this, en, "f");
    return Ah(this, en, t, "f"), await r, e;
  }
}

en = new WeakMap();

var Hs = function (l, e, t, r) {
    if (t === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
    if (typeof e == "function" ? l !== e || !r : !e.has(l)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return t === "m" ? r : t === "a" ? r.call(l) : r ? r.value : e.get(l);
  },
  xh = function (l, e, t, r, s) {
    if (r === "m") throw new TypeError("Private method is not writable");
    if (r === "a" && !s) throw new TypeError("Private accessor was defined without a setter");
    if (typeof e == "function" ? l !== e || !s : !e.has(l)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return r === "a" ? s.call(l, t) : s ? s.value = t : e.set(l, t), t;
  },
  _r;

class kh extends Rl {
  constructor() {
    super(...arguments), _r.set(this, void 0);
  }
  async open(e, t = Ne.buffer) {
    xh(this, _r, Hs(this, _r, "f") ?? new Cl(), "f");
    const r = await Hs(this, _r, "f").lock();
    let s;
    try {
      s = await this._ctx.key.open(this.computeNonce(this._ctx), e, t);
    } catch (o) {
      throw new zc(o);
    } finally {
      r();
    }
    return this.incrementSeq(this._ctx), s;
  }
}

_r = new WeakMap();

var Gs = function (l, e, t, r) {
    if (t === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
    if (typeof e == "function" ? l !== e || !r : !e.has(l)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return t === "m" ? r : t === "a" ? r.call(l) : r ? r.value : e.get(l);
  },
  Ih = function (l, e, t, r, s) {
    if (r === "m") throw new TypeError("Private method is not writable");
    if (r === "a" && !s) throw new TypeError("Private accessor was defined without a setter");
    if (typeof e == "function" ? l !== e || !s : !e.has(l)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return r === "a" ? s.call(l, t) : s ? s.value = t : e.set(l, t), t;
  },
  Er;

class Ph extends Rl {
  constructor(e, t, r, s) {
    super(e, t, r), Object.defineProperty(this, "enc", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Er.set(this, void 0), this.enc = s;
  }
  async seal(e, t = Ne.buffer) {
    Ih(this, Er, Gs(this, Er, "f") ?? new Cl(), "f");
    const r = await Gs(this, Er, "f").lock();
    let s;
    try {
      s = await this._ctx.key.seal(this.computeNonce(this._ctx), e, t);
    } catch (o) {
      throw new Kc(o);
    } finally {
      r();
    }
    return this.incrementSeq(this._ctx), s;
  }
}

Er = new WeakMap();

const Th = new Uint8Array([98, 97, 115, 101, 95, 110, 111, 110, 99, 101]),
  Oh = new Uint8Array([101, 120, 112]),
  Rh = new Uint8Array([105, 110, 102, 111, 95, 104, 97, 115, 104]),
  Ch = new Uint8Array([107, 101, 121]),
  Mh = new Uint8Array([112, 115, 107, 95, 105, 100, 95, 104, 97, 115, 104]),
  Bh = new Uint8Array([115, 101, 99, 114, 101, 116]),
  Nh = new Uint8Array([72, 80, 75, 69, 0, 0, 0, 0, 0, 0]);

class jh extends Un {
  constructor(e) {
    if (super(), Object.defineProperty(this, "_kem", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_kdf", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_aead", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), Object.defineProperty(this, "_suiteId", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0
    }), typeof e.kem == "number") throw new yt("KemId cannot be used");
    if (this._kem = e.kem, typeof e.kdf == "number") throw new yt("KdfId cannot be used");
    if (this._kdf = e.kdf, typeof e.aead == "number") throw new yt("AeadId cannot be used");
    this._aead = e.aead, this._suiteId = new Uint8Array(Nh), this._suiteId.set(nr(this._kem.id, 2), 4), this._suiteId.set(nr(this._kdf.id, 2), 6), this._suiteId.set(nr(this._aead.id, 2), 8), this._kdf.init(this._suiteId);
  }
  get kem() {
    return this._kem;
  }
  get kdf() {
    return this._kdf;
  }
  get aead() {
    return this._aead;
  }
  async createSenderContext(e) {
    this._validateInputLength(e), await this._setup();
    const t = await this._kem.encap(e);
    let r;
    return e.psk !== void 0 ? r = e.senderKey !== void 0 ? At.AuthPsk : At.Psk : r = e.senderKey !== void 0 ? At.Auth : At.Base, await this._keyScheduleS(r, t.sharedSecret, t.enc, e);
  }
  async createRecipientContext(e) {
    this._validateInputLength(e), await this._setup();
    const t = await this._kem.decap(e);
    let r;
    return e.psk !== void 0 ? r = e.senderPublicKey !== void 0 ? At.AuthPsk : At.Psk : r = e.senderPublicKey !== void 0 ? At.Auth : At.Base, await this._keyScheduleR(r, t, e);
  }
  async seal(e, t, r = Ne.buffer) {
    const s = await this.createSenderContext(e);
    return {
      ct: await s.seal(t, r),
      enc: s.enc
    };
  }
  async open(e, t, r = Ne.buffer) {
    return await (await this.createRecipientContext(e)).open(t, r);
  }
  async _keySchedule(e, t, r) {
    const s = r.psk === void 0 ? Ne : new Uint8Array(r.psk.id),
      o = await this._kdf.labeledExtract(Ne.buffer, Mh, s),
      i = r.info === void 0 ? Ne : new Uint8Array(r.info),
      n = await this._kdf.labeledExtract(Ne.buffer, Rh, i),
      a = new Uint8Array(1 + o.byteLength + n.byteLength);
    a.set(new Uint8Array([e]), 0), a.set(new Uint8Array(o), 1), a.set(new Uint8Array(n), 1 + o.byteLength);
    const u = r.psk === void 0 ? Ne : new Uint8Array(r.psk.key),
      h = this._kdf.buildLabeledIkm(Bh, u).buffer,
      p = this._kdf.buildLabeledInfo(Oh, a, this._kdf.hashSize).buffer,
      g = await this._kdf.extractAndExpand(t, h, p, this._kdf.hashSize);
    if (this._aead.id === Tl.ExportOnly) return {
      aead: this._aead,
      exporterSecret: g
    };
    const m = this._kdf.buildLabeledInfo(Ch, a, this._aead.keySize).buffer,
      d = await this._kdf.extractAndExpand(t, h, m, this._aead.keySize),
      w = this._kdf.buildLabeledInfo(Th, a, this._aead.nonceSize).buffer,
      _ = await this._kdf.extractAndExpand(t, h, w, this._aead.nonceSize);
    return {
      aead: this._aead,
      exporterSecret: g,
      key: d,
      baseNonce: new Uint8Array(_),
      seq: 0
    };
  }
  async _keyScheduleS(e, t, r, s) {
    const o = await this._keySchedule(e, t, s);
    return o.key === void 0 ? new Eh(this._api, this._kdf, o.exporterSecret, r) : new Ph(this._api, this._kdf, o, r);
  }
  async _keyScheduleR(e, t, r) {
    const s = await this._keySchedule(e, t, r);
    return s.key === void 0 ? new _h(this._api, this._kdf, s.exporterSecret) : new kh(this._api, this._kdf, s);
  }
  _validateInputLength(e) {
    if (e.info !== void 0 && e.info.byteLength > Qc) throw new yt("Too long info");
    if (e.psk !== void 0) {
      if (e.psk.key.byteLength < Ks) throw new yt(`PSK must have at least ${Ks} bytes`);
      if (e.psk.key.byteLength > Rn) throw new yt("Too long psk.key");
      if (e.psk.id.byteLength > Rn) throw new yt("Too long psk.id");
    }
  }
}

class Uh extends oh {
  constructor() {
    const e = new Ol(),
      t = new gh(rr.DhkemP256HkdfSha256, e);
    super(rr.DhkemP256HkdfSha256, t, e), Object.defineProperty(this, "id", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: rr.DhkemP256HkdfSha256
    }), Object.defineProperty(this, "secretSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 32
    }), Object.defineProperty(this, "encSize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 65
    }), Object.defineProperty(this, "publicKeySize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 65
    }), Object.defineProperty(this, "privateKeySize", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: 32
    });
  }
}

class Lh extends jh {}

class Dh extends Uh {}

class Fh extends Ol {}

var ms = Object.defineProperty,
  Wh = Object.getOwnPropertyDescriptor,
  qh = Object.getOwnPropertyNames,
  Kh = Object.prototype.hasOwnProperty,
  Ve = (l, e) => () => (l && (e = l(l = 0)), e),
  be = (l, e) => () => (e || l((e = {
    exports: {}
  }).exports, e), e.exports),
  lr = (l, e) => {
    for (var t in e) ms(l, t, {
      get: e[t],
      enumerable: !0
    });
  },
  zh = (l, e, t, r) => {
    if (e && typeof e == "object" || typeof e == "function") for (let s of qh(e)) !Kh.call(l, s) && s !== t && ms(l, s, {
      get: () => e[s],
      enumerable: !(r = Wh(e, s)) || r.enumerable
    });
    return l;
  },
  Re = l => zh(ms({}, "__esModule", {
    value: !0
  }), l),
  he = Ve(() => {}),
  Ce = {};

lr(Ce, {
  _debugEnd: () => $i,
  _debugProcess: () => zi,
  _events: () => so,
  _eventsCount: () => ao,
  _exiting: () => Oi,
  _fatalExceptions: () => Wi,
  _getActiveHandles: () => Dl,
  _getActiveRequests: () => Ll,
  _kill: () => Mi,
  _linkedBinding: () => jl,
  _maxListeners: () => oo,
  _preload_modules: () => no,
  _rawDebug: () => Ii,
  _startProfilerIdleNotifier: () => Hi,
  _stopProfilerIdleNotifier: () => Gi,
  _tickCallback: () => Ki,
  abort: () => Qi,
  addListener: () => lo,
  allowedNodeEnvironmentFlags: () => Di,
  arch: () => pi,
  argv: () => gi,
  argv0: () => ro,
  assert: () => Fl,
  binding: () => _i,
  browser: () => ki,
  chdir: () => Ai,
  config: () => Ri,
  cpuUsage: () => Sr,
  cwd: () => Si,
  debugPort: () => to,
  default: () => vs,
  dlopen: () => Ul,
  domain: () => Ti,
  emit: () => po,
  emitWarning: () => vi,
  env: () => yi,
  execArgv: () => bi,
  execPath: () => eo,
  exit: () => Ui,
  features: () => Fi,
  hasUncaughtExceptionCaptureCallback: () => Wl,
  hrtime: () => tn,
  kill: () => ji,
  listeners: () => Kl,
  memoryUsage: () => Ni,
  moduleLoadList: () => Pi,
  nextTick: () => Bl,
  off: () => co,
  on: () => pt,
  once: () => uo,
  openStdin: () => Li,
  pid: () => Xi,
  platform: () => di,
  ppid: () => Zi,
  prependListener: () => yo,
  prependOnceListener: () => go,
  reallyExit: () => Ci,
  release: () => xi,
  removeAllListeners: () => fo,
  removeListener: () => ho,
  resourceUsage: () => Bi,
  setSourceMapsEnabled: () => io,
  setUncaughtExceptionCaptureCallback: () => qi,
  stderr: () => Ji,
  stdin: () => Yi,
  stdout: () => Vi,
  title: () => fi,
  umask: () => Ei,
  uptime: () => ql,
  version: () => mi,
  versions: () => wi
});

function ws(l) {
  throw new Error("Node.js process " + l + " is not supported by JSPM core outside of Node.js");
}

function $h() {
  !Dt || !jt || (Dt = !1, jt.length ? ct = jt.concat(ct) : Or = -1, ct.length && Ml());
}

function Ml() {
  if (!Dt) {
    var l = setTimeout($h, 0);
    Dt = !0;
    for (var e = ct.length; e;) {
      for (jt = ct, ct = []; ++Or < e;) jt && jt[Or].run();
      Or = -1, e = ct.length;
    }
    jt = null, Dt = !1, clearTimeout(l);
  }
}

function Bl(l) {
  var e = new Array(arguments.length - 1);
  if (arguments.length > 1) for (var t = 1; t < arguments.length; t++) e[t - 1] = arguments[t];
  ct.push(new Nl(l, e)), ct.length === 1 && !Dt && setTimeout(Ml, 0);
}

function Nl(l, e) {
  this.fun = l, this.array = e;
}

function We() {}

function jl(l) {
  ws("_linkedBinding");
}

function Ul(l) {
  ws("dlopen");
}

function Ll() {
  return [];
}

function Dl() {
  return [];
}

function Fl(l, e) {
  if (!l) throw new Error(e || "assertion error");
}

function Wl() {
  return !1;
}

function ql() {
  return gt.now() / 1e3;
}

function tn(l) {
  var e = Math.floor((Date.now() - gt.now()) * .001),
    t = gt.now() * .001,
    r = Math.floor(t) + e,
    s = Math.floor(t % 1 * 1e9);
  return l && (r = r - l[0], s = s - l[1], s < 0 && (r--, s += rn)), [r, s];
}

function pt() {
  return vs;
}

function Kl(l) {
  return [];
}

var ct,
  Dt,
  jt,
  Or,
  fi,
  pi,
  di,
  yi,
  gi,
  bi,
  mi,
  wi,
  vi,
  _i,
  Ei,
  Si,
  Ai,
  xi,
  ki,
  Ii,
  Pi,
  Ti,
  Oi,
  Ri,
  Ci,
  Mi,
  Sr,
  Bi,
  Ni,
  ji,
  Ui,
  Li,
  Di,
  Fi,
  Wi,
  qi,
  Ki,
  zi,
  $i,
  Hi,
  Gi,
  Vi,
  Ji,
  Yi,
  Qi,
  Xi,
  Zi,
  eo,
  to,
  ro,
  no,
  io,
  gt,
  Zn,
  rn,
  oo,
  so,
  ao,
  lo,
  uo,
  co,
  ho,
  fo,
  po,
  yo,
  go,
  vs,
  Hh = Ve(() => {
    he(), pe(), fe(), ct = [], Dt = !1, Or = -1, Nl.prototype.run = function () {
      this.fun.apply(null, this.array);
    }, fi = "browser", pi = "x64", di = "browser", yi = {
      PATH: "/usr/bin",
      LANG: typeof navigator < "u" ? navigator.language + ".UTF-8" : void 0,
      PWD: "/",
      HOME: "/home",
      TMP: "/tmp"
    }, gi = ["/usr/bin/node"], bi = [], mi = "v16.8.0", wi = {}, vi = function (l, e) {
      console.warn((e ? e + ": " : "") + l);
    }, _i = function (l) {
      ws("binding");
    }, Ei = function (l) {
      return 0;
    }, Si = function () {
      return "/";
    }, Ai = function (l) {}, xi = {
      name: "node",
      sourceUrl: "",
      headersUrl: "",
      libUrl: ""
    }, ki = !0, Ii = We, Pi = [], Ti = {}, Oi = !1, Ri = {}, Ci = We, Mi = We, Sr = function () {
      return {};
    }, Bi = Sr, Ni = Sr, ji = We, Ui = We, Li = We, Di = {}, Fi = {
      inspector: !1,
      debug: !1,
      uv: !1,
      ipv6: !1,
      tls_alpn: !1,
      tls_sni: !1,
      tls_ocsp: !1,
      tls: !1,
      cached_builtins: !0
    }, Wi = We, qi = We, Ki = We, zi = We, $i = We, Hi = We, Gi = We, Vi = void 0, Ji = void 0, Yi = void 0, Qi = We, Xi = 2, Zi = 1, eo = "/bin/usr/node", to = 9229, ro = "node", no = [], io = We, gt = {
      now: typeof performance < "u" ? performance.now.bind(performance) : void 0,
      timing: typeof performance < "u" ? performance.timing : void 0
    }, gt.now === void 0 && (Zn = Date.now(), gt.timing && gt.timing.navigationStart && (Zn = gt.timing.navigationStart), gt.now = () => Date.now() - Zn), rn = 1e9, tn.bigint = function (l) {
      var e = tn(l);
      return typeof BigInt > "u" ? e[0] * rn + e[1] : BigInt(e[0] * rn) + BigInt(e[1]);
    }, oo = 10, so = {}, ao = 0, lo = pt, uo = pt, co = pt, ho = pt, fo = pt, po = We, yo = pt, go = pt, vs = {
      version: mi,
      versions: wi,
      arch: pi,
      platform: di,
      browser: ki,
      release: xi,
      _rawDebug: Ii,
      moduleLoadList: Pi,
      binding: _i,
      _linkedBinding: jl,
      _events: so,
      _eventsCount: ao,
      _maxListeners: oo,
      on: pt,
      addListener: lo,
      once: uo,
      off: co,
      removeListener: ho,
      removeAllListeners: fo,
      emit: po,
      prependListener: yo,
      prependOnceListener: go,
      listeners: Kl,
      domain: Ti,
      _exiting: Oi,
      config: Ri,
      dlopen: Ul,
      uptime: ql,
      _getActiveRequests: Ll,
      _getActiveHandles: Dl,
      reallyExit: Ci,
      _kill: Mi,
      cpuUsage: Sr,
      resourceUsage: Bi,
      memoryUsage: Ni,
      kill: ji,
      exit: Ui,
      openStdin: Li,
      allowedNodeEnvironmentFlags: Di,
      assert: Fl,
      features: Fi,
      _fatalExceptions: Wi,
      setUncaughtExceptionCaptureCallback: qi,
      hasUncaughtExceptionCaptureCallback: Wl,
      emitWarning: vi,
      nextTick: Bl,
      _tickCallback: Ki,
      _debugProcess: zi,
      _debugEnd: $i,
      _startProfilerIdleNotifier: Hi,
      _stopProfilerIdleNotifier: Gi,
      stdout: Vi,
      stdin: Yi,
      stderr: Ji,
      abort: Qi,
      umask: Ei,
      chdir: Ai,
      cwd: Si,
      env: yi,
      title: fi,
      argv: gi,
      execArgv: bi,
      pid: Xi,
      ppid: Zi,
      execPath: eo,
      debugPort: to,
      hrtime: tn,
      argv0: ro,
      _preload_modules: no,
      setSourceMapsEnabled: io
    };
  }),
  fe = Ve(() => {
    Hh();
  });

function Gh() {
  if (bo) return Qt;
  bo = !0, Qt.byteLength = n, Qt.toByteArray = u, Qt.fromByteArray = g;
  for (var l = [], e = [], t = typeof Uint8Array < "u" ? Uint8Array : Array, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, o = r.length; s < o; ++s) l[s] = r[s], e[r.charCodeAt(s)] = s;
  e[45] = 62, e[95] = 63;
  function i(m) {
    var d = m.length;
    if (d % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var w = m.indexOf("=");
    w === -1 && (w = d);
    var _ = w === d ? 0 : 4 - w % 4;
    return [w, _];
  }
  function n(m) {
    var d = i(m),
      w = d[0],
      _ = d[1];
    return (w + _) * 3 / 4 - _;
  }
  function a(m, d, w) {
    return (d + w) * 3 / 4 - w;
  }
  function u(m) {
    var d,
      w = i(m),
      _ = w[0],
      A = w[1],
      v = new t(a(m, _, A)),
      S = 0,
      k = A > 0 ? _ - 4 : _,
      E;
    for (E = 0; E < k; E += 4) d = e[m.charCodeAt(E)] << 18 | e[m.charCodeAt(E + 1)] << 12 | e[m.charCodeAt(E + 2)] << 6 | e[m.charCodeAt(E + 3)], v[S++] = d >> 16 & 255, v[S++] = d >> 8 & 255, v[S++] = d & 255;
    return A === 2 && (d = e[m.charCodeAt(E)] << 2 | e[m.charCodeAt(E + 1)] >> 4, v[S++] = d & 255), A === 1 && (d = e[m.charCodeAt(E)] << 10 | e[m.charCodeAt(E + 1)] << 4 | e[m.charCodeAt(E + 2)] >> 2, v[S++] = d >> 8 & 255, v[S++] = d & 255), v;
  }
  function h(m) {
    return l[m >> 18 & 63] + l[m >> 12 & 63] + l[m >> 6 & 63] + l[m & 63];
  }
  function p(m, d, w) {
    for (var _, A = [], v = d; v < w; v += 3) _ = (m[v] << 16 & 16711680) + (m[v + 1] << 8 & 65280) + (m[v + 2] & 255), A.push(h(_));
    return A.join("");
  }
  function g(m) {
    for (var d, w = m.length, _ = w % 3, A = [], v = 16383, S = 0, k = w - _; S < k; S += v) A.push(p(m, S, S + v > k ? k : S + v));
    return _ === 1 ? (d = m[w - 1], A.push(l[d >> 2] + l[d << 4 & 63] + "==")) : _ === 2 && (d = (m[w - 2] << 8) + m[w - 1], A.push(l[d >> 10] + l[d >> 4 & 63] + l[d << 2 & 63] + "=")), A.join("");
  }
  return Qt;
}

function Vh() {
  return mo ? Ar : (mo = !0, Ar.read = function (l, e, t, r, s) {
    var o,
      i,
      n = s * 8 - r - 1,
      a = (1 << n) - 1,
      u = a >> 1,
      h = -7,
      p = t ? s - 1 : 0,
      g = t ? -1 : 1,
      m = l[e + p];
    for (p += g, o = m & (1 << -h) - 1, m >>= -h, h += n; h > 0; o = o * 256 + l[e + p], p += g, h -= 8);
    for (i = o & (1 << -h) - 1, o >>= -h, h += r; h > 0; i = i * 256 + l[e + p], p += g, h -= 8);
    if (o === 0) o = 1 - u;else {
      if (o === a) return i ? NaN : (m ? -1 : 1) * (1 / 0);
      i = i + Math.pow(2, r), o = o - u;
    }
    return (m ? -1 : 1) * i * Math.pow(2, o - r);
  }, Ar.write = function (l, e, t, r, s, o) {
    var i,
      n,
      a,
      u = o * 8 - s - 1,
      h = (1 << u) - 1,
      p = h >> 1,
      g = s === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
      m = r ? 0 : o - 1,
      d = r ? 1 : -1,
      w = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (n = isNaN(e) ? 1 : 0, i = h) : (i = Math.floor(Math.log(e) / Math.LN2), e * (a = Math.pow(2, -i)) < 1 && (i--, a *= 2), i + p >= 1 ? e += g / a : e += g * Math.pow(2, 1 - p), e * a >= 2 && (i++, a /= 2), i + p >= h ? (n = 0, i = h) : i + p >= 1 ? (n = (e * a - 1) * Math.pow(2, s), i = i + p) : (n = e * Math.pow(2, p - 1) * Math.pow(2, s), i = 0)); s >= 8; l[t + m] = n & 255, m += d, n /= 256, s -= 8);
    for (i = i << s | n, u += s; u > 0; l[t + m] = i & 255, m += d, i /= 256, u -= 8);
    l[t + m - d] |= w * 128;
  }, Ar);
}

function Jh() {
  if (wo) return kt;
  wo = !0;
  let l = Gh(),
    e = Vh(),
    t = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  kt.Buffer = i, kt.SlowBuffer = A, kt.INSPECT_MAX_BYTES = 50;
  let r = 2147483647;
  kt.kMaxLength = r, i.TYPED_ARRAY_SUPPORT = s(), !i.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function s() {
    try {
      let b = new Uint8Array(1),
        f = {
          foo: function () {
            return 42;
          }
        };
      return Object.setPrototypeOf(f, Uint8Array.prototype), Object.setPrototypeOf(b, f), b.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(i.prototype, "parent", {
    enumerable: !0,
    get: function () {
      if (i.isBuffer(this)) return this.buffer;
    }
  }), Object.defineProperty(i.prototype, "offset", {
    enumerable: !0,
    get: function () {
      if (i.isBuffer(this)) return this.byteOffset;
    }
  });
  function o(b) {
    if (b > r) throw new RangeError('The value "' + b + '" is invalid for option "size"');
    let f = new Uint8Array(b);
    return Object.setPrototypeOf(f, i.prototype), f;
  }
  function i(b, f, c) {
    if (typeof b == "number") {
      if (typeof f == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return h(b);
    }
    return n(b, f, c);
  }
  i.poolSize = 8192;
  function n(b, f, c) {
    if (typeof b == "string") return p(b, f);
    if (ArrayBuffer.isView(b)) return m(b);
    if (b == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof b);
    if (G(b, ArrayBuffer) || b && G(b.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (G(b, SharedArrayBuffer) || b && G(b.buffer, SharedArrayBuffer))) return d(b, f, c);
    if (typeof b == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    let y = b.valueOf && b.valueOf();
    if (y != null && y !== b) return i.from(y, f, c);
    let P = w(b);
    if (P) return P;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof b[Symbol.toPrimitive] == "function") return i.from(b[Symbol.toPrimitive]("string"), f, c);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof b);
  }
  i.from = function (b, f, c) {
    return n(b, f, c);
  }, Object.setPrototypeOf(i.prototype, Uint8Array.prototype), Object.setPrototypeOf(i, Uint8Array);
  function a(b) {
    if (typeof b != "number") throw new TypeError('"size" argument must be of type number');
    if (b < 0) throw new RangeError('The value "' + b + '" is invalid for option "size"');
  }
  function u(b, f, c) {
    return a(b), b <= 0 ? o(b) : f !== void 0 ? typeof c == "string" ? o(b).fill(f, c) : o(b).fill(f) : o(b);
  }
  i.alloc = function (b, f, c) {
    return u(b, f, c);
  };
  function h(b) {
    return a(b), o(b < 0 ? 0 : _(b) | 0);
  }
  i.allocUnsafe = function (b) {
    return h(b);
  }, i.allocUnsafeSlow = function (b) {
    return h(b);
  };
  function p(b, f) {
    if ((typeof f != "string" || f === "") && (f = "utf8"), !i.isEncoding(f)) throw new TypeError("Unknown encoding: " + f);
    let c = v(b, f) | 0,
      y = o(c),
      P = y.write(b, f);
    return P !== c && (y = y.slice(0, P)), y;
  }
  function g(b) {
    let f = b.length < 0 ? 0 : _(b.length) | 0,
      c = o(f);
    for (let y = 0; y < f; y += 1) c[y] = b[y] & 255;
    return c;
  }
  function m(b) {
    if (G(b, Uint8Array)) {
      let f = new Uint8Array(b);
      return d(f.buffer, f.byteOffset, f.byteLength);
    }
    return g(b);
  }
  function d(b, f, c) {
    if (f < 0 || b.byteLength < f) throw new RangeError('"offset" is outside of buffer bounds');
    if (b.byteLength < f + (c || 0)) throw new RangeError('"length" is outside of buffer bounds');
    let y;
    return f === void 0 && c === void 0 ? y = new Uint8Array(b) : c === void 0 ? y = new Uint8Array(b, f) : y = new Uint8Array(b, f, c), Object.setPrototypeOf(y, i.prototype), y;
  }
  function w(b) {
    if (i.isBuffer(b)) {
      let f = _(b.length) | 0,
        c = o(f);
      return c.length === 0 || b.copy(c, 0, 0, f), c;
    }
    if (b.length !== void 0) return typeof b.length != "number" || ce(b.length) ? o(0) : g(b);
    if (b.type === "Buffer" && Array.isArray(b.data)) return g(b.data);
  }
  function _(b) {
    if (b >= r) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + r.toString(16) + " bytes");
    return b | 0;
  }
  function A(b) {
    return +b != b && (b = 0), i.alloc(+b);
  }
  i.isBuffer = function (b) {
    return b != null && b._isBuffer === !0 && b !== i.prototype;
  }, i.compare = function (b, f) {
    if (G(b, Uint8Array) && (b = i.from(b, b.offset, b.byteLength)), G(f, Uint8Array) && (f = i.from(f, f.offset, f.byteLength)), !i.isBuffer(b) || !i.isBuffer(f)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (b === f) return 0;
    let c = b.length,
      y = f.length;
    for (let P = 0, O = Math.min(c, y); P < O; ++P) if (b[P] !== f[P]) {
      c = b[P], y = f[P];
      break;
    }
    return c < y ? -1 : y < c ? 1 : 0;
  }, i.isEncoding = function (b) {
    switch (String(b).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  }, i.concat = function (b, f) {
    if (!Array.isArray(b)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (b.length === 0) return i.alloc(0);
    let c;
    if (f === void 0) for (f = 0, c = 0; c < b.length; ++c) f += b[c].length;
    let y = i.allocUnsafe(f),
      P = 0;
    for (c = 0; c < b.length; ++c) {
      let O = b[c];
      if (G(O, Uint8Array)) P + O.length > y.length ? (i.isBuffer(O) || (O = i.from(O)), O.copy(y, P)) : Uint8Array.prototype.set.call(y, O, P);else if (i.isBuffer(O)) O.copy(y, P);else throw new TypeError('"list" argument must be an Array of Buffers');
      P += O.length;
    }
    return y;
  };
  function v(b, f) {
    if (i.isBuffer(b)) return b.length;
    if (ArrayBuffer.isView(b) || G(b, ArrayBuffer)) return b.byteLength;
    if (typeof b != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof b);
    let c = b.length,
      y = arguments.length > 2 && arguments[2] === !0;
    if (!y && c === 0) return 0;
    let P = !1;
    for (;;) switch (f) {
      case "ascii":
      case "latin1":
      case "binary":
        return c;
      case "utf8":
      case "utf-8":
        return $(b).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return c * 2;
      case "hex":
        return c >>> 1;
      case "base64":
        return ye(b).length;
      default:
        if (P) return y ? -1 : $(b).length;
        f = ("" + f).toLowerCase(), P = !0;
    }
  }
  i.byteLength = v;
  function S(b, f, c) {
    let y = !1;
    if ((f === void 0 || f < 0) && (f = 0), f > this.length || ((c === void 0 || c > this.length) && (c = this.length), c <= 0) || (c >>>= 0, f >>>= 0, c <= f)) return "";
    for (b || (b = "utf8");;) switch (b) {
      case "hex":
        return J(this, f, c);
      case "utf8":
      case "utf-8":
        return H(this, f, c);
      case "ascii":
        return ue(this, f, c);
      case "latin1":
      case "binary":
        return te(this, f, c);
      case "base64":
        return R(this, f, c);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return oe(this, f, c);
      default:
        if (y) throw new TypeError("Unknown encoding: " + b);
        b = (b + "").toLowerCase(), y = !0;
    }
  }
  i.prototype._isBuffer = !0;
  function k(b, f, c) {
    let y = b[f];
    b[f] = b[c], b[c] = y;
  }
  i.prototype.swap16 = function () {
    let b = this.length;
    if (b % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let f = 0; f < b; f += 2) k(this, f, f + 1);
    return this;
  }, i.prototype.swap32 = function () {
    let b = this.length;
    if (b % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let f = 0; f < b; f += 4) k(this, f, f + 3), k(this, f + 1, f + 2);
    return this;
  }, i.prototype.swap64 = function () {
    let b = this.length;
    if (b % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (let f = 0; f < b; f += 8) k(this, f, f + 7), k(this, f + 1, f + 6), k(this, f + 2, f + 5), k(this, f + 3, f + 4);
    return this;
  }, i.prototype.toString = function () {
    let b = this.length;
    return b === 0 ? "" : arguments.length === 0 ? H(this, 0, b) : S.apply(this, arguments);
  }, i.prototype.toLocaleString = i.prototype.toString, i.prototype.equals = function (b) {
    if (!i.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
    return this === b ? !0 : i.compare(this, b) === 0;
  }, i.prototype.inspect = function () {
    let b = "",
      f = kt.INSPECT_MAX_BYTES;
    return b = this.toString("hex", 0, f).replace(/(.{2})/g, "$1 ").trim(), this.length > f && (b += " ... "), "<Buffer " + b + ">";
  }, t && (i.prototype[t] = i.prototype.inspect), i.prototype.compare = function (b, f, c, y, P) {
    if (G(b, Uint8Array) && (b = i.from(b, b.offset, b.byteLength)), !i.isBuffer(b)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof b);
    if (f === void 0 && (f = 0), c === void 0 && (c = b ? b.length : 0), y === void 0 && (y = 0), P === void 0 && (P = this.length), f < 0 || c > b.length || y < 0 || P > this.length) throw new RangeError("out of range index");
    if (y >= P && f >= c) return 0;
    if (y >= P) return -1;
    if (f >= c) return 1;
    if (f >>>= 0, c >>>= 0, y >>>= 0, P >>>= 0, this === b) return 0;
    let O = P - y,
      F = c - f,
      C = Math.min(O, F),
      Z = this.slice(y, P),
      Ae = b.slice(f, c);
    for (let Se = 0; Se < C; ++Se) if (Z[Se] !== Ae[Se]) {
      O = Z[Se], F = Ae[Se];
      break;
    }
    return O < F ? -1 : F < O ? 1 : 0;
  };
  function E(b, f, c, y, P) {
    if (b.length === 0) return -1;
    if (typeof c == "string" ? (y = c, c = 0) : c > 2147483647 ? c = 2147483647 : c < -2147483648 && (c = -2147483648), c = +c, ce(c) && (c = P ? 0 : b.length - 1), c < 0 && (c = b.length + c), c >= b.length) {
      if (P) return -1;
      c = b.length - 1;
    } else if (c < 0) if (P) c = 0;else return -1;
    if (typeof f == "string" && (f = i.from(f, y)), i.isBuffer(f)) return f.length === 0 ? -1 : I(b, f, c, y, P);
    if (typeof f == "number") return f = f & 255, typeof Uint8Array.prototype.indexOf == "function" ? P ? Uint8Array.prototype.indexOf.call(b, f, c) : Uint8Array.prototype.lastIndexOf.call(b, f, c) : I(b, [f], c, y, P);
    throw new TypeError("val must be string, number or Buffer");
  }
  function I(b, f, c, y, P) {
    let O = 1,
      F = b.length,
      C = f.length;
    if (y !== void 0 && (y = String(y).toLowerCase(), y === "ucs2" || y === "ucs-2" || y === "utf16le" || y === "utf-16le")) {
      if (b.length < 2 || f.length < 2) return -1;
      O = 2, F /= 2, C /= 2, c /= 2;
    }
    function Z(Se, Ie) {
      return O === 1 ? Se[Ie] : Se.readUInt16BE(Ie * O);
    }
    let Ae;
    if (P) {
      let Se = -1;
      for (Ae = c; Ae < F; Ae++) if (Z(b, Ae) === Z(f, Se === -1 ? 0 : Ae - Se)) {
        if (Se === -1 && (Se = Ae), Ae - Se + 1 === C) return Se * O;
      } else Se !== -1 && (Ae -= Ae - Se), Se = -1;
    } else for (c + C > F && (c = F - C), Ae = c; Ae >= 0; Ae--) {
      let Se = !0;
      for (let Ie = 0; Ie < C; Ie++) if (Z(b, Ae + Ie) !== Z(f, Ie)) {
        Se = !1;
        break;
      }
      if (Se) return Ae;
    }
    return -1;
  }
  i.prototype.includes = function (b, f, c) {
    return this.indexOf(b, f, c) !== -1;
  }, i.prototype.indexOf = function (b, f, c) {
    return E(this, b, f, c, !0);
  }, i.prototype.lastIndexOf = function (b, f, c) {
    return E(this, b, f, c, !1);
  };
  function x(b, f, c, y) {
    c = Number(c) || 0;
    let P = b.length - c;
    y ? (y = Number(y), y > P && (y = P)) : y = P;
    let O = f.length;
    y > O / 2 && (y = O / 2);
    let F;
    for (F = 0; F < y; ++F) {
      let C = parseInt(f.substr(F * 2, 2), 16);
      if (ce(C)) return F;
      b[c + F] = C;
    }
    return F;
  }
  function T(b, f, c, y) {
    return we($(f, b.length - c), b, c, y);
  }
  function j(b, f, c, y) {
    return we(ne(f), b, c, y);
  }
  function N(b, f, c, y) {
    return we(ye(f), b, c, y);
  }
  function q(b, f, c, y) {
    return we(de(f, b.length - c), b, c, y);
  }
  i.prototype.write = function (b, f, c, y) {
    if (f === void 0) y = "utf8", c = this.length, f = 0;else if (c === void 0 && typeof f == "string") y = f, c = this.length, f = 0;else if (isFinite(f)) f = f >>> 0, isFinite(c) ? (c = c >>> 0, y === void 0 && (y = "utf8")) : (y = c, c = void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    let P = this.length - f;
    if ((c === void 0 || c > P) && (c = P), b.length > 0 && (c < 0 || f < 0) || f > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    y || (y = "utf8");
    let O = !1;
    for (;;) switch (y) {
      case "hex":
        return x(this, b, f, c);
      case "utf8":
      case "utf-8":
        return T(this, b, f, c);
      case "ascii":
      case "latin1":
      case "binary":
        return j(this, b, f, c);
      case "base64":
        return N(this, b, f, c);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return q(this, b, f, c);
      default:
        if (O) throw new TypeError("Unknown encoding: " + y);
        y = ("" + y).toLowerCase(), O = !0;
    }
  }, i.prototype.toJSON = function () {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function R(b, f, c) {
    return f === 0 && c === b.length ? l.fromByteArray(b) : l.fromByteArray(b.slice(f, c));
  }
  function H(b, f, c) {
    c = Math.min(b.length, c);
    let y = [],
      P = f;
    for (; P < c;) {
      let O = b[P],
        F = null,
        C = O > 239 ? 4 : O > 223 ? 3 : O > 191 ? 2 : 1;
      if (P + C <= c) {
        let Z, Ae, Se, Ie;
        switch (C) {
          case 1:
            O < 128 && (F = O);
            break;
          case 2:
            Z = b[P + 1], (Z & 192) === 128 && (Ie = (O & 31) << 6 | Z & 63, Ie > 127 && (F = Ie));
            break;
          case 3:
            Z = b[P + 1], Ae = b[P + 2], (Z & 192) === 128 && (Ae & 192) === 128 && (Ie = (O & 15) << 12 | (Z & 63) << 6 | Ae & 63, Ie > 2047 && (Ie < 55296 || Ie > 57343) && (F = Ie));
            break;
          case 4:
            Z = b[P + 1], Ae = b[P + 2], Se = b[P + 3], (Z & 192) === 128 && (Ae & 192) === 128 && (Se & 192) === 128 && (Ie = (O & 15) << 18 | (Z & 63) << 12 | (Ae & 63) << 6 | Se & 63, Ie > 65535 && Ie < 1114112 && (F = Ie));
        }
      }
      F === null ? (F = 65533, C = 1) : F > 65535 && (F -= 65536, y.push(F >>> 10 & 1023 | 55296), F = 56320 | F & 1023), y.push(F), P += C;
    }
    return W(y);
  }
  let K = 4096;
  function W(b) {
    let f = b.length;
    if (f <= K) return String.fromCharCode.apply(String, b);
    let c = "",
      y = 0;
    for (; y < f;) c += String.fromCharCode.apply(String, b.slice(y, y += K));
    return c;
  }
  function ue(b, f, c) {
    let y = "";
    c = Math.min(b.length, c);
    for (let P = f; P < c; ++P) y += String.fromCharCode(b[P] & 127);
    return y;
  }
  function te(b, f, c) {
    let y = "";
    c = Math.min(b.length, c);
    for (let P = f; P < c; ++P) y += String.fromCharCode(b[P]);
    return y;
  }
  function J(b, f, c) {
    let y = b.length;
    (!f || f < 0) && (f = 0), (!c || c < 0 || c > y) && (c = y);
    let P = "";
    for (let O = f; O < c; ++O) P += ve[b[O]];
    return P;
  }
  function oe(b, f, c) {
    let y = b.slice(f, c),
      P = "";
    for (let O = 0; O < y.length - 1; O += 2) P += String.fromCharCode(y[O] + y[O + 1] * 256);
    return P;
  }
  i.prototype.slice = function (b, f) {
    let c = this.length;
    b = ~~b, f = f === void 0 ? c : ~~f, b < 0 ? (b += c, b < 0 && (b = 0)) : b > c && (b = c), f < 0 ? (f += c, f < 0 && (f = 0)) : f > c && (f = c), f < b && (f = b);
    let y = this.subarray(b, f);
    return Object.setPrototypeOf(y, i.prototype), y;
  };
  function z(b, f, c) {
    if (b % 1 !== 0 || b < 0) throw new RangeError("offset is not uint");
    if (b + f > c) throw new RangeError("Trying to access beyond buffer length");
  }
  i.prototype.readUintLE = i.prototype.readUIntLE = function (b, f, c) {
    b = b >>> 0, f = f >>> 0, c || z(b, f, this.length);
    let y = this[b],
      P = 1,
      O = 0;
    for (; ++O < f && (P *= 256);) y += this[b + O] * P;
    return y;
  }, i.prototype.readUintBE = i.prototype.readUIntBE = function (b, f, c) {
    b = b >>> 0, f = f >>> 0, c || z(b, f, this.length);
    let y = this[b + --f],
      P = 1;
    for (; f > 0 && (P *= 256);) y += this[b + --f] * P;
    return y;
  }, i.prototype.readUint8 = i.prototype.readUInt8 = function (b, f) {
    return b = b >>> 0, f || z(b, 1, this.length), this[b];
  }, i.prototype.readUint16LE = i.prototype.readUInt16LE = function (b, f) {
    return b = b >>> 0, f || z(b, 2, this.length), this[b] | this[b + 1] << 8;
  }, i.prototype.readUint16BE = i.prototype.readUInt16BE = function (b, f) {
    return b = b >>> 0, f || z(b, 2, this.length), this[b] << 8 | this[b + 1];
  }, i.prototype.readUint32LE = i.prototype.readUInt32LE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), (this[b] | this[b + 1] << 8 | this[b + 2] << 16) + this[b + 3] * 16777216;
  }, i.prototype.readUint32BE = i.prototype.readUInt32BE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), this[b] * 16777216 + (this[b + 1] << 16 | this[b + 2] << 8 | this[b + 3]);
  }, i.prototype.readBigUInt64LE = le(function (b) {
    b = b >>> 0, ee(b, "offset");
    let f = this[b],
      c = this[b + 7];
    (f === void 0 || c === void 0) && ge(b, this.length - 8);
    let y = f + this[++b] * 2 ** 8 + this[++b] * 2 ** 16 + this[++b] * 2 ** 24,
      P = this[++b] + this[++b] * 2 ** 8 + this[++b] * 2 ** 16 + c * 2 ** 24;
    return BigInt(y) + (BigInt(P) << BigInt(32));
  }), i.prototype.readBigUInt64BE = le(function (b) {
    b = b >>> 0, ee(b, "offset");
    let f = this[b],
      c = this[b + 7];
    (f === void 0 || c === void 0) && ge(b, this.length - 8);
    let y = f * 2 ** 24 + this[++b] * 2 ** 16 + this[++b] * 2 ** 8 + this[++b],
      P = this[++b] * 2 ** 24 + this[++b] * 2 ** 16 + this[++b] * 2 ** 8 + c;
    return (BigInt(y) << BigInt(32)) + BigInt(P);
  }), i.prototype.readIntLE = function (b, f, c) {
    b = b >>> 0, f = f >>> 0, c || z(b, f, this.length);
    let y = this[b],
      P = 1,
      O = 0;
    for (; ++O < f && (P *= 256);) y += this[b + O] * P;
    return P *= 128, y >= P && (y -= Math.pow(2, 8 * f)), y;
  }, i.prototype.readIntBE = function (b, f, c) {
    b = b >>> 0, f = f >>> 0, c || z(b, f, this.length);
    let y = f,
      P = 1,
      O = this[b + --y];
    for (; y > 0 && (P *= 256);) O += this[b + --y] * P;
    return P *= 128, O >= P && (O -= Math.pow(2, 8 * f)), O;
  }, i.prototype.readInt8 = function (b, f) {
    return b = b >>> 0, f || z(b, 1, this.length), this[b] & 128 ? (255 - this[b] + 1) * -1 : this[b];
  }, i.prototype.readInt16LE = function (b, f) {
    b = b >>> 0, f || z(b, 2, this.length);
    let c = this[b] | this[b + 1] << 8;
    return c & 32768 ? c | 4294901760 : c;
  }, i.prototype.readInt16BE = function (b, f) {
    b = b >>> 0, f || z(b, 2, this.length);
    let c = this[b + 1] | this[b] << 8;
    return c & 32768 ? c | 4294901760 : c;
  }, i.prototype.readInt32LE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), this[b] | this[b + 1] << 8 | this[b + 2] << 16 | this[b + 3] << 24;
  }, i.prototype.readInt32BE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), this[b] << 24 | this[b + 1] << 16 | this[b + 2] << 8 | this[b + 3];
  }, i.prototype.readBigInt64LE = le(function (b) {
    b = b >>> 0, ee(b, "offset");
    let f = this[b],
      c = this[b + 7];
    (f === void 0 || c === void 0) && ge(b, this.length - 8);
    let y = this[b + 4] + this[b + 5] * 2 ** 8 + this[b + 6] * 2 ** 16 + (c << 24);
    return (BigInt(y) << BigInt(32)) + BigInt(f + this[++b] * 2 ** 8 + this[++b] * 2 ** 16 + this[++b] * 2 ** 24);
  }), i.prototype.readBigInt64BE = le(function (b) {
    b = b >>> 0, ee(b, "offset");
    let f = this[b],
      c = this[b + 7];
    (f === void 0 || c === void 0) && ge(b, this.length - 8);
    let y = (f << 24) + this[++b] * 2 ** 16 + this[++b] * 2 ** 8 + this[++b];
    return (BigInt(y) << BigInt(32)) + BigInt(this[++b] * 2 ** 24 + this[++b] * 2 ** 16 + this[++b] * 2 ** 8 + c);
  }), i.prototype.readFloatLE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), e.read(this, b, !0, 23, 4);
  }, i.prototype.readFloatBE = function (b, f) {
    return b = b >>> 0, f || z(b, 4, this.length), e.read(this, b, !1, 23, 4);
  }, i.prototype.readDoubleLE = function (b, f) {
    return b = b >>> 0, f || z(b, 8, this.length), e.read(this, b, !0, 52, 8);
  }, i.prototype.readDoubleBE = function (b, f) {
    return b = b >>> 0, f || z(b, 8, this.length), e.read(this, b, !1, 52, 8);
  };
  function X(b, f, c, y, P, O) {
    if (!i.isBuffer(b)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (f > P || f < O) throw new RangeError('"value" argument is out of bounds');
    if (c + y > b.length) throw new RangeError("Index out of range");
  }
  i.prototype.writeUintLE = i.prototype.writeUIntLE = function (b, f, c, y) {
    if (b = +b, f = f >>> 0, c = c >>> 0, !y) {
      let F = Math.pow(2, 8 * c) - 1;
      X(this, b, f, c, F, 0);
    }
    let P = 1,
      O = 0;
    for (this[f] = b & 255; ++O < c && (P *= 256);) this[f + O] = b / P & 255;
    return f + c;
  }, i.prototype.writeUintBE = i.prototype.writeUIntBE = function (b, f, c, y) {
    if (b = +b, f = f >>> 0, c = c >>> 0, !y) {
      let F = Math.pow(2, 8 * c) - 1;
      X(this, b, f, c, F, 0);
    }
    let P = c - 1,
      O = 1;
    for (this[f + P] = b & 255; --P >= 0 && (O *= 256);) this[f + P] = b / O & 255;
    return f + c;
  }, i.prototype.writeUint8 = i.prototype.writeUInt8 = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 1, 255, 0), this[f] = b & 255, f + 1;
  }, i.prototype.writeUint16LE = i.prototype.writeUInt16LE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 2, 65535, 0), this[f] = b & 255, this[f + 1] = b >>> 8, f + 2;
  }, i.prototype.writeUint16BE = i.prototype.writeUInt16BE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 2, 65535, 0), this[f] = b >>> 8, this[f + 1] = b & 255, f + 2;
  }, i.prototype.writeUint32LE = i.prototype.writeUInt32LE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 4, 4294967295, 0), this[f + 3] = b >>> 24, this[f + 2] = b >>> 16, this[f + 1] = b >>> 8, this[f] = b & 255, f + 4;
  }, i.prototype.writeUint32BE = i.prototype.writeUInt32BE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 4, 4294967295, 0), this[f] = b >>> 24, this[f + 1] = b >>> 16, this[f + 2] = b >>> 8, this[f + 3] = b & 255, f + 4;
  };
  function B(b, f, c, y, P) {
    Q(f, y, P, b, c, 7);
    let O = Number(f & BigInt(4294967295));
    b[c++] = O, O = O >> 8, b[c++] = O, O = O >> 8, b[c++] = O, O = O >> 8, b[c++] = O;
    let F = Number(f >> BigInt(32) & BigInt(4294967295));
    return b[c++] = F, F = F >> 8, b[c++] = F, F = F >> 8, b[c++] = F, F = F >> 8, b[c++] = F, c;
  }
  function re(b, f, c, y, P) {
    Q(f, y, P, b, c, 7);
    let O = Number(f & BigInt(4294967295));
    b[c + 7] = O, O = O >> 8, b[c + 6] = O, O = O >> 8, b[c + 5] = O, O = O >> 8, b[c + 4] = O;
    let F = Number(f >> BigInt(32) & BigInt(4294967295));
    return b[c + 3] = F, F = F >> 8, b[c + 2] = F, F = F >> 8, b[c + 1] = F, F = F >> 8, b[c] = F, c + 8;
  }
  i.prototype.writeBigUInt64LE = le(function (b, f = 0) {
    return B(this, b, f, BigInt(0), BigInt("0xffffffffffffffff"));
  }), i.prototype.writeBigUInt64BE = le(function (b, f = 0) {
    return re(this, b, f, BigInt(0), BigInt("0xffffffffffffffff"));
  }), i.prototype.writeIntLE = function (b, f, c, y) {
    if (b = +b, f = f >>> 0, !y) {
      let C = Math.pow(2, 8 * c - 1);
      X(this, b, f, c, C - 1, -C);
    }
    let P = 0,
      O = 1,
      F = 0;
    for (this[f] = b & 255; ++P < c && (O *= 256);) b < 0 && F === 0 && this[f + P - 1] !== 0 && (F = 1), this[f + P] = (b / O >> 0) - F & 255;
    return f + c;
  }, i.prototype.writeIntBE = function (b, f, c, y) {
    if (b = +b, f = f >>> 0, !y) {
      let C = Math.pow(2, 8 * c - 1);
      X(this, b, f, c, C - 1, -C);
    }
    let P = c - 1,
      O = 1,
      F = 0;
    for (this[f + P] = b & 255; --P >= 0 && (O *= 256);) b < 0 && F === 0 && this[f + P + 1] !== 0 && (F = 1), this[f + P] = (b / O >> 0) - F & 255;
    return f + c;
  }, i.prototype.writeInt8 = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 1, 127, -128), b < 0 && (b = 255 + b + 1), this[f] = b & 255, f + 1;
  }, i.prototype.writeInt16LE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 2, 32767, -32768), this[f] = b & 255, this[f + 1] = b >>> 8, f + 2;
  }, i.prototype.writeInt16BE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 2, 32767, -32768), this[f] = b >>> 8, this[f + 1] = b & 255, f + 2;
  }, i.prototype.writeInt32LE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 4, 2147483647, -2147483648), this[f] = b & 255, this[f + 1] = b >>> 8, this[f + 2] = b >>> 16, this[f + 3] = b >>> 24, f + 4;
  }, i.prototype.writeInt32BE = function (b, f, c) {
    return b = +b, f = f >>> 0, c || X(this, b, f, 4, 2147483647, -2147483648), b < 0 && (b = 4294967295 + b + 1), this[f] = b >>> 24, this[f + 1] = b >>> 16, this[f + 2] = b >>> 8, this[f + 3] = b & 255, f + 4;
  }, i.prototype.writeBigInt64LE = le(function (b, f = 0) {
    return B(this, b, f, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }), i.prototype.writeBigInt64BE = le(function (b, f = 0) {
    return re(this, b, f, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  function me(b, f, c, y, P, O) {
    if (c + y > b.length) throw new RangeError("Index out of range");
    if (c < 0) throw new RangeError("Index out of range");
  }
  function ie(b, f, c, y, P) {
    return f = +f, c = c >>> 0, P || me(b, f, c, 4), e.write(b, f, c, y, 23, 4), c + 4;
  }
  i.prototype.writeFloatLE = function (b, f, c) {
    return ie(this, b, f, !0, c);
  }, i.prototype.writeFloatBE = function (b, f, c) {
    return ie(this, b, f, !1, c);
  };
  function _e(b, f, c, y, P) {
    return f = +f, c = c >>> 0, P || me(b, f, c, 8), e.write(b, f, c, y, 52, 8), c + 8;
  }
  i.prototype.writeDoubleLE = function (b, f, c) {
    return _e(this, b, f, !0, c);
  }, i.prototype.writeDoubleBE = function (b, f, c) {
    return _e(this, b, f, !1, c);
  }, i.prototype.copy = function (b, f, c, y) {
    if (!i.isBuffer(b)) throw new TypeError("argument should be a Buffer");
    if (c || (c = 0), !y && y !== 0 && (y = this.length), f >= b.length && (f = b.length), f || (f = 0), y > 0 && y < c && (y = c), y === c || b.length === 0 || this.length === 0) return 0;
    if (f < 0) throw new RangeError("targetStart out of bounds");
    if (c < 0 || c >= this.length) throw new RangeError("Index out of range");
    if (y < 0) throw new RangeError("sourceEnd out of bounds");
    y > this.length && (y = this.length), b.length - f < y - c && (y = b.length - f + c);
    let P = y - c;
    return this === b && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(f, c, y) : Uint8Array.prototype.set.call(b, this.subarray(c, y), f), P;
  }, i.prototype.fill = function (b, f, c, y) {
    if (typeof b == "string") {
      if (typeof f == "string" ? (y = f, f = 0, c = this.length) : typeof c == "string" && (y = c, c = this.length), y !== void 0 && typeof y != "string") throw new TypeError("encoding must be a string");
      if (typeof y == "string" && !i.isEncoding(y)) throw new TypeError("Unknown encoding: " + y);
      if (b.length === 1) {
        let O = b.charCodeAt(0);
        (y === "utf8" && O < 128 || y === "latin1") && (b = O);
      }
    } else typeof b == "number" ? b = b & 255 : typeof b == "boolean" && (b = Number(b));
    if (f < 0 || this.length < f || this.length < c) throw new RangeError("Out of range index");
    if (c <= f) return this;
    f = f >>> 0, c = c === void 0 ? this.length : c >>> 0, b || (b = 0);
    let P;
    if (typeof b == "number") for (P = f; P < c; ++P) this[P] = b;else {
      let O = i.isBuffer(b) ? b : i.from(b, y),
        F = O.length;
      if (F === 0) throw new TypeError('The value "' + b + '" is invalid for argument "value"');
      for (P = 0; P < c - f; ++P) this[P + f] = O[P % F];
    }
    return this;
  };
  let Y = {};
  function L(b, f, c) {
    Y[b] = class extends c {
      constructor() {
        super(), Object.defineProperty(this, "message", {
          value: f.apply(this, arguments),
          writable: !0,
          configurable: !0
        }), this.name = `${this.name} [${b}]`, this.stack, delete this.name;
      }
      get code() {
        return b;
      }
      set code(y) {
        Object.defineProperty(this, "code", {
          configurable: !0,
          enumerable: !0,
          value: y,
          writable: !0
        });
      }
      toString() {
        return `${this.name} [${b}]: ${this.message}`;
      }
    };
  }
  L("ERR_BUFFER_OUT_OF_BOUNDS", function (b) {
    return b ? `${b} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
  }, RangeError), L("ERR_INVALID_ARG_TYPE", function (b, f) {
    return `The "${b}" argument must be of type number. Received type ${typeof f}`;
  }, TypeError), L("ERR_OUT_OF_RANGE", function (b, f, c) {
    let y = `The value of "${b}" is out of range.`,
      P = c;
    return Number.isInteger(c) && Math.abs(c) > 2 ** 32 ? P = se(String(c)) : typeof c == "bigint" && (P = String(c), (c > BigInt(2) ** BigInt(32) || c < -(BigInt(2) ** BigInt(32))) && (P = se(P)), P += "n"), y += ` It must be ${f}. Received ${P}`, y;
  }, RangeError);
  function se(b) {
    let f = "",
      c = b.length,
      y = b[0] === "-" ? 1 : 0;
    for (; c >= y + 4; c -= 3) f = `_${b.slice(c - 3, c)}${f}`;
    return `${b.slice(0, c)}${f}`;
  }
  function V(b, f, c) {
    ee(f, "offset"), (b[f] === void 0 || b[f + c] === void 0) && ge(f, b.length - (c + 1));
  }
  function Q(b, f, c, y, P, O) {
    if (b > c || b < f) {
      let F = typeof f == "bigint" ? "n" : "",
        C;
      throw f === 0 || f === BigInt(0) ? C = `>= 0${F} and < 2${F} ** ${(O + 1) * 8}${F}` : C = `>= -(2${F} ** ${(O + 1) * 8 - 1}${F}) and < 2 ** ${(O + 1) * 8 - 1}${F}`, new Y.ERR_OUT_OF_RANGE("value", C, b);
    }
    V(y, P, O);
  }
  function ee(b, f) {
    if (typeof b != "number") throw new Y.ERR_INVALID_ARG_TYPE(f, "number", b);
  }
  function ge(b, f, c) {
    throw Math.floor(b) !== b ? (ee(b, c), new Y.ERR_OUT_OF_RANGE("offset", "an integer", b)) : f < 0 ? new Y.ERR_BUFFER_OUT_OF_BOUNDS() : new Y.ERR_OUT_OF_RANGE("offset", `>= 0 and <= ${f}`, b);
  }
  let ae = /[^+/0-9A-Za-z-_]/g;
  function U(b) {
    if (b = b.split("=")[0], b = b.trim().replace(ae, ""), b.length < 2) return "";
    for (; b.length % 4 !== 0;) b = b + "=";
    return b;
  }
  function $(b, f) {
    f = f || 1 / 0;
    let c,
      y = b.length,
      P = null,
      O = [];
    for (let F = 0; F < y; ++F) {
      if (c = b.charCodeAt(F), c > 55295 && c < 57344) {
        if (!P) {
          if (c > 56319) {
            (f -= 3) > -1 && O.push(239, 191, 189);
            continue;
          } else if (F + 1 === y) {
            (f -= 3) > -1 && O.push(239, 191, 189);
            continue;
          }
          P = c;
          continue;
        }
        if (c < 56320) {
          (f -= 3) > -1 && O.push(239, 191, 189), P = c;
          continue;
        }
        c = (P - 55296 << 10 | c - 56320) + 65536;
      } else P && (f -= 3) > -1 && O.push(239, 191, 189);
      if (P = null, c < 128) {
        if ((f -= 1) < 0) break;
        O.push(c);
      } else if (c < 2048) {
        if ((f -= 2) < 0) break;
        O.push(c >> 6 | 192, c & 63 | 128);
      } else if (c < 65536) {
        if ((f -= 3) < 0) break;
        O.push(c >> 12 | 224, c >> 6 & 63 | 128, c & 63 | 128);
      } else if (c < 1114112) {
        if ((f -= 4) < 0) break;
        O.push(c >> 18 | 240, c >> 12 & 63 | 128, c >> 6 & 63 | 128, c & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return O;
  }
  function ne(b) {
    let f = [];
    for (let c = 0; c < b.length; ++c) f.push(b.charCodeAt(c) & 255);
    return f;
  }
  function de(b, f) {
    let c,
      y,
      P,
      O = [];
    for (let F = 0; F < b.length && !((f -= 2) < 0); ++F) c = b.charCodeAt(F), y = c >> 8, P = c % 256, O.push(P), O.push(y);
    return O;
  }
  function ye(b) {
    return l.toByteArray(U(b));
  }
  function we(b, f, c, y) {
    let P;
    for (P = 0; P < y && !(P + c >= f.length || P >= b.length); ++P) f[P + c] = b[P];
    return P;
  }
  function G(b, f) {
    return b instanceof f || b != null && b.constructor != null && b.constructor.name != null && b.constructor.name === f.name;
  }
  function ce(b) {
    return b !== b;
  }
  let ve = function () {
    let b = "0123456789abcdef",
      f = new Array(256);
    for (let c = 0; c < 16; ++c) {
      let y = c * 16;
      for (let P = 0; P < 16; ++P) f[y + P] = b[c] + b[P];
    }
    return f;
  }();
  function le(b) {
    return typeof BigInt > "u" ? Te : b;
  }
  function Te() {
    throw new Error("BigInt not supported");
  }
  return kt;
}

var Qt,
  bo,
  Ar,
  mo,
  kt,
  wo,
  Yh = Ve(() => {
    he(), pe(), fe(), Qt = {}, bo = !1, Ar = {}, mo = !1, kt = {}, wo = !1;
  }),
  Le = {};

lr(Le, {
  Buffer: () => Cn,
  INSPECT_MAX_BYTES: () => zl,
  default: () => dt,
  kMaxLength: () => $l
});

var dt,
  Cn,
  zl,
  $l,
  De = Ve(() => {
    he(), pe(), fe(), Yh(), dt = Jh(), dt.Buffer, dt.SlowBuffer, dt.INSPECT_MAX_BYTES, dt.kMaxLength, Cn = dt.Buffer, zl = dt.INSPECT_MAX_BYTES, $l = dt.kMaxLength;
  }),
  pe = Ve(() => {
    De();
  }),
  Be = be((l, e) => {
    he(), pe(), fe();
    var t = class extends Error {
      constructor(r) {
        if (!Array.isArray(r)) throw new TypeError(`Expected input to be an Array, got ${typeof r}`);
        let s = "";
        for (let o = 0; o < r.length; o++) s += `    ${r[o].stack}
`;
        super(s), this.name = "AggregateError", this.errors = r;
      }
    };
    e.exports = {
      AggregateError: t,
      ArrayIsArray(r) {
        return Array.isArray(r);
      },
      ArrayPrototypeIncludes(r, s) {
        return r.includes(s);
      },
      ArrayPrototypeIndexOf(r, s) {
        return r.indexOf(s);
      },
      ArrayPrototypeJoin(r, s) {
        return r.join(s);
      },
      ArrayPrototypeMap(r, s) {
        return r.map(s);
      },
      ArrayPrototypePop(r, s) {
        return r.pop(s);
      },
      ArrayPrototypePush(r, s) {
        return r.push(s);
      },
      ArrayPrototypeSlice(r, s, o) {
        return r.slice(s, o);
      },
      Error,
      FunctionPrototypeCall(r, s, ...o) {
        return r.call(s, ...o);
      },
      FunctionPrototypeSymbolHasInstance(r, s) {
        return Function.prototype[Symbol.hasInstance].call(r, s);
      },
      MathFloor: Math.floor,
      Number,
      NumberIsInteger: Number.isInteger,
      NumberIsNaN: Number.isNaN,
      NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
      NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
      NumberParseInt: Number.parseInt,
      ObjectDefineProperties(r, s) {
        return Object.defineProperties(r, s);
      },
      ObjectDefineProperty(r, s, o) {
        return Object.defineProperty(r, s, o);
      },
      ObjectGetOwnPropertyDescriptor(r, s) {
        return Object.getOwnPropertyDescriptor(r, s);
      },
      ObjectKeys(r) {
        return Object.keys(r);
      },
      ObjectSetPrototypeOf(r, s) {
        return Object.setPrototypeOf(r, s);
      },
      Promise,
      PromisePrototypeCatch(r, s) {
        return r.catch(s);
      },
      PromisePrototypeThen(r, s, o) {
        return r.then(s, o);
      },
      PromiseReject(r) {
        return Promise.reject(r);
      },
      PromiseResolve(r) {
        return Promise.resolve(r);
      },
      ReflectApply: Reflect.apply,
      RegExpPrototypeTest(r, s) {
        return r.test(s);
      },
      SafeSet: Set,
      String,
      StringPrototypeSlice(r, s, o) {
        return r.slice(s, o);
      },
      StringPrototypeToLowerCase(r) {
        return r.toLowerCase();
      },
      StringPrototypeToUpperCase(r) {
        return r.toUpperCase();
      },
      StringPrototypeTrim(r) {
        return r.trim();
      },
      Symbol,
      SymbolFor: Symbol.for,
      SymbolAsyncIterator: Symbol.asyncIterator,
      SymbolHasInstance: Symbol.hasInstance,
      SymbolIterator: Symbol.iterator,
      SymbolDispose: Symbol.dispose || Symbol("Symbol.dispose"),
      SymbolAsyncDispose: Symbol.asyncDispose || Symbol("Symbol.asyncDispose"),
      TypedArrayPrototypeSet(r, s, o) {
        return r.set(s, o);
      },
      Boolean,
      Uint8Array
    };
  }),
  Hl = be((l, e) => {
    he(), pe(), fe(), e.exports = {
      format(t, ...r) {
        return t.replace(/%([sdifj])/g, function (...[s, o]) {
          let i = r.shift();
          return o === "f" ? i.toFixed(6) : o === "j" ? JSON.stringify(i) : o === "s" && typeof i == "object" ? `${i.constructor !== Object ? i.constructor.name : ""} {}`.trim() : i.toString();
        });
      },
      inspect(t) {
        switch (typeof t) {
          case "string":
            if (t.includes("'")) if (t.includes('"')) {
              if (!t.includes("`") && !t.includes("${")) return `\`${t}\``;
            } else return `"${t}"`;
            return `'${t}'`;
          case "number":
            return isNaN(t) ? "NaN" : Object.is(t, -0) ? String(t) : t;
          case "bigint":
            return `${String(t)}n`;
          case "boolean":
          case "undefined":
            return String(t);
          case "object":
            return "{}";
        }
      }
    };
  }),
  $e = be((l, e) => {
    he(), pe(), fe();
    var {
        format: t,
        inspect: r
      } = Hl(),
      {
        AggregateError: s
      } = Be(),
      o = globalThis.AggregateError || s,
      i = Symbol("kIsNodeError"),
      n = ["string", "function", "number", "object", "Function", "Object", "boolean", "bigint", "symbol"],
      a = /^([A-Z][a-z0-9]*)+$/,
      u = "__node_internal_",
      h = {};
    function p(v, S) {
      if (!v) throw new h.ERR_INTERNAL_ASSERTION(S);
    }
    function g(v) {
      let S = "",
        k = v.length,
        E = v[0] === "-" ? 1 : 0;
      for (; k >= E + 4; k -= 3) S = `_${v.slice(k - 3, k)}${S}`;
      return `${v.slice(0, k)}${S}`;
    }
    function m(v, S, k) {
      if (typeof S == "function") return p(S.length <= k.length, `Code: ${v}; The provided arguments length (${k.length}) does not match the required ones (${S.length}).`), S(...k);
      let E = (S.match(/%[dfijoOs]/g) || []).length;
      return p(E === k.length, `Code: ${v}; The provided arguments length (${k.length}) does not match the required ones (${E}).`), k.length === 0 ? S : t(S, ...k);
    }
    function d(v, S, k) {
      k || (k = Error);
      class E extends k {
        constructor(...x) {
          super(m(v, S, x));
        }
        toString() {
          return `${this.name} [${v}]: ${this.message}`;
        }
      }
      Object.defineProperties(E.prototype, {
        name: {
          value: k.name,
          writable: !0,
          enumerable: !1,
          configurable: !0
        },
        toString: {
          value() {
            return `${this.name} [${v}]: ${this.message}`;
          },
          writable: !0,
          enumerable: !1,
          configurable: !0
        }
      }), E.prototype.code = v, E.prototype[i] = !0, h[v] = E;
    }
    function w(v) {
      let S = u + v.name;
      return Object.defineProperty(v, "name", {
        value: S
      }), v;
    }
    function _(v, S) {
      if (v && S && v !== S) {
        if (Array.isArray(S.errors)) return S.errors.push(v), S;
        let k = new o([S, v], S.message);
        return k.code = S.code, k;
      }
      return v || S;
    }
    var A = class extends Error {
      constructor(v = "The operation was aborted", S = void 0) {
        if (S !== void 0 && typeof S != "object") throw new h.ERR_INVALID_ARG_TYPE("options", "Object", S);
        super(v, S), this.code = "ABORT_ERR", this.name = "AbortError";
      }
    };
    d("ERR_ASSERTION", "%s", Error), d("ERR_INVALID_ARG_TYPE", (v, S, k) => {
      p(typeof v == "string", "'name' must be a string"), Array.isArray(S) || (S = [S]);
      let E = "The ";
      v.endsWith(" argument") ? E += `${v} ` : E += `"${v}" ${v.includes(".") ? "property" : "argument"} `, E += "must be ";
      let I = [],
        x = [],
        T = [];
      for (let N of S) p(typeof N == "string", "All expected entries have to be of type string"), n.includes(N) ? I.push(N.toLowerCase()) : a.test(N) ? x.push(N) : (p(N !== "object", 'The value "object" should be written as "Object"'), T.push(N));
      if (x.length > 0) {
        let N = I.indexOf("object");
        N !== -1 && (I.splice(I, N, 1), x.push("Object"));
      }
      if (I.length > 0) {
        switch (I.length) {
          case 1:
            E += `of type ${I[0]}`;
            break;
          case 2:
            E += `one of type ${I[0]} or ${I[1]}`;
            break;
          default:
            {
              let N = I.pop();
              E += `one of type ${I.join(", ")}, or ${N}`;
            }
        }
        (x.length > 0 || T.length > 0) && (E += " or ");
      }
      if (x.length > 0) {
        switch (x.length) {
          case 1:
            E += `an instance of ${x[0]}`;
            break;
          case 2:
            E += `an instance of ${x[0]} or ${x[1]}`;
            break;
          default:
            {
              let N = x.pop();
              E += `an instance of ${x.join(", ")}, or ${N}`;
            }
        }
        T.length > 0 && (E += " or ");
      }
      switch (T.length) {
        case 0:
          break;
        case 1:
          T[0].toLowerCase() !== T[0] && (E += "an "), E += `${T[0]}`;
          break;
        case 2:
          E += `one of ${T[0]} or ${T[1]}`;
          break;
        default:
          {
            let N = T.pop();
            E += `one of ${T.join(", ")}, or ${N}`;
          }
      }
      if (k == null) E += `. Received ${k}`;else if (typeof k == "function" && k.name) E += `. Received function ${k.name}`;else if (typeof k == "object") {
        var j;
        if ((j = k.constructor) !== null && j !== void 0 && j.name) E += `. Received an instance of ${k.constructor.name}`;else {
          let N = r(k, {
            depth: -1
          });
          E += `. Received ${N}`;
        }
      } else {
        let N = r(k, {
          colors: !1
        });
        N.length > 25 && (N = `${N.slice(0, 25)}...`), E += `. Received type ${typeof k} (${N})`;
      }
      return E;
    }, TypeError), d("ERR_INVALID_ARG_VALUE", (v, S, k = "is invalid") => {
      let E = r(S);
      return E.length > 128 && (E = E.slice(0, 128) + "..."), `The ${v.includes(".") ? "property" : "argument"} '${v}' ${k}. Received ${E}`;
    }, TypeError), d("ERR_INVALID_RETURN_VALUE", (v, S, k) => {
      var E;
      let I = k != null && (E = k.constructor) !== null && E !== void 0 && E.name ? `instance of ${k.constructor.name}` : `type ${typeof k}`;
      return `Expected ${v} to be returned from the "${S}" function but got ${I}.`;
    }, TypeError), d("ERR_MISSING_ARGS", (...v) => {
      p(v.length > 0, "At least one arg needs to be specified");
      let S,
        k = v.length;
      switch (v = (Array.isArray(v) ? v : [v]).map(E => `"${E}"`).join(" or "), k) {
        case 1:
          S += `The ${v[0]} argument`;
          break;
        case 2:
          S += `The ${v[0]} and ${v[1]} arguments`;
          break;
        default:
          {
            let E = v.pop();
            S += `The ${v.join(", ")}, and ${E} arguments`;
          }
          break;
      }
      return `${S} must be specified`;
    }, TypeError), d("ERR_OUT_OF_RANGE", (v, S, k) => {
      p(S, 'Missing "range" argument');
      let E;
      if (Number.isInteger(k) && Math.abs(k) > 2 ** 32) E = g(String(k));else if (typeof k == "bigint") {
        E = String(k);
        let I = BigInt(2) ** BigInt(32);
        (k > I || k < -I) && (E = g(E)), E += "n";
      } else E = r(k);
      return `The value of "${v}" is out of range. It must be ${S}. Received ${E}`;
    }, RangeError), d("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error), d("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error), d("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error), d("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error), d("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error), d("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), d("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error), d("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error), d("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error), d("ERR_STREAM_WRITE_AFTER_END", "write after end", Error), d("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError), e.exports = {
      AbortError: A,
      aggregateTwoErrors: w(_),
      hideStackFrames: w,
      codes: h
    };
  }),
  Mr = be((l, e) => {
    he(), pe(), fe();
    var {
      AbortController: t,
      AbortSignal: r
    } = typeof self < "u" ? self : typeof window < "u" ? window : void 0;
    e.exports = t, e.exports.AbortSignal = r, e.exports.default = t;
  }),
  Rt = {};

lr(Rt, {
  EventEmitter: () => Gl,
  default: () => Xt,
  defaultMaxListeners: () => Vl,
  init: () => Jl,
  listenerCount: () => Yl,
  on: () => Ql,
  once: () => Xl
});

function Qh() {
  if (vo) return xr;
  vo = !0;
  var l = typeof Reflect == "object" ? Reflect : null,
    e = l && typeof l.apply == "function" ? l.apply : function (k, E, I) {
      return Function.prototype.apply.call(k, E, I);
    },
    t;
  l && typeof l.ownKeys == "function" ? t = l.ownKeys : Object.getOwnPropertySymbols ? t = function (k) {
    return Object.getOwnPropertyNames(k).concat(Object.getOwnPropertySymbols(k));
  } : t = function (k) {
    return Object.getOwnPropertyNames(k);
  };
  function r(k) {
    console && console.warn && console.warn(k);
  }
  var s = Number.isNaN || function (k) {
    return k !== k;
  };
  function o() {
    o.init.call(this);
  }
  xr = o, xr.once = A, o.EventEmitter = o, o.prototype._events = void 0, o.prototype._eventsCount = 0, o.prototype._maxListeners = void 0;
  var i = 10;
  function n(k) {
    if (typeof k != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof k);
  }
  Object.defineProperty(o, "defaultMaxListeners", {
    enumerable: !0,
    get: function () {
      return i;
    },
    set: function (k) {
      if (typeof k != "number" || k < 0 || s(k)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + k + ".");
      i = k;
    }
  }), o.init = function () {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, o.prototype.setMaxListeners = function (k) {
    if (typeof k != "number" || k < 0 || s(k)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + k + ".");
    return this._maxListeners = k, this;
  };
  function a(k) {
    return k._maxListeners === void 0 ? o.defaultMaxListeners : k._maxListeners;
  }
  o.prototype.getMaxListeners = function () {
    return a(this);
  }, o.prototype.emit = function (k) {
    for (var E = [], I = 1; I < arguments.length; I++) E.push(arguments[I]);
    var x = k === "error",
      T = this._events;
    if (T !== void 0) x = x && T.error === void 0;else if (!x) return !1;
    if (x) {
      var j;
      if (E.length > 0 && (j = E[0]), j instanceof Error) throw j;
      var N = new Error("Unhandled error." + (j ? " (" + j.message + ")" : ""));
      throw N.context = j, N;
    }
    var q = T[k];
    if (q === void 0) return !1;
    if (typeof q == "function") e(q, this, E);else for (var R = q.length, H = d(q, R), I = 0; I < R; ++I) e(H[I], this, E);
    return !0;
  };
  function u(k, E, I, x) {
    var T, j, N;
    if (n(I), j = k._events, j === void 0 ? (j = k._events = Object.create(null), k._eventsCount = 0) : (j.newListener !== void 0 && (k.emit("newListener", E, I.listener ? I.listener : I), j = k._events), N = j[E]), N === void 0) N = j[E] = I, ++k._eventsCount;else if (typeof N == "function" ? N = j[E] = x ? [I, N] : [N, I] : x ? N.unshift(I) : N.push(I), T = a(k), T > 0 && N.length > T && !N.warned) {
      N.warned = !0;
      var q = new Error("Possible EventEmitter memory leak detected. " + N.length + " " + String(E) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      q.name = "MaxListenersExceededWarning", q.emitter = k, q.type = E, q.count = N.length, r(q);
    }
    return k;
  }
  o.prototype.addListener = function (k, E) {
    return u(this, k, E, !1);
  }, o.prototype.on = o.prototype.addListener, o.prototype.prependListener = function (k, E) {
    return u(this, k, E, !0);
  };
  function h() {
    if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function p(k, E, I) {
    var x = {
        fired: !1,
        wrapFn: void 0,
        target: k,
        type: E,
        listener: I
      },
      T = h.bind(x);
    return T.listener = I, x.wrapFn = T, T;
  }
  o.prototype.once = function (k, E) {
    return n(E), this.on(k, p(this, k, E)), this;
  }, o.prototype.prependOnceListener = function (k, E) {
    return n(E), this.prependListener(k, p(this, k, E)), this;
  }, o.prototype.removeListener = function (k, E) {
    var I, x, T, j, N;
    if (n(E), x = this._events, x === void 0) return this;
    if (I = x[k], I === void 0) return this;
    if (I === E || I.listener === E) --this._eventsCount === 0 ? this._events = Object.create(null) : (delete x[k], x.removeListener && this.emit("removeListener", k, I.listener || E));else if (typeof I != "function") {
      for (T = -1, j = I.length - 1; j >= 0; j--) if (I[j] === E || I[j].listener === E) {
        N = I[j].listener, T = j;
        break;
      }
      if (T < 0) return this;
      T === 0 ? I.shift() : w(I, T), I.length === 1 && (x[k] = I[0]), x.removeListener !== void 0 && this.emit("removeListener", k, N || E);
    }
    return this;
  }, o.prototype.off = o.prototype.removeListener, o.prototype.removeAllListeners = function (k) {
    var E, I, x;
    if (I = this._events, I === void 0) return this;
    if (I.removeListener === void 0) return arguments.length === 0 ? (this._events = Object.create(null), this._eventsCount = 0) : I[k] !== void 0 && (--this._eventsCount === 0 ? this._events = Object.create(null) : delete I[k]), this;
    if (arguments.length === 0) {
      var T = Object.keys(I),
        j;
      for (x = 0; x < T.length; ++x) j = T[x], j !== "removeListener" && this.removeAllListeners(j);
      return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this;
    }
    if (E = I[k], typeof E == "function") this.removeListener(k, E);else if (E !== void 0) for (x = E.length - 1; x >= 0; x--) this.removeListener(k, E[x]);
    return this;
  };
  function g(k, E, I) {
    var x = k._events;
    if (x === void 0) return [];
    var T = x[E];
    return T === void 0 ? [] : typeof T == "function" ? I ? [T.listener || T] : [T] : I ? _(T) : d(T, T.length);
  }
  o.prototype.listeners = function (k) {
    return g(this, k, !0);
  }, o.prototype.rawListeners = function (k) {
    return g(this, k, !1);
  }, o.listenerCount = function (k, E) {
    return typeof k.listenerCount == "function" ? k.listenerCount(E) : m.call(k, E);
  }, o.prototype.listenerCount = m;
  function m(k) {
    var E = this._events;
    if (E !== void 0) {
      var I = E[k];
      if (typeof I == "function") return 1;
      if (I !== void 0) return I.length;
    }
    return 0;
  }
  o.prototype.eventNames = function () {
    return this._eventsCount > 0 ? t(this._events) : [];
  };
  function d(k, E) {
    for (var I = new Array(E), x = 0; x < E; ++x) I[x] = k[x];
    return I;
  }
  function w(k, E) {
    for (; E + 1 < k.length; E++) k[E] = k[E + 1];
    k.pop();
  }
  function _(k) {
    for (var E = new Array(k.length), I = 0; I < E.length; ++I) E[I] = k[I].listener || k[I];
    return E;
  }
  function A(k, E) {
    return new Promise(function (I, x) {
      function T(N) {
        k.removeListener(E, j), x(N);
      }
      function j() {
        typeof k.removeListener == "function" && k.removeListener("error", T), I([].slice.call(arguments));
      }
      S(k, E, j, {
        once: !0
      }), E !== "error" && v(k, T, {
        once: !0
      });
    });
  }
  function v(k, E, I) {
    typeof k.on == "function" && S(k, "error", E, I);
  }
  function S(k, E, I, x) {
    if (typeof k.on == "function") x.once ? k.once(E, I) : k.on(E, I);else if (typeof k.addEventListener == "function") k.addEventListener(E, function T(j) {
      x.once && k.removeEventListener(E, T), I(j);
    });else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof k);
  }
  return xr;
}

var xr,
  vo,
  Xt,
  Gl,
  Vl,
  Jl,
  Yl,
  Ql,
  Xl,
  Wt = Ve(() => {
    he(), pe(), fe(), xr = {}, vo = !1, Xt = Qh(), Xt.once, Xt.once = function (l, e) {
      return new Promise((t, r) => {
        function s(...i) {
          o !== void 0 && l.removeListener("error", o), t(i);
        }
        let o;
        e !== "error" && (o = i => {
          l.removeListener(name, s), r(i);
        }, l.once("error", o)), l.once(e, s);
      });
    }, Xt.on = function (l, e) {
      let t = [],
        r = [],
        s = null,
        o = !1,
        i = {
          async next() {
            let u = t.shift();
            if (u) return createIterResult(u, !1);
            if (s) {
              let h = Promise.reject(s);
              return s = null, h;
            }
            return o ? createIterResult(void 0, !0) : new Promise((h, p) => r.push({
              resolve: h,
              reject: p
            }));
          },
          async return() {
            l.removeListener(e, n), l.removeListener("error", a), o = !0;
            for (let u of r) u.resolve(createIterResult(void 0, !0));
            return createIterResult(void 0, !0);
          },
          throw(u) {
            s = u, l.removeListener(e, n), l.removeListener("error", a);
          },
          [Symbol.asyncIterator]() {
            return this;
          }
        };
      return l.on(e, n), l.on("error", a), i;
      function n(...u) {
        let h = r.shift();
        h ? h.resolve(createIterResult(u, !1)) : t.push(u);
      }
      function a(u) {
        o = !0;
        let h = r.shift();
        h ? h.reject(u) : s = u, i.return();
      }
    }, {
      EventEmitter: Gl,
      defaultMaxListeners: Vl,
      init: Jl,
      listenerCount: Yl,
      on: Ql,
      once: Xl
    } = Xt;
  }),
  Ge = be((l, e) => {
    he(), pe(), fe();
    var t = (De(), Re(Le)),
      {
        format: r,
        inspect: s
      } = Hl(),
      {
        codes: {
          ERR_INVALID_ARG_TYPE: o
        }
      } = $e(),
      {
        kResistStopPropagation: i,
        AggregateError: n,
        SymbolDispose: a
      } = Be(),
      u = globalThis.AbortSignal || Mr().AbortSignal,
      h = globalThis.AbortController || Mr().AbortController,
      p = Object.getPrototypeOf(async function () {}).constructor,
      g = globalThis.Blob || t.Blob,
      m = typeof g < "u" ? function (_) {
        return _ instanceof g;
      } : function (_) {
        return !1;
      },
      d = (_, A) => {
        if (_ !== void 0 && (_ === null || typeof _ != "object" || !("aborted" in _))) throw new o(A, "AbortSignal", _);
      },
      w = (_, A) => {
        if (typeof _ != "function") throw new o(A, "Function", _);
      };
    e.exports = {
      AggregateError: n,
      kEmptyObject: Object.freeze({}),
      once(_) {
        let A = !1;
        return function (...v) {
          A || (A = !0, _.apply(this, v));
        };
      },
      createDeferredPromise: function () {
        let _, A;
        return {
          promise: new Promise((v, S) => {
            _ = v, A = S;
          }),
          resolve: _,
          reject: A
        };
      },
      promisify(_) {
        return new Promise((A, v) => {
          _((S, ...k) => S ? v(S) : A(...k));
        });
      },
      debuglog() {
        return function () {};
      },
      format: r,
      inspect: s,
      types: {
        isAsyncFunction(_) {
          return _ instanceof p;
        },
        isArrayBufferView(_) {
          return ArrayBuffer.isView(_);
        }
      },
      isBlob: m,
      deprecate(_, A) {
        return _;
      },
      addAbortListener: (Wt(), Re(Rt)).addAbortListener || function (_, A) {
        if (_ === void 0) throw new o("signal", "AbortSignal", _);
        d(_, "signal"), w(A, "listener");
        let v;
        return _.aborted ? queueMicrotask(() => A()) : (_.addEventListener("abort", A, {
          __proto__: null,
          once: !0,
          [i]: !0
        }), v = () => {
          _.removeEventListener("abort", A);
        }), {
          __proto__: null,
          [a]() {
            var S;
            (S = v) === null || S === void 0 || S();
          }
        };
      },
      AbortSignalAny: u.any || function (_) {
        if (_.length === 1) return _[0];
        let A = new h(),
          v = () => A.abort();
        return _.forEach(S => {
          d(S, "signals"), S.addEventListener("abort", v, {
            once: !0
          });
        }), A.signal.addEventListener("abort", () => {
          _.forEach(S => S.removeEventListener("abort", v));
        }, {
          once: !0
        }), A.signal;
      }
    }, e.exports.promisify.custom = Symbol.for("nodejs.util.promisify.custom");
  }),
  Wr = be((l, e) => {
    he(), pe(), fe();
    var {
        ArrayIsArray: t,
        ArrayPrototypeIncludes: r,
        ArrayPrototypeJoin: s,
        ArrayPrototypeMap: o,
        NumberIsInteger: i,
        NumberIsNaN: n,
        NumberMAX_SAFE_INTEGER: a,
        NumberMIN_SAFE_INTEGER: u,
        NumberParseInt: h,
        ObjectPrototypeHasOwnProperty: p,
        RegExpPrototypeExec: g,
        String: m,
        StringPrototypeToUpperCase: d,
        StringPrototypeTrim: w
      } = Be(),
      {
        hideStackFrames: _,
        codes: {
          ERR_SOCKET_BAD_PORT: A,
          ERR_INVALID_ARG_TYPE: v,
          ERR_INVALID_ARG_VALUE: S,
          ERR_OUT_OF_RANGE: k,
          ERR_UNKNOWN_SIGNAL: E
        }
      } = $e(),
      {
        normalizeEncoding: I
      } = Ge(),
      {
        isAsyncFunction: x,
        isArrayBufferView: T
      } = Ge().types,
      j = {};
    function N(G) {
      return G === (G | 0);
    }
    function q(G) {
      return G === G >>> 0;
    }
    var R = /^[0-7]+$/,
      H = "must be a 32-bit unsigned integer or an octal string";
    function K(G, ce, ve) {
      if (typeof G > "u" && (G = ve), typeof G == "string") {
        if (g(R, G) === null) throw new S(ce, G, H);
        G = h(G, 8);
      }
      return te(G, ce), G;
    }
    var W = _((G, ce, ve = u, le = a) => {
        if (typeof G != "number") throw new v(ce, "number", G);
        if (!i(G)) throw new k(ce, "an integer", G);
        if (G < ve || G > le) throw new k(ce, `>= ${ve} && <= ${le}`, G);
      }),
      ue = _((G, ce, ve = -2147483648, le = 2147483647) => {
        if (typeof G != "number") throw new v(ce, "number", G);
        if (!i(G)) throw new k(ce, "an integer", G);
        if (G < ve || G > le) throw new k(ce, `>= ${ve} && <= ${le}`, G);
      }),
      te = _((G, ce, ve = !1) => {
        if (typeof G != "number") throw new v(ce, "number", G);
        if (!i(G)) throw new k(ce, "an integer", G);
        let le = ve ? 1 : 0,
          Te = 4294967295;
        if (G < le || G > Te) throw new k(ce, `>= ${le} && <= ${Te}`, G);
      });
    function J(G, ce) {
      if (typeof G != "string") throw new v(ce, "string", G);
    }
    function oe(G, ce, ve = void 0, le) {
      if (typeof G != "number") throw new v(ce, "number", G);
      if (ve != null && G < ve || le != null && G > le || (ve != null || le != null) && n(G)) throw new k(ce, `${ve != null ? `>= ${ve}` : ""}${ve != null && le != null ? " && " : ""}${le != null ? `<= ${le}` : ""}`, G);
    }
    var z = _((G, ce, ve) => {
      if (!r(ve, G)) {
        let le = "must be one of: " + s(o(ve, Te => typeof Te == "string" ? `'${Te}'` : m(Te)), ", ");
        throw new S(ce, G, le);
      }
    });
    function X(G, ce) {
      if (typeof G != "boolean") throw new v(ce, "boolean", G);
    }
    function B(G, ce, ve) {
      return G == null || !p(G, ce) ? ve : G[ce];
    }
    var re = _((G, ce, ve = null) => {
        let le = B(ve, "allowArray", !1),
          Te = B(ve, "allowFunction", !1);
        if (!B(ve, "nullable", !1) && G === null || !le && t(G) || typeof G != "object" && (!Te || typeof G != "function")) throw new v(ce, "Object", G);
      }),
      me = _((G, ce) => {
        if (G != null && typeof G != "object" && typeof G != "function") throw new v(ce, "a dictionary", G);
      }),
      ie = _((G, ce, ve = 0) => {
        if (!t(G)) throw new v(ce, "Array", G);
        if (G.length < ve) {
          let le = `must be longer than ${ve}`;
          throw new S(ce, G, le);
        }
      });
    function _e(G, ce) {
      ie(G, ce);
      for (let ve = 0; ve < G.length; ve++) J(G[ve], `${ce}[${ve}]`);
    }
    function Y(G, ce) {
      ie(G, ce);
      for (let ve = 0; ve < G.length; ve++) X(G[ve], `${ce}[${ve}]`);
    }
    function L(G, ce) {
      ie(G, ce);
      for (let ve = 0; ve < G.length; ve++) {
        let le = G[ve],
          Te = `${ce}[${ve}]`;
        if (le == null) throw new v(Te, "AbortSignal", le);
        ge(le, Te);
      }
    }
    function se(G, ce = "signal") {
      if (J(G, ce), j[G] === void 0) throw j[d(G)] !== void 0 ? new E(G + " (signals must use all capital letters)") : new E(G);
    }
    var V = _((G, ce = "buffer") => {
      if (!T(G)) throw new v(ce, ["Buffer", "TypedArray", "DataView"], G);
    });
    function Q(G, ce) {
      let ve = I(ce),
        le = G.length;
      if (ve === "hex" && le % 2 !== 0) throw new S("encoding", ce, `is invalid for data of length ${le}`);
    }
    function ee(G, ce = "Port", ve = !0) {
      if (typeof G != "number" && typeof G != "string" || typeof G == "string" && w(G).length === 0 || +G !== +G >>> 0 || G > 65535 || G === 0 && !ve) throw new A(ce, G, ve);
      return G | 0;
    }
    var ge = _((G, ce) => {
        if (G !== void 0 && (G === null || typeof G != "object" || !("aborted" in G))) throw new v(ce, "AbortSignal", G);
      }),
      ae = _((G, ce) => {
        if (typeof G != "function") throw new v(ce, "Function", G);
      }),
      U = _((G, ce) => {
        if (typeof G != "function" || x(G)) throw new v(ce, "Function", G);
      }),
      $ = _((G, ce) => {
        if (G !== void 0) throw new v(ce, "undefined", G);
      });
    function ne(G, ce, ve) {
      if (!r(ve, G)) throw new v(ce, `('${s(ve, "|")}')`, G);
    }
    var de = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
    function ye(G, ce) {
      if (typeof G > "u" || !g(de, G)) throw new S(ce, G, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
    }
    function we(G) {
      if (typeof G == "string") return ye(G, "hints"), G;
      if (t(G)) {
        let ce = G.length,
          ve = "";
        if (ce === 0) return ve;
        for (let le = 0; le < ce; le++) {
          let Te = G[le];
          ye(Te, "hints"), ve += Te, le !== ce - 1 && (ve += ", ");
        }
        return ve;
      }
      throw new S("hints", G, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
    }
    e.exports = {
      isInt32: N,
      isUint32: q,
      parseFileMode: K,
      validateArray: ie,
      validateStringArray: _e,
      validateBooleanArray: Y,
      validateAbortSignalArray: L,
      validateBoolean: X,
      validateBuffer: V,
      validateDictionary: me,
      validateEncoding: Q,
      validateFunction: ae,
      validateInt32: ue,
      validateInteger: W,
      validateNumber: oe,
      validateObject: re,
      validateOneOf: z,
      validatePlainFunction: U,
      validatePort: ee,
      validateSignalName: se,
      validateString: J,
      validateUint32: te,
      validateUndefined: $,
      validateUnion: ne,
      validateAbortSignal: ge,
      validateLinkHeaderValue: we
    };
  }),
  qt = be((l, e) => {
    he(), pe(), fe();
    var t = e.exports = {},
      r,
      s;
    function o() {
      throw new Error("setTimeout has not been defined");
    }
    function i() {
      throw new Error("clearTimeout has not been defined");
    }
    (function () {
      try {
        typeof setTimeout == "function" ? r = setTimeout : r = o;
      } catch {
        r = o;
      }
      try {
        typeof clearTimeout == "function" ? s = clearTimeout : s = i;
      } catch {
        s = i;
      }
    })();
    function n(A) {
      if (r === setTimeout) return setTimeout(A, 0);
      if ((r === o || !r) && setTimeout) return r = setTimeout, setTimeout(A, 0);
      try {
        return r(A, 0);
      } catch {
        try {
          return r.call(null, A, 0);
        } catch {
          return r.call(this, A, 0);
        }
      }
    }
    function a(A) {
      if (s === clearTimeout) return clearTimeout(A);
      if ((s === i || !s) && clearTimeout) return s = clearTimeout, clearTimeout(A);
      try {
        return s(A);
      } catch {
        try {
          return s.call(null, A);
        } catch {
          return s.call(this, A);
        }
      }
    }
    var u = [],
      h = !1,
      p,
      g = -1;
    function m() {
      !h || !p || (h = !1, p.length ? u = p.concat(u) : g = -1, u.length && d());
    }
    function d() {
      if (!h) {
        var A = n(m);
        h = !0;
        for (var v = u.length; v;) {
          for (p = u, u = []; ++g < v;) p && p[g].run();
          g = -1, v = u.length;
        }
        p = null, h = !1, a(A);
      }
    }
    t.nextTick = function (A) {
      var v = new Array(arguments.length - 1);
      if (arguments.length > 1) for (var S = 1; S < arguments.length; S++) v[S - 1] = arguments[S];
      u.push(new w(A, v)), u.length === 1 && !h && n(d);
    };
    function w(A, v) {
      this.fun = A, this.array = v;
    }
    w.prototype.run = function () {
      this.fun.apply(null, this.array);
    }, t.title = "browser", t.browser = !0, t.env = {}, t.argv = [], t.version = "", t.versions = {};
    function _() {}
    t.on = _, t.addListener = _, t.once = _, t.off = _, t.removeListener = _, t.removeAllListeners = _, t.emit = _, t.prependListener = _, t.prependOnceListener = _, t.listeners = function (A) {
      return [];
    }, t.binding = function (A) {
      throw new Error("process.binding is not supported");
    }, t.cwd = function () {
      return "/";
    }, t.chdir = function (A) {
      throw new Error("process.chdir is not supported");
    }, t.umask = function () {
      return 0;
    };
  }),
  vt = be((l, e) => {
    he(), pe(), fe();
    var {
        SymbolAsyncIterator: t,
        SymbolIterator: r,
        SymbolFor: s
      } = Be(),
      o = s("nodejs.stream.destroyed"),
      i = s("nodejs.stream.errored"),
      n = s("nodejs.stream.readable"),
      a = s("nodejs.stream.writable"),
      u = s("nodejs.stream.disturbed"),
      h = s("nodejs.webstream.isClosedPromise"),
      p = s("nodejs.webstream.controllerErrorFunction");
    function g(B, re = !1) {
      var me;
      return !!(B && typeof B.pipe == "function" && typeof B.on == "function" && (!re || typeof B.pause == "function" && typeof B.resume == "function") && (!B._writableState || ((me = B._readableState) === null || me === void 0 ? void 0 : me.readable) !== !1) && (!B._writableState || B._readableState));
    }
    function m(B) {
      var re;
      return !!(B && typeof B.write == "function" && typeof B.on == "function" && (!B._readableState || ((re = B._writableState) === null || re === void 0 ? void 0 : re.writable) !== !1));
    }
    function d(B) {
      return !!(B && typeof B.pipe == "function" && B._readableState && typeof B.on == "function" && typeof B.write == "function");
    }
    function w(B) {
      return B && (B._readableState || B._writableState || typeof B.write == "function" && typeof B.on == "function" || typeof B.pipe == "function" && typeof B.on == "function");
    }
    function _(B) {
      return !!(B && !w(B) && typeof B.pipeThrough == "function" && typeof B.getReader == "function" && typeof B.cancel == "function");
    }
    function A(B) {
      return !!(B && !w(B) && typeof B.getWriter == "function" && typeof B.abort == "function");
    }
    function v(B) {
      return !!(B && !w(B) && typeof B.readable == "object" && typeof B.writable == "object");
    }
    function S(B) {
      return _(B) || A(B) || v(B);
    }
    function k(B, re) {
      return B == null ? !1 : re === !0 ? typeof B[t] == "function" : re === !1 ? typeof B[r] == "function" : typeof B[t] == "function" || typeof B[r] == "function";
    }
    function E(B) {
      if (!w(B)) return null;
      let re = B._writableState,
        me = B._readableState,
        ie = re || me;
      return !!(B.destroyed || B[o] || ie != null && ie.destroyed);
    }
    function I(B) {
      if (!m(B)) return null;
      if (B.writableEnded === !0) return !0;
      let re = B._writableState;
      return re != null && re.errored ? !1 : typeof re?.ended != "boolean" ? null : re.ended;
    }
    function x(B, re) {
      if (!m(B)) return null;
      if (B.writableFinished === !0) return !0;
      let me = B._writableState;
      return me != null && me.errored ? !1 : typeof me?.finished != "boolean" ? null : !!(me.finished || re === !1 && me.ended === !0 && me.length === 0);
    }
    function T(B) {
      if (!g(B)) return null;
      if (B.readableEnded === !0) return !0;
      let re = B._readableState;
      return !re || re.errored ? !1 : typeof re?.ended != "boolean" ? null : re.ended;
    }
    function j(B, re) {
      if (!g(B)) return null;
      let me = B._readableState;
      return me != null && me.errored ? !1 : typeof me?.endEmitted != "boolean" ? null : !!(me.endEmitted || re === !1 && me.ended === !0 && me.length === 0);
    }
    function N(B) {
      return B && B[n] != null ? B[n] : typeof B?.readable != "boolean" ? null : E(B) ? !1 : g(B) && B.readable && !j(B);
    }
    function q(B) {
      return B && B[a] != null ? B[a] : typeof B?.writable != "boolean" ? null : E(B) ? !1 : m(B) && B.writable && !I(B);
    }
    function R(B, re) {
      return w(B) ? E(B) ? !0 : !(re?.readable !== !1 && N(B) || re?.writable !== !1 && q(B)) : null;
    }
    function H(B) {
      var re, me;
      return w(B) ? B.writableErrored ? B.writableErrored : (re = (me = B._writableState) === null || me === void 0 ? void 0 : me.errored) !== null && re !== void 0 ? re : null : null;
    }
    function K(B) {
      var re, me;
      return w(B) ? B.readableErrored ? B.readableErrored : (re = (me = B._readableState) === null || me === void 0 ? void 0 : me.errored) !== null && re !== void 0 ? re : null : null;
    }
    function W(B) {
      if (!w(B)) return null;
      if (typeof B.closed == "boolean") return B.closed;
      let re = B._writableState,
        me = B._readableState;
      return typeof re?.closed == "boolean" || typeof me?.closed == "boolean" ? re?.closed || me?.closed : typeof B._closed == "boolean" && ue(B) ? B._closed : null;
    }
    function ue(B) {
      return typeof B._closed == "boolean" && typeof B._defaultKeepAlive == "boolean" && typeof B._removedConnection == "boolean" && typeof B._removedContLen == "boolean";
    }
    function te(B) {
      return typeof B._sent100 == "boolean" && ue(B);
    }
    function J(B) {
      var re;
      return typeof B._consuming == "boolean" && typeof B._dumped == "boolean" && ((re = B.req) === null || re === void 0 ? void 0 : re.upgradeOrConnect) === void 0;
    }
    function oe(B) {
      if (!w(B)) return null;
      let re = B._writableState,
        me = B._readableState,
        ie = re || me;
      return !ie && te(B) || !!(ie && ie.autoDestroy && ie.emitClose && ie.closed === !1);
    }
    function z(B) {
      var re;
      return !!(B && ((re = B[u]) !== null && re !== void 0 ? re : B.readableDidRead || B.readableAborted));
    }
    function X(B) {
      var re, me, ie, _e, Y, L, se, V, Q, ee;
      return !!(B && ((re = (me = (ie = (_e = (Y = (L = B[i]) !== null && L !== void 0 ? L : B.readableErrored) !== null && Y !== void 0 ? Y : B.writableErrored) !== null && _e !== void 0 ? _e : (se = B._readableState) === null || se === void 0 ? void 0 : se.errorEmitted) !== null && ie !== void 0 ? ie : (V = B._writableState) === null || V === void 0 ? void 0 : V.errorEmitted) !== null && me !== void 0 ? me : (Q = B._readableState) === null || Q === void 0 ? void 0 : Q.errored) !== null && re !== void 0 ? re : !((ee = B._writableState) === null || ee === void 0) && ee.errored));
    }
    e.exports = {
      isDestroyed: E,
      kIsDestroyed: o,
      isDisturbed: z,
      kIsDisturbed: u,
      isErrored: X,
      kIsErrored: i,
      isReadable: N,
      kIsReadable: n,
      kIsClosedPromise: h,
      kControllerErrorFunction: p,
      kIsWritable: a,
      isClosed: W,
      isDuplexNodeStream: d,
      isFinished: R,
      isIterable: k,
      isReadableNodeStream: g,
      isReadableStream: _,
      isReadableEnded: T,
      isReadableFinished: j,
      isReadableErrored: K,
      isNodeStream: w,
      isWebStream: S,
      isWritable: q,
      isWritableNodeStream: m,
      isWritableStream: A,
      isWritableEnded: I,
      isWritableFinished: x,
      isWritableErrored: H,
      isServerRequest: J,
      isServerResponse: te,
      willEmitClose: oe,
      isTransformStream: v
    };
  }),
  Ct = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        AbortError: r,
        codes: s
      } = $e(),
      {
        ERR_INVALID_ARG_TYPE: o,
        ERR_STREAM_PREMATURE_CLOSE: i
      } = s,
      {
        kEmptyObject: n,
        once: a
      } = Ge(),
      {
        validateAbortSignal: u,
        validateFunction: h,
        validateObject: p,
        validateBoolean: g
      } = Wr(),
      {
        Promise: m,
        PromisePrototypeThen: d,
        SymbolDispose: w
      } = Be(),
      {
        isClosed: _,
        isReadable: A,
        isReadableNodeStream: v,
        isReadableStream: S,
        isReadableFinished: k,
        isReadableErrored: E,
        isWritable: I,
        isWritableNodeStream: x,
        isWritableStream: T,
        isWritableFinished: j,
        isWritableErrored: N,
        isNodeStream: q,
        willEmitClose: R,
        kIsClosedPromise: H
      } = vt(),
      K;
    function W(z) {
      return z.setHeader && typeof z.abort == "function";
    }
    var ue = () => {};
    function te(z, X, B) {
      var re, me;
      if (arguments.length === 2 ? (B = X, X = n) : X == null ? X = n : p(X, "options"), h(B, "callback"), u(X.signal, "options.signal"), B = a(B), S(z) || T(z)) return J(z, X, B);
      if (!q(z)) throw new o("stream", ["ReadableStream", "WritableStream", "Stream"], z);
      let ie = (re = X.readable) !== null && re !== void 0 ? re : v(z),
        _e = (me = X.writable) !== null && me !== void 0 ? me : x(z),
        Y = z._writableState,
        L = z._readableState,
        se = () => {
          z.writable || ee();
        },
        V = R(z) && v(z) === ie && x(z) === _e,
        Q = j(z, !1),
        ee = () => {
          Q = !0, z.destroyed && (V = !1), !(V && (!z.readable || ie)) && (!ie || ge) && B.call(z);
        },
        ge = k(z, !1),
        ae = () => {
          ge = !0, z.destroyed && (V = !1), !(V && (!z.writable || _e)) && (!_e || Q) && B.call(z);
        },
        U = G => {
          B.call(z, G);
        },
        $ = _(z),
        ne = () => {
          $ = !0;
          let G = N(z) || E(z);
          if (G && typeof G != "boolean") return B.call(z, G);
          if (ie && !ge && v(z, !0) && !k(z, !1)) return B.call(z, new i());
          if (_e && !Q && !j(z, !1)) return B.call(z, new i());
          B.call(z);
        },
        de = () => {
          $ = !0;
          let G = N(z) || E(z);
          if (G && typeof G != "boolean") return B.call(z, G);
          B.call(z);
        },
        ye = () => {
          z.req.on("finish", ee);
        };
      W(z) ? (z.on("complete", ee), V || z.on("abort", ne), z.req ? ye() : z.on("request", ye)) : _e && !Y && (z.on("end", se), z.on("close", se)), !V && typeof z.aborted == "boolean" && z.on("aborted", ne), z.on("end", ae), z.on("finish", ee), X.error !== !1 && z.on("error", U), z.on("close", ne), $ ? t.nextTick(ne) : Y != null && Y.errorEmitted || L != null && L.errorEmitted ? V || t.nextTick(de) : (!ie && (!V || A(z)) && (Q || I(z) === !1) || !_e && (!V || I(z)) && (ge || A(z) === !1) || L && z.req && z.aborted) && t.nextTick(de);
      let we = () => {
        B = ue, z.removeListener("aborted", ne), z.removeListener("complete", ee), z.removeListener("abort", ne), z.removeListener("request", ye), z.req && z.req.removeListener("finish", ee), z.removeListener("end", se), z.removeListener("close", se), z.removeListener("finish", ee), z.removeListener("end", ae), z.removeListener("error", U), z.removeListener("close", ne);
      };
      if (X.signal && !$) {
        let G = () => {
          let ce = B;
          we(), ce.call(z, new r(void 0, {
            cause: X.signal.reason
          }));
        };
        if (X.signal.aborted) t.nextTick(G);else {
          K = K || Ge().addAbortListener;
          let ce = K(X.signal, G),
            ve = B;
          B = a((...le) => {
            ce[w](), ve.apply(z, le);
          });
        }
      }
      return we;
    }
    function J(z, X, B) {
      let re = !1,
        me = ue;
      if (X.signal) if (me = () => {
        re = !0, B.call(z, new r(void 0, {
          cause: X.signal.reason
        }));
      }, X.signal.aborted) t.nextTick(me);else {
        K = K || Ge().addAbortListener;
        let _e = K(X.signal, me),
          Y = B;
        B = a((...L) => {
          _e[w](), Y.apply(z, L);
        });
      }
      let ie = (..._e) => {
        re || t.nextTick(() => B.apply(z, _e));
      };
      return d(z[H].promise, ie, ie), ue;
    }
    function oe(z, X) {
      var B;
      let re = !1;
      return X === null && (X = n), (B = X) !== null && B !== void 0 && B.cleanup && (g(X.cleanup, "cleanup"), re = X.cleanup), new m((me, ie) => {
        let _e = te(z, X, Y => {
          re && _e(), Y ? ie(Y) : me();
        });
      });
    }
    e.exports = te, e.exports.finished = oe;
  }),
  ur = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        aggregateTwoErrors: r,
        codes: {
          ERR_MULTIPLE_CALLBACK: s
        },
        AbortError: o
      } = $e(),
      {
        Symbol: i
      } = Be(),
      {
        kIsDestroyed: n,
        isDestroyed: a,
        isFinished: u,
        isServerRequest: h
      } = vt(),
      p = i("kDestroy"),
      g = i("kConstruct");
    function m(R, H, K) {
      R && (R.stack, H && !H.errored && (H.errored = R), K && !K.errored && (K.errored = R));
    }
    function d(R, H) {
      let K = this._readableState,
        W = this._writableState,
        ue = W || K;
      return W != null && W.destroyed || K != null && K.destroyed ? (typeof H == "function" && H(), this) : (m(R, W, K), W && (W.destroyed = !0), K && (K.destroyed = !0), ue.constructed ? w(this, R, H) : this.once(p, function (te) {
        w(this, r(te, R), H);
      }), this);
    }
    function w(R, H, K) {
      let W = !1;
      function ue(te) {
        if (W) return;
        W = !0;
        let J = R._readableState,
          oe = R._writableState;
        m(te, oe, J), oe && (oe.closed = !0), J && (J.closed = !0), typeof K == "function" && K(te), te ? t.nextTick(_, R, te) : t.nextTick(A, R);
      }
      try {
        R._destroy(H || null, ue);
      } catch (te) {
        ue(te);
      }
    }
    function _(R, H) {
      v(R, H), A(R);
    }
    function A(R) {
      let H = R._readableState,
        K = R._writableState;
      K && (K.closeEmitted = !0), H && (H.closeEmitted = !0), (K != null && K.emitClose || H != null && H.emitClose) && R.emit("close");
    }
    function v(R, H) {
      let K = R._readableState,
        W = R._writableState;
      W != null && W.errorEmitted || K != null && K.errorEmitted || (W && (W.errorEmitted = !0), K && (K.errorEmitted = !0), R.emit("error", H));
    }
    function S() {
      let R = this._readableState,
        H = this._writableState;
      R && (R.constructed = !0, R.closed = !1, R.closeEmitted = !1, R.destroyed = !1, R.errored = null, R.errorEmitted = !1, R.reading = !1, R.ended = R.readable === !1, R.endEmitted = R.readable === !1), H && (H.constructed = !0, H.destroyed = !1, H.closed = !1, H.closeEmitted = !1, H.errored = null, H.errorEmitted = !1, H.finalCalled = !1, H.prefinished = !1, H.ended = H.writable === !1, H.ending = H.writable === !1, H.finished = H.writable === !1);
    }
    function k(R, H, K) {
      let W = R._readableState,
        ue = R._writableState;
      if (ue != null && ue.destroyed || W != null && W.destroyed) return this;
      W != null && W.autoDestroy || ue != null && ue.autoDestroy ? R.destroy(H) : H && (H.stack, ue && !ue.errored && (ue.errored = H), W && !W.errored && (W.errored = H), K ? t.nextTick(v, R, H) : v(R, H));
    }
    function E(R, H) {
      if (typeof R._construct != "function") return;
      let K = R._readableState,
        W = R._writableState;
      K && (K.constructed = !1), W && (W.constructed = !1), R.once(g, H), !(R.listenerCount(g) > 1) && t.nextTick(I, R);
    }
    function I(R) {
      let H = !1;
      function K(W) {
        if (H) {
          k(R, W ?? new s());
          return;
        }
        H = !0;
        let ue = R._readableState,
          te = R._writableState,
          J = te || ue;
        ue && (ue.constructed = !0), te && (te.constructed = !0), J.destroyed ? R.emit(p, W) : W ? k(R, W, !0) : t.nextTick(x, R);
      }
      try {
        R._construct(W => {
          t.nextTick(K, W);
        });
      } catch (W) {
        t.nextTick(K, W);
      }
    }
    function x(R) {
      R.emit(g);
    }
    function T(R) {
      return R?.setHeader && typeof R.abort == "function";
    }
    function j(R) {
      R.emit("close");
    }
    function N(R, H) {
      R.emit("error", H), t.nextTick(j, R);
    }
    function q(R, H) {
      !R || a(R) || (!H && !u(R) && (H = new o()), h(R) ? (R.socket = null, R.destroy(H)) : T(R) ? R.abort() : T(R.req) ? R.req.abort() : typeof R.destroy == "function" ? R.destroy(H) : typeof R.close == "function" ? R.close() : H ? t.nextTick(N, R, H) : t.nextTick(j, R), R.destroyed || (R[n] = !0));
    }
    e.exports = {
      construct: E,
      destroyer: q,
      destroy: d,
      undestroy: S,
      errorOrDestroy: k
    };
  }),
  _s = be((l, e) => {
    he(), pe(), fe();
    var {
        ArrayIsArray: t,
        ObjectSetPrototypeOf: r
      } = Be(),
      {
        EventEmitter: s
      } = (Wt(), Re(Rt));
    function o(n) {
      s.call(this, n);
    }
    r(o.prototype, s.prototype), r(o, s), o.prototype.pipe = function (n, a) {
      let u = this;
      function h(A) {
        n.writable && n.write(A) === !1 && u.pause && u.pause();
      }
      u.on("data", h);
      function p() {
        u.readable && u.resume && u.resume();
      }
      n.on("drain", p), !n._isStdio && (!a || a.end !== !1) && (u.on("end", m), u.on("close", d));
      let g = !1;
      function m() {
        g || (g = !0, n.end());
      }
      function d() {
        g || (g = !0, typeof n.destroy == "function" && n.destroy());
      }
      function w(A) {
        _(), s.listenerCount(this, "error") === 0 && this.emit("error", A);
      }
      i(u, "error", w), i(n, "error", w);
      function _() {
        u.removeListener("data", h), n.removeListener("drain", p), u.removeListener("end", m), u.removeListener("close", d), u.removeListener("error", w), n.removeListener("error", w), u.removeListener("end", _), u.removeListener("close", _), n.removeListener("close", _);
      }
      return u.on("end", _), u.on("close", _), n.on("close", _), n.emit("pipe", u), n;
    };
    function i(n, a, u) {
      if (typeof n.prependListener == "function") return n.prependListener(a, u);
      !n._events || !n._events[a] ? n.on(a, u) : t(n._events[a]) ? n._events[a].unshift(u) : n._events[a] = [u, n._events[a]];
    }
    e.exports = {
      Stream: o,
      prependListener: i
    };
  }),
  Ln = be((l, e) => {
    he(), pe(), fe();
    var {
        SymbolDispose: t
      } = Be(),
      {
        AbortError: r,
        codes: s
      } = $e(),
      {
        isNodeStream: o,
        isWebStream: i,
        kControllerErrorFunction: n
      } = vt(),
      a = Ct(),
      {
        ERR_INVALID_ARG_TYPE: u
      } = s,
      h,
      p = (g, m) => {
        if (typeof g != "object" || !("aborted" in g)) throw new u(m, "AbortSignal", g);
      };
    e.exports.addAbortSignal = function (g, m) {
      if (p(g, "signal"), !o(m) && !i(m)) throw new u("stream", ["ReadableStream", "WritableStream", "Stream"], m);
      return e.exports.addAbortSignalNoValidate(g, m);
    }, e.exports.addAbortSignalNoValidate = function (g, m) {
      if (typeof g != "object" || !("aborted" in g)) return m;
      let d = o(m) ? () => {
        m.destroy(new r(void 0, {
          cause: g.reason
        }));
      } : () => {
        m[n](new r(void 0, {
          cause: g.reason
        }));
      };
      if (g.aborted) d();else {
        h = h || Ge().addAbortListener;
        let w = h(g, d);
        a(m, w[t]);
      }
      return m;
    };
  }),
  Xh = be((l, e) => {
    he(), pe(), fe();
    var {
        StringPrototypeSlice: t,
        SymbolIterator: r,
        TypedArrayPrototypeSet: s,
        Uint8Array: o
      } = Be(),
      {
        Buffer: i
      } = (De(), Re(Le)),
      {
        inspect: n
      } = Ge();
    e.exports = class {
      constructor() {
        this.head = null, this.tail = null, this.length = 0;
      }
      push(a) {
        let u = {
          data: a,
          next: null
        };
        this.length > 0 ? this.tail.next = u : this.head = u, this.tail = u, ++this.length;
      }
      unshift(a) {
        let u = {
          data: a,
          next: this.head
        };
        this.length === 0 && (this.tail = u), this.head = u, ++this.length;
      }
      shift() {
        if (this.length === 0) return;
        let a = this.head.data;
        return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, a;
      }
      clear() {
        this.head = this.tail = null, this.length = 0;
      }
      join(a) {
        if (this.length === 0) return "";
        let u = this.head,
          h = "" + u.data;
        for (; (u = u.next) !== null;) h += a + u.data;
        return h;
      }
      concat(a) {
        if (this.length === 0) return i.alloc(0);
        let u = i.allocUnsafe(a >>> 0),
          h = this.head,
          p = 0;
        for (; h;) s(u, h.data, p), p += h.data.length, h = h.next;
        return u;
      }
      consume(a, u) {
        let h = this.head.data;
        if (a < h.length) {
          let p = h.slice(0, a);
          return this.head.data = h.slice(a), p;
        }
        return a === h.length ? this.shift() : u ? this._getString(a) : this._getBuffer(a);
      }
      first() {
        return this.head.data;
      }
      *[r]() {
        for (let a = this.head; a; a = a.next) yield a.data;
      }
      _getString(a) {
        let u = "",
          h = this.head,
          p = 0;
        do {
          let g = h.data;
          if (a > g.length) u += g, a -= g.length;else {
            a === g.length ? (u += g, ++p, h.next ? this.head = h.next : this.head = this.tail = null) : (u += t(g, 0, a), this.head = h, h.data = t(g, a));
            break;
          }
          ++p;
        } while ((h = h.next) !== null);
        return this.length -= p, u;
      }
      _getBuffer(a) {
        let u = i.allocUnsafe(a),
          h = a,
          p = this.head,
          g = 0;
        do {
          let m = p.data;
          if (a > m.length) s(u, m, h - a), a -= m.length;else {
            a === m.length ? (s(u, m, h - a), ++g, p.next ? this.head = p.next : this.head = this.tail = null) : (s(u, new o(m.buffer, m.byteOffset, a), h - a), this.head = p, p.data = m.slice(a));
            break;
          }
          ++g;
        } while ((p = p.next) !== null);
        return this.length -= g, u;
      }
      [Symbol.for("nodejs.util.inspect.custom")](a, u) {
        return n(this, {
          ...u,
          depth: 0,
          customInspect: !1
        });
      }
    };
  }),
  Dn = be((l, e) => {
    he(), pe(), fe();
    var {
        MathFloor: t,
        NumberIsInteger: r
      } = Be(),
      {
        validateInteger: s
      } = Wr(),
      {
        ERR_INVALID_ARG_VALUE: o
      } = $e().codes,
      i = 16 * 1024,
      n = 16;
    function a(g, m, d) {
      return g.highWaterMark != null ? g.highWaterMark : m ? g[d] : null;
    }
    function u(g) {
      return g ? n : i;
    }
    function h(g, m) {
      s(m, "value", 0), g ? n = m : i = m;
    }
    function p(g, m, d, w) {
      let _ = a(m, w, d);
      if (_ != null) {
        if (!r(_) || _ < 0) {
          let A = w ? `options.${d}` : "options.highWaterMark";
          throw new o(A, _);
        }
        return t(_);
      }
      return u(g.objectMode);
    }
    e.exports = {
      getHighWaterMark: p,
      getDefaultHighWaterMark: u,
      setDefaultHighWaterMark: h
    };
  }),
  Zh = be((l, e) => {
    he(), pe(), fe();
    var t = (De(), Re(Le)),
      r = t.Buffer;
    function s(i, n) {
      for (var a in i) n[a] = i[a];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? e.exports = t : (s(t, l), l.Buffer = o);
    function o(i, n, a) {
      return r(i, n, a);
    }
    o.prototype = Object.create(r.prototype), s(r, o), o.from = function (i, n, a) {
      if (typeof i == "number") throw new TypeError("Argument must not be a number");
      return r(i, n, a);
    }, o.alloc = function (i, n, a) {
      if (typeof i != "number") throw new TypeError("Argument must be a number");
      var u = r(i);
      return n !== void 0 ? typeof a == "string" ? u.fill(n, a) : u.fill(n) : u.fill(0), u;
    }, o.allocUnsafe = function (i) {
      if (typeof i != "number") throw new TypeError("Argument must be a number");
      return r(i);
    }, o.allocUnsafeSlow = function (i) {
      if (typeof i != "number") throw new TypeError("Argument must be a number");
      return t.SlowBuffer(i);
    };
  }),
  ef = be(l => {
    he(), pe(), fe();
    var e = Zh().Buffer,
      t = e.isEncoding || function (v) {
        switch (v = "" + v, v && v.toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
          case "raw":
            return !0;
          default:
            return !1;
        }
      };
    function r(v) {
      if (!v) return "utf8";
      for (var S;;) switch (v) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return v;
        default:
          if (S) return;
          v = ("" + v).toLowerCase(), S = !0;
      }
    }
    function s(v) {
      var S = r(v);
      if (typeof S != "string" && (e.isEncoding === t || !t(v))) throw new Error("Unknown encoding: " + v);
      return S || v;
    }
    l.StringDecoder = o;
    function o(v) {
      this.encoding = s(v);
      var S;
      switch (this.encoding) {
        case "utf16le":
          this.text = g, this.end = m, S = 4;
          break;
        case "utf8":
          this.fillLast = u, S = 4;
          break;
        case "base64":
          this.text = d, this.end = w, S = 3;
          break;
        default:
          this.write = _, this.end = A;
          return;
      }
      this.lastNeed = 0, this.lastTotal = 0, this.lastChar = e.allocUnsafe(S);
    }
    o.prototype.write = function (v) {
      if (v.length === 0) return "";
      var S, k;
      if (this.lastNeed) {
        if (S = this.fillLast(v), S === void 0) return "";
        k = this.lastNeed, this.lastNeed = 0;
      } else k = 0;
      return k < v.length ? S ? S + this.text(v, k) : this.text(v, k) : S || "";
    }, o.prototype.end = p, o.prototype.text = h, o.prototype.fillLast = function (v) {
      if (this.lastNeed <= v.length) return v.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
      v.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, v.length), this.lastNeed -= v.length;
    };
    function i(v) {
      return v <= 127 ? 0 : v >> 5 === 6 ? 2 : v >> 4 === 14 ? 3 : v >> 3 === 30 ? 4 : v >> 6 === 2 ? -1 : -2;
    }
    function n(v, S, k) {
      var E = S.length - 1;
      if (E < k) return 0;
      var I = i(S[E]);
      return I >= 0 ? (I > 0 && (v.lastNeed = I - 1), I) : --E < k || I === -2 ? 0 : (I = i(S[E]), I >= 0 ? (I > 0 && (v.lastNeed = I - 2), I) : --E < k || I === -2 ? 0 : (I = i(S[E]), I >= 0 ? (I > 0 && (I === 2 ? I = 0 : v.lastNeed = I - 3), I) : 0));
    }
    function a(v, S, k) {
      if ((S[0] & 192) !== 128) return v.lastNeed = 0, "�";
      if (v.lastNeed > 1 && S.length > 1) {
        if ((S[1] & 192) !== 128) return v.lastNeed = 1, "�";
        if (v.lastNeed > 2 && S.length > 2 && (S[2] & 192) !== 128) return v.lastNeed = 2, "�";
      }
    }
    function u(v) {
      var S = this.lastTotal - this.lastNeed,
        k = a(this, v);
      if (k !== void 0) return k;
      if (this.lastNeed <= v.length) return v.copy(this.lastChar, S, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
      v.copy(this.lastChar, S, 0, v.length), this.lastNeed -= v.length;
    }
    function h(v, S) {
      var k = n(this, v, S);
      if (!this.lastNeed) return v.toString("utf8", S);
      this.lastTotal = k;
      var E = v.length - (k - this.lastNeed);
      return v.copy(this.lastChar, 0, E), v.toString("utf8", S, E);
    }
    function p(v) {
      var S = v && v.length ? this.write(v) : "";
      return this.lastNeed ? S + "�" : S;
    }
    function g(v, S) {
      if ((v.length - S) % 2 === 0) {
        var k = v.toString("utf16le", S);
        if (k) {
          var E = k.charCodeAt(k.length - 1);
          if (E >= 55296 && E <= 56319) return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = v[v.length - 2], this.lastChar[1] = v[v.length - 1], k.slice(0, -1);
        }
        return k;
      }
      return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = v[v.length - 1], v.toString("utf16le", S, v.length - 1);
    }
    function m(v) {
      var S = v && v.length ? this.write(v) : "";
      if (this.lastNeed) {
        var k = this.lastTotal - this.lastNeed;
        return S + this.lastChar.toString("utf16le", 0, k);
      }
      return S;
    }
    function d(v, S) {
      var k = (v.length - S) % 3;
      return k === 0 ? v.toString("base64", S) : (this.lastNeed = 3 - k, this.lastTotal = 3, k === 1 ? this.lastChar[0] = v[v.length - 1] : (this.lastChar[0] = v[v.length - 2], this.lastChar[1] = v[v.length - 1]), v.toString("base64", S, v.length - k));
    }
    function w(v) {
      var S = v && v.length ? this.write(v) : "";
      return this.lastNeed ? S + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : S;
    }
    function _(v) {
      return v.toString(this.encoding);
    }
    function A(v) {
      return v && v.length ? this.write(v) : "";
    }
  }),
  Zl = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        PromisePrototypeThen: r,
        SymbolAsyncIterator: s,
        SymbolIterator: o
      } = Be(),
      {
        Buffer: i
      } = (De(), Re(Le)),
      {
        ERR_INVALID_ARG_TYPE: n,
        ERR_STREAM_NULL_VALUES: a
      } = $e().codes;
    function u(h, p, g) {
      let m;
      if (typeof p == "string" || p instanceof i) return new h({
        objectMode: !0,
        ...g,
        read() {
          this.push(p), this.push(null);
        }
      });
      let d;
      if (p && p[s]) d = !0, m = p[s]();else if (p && p[o]) d = !1, m = p[o]();else throw new n("iterable", ["Iterable"], p);
      let w = new h({
          objectMode: !0,
          highWaterMark: 1,
          ...g
        }),
        _ = !1;
      w._read = function () {
        _ || (_ = !0, v());
      }, w._destroy = function (S, k) {
        r(A(S), () => t.nextTick(k, S), E => t.nextTick(k, E || S));
      };
      async function A(S) {
        let k = S != null,
          E = typeof m.throw == "function";
        if (k && E) {
          let {
            value: I,
            done: x
          } = await m.throw(S);
          if (await I, x) return;
        }
        if (typeof m.return == "function") {
          let {
            value: I
          } = await m.return();
          await I;
        }
      }
      async function v() {
        for (;;) {
          try {
            let {
              value: S,
              done: k
            } = d ? await m.next() : m.next();
            if (k) w.push(null);else {
              let E = S && typeof S.then == "function" ? await S : S;
              if (E === null) throw _ = !1, new a();
              if (w.push(E)) continue;
              _ = !1;
            }
          } catch (S) {
            w.destroy(S);
          }
          break;
        }
      }
      return w;
    }
    e.exports = u;
  }),
  Fn = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        ArrayPrototypeIndexOf: r,
        NumberIsInteger: s,
        NumberIsNaN: o,
        NumberParseInt: i,
        ObjectDefineProperties: n,
        ObjectKeys: a,
        ObjectSetPrototypeOf: u,
        Promise: h,
        SafeSet: p,
        SymbolAsyncDispose: g,
        SymbolAsyncIterator: m,
        Symbol: d
      } = Be();
    e.exports = le, le.ReadableState = ve;
    var {
        EventEmitter: w
      } = (Wt(), Re(Rt)),
      {
        Stream: _,
        prependListener: A
      } = _s(),
      {
        Buffer: v
      } = (De(), Re(Le)),
      {
        addAbortSignal: S
      } = Ln(),
      k = Ct(),
      E = Ge().debuglog("stream", M => {
        E = M;
      }),
      I = Xh(),
      x = ur(),
      {
        getHighWaterMark: T,
        getDefaultHighWaterMark: j
      } = Dn(),
      {
        aggregateTwoErrors: N,
        codes: {
          ERR_INVALID_ARG_TYPE: q,
          ERR_METHOD_NOT_IMPLEMENTED: R,
          ERR_OUT_OF_RANGE: H,
          ERR_STREAM_PUSH_AFTER_EOF: K,
          ERR_STREAM_UNSHIFT_AFTER_END_EVENT: W
        },
        AbortError: ue
      } = $e(),
      {
        validateObject: te
      } = Wr(),
      J = d("kPaused"),
      {
        StringDecoder: oe
      } = ef(),
      z = Zl();
    u(le.prototype, _.prototype), u(le, _);
    var X = () => {},
      {
        errorOrDestroy: B
      } = x,
      re = 1,
      me = 2,
      ie = 4,
      _e = 8,
      Y = 16,
      L = 32,
      se = 64,
      V = 128,
      Q = 256,
      ee = 512,
      ge = 1024,
      ae = 2048,
      U = 4096,
      $ = 8192,
      ne = 16384,
      de = 32768,
      ye = 65536,
      we = 1 << 17,
      G = 1 << 18;
    function ce(M) {
      return {
        enumerable: !1,
        get() {
          return (this.state & M) !== 0;
        },
        set(D) {
          D ? this.state |= M : this.state &= ~M;
        }
      };
    }
    n(ve.prototype, {
      objectMode: ce(re),
      ended: ce(me),
      endEmitted: ce(ie),
      reading: ce(_e),
      constructed: ce(Y),
      sync: ce(L),
      needReadable: ce(se),
      emittedReadable: ce(V),
      readableListening: ce(Q),
      resumeScheduled: ce(ee),
      errorEmitted: ce(ge),
      emitClose: ce(ae),
      autoDestroy: ce(U),
      destroyed: ce($),
      closed: ce(ne),
      closeEmitted: ce(de),
      multiAwaitDrain: ce(ye),
      readingMore: ce(we),
      dataEmitted: ce(G)
    });
    function ve(M, D, Ee) {
      typeof Ee != "boolean" && (Ee = D instanceof mt()), this.state = ae | U | Y | L, M && M.objectMode && (this.state |= re), Ee && M && M.readableObjectMode && (this.state |= re), this.highWaterMark = M ? T(this, M, "readableHighWaterMark", Ee) : j(!1), this.buffer = new I(), this.length = 0, this.pipes = [], this.flowing = null, this[J] = null, M && M.emitClose === !1 && (this.state &= ~ae), M && M.autoDestroy === !1 && (this.state &= ~U), this.errored = null, this.defaultEncoding = M && M.defaultEncoding || "utf8", this.awaitDrainWriters = null, this.decoder = null, this.encoding = null, M && M.encoding && (this.decoder = new oe(M.encoding), this.encoding = M.encoding);
    }
    function le(M) {
      if (!(this instanceof le)) return new le(M);
      let D = this instanceof mt();
      this._readableState = new ve(M, this, D), M && (typeof M.read == "function" && (this._read = M.read), typeof M.destroy == "function" && (this._destroy = M.destroy), typeof M.construct == "function" && (this._construct = M.construct), M.signal && !D && S(M.signal, this)), _.call(this, M), x.construct(this, () => {
        this._readableState.needReadable && C(this, this._readableState);
      });
    }
    le.prototype.destroy = x.destroy, le.prototype._undestroy = x.undestroy, le.prototype._destroy = function (M, D) {
      D(M);
    }, le.prototype[w.captureRejectionSymbol] = function (M) {
      this.destroy(M);
    }, le.prototype[g] = function () {
      let M;
      return this.destroyed || (M = this.readableEnded ? null : new ue(), this.destroy(M)), new h((D, Ee) => k(this, xe => xe && xe !== M ? Ee(xe) : D(null)));
    }, le.prototype.push = function (M, D) {
      return Te(this, M, D, !1);
    }, le.prototype.unshift = function (M, D) {
      return Te(this, M, D, !0);
    };
    function Te(M, D, Ee, xe) {
      E("readableAddChunk", D);
      let Pe = M._readableState,
        Ue;
      if ((Pe.state & re) === 0 && (typeof D == "string" ? (Ee = Ee || Pe.defaultEncoding, Pe.encoding !== Ee && (xe && Pe.encoding ? D = v.from(D, Ee).toString(Pe.encoding) : (D = v.from(D, Ee), Ee = ""))) : D instanceof v ? Ee = "" : _._isUint8Array(D) ? (D = _._uint8ArrayToBuffer(D), Ee = "") : D != null && (Ue = new q("chunk", ["string", "Buffer", "Uint8Array"], D))), Ue) B(M, Ue);else if (D === null) Pe.state &= ~_e, P(M, Pe);else if ((Pe.state & re) !== 0 || D && D.length > 0) {
        if (xe) {
          if ((Pe.state & ie) !== 0) B(M, new W());else {
            if (Pe.destroyed || Pe.errored) return !1;
            b(M, Pe, D, !0);
          }
        } else if (Pe.ended) B(M, new K());else {
          if (Pe.destroyed || Pe.errored) return !1;
          Pe.state &= ~_e, Pe.decoder && !Ee ? (D = Pe.decoder.write(D), Pe.objectMode || D.length !== 0 ? b(M, Pe, D, !1) : C(M, Pe)) : b(M, Pe, D, !1);
        }
      } else xe || (Pe.state &= ~_e, C(M, Pe));
      return !Pe.ended && (Pe.length < Pe.highWaterMark || Pe.length === 0);
    }
    function b(M, D, Ee, xe) {
      D.flowing && D.length === 0 && !D.sync && M.listenerCount("data") > 0 ? ((D.state & ye) !== 0 ? D.awaitDrainWriters.clear() : D.awaitDrainWriters = null, D.dataEmitted = !0, M.emit("data", Ee)) : (D.length += D.objectMode ? 1 : Ee.length, xe ? D.buffer.unshift(Ee) : D.buffer.push(Ee), (D.state & se) !== 0 && O(M)), C(M, D);
    }
    le.prototype.isPaused = function () {
      let M = this._readableState;
      return M[J] === !0 || M.flowing === !1;
    }, le.prototype.setEncoding = function (M) {
      let D = new oe(M);
      this._readableState.decoder = D, this._readableState.encoding = this._readableState.decoder.encoding;
      let Ee = this._readableState.buffer,
        xe = "";
      for (let Pe of Ee) xe += D.write(Pe);
      return Ee.clear(), xe !== "" && Ee.push(xe), this._readableState.length = xe.length, this;
    };
    var f = 1073741824;
    function c(M) {
      if (M > f) throw new H("size", "<= 1GiB", M);
      return M--, M |= M >>> 1, M |= M >>> 2, M |= M >>> 4, M |= M >>> 8, M |= M >>> 16, M++, M;
    }
    function y(M, D) {
      return M <= 0 || D.length === 0 && D.ended ? 0 : (D.state & re) !== 0 ? 1 : o(M) ? D.flowing && D.length ? D.buffer.first().length : D.length : M <= D.length ? M : D.ended ? D.length : 0;
    }
    le.prototype.read = function (M) {
      E("read", M), M === void 0 ? M = NaN : s(M) || (M = i(M, 10));
      let D = this._readableState,
        Ee = M;
      if (M > D.highWaterMark && (D.highWaterMark = c(M)), M !== 0 && (D.state &= ~V), M === 0 && D.needReadable && ((D.highWaterMark !== 0 ? D.length >= D.highWaterMark : D.length > 0) || D.ended)) return E("read: emitReadable", D.length, D.ended), D.length === 0 && D.ended ? it(this) : O(this), null;
      if (M = y(M, D), M === 0 && D.ended) return D.length === 0 && it(this), null;
      let xe = (D.state & se) !== 0;
      if (E("need readable", xe), (D.length === 0 || D.length - M < D.highWaterMark) && (xe = !0, E("length less than watermark", xe)), D.ended || D.reading || D.destroyed || D.errored || !D.constructed) xe = !1, E("reading, ended or constructing", xe);else if (xe) {
        E("do read"), D.state |= _e | L, D.length === 0 && (D.state |= se);
        try {
          this._read(D.highWaterMark);
        } catch (Ue) {
          B(this, Ue);
        }
        D.state &= ~L, D.reading || (M = y(Ee, D));
      }
      let Pe;
      return M > 0 ? Pe = zt(M, D) : Pe = null, Pe === null ? (D.needReadable = D.length <= D.highWaterMark, M = 0) : (D.length -= M, D.multiAwaitDrain ? D.awaitDrainWriters.clear() : D.awaitDrainWriters = null), D.length === 0 && (D.ended || (D.needReadable = !0), Ee !== M && D.ended && it(this)), Pe !== null && !D.errorEmitted && !D.closeEmitted && (D.dataEmitted = !0, this.emit("data", Pe)), Pe;
    };
    function P(M, D) {
      if (E("onEofChunk"), !D.ended) {
        if (D.decoder) {
          let Ee = D.decoder.end();
          Ee && Ee.length && (D.buffer.push(Ee), D.length += D.objectMode ? 1 : Ee.length);
        }
        D.ended = !0, D.sync ? O(M) : (D.needReadable = !1, D.emittedReadable = !0, F(M));
      }
    }
    function O(M) {
      let D = M._readableState;
      E("emitReadable", D.needReadable, D.emittedReadable), D.needReadable = !1, D.emittedReadable || (E("emitReadable", D.flowing), D.emittedReadable = !0, t.nextTick(F, M));
    }
    function F(M) {
      let D = M._readableState;
      E("emitReadable_", D.destroyed, D.length, D.ended), !D.destroyed && !D.errored && (D.length || D.ended) && (M.emit("readable"), D.emittedReadable = !1), D.needReadable = !D.flowing && !D.ended && D.length <= D.highWaterMark, rt(M);
    }
    function C(M, D) {
      !D.readingMore && D.constructed && (D.readingMore = !0, t.nextTick(Z, M, D));
    }
    function Z(M, D) {
      for (; !D.reading && !D.ended && (D.length < D.highWaterMark || D.flowing && D.length === 0);) {
        let Ee = D.length;
        if (E("maybeReadMore read 0"), M.read(0), Ee === D.length) break;
      }
      D.readingMore = !1;
    }
    le.prototype._read = function (M) {
      throw new R("_read()");
    }, le.prototype.pipe = function (M, D) {
      let Ee = this,
        xe = this._readableState;
      xe.pipes.length === 1 && (xe.multiAwaitDrain || (xe.multiAwaitDrain = !0, xe.awaitDrainWriters = new p(xe.awaitDrainWriters ? [xe.awaitDrainWriters] : []))), xe.pipes.push(M), E("pipe count=%d opts=%j", xe.pipes.length, D);
      let Pe = (!D || D.end !== !1) && M !== t.stdout && M !== t.stderr ? ze : Bt;
      xe.endEmitted ? t.nextTick(Pe) : Ee.once("end", Pe), M.on("unpipe", Ue);
      function Ue(st, ft) {
        E("onunpipe"), st === Ee && ft && ft.hasUnpiped === !1 && (ft.hasUnpiped = !0, dr());
      }
      function ze() {
        E("onend"), M.end();
      }
      let Xe,
        pr = !1;
      function dr() {
        E("cleanup"), M.removeListener("close", ot), M.removeListener("finish", St), Xe && M.removeListener("drain", Xe), M.removeListener("error", Mt), M.removeListener("unpipe", Ue), Ee.removeListener("end", ze), Ee.removeListener("end", Bt), Ee.removeListener("data", zr), pr = !0, Xe && xe.awaitDrainWriters && (!M._writableState || M._writableState.needDrain) && Xe();
      }
      function yr() {
        pr || (xe.pipes.length === 1 && xe.pipes[0] === M ? (E("false write response, pause", 0), xe.awaitDrainWriters = M, xe.multiAwaitDrain = !1) : xe.pipes.length > 1 && xe.pipes.includes(M) && (E("false write response, pause", xe.awaitDrainWriters.size), xe.awaitDrainWriters.add(M)), Ee.pause()), Xe || (Xe = Ae(Ee, M), M.on("drain", Xe));
      }
      Ee.on("data", zr);
      function zr(st) {
        E("ondata");
        let ft = M.write(st);
        E("dest.write", ft), ft === !1 && yr();
      }
      function Mt(st) {
        if (E("onerror", st), Bt(), M.removeListener("error", Mt), M.listenerCount("error") === 0) {
          let ft = M._writableState || M._readableState;
          ft && !ft.errorEmitted ? B(M, st) : M.emit("error", st);
        }
      }
      A(M, "error", Mt);
      function ot() {
        M.removeListener("finish", St), Bt();
      }
      M.once("close", ot);
      function St() {
        E("onfinish"), M.removeListener("close", ot), Bt();
      }
      M.once("finish", St);
      function Bt() {
        E("unpipe"), Ee.unpipe(M);
      }
      return M.emit("pipe", Ee), M.writableNeedDrain === !0 ? yr() : xe.flowing || (E("pipe resume"), Ee.resume()), M;
    };
    function Ae(M, D) {
      return function () {
        let Ee = M._readableState;
        Ee.awaitDrainWriters === D ? (E("pipeOnDrain", 1), Ee.awaitDrainWriters = null) : Ee.multiAwaitDrain && (E("pipeOnDrain", Ee.awaitDrainWriters.size), Ee.awaitDrainWriters.delete(D)), (!Ee.awaitDrainWriters || Ee.awaitDrainWriters.size === 0) && M.listenerCount("data") && M.resume();
      };
    }
    le.prototype.unpipe = function (M) {
      let D = this._readableState,
        Ee = {
          hasUnpiped: !1
        };
      if (D.pipes.length === 0) return this;
      if (!M) {
        let Pe = D.pipes;
        D.pipes = [], this.pause();
        for (let Ue = 0; Ue < Pe.length; Ue++) Pe[Ue].emit("unpipe", this, {
          hasUnpiped: !1
        });
        return this;
      }
      let xe = r(D.pipes, M);
      return xe === -1 ? this : (D.pipes.splice(xe, 1), D.pipes.length === 0 && this.pause(), M.emit("unpipe", this, Ee), this);
    }, le.prototype.on = function (M, D) {
      let Ee = _.prototype.on.call(this, M, D),
        xe = this._readableState;
      return M === "data" ? (xe.readableListening = this.listenerCount("readable") > 0, xe.flowing !== !1 && this.resume()) : M === "readable" && !xe.endEmitted && !xe.readableListening && (xe.readableListening = xe.needReadable = !0, xe.flowing = !1, xe.emittedReadable = !1, E("on readable", xe.length, xe.reading), xe.length ? O(this) : xe.reading || t.nextTick(Ie, this)), Ee;
    }, le.prototype.addListener = le.prototype.on, le.prototype.removeListener = function (M, D) {
      let Ee = _.prototype.removeListener.call(this, M, D);
      return M === "readable" && t.nextTick(Se, this), Ee;
    }, le.prototype.off = le.prototype.removeListener, le.prototype.removeAllListeners = function (M) {
      let D = _.prototype.removeAllListeners.apply(this, arguments);
      return (M === "readable" || M === void 0) && t.nextTick(Se, this), D;
    };
    function Se(M) {
      let D = M._readableState;
      D.readableListening = M.listenerCount("readable") > 0, D.resumeScheduled && D[J] === !1 ? D.flowing = !0 : M.listenerCount("data") > 0 ? M.resume() : D.readableListening || (D.flowing = null);
    }
    function Ie(M) {
      E("readable nexttick read 0"), M.read(0);
    }
    le.prototype.resume = function () {
      let M = this._readableState;
      return M.flowing || (E("resume"), M.flowing = !M.readableListening, ke(this, M)), M[J] = !1, this;
    };
    function ke(M, D) {
      D.resumeScheduled || (D.resumeScheduled = !0, t.nextTick(tt, M, D));
    }
    function tt(M, D) {
      E("resume", D.reading), D.reading || M.read(0), D.resumeScheduled = !1, M.emit("resume"), rt(M), D.flowing && !D.reading && M.read(0);
    }
    le.prototype.pause = function () {
      return E("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (E("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState[J] = !0, this;
    };
    function rt(M) {
      let D = M._readableState;
      for (E("flow", D.flowing); D.flowing && M.read() !== null;);
    }
    le.prototype.wrap = function (M) {
      let D = !1;
      M.on("data", xe => {
        !this.push(xe) && M.pause && (D = !0, M.pause());
      }), M.on("end", () => {
        this.push(null);
      }), M.on("error", xe => {
        B(this, xe);
      }), M.on("close", () => {
        this.destroy();
      }), M.on("destroy", () => {
        this.destroy();
      }), this._read = () => {
        D && M.resume && (D = !1, M.resume());
      };
      let Ee = a(M);
      for (let xe = 1; xe < Ee.length; xe++) {
        let Pe = Ee[xe];
        this[Pe] === void 0 && typeof M[Pe] == "function" && (this[Pe] = M[Pe].bind(M));
      }
      return this;
    }, le.prototype[m] = function () {
      return Fe(this);
    }, le.prototype.iterator = function (M) {
      return M !== void 0 && te(M, "options"), Fe(this, M);
    };
    function Fe(M, D) {
      typeof M.read != "function" && (M = le.wrap(M, {
        objectMode: !0
      }));
      let Ee = nt(M, D);
      return Ee.stream = M, Ee;
    }
    async function* nt(M, D) {
      let Ee = X;
      function xe(ze) {
        this === M ? (Ee(), Ee = X) : Ee = ze;
      }
      M.on("readable", xe);
      let Pe,
        Ue = k(M, {
          writable: !1
        }, ze => {
          Pe = ze ? N(Pe, ze) : null, Ee(), Ee = X;
        });
      try {
        for (;;) {
          let ze = M.destroyed ? null : M.read();
          if (ze !== null) yield ze;else {
            if (Pe) throw Pe;
            if (Pe === null) return;
            await new h(xe);
          }
        }
      } catch (ze) {
        throw Pe = N(Pe, ze), Pe;
      } finally {
        (Pe || D?.destroyOnReturn !== !1) && (Pe === void 0 || M._readableState.autoDestroy) ? x.destroyer(M, null) : (M.off("readable", xe), Ue());
      }
    }
    n(le.prototype, {
      readable: {
        __proto__: null,
        get() {
          let M = this._readableState;
          return !!M && M.readable !== !1 && !M.destroyed && !M.errorEmitted && !M.endEmitted;
        },
        set(M) {
          this._readableState && (this._readableState.readable = !!M);
        }
      },
      readableDidRead: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.dataEmitted;
        }
      },
      readableAborted: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return !!(this._readableState.readable !== !1 && (this._readableState.destroyed || this._readableState.errored) && !this._readableState.endEmitted);
        }
      },
      readableHighWaterMark: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.highWaterMark;
        }
      },
      readableBuffer: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState && this._readableState.buffer;
        }
      },
      readableFlowing: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.flowing;
        },
        set: function (M) {
          this._readableState && (this._readableState.flowing = M);
        }
      },
      readableLength: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState.length;
        }
      },
      readableObjectMode: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.objectMode : !1;
        }
      },
      readableEncoding: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.encoding : null;
        }
      },
      errored: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.errored : null;
        }
      },
      closed: {
        __proto__: null,
        get() {
          return this._readableState ? this._readableState.closed : !1;
        }
      },
      destroyed: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.destroyed : !1;
        },
        set(M) {
          this._readableState && (this._readableState.destroyed = M);
        }
      },
      readableEnded: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.endEmitted : !1;
        }
      }
    }), n(ve.prototype, {
      pipesCount: {
        __proto__: null,
        get() {
          return this.pipes.length;
        }
      },
      paused: {
        __proto__: null,
        get() {
          return this[J] !== !1;
        },
        set(M) {
          this[J] = !!M;
        }
      }
    }), le._fromList = zt;
    function zt(M, D) {
      if (D.length === 0) return null;
      let Ee;
      return D.objectMode ? Ee = D.buffer.shift() : !M || M >= D.length ? (D.decoder ? Ee = D.buffer.join("") : D.buffer.length === 1 ? Ee = D.buffer.first() : Ee = D.buffer.concat(D.length), D.buffer.clear()) : Ee = D.buffer.consume(M, D.decoder), Ee;
    }
    function it(M) {
      let D = M._readableState;
      E("endReadable", D.endEmitted), D.endEmitted || (D.ended = !0, t.nextTick(Je, D, M));
    }
    function Je(M, D) {
      if (E("endReadableNT", M.endEmitted, M.length), !M.errored && !M.closeEmitted && !M.endEmitted && M.length === 0) {
        if (M.endEmitted = !0, D.emit("end"), D.writable && D.allowHalfOpen === !1) t.nextTick(Kr, D);else if (M.autoDestroy) {
          let Ee = D._writableState;
          (!Ee || Ee.autoDestroy && (Ee.finished || Ee.writable === !1)) && D.destroy();
        }
      }
    }
    function Kr(M) {
      M.writable && !M.writableEnded && !M.destroyed && M.end();
    }
    le.from = function (M, D) {
      return z(le, M, D);
    };
    var $t;
    function fr() {
      return $t === void 0 && ($t = {}), $t;
    }
    le.fromWeb = function (M, D) {
      return fr().newStreamReadableFromReadableStream(M, D);
    }, le.toWeb = function (M, D) {
      return fr().newReadableStreamFromStreamReadable(M, D);
    }, le.wrap = function (M, D) {
      var Ee, xe;
      return new le({
        objectMode: (Ee = (xe = M.readableObjectMode) !== null && xe !== void 0 ? xe : M.objectMode) !== null && Ee !== void 0 ? Ee : !0,
        ...D,
        destroy(Pe, Ue) {
          x.destroyer(M, Pe), Ue(Pe);
        }
      }).wrap(M);
    };
  }),
  Es = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        ArrayPrototypeSlice: r,
        Error: s,
        FunctionPrototypeSymbolHasInstance: o,
        ObjectDefineProperty: i,
        ObjectDefineProperties: n,
        ObjectSetPrototypeOf: a,
        StringPrototypeToLowerCase: u,
        Symbol: h,
        SymbolHasInstance: p
      } = Be();
    e.exports = te, te.WritableState = W;
    var {
        EventEmitter: g
      } = (Wt(), Re(Rt)),
      m = _s().Stream,
      {
        Buffer: d
      } = (De(), Re(Le)),
      w = ur(),
      {
        addAbortSignal: _
      } = Ln(),
      {
        getHighWaterMark: A,
        getDefaultHighWaterMark: v
      } = Dn(),
      {
        ERR_INVALID_ARG_TYPE: S,
        ERR_METHOD_NOT_IMPLEMENTED: k,
        ERR_MULTIPLE_CALLBACK: E,
        ERR_STREAM_CANNOT_PIPE: I,
        ERR_STREAM_DESTROYED: x,
        ERR_STREAM_ALREADY_FINISHED: T,
        ERR_STREAM_NULL_VALUES: j,
        ERR_STREAM_WRITE_AFTER_END: N,
        ERR_UNKNOWN_ENCODING: q
      } = $e().codes,
      {
        errorOrDestroy: R
      } = w;
    a(te.prototype, m.prototype), a(te, m);
    function H() {}
    var K = h("kOnFinished");
    function W(U, $, ne) {
      typeof ne != "boolean" && (ne = $ instanceof mt()), this.objectMode = !!(U && U.objectMode), ne && (this.objectMode = this.objectMode || !!(U && U.writableObjectMode)), this.highWaterMark = U ? A(this, U, "writableHighWaterMark", ne) : v(!1), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
      let de = !!(U && U.decodeStrings === !1);
      this.decodeStrings = !de, this.defaultEncoding = U && U.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = B.bind(void 0, $), this.writecb = null, this.writelen = 0, this.afterWriteTickInfo = null, ue(this), this.pendingcb = 0, this.constructed = !0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = !U || U.emitClose !== !1, this.autoDestroy = !U || U.autoDestroy !== !1, this.errored = null, this.closed = !1, this.closeEmitted = !1, this[K] = [];
    }
    function ue(U) {
      U.buffered = [], U.bufferedIndex = 0, U.allBuffers = !0, U.allNoop = !0;
    }
    W.prototype.getBuffer = function () {
      return r(this.buffered, this.bufferedIndex);
    }, i(W.prototype, "bufferedRequestCount", {
      __proto__: null,
      get() {
        return this.buffered.length - this.bufferedIndex;
      }
    });
    function te(U) {
      let $ = this instanceof mt();
      if (!$ && !o(te, this)) return new te(U);
      this._writableState = new W(U, this, $), U && (typeof U.write == "function" && (this._write = U.write), typeof U.writev == "function" && (this._writev = U.writev), typeof U.destroy == "function" && (this._destroy = U.destroy), typeof U.final == "function" && (this._final = U.final), typeof U.construct == "function" && (this._construct = U.construct), U.signal && _(U.signal, this)), m.call(this, U), w.construct(this, () => {
        let ne = this._writableState;
        ne.writing || _e(this, ne), V(this, ne);
      });
    }
    i(te, p, {
      __proto__: null,
      value: function (U) {
        return o(this, U) ? !0 : this !== te ? !1 : U && U._writableState instanceof W;
      }
    }), te.prototype.pipe = function () {
      R(this, new I());
    };
    function J(U, $, ne, de) {
      let ye = U._writableState;
      if (typeof ne == "function") de = ne, ne = ye.defaultEncoding;else {
        if (!ne) ne = ye.defaultEncoding;else if (ne !== "buffer" && !d.isEncoding(ne)) throw new q(ne);
        typeof de != "function" && (de = H);
      }
      if ($ === null) throw new j();
      if (!ye.objectMode) if (typeof $ == "string") ye.decodeStrings !== !1 && ($ = d.from($, ne), ne = "buffer");else if ($ instanceof d) ne = "buffer";else if (m._isUint8Array($)) $ = m._uint8ArrayToBuffer($), ne = "buffer";else throw new S("chunk", ["string", "Buffer", "Uint8Array"], $);
      let we;
      return ye.ending ? we = new N() : ye.destroyed && (we = new x("write")), we ? (t.nextTick(de, we), R(U, we, !0), we) : (ye.pendingcb++, oe(U, ye, $, ne, de));
    }
    te.prototype.write = function (U, $, ne) {
      return J(this, U, $, ne) === !0;
    }, te.prototype.cork = function () {
      this._writableState.corked++;
    }, te.prototype.uncork = function () {
      let U = this._writableState;
      U.corked && (U.corked--, U.writing || _e(this, U));
    }, te.prototype.setDefaultEncoding = function (U) {
      if (typeof U == "string" && (U = u(U)), !d.isEncoding(U)) throw new q(U);
      return this._writableState.defaultEncoding = U, this;
    };
    function oe(U, $, ne, de, ye) {
      let we = $.objectMode ? 1 : ne.length;
      $.length += we;
      let G = $.length < $.highWaterMark;
      return G || ($.needDrain = !0), $.writing || $.corked || $.errored || !$.constructed ? ($.buffered.push({
        chunk: ne,
        encoding: de,
        callback: ye
      }), $.allBuffers && de !== "buffer" && ($.allBuffers = !1), $.allNoop && ye !== H && ($.allNoop = !1)) : ($.writelen = we, $.writecb = ye, $.writing = !0, $.sync = !0, U._write(ne, de, $.onwrite), $.sync = !1), G && !$.errored && !$.destroyed;
    }
    function z(U, $, ne, de, ye, we, G) {
      $.writelen = de, $.writecb = G, $.writing = !0, $.sync = !0, $.destroyed ? $.onwrite(new x("write")) : ne ? U._writev(ye, $.onwrite) : U._write(ye, we, $.onwrite), $.sync = !1;
    }
    function X(U, $, ne, de) {
      --$.pendingcb, de(ne), ie($), R(U, ne);
    }
    function B(U, $) {
      let ne = U._writableState,
        de = ne.sync,
        ye = ne.writecb;
      if (typeof ye != "function") {
        R(U, new E());
        return;
      }
      ne.writing = !1, ne.writecb = null, ne.length -= ne.writelen, ne.writelen = 0, $ ? ($.stack, ne.errored || (ne.errored = $), U._readableState && !U._readableState.errored && (U._readableState.errored = $), de ? t.nextTick(X, U, ne, $, ye) : X(U, ne, $, ye)) : (ne.buffered.length > ne.bufferedIndex && _e(U, ne), de ? ne.afterWriteTickInfo !== null && ne.afterWriteTickInfo.cb === ye ? ne.afterWriteTickInfo.count++ : (ne.afterWriteTickInfo = {
        count: 1,
        cb: ye,
        stream: U,
        state: ne
      }, t.nextTick(re, ne.afterWriteTickInfo)) : me(U, ne, 1, ye));
    }
    function re({
      stream: U,
      state: $,
      count: ne,
      cb: de
    }) {
      return $.afterWriteTickInfo = null, me(U, $, ne, de);
    }
    function me(U, $, ne, de) {
      for (!$.ending && !U.destroyed && $.length === 0 && $.needDrain && ($.needDrain = !1, U.emit("drain")); ne-- > 0;) $.pendingcb--, de();
      $.destroyed && ie($), V(U, $);
    }
    function ie(U) {
      if (U.writing) return;
      for (let ye = U.bufferedIndex; ye < U.buffered.length; ++ye) {
        var $;
        let {
            chunk: we,
            callback: G
          } = U.buffered[ye],
          ce = U.objectMode ? 1 : we.length;
        U.length -= ce, G(($ = U.errored) !== null && $ !== void 0 ? $ : new x("write"));
      }
      let ne = U[K].splice(0);
      for (let ye = 0; ye < ne.length; ye++) {
        var de;
        ne[ye]((de = U.errored) !== null && de !== void 0 ? de : new x("end"));
      }
      ue(U);
    }
    function _e(U, $) {
      if ($.corked || $.bufferProcessing || $.destroyed || !$.constructed) return;
      let {
          buffered: ne,
          bufferedIndex: de,
          objectMode: ye
        } = $,
        we = ne.length - de;
      if (!we) return;
      let G = de;
      if ($.bufferProcessing = !0, we > 1 && U._writev) {
        $.pendingcb -= we - 1;
        let ce = $.allNoop ? H : le => {
            for (let Te = G; Te < ne.length; ++Te) ne[Te].callback(le);
          },
          ve = $.allNoop && G === 0 ? ne : r(ne, G);
        ve.allBuffers = $.allBuffers, z(U, $, !0, $.length, ve, "", ce), ue($);
      } else {
        do {
          let {
            chunk: ce,
            encoding: ve,
            callback: le
          } = ne[G];
          ne[G++] = null;
          let Te = ye ? 1 : ce.length;
          z(U, $, !1, Te, ce, ve, le);
        } while (G < ne.length && !$.writing);
        G === ne.length ? ue($) : G > 256 ? (ne.splice(0, G), $.bufferedIndex = 0) : $.bufferedIndex = G;
      }
      $.bufferProcessing = !1;
    }
    te.prototype._write = function (U, $, ne) {
      if (this._writev) this._writev([{
        chunk: U,
        encoding: $
      }], ne);else throw new k("_write()");
    }, te.prototype._writev = null, te.prototype.end = function (U, $, ne) {
      let de = this._writableState;
      typeof U == "function" ? (ne = U, U = null, $ = null) : typeof $ == "function" && (ne = $, $ = null);
      let ye;
      if (U != null) {
        let we = J(this, U, $);
        we instanceof s && (ye = we);
      }
      return de.corked && (de.corked = 1, this.uncork()), ye || (!de.errored && !de.ending ? (de.ending = !0, V(this, de, !0), de.ended = !0) : de.finished ? ye = new T("end") : de.destroyed && (ye = new x("end"))), typeof ne == "function" && (ye || de.finished ? t.nextTick(ne, ye) : de[K].push(ne)), this;
    };
    function Y(U) {
      return U.ending && !U.destroyed && U.constructed && U.length === 0 && !U.errored && U.buffered.length === 0 && !U.finished && !U.writing && !U.errorEmitted && !U.closeEmitted;
    }
    function L(U, $) {
      let ne = !1;
      function de(ye) {
        if (ne) {
          R(U, ye ?? E());
          return;
        }
        if (ne = !0, $.pendingcb--, ye) {
          let we = $[K].splice(0);
          for (let G = 0; G < we.length; G++) we[G](ye);
          R(U, ye, $.sync);
        } else Y($) && ($.prefinished = !0, U.emit("prefinish"), $.pendingcb++, t.nextTick(Q, U, $));
      }
      $.sync = !0, $.pendingcb++;
      try {
        U._final(de);
      } catch (ye) {
        de(ye);
      }
      $.sync = !1;
    }
    function se(U, $) {
      !$.prefinished && !$.finalCalled && (typeof U._final == "function" && !$.destroyed ? ($.finalCalled = !0, L(U, $)) : ($.prefinished = !0, U.emit("prefinish")));
    }
    function V(U, $, ne) {
      Y($) && (se(U, $), $.pendingcb === 0 && (ne ? ($.pendingcb++, t.nextTick((de, ye) => {
        Y(ye) ? Q(de, ye) : ye.pendingcb--;
      }, U, $)) : Y($) && ($.pendingcb++, Q(U, $))));
    }
    function Q(U, $) {
      $.pendingcb--, $.finished = !0;
      let ne = $[K].splice(0);
      for (let de = 0; de < ne.length; de++) ne[de]();
      if (U.emit("finish"), $.autoDestroy) {
        let de = U._readableState;
        (!de || de.autoDestroy && (de.endEmitted || de.readable === !1)) && U.destroy();
      }
    }
    n(te.prototype, {
      closed: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.closed : !1;
        }
      },
      destroyed: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.destroyed : !1;
        },
        set(U) {
          this._writableState && (this._writableState.destroyed = U);
        }
      },
      writable: {
        __proto__: null,
        get() {
          let U = this._writableState;
          return !!U && U.writable !== !1 && !U.destroyed && !U.errored && !U.ending && !U.ended;
        },
        set(U) {
          this._writableState && (this._writableState.writable = !!U);
        }
      },
      writableFinished: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.finished : !1;
        }
      },
      writableObjectMode: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.objectMode : !1;
        }
      },
      writableBuffer: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.getBuffer();
        }
      },
      writableEnded: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.ending : !1;
        }
      },
      writableNeedDrain: {
        __proto__: null,
        get() {
          let U = this._writableState;
          return U ? !U.destroyed && !U.ending && U.needDrain : !1;
        }
      },
      writableHighWaterMark: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.highWaterMark;
        }
      },
      writableCorked: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.corked : 0;
        }
      },
      writableLength: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.length;
        }
      },
      errored: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._writableState ? this._writableState.errored : null;
        }
      },
      writableAborted: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return !!(this._writableState.writable !== !1 && (this._writableState.destroyed || this._writableState.errored) && !this._writableState.finished);
        }
      }
    });
    var ee = w.destroy;
    te.prototype.destroy = function (U, $) {
      let ne = this._writableState;
      return !ne.destroyed && (ne.bufferedIndex < ne.buffered.length || ne[K].length) && t.nextTick(ie, ne), ee.call(this, U, $), this;
    }, te.prototype._undestroy = w.undestroy, te.prototype._destroy = function (U, $) {
      $(U);
    }, te.prototype[g.captureRejectionSymbol] = function (U) {
      this.destroy(U);
    };
    var ge;
    function ae() {
      return ge === void 0 && (ge = {}), ge;
    }
    te.fromWeb = function (U, $) {
      return ae().newStreamWritableFromWritableStream(U, $);
    }, te.toWeb = function (U) {
      return ae().newWritableStreamFromStreamWritable(U);
    };
  }),
  tf = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      r = (De(), Re(Le)),
      {
        isReadable: s,
        isWritable: o,
        isIterable: i,
        isNodeStream: n,
        isReadableNodeStream: a,
        isWritableNodeStream: u,
        isDuplexNodeStream: h,
        isReadableStream: p,
        isWritableStream: g
      } = vt(),
      m = Ct(),
      {
        AbortError: d,
        codes: {
          ERR_INVALID_ARG_TYPE: w,
          ERR_INVALID_RETURN_VALUE: _
        }
      } = $e(),
      {
        destroyer: A
      } = ur(),
      v = mt(),
      S = Fn(),
      k = Es(),
      {
        createDeferredPromise: E
      } = Ge(),
      I = Zl(),
      x = globalThis.Blob || r.Blob,
      T = typeof x < "u" ? function (K) {
        return K instanceof x;
      } : function (K) {
        return !1;
      },
      j = globalThis.AbortController || Mr().AbortController,
      {
        FunctionPrototypeCall: N
      } = Be(),
      q = class extends v {
        constructor(K) {
          super(K), K?.readable === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), K?.writable === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0);
        }
      };
    e.exports = function K(W, ue) {
      if (h(W)) return W;
      if (a(W)) return H({
        readable: W
      });
      if (u(W)) return H({
        writable: W
      });
      if (n(W)) return H({
        writable: !1,
        readable: !1
      });
      if (p(W)) return H({
        readable: S.fromWeb(W)
      });
      if (g(W)) return H({
        writable: k.fromWeb(W)
      });
      if (typeof W == "function") {
        let {
          value: J,
          write: oe,
          final: z,
          destroy: X
        } = R(W);
        if (i(J)) return I(q, J, {
          objectMode: !0,
          write: oe,
          final: z,
          destroy: X
        });
        let B = J?.then;
        if (typeof B == "function") {
          let re,
            me = N(B, J, ie => {
              if (ie != null) throw new _("nully", "body", ie);
            }, ie => {
              A(re, ie);
            });
          return re = new q({
            objectMode: !0,
            readable: !1,
            write: oe,
            final(ie) {
              z(async () => {
                try {
                  await me, t.nextTick(ie, null);
                } catch (_e) {
                  t.nextTick(ie, _e);
                }
              });
            },
            destroy: X
          });
        }
        throw new _("Iterable, AsyncIterable or AsyncFunction", ue, J);
      }
      if (T(W)) return K(W.arrayBuffer());
      if (i(W)) return I(q, W, {
        objectMode: !0,
        writable: !1
      });
      if (p(W?.readable) && g(W?.writable)) return q.fromWeb(W);
      if (typeof W?.writable == "object" || typeof W?.readable == "object") {
        let J = W != null && W.readable ? a(W?.readable) ? W?.readable : K(W.readable) : void 0,
          oe = W != null && W.writable ? u(W?.writable) ? W?.writable : K(W.writable) : void 0;
        return H({
          readable: J,
          writable: oe
        });
      }
      let te = W?.then;
      if (typeof te == "function") {
        let J;
        return N(te, W, oe => {
          oe != null && J.push(oe), J.push(null);
        }, oe => {
          A(J, oe);
        }), J = new q({
          objectMode: !0,
          writable: !1,
          read() {}
        });
      }
      throw new w(ue, ["Blob", "ReadableStream", "WritableStream", "Stream", "Iterable", "AsyncIterable", "Function", "{ readable, writable } pair", "Promise"], W);
    };
    function R(K) {
      let {
          promise: W,
          resolve: ue
        } = E(),
        te = new j(),
        J = te.signal;
      return {
        value: K(async function* () {
          for (;;) {
            let oe = W;
            W = null;
            let {
              chunk: z,
              done: X,
              cb: B
            } = await oe;
            if (t.nextTick(B), X) return;
            if (J.aborted) throw new d(void 0, {
              cause: J.reason
            });
            ({
              promise: W,
              resolve: ue
            } = E()), yield z;
          }
        }(), {
          signal: J
        }),
        write(oe, z, X) {
          let B = ue;
          ue = null, B({
            chunk: oe,
            done: !1,
            cb: X
          });
        },
        final(oe) {
          let z = ue;
          ue = null, z({
            done: !0,
            cb: oe
          });
        },
        destroy(oe, z) {
          te.abort(), z(oe);
        }
      };
    }
    function H(K) {
      let W = K.readable && typeof K.readable.read != "function" ? S.wrap(K.readable) : K.readable,
        ue = K.writable,
        te = !!s(W),
        J = !!o(ue),
        oe,
        z,
        X,
        B,
        re;
      function me(ie) {
        let _e = B;
        B = null, _e ? _e(ie) : ie && re.destroy(ie);
      }
      return re = new q({
        readableObjectMode: !!(W != null && W.readableObjectMode),
        writableObjectMode: !!(ue != null && ue.writableObjectMode),
        readable: te,
        writable: J
      }), J && (m(ue, ie => {
        J = !1, ie && A(W, ie), me(ie);
      }), re._write = function (ie, _e, Y) {
        ue.write(ie, _e) ? Y() : oe = Y;
      }, re._final = function (ie) {
        ue.end(), z = ie;
      }, ue.on("drain", function () {
        if (oe) {
          let ie = oe;
          oe = null, ie();
        }
      }), ue.on("finish", function () {
        if (z) {
          let ie = z;
          z = null, ie();
        }
      })), te && (m(W, ie => {
        te = !1, ie && A(W, ie), me(ie);
      }), W.on("readable", function () {
        if (X) {
          let ie = X;
          X = null, ie();
        }
      }), W.on("end", function () {
        re.push(null);
      }), re._read = function () {
        for (;;) {
          let ie = W.read();
          if (ie === null) {
            X = re._read;
            return;
          }
          if (!re.push(ie)) return;
        }
      }), re._destroy = function (ie, _e) {
        !ie && B !== null && (ie = new d()), X = null, oe = null, z = null, B === null ? _e(ie) : (B = _e, A(ue, ie), A(W, ie));
      }, re;
    }
  }),
  mt = be((l, e) => {
    he(), pe(), fe();
    var {
      ObjectDefineProperties: t,
      ObjectGetOwnPropertyDescriptor: r,
      ObjectKeys: s,
      ObjectSetPrototypeOf: o
    } = Be();
    e.exports = a;
    var i = Fn(),
      n = Es();
    o(a.prototype, i.prototype), o(a, i);
    {
      let g = s(n.prototype);
      for (let m = 0; m < g.length; m++) {
        let d = g[m];
        a.prototype[d] || (a.prototype[d] = n.prototype[d]);
      }
    }
    function a(g) {
      if (!(this instanceof a)) return new a(g);
      i.call(this, g), n.call(this, g), g ? (this.allowHalfOpen = g.allowHalfOpen !== !1, g.readable === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), g.writable === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0)) : this.allowHalfOpen = !0;
    }
    t(a.prototype, {
      writable: {
        __proto__: null,
        ...r(n.prototype, "writable")
      },
      writableHighWaterMark: {
        __proto__: null,
        ...r(n.prototype, "writableHighWaterMark")
      },
      writableObjectMode: {
        __proto__: null,
        ...r(n.prototype, "writableObjectMode")
      },
      writableBuffer: {
        __proto__: null,
        ...r(n.prototype, "writableBuffer")
      },
      writableLength: {
        __proto__: null,
        ...r(n.prototype, "writableLength")
      },
      writableFinished: {
        __proto__: null,
        ...r(n.prototype, "writableFinished")
      },
      writableCorked: {
        __proto__: null,
        ...r(n.prototype, "writableCorked")
      },
      writableEnded: {
        __proto__: null,
        ...r(n.prototype, "writableEnded")
      },
      writableNeedDrain: {
        __proto__: null,
        ...r(n.prototype, "writableNeedDrain")
      },
      destroyed: {
        __proto__: null,
        get() {
          return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
        },
        set(g) {
          this._readableState && this._writableState && (this._readableState.destroyed = g, this._writableState.destroyed = g);
        }
      }
    });
    var u;
    function h() {
      return u === void 0 && (u = {}), u;
    }
    a.fromWeb = function (g, m) {
      return h().newStreamDuplexFromReadableWritablePair(g, m);
    }, a.toWeb = function (g) {
      return h().newReadableWritablePairFromDuplex(g);
    };
    var p;
    a.from = function (g) {
      return p || (p = tf()), p(g, "body");
    };
  }),
  eu = be((l, e) => {
    he(), pe(), fe();
    var {
      ObjectSetPrototypeOf: t,
      Symbol: r
    } = Be();
    e.exports = a;
    var {
        ERR_METHOD_NOT_IMPLEMENTED: s
      } = $e().codes,
      o = mt(),
      {
        getHighWaterMark: i
      } = Dn();
    t(a.prototype, o.prototype), t(a, o);
    var n = r("kCallback");
    function a(p) {
      if (!(this instanceof a)) return new a(p);
      let g = p ? i(this, p, "readableHighWaterMark", !0) : null;
      g === 0 && (p = {
        ...p,
        highWaterMark: null,
        readableHighWaterMark: g,
        writableHighWaterMark: p.writableHighWaterMark || 0
      }), o.call(this, p), this._readableState.sync = !1, this[n] = null, p && (typeof p.transform == "function" && (this._transform = p.transform), typeof p.flush == "function" && (this._flush = p.flush)), this.on("prefinish", h);
    }
    function u(p) {
      typeof this._flush == "function" && !this.destroyed ? this._flush((g, m) => {
        if (g) {
          p ? p(g) : this.destroy(g);
          return;
        }
        m != null && this.push(m), this.push(null), p && p();
      }) : (this.push(null), p && p());
    }
    function h() {
      this._final !== u && u.call(this);
    }
    a.prototype._final = u, a.prototype._transform = function (p, g, m) {
      throw new s("_transform()");
    }, a.prototype._write = function (p, g, m) {
      let d = this._readableState,
        w = this._writableState,
        _ = d.length;
      this._transform(p, g, (A, v) => {
        if (A) {
          m(A);
          return;
        }
        v != null && this.push(v), w.ended || _ === d.length || d.length < d.highWaterMark ? m() : this[n] = m;
      });
    }, a.prototype._read = function () {
      if (this[n]) {
        let p = this[n];
        this[n] = null, p();
      }
    };
  }),
  tu = be((l, e) => {
    he(), pe(), fe();
    var {
      ObjectSetPrototypeOf: t
    } = Be();
    e.exports = s;
    var r = eu();
    t(s.prototype, r.prototype), t(s, r);
    function s(o) {
      if (!(this instanceof s)) return new s(o);
      r.call(this, o);
    }
    s.prototype._transform = function (o, i, n) {
      n(null, o);
    };
  }),
  Ss = be((l, e) => {
    he(), pe(), fe();
    var t = qt(),
      {
        ArrayIsArray: r,
        Promise: s,
        SymbolAsyncIterator: o,
        SymbolDispose: i
      } = Be(),
      n = Ct(),
      {
        once: a
      } = Ge(),
      u = ur(),
      h = mt(),
      {
        aggregateTwoErrors: p,
        codes: {
          ERR_INVALID_ARG_TYPE: g,
          ERR_INVALID_RETURN_VALUE: m,
          ERR_MISSING_ARGS: d,
          ERR_STREAM_DESTROYED: w,
          ERR_STREAM_PREMATURE_CLOSE: _
        },
        AbortError: A
      } = $e(),
      {
        validateFunction: v,
        validateAbortSignal: S
      } = Wr(),
      {
        isIterable: k,
        isReadable: E,
        isReadableNodeStream: I,
        isNodeStream: x,
        isTransformStream: T,
        isWebStream: j,
        isReadableStream: N,
        isReadableFinished: q
      } = vt(),
      R = globalThis.AbortController || Mr().AbortController,
      H,
      K,
      W;
    function ue(ie, _e, Y) {
      let L = !1;
      ie.on("close", () => {
        L = !0;
      });
      let se = n(ie, {
        readable: _e,
        writable: Y
      }, V => {
        L = !V;
      });
      return {
        destroy: V => {
          L || (L = !0, u.destroyer(ie, V || new w("pipe")));
        },
        cleanup: se
      };
    }
    function te(ie) {
      return v(ie[ie.length - 1], "streams[stream.length - 1]"), ie.pop();
    }
    function J(ie) {
      if (k(ie)) return ie;
      if (I(ie)) return oe(ie);
      throw new g("val", ["Readable", "Iterable", "AsyncIterable"], ie);
    }
    async function* oe(ie) {
      K || (K = Fn()), yield* K.prototype[o].call(ie);
    }
    async function z(ie, _e, Y, {
      end: L
    }) {
      let se,
        V = null,
        Q = ae => {
          if (ae && (se = ae), V) {
            let U = V;
            V = null, U();
          }
        },
        ee = () => new s((ae, U) => {
          se ? U(se) : V = () => {
            se ? U(se) : ae();
          };
        });
      _e.on("drain", Q);
      let ge = n(_e, {
        readable: !1
      }, Q);
      try {
        _e.writableNeedDrain && (await ee());
        for await (let ae of ie) _e.write(ae) || (await ee());
        L && (_e.end(), await ee()), Y();
      } catch (ae) {
        Y(se !== ae ? p(se, ae) : ae);
      } finally {
        ge(), _e.off("drain", Q);
      }
    }
    async function X(ie, _e, Y, {
      end: L
    }) {
      T(_e) && (_e = _e.writable);
      let se = _e.getWriter();
      try {
        for await (let V of ie) await se.ready, se.write(V).catch(() => {});
        await se.ready, L && (await se.close()), Y();
      } catch (V) {
        try {
          await se.abort(V), Y(V);
        } catch (Q) {
          Y(Q);
        }
      }
    }
    function B(...ie) {
      return re(ie, a(te(ie)));
    }
    function re(ie, _e, Y) {
      if (ie.length === 1 && r(ie[0]) && (ie = ie[0]), ie.length < 2) throw new d("streams");
      let L = new R(),
        se = L.signal,
        V = Y?.signal,
        Q = [];
      S(V, "options.signal");
      function ee() {
        ye(new A());
      }
      W = W || Ge().addAbortListener;
      let ge;
      V && (ge = W(V, ee));
      let ae,
        U,
        $ = [],
        ne = 0;
      function de(ve) {
        ye(ve, --ne === 0);
      }
      function ye(ve, le) {
        var Te;
        if (ve && (!ae || ae.code === "ERR_STREAM_PREMATURE_CLOSE") && (ae = ve), !(!ae && !le)) {
          for (; $.length;) $.shift()(ae);
          (Te = ge) === null || Te === void 0 || Te[i](), L.abort(), le && (ae || Q.forEach(b => b()), t.nextTick(_e, ae, U));
        }
      }
      let we;
      for (let ve = 0; ve < ie.length; ve++) {
        let le = ie[ve],
          Te = ve < ie.length - 1,
          b = ve > 0,
          f = Te || Y?.end !== !1,
          c = ve === ie.length - 1;
        if (x(le)) {
          let y = function (P) {
            P && P.name !== "AbortError" && P.code !== "ERR_STREAM_PREMATURE_CLOSE" && de(P);
          };
          if (f) {
            let {
              destroy: P,
              cleanup: O
            } = ue(le, Te, b);
            $.push(P), E(le) && c && Q.push(O);
          }
          le.on("error", y), E(le) && c && Q.push(() => {
            le.removeListener("error", y);
          });
        }
        if (ve === 0) {
          if (typeof le == "function") {
            if (we = le({
              signal: se
            }), !k(we)) throw new m("Iterable, AsyncIterable or Stream", "source", we);
          } else k(le) || I(le) || T(le) ? we = le : we = h.from(le);
        } else if (typeof le == "function") {
          if (T(we)) {
            var G;
            we = J((G = we) === null || G === void 0 ? void 0 : G.readable);
          } else we = J(we);
          if (we = le(we, {
            signal: se
          }), Te) {
            if (!k(we, !0)) throw new m("AsyncIterable", `transform[${ve - 1}]`, we);
          } else {
            var ce;
            H || (H = tu());
            let y = new H({
                objectMode: !0
              }),
              P = (ce = we) === null || ce === void 0 ? void 0 : ce.then;
            if (typeof P == "function") ne++, P.call(we, C => {
              U = C, C != null && y.write(C), f && y.end(), t.nextTick(de);
            }, C => {
              y.destroy(C), t.nextTick(de, C);
            });else if (k(we, !0)) ne++, z(we, y, de, {
              end: f
            });else if (N(we) || T(we)) {
              let C = we.readable || we;
              ne++, z(C, y, de, {
                end: f
              });
            } else throw new m("AsyncIterable or Promise", "destination", we);
            we = y;
            let {
              destroy: O,
              cleanup: F
            } = ue(we, !1, !0);
            $.push(O), c && Q.push(F);
          }
        } else if (x(le)) {
          if (I(we)) {
            ne += 2;
            let y = me(we, le, de, {
              end: f
            });
            E(le) && c && Q.push(y);
          } else if (T(we) || N(we)) {
            let y = we.readable || we;
            ne++, z(y, le, de, {
              end: f
            });
          } else if (k(we)) ne++, z(we, le, de, {
            end: f
          });else throw new g("val", ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"], we);
          we = le;
        } else if (j(le)) {
          if (I(we)) ne++, X(J(we), le, de, {
            end: f
          });else if (N(we) || k(we)) ne++, X(we, le, de, {
            end: f
          });else if (T(we)) ne++, X(we.readable, le, de, {
            end: f
          });else throw new g("val", ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"], we);
          we = le;
        } else we = h.from(le);
      }
      return (se != null && se.aborted || V != null && V.aborted) && t.nextTick(ee), we;
    }
    function me(ie, _e, Y, {
      end: L
    }) {
      let se = !1;
      if (_e.on("close", () => {
        se || Y(new _());
      }), ie.pipe(_e, {
        end: !1
      }), L) {
        let V = function () {
          se = !0, _e.end();
        };
        q(ie) ? t.nextTick(V) : ie.once("end", V);
      } else Y();
      return n(ie, {
        readable: !0,
        writable: !1
      }, V => {
        let Q = ie._readableState;
        V && V.code === "ERR_STREAM_PREMATURE_CLOSE" && Q && Q.ended && !Q.errored && !Q.errorEmitted ? ie.once("end", Y).once("error", Y) : Y(V);
      }), n(_e, {
        readable: !1,
        writable: !0
      }, Y);
    }
    e.exports = {
      pipelineImpl: re,
      pipeline: B
    };
  }),
  ru = be((l, e) => {
    he(), pe(), fe();
    var {
        pipeline: t
      } = Ss(),
      r = mt(),
      {
        destroyer: s
      } = ur(),
      {
        isNodeStream: o,
        isReadable: i,
        isWritable: n,
        isWebStream: a,
        isTransformStream: u,
        isWritableStream: h,
        isReadableStream: p
      } = vt(),
      {
        AbortError: g,
        codes: {
          ERR_INVALID_ARG_VALUE: m,
          ERR_MISSING_ARGS: d
        }
      } = $e(),
      w = Ct();
    e.exports = function (..._) {
      if (_.length === 0) throw new d("streams");
      if (_.length === 1) return r.from(_[0]);
      let A = [..._];
      if (typeof _[0] == "function" && (_[0] = r.from(_[0])), typeof _[_.length - 1] == "function") {
        let R = _.length - 1;
        _[R] = r.from(_[R]);
      }
      for (let R = 0; R < _.length; ++R) if (!(!o(_[R]) && !a(_[R]))) {
        if (R < _.length - 1 && !(i(_[R]) || p(_[R]) || u(_[R]))) throw new m(`streams[${R}]`, A[R], "must be readable");
        if (R > 0 && !(n(_[R]) || h(_[R]) || u(_[R]))) throw new m(`streams[${R}]`, A[R], "must be writable");
      }
      let v, S, k, E, I;
      function x(R) {
        let H = E;
        E = null, H ? H(R) : R ? I.destroy(R) : !q && !N && I.destroy();
      }
      let T = _[0],
        j = t(_, x),
        N = !!(n(T) || h(T) || u(T)),
        q = !!(i(j) || p(j) || u(j));
      if (I = new r({
        writableObjectMode: !!(T != null && T.writableObjectMode),
        readableObjectMode: !!(j != null && j.readableObjectMode),
        writable: N,
        readable: q
      }), N) {
        if (o(T)) I._write = function (H, K, W) {
          T.write(H, K) ? W() : v = W;
        }, I._final = function (H) {
          T.end(), S = H;
        }, T.on("drain", function () {
          if (v) {
            let H = v;
            v = null, H();
          }
        });else if (a(T)) {
          let H = (u(T) ? T.writable : T).getWriter();
          I._write = async function (K, W, ue) {
            try {
              await H.ready, H.write(K).catch(() => {}), ue();
            } catch (te) {
              ue(te);
            }
          }, I._final = async function (K) {
            try {
              await H.ready, H.close().catch(() => {}), S = K;
            } catch (W) {
              K(W);
            }
          };
        }
        let R = u(j) ? j.readable : j;
        w(R, () => {
          if (S) {
            let H = S;
            S = null, H();
          }
        });
      }
      if (q) {
        if (o(j)) j.on("readable", function () {
          if (k) {
            let R = k;
            k = null, R();
          }
        }), j.on("end", function () {
          I.push(null);
        }), I._read = function () {
          for (;;) {
            let R = j.read();
            if (R === null) {
              k = I._read;
              return;
            }
            if (!I.push(R)) return;
          }
        };else if (a(j)) {
          let R = (u(j) ? j.readable : j).getReader();
          I._read = async function () {
            for (;;) try {
              let {
                value: H,
                done: K
              } = await R.read();
              if (!I.push(H)) return;
              if (K) {
                I.push(null);
                return;
              }
            } catch {
              return;
            }
          };
        }
      }
      return I._destroy = function (R, H) {
        !R && E !== null && (R = new g()), k = null, v = null, S = null, E === null ? H(R) : (E = H, o(j) && s(j, R));
      }, I;
    };
  }),
  rf = be((l, e) => {
    he(), pe(), fe();
    var t = globalThis.AbortController || Mr().AbortController,
      {
        codes: {
          ERR_INVALID_ARG_VALUE: r,
          ERR_INVALID_ARG_TYPE: s,
          ERR_MISSING_ARGS: o,
          ERR_OUT_OF_RANGE: i
        },
        AbortError: n
      } = $e(),
      {
        validateAbortSignal: a,
        validateInteger: u,
        validateObject: h
      } = Wr(),
      p = Be().Symbol("kWeak"),
      g = Be().Symbol("kResistStopPropagation"),
      {
        finished: m
      } = Ct(),
      d = ru(),
      {
        addAbortSignalNoValidate: w
      } = Ln(),
      {
        isWritable: _,
        isNodeStream: A
      } = vt(),
      {
        deprecate: v
      } = Ge(),
      {
        ArrayPrototypePush: S,
        Boolean: k,
        MathFloor: E,
        Number: I,
        NumberIsNaN: x,
        Promise: T,
        PromiseReject: j,
        PromiseResolve: N,
        PromisePrototypeThen: q,
        Symbol: R
      } = Be(),
      H = R("kEmpty"),
      K = R("kEof");
    function W(V, Q) {
      if (Q != null && h(Q, "options"), Q?.signal != null && a(Q.signal, "options.signal"), A(V) && !_(V)) throw new r("stream", V, "must be writable");
      let ee = d(this, V);
      return Q != null && Q.signal && w(Q.signal, ee), ee;
    }
    function ue(V, Q) {
      if (typeof V != "function") throw new s("fn", ["Function", "AsyncFunction"], V);
      Q != null && h(Q, "options"), Q?.signal != null && a(Q.signal, "options.signal");
      let ee = 1;
      Q?.concurrency != null && (ee = E(Q.concurrency));
      let ge = ee - 1;
      return Q?.highWaterMark != null && (ge = E(Q.highWaterMark)), u(ee, "options.concurrency", 1), u(ge, "options.highWaterMark", 0), ge += ee, async function* () {
        let ae = Ge().AbortSignalAny([Q?.signal].filter(k)),
          U = this,
          $ = [],
          ne = {
            signal: ae
          },
          de,
          ye,
          we = !1,
          G = 0;
        function ce() {
          we = !0, ve();
        }
        function ve() {
          G -= 1, le();
        }
        function le() {
          ye && !we && G < ee && $.length < ge && (ye(), ye = null);
        }
        async function Te() {
          try {
            for await (let b of U) {
              if (we) return;
              if (ae.aborted) throw new n();
              try {
                if (b = V(b, ne), b === H) continue;
                b = N(b);
              } catch (f) {
                b = j(f);
              }
              G += 1, q(b, ve, ce), $.push(b), de && (de(), de = null), !we && ($.length >= ge || G >= ee) && (await new T(f => {
                ye = f;
              }));
            }
            $.push(K);
          } catch (b) {
            let f = j(b);
            q(f, ve, ce), $.push(f);
          } finally {
            we = !0, de && (de(), de = null);
          }
        }
        Te();
        try {
          for (;;) {
            for (; $.length > 0;) {
              let b = await $[0];
              if (b === K) return;
              if (ae.aborted) throw new n();
              b !== H && (yield b), $.shift(), le();
            }
            await new T(b => {
              de = b;
            });
          }
        } finally {
          we = !0, ye && (ye(), ye = null);
        }
      }.call(this);
    }
    function te(V = void 0) {
      return V != null && h(V, "options"), V?.signal != null && a(V.signal, "options.signal"), async function* () {
        let Q = 0;
        for await (let ge of this) {
          var ee;
          if (V != null && (ee = V.signal) !== null && ee !== void 0 && ee.aborted) throw new n({
            cause: V.signal.reason
          });
          yield [Q++, ge];
        }
      }.call(this);
    }
    async function J(V, Q = void 0) {
      for await (let ee of B.call(this, V, Q)) return !0;
      return !1;
    }
    async function oe(V, Q = void 0) {
      if (typeof V != "function") throw new s("fn", ["Function", "AsyncFunction"], V);
      return !(await J.call(this, async (...ee) => !(await V(...ee)), Q));
    }
    async function z(V, Q) {
      for await (let ee of B.call(this, V, Q)) return ee;
    }
    async function X(V, Q) {
      if (typeof V != "function") throw new s("fn", ["Function", "AsyncFunction"], V);
      async function ee(ge, ae) {
        return await V(ge, ae), H;
      }
      for await (let ge of ue.call(this, ee, Q));
    }
    function B(V, Q) {
      if (typeof V != "function") throw new s("fn", ["Function", "AsyncFunction"], V);
      async function ee(ge, ae) {
        return (await V(ge, ae)) ? ge : H;
      }
      return ue.call(this, ee, Q);
    }
    var re = class extends o {
      constructor() {
        super("reduce"), this.message = "Reduce of an empty stream requires an initial value";
      }
    };
    async function me(V, Q, ee) {
      var ge;
      if (typeof V != "function") throw new s("reducer", ["Function", "AsyncFunction"], V);
      ee != null && h(ee, "options"), ee?.signal != null && a(ee.signal, "options.signal");
      let ae = arguments.length > 1;
      if (ee != null && (ge = ee.signal) !== null && ge !== void 0 && ge.aborted) {
        let ye = new n(void 0, {
          cause: ee.signal.reason
        });
        throw this.once("error", () => {}), await m(this.destroy(ye)), ye;
      }
      let U = new t(),
        $ = U.signal;
      if (ee != null && ee.signal) {
        let ye = {
          once: !0,
          [p]: this,
          [g]: !0
        };
        ee.signal.addEventListener("abort", () => U.abort(), ye);
      }
      let ne = !1;
      try {
        for await (let ye of this) {
          var de;
          if (ne = !0, ee != null && (de = ee.signal) !== null && de !== void 0 && de.aborted) throw new n();
          ae ? Q = await V(Q, ye, {
            signal: $
          }) : (Q = ye, ae = !0);
        }
        if (!ne && !ae) throw new re();
      } finally {
        U.abort();
      }
      return Q;
    }
    async function ie(V) {
      V != null && h(V, "options"), V?.signal != null && a(V.signal, "options.signal");
      let Q = [];
      for await (let ge of this) {
        var ee;
        if (V != null && (ee = V.signal) !== null && ee !== void 0 && ee.aborted) throw new n(void 0, {
          cause: V.signal.reason
        });
        S(Q, ge);
      }
      return Q;
    }
    function _e(V, Q) {
      let ee = ue.call(this, V, Q);
      return async function* () {
        for await (let ge of ee) yield* ge;
      }.call(this);
    }
    function Y(V) {
      if (V = I(V), x(V)) return 0;
      if (V < 0) throw new i("number", ">= 0", V);
      return V;
    }
    function L(V, Q = void 0) {
      return Q != null && h(Q, "options"), Q?.signal != null && a(Q.signal, "options.signal"), V = Y(V), async function* () {
        var ee;
        if (Q != null && (ee = Q.signal) !== null && ee !== void 0 && ee.aborted) throw new n();
        for await (let ae of this) {
          var ge;
          if (Q != null && (ge = Q.signal) !== null && ge !== void 0 && ge.aborted) throw new n();
          V-- <= 0 && (yield ae);
        }
      }.call(this);
    }
    function se(V, Q = void 0) {
      return Q != null && h(Q, "options"), Q?.signal != null && a(Q.signal, "options.signal"), V = Y(V), async function* () {
        var ee;
        if (Q != null && (ee = Q.signal) !== null && ee !== void 0 && ee.aborted) throw new n();
        for await (let ae of this) {
          var ge;
          if (Q != null && (ge = Q.signal) !== null && ge !== void 0 && ge.aborted) throw new n();
          if (V-- > 0 && (yield ae), V <= 0) return;
        }
      }.call(this);
    }
    e.exports.streamReturningOperators = {
      asIndexedPairs: v(te, "readable.asIndexedPairs will be removed in a future version."),
      drop: L,
      filter: B,
      flatMap: _e,
      map: ue,
      take: se,
      compose: W
    }, e.exports.promiseReturningOperators = {
      every: oe,
      forEach: X,
      reduce: me,
      toArray: ie,
      some: J,
      find: z
    };
  }),
  nu = be((l, e) => {
    he(), pe(), fe();
    var {
        ArrayPrototypePop: t,
        Promise: r
      } = Be(),
      {
        isIterable: s,
        isNodeStream: o,
        isWebStream: i
      } = vt(),
      {
        pipelineImpl: n
      } = Ss(),
      {
        finished: a
      } = Ct();
    iu();
    function u(...h) {
      return new r((p, g) => {
        let m,
          d,
          w = h[h.length - 1];
        if (w && typeof w == "object" && !o(w) && !s(w) && !i(w)) {
          let _ = t(h);
          m = _.signal, d = _.end;
        }
        n(h, (_, A) => {
          _ ? g(_) : p(A);
        }, {
          signal: m,
          end: d
        });
      });
    }
    e.exports = {
      finished: a,
      pipeline: u
    };
  }),
  iu = be((l, e) => {
    he(), pe(), fe();
    var {
        Buffer: t
      } = (De(), Re(Le)),
      {
        ObjectDefineProperty: r,
        ObjectKeys: s,
        ReflectApply: o
      } = Be(),
      {
        promisify: {
          custom: i
        }
      } = Ge(),
      {
        streamReturningOperators: n,
        promiseReturningOperators: a
      } = rf(),
      {
        codes: {
          ERR_ILLEGAL_CONSTRUCTOR: u
        }
      } = $e(),
      h = ru(),
      {
        setDefaultHighWaterMark: p,
        getDefaultHighWaterMark: g
      } = Dn(),
      {
        pipeline: m
      } = Ss(),
      {
        destroyer: d
      } = ur(),
      w = Ct(),
      _ = nu(),
      A = vt(),
      v = e.exports = _s().Stream;
    v.isDestroyed = A.isDestroyed, v.isDisturbed = A.isDisturbed, v.isErrored = A.isErrored, v.isReadable = A.isReadable, v.isWritable = A.isWritable, v.Readable = Fn();
    for (let k of s(n)) {
      let E = function (...x) {
          if (new.target) throw u();
          return v.Readable.from(o(I, this, x));
        },
        I = n[k];
      r(E, "name", {
        __proto__: null,
        value: I.name
      }), r(E, "length", {
        __proto__: null,
        value: I.length
      }), r(v.Readable.prototype, k, {
        __proto__: null,
        value: E,
        enumerable: !1,
        configurable: !0,
        writable: !0
      });
    }
    for (let k of s(a)) {
      let E = function (...x) {
          if (new.target) throw u();
          return o(I, this, x);
        },
        I = a[k];
      r(E, "name", {
        __proto__: null,
        value: I.name
      }), r(E, "length", {
        __proto__: null,
        value: I.length
      }), r(v.Readable.prototype, k, {
        __proto__: null,
        value: E,
        enumerable: !1,
        configurable: !0,
        writable: !0
      });
    }
    v.Writable = Es(), v.Duplex = mt(), v.Transform = eu(), v.PassThrough = tu(), v.pipeline = m;
    var {
      addAbortSignal: S
    } = Ln();
    v.addAbortSignal = S, v.finished = w, v.destroy = d, v.compose = h, v.setDefaultHighWaterMark = p, v.getDefaultHighWaterMark = g, r(v, "promises", {
      __proto__: null,
      configurable: !0,
      enumerable: !0,
      get() {
        return _;
      }
    }), r(m, i, {
      __proto__: null,
      enumerable: !0,
      get() {
        return _.pipeline;
      }
    }), r(w, i, {
      __proto__: null,
      enumerable: !0,
      get() {
        return _.finished;
      }
    }), v.Stream = v, v._isUint8Array = function (k) {
      return k instanceof Uint8Array;
    }, v._uint8ArrayToBuffer = function (k) {
      return t.from(k.buffer, k.byteOffset, k.byteLength);
    };
  }),
  Kt = be((l, e) => {
    he(), pe(), fe();
    var t = iu(),
      r = nu(),
      s = t.Readable.destroy;
    e.exports = t.Readable, e.exports._uint8ArrayToBuffer = t._uint8ArrayToBuffer, e.exports._isUint8Array = t._isUint8Array, e.exports.isDisturbed = t.isDisturbed, e.exports.isErrored = t.isErrored, e.exports.isReadable = t.isReadable, e.exports.Readable = t.Readable, e.exports.Writable = t.Writable, e.exports.Duplex = t.Duplex, e.exports.Transform = t.Transform, e.exports.PassThrough = t.PassThrough, e.exports.addAbortSignal = t.addAbortSignal, e.exports.finished = t.finished, e.exports.destroy = t.destroy, e.exports.destroy = s, e.exports.pipeline = t.pipeline, e.exports.compose = t.compose, Object.defineProperty(t, "promises", {
      configurable: !0,
      enumerable: !0,
      get() {
        return r;
      }
    }), e.exports.Stream = t.Stream, e.exports.default = e.exports;
  }),
  nf = be((l, e) => {
    he(), pe(), fe(), typeof Object.create == "function" ? e.exports = function (t, r) {
      r && (t.super_ = r, t.prototype = Object.create(r.prototype, {
        constructor: {
          value: t,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }));
    } : e.exports = function (t, r) {
      if (r) {
        t.super_ = r;
        var s = function () {};
        s.prototype = r.prototype, t.prototype = new s(), t.prototype.constructor = t;
      }
    };
  }),
  of = be((l, e) => {
    he(), pe(), fe();
    var {
        Buffer: t
      } = (De(), Re(Le)),
      r = Symbol.for("BufferList");
    function s(o) {
      if (!(this instanceof s)) return new s(o);
      s._init.call(this, o);
    }
    s._init = function (o) {
      Object.defineProperty(this, r, {
        value: !0
      }), this._bufs = [], this.length = 0, o && this.append(o);
    }, s.prototype._new = function (o) {
      return new s(o);
    }, s.prototype._offset = function (o) {
      if (o === 0) return [0, 0];
      let i = 0;
      for (let n = 0; n < this._bufs.length; n++) {
        let a = i + this._bufs[n].length;
        if (o < a || n === this._bufs.length - 1) return [n, o - i];
        i = a;
      }
    }, s.prototype._reverseOffset = function (o) {
      let i = o[0],
        n = o[1];
      for (let a = 0; a < i; a++) n += this._bufs[a].length;
      return n;
    }, s.prototype.getBuffers = function () {
      return this._bufs;
    }, s.prototype.get = function (o) {
      if (o > this.length || o < 0) return;
      let i = this._offset(o);
      return this._bufs[i[0]][i[1]];
    }, s.prototype.slice = function (o, i) {
      return typeof o == "number" && o < 0 && (o += this.length), typeof i == "number" && i < 0 && (i += this.length), this.copy(null, 0, o, i);
    }, s.prototype.copy = function (o, i, n, a) {
      if ((typeof n != "number" || n < 0) && (n = 0), (typeof a != "number" || a > this.length) && (a = this.length), n >= this.length || a <= 0) return o || t.alloc(0);
      let u = !!o,
        h = this._offset(n),
        p = a - n,
        g = p,
        m = u && i || 0,
        d = h[1];
      if (n === 0 && a === this.length) {
        if (!u) return this._bufs.length === 1 ? this._bufs[0] : t.concat(this._bufs, this.length);
        for (let w = 0; w < this._bufs.length; w++) this._bufs[w].copy(o, m), m += this._bufs[w].length;
        return o;
      }
      if (g <= this._bufs[h[0]].length - d) return u ? this._bufs[h[0]].copy(o, i, d, d + g) : this._bufs[h[0]].slice(d, d + g);
      u || (o = t.allocUnsafe(p));
      for (let w = h[0]; w < this._bufs.length; w++) {
        let _ = this._bufs[w].length - d;
        if (g > _) this._bufs[w].copy(o, m, d), m += _;else {
          this._bufs[w].copy(o, m, d, d + g), m += _;
          break;
        }
        g -= _, d && (d = 0);
      }
      return o.length > m ? o.slice(0, m) : o;
    }, s.prototype.shallowSlice = function (o, i) {
      if (o = o || 0, i = typeof i != "number" ? this.length : i, o < 0 && (o += this.length), i < 0 && (i += this.length), o === i) return this._new();
      let n = this._offset(o),
        a = this._offset(i),
        u = this._bufs.slice(n[0], a[0] + 1);
      return a[1] === 0 ? u.pop() : u[u.length - 1] = u[u.length - 1].slice(0, a[1]), n[1] !== 0 && (u[0] = u[0].slice(n[1])), this._new(u);
    }, s.prototype.toString = function (o, i, n) {
      return this.slice(i, n).toString(o);
    }, s.prototype.consume = function (o) {
      if (o = Math.trunc(o), Number.isNaN(o) || o <= 0) return this;
      for (; this._bufs.length;) if (o >= this._bufs[0].length) o -= this._bufs[0].length, this.length -= this._bufs[0].length, this._bufs.shift();else {
        this._bufs[0] = this._bufs[0].slice(o), this.length -= o;
        break;
      }
      return this;
    }, s.prototype.duplicate = function () {
      let o = this._new();
      for (let i = 0; i < this._bufs.length; i++) o.append(this._bufs[i]);
      return o;
    }, s.prototype.append = function (o) {
      return this._attach(o, s.prototype._appendBuffer);
    }, s.prototype.prepend = function (o) {
      return this._attach(o, s.prototype._prependBuffer, !0);
    }, s.prototype._attach = function (o, i, n) {
      if (o == null) return this;
      if (o.buffer) i.call(this, t.from(o.buffer, o.byteOffset, o.byteLength));else if (Array.isArray(o)) {
        let [a, u] = n ? [o.length - 1, -1] : [0, 1];
        for (let h = a; h >= 0 && h < o.length; h += u) this._attach(o[h], i, n);
      } else if (this._isBufferList(o)) {
        let [a, u] = n ? [o._bufs.length - 1, -1] : [0, 1];
        for (let h = a; h >= 0 && h < o._bufs.length; h += u) this._attach(o._bufs[h], i, n);
      } else typeof o == "number" && (o = o.toString()), i.call(this, t.from(o));
      return this;
    }, s.prototype._appendBuffer = function (o) {
      this._bufs.push(o), this.length += o.length;
    }, s.prototype._prependBuffer = function (o) {
      this._bufs.unshift(o), this.length += o.length;
    }, s.prototype.indexOf = function (o, i, n) {
      if (n === void 0 && typeof i == "string" && (n = i, i = void 0), typeof o == "function" || Array.isArray(o)) throw new TypeError('The "value" argument must be one of type string, Buffer, BufferList, or Uint8Array.');
      if (typeof o == "number" ? o = t.from([o]) : typeof o == "string" ? o = t.from(o, n) : this._isBufferList(o) ? o = o.slice() : Array.isArray(o.buffer) ? o = t.from(o.buffer, o.byteOffset, o.byteLength) : t.isBuffer(o) || (o = t.from(o)), i = Number(i || 0), isNaN(i) && (i = 0), i < 0 && (i = this.length + i), i < 0 && (i = 0), o.length === 0) return i > this.length ? this.length : i;
      let a = this._offset(i),
        u = a[0],
        h = a[1];
      for (; u < this._bufs.length; u++) {
        let p = this._bufs[u];
        for (; h < p.length;) if (p.length - h >= o.length) {
          let g = p.indexOf(o, h);
          if (g !== -1) return this._reverseOffset([u, g]);
          h = p.length - o.length + 1;
        } else {
          let g = this._reverseOffset([u, h]);
          if (this._match(g, o)) return g;
          h++;
        }
        h = 0;
      }
      return -1;
    }, s.prototype._match = function (o, i) {
      if (this.length - o < i.length) return !1;
      for (let n = 0; n < i.length; n++) if (this.get(o + n) !== i[n]) return !1;
      return !0;
    }, function () {
      let o = {
        readDoubleBE: 8,
        readDoubleLE: 8,
        readFloatBE: 4,
        readFloatLE: 4,
        readBigInt64BE: 8,
        readBigInt64LE: 8,
        readBigUInt64BE: 8,
        readBigUInt64LE: 8,
        readInt32BE: 4,
        readInt32LE: 4,
        readUInt32BE: 4,
        readUInt32LE: 4,
        readInt16BE: 2,
        readInt16LE: 2,
        readUInt16BE: 2,
        readUInt16LE: 2,
        readInt8: 1,
        readUInt8: 1,
        readIntBE: null,
        readIntLE: null,
        readUIntBE: null,
        readUIntLE: null
      };
      for (let i in o) (function (n) {
        o[n] === null ? s.prototype[n] = function (a, u) {
          return this.slice(a, a + u)[n](0, u);
        } : s.prototype[n] = function (a = 0) {
          return this.slice(a, a + o[n])[n](0);
        };
      })(i);
    }(), s.prototype._isBufferList = function (o) {
      return o instanceof s || s.isBufferList(o);
    }, s.isBufferList = function (o) {
      return o != null && o[r];
    }, e.exports = s;
  }),
  sf = be((l, e) => {
    he(), pe(), fe();
    var t = Kt().Duplex,
      r = nf(),
      s = of();
    function o(i) {
      if (!(this instanceof o)) return new o(i);
      if (typeof i == "function") {
        this._callback = i;
        let n = function (a) {
          this._callback && (this._callback(a), this._callback = null);
        }.bind(this);
        this.on("pipe", function (a) {
          a.on("error", n);
        }), this.on("unpipe", function (a) {
          a.removeListener("error", n);
        }), i = null;
      }
      s._init.call(this, i), t.call(this);
    }
    r(o, t), Object.assign(o.prototype, s.prototype), o.prototype._new = function (i) {
      return new o(i);
    }, o.prototype._write = function (i, n, a) {
      this._appendBuffer(i), typeof a == "function" && a();
    }, o.prototype._read = function (i) {
      if (!this.length) return this.push(null);
      i = Math.min(i, this.length), this.push(this.slice(0, i)), this.consume(i);
    }, o.prototype.end = function (i) {
      t.prototype.end.call(this, i), this._callback && (this._callback(null, this.slice()), this._callback = null);
    }, o.prototype._destroy = function (i, n) {
      this._bufs.length = 0, this.length = 0, n(i);
    }, o.prototype._isBufferList = function (i) {
      return i instanceof o || i instanceof s || o.isBufferList(i);
    }, o.isBufferList = s.isBufferList, e.exports = o, e.exports.BufferListStream = o, e.exports.BufferList = s;
  }),
  af = be((l, e) => {
    he(), pe(), fe();
    var t = class {
      constructor() {
        this.cmd = null, this.retain = !1, this.qos = 0, this.dup = !1, this.length = -1, this.topic = null, this.payload = null;
      }
    };
    e.exports = t;
  }),
  ou = be((l, e) => {
    he(), pe(), fe();
    var t = e.exports,
      {
        Buffer: r
      } = (De(), Re(Le));
    t.types = {
      0: "reserved",
      1: "connect",
      2: "connack",
      3: "publish",
      4: "puback",
      5: "pubrec",
      6: "pubrel",
      7: "pubcomp",
      8: "subscribe",
      9: "suback",
      10: "unsubscribe",
      11: "unsuback",
      12: "pingreq",
      13: "pingresp",
      14: "disconnect",
      15: "auth"
    }, t.requiredHeaderFlags = {
      1: 0,
      2: 0,
      4: 0,
      5: 0,
      6: 2,
      7: 0,
      8: 2,
      9: 0,
      10: 2,
      11: 0,
      12: 0,
      13: 0,
      14: 0,
      15: 0
    }, t.requiredHeaderFlagsErrors = {};
    for (let o in t.requiredHeaderFlags) {
      let i = t.requiredHeaderFlags[o];
      t.requiredHeaderFlagsErrors[o] = "Invalid header flag bits, must be 0x" + i.toString(16) + " for " + t.types[o] + " packet";
    }
    t.codes = {};
    for (let o in t.types) {
      let i = t.types[o];
      t.codes[i] = o;
    }
    t.CMD_SHIFT = 4, t.CMD_MASK = 240, t.DUP_MASK = 8, t.QOS_MASK = 3, t.QOS_SHIFT = 1, t.RETAIN_MASK = 1, t.VARBYTEINT_MASK = 127, t.VARBYTEINT_FIN_MASK = 128, t.VARBYTEINT_MAX = 268435455, t.SESSIONPRESENT_MASK = 1, t.SESSIONPRESENT_HEADER = r.from([t.SESSIONPRESENT_MASK]), t.CONNACK_HEADER = r.from([t.codes.connack << t.CMD_SHIFT]), t.USERNAME_MASK = 128, t.PASSWORD_MASK = 64, t.WILL_RETAIN_MASK = 32, t.WILL_QOS_MASK = 24, t.WILL_QOS_SHIFT = 3, t.WILL_FLAG_MASK = 4, t.CLEAN_SESSION_MASK = 2, t.CONNECT_HEADER = r.from([t.codes.connect << t.CMD_SHIFT]), t.properties = {
      sessionExpiryInterval: 17,
      willDelayInterval: 24,
      receiveMaximum: 33,
      maximumPacketSize: 39,
      topicAliasMaximum: 34,
      requestResponseInformation: 25,
      requestProblemInformation: 23,
      userProperties: 38,
      authenticationMethod: 21,
      authenticationData: 22,
      payloadFormatIndicator: 1,
      messageExpiryInterval: 2,
      contentType: 3,
      responseTopic: 8,
      correlationData: 9,
      maximumQoS: 36,
      retainAvailable: 37,
      assignedClientIdentifier: 18,
      reasonString: 31,
      wildcardSubscriptionAvailable: 40,
      subscriptionIdentifiersAvailable: 41,
      sharedSubscriptionAvailable: 42,
      serverKeepAlive: 19,
      responseInformation: 26,
      serverReference: 28,
      topicAlias: 35,
      subscriptionIdentifier: 11
    }, t.propertiesCodes = {};
    for (let o in t.properties) {
      let i = t.properties[o];
      t.propertiesCodes[i] = o;
    }
    t.propertiesTypes = {
      sessionExpiryInterval: "int32",
      willDelayInterval: "int32",
      receiveMaximum: "int16",
      maximumPacketSize: "int32",
      topicAliasMaximum: "int16",
      requestResponseInformation: "byte",
      requestProblemInformation: "byte",
      userProperties: "pair",
      authenticationMethod: "string",
      authenticationData: "binary",
      payloadFormatIndicator: "byte",
      messageExpiryInterval: "int32",
      contentType: "string",
      responseTopic: "string",
      correlationData: "binary",
      maximumQoS: "int8",
      retainAvailable: "byte",
      assignedClientIdentifier: "string",
      reasonString: "string",
      wildcardSubscriptionAvailable: "byte",
      subscriptionIdentifiersAvailable: "byte",
      sharedSubscriptionAvailable: "byte",
      serverKeepAlive: "int16",
      responseInformation: "string",
      serverReference: "string",
      topicAlias: "int16",
      subscriptionIdentifier: "var"
    };
    function s(o) {
      return [0, 1, 2].map(i => [0, 1].map(n => [0, 1].map(a => {
        let u = r.alloc(1);
        return u.writeUInt8(t.codes[o] << t.CMD_SHIFT | (n ? t.DUP_MASK : 0) | i << t.QOS_SHIFT | a, 0, !0), u;
      })));
    }
    t.PUBLISH_HEADER = s("publish"), t.SUBSCRIBE_HEADER = s("subscribe"), t.SUBSCRIBE_OPTIONS_QOS_MASK = 3, t.SUBSCRIBE_OPTIONS_NL_MASK = 1, t.SUBSCRIBE_OPTIONS_NL_SHIFT = 2, t.SUBSCRIBE_OPTIONS_RAP_MASK = 1, t.SUBSCRIBE_OPTIONS_RAP_SHIFT = 3, t.SUBSCRIBE_OPTIONS_RH_MASK = 3, t.SUBSCRIBE_OPTIONS_RH_SHIFT = 4, t.SUBSCRIBE_OPTIONS_RH = [0, 16, 32], t.SUBSCRIBE_OPTIONS_NL = 4, t.SUBSCRIBE_OPTIONS_RAP = 8, t.SUBSCRIBE_OPTIONS_QOS = [0, 1, 2], t.UNSUBSCRIBE_HEADER = s("unsubscribe"), t.ACKS = {
      unsuback: s("unsuback"),
      puback: s("puback"),
      pubcomp: s("pubcomp"),
      pubrel: s("pubrel"),
      pubrec: s("pubrec")
    }, t.SUBACK_HEADER = r.from([t.codes.suback << t.CMD_SHIFT]), t.VERSION3 = r.from([3]), t.VERSION4 = r.from([4]), t.VERSION5 = r.from([5]), t.VERSION131 = r.from([131]), t.VERSION132 = r.from([132]), t.QOS = [0, 1, 2].map(o => r.from([o])), t.EMPTY = {
      pingreq: r.from([t.codes.pingreq << 4, 0]),
      pingresp: r.from([t.codes.pingresp << 4, 0]),
      disconnect: r.from([t.codes.disconnect << 4, 0])
    }, t.MQTT5_PUBACK_PUBREC_CODES = {
      0: "Success",
      16: "No matching subscribers",
      128: "Unspecified error",
      131: "Implementation specific error",
      135: "Not authorized",
      144: "Topic Name invalid",
      145: "Packet identifier in use",
      151: "Quota exceeded",
      153: "Payload format invalid"
    }, t.MQTT5_PUBREL_PUBCOMP_CODES = {
      0: "Success",
      146: "Packet Identifier not found"
    }, t.MQTT5_SUBACK_CODES = {
      0: "Granted QoS 0",
      1: "Granted QoS 1",
      2: "Granted QoS 2",
      128: "Unspecified error",
      131: "Implementation specific error",
      135: "Not authorized",
      143: "Topic Filter invalid",
      145: "Packet Identifier in use",
      151: "Quota exceeded",
      158: "Shared Subscriptions not supported",
      161: "Subscription Identifiers not supported",
      162: "Wildcard Subscriptions not supported"
    }, t.MQTT5_UNSUBACK_CODES = {
      0: "Success",
      17: "No subscription existed",
      128: "Unspecified error",
      131: "Implementation specific error",
      135: "Not authorized",
      143: "Topic Filter invalid",
      145: "Packet Identifier in use"
    }, t.MQTT5_DISCONNECT_CODES = {
      0: "Normal disconnection",
      4: "Disconnect with Will Message",
      128: "Unspecified error",
      129: "Malformed Packet",
      130: "Protocol Error",
      131: "Implementation specific error",
      135: "Not authorized",
      137: "Server busy",
      139: "Server shutting down",
      141: "Keep Alive timeout",
      142: "Session taken over",
      143: "Topic Filter invalid",
      144: "Topic Name invalid",
      147: "Receive Maximum exceeded",
      148: "Topic Alias invalid",
      149: "Packet too large",
      150: "Message rate too high",
      151: "Quota exceeded",
      152: "Administrative action",
      153: "Payload format invalid",
      154: "Retain not supported",
      155: "QoS not supported",
      156: "Use another server",
      157: "Server moved",
      158: "Shared Subscriptions not supported",
      159: "Connection rate exceeded",
      160: "Maximum connect time",
      161: "Subscription Identifiers not supported",
      162: "Wildcard Subscriptions not supported"
    }, t.MQTT5_AUTH_CODES = {
      0: "Success",
      24: "Continue authentication",
      25: "Re-authenticate"
    };
  }),
  lf = be((l, e) => {
    he(), pe(), fe();
    var t = 1e3,
      r = t * 60,
      s = r * 60,
      o = s * 24,
      i = o * 7,
      n = o * 365.25;
    e.exports = function (g, m) {
      m = m || {};
      var d = typeof g;
      if (d === "string" && g.length > 0) return a(g);
      if (d === "number" && isFinite(g)) return m.long ? h(g) : u(g);
      throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(g));
    };
    function a(g) {
      if (g = String(g), !(g.length > 100)) {
        var m = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(g);
        if (m) {
          var d = parseFloat(m[1]),
            w = (m[2] || "ms").toLowerCase();
          switch (w) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
              return d * n;
            case "weeks":
            case "week":
            case "w":
              return d * i;
            case "days":
            case "day":
            case "d":
              return d * o;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
              return d * s;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
              return d * r;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
              return d * t;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
              return d;
            default:
              return;
          }
        }
      }
    }
    function u(g) {
      var m = Math.abs(g);
      return m >= o ? Math.round(g / o) + "d" : m >= s ? Math.round(g / s) + "h" : m >= r ? Math.round(g / r) + "m" : m >= t ? Math.round(g / t) + "s" : g + "ms";
    }
    function h(g) {
      var m = Math.abs(g);
      return m >= o ? p(g, m, o, "day") : m >= s ? p(g, m, s, "hour") : m >= r ? p(g, m, r, "minute") : m >= t ? p(g, m, t, "second") : g + " ms";
    }
    function p(g, m, d, w) {
      var _ = m >= d * 1.5;
      return Math.round(g / d) + " " + w + (_ ? "s" : "");
    }
  }),
  uf = be((l, e) => {
    he(), pe(), fe();
    function t(r) {
      o.debug = o, o.default = o, o.coerce = p, o.disable = u, o.enable = n, o.enabled = h, o.humanize = lf(), o.destroy = g, Object.keys(r).forEach(m => {
        o[m] = r[m];
      }), o.names = [], o.skips = [], o.formatters = {};
      function s(m) {
        let d = 0;
        for (let w = 0; w < m.length; w++) d = (d << 5) - d + m.charCodeAt(w), d |= 0;
        return o.colors[Math.abs(d) % o.colors.length];
      }
      o.selectColor = s;
      function o(m) {
        let d,
          w = null,
          _,
          A;
        function v(...S) {
          if (!v.enabled) return;
          let k = v,
            E = Number(new Date()),
            I = E - (d || E);
          k.diff = I, k.prev = d, k.curr = E, d = E, S[0] = o.coerce(S[0]), typeof S[0] != "string" && S.unshift("%O");
          let x = 0;
          S[0] = S[0].replace(/%([a-zA-Z%])/g, (T, j) => {
            if (T === "%%") return "%";
            x++;
            let N = o.formatters[j];
            if (typeof N == "function") {
              let q = S[x];
              T = N.call(k, q), S.splice(x, 1), x--;
            }
            return T;
          }), o.formatArgs.call(k, S), (k.log || o.log).apply(k, S);
        }
        return v.namespace = m, v.useColors = o.useColors(), v.color = o.selectColor(m), v.extend = i, v.destroy = o.destroy, Object.defineProperty(v, "enabled", {
          enumerable: !0,
          configurable: !1,
          get: () => w !== null ? w : (_ !== o.namespaces && (_ = o.namespaces, A = o.enabled(m)), A),
          set: S => {
            w = S;
          }
        }), typeof o.init == "function" && o.init(v), v;
      }
      function i(m, d) {
        let w = o(this.namespace + (typeof d > "u" ? ":" : d) + m);
        return w.log = this.log, w;
      }
      function n(m) {
        o.save(m), o.namespaces = m, o.names = [], o.skips = [];
        let d = (typeof m == "string" ? m : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (let w of d) w[0] === "-" ? o.skips.push(w.slice(1)) : o.names.push(w);
      }
      function a(m, d) {
        let w = 0,
          _ = 0,
          A = -1,
          v = 0;
        for (; w < m.length;) if (_ < d.length && (d[_] === m[w] || d[_] === "*")) d[_] === "*" ? (A = _, v = w, _++) : (w++, _++);else if (A !== -1) _ = A + 1, v++, w = v;else return !1;
        for (; _ < d.length && d[_] === "*";) _++;
        return _ === d.length;
      }
      function u() {
        let m = [...o.names, ...o.skips.map(d => "-" + d)].join(",");
        return o.enable(""), m;
      }
      function h(m) {
        for (let d of o.skips) if (a(m, d)) return !1;
        for (let d of o.names) if (a(m, d)) return !0;
        return !1;
      }
      function p(m) {
        return m instanceof Error ? m.stack || m.message : m;
      }
      function g() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      return o.enable(o.load()), o;
    }
    e.exports = t;
  }),
  wt = be((l, e) => {
    he(), pe(), fe(), l.formatArgs = r, l.save = s, l.load = o, l.useColors = t, l.storage = i(), l.destroy = (() => {
      let a = !1;
      return () => {
        a || (a = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), l.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
    function t() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return !1;
      let a;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent && (a = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(a[1], 10) >= 31 || typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function r(a) {
      if (a[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + a[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors) return;
      let u = "color: " + this.color;
      a.splice(1, 0, u, "color: inherit");
      let h = 0,
        p = 0;
      a[0].replace(/%[a-zA-Z%]/g, g => {
        g !== "%%" && (h++, g === "%c" && (p = h));
      }), a.splice(p, 0, u);
    }
    l.log = console.debug || console.log || (() => {});
    function s(a) {
      try {
        a ? l.storage.setItem("debug", a) : l.storage.removeItem("debug");
      } catch {}
    }
    function o() {
      let a;
      try {
        a = l.storage.getItem("debug") || l.storage.getItem("DEBUG");
      } catch {}
      return !a && typeof Ce < "u" && "env" in Ce && (a = Ce.env.DEBUG), a;
    }
    function i() {
      try {
        return localStorage;
      } catch {}
    }
    e.exports = uf()(l);
    var {
      formatters: n
    } = e.exports;
    n.j = function (a) {
      try {
        return JSON.stringify(a);
      } catch (u) {
        return "[UnexpectedJSONParseError]: " + u.message;
      }
    };
  }),
  cf = be((l, e) => {
    he(), pe(), fe();
    var t = sf(),
      {
        EventEmitter: r
      } = (Wt(), Re(Rt)),
      s = af(),
      o = ou(),
      i = wt()("mqtt-packet:parser"),
      n = class _o extends r {
        constructor() {
          super(), this.parser = this.constructor.parser;
        }
        static parser(u) {
          return this instanceof _o ? (this.settings = u || {}, this._states = ["_parseHeader", "_parseLength", "_parsePayload", "_newPacket"], this._resetState(), this) : new _o().parser(u);
        }
        _resetState() {
          i("_resetState: resetting packet, error, _list, and _stateCounter"), this.packet = new s(), this.error = null, this._list = t(), this._stateCounter = 0;
        }
        parse(u) {
          for (this.error && this._resetState(), this._list.append(u), i("parse: current state: %s", this._states[this._stateCounter]); (this.packet.length !== -1 || this._list.length > 0) && this[this._states[this._stateCounter]]() && !this.error;) this._stateCounter++, i("parse: state complete. _stateCounter is now: %d", this._stateCounter), i("parse: packet.length: %d, buffer list length: %d", this.packet.length, this._list.length), this._stateCounter >= this._states.length && (this._stateCounter = 0);
          return i("parse: exited while loop. packet: %d, buffer list length: %d", this.packet.length, this._list.length), this._list.length;
        }
        _parseHeader() {
          let u = this._list.readUInt8(0),
            h = u >> o.CMD_SHIFT;
          this.packet.cmd = o.types[h];
          let p = u & 15,
            g = o.requiredHeaderFlags[h];
          return g != null && p !== g ? this._emitError(new Error(o.requiredHeaderFlagsErrors[h])) : (this.packet.retain = (u & o.RETAIN_MASK) !== 0, this.packet.qos = u >> o.QOS_SHIFT & o.QOS_MASK, this.packet.qos > 2 ? this._emitError(new Error("Packet must not have both QoS bits set to 1")) : (this.packet.dup = (u & o.DUP_MASK) !== 0, i("_parseHeader: packet: %o", this.packet), this._list.consume(1), !0));
        }
        _parseLength() {
          let u = this._parseVarByteNum(!0);
          return u && (this.packet.length = u.value, this._list.consume(u.bytes)), i("_parseLength %d", u.value), !!u;
        }
        _parsePayload() {
          i("_parsePayload: payload %O", this._list);
          let u = !1;
          if (this.packet.length === 0 || this._list.length >= this.packet.length) {
            switch (this._pos = 0, this.packet.cmd) {
              case "connect":
                this._parseConnect();
                break;
              case "connack":
                this._parseConnack();
                break;
              case "publish":
                this._parsePublish();
                break;
              case "puback":
              case "pubrec":
              case "pubrel":
              case "pubcomp":
                this._parseConfirmation();
                break;
              case "subscribe":
                this._parseSubscribe();
                break;
              case "suback":
                this._parseSuback();
                break;
              case "unsubscribe":
                this._parseUnsubscribe();
                break;
              case "unsuback":
                this._parseUnsuback();
                break;
              case "pingreq":
              case "pingresp":
                break;
              case "disconnect":
                this._parseDisconnect();
                break;
              case "auth":
                this._parseAuth();
                break;
              default:
                this._emitError(new Error("Not supported"));
            }
            u = !0;
          }
          return i("_parsePayload complete result: %s", u), u;
        }
        _parseConnect() {
          i("_parseConnect");
          let u,
            h,
            p,
            g,
            m = {},
            d = this.packet,
            w = this._parseString();
          if (w === null) return this._emitError(new Error("Cannot parse protocolId"));
          if (w !== "MQTT" && w !== "MQIsdp") return this._emitError(new Error("Invalid protocolId"));
          if (d.protocolId = w, this._pos >= this._list.length) return this._emitError(new Error("Packet too short"));
          if (d.protocolVersion = this._list.readUInt8(this._pos), d.protocolVersion >= 128 && (d.bridgeMode = !0, d.protocolVersion = d.protocolVersion - 128), d.protocolVersion !== 3 && d.protocolVersion !== 4 && d.protocolVersion !== 5) return this._emitError(new Error("Invalid protocol version"));
          if (this._pos++, this._pos >= this._list.length) return this._emitError(new Error("Packet too short"));
          if (this._list.readUInt8(this._pos) & 1) return this._emitError(new Error("Connect flag bit 0 must be 0, but got 1"));
          m.username = this._list.readUInt8(this._pos) & o.USERNAME_MASK, m.password = this._list.readUInt8(this._pos) & o.PASSWORD_MASK, m.will = this._list.readUInt8(this._pos) & o.WILL_FLAG_MASK;
          let _ = !!(this._list.readUInt8(this._pos) & o.WILL_RETAIN_MASK),
            A = (this._list.readUInt8(this._pos) & o.WILL_QOS_MASK) >> o.WILL_QOS_SHIFT;
          if (m.will) d.will = {}, d.will.retain = _, d.will.qos = A;else {
            if (_) return this._emitError(new Error("Will Retain Flag must be set to zero when Will Flag is set to 0"));
            if (A) return this._emitError(new Error("Will QoS must be set to zero when Will Flag is set to 0"));
          }
          if (d.clean = (this._list.readUInt8(this._pos) & o.CLEAN_SESSION_MASK) !== 0, this._pos++, d.keepalive = this._parseNum(), d.keepalive === -1) return this._emitError(new Error("Packet too short"));
          if (d.protocolVersion === 5) {
            let S = this._parseProperties();
            Object.getOwnPropertyNames(S).length && (d.properties = S);
          }
          let v = this._parseString();
          if (v === null) return this._emitError(new Error("Packet too short"));
          if (d.clientId = v, i("_parseConnect: packet.clientId: %s", d.clientId), m.will) {
            if (d.protocolVersion === 5) {
              let S = this._parseProperties();
              Object.getOwnPropertyNames(S).length && (d.will.properties = S);
            }
            if (u = this._parseString(), u === null) return this._emitError(new Error("Cannot parse will topic"));
            if (d.will.topic = u, i("_parseConnect: packet.will.topic: %s", d.will.topic), h = this._parseBuffer(), h === null) return this._emitError(new Error("Cannot parse will payload"));
            d.will.payload = h, i("_parseConnect: packet.will.paylaod: %s", d.will.payload);
          }
          if (m.username) {
            if (g = this._parseString(), g === null) return this._emitError(new Error("Cannot parse username"));
            d.username = g, i("_parseConnect: packet.username: %s", d.username);
          }
          if (m.password) {
            if (p = this._parseBuffer(), p === null) return this._emitError(new Error("Cannot parse password"));
            d.password = p;
          }
          return this.settings = d, i("_parseConnect: complete"), d;
        }
        _parseConnack() {
          i("_parseConnack");
          let u = this.packet;
          if (this._list.length < 1) return null;
          let h = this._list.readUInt8(this._pos++);
          if (h > 1) return this._emitError(new Error("Invalid connack flags, bits 7-1 must be set to 0"));
          if (u.sessionPresent = !!(h & o.SESSIONPRESENT_MASK), this.settings.protocolVersion === 5) this._list.length >= 2 ? u.reasonCode = this._list.readUInt8(this._pos++) : u.reasonCode = 0;else {
            if (this._list.length < 2) return null;
            u.returnCode = this._list.readUInt8(this._pos++);
          }
          if (u.returnCode === -1 || u.reasonCode === -1) return this._emitError(new Error("Cannot parse return code"));
          if (this.settings.protocolVersion === 5) {
            let p = this._parseProperties();
            Object.getOwnPropertyNames(p).length && (u.properties = p);
          }
          i("_parseConnack: complete");
        }
        _parsePublish() {
          i("_parsePublish");
          let u = this.packet;
          if (u.topic = this._parseString(), u.topic === null) return this._emitError(new Error("Cannot parse topic"));
          if (!(u.qos > 0 && !this._parseMessageId())) {
            if (this.settings.protocolVersion === 5) {
              let h = this._parseProperties();
              Object.getOwnPropertyNames(h).length && (u.properties = h);
            }
            u.payload = this._list.slice(this._pos, u.length), i("_parsePublish: payload from buffer list: %o", u.payload);
          }
        }
        _parseSubscribe() {
          i("_parseSubscribe");
          let u = this.packet,
            h,
            p,
            g,
            m,
            d,
            w,
            _;
          if (u.subscriptions = [], !!this._parseMessageId()) {
            if (this.settings.protocolVersion === 5) {
              let A = this._parseProperties();
              Object.getOwnPropertyNames(A).length && (u.properties = A);
            }
            if (u.length <= 0) return this._emitError(new Error("Malformed subscribe, no payload specified"));
            for (; this._pos < u.length;) {
              if (h = this._parseString(), h === null) return this._emitError(new Error("Cannot parse topic"));
              if (this._pos >= u.length) return this._emitError(new Error("Malformed Subscribe Payload"));
              if (p = this._parseByte(), this.settings.protocolVersion === 5) {
                if (p & 192) return this._emitError(new Error("Invalid subscribe topic flag bits, bits 7-6 must be 0"));
              } else if (p & 252) return this._emitError(new Error("Invalid subscribe topic flag bits, bits 7-2 must be 0"));
              if (g = p & o.SUBSCRIBE_OPTIONS_QOS_MASK, g > 2) return this._emitError(new Error("Invalid subscribe QoS, must be <= 2"));
              if (w = (p >> o.SUBSCRIBE_OPTIONS_NL_SHIFT & o.SUBSCRIBE_OPTIONS_NL_MASK) !== 0, d = (p >> o.SUBSCRIBE_OPTIONS_RAP_SHIFT & o.SUBSCRIBE_OPTIONS_RAP_MASK) !== 0, m = p >> o.SUBSCRIBE_OPTIONS_RH_SHIFT & o.SUBSCRIBE_OPTIONS_RH_MASK, m > 2) return this._emitError(new Error("Invalid retain handling, must be <= 2"));
              _ = {
                topic: h,
                qos: g
              }, this.settings.protocolVersion === 5 ? (_.nl = w, _.rap = d, _.rh = m) : this.settings.bridgeMode && (_.rh = 0, _.rap = !0, _.nl = !0), i("_parseSubscribe: push subscription `%s` to subscription", _), u.subscriptions.push(_);
            }
          }
        }
        _parseSuback() {
          i("_parseSuback");
          let u = this.packet;
          if (this.packet.granted = [], !!this._parseMessageId()) {
            if (this.settings.protocolVersion === 5) {
              let h = this._parseProperties();
              Object.getOwnPropertyNames(h).length && (u.properties = h);
            }
            if (u.length <= 0) return this._emitError(new Error("Malformed suback, no payload specified"));
            for (; this._pos < this.packet.length;) {
              let h = this._list.readUInt8(this._pos++);
              if (this.settings.protocolVersion === 5) {
                if (!o.MQTT5_SUBACK_CODES[h]) return this._emitError(new Error("Invalid suback code"));
              } else if (h > 2 && h !== 128) return this._emitError(new Error("Invalid suback QoS, must be 0, 1, 2 or 128"));
              this.packet.granted.push(h);
            }
          }
        }
        _parseUnsubscribe() {
          i("_parseUnsubscribe");
          let u = this.packet;
          if (u.unsubscriptions = [], !!this._parseMessageId()) {
            if (this.settings.protocolVersion === 5) {
              let h = this._parseProperties();
              Object.getOwnPropertyNames(h).length && (u.properties = h);
            }
            if (u.length <= 0) return this._emitError(new Error("Malformed unsubscribe, no payload specified"));
            for (; this._pos < u.length;) {
              let h = this._parseString();
              if (h === null) return this._emitError(new Error("Cannot parse topic"));
              i("_parseUnsubscribe: push topic `%s` to unsubscriptions", h), u.unsubscriptions.push(h);
            }
          }
        }
        _parseUnsuback() {
          i("_parseUnsuback");
          let u = this.packet;
          if (!this._parseMessageId()) return this._emitError(new Error("Cannot parse messageId"));
          if ((this.settings.protocolVersion === 3 || this.settings.protocolVersion === 4) && u.length !== 2) return this._emitError(new Error("Malformed unsuback, payload length must be 2"));
          if (u.length <= 0) return this._emitError(new Error("Malformed unsuback, no payload specified"));
          if (this.settings.protocolVersion === 5) {
            let h = this._parseProperties();
            for (Object.getOwnPropertyNames(h).length && (u.properties = h), u.granted = []; this._pos < this.packet.length;) {
              let p = this._list.readUInt8(this._pos++);
              if (!o.MQTT5_UNSUBACK_CODES[p]) return this._emitError(new Error("Invalid unsuback code"));
              this.packet.granted.push(p);
            }
          }
        }
        _parseConfirmation() {
          i("_parseConfirmation: packet.cmd: `%s`", this.packet.cmd);
          let u = this.packet;
          if (this._parseMessageId(), this.settings.protocolVersion === 5) {
            if (u.length > 2) {
              switch (u.reasonCode = this._parseByte(), this.packet.cmd) {
                case "puback":
                case "pubrec":
                  if (!o.MQTT5_PUBACK_PUBREC_CODES[u.reasonCode]) return this._emitError(new Error("Invalid " + this.packet.cmd + " reason code"));
                  break;
                case "pubrel":
                case "pubcomp":
                  if (!o.MQTT5_PUBREL_PUBCOMP_CODES[u.reasonCode]) return this._emitError(new Error("Invalid " + this.packet.cmd + " reason code"));
                  break;
              }
              i("_parseConfirmation: packet.reasonCode `%d`", u.reasonCode);
            } else u.reasonCode = 0;
            if (u.length > 3) {
              let h = this._parseProperties();
              Object.getOwnPropertyNames(h).length && (u.properties = h);
            }
          }
          return !0;
        }
        _parseDisconnect() {
          let u = this.packet;
          if (i("_parseDisconnect"), this.settings.protocolVersion === 5) {
            this._list.length > 0 ? (u.reasonCode = this._parseByte(), o.MQTT5_DISCONNECT_CODES[u.reasonCode] || this._emitError(new Error("Invalid disconnect reason code"))) : u.reasonCode = 0;
            let h = this._parseProperties();
            Object.getOwnPropertyNames(h).length && (u.properties = h);
          }
          return i("_parseDisconnect result: true"), !0;
        }
        _parseAuth() {
          i("_parseAuth");
          let u = this.packet;
          if (this.settings.protocolVersion !== 5) return this._emitError(new Error("Not supported auth packet for this version MQTT"));
          if (u.reasonCode = this._parseByte(), !o.MQTT5_AUTH_CODES[u.reasonCode]) return this._emitError(new Error("Invalid auth reason code"));
          let h = this._parseProperties();
          return Object.getOwnPropertyNames(h).length && (u.properties = h), i("_parseAuth: result: true"), !0;
        }
        _parseMessageId() {
          let u = this.packet;
          return u.messageId = this._parseNum(), u.messageId === null ? (this._emitError(new Error("Cannot parse messageId")), !1) : (i("_parseMessageId: packet.messageId %d", u.messageId), !0);
        }
        _parseString(u) {
          let h = this._parseNum(),
            p = h + this._pos;
          if (h === -1 || p > this._list.length || p > this.packet.length) return null;
          let g = this._list.toString("utf8", this._pos, p);
          return this._pos += h, i("_parseString: result: %s", g), g;
        }
        _parseStringPair() {
          return i("_parseStringPair"), {
            name: this._parseString(),
            value: this._parseString()
          };
        }
        _parseBuffer() {
          let u = this._parseNum(),
            h = u + this._pos;
          if (u === -1 || h > this._list.length || h > this.packet.length) return null;
          let p = this._list.slice(this._pos, h);
          return this._pos += u, i("_parseBuffer: result: %o", p), p;
        }
        _parseNum() {
          if (this._list.length - this._pos < 2) return -1;
          let u = this._list.readUInt16BE(this._pos);
          return this._pos += 2, i("_parseNum: result: %s", u), u;
        }
        _parse4ByteNum() {
          if (this._list.length - this._pos < 4) return -1;
          let u = this._list.readUInt32BE(this._pos);
          return this._pos += 4, i("_parse4ByteNum: result: %s", u), u;
        }
        _parseVarByteNum(u) {
          i("_parseVarByteNum");
          let h = 4,
            p = 0,
            g = 1,
            m = 0,
            d = !1,
            w,
            _ = this._pos ? this._pos : 0;
          for (; p < h && _ + p < this._list.length;) {
            if (w = this._list.readUInt8(_ + p++), m += g * (w & o.VARBYTEINT_MASK), g *= 128, (w & o.VARBYTEINT_FIN_MASK) === 0) {
              d = !0;
              break;
            }
            if (this._list.length <= p) break;
          }
          return !d && p === h && this._list.length >= p && this._emitError(new Error("Invalid variable byte integer")), _ && (this._pos += p), d ? u ? d = {
            bytes: p,
            value: m
          } : d = m : d = !1, i("_parseVarByteNum: result: %o", d), d;
        }
        _parseByte() {
          let u;
          return this._pos < this._list.length && (u = this._list.readUInt8(this._pos), this._pos++), i("_parseByte: result: %o", u), u;
        }
        _parseByType(u) {
          switch (i("_parseByType: type: %s", u), u) {
            case "byte":
              return this._parseByte() !== 0;
            case "int8":
              return this._parseByte();
            case "int16":
              return this._parseNum();
            case "int32":
              return this._parse4ByteNum();
            case "var":
              return this._parseVarByteNum();
            case "string":
              return this._parseString();
            case "pair":
              return this._parseStringPair();
            case "binary":
              return this._parseBuffer();
          }
        }
        _parseProperties() {
          i("_parseProperties");
          let u = this._parseVarByteNum(),
            h = this._pos + u,
            p = {};
          for (; this._pos < h;) {
            let g = this._parseByte();
            if (!g) return this._emitError(new Error("Cannot parse property code type")), !1;
            let m = o.propertiesCodes[g];
            if (!m) return this._emitError(new Error("Unknown property")), !1;
            if (m === "userProperties") {
              p[m] || (p[m] = Object.create(null));
              let d = this._parseByType(o.propertiesTypes[m]);
              if (p[m][d.name]) {
                if (Array.isArray(p[m][d.name])) p[m][d.name].push(d.value);else {
                  let w = p[m][d.name];
                  p[m][d.name] = [w], p[m][d.name].push(d.value);
                }
              } else p[m][d.name] = d.value;
              continue;
            }
            p[m] ? Array.isArray(p[m]) ? p[m].push(this._parseByType(o.propertiesTypes[m])) : (p[m] = [p[m]], p[m].push(this._parseByType(o.propertiesTypes[m]))) : p[m] = this._parseByType(o.propertiesTypes[m]);
          }
          return p;
        }
        _newPacket() {
          return i("_newPacket"), this.packet && (this._list.consume(this.packet.length), i("_newPacket: parser emit packet: packet.cmd: %s, packet.payload: %s, packet.length: %d", this.packet.cmd, this.packet.payload, this.packet.length), this.emit("packet", this.packet)), i("_newPacket: new packet"), this.packet = new s(), this._pos = 0, !0;
        }
        _emitError(u) {
          i("_emitError", u), this.error = u, this.emit("error", u);
        }
      };
    e.exports = n;
  }),
  hf = be((l, e) => {
    he(), pe(), fe();
    var {
        Buffer: t
      } = (De(), Re(Le)),
      r = 65536,
      s = {},
      o = t.isBuffer(t.from([1, 2]).subarray(0, 1));
    function i(h) {
      let p = t.allocUnsafe(2);
      return p.writeUInt8(h >> 8, 0), p.writeUInt8(h & 255, 1), p;
    }
    function n() {
      for (let h = 0; h < r; h++) s[h] = i(h);
    }
    function a(h) {
      let p = 0,
        g = 0,
        m = t.allocUnsafe(4);
      do p = h % 128 | 0, h = h / 128 | 0, h > 0 && (p = p | 128), m.writeUInt8(p, g++); while (h > 0 && g < 4);
      return h > 0 && (g = 0), o ? m.subarray(0, g) : m.slice(0, g);
    }
    function u(h) {
      let p = t.allocUnsafe(4);
      return p.writeUInt32BE(h, 0), p;
    }
    e.exports = {
      cache: s,
      generateCache: n,
      generateNumber: i,
      genBufVariableByteInt: a,
      generate4ByteBuffer: u
    };
  }),
  ff = be((l, e) => {
    he(), pe(), fe(), typeof Ce > "u" || !Ce.version || Ce.version.indexOf("v0.") === 0 || Ce.version.indexOf("v1.") === 0 && Ce.version.indexOf("v1.8.") !== 0 ? e.exports = {
      nextTick: t
    } : e.exports = Ce;
    function t(r, s, o, i) {
      if (typeof r != "function") throw new TypeError('"callback" argument must be a function');
      var n = arguments.length,
        a,
        u;
      switch (n) {
        case 0:
        case 1:
          return Ce.nextTick(r);
        case 2:
          return Ce.nextTick(function () {
            r.call(null, s);
          });
        case 3:
          return Ce.nextTick(function () {
            r.call(null, s, o);
          });
        case 4:
          return Ce.nextTick(function () {
            r.call(null, s, o, i);
          });
        default:
          for (a = new Array(n - 1), u = 0; u < a.length;) a[u++] = arguments[u];
          return Ce.nextTick(function () {
            r.apply(null, a);
          });
      }
    }
  }),
  su = be((l, e) => {
    he(), pe(), fe();
    var t = ou(),
      {
        Buffer: r
      } = (De(), Re(Le)),
      s = r.allocUnsafe(0),
      o = r.from([0]),
      i = hf(),
      n = ff().nextTick,
      a = wt()("mqtt-packet:writeToStream"),
      u = i.cache,
      h = i.generateNumber,
      p = i.generateCache,
      g = i.genBufVariableByteInt,
      m = i.generate4ByteBuffer,
      d = te,
      w = !0;
    function _(Y, L, se) {
      switch (a("generate called"), L.cork && (L.cork(), n(A, L)), w && (w = !1, p()), a("generate: packet.cmd: %s", Y.cmd), Y.cmd) {
        case "connect":
          return v(Y, L);
        case "connack":
          return S(Y, L, se);
        case "publish":
          return k(Y, L, se);
        case "puback":
        case "pubrec":
        case "pubrel":
        case "pubcomp":
          return E(Y, L, se);
        case "subscribe":
          return I(Y, L, se);
        case "suback":
          return x(Y, L, se);
        case "unsubscribe":
          return T(Y, L, se);
        case "unsuback":
          return j(Y, L, se);
        case "pingreq":
        case "pingresp":
          return N(Y, L);
        case "disconnect":
          return q(Y, L, se);
        case "auth":
          return R(Y, L, se);
        default:
          return L.destroy(new Error("Unknown command")), !1;
      }
    }
    Object.defineProperty(_, "cacheNumbers", {
      get() {
        return d === te;
      },
      set(Y) {
        Y ? ((!u || Object.keys(u).length === 0) && (w = !0), d = te) : (w = !1, d = J);
      }
    });
    function A(Y) {
      Y.uncork();
    }
    function v(Y, L, se) {
      let V = Y || {},
        Q = V.protocolId || "MQTT",
        ee = V.protocolVersion || 4,
        ge = V.will,
        ae = V.clean,
        U = V.keepalive || 0,
        $ = V.clientId || "",
        ne = V.username,
        de = V.password,
        ye = V.properties;
      ae === void 0 && (ae = !0);
      let we = 0;
      if (typeof Q != "string" && !r.isBuffer(Q)) return L.destroy(new Error("Invalid protocolId")), !1;
      if (we += Q.length + 2, ee !== 3 && ee !== 4 && ee !== 5) return L.destroy(new Error("Invalid protocol version")), !1;
      if (we += 1, (typeof $ == "string" || r.isBuffer($)) && ($ || ee >= 4) && ($ || ae)) we += r.byteLength($) + 2;else {
        if (ee < 4) return L.destroy(new Error("clientId must be supplied before 3.1.1")), !1;
        if (ae * 1 === 0) return L.destroy(new Error("clientId must be given if cleanSession set to 0")), !1;
      }
      if (typeof U != "number" || U < 0 || U > 65535 || U % 1 !== 0) return L.destroy(new Error("Invalid keepalive")), !1;
      we += 2, we += 1;
      let G, ce;
      if (ee === 5) {
        if (G = X(L, ye), !G) return !1;
        we += G.length;
      }
      if (ge) {
        if (typeof ge != "object") return L.destroy(new Error("Invalid will")), !1;
        if (!ge.topic || typeof ge.topic != "string") return L.destroy(new Error("Invalid will topic")), !1;
        if (we += r.byteLength(ge.topic) + 2, we += 2, ge.payload) if (ge.payload.length >= 0) typeof ge.payload == "string" ? we += r.byteLength(ge.payload) : we += ge.payload.length;else return L.destroy(new Error("Invalid will payload")), !1;
        if (ce = {}, ee === 5) {
          if (ce = X(L, ge.properties), !ce) return !1;
          we += ce.length;
        }
      }
      let ve = !1;
      if (ne != null) if (_e(ne)) ve = !0, we += r.byteLength(ne) + 2;else return L.destroy(new Error("Invalid username")), !1;
      if (de != null) {
        if (!ve) return L.destroy(new Error("Username is required to use password")), !1;
        if (_e(de)) we += ie(de) + 2;else return L.destroy(new Error("Invalid password")), !1;
      }
      L.write(t.CONNECT_HEADER), K(L, we), z(L, Q), V.bridgeMode && (ee += 128), L.write(ee === 131 ? t.VERSION131 : ee === 132 ? t.VERSION132 : ee === 4 ? t.VERSION4 : ee === 5 ? t.VERSION5 : t.VERSION3);
      let le = 0;
      return le |= ne != null ? t.USERNAME_MASK : 0, le |= de != null ? t.PASSWORD_MASK : 0, le |= ge && ge.retain ? t.WILL_RETAIN_MASK : 0, le |= ge && ge.qos ? ge.qos << t.WILL_QOS_SHIFT : 0, le |= ge ? t.WILL_FLAG_MASK : 0, le |= ae ? t.CLEAN_SESSION_MASK : 0, L.write(r.from([le])), d(L, U), ee === 5 && G.write(), z(L, $), ge && (ee === 5 && ce.write(), W(L, ge.topic), z(L, ge.payload)), ne != null && z(L, ne), de != null && z(L, de), !0;
    }
    function S(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = V === 5 ? Q.reasonCode : Q.returnCode,
        ge = Q.properties,
        ae = 2;
      if (typeof ee != "number") return L.destroy(new Error("Invalid return code")), !1;
      let U = null;
      if (V === 5) {
        if (U = X(L, ge), !U) return !1;
        ae += U.length;
      }
      return L.write(t.CONNACK_HEADER), K(L, ae), L.write(Q.sessionPresent ? t.SESSIONPRESENT_HEADER : o), L.write(r.from([ee])), U?.write(), !0;
    }
    function k(Y, L, se) {
      a("publish: packet: %o", Y);
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.qos || 0,
        ge = Q.retain ? t.RETAIN_MASK : 0,
        ae = Q.topic,
        U = Q.payload || s,
        $ = Q.messageId,
        ne = Q.properties,
        de = 0;
      if (typeof ae == "string") de += r.byteLength(ae) + 2;else if (r.isBuffer(ae)) de += ae.length + 2;else return L.destroy(new Error("Invalid topic")), !1;
      if (r.isBuffer(U) ? de += U.length : de += r.byteLength(U), ee && typeof $ != "number") return L.destroy(new Error("Invalid messageId")), !1;
      ee && (de += 2);
      let ye = null;
      if (V === 5) {
        if (ye = X(L, ne), !ye) return !1;
        de += ye.length;
      }
      return L.write(t.PUBLISH_HEADER[ee][Q.dup ? 1 : 0][ge ? 1 : 0]), K(L, de), d(L, ie(ae)), L.write(ae), ee > 0 && d(L, $), ye?.write(), a("publish: payload: %o", U), L.write(U);
    }
    function E(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.cmd || "puback",
        ge = Q.messageId,
        ae = Q.dup && ee === "pubrel" ? t.DUP_MASK : 0,
        U = 0,
        $ = Q.reasonCode,
        ne = Q.properties,
        de = V === 5 ? 3 : 2;
      if (ee === "pubrel" && (U = 1), typeof ge != "number") return L.destroy(new Error("Invalid messageId")), !1;
      let ye = null;
      if (V === 5 && typeof ne == "object") {
        if (ye = B(L, ne, se, de), !ye) return !1;
        de += ye.length;
      }
      return L.write(t.ACKS[ee][U][ae][0]), de === 3 && (de += $ !== 0 ? 1 : -1), K(L, de), d(L, ge), V === 5 && de !== 2 && L.write(r.from([$])), ye !== null ? ye.write() : de === 4 && L.write(r.from([0])), !0;
    }
    function I(Y, L, se) {
      a("subscribe: packet: ");
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.dup ? t.DUP_MASK : 0,
        ge = Q.messageId,
        ae = Q.subscriptions,
        U = Q.properties,
        $ = 0;
      if (typeof ge != "number") return L.destroy(new Error("Invalid messageId")), !1;
      $ += 2;
      let ne = null;
      if (V === 5) {
        if (ne = X(L, U), !ne) return !1;
        $ += ne.length;
      }
      if (typeof ae == "object" && ae.length) for (let ye = 0; ye < ae.length; ye += 1) {
        let we = ae[ye].topic,
          G = ae[ye].qos;
        if (typeof we != "string") return L.destroy(new Error("Invalid subscriptions - invalid topic")), !1;
        if (typeof G != "number") return L.destroy(new Error("Invalid subscriptions - invalid qos")), !1;
        if (V === 5) {
          if (typeof (ae[ye].nl || !1) != "boolean") return L.destroy(new Error("Invalid subscriptions - invalid No Local")), !1;
          if (typeof (ae[ye].rap || !1) != "boolean") return L.destroy(new Error("Invalid subscriptions - invalid Retain as Published")), !1;
          let ce = ae[ye].rh || 0;
          if (typeof ce != "number" || ce > 2) return L.destroy(new Error("Invalid subscriptions - invalid Retain Handling")), !1;
        }
        $ += r.byteLength(we) + 2 + 1;
      } else return L.destroy(new Error("Invalid subscriptions")), !1;
      a("subscribe: writing to stream: %o", t.SUBSCRIBE_HEADER), L.write(t.SUBSCRIBE_HEADER[1][ee ? 1 : 0][0]), K(L, $), d(L, ge), ne !== null && ne.write();
      let de = !0;
      for (let ye of ae) {
        let we = ye.topic,
          G = ye.qos,
          ce = +ye.nl,
          ve = +ye.rap,
          le = ye.rh,
          Te;
        W(L, we), Te = t.SUBSCRIBE_OPTIONS_QOS[G], V === 5 && (Te |= ce ? t.SUBSCRIBE_OPTIONS_NL : 0, Te |= ve ? t.SUBSCRIBE_OPTIONS_RAP : 0, Te |= le ? t.SUBSCRIBE_OPTIONS_RH[le] : 0), de = L.write(r.from([Te]));
      }
      return de;
    }
    function x(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.messageId,
        ge = Q.granted,
        ae = Q.properties,
        U = 0;
      if (typeof ee != "number") return L.destroy(new Error("Invalid messageId")), !1;
      if (U += 2, typeof ge == "object" && ge.length) for (let ne = 0; ne < ge.length; ne += 1) {
        if (typeof ge[ne] != "number") return L.destroy(new Error("Invalid qos vector")), !1;
        U += 1;
      } else return L.destroy(new Error("Invalid qos vector")), !1;
      let $ = null;
      if (V === 5) {
        if ($ = B(L, ae, se, U), !$) return !1;
        U += $.length;
      }
      return L.write(t.SUBACK_HEADER), K(L, U), d(L, ee), $ !== null && $.write(), L.write(r.from(ge));
    }
    function T(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.messageId,
        ge = Q.dup ? t.DUP_MASK : 0,
        ae = Q.unsubscriptions,
        U = Q.properties,
        $ = 0;
      if (typeof ee != "number") return L.destroy(new Error("Invalid messageId")), !1;
      if ($ += 2, typeof ae == "object" && ae.length) for (let ye = 0; ye < ae.length; ye += 1) {
        if (typeof ae[ye] != "string") return L.destroy(new Error("Invalid unsubscriptions")), !1;
        $ += r.byteLength(ae[ye]) + 2;
      } else return L.destroy(new Error("Invalid unsubscriptions")), !1;
      let ne = null;
      if (V === 5) {
        if (ne = X(L, U), !ne) return !1;
        $ += ne.length;
      }
      L.write(t.UNSUBSCRIBE_HEADER[1][ge ? 1 : 0][0]), K(L, $), d(L, ee), ne !== null && ne.write();
      let de = !0;
      for (let ye = 0; ye < ae.length; ye++) de = W(L, ae[ye]);
      return de;
    }
    function j(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.messageId,
        ge = Q.dup ? t.DUP_MASK : 0,
        ae = Q.granted,
        U = Q.properties,
        $ = Q.cmd,
        ne = 0,
        de = 2;
      if (typeof ee != "number") return L.destroy(new Error("Invalid messageId")), !1;
      if (V === 5) if (typeof ae == "object" && ae.length) for (let we = 0; we < ae.length; we += 1) {
        if (typeof ae[we] != "number") return L.destroy(new Error("Invalid qos vector")), !1;
        de += 1;
      } else return L.destroy(new Error("Invalid qos vector")), !1;
      let ye = null;
      if (V === 5) {
        if (ye = B(L, U, se, de), !ye) return !1;
        de += ye.length;
      }
      return L.write(t.ACKS[$][ne][ge][0]), K(L, de), d(L, ee), ye !== null && ye.write(), V === 5 && L.write(r.from(ae)), !0;
    }
    function N(Y, L, se) {
      return L.write(t.EMPTY[Y.cmd]);
    }
    function q(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.reasonCode,
        ge = Q.properties,
        ae = V === 5 ? 1 : 0,
        U = null;
      if (V === 5) {
        if (U = B(L, ge, se, ae), !U) return !1;
        ae += U.length;
      }
      return L.write(r.from([t.codes.disconnect << 4])), K(L, ae), V === 5 && L.write(r.from([ee])), U !== null && U.write(), !0;
    }
    function R(Y, L, se) {
      let V = se ? se.protocolVersion : 4,
        Q = Y || {},
        ee = Q.reasonCode,
        ge = Q.properties,
        ae = V === 5 ? 1 : 0;
      V !== 5 && L.destroy(new Error("Invalid mqtt version for auth packet"));
      let U = B(L, ge, se, ae);
      return U ? (ae += U.length, L.write(r.from([t.codes.auth << 4])), K(L, ae), L.write(r.from([ee])), U !== null && U.write(), !0) : !1;
    }
    var H = {};
    function K(Y, L) {
      if (L > t.VARBYTEINT_MAX) return Y.destroy(new Error(`Invalid variable byte integer: ${L}`)), !1;
      let se = H[L];
      return se || (se = g(L), L < 16384 && (H[L] = se)), a("writeVarByteInt: writing to stream: %o", se), Y.write(se);
    }
    function W(Y, L) {
      let se = r.byteLength(L);
      return d(Y, se), a("writeString: %s", L), Y.write(L, "utf8");
    }
    function ue(Y, L, se) {
      W(Y, L), W(Y, se);
    }
    function te(Y, L) {
      return a("writeNumberCached: number: %d", L), a("writeNumberCached: %o", u[L]), Y.write(u[L]);
    }
    function J(Y, L) {
      let se = h(L);
      return a("writeNumberGenerated: %o", se), Y.write(se);
    }
    function oe(Y, L) {
      let se = m(L);
      return a("write4ByteNumber: %o", se), Y.write(se);
    }
    function z(Y, L) {
      typeof L == "string" ? W(Y, L) : L ? (d(Y, L.length), Y.write(L)) : d(Y, 0);
    }
    function X(Y, L) {
      if (typeof L != "object" || L.length != null) return {
        length: 1,
        write() {
          me(Y, {}, 0);
        }
      };
      let se = 0;
      function V(Q, ee) {
        let ge = t.propertiesTypes[Q],
          ae = 0;
        switch (ge) {
          case "byte":
            {
              if (typeof ee != "boolean") return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 2;
              break;
            }
          case "int8":
            {
              if (typeof ee != "number" || ee < 0 || ee > 255) return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 2;
              break;
            }
          case "binary":
            {
              if (ee && ee === null) return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 1 + r.byteLength(ee) + 2;
              break;
            }
          case "int16":
            {
              if (typeof ee != "number" || ee < 0 || ee > 65535) return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 3;
              break;
            }
          case "int32":
            {
              if (typeof ee != "number" || ee < 0 || ee > 4294967295) return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 5;
              break;
            }
          case "var":
            {
              if (typeof ee != "number" || ee < 0 || ee > 268435455) return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 1 + r.byteLength(g(ee));
              break;
            }
          case "string":
            {
              if (typeof ee != "string") return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += 3 + r.byteLength(ee.toString());
              break;
            }
          case "pair":
            {
              if (typeof ee != "object") return Y.destroy(new Error(`Invalid ${Q}: ${ee}`)), !1;
              ae += Object.getOwnPropertyNames(ee).reduce((U, $) => {
                let ne = ee[$];
                return Array.isArray(ne) ? U += ne.reduce((de, ye) => (de += 3 + r.byteLength($.toString()) + 2 + r.byteLength(ye.toString()), de), 0) : U += 3 + r.byteLength($.toString()) + 2 + r.byteLength(ee[$].toString()), U;
              }, 0);
              break;
            }
          default:
            return Y.destroy(new Error(`Invalid property ${Q}: ${ee}`)), !1;
        }
        return ae;
      }
      if (L) for (let Q in L) {
        let ee = 0,
          ge = 0,
          ae = L[Q];
        if (ae !== void 0) {
          if (Array.isArray(ae)) for (let U = 0; U < ae.length; U++) {
            if (ge = V(Q, ae[U]), !ge) return !1;
            ee += ge;
          } else {
            if (ge = V(Q, ae), !ge) return !1;
            ee = ge;
          }
          if (!ee) return !1;
          se += ee;
        }
      }
      return {
        length: r.byteLength(g(se)) + se,
        write() {
          me(Y, L, se);
        }
      };
    }
    function B(Y, L, se, V) {
      let Q = ["reasonString", "userProperties"],
        ee = se && se.properties && se.properties.maximumPacketSize ? se.properties.maximumPacketSize : 0,
        ge = X(Y, L);
      if (ee) for (; V + ge.length > ee;) {
        let ae = Q.shift();
        if (ae && L[ae]) delete L[ae], ge = X(Y, L);else return !1;
      }
      return ge;
    }
    function re(Y, L, se) {
      switch (t.propertiesTypes[L]) {
        case "byte":
          {
            Y.write(r.from([t.properties[L]])), Y.write(r.from([+se]));
            break;
          }
        case "int8":
          {
            Y.write(r.from([t.properties[L]])), Y.write(r.from([se]));
            break;
          }
        case "binary":
          {
            Y.write(r.from([t.properties[L]])), z(Y, se);
            break;
          }
        case "int16":
          {
            Y.write(r.from([t.properties[L]])), d(Y, se);
            break;
          }
        case "int32":
          {
            Y.write(r.from([t.properties[L]])), oe(Y, se);
            break;
          }
        case "var":
          {
            Y.write(r.from([t.properties[L]])), K(Y, se);
            break;
          }
        case "string":
          {
            Y.write(r.from([t.properties[L]])), W(Y, se);
            break;
          }
        case "pair":
          {
            Object.getOwnPropertyNames(se).forEach(V => {
              let Q = se[V];
              Array.isArray(Q) ? Q.forEach(ee => {
                Y.write(r.from([t.properties[L]])), ue(Y, V.toString(), ee.toString());
              }) : (Y.write(r.from([t.properties[L]])), ue(Y, V.toString(), Q.toString()));
            });
            break;
          }
        default:
          return Y.destroy(new Error(`Invalid property ${L} value: ${se}`)), !1;
      }
    }
    function me(Y, L, se) {
      K(Y, se);
      for (let V in L) if (Object.prototype.hasOwnProperty.call(L, V) && L[V] != null) {
        let Q = L[V];
        if (Array.isArray(Q)) for (let ee = 0; ee < Q.length; ee++) re(Y, V, Q[ee]);else re(Y, V, Q);
      }
    }
    function ie(Y) {
      return Y ? Y instanceof r ? Y.length : r.byteLength(Y) : 0;
    }
    function _e(Y) {
      return typeof Y == "string" || Y instanceof r;
    }
    e.exports = _;
  }),
  pf = be((l, e) => {
    he(), pe(), fe();
    var t = su(),
      {
        EventEmitter: r
      } = (Wt(), Re(Rt)),
      {
        Buffer: s
      } = (De(), Re(Le));
    function o(n, a) {
      let u = new i();
      return t(n, u, a), u.concat();
    }
    var i = class extends r {
      constructor() {
        super(), this._array = new Array(20), this._i = 0;
      }
      write(n) {
        return this._array[this._i++] = n, !0;
      }
      concat() {
        let n = 0,
          a = new Array(this._array.length),
          u = this._array,
          h = 0,
          p;
        for (p = 0; p < u.length && u[p] !== void 0; p++) typeof u[p] != "string" ? a[p] = u[p].length : a[p] = s.byteLength(u[p]), n += a[p];
        let g = s.allocUnsafe(n);
        for (p = 0; p < u.length && u[p] !== void 0; p++) typeof u[p] != "string" ? (u[p].copy(g, h), h += a[p]) : (g.write(u[p], h), h += a[p]);
        return g;
      }
      destroy(n) {
        n && this.emit("error", n);
      }
    };
    e.exports = o;
  }),
  df = be(l => {
    he(), pe(), fe(), l.parser = cf().parser, l.generate = pf(), l.writeToStream = su();
  }),
  yf = be((l, e) => {
    he(), pe(), fe(), e.exports = r;
    function t(o) {
      return o instanceof Cn ? Cn.from(o) : new o.constructor(o.buffer.slice(), o.byteOffset, o.length);
    }
    function r(o) {
      if (o = o || {}, o.circles) return s(o);
      let i = new Map();
      if (i.set(Date, p => new Date(p)), i.set(Map, (p, g) => new Map(a(Array.from(p), g))), i.set(Set, (p, g) => new Set(a(Array.from(p), g))), o.constructorHandlers) for (let p of o.constructorHandlers) i.set(p[0], p[1]);
      let n = null;
      return o.proto ? h : u;
      function a(p, g) {
        let m = Object.keys(p),
          d = new Array(m.length);
        for (let w = 0; w < m.length; w++) {
          let _ = m[w],
            A = p[_];
          typeof A != "object" || A === null ? d[_] = A : A.constructor !== Object && (n = i.get(A.constructor)) ? d[_] = n(A, g) : ArrayBuffer.isView(A) ? d[_] = t(A) : d[_] = g(A);
        }
        return d;
      }
      function u(p) {
        if (typeof p != "object" || p === null) return p;
        if (Array.isArray(p)) return a(p, u);
        if (p.constructor !== Object && (n = i.get(p.constructor))) return n(p, u);
        let g = {};
        for (let m in p) {
          if (Object.hasOwnProperty.call(p, m) === !1) continue;
          let d = p[m];
          typeof d != "object" || d === null ? g[m] = d : d.constructor !== Object && (n = i.get(d.constructor)) ? g[m] = n(d, u) : ArrayBuffer.isView(d) ? g[m] = t(d) : g[m] = u(d);
        }
        return g;
      }
      function h(p) {
        if (typeof p != "object" || p === null) return p;
        if (Array.isArray(p)) return a(p, h);
        if (p.constructor !== Object && (n = i.get(p.constructor))) return n(p, h);
        let g = {};
        for (let m in p) {
          let d = p[m];
          typeof d != "object" || d === null ? g[m] = d : d.constructor !== Object && (n = i.get(d.constructor)) ? g[m] = n(d, h) : ArrayBuffer.isView(d) ? g[m] = t(d) : g[m] = h(d);
        }
        return g;
      }
    }
    function s(o) {
      let i = [],
        n = [],
        a = new Map();
      if (a.set(Date, m => new Date(m)), a.set(Map, (m, d) => new Map(h(Array.from(m), d))), a.set(Set, (m, d) => new Set(h(Array.from(m), d))), o.constructorHandlers) for (let m of o.constructorHandlers) a.set(m[0], m[1]);
      let u = null;
      return o.proto ? g : p;
      function h(m, d) {
        let w = Object.keys(m),
          _ = new Array(w.length);
        for (let A = 0; A < w.length; A++) {
          let v = w[A],
            S = m[v];
          if (typeof S != "object" || S === null) _[v] = S;else if (S.constructor !== Object && (u = a.get(S.constructor))) _[v] = u(S, d);else if (ArrayBuffer.isView(S)) _[v] = t(S);else {
            let k = i.indexOf(S);
            k !== -1 ? _[v] = n[k] : _[v] = d(S);
          }
        }
        return _;
      }
      function p(m) {
        if (typeof m != "object" || m === null) return m;
        if (Array.isArray(m)) return h(m, p);
        if (m.constructor !== Object && (u = a.get(m.constructor))) return u(m, p);
        let d = {};
        i.push(m), n.push(d);
        for (let w in m) {
          if (Object.hasOwnProperty.call(m, w) === !1) continue;
          let _ = m[w];
          if (typeof _ != "object" || _ === null) d[w] = _;else if (_.constructor !== Object && (u = a.get(_.constructor))) d[w] = u(_, p);else if (ArrayBuffer.isView(_)) d[w] = t(_);else {
            let A = i.indexOf(_);
            A !== -1 ? d[w] = n[A] : d[w] = p(_);
          }
        }
        return i.pop(), n.pop(), d;
      }
      function g(m) {
        if (typeof m != "object" || m === null) return m;
        if (Array.isArray(m)) return h(m, g);
        if (m.constructor !== Object && (u = a.get(m.constructor))) return u(m, g);
        let d = {};
        i.push(m), n.push(d);
        for (let w in m) {
          let _ = m[w];
          if (typeof _ != "object" || _ === null) d[w] = _;else if (_.constructor !== Object && (u = a.get(_.constructor))) d[w] = u(_, g);else if (ArrayBuffer.isView(_)) d[w] = t(_);else {
            let A = i.indexOf(_);
            A !== -1 ? d[w] = n[A] : d[w] = g(_);
          }
        }
        return i.pop(), n.pop(), d;
      }
    }
  }),
  gf = be((l, e) => {
    he(), pe(), fe(), e.exports = yf()();
  }),
  bf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.validateTopic = e, l.validateTopics = t;
    function e(r) {
      let s = r.split("/");
      for (let o = 0; o < s.length; o++) if (s[o] !== "+") {
        if (s[o] === "#") return o === s.length - 1;
        if (s[o].indexOf("+") !== -1 || s[o].indexOf("#") !== -1) return !1;
      }
      return !0;
    }
    function t(r) {
      if (r.length === 0) return "empty_topic_list";
      for (let s = 0; s < r.length; s++) if (!e(r[s])) return r[s];
      return null;
    }
  }),
  au = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = Kt(),
      t = {
        objectMode: !0
      },
      r = {
        clean: !0
      },
      s = class {
        options;
        _inflights;
        constructor(o) {
          this.options = o || {}, this.options = {
            ...r,
            ...o
          }, this._inflights = new Map();
        }
        put(o, i) {
          return this._inflights.set(o.messageId, o), i && i(), this;
        }
        createStream() {
          let o = new e.Readable(t),
            i = [],
            n = !1,
            a = 0;
          return this._inflights.forEach((u, h) => {
            i.push(u);
          }), o._read = () => {
            !n && a < i.length ? o.push(i[a++]) : o.push(null);
          }, o.destroy = u => {
            if (!n) return n = !0, setTimeout(() => {
              o.emit("close");
            }, 0), o;
          }, o;
        }
        del(o, i) {
          let n = this._inflights.get(o.messageId);
          return n ? (this._inflights.delete(o.messageId), i(null, n)) : i && i(new Error("missing packet")), this;
        }
        get(o, i) {
          let n = this._inflights.get(o.messageId);
          return n ? i(null, n) : i && i(new Error("missing packet")), this;
        }
        close(o) {
          this.options.clean && (this._inflights = null), o && o();
        }
      };
    l.default = s;
  }),
  mf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = [0, 16, 128, 131, 135, 144, 145, 151, 153],
      t = (r, s, o) => {
        r.log("handlePublish: packet %o", s), o = typeof o < "u" ? o : r.noop;
        let i = s.topic.toString(),
          n = s.payload,
          {
            qos: a
          } = s,
          {
            messageId: u
          } = s,
          {
            options: h
          } = r;
        if (r.options.protocolVersion === 5) {
          let p;
          if (s.properties && (p = s.properties.topicAlias), typeof p < "u") if (i.length === 0) {
            if (p > 0 && p <= 65535) {
              let g = r.topicAliasRecv.getTopicByAlias(p);
              if (g) i = g, r.log("handlePublish :: topic complemented by alias. topic: %s - alias: %d", i, p);else {
                r.log("handlePublish :: unregistered topic alias. alias: %d", p), r.emit("error", new Error("Received unregistered Topic Alias"));
                return;
              }
            } else {
              r.log("handlePublish :: topic alias out of range. alias: %d", p), r.emit("error", new Error("Received Topic Alias is out of range"));
              return;
            }
          } else if (r.topicAliasRecv.put(i, p)) r.log("handlePublish :: registered topic: %s - alias: %d", i, p);else {
            r.log("handlePublish :: topic alias out of range. alias: %d", p), r.emit("error", new Error("Received Topic Alias is out of range"));
            return;
          }
        }
        switch (r.log("handlePublish: qos %d", a), a) {
          case 2:
            {
              h.customHandleAcks(i, n, s, (p, g) => {
                if (typeof p == "number" && (g = p, p = null), p) return r.emit("error", p);
                if (e.indexOf(g) === -1) return r.emit("error", new Error("Wrong reason code for pubrec"));
                g ? r._sendPacket({
                  cmd: "pubrec",
                  messageId: u,
                  reasonCode: g
                }, o) : r.incomingStore.put(s, () => {
                  r._sendPacket({
                    cmd: "pubrec",
                    messageId: u
                  }, o);
                });
              });
              break;
            }
          case 1:
            {
              h.customHandleAcks(i, n, s, (p, g) => {
                if (typeof p == "number" && (g = p, p = null), p) return r.emit("error", p);
                if (e.indexOf(g) === -1) return r.emit("error", new Error("Wrong reason code for puback"));
                g || r.emit("message", i, n, s), r.handleMessage(s, m => {
                  if (m) return o && o(m);
                  r._sendPacket({
                    cmd: "puback",
                    messageId: u,
                    reasonCode: g
                  }, o);
                });
              });
              break;
            }
          case 0:
            r.emit("message", i, n, s), r.handleMessage(s, o);
            break;
          default:
            r.log("handlePublish: unknown QoS. Doing nothing.");
            break;
        }
      };
    l.default = t;
  }),
  wf = be((l, e) => {
    e.exports = {
      version: "5.14.1"
    };
  }),
  cr = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.MQTTJS_VERSION = l.nextTick = l.ErrorWithSubackPacket = l.ErrorWithReasonCode = void 0, l.applyMixin = r;
    var e = class lu extends Error {
      code;
      constructor(o, i) {
        super(o), this.code = i, Object.setPrototypeOf(this, lu.prototype), Object.getPrototypeOf(this).name = "ErrorWithReasonCode";
      }
    };
    l.ErrorWithReasonCode = e;
    var t = class uu extends Error {
      packet;
      constructor(o, i) {
        super(o), this.packet = i, Object.setPrototypeOf(this, uu.prototype), Object.getPrototypeOf(this).name = "ErrorWithSubackPacket";
      }
    };
    l.ErrorWithSubackPacket = t;
    function r(s, o, i = !1) {
      let n = [o];
      for (;;) {
        let a = n[0],
          u = Object.getPrototypeOf(a);
        if (u?.prototype) n.unshift(u);else break;
      }
      for (let a of n) for (let u of Object.getOwnPropertyNames(a.prototype)) (i || u !== "constructor") && Object.defineProperty(s.prototype, u, Object.getOwnPropertyDescriptor(a.prototype, u) ?? Object.create(null));
    }
    l.nextTick = typeof Ce?.nextTick == "function" ? Ce.nextTick : s => {
      setTimeout(s, 0);
    }, l.MQTTJS_VERSION = wf().version;
  }),
  Wn = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.ReasonCodes = void 0;
    var e = cr();
    l.ReasonCodes = {
      0: "",
      1: "Unacceptable protocol version",
      2: "Identifier rejected",
      3: "Server unavailable",
      4: "Bad username or password",
      5: "Not authorized",
      16: "No matching subscribers",
      17: "No subscription existed",
      128: "Unspecified error",
      129: "Malformed Packet",
      130: "Protocol Error",
      131: "Implementation specific error",
      132: "Unsupported Protocol Version",
      133: "Client Identifier not valid",
      134: "Bad User Name or Password",
      135: "Not authorized",
      136: "Server unavailable",
      137: "Server busy",
      138: "Banned",
      139: "Server shutting down",
      140: "Bad authentication method",
      141: "Keep Alive timeout",
      142: "Session taken over",
      143: "Topic Filter invalid",
      144: "Topic Name invalid",
      145: "Packet identifier in use",
      146: "Packet Identifier not found",
      147: "Receive Maximum exceeded",
      148: "Topic Alias invalid",
      149: "Packet too large",
      150: "Message rate too high",
      151: "Quota exceeded",
      152: "Administrative action",
      153: "Payload format invalid",
      154: "Retain not supported",
      155: "QoS not supported",
      156: "Use another server",
      157: "Server moved",
      158: "Shared Subscriptions not supported",
      159: "Connection rate exceeded",
      160: "Maximum connect time",
      161: "Subscription Identifiers not supported",
      162: "Wildcard Subscriptions not supported"
    };
    var t = (r, s) => {
      let {
          messageId: o
        } = s,
        i = s.cmd,
        n = null,
        a = r.outgoing[o] ? r.outgoing[o].cb : null,
        u = null;
      if (!a) {
        r.log("_handleAck :: Server sent an ack in error. Ignoring.");
        return;
      }
      switch (r.log("_handleAck :: packet type", i), i) {
        case "pubcomp":
        case "puback":
          {
            let h = s.reasonCode;
            h && h > 0 && h !== 16 ? (u = new e.ErrorWithReasonCode(`Publish error: ${l.ReasonCodes[h]}`, h), r._removeOutgoingAndStoreMessage(o, () => {
              a(u, s);
            })) : r._removeOutgoingAndStoreMessage(o, a);
            break;
          }
        case "pubrec":
          {
            n = {
              cmd: "pubrel",
              qos: 2,
              messageId: o
            };
            let h = s.reasonCode;
            h && h > 0 && h !== 16 ? (u = new e.ErrorWithReasonCode(`Publish error: ${l.ReasonCodes[h]}`, h), r._removeOutgoingAndStoreMessage(o, () => {
              a(u, s);
            })) : r._sendPacket(n);
            break;
          }
        case "suback":
          {
            delete r.outgoing[o], r.messageIdProvider.deallocate(o);
            let h = s.granted;
            for (let p = 0; p < h.length; p++) {
              let g = h[p];
              if ((g & 128) !== 0) {
                u = new Error(`Subscribe error: ${l.ReasonCodes[g]}`), u.code = g;
                let m = r.messageIdToTopic[o];
                m && m.forEach(d => {
                  delete r._resubscribeTopics[d];
                });
              }
            }
            delete r.messageIdToTopic[o], r._invokeStoreProcessingQueue(), a(u, s);
            break;
          }
        case "unsuback":
          {
            delete r.outgoing[o], r.messageIdProvider.deallocate(o), r._invokeStoreProcessingQueue(), a(null, s);
            break;
          }
        default:
          r.emit("error", new Error("unrecognized packet type"));
      }
      r.disconnecting && Object.keys(r.outgoing).length === 0 && r.emit("outgoingEmpty");
    };
    l.default = t;
  }),
  vf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = cr(),
      t = Wn(),
      r = (s, o) => {
        let {
            options: i
          } = s,
          n = i.protocolVersion,
          a = n === 5 ? o.reasonCode : o.returnCode;
        if (n !== 5) {
          let u = new e.ErrorWithReasonCode(`Protocol error: Auth packets are only supported in MQTT 5. Your version:${n}`, a);
          s.emit("error", u);
          return;
        }
        s.handleAuth(o, (u, h) => {
          if (u) {
            s.emit("error", u);
            return;
          }
          if (a === 24) s.reconnecting = !1, s._sendPacket(h);else {
            let p = new e.ErrorWithReasonCode(`Connection refused: ${t.ReasonCodes[a]}`, a);
            s.emit("error", p);
          }
        });
      };
    l.default = r;
  }),
  _f = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.LRUCache = void 0;
    var e = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date,
      t = new Set(),
      r = typeof Ce == "object" && Ce ? Ce : {},
      s = (m, d, w, _) => {
        typeof r.emitWarning == "function" ? r.emitWarning(m, d, w, _) : console.error(`[${w}] ${d}: ${m}`);
      },
      o = globalThis.AbortController,
      i = globalThis.AbortSignal;
    if (typeof o > "u") {
      i = class {
        onabort;
        _onabort = [];
        reason;
        aborted = !1;
        addEventListener(w, _) {
          this._onabort.push(_);
        }
      }, o = class {
        constructor() {
          d();
        }
        signal = new i();
        abort(w) {
          if (!this.signal.aborted) {
            this.signal.reason = w, this.signal.aborted = !0;
            for (let _ of this.signal._onabort) _(w);
            this.signal.onabort?.(w);
          }
        }
      };
      let m = r.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1",
        d = () => {
          m && (m = !1, s("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", d));
        };
    }
    var n = m => !t.has(m),
      a = m => m && m === Math.floor(m) && m > 0 && isFinite(m),
      u = m => a(m) ? m <= Math.pow(2, 8) ? Uint8Array : m <= Math.pow(2, 16) ? Uint16Array : m <= Math.pow(2, 32) ? Uint32Array : m <= Number.MAX_SAFE_INTEGER ? h : null : null,
      h = class extends Array {
        constructor(m) {
          super(m), this.fill(0);
        }
      },
      p = class kr {
        heap;
        length;
        static #e = !1;
        static create(d) {
          let w = u(d);
          if (!w) return [];
          kr.#e = !0;
          let _ = new kr(d, w);
          return kr.#e = !1, _;
        }
        constructor(d, w) {
          if (!kr.#e) throw new TypeError("instantiate Stack using Stack.create(n)");
          this.heap = new w(d), this.length = 0;
        }
        push(d) {
          this.heap[this.length++] = d;
        }
        pop() {
          return this.heap[--this.length];
        }
      },
      g = class cu {
        #e;
        #t;
        #o;
        #s;
        #m;
        #f;
        ttl;
        ttlResolution;
        ttlAutopurge;
        updateAgeOnGet;
        updateAgeOnHas;
        allowStale;
        noDisposeOnSet;
        noUpdateTTL;
        maxEntrySize;
        sizeCalculation;
        noDeleteOnFetchRejection;
        noDeleteOnStaleGet;
        allowStaleOnFetchAbort;
        allowStaleOnFetchRejection;
        ignoreFetchAbort;
        #n;
        #c;
        #a;
        #i;
        #r;
        #h;
        #d;
        #y;
        #g;
        #A;
        #b;
        #E;
        #S;
        #p;
        #v;
        #x;
        #l;
        static unsafeExposeInternals(d) {
          return {
            starts: d.#S,
            ttls: d.#p,
            sizes: d.#E,
            keyMap: d.#a,
            keyList: d.#i,
            valList: d.#r,
            next: d.#h,
            prev: d.#d,
            get head() {
              return d.#y;
            },
            get tail() {
              return d.#g;
            },
            free: d.#A,
            isBackgroundFetch: w => d.#u(w),
            backgroundFetch: (w, _, A, v) => d.#L(w, _, A, v),
            moveToTail: w => d.#j(w),
            indexes: w => d.#P(w),
            rindexes: w => d.#T(w),
            isStale: w => d.#_(w)
          };
        }
        get max() {
          return this.#e;
        }
        get maxSize() {
          return this.#t;
        }
        get calculatedSize() {
          return this.#c;
        }
        get size() {
          return this.#n;
        }
        get fetchMethod() {
          return this.#m;
        }
        get memoMethod() {
          return this.#f;
        }
        get dispose() {
          return this.#o;
        }
        get disposeAfter() {
          return this.#s;
        }
        constructor(d) {
          let {
            max: w = 0,
            ttl: _,
            ttlResolution: A = 1,
            ttlAutopurge: v,
            updateAgeOnGet: S,
            updateAgeOnHas: k,
            allowStale: E,
            dispose: I,
            disposeAfter: x,
            noDisposeOnSet: T,
            noUpdateTTL: j,
            maxSize: N = 0,
            maxEntrySize: q = 0,
            sizeCalculation: R,
            fetchMethod: H,
            memoMethod: K,
            noDeleteOnFetchRejection: W,
            noDeleteOnStaleGet: ue,
            allowStaleOnFetchRejection: te,
            allowStaleOnFetchAbort: J,
            ignoreFetchAbort: oe
          } = d;
          if (w !== 0 && !a(w)) throw new TypeError("max option must be a nonnegative integer");
          let z = w ? u(w) : Array;
          if (!z) throw new Error("invalid max value: " + w);
          if (this.#e = w, this.#t = N, this.maxEntrySize = q || this.#t, this.sizeCalculation = R, this.sizeCalculation) {
            if (!this.#t && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
            if (typeof this.sizeCalculation != "function") throw new TypeError("sizeCalculation set to non-function");
          }
          if (K !== void 0 && typeof K != "function") throw new TypeError("memoMethod must be a function if defined");
          if (this.#f = K, H !== void 0 && typeof H != "function") throw new TypeError("fetchMethod must be a function if specified");
          if (this.#m = H, this.#x = !!H, this.#a = new Map(), this.#i = new Array(w).fill(void 0), this.#r = new Array(w).fill(void 0), this.#h = new z(w), this.#d = new z(w), this.#y = 0, this.#g = 0, this.#A = p.create(w), this.#n = 0, this.#c = 0, typeof I == "function" && (this.#o = I), typeof x == "function" ? (this.#s = x, this.#b = []) : (this.#s = void 0, this.#b = void 0), this.#v = !!this.#o, this.#l = !!this.#s, this.noDisposeOnSet = !!T, this.noUpdateTTL = !!j, this.noDeleteOnFetchRejection = !!W, this.allowStaleOnFetchRejection = !!te, this.allowStaleOnFetchAbort = !!J, this.ignoreFetchAbort = !!oe, this.maxEntrySize !== 0) {
            if (this.#t !== 0 && !a(this.#t)) throw new TypeError("maxSize must be a positive integer if specified");
            if (!a(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
            this.#N();
          }
          if (this.allowStale = !!E, this.noDeleteOnStaleGet = !!ue, this.updateAgeOnGet = !!S, this.updateAgeOnHas = !!k, this.ttlResolution = a(A) || A === 0 ? A : 1, this.ttlAutopurge = !!v, this.ttl = _ || 0, this.ttl) {
            if (!a(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
            this.#w();
          }
          if (this.#e === 0 && this.ttl === 0 && this.#t === 0) throw new TypeError("At least one of max, maxSize, or ttl is required");
          if (!this.ttlAutopurge && !this.#e && !this.#t) {
            let X = "LRU_CACHE_UNBOUNDED";
            n(X) && (t.add(X), s("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", X, cu));
          }
        }
        getRemainingTTL(d) {
          return this.#a.has(d) ? 1 / 0 : 0;
        }
        #w() {
          let d = new h(this.#e),
            w = new h(this.#e);
          this.#p = d, this.#S = w, this.#k = (v, S, k = e.now()) => {
            if (w[v] = S !== 0 ? k : 0, d[v] = S, S !== 0 && this.ttlAutopurge) {
              let E = setTimeout(() => {
                this.#_(v) && this.#O(this.#i[v], "expire");
              }, S + 1);
              E.unref && E.unref();
            }
          }, this.#R = v => {
            w[v] = d[v] !== 0 ? e.now() : 0;
          }, this.#I = (v, S) => {
            if (d[S]) {
              let k = d[S],
                E = w[S];
              if (!k || !E) return;
              v.ttl = k, v.start = E, v.now = _ || A();
              let I = v.now - E;
              v.remainingTTL = k - I;
            }
          };
          let _ = 0,
            A = () => {
              let v = e.now();
              if (this.ttlResolution > 0) {
                _ = v;
                let S = setTimeout(() => _ = 0, this.ttlResolution);
                S.unref && S.unref();
              }
              return v;
            };
          this.getRemainingTTL = v => {
            let S = this.#a.get(v);
            if (S === void 0) return 0;
            let k = d[S],
              E = w[S];
            if (!k || !E) return 1 / 0;
            let I = (_ || A()) - E;
            return k - I;
          }, this.#_ = v => {
            let S = w[v],
              k = d[v];
            return !!k && !!S && (_ || A()) - S > k;
          };
        }
        #R = () => {};
        #I = () => {};
        #k = () => {};
        #_ = () => !1;
        #N() {
          let d = new h(this.#e);
          this.#c = 0, this.#E = d, this.#C = w => {
            this.#c -= d[w], d[w] = 0;
          }, this.#M = (w, _, A, v) => {
            if (this.#u(_)) return 0;
            if (!a(A)) if (v) {
              if (typeof v != "function") throw new TypeError("sizeCalculation must be a function");
              if (A = v(_, w), !a(A)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
            } else throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
            return A;
          }, this.#B = (w, _, A) => {
            if (d[w] = _, this.#t) {
              let v = this.#t - d[w];
              for (; this.#c > v;) this.#U(!0);
            }
            this.#c += d[w], A && (A.entrySize = _, A.totalCalculatedSize = this.#c);
          };
        }
        #C = d => {};
        #B = (d, w, _) => {};
        #M = (d, w, _, A) => {
          if (_ || A) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          return 0;
        };
        *#P({
          allowStale: d = this.allowStale
        } = {}) {
          if (this.#n) for (let w = this.#g; !(!this.#D(w) || ((d || !this.#_(w)) && (yield w), w === this.#y));) w = this.#d[w];
        }
        *#T({
          allowStale: d = this.allowStale
        } = {}) {
          if (this.#n) for (let w = this.#y; !(!this.#D(w) || ((d || !this.#_(w)) && (yield w), w === this.#g));) w = this.#h[w];
        }
        #D(d) {
          return d !== void 0 && this.#a.get(this.#i[d]) === d;
        }
        *entries() {
          for (let d of this.#P()) this.#r[d] !== void 0 && this.#i[d] !== void 0 && !this.#u(this.#r[d]) && (yield [this.#i[d], this.#r[d]]);
        }
        *rentries() {
          for (let d of this.#T()) this.#r[d] !== void 0 && this.#i[d] !== void 0 && !this.#u(this.#r[d]) && (yield [this.#i[d], this.#r[d]]);
        }
        *keys() {
          for (let d of this.#P()) {
            let w = this.#i[d];
            w !== void 0 && !this.#u(this.#r[d]) && (yield w);
          }
        }
        *rkeys() {
          for (let d of this.#T()) {
            let w = this.#i[d];
            w !== void 0 && !this.#u(this.#r[d]) && (yield w);
          }
        }
        *values() {
          for (let d of this.#P()) this.#r[d] !== void 0 && !this.#u(this.#r[d]) && (yield this.#r[d]);
        }
        *rvalues() {
          for (let d of this.#T()) this.#r[d] !== void 0 && !this.#u(this.#r[d]) && (yield this.#r[d]);
        }
        [Symbol.iterator]() {
          return this.entries();
        }
        [Symbol.toStringTag] = "LRUCache";
        find(d, w = {}) {
          for (let _ of this.#P()) {
            let A = this.#r[_],
              v = this.#u(A) ? A.__staleWhileFetching : A;
            if (v !== void 0 && d(v, this.#i[_], this)) return this.get(this.#i[_], w);
          }
        }
        forEach(d, w = this) {
          for (let _ of this.#P()) {
            let A = this.#r[_],
              v = this.#u(A) ? A.__staleWhileFetching : A;
            v !== void 0 && d.call(w, v, this.#i[_], this);
          }
        }
        rforEach(d, w = this) {
          for (let _ of this.#T()) {
            let A = this.#r[_],
              v = this.#u(A) ? A.__staleWhileFetching : A;
            v !== void 0 && d.call(w, v, this.#i[_], this);
          }
        }
        purgeStale() {
          let d = !1;
          for (let w of this.#T({
            allowStale: !0
          })) this.#_(w) && (this.#O(this.#i[w], "expire"), d = !0);
          return d;
        }
        info(d) {
          let w = this.#a.get(d);
          if (w === void 0) return;
          let _ = this.#r[w],
            A = this.#u(_) ? _.__staleWhileFetching : _;
          if (A === void 0) return;
          let v = {
            value: A
          };
          if (this.#p && this.#S) {
            let S = this.#p[w],
              k = this.#S[w];
            if (S && k) {
              let E = S - (e.now() - k);
              v.ttl = E, v.start = Date.now();
            }
          }
          return this.#E && (v.size = this.#E[w]), v;
        }
        dump() {
          let d = [];
          for (let w of this.#P({
            allowStale: !0
          })) {
            let _ = this.#i[w],
              A = this.#r[w],
              v = this.#u(A) ? A.__staleWhileFetching : A;
            if (v === void 0 || _ === void 0) continue;
            let S = {
              value: v
            };
            if (this.#p && this.#S) {
              S.ttl = this.#p[w];
              let k = e.now() - this.#S[w];
              S.start = Math.floor(Date.now() - k);
            }
            this.#E && (S.size = this.#E[w]), d.unshift([_, S]);
          }
          return d;
        }
        load(d) {
          this.clear();
          for (let [w, _] of d) {
            if (_.start) {
              let A = Date.now() - _.start;
              _.start = e.now() - A;
            }
            this.set(w, _.value, _);
          }
        }
        set(d, w, _ = {}) {
          if (w === void 0) return this.delete(d), this;
          let {
              ttl: A = this.ttl,
              start: v,
              noDisposeOnSet: S = this.noDisposeOnSet,
              sizeCalculation: k = this.sizeCalculation,
              status: E
            } = _,
            {
              noUpdateTTL: I = this.noUpdateTTL
            } = _,
            x = this.#M(d, w, _.size || 0, k);
          if (this.maxEntrySize && x > this.maxEntrySize) return E && (E.set = "miss", E.maxEntrySizeExceeded = !0), this.#O(d, "set"), this;
          let T = this.#n === 0 ? void 0 : this.#a.get(d);
          if (T === void 0) T = this.#n === 0 ? this.#g : this.#A.length !== 0 ? this.#A.pop() : this.#n === this.#e ? this.#U(!1) : this.#n, this.#i[T] = d, this.#r[T] = w, this.#a.set(d, T), this.#h[this.#g] = T, this.#d[T] = this.#g, this.#g = T, this.#n++, this.#B(T, x, E), E && (E.set = "add"), I = !1;else {
            this.#j(T);
            let j = this.#r[T];
            if (w !== j) {
              if (this.#x && this.#u(j)) {
                j.__abortController.abort(new Error("replaced"));
                let {
                  __staleWhileFetching: N
                } = j;
                N !== void 0 && !S && (this.#v && this.#o?.(N, d, "set"), this.#l && this.#b?.push([N, d, "set"]));
              } else S || (this.#v && this.#o?.(j, d, "set"), this.#l && this.#b?.push([j, d, "set"]));
              if (this.#C(T), this.#B(T, x, E), this.#r[T] = w, E) {
                E.set = "replace";
                let N = j && this.#u(j) ? j.__staleWhileFetching : j;
                N !== void 0 && (E.oldValue = N);
              }
            } else E && (E.set = "update");
          }
          if (A !== 0 && !this.#p && this.#w(), this.#p && (I || this.#k(T, A, v), E && this.#I(E, T)), !S && this.#l && this.#b) {
            let j = this.#b,
              N;
            for (; N = j?.shift();) this.#s?.(...N);
          }
          return this;
        }
        pop() {
          try {
            for (; this.#n;) {
              let d = this.#r[this.#y];
              if (this.#U(!0), this.#u(d)) {
                if (d.__staleWhileFetching) return d.__staleWhileFetching;
              } else if (d !== void 0) return d;
            }
          } finally {
            if (this.#l && this.#b) {
              let d = this.#b,
                w;
              for (; w = d?.shift();) this.#s?.(...w);
            }
          }
        }
        #U(d) {
          let w = this.#y,
            _ = this.#i[w],
            A = this.#r[w];
          return this.#x && this.#u(A) ? A.__abortController.abort(new Error("evicted")) : (this.#v || this.#l) && (this.#v && this.#o?.(A, _, "evict"), this.#l && this.#b?.push([A, _, "evict"])), this.#C(w), d && (this.#i[w] = void 0, this.#r[w] = void 0, this.#A.push(w)), this.#n === 1 ? (this.#y = this.#g = 0, this.#A.length = 0) : this.#y = this.#h[w], this.#a.delete(_), this.#n--, w;
        }
        has(d, w = {}) {
          let {
              updateAgeOnHas: _ = this.updateAgeOnHas,
              status: A
            } = w,
            v = this.#a.get(d);
          if (v !== void 0) {
            let S = this.#r[v];
            if (this.#u(S) && S.__staleWhileFetching === void 0) return !1;
            if (this.#_(v)) A && (A.has = "stale", this.#I(A, v));else return _ && this.#R(v), A && (A.has = "hit", this.#I(A, v)), !0;
          } else A && (A.has = "miss");
          return !1;
        }
        peek(d, w = {}) {
          let {
              allowStale: _ = this.allowStale
            } = w,
            A = this.#a.get(d);
          if (A === void 0 || !_ && this.#_(A)) return;
          let v = this.#r[A];
          return this.#u(v) ? v.__staleWhileFetching : v;
        }
        #L(d, w, _, A) {
          let v = w === void 0 ? void 0 : this.#r[w];
          if (this.#u(v)) return v;
          let S = new o(),
            {
              signal: k
            } = _;
          k?.addEventListener("abort", () => S.abort(k.reason), {
            signal: S.signal
          });
          let E = {
              signal: S.signal,
              options: _,
              context: A
            },
            I = (R, H = !1) => {
              let {
                  aborted: K
                } = S.signal,
                W = _.ignoreFetchAbort && R !== void 0;
              if (_.status && (K && !H ? (_.status.fetchAborted = !0, _.status.fetchError = S.signal.reason, W && (_.status.fetchAbortIgnored = !0)) : _.status.fetchResolved = !0), K && !W && !H) return T(S.signal.reason);
              let ue = N;
              return this.#r[w] === N && (R === void 0 ? ue.__staleWhileFetching ? this.#r[w] = ue.__staleWhileFetching : this.#O(d, "fetch") : (_.status && (_.status.fetchUpdated = !0), this.set(d, R, E.options))), R;
            },
            x = R => (_.status && (_.status.fetchRejected = !0, _.status.fetchError = R), T(R)),
            T = R => {
              let {
                  aborted: H
                } = S.signal,
                K = H && _.allowStaleOnFetchAbort,
                W = K || _.allowStaleOnFetchRejection,
                ue = W || _.noDeleteOnFetchRejection,
                te = N;
              if (this.#r[w] === N && (!ue || te.__staleWhileFetching === void 0 ? this.#O(d, "fetch") : K || (this.#r[w] = te.__staleWhileFetching)), W) return _.status && te.__staleWhileFetching !== void 0 && (_.status.returnedStale = !0), te.__staleWhileFetching;
              if (te.__returned === te) throw R;
            },
            j = (R, H) => {
              let K = this.#m?.(d, v, E);
              K && K instanceof Promise && K.then(W => R(W === void 0 ? void 0 : W), H), S.signal.addEventListener("abort", () => {
                (!_.ignoreFetchAbort || _.allowStaleOnFetchAbort) && (R(void 0), _.allowStaleOnFetchAbort && (R = W => I(W, !0)));
              });
            };
          _.status && (_.status.fetchDispatched = !0);
          let N = new Promise(j).then(I, x),
            q = Object.assign(N, {
              __abortController: S,
              __staleWhileFetching: v,
              __returned: void 0
            });
          return w === void 0 ? (this.set(d, q, {
            ...E.options,
            status: void 0
          }), w = this.#a.get(d)) : this.#r[w] = q, q;
        }
        #u(d) {
          if (!this.#x) return !1;
          let w = d;
          return !!w && w instanceof Promise && w.hasOwnProperty("__staleWhileFetching") && w.__abortController instanceof o;
        }
        async fetch(d, w = {}) {
          let {
            allowStale: _ = this.allowStale,
            updateAgeOnGet: A = this.updateAgeOnGet,
            noDeleteOnStaleGet: v = this.noDeleteOnStaleGet,
            ttl: S = this.ttl,
            noDisposeOnSet: k = this.noDisposeOnSet,
            size: E = 0,
            sizeCalculation: I = this.sizeCalculation,
            noUpdateTTL: x = this.noUpdateTTL,
            noDeleteOnFetchRejection: T = this.noDeleteOnFetchRejection,
            allowStaleOnFetchRejection: j = this.allowStaleOnFetchRejection,
            ignoreFetchAbort: N = this.ignoreFetchAbort,
            allowStaleOnFetchAbort: q = this.allowStaleOnFetchAbort,
            context: R,
            forceRefresh: H = !1,
            status: K,
            signal: W
          } = w;
          if (!this.#x) return K && (K.fetch = "get"), this.get(d, {
            allowStale: _,
            updateAgeOnGet: A,
            noDeleteOnStaleGet: v,
            status: K
          });
          let ue = {
              allowStale: _,
              updateAgeOnGet: A,
              noDeleteOnStaleGet: v,
              ttl: S,
              noDisposeOnSet: k,
              size: E,
              sizeCalculation: I,
              noUpdateTTL: x,
              noDeleteOnFetchRejection: T,
              allowStaleOnFetchRejection: j,
              allowStaleOnFetchAbort: q,
              ignoreFetchAbort: N,
              status: K,
              signal: W
            },
            te = this.#a.get(d);
          if (te === void 0) {
            K && (K.fetch = "miss");
            let J = this.#L(d, te, ue, R);
            return J.__returned = J;
          } else {
            let J = this.#r[te];
            if (this.#u(J)) {
              let B = _ && J.__staleWhileFetching !== void 0;
              return K && (K.fetch = "inflight", B && (K.returnedStale = !0)), B ? J.__staleWhileFetching : J.__returned = J;
            }
            let oe = this.#_(te);
            if (!H && !oe) return K && (K.fetch = "hit"), this.#j(te), A && this.#R(te), K && this.#I(K, te), J;
            let z = this.#L(d, te, ue, R),
              X = z.__staleWhileFetching !== void 0 && _;
            return K && (K.fetch = oe ? "stale" : "refresh", X && oe && (K.returnedStale = !0)), X ? z.__staleWhileFetching : z.__returned = z;
          }
        }
        async forceFetch(d, w = {}) {
          let _ = await this.fetch(d, w);
          if (_ === void 0) throw new Error("fetch() returned undefined");
          return _;
        }
        memo(d, w = {}) {
          let _ = this.#f;
          if (!_) throw new Error("no memoMethod provided to constructor");
          let {
              context: A,
              forceRefresh: v,
              ...S
            } = w,
            k = this.get(d, S);
          if (!v && k !== void 0) return k;
          let E = _(d, k, {
            options: S,
            context: A
          });
          return this.set(d, E, S), E;
        }
        get(d, w = {}) {
          let {
              allowStale: _ = this.allowStale,
              updateAgeOnGet: A = this.updateAgeOnGet,
              noDeleteOnStaleGet: v = this.noDeleteOnStaleGet,
              status: S
            } = w,
            k = this.#a.get(d);
          if (k !== void 0) {
            let E = this.#r[k],
              I = this.#u(E);
            return S && this.#I(S, k), this.#_(k) ? (S && (S.get = "stale"), I ? (S && _ && E.__staleWhileFetching !== void 0 && (S.returnedStale = !0), _ ? E.__staleWhileFetching : void 0) : (v || this.#O(d, "expire"), S && _ && (S.returnedStale = !0), _ ? E : void 0)) : (S && (S.get = "hit"), I ? E.__staleWhileFetching : (this.#j(k), A && this.#R(k), E));
          } else S && (S.get = "miss");
        }
        #F(d, w) {
          this.#d[w] = d, this.#h[d] = w;
        }
        #j(d) {
          d !== this.#g && (d === this.#y ? this.#y = this.#h[d] : this.#F(this.#d[d], this.#h[d]), this.#F(this.#g, d), this.#g = d);
        }
        delete(d) {
          return this.#O(d, "delete");
        }
        #O(d, w) {
          let _ = !1;
          if (this.#n !== 0) {
            let A = this.#a.get(d);
            if (A !== void 0) if (_ = !0, this.#n === 1) this.#W(w);else {
              this.#C(A);
              let v = this.#r[A];
              if (this.#u(v) ? v.__abortController.abort(new Error("deleted")) : (this.#v || this.#l) && (this.#v && this.#o?.(v, d, w), this.#l && this.#b?.push([v, d, w])), this.#a.delete(d), this.#i[A] = void 0, this.#r[A] = void 0, A === this.#g) this.#g = this.#d[A];else if (A === this.#y) this.#y = this.#h[A];else {
                let S = this.#d[A];
                this.#h[S] = this.#h[A];
                let k = this.#h[A];
                this.#d[k] = this.#d[A];
              }
              this.#n--, this.#A.push(A);
            }
          }
          if (this.#l && this.#b?.length) {
            let A = this.#b,
              v;
            for (; v = A?.shift();) this.#s?.(...v);
          }
          return _;
        }
        clear() {
          return this.#W("delete");
        }
        #W(d) {
          for (let w of this.#T({
            allowStale: !0
          })) {
            let _ = this.#r[w];
            if (this.#u(_)) _.__abortController.abort(new Error("deleted"));else {
              let A = this.#i[w];
              this.#v && this.#o?.(_, A, d), this.#l && this.#b?.push([_, A, d]);
            }
          }
          if (this.#a.clear(), this.#r.fill(void 0), this.#i.fill(void 0), this.#p && this.#S && (this.#p.fill(0), this.#S.fill(0)), this.#E && this.#E.fill(0), this.#y = 0, this.#g = 0, this.#A.length = 0, this.#c = 0, this.#n = 0, this.#l && this.#b) {
            let w = this.#b,
              _;
            for (; _ = w?.shift();) this.#s?.(..._);
          }
        }
      };
    l.LRUCache = g;
  }),
  _t = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.ContainerIterator = l.Container = l.Base = void 0;
    var e = class {
      constructor(s = 0) {
        this.iteratorType = s;
      }
      equals(s) {
        return this.o === s.o;
      }
    };
    l.ContainerIterator = e;
    var t = class {
      constructor() {
        this.i = 0;
      }
      get length() {
        return this.i;
      }
      size() {
        return this.i;
      }
      empty() {
        return this.i === 0;
      }
    };
    l.Base = t;
    var r = class extends t {};
    l.Container = r;
  }),
  Ef = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = _t(),
      t = class extends e.Base {
        constructor(s = []) {
          super(), this.S = [];
          let o = this;
          s.forEach(function (i) {
            o.push(i);
          });
        }
        clear() {
          this.i = 0, this.S = [];
        }
        push(s) {
          return this.S.push(s), this.i += 1, this.i;
        }
        pop() {
          if (this.i !== 0) return this.i -= 1, this.S.pop();
        }
        top() {
          return this.S[this.i - 1];
        }
      },
      r = t;
    l.default = r;
  }),
  Sf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = _t(),
      t = class extends e.Base {
        constructor(s = []) {
          super(), this.j = 0, this.q = [];
          let o = this;
          s.forEach(function (i) {
            o.push(i);
          });
        }
        clear() {
          this.q = [], this.i = this.j = 0;
        }
        push(s) {
          let o = this.q.length;
          if (this.j / o > .5 && this.j + this.i >= o && o > 4096) {
            let i = this.i;
            for (let n = 0; n < i; ++n) this.q[n] = this.q[this.j + n];
            this.j = 0, this.q[this.i] = s;
          } else this.q[this.j + this.i] = s;
          return ++this.i;
        }
        pop() {
          if (this.i === 0) return;
          let s = this.q[this.j++];
          return this.i -= 1, s;
        }
        front() {
          if (this.i !== 0) return this.q[this.j];
        }
      },
      r = t;
    l.default = r;
  }),
  Af = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = _t(),
      t = class extends e.Base {
        constructor(s = [], o = function (n, a) {
          return n > a ? -1 : n < a ? 1 : 0;
        }, i = !0) {
          if (super(), this.v = o, Array.isArray(s)) this.C = i ? [...s] : s;else {
            this.C = [];
            let a = this;
            s.forEach(function (u) {
              a.C.push(u);
            });
          }
          this.i = this.C.length;
          let n = this.i >> 1;
          for (let a = this.i - 1 >> 1; a >= 0; --a) this.k(a, n);
        }
        m(s) {
          let o = this.C[s];
          for (; s > 0;) {
            let i = s - 1 >> 1,
              n = this.C[i];
            if (this.v(n, o) <= 0) break;
            this.C[s] = n, s = i;
          }
          this.C[s] = o;
        }
        k(s, o) {
          let i = this.C[s];
          for (; s < o;) {
            let n = s << 1 | 1,
              a = n + 1,
              u = this.C[n];
            if (a < this.i && this.v(u, this.C[a]) > 0 && (n = a, u = this.C[a]), this.v(u, i) >= 0) break;
            this.C[s] = u, s = n;
          }
          this.C[s] = i;
        }
        clear() {
          this.i = 0, this.C.length = 0;
        }
        push(s) {
          this.C.push(s), this.m(this.i), this.i += 1;
        }
        pop() {
          if (this.i === 0) return;
          let s = this.C[0],
            o = this.C.pop();
          return this.i -= 1, this.i && (this.C[0] = o, this.k(0, this.i >> 1)), s;
        }
        top() {
          return this.C[0];
        }
        find(s) {
          return this.C.indexOf(s) >= 0;
        }
        remove(s) {
          let o = this.C.indexOf(s);
          return o < 0 ? !1 : (o === 0 ? this.pop() : o === this.i - 1 ? (this.C.pop(), this.i -= 1) : (this.C.splice(o, 1, this.C.pop()), this.i -= 1, this.m(o), this.k(o, this.i >> 1)), !0);
        }
        updateItem(s) {
          let o = this.C.indexOf(s);
          return o < 0 ? !1 : (this.m(o), this.k(o, this.i >> 1), !0);
        }
        toArray() {
          return [...this.C];
        }
      },
      r = t;
    l.default = r;
  }),
  As = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = _t(),
      t = class extends e.Container {},
      r = t;
    l.default = r;
  }),
  Et = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.throwIteratorAccessError = e;
    function e() {
      throw new RangeError("Iterator access denied!");
    }
  }),
  hu = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.RandomIterator = void 0;
    var e = _t(),
      t = Et(),
      r = class extends e.ContainerIterator {
        constructor(s, o) {
          super(o), this.o = s, this.iteratorType === 0 ? (this.pre = function () {
            return this.o === 0 && (0, t.throwIteratorAccessError)(), this.o -= 1, this;
          }, this.next = function () {
            return this.o === this.container.size() && (0, t.throwIteratorAccessError)(), this.o += 1, this;
          }) : (this.pre = function () {
            return this.o === this.container.size() - 1 && (0, t.throwIteratorAccessError)(), this.o += 1, this;
          }, this.next = function () {
            return this.o === -1 && (0, t.throwIteratorAccessError)(), this.o -= 1, this;
          });
        }
        get pointer() {
          return this.container.getElementByPos(this.o);
        }
        set pointer(s) {
          this.container.setElementByPos(this.o, s);
        }
      };
    l.RandomIterator = r;
  }),
  xf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = r(As()),
      t = hu();
    function r(n) {
      return n && n.t ? n : {
        default: n
      };
    }
    var s = class fu extends t.RandomIterator {
        constructor(a, u, h) {
          super(a, h), this.container = u;
        }
        copy() {
          return new fu(this.o, this.container, this.iteratorType);
        }
      },
      o = class extends e.default {
        constructor(n = [], a = !0) {
          if (super(), Array.isArray(n)) this.J = a ? [...n] : n, this.i = n.length;else {
            this.J = [];
            let u = this;
            n.forEach(function (h) {
              u.pushBack(h);
            });
          }
        }
        clear() {
          this.i = 0, this.J.length = 0;
        }
        begin() {
          return new s(0, this);
        }
        end() {
          return new s(this.i, this);
        }
        rBegin() {
          return new s(this.i - 1, this, 1);
        }
        rEnd() {
          return new s(-1, this, 1);
        }
        front() {
          return this.J[0];
        }
        back() {
          return this.J[this.i - 1];
        }
        getElementByPos(n) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          return this.J[n];
        }
        eraseElementByPos(n) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          return this.J.splice(n, 1), this.i -= 1, this.i;
        }
        eraseElementByValue(n) {
          let a = 0;
          for (let u = 0; u < this.i; ++u) this.J[u] !== n && (this.J[a++] = this.J[u]);
          return this.i = this.J.length = a, this.i;
        }
        eraseElementByIterator(n) {
          let a = n.o;
          return n = n.next(), this.eraseElementByPos(a), n;
        }
        pushBack(n) {
          return this.J.push(n), this.i += 1, this.i;
        }
        popBack() {
          if (this.i !== 0) return this.i -= 1, this.J.pop();
        }
        setElementByPos(n, a) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          this.J[n] = a;
        }
        insert(n, a, u = 1) {
          if (n < 0 || n > this.i) throw new RangeError();
          return this.J.splice(n, 0, ...new Array(u).fill(a)), this.i += u, this.i;
        }
        find(n) {
          for (let a = 0; a < this.i; ++a) if (this.J[a] === n) return new s(a, this);
          return this.end();
        }
        reverse() {
          this.J.reverse();
        }
        unique() {
          let n = 1;
          for (let a = 1; a < this.i; ++a) this.J[a] !== this.J[a - 1] && (this.J[n++] = this.J[a]);
          return this.i = this.J.length = n, this.i;
        }
        sort(n) {
          this.J.sort(n);
        }
        forEach(n) {
          for (let a = 0; a < this.i; ++a) n(this.J[a], a, this);
        }
        [Symbol.iterator]() {
          return function* () {
            yield* this.J;
          }.bind(this)();
        }
      },
      i = o;
    l.default = i;
  }),
  kf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = s(As()),
      t = _t(),
      r = Et();
    function s(a) {
      return a && a.t ? a : {
        default: a
      };
    }
    var o = class pu extends t.ContainerIterator {
        constructor(u, h, p, g) {
          super(g), this.o = u, this.h = h, this.container = p, this.iteratorType === 0 ? (this.pre = function () {
            return this.o.L === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.L, this;
          }, this.next = function () {
            return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.B, this;
          }) : (this.pre = function () {
            return this.o.B === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.B, this;
          }, this.next = function () {
            return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.L, this;
          });
        }
        get pointer() {
          return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o.l;
        }
        set pointer(u) {
          this.o === this.h && (0, r.throwIteratorAccessError)(), this.o.l = u;
        }
        copy() {
          return new pu(this.o, this.h, this.container, this.iteratorType);
        }
      },
      i = class extends e.default {
        constructor(a = []) {
          super(), this.h = {}, this.p = this._ = this.h.L = this.h.B = this.h;
          let u = this;
          a.forEach(function (h) {
            u.pushBack(h);
          });
        }
        V(a) {
          let {
            L: u,
            B: h
          } = a;
          u.B = h, h.L = u, a === this.p && (this.p = h), a === this._ && (this._ = u), this.i -= 1;
        }
        G(a, u) {
          let h = u.B,
            p = {
              l: a,
              L: u,
              B: h
            };
          u.B = p, h.L = p, u === this.h && (this.p = p), h === this.h && (this._ = p), this.i += 1;
        }
        clear() {
          this.i = 0, this.p = this._ = this.h.L = this.h.B = this.h;
        }
        begin() {
          return new o(this.p, this.h, this);
        }
        end() {
          return new o(this.h, this.h, this);
        }
        rBegin() {
          return new o(this._, this.h, this, 1);
        }
        rEnd() {
          return new o(this.h, this.h, this, 1);
        }
        front() {
          return this.p.l;
        }
        back() {
          return this._.l;
        }
        getElementByPos(a) {
          if (a < 0 || a > this.i - 1) throw new RangeError();
          let u = this.p;
          for (; a--;) u = u.B;
          return u.l;
        }
        eraseElementByPos(a) {
          if (a < 0 || a > this.i - 1) throw new RangeError();
          let u = this.p;
          for (; a--;) u = u.B;
          return this.V(u), this.i;
        }
        eraseElementByValue(a) {
          let u = this.p;
          for (; u !== this.h;) u.l === a && this.V(u), u = u.B;
          return this.i;
        }
        eraseElementByIterator(a) {
          let u = a.o;
          return u === this.h && (0, r.throwIteratorAccessError)(), a = a.next(), this.V(u), a;
        }
        pushBack(a) {
          return this.G(a, this._), this.i;
        }
        popBack() {
          if (this.i === 0) return;
          let a = this._.l;
          return this.V(this._), a;
        }
        pushFront(a) {
          return this.G(a, this.h), this.i;
        }
        popFront() {
          if (this.i === 0) return;
          let a = this.p.l;
          return this.V(this.p), a;
        }
        setElementByPos(a, u) {
          if (a < 0 || a > this.i - 1) throw new RangeError();
          let h = this.p;
          for (; a--;) h = h.B;
          h.l = u;
        }
        insert(a, u, h = 1) {
          if (a < 0 || a > this.i) throw new RangeError();
          if (h <= 0) return this.i;
          if (a === 0) for (; h--;) this.pushFront(u);else if (a === this.i) for (; h--;) this.pushBack(u);else {
            let p = this.p;
            for (let m = 1; m < a; ++m) p = p.B;
            let g = p.B;
            for (this.i += h; h--;) p.B = {
              l: u,
              L: p
            }, p.B.L = p, p = p.B;
            p.B = g, g.L = p;
          }
          return this.i;
        }
        find(a) {
          let u = this.p;
          for (; u !== this.h;) {
            if (u.l === a) return new o(u, this.h, this);
            u = u.B;
          }
          return this.end();
        }
        reverse() {
          if (this.i <= 1) return;
          let a = this.p,
            u = this._,
            h = 0;
          for (; h << 1 < this.i;) {
            let p = a.l;
            a.l = u.l, u.l = p, a = a.B, u = u.L, h += 1;
          }
        }
        unique() {
          if (this.i <= 1) return this.i;
          let a = this.p;
          for (; a !== this.h;) {
            let u = a;
            for (; u.B !== this.h && u.l === u.B.l;) u = u.B, this.i -= 1;
            a.B = u.B, a.B.L = a, a = a.B;
          }
          return this.i;
        }
        sort(a) {
          if (this.i <= 1) return;
          let u = [];
          this.forEach(function (p) {
            u.push(p);
          }), u.sort(a);
          let h = this.p;
          u.forEach(function (p) {
            h.l = p, h = h.B;
          });
        }
        merge(a) {
          let u = this;
          if (this.i === 0) a.forEach(function (h) {
            u.pushBack(h);
          });else {
            let h = this.p;
            a.forEach(function (p) {
              for (; h !== u.h && h.l <= p;) h = h.B;
              u.G(p, h.L);
            });
          }
          return this.i;
        }
        forEach(a) {
          let u = this.p,
            h = 0;
          for (; u !== this.h;) a(u.l, h++, this), u = u.B;
        }
        [Symbol.iterator]() {
          return function* () {
            if (this.i === 0) return;
            let a = this.p;
            for (; a !== this.h;) yield a.l, a = a.B;
          }.bind(this)();
        }
      },
      n = i;
    l.default = n;
  }),
  If = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = r(As()),
      t = hu();
    function r(n) {
      return n && n.t ? n : {
        default: n
      };
    }
    var s = class du extends t.RandomIterator {
        constructor(a, u, h) {
          super(a, h), this.container = u;
        }
        copy() {
          return new du(this.o, this.container, this.iteratorType);
        }
      },
      o = class extends e.default {
        constructor(n = [], a = 4096) {
          super(), this.j = 0, this.D = 0, this.R = 0, this.N = 0, this.P = 0, this.A = [];
          let u = (() => {
            if (typeof n.length == "number") return n.length;
            if (typeof n.size == "number") return n.size;
            if (typeof n.size == "function") return n.size();
            throw new TypeError("Cannot get the length or size of the container");
          })();
          this.F = a, this.P = Math.max(Math.ceil(u / this.F), 1);
          for (let g = 0; g < this.P; ++g) this.A.push(new Array(this.F));
          let h = Math.ceil(u / this.F);
          this.j = this.R = (this.P >> 1) - (h >> 1), this.D = this.N = this.F - u % this.F >> 1;
          let p = this;
          n.forEach(function (g) {
            p.pushBack(g);
          });
        }
        T() {
          let n = [],
            a = Math.max(this.P >> 1, 1);
          for (let u = 0; u < a; ++u) n[u] = new Array(this.F);
          for (let u = this.j; u < this.P; ++u) n[n.length] = this.A[u];
          for (let u = 0; u < this.R; ++u) n[n.length] = this.A[u];
          n[n.length] = [...this.A[this.R]], this.j = a, this.R = n.length - 1;
          for (let u = 0; u < a; ++u) n[n.length] = new Array(this.F);
          this.A = n, this.P = n.length;
        }
        O(n) {
          let a = this.D + n + 1,
            u = a % this.F,
            h = u - 1,
            p = this.j + (a - u) / this.F;
          return u === 0 && (p -= 1), p %= this.P, h < 0 && (h += this.F), {
            curNodeBucketIndex: p,
            curNodePointerIndex: h
          };
        }
        clear() {
          this.A = [new Array(this.F)], this.P = 1, this.j = this.R = this.i = 0, this.D = this.N = this.F >> 1;
        }
        begin() {
          return new s(0, this);
        }
        end() {
          return new s(this.i, this);
        }
        rBegin() {
          return new s(this.i - 1, this, 1);
        }
        rEnd() {
          return new s(-1, this, 1);
        }
        front() {
          if (this.i !== 0) return this.A[this.j][this.D];
        }
        back() {
          if (this.i !== 0) return this.A[this.R][this.N];
        }
        pushBack(n) {
          return this.i && (this.N < this.F - 1 ? this.N += 1 : this.R < this.P - 1 ? (this.R += 1, this.N = 0) : (this.R = 0, this.N = 0), this.R === this.j && this.N === this.D && this.T()), this.i += 1, this.A[this.R][this.N] = n, this.i;
        }
        popBack() {
          if (this.i === 0) return;
          let n = this.A[this.R][this.N];
          return this.i !== 1 && (this.N > 0 ? this.N -= 1 : this.R > 0 ? (this.R -= 1, this.N = this.F - 1) : (this.R = this.P - 1, this.N = this.F - 1)), this.i -= 1, n;
        }
        pushFront(n) {
          return this.i && (this.D > 0 ? this.D -= 1 : this.j > 0 ? (this.j -= 1, this.D = this.F - 1) : (this.j = this.P - 1, this.D = this.F - 1), this.j === this.R && this.D === this.N && this.T()), this.i += 1, this.A[this.j][this.D] = n, this.i;
        }
        popFront() {
          if (this.i === 0) return;
          let n = this.A[this.j][this.D];
          return this.i !== 1 && (this.D < this.F - 1 ? this.D += 1 : this.j < this.P - 1 ? (this.j += 1, this.D = 0) : (this.j = 0, this.D = 0)), this.i -= 1, n;
        }
        getElementByPos(n) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          let {
            curNodeBucketIndex: a,
            curNodePointerIndex: u
          } = this.O(n);
          return this.A[a][u];
        }
        setElementByPos(n, a) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          let {
            curNodeBucketIndex: u,
            curNodePointerIndex: h
          } = this.O(n);
          this.A[u][h] = a;
        }
        insert(n, a, u = 1) {
          if (n < 0 || n > this.i) throw new RangeError();
          if (n === 0) for (; u--;) this.pushFront(a);else if (n === this.i) for (; u--;) this.pushBack(a);else {
            let h = [];
            for (let p = n; p < this.i; ++p) h.push(this.getElementByPos(p));
            this.cut(n - 1);
            for (let p = 0; p < u; ++p) this.pushBack(a);
            for (let p = 0; p < h.length; ++p) this.pushBack(h[p]);
          }
          return this.i;
        }
        cut(n) {
          if (n < 0) return this.clear(), 0;
          let {
            curNodeBucketIndex: a,
            curNodePointerIndex: u
          } = this.O(n);
          return this.R = a, this.N = u, this.i = n + 1, this.i;
        }
        eraseElementByPos(n) {
          if (n < 0 || n > this.i - 1) throw new RangeError();
          if (n === 0) this.popFront();else if (n === this.i - 1) this.popBack();else {
            let a = [];
            for (let h = n + 1; h < this.i; ++h) a.push(this.getElementByPos(h));
            this.cut(n), this.popBack();
            let u = this;
            a.forEach(function (h) {
              u.pushBack(h);
            });
          }
          return this.i;
        }
        eraseElementByValue(n) {
          if (this.i === 0) return 0;
          let a = [];
          for (let h = 0; h < this.i; ++h) {
            let p = this.getElementByPos(h);
            p !== n && a.push(p);
          }
          let u = a.length;
          for (let h = 0; h < u; ++h) this.setElementByPos(h, a[h]);
          return this.cut(u - 1);
        }
        eraseElementByIterator(n) {
          let a = n.o;
          return this.eraseElementByPos(a), n = n.next(), n;
        }
        find(n) {
          for (let a = 0; a < this.i; ++a) if (this.getElementByPos(a) === n) return new s(a, this);
          return this.end();
        }
        reverse() {
          let n = 0,
            a = this.i - 1;
          for (; n < a;) {
            let u = this.getElementByPos(n);
            this.setElementByPos(n, this.getElementByPos(a)), this.setElementByPos(a, u), n += 1, a -= 1;
          }
        }
        unique() {
          if (this.i <= 1) return this.i;
          let n = 1,
            a = this.getElementByPos(0);
          for (let u = 1; u < this.i; ++u) {
            let h = this.getElementByPos(u);
            h !== a && (a = h, this.setElementByPos(n++, h));
          }
          for (; this.i > n;) this.popBack();
          return this.i;
        }
        sort(n) {
          let a = [];
          for (let u = 0; u < this.i; ++u) a.push(this.getElementByPos(u));
          a.sort(n);
          for (let u = 0; u < this.i; ++u) this.setElementByPos(u, a[u]);
        }
        shrinkToFit() {
          if (this.i === 0) return;
          let n = [];
          this.forEach(function (a) {
            n.push(a);
          }), this.P = Math.max(Math.ceil(this.i / this.F), 1), this.i = this.j = this.R = this.D = this.N = 0, this.A = [];
          for (let a = 0; a < this.P; ++a) this.A.push(new Array(this.F));
          for (let a = 0; a < n.length; ++a) this.pushBack(n[a]);
        }
        forEach(n) {
          for (let a = 0; a < this.i; ++a) n(this.getElementByPos(a), a, this);
        }
        [Symbol.iterator]() {
          return function* () {
            for (let n = 0; n < this.i; ++n) yield this.getElementByPos(n);
          }.bind(this)();
        }
      },
      i = o;
    l.default = i;
  }),
  Pf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.TreeNodeEnableIndex = l.TreeNode = void 0;
    var e = class {
      constructor(r, s) {
        this.ee = 1, this.u = void 0, this.l = void 0, this.U = void 0, this.W = void 0, this.tt = void 0, this.u = r, this.l = s;
      }
      L() {
        let r = this;
        if (r.ee === 1 && r.tt.tt === r) r = r.W;else if (r.U) for (r = r.U; r.W;) r = r.W;else {
          let s = r.tt;
          for (; s.U === r;) r = s, s = r.tt;
          r = s;
        }
        return r;
      }
      B() {
        let r = this;
        if (r.W) {
          for (r = r.W; r.U;) r = r.U;
          return r;
        } else {
          let s = r.tt;
          for (; s.W === r;) r = s, s = r.tt;
          return r.W !== s ? s : r;
        }
      }
      te() {
        let r = this.tt,
          s = this.W,
          o = s.U;
        return r.tt === this ? r.tt = s : r.U === this ? r.U = s : r.W = s, s.tt = r, s.U = this, this.tt = s, this.W = o, o && (o.tt = this), s;
      }
      se() {
        let r = this.tt,
          s = this.U,
          o = s.W;
        return r.tt === this ? r.tt = s : r.U === this ? r.U = s : r.W = s, s.tt = r, s.W = this, this.tt = s, this.U = o, o && (o.tt = this), s;
      }
    };
    l.TreeNode = e;
    var t = class extends e {
      constructor() {
        super(...arguments), this.rt = 1;
      }
      te() {
        let r = super.te();
        return this.ie(), r.ie(), r;
      }
      se() {
        let r = super.se();
        return this.ie(), r.ie(), r;
      }
      ie() {
        this.rt = 1, this.U && (this.rt += this.U.rt), this.W && (this.rt += this.W.rt);
      }
    };
    l.TreeNodeEnableIndex = t;
  }),
  yu = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = Pf(),
      t = _t(),
      r = Et(),
      s = class extends t.Container {
        constructor(i = function (a, u) {
          return a < u ? -1 : a > u ? 1 : 0;
        }, n = !1) {
          super(), this.Y = void 0, this.v = i, n ? (this.re = e.TreeNodeEnableIndex, this.M = function (a, u, h) {
            let p = this.ne(a, u, h);
            if (p) {
              let g = p.tt;
              for (; g !== this.h;) g.rt += 1, g = g.tt;
              let m = this.he(p);
              if (m) {
                let {
                  parentNode: d,
                  grandParent: w,
                  curNode: _
                } = m;
                d.ie(), w.ie(), _.ie();
              }
            }
            return this.i;
          }, this.V = function (a) {
            let u = this.fe(a);
            for (; u !== this.h;) u.rt -= 1, u = u.tt;
          }) : (this.re = e.TreeNode, this.M = function (a, u, h) {
            let p = this.ne(a, u, h);
            return p && this.he(p), this.i;
          }, this.V = this.fe), this.h = new this.re();
        }
        X(i, n) {
          let a = this.h;
          for (; i;) {
            let u = this.v(i.u, n);
            if (u < 0) i = i.W;else if (u > 0) a = i, i = i.U;else return i;
          }
          return a;
        }
        Z(i, n) {
          let a = this.h;
          for (; i;) this.v(i.u, n) <= 0 ? i = i.W : (a = i, i = i.U);
          return a;
        }
        $(i, n) {
          let a = this.h;
          for (; i;) {
            let u = this.v(i.u, n);
            if (u < 0) a = i, i = i.W;else if (u > 0) i = i.U;else return i;
          }
          return a;
        }
        rr(i, n) {
          let a = this.h;
          for (; i;) this.v(i.u, n) < 0 ? (a = i, i = i.W) : i = i.U;
          return a;
        }
        ue(i) {
          for (;;) {
            let n = i.tt;
            if (n === this.h) return;
            if (i.ee === 1) {
              i.ee = 0;
              return;
            }
            if (i === n.U) {
              let a = n.W;
              if (a.ee === 1) a.ee = 0, n.ee = 1, n === this.Y ? this.Y = n.te() : n.te();else if (a.W && a.W.ee === 1) {
                a.ee = n.ee, n.ee = 0, a.W.ee = 0, n === this.Y ? this.Y = n.te() : n.te();
                return;
              } else a.U && a.U.ee === 1 ? (a.ee = 1, a.U.ee = 0, a.se()) : (a.ee = 1, i = n);
            } else {
              let a = n.U;
              if (a.ee === 1) a.ee = 0, n.ee = 1, n === this.Y ? this.Y = n.se() : n.se();else if (a.U && a.U.ee === 1) {
                a.ee = n.ee, n.ee = 0, a.U.ee = 0, n === this.Y ? this.Y = n.se() : n.se();
                return;
              } else a.W && a.W.ee === 1 ? (a.ee = 1, a.W.ee = 0, a.te()) : (a.ee = 1, i = n);
            }
          }
        }
        fe(i) {
          if (this.i === 1) return this.clear(), this.h;
          let n = i;
          for (; n.U || n.W;) {
            if (n.W) for (n = n.W; n.U;) n = n.U;else n = n.U;
            [i.u, n.u] = [n.u, i.u], [i.l, n.l] = [n.l, i.l], i = n;
          }
          this.h.U === n ? this.h.U = n.tt : this.h.W === n && (this.h.W = n.tt), this.ue(n);
          let a = n.tt;
          return n === a.U ? a.U = void 0 : a.W = void 0, this.i -= 1, this.Y.ee = 0, a;
        }
        oe(i, n) {
          return i === void 0 ? !1 : this.oe(i.U, n) || n(i) ? !0 : this.oe(i.W, n);
        }
        he(i) {
          for (;;) {
            let n = i.tt;
            if (n.ee === 0) return;
            let a = n.tt;
            if (n === a.U) {
              let u = a.W;
              if (u && u.ee === 1) {
                if (u.ee = n.ee = 0, a === this.Y) return;
                a.ee = 1, i = a;
                continue;
              } else if (i === n.W) {
                if (i.ee = 0, i.U && (i.U.tt = n), i.W && (i.W.tt = a), n.W = i.U, a.U = i.W, i.U = n, i.W = a, a === this.Y) this.Y = i, this.h.tt = i;else {
                  let h = a.tt;
                  h.U === a ? h.U = i : h.W = i;
                }
                return i.tt = a.tt, n.tt = i, a.tt = i, a.ee = 1, {
                  parentNode: n,
                  grandParent: a,
                  curNode: i
                };
              } else n.ee = 0, a === this.Y ? this.Y = a.se() : a.se(), a.ee = 1;
            } else {
              let u = a.U;
              if (u && u.ee === 1) {
                if (u.ee = n.ee = 0, a === this.Y) return;
                a.ee = 1, i = a;
                continue;
              } else if (i === n.U) {
                if (i.ee = 0, i.U && (i.U.tt = a), i.W && (i.W.tt = n), a.W = i.U, n.U = i.W, i.U = a, i.W = n, a === this.Y) this.Y = i, this.h.tt = i;else {
                  let h = a.tt;
                  h.U === a ? h.U = i : h.W = i;
                }
                return i.tt = a.tt, n.tt = i, a.tt = i, a.ee = 1, {
                  parentNode: n,
                  grandParent: a,
                  curNode: i
                };
              } else n.ee = 0, a === this.Y ? this.Y = a.te() : a.te(), a.ee = 1;
            }
            return;
          }
        }
        ne(i, n, a) {
          if (this.Y === void 0) {
            this.i += 1, this.Y = new this.re(i, n), this.Y.ee = 0, this.Y.tt = this.h, this.h.tt = this.Y, this.h.U = this.Y, this.h.W = this.Y;
            return;
          }
          let u,
            h = this.h.U,
            p = this.v(h.u, i);
          if (p === 0) {
            h.l = n;
            return;
          } else if (p > 0) h.U = new this.re(i, n), h.U.tt = h, u = h.U, this.h.U = u;else {
            let g = this.h.W,
              m = this.v(g.u, i);
            if (m === 0) {
              g.l = n;
              return;
            } else if (m < 0) g.W = new this.re(i, n), g.W.tt = g, u = g.W, this.h.W = u;else {
              if (a !== void 0) {
                let d = a.o;
                if (d !== this.h) {
                  let w = this.v(d.u, i);
                  if (w === 0) {
                    d.l = n;
                    return;
                  } else if (w > 0) {
                    let _ = d.L(),
                      A = this.v(_.u, i);
                    if (A === 0) {
                      _.l = n;
                      return;
                    } else A < 0 && (u = new this.re(i, n), _.W === void 0 ? (_.W = u, u.tt = _) : (d.U = u, u.tt = d));
                  }
                }
              }
              if (u === void 0) for (u = this.Y;;) {
                let d = this.v(u.u, i);
                if (d > 0) {
                  if (u.U === void 0) {
                    u.U = new this.re(i, n), u.U.tt = u, u = u.U;
                    break;
                  }
                  u = u.U;
                } else if (d < 0) {
                  if (u.W === void 0) {
                    u.W = new this.re(i, n), u.W.tt = u, u = u.W;
                    break;
                  }
                  u = u.W;
                } else {
                  u.l = n;
                  return;
                }
              }
            }
          }
          return this.i += 1, u;
        }
        I(i, n) {
          for (; i;) {
            let a = this.v(i.u, n);
            if (a < 0) i = i.W;else if (a > 0) i = i.U;else return i;
          }
          return i || this.h;
        }
        clear() {
          this.i = 0, this.Y = void 0, this.h.tt = void 0, this.h.U = this.h.W = void 0;
        }
        updateKeyByIterator(i, n) {
          let a = i.o;
          if (a === this.h && (0, r.throwIteratorAccessError)(), this.i === 1) return a.u = n, !0;
          if (a === this.h.U) return this.v(a.B().u, n) > 0 ? (a.u = n, !0) : !1;
          if (a === this.h.W) return this.v(a.L().u, n) < 0 ? (a.u = n, !0) : !1;
          let u = a.L().u;
          if (this.v(u, n) >= 0) return !1;
          let h = a.B().u;
          return this.v(h, n) <= 0 ? !1 : (a.u = n, !0);
        }
        eraseElementByPos(i) {
          if (i < 0 || i > this.i - 1) throw new RangeError();
          let n = 0,
            a = this;
          return this.oe(this.Y, function (u) {
            return i === n ? (a.V(u), !0) : (n += 1, !1);
          }), this.i;
        }
        eraseElementByKey(i) {
          if (this.i === 0) return !1;
          let n = this.I(this.Y, i);
          return n === this.h ? !1 : (this.V(n), !0);
        }
        eraseElementByIterator(i) {
          let n = i.o;
          n === this.h && (0, r.throwIteratorAccessError)();
          let a = n.W === void 0;
          return i.iteratorType === 0 ? a && i.next() : (!a || n.U === void 0) && i.next(), this.V(n), i;
        }
        forEach(i) {
          let n = 0;
          for (let a of this) i(a, n++, this);
        }
        getElementByPos(i) {
          if (i < 0 || i > this.i - 1) throw new RangeError();
          let n,
            a = 0;
          for (let u of this) {
            if (a === i) {
              n = u;
              break;
            }
            a += 1;
          }
          return n;
        }
        getHeight() {
          if (this.i === 0) return 0;
          let i = function (n) {
            return n ? Math.max(i(n.U), i(n.W)) + 1 : 0;
          };
          return i(this.Y);
        }
      },
      o = s;
    l.default = o;
  }),
  gu = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = _t(),
      t = Et(),
      r = class extends e.ContainerIterator {
        constructor(o, i, n) {
          super(n), this.o = o, this.h = i, this.iteratorType === 0 ? (this.pre = function () {
            return this.o === this.h.U && (0, t.throwIteratorAccessError)(), this.o = this.o.L(), this;
          }, this.next = function () {
            return this.o === this.h && (0, t.throwIteratorAccessError)(), this.o = this.o.B(), this;
          }) : (this.pre = function () {
            return this.o === this.h.W && (0, t.throwIteratorAccessError)(), this.o = this.o.B(), this;
          }, this.next = function () {
            return this.o === this.h && (0, t.throwIteratorAccessError)(), this.o = this.o.L(), this;
          });
        }
        get index() {
          let o = this.o,
            i = this.h.tt;
          if (o === this.h) return i ? i.rt - 1 : 0;
          let n = 0;
          for (o.U && (n += o.U.rt); o !== i;) {
            let a = o.tt;
            o === a.W && (n += 1, a.U && (n += a.U.rt)), o = a;
          }
          return n;
        }
      },
      s = r;
    l.default = s;
  }),
  Tf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = s(yu()),
      t = s(gu()),
      r = Et();
    function s(a) {
      return a && a.t ? a : {
        default: a
      };
    }
    var o = class bu extends t.default {
        constructor(u, h, p, g) {
          super(u, h, g), this.container = p;
        }
        get pointer() {
          return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o.u;
        }
        copy() {
          return new bu(this.o, this.h, this.container, this.iteratorType);
        }
      },
      i = class extends e.default {
        constructor(a = [], u, h) {
          super(u, h);
          let p = this;
          a.forEach(function (g) {
            p.insert(g);
          });
        }
        *K(a) {
          a !== void 0 && (yield* this.K(a.U), yield a.u, yield* this.K(a.W));
        }
        begin() {
          return new o(this.h.U || this.h, this.h, this);
        }
        end() {
          return new o(this.h, this.h, this);
        }
        rBegin() {
          return new o(this.h.W || this.h, this.h, this, 1);
        }
        rEnd() {
          return new o(this.h, this.h, this, 1);
        }
        front() {
          return this.h.U ? this.h.U.u : void 0;
        }
        back() {
          return this.h.W ? this.h.W.u : void 0;
        }
        insert(a, u) {
          return this.M(a, void 0, u);
        }
        find(a) {
          let u = this.I(this.Y, a);
          return new o(u, this.h, this);
        }
        lowerBound(a) {
          let u = this.X(this.Y, a);
          return new o(u, this.h, this);
        }
        upperBound(a) {
          let u = this.Z(this.Y, a);
          return new o(u, this.h, this);
        }
        reverseLowerBound(a) {
          let u = this.$(this.Y, a);
          return new o(u, this.h, this);
        }
        reverseUpperBound(a) {
          let u = this.rr(this.Y, a);
          return new o(u, this.h, this);
        }
        union(a) {
          let u = this;
          return a.forEach(function (h) {
            u.insert(h);
          }), this.i;
        }
        [Symbol.iterator]() {
          return this.K(this.Y);
        }
      },
      n = i;
    l.default = n;
  }),
  Of = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = s(yu()),
      t = s(gu()),
      r = Et();
    function s(a) {
      return a && a.t ? a : {
        default: a
      };
    }
    var o = class mu extends t.default {
        constructor(u, h, p, g) {
          super(u, h, g), this.container = p;
        }
        get pointer() {
          this.o === this.h && (0, r.throwIteratorAccessError)();
          let u = this;
          return new Proxy([], {
            get(h, p) {
              if (p === "0") return u.o.u;
              if (p === "1") return u.o.l;
            },
            set(h, p, g) {
              if (p !== "1") throw new TypeError("props must be 1");
              return u.o.l = g, !0;
            }
          });
        }
        copy() {
          return new mu(this.o, this.h, this.container, this.iteratorType);
        }
      },
      i = class extends e.default {
        constructor(a = [], u, h) {
          super(u, h);
          let p = this;
          a.forEach(function (g) {
            p.setElement(g[0], g[1]);
          });
        }
        *K(a) {
          a !== void 0 && (yield* this.K(a.U), yield [a.u, a.l], yield* this.K(a.W));
        }
        begin() {
          return new o(this.h.U || this.h, this.h, this);
        }
        end() {
          return new o(this.h, this.h, this);
        }
        rBegin() {
          return new o(this.h.W || this.h, this.h, this, 1);
        }
        rEnd() {
          return new o(this.h, this.h, this, 1);
        }
        front() {
          if (this.i === 0) return;
          let a = this.h.U;
          return [a.u, a.l];
        }
        back() {
          if (this.i === 0) return;
          let a = this.h.W;
          return [a.u, a.l];
        }
        lowerBound(a) {
          let u = this.X(this.Y, a);
          return new o(u, this.h, this);
        }
        upperBound(a) {
          let u = this.Z(this.Y, a);
          return new o(u, this.h, this);
        }
        reverseLowerBound(a) {
          let u = this.$(this.Y, a);
          return new o(u, this.h, this);
        }
        reverseUpperBound(a) {
          let u = this.rr(this.Y, a);
          return new o(u, this.h, this);
        }
        setElement(a, u, h) {
          return this.M(a, u, h);
        }
        find(a) {
          let u = this.I(this.Y, a);
          return new o(u, this.h, this);
        }
        getElementByKey(a) {
          return this.I(this.Y, a).l;
        }
        union(a) {
          let u = this;
          return a.forEach(function (h) {
            u.setElement(h[0], h[1]);
          }), this.i;
        }
        [Symbol.iterator]() {
          return this.K(this.Y);
        }
      },
      n = i;
    l.default = n;
  }),
  wu = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = e;
    function e(t) {
      let r = typeof t;
      return r === "object" && t !== null || r === "function";
    }
  }),
  vu = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.HashContainerIterator = l.HashContainer = void 0;
    var e = _t(),
      t = s(wu()),
      r = Et();
    function s(n) {
      return n && n.t ? n : {
        default: n
      };
    }
    var o = class extends e.ContainerIterator {
      constructor(n, a, u) {
        super(u), this.o = n, this.h = a, this.iteratorType === 0 ? (this.pre = function () {
          return this.o.L === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.L, this;
        }, this.next = function () {
          return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.B, this;
        }) : (this.pre = function () {
          return this.o.B === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.B, this;
        }, this.next = function () {
          return this.o === this.h && (0, r.throwIteratorAccessError)(), this.o = this.o.L, this;
        });
      }
    };
    l.HashContainerIterator = o;
    var i = class extends e.Container {
      constructor() {
        super(), this.H = [], this.g = {}, this.HASH_TAG = Symbol("@@HASH_TAG"), Object.setPrototypeOf(this.g, null), this.h = {}, this.h.L = this.h.B = this.p = this._ = this.h;
      }
      V(n) {
        let {
          L: a,
          B: u
        } = n;
        a.B = u, u.L = a, n === this.p && (this.p = u), n === this._ && (this._ = a), this.i -= 1;
      }
      M(n, a, u) {
        u === void 0 && (u = (0, t.default)(n));
        let h;
        if (u) {
          let p = n[this.HASH_TAG];
          if (p !== void 0) return this.H[p].l = a, this.i;
          Object.defineProperty(n, this.HASH_TAG, {
            value: this.H.length,
            configurable: !0
          }), h = {
            u: n,
            l: a,
            L: this._,
            B: this.h
          }, this.H.push(h);
        } else {
          let p = this.g[n];
          if (p) return p.l = a, this.i;
          h = {
            u: n,
            l: a,
            L: this._,
            B: this.h
          }, this.g[n] = h;
        }
        return this.i === 0 ? (this.p = h, this.h.B = h) : this._.B = h, this._ = h, this.h.L = h, ++this.i;
      }
      I(n, a) {
        if (a === void 0 && (a = (0, t.default)(n)), a) {
          let u = n[this.HASH_TAG];
          return u === void 0 ? this.h : this.H[u];
        } else return this.g[n] || this.h;
      }
      clear() {
        let n = this.HASH_TAG;
        this.H.forEach(function (a) {
          delete a.u[n];
        }), this.H = [], this.g = {}, Object.setPrototypeOf(this.g, null), this.i = 0, this.p = this._ = this.h.L = this.h.B = this.h;
      }
      eraseElementByKey(n, a) {
        let u;
        if (a === void 0 && (a = (0, t.default)(n)), a) {
          let h = n[this.HASH_TAG];
          if (h === void 0) return !1;
          delete n[this.HASH_TAG], u = this.H[h], delete this.H[h];
        } else {
          if (u = this.g[n], u === void 0) return !1;
          delete this.g[n];
        }
        return this.V(u), !0;
      }
      eraseElementByIterator(n) {
        let a = n.o;
        return a === this.h && (0, r.throwIteratorAccessError)(), this.V(a), n.next();
      }
      eraseElementByPos(n) {
        if (n < 0 || n > this.i - 1) throw new RangeError();
        let a = this.p;
        for (; n--;) a = a.B;
        return this.V(a), this.i;
      }
    };
    l.HashContainer = i;
  }),
  Rf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = vu(),
      t = Et(),
      r = class _u extends e.HashContainerIterator {
        constructor(n, a, u, h) {
          super(n, a, h), this.container = u;
        }
        get pointer() {
          return this.o === this.h && (0, t.throwIteratorAccessError)(), this.o.u;
        }
        copy() {
          return new _u(this.o, this.h, this.container, this.iteratorType);
        }
      },
      s = class extends e.HashContainer {
        constructor(i = []) {
          super();
          let n = this;
          i.forEach(function (a) {
            n.insert(a);
          });
        }
        begin() {
          return new r(this.p, this.h, this);
        }
        end() {
          return new r(this.h, this.h, this);
        }
        rBegin() {
          return new r(this._, this.h, this, 1);
        }
        rEnd() {
          return new r(this.h, this.h, this, 1);
        }
        front() {
          return this.p.u;
        }
        back() {
          return this._.u;
        }
        insert(i, n) {
          return this.M(i, void 0, n);
        }
        getElementByPos(i) {
          if (i < 0 || i > this.i - 1) throw new RangeError();
          let n = this.p;
          for (; i--;) n = n.B;
          return n.u;
        }
        find(i, n) {
          let a = this.I(i, n);
          return new r(a, this.h, this);
        }
        forEach(i) {
          let n = 0,
            a = this.p;
          for (; a !== this.h;) i(a.u, n++, this), a = a.B;
        }
        [Symbol.iterator]() {
          return function* () {
            let i = this.p;
            for (; i !== this.h;) yield i.u, i = i.B;
          }.bind(this)();
        }
      },
      o = s;
    l.default = o;
  }),
  Cf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), l.default = void 0;
    var e = vu(),
      t = s(wu()),
      r = Et();
    function s(a) {
      return a && a.t ? a : {
        default: a
      };
    }
    var o = class Eu extends e.HashContainerIterator {
        constructor(u, h, p, g) {
          super(u, h, g), this.container = p;
        }
        get pointer() {
          this.o === this.h && (0, r.throwIteratorAccessError)();
          let u = this;
          return new Proxy([], {
            get(h, p) {
              if (p === "0") return u.o.u;
              if (p === "1") return u.o.l;
            },
            set(h, p, g) {
              if (p !== "1") throw new TypeError("props must be 1");
              return u.o.l = g, !0;
            }
          });
        }
        copy() {
          return new Eu(this.o, this.h, this.container, this.iteratorType);
        }
      },
      i = class extends e.HashContainer {
        constructor(a = []) {
          super();
          let u = this;
          a.forEach(function (h) {
            u.setElement(h[0], h[1]);
          });
        }
        begin() {
          return new o(this.p, this.h, this);
        }
        end() {
          return new o(this.h, this.h, this);
        }
        rBegin() {
          return new o(this._, this.h, this, 1);
        }
        rEnd() {
          return new o(this.h, this.h, this, 1);
        }
        front() {
          if (this.i !== 0) return [this.p.u, this.p.l];
        }
        back() {
          if (this.i !== 0) return [this._.u, this._.l];
        }
        setElement(a, u, h) {
          return this.M(a, u, h);
        }
        getElementByKey(a, u) {
          if (u === void 0 && (u = (0, t.default)(a)), u) {
            let p = a[this.HASH_TAG];
            return p !== void 0 ? this.H[p].l : void 0;
          }
          let h = this.g[a];
          return h ? h.l : void 0;
        }
        getElementByPos(a) {
          if (a < 0 || a > this.i - 1) throw new RangeError();
          let u = this.p;
          for (; a--;) u = u.B;
          return [u.u, u.l];
        }
        find(a, u) {
          let h = this.I(a, u);
          return new o(h, this.h, this);
        }
        forEach(a) {
          let u = 0,
            h = this.p;
          for (; h !== this.h;) a([h.u, h.l], u++, this), h = h.B;
        }
        [Symbol.iterator]() {
          return function* () {
            let a = this.p;
            for (; a !== this.h;) yield [a.u, a.l], a = a.B;
          }.bind(this)();
        }
      },
      n = i;
    l.default = n;
  }),
  Mf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "t", {
      value: !0
    }), Object.defineProperty(l, "Deque", {
      enumerable: !0,
      get: function () {
        return i.default;
      }
    }), Object.defineProperty(l, "HashMap", {
      enumerable: !0,
      get: function () {
        return h.default;
      }
    }), Object.defineProperty(l, "HashSet", {
      enumerable: !0,
      get: function () {
        return u.default;
      }
    }), Object.defineProperty(l, "LinkList", {
      enumerable: !0,
      get: function () {
        return o.default;
      }
    }), Object.defineProperty(l, "OrderedMap", {
      enumerable: !0,
      get: function () {
        return a.default;
      }
    }), Object.defineProperty(l, "OrderedSet", {
      enumerable: !0,
      get: function () {
        return n.default;
      }
    }), Object.defineProperty(l, "PriorityQueue", {
      enumerable: !0,
      get: function () {
        return r.default;
      }
    }), Object.defineProperty(l, "Queue", {
      enumerable: !0,
      get: function () {
        return t.default;
      }
    }), Object.defineProperty(l, "Stack", {
      enumerable: !0,
      get: function () {
        return e.default;
      }
    }), Object.defineProperty(l, "Vector", {
      enumerable: !0,
      get: function () {
        return s.default;
      }
    });
    var e = p(Ef()),
      t = p(Sf()),
      r = p(Af()),
      s = p(xf()),
      o = p(kf()),
      i = p(If()),
      n = p(Tf()),
      a = p(Of()),
      u = p(Rf()),
      h = p(Cf());
    function p(g) {
      return g && g.t ? g : {
        default: g
      };
    }
  }),
  Bf = be((l, e) => {
    he(), pe(), fe();
    var t = Mf().OrderedSet,
      r = wt()("number-allocator:trace"),
      s = wt()("number-allocator:error");
    function o(n, a) {
      this.low = n, this.high = a;
    }
    o.prototype.equals = function (n) {
      return this.low === n.low && this.high === n.high;
    }, o.prototype.compare = function (n) {
      return this.low < n.low && this.high < n.low ? -1 : n.low < this.low && n.high < this.low ? 1 : 0;
    };
    function i(n, a) {
      if (!(this instanceof i)) return new i(n, a);
      this.min = n, this.max = a, this.ss = new t([], (u, h) => u.compare(h)), r("Create"), this.clear();
    }
    i.prototype.firstVacant = function () {
      return this.ss.size() === 0 ? null : this.ss.front().low;
    }, i.prototype.alloc = function () {
      if (this.ss.size() === 0) return r("alloc():empty"), null;
      let n = this.ss.begin(),
        a = n.pointer.low,
        u = n.pointer.high,
        h = a;
      return h + 1 <= u ? this.ss.updateKeyByIterator(n, new o(a + 1, u)) : this.ss.eraseElementByPos(0), r("alloc():" + h), h;
    }, i.prototype.use = function (n) {
      let a = new o(n, n),
        u = this.ss.lowerBound(a);
      if (!u.equals(this.ss.end())) {
        let h = u.pointer.low,
          p = u.pointer.high;
        return u.pointer.equals(a) ? (this.ss.eraseElementByIterator(u), r("use():" + n), !0) : h > n ? !1 : h === n ? (this.ss.updateKeyByIterator(u, new o(h + 1, p)), r("use():" + n), !0) : p === n ? (this.ss.updateKeyByIterator(u, new o(h, p - 1)), r("use():" + n), !0) : (this.ss.updateKeyByIterator(u, new o(n + 1, p)), this.ss.insert(new o(h, n - 1)), r("use():" + n), !0);
      }
      return r("use():failed"), !1;
    }, i.prototype.free = function (n) {
      if (n < this.min || n > this.max) {
        s("free():" + n + " is out of range");
        return;
      }
      let a = new o(n, n),
        u = this.ss.upperBound(a);
      if (u.equals(this.ss.end())) {
        if (u.equals(this.ss.begin())) {
          this.ss.insert(a);
          return;
        }
        u.pre();
        let h = u.pointer.high;
        u.pointer.high + 1 === n ? this.ss.updateKeyByIterator(u, new o(h, n)) : this.ss.insert(a);
      } else if (u.equals(this.ss.begin())) {
        if (n + 1 === u.pointer.low) {
          let h = u.pointer.high;
          this.ss.updateKeyByIterator(u, new o(n, h));
        } else this.ss.insert(a);
      } else {
        let h = u.pointer.low,
          p = u.pointer.high;
        u.pre();
        let g = u.pointer.low;
        u.pointer.high + 1 === n ? n + 1 === h ? (this.ss.eraseElementByIterator(u), this.ss.updateKeyByIterator(u, new o(g, p))) : this.ss.updateKeyByIterator(u, new o(g, n)) : n + 1 === h ? (this.ss.eraseElementByIterator(u.next()), this.ss.insert(new o(n, p))) : this.ss.insert(a);
      }
      r("free():" + n);
    }, i.prototype.clear = function () {
      r("clear()"), this.ss.clear(), this.ss.insert(new o(this.min, this.max));
    }, i.prototype.intervalCount = function () {
      return this.ss.size();
    }, i.prototype.dump = function () {
      console.log("length:" + this.ss.size());
      for (let n of this.ss) console.log(n);
    }, e.exports = i;
  }),
  Su = be((l, e) => {
    he(), pe(), fe();
    var t = Bf();
    e.exports.NumberAllocator = t;
  }),
  Nf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = _f(),
      t = Su(),
      r = class {
        aliasToTopic;
        topicToAlias;
        max;
        numberAllocator;
        length;
        constructor(s) {
          s > 0 && (this.aliasToTopic = new e.LRUCache({
            max: s
          }), this.topicToAlias = {}, this.numberAllocator = new t.NumberAllocator(1, s), this.max = s, this.length = 0);
        }
        put(s, o) {
          if (o === 0 || o > this.max) return !1;
          let i = this.aliasToTopic.get(o);
          return i && delete this.topicToAlias[i], this.aliasToTopic.set(o, s), this.topicToAlias[s] = o, this.numberAllocator.use(o), this.length = this.aliasToTopic.size, !0;
        }
        getTopicByAlias(s) {
          return this.aliasToTopic.get(s);
        }
        getAliasByTopic(s) {
          let o = this.topicToAlias[s];
          return typeof o < "u" && this.aliasToTopic.get(o), o;
        }
        clear() {
          this.aliasToTopic.clear(), this.topicToAlias = {}, this.numberAllocator.clear(), this.length = 0;
        }
        getLruAlias() {
          return this.numberAllocator.firstVacant() || [...this.aliasToTopic.keys()][this.aliasToTopic.size - 1];
        }
      };
    l.default = r;
  }),
  jf = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (i) {
      return i && i.__esModule ? i : {
        default: i
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var t = Wn(),
      r = e(Nf()),
      s = cr(),
      o = (i, n) => {
        i.log("_handleConnack");
        let {
            options: a
          } = i,
          u = a.protocolVersion === 5 ? n.reasonCode : n.returnCode;
        if (clearTimeout(i.connackTimer), delete i.topicAliasSend, n.properties) {
          if (n.properties.topicAliasMaximum) {
            if (n.properties.topicAliasMaximum > 65535) {
              i.emit("error", new Error("topicAliasMaximum from broker is out of range"));
              return;
            }
            n.properties.topicAliasMaximum > 0 && (i.topicAliasSend = new r.default(n.properties.topicAliasMaximum));
          }
          n.properties.serverKeepAlive && a.keepalive && (a.keepalive = n.properties.serverKeepAlive), n.properties.maximumPacketSize && (a.properties || (a.properties = {}), a.properties.maximumPacketSize = n.properties.maximumPacketSize);
        }
        if (u === 0) i.reconnecting = !1, i._onConnect(n);else if (u > 0) {
          let h = new s.ErrorWithReasonCode(`Connection refused: ${t.ReasonCodes[u]}`, u);
          i.emit("error", h), i.options.reconnectOnConnackError && i._cleanUp(!0);
        }
      };
    l.default = o;
  }),
  Uf = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = (t, r, s) => {
      t.log("handling pubrel packet");
      let o = typeof s < "u" ? s : t.noop,
        {
          messageId: i
        } = r,
        n = {
          cmd: "pubcomp",
          messageId: i
        };
      t.incomingStore.get(r, (a, u) => {
        a ? t._sendPacket(n, o) : (t.emit("message", u.topic, u.payload, u), t.handleMessage(u, h => {
          if (h) return o(h);
          t.incomingStore.del(u, t.noop), t._sendPacket(n, o);
        }));
      });
    };
    l.default = e;
  }),
  Lf = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (a) {
      return a && a.__esModule ? a : {
        default: a
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var t = e(mf()),
      r = e(vf()),
      s = e(jf()),
      o = e(Wn()),
      i = e(Uf()),
      n = (a, u, h) => {
        let {
          options: p
        } = a;
        if (p.protocolVersion === 5 && p.properties && p.properties.maximumPacketSize && p.properties.maximumPacketSize < u.length) return a.emit("error", new Error(`exceeding packets size ${u.cmd}`)), a.end({
          reasonCode: 149,
          properties: {
            reasonString: "Maximum packet size was exceeded"
          }
        }), a;
        switch (a.log("_handlePacket :: emitting packetreceive"), a.emit("packetreceive", u), u.cmd) {
          case "publish":
            (0, t.default)(a, u, h);
            break;
          case "puback":
          case "pubrec":
          case "pubcomp":
          case "suback":
          case "unsuback":
            a.reschedulePing(), (0, o.default)(a, u), h();
            break;
          case "pubrel":
            a.reschedulePing(), (0, i.default)(a, u, h);
            break;
          case "connack":
            (0, s.default)(a, u), h();
            break;
          case "auth":
            a.reschedulePing(), (0, r.default)(a, u), h();
            break;
          case "pingresp":
            a.log("_handlePacket :: received pingresp"), a.reschedulePing(!0), h();
            break;
          case "disconnect":
            a.emit("disconnect", u), h();
            break;
          default:
            a.log("_handlePacket :: unknown command"), h();
            break;
        }
      };
    l.default = n;
  }),
  Au = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = class {
      nextId;
      constructor() {
        this.nextId = Math.max(1, Math.floor(Math.random() * 65535));
      }
      allocate() {
        let t = this.nextId++;
        return this.nextId === 65536 && (this.nextId = 1), t;
      }
      getLastAllocated() {
        return this.nextId === 1 ? 65535 : this.nextId - 1;
      }
      register(t) {
        return !0;
      }
      deallocate(t) {}
      clear() {}
    };
    l.default = e;
  }),
  Df = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = class {
      aliasToTopic;
      max;
      length;
      constructor(t) {
        this.aliasToTopic = {}, this.max = t;
      }
      put(t, r) {
        return r === 0 || r > this.max ? !1 : (this.aliasToTopic[r] = t, this.length = Object.keys(this.aliasToTopic).length, !0);
      }
      getTopicByAlias(t) {
        return this.aliasToTopic[t];
      }
      clear() {
        this.aliasToTopic = {};
      }
    };
    l.default = e;
  }),
  Ff = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (o) {
      return o && o.__esModule ? o : {
        default: o
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.TypedEventEmitter = void 0;
    var t = e((Wt(), Re(Rt))),
      r = cr(),
      s = class {};
    l.TypedEventEmitter = s, (0, r.applyMixin)(s, t.default);
  }),
  qn = be((l, e) => {
    he(), pe(), fe();
    function t(r) {
      "@babel/helpers - typeof";

      return e.exports = t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (s) {
        return typeof s;
      } : function (s) {
        return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
      }, e.exports.__esModule = !0, e.exports.default = e.exports, t(r);
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Wf = be((l, e) => {
    he(), pe(), fe();
    var t = qn().default;
    function r(s, o) {
      if (t(s) != "object" || !s) return s;
      var i = s[Symbol.toPrimitive];
      if (i !== void 0) {
        var n = i.call(s, o || "default");
        if (t(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (o === "string" ? String : Number)(s);
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  qf = be((l, e) => {
    he(), pe(), fe();
    var t = qn().default,
      r = Wf();
    function s(o) {
      var i = r(o, "string");
      return t(i) == "symbol" ? i : i + "";
    }
    e.exports = s, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Kf = be((l, e) => {
    he(), pe(), fe();
    var t = qf();
    function r(s, o, i) {
      return (o = t(o)) in s ? Object.defineProperty(s, o, {
        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : s[o] = i, s;
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  zf = be((l, e) => {
    he(), pe(), fe();
    function t(r) {
      if (Array.isArray(r)) return r;
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  $f = be((l, e) => {
    he(), pe(), fe();
    function t(r, s) {
      var o = r == null ? null : typeof Symbol < "u" && r[Symbol.iterator] || r["@@iterator"];
      if (o != null) {
        var i,
          n,
          a,
          u,
          h = [],
          p = !0,
          g = !1;
        try {
          if (a = (o = o.call(r)).next, s === 0) {
            if (Object(o) !== o) return;
            p = !1;
          } else for (; !(p = (i = a.call(o)).done) && (h.push(i.value), h.length !== s); p = !0);
        } catch (m) {
          g = !0, n = m;
        } finally {
          try {
            if (!p && o.return != null && (u = o.return(), Object(u) !== u)) return;
          } finally {
            if (g) throw n;
          }
        }
        return h;
      }
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Hf = be((l, e) => {
    he(), pe(), fe();
    function t(r, s) {
      (s == null || s > r.length) && (s = r.length);
      for (var o = 0, i = Array(s); o < s; o++) i[o] = r[o];
      return i;
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Gf = be((l, e) => {
    he(), pe(), fe();
    var t = Hf();
    function r(s, o) {
      if (s) {
        if (typeof s == "string") return t(s, o);
        var i = {}.toString.call(s).slice(8, -1);
        return i === "Object" && s.constructor && (i = s.constructor.name), i === "Map" || i === "Set" ? Array.from(s) : i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? t(s, o) : void 0;
      }
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Vf = be((l, e) => {
    he(), pe(), fe();
    function t() {
      throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Jf = be((l, e) => {
    he(), pe(), fe();
    var t = zf(),
      r = $f(),
      s = Gf(),
      o = Vf();
    function i(n, a) {
      return t(n) || r(n, a) || s(n, a) || o();
    }
    e.exports = i, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  xu = be((l, e) => {
    he(), pe(), fe(), function (t, r) {
      typeof l == "object" && typeof e < "u" ? r(l) : typeof define == "function" && define.amd ? define(["exports"], r) : (t = typeof globalThis < "u" ? globalThis : t || self, r(t.fastUniqueNumbers = {}));
    }(l, function (t) {
      var r = function (m) {
          return function (d) {
            var w = m(d);
            return d.add(w), w;
          };
        },
        s = function (m) {
          return function (d, w) {
            return m.set(d, w), w;
          };
        },
        o = Number.MAX_SAFE_INTEGER === void 0 ? 9007199254740991 : Number.MAX_SAFE_INTEGER,
        i = 536870912,
        n = i * 2,
        a = function (m, d) {
          return function (w) {
            var _ = d.get(w),
              A = _ === void 0 ? w.size : _ < n ? _ + 1 : 0;
            if (!w.has(A)) return m(w, A);
            if (w.size < i) {
              for (; w.has(A);) A = Math.floor(Math.random() * n);
              return m(w, A);
            }
            if (w.size > o) throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");
            for (; w.has(A);) A = Math.floor(Math.random() * o);
            return m(w, A);
          };
        },
        u = new WeakMap(),
        h = s(u),
        p = a(h, u),
        g = r(p);
      t.addUniqueNumber = g, t.generateUniqueNumber = p;
    });
  }),
  Yf = be((l, e) => {
    he(), pe(), fe();
    function t(s, o, i, n, a, u, h) {
      try {
        var p = s[u](h),
          g = p.value;
      } catch (m) {
        return void i(m);
      }
      p.done ? o(g) : Promise.resolve(g).then(n, a);
    }
    function r(s) {
      return function () {
        var o = this,
          i = arguments;
        return new Promise(function (n, a) {
          var u = s.apply(o, i);
          function h(g) {
            t(u, n, a, h, p, "next", g);
          }
          function p(g) {
            t(u, n, a, h, p, "throw", g);
          }
          h(void 0);
        });
      };
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  ku = be((l, e) => {
    he(), pe(), fe();
    function t(r, s) {
      this.v = r, this.k = s;
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Iu = be((l, e) => {
    he(), pe(), fe();
    function t(r, s, o, i) {
      var n = Object.defineProperty;
      try {
        n({}, "", {});
      } catch {
        n = 0;
      }
      e.exports = t = function (a, u, h, p) {
        function g(m, d) {
          t(a, m, function (w) {
            return this._invoke(m, d, w);
          });
        }
        u ? n ? n(a, u, {
          value: h,
          enumerable: !p,
          configurable: !p,
          writable: !p
        }) : a[u] = h : (g("next", 0), g("throw", 1), g("return", 2));
      }, e.exports.__esModule = !0, e.exports.default = e.exports, t(r, s, o, i);
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Pu = be((l, e) => {
    he(), pe(), fe();
    var t = Iu();
    function r() {
      var s,
        o,
        i = typeof Symbol == "function" ? Symbol : {},
        n = i.iterator || "@@iterator",
        a = i.toStringTag || "@@toStringTag";
      function u(A, v, S, k) {
        var E = v && v.prototype instanceof p ? v : p,
          I = Object.create(E.prototype);
        return t(I, "_invoke", function (x, T, j) {
          var N,
            q,
            R,
            H = 0,
            K = j || [],
            W = !1,
            ue = {
              p: 0,
              n: 0,
              v: s,
              a: te,
              f: te.bind(s, 4),
              d: function (J, oe) {
                return N = J, q = 0, R = s, ue.n = oe, h;
              }
            };
          function te(J, oe) {
            for (q = J, R = oe, o = 0; !W && H && !z && o < K.length; o++) {
              var z,
                X = K[o],
                B = ue.p,
                re = X[2];
              J > 3 ? (z = re === oe) && (R = X[(q = X[4]) ? 5 : (q = 3, 3)], X[4] = X[5] = s) : X[0] <= B && ((z = J < 2 && B < X[1]) ? (q = 0, ue.v = oe, ue.n = X[1]) : B < re && (z = J < 3 || X[0] > oe || oe > re) && (X[4] = J, X[5] = oe, ue.n = re, q = 0));
            }
            if (z || J > 1) return h;
            throw W = !0, oe;
          }
          return function (J, oe, z) {
            if (H > 1) throw TypeError("Generator is already running");
            for (W && oe === 1 && te(oe, z), q = oe, R = z; (o = q < 2 ? s : R) || !W;) {
              N || (q ? q < 3 ? (q > 1 && (ue.n = -1), te(q, R)) : ue.n = R : ue.v = R);
              try {
                if (H = 2, N) {
                  if (q || (J = "next"), o = N[J]) {
                    if (!(o = o.call(N, R))) throw TypeError("iterator result is not an object");
                    if (!o.done) return o;
                    R = o.value, q < 2 && (q = 0);
                  } else q === 1 && (o = N.return) && o.call(N), q < 2 && (R = TypeError("The iterator does not provide a '" + J + "' method"), q = 1);
                  N = s;
                } else if ((o = (W = ue.n < 0) ? R : x.call(T, ue)) !== h) break;
              } catch (X) {
                N = s, q = 1, R = X;
              } finally {
                H = 1;
              }
            }
            return {
              value: o,
              done: W
            };
          };
        }(A, S, k), !0), I;
      }
      var h = {};
      function p() {}
      function g() {}
      function m() {}
      o = Object.getPrototypeOf;
      var d = [][n] ? o(o([][n]())) : (t(o = {}, n, function () {
          return this;
        }), o),
        w = m.prototype = p.prototype = Object.create(d);
      function _(A) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(A, m) : (A.__proto__ = m, t(A, a, "GeneratorFunction")), A.prototype = Object.create(w), A;
      }
      return g.prototype = m, t(w, "constructor", m), t(m, "constructor", g), g.displayName = "GeneratorFunction", t(m, a, "GeneratorFunction"), t(w), t(w, a, "Generator"), t(w, n, function () {
        return this;
      }), t(w, "toString", function () {
        return "[object Generator]";
      }), (e.exports = r = function () {
        return {
          w: u,
          m: _
        };
      }, e.exports.__esModule = !0, e.exports.default = e.exports)();
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Tu = be((l, e) => {
    he(), pe(), fe();
    var t = ku(),
      r = Iu();
    function s(o, i) {
      function n(u, h, p, g) {
        try {
          var m = o[u](h),
            d = m.value;
          return d instanceof t ? i.resolve(d.v).then(function (w) {
            n("next", w, p, g);
          }, function (w) {
            n("throw", w, p, g);
          }) : i.resolve(d).then(function (w) {
            m.value = w, p(m);
          }, function (w) {
            return n("throw", w, p, g);
          });
        } catch (w) {
          g(w);
        }
      }
      var a;
      this.next || (r(s.prototype), r(s.prototype, typeof Symbol == "function" && Symbol.asyncIterator || "@asyncIterator", function () {
        return this;
      })), r(this, "_invoke", function (u, h, p) {
        function g() {
          return new i(function (m, d) {
            n(u, p, m, d);
          });
        }
        return a = a ? a.then(g, g) : g();
      }, !0);
    }
    e.exports = s, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Ou = be((l, e) => {
    he(), pe(), fe();
    var t = Pu(),
      r = Tu();
    function s(o, i, n, a, u) {
      return new r(t().w(o, i, n, a), u || Promise);
    }
    e.exports = s, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Qf = be((l, e) => {
    he(), pe(), fe();
    var t = Ou();
    function r(s, o, i, n, a) {
      var u = t(s, o, i, n, a);
      return u.next().then(function (h) {
        return h.done ? h.value : u.next();
      });
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Xf = be((l, e) => {
    he(), pe(), fe();
    function t(r) {
      var s = Object(r),
        o = [];
      for (var i in s) o.unshift(i);
      return function n() {
        for (; o.length;) if ((i = o.pop()) in s) return n.value = i, n.done = !1, n;
        return n.done = !0, n;
      };
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  Zf = be((l, e) => {
    he(), pe(), fe();
    var t = qn().default;
    function r(s) {
      if (s != null) {
        var o = s[typeof Symbol == "function" && Symbol.iterator || "@@iterator"],
          i = 0;
        if (o) return o.call(s);
        if (typeof s.next == "function") return s;
        if (!isNaN(s.length)) return {
          next: function () {
            return s && i >= s.length && (s = void 0), {
              value: s && s[i++],
              done: !s
            };
          }
        };
      }
      throw new TypeError(t(s) + " is not iterable");
    }
    e.exports = r, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  ep = be((l, e) => {
    he(), pe(), fe();
    var t = ku(),
      r = Pu(),
      s = Qf(),
      o = Ou(),
      i = Tu(),
      n = Xf(),
      a = Zf();
    function u() {
      var h = r(),
        p = h.m(u),
        g = (Object.getPrototypeOf ? Object.getPrototypeOf(p) : p.__proto__).constructor;
      function m(_) {
        var A = typeof _ == "function" && _.constructor;
        return !!A && (A === g || (A.displayName || A.name) === "GeneratorFunction");
      }
      var d = {
        throw: 1,
        return: 2,
        break: 3,
        continue: 3
      };
      function w(_) {
        var A, v;
        return function (S) {
          A || (A = {
            stop: function () {
              return v(S.a, 2);
            },
            catch: function () {
              return S.v;
            },
            abrupt: function (k, E) {
              return v(S.a, d[k], E);
            },
            delegateYield: function (k, E, I) {
              return A.resultName = E, v(S.d, a(k), I);
            },
            finish: function (k) {
              return v(S.f, k);
            }
          }, v = function (k, E, I) {
            S.p = A.prev, S.n = A.next;
            try {
              return k(E, I);
            } finally {
              A.next = S.n;
            }
          }), A.resultName && (A[A.resultName] = S.v, A.resultName = void 0), A.sent = S.v, A.next = S.n;
          try {
            return _.call(this, A);
          } finally {
            S.p = A.prev, S.n = A.next;
          }
        };
      }
      return (e.exports = u = function () {
        return {
          wrap: function (_, A, v, S) {
            return h.w(w(_), A, v, S && S.reverse());
          },
          isGeneratorFunction: m,
          mark: h.m,
          awrap: function (_, A) {
            return new t(_, A);
          },
          AsyncIterator: i,
          async: function (_, A, v, S, k) {
            return (m(A) ? o : s)(w(_), A, v, S, k);
          },
          keys: n,
          values: a
        };
      }, e.exports.__esModule = !0, e.exports.default = e.exports)();
    }
    e.exports = u, e.exports.__esModule = !0, e.exports.default = e.exports;
  }),
  tp = be((l, e) => {
    he(), pe(), fe();
    var t = ep()();
    e.exports = t;
    try {
      regeneratorRuntime = t;
    } catch {
      typeof globalThis == "object" ? globalThis.regeneratorRuntime = t : Function("r", "regeneratorRuntime = r")(t);
    }
  }),
  rp = be((l, e) => {
    he(), pe(), fe(), function (t, r) {
      typeof l == "object" && typeof e < "u" ? r(l, Kf(), Jf(), xu(), Yf(), tp()) : typeof define == "function" && define.amd ? define(["exports", "@babel/runtime/helpers/defineProperty", "@babel/runtime/helpers/slicedToArray", "fast-unique-numbers", "@babel/runtime/helpers/asyncToGenerator", "@babel/runtime/regenerator"], r) : (t = typeof globalThis < "u" ? globalThis : t || self, r(t.brokerFactory = {}, t._defineProperty, t._slicedToArray, t.fastUniqueNumbers, t._asyncToGenerator, t._regeneratorRuntime));
    }(l, function (t, r, s, o, i, n) {
      var a = function (v) {
          return typeof v.start == "function";
        },
        u = new WeakMap();
      function h(v, S) {
        var k = Object.keys(v);
        if (Object.getOwnPropertySymbols) {
          var E = Object.getOwnPropertySymbols(v);
          S && (E = E.filter(function (I) {
            return Object.getOwnPropertyDescriptor(v, I).enumerable;
          })), k.push.apply(k, E);
        }
        return k;
      }
      function p(v) {
        for (var S = 1; S < arguments.length; S++) {
          var k = arguments[S] != null ? arguments[S] : {};
          S % 2 ? h(Object(k), !0).forEach(function (E) {
            r(v, E, k[E]);
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(k)) : h(Object(k)).forEach(function (E) {
            Object.defineProperty(v, E, Object.getOwnPropertyDescriptor(k, E));
          });
        }
        return v;
      }
      var g = function (v) {
        return p(p({}, v), {}, {
          connect: function (S) {
            var k = S.call;
            return i(n.mark(function E() {
              var I, x, T, j;
              return n.wrap(function (N) {
                for (;;) switch (N.prev = N.next) {
                  case 0:
                    return I = new MessageChannel(), x = I.port1, T = I.port2, N.next = 1, k("connect", {
                      port: x
                    }, [x]);
                  case 1:
                    return j = N.sent, u.set(T, j), N.abrupt("return", T);
                  case 2:
                  case "end":
                    return N.stop();
                }
              }, E);
            }));
          },
          disconnect: function (S) {
            var k = S.call;
            return function () {
              var E = i(n.mark(function I(x) {
                var T;
                return n.wrap(function (j) {
                  for (;;) switch (j.prev = j.next) {
                    case 0:
                      if (T = u.get(x), T !== void 0) {
                        j.next = 1;
                        break;
                      }
                      throw new Error("The given port is not connected.");
                    case 1:
                      return j.next = 2, k("disconnect", {
                        portId: T
                      });
                    case 2:
                    case "end":
                      return j.stop();
                  }
                }, I);
              }));
              return function (I) {
                return E.apply(this, arguments);
              };
            }();
          },
          isSupported: function (S) {
            var k = S.call;
            return function () {
              return k("isSupported");
            };
          }
        });
      };
      function m(v, S) {
        var k = Object.keys(v);
        if (Object.getOwnPropertySymbols) {
          var E = Object.getOwnPropertySymbols(v);
          S && (E = E.filter(function (I) {
            return Object.getOwnPropertyDescriptor(v, I).enumerable;
          })), k.push.apply(k, E);
        }
        return k;
      }
      function d(v) {
        for (var S = 1; S < arguments.length; S++) {
          var k = arguments[S] != null ? arguments[S] : {};
          S % 2 ? m(Object(k), !0).forEach(function (E) {
            r(v, E, k[E]);
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(k)) : m(Object(k)).forEach(function (E) {
            Object.defineProperty(v, E, Object.getOwnPropertyDescriptor(k, E));
          });
        }
        return v;
      }
      var w = new WeakMap(),
        _ = function (v) {
          if (w.has(v)) return w.get(v);
          var S = new Map();
          return w.set(v, S), S;
        },
        A = function (v) {
          var S = g(v);
          return function (k) {
            var E = _(k);
            k.addEventListener("message", function (K) {
              var W = K.data,
                ue = W.id;
              if (ue !== null && E.has(ue)) {
                var te = E.get(ue),
                  J = te.reject,
                  oe = te.resolve;
                E.delete(ue), W.error === void 0 ? oe(W.result) : J(new Error(W.error.message));
              }
            }), a(k) && k.start();
            for (var I = function (K) {
                var W = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null,
                  ue = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
                return new Promise(function (te, J) {
                  var oe = o.generateUniqueNumber(E);
                  E.set(oe, {
                    reject: J,
                    resolve: te
                  }), W === null ? k.postMessage({
                    id: oe,
                    method: K
                  }, ue) : k.postMessage({
                    id: oe,
                    method: K,
                    params: W
                  }, ue);
                });
              }, x = function (K, W) {
                var ue = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
                k.postMessage({
                  id: null,
                  method: K,
                  params: W
                }, ue);
              }, T = {}, j = 0, N = Object.entries(S); j < N.length; j++) {
              var q = s(N[j], 2),
                R = q[0],
                H = q[1];
              T = d(d({}, T), {}, r({}, R, H({
                call: I,
                notify: x
              })));
            }
            return d({}, T);
          };
        };
      t.createBroker = A;
    });
  }),
  np = be((l, e) => {
    he(), pe(), fe(), function (t, r) {
      typeof l == "object" && typeof e < "u" ? r(l, qn(), rp(), xu()) : typeof define == "function" && define.amd ? define(["exports", "@babel/runtime/helpers/typeof", "broker-factory", "fast-unique-numbers"], r) : (t = typeof globalThis < "u" ? globalThis : t || self, r(t.workerTimersBroker = {}, t._typeof, t.brokerFactory, t.fastUniqueNumbers));
    }(l, function (t, r, s, o) {
      var i = new Map([[0, null]]),
        n = new Map([[0, null]]),
        a = s.createBroker({
          clearInterval: function (h) {
            var p = h.call;
            return function (g) {
              r(i.get(g)) === "symbol" && (i.set(g, null), p("clear", {
                timerId: g,
                timerType: "interval"
              }).then(function () {
                i.delete(g);
              }));
            };
          },
          clearTimeout: function (h) {
            var p = h.call;
            return function (g) {
              r(n.get(g)) === "symbol" && (n.set(g, null), p("clear", {
                timerId: g,
                timerType: "timeout"
              }).then(function () {
                n.delete(g);
              }));
            };
          },
          setInterval: function (h) {
            var p = h.call;
            return function (g) {
              for (var m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, d = arguments.length, w = new Array(d > 2 ? d - 2 : 0), _ = 2; _ < d; _++) w[_ - 2] = arguments[_];
              var A = Symbol(),
                v = o.generateUniqueNumber(i);
              i.set(v, A);
              var S = function () {
                return p("set", {
                  delay: m,
                  now: performance.timeOrigin + performance.now(),
                  timerId: v,
                  timerType: "interval"
                }).then(function () {
                  var k = i.get(v);
                  if (k === void 0) throw new Error("The timer is in an undefined state.");
                  k === A && (g.apply(void 0, w), i.get(v) === A && S());
                });
              };
              return S(), v;
            };
          },
          setTimeout: function (h) {
            var p = h.call;
            return function (g) {
              for (var m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, d = arguments.length, w = new Array(d > 2 ? d - 2 : 0), _ = 2; _ < d; _++) w[_ - 2] = arguments[_];
              var A = Symbol(),
                v = o.generateUniqueNumber(n);
              return n.set(v, A), p("set", {
                delay: m,
                now: performance.timeOrigin + performance.now(),
                timerId: v,
                timerType: "timeout"
              }).then(function () {
                var S = n.get(v);
                if (S === void 0) throw new Error("The timer is in an undefined state.");
                S === A && (n.delete(v), g.apply(void 0, w));
              }), v;
            };
          }
        }),
        u = function (h) {
          var p = new Worker(h);
          return a(p);
        };
      t.load = u, t.wrap = a;
    });
  }),
  ip = be((l, e) => {
    he(), pe(), fe(), function (t, r) {
      typeof l == "object" && typeof e < "u" ? r(l, np()) : typeof define == "function" && define.amd ? define(["exports", "worker-timers-broker"], r) : (t = typeof globalThis < "u" ? globalThis : t || self, r(t.workerTimers = {}, t.workerTimersBroker));
    }(l, function (t, r) {
      var s = function (p, g) {
          var m = null;
          return function () {
            if (m !== null) return m;
            var d = new Blob([g], {
                type: "application/javascript; charset=utf-8"
              }),
              w = URL.createObjectURL(d);
            return m = p(w), setTimeout(function () {
              return URL.revokeObjectURL(w);
            }), m;
          };
        },
        o = `(()=>{var e={45:(e,t,r)=>{var n=r(738).default;e.exports=function(e,t){if("object"!=n(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var o=r.call(e,t||"default");if("object"!=n(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)},e.exports.__esModule=!0,e.exports.default=e.exports},79:e=>{e.exports=function(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n},e.exports.__esModule=!0,e.exports.default=e.exports},122:(e,t,r)=>{var n=r(79);e.exports=function(e,t){if(e){if("string"==typeof e)return n(e,t);var r={}.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(e,t):void 0}},e.exports.__esModule=!0,e.exports.default=e.exports},156:e=>{e.exports=function(e,t){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,o,u,a,i=[],s=!0,c=!1;try{if(u=(r=r.call(e)).next,0===t){if(Object(r)!==r)return;s=!1}else for(;!(s=(n=u.call(r)).done)&&(i.push(n.value),i.length!==t);s=!0);}catch(e){c=!0,o=e}finally{try{if(!s&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(c)throw o}}return i}},e.exports.__esModule=!0,e.exports.default=e.exports},172:e=>{e.exports=function(e,t){this.v=e,this.k=t},e.exports.__esModule=!0,e.exports.default=e.exports},293:e=>{function t(e,t,r,n,o,u,a){try{var i=e[u](a),s=i.value}catch(e){return void r(e)}i.done?t(s):Promise.resolve(s).then(n,o)}e.exports=function(e){return function(){var r=this,n=arguments;return new Promise((function(o,u){var a=e.apply(r,n);function i(e){t(a,o,u,i,s,"next",e)}function s(e){t(a,o,u,i,s,"throw",e)}i(void 0)}))}},e.exports.__esModule=!0,e.exports.default=e.exports},373:e=>{e.exports=function(e){var t=Object(e),r=[];for(var n in t)r.unshift(n);return function e(){for(;r.length;)if((n=r.pop())in t)return e.value=n,e.done=!1,e;return e.done=!0,e}},e.exports.__esModule=!0,e.exports.default=e.exports},389:function(e,t){!function(e){"use strict";var t=function(e){return function(t){var r=e(t);return t.add(r),r}},r=function(e){return function(t,r){return e.set(t,r),r}},n=void 0===Number.MAX_SAFE_INTEGER?9007199254740991:Number.MAX_SAFE_INTEGER,o=536870912,u=2*o,a=function(e,t){return function(r){var a=t.get(r),i=void 0===a?r.size:a<u?a+1:0;if(!r.has(i))return e(r,i);if(r.size<o){for(;r.has(i);)i=Math.floor(Math.random()*u);return e(r,i)}if(r.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;r.has(i);)i=Math.floor(Math.random()*n);return e(r,i)}},i=new WeakMap,s=r(i),c=a(s,i),f=t(c);e.addUniqueNumber=f,e.generateUniqueNumber=c}(t)},472:function(e,t,r){!function(e,t,r,n){"use strict";var o=function(e,t){return function(r){var o=t.get(r);if(void 0===o)return Promise.resolve(!1);var u=n(o,2),a=u[0],i=u[1];return e(a),t.delete(r),i(!1),Promise.resolve(!0)}},u=function(e,t){var r=function(n,o,u,a){var i=n-e.now();i>0?o.set(a,[t(r,i,n,o,u,a),u]):(o.delete(a),u(!0))};return r},a=function(e,t,r,n){return function(o,u,a){var i=o+u-t.timeOrigin,s=i-t.now();return new Promise((function(t){e.set(a,[r(n,s,i,e,t,a),t])}))}},i=new Map,s=o(globalThis.clearTimeout,i),c=new Map,f=o(globalThis.clearTimeout,c),l=u(performance,globalThis.setTimeout),p=a(i,performance,globalThis.setTimeout,l),d=a(c,performance,globalThis.setTimeout,l);r.createWorker(self,{clear:function(){var r=e(t.mark((function e(r){var n,o,u;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.timerId,o=r.timerType,e.next=1,"interval"===o?s(n):f(n);case 1:return u=e.sent,e.abrupt("return",{result:u});case 2:case"end":return e.stop()}}),e)})));function n(e){return r.apply(this,arguments)}return n}(),set:function(){var r=e(t.mark((function e(r){var n,o,u,a,i;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.delay,o=r.now,u=r.timerId,a=r.timerType,e.next=1,("interval"===a?p:d)(n,o,u);case 1:return i=e.sent,e.abrupt("return",{result:i});case 2:case"end":return e.stop()}}),e)})));function n(e){return r.apply(this,arguments)}return n}()})}(r(293),r(756),r(623),r(715))},546:e=>{function t(r,n,o,u){var a=Object.defineProperty;try{a({},"",{})}catch(r){a=0}e.exports=t=function(e,r,n,o){if(r)a?a(e,r,{value:n,enumerable:!o,configurable:!o,writable:!o}):e[r]=n;else{var u=function(r,n){t(e,r,(function(e){return this._invoke(r,n,e)}))};u("next",0),u("throw",1),u("return",2)}},e.exports.__esModule=!0,e.exports.default=e.exports,t(r,n,o,u)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},579:(e,t,r)=>{var n=r(738).default;e.exports=function(e){if(null!=e){var t=e["function"==typeof Symbol&&Symbol.iterator||"@@iterator"],r=0;if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length))return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}}}throw new TypeError(n(e)+" is not iterable")},e.exports.__esModule=!0,e.exports.default=e.exports},623:function(e,t,r){!function(e,t,r,n,o){"use strict";var u={INTERNAL_ERROR:-32603,INVALID_PARAMS:-32602,METHOD_NOT_FOUND:-32601},a=function(e,t){return Object.assign(new Error(e),{status:t})},i=function(e){return a('The requested method called "'.concat(e,'" is not supported.'),u.METHOD_NOT_FOUND)},s=function(e){return a('The handler of the method called "'.concat(e,'" returned no required result.'),u.INTERNAL_ERROR)},c=function(e){return a('The handler of the method called "'.concat(e,'" returned an unexpected result.'),u.INTERNAL_ERROR)},f=function(e){return a('The specified parameter called "portId" with the given value "'.concat(e,'" does not identify a port connected to this worker.'),u.INVALID_PARAMS)},l=function(e,n){return function(){var o=t(r.mark((function t(o){var u,a,f,l,p,d,v,x,y,b,h,m,_,g,w;return r.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u=o.data,a=u.id,f=u.method,l=u.params,p=n[f],t.prev=1,void 0!==p){t.next=2;break}throw i(f);case 2:if(void 0!==(d=void 0===l?p():p(l))){t.next=3;break}throw s(f);case 3:if(!(d instanceof Promise)){t.next=5;break}return t.next=4,d;case 4:g=t.sent,t.next=6;break;case 5:g=d;case 6:if(v=g,null!==a){t.next=8;break}if(void 0===v.result){t.next=7;break}throw c(f);case 7:t.next=10;break;case 8:if(void 0!==v.result){t.next=9;break}throw c(f);case 9:x=v.result,y=v.transferables,b=void 0===y?[]:y,e.postMessage({id:a,result:x},b);case 10:t.next=12;break;case 11:t.prev=11,w=t.catch(1),h=w.message,m=w.status,_=void 0===m?-32603:m,e.postMessage({error:{code:_,message:h},id:a});case 12:case"end":return t.stop()}}),t,null,[[1,11]])})));return function(e){return o.apply(this,arguments)}}()},p=function(){return new Promise((function(e){var t=new ArrayBuffer(0),r=new MessageChannel,n=r.port1,o=r.port2;n.onmessage=function(t){var r=t.data;return e(null!==r)},o.postMessage(t,[t])}))};function d(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function v(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?d(Object(r),!0).forEach((function(t){n(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):d(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}var x=new Map,y=function(e,n,u){return v(v({},n),{},{connect:function(t){var r=t.port;r.start();var u=e(r,n),a=o.generateUniqueNumber(x);return x.set(a,(function(){u(),r.close(),x.delete(a)})),{result:a}},disconnect:function(e){var t=e.portId,r=x.get(t);if(void 0===r)throw f(t);return r(),{result:null}},isSupported:function(){var e=t(r.mark((function e(){var t,n,o;return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=1,p();case 1:if(!e.sent){e.next=5;break}if(!((t=u())instanceof Promise)){e.next=3;break}return e.next=2,t;case 2:o=e.sent,e.next=4;break;case 3:o=t;case 4:return n=o,e.abrupt("return",{result:n});case 5:return e.abrupt("return",{result:!1});case 6:case"end":return e.stop()}}),e)})));function n(){return e.apply(this,arguments)}return n}()})},b=function(e,t){var r=y(b,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){return!0}),n=l(e,r);return e.addEventListener("message",n),function(){return e.removeEventListener("message",n)}};e.createWorker=b,e.isSupported=p}(t,r(293),r(756),r(693),r(389))},633:(e,t,r)=>{var n=r(172),o=r(993),u=r(869),a=r(887),i=r(791),s=r(373),c=r(579);function f(){"use strict";var t=o(),r=t.m(f),l=(Object.getPrototypeOf?Object.getPrototypeOf(r):r.__proto__).constructor;function p(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===l||"GeneratorFunction"===(t.displayName||t.name))}var d={throw:1,return:2,break:3,continue:3};function v(e){var t,r;return function(n){t||(t={stop:function(){return r(n.a,2)},catch:function(){return n.v},abrupt:function(e,t){return r(n.a,d[e],t)},delegateYield:function(e,o,u){return t.resultName=o,r(n.d,c(e),u)},finish:function(e){return r(n.f,e)}},r=function(e,r,o){n.p=t.prev,n.n=t.next;try{return e(r,o)}finally{t.next=n.n}}),t.resultName&&(t[t.resultName]=n.v,t.resultName=void 0),t.sent=n.v,t.next=n.n;try{return e.call(this,t)}finally{n.p=t.prev,n.n=t.next}}}return(e.exports=f=function(){return{wrap:function(e,r,n,o){return t.w(v(e),r,n,o&&o.reverse())},isGeneratorFunction:p,mark:t.m,awrap:function(e,t){return new n(e,t)},AsyncIterator:i,async:function(e,t,r,n,o){return(p(t)?a:u)(v(e),t,r,n,o)},keys:s,values:c}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=f,e.exports.__esModule=!0,e.exports.default=e.exports},693:(e,t,r)=>{var n=r(736);e.exports=function(e,t,r){return(t=n(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e},e.exports.__esModule=!0,e.exports.default=e.exports},715:(e,t,r)=>{var n=r(987),o=r(156),u=r(122),a=r(752);e.exports=function(e,t){return n(e)||o(e,t)||u(e,t)||a()},e.exports.__esModule=!0,e.exports.default=e.exports},736:(e,t,r)=>{var n=r(738).default,o=r(45);e.exports=function(e){var t=o(e,"string");return"symbol"==n(t)?t:t+""},e.exports.__esModule=!0,e.exports.default=e.exports},738:e=>{function t(r){return e.exports=t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},e.exports.__esModule=!0,e.exports.default=e.exports,t(r)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports},752:e=>{e.exports=function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")},e.exports.__esModule=!0,e.exports.default=e.exports},756:(e,t,r)=>{var n=r(633)();e.exports=n;try{regeneratorRuntime=n}catch(e){"object"==typeof globalThis?globalThis.regeneratorRuntime=n:Function("r","regeneratorRuntime = r")(n)}},791:(e,t,r)=>{var n=r(172),o=r(546);e.exports=function e(t,r){function u(e,o,a,i){try{var s=t[e](o),c=s.value;return c instanceof n?r.resolve(c.v).then((function(e){u("next",e,a,i)}),(function(e){u("throw",e,a,i)})):r.resolve(c).then((function(e){s.value=e,a(s)}),(function(e){return u("throw",e,a,i)}))}catch(e){i(e)}}var a;this.next||(o(e.prototype),o(e.prototype,"function"==typeof Symbol&&Symbol.asyncIterator||"@asyncIterator",(function(){return this}))),o(this,"_invoke",(function(e,t,n){function o(){return new r((function(t,r){u(e,n,t,r)}))}return a=a?a.then(o,o):o()}),!0)},e.exports.__esModule=!0,e.exports.default=e.exports},869:(e,t,r)=>{var n=r(887);e.exports=function(e,t,r,o,u){var a=n(e,t,r,o,u);return a.next().then((function(e){return e.done?e.value:a.next()}))},e.exports.__esModule=!0,e.exports.default=e.exports},887:(e,t,r)=>{var n=r(993),o=r(791);e.exports=function(e,t,r,u,a){return new o(n().w(e,t,r,u),a||Promise)},e.exports.__esModule=!0,e.exports.default=e.exports},987:e=>{e.exports=function(e){if(Array.isArray(e))return e},e.exports.__esModule=!0,e.exports.default=e.exports},993:(e,t,r)=>{var n=r(546);function o(){var t,r,u="function"==typeof Symbol?Symbol:{},a=u.iterator||"@@iterator",i=u.toStringTag||"@@toStringTag";function s(e,o,u,a){var i=o&&o.prototype instanceof f?o:f,s=Object.create(i.prototype);return n(s,"_invoke",function(e,n,o){var u,a,i,s=0,f=o||[],l=!1,p={p:0,n:0,v:t,a:d,f:d.bind(t,4),d:function(e,r){return u=e,a=0,i=t,p.n=r,c}};function d(e,n){for(a=e,i=n,r=0;!l&&s&&!o&&r<f.length;r++){var o,u=f[r],d=p.p,v=u[2];e>3?(o=v===n)&&(i=u[(a=u[4])?5:(a=3,3)],u[4]=u[5]=t):u[0]<=d&&((o=e<2&&d<u[1])?(a=0,p.v=n,p.n=u[1]):d<v&&(o=e<3||u[0]>n||n>v)&&(u[4]=e,u[5]=n,p.n=v,a=0))}if(o||e>1)return c;throw l=!0,n}return function(o,f,v){if(s>1)throw TypeError("Generator is already running");for(l&&1===f&&d(f,v),a=f,i=v;(r=a<2?t:i)||!l;){u||(a?a<3?(a>1&&(p.n=-1),d(a,i)):p.n=i:p.v=i);try{if(s=2,u){if(a||(o="next"),r=u[o]){if(!(r=r.call(u,i)))throw TypeError("iterator result is not an object");if(!r.done)return r;i=r.value,a<2&&(a=0)}else 1===a&&(r=u.return)&&r.call(u),a<2&&(i=TypeError("The iterator does not provide a '"+o+"' method"),a=1);u=t}else if((r=(l=p.n<0)?i:e.call(n,p))!==c)break}catch(e){u=t,a=1,i=e}finally{s=1}}return{value:r,done:l}}}(e,u,a),!0),s}var c={};function f(){}function l(){}function p(){}r=Object.getPrototypeOf;var d=[][a]?r(r([][a]())):(n(r={},a,(function(){return this})),r),v=p.prototype=f.prototype=Object.create(d);function x(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,p):(e.__proto__=p,n(e,i,"GeneratorFunction")),e.prototype=Object.create(v),e}return l.prototype=p,n(v,"constructor",p),n(p,"constructor",l),l.displayName="GeneratorFunction",n(p,i,"GeneratorFunction"),n(v),n(v,i,"Generator"),n(v,a,(function(){return this})),n(v,"toString",(function(){return"[object Generator]"})),(e.exports=o=function(){return{w:s,m:x}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=o,e.exports.__esModule=!0,e.exports.default=e.exports}},t={};function r(n){var o=t[n];if(void 0!==o)return o.exports;var u=t[n]={exports:{}};return e[n].call(u.exports,u,u.exports,r),u.exports}r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},r.d=(e,t)=>{for(var n in t)r.o(t,n)&&!r.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),(()=>{"use strict";r(472)})()})();`,
        i = s(r.load, o),
        n = function (p) {
          return i().clearInterval(p);
        },
        a = function (p) {
          return i().clearTimeout(p);
        },
        u = function () {
          var p;
          return (p = i()).setInterval.apply(p, arguments);
        },
        h = function () {
          var p;
          return (p = i()).setTimeout.apply(p, arguments);
        };
      t.clearInterval = n, t.clearTimeout = a, t.setInterval = u, t.setTimeout = h;
    });
  }),
  Kn = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.isReactNativeBrowser = l.isWebWorker = void 0;
    var e = () => typeof window < "u" ? typeof navigator < "u" && navigator.userAgent?.toLowerCase().indexOf(" electron/") > -1 && Ce?.versions ? !Object.prototype.hasOwnProperty.call(Ce.versions, "electron") : typeof window.document < "u" : !1,
      t = () => !!(typeof self == "object" && self?.constructor?.name?.includes("WorkerGlobalScope") && typeof Deno > "u"),
      r = () => typeof navigator < "u" && navigator.product === "ReactNative",
      s = e() || t() || r();
    l.isWebWorker = t(), l.isReactNativeBrowser = r(), l.default = s;
  }),
  op = be(l => {
    he(), pe(), fe();
    var e = l && l.__createBinding || (Object.create ? function (u, h, p, g) {
        g === void 0 && (g = p);
        var m = Object.getOwnPropertyDescriptor(h, p);
        (!m || ("get" in m ? !h.__esModule : m.writable || m.configurable)) && (m = {
          enumerable: !0,
          get: function () {
            return h[p];
          }
        }), Object.defineProperty(u, g, m);
      } : function (u, h, p, g) {
        g === void 0 && (g = p), u[g] = h[p];
      }),
      t = l && l.__setModuleDefault || (Object.create ? function (u, h) {
        Object.defineProperty(u, "default", {
          enumerable: !0,
          value: h
        });
      } : function (u, h) {
        u.default = h;
      }),
      r = l && l.__importStar || function () {
        var u = function (h) {
          return u = Object.getOwnPropertyNames || function (p) {
            var g = [];
            for (var m in p) Object.prototype.hasOwnProperty.call(p, m) && (g[g.length] = m);
            return g;
          }, u(h);
        };
        return function (h) {
          if (h && h.__esModule) return h;
          var p = {};
          if (h != null) for (var g = u(h), m = 0; m < g.length; m++) g[m] !== "default" && e(p, h, g[m]);
          return t(p, h), p;
        };
      }();
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var s = ip(),
      o = r(Kn()),
      i = {
        set: s.setInterval,
        clear: s.clearInterval
      },
      n = {
        set: (u, h) => setInterval(u, h),
        clear: u => clearInterval(u)
      },
      a = u => {
        switch (u) {
          case "native":
            return n;
          case "worker":
            return i;
          case "auto":
          default:
            return o.default && !o.isWebWorker && !o.isReactNativeBrowser ? i : n;
        }
      };
    l.default = a;
  }),
  Ru = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (s) {
      return s && s.__esModule ? s : {
        default: s
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var t = e(op()),
      r = class {
        _keepalive;
        timerId;
        timer;
        destroyed = !1;
        counter;
        client;
        _keepaliveTimeoutTimestamp;
        _intervalEvery;
        get keepaliveTimeoutTimestamp() {
          return this._keepaliveTimeoutTimestamp;
        }
        get intervalEvery() {
          return this._intervalEvery;
        }
        get keepalive() {
          return this._keepalive;
        }
        constructor(s, o) {
          this.client = s, this.timer = typeof o == "object" && "set" in o && "clear" in o ? o : (0, t.default)(o), this.setKeepalive(s.options.keepalive);
        }
        clear() {
          this.timerId && (this.timer.clear(this.timerId), this.timerId = null);
        }
        setKeepalive(s) {
          if (s *= 1e3, isNaN(s) || s <= 0 || s > 2147483647) throw new Error(`Keepalive value must be an integer between 0 and 2147483647. Provided value is ${s}`);
          this._keepalive = s, this.reschedule(), this.client.log(`KeepaliveManager: set keepalive to ${s}ms`);
        }
        destroy() {
          this.clear(), this.destroyed = !0;
        }
        reschedule() {
          if (this.destroyed) return;
          this.clear(), this.counter = 0;
          let s = Math.ceil(this._keepalive * 1.5);
          this._keepaliveTimeoutTimestamp = Date.now() + s, this._intervalEvery = Math.ceil(this._keepalive / 2), this.timerId = this.timer.set(() => {
            this.destroyed || (this.counter += 1, this.counter === 2 ? this.client.sendPing() : this.counter > 2 && this.client.onKeepaliveTimeout());
          }, this._intervalEvery);
        }
      };
    l.default = r;
  }),
  Eo = be(l => {
    he(), pe(), fe();
    var e = l && l.__createBinding || (Object.create ? function (E, I, x, T) {
        T === void 0 && (T = x);
        var j = Object.getOwnPropertyDescriptor(I, x);
        (!j || ("get" in j ? !I.__esModule : j.writable || j.configurable)) && (j = {
          enumerable: !0,
          get: function () {
            return I[x];
          }
        }), Object.defineProperty(E, T, j);
      } : function (E, I, x, T) {
        T === void 0 && (T = x), E[T] = I[x];
      }),
      t = l && l.__setModuleDefault || (Object.create ? function (E, I) {
        Object.defineProperty(E, "default", {
          enumerable: !0,
          value: I
        });
      } : function (E, I) {
        E.default = I;
      }),
      r = l && l.__importStar || function () {
        var E = function (I) {
          return E = Object.getOwnPropertyNames || function (x) {
            var T = [];
            for (var j in x) Object.prototype.hasOwnProperty.call(x, j) && (T[T.length] = j);
            return T;
          }, E(I);
        };
        return function (I) {
          if (I && I.__esModule) return I;
          var x = {};
          if (I != null) for (var T = E(I), j = 0; j < T.length; j++) T[j] !== "default" && e(x, I, T[j]);
          return t(x, I), x;
        };
      }(),
      s = l && l.__importDefault || function (E) {
        return E && E.__esModule ? E : {
          default: E
        };
      };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var o = s(df()),
      i = Kt(),
      n = s(gf()),
      a = s(wt()),
      u = r(bf()),
      h = s(au()),
      p = s(Lf()),
      g = s(Au()),
      m = s(Df()),
      d = cr(),
      w = Ff(),
      _ = s(Ru()),
      A = r(Kn()),
      v = globalThis.setImmediate || ((...E) => {
        let I = E.shift();
        (0, d.nextTick)(() => {
          I(...E);
        });
      }),
      S = {
        keepalive: 60,
        reschedulePings: !0,
        protocolId: "MQTT",
        protocolVersion: 4,
        reconnectPeriod: 1e3,
        connectTimeout: 30 * 1e3,
        clean: !0,
        resubscribe: !0,
        subscribeBatchSize: null,
        writeCache: !0,
        timerVariant: "auto"
      },
      k = class So extends w.TypedEventEmitter {
        static VERSION = d.MQTTJS_VERSION;
        connected;
        disconnecting;
        disconnected;
        reconnecting;
        incomingStore;
        outgoingStore;
        options;
        queueQoSZero;
        _reconnectCount;
        log;
        messageIdProvider;
        outgoing;
        messageIdToTopic;
        noop;
        keepaliveManager;
        stream;
        queue;
        streamBuilder;
        _resubscribeTopics;
        connackTimer;
        reconnectTimer;
        _storeProcessing;
        _packetIdsDuringStoreProcessing;
        _storeProcessingQueue;
        _firstConnection;
        topicAliasRecv;
        topicAliasSend;
        _deferredReconnect;
        connackPacket;
        static defaultId() {
          return `mqttjs_${Math.random().toString(16).substr(2, 8)}`;
        }
        constructor(I, x) {
          super(), this.options = x || {};
          for (let T in S) typeof this.options[T] > "u" ? this.options[T] = S[T] : this.options[T] = x[T];
          this.log = this.options.log || (0, a.default)("mqttjs:client"), this.noop = this._noop.bind(this), this.log("MqttClient :: version:", So.VERSION), A.isWebWorker ? this.log("MqttClient :: environment", "webworker") : this.log("MqttClient :: environment", A.default ? "browser" : "node"), this.log("MqttClient :: options.protocol", x.protocol), this.log("MqttClient :: options.protocolVersion", x.protocolVersion), this.log("MqttClient :: options.username", x.username), this.log("MqttClient :: options.keepalive", x.keepalive), this.log("MqttClient :: options.reconnectPeriod", x.reconnectPeriod), this.log("MqttClient :: options.rejectUnauthorized", x.rejectUnauthorized), this.log("MqttClient :: options.properties.topicAliasMaximum", x.properties ? x.properties.topicAliasMaximum : void 0), this.options.clientId = typeof x.clientId == "string" ? x.clientId : So.defaultId(), this.log("MqttClient :: clientId", this.options.clientId), this.options.customHandleAcks = x.protocolVersion === 5 && x.customHandleAcks ? x.customHandleAcks : (...T) => {
            T[3](null, 0);
          }, this.options.writeCache || (o.default.writeToStream.cacheNumbers = !1), this.streamBuilder = I, this.messageIdProvider = typeof this.options.messageIdProvider > "u" ? new g.default() : this.options.messageIdProvider, this.outgoingStore = x.outgoingStore || new h.default(), this.incomingStore = x.incomingStore || new h.default(), this.queueQoSZero = x.queueQoSZero === void 0 ? !0 : x.queueQoSZero, this._resubscribeTopics = {}, this.messageIdToTopic = {}, this.keepaliveManager = null, this.connected = !1, this.disconnecting = !1, this.reconnecting = !1, this.queue = [], this.connackTimer = null, this.reconnectTimer = null, this._storeProcessing = !1, this._packetIdsDuringStoreProcessing = {}, this._storeProcessingQueue = [], this.outgoing = {}, this._firstConnection = !0, x.properties && x.properties.topicAliasMaximum > 0 && (x.properties.topicAliasMaximum > 65535 ? this.log("MqttClient :: options.properties.topicAliasMaximum is out of range") : this.topicAliasRecv = new m.default(x.properties.topicAliasMaximum)), this.on("connect", () => {
            let {
                queue: T
              } = this,
              j = () => {
                let N = T.shift();
                this.log("deliver :: entry %o", N);
                let q = null;
                if (!N) {
                  this._resubscribe();
                  return;
                }
                q = N.packet, this.log("deliver :: call _sendPacket for %o", q);
                let R = !0;
                q.messageId && q.messageId !== 0 && (this.messageIdProvider.register(q.messageId) || (R = !1)), R ? this._sendPacket(q, H => {
                  N.cb && N.cb(H), j();
                }) : (this.log("messageId: %d has already used. The message is skipped and removed.", q.messageId), j());
              };
            this.log("connect :: sending queued packets"), j();
          }), this.on("close", () => {
            this.log("close :: connected set to `false`"), this.connected = !1, this.log("close :: clearing connackTimer"), clearTimeout(this.connackTimer), this._destroyKeepaliveManager(), this.topicAliasRecv && this.topicAliasRecv.clear(), this.log("close :: calling _setupReconnect"), this._setupReconnect();
          }), this.options.manualConnect || (this.log("MqttClient :: setting up stream"), this.connect());
        }
        handleAuth(I, x) {
          x();
        }
        handleMessage(I, x) {
          x();
        }
        _nextId() {
          return this.messageIdProvider.allocate();
        }
        getLastMessageId() {
          return this.messageIdProvider.getLastAllocated();
        }
        connect() {
          let I = new i.Writable(),
            x = o.default.parser(this.options),
            T = null,
            j = [];
          this.log("connect :: calling method to clear reconnect"), this._clearReconnect(), this.disconnected && !this.reconnecting && (this.incomingStore = this.options.incomingStore || new h.default(), this.outgoingStore = this.options.outgoingStore || new h.default(), this.disconnecting = !1, this.disconnected = !1), this.log("connect :: using streamBuilder provided to client to create stream"), this.stream = this.streamBuilder(this), x.on("packet", K => {
            this.log("parser :: on packet push to packets array."), j.push(K);
          });
          let N = () => {
              this.log("work :: getting next packet in queue");
              let K = j.shift();
              if (K) this.log("work :: packet pulled from queue"), (0, p.default)(this, K, q);else {
                this.log("work :: no packets in queue");
                let W = T;
                T = null, this.log("work :: done flag is %s", !!W), W && W();
              }
            },
            q = () => {
              if (j.length) (0, d.nextTick)(N);else {
                let K = T;
                T = null, K();
              }
            };
          I._write = (K, W, ue) => {
            T = ue, this.log("writable stream :: parsing buffer"), x.parse(K), N();
          };
          let R = K => {
            this.log("streamErrorHandler :: error", K.message), K.code ? (this.log("streamErrorHandler :: emitting error"), this.emit("error", K)) : this.noop(K);
          };
          this.log("connect :: pipe stream to writable stream"), this.stream.pipe(I), this.stream.on("error", R), this.stream.on("close", () => {
            this.log("(%s)stream :: on close", this.options.clientId), this._flushVolatile(), this.log("stream: emit close to MqttClient"), this.emit("close");
          }), this.log("connect: sending packet `connect`");
          let H = {
            cmd: "connect",
            protocolId: this.options.protocolId,
            protocolVersion: this.options.protocolVersion,
            clean: this.options.clean,
            clientId: this.options.clientId,
            keepalive: this.options.keepalive,
            username: this.options.username,
            password: this.options.password,
            properties: this.options.properties
          };
          if (this.options.will && (H.will = {
            ...this.options.will,
            payload: this.options.will?.payload
          }), this.topicAliasRecv && (H.properties || (H.properties = {}), this.topicAliasRecv && (H.properties.topicAliasMaximum = this.topicAliasRecv.max)), this._writePacket(H), x.on("error", this.emit.bind(this, "error")), this.options.properties) {
            if (!this.options.properties.authenticationMethod && this.options.properties.authenticationData) return this.end(() => this.emit("error", new Error("Packet has no Authentication Method"))), this;
            if (this.options.properties.authenticationMethod && this.options.authPacket && typeof this.options.authPacket == "object") {
              let K = {
                cmd: "auth",
                reasonCode: 0,
                ...this.options.authPacket
              };
              this._writePacket(K);
            }
          }
          return this.stream.setMaxListeners(1e3), clearTimeout(this.connackTimer), this.connackTimer = setTimeout(() => {
            this.log("!!connectTimeout hit!! Calling _cleanUp with force `true`"), this.emit("error", new Error("connack timeout")), this._cleanUp(!0);
          }, this.options.connectTimeout), this;
        }
        publish(I, x, T, j) {
          this.log("publish :: message `%s` to topic `%s`", x, I);
          let {
            options: N
          } = this;
          typeof T == "function" && (j = T, T = null), T = T || {}, T = {
            qos: 0,
            retain: !1,
            dup: !1,
            ...T
          };
          let {
            qos: q,
            retain: R,
            dup: H,
            properties: K,
            cbStorePut: W
          } = T;
          if (this._checkDisconnecting(j)) return this;
          let ue = () => {
            let te = 0;
            if ((q === 1 || q === 2) && (te = this._nextId(), te === null)) return this.log("No messageId left"), !1;
            let J = {
              cmd: "publish",
              topic: I,
              payload: x,
              qos: q,
              retain: R,
              messageId: te,
              dup: H
            };
            switch (N.protocolVersion === 5 && (J.properties = K), this.log("publish :: qos", q), q) {
              case 1:
              case 2:
                this.outgoing[J.messageId] = {
                  volatile: !1,
                  cb: j || this.noop
                }, this.log("MqttClient:publish: packet cmd: %s", J.cmd), this._sendPacket(J, void 0, W);
                break;
              default:
                this.log("MqttClient:publish: packet cmd: %s", J.cmd), this._sendPacket(J, j, W);
                break;
            }
            return !0;
          };
          return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !ue()) && this._storeProcessingQueue.push({
            invoke: ue,
            cbStorePut: T.cbStorePut,
            callback: j
          }), this;
        }
        publishAsync(I, x, T) {
          return new Promise((j, N) => {
            this.publish(I, x, T, (q, R) => {
              q ? N(q) : j(R);
            });
          });
        }
        subscribe(I, x, T) {
          let j = this.options.protocolVersion;
          typeof x == "function" && (T = x), T = T || this.noop;
          let N = !1,
            q = [];
          typeof I == "string" ? (I = [I], q = I) : Array.isArray(I) ? q = I : typeof I == "object" && (N = I.resubscribe, delete I.resubscribe, q = Object.keys(I));
          let R = u.validateTopics(q);
          if (R !== null) return v(T, new Error(`Invalid topic ${R}`)), this;
          if (this._checkDisconnecting(T)) return this.log("subscribe: discconecting true"), this;
          let H = {
            qos: 0
          };
          j === 5 && (H.nl = !1, H.rap = !1, H.rh = 0), x = {
            ...H,
            ...x
          };
          let {
              properties: K
            } = x,
            W = [],
            ue = (oe, z) => {
              if (z = z || x, !Object.prototype.hasOwnProperty.call(this._resubscribeTopics, oe) || this._resubscribeTopics[oe].qos < z.qos || N) {
                let X = {
                  topic: oe,
                  qos: z.qos
                };
                j === 5 && (X.nl = z.nl, X.rap = z.rap, X.rh = z.rh, X.properties = K), this.log("subscribe: pushing topic `%s` and qos `%s` to subs list", X.topic, X.qos), W.push(X);
              }
            };
          if (Array.isArray(I) ? I.forEach(oe => {
            this.log("subscribe: array topic %s", oe), ue(oe);
          }) : Object.keys(I).forEach(oe => {
            this.log("subscribe: object topic %s, %o", oe, I[oe]), ue(oe, I[oe]);
          }), !W.length) return T(null, []), this;
          let te = (oe, z) => {
              let X = {
                cmd: "subscribe",
                subscriptions: oe,
                messageId: z
              };
              if (K && (X.properties = K), this.options.resubscribe) {
                this.log("subscribe :: resubscribe true");
                let re = [];
                oe.forEach(me => {
                  if (this.options.reconnectPeriod > 0) {
                    let ie = {
                      qos: me.qos
                    };
                    j === 5 && (ie.nl = me.nl || !1, ie.rap = me.rap || !1, ie.rh = me.rh || 0, ie.properties = me.properties), this._resubscribeTopics[me.topic] = ie, re.push(me.topic);
                  }
                }), this.messageIdToTopic[X.messageId] = re;
              }
              let B = new Promise((re, me) => {
                this.outgoing[X.messageId] = {
                  volatile: !0,
                  cb(ie, _e) {
                    if (!ie) {
                      let {
                        granted: Y
                      } = _e;
                      for (let L = 0; L < Y.length; L += 1) oe[L].qos = Y[L];
                    }
                    ie ? me(new d.ErrorWithSubackPacket(ie.message, _e)) : re(_e);
                  }
                };
              });
              return this.log("subscribe :: call _sendPacket"), this._sendPacket(X), B;
            },
            J = () => {
              let oe = this.options.subscribeBatchSize ?? W.length,
                z = [];
              for (let X = 0; X < W.length; X += oe) {
                let B = W.slice(X, X + oe),
                  re = this._nextId();
                if (re === null) return this.log("No messageId left"), !1;
                z.push(te(B, re));
              }
              return Promise.all(z).then(X => {
                T(null, W, X.at(-1));
              }).catch(X => {
                T(X, W, X.packet);
              }), !0;
            };
          return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !J()) && this._storeProcessingQueue.push({
            invoke: J,
            callback: T
          }), this;
        }
        subscribeAsync(I, x) {
          return new Promise((T, j) => {
            this.subscribe(I, x, (N, q) => {
              N ? j(N) : T(q);
            });
          });
        }
        unsubscribe(I, x, T) {
          typeof I == "string" && (I = [I]), typeof x == "function" && (T = x), T = T || this.noop;
          let j = u.validateTopics(I);
          if (j !== null) return v(T, new Error(`Invalid topic ${j}`)), this;
          if (this._checkDisconnecting(T)) return this;
          let N = () => {
            let q = this._nextId();
            if (q === null) return this.log("No messageId left"), !1;
            let R = {
              cmd: "unsubscribe",
              messageId: q,
              unsubscriptions: []
            };
            return typeof I == "string" ? R.unsubscriptions = [I] : Array.isArray(I) && (R.unsubscriptions = I), this.options.resubscribe && R.unsubscriptions.forEach(H => {
              delete this._resubscribeTopics[H];
            }), typeof x == "object" && x.properties && (R.properties = x.properties), this.outgoing[R.messageId] = {
              volatile: !0,
              cb: T
            }, this.log("unsubscribe: call _sendPacket"), this._sendPacket(R), !0;
          };
          return (this._storeProcessing || this._storeProcessingQueue.length > 0 || !N()) && this._storeProcessingQueue.push({
            invoke: N,
            callback: T
          }), this;
        }
        unsubscribeAsync(I, x) {
          return new Promise((T, j) => {
            this.unsubscribe(I, x, (N, q) => {
              N ? j(N) : T(q);
            });
          });
        }
        end(I, x, T) {
          this.log("end :: (%s)", this.options.clientId), (I == null || typeof I != "boolean") && (T = T || x, x = I, I = !1), typeof x != "object" && (T = T || x, x = null), this.log("end :: cb? %s", !!T), (!T || typeof T != "function") && (T = this.noop);
          let j = () => {
              this.log("end :: closeStores: closing incoming and outgoing stores"), this.disconnected = !0, this.incomingStore.close(q => {
                this.outgoingStore.close(R => {
                  if (this.log("end :: closeStores: emitting end"), this.emit("end"), T) {
                    let H = q || R;
                    this.log("end :: closeStores: invoking callback with args"), T(H);
                  }
                });
              }), this._deferredReconnect ? this._deferredReconnect() : (this.options.reconnectPeriod === 0 || this.options.manualConnect) && (this.disconnecting = !1);
            },
            N = () => {
              this.log("end :: (%s) :: finish :: calling _cleanUp with force %s", this.options.clientId, I), this._cleanUp(I, () => {
                this.log("end :: finish :: calling process.nextTick on closeStores"), (0, d.nextTick)(j);
              }, x);
            };
          return this.disconnecting ? (T(), this) : (this._clearReconnect(), this.disconnecting = !0, !I && Object.keys(this.outgoing).length > 0 ? (this.log("end :: (%s) :: calling finish in 10ms once outgoing is empty", this.options.clientId), this.once("outgoingEmpty", setTimeout.bind(null, N, 10))) : (this.log("end :: (%s) :: immediately calling finish", this.options.clientId), N()), this);
        }
        endAsync(I, x) {
          return new Promise((T, j) => {
            this.end(I, x, N => {
              N ? j(N) : T();
            });
          });
        }
        removeOutgoingMessage(I) {
          if (this.outgoing[I]) {
            let {
              cb: x
            } = this.outgoing[I];
            this._removeOutgoingAndStoreMessage(I, () => {
              x(new Error("Message removed"));
            });
          }
          return this;
        }
        reconnect(I) {
          this.log("client reconnect");
          let x = () => {
            I ? (this.options.incomingStore = I.incomingStore, this.options.outgoingStore = I.outgoingStore) : (this.options.incomingStore = null, this.options.outgoingStore = null), this.incomingStore = this.options.incomingStore || new h.default(), this.outgoingStore = this.options.outgoingStore || new h.default(), this.disconnecting = !1, this.disconnected = !1, this._deferredReconnect = null, this._reconnect();
          };
          return this.disconnecting && !this.disconnected ? this._deferredReconnect = x : x(), this;
        }
        _flushVolatile() {
          this.outgoing && (this.log("_flushVolatile :: deleting volatile messages from the queue and setting their callbacks as error function"), Object.keys(this.outgoing).forEach(I => {
            this.outgoing[I].volatile && typeof this.outgoing[I].cb == "function" && (this.outgoing[I].cb(new Error("Connection closed")), delete this.outgoing[I]);
          }));
        }
        _flush() {
          this.outgoing && (this.log("_flush: queue exists? %b", !!this.outgoing), Object.keys(this.outgoing).forEach(I => {
            typeof this.outgoing[I].cb == "function" && (this.outgoing[I].cb(new Error("Connection closed")), delete this.outgoing[I]);
          }));
        }
        _removeTopicAliasAndRecoverTopicName(I) {
          let x;
          I.properties && (x = I.properties.topicAlias);
          let T = I.topic.toString();
          if (this.log("_removeTopicAliasAndRecoverTopicName :: alias %d, topic %o", x, T), T.length === 0) {
            if (typeof x > "u") return new Error("Unregistered Topic Alias");
            if (T = this.topicAliasSend.getTopicByAlias(x), typeof T > "u") return new Error("Unregistered Topic Alias");
            I.topic = T;
          }
          x && delete I.properties.topicAlias;
        }
        _checkDisconnecting(I) {
          return this.disconnecting && (I && I !== this.noop ? I(new Error("client disconnecting")) : this.emit("error", new Error("client disconnecting"))), this.disconnecting;
        }
        _reconnect() {
          this.log("_reconnect: emitting reconnect to client"), this.emit("reconnect"), this.connected ? (this.end(() => {
            this.connect();
          }), this.log("client already connected. disconnecting first.")) : (this.log("_reconnect: calling connect"), this.connect());
        }
        _setupReconnect() {
          !this.disconnecting && !this.reconnectTimer && this.options.reconnectPeriod > 0 ? (this.reconnecting || (this.log("_setupReconnect :: emit `offline` state"), this.emit("offline"), this.log("_setupReconnect :: set `reconnecting` to `true`"), this.reconnecting = !0), this.log("_setupReconnect :: setting reconnectTimer for %d ms", this.options.reconnectPeriod), this.reconnectTimer = setInterval(() => {
            this.log("reconnectTimer :: reconnect triggered!"), this._reconnect();
          }, this.options.reconnectPeriod)) : this.log("_setupReconnect :: doing nothing...");
        }
        _clearReconnect() {
          this.log("_clearReconnect : clearing reconnect timer"), this.reconnectTimer && (clearInterval(this.reconnectTimer), this.reconnectTimer = null);
        }
        _cleanUp(I, x, T = {}) {
          if (x && (this.log("_cleanUp :: done callback provided for on stream close"), this.stream.on("close", x)), this.log("_cleanUp :: forced? %s", I), I) this.options.reconnectPeriod === 0 && this.options.clean && this._flush(), this.log("_cleanUp :: (%s) :: destroying stream", this.options.clientId), this.stream.destroy();else {
            let j = {
              cmd: "disconnect",
              ...T
            };
            this.log("_cleanUp :: (%s) :: call _sendPacket with disconnect packet", this.options.clientId), this._sendPacket(j, () => {
              this.log("_cleanUp :: (%s) :: destroying stream", this.options.clientId), v(() => {
                this.stream.end(() => {
                  this.log("_cleanUp :: (%s) :: stream destroyed", this.options.clientId);
                });
              });
            });
          }
          !this.disconnecting && !this.reconnecting && (this.log("_cleanUp :: client not disconnecting/reconnecting. Clearing and resetting reconnect."), this._clearReconnect(), this._setupReconnect()), this._destroyKeepaliveManager(), x && !this.connected && (this.log("_cleanUp :: (%s) :: removing stream `done` callback `close` listener", this.options.clientId), this.stream.removeListener("close", x), x());
        }
        _storeAndSend(I, x, T) {
          this.log("storeAndSend :: store packet with cmd %s to outgoingStore", I.cmd);
          let j = I,
            N;
          if (j.cmd === "publish" && (j = (0, n.default)(I), N = this._removeTopicAliasAndRecoverTopicName(j), N)) return x && x(N);
          this.outgoingStore.put(j, q => {
            if (q) return x && x(q);
            T(), this._writePacket(I, x);
          });
        }
        _applyTopicAlias(I) {
          if (this.options.protocolVersion === 5 && I.cmd === "publish") {
            let x;
            I.properties && (x = I.properties.topicAlias);
            let T = I.topic.toString();
            if (this.topicAliasSend) {
              if (x) {
                if (T.length !== 0 && (this.log("applyTopicAlias :: register topic: %s - alias: %d", T, x), !this.topicAliasSend.put(T, x))) return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d", T, x), new Error("Sending Topic Alias out of range");
              } else T.length !== 0 && (this.options.autoAssignTopicAlias ? (x = this.topicAliasSend.getAliasByTopic(T), x ? (I.topic = "", I.properties = {
                ...I.properties,
                topicAlias: x
              }, this.log("applyTopicAlias :: auto assign(use) topic: %s - alias: %d", T, x)) : (x = this.topicAliasSend.getLruAlias(), this.topicAliasSend.put(T, x), I.properties = {
                ...I.properties,
                topicAlias: x
              }, this.log("applyTopicAlias :: auto assign topic: %s - alias: %d", T, x))) : this.options.autoUseTopicAlias && (x = this.topicAliasSend.getAliasByTopic(T), x && (I.topic = "", I.properties = {
                ...I.properties,
                topicAlias: x
              }, this.log("applyTopicAlias :: auto use topic: %s - alias: %d", T, x))));
            } else if (x) return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d", T, x), new Error("Sending Topic Alias out of range");
          }
        }
        _noop(I) {
          this.log("noop ::", I);
        }
        _writePacket(I, x) {
          this.log("_writePacket :: packet: %O", I), this.log("_writePacket :: emitting `packetsend`"), this.emit("packetsend", I), this.log("_writePacket :: writing to stream");
          let T = o.default.writeToStream(I, this.stream, this.options);
          this.log("_writePacket :: writeToStream result %s", T), !T && x && x !== this.noop ? (this.log("_writePacket :: handle events on `drain` once through callback."), this.stream.once("drain", x)) : x && (this.log("_writePacket :: invoking cb"), x());
        }
        _sendPacket(I, x, T, j) {
          this.log("_sendPacket :: (%s) ::  start", this.options.clientId), T = T || this.noop, x = x || this.noop;
          let N = this._applyTopicAlias(I);
          if (N) {
            x(N);
            return;
          }
          if (!this.connected) {
            if (I.cmd === "auth") {
              this._writePacket(I, x);
              return;
            }
            this.log("_sendPacket :: client not connected. Storing packet offline."), this._storePacket(I, x, T);
            return;
          }
          if (j) {
            this._writePacket(I, x);
            return;
          }
          switch (I.cmd) {
            case "publish":
              break;
            case "pubrel":
              this._storeAndSend(I, x, T);
              return;
            default:
              this._writePacket(I, x);
              return;
          }
          switch (I.qos) {
            case 2:
            case 1:
              this._storeAndSend(I, x, T);
              break;
            case 0:
            default:
              this._writePacket(I, x);
              break;
          }
          this.log("_sendPacket :: (%s) ::  end", this.options.clientId);
        }
        _storePacket(I, x, T) {
          this.log("_storePacket :: packet: %o", I), this.log("_storePacket :: cb? %s", !!x), T = T || this.noop;
          let j = I;
          if (j.cmd === "publish") {
            j = (0, n.default)(I);
            let q = this._removeTopicAliasAndRecoverTopicName(j);
            if (q) return x && x(q);
          }
          let N = j.qos || 0;
          N === 0 && this.queueQoSZero || j.cmd !== "publish" ? this.queue.push({
            packet: j,
            cb: x
          }) : N > 0 ? (x = this.outgoing[j.messageId] ? this.outgoing[j.messageId].cb : null, this.outgoingStore.put(j, q => {
            if (q) return x && x(q);
            T();
          })) : x && x(new Error("No connection to broker"));
        }
        _setupKeepaliveManager() {
          this.log("_setupKeepaliveManager :: keepalive %d (seconds)", this.options.keepalive), !this.keepaliveManager && this.options.keepalive && (this.keepaliveManager = new _.default(this, this.options.timerVariant));
        }
        _destroyKeepaliveManager() {
          this.keepaliveManager && (this.log("_destroyKeepaliveManager :: destroying keepalive manager"), this.keepaliveManager.destroy(), this.keepaliveManager = null);
        }
        reschedulePing(I = !1) {
          this.keepaliveManager && this.options.keepalive && (I || this.options.reschedulePings) && this._reschedulePing();
        }
        _reschedulePing() {
          this.log("_reschedulePing :: rescheduling ping"), this.keepaliveManager.reschedule();
        }
        sendPing() {
          this.log("_sendPing :: sending pingreq"), this._sendPacket({
            cmd: "pingreq"
          });
        }
        onKeepaliveTimeout() {
          this.emit("error", new Error("Keepalive timeout")), this.log("onKeepaliveTimeout :: calling _cleanUp with force true"), this._cleanUp(!0);
        }
        _resubscribe() {
          this.log("_resubscribe");
          let I = Object.keys(this._resubscribeTopics);
          if (!this._firstConnection && (this.options.clean || this.options.protocolVersion >= 4 && !this.connackPacket.sessionPresent) && I.length > 0) if (this.options.resubscribe) {
            if (this.options.protocolVersion === 5) {
              this.log("_resubscribe: protocolVersion 5");
              for (let x = 0; x < I.length; x++) {
                let T = {};
                T[I[x]] = this._resubscribeTopics[I[x]], T.resubscribe = !0, this.subscribe(T, {
                  properties: T[I[x]].properties
                });
              }
            } else this._resubscribeTopics.resubscribe = !0, this.subscribe(this._resubscribeTopics);
          } else this._resubscribeTopics = {};
          this._firstConnection = !1;
        }
        _onConnect(I) {
          if (this.disconnected) {
            this.emit("connect", I);
            return;
          }
          this.connackPacket = I, this.messageIdProvider.clear(), this._setupKeepaliveManager(), this.connected = !0;
          let x = () => {
            let T = this.outgoingStore.createStream(),
              j = () => {
                T.destroy(), T = null, this._flushStoreProcessingQueue(), N();
              },
              N = () => {
                this._storeProcessing = !1, this._packetIdsDuringStoreProcessing = {};
              };
            this.once("close", j), T.on("error", R => {
              N(), this._flushStoreProcessingQueue(), this.removeListener("close", j), this.emit("error", R);
            });
            let q = () => {
              if (!T) return;
              let R = T.read(1),
                H;
              if (!R) {
                T.once("readable", q);
                return;
              }
              if (this._storeProcessing = !0, this._packetIdsDuringStoreProcessing[R.messageId]) {
                q();
                return;
              }
              !this.disconnecting && !this.reconnectTimer ? (H = this.outgoing[R.messageId] ? this.outgoing[R.messageId].cb : null, this.outgoing[R.messageId] = {
                volatile: !1,
                cb(K, W) {
                  H && H(K, W), q();
                }
              }, this._packetIdsDuringStoreProcessing[R.messageId] = !0, this.messageIdProvider.register(R.messageId) ? this._sendPacket(R, void 0, void 0, !0) : this.log("messageId: %d has already used.", R.messageId)) : T.destroy && T.destroy();
            };
            T.on("end", () => {
              let R = !0;
              for (let H in this._packetIdsDuringStoreProcessing) if (!this._packetIdsDuringStoreProcessing[H]) {
                R = !1;
                break;
              }
              this.removeListener("close", j), R ? (N(), this._invokeAllStoreProcessingQueue(), this.emit("connect", I)) : x();
            }), q();
          };
          x();
        }
        _invokeStoreProcessingQueue() {
          if (!this._storeProcessing && this._storeProcessingQueue.length > 0) {
            let I = this._storeProcessingQueue[0];
            if (I && I.invoke()) return this._storeProcessingQueue.shift(), !0;
          }
          return !1;
        }
        _invokeAllStoreProcessingQueue() {
          for (; this._invokeStoreProcessingQueue(););
        }
        _flushStoreProcessingQueue() {
          for (let I of this._storeProcessingQueue) I.cbStorePut && I.cbStorePut(new Error("Connection closed")), I.callback && I.callback(new Error("Connection closed"));
          this._storeProcessingQueue.splice(0);
        }
        _removeOutgoingAndStoreMessage(I, x) {
          delete this.outgoing[I], this.outgoingStore.del({
            messageId: I
          }, (T, j) => {
            x(T, j), this.messageIdProvider.deallocate(I), this._invokeStoreProcessingQueue();
          });
        }
      };
    l.default = k;
  }),
  sp = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = Su(),
      t = class {
        numberAllocator;
        lastId;
        constructor() {
          this.numberAllocator = new e.NumberAllocator(1, 65535);
        }
        allocate() {
          return this.lastId = this.numberAllocator.alloc(), this.lastId;
        }
        getLastAllocated() {
          return this.lastId;
        }
        register(r) {
          return this.numberAllocator.use(r);
        }
        deallocate(r) {
          this.numberAllocator.free(r);
        }
        clear() {
          this.numberAllocator.clear();
        }
      };
    l.default = t;
  });

function ap() {
  if (Ao) return nn;
  Ao = !0;
  let l = 2147483647,
    e = 36,
    t = 1,
    r = 26,
    s = 38,
    o = 700,
    i = 72,
    n = 128,
    a = "-",
    u = /^xn--/,
    h = /[^\0-\x7F]/,
    p = /[\x2E\u3002\uFF0E\uFF61]/g,
    g = {
      overflow: "Overflow: input needs wider integers to process",
      "not-basic": "Illegal input >= 0x80 (not a basic code point)",
      "invalid-input": "Invalid input"
    },
    m = e - t,
    d = Math.floor,
    w = String.fromCharCode;
  function _(N) {
    throw new RangeError(g[N]);
  }
  function A(N, q) {
    let R = [],
      H = N.length;
    for (; H--;) R[H] = q(N[H]);
    return R;
  }
  function v(N, q) {
    let R = N.split("@"),
      H = "";
    R.length > 1 && (H = R[0] + "@", N = R[1]), N = N.replace(p, ".");
    let K = N.split("."),
      W = A(K, q).join(".");
    return H + W;
  }
  function S(N) {
    let q = [],
      R = 0,
      H = N.length;
    for (; R < H;) {
      let K = N.charCodeAt(R++);
      if (K >= 55296 && K <= 56319 && R < H) {
        let W = N.charCodeAt(R++);
        (W & 64512) == 56320 ? q.push(((K & 1023) << 10) + (W & 1023) + 65536) : (q.push(K), R--);
      } else q.push(K);
    }
    return q;
  }
  let k = N => String.fromCodePoint(...N),
    E = function (N) {
      return N >= 48 && N < 58 ? 26 + (N - 48) : N >= 65 && N < 91 ? N - 65 : N >= 97 && N < 123 ? N - 97 : e;
    },
    I = function (N, q) {
      return N + 22 + 75 * (N < 26) - ((q != 0) << 5);
    },
    x = function (N, q, R) {
      let H = 0;
      for (N = R ? d(N / o) : N >> 1, N += d(N / q); N > m * r >> 1; H += e) N = d(N / m);
      return d(H + (m + 1) * N / (N + s));
    },
    T = function (N) {
      let q = [],
        R = N.length,
        H = 0,
        K = n,
        W = i,
        ue = N.lastIndexOf(a);
      ue < 0 && (ue = 0);
      for (let te = 0; te < ue; ++te) N.charCodeAt(te) >= 128 && _("not-basic"), q.push(N.charCodeAt(te));
      for (let te = ue > 0 ? ue + 1 : 0; te < R;) {
        let J = H;
        for (let z = 1, X = e;; X += e) {
          te >= R && _("invalid-input");
          let B = E(N.charCodeAt(te++));
          B >= e && _("invalid-input"), B > d((l - H) / z) && _("overflow"), H += B * z;
          let re = X <= W ? t : X >= W + r ? r : X - W;
          if (B < re) break;
          let me = e - re;
          z > d(l / me) && _("overflow"), z *= me;
        }
        let oe = q.length + 1;
        W = x(H - J, oe, J == 0), d(H / oe) > l - K && _("overflow"), K += d(H / oe), H %= oe, q.splice(H++, 0, K);
      }
      return String.fromCodePoint(...q);
    },
    j = function (N) {
      let q = [];
      N = S(N);
      let R = N.length,
        H = n,
        K = 0,
        W = i;
      for (let J of N) J < 128 && q.push(w(J));
      let ue = q.length,
        te = ue;
      for (ue && q.push(a); te < R;) {
        let J = l;
        for (let z of N) z >= H && z < J && (J = z);
        let oe = te + 1;
        J - H > d((l - K) / oe) && _("overflow"), K += (J - H) * oe, H = J;
        for (let z of N) if (z < H && ++K > l && _("overflow"), z === H) {
          let X = K;
          for (let B = e;; B += e) {
            let re = B <= W ? t : B >= W + r ? r : B - W;
            if (X < re) break;
            let me = X - re,
              ie = e - re;
            q.push(w(I(re + me % ie, 0))), X = d(me / ie);
          }
          q.push(w(I(X, 0))), W = x(K, oe, te === ue), K = 0, ++te;
        }
        ++K, ++H;
      }
      return q.join("");
    };
  return nn = {
    version: "2.3.1",
    ucs2: {
      decode: S,
      encode: k
    },
    decode: T,
    encode: j,
    toASCII: function (N) {
      return v(N, function (q) {
        return h.test(q) ? "xn--" + j(q) : q;
      });
    },
    toUnicode: function (N) {
      return v(N, function (q) {
        return u.test(q) ? T(q.slice(4).toLowerCase()) : q;
      });
    }
  }, nn;
}

var nn,
  Ao,
  It,
  lp = Ve(() => {
    he(), pe(), fe(), nn = {}, Ao = !1, It = ap(), It.decode, It.encode, It.toASCII, It.toUnicode, It.ucs2, It.version;
  });

function up() {
  return ko || (ko = !0, xo = function () {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
    if (typeof Symbol.iterator == "symbol") return !0;
    var l = {},
      e = Symbol("test"),
      t = Object(e);
    if (typeof e == "string" || Object.prototype.toString.call(e) !== "[object Symbol]" || Object.prototype.toString.call(t) !== "[object Symbol]") return !1;
    var r = 42;
    l[e] = r;
    for (e in l) return !1;
    if (typeof Object.keys == "function" && Object.keys(l).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(l).length !== 0) return !1;
    var s = Object.getOwnPropertySymbols(l);
    if (s.length !== 1 || s[0] !== e || !Object.prototype.propertyIsEnumerable.call(l, e)) return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var o = Object.getOwnPropertyDescriptor(l, e);
      if (o.value !== r || o.enumerable !== !0) return !1;
    }
    return !0;
  }), xo;
}

function cp() {
  return Po || (Po = !0, Io = Error), Io;
}

function hp() {
  return Oo || (Oo = !0, To = EvalError), To;
}

function fp() {
  return Co || (Co = !0, Ro = RangeError), Ro;
}

function pp() {
  return Bo || (Bo = !0, Mo = ReferenceError), Mo;
}

function Cu() {
  return jo || (jo = !0, No = SyntaxError), No;
}

function qr() {
  return Lo || (Lo = !0, Uo = TypeError), Uo;
}

function dp() {
  return Fo || (Fo = !0, Do = URIError), Do;
}

function yp() {
  if (Wo) return on;
  Wo = !0;
  var l = typeof Symbol < "u" && Symbol,
    e = up();
  return on = function () {
    return typeof l != "function" || typeof Symbol != "function" || typeof l("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : e();
  }, on;
}

function gp() {
  if (qo) return sn;
  qo = !0;
  var l = {
      __proto__: null,
      foo: {}
    },
    e = Object;
  return sn = function () {
    return {
      __proto__: l
    }.foo === l.foo && !(l instanceof e);
  }, sn;
}

function bp() {
  if (Ko) return an;
  Ko = !0;
  var l = "Function.prototype.bind called on incompatible ",
    e = Object.prototype.toString,
    t = Math.max,
    r = "[object Function]",
    s = function (n, a) {
      for (var u = [], h = 0; h < n.length; h += 1) u[h] = n[h];
      for (var p = 0; p < a.length; p += 1) u[p + n.length] = a[p];
      return u;
    },
    o = function (n, a) {
      for (var u = [], h = a, p = 0; h < n.length; h += 1, p += 1) u[p] = n[h];
      return u;
    },
    i = function (n, a) {
      for (var u = "", h = 0; h < n.length; h += 1) u += n[h], h + 1 < n.length && (u += a);
      return u;
    };
  return an = function (n) {
    var a = this;
    if (typeof a != "function" || e.apply(a) !== r) throw new TypeError(l + a);
    for (var u = o(arguments, 1), h, p = function () {
        if (this instanceof h) {
          var _ = a.apply(this, s(u, arguments));
          return Object(_) === _ ? _ : this;
        }
        return a.apply(n, s(u, arguments));
      }, g = t(0, a.length - u.length), m = [], d = 0; d < g; d++) m[d] = "$" + d;
    if (h = Function("binder", "return function (" + i(m, ",") + "){ return binder.apply(this,arguments); }")(p), a.prototype) {
      var w = function () {};
      w.prototype = a.prototype, h.prototype = new w(), w.prototype = null;
    }
    return h;
  }, an;
}

function xs() {
  if (zo) return ln;
  zo = !0;
  var l = bp();
  return ln = Function.prototype.bind || l, ln;
}

function mp() {
  if ($o) return un;
  $o = !0;
  var l = Function.prototype.call,
    e = Object.prototype.hasOwnProperty,
    t = xs();
  return un = t.call(l, e), un;
}

function hr() {
  if (Ho) return cn;
  Ho = !0;
  var l,
    e = cp(),
    t = hp(),
    r = fp(),
    s = pp(),
    o = Cu(),
    i = qr(),
    n = dp(),
    a = Function,
    u = function (te) {
      try {
        return a('"use strict"; return (' + te + ").constructor;")();
      } catch {}
    },
    h = Object.getOwnPropertyDescriptor;
  if (h) try {
    h({}, "");
  } catch {
    h = null;
  }
  var p = function () {
      throw new i();
    },
    g = h ? function () {
      try {
        return arguments.callee, p;
      } catch {
        try {
          return h(arguments, "callee").get;
        } catch {
          return p;
        }
      }
    }() : p,
    m = yp()(),
    d = gp()(),
    w = Object.getPrototypeOf || (d ? function (te) {
      return te.__proto__;
    } : null),
    _ = {},
    A = typeof Uint8Array > "u" || !w ? l : w(Uint8Array),
    v = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError > "u" ? l : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer > "u" ? l : ArrayBuffer,
      "%ArrayIteratorPrototype%": m && w ? w([][Symbol.iterator]()) : l,
      "%AsyncFromSyncIteratorPrototype%": l,
      "%AsyncFunction%": _,
      "%AsyncGenerator%": _,
      "%AsyncGeneratorFunction%": _,
      "%AsyncIteratorPrototype%": _,
      "%Atomics%": typeof Atomics > "u" ? l : Atomics,
      "%BigInt%": typeof BigInt > "u" ? l : BigInt,
      "%BigInt64Array%": typeof BigInt64Array > "u" ? l : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array > "u" ? l : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView > "u" ? l : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": e,
      "%eval%": eval,
      "%EvalError%": t,
      "%Float32Array%": typeof Float32Array > "u" ? l : Float32Array,
      "%Float64Array%": typeof Float64Array > "u" ? l : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? l : FinalizationRegistry,
      "%Function%": a,
      "%GeneratorFunction%": _,
      "%Int8Array%": typeof Int8Array > "u" ? l : Int8Array,
      "%Int16Array%": typeof Int16Array > "u" ? l : Int16Array,
      "%Int32Array%": typeof Int32Array > "u" ? l : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": m && w ? w(w([][Symbol.iterator]())) : l,
      "%JSON%": typeof JSON == "object" ? JSON : l,
      "%Map%": typeof Map > "u" ? l : Map,
      "%MapIteratorPrototype%": typeof Map > "u" || !m || !w ? l : w(new Map()[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": Object,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise > "u" ? l : Promise,
      "%Proxy%": typeof Proxy > "u" ? l : Proxy,
      "%RangeError%": r,
      "%ReferenceError%": s,
      "%Reflect%": typeof Reflect > "u" ? l : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set > "u" ? l : Set,
      "%SetIteratorPrototype%": typeof Set > "u" || !m || !w ? l : w(new Set()[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? l : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": m && w ? w(""[Symbol.iterator]()) : l,
      "%Symbol%": m ? Symbol : l,
      "%SyntaxError%": o,
      "%ThrowTypeError%": g,
      "%TypedArray%": A,
      "%TypeError%": i,
      "%Uint8Array%": typeof Uint8Array > "u" ? l : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? l : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array > "u" ? l : Uint16Array,
      "%Uint32Array%": typeof Uint32Array > "u" ? l : Uint32Array,
      "%URIError%": n,
      "%WeakMap%": typeof WeakMap > "u" ? l : WeakMap,
      "%WeakRef%": typeof WeakRef > "u" ? l : WeakRef,
      "%WeakSet%": typeof WeakSet > "u" ? l : WeakSet
    };
  if (w) try {
    null.error;
  } catch (te) {
    var S = w(w(te));
    v["%Error.prototype%"] = S;
  }
  var k = function te(J) {
      var oe;
      if (J === "%AsyncFunction%") oe = u("async function () {}");else if (J === "%GeneratorFunction%") oe = u("function* () {}");else if (J === "%AsyncGeneratorFunction%") oe = u("async function* () {}");else if (J === "%AsyncGenerator%") {
        var z = te("%AsyncGeneratorFunction%");
        z && (oe = z.prototype);
      } else if (J === "%AsyncIteratorPrototype%") {
        var X = te("%AsyncGenerator%");
        X && w && (oe = w(X.prototype));
      }
      return v[J] = oe, oe;
    },
    E = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    },
    I = xs(),
    x = mp(),
    T = I.call(Function.call, Array.prototype.concat),
    j = I.call(Function.apply, Array.prototype.splice),
    N = I.call(Function.call, String.prototype.replace),
    q = I.call(Function.call, String.prototype.slice),
    R = I.call(Function.call, RegExp.prototype.exec),
    H = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
    K = /\\(\\)?/g,
    W = function (te) {
      var J = q(te, 0, 1),
        oe = q(te, -1);
      if (J === "%" && oe !== "%") throw new o("invalid intrinsic syntax, expected closing `%`");
      if (oe === "%" && J !== "%") throw new o("invalid intrinsic syntax, expected opening `%`");
      var z = [];
      return N(te, H, function (X, B, re, me) {
        z[z.length] = re ? N(me, K, "$1") : B || X;
      }), z;
    },
    ue = function (te, J) {
      var oe = te,
        z;
      if (x(E, oe) && (z = E[oe], oe = "%" + z[0] + "%"), x(v, oe)) {
        var X = v[oe];
        if (X === _ && (X = k(oe)), typeof X > "u" && !J) throw new i("intrinsic " + te + " exists, but is not available. Please file an issue!");
        return {
          alias: z,
          name: oe,
          value: X
        };
      }
      throw new o("intrinsic " + te + " does not exist!");
    };
  return cn = function (te, J) {
    if (typeof te != "string" || te.length === 0) throw new i("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof J != "boolean") throw new i('"allowMissing" argument must be a boolean');
    if (R(/^%?[^%]*%?$/, te) === null) throw new o("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var oe = W(te),
      z = oe.length > 0 ? oe[0] : "",
      X = ue("%" + z + "%", J),
      B = X.name,
      re = X.value,
      me = !1,
      ie = X.alias;
    ie && (z = ie[0], j(oe, T([0, 1], ie)));
    for (var _e = 1, Y = !0; _e < oe.length; _e += 1) {
      var L = oe[_e],
        se = q(L, 0, 1),
        V = q(L, -1);
      if ((se === '"' || se === "'" || se === "`" || V === '"' || V === "'" || V === "`") && se !== V) throw new o("property names with quotes must have matching quotes");
      if ((L === "constructor" || !Y) && (me = !0), z += "." + L, B = "%" + z + "%", x(v, B)) re = v[B];else if (re != null) {
        if (!(L in re)) {
          if (!J) throw new i("base intrinsic for " + te + " exists, but the property is not available.");
          return;
        }
        if (h && _e + 1 >= oe.length) {
          var Q = h(re, L);
          Y = !!Q, Y && "get" in Q && !("originalValue" in Q.get) ? re = Q.get : re = re[L];
        } else Y = x(re, L), re = re[L];
        Y && !me && (v[B] = re);
      }
    }
    return re;
  }, cn;
}

function ks() {
  if (Go) return hn;
  Go = !0;
  var l = hr(),
    e = l("%Object.defineProperty%", !0) || !1;
  if (e) try {
    e({}, "a", {
      value: 1
    });
  } catch {
    e = !1;
  }
  return hn = e, hn;
}

function Mu() {
  if (Vo) return fn;
  Vo = !0;
  var l = hr(),
    e = l("%Object.getOwnPropertyDescriptor%", !0);
  if (e) try {
    e([], "length");
  } catch {
    e = null;
  }
  return fn = e, fn;
}

function wp() {
  if (Jo) return pn;
  Jo = !0;
  var l = ks(),
    e = Cu(),
    t = qr(),
    r = Mu();
  return pn = function (s, o, i) {
    if (!s || typeof s != "object" && typeof s != "function") throw new t("`obj` must be an object or a function`");
    if (typeof o != "string" && typeof o != "symbol") throw new t("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new t("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new t("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new t("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new t("`loose`, if provided, must be a boolean");
    var n = arguments.length > 3 ? arguments[3] : null,
      a = arguments.length > 4 ? arguments[4] : null,
      u = arguments.length > 5 ? arguments[5] : null,
      h = arguments.length > 6 ? arguments[6] : !1,
      p = !!r && r(s, o);
    if (l) l(s, o, {
      configurable: u === null && p ? p.configurable : !u,
      enumerable: n === null && p ? p.enumerable : !n,
      value: i,
      writable: a === null && p ? p.writable : !a
    });else if (h || !n && !a && !u) s[o] = i;else throw new e("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  }, pn;
}

function vp() {
  if (Yo) return dn;
  Yo = !0;
  var l = ks(),
    e = function () {
      return !!l;
    };
  return e.hasArrayLengthDefineBug = function () {
    if (!l) return null;
    try {
      return l([], "length", {
        value: 1
      }).length !== 1;
    } catch {
      return !0;
    }
  }, dn = e, dn;
}

function _p() {
  if (Qo) return yn;
  Qo = !0;
  var l = hr(),
    e = wp(),
    t = vp()(),
    r = Mu(),
    s = qr(),
    o = l("%Math.floor%");
  return yn = function (i, n) {
    if (typeof i != "function") throw new s("`fn` is not a function");
    if (typeof n != "number" || n < 0 || n > 4294967295 || o(n) !== n) throw new s("`length` must be a positive 32-bit integer");
    var a = arguments.length > 2 && !!arguments[2],
      u = !0,
      h = !0;
    if ("length" in i && r) {
      var p = r(i, "length");
      p && !p.configurable && (u = !1), p && !p.writable && (h = !1);
    }
    return (u || h || !a) && (t ? e(i, "length", n, !0, !0) : e(i, "length", n)), i;
  }, yn;
}

function Ep() {
  if (Xo) return Zt;
  Xo = !0;
  var l = xs(),
    e = hr(),
    t = _p(),
    r = qr(),
    s = e("%Function.prototype.apply%"),
    o = e("%Function.prototype.call%"),
    i = e("%Reflect.apply%", !0) || l.call(o, s),
    n = ks(),
    a = e("%Math.max%");
  Zt = function (h) {
    if (typeof h != "function") throw new r("a function is required");
    var p = i(l, o, arguments);
    return t(p, 1 + a(0, h.length - (arguments.length - 1)), !0);
  };
  var u = function () {
    return i(l, s, arguments);
  };
  return n ? n(Zt, "apply", {
    value: u
  }) : Zt.apply = u, Zt;
}

function Sp() {
  if (Zo) return gn;
  Zo = !0;
  var l = hr(),
    e = Ep(),
    t = e(l("String.prototype.indexOf"));
  return gn = function (r, s) {
    var o = l(r, !!s);
    return typeof o == "function" && t(r, ".prototype.") > -1 ? e(o) : o;
  }, gn;
}

var xo,
  ko,
  Io,
  Po,
  To,
  Oo,
  Ro,
  Co,
  Mo,
  Bo,
  No,
  jo,
  Uo,
  Lo,
  Do,
  Fo,
  on,
  Wo,
  sn,
  qo,
  an,
  Ko,
  ln,
  zo,
  un,
  $o,
  cn,
  Ho,
  hn,
  Go,
  fn,
  Vo,
  pn,
  Jo,
  dn,
  Yo,
  yn,
  Qo,
  Zt,
  Xo,
  gn,
  Zo,
  Ap = Ve(() => {
    he(), pe(), fe(), xo = {}, ko = !1, Io = {}, Po = !1, To = {}, Oo = !1, Ro = {}, Co = !1, Mo = {}, Bo = !1, No = {}, jo = !1, Uo = {}, Lo = !1, Do = {}, Fo = !1, on = {}, Wo = !1, sn = {}, qo = !1, an = {}, Ko = !1, ln = {}, zo = !1, un = {}, $o = !1, cn = {}, Ho = !1, hn = {}, Go = !1, fn = {}, Vo = !1, pn = {}, Jo = !1, dn = {}, Yo = !1, yn = {}, Qo = !1, Zt = {}, Xo = !1, gn = {}, Zo = !1;
  });

function Is(l) {
  throw new Error("Node.js process " + l + " is not supported by JSPM core outside of Node.js");
}

function xp() {
  !Ft || !Ut || (Ft = !1, Ut.length ? ht = Ut.concat(ht) : Rr = -1, ht.length && Bu());
}

function Bu() {
  if (!Ft) {
    var l = setTimeout(xp, 0);
    Ft = !0;
    for (var e = ht.length; e;) {
      for (Ut = ht, ht = []; ++Rr < e;) Ut && Ut[Rr].run();
      Rr = -1, e = ht.length;
    }
    Ut = null, Ft = !1, clearTimeout(l);
  }
}

function kp(l) {
  var e = new Array(arguments.length - 1);
  if (arguments.length > 1) for (var t = 1; t < arguments.length; t++) e[t - 1] = arguments[t];
  ht.push(new Nu(l, e)), ht.length === 1 && !Ft && setTimeout(Bu, 0);
}

function Nu(l, e) {
  this.fun = l, this.array = e;
}

function qe() {}

function Ip(l) {
  Is("_linkedBinding");
}

function Pp(l) {
  Is("dlopen");
}

function Tp() {
  return [];
}

function Op() {
  return [];
}

function Rp(l, e) {
  if (!l) throw new Error(e || "assertion error");
}

function Cp() {
  return !1;
}

function Mp() {
  return bt.now() / 1e3;
}

function ei(l) {
  var e = Math.floor((Date.now() - bt.now()) * .001),
    t = bt.now() * .001,
    r = Math.floor(t) + e,
    s = Math.floor(t % 1 * 1e9);
  return l && (r = r - l[0], s = s - l[1], s < 0 && (r--, s += bn)), [r, s];
}

function xt() {
  return Ps;
}

function Bp(l) {
  return [];
}

var ht,
  Ft,
  Ut,
  Rr,
  Vs,
  Js,
  Ys,
  Qs,
  Xs,
  Zs,
  ea,
  ta,
  ra,
  na,
  ia,
  oa,
  sa,
  aa,
  la,
  ua,
  ca,
  ha,
  fa,
  pa,
  da,
  Vr,
  ya,
  ga,
  ba,
  ma,
  wa,
  va,
  _a,
  Ea,
  Sa,
  Aa,
  xa,
  ka,
  Ia,
  Pa,
  Ta,
  Oa,
  Ra,
  Ca,
  Ma,
  Ba,
  Na,
  ja,
  Ua,
  La,
  Da,
  bt,
  ti,
  bn,
  Fa,
  Wa,
  qa,
  Ka,
  za,
  $a,
  Ha,
  Ga,
  Va,
  Ja,
  Ya,
  Ps,
  ju = Ve(() => {
    he(), pe(), fe(), ht = [], Ft = !1, Rr = -1, Nu.prototype.run = function () {
      this.fun.apply(null, this.array);
    }, Vs = "browser", Js = "x64", Ys = "browser", Qs = {
      PATH: "/usr/bin",
      LANG: navigator.language + ".UTF-8",
      PWD: "/",
      HOME: "/home",
      TMP: "/tmp"
    }, Xs = ["/usr/bin/node"], Zs = [], ea = "v16.8.0", ta = {}, ra = function (l, e) {
      console.warn((e ? e + ": " : "") + l);
    }, na = function (l) {
      Is("binding");
    }, ia = function (l) {
      return 0;
    }, oa = function () {
      return "/";
    }, sa = function (l) {}, aa = {
      name: "node",
      sourceUrl: "",
      headersUrl: "",
      libUrl: ""
    }, la = qe, ua = [], ca = {}, ha = !1, fa = {}, pa = qe, da = qe, Vr = function () {
      return {};
    }, ya = Vr, ga = Vr, ba = qe, ma = qe, wa = qe, va = {}, _a = {
      inspector: !1,
      debug: !1,
      uv: !1,
      ipv6: !1,
      tls_alpn: !1,
      tls_sni: !1,
      tls_ocsp: !1,
      tls: !1,
      cached_builtins: !0
    }, Ea = qe, Sa = qe, Aa = qe, xa = qe, ka = qe, Ia = qe, Pa = qe, Ta = void 0, Oa = void 0, Ra = void 0, Ca = qe, Ma = 2, Ba = 1, Na = "/bin/usr/node", ja = 9229, Ua = "node", La = [], Da = qe, bt = {
      now: typeof performance < "u" ? performance.now.bind(performance) : void 0,
      timing: typeof performance < "u" ? performance.timing : void 0
    }, bt.now === void 0 && (ti = Date.now(), bt.timing && bt.timing.navigationStart && (ti = bt.timing.navigationStart), bt.now = () => Date.now() - ti), bn = 1e9, ei.bigint = function (l) {
      var e = ei(l);
      return typeof BigInt > "u" ? e[0] * bn + e[1] : BigInt(e[0] * bn) + BigInt(e[1]);
    }, Fa = 10, Wa = {}, qa = 0, Ka = xt, za = xt, $a = xt, Ha = xt, Ga = xt, Va = qe, Ja = xt, Ya = xt, Ps = {
      version: ea,
      versions: ta,
      arch: Js,
      platform: Ys,
      release: aa,
      _rawDebug: la,
      moduleLoadList: ua,
      binding: na,
      _linkedBinding: Ip,
      _events: Wa,
      _eventsCount: qa,
      _maxListeners: Fa,
      on: xt,
      addListener: Ka,
      once: za,
      off: $a,
      removeListener: Ha,
      removeAllListeners: Ga,
      emit: Va,
      prependListener: Ja,
      prependOnceListener: Ya,
      listeners: Bp,
      domain: ca,
      _exiting: ha,
      config: fa,
      dlopen: Pp,
      uptime: Mp,
      _getActiveRequests: Tp,
      _getActiveHandles: Op,
      reallyExit: pa,
      _kill: da,
      cpuUsage: Vr,
      resourceUsage: ya,
      memoryUsage: ga,
      kill: ba,
      exit: ma,
      openStdin: wa,
      allowedNodeEnvironmentFlags: va,
      assert: Rp,
      features: _a,
      _fatalExceptions: Ea,
      setUncaughtExceptionCaptureCallback: Sa,
      hasUncaughtExceptionCaptureCallback: Cp,
      emitWarning: ra,
      nextTick: kp,
      _tickCallback: Aa,
      _debugProcess: xa,
      _debugEnd: ka,
      _startProfilerIdleNotifier: Ia,
      _stopProfilerIdleNotifier: Pa,
      stdout: Ta,
      stdin: Ra,
      stderr: Oa,
      abort: Ca,
      umask: ia,
      chdir: sa,
      cwd: oa,
      env: Qs,
      title: Vs,
      argv: Xs,
      execArgv: Zs,
      pid: Ma,
      ppid: Ba,
      execPath: Na,
      debugPort: ja,
      hrtime: ei,
      argv0: Ua,
      _preload_modules: La,
      setSourceMapsEnabled: Da
    };
  });

function Np() {
  if (es) return mn;
  es = !0;
  var l = Ps;
  function e(o) {
    if (typeof o != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(o));
  }
  function t(o, i) {
    for (var n = "", a = 0, u = -1, h = 0, p, g = 0; g <= o.length; ++g) {
      if (g < o.length) p = o.charCodeAt(g);else {
        if (p === 47) break;
        p = 47;
      }
      if (p === 47) {
        if (!(u === g - 1 || h === 1)) if (u !== g - 1 && h === 2) {
          if (n.length < 2 || a !== 2 || n.charCodeAt(n.length - 1) !== 46 || n.charCodeAt(n.length - 2) !== 46) {
            if (n.length > 2) {
              var m = n.lastIndexOf("/");
              if (m !== n.length - 1) {
                m === -1 ? (n = "", a = 0) : (n = n.slice(0, m), a = n.length - 1 - n.lastIndexOf("/")), u = g, h = 0;
                continue;
              }
            } else if (n.length === 2 || n.length === 1) {
              n = "", a = 0, u = g, h = 0;
              continue;
            }
          }
          i && (n.length > 0 ? n += "/.." : n = "..", a = 2);
        } else n.length > 0 ? n += "/" + o.slice(u + 1, g) : n = o.slice(u + 1, g), a = g - u - 1;
        u = g, h = 0;
      } else p === 46 && h !== -1 ? ++h : h = -1;
    }
    return n;
  }
  function r(o, i) {
    var n = i.dir || i.root,
      a = i.base || (i.name || "") + (i.ext || "");
    return n ? n === i.root ? n + a : n + o + a : a;
  }
  var s = {
    resolve: function () {
      for (var o = "", i = !1, n, a = arguments.length - 1; a >= -1 && !i; a--) {
        var u;
        a >= 0 ? u = arguments[a] : (n === void 0 && (n = l.cwd()), u = n), e(u), u.length !== 0 && (o = u + "/" + o, i = u.charCodeAt(0) === 47);
      }
      return o = t(o, !i), i ? o.length > 0 ? "/" + o : "/" : o.length > 0 ? o : ".";
    },
    normalize: function (o) {
      if (e(o), o.length === 0) return ".";
      var i = o.charCodeAt(0) === 47,
        n = o.charCodeAt(o.length - 1) === 47;
      return o = t(o, !i), o.length === 0 && !i && (o = "."), o.length > 0 && n && (o += "/"), i ? "/" + o : o;
    },
    isAbsolute: function (o) {
      return e(o), o.length > 0 && o.charCodeAt(0) === 47;
    },
    join: function () {
      if (arguments.length === 0) return ".";
      for (var o, i = 0; i < arguments.length; ++i) {
        var n = arguments[i];
        e(n), n.length > 0 && (o === void 0 ? o = n : o += "/" + n);
      }
      return o === void 0 ? "." : s.normalize(o);
    },
    relative: function (o, i) {
      if (e(o), e(i), o === i || (o = s.resolve(o), i = s.resolve(i), o === i)) return "";
      for (var n = 1; n < o.length && o.charCodeAt(n) === 47; ++n);
      for (var a = o.length, u = a - n, h = 1; h < i.length && i.charCodeAt(h) === 47; ++h);
      for (var p = i.length, g = p - h, m = u < g ? u : g, d = -1, w = 0; w <= m; ++w) {
        if (w === m) {
          if (g > m) {
            if (i.charCodeAt(h + w) === 47) return i.slice(h + w + 1);
            if (w === 0) return i.slice(h + w);
          } else u > m && (o.charCodeAt(n + w) === 47 ? d = w : w === 0 && (d = 0));
          break;
        }
        var _ = o.charCodeAt(n + w),
          A = i.charCodeAt(h + w);
        if (_ !== A) break;
        _ === 47 && (d = w);
      }
      var v = "";
      for (w = n + d + 1; w <= a; ++w) (w === a || o.charCodeAt(w) === 47) && (v.length === 0 ? v += ".." : v += "/..");
      return v.length > 0 ? v + i.slice(h + d) : (h += d, i.charCodeAt(h) === 47 && ++h, i.slice(h));
    },
    _makeLong: function (o) {
      return o;
    },
    dirname: function (o) {
      if (e(o), o.length === 0) return ".";
      for (var i = o.charCodeAt(0), n = i === 47, a = -1, u = !0, h = o.length - 1; h >= 1; --h) if (i = o.charCodeAt(h), i === 47) {
        if (!u) {
          a = h;
          break;
        }
      } else u = !1;
      return a === -1 ? n ? "/" : "." : n && a === 1 ? "//" : o.slice(0, a);
    },
    basename: function (o, i) {
      if (i !== void 0 && typeof i != "string") throw new TypeError('"ext" argument must be a string');
      e(o);
      var n = 0,
        a = -1,
        u = !0,
        h;
      if (i !== void 0 && i.length > 0 && i.length <= o.length) {
        if (i.length === o.length && i === o) return "";
        var p = i.length - 1,
          g = -1;
        for (h = o.length - 1; h >= 0; --h) {
          var m = o.charCodeAt(h);
          if (m === 47) {
            if (!u) {
              n = h + 1;
              break;
            }
          } else g === -1 && (u = !1, g = h + 1), p >= 0 && (m === i.charCodeAt(p) ? --p === -1 && (a = h) : (p = -1, a = g));
        }
        return n === a ? a = g : a === -1 && (a = o.length), o.slice(n, a);
      } else {
        for (h = o.length - 1; h >= 0; --h) if (o.charCodeAt(h) === 47) {
          if (!u) {
            n = h + 1;
            break;
          }
        } else a === -1 && (u = !1, a = h + 1);
        return a === -1 ? "" : o.slice(n, a);
      }
    },
    extname: function (o) {
      e(o);
      for (var i = -1, n = 0, a = -1, u = !0, h = 0, p = o.length - 1; p >= 0; --p) {
        var g = o.charCodeAt(p);
        if (g === 47) {
          if (!u) {
            n = p + 1;
            break;
          }
          continue;
        }
        a === -1 && (u = !1, a = p + 1), g === 46 ? i === -1 ? i = p : h !== 1 && (h = 1) : i !== -1 && (h = -1);
      }
      return i === -1 || a === -1 || h === 0 || h === 1 && i === a - 1 && i === n + 1 ? "" : o.slice(i, a);
    },
    format: function (o) {
      if (o === null || typeof o != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof o);
      return r("/", o);
    },
    parse: function (o) {
      e(o);
      var i = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (o.length === 0) return i;
      var n = o.charCodeAt(0),
        a = n === 47,
        u;
      a ? (i.root = "/", u = 1) : u = 0;
      for (var h = -1, p = 0, g = -1, m = !0, d = o.length - 1, w = 0; d >= u; --d) {
        if (n = o.charCodeAt(d), n === 47) {
          if (!m) {
            p = d + 1;
            break;
          }
          continue;
        }
        g === -1 && (m = !1, g = d + 1), n === 46 ? h === -1 ? h = d : w !== 1 && (w = 1) : h !== -1 && (w = -1);
      }
      return h === -1 || g === -1 || w === 0 || w === 1 && h === g - 1 && h === p + 1 ? g !== -1 && (p === 0 && a ? i.base = i.name = o.slice(1, g) : i.base = i.name = o.slice(p, g)) : (p === 0 && a ? (i.name = o.slice(1, h), i.base = o.slice(1, g)) : (i.name = o.slice(p, h), i.base = o.slice(p, g)), i.ext = o.slice(h, g)), p > 0 ? i.dir = o.slice(0, p - 1) : a && (i.dir = "/"), i;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
  return s.posix = s, mn = s, mn;
}

var mn,
  es,
  ts,
  jp = Ve(() => {
    he(), pe(), fe(), ju(), mn = {}, es = !1, ts = Np();
  }),
  Uu = {};

lr(Uu, {
  URL: () => Gu,
  Url: () => qu,
  default: () => Ke,
  fileURLToPath: () => Du,
  format: () => Ku,
  parse: () => Hu,
  pathToFileURL: () => Fu,
  resolve: () => zu,
  resolveObject: () => $u
});

function Up() {
  if (rs) return wn;
  rs = !0;
  var l = typeof Map == "function" && Map.prototype,
    e = Object.getOwnPropertyDescriptor && l ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null,
    t = l && e && typeof e.get == "function" ? e.get : null,
    r = l && Map.prototype.forEach,
    s = typeof Set == "function" && Set.prototype,
    o = Object.getOwnPropertyDescriptor && s ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null,
    i = s && o && typeof o.get == "function" ? o.get : null,
    n = s && Set.prototype.forEach,
    a = typeof WeakMap == "function" && WeakMap.prototype,
    u = a ? WeakMap.prototype.has : null,
    h = typeof WeakSet == "function" && WeakSet.prototype,
    p = h ? WeakSet.prototype.has : null,
    g = typeof WeakRef == "function" && WeakRef.prototype,
    m = g ? WeakRef.prototype.deref : null,
    d = Boolean.prototype.valueOf,
    w = Object.prototype.toString,
    _ = Function.prototype.toString,
    A = String.prototype.match,
    v = String.prototype.slice,
    S = String.prototype.replace,
    k = String.prototype.toUpperCase,
    E = String.prototype.toLowerCase,
    I = RegExp.prototype.test,
    x = Array.prototype.concat,
    T = Array.prototype.join,
    j = Array.prototype.slice,
    N = Math.floor,
    q = typeof BigInt == "function" ? BigInt.prototype.valueOf : null,
    R = Object.getOwnPropertySymbols,
    H = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null,
    K = typeof Symbol == "function" && typeof Symbol.iterator == "object",
    W = typeof Symbol == "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === K || !0) ? Symbol.toStringTag : null,
    ue = Object.prototype.propertyIsEnumerable,
    te = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function (C) {
      return C.__proto__;
    } : null);
  function J(C, Z) {
    if (C === 1 / 0 || C === -1 / 0 || C !== C || C && C > -1e3 && C < 1e3 || I.call(/e/, Z)) return Z;
    var Ae = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
    if (typeof C == "number") {
      var Se = C < 0 ? -N(-C) : N(C);
      if (Se !== C) {
        var Ie = String(Se),
          ke = v.call(Z, Ie.length + 1);
        return S.call(Ie, Ae, "$&_") + "." + S.call(S.call(ke, /([0-9]{3})/g, "$&_"), /_$/, "");
      }
    }
    return S.call(Z, Ae, "$&_");
  }
  var oe = Wu,
    z = oe.custom,
    X = Q(z) ? z : null;
  wn = function C(Z, Ae, Se, Ie) {
    var ke = Ae || {};
    if (ae(ke, "quoteStyle") && ke.quoteStyle !== "single" && ke.quoteStyle !== "double") throw new TypeError('option "quoteStyle" must be "single" or "double"');
    if (ae(ke, "maxStringLength") && (typeof ke.maxStringLength == "number" ? ke.maxStringLength < 0 && ke.maxStringLength !== 1 / 0 : ke.maxStringLength !== null)) throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
    var tt = ae(ke, "customInspect") ? ke.customInspect : !0;
    if (typeof tt != "boolean" && tt !== "symbol") throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
    if (ae(ke, "indent") && ke.indent !== null && ke.indent !== "	" && !(parseInt(ke.indent, 10) === ke.indent && ke.indent > 0)) throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
    if (ae(ke, "numericSeparator") && typeof ke.numericSeparator != "boolean") throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
    var rt = ke.numericSeparator;
    if (typeof Z > "u") return "undefined";
    if (Z === null) return "null";
    if (typeof Z == "boolean") return Z ? "true" : "false";
    if (typeof Z == "string") return le(Z, ke);
    if (typeof Z == "number") {
      if (Z === 0) return 1 / 0 / Z > 0 ? "0" : "-0";
      var Fe = String(Z);
      return rt ? J(Z, Fe) : Fe;
    }
    if (typeof Z == "bigint") {
      var nt = String(Z) + "n";
      return rt ? J(Z, nt) : nt;
    }
    var zt = typeof ke.depth > "u" ? 5 : ke.depth;
    if (typeof Se > "u" && (Se = 0), Se >= zt && zt > 0 && typeof Z == "object") return me(Z) ? "[Array]" : "[Object]";
    var it = P(ke, Se);
    if (typeof Ie > "u") Ie = [];else if (ne(Ie, Z) >= 0) return "[Circular]";
    function Je(ot, St, Bt) {
      if (St && (Ie = j.call(Ie), Ie.push(St)), Bt) {
        var st = {
          depth: ke.depth
        };
        return ae(ke, "quoteStyle") && (st.quoteStyle = ke.quoteStyle), C(ot, st, Se + 1, Ie);
      }
      return C(ot, ke, Se + 1, Ie);
    }
    if (typeof Z == "function" && !_e(Z)) {
      var Kr = $(Z),
        $t = F(Z, Je);
      return "[Function" + (Kr ? ": " + Kr : " (anonymous)") + "]" + ($t.length > 0 ? " { " + T.call($t, ", ") + " }" : "");
    }
    if (Q(Z)) {
      var fr = K ? S.call(String(Z), /^(Symbol\(.*\))_[^)]*$/, "$1") : H.call(Z);
      return typeof Z == "object" && !K ? b(fr) : fr;
    }
    if (ve(Z)) {
      for (var M = "<" + E.call(String(Z.nodeName)), D = Z.attributes || [], Ee = 0; Ee < D.length; Ee++) M += " " + D[Ee].name + "=" + B(re(D[Ee].value), "double", ke);
      return M += ">", Z.childNodes && Z.childNodes.length && (M += "..."), M += "</" + E.call(String(Z.nodeName)) + ">", M;
    }
    if (me(Z)) {
      if (Z.length === 0) return "[]";
      var xe = F(Z, Je);
      return it && !y(xe) ? "[" + O(xe, it) + "]" : "[ " + T.call(xe, ", ") + " ]";
    }
    if (Y(Z)) {
      var Pe = F(Z, Je);
      return !("cause" in Error.prototype) && "cause" in Z && !ue.call(Z, "cause") ? "{ [" + String(Z) + "] " + T.call(x.call("[cause]: " + Je(Z.cause), Pe), ", ") + " }" : Pe.length === 0 ? "[" + String(Z) + "]" : "{ [" + String(Z) + "] " + T.call(Pe, ", ") + " }";
    }
    if (typeof Z == "object" && tt) {
      if (X && typeof Z[X] == "function" && oe) return oe(Z, {
        depth: zt - Se
      });
      if (tt !== "symbol" && typeof Z.inspect == "function") return Z.inspect();
    }
    if (de(Z)) {
      var Ue = [];
      return r && r.call(Z, function (ot, St) {
        Ue.push(Je(St, Z, !0) + " => " + Je(ot, Z));
      }), c("Map", t.call(Z), Ue, it);
    }
    if (G(Z)) {
      var ze = [];
      return n && n.call(Z, function (ot) {
        ze.push(Je(ot, Z));
      }), c("Set", i.call(Z), ze, it);
    }
    if (ye(Z)) return f("WeakMap");
    if (ce(Z)) return f("WeakSet");
    if (we(Z)) return f("WeakRef");
    if (se(Z)) return b(Je(Number(Z)));
    if (ee(Z)) return b(Je(q.call(Z)));
    if (V(Z)) return b(d.call(Z));
    if (L(Z)) return b(Je(String(Z)));
    if (typeof window < "u" && Z === window) return "{ [object Window] }";
    if (typeof globalThis < "u" && Z === globalThis || typeof vn < "u" && Z === vn) return "{ [object globalThis] }";
    if (!ie(Z) && !_e(Z)) {
      var Xe = F(Z, Je),
        pr = te ? te(Z) === Object.prototype : Z instanceof Object || Z.constructor === Object,
        dr = Z instanceof Object ? "" : "null prototype",
        yr = !pr && W && Object(Z) === Z && W in Z ? v.call(U(Z), 8, -1) : dr ? "Object" : "",
        zr = pr || typeof Z.constructor != "function" ? "" : Z.constructor.name ? Z.constructor.name + " " : "",
        Mt = zr + (yr || dr ? "[" + T.call(x.call([], yr || [], dr || []), ": ") + "] " : "");
      return Xe.length === 0 ? Mt + "{}" : it ? Mt + "{" + O(Xe, it) + "}" : Mt + "{ " + T.call(Xe, ", ") + " }";
    }
    return String(Z);
  };
  function B(C, Z, Ae) {
    var Se = (Ae.quoteStyle || Z) === "double" ? '"' : "'";
    return Se + C + Se;
  }
  function re(C) {
    return S.call(String(C), /"/g, "&quot;");
  }
  function me(C) {
    return U(C) === "[object Array]" && (!W || !(typeof C == "object" && W in C));
  }
  function ie(C) {
    return U(C) === "[object Date]" && (!W || !(typeof C == "object" && W in C));
  }
  function _e(C) {
    return U(C) === "[object RegExp]" && (!W || !(typeof C == "object" && W in C));
  }
  function Y(C) {
    return U(C) === "[object Error]" && (!W || !(typeof C == "object" && W in C));
  }
  function L(C) {
    return U(C) === "[object String]" && (!W || !(typeof C == "object" && W in C));
  }
  function se(C) {
    return U(C) === "[object Number]" && (!W || !(typeof C == "object" && W in C));
  }
  function V(C) {
    return U(C) === "[object Boolean]" && (!W || !(typeof C == "object" && W in C));
  }
  function Q(C) {
    if (K) return C && typeof C == "object" && C instanceof Symbol;
    if (typeof C == "symbol") return !0;
    if (!C || typeof C != "object" || !H) return !1;
    try {
      return H.call(C), !0;
    } catch {}
    return !1;
  }
  function ee(C) {
    if (!C || typeof C != "object" || !q) return !1;
    try {
      return q.call(C), !0;
    } catch {}
    return !1;
  }
  var ge = Object.prototype.hasOwnProperty || function (C) {
    return C in (this || vn);
  };
  function ae(C, Z) {
    return ge.call(C, Z);
  }
  function U(C) {
    return w.call(C);
  }
  function $(C) {
    if (C.name) return C.name;
    var Z = A.call(_.call(C), /^function\s*([\w$]+)/);
    return Z ? Z[1] : null;
  }
  function ne(C, Z) {
    if (C.indexOf) return C.indexOf(Z);
    for (var Ae = 0, Se = C.length; Ae < Se; Ae++) if (C[Ae] === Z) return Ae;
    return -1;
  }
  function de(C) {
    if (!t || !C || typeof C != "object") return !1;
    try {
      t.call(C);
      try {
        i.call(C);
      } catch {
        return !0;
      }
      return C instanceof Map;
    } catch {}
    return !1;
  }
  function ye(C) {
    if (!u || !C || typeof C != "object") return !1;
    try {
      u.call(C, u);
      try {
        p.call(C, p);
      } catch {
        return !0;
      }
      return C instanceof WeakMap;
    } catch {}
    return !1;
  }
  function we(C) {
    if (!m || !C || typeof C != "object") return !1;
    try {
      return m.call(C), !0;
    } catch {}
    return !1;
  }
  function G(C) {
    if (!i || !C || typeof C != "object") return !1;
    try {
      i.call(C);
      try {
        t.call(C);
      } catch {
        return !0;
      }
      return C instanceof Set;
    } catch {}
    return !1;
  }
  function ce(C) {
    if (!p || !C || typeof C != "object") return !1;
    try {
      p.call(C, p);
      try {
        u.call(C, u);
      } catch {
        return !0;
      }
      return C instanceof WeakSet;
    } catch {}
    return !1;
  }
  function ve(C) {
    return !C || typeof C != "object" ? !1 : typeof HTMLElement < "u" && C instanceof HTMLElement ? !0 : typeof C.nodeName == "string" && typeof C.getAttribute == "function";
  }
  function le(C, Z) {
    if (C.length > Z.maxStringLength) {
      var Ae = C.length - Z.maxStringLength,
        Se = "... " + Ae + " more character" + (Ae > 1 ? "s" : "");
      return le(v.call(C, 0, Z.maxStringLength), Z) + Se;
    }
    var Ie = S.call(S.call(C, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, Te);
    return B(Ie, "single", Z);
  }
  function Te(C) {
    var Z = C.charCodeAt(0),
      Ae = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[Z];
    return Ae ? "\\" + Ae : "\\x" + (Z < 16 ? "0" : "") + k.call(Z.toString(16));
  }
  function b(C) {
    return "Object(" + C + ")";
  }
  function f(C) {
    return C + " { ? }";
  }
  function c(C, Z, Ae, Se) {
    var Ie = Se ? O(Ae, Se) : T.call(Ae, ", ");
    return C + " (" + Z + ") {" + Ie + "}";
  }
  function y(C) {
    for (var Z = 0; Z < C.length; Z++) if (ne(C[Z], `
`) >= 0) return !1;
    return !0;
  }
  function P(C, Z) {
    var Ae;
    if (C.indent === "	") Ae = "	";else if (typeof C.indent == "number" && C.indent > 0) Ae = T.call(Array(C.indent + 1), " ");else return null;
    return {
      base: Ae,
      prev: T.call(Array(Z + 1), Ae)
    };
  }
  function O(C, Z) {
    if (C.length === 0) return "";
    var Ae = `
` + Z.prev + Z.base;
    return Ae + T.call(C, "," + Ae) + `
` + Z.prev;
  }
  function F(C, Z) {
    var Ae = me(C),
      Se = [];
    if (Ae) {
      Se.length = C.length;
      for (var Ie = 0; Ie < C.length; Ie++) Se[Ie] = ae(C, Ie) ? Z(C[Ie], C) : "";
    }
    var ke = typeof R == "function" ? R(C) : [],
      tt;
    if (K) {
      tt = {};
      for (var rt = 0; rt < ke.length; rt++) tt["$" + ke[rt]] = ke[rt];
    }
    for (var Fe in C) ae(C, Fe) && (Ae && String(Number(Fe)) === Fe && Fe < C.length || K && tt["$" + Fe] instanceof Symbol || (I.call(/[^\w$]/, Fe) ? Se.push(Z(Fe, C) + ": " + Z(C[Fe], C)) : Se.push(Fe + ": " + Z(C[Fe], C))));
    if (typeof R == "function") for (var nt = 0; nt < ke.length; nt++) ue.call(C, ke[nt]) && Se.push("[" + Z(ke[nt]) + "]: " + Z(C[ke[nt]], C));
    return Se;
  }
  return wn;
}

function Lp() {
  if (ns) return _n;
  ns = !0;
  var l = hr(),
    e = Sp(),
    t = Up(),
    r = qr(),
    s = l("%WeakMap%", !0),
    o = l("%Map%", !0),
    i = e("WeakMap.prototype.get", !0),
    n = e("WeakMap.prototype.set", !0),
    a = e("WeakMap.prototype.has", !0),
    u = e("Map.prototype.get", !0),
    h = e("Map.prototype.set", !0),
    p = e("Map.prototype.has", !0),
    g = function (_, A) {
      for (var v = _, S; (S = v.next) !== null; v = S) if (S.key === A) return v.next = S.next, S.next = _.next, _.next = S, S;
    },
    m = function (_, A) {
      var v = g(_, A);
      return v && v.value;
    },
    d = function (_, A, v) {
      var S = g(_, A);
      S ? S.value = v : _.next = {
        key: A,
        next: _.next,
        value: v
      };
    },
    w = function (_, A) {
      return !!g(_, A);
    };
  return _n = function () {
    var _,
      A,
      v,
      S = {
        assert: function (k) {
          if (!S.has(k)) throw new r("Side channel does not contain " + t(k));
        },
        get: function (k) {
          if (s && k && (typeof k == "object" || typeof k == "function")) {
            if (_) return i(_, k);
          } else if (o) {
            if (A) return u(A, k);
          } else if (v) return m(v, k);
        },
        has: function (k) {
          if (s && k && (typeof k == "object" || typeof k == "function")) {
            if (_) return a(_, k);
          } else if (o) {
            if (A) return p(A, k);
          } else if (v) return w(v, k);
          return !1;
        },
        set: function (k, E) {
          s && k && (typeof k == "object" || typeof k == "function") ? (_ || (_ = new s()), n(_, k, E)) : o ? (A || (A = new o()), h(A, k, E)) : (v || (v = {
            key: {},
            next: null
          }), d(v, k, E));
        }
      };
    return S;
  }, _n;
}

function Ts() {
  if (is) return En;
  is = !0;
  var l = String.prototype.replace,
    e = /%20/g,
    t = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
  return En = {
    default: t.RFC3986,
    formatters: {
      RFC1738: function (r) {
        return l.call(r, e, "+");
      },
      RFC3986: function (r) {
        return String(r);
      }
    },
    RFC1738: t.RFC1738,
    RFC3986: t.RFC3986
  }, En;
}

function Lu() {
  if (os) return Sn;
  os = !0;
  var l = Ts(),
    e = Object.prototype.hasOwnProperty,
    t = Array.isArray,
    r = function () {
      for (var _ = [], A = 0; A < 256; ++A) _.push("%" + ((A < 16 ? "0" : "") + A.toString(16)).toUpperCase());
      return _;
    }(),
    s = function (_) {
      for (; _.length > 1;) {
        var A = _.pop(),
          v = A.obj[A.prop];
        if (t(v)) {
          for (var S = [], k = 0; k < v.length; ++k) typeof v[k] < "u" && S.push(v[k]);
          A.obj[A.prop] = S;
        }
      }
    },
    o = function (_, A) {
      for (var v = A && A.plainObjects ? Object.create(null) : {}, S = 0; S < _.length; ++S) typeof _[S] < "u" && (v[S] = _[S]);
      return v;
    },
    i = function _(A, v, S) {
      if (!v) return A;
      if (typeof v != "object") {
        if (t(A)) A.push(v);else if (A && typeof A == "object") (S && (S.plainObjects || S.allowPrototypes) || !e.call(Object.prototype, v)) && (A[v] = !0);else return [A, v];
        return A;
      }
      if (!A || typeof A != "object") return [A].concat(v);
      var k = A;
      return t(A) && !t(v) && (k = o(A, S)), t(A) && t(v) ? (v.forEach(function (E, I) {
        if (e.call(A, I)) {
          var x = A[I];
          x && typeof x == "object" && E && typeof E == "object" ? A[I] = _(x, E, S) : A.push(E);
        } else A[I] = E;
      }), A) : Object.keys(v).reduce(function (E, I) {
        var x = v[I];
        return e.call(E, I) ? E[I] = _(E[I], x, S) : E[I] = x, E;
      }, k);
    },
    n = function (_, A) {
      return Object.keys(A).reduce(function (v, S) {
        return v[S] = A[S], v;
      }, _);
    },
    a = function (_, A, v) {
      var S = _.replace(/\+/g, " ");
      if (v === "iso-8859-1") return S.replace(/%[0-9a-f]{2}/gi, unescape);
      try {
        return decodeURIComponent(S);
      } catch {
        return S;
      }
    },
    u = 1024,
    h = function (_, A, v, S, k) {
      if (_.length === 0) return _;
      var E = _;
      if (typeof _ == "symbol" ? E = Symbol.prototype.toString.call(_) : typeof _ != "string" && (E = String(_)), v === "iso-8859-1") return escape(E).replace(/%u[0-9a-f]{4}/gi, function (R) {
        return "%26%23" + parseInt(R.slice(2), 16) + "%3B";
      });
      for (var I = "", x = 0; x < E.length; x += u) {
        for (var T = E.length >= u ? E.slice(x, x + u) : E, j = [], N = 0; N < T.length; ++N) {
          var q = T.charCodeAt(N);
          if (q === 45 || q === 46 || q === 95 || q === 126 || q >= 48 && q <= 57 || q >= 65 && q <= 90 || q >= 97 && q <= 122 || k === l.RFC1738 && (q === 40 || q === 41)) {
            j[j.length] = T.charAt(N);
            continue;
          }
          if (q < 128) {
            j[j.length] = r[q];
            continue;
          }
          if (q < 2048) {
            j[j.length] = r[192 | q >> 6] + r[128 | q & 63];
            continue;
          }
          if (q < 55296 || q >= 57344) {
            j[j.length] = r[224 | q >> 12] + r[128 | q >> 6 & 63] + r[128 | q & 63];
            continue;
          }
          N += 1, q = 65536 + ((q & 1023) << 10 | T.charCodeAt(N) & 1023), j[j.length] = r[240 | q >> 18] + r[128 | q >> 12 & 63] + r[128 | q >> 6 & 63] + r[128 | q & 63];
        }
        I += j.join("");
      }
      return I;
    },
    p = function (_) {
      for (var A = [{
          obj: {
            o: _
          },
          prop: "o"
        }], v = [], S = 0; S < A.length; ++S) for (var k = A[S], E = k.obj[k.prop], I = Object.keys(E), x = 0; x < I.length; ++x) {
        var T = I[x],
          j = E[T];
        typeof j == "object" && j !== null && v.indexOf(j) === -1 && (A.push({
          obj: E,
          prop: T
        }), v.push(j));
      }
      return s(A), _;
    },
    g = function (_) {
      return Object.prototype.toString.call(_) === "[object RegExp]";
    },
    m = function (_) {
      return !_ || typeof _ != "object" ? !1 : !!(_.constructor && _.constructor.isBuffer && _.constructor.isBuffer(_));
    },
    d = function (_, A) {
      return [].concat(_, A);
    },
    w = function (_, A) {
      if (t(_)) {
        for (var v = [], S = 0; S < _.length; S += 1) v.push(A(_[S]));
        return v;
      }
      return A(_);
    };
  return Sn = {
    arrayToObject: o,
    assign: n,
    combine: d,
    compact: p,
    decode: a,
    encode: h,
    isBuffer: m,
    isRegExp: g,
    maybeMap: w,
    merge: i
  }, Sn;
}

function Dp() {
  if (ss) return An;
  ss = !0;
  var l = Lp(),
    e = Lu(),
    t = Ts(),
    r = Object.prototype.hasOwnProperty,
    s = {
      brackets: function (w) {
        return w + "[]";
      },
      comma: "comma",
      indices: function (w, _) {
        return w + "[" + _ + "]";
      },
      repeat: function (w) {
        return w;
      }
    },
    o = Array.isArray,
    i = Array.prototype.push,
    n = function (w, _) {
      i.apply(w, o(_) ? _ : [_]);
    },
    a = Date.prototype.toISOString,
    u = t.default,
    h = {
      addQueryPrefix: !1,
      allowDots: !1,
      allowEmptyArrays: !1,
      arrayFormat: "indices",
      charset: "utf-8",
      charsetSentinel: !1,
      delimiter: "&",
      encode: !0,
      encodeDotInKeys: !1,
      encoder: e.encode,
      encodeValuesOnly: !1,
      format: u,
      formatter: t.formatters[u],
      indices: !1,
      serializeDate: function (w) {
        return a.call(w);
      },
      skipNulls: !1,
      strictNullHandling: !1
    },
    p = function (w) {
      return typeof w == "string" || typeof w == "number" || typeof w == "boolean" || typeof w == "symbol" || typeof w == "bigint";
    },
    g = {},
    m = function w(_, A, v, S, k, E, I, x, T, j, N, q, R, H, K, W, ue, te) {
      for (var J = _, oe = te, z = 0, X = !1; (oe = oe.get(g)) !== void 0 && !X;) {
        var B = oe.get(_);
        if (z += 1, typeof B < "u") {
          if (B === z) throw new RangeError("Cyclic object value");
          X = !0;
        }
        typeof oe.get(g) > "u" && (z = 0);
      }
      if (typeof j == "function" ? J = j(A, J) : J instanceof Date ? J = R(J) : v === "comma" && o(J) && (J = e.maybeMap(J, function (U) {
        return U instanceof Date ? R(U) : U;
      })), J === null) {
        if (E) return T && !W ? T(A, h.encoder, ue, "key", H) : A;
        J = "";
      }
      if (p(J) || e.isBuffer(J)) {
        if (T) {
          var re = W ? A : T(A, h.encoder, ue, "key", H);
          return [K(re) + "=" + K(T(J, h.encoder, ue, "value", H))];
        }
        return [K(A) + "=" + K(String(J))];
      }
      var me = [];
      if (typeof J > "u") return me;
      var ie;
      if (v === "comma" && o(J)) W && T && (J = e.maybeMap(J, T)), ie = [{
        value: J.length > 0 ? J.join(",") || null : void 0
      }];else if (o(j)) ie = j;else {
        var _e = Object.keys(J);
        ie = N ? _e.sort(N) : _e;
      }
      var Y = x ? A.replace(/\./g, "%2E") : A,
        L = S && o(J) && J.length === 1 ? Y + "[]" : Y;
      if (k && o(J) && J.length === 0) return L + "[]";
      for (var se = 0; se < ie.length; ++se) {
        var V = ie[se],
          Q = typeof V == "object" && typeof V.value < "u" ? V.value : J[V];
        if (!(I && Q === null)) {
          var ee = q && x ? V.replace(/\./g, "%2E") : V,
            ge = o(J) ? typeof v == "function" ? v(L, ee) : L : L + (q ? "." + ee : "[" + ee + "]");
          te.set(_, z);
          var ae = l();
          ae.set(g, te), n(me, w(Q, ge, v, S, k, E, I, x, v === "comma" && W && o(J) ? null : T, j, N, q, R, H, K, W, ue, ae));
        }
      }
      return me;
    },
    d = function (w) {
      if (!w) return h;
      if (typeof w.allowEmptyArrays < "u" && typeof w.allowEmptyArrays != "boolean") throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      if (typeof w.encodeDotInKeys < "u" && typeof w.encodeDotInKeys != "boolean") throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
      if (w.encoder !== null && typeof w.encoder < "u" && typeof w.encoder != "function") throw new TypeError("Encoder has to be a function.");
      var _ = w.charset || h.charset;
      if (typeof w.charset < "u" && w.charset !== "utf-8" && w.charset !== "iso-8859-1") throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      var A = t.default;
      if (typeof w.format < "u") {
        if (!r.call(t.formatters, w.format)) throw new TypeError("Unknown format option provided.");
        A = w.format;
      }
      var v = t.formatters[A],
        S = h.filter;
      (typeof w.filter == "function" || o(w.filter)) && (S = w.filter);
      var k;
      if (w.arrayFormat in s ? k = w.arrayFormat : "indices" in w ? k = w.indices ? "indices" : "repeat" : k = h.arrayFormat, "commaRoundTrip" in w && typeof w.commaRoundTrip != "boolean") throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      var E = typeof w.allowDots > "u" ? w.encodeDotInKeys === !0 ? !0 : h.allowDots : !!w.allowDots;
      return {
        addQueryPrefix: typeof w.addQueryPrefix == "boolean" ? w.addQueryPrefix : h.addQueryPrefix,
        allowDots: E,
        allowEmptyArrays: typeof w.allowEmptyArrays == "boolean" ? !!w.allowEmptyArrays : h.allowEmptyArrays,
        arrayFormat: k,
        charset: _,
        charsetSentinel: typeof w.charsetSentinel == "boolean" ? w.charsetSentinel : h.charsetSentinel,
        commaRoundTrip: w.commaRoundTrip,
        delimiter: typeof w.delimiter > "u" ? h.delimiter : w.delimiter,
        encode: typeof w.encode == "boolean" ? w.encode : h.encode,
        encodeDotInKeys: typeof w.encodeDotInKeys == "boolean" ? w.encodeDotInKeys : h.encodeDotInKeys,
        encoder: typeof w.encoder == "function" ? w.encoder : h.encoder,
        encodeValuesOnly: typeof w.encodeValuesOnly == "boolean" ? w.encodeValuesOnly : h.encodeValuesOnly,
        filter: S,
        format: A,
        formatter: v,
        serializeDate: typeof w.serializeDate == "function" ? w.serializeDate : h.serializeDate,
        skipNulls: typeof w.skipNulls == "boolean" ? w.skipNulls : h.skipNulls,
        sort: typeof w.sort == "function" ? w.sort : null,
        strictNullHandling: typeof w.strictNullHandling == "boolean" ? w.strictNullHandling : h.strictNullHandling
      };
    };
  return An = function (w, _) {
    var A = w,
      v = d(_),
      S,
      k;
    typeof v.filter == "function" ? (k = v.filter, A = k("", A)) : o(v.filter) && (k = v.filter, S = k);
    var E = [];
    if (typeof A != "object" || A === null) return "";
    var I = s[v.arrayFormat],
      x = I === "comma" && v.commaRoundTrip;
    S || (S = Object.keys(A)), v.sort && S.sort(v.sort);
    for (var T = l(), j = 0; j < S.length; ++j) {
      var N = S[j];
      v.skipNulls && A[N] === null || n(E, m(A[N], N, I, x, v.allowEmptyArrays, v.strictNullHandling, v.skipNulls, v.encodeDotInKeys, v.encode ? v.encoder : null, v.filter, v.sort, v.allowDots, v.serializeDate, v.format, v.formatter, v.encodeValuesOnly, v.charset, T));
    }
    var q = E.join(v.delimiter),
      R = v.addQueryPrefix === !0 ? "?" : "";
    return v.charsetSentinel && (v.charset === "iso-8859-1" ? R += "utf8=%26%2310003%3B&" : R += "utf8=%E2%9C%93&"), q.length > 0 ? R + q : "";
  }, An;
}

function Fp() {
  if (as) return xn;
  as = !0;
  var l = Lu(),
    e = Object.prototype.hasOwnProperty,
    t = Array.isArray,
    r = {
      allowDots: !1,
      allowEmptyArrays: !1,
      allowPrototypes: !1,
      allowSparse: !1,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: !1,
      comma: !1,
      decodeDotInKeys: !1,
      decoder: l.decode,
      delimiter: "&",
      depth: 5,
      duplicates: "combine",
      ignoreQueryPrefix: !1,
      interpretNumericEntities: !1,
      parameterLimit: 1e3,
      parseArrays: !0,
      plainObjects: !1,
      strictDepth: !1,
      strictNullHandling: !1
    },
    s = function (g) {
      return g.replace(/&#(\d+);/g, function (m, d) {
        return String.fromCharCode(parseInt(d, 10));
      });
    },
    o = function (g, m) {
      return g && typeof g == "string" && m.comma && g.indexOf(",") > -1 ? g.split(",") : g;
    },
    i = "utf8=%26%2310003%3B",
    n = "utf8=%E2%9C%93",
    a = function (g, m) {
      var d = {
          __proto__: null
        },
        w = m.ignoreQueryPrefix ? g.replace(/^\?/, "") : g;
      w = w.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
      var _ = m.parameterLimit === 1 / 0 ? void 0 : m.parameterLimit,
        A = w.split(m.delimiter, _),
        v = -1,
        S,
        k = m.charset;
      if (m.charsetSentinel) for (S = 0; S < A.length; ++S) A[S].indexOf("utf8=") === 0 && (A[S] === n ? k = "utf-8" : A[S] === i && (k = "iso-8859-1"), v = S, S = A.length);
      for (S = 0; S < A.length; ++S) if (S !== v) {
        var E = A[S],
          I = E.indexOf("]="),
          x = I === -1 ? E.indexOf("=") : I + 1,
          T,
          j;
        x === -1 ? (T = m.decoder(E, r.decoder, k, "key"), j = m.strictNullHandling ? null : "") : (T = m.decoder(E.slice(0, x), r.decoder, k, "key"), j = l.maybeMap(o(E.slice(x + 1), m), function (q) {
          return m.decoder(q, r.decoder, k, "value");
        })), j && m.interpretNumericEntities && k === "iso-8859-1" && (j = s(j)), E.indexOf("[]=") > -1 && (j = t(j) ? [j] : j);
        var N = e.call(d, T);
        N && m.duplicates === "combine" ? d[T] = l.combine(d[T], j) : (!N || m.duplicates === "last") && (d[T] = j);
      }
      return d;
    },
    u = function (g, m, d, w) {
      for (var _ = w ? m : o(m, d), A = g.length - 1; A >= 0; --A) {
        var v,
          S = g[A];
        if (S === "[]" && d.parseArrays) v = d.allowEmptyArrays && (_ === "" || d.strictNullHandling && _ === null) ? [] : [].concat(_);else {
          v = d.plainObjects ? Object.create(null) : {};
          var k = S.charAt(0) === "[" && S.charAt(S.length - 1) === "]" ? S.slice(1, -1) : S,
            E = d.decodeDotInKeys ? k.replace(/%2E/g, ".") : k,
            I = parseInt(E, 10);
          !d.parseArrays && E === "" ? v = {
            0: _
          } : !isNaN(I) && S !== E && String(I) === E && I >= 0 && d.parseArrays && I <= d.arrayLimit ? (v = [], v[I] = _) : E !== "__proto__" && (v[E] = _);
        }
        _ = v;
      }
      return _;
    },
    h = function (g, m, d, w) {
      if (g) {
        var _ = d.allowDots ? g.replace(/\.([^.[]+)/g, "[$1]") : g,
          A = /(\[[^[\]]*])/,
          v = /(\[[^[\]]*])/g,
          S = d.depth > 0 && A.exec(_),
          k = S ? _.slice(0, S.index) : _,
          E = [];
        if (k) {
          if (!d.plainObjects && e.call(Object.prototype, k) && !d.allowPrototypes) return;
          E.push(k);
        }
        for (var I = 0; d.depth > 0 && (S = v.exec(_)) !== null && I < d.depth;) {
          if (I += 1, !d.plainObjects && e.call(Object.prototype, S[1].slice(1, -1)) && !d.allowPrototypes) return;
          E.push(S[1]);
        }
        if (S) {
          if (d.strictDepth === !0) throw new RangeError("Input depth exceeded depth option of " + d.depth + " and strictDepth is true");
          E.push("[" + _.slice(S.index) + "]");
        }
        return u(E, m, d, w);
      }
    },
    p = function (g) {
      if (!g) return r;
      if (typeof g.allowEmptyArrays < "u" && typeof g.allowEmptyArrays != "boolean") throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      if (typeof g.decodeDotInKeys < "u" && typeof g.decodeDotInKeys != "boolean") throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
      if (g.decoder !== null && typeof g.decoder < "u" && typeof g.decoder != "function") throw new TypeError("Decoder has to be a function.");
      if (typeof g.charset < "u" && g.charset !== "utf-8" && g.charset !== "iso-8859-1") throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      var m = typeof g.charset > "u" ? r.charset : g.charset,
        d = typeof g.duplicates > "u" ? r.duplicates : g.duplicates;
      if (d !== "combine" && d !== "first" && d !== "last") throw new TypeError("The duplicates option must be either combine, first, or last");
      var w = typeof g.allowDots > "u" ? g.decodeDotInKeys === !0 ? !0 : r.allowDots : !!g.allowDots;
      return {
        allowDots: w,
        allowEmptyArrays: typeof g.allowEmptyArrays == "boolean" ? !!g.allowEmptyArrays : r.allowEmptyArrays,
        allowPrototypes: typeof g.allowPrototypes == "boolean" ? g.allowPrototypes : r.allowPrototypes,
        allowSparse: typeof g.allowSparse == "boolean" ? g.allowSparse : r.allowSparse,
        arrayLimit: typeof g.arrayLimit == "number" ? g.arrayLimit : r.arrayLimit,
        charset: m,
        charsetSentinel: typeof g.charsetSentinel == "boolean" ? g.charsetSentinel : r.charsetSentinel,
        comma: typeof g.comma == "boolean" ? g.comma : r.comma,
        decodeDotInKeys: typeof g.decodeDotInKeys == "boolean" ? g.decodeDotInKeys : r.decodeDotInKeys,
        decoder: typeof g.decoder == "function" ? g.decoder : r.decoder,
        delimiter: typeof g.delimiter == "string" || l.isRegExp(g.delimiter) ? g.delimiter : r.delimiter,
        depth: typeof g.depth == "number" || g.depth === !1 ? +g.depth : r.depth,
        duplicates: d,
        ignoreQueryPrefix: g.ignoreQueryPrefix === !0,
        interpretNumericEntities: typeof g.interpretNumericEntities == "boolean" ? g.interpretNumericEntities : r.interpretNumericEntities,
        parameterLimit: typeof g.parameterLimit == "number" ? g.parameterLimit : r.parameterLimit,
        parseArrays: g.parseArrays !== !1,
        plainObjects: typeof g.plainObjects == "boolean" ? g.plainObjects : r.plainObjects,
        strictDepth: typeof g.strictDepth == "boolean" ? !!g.strictDepth : r.strictDepth,
        strictNullHandling: typeof g.strictNullHandling == "boolean" ? g.strictNullHandling : r.strictNullHandling
      };
    };
  return xn = function (g, m) {
    var d = p(m);
    if (g === "" || g === null || typeof g > "u") return d.plainObjects ? Object.create(null) : {};
    for (var w = typeof g == "string" ? a(g, d) : g, _ = d.plainObjects ? Object.create(null) : {}, A = Object.keys(w), v = 0; v < A.length; ++v) {
      var S = A[v],
        k = h(S, w[S], d, typeof g == "string");
      _ = l.merge(_, k, d);
    }
    return d.allowSparse === !0 ? _ : l.compact(_);
  }, xn;
}

function Wp() {
  if (ls) return kn;
  ls = !0;
  var l = Dp(),
    e = Fp(),
    t = Ts();
  return kn = {
    formats: t,
    parse: e,
    stringify: l
  }, kn;
}

function qp() {
  if (us) return Pt;
  us = !0;
  var l = It;
  function e() {
    this.protocol = null, this.slashes = null, this.auth = null, this.host = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.query = null, this.pathname = null, this.path = null, this.href = null;
  }
  var t = /^([a-z0-9.+-]+:)/i,
    r = /:[0-9]*$/,
    s = /^(\/\/?(?!\/)[^?\s]*)(\?[^\s]*)?$/,
    o = ["<", ">", '"', "`", " ", "\r", `
`, "	"],
    i = ["{", "}", "|", "\\", "^", "`"].concat(o),
    n = ["'"].concat(i),
    a = ["%", "/", "?", ";", "#"].concat(n),
    u = ["/", "?", "#"],
    h = 255,
    p = /^[+a-z0-9A-Z_-]{0,63}$/,
    g = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
    m = {
      javascript: !0,
      "javascript:": !0
    },
    d = {
      javascript: !0,
      "javascript:": !0
    },
    w = {
      http: !0,
      https: !0,
      ftp: !0,
      gopher: !0,
      file: !0,
      "http:": !0,
      "https:": !0,
      "ftp:": !0,
      "gopher:": !0,
      "file:": !0
    },
    _ = Wp();
  function A(E, I, x) {
    if (E && typeof E == "object" && E instanceof e) return E;
    var T = new e();
    return T.parse(E, I, x), T;
  }
  e.prototype.parse = function (E, I, x) {
    if (typeof E != "string") throw new TypeError("Parameter 'url' must be a string, not " + typeof E);
    var T = E.indexOf("?"),
      j = T !== -1 && T < E.indexOf("#") ? "?" : "#",
      N = E.split(j),
      q = /\\/g;
    N[0] = N[0].replace(q, "/"), E = N.join(j);
    var R = E;
    if (R = R.trim(), !x && E.split("#").length === 1) {
      var H = s.exec(R);
      if (H) return this.path = R, this.href = R, this.pathname = H[1], H[2] ? (this.search = H[2], I ? this.query = _.parse(this.search.substr(1)) : this.query = this.search.substr(1)) : I && (this.search = "", this.query = {}), this;
    }
    var K = t.exec(R);
    if (K) {
      K = K[0];
      var W = K.toLowerCase();
      this.protocol = W, R = R.substr(K.length);
    }
    if (x || K || R.match(/^\/\/[^@/]+@[^@/]+/)) {
      var ue = R.substr(0, 2) === "//";
      ue && !(K && d[K]) && (R = R.substr(2), this.slashes = !0);
    }
    if (!d[K] && (ue || K && !w[K])) {
      for (var te = -1, J = 0; J < u.length; J++) {
        var oe = R.indexOf(u[J]);
        oe !== -1 && (te === -1 || oe < te) && (te = oe);
      }
      var z, X;
      te === -1 ? X = R.lastIndexOf("@") : X = R.lastIndexOf("@", te), X !== -1 && (z = R.slice(0, X), R = R.slice(X + 1), this.auth = decodeURIComponent(z)), te = -1;
      for (var J = 0; J < a.length; J++) {
        var oe = R.indexOf(a[J]);
        oe !== -1 && (te === -1 || oe < te) && (te = oe);
      }
      te === -1 && (te = R.length), this.host = R.slice(0, te), R = R.slice(te), this.parseHost(), this.hostname = this.hostname || "";
      var B = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!B) for (var re = this.hostname.split(/\./), J = 0, me = re.length; J < me; J++) {
        var ie = re[J];
        if (ie && !ie.match(p)) {
          for (var _e = "", Y = 0, L = ie.length; Y < L; Y++) ie.charCodeAt(Y) > 127 ? _e += "x" : _e += ie[Y];
          if (!_e.match(p)) {
            var se = re.slice(0, J),
              V = re.slice(J + 1),
              Q = ie.match(g);
            Q && (se.push(Q[1]), V.unshift(Q[2])), V.length && (R = "/" + V.join(".") + R), this.hostname = se.join(".");
            break;
          }
        }
      }
      this.hostname.length > h ? this.hostname = "" : this.hostname = this.hostname.toLowerCase(), B || (this.hostname = l.toASCII(this.hostname));
      var ee = this.port ? ":" + this.port : "",
        ge = this.hostname || "";
      this.host = ge + ee, this.href += this.host, B && (this.hostname = this.hostname.substr(1, this.hostname.length - 2), R[0] !== "/" && (R = "/" + R));
    }
    if (!m[W]) for (var J = 0, me = n.length; J < me; J++) {
      var ae = n[J];
      if (R.indexOf(ae) !== -1) {
        var U = encodeURIComponent(ae);
        U === ae && (U = escape(ae)), R = R.split(ae).join(U);
      }
    }
    var $ = R.indexOf("#");
    $ !== -1 && (this.hash = R.substr($), R = R.slice(0, $));
    var ne = R.indexOf("?");
    if (ne !== -1 ? (this.search = R.substr(ne), this.query = R.substr(ne + 1), I && (this.query = _.parse(this.query)), R = R.slice(0, ne)) : I && (this.search = "", this.query = {}), R && (this.pathname = R), w[W] && this.hostname && !this.pathname && (this.pathname = "/"), this.pathname || this.search) {
      var ee = this.pathname || "",
        de = this.search || "";
      this.path = ee + de;
    }
    return this.href = this.format(), this;
  };
  function v(E) {
    return typeof E == "string" && (E = A(E)), E instanceof e ? E.format() : e.prototype.format.call(E);
  }
  e.prototype.format = function () {
    var E = this.auth || "";
    E && (E = encodeURIComponent(E), E = E.replace(/%3A/i, ":"), E += "@");
    var I = this.protocol || "",
      x = this.pathname || "",
      T = this.hash || "",
      j = !1,
      N = "";
    this.host ? j = E + this.host : this.hostname && (j = E + (this.hostname.indexOf(":") === -1 ? this.hostname : "[" + this.hostname + "]"), this.port && (j += ":" + this.port)), this.query && typeof this.query == "object" && Object.keys(this.query).length && (N = _.stringify(this.query, {
      arrayFormat: "repeat",
      addQueryPrefix: !1
    }));
    var q = this.search || N && "?" + N || "";
    return I && I.substr(-1) !== ":" && (I += ":"), this.slashes || (!I || w[I]) && j !== !1 ? (j = "//" + (j || ""), x && x.charAt(0) !== "/" && (x = "/" + x)) : j || (j = ""), T && T.charAt(0) !== "#" && (T = "#" + T), q && q.charAt(0) !== "?" && (q = "?" + q), x = x.replace(/[?#]/g, function (R) {
      return encodeURIComponent(R);
    }), q = q.replace("#", "%23"), I + j + x + q + T;
  };
  function S(E, I) {
    return A(E, !1, !0).resolve(I);
  }
  e.prototype.resolve = function (E) {
    return this.resolveObject(A(E, !1, !0)).format();
  };
  function k(E, I) {
    return E ? A(E, !1, !0).resolveObject(I) : I;
  }
  return e.prototype.resolveObject = function (E) {
    if (typeof E == "string") {
      var I = new e();
      I.parse(E, !1, !0), E = I;
    }
    for (var x = new e(), T = Object.keys(this), j = 0; j < T.length; j++) {
      var N = T[j];
      x[N] = this[N];
    }
    if (x.hash = E.hash, E.href === "") return x.href = x.format(), x;
    if (E.slashes && !E.protocol) {
      for (var q = Object.keys(E), R = 0; R < q.length; R++) {
        var H = q[R];
        H !== "protocol" && (x[H] = E[H]);
      }
      return w[x.protocol] && x.hostname && !x.pathname && (x.pathname = "/", x.path = x.pathname), x.href = x.format(), x;
    }
    if (E.protocol && E.protocol !== x.protocol) {
      if (!w[E.protocol]) {
        for (var K = Object.keys(E), W = 0; W < K.length; W++) {
          var ue = K[W];
          x[ue] = E[ue];
        }
        return x.href = x.format(), x;
      }
      if (x.protocol = E.protocol, !E.host && !d[E.protocol]) {
        for (var me = (E.pathname || "").split("/"); me.length && !(E.host = me.shift()););
        E.host || (E.host = ""), E.hostname || (E.hostname = ""), me[0] !== "" && me.unshift(""), me.length < 2 && me.unshift(""), x.pathname = me.join("/");
      } else x.pathname = E.pathname;
      if (x.search = E.search, x.query = E.query, x.host = E.host || "", x.auth = E.auth, x.hostname = E.hostname || E.host, x.port = E.port, x.pathname || x.search) {
        var te = x.pathname || "",
          J = x.search || "";
        x.path = te + J;
      }
      return x.slashes = x.slashes || E.slashes, x.href = x.format(), x;
    }
    var oe = x.pathname && x.pathname.charAt(0) === "/",
      z = E.host || E.pathname && E.pathname.charAt(0) === "/",
      X = z || oe || x.host && E.pathname,
      B = X,
      re = x.pathname && x.pathname.split("/") || [],
      me = E.pathname && E.pathname.split("/") || [],
      ie = x.protocol && !w[x.protocol];
    if (ie && (x.hostname = "", x.port = null, x.host && (re[0] === "" ? re[0] = x.host : re.unshift(x.host)), x.host = "", E.protocol && (E.hostname = null, E.port = null, E.host && (me[0] === "" ? me[0] = E.host : me.unshift(E.host)), E.host = null), X = X && (me[0] === "" || re[0] === "")), z) x.host = E.host || E.host === "" ? E.host : x.host, x.hostname = E.hostname || E.hostname === "" ? E.hostname : x.hostname, x.search = E.search, x.query = E.query, re = me;else if (me.length) re || (re = []), re.pop(), re = re.concat(me), x.search = E.search, x.query = E.query;else if (E.search != null) {
      if (ie) {
        x.host = re.shift(), x.hostname = x.host;
        var _e = x.host && x.host.indexOf("@") > 0 ? x.host.split("@") : !1;
        _e && (x.auth = _e.shift(), x.hostname = _e.shift(), x.host = x.hostname);
      }
      return x.search = E.search, x.query = E.query, (x.pathname !== null || x.search !== null) && (x.path = (x.pathname ? x.pathname : "") + (x.search ? x.search : "")), x.href = x.format(), x;
    }
    if (!re.length) return x.pathname = null, x.search ? x.path = "/" + x.search : x.path = null, x.href = x.format(), x;
    for (var Y = re.slice(-1)[0], L = (x.host || E.host || re.length > 1) && (Y === "." || Y === "..") || Y === "", se = 0, V = re.length; V >= 0; V--) Y = re[V], Y === "." ? re.splice(V, 1) : Y === ".." ? (re.splice(V, 1), se++) : se && (re.splice(V, 1), se--);
    if (!X && !B) for (; se--; se) re.unshift("..");
    X && re[0] !== "" && (!re[0] || re[0].charAt(0) !== "/") && re.unshift(""), L && re.join("/").substr(-1) !== "/" && re.push("");
    var Q = re[0] === "" || re[0] && re[0].charAt(0) === "/";
    if (ie) {
      x.hostname = Q ? "" : re.length ? re.shift() : "", x.host = x.hostname;
      var _e = x.host && x.host.indexOf("@") > 0 ? x.host.split("@") : !1;
      _e && (x.auth = _e.shift(), x.hostname = _e.shift(), x.host = x.hostname);
    }
    return X = X || x.host && re.length, X && !Q && re.unshift(""), re.length > 0 ? x.pathname = re.join("/") : (x.pathname = null, x.path = null), (x.pathname !== null || x.search !== null) && (x.path = (x.pathname ? x.pathname : "") + (x.search ? x.search : "")), x.auth = E.auth || x.auth, x.slashes = x.slashes || E.slashes, x.href = x.format(), x;
  }, e.prototype.parseHost = function () {
    var E = this.host,
      I = r.exec(E);
    I && (I = I[0], I !== ":" && (this.port = I.substr(1)), E = E.substr(0, E.length - I.length)), E && (this.hostname = E);
  }, Pt.parse = A, Pt.resolve = S, Pt.resolveObject = k, Pt.format = v, Pt.Url = e, Pt;
}

function Du(l) {
  if (typeof l == "string") l = new URL(l);else if (!(l instanceof URL)) throw new Deno.errors.InvalidData("invalid argument path , must be a string or URL");
  if (l.protocol !== "file:") throw new Deno.errors.InvalidData("invalid url scheme");
  return Mn ? Kp(l) : zp(l);
}

function Kp(l) {
  let e = l.hostname,
    t = l.pathname;
  for (let r = 0; r < t.length; r++) if (t[r] === "%") {
    let s = t.codePointAt(r + 2) || 32;
    if (t[r + 1] === "2" && s === 102 || t[r + 1] === "5" && s === 99) throw new Deno.errors.InvalidData("must not include encoded \\ or / characters");
  }
  if (t = t.replace(Xu, "\\"), t = decodeURIComponent(t), e !== "") return `\\\\${e}${t}`;
  {
    let r = t.codePointAt(1) | 32,
      s = t[2];
    if (r < Yu || r > Qu || s !== ":") throw new Deno.errors.InvalidData("file url path must be absolute");
    return t.slice(1);
  }
}

function zp(l) {
  if (l.hostname !== "") throw new Deno.errors.InvalidData("invalid file url hostname");
  let e = l.pathname;
  for (let t = 0; t < e.length; t++) if (e[t] === "%") {
    let r = e.codePointAt(t + 2) || 32;
    if (e[t + 1] === "2" && r === 102) throw new Deno.errors.InvalidData("must not include encoded / characters");
  }
  return decodeURIComponent(e);
}

function Fu(l) {
  let e = ts.resolve(l),
    t = l.charCodeAt(l.length - 1);
  (t === Ju || Mn && t === Vu) && e[e.length - 1] !== ts.sep && (e += "/");
  let r = new URL("file://");
  return e.includes("%") && (e = e.replace(Zu, "%25")), !Mn && e.includes("\\") && (e = e.replace(ec, "%5C")), e.includes(`
`) && (e = e.replace(tc, "%0A")), e.includes("\r") && (e = e.replace(rc, "%0D")), e.includes("	") && (e = e.replace(nc, "%09")), r.pathname = e, r;
}

var Wu,
  wn,
  rs,
  vn,
  _n,
  ns,
  En,
  is,
  Sn,
  os,
  An,
  ss,
  xn,
  as,
  kn,
  ls,
  Pt,
  us,
  Ke,
  Qa,
  qu,
  Ku,
  zu,
  $u,
  Hu,
  Gu,
  Vu,
  Ju,
  Yu,
  Qu,
  Mn,
  Xu,
  Zu,
  ec,
  tc,
  rc,
  nc,
  $p = Ve(() => {
    he(), pe(), fe(), lp(), Ap(), jp(), ju(), Wu = Object.freeze(Object.create(null)), wn = {}, rs = !1, vn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : global, _n = {}, ns = !1, En = {}, is = !1, Sn = {}, os = !1, An = {}, ss = !1, xn = {}, as = !1, kn = {}, ls = !1, Pt = {}, us = !1, Ke = qp(), Ke.parse, Ke.resolve, Ke.resolveObject, Ke.format, Ke.Url, Qa = typeof Deno < "u" ? Deno.build.os === "windows" ? "win32" : Deno.build.os : void 0, Ke.URL = typeof URL < "u" ? URL : null, Ke.pathToFileURL = Fu, Ke.fileURLToPath = Du, qu = Ke.Url, Ku = Ke.format, zu = Ke.resolve, $u = Ke.resolveObject, Hu = Ke.parse, Gu = Ke.URL, Vu = 92, Ju = 47, Yu = 97, Qu = 122, Mn = Qa === "win32", Xu = /\//g, Zu = /%/g, ec = /\\/g, tc = /\n/g, rc = /\r/g, nc = /\t/g;
  }),
  Hp = be((l, e) => {
    he(), pe(), fe(), e.exports = function () {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object");
    };
  }),
  Os = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.BufferedDuplex = void 0, l.writev = r;
    var e = Kt(),
      t = (De(), Re(Le));
    function r(o, i) {
      let n = new Array(o.length);
      for (let a = 0; a < o.length; a++) typeof o[a].chunk == "string" ? n[a] = t.Buffer.from(o[a].chunk, "utf8") : n[a] = o[a].chunk;
      this._write(t.Buffer.concat(n), "binary", i);
    }
    var s = class extends e.Duplex {
      socket;
      proxy;
      isSocketOpen;
      writeQueue;
      constructor(o, i, n) {
        super({
          objectMode: !0
        }), this.proxy = i, this.socket = n, this.writeQueue = [], o.objectMode || (this._writev = r.bind(this)), this.isSocketOpen = !1, this.proxy.on("data", a => {
          !this.destroyed && this.readable && this.push(a);
        });
      }
      _read(o) {
        this.proxy.read(o);
      }
      _write(o, i, n) {
        this.isSocketOpen ? this.writeToProxy(o, i, n) : this.writeQueue.push({
          chunk: o,
          encoding: i,
          cb: n
        });
      }
      _final(o) {
        this.writeQueue = [], this.proxy.end(o);
      }
      _destroy(o, i) {
        this.writeQueue = [], this.proxy.destroy(), i(o);
      }
      socketReady() {
        this.emit("connect"), this.isSocketOpen = !0, this.processWriteQueue();
      }
      writeToProxy(o, i, n) {
        this.proxy.write(o, i) === !1 ? this.proxy.once("drain", n) : n();
      }
      processWriteQueue() {
        for (; this.writeQueue.length > 0;) {
          let {
            chunk: o,
            encoding: i,
            cb: n
          } = this.writeQueue.shift();
          this.writeToProxy(o, i, n);
        }
      }
    };
    l.BufferedDuplex = s;
  }),
  Jr = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (A) {
      return A && A.__esModule ? A : {
        default: A
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.streamBuilder = l.browserStreamBuilder = void 0;
    var t = (De(), Re(Le)),
      r = e(Hp()),
      s = e(wt()),
      o = Kt(),
      i = e(Kn()),
      n = Os(),
      a = (0, s.default)("mqttjs:ws"),
      u = ["rejectUnauthorized", "ca", "cert", "key", "pfx", "passphrase"];
    function h(A, v) {
      let S = `${A.protocol}://${A.hostname}:${A.port}${A.path}`;
      return typeof A.transformWsUrl == "function" && (S = A.transformWsUrl(S, A, v)), S;
    }
    function p(A) {
      let v = A;
      return A.port || (A.protocol === "wss" ? v.port = 443 : v.port = 80), A.path || (v.path = "/"), A.wsOptions || (v.wsOptions = {}), !i.default && !A.forceNativeWebSocket && A.protocol === "wss" && u.forEach(S => {
        Object.prototype.hasOwnProperty.call(A, S) && !Object.prototype.hasOwnProperty.call(A.wsOptions, S) && (v.wsOptions[S] = A[S]);
      }), v;
    }
    function g(A) {
      let v = p(A);
      if (v.hostname || (v.hostname = v.host), !v.hostname) {
        if (typeof document > "u") throw new Error("Could not determine host. Specify host manually.");
        let S = new URL(document.URL);
        v.hostname = S.hostname, v.port || (v.port = Number(S.port));
      }
      return v.objectMode === void 0 && (v.objectMode = !(v.binary === !0 || v.binary === void 0)), v;
    }
    function m(A, v, S) {
      a("createWebSocket"), a(`protocol: ${S.protocolId} ${S.protocolVersion}`);
      let k = S.protocolId === "MQIsdp" && S.protocolVersion === 3 ? "mqttv3.1" : "mqtt";
      a(`creating new Websocket for url: ${v} and protocol: ${k}`);
      let E;
      return S.createWebsocket ? E = S.createWebsocket(v, [k], S) : E = new r.default(v, [k], S.wsOptions), E;
    }
    function d(A, v) {
      let S = v.protocolId === "MQIsdp" && v.protocolVersion === 3 ? "mqttv3.1" : "mqtt",
        k = h(v, A),
        E;
      return v.createWebsocket ? E = v.createWebsocket(k, [S], v) : E = new WebSocket(k, [S]), E.binaryType = "arraybuffer", E;
    }
    var w = (A, v) => {
      a("streamBuilder");
      let S = p(v);
      S.hostname = S.hostname || S.host || "localhost";
      let k = h(S, A),
        E = m(A, k, S),
        I = r.default.createWebSocketStream(E, S.wsOptions);
      return I.url = k, E.on("close", () => {
        I.destroy();
      }), I;
    };
    l.streamBuilder = w;
    var _ = (A, v) => {
      a("browserStreamBuilder");
      let S,
        k = g(v).browserBufferSize || 1024 * 512,
        E = v.browserBufferTimeout || 1e3,
        I = !v.objectMode,
        x = d(A, v),
        T = N(v, W, ue);
      v.objectMode || (T._writev = n.writev.bind(T)), T.on("close", () => {
        x.close();
      });
      let j = typeof x.addEventListener < "u";
      x.readyState === x.OPEN ? (S = T, S.socket = x) : (S = new n.BufferedDuplex(v, T, x), j ? x.addEventListener("open", q) : x.onopen = q), j ? (x.addEventListener("close", R), x.addEventListener("error", H), x.addEventListener("message", K)) : (x.onclose = R, x.onerror = H, x.onmessage = K);
      function N(te, J, oe) {
        let z = new o.Transform({
          objectMode: te.objectMode
        });
        return z._write = J, z._flush = oe, z;
      }
      function q() {
        a("WebSocket onOpen"), S instanceof n.BufferedDuplex && S.socketReady();
      }
      function R(te) {
        a("WebSocket onClose", te), S.end(), S.destroy();
      }
      function H(te) {
        a("WebSocket onError", te);
        let J = new Error("WebSocket error");
        J.event = te, S.destroy(J);
      }
      async function K(te) {
        if (!T || !T.readable || !T.writable) return;
        let {
          data: J
        } = te;
        J instanceof ArrayBuffer ? J = t.Buffer.from(J) : J instanceof Blob ? J = t.Buffer.from(await new Response(J).arrayBuffer()) : J = t.Buffer.from(J, "utf8"), T.push(J);
      }
      function W(te, J, oe) {
        if (x.bufferedAmount > k) {
          setTimeout(W, E, te, J, oe);
          return;
        }
        I && typeof te == "string" && (te = t.Buffer.from(te, "utf8"));
        try {
          x.send(te);
        } catch (z) {
          return oe(z);
        }
        oe();
      }
      function ue(te) {
        x.close(), te();
      }
      return S;
    };
    l.browserStreamBuilder = _;
  }),
  Rs = {};

lr(Rs, {
  Server: () => Me,
  Socket: () => Me,
  Stream: () => Me,
  _createServerHandle: () => Me,
  _normalizeArgs: () => Me,
  _setSimultaneousAccepts: () => Me,
  connect: () => Me,
  createConnection: () => Me,
  createServer: () => Me,
  default: () => ic,
  isIP: () => Me,
  isIPv4: () => Me,
  isIPv6: () => Me
});

function Me() {
  throw new Error("Node.js net module is not supported by JSPM core outside of Node.js");
}

var ic,
  oc = Ve(() => {
    he(), pe(), fe(), ic = {
      _createServerHandle: Me,
      _normalizeArgs: Me,
      _setSimultaneousAccepts: Me,
      connect: Me,
      createConnection: Me,
      createServer: Me,
      isIP: Me,
      isIPv4: Me,
      isIPv6: Me,
      Server: Me,
      Socket: Me,
      Stream: Me
    };
  }),
  sc = be((l, e) => {
    he(), pe(), fe(), e.exports = {};
  }),
  Xa = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var t = e((oc(), Re(Rs))),
      r = e(wt()),
      s = e(sc()),
      o = (0, r.default)("mqttjs:tcp"),
      i = (n, a) => {
        if (a.port = a.port || 1883, a.hostname = a.hostname || a.host || "localhost", a.socksProxy) return (0, s.default)(a.hostname, a.port, a.socksProxy, {
          timeout: a.socksTimeout
        });
        let {
            port: u,
            path: h
          } = a,
          p = a.hostname;
        return o("port %d and host %s", u, p), t.default.createConnection({
          port: u,
          host: p,
          path: h
        });
      };
    l.default = i;
  }),
  ac = {};

lr(ac, {
  default: () => lc
});

var lc,
  Gp = Ve(() => {
    he(), pe(), fe(), lc = {};
  }),
  Za = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (u) {
      return u && u.__esModule ? u : {
        default: u
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var t = (Gp(), Re(ac)),
      r = e((oc(), Re(Rs))),
      s = e(wt()),
      o = e(sc()),
      i = (0, s.default)("mqttjs:tls");
    function n(u) {
      let {
        host: h,
        port: p,
        socksProxy: g,
        ...m
      } = u;
      if (g !== void 0) {
        let d = (0, o.default)(h, p, g, {
          timeout: u.socksTimeout
        });
        return (0, t.connect)({
          ...m,
          socket: d
        });
      }
      return (0, t.connect)(u);
    }
    var a = (u, h) => {
      h.port = h.port || 8883, h.host = h.hostname || h.host || "localhost", r.default.isIP(h.host) === 0 && (h.servername = h.host), h.rejectUnauthorized = h.rejectUnauthorized !== !1, delete h.path, i("port %d host %s rejectUnauthorized %b", h.port, h.host, h.rejectUnauthorized);
      let p = n(h);
      p.on("secureConnect", () => {
        h.rejectUnauthorized && !p.authorized ? p.emit("error", new Error("TLS not authorized")) : p.removeListener("error", g);
      });
      function g(m) {
        h.rejectUnauthorized && u.emit("error", m), p.end();
      }
      return p.on("error", g), p;
    };
    l.default = a;
  }),
  el = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = (De(), Re(Le)),
      t = Kt(),
      r = Os(),
      s,
      o,
      i;
    function n() {
      let g = new t.Transform();
      return g._write = (m, d, w) => {
        s.send({
          data: m.buffer,
          success() {
            w();
          },
          fail(_) {
            w(new Error(_));
          }
        });
      }, g._flush = m => {
        s.close({
          success() {
            m();
          }
        });
      }, g;
    }
    function a(g) {
      g.hostname || (g.hostname = "localhost"), g.path || (g.path = "/"), g.wsOptions || (g.wsOptions = {});
    }
    function u(g, m) {
      let d = g.protocol === "wxs" ? "wss" : "ws",
        w = `${d}://${g.hostname}${g.path}`;
      return g.port && g.port !== 80 && g.port !== 443 && (w = `${d}://${g.hostname}:${g.port}${g.path}`), typeof g.transformWsUrl == "function" && (w = g.transformWsUrl(w, g, m)), w;
    }
    function h() {
      s.onOpen(() => {
        i.socketReady();
      }), s.onMessage(g => {
        let {
          data: m
        } = g;
        m instanceof ArrayBuffer ? m = e.Buffer.from(m) : m = e.Buffer.from(m, "utf8"), o.push(m);
      }), s.onClose(() => {
        i.emit("close"), i.end(), i.destroy();
      }), s.onError(g => {
        let m = new Error(g.errMsg);
        i.destroy(m);
      });
    }
    var p = (g, m) => {
      if (m.hostname = m.hostname || m.host, !m.hostname) throw new Error("Could not determine host. Specify host manually.");
      let d = m.protocolId === "MQIsdp" && m.protocolVersion === 3 ? "mqttv3.1" : "mqtt";
      a(m);
      let w = u(m, g);
      s = wx.connectSocket({
        url: w,
        protocols: [d]
      }), o = n(), i = new r.BufferedDuplex(m, o, s), i._destroy = (A, v) => {
        s.close({
          success() {
            v && v(A);
          }
        });
      };
      let _ = i.destroy;
      return i.destroy = (A, v) => (i.destroy = _, setTimeout(() => {
        s.close({
          fail() {
            i._destroy(A, v);
          }
        });
      }, 0), i), h(), i;
    };
    l.default = p;
  }),
  tl = be(l => {
    he(), pe(), fe(), Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var e = (De(), Re(Le)),
      t = Kt(),
      r = Os(),
      s,
      o,
      i,
      n = !1;
    function a() {
      let m = new t.Transform();
      return m._write = (d, w, _) => {
        s.sendSocketMessage({
          data: d.buffer,
          success() {
            _();
          },
          fail() {
            _(new Error());
          }
        });
      }, m._flush = d => {
        s.closeSocket({
          success() {
            d();
          }
        });
      }, m;
    }
    function u(m) {
      m.hostname || (m.hostname = "localhost"), m.path || (m.path = "/"), m.wsOptions || (m.wsOptions = {});
    }
    function h(m, d) {
      let w = m.protocol === "alis" ? "wss" : "ws",
        _ = `${w}://${m.hostname}${m.path}`;
      return m.port && m.port !== 80 && m.port !== 443 && (_ = `${w}://${m.hostname}:${m.port}${m.path}`), typeof m.transformWsUrl == "function" && (_ = m.transformWsUrl(_, m, d)), _;
    }
    function p() {
      n || (n = !0, s.onSocketOpen(() => {
        i.socketReady();
      }), s.onSocketMessage(m => {
        if (typeof m.data == "string") {
          let d = e.Buffer.from(m.data, "base64");
          o.push(d);
        } else {
          let d = new FileReader();
          d.addEventListener("load", () => {
            if (d.result instanceof ArrayBuffer) {
              o.push(e.Buffer.from(d.result));
              return;
            }
            o.push(e.Buffer.from(d.result, "utf-8"));
          }), d.readAsArrayBuffer(m.data);
        }
      }), s.onSocketClose(() => {
        i.end(), i.destroy();
      }), s.onSocketError(m => {
        i.destroy(m);
      }));
    }
    var g = (m, d) => {
      if (d.hostname = d.hostname || d.host, !d.hostname) throw new Error("Could not determine host. Specify host manually.");
      let w = d.protocolId === "MQIsdp" && d.protocolVersion === 3 ? "mqttv3.1" : "mqtt";
      u(d);
      let _ = h(d, m);
      return s = d.my, s.connectSocket({
        url: _,
        protocols: w
      }), o = a(), i = new r.BufferedDuplex(d, o, s), p(), i;
    };
    l.default = g;
  }),
  Vp = be(l => {
    he(), pe(), fe();
    var e = l && l.__importDefault || function (p) {
      return p && p.__esModule ? p : {
        default: p
      };
    };
    Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.connectAsync = h;
    var t = e(wt()),
      r = e(($p(), Re(Uu))),
      s = e(Eo()),
      o = e(Kn());
    typeof Ce?.nextTick != "function" && (Ce.nextTick = setImmediate);
    var i = (0, t.default)("mqttjs"),
      n = null;
    function a(p) {
      let g;
      if (p.auth) if (g = p.auth.match(/^(.+):(.+)$/), g) {
        let [, m, d] = g;
        p.username = m, p.password = d;
      } else p.username = p.auth;
    }
    function u(p, g) {
      if (i("connecting to an MQTT broker..."), typeof p == "object" && !g && (g = p, p = ""), g = g || {}, p && typeof p == "string") {
        let w = r.default.parse(p, !0),
          _ = {};
        if (w.port != null && (_.port = Number(w.port)), _.host = w.hostname, _.query = w.query, _.auth = w.auth, _.protocol = w.protocol, _.path = w.path, g = {
          ..._,
          ...g
        }, !g.protocol) throw new Error("Missing protocol");
        g.protocol = g.protocol.replace(/:$/, "");
      }
      if (g.unixSocket = g.unixSocket || g.protocol?.includes("+unix"), g.unixSocket ? g.protocol = g.protocol.replace("+unix", "") : !g.protocol?.startsWith("ws") && !g.protocol?.startsWith("wx") && delete g.path, a(g), g.query && typeof g.query.clientId == "string" && (g.clientId = g.query.clientId), o.default || g.unixSocket ? g.socksProxy = void 0 : g.socksProxy === void 0 && typeof Ce < "u" && (g.socksProxy = Ce.env.MQTTJS_SOCKS_PROXY), g.cert && g.key) if (g.protocol) {
        if (["mqtts", "wss", "wxs", "alis"].indexOf(g.protocol) === -1) switch (g.protocol) {
          case "mqtt":
            g.protocol = "mqtts";
            break;
          case "ws":
            g.protocol = "wss";
            break;
          case "wx":
            g.protocol = "wxs";
            break;
          case "ali":
            g.protocol = "alis";
            break;
          default:
            throw new Error(`Unknown protocol for secure connection: "${g.protocol}"!`);
        }
      } else throw new Error("Missing secure protocol key");
      if (n || (n = {}, !o.default && !g.forceNativeWebSocket ? (n.ws = Jr().streamBuilder, n.wss = Jr().streamBuilder, n.mqtt = Xa().default, n.tcp = Xa().default, n.ssl = Za().default, n.tls = n.ssl, n.mqtts = Za().default) : (n.ws = Jr().browserStreamBuilder, n.wss = Jr().browserStreamBuilder, n.wx = el().default, n.wxs = el().default, n.ali = tl().default, n.alis = tl().default)), !n[g.protocol]) {
        let w = ["mqtts", "wss"].indexOf(g.protocol) !== -1;
        g.protocol = ["mqtt", "mqtts", "ws", "wss", "wx", "wxs", "ali", "alis"].filter((_, A) => w && A % 2 === 0 ? !1 : typeof n[_] == "function")[0];
      }
      if (g.clean === !1 && !g.clientId) throw new Error("Missing clientId for unclean clients");
      g.protocol && (g.defaultProtocol = g.protocol);
      function m(w) {
        return g.servers && ((!w._reconnectCount || w._reconnectCount === g.servers.length) && (w._reconnectCount = 0), g.host = g.servers[w._reconnectCount].host, g.port = g.servers[w._reconnectCount].port, g.protocol = g.servers[w._reconnectCount].protocol ? g.servers[w._reconnectCount].protocol : g.defaultProtocol, g.hostname = g.host, w._reconnectCount++), i("calling streambuilder for", g.protocol), n[g.protocol](w, g);
      }
      let d = new s.default(m, g);
      return d.on("error", () => {}), d;
    }
    function h(p, g, m = !0) {
      return new Promise((d, w) => {
        let _ = u(p, g),
          A = {
            connect: S => {
              v(), d(_);
            },
            end: () => {
              v(), d(_);
            },
            error: S => {
              v(), _.end(), w(S);
            }
          };
        m === !1 && (A.close = () => {
          A.error(new Error("Couldn't connect to server"));
        });
        function v() {
          Object.keys(A).forEach(S => {
            _.off(S, A[S]);
          });
        }
        Object.keys(A).forEach(S => {
          _.on(S, A[S]);
        });
      });
    }
    l.default = u;
  }),
  rl = be(l => {
    he(), pe(), fe();
    var e = l && l.__createBinding || (Object.create ? function (m, d, w, _) {
        _ === void 0 && (_ = w);
        var A = Object.getOwnPropertyDescriptor(d, w);
        (!A || ("get" in A ? !d.__esModule : A.writable || A.configurable)) && (A = {
          enumerable: !0,
          get: function () {
            return d[w];
          }
        }), Object.defineProperty(m, _, A);
      } : function (m, d, w, _) {
        _ === void 0 && (_ = w), m[_] = d[w];
      }),
      t = l && l.__setModuleDefault || (Object.create ? function (m, d) {
        Object.defineProperty(m, "default", {
          enumerable: !0,
          value: d
        });
      } : function (m, d) {
        m.default = d;
      }),
      r = l && l.__importStar || function () {
        var m = function (d) {
          return m = Object.getOwnPropertyNames || function (w) {
            var _ = [];
            for (var A in w) Object.prototype.hasOwnProperty.call(w, A) && (_[_.length] = A);
            return _;
          }, m(d);
        };
        return function (d) {
          if (d && d.__esModule) return d;
          var w = {};
          if (d != null) for (var _ = m(d), A = 0; A < _.length; A++) _[A] !== "default" && e(w, d, _[A]);
          return t(w, d), w;
        };
      }(),
      s = l && l.__exportStar || function (m, d) {
        for (var w in m) w !== "default" && !Object.prototype.hasOwnProperty.call(d, w) && e(d, m, w);
      },
      o = l && l.__importDefault || function (m) {
        return m && m.__esModule ? m : {
          default: m
        };
      };
    Object.defineProperty(l, "__esModule", {
      value: !0
    }), l.ReasonCodes = l.KeepaliveManager = l.UniqueMessageIdProvider = l.DefaultMessageIdProvider = l.Store = l.MqttClient = l.connectAsync = l.connect = l.Client = void 0;
    var i = o(Eo());
    l.MqttClient = i.default;
    var n = o(Au());
    l.DefaultMessageIdProvider = n.default;
    var a = o(sp());
    l.UniqueMessageIdProvider = a.default;
    var u = o(au());
    l.Store = u.default;
    var h = r(Vp());
    l.connect = h.default, Object.defineProperty(l, "connectAsync", {
      enumerable: !0,
      get: function () {
        return h.connectAsync;
      }
    });
    var p = o(Ru());
    l.KeepaliveManager = p.default, l.Client = i.default, s(Eo(), l), s(cr(), l);
    var g = Wn();
    Object.defineProperty(l, "ReasonCodes", {
      enumerable: !0,
      get: function () {
        return g.ReasonCodes;
      }
    });
  }),
  Jp = be(l => {
    he(), pe(), fe();
    var e = l && l.__createBinding || (Object.create ? function (i, n, a, u) {
        u === void 0 && (u = a);
        var h = Object.getOwnPropertyDescriptor(n, a);
        (!h || ("get" in h ? !n.__esModule : h.writable || h.configurable)) && (h = {
          enumerable: !0,
          get: function () {
            return n[a];
          }
        }), Object.defineProperty(i, u, h);
      } : function (i, n, a, u) {
        u === void 0 && (u = a), i[u] = n[a];
      }),
      t = l && l.__setModuleDefault || (Object.create ? function (i, n) {
        Object.defineProperty(i, "default", {
          enumerable: !0,
          value: n
        });
      } : function (i, n) {
        i.default = n;
      }),
      r = l && l.__importStar || function () {
        var i = function (n) {
          return i = Object.getOwnPropertyNames || function (a) {
            var u = [];
            for (var h in a) Object.prototype.hasOwnProperty.call(a, h) && (u[u.length] = h);
            return u;
          }, i(n);
        };
        return function (n) {
          if (n && n.__esModule) return n;
          var a = {};
          if (n != null) for (var u = i(n), h = 0; h < u.length; h++) u[h] !== "default" && e(a, n, u[h]);
          return t(a, n), a;
        };
      }(),
      s = l && l.__exportStar || function (i, n) {
        for (var a in i) a !== "default" && !Object.prototype.hasOwnProperty.call(n, a) && e(n, i, a);
      };
    Object.defineProperty(l, "__esModule", {
      value: !0
    });
    var o = r(rl());
    l.default = o, s(rl(), l);
  });

const Yp = Jp();

const ri = "oz-admission-v1",
  nl = l => btoa(String.fromCharCode(...new Uint8Array(l))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");

let ni;

function il(l) {
  return new Promise((e, t) => {
    l.onsuccess = () => e(l.result), l.onerror = () => t(l.error);
  });
}

async function Qp() {
  const l = indexedDB.open("oz-transport-admission", 1);
  l.onupgradeneeded = () => l.result.createObjectStore("keys");
  const e = await il(l);
  try {
    const t = "installation-v1",
      r = await il(e.transaction("keys").objectStore("keys").get(t));
    if (r) return r;
    const s = await crypto.subtle.generateKey({
      name: "ECDSA",
      namedCurve: "P-256"
    }, !1, ["sign", "verify"]);
    return await new Promise((o, i) => {
      const n = e.transaction("keys", "readwrite"),
        a = n.objectStore("keys"),
        u = a.get(t);
      let h;
      u.onsuccess = () => {
        h = u.result ?? s, u.result || a.add(s, t);
      }, n.oncomplete = () => o(h), n.onabort = () => i(n.error ?? Error("Local storage unavailable"));
    });
  } finally {
    e.close();
  }
}

function Xp() {
  return ni ??= Qp().catch(l => {
    throw ni = void 0, l;
  }), ni;
}

function Zp(l) {
  const e = l.headers.get("Retry-After"),
    t = e && (/^\d+$/.test(e) ? Number(e) * 1e3 : Date.parse(e) - Date.now());
  return Number.isFinite(t) ? Math.max(0, Math.min(21474e5, t)) : 0;
}

async function ed(l) {
  if (l.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json" || !l.body) throw Error("Connection service unavailable");
  const e = l.body.getReader(),
    t = new Uint8Array(1024);
  let r = 0;
  try {
    for (;;) {
      const {
        done: s,
        value: o
      } = await e.read();
      if (s) break;
      if (o.length > t.length - r) throw await e.cancel(), Error("Invalid server response");
      t.set(o, r), r += o.length;
    }
  } finally {
    e.releaseLock();
  }
  return JSON.parse(new TextDecoder("utf-8", {
    fatal: !0
  }).decode(t.subarray(0, r)));
}

export async function prepareAdmission052(l, t, r) {
  const s = new URL(l);
  if (s.protocol !== "wss:" || !s.pathname || s.search || s.hash || s.username || s.password) throw Error("Invalid server address");
  const o = await Xp();
  t.throwIfAborted();
  const i = new URL(r?.admission ?? "/admission/v1/challenge", s.href);
  i.protocol = "https:";
  const n = await fetch(i, {
    method: "POST",
    credentials: "omit",
    cache: "no-store",
    redirect: "error",
    referrerPolicy: "no-referrer",
    signal: t
  });
  if (!n.ok) {
    const g = admissionFailure076(n);
    throw [429, 503].includes(n.status) && (g.retryAfter = Zp(n)), g;
  }
  const a = await ed(n);
  if (a?.audience !== s.href || typeof a.nonce != "string" || !/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/.test(a.nonce)) throw Error("Unexpected server response");
  if (a.version !== ri) {
    const g = Error("Client update required");
    throw g.updateRequired = !0, g;
  }
  t.throwIfAborted();
  const clock = Date.parse(n.headers.get("Date"));
  return {
    serverSeconds: Number.isFinite(clock) ? Math.floor(clock / 1000) : undefined,
    async credentials(clientId) {
      t.throwIfAborted();
      const publicKey = nl(await crypto.subtle.exportKey("raw", o.publicKey));
      const bytes = new TextEncoder().encode([ri, s.href, a.nonce, clientId, publicKey].join("\n"));
      const signature = nl(await crypto.subtle.sign({name:"ECDSA", hash:"SHA-256"}, o.privateKey, bytes));
      t.throwIfAborted();
      return {username:ri, password:JSON.stringify({nonce:a.nonce, publicKey, signature})};
    }
  };
}

async function td(url, clientId, signal, config) {
  const admission = await prepareAdmission052(url, signal, config);
  return admission.credentials(clientId);
}

function Yr(l, e, t) {
  return new Promise((r, s) => {
    const o = (a, u) => {
        clearTimeout(n);
        for (const h of t) h.removeEventListener("abort", i);
        a ? s(a) : r(u);
      },
      i = () => o(Error("Operation interrupted")),
      n = setTimeout(() => o(Error("Operation timed out")), e);
    for (const a of t) {
      if (a.aborted) return i();
      a.addEventListener("abort", i, {
        once: !0
      });
    }
    try {
      l(o);
    } catch (a) {
      o(a);
    }
  });
}

class rd {
  constructor(e, t, r, s) {
    Object.assign(this, {
      config: e,
      notify: t,
      receive: r,
      observe: s
    }), this.id = e.id, this.clientId = "oz-" + crypto.randomUUID(), this.desired = new Map(), this.actual = new Map(), this.failed = new Map(), this.diag = {
      id: this.id,
      endpoint: e.url,
      state: "STOPPED",
      reconnects: 0,
      backoff: 0,
      rx: 0,
      tx: 0,
      lastError: null
    }, this.failures = 0, this.pending = 0;
  }
  state(e) {
    this.diag.state = e, this.notify();
  }
  async connect() {
    if (this.session || !this.running || (clearTimeout(this.retry), this.diag.backoff = 0, this.state("CONNECTING"), !this.running)) return;
    const e = {
      abort: new AbortController()
    };
    this.session = e;
    const t = () => this.session === e;
    try {
      this.diag.phase = "network-config";
      const {
        endpoints: r
      } = this.config;
      if (await r?.refresh(), !t() || !this.running) return;
      const s = r?.next() ?? this.config.url;
      this.diag.endpoint = s;
      this.diag.phase = "admission";
      const {
        username: o,
        password: i
      } = await Yr(a => td(s, this.clientId, e.abort.signal, r?.profile(s)).then(u => a(null, u), u => a(u)), 12e3, [e.abort.signal]);
      if (!t() || !this.running) return;
      this.diag.phase = "mqtt-connect";
      const n = e.client = Yp.connect(s, {
        username: o,
        password: i,
        clientId: this.clientId,
        manualConnect: !0,
        clean: !0,
        keepalive: 30,
        timerVariant: "native",
        connectTimeout: 1e4,
        reconnectPeriod: 0,
        resubscribe: !1,
        queueQoSZero: !1
      });
      for (const [a, u] of [["packetsend", "tx"], ["packetreceive", "rx"]]) n.on(a, h => {
        t() && (this.diag[u]++, this.diag[u === "rx" ? "lastRx" : "lastTx"] = Date.now(), this.observe?.(u, h.cmd === "connect" ? {
          cmd: "connect"
        } : h, this.id));
      });
      n.on("error", a => {
        if (!t()) return;
        if (transportFailureEvidence052(a, n)) {
          e.auth = [4, 5, 134, 135].includes(a.code); this.lost(e, e.auth ? "Connection refused" : "Transport error");
        } else {
          this.diag.operationErrors = (this.diag.operationErrors ?? 0) + 1;
          this.diag.lastOperationError = 'MQTT operation rejected'; this.notify();
        }
      }), n.on("close", () => this.lost(e, "Connection closed")), n.on("connect", () => {
        t() && (r?.connected(s), this.failures = 0, this.diag.lastConnection = Date.now(), this.diag.lastError = null, this.diag.phase = "connected", this.diag.failureStage = null, this.diag.failureCode = null, this.prune(), this.state("CONNECTED"), this.reconcile());
      }), n.on("message", (a, u, h) => {
        t() && this.receive({
          server: this.id,
          topic: a,
          payload: u,
          qos: h.qos,
          retain: h.retain
        });
      }), n.connect();
    } catch (r) {
      if (!t()) return;
      e.retryAfter = r?.retryAfter ?? 0; e.updateRequired = r?.updateRequired === !0;
      const failure = transportFailure076(r, this.diag.phase);
      this.diag.failureStage = failure.stage; this.diag.failureCode = failure.code;
      this.lost(e, failure.message);
    }
  }
  retire() {
    const e = this.session;
    this.session = null, clearTimeout(this.subscriptionRetry), this.actual.clear(), this.failed.clear(), e?.abort.abort(), e?.client?.end(!0);
  }
  lost(e, t) {
    if (this.session !== e) return;
    this.retire(), this.diag.lastError = t;
    const r = Math.min(3e4, 1e3 * 2 ** Math.min(5, this.failures++));
    if (e.updateRequired) {
      this.state("UPDATE_REQUIRED");
      return;
    }
    const s = Math.max(e.retryAfter || 0, e.auth ? 3e4 : r * .75) + Math.round(Math.random() * r * .25);
    this.diag.backoff = s, this.retry = setTimeout(() => {
      this.diag.reconnects++, this.connect();
    }, s), this.state(e.auth ? "AUTH_FAILED" : this.diag.lastConnection ? "RECONNECTING" : "UNAVAILABLE");
  }
  prune() {
    for (const e of this.desired.values()) for (const t of e.values()) t.expires <= Date.now() && t.release();
  }
  snapshot() {
    return {
      ...this.diag,
      subscriptions: [...this.desired].map(([e, t]) => ({
        topic: e,
        owners: [...t.values()].map(r => r.owner),
        granted: this.actual.get(e)?.grant,
        status: this.failed.get(e)?.rejected ? "SUBACK rejected" : this.actual.get(e)?.requested === Math.max(...[...t.values()].map(r => r.qos)) ? "acknowledged" : "pending"
      }))
    };
  }
  reconcile() { return reconcileSubscriptions052(this,Yr); }
  start() {
    this.running || (this.running = !0, this.state("STARTING"), this.connect());
  }
  stop() {
    this.running = !1, clearTimeout(this.retry), this.retire(), this.diag.backoff = 0, this.state("STOPPED");
  }
  async publish({
    topic: e,
    payload: t,
    qos: r = 1,
    timeout: s = 1e4,
    signal: o
  }) {
    const i = this.session;
    if (o?.aborted) throw Error("Operation cancelled");
    if (!Number.isFinite(s) || s <= 0 || s > 2147483647 || ![0, 1, 2].includes(r)) throw Error("Invalid publish options");
    if (!i?.client?.connected || this.pending >= 64 || r>0&&!nativeCapacity052(i.client)) throw Error("Transport unavailable or busy");
    this.pending++;
    try {
      return await Yr(n => i.client.publish(e, t, {
        qos: r,
        retain: !1
      }, n), s, [i.abort.signal, ...(o ? [o] : [])]), r ? "broker-acknowledged" : "sent";
    } catch (error) {
      this.diag.publishErrors = (this.diag.publishErrors ?? 0) + 1;
      this.diag.lastOperationError = 'Publication operation failed'; this.notify();
      throw error;
    } finally {
      this.pending--;
    }
  }
}

class nd extends EventTarget {
  #e = new Map();
  constructor(e, t) {
    super();
    const r = new Set();
    for (const s of e.filter(o => o.enabled)) {
      if (this.#e.has(s.id) || r.has(s.url)) throw Error("Duplicate configured broker");
      r.add(s.url), this.#e.set(s.id, new rd(s, () => this.dispatchEvent(new Event("status")), o => this.dispatchEvent(new CustomEvent("message", {
        detail: o
      })), t));
    }
  }
  start() {
    for (const e of this.#e.values()) e.start();
  }
  stop() {
    for (const e of this.#e.values()) e.stop();
  }
  async validate() {
    await Promise.allSettled([...this.#e.values()].map(validateSilence052));
  }
  resume() {
    for (const e of this.#e.values()) {
      e.prune();
      const t = e.session;
      t?.client?.connected && e.reconcile();
    }
  }
  status() {
    return [...this.#e.values()].map(e => e.snapshot());
  }
  #t(e) {
    const t = this.#e.get(e);
    if (!t) throw Error("Unknown server");
    return t;
  }
  publish(e) {
    return this.#t(e.server).publish(e);
  }
  subscribe({
    owner: e,
    servers: t = "all",
    topic: r,
    qos: s = 1,
    signal: o,
    expires: i = 1 / 0
  }) {
    const n = typeof r == "string" ? r.split("/") : [],
      a = n.some((w, _) => w.includes("#") && (w !== "#" || _ !== n.length - 1) || w.includes("+") && w !== "+");
    if (!e || !n.length || !r || a || r.includes("\0") || new TextEncoder().encode(r).length > 65535 || !(i === 1 / 0 || Number.isFinite(i)) || ![0, 1, 2].includes(s)) throw Error("Invalid subscription");
    const u = t === "all" ? [...this.#e.values()] : [...new Set([t].flat())].map(w => this.#t(w)),
      h = Symbol(e);
    let p,
      g = !1;
    const m = () => {
      if (!g) {
        g = !0, clearTimeout(p), o?.removeEventListener("abort", m);
        for (const w of u) {
          const _ = w.desired.get(r);
          _?.delete(h), _?.size || (w.desired.delete(r), w.failed.delete(r)), w.reconcile(), w.notify();
        }
      }
    };
    if (o?.aborted || i <= Date.now()) return () => {};
    o?.addEventListener("abort", m, {
      once: !0
    });
    for (const w of u) {
      if (g) break;
      w.desired.has(r) || w.desired.set(r, new Map()), w.desired.get(r).set(h, {
        owner: e,
        qos: s,
        expires: i,
        release: m
      }), w.reconcile(), w.notify();
    }
    function d() {
      const w = i - Date.now();
      w <= 0 ? m() : p = setTimeout(d, Math.min(w, 2147483647));
    }
    return !g && Number.isFinite(i) && d(), m;
  }
}

var ii = {},
  mr = {},
  ol;

function id() {
  if (ol) return mr;
  ol = 1, mr.byteLength = n, mr.toByteArray = u, mr.fromByteArray = g;
  for (var l = [], e = [], t = typeof Uint8Array < "u" ? Uint8Array : Array, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, o = r.length; s < o; ++s) l[s] = r[s], e[r.charCodeAt(s)] = s;
  e[45] = 62, e[95] = 63;
  function i(m) {
    var d = m.length;
    if (d % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var w = m.indexOf("=");
    w === -1 && (w = d);
    var _ = w === d ? 0 : 4 - w % 4;
    return [w, _];
  }
  function n(m) {
    var d = i(m),
      w = d[0],
      _ = d[1];
    return (w + _) * 3 / 4 - _;
  }
  function a(m, d, w) {
    return (d + w) * 3 / 4 - w;
  }
  function u(m) {
    var d,
      w = i(m),
      _ = w[0],
      A = w[1],
      v = new t(a(m, _, A)),
      S = 0,
      k = A > 0 ? _ - 4 : _,
      E;
    for (E = 0; E < k; E += 4) d = e[m.charCodeAt(E)] << 18 | e[m.charCodeAt(E + 1)] << 12 | e[m.charCodeAt(E + 2)] << 6 | e[m.charCodeAt(E + 3)], v[S++] = d >> 16 & 255, v[S++] = d >> 8 & 255, v[S++] = d & 255;
    return A === 2 && (d = e[m.charCodeAt(E)] << 2 | e[m.charCodeAt(E + 1)] >> 4, v[S++] = d & 255), A === 1 && (d = e[m.charCodeAt(E)] << 10 | e[m.charCodeAt(E + 1)] << 4 | e[m.charCodeAt(E + 2)] >> 2, v[S++] = d >> 8 & 255, v[S++] = d & 255), v;
  }
  function h(m) {
    return l[m >> 18 & 63] + l[m >> 12 & 63] + l[m >> 6 & 63] + l[m & 63];
  }
  function p(m, d, w) {
    for (var _, A = [], v = d; v < w; v += 3) _ = (m[v] << 16 & 16711680) + (m[v + 1] << 8 & 65280) + (m[v + 2] & 255), A.push(h(_));
    return A.join("");
  }
  function g(m) {
    for (var d, w = m.length, _ = w % 3, A = [], v = 16383, S = 0, k = w - _; S < k; S += v) A.push(p(m, S, S + v > k ? k : S + v));
    return _ === 1 ? (d = m[w - 1], A.push(l[d >> 2] + l[d << 4 & 63] + "==")) : _ === 2 && (d = (m[w - 2] << 8) + m[w - 1], A.push(l[d >> 10] + l[d >> 4 & 63] + l[d << 2 & 63] + "=")), A.join("");
  }
  return mr;
}

var Qr = {};

var sl;

function od() {
  return sl || (sl = 1, Qr.read = function (l, e, t, r, s) {
    var o,
      i,
      n = s * 8 - r - 1,
      a = (1 << n) - 1,
      u = a >> 1,
      h = -7,
      p = t ? s - 1 : 0,
      g = t ? -1 : 1,
      m = l[e + p];
    for (p += g, o = m & (1 << -h) - 1, m >>= -h, h += n; h > 0; o = o * 256 + l[e + p], p += g, h -= 8);
    for (i = o & (1 << -h) - 1, o >>= -h, h += r; h > 0; i = i * 256 + l[e + p], p += g, h -= 8);
    if (o === 0) o = 1 - u;else {
      if (o === a) return i ? NaN : (m ? -1 : 1) * (1 / 0);
      i = i + Math.pow(2, r), o = o - u;
    }
    return (m ? -1 : 1) * i * Math.pow(2, o - r);
  }, Qr.write = function (l, e, t, r, s, o) {
    var i,
      n,
      a,
      u = o * 8 - s - 1,
      h = (1 << u) - 1,
      p = h >> 1,
      g = s === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
      m = r ? 0 : o - 1,
      d = r ? 1 : -1,
      w = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (n = isNaN(e) ? 1 : 0, i = h) : (i = Math.floor(Math.log(e) / Math.LN2), e * (a = Math.pow(2, -i)) < 1 && (i--, a *= 2), i + p >= 1 ? e += g / a : e += g * Math.pow(2, 1 - p), e * a >= 2 && (i++, a /= 2), i + p >= h ? (n = 0, i = h) : i + p >= 1 ? (n = (e * a - 1) * Math.pow(2, s), i = i + p) : (n = e * Math.pow(2, p - 1) * Math.pow(2, s), i = 0)); s >= 8; l[t + m] = n & 255, m += d, n /= 256, s -= 8);
    for (i = i << s | n, u += s; u > 0; l[t + m] = i & 255, m += d, i /= 256, u -= 8);
    l[t + m - d] |= w * 128;
  }), Qr;
}

var al;

function sd() {
  return al || (al = 1, function (l) {
    const e = id(),
      t = od(),
      r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
    l.Buffer = n, l.SlowBuffer = v, l.INSPECT_MAX_BYTES = 50;
    const s = 2147483647;
    l.kMaxLength = s, n.TYPED_ARRAY_SUPPORT = o(), !n.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
    function o() {
      try {
        const f = new Uint8Array(1),
          c = {
            foo: function () {
              return 42;
            }
          };
        return Object.setPrototypeOf(c, Uint8Array.prototype), Object.setPrototypeOf(f, c), f.foo() === 42;
      } catch {
        return !1;
      }
    }
    Object.defineProperty(n.prototype, "parent", {
      enumerable: !0,
      get: function () {
        if (n.isBuffer(this)) return this.buffer;
      }
    }), Object.defineProperty(n.prototype, "offset", {
      enumerable: !0,
      get: function () {
        if (n.isBuffer(this)) return this.byteOffset;
      }
    });
    function i(f) {
      if (f > s) throw new RangeError('The value "' + f + '" is invalid for option "size"');
      const c = new Uint8Array(f);
      return Object.setPrototypeOf(c, n.prototype), c;
    }
    function n(f, c, y) {
      if (typeof f == "number") {
        if (typeof c == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
        return p(f);
      }
      return a(f, c, y);
    }
    n.poolSize = 8192;
    function a(f, c, y) {
      if (typeof f == "string") return g(f, c);
      if (ArrayBuffer.isView(f)) return d(f);
      if (f == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof f);
      if (ce(f, ArrayBuffer) || f && ce(f.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (ce(f, SharedArrayBuffer) || f && ce(f.buffer, SharedArrayBuffer))) return w(f, c, y);
      if (typeof f == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
      const P = f.valueOf && f.valueOf();
      if (P != null && P !== f) return n.from(P, c, y);
      const O = _(f);
      if (O) return O;
      if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof f[Symbol.toPrimitive] == "function") return n.from(f[Symbol.toPrimitive]("string"), c, y);
      throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof f);
    }
    n.from = function (f, c, y) {
      return a(f, c, y);
    }, Object.setPrototypeOf(n.prototype, Uint8Array.prototype), Object.setPrototypeOf(n, Uint8Array);
    function u(f) {
      if (typeof f != "number") throw new TypeError('"size" argument must be of type number');
      if (f < 0) throw new RangeError('The value "' + f + '" is invalid for option "size"');
    }
    function h(f, c, y) {
      return u(f), f <= 0 ? i(f) : c !== void 0 ? typeof y == "string" ? i(f).fill(c, y) : i(f).fill(c) : i(f);
    }
    n.alloc = function (f, c, y) {
      return h(f, c, y);
    };
    function p(f) {
      return u(f), i(f < 0 ? 0 : A(f) | 0);
    }
    n.allocUnsafe = function (f) {
      return p(f);
    }, n.allocUnsafeSlow = function (f) {
      return p(f);
    };
    function g(f, c) {
      if ((typeof c != "string" || c === "") && (c = "utf8"), !n.isEncoding(c)) throw new TypeError("Unknown encoding: " + c);
      const y = S(f, c) | 0;
      let P = i(y);
      const O = P.write(f, c);
      return O !== y && (P = P.slice(0, O)), P;
    }
    function m(f) {
      const c = f.length < 0 ? 0 : A(f.length) | 0,
        y = i(c);
      for (let P = 0; P < c; P += 1) y[P] = f[P] & 255;
      return y;
    }
    function d(f) {
      if (ce(f, Uint8Array)) {
        const c = new Uint8Array(f);
        return w(c.buffer, c.byteOffset, c.byteLength);
      }
      return m(f);
    }
    function w(f, c, y) {
      if (c < 0 || f.byteLength < c) throw new RangeError('"offset" is outside of buffer bounds');
      if (f.byteLength < c + (y || 0)) throw new RangeError('"length" is outside of buffer bounds');
      let P;
      return c === void 0 && y === void 0 ? P = new Uint8Array(f) : y === void 0 ? P = new Uint8Array(f, c) : P = new Uint8Array(f, c, y), Object.setPrototypeOf(P, n.prototype), P;
    }
    function _(f) {
      if (n.isBuffer(f)) {
        const c = A(f.length) | 0,
          y = i(c);
        return y.length === 0 || f.copy(y, 0, 0, c), y;
      }
      if (f.length !== void 0) return typeof f.length != "number" || ve(f.length) ? i(0) : m(f);
      if (f.type === "Buffer" && Array.isArray(f.data)) return m(f.data);
    }
    function A(f) {
      if (f >= s) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s.toString(16) + " bytes");
      return f | 0;
    }
    function v(f) {
      return +f != f && (f = 0), n.alloc(+f);
    }
    n.isBuffer = function (c) {
      return c != null && c._isBuffer === !0 && c !== n.prototype;
    }, n.compare = function (c, y) {
      if (ce(c, Uint8Array) && (c = n.from(c, c.offset, c.byteLength)), ce(y, Uint8Array) && (y = n.from(y, y.offset, y.byteLength)), !n.isBuffer(c) || !n.isBuffer(y)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
      if (c === y) return 0;
      let P = c.length,
        O = y.length;
      for (let F = 0, C = Math.min(P, O); F < C; ++F) if (c[F] !== y[F]) {
        P = c[F], O = y[F];
        break;
      }
      return P < O ? -1 : O < P ? 1 : 0;
    }, n.isEncoding = function (c) {
      switch (String(c).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }, n.concat = function (c, y) {
      if (!Array.isArray(c)) throw new TypeError('"list" argument must be an Array of Buffers');
      if (c.length === 0) return n.alloc(0);
      let P;
      if (y === void 0) for (y = 0, P = 0; P < c.length; ++P) y += c[P].length;
      const O = n.allocUnsafe(y);
      let F = 0;
      for (P = 0; P < c.length; ++P) {
        let C = c[P];
        if (ce(C, Uint8Array)) F + C.length > O.length ? (n.isBuffer(C) || (C = n.from(C)), C.copy(O, F)) : Uint8Array.prototype.set.call(O, C, F);else if (n.isBuffer(C)) C.copy(O, F);else throw new TypeError('"list" argument must be an Array of Buffers');
        F += C.length;
      }
      return O;
    };
    function S(f, c) {
      if (n.isBuffer(f)) return f.length;
      if (ArrayBuffer.isView(f) || ce(f, ArrayBuffer)) return f.byteLength;
      if (typeof f != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof f);
      const y = f.length,
        P = arguments.length > 2 && arguments[2] === !0;
      if (!P && y === 0) return 0;
      let O = !1;
      for (;;) switch (c) {
        case "ascii":
        case "latin1":
        case "binary":
          return y;
        case "utf8":
        case "utf-8":
          return ne(f).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return y * 2;
        case "hex":
          return y >>> 1;
        case "base64":
          return we(f).length;
        default:
          if (O) return P ? -1 : ne(f).length;
          c = ("" + c).toLowerCase(), O = !0;
      }
    }
    n.byteLength = S;
    function k(f, c, y) {
      let P = !1;
      if ((c === void 0 || c < 0) && (c = 0), c > this.length || ((y === void 0 || y > this.length) && (y = this.length), y <= 0) || (y >>>= 0, c >>>= 0, y <= c)) return "";
      for (f || (f = "utf8");;) switch (f) {
        case "hex":
          return oe(this, c, y);
        case "utf8":
        case "utf-8":
          return K(this, c, y);
        case "ascii":
          return te(this, c, y);
        case "latin1":
        case "binary":
          return J(this, c, y);
        case "base64":
          return H(this, c, y);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return z(this, c, y);
        default:
          if (P) throw new TypeError("Unknown encoding: " + f);
          f = (f + "").toLowerCase(), P = !0;
      }
    }
    n.prototype._isBuffer = !0;
    function E(f, c, y) {
      const P = f[c];
      f[c] = f[y], f[y] = P;
    }
    n.prototype.swap16 = function () {
      const c = this.length;
      if (c % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (let y = 0; y < c; y += 2) E(this, y, y + 1);
      return this;
    }, n.prototype.swap32 = function () {
      const c = this.length;
      if (c % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (let y = 0; y < c; y += 4) E(this, y, y + 3), E(this, y + 1, y + 2);
      return this;
    }, n.prototype.swap64 = function () {
      const c = this.length;
      if (c % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let y = 0; y < c; y += 8) E(this, y, y + 7), E(this, y + 1, y + 6), E(this, y + 2, y + 5), E(this, y + 3, y + 4);
      return this;
    }, n.prototype.toString = function () {
      const c = this.length;
      return c === 0 ? "" : arguments.length === 0 ? K(this, 0, c) : k.apply(this, arguments);
    }, n.prototype.toLocaleString = n.prototype.toString, n.prototype.equals = function (c) {
      if (!n.isBuffer(c)) throw new TypeError("Argument must be a Buffer");
      return this === c ? !0 : n.compare(this, c) === 0;
    }, n.prototype.inspect = function () {
      let c = "";
      const y = l.INSPECT_MAX_BYTES;
      return c = this.toString("hex", 0, y).replace(/(.{2})/g, "$1 ").trim(), this.length > y && (c += " ... "), "<Buffer " + c + ">";
    }, r && (n.prototype[r] = n.prototype.inspect), n.prototype.compare = function (c, y, P, O, F) {
      if (ce(c, Uint8Array) && (c = n.from(c, c.offset, c.byteLength)), !n.isBuffer(c)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof c);
      if (y === void 0 && (y = 0), P === void 0 && (P = c ? c.length : 0), O === void 0 && (O = 0), F === void 0 && (F = this.length), y < 0 || P > c.length || O < 0 || F > this.length) throw new RangeError("out of range index");
      if (O >= F && y >= P) return 0;
      if (O >= F) return -1;
      if (y >= P) return 1;
      if (y >>>= 0, P >>>= 0, O >>>= 0, F >>>= 0, this === c) return 0;
      let C = F - O,
        Z = P - y;
      const Ae = Math.min(C, Z),
        Se = this.slice(O, F),
        Ie = c.slice(y, P);
      for (let ke = 0; ke < Ae; ++ke) if (Se[ke] !== Ie[ke]) {
        C = Se[ke], Z = Ie[ke];
        break;
      }
      return C < Z ? -1 : Z < C ? 1 : 0;
    };
    function I(f, c, y, P, O) {
      if (f.length === 0) return -1;
      if (typeof y == "string" ? (P = y, y = 0) : y > 2147483647 ? y = 2147483647 : y < -2147483648 && (y = -2147483648), y = +y, ve(y) && (y = O ? 0 : f.length - 1), y < 0 && (y = f.length + y), y >= f.length) {
        if (O) return -1;
        y = f.length - 1;
      } else if (y < 0) if (O) y = 0;else return -1;
      if (typeof c == "string" && (c = n.from(c, P)), n.isBuffer(c)) return c.length === 0 ? -1 : x(f, c, y, P, O);
      if (typeof c == "number") return c = c & 255, typeof Uint8Array.prototype.indexOf == "function" ? O ? Uint8Array.prototype.indexOf.call(f, c, y) : Uint8Array.prototype.lastIndexOf.call(f, c, y) : x(f, [c], y, P, O);
      throw new TypeError("val must be string, number or Buffer");
    }
    function x(f, c, y, P, O) {
      let F = 1,
        C = f.length,
        Z = c.length;
      if (P !== void 0 && (P = String(P).toLowerCase(), P === "ucs2" || P === "ucs-2" || P === "utf16le" || P === "utf-16le")) {
        if (f.length < 2 || c.length < 2) return -1;
        F = 2, C /= 2, Z /= 2, y /= 2;
      }
      function Ae(Ie, ke) {
        return F === 1 ? Ie[ke] : Ie.readUInt16BE(ke * F);
      }
      let Se;
      if (O) {
        let Ie = -1;
        for (Se = y; Se < C; Se++) if (Ae(f, Se) === Ae(c, Ie === -1 ? 0 : Se - Ie)) {
          if (Ie === -1 && (Ie = Se), Se - Ie + 1 === Z) return Ie * F;
        } else Ie !== -1 && (Se -= Se - Ie), Ie = -1;
      } else for (y + Z > C && (y = C - Z), Se = y; Se >= 0; Se--) {
        let Ie = !0;
        for (let ke = 0; ke < Z; ke++) if (Ae(f, Se + ke) !== Ae(c, ke)) {
          Ie = !1;
          break;
        }
        if (Ie) return Se;
      }
      return -1;
    }
    n.prototype.includes = function (c, y, P) {
      return this.indexOf(c, y, P) !== -1;
    }, n.prototype.indexOf = function (c, y, P) {
      return I(this, c, y, P, !0);
    }, n.prototype.lastIndexOf = function (c, y, P) {
      return I(this, c, y, P, !1);
    };
    function T(f, c, y, P) {
      y = Number(y) || 0;
      const O = f.length - y;
      P ? (P = Number(P), P > O && (P = O)) : P = O;
      const F = c.length;
      P > F / 2 && (P = F / 2);
      let C;
      for (C = 0; C < P; ++C) {
        const Z = parseInt(c.substr(C * 2, 2), 16);
        if (ve(Z)) return C;
        f[y + C] = Z;
      }
      return C;
    }
    function j(f, c, y, P) {
      return G(ne(c, f.length - y), f, y, P);
    }
    function N(f, c, y, P) {
      return G(de(c), f, y, P);
    }
    function q(f, c, y, P) {
      return G(we(c), f, y, P);
    }
    function R(f, c, y, P) {
      return G(ye(c, f.length - y), f, y, P);
    }
    n.prototype.write = function (c, y, P, O) {
      if (y === void 0) O = "utf8", P = this.length, y = 0;else if (P === void 0 && typeof y == "string") O = y, P = this.length, y = 0;else if (isFinite(y)) y = y >>> 0, isFinite(P) ? (P = P >>> 0, O === void 0 && (O = "utf8")) : (O = P, P = void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
      const F = this.length - y;
      if ((P === void 0 || P > F) && (P = F), c.length > 0 && (P < 0 || y < 0) || y > this.length) throw new RangeError("Attempt to write outside buffer bounds");
      O || (O = "utf8");
      let C = !1;
      for (;;) switch (O) {
        case "hex":
          return T(this, c, y, P);
        case "utf8":
        case "utf-8":
          return j(this, c, y, P);
        case "ascii":
        case "latin1":
        case "binary":
          return N(this, c, y, P);
        case "base64":
          return q(this, c, y, P);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return R(this, c, y, P);
        default:
          if (C) throw new TypeError("Unknown encoding: " + O);
          O = ("" + O).toLowerCase(), C = !0;
      }
    }, n.prototype.toJSON = function () {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function H(f, c, y) {
      return c === 0 && y === f.length ? e.fromByteArray(f) : e.fromByteArray(f.slice(c, y));
    }
    function K(f, c, y) {
      y = Math.min(f.length, y);
      const P = [];
      let O = c;
      for (; O < y;) {
        const F = f[O];
        let C = null,
          Z = F > 239 ? 4 : F > 223 ? 3 : F > 191 ? 2 : 1;
        if (O + Z <= y) {
          let Ae, Se, Ie, ke;
          switch (Z) {
            case 1:
              F < 128 && (C = F);
              break;
            case 2:
              Ae = f[O + 1], (Ae & 192) === 128 && (ke = (F & 31) << 6 | Ae & 63, ke > 127 && (C = ke));
              break;
            case 3:
              Ae = f[O + 1], Se = f[O + 2], (Ae & 192) === 128 && (Se & 192) === 128 && (ke = (F & 15) << 12 | (Ae & 63) << 6 | Se & 63, ke > 2047 && (ke < 55296 || ke > 57343) && (C = ke));
              break;
            case 4:
              Ae = f[O + 1], Se = f[O + 2], Ie = f[O + 3], (Ae & 192) === 128 && (Se & 192) === 128 && (Ie & 192) === 128 && (ke = (F & 15) << 18 | (Ae & 63) << 12 | (Se & 63) << 6 | Ie & 63, ke > 65535 && ke < 1114112 && (C = ke));
          }
        }
        C === null ? (C = 65533, Z = 1) : C > 65535 && (C -= 65536, P.push(C >>> 10 & 1023 | 55296), C = 56320 | C & 1023), P.push(C), O += Z;
      }
      return ue(P);
    }
    const W = 4096;
    function ue(f) {
      const c = f.length;
      if (c <= W) return String.fromCharCode.apply(String, f);
      let y = "",
        P = 0;
      for (; P < c;) y += String.fromCharCode.apply(String, f.slice(P, P += W));
      return y;
    }
    function te(f, c, y) {
      let P = "";
      y = Math.min(f.length, y);
      for (let O = c; O < y; ++O) P += String.fromCharCode(f[O] & 127);
      return P;
    }
    function J(f, c, y) {
      let P = "";
      y = Math.min(f.length, y);
      for (let O = c; O < y; ++O) P += String.fromCharCode(f[O]);
      return P;
    }
    function oe(f, c, y) {
      const P = f.length;
      (!c || c < 0) && (c = 0), (!y || y < 0 || y > P) && (y = P);
      let O = "";
      for (let F = c; F < y; ++F) O += le[f[F]];
      return O;
    }
    function z(f, c, y) {
      const P = f.slice(c, y);
      let O = "";
      for (let F = 0; F < P.length - 1; F += 2) O += String.fromCharCode(P[F] + P[F + 1] * 256);
      return O;
    }
    n.prototype.slice = function (c, y) {
      const P = this.length;
      c = ~~c, y = y === void 0 ? P : ~~y, c < 0 ? (c += P, c < 0 && (c = 0)) : c > P && (c = P), y < 0 ? (y += P, y < 0 && (y = 0)) : y > P && (y = P), y < c && (y = c);
      const O = this.subarray(c, y);
      return Object.setPrototypeOf(O, n.prototype), O;
    };
    function X(f, c, y) {
      if (f % 1 !== 0 || f < 0) throw new RangeError("offset is not uint");
      if (f + c > y) throw new RangeError("Trying to access beyond buffer length");
    }
    n.prototype.readUintLE = n.prototype.readUIntLE = function (c, y, P) {
      c = c >>> 0, y = y >>> 0, P || X(c, y, this.length);
      let O = this[c],
        F = 1,
        C = 0;
      for (; ++C < y && (F *= 256);) O += this[c + C] * F;
      return O;
    }, n.prototype.readUintBE = n.prototype.readUIntBE = function (c, y, P) {
      c = c >>> 0, y = y >>> 0, P || X(c, y, this.length);
      let O = this[c + --y],
        F = 1;
      for (; y > 0 && (F *= 256);) O += this[c + --y] * F;
      return O;
    }, n.prototype.readUint8 = n.prototype.readUInt8 = function (c, y) {
      return c = c >>> 0, y || X(c, 1, this.length), this[c];
    }, n.prototype.readUint16LE = n.prototype.readUInt16LE = function (c, y) {
      return c = c >>> 0, y || X(c, 2, this.length), this[c] | this[c + 1] << 8;
    }, n.prototype.readUint16BE = n.prototype.readUInt16BE = function (c, y) {
      return c = c >>> 0, y || X(c, 2, this.length), this[c] << 8 | this[c + 1];
    }, n.prototype.readUint32LE = n.prototype.readUInt32LE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), (this[c] | this[c + 1] << 8 | this[c + 2] << 16) + this[c + 3] * 16777216;
    }, n.prototype.readUint32BE = n.prototype.readUInt32BE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), this[c] * 16777216 + (this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3]);
    }, n.prototype.readBigUInt64LE = Te(function (c) {
      c = c >>> 0, ge(c, "offset");
      const y = this[c],
        P = this[c + 7];
      (y === void 0 || P === void 0) && ae(c, this.length - 8);
      const O = y + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + this[++c] * 2 ** 24,
        F = this[++c] + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + P * 2 ** 24;
      return BigInt(O) + (BigInt(F) << BigInt(32));
    }), n.prototype.readBigUInt64BE = Te(function (c) {
      c = c >>> 0, ge(c, "offset");
      const y = this[c],
        P = this[c + 7];
      (y === void 0 || P === void 0) && ae(c, this.length - 8);
      const O = y * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + this[++c],
        F = this[++c] * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + P;
      return (BigInt(O) << BigInt(32)) + BigInt(F);
    }), n.prototype.readIntLE = function (c, y, P) {
      c = c >>> 0, y = y >>> 0, P || X(c, y, this.length);
      let O = this[c],
        F = 1,
        C = 0;
      for (; ++C < y && (F *= 256);) O += this[c + C] * F;
      return F *= 128, O >= F && (O -= Math.pow(2, 8 * y)), O;
    }, n.prototype.readIntBE = function (c, y, P) {
      c = c >>> 0, y = y >>> 0, P || X(c, y, this.length);
      let O = y,
        F = 1,
        C = this[c + --O];
      for (; O > 0 && (F *= 256);) C += this[c + --O] * F;
      return F *= 128, C >= F && (C -= Math.pow(2, 8 * y)), C;
    }, n.prototype.readInt8 = function (c, y) {
      return c = c >>> 0, y || X(c, 1, this.length), this[c] & 128 ? (255 - this[c] + 1) * -1 : this[c];
    }, n.prototype.readInt16LE = function (c, y) {
      c = c >>> 0, y || X(c, 2, this.length);
      const P = this[c] | this[c + 1] << 8;
      return P & 32768 ? P | 4294901760 : P;
    }, n.prototype.readInt16BE = function (c, y) {
      c = c >>> 0, y || X(c, 2, this.length);
      const P = this[c + 1] | this[c] << 8;
      return P & 32768 ? P | 4294901760 : P;
    }, n.prototype.readInt32LE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), this[c] | this[c + 1] << 8 | this[c + 2] << 16 | this[c + 3] << 24;
    }, n.prototype.readInt32BE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), this[c] << 24 | this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3];
    }, n.prototype.readBigInt64LE = Te(function (c) {
      c = c >>> 0, ge(c, "offset");
      const y = this[c],
        P = this[c + 7];
      (y === void 0 || P === void 0) && ae(c, this.length - 8);
      const O = this[c + 4] + this[c + 5] * 2 ** 8 + this[c + 6] * 2 ** 16 + (P << 24);
      return (BigInt(O) << BigInt(32)) + BigInt(y + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + this[++c] * 2 ** 24);
    }), n.prototype.readBigInt64BE = Te(function (c) {
      c = c >>> 0, ge(c, "offset");
      const y = this[c],
        P = this[c + 7];
      (y === void 0 || P === void 0) && ae(c, this.length - 8);
      const O = (y << 24) + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + this[++c];
      return (BigInt(O) << BigInt(32)) + BigInt(this[++c] * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + P);
    }), n.prototype.readFloatLE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), t.read(this, c, !0, 23, 4);
    }, n.prototype.readFloatBE = function (c, y) {
      return c = c >>> 0, y || X(c, 4, this.length), t.read(this, c, !1, 23, 4);
    }, n.prototype.readDoubleLE = function (c, y) {
      return c = c >>> 0, y || X(c, 8, this.length), t.read(this, c, !0, 52, 8);
    }, n.prototype.readDoubleBE = function (c, y) {
      return c = c >>> 0, y || X(c, 8, this.length), t.read(this, c, !1, 52, 8);
    };
    function B(f, c, y, P, O, F) {
      if (!n.isBuffer(f)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (c > O || c < F) throw new RangeError('"value" argument is out of bounds');
      if (y + P > f.length) throw new RangeError("Index out of range");
    }
    n.prototype.writeUintLE = n.prototype.writeUIntLE = function (c, y, P, O) {
      if (c = +c, y = y >>> 0, P = P >>> 0, !O) {
        const Z = Math.pow(2, 8 * P) - 1;
        B(this, c, y, P, Z, 0);
      }
      let F = 1,
        C = 0;
      for (this[y] = c & 255; ++C < P && (F *= 256);) this[y + C] = c / F & 255;
      return y + P;
    }, n.prototype.writeUintBE = n.prototype.writeUIntBE = function (c, y, P, O) {
      if (c = +c, y = y >>> 0, P = P >>> 0, !O) {
        const Z = Math.pow(2, 8 * P) - 1;
        B(this, c, y, P, Z, 0);
      }
      let F = P - 1,
        C = 1;
      for (this[y + F] = c & 255; --F >= 0 && (C *= 256);) this[y + F] = c / C & 255;
      return y + P;
    }, n.prototype.writeUint8 = n.prototype.writeUInt8 = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 1, 255, 0), this[y] = c & 255, y + 1;
    }, n.prototype.writeUint16LE = n.prototype.writeUInt16LE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 2, 65535, 0), this[y] = c & 255, this[y + 1] = c >>> 8, y + 2;
    }, n.prototype.writeUint16BE = n.prototype.writeUInt16BE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 2, 65535, 0), this[y] = c >>> 8, this[y + 1] = c & 255, y + 2;
    }, n.prototype.writeUint32LE = n.prototype.writeUInt32LE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 4, 4294967295, 0), this[y + 3] = c >>> 24, this[y + 2] = c >>> 16, this[y + 1] = c >>> 8, this[y] = c & 255, y + 4;
    }, n.prototype.writeUint32BE = n.prototype.writeUInt32BE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 4, 4294967295, 0), this[y] = c >>> 24, this[y + 1] = c >>> 16, this[y + 2] = c >>> 8, this[y + 3] = c & 255, y + 4;
    };
    function re(f, c, y, P, O) {
      ee(c, P, O, f, y, 7);
      let F = Number(c & BigInt(4294967295));
      f[y++] = F, F = F >> 8, f[y++] = F, F = F >> 8, f[y++] = F, F = F >> 8, f[y++] = F;
      let C = Number(c >> BigInt(32) & BigInt(4294967295));
      return f[y++] = C, C = C >> 8, f[y++] = C, C = C >> 8, f[y++] = C, C = C >> 8, f[y++] = C, y;
    }
    function me(f, c, y, P, O) {
      ee(c, P, O, f, y, 7);
      let F = Number(c & BigInt(4294967295));
      f[y + 7] = F, F = F >> 8, f[y + 6] = F, F = F >> 8, f[y + 5] = F, F = F >> 8, f[y + 4] = F;
      let C = Number(c >> BigInt(32) & BigInt(4294967295));
      return f[y + 3] = C, C = C >> 8, f[y + 2] = C, C = C >> 8, f[y + 1] = C, C = C >> 8, f[y] = C, y + 8;
    }
    n.prototype.writeBigUInt64LE = Te(function (c, y = 0) {
      return re(this, c, y, BigInt(0), BigInt("0xffffffffffffffff"));
    }), n.prototype.writeBigUInt64BE = Te(function (c, y = 0) {
      return me(this, c, y, BigInt(0), BigInt("0xffffffffffffffff"));
    }), n.prototype.writeIntLE = function (c, y, P, O) {
      if (c = +c, y = y >>> 0, !O) {
        const Ae = Math.pow(2, 8 * P - 1);
        B(this, c, y, P, Ae - 1, -Ae);
      }
      let F = 0,
        C = 1,
        Z = 0;
      for (this[y] = c & 255; ++F < P && (C *= 256);) c < 0 && Z === 0 && this[y + F - 1] !== 0 && (Z = 1), this[y + F] = (c / C >> 0) - Z & 255;
      return y + P;
    }, n.prototype.writeIntBE = function (c, y, P, O) {
      if (c = +c, y = y >>> 0, !O) {
        const Ae = Math.pow(2, 8 * P - 1);
        B(this, c, y, P, Ae - 1, -Ae);
      }
      let F = P - 1,
        C = 1,
        Z = 0;
      for (this[y + F] = c & 255; --F >= 0 && (C *= 256);) c < 0 && Z === 0 && this[y + F + 1] !== 0 && (Z = 1), this[y + F] = (c / C >> 0) - Z & 255;
      return y + P;
    }, n.prototype.writeInt8 = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 1, 127, -128), c < 0 && (c = 255 + c + 1), this[y] = c & 255, y + 1;
    }, n.prototype.writeInt16LE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 2, 32767, -32768), this[y] = c & 255, this[y + 1] = c >>> 8, y + 2;
    }, n.prototype.writeInt16BE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 2, 32767, -32768), this[y] = c >>> 8, this[y + 1] = c & 255, y + 2;
    }, n.prototype.writeInt32LE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 4, 2147483647, -2147483648), this[y] = c & 255, this[y + 1] = c >>> 8, this[y + 2] = c >>> 16, this[y + 3] = c >>> 24, y + 4;
    }, n.prototype.writeInt32BE = function (c, y, P) {
      return c = +c, y = y >>> 0, P || B(this, c, y, 4, 2147483647, -2147483648), c < 0 && (c = 4294967295 + c + 1), this[y] = c >>> 24, this[y + 1] = c >>> 16, this[y + 2] = c >>> 8, this[y + 3] = c & 255, y + 4;
    }, n.prototype.writeBigInt64LE = Te(function (c, y = 0) {
      return re(this, c, y, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), n.prototype.writeBigInt64BE = Te(function (c, y = 0) {
      return me(this, c, y, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function ie(f, c, y, P, O, F) {
      if (y + P > f.length) throw new RangeError("Index out of range");
      if (y < 0) throw new RangeError("Index out of range");
    }
    function _e(f, c, y, P, O) {
      return c = +c, y = y >>> 0, O || ie(f, c, y, 4), t.write(f, c, y, P, 23, 4), y + 4;
    }
    n.prototype.writeFloatLE = function (c, y, P) {
      return _e(this, c, y, !0, P);
    }, n.prototype.writeFloatBE = function (c, y, P) {
      return _e(this, c, y, !1, P);
    };
    function Y(f, c, y, P, O) {
      return c = +c, y = y >>> 0, O || ie(f, c, y, 8), t.write(f, c, y, P, 52, 8), y + 8;
    }
    n.prototype.writeDoubleLE = function (c, y, P) {
      return Y(this, c, y, !0, P);
    }, n.prototype.writeDoubleBE = function (c, y, P) {
      return Y(this, c, y, !1, P);
    }, n.prototype.copy = function (c, y, P, O) {
      if (!n.isBuffer(c)) throw new TypeError("argument should be a Buffer");
      if (P || (P = 0), !O && O !== 0 && (O = this.length), y >= c.length && (y = c.length), y || (y = 0), O > 0 && O < P && (O = P), O === P || c.length === 0 || this.length === 0) return 0;
      if (y < 0) throw new RangeError("targetStart out of bounds");
      if (P < 0 || P >= this.length) throw new RangeError("Index out of range");
      if (O < 0) throw new RangeError("sourceEnd out of bounds");
      O > this.length && (O = this.length), c.length - y < O - P && (O = c.length - y + P);
      const F = O - P;
      return this === c && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(y, P, O) : Uint8Array.prototype.set.call(c, this.subarray(P, O), y), F;
    }, n.prototype.fill = function (c, y, P, O) {
      if (typeof c == "string") {
        if (typeof y == "string" ? (O = y, y = 0, P = this.length) : typeof P == "string" && (O = P, P = this.length), O !== void 0 && typeof O != "string") throw new TypeError("encoding must be a string");
        if (typeof O == "string" && !n.isEncoding(O)) throw new TypeError("Unknown encoding: " + O);
        if (c.length === 1) {
          const C = c.charCodeAt(0);
          (O === "utf8" && C < 128 || O === "latin1") && (c = C);
        }
      } else typeof c == "number" ? c = c & 255 : typeof c == "boolean" && (c = Number(c));
      if (y < 0 || this.length < y || this.length < P) throw new RangeError("Out of range index");
      if (P <= y) return this;
      y = y >>> 0, P = P === void 0 ? this.length : P >>> 0, c || (c = 0);
      let F;
      if (typeof c == "number") for (F = y; F < P; ++F) this[F] = c;else {
        const C = n.isBuffer(c) ? c : n.from(c, O),
          Z = C.length;
        if (Z === 0) throw new TypeError('The value "' + c + '" is invalid for argument "value"');
        for (F = 0; F < P - y; ++F) this[F + y] = C[F % Z];
      }
      return this;
    };
    const L = {};
    function se(f, c, y) {
      L[f] = class extends y {
        constructor() {
          super(), Object.defineProperty(this, "message", {
            value: c.apply(this, arguments),
            writable: !0,
            configurable: !0
          }), this.name = `${this.name} [${f}]`, this.stack, delete this.name;
        }
        get code() {
          return f;
        }
        set code(O) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: O,
            writable: !0
          });
        }
        toString() {
          return `${this.name} [${f}]: ${this.message}`;
        }
      };
    }
    se("ERR_BUFFER_OUT_OF_BOUNDS", function (f) {
      return f ? `${f} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
    }, RangeError), se("ERR_INVALID_ARG_TYPE", function (f, c) {
      return `The "${f}" argument must be of type number. Received type ${typeof c}`;
    }, TypeError), se("ERR_OUT_OF_RANGE", function (f, c, y) {
      let P = `The value of "${f}" is out of range.`,
        O = y;
      return Number.isInteger(y) && Math.abs(y) > 2 ** 32 ? O = V(String(y)) : typeof y == "bigint" && (O = String(y), (y > BigInt(2) ** BigInt(32) || y < -(BigInt(2) ** BigInt(32))) && (O = V(O)), O += "n"), P += ` It must be ${c}. Received ${O}`, P;
    }, RangeError);
    function V(f) {
      let c = "",
        y = f.length;
      const P = f[0] === "-" ? 1 : 0;
      for (; y >= P + 4; y -= 3) c = `_${f.slice(y - 3, y)}${c}`;
      return `${f.slice(0, y)}${c}`;
    }
    function Q(f, c, y) {
      ge(c, "offset"), (f[c] === void 0 || f[c + y] === void 0) && ae(c, f.length - (y + 1));
    }
    function ee(f, c, y, P, O, F) {
      if (f > y || f < c) {
        const C = typeof c == "bigint" ? "n" : "";
        let Z;
        throw c === 0 || c === BigInt(0) ? Z = `>= 0${C} and < 2${C} ** ${(F + 1) * 8}${C}` : Z = `>= -(2${C} ** ${(F + 1) * 8 - 1}${C}) and < 2 ** ${(F + 1) * 8 - 1}${C}`, new L.ERR_OUT_OF_RANGE("value", Z, f);
      }
      Q(P, O, F);
    }
    function ge(f, c) {
      if (typeof f != "number") throw new L.ERR_INVALID_ARG_TYPE(c, "number", f);
    }
    function ae(f, c, y) {
      throw Math.floor(f) !== f ? (ge(f, y), new L.ERR_OUT_OF_RANGE("offset", "an integer", f)) : c < 0 ? new L.ERR_BUFFER_OUT_OF_BOUNDS() : new L.ERR_OUT_OF_RANGE("offset", `>= 0 and <= ${c}`, f);
    }
    const U = /[^+/0-9A-Za-z-_]/g;
    function $(f) {
      if (f = f.split("=")[0], f = f.trim().replace(U, ""), f.length < 2) return "";
      for (; f.length % 4 !== 0;) f = f + "=";
      return f;
    }
    function ne(f, c) {
      c = c || 1 / 0;
      let y;
      const P = f.length;
      let O = null;
      const F = [];
      for (let C = 0; C < P; ++C) {
        if (y = f.charCodeAt(C), y > 55295 && y < 57344) {
          if (!O) {
            if (y > 56319) {
              (c -= 3) > -1 && F.push(239, 191, 189);
              continue;
            } else if (C + 1 === P) {
              (c -= 3) > -1 && F.push(239, 191, 189);
              continue;
            }
            O = y;
            continue;
          }
          if (y < 56320) {
            (c -= 3) > -1 && F.push(239, 191, 189), O = y;
            continue;
          }
          y = (O - 55296 << 10 | y - 56320) + 65536;
        } else O && (c -= 3) > -1 && F.push(239, 191, 189);
        if (O = null, y < 128) {
          if ((c -= 1) < 0) break;
          F.push(y);
        } else if (y < 2048) {
          if ((c -= 2) < 0) break;
          F.push(y >> 6 | 192, y & 63 | 128);
        } else if (y < 65536) {
          if ((c -= 3) < 0) break;
          F.push(y >> 12 | 224, y >> 6 & 63 | 128, y & 63 | 128);
        } else if (y < 1114112) {
          if ((c -= 4) < 0) break;
          F.push(y >> 18 | 240, y >> 12 & 63 | 128, y >> 6 & 63 | 128, y & 63 | 128);
        } else throw new Error("Invalid code point");
      }
      return F;
    }
    function de(f) {
      const c = [];
      for (let y = 0; y < f.length; ++y) c.push(f.charCodeAt(y) & 255);
      return c;
    }
    function ye(f, c) {
      let y, P, O;
      const F = [];
      for (let C = 0; C < f.length && !((c -= 2) < 0); ++C) y = f.charCodeAt(C), P = y >> 8, O = y % 256, F.push(O), F.push(P);
      return F;
    }
    function we(f) {
      return e.toByteArray($(f));
    }
    function G(f, c, y, P) {
      let O;
      for (O = 0; O < P && !(O + y >= c.length || O >= f.length); ++O) c[O + y] = f[O];
      return O;
    }
    function ce(f, c) {
      return f instanceof c || f != null && f.constructor != null && f.constructor.name != null && f.constructor.name === c.name;
    }
    function ve(f) {
      return f !== f;
    }
    const le = function () {
      const f = "0123456789abcdef",
        c = new Array(256);
      for (let y = 0; y < 16; ++y) {
        const P = y * 16;
        for (let O = 0; O < 16; ++O) c[P + O] = f[y] + f[O];
      }
      return c;
    }();
    function Te(f) {
      return typeof BigInt > "u" ? b : f;
    }
    function b() {
      throw new Error("BigInt not supported");
    }
  }(ii)), ii;
}

var ad = sd();

class ld extends EventTarget {
  constructor(e, t) {
    super(), this.config = e, this.observe = t, this.tab = crypto.randomUUID(), this.rows = e.map(r => ({
      id: r.id,
      state: "STOPPED",
      subscriptions: []
    })), this.leases = new Map(), this.jobs = new Map(), this.serial = 0, this.generation = 0, this.ack = 0, this.recoveries = [], this.disconnected = 0, this.control = r => this.resume(r.type);
    for (const r of ["focus", "online", "pageshow"]) addEventListener(r, this.control);
    for (const r of ["visibilitychange", "resume"]) document.addEventListener(r, () => {
      document.hidden || this.resume(r);
    });
    document.addEventListener("freeze", () => {
      this.frozenAt = Date.now();
    }), navigator.serviceWorker?.addEventListener("message", r => {
      r.data?.type === "oz-031-validate" && this.resume("service-worker");
    });
  }
  start() {
    this.running || (this.running = !0, this.attempt = 0, this.open(), this.timer = setInterval(() => this.watch(), 3500 + Math.random() * 800));
  }
  stop() {
    this.running = !1, clearInterval(this.timer), clearTimeout(this.fallback), this.fallback = 0, this.drop(), this.rows = this.config.map(e => ({
      id: e.id,
      state: "STOPPED",
      subscriptions: []
    }));
    this.dispatchEvent(new Event("status"));
  }
  drop() {
    this.ready = !1, this.send("stop"), this.port?.close?.(), this.worker?.terminate?.(), this.port = this.worker = null, this.direct?.stop(), this.direct = null, this.releaseLocal?.(), this.releaseLocal = null;
    for (const e of this.jobs.values()) e.finish(Error("Connection owner changed"));
    this.jobs.clear();
  }
  send(e, t) {
    this.port?.postMessage({
      type: e,
      data: t,
      generation: this.generation
    });
  }
  open() {
    if (!this.running) return;
    this.drop();
    const e = ++this.generation;
    this.ownerValidationAt052=0;
    this.update(this.config.map(row=>({id:row.id,state:"STARTING",subscriptions:[]})));
    this.lastPulse = Date.now(), this.lastWorker = Date.now();
    try {
      if (this.attempt === 0 && typeof SharedWorker == "function") this.mode = "SharedWorker", this.worker = new SharedWorker(ozRuntime.workerURL("shared.js",window.ozShipping.workerRevision), {
        type: "module",
        name: ozRuntime.workerName("oz-network-" + window.ozShipping.workerRevision)
      }), this.port = this.worker.port;else if (this.attempt <= 1 && typeof Worker == "function") this.mode = "Dedicated Worker", this.worker = new Worker(ozRuntime.workerURL("worker.js",window.ozShipping.workerRevision), {
        type: "module"
      }), this.port = this.worker;else {
        this.mode = "direct";
        const t = async () => {
          if (e !== this.generation || !this.running) return;
          const r = this.direct = new nd(this.config, this.observe);
          r.addEventListener("status", () => {
            this.update(r.status());
          }), r.addEventListener("message", s => this.dispatchEvent(new CustomEvent("message", {
            detail: s.detail
          })));
          for (const s of this.leases.values()) s.direct = r.subscribe(s.options);
          this.ready = !0, r.start(), await new Promise(s => this.releaseLocal = s);
        };
        navigator.locks ? navigator.locks.request("oz.transport.029/" + this.tab, t) : t();
        return;
      }
      this.worker.onerror = () => {
        e === this.generation && this.recover("worker error");
      }, this.port.onmessage = t => {
        e === this.generation && this.receive(t.data);
      }, this.port.start?.(), this.send("init", {
        tab: this.tab
      });
    } catch {
      this.recover("worker unavailable");
    }
  }
  recover(e) {
    if (!this.running || this.fallback) return;
    const t = Date.now();
    this.ownerTimeoutRecovery052=e==="unresponsive owner after validation";
    this.recoveries = this.recoveries.filter(r => t - r < 6e5), this.recoveries.push(t), this.reason = e, this.fallback = setTimeout(() => {
      this.fallback = 0, this.attempt = Math.min(2, this.attempt + 1), this.open();
    }, this.recoveries.length > 3 ? 3e4 : 250);
  }
  receive(e) {
    if (e.generation !== this.generation || !this.running) return;
    this.lastWorker = Date.now(), this.ownerValidationAt052 = 0;
    if(this.fallback&&this.ownerTimeoutRecovery052){clearTimeout(this.fallback);this.fallback=0;}
    const t = e.data;
    if(e.type==='traffic'&&t.dir==='rx'){
      const row=this.rows.find(row=>row.id===t.server);
      if(row)row.lastRx=Math.max(row.lastRx??0,t.at);
    }
    if (e.type === "ready") {
      this.ready = !0, this.send("start");
      for (const [r, s] of this.leases) this.send("subscribe", {
        id: r,
        options: s.options
      });
      this.resume("owner ready");
    }
    e.type === "status" && this.update(t), e.type === "heartbeat" && (this.health = t), e.type === "traffic" && this.observe(t.dir, {
      cmd: t.cmd,
      payload: {
        byteLength: t.bytes
      }
    }), e.type === "message" && this.dispatchEvent(new CustomEvent("message", {
      detail: {
        ...t,
        payload: ad.Buffer.from(t.payload)
      }
    })), e.type === "result" && this.jobs.get(t.id)?.finish(t.error ? Error(t.error) : null, t.value), e.type === "ack" && (this.ack = t);
  }
  update(e) {
    const t = e.some(s => ["CONNECTED","RESTORING","READY"].includes(s.state)),
      r = Date.now();
    !t && !this.down && (this.down = r), t && this.down && (this.disconnected += r - this.down, this.down = 0), !t && this.wasConnected && navigator.serviceWorker?.ready && navigator.serviceWorker.ready.then(s => s.sync?.register("oz-031-network")).catch(() => {}), this.wasConnected = t, this.rows = e, this.dispatchEvent(new Event("status"));
  }
  watch() {
    if (!this.running) return;
    const e = Date.now(),
      t = e - this.lastPulse;
    if (this.lastPulse = e, this.direct) {
      this.direct.resume(), this.direct.validate();
      return;
    }
    if (t > 12e3 && (this.lastGap = t, this.grace = e + 1e4, this.resume("execution resumed")), e - this.lastWorker > 18e3 && e > (this.grace ?? 0)) {
      const connected = this.rows.filter(row => ["READY", "CONNECTED", "RESTORING"].includes(row.state));
      const lastRx = Math.max(0, ...connected.map(row => row.lastRx || row.lastConnection || 0));
      if (!connected.length || e - lastRx >= 60000) {
        if (!this.ownerValidationAt052) {
          this.ownerValidationAt052 = e; this.resume("owner validation");
        } else if (e - this.ownerValidationAt052 >= 7500) {
          this.recover("unresponsive owner after validation"); return;
        }
      }
    }
    this.send("pulse");
  }
  resume(e = "foreground") {
    if (!this.running) return;
    if (this.direct) {
      this.direct.resume(), this.direct.validate();
      return;
    }
    if (!this.ready) return;
    const t = Date.now();
    if (t - (this.lastValidate ?? 0) < 700) return;
    this.lastValidate = t;
    this.reason = e;
    // Existing worker lease IDs are idempotent. Reassert geographic ownership
    // on the normal transport resume path, without adding a watchdog or churn.
    for (const [id, lease] of this.leases) {
      if (lease.options.owner === "geo-area" && (lease.options.expires ?? Infinity) > t)
        this.send("subscribe", {id, options: lease.options});
    }
    this.send("resume", ++this.serial);
  }
  status() {
    return (this.direct?.status()??this.rows).map(e => ({
      ...e,
      owner: this.mode,
      generation: this.generation,
      workerHeartbeat: this.lastWorker,
      lastMainHeartbeat: this.lastPulse,
      health: this.health,
      lastFreeze: this.frozenAt,
      lastGap: this.lastGap,
      lastRecovery: this.reason,
      ack: this.ack,
      recoveries: this.recoveries.length,
      disconnectedMs: this.disconnected + (this.down ? Date.now() - this.down : 0)
    }));
  }
  subscribe(e) {
    const {
        signal: t,
        ...r
      } = e,
      s = ++this.serial;
    if (t?.aborted) return () => {};
    const o = {
      options: r
    };
    this.leases.set(s, o), this.direct ? o.direct = this.direct.subscribe(r) : this.ready && this.send("subscribe", {
      id: s,
      options: r
    });
    const i = () => {
      o.direct?.(), this.leases.delete(s), this.ready && this.send("release", s), t?.removeEventListener("abort", i);
    };
    return t?.addEventListener("abort", i, {
      once: !0
    }), i;
  }
  publish(e) {
    if (this.direct) return this.direct.publish(e);
    if (!this.ready || e.signal?.aborted || this.jobs.size >= 64) return Promise.reject(Error("Transport unavailable"));
    const {
        signal: t,
        ...r
      } = e,
      s = ++this.serial;
    return new Promise((o, i) => {
      const n = (h, p) => {
          clearTimeout(u), t?.removeEventListener("abort", a), this.jobs.delete(s), h ? i(h) : o(p);
        },
        a = () => {
          this.send("cancel", s), n(Error("Publication interrupted"));
        },
        u = setTimeout(a, (r.timeout ?? 1e4) + 1e3);
      this.jobs.set(s, {
        finish: n
      }), t?.addEventListener("abort", a, {
        once: !0
      }), this.send("publish", {
        id: s,
        options: r
      });
    });
  }
}

const ud = /^[a-z][a-z0-9-]{0,31}$/;

function Cr(l, e) {
  if (!(typeof l != "string" || l.length > 420 || !l.startsWith(e + "//"))) try {
    const t = new URL(l),
      r = new Set(["localhost", "127.0.0.1", "[::1]"]),
      s = r.has(globalThis.location?.hostname) && r.has(t.hostname);
    return t.protocol !== e || t.username || t.password || t.search || t.hash || !/^\/(?:[A-Za-z0-9._~-]+\/)*[A-Za-z0-9._~-]+$/.test(t.pathname) || t.pathname.split("/").some(o => o === "." || o === "..") || t.href !== l || !s && !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(t.hostname) || /\.(local|internal|localhost)$/.test(t.hostname) ? void 0 : t.href;
  } catch {}
}

function uc(l) {
  if (l?.version !== 2 || !Array.isArray(l.servers) || l.servers.length > 32) throw Error("Incompatible network manifest");
  const e = new Map(),
    t = new Set();
  for (const r of l.servers) {
    if (!ud.test(r?.id) || typeof r.id != "string") continue;
    if (t.has(r.id)) {
      e.delete(r.id);
      continue;
    }
    t.add(r.id);
    const s = {};
    for (const o of ["mqtt", "nostr"]) {
      const i = r.services?.[o],
        n = Cr(i?.url, "wss:"),
        a = Cr(i?.admission, "https:");
      !n || !a || !Array.isArray(i.capabilities) || !i.capabilities.includes(o === "mqtt" ? "admission-v1" : "external-introduction-v1") || (s[o] = {
        url: n,
        admission: a,
        health: Cr(i.health, "https:"),
        capabilities: i.capabilities
      });
    }
    e.set(r.id, s);
  }
  return e;
}

async function cd(l) {
  const e = new URL(ozRuntime.networkURL),
    t = await fetch(e, {
      signal: l,
      cache: "no-cache",
      redirect: "error",
      credentials: "omit",
      referrerPolicy: "no-referrer"
    });
  if (!t.ok || t.url !== e.href || t.headers.get("content-type")?.split(";")[0].trim() !== "application/json" || !t.body) throw Error("Network manifest unavailable");
  const r = t.body.getReader(),
    s = new Uint8Array(32768);
  let o = 0;
  try {
    for (;;) {
      const {
        done: i,
        value: n
      } = await r.read();
      if (i) break;
      if (o + n.length > s.length) throw await r.cancel(), Error("Network manifest too large");
      s.set(n, o), o += n.length;
    }
  } finally {
    r.releaseLock();
  }
  return uc(JSON.parse(new TextDecoder("utf-8", {
    fatal: !0
  }).decode(s.subarray(0, o))));
}

const hd = 2,
  fd = [{
    id: "oz001",
    services: {
      mqtt: {
        url: "wss://oz001.mooo.com/mqtt",
        admission: "https://oz001.mooo.com/admission/v1/challenge",
        health: "https://oz001.mooo.com/health/v1",
        capabilities: ["admission-v1"]
      },
      nostr: {
        url: "wss://oz001.mooo.com/nostr",
        admission: "https://oz001.mooo.com/admission/v1/nostr",
        capabilities: ["external-introduction-v1"]
      }
    }
  }],
  pd = {
    version: hd,
    servers: fd
  },
  dd = uc(globalThis.OZ_NETWORK ?? pd),
  ll = "oz.network.v2";

class yd {
  constructor(e, t) {
    this.id = e, this.fallback = t, this.tried = new Set(), this.current = t;
    try {
      const r = JSON.parse(localStorage.getItem(ll + "." + e) ?? "null");
      Cr(r?.url, "wss:") && Cr(r?.admission, "https:") && (this.cached = r);
    } catch {}
  }
  next() {
    const e = [this.current, this.cached, this.fallback].filter(Boolean);
    e.every(r => this.tried.has(r.url)) && this.tried.clear();
    const t = e.find(r => !this.tried.has(r.url)) ?? e[0];
    return this.tried.add(t.url), t.url;
  }
  profile(e) {
    return [this.current, this.cached, this.fallback].find(t => t?.url === e);
  }
  connected(e) {
    this.tried.clear();
    const t = this.profile(e);
    if (t) {
      this.cached = t;
      try {
        localStorage.setItem(ll + "." + this.id, JSON.stringify(t));
      } catch {}
    }
  }
  async refresh() {
    const service=(await loadBrokerManifest052(cd))?.get(this.id)?.mqtt;
    if(service)this.current=service;
  }
}

function Gd(l) {
  return l.protocol === "wss:" || location.protocol === "http:" && l.protocol === "ws:";
}

const zn = [...dd].filter(([, l]) => l.mqtt).map(([l, e]) => ({
    id: l,
    enabled: !0,
    url: e.mqtt.url,
    endpoints: new yd(l, e.mqtt)
  })),
  ul = zn.length ? void 0 : "MQTT service unavailable.",
  Vd = zn[0]?.endpoints;

class gd extends EventTarget {
  constructor() {
    super(...arguments), this.packets = {
      rx: 0,
      tx: 0
    }, this.publishBytes = {
      rx: 0,
      tx: 0
    }, this.peer = {
      signaling: {
        rx: 0,
        tx: 0
      },
      data: {
        rx: 0,
        tx: 0
      }
    }, this.observe = (e, t) => {
      this.packets[e]++, t.cmd === "publish" && (this.publishBytes[e] += typeof t.payload == "string" ? new TextEncoder().encode(t.payload).byteLength : t.payload?.byteLength ?? 0), t.cmd === "trystero-signaling" && this.peer.signaling[e]++, t.cmd === "trystero-data" && this.peer.data[e]++, this.dispatchEvent(new CustomEvent("traffic", {
        detail: e
      }));
    };
  }
  discovery(e) {
    this.dispatchEvent(new CustomEvent("traffic", {
      detail: "discovery-" + e
    }));
  }
}

function Jd(l, e, t) {
  l.observe(e, {
    cmd: "trystero-" + t
  });
}

const cc = new gd(),
  Oe = new ld(zn, cc.observe),
  Ht = zn.find(l => l.enabled)?.id;

const memoryController052 = new NetworkMemoryController052(Oe);
export {memoryController052};
controllers052.register('mqtt-connections','Secure admission, native keepalive, client-owned subscriptions and silence-driven health',()=>({connections:Oe.status().map(row=>({id:row.id,state:row.state,generation:row.generation,lastRx:row.lastRx??0,health:row.healthState??'passive',probes:row.healthProbes??0,subscriptions:row.subscriptions.length}))}));

const cs = new TextEncoder(),
  wr = new TextDecoder("utf-8", {
    fatal: !0
  }),
  Lt = /^04[a-f0-9]{128}$/,
  hc = /^[a-f0-9]{128}$/,
  fc = "/oz/private/v1/mail/",
  Gt = "oz-directed-1",
  cl = "oz-approach-1",
  hl = 2 * 1024 * 1024 - 4096,
  pc = {
    name: "ECDSA",
    hash: "SHA-256"
  },
  Bn = l => ({
    name: l,
    namedCurve: "P-256"
  }),
  ir = l => Array.from(new Uint8Array(l), e => e.toString(16).padStart(2, "0")).join(""),
  Br = l => Uint8Array.from(l.match(/../g) ?? [], e => parseInt(e, 16)),
  In = async l => ir(await crypto.subtle.digest("SHA-256", Br(l))),
  Qe = l => cs.encode(JSON.stringify(l)),
  vr = async l => fc + (await In(l));

function fl(l) {
  const e = new Uint8Array(l);
  let t = "";
  for (let r = 0; r < e.length; r += 16384) t += String.fromCharCode(...e.subarray(r, r + 16384));
  return btoa(t);
}

const pl = l => Uint8Array.from(atob(l), e => e.charCodeAt(0)),
  dl = async l => ir(await crypto.subtle.exportKey("raw", l)),
  Vt = async (l, e) => ir(await crypto.subtle.sign(pc, l, e));

async function Xr(l, e, t) {
  if (!Lt.test(l) || !hc.test(e)) return !1;
  const r = await crypto.subtle.importKey("raw", Br(l), Bn("ECDSA"), !1, ["verify"]);
  return crypto.subtle.verify(pc, r, Br(e), t);
}

const yl = new Lh({
    kem: new Dh(),
    kdf: new Fh(),
    aead: new wh()
  }),
  gl = l => crypto.subtle.importKey("raw", Br(l), Bn("ECDH"), !0, []);

function bd(l, e) {
  return l.sign === e.sign && l.box === e.box && l.server === e.server;
}

function hs(l) {
  return !!l && Lt.test(l.sign) && Lt.test(l.box) && typeof l.server == "string" && /^[a-z0-9-]{1,64}$/i.test(l.server);
}

function bl(l) {
  return l && typeof l.id == "string" && l.id.length > 0 && l.id.length <= 192 && typeof l.requestId == "string" && l.requestId.length > 0 && l.requestId.length <= 192 && typeof l.kind == "string" && /^[a-z][a-z0-9_-]{0,31}$/.test(l.kind) && Number.isSafeInteger(l.at) && l.at > 0 && Number.isSafeInteger(l.seq) && l.seq >= 0 && hs(l.from) && hs(l.to) && l.from.server === l.to.server;
}

function ml(l) {
  return Qe([l.v, l.token, l.event, l.key, l.revision, l.at, l.until, l.path, l.sign, l.box, l.group]);
}

const Nn = new Promise((l, e) => {
  const t = indexedDB.open("oz-directed-keys-v1", 1);
  t.onupgradeneeded = () => t.result.createObjectStore("keys", {
    keyPath: "id"
  }), t.onsuccess = () => l(t.result), t.onerror = () => e(t.error);
});

async function md() {
  const l = await Nn;
  return new Promise((e, t) => {
    const r = l.transaction("keys").objectStore("keys").getAll();
    r.onsuccess = () => e(r.result), r.onerror = () => t(r.error);
  });
}

async function wd(l) {
  const e = await Nn;
  return new Promise((t, r) => {
    const s = e.transaction("keys", "readwrite"),
      o = s.objectStore("keys"),
      i = o.get(l.id);
    let n;
    i.onsuccess = () => {
      n = i.result ?? l, i.result || o.add(n);
    }, s.oncomplete = () => t(n), s.onabort = () => r(s.error ?? Error("Private keys could not be saved."));
  });
}

class vd extends EventTarget {
  localAddresses052 = new Map();
  addressProofs052 = new Map();
  restoredAddresses052 = new WeakMap();
  groupProofs052 = new Map();
  notifiedAddress052 = new Map();
  recoveryTimers052 = new Map();
  recoveryCaps052 = {personas:32,endpoints:256};
  recoveryStats052 = {requests:0,pages:0,records:0,completed:0,errors:0};
  serverProtocols052 = new Map();
  policyCalls052 = new Map();
  policyVersions052 = new Map();
  policyRetryTimers052 = new Map();
  recoverySchedule052 = new Map();
  recoveryRows052 = new Map();
  cleanupKeys052 = new Map();
  recoveryCursors052 = new Map();
  recoveryOwners052 = new Map();
  endpointChanges052 = new BroadcastChannel('oz-private-endpoints-052');
  recoveryVersions052 = new Map();
  constructor() {
    super(), this.keys = new Map(), this.mail = new Map(), this.generating = new Map(), this.leases = new Map(), this.grants = new Map(), this.proofs = new Map(), this.busy = 0, this.calls = new Map(), this.recovering = new Map(), this.connected = new Map(), this.interval = 3e5, this.consolidationTimer = 0, this.latestAvailable = "", this.ready = md().then(e => {
      for (const t of e) this.remember(t);
    }), this.ready.catch(() => {}), Oe.addEventListener("message", e => {
      const t = e.detail;
      if (t.retain || !t.payload?.length || t.payload.length > hl) return;
      if (t.topic === "/oz/time/v1/reply") {
        try {
          const o = JSON.parse(wr.decode(t.payload));
          if (o.kind === "oz.time.policy" && Number.isSafeInteger(o.interval) && o.interval > 0) {
            const pending = o.nonce && this.calls.get(o.nonce);
            if (pending?.server === t.server) pending.finish(o);
            else if (!o.nonce && this.online(t.server)) {
              if (this.acceptRecoveryPolicy052(o, t.server)) this.dispatchEvent(new CustomEvent('policy', {detail: {server: t.server}}));
            }
            return;
          }
          const i = this.calls.get(o.nonce);
          i?.server === t.server && i.finish(o);
        } catch {}
        return;
      }
      if (this.busy >= 48) return;
      const r = t.topic.startsWith(fc);
      if (!r && !((t.topic.startsWith("/oz/geohash/") || /^oz:spot:[a-f0-9]{32}$/.test(t.topic)) && t.payload.length <= 4096 && new TextDecoder().decode(t.payload.subarray(0, 48)).startsWith('{"v":"oz-approach-1",'))) return;
      const s = Oe.status().find(o => o.id === t.server);
      !s || !s.subscriptions.some(o => o.topic === t.topic && o.status === "acknowledged") || (this.busy++, (r ? this.open(t) : this.acceptCompanion(t)).catch(() => {}).finally(() => {
        this.busy--;
      }));
    });
    this.endpointChanges052.onmessage=async () => {
      try {
        await this.ready;
        const disk=await md(), ids=new Set(disk.map(endpoint=>endpoint.id));
        for(const row of this.keys.values())if(!ids.has(row.id))this.removeLocalEndpoint052(row);
        for(const row of disk)if(!this.keys.has(row.id))this.remember(row);
        this.scheduleConsolidation?.();
      } catch(error){this.recoveryError052=error.message;}
    };
    this.cleanup052 = new CustodyCleanupController052({
      store: {load: async limit => { await this.ready; return cleanupStorage052.load(limit); }, write: cleanupStorage052.write, exists: cleanupStorage052.exists},
      endpoint: (owner, key) => this.cleanupEndpoint052(owner, key),
      policy: server => this.serverProtocols052.get(server),
      connected: server => this.online(server) && this.serverProtocols052.get(server)?.generation === this.connectionGeneration052(server),
      send: (server, items, active) => this.dropBatchCall052(server, items, active)
    });
  }
  receive(e) {
    this.consumer = e;
  }
  remember(e) {
    ut.has(e.owner) || (this.keys.set(e.id, e), e.role !== "presentation" && (this.mail.set(e.mailbox, e), this.cleanupKeys052.set(e.route.sign, e), this.leases.has(e.mailbox) || this.leases.set(e.mailbox, Oe.subscribe({
      owner: "private-mail",
      topic: e.mailbox,
      qos: 1
    }))));
  }
  async endpoint(e, t, r, s) {
    if (!e || !r) throw Error("Missing private route binding.");
    await this.ready, Tn(e);
    const o = JSON.stringify([e, t, r]),
      i = this.keys.get(o);
    if (i) return i;
    const n = this.generating.get(o);
    if (n) return n;
    const u = (async () => {
      const h = s ? void 0 : await crypto.subtle.generateKey(Bn("ECDSA"), !1, ["sign", "verify"]),
        p = await crypto.subtle.generateKey(Bn("ECDH"), !1, ["deriveBits"]),
        g = s?.publicKey ?? (await dl(h.publicKey)),
        m = await wd({
          id: o,
          owner: e,
          role: t,
          route: {
            sign: g,
            box: await dl(p.publicKey)
          },
          signer: s?.privateKey ?? h.privateKey,
          decryptor: p.privateKey,
          mailbox: await vr(g)
        });
      this.remember(m); this.endpointChanges052.postMessage('changed'); return m;
    })();
    this.generating.set(o, u);
    try {
      return await u;
    } finally {
      this.generating.delete(o);
    }
  }
  hasEndpoint(e, t) {
    return !!t && [...this.keys.values()].some(r => r.owner === e && r.route.sign === t.sign && r.route.box === t.box);
  }
  removeLocalEndpoint052(row) {
    this.keys.delete(row.id); this.grants.delete(row.id);
    if(this.mail.get(row.mailbox)?.id!==row.id)return;
    this.mail.delete(row.mailbox); this.cleanupKeys052.delete(row.route.sign);
    this.leases.get(row.mailbox)?.();this.leases.delete(row.mailbox);
  }
  async dropPairs(e, t) {
    await this.ready;
    const r = [...this.keys.values()].filter(o => o.owner === e && o.role === "pair" && t.includes(o.route.sign)),
      s = await Nn;
    await new Promise((o, i) => {
      const n = s.transaction("keys", "readwrite");
      for (const a of r) n.objectStore("keys").delete(a.id);
      n.oncomplete = () => o(), n.onabort = () => i(n.error);
    });
    for (const o of r) this.removeLocalEndpoint052(o);
    if(r.length)this.endpointChanges052.postMessage('changed');
    await this.cleanup052.discardOwner(e, t);
  }
  async forgetOwner(e) {
    await this.ready, await Promise.allSettled([...this.generating].filter(([r]) => JSON.parse(r)[0] === e).map(([, r]) => r));
    for (const row of this.keys.values()) if(row.owner===e)this.removeLocalEndpoint052(row);
    const t = await Nn;
    await new Promise((r, s) => {
      const o = t.transaction("keys", "readwrite"),
        i = o.objectStore("keys").openCursor();
      i.onsuccess = () => {
        const n = i.result;
        n && (n.value.owner === e && n.delete(), n.continue());
      }, o.oncomplete = () => r(), o.onabort = () => s(o.error);
    });
    this.endpointChanges052.postMessage('changed');
    await this.cleanup052.discardOwner(e);
  }
  async signExternal(e, t, r) {
    const s = this.mail.get(await vr(t.sign));
    if (!s || s.owner !== e || s.route.box !== t.box || s.role !== "pair") throw Error("Sender identity unavailable.");
    return Vt(s.signer, r);
  }
  async pair(e, t, r) {
    return {
      ...(await this.endpoint(e, "pair", t)).route,
      server: r
    };
  }
  async presentationProof(e, t, r) {
    if (!(r && [...this.grants].some(([a, u]) => this.keys.get(a)?.owner === e && u.grouped && u.origin.key === r.key && u.valid())) || !hs(t)) return;
    return this.privatePresentationProof(e,t);
  }
  async privatePresentationProof(e,t){
    // Called only by a reviewed INTRO or the explicit disclosure transaction.
    const o = this.mail.get(await vr(t.sign));
    if (!o || o.owner !== e || o.route.box !== t.box || !["scope","pair"].includes(o.role)) return;
    const i = await this.endpoint(e, "presentation", "selected"),
      n = Qe(["oz-private-persona-1", t.sign, t.box, i.route.sign]);
    return {
      key: i.route.sign,
      signature: await Vt(i.signer, n)
    };
  }
  async verifyPresentation(e, t) {
    if (!(!t || !Lt.test(t.key))) try {
      if (await Xr(t.key, t.signature, Qe(["oz-private-persona-1", e.sign, e.box, t.key]))) return "persona:" + (await In(t.key));
    } catch {}
  }
  async addressMaterial(owner,identity,event,grouped,current) {
    if(event.action!=='upsert'||!current())return;
    const endpoint=await this.endpoint(owner,'scope',identity.token,identity);
    const presentation=grouped&&event.expression?.name?await this.endpoint(owner,'presentation','selected'):undefined;
    const group=presentation?.route.sign??'', cacheKey=JSON.stringify([endpoint.id,event.key,event.revision,group]);
    let pending=this.localAddresses052.get(cacheKey);
    if(!pending){
      pending=(async()=>({
        v:'oz-address-1',box:endpoint.route.box,group,
        groupSig:presentation?await Vt(presentation.signer,Qe(['oz-address-1',identity.publicKey,endpoint.route.box,event.key,event.revision,group])):''
      }))();
      if(this.localAddresses052.size>=1024)this.localAddresses052.delete(this.localAddresses052.keys().next().value);
      this.localAddresses052.set(cacheKey,pending);
      pending.catch(()=>{if(this.localAddresses052.get(cacheKey)===pending)this.localAddresses052.delete(cacheKey);});
    }
    const material=await pending;
    if(!current())return;
    const previous=this.grants.get(endpoint.id);
    this.grants.set(endpoint.id,{origin:{token:event.token,key:event.key,revision:event.revision},grouped:!!presentation,valid:current});
    if(this.selectors&&!previous)this.scheduleConsolidation?.();
    return material;
  }
  groupBinding053(event){
    const intro=event.intro;
    return JSON.stringify([event.publicKey,intro.box,event.key,event.revision,intro.group,intro.groupSig]);
  }
  async groupIdentity053(event,binding=this.groupBinding053(event)){
    const intro=event.intro;
    let groupId='';
    if(intro.group){
      if(!event.expression?.name)return null;
      let proof=this.groupProofs052.get(binding);
      if(!proof){
        proof=Xr(intro.group,intro.groupSig,Qe(['oz-address-1',event.publicKey,intro.box,event.key,event.revision,intro.group]))
          .then(async valid=>valid?'persona:'+await In(intro.group):'');
        if(this.groupProofs052.size>=2048)this.groupProofs052.delete(this.groupProofs052.keys().next().value);
        this.groupProofs052.set(binding,proof);
      }
      groupId=await proof;if(!groupId)return null;
    }else if(intro.groupSig!=='')return null;
    return groupId;
  }
  async observeAddress(event,server,path,expires=Number.MAX_SAFE_INTEGER,verified=false,notify=true) {
    if(!event?.intro||event.action!=='upsert'||!server||expires<=Date.now())return;
    if(!verified&&!(await Qn(Qe(event),path,false,event.at)))return;
    const intro=event.intro;
    if(intro.v!=='oz-address-1'||!Lt.test(intro.box)||!Lt.test(event.publicKey))return;
    const binding=this.groupBinding053(event);
    const groupId=await this.groupIdentity053(event,binding);
    if(groupId===null)return;
    if(this.addressProofs052.size>=8192&&!this.addressProofs052.has(event.sig))this.addressProofs052.delete(this.addressProofs052.keys().next().value);
    this.addressProofs052.set(event.sig,{route:{sign:event.publicKey,box:intro.box,server},groupId,expires,binding});
    // Discovering or changing a scoped address can unblock pending UI work. A
    // renewal installs its own signature mapping without waking all outboxes.
    const scope=JSON.stringify([server,event.publicKey,event.key]);
    if(this.notifiedAddress052.get(scope)!==binding){
      if(this.notifiedAddress052.size>=2048)this.notifiedAddress052.delete(this.notifiedAddress052.keys().next().value);
      this.notifiedAddress052.set(scope,binding);
      if(notify)this.dispatchEvent(new Event('change'));
    }
    return this.addressProofs052.get(event.sig);
  }
  introduction(owner,target,work,{signal,cardDigest=""}={}) {
    const key=JSON.stringify([owner,target.peerKey,target.origin?.key,target.origin?.token,target.origin?.revision,target.route?.server,target.route?.sign,target.route?.box,cardDigest]);
    return introController052.run(key,async abort=>{
      Tn(owner);abort.throwIfAborted();
      // A remembered route is a hint until INTRO authenticates the exact
      // signed participation, scoped endpoint and optional Persona proof.
      let route;
      if(target.event?.intro){
        const path=target.origin?.path??(target.event.kind==='spot-enrol'?target.event.key:'/oz/geohash/'+target.event.prefix+'/'+target.event.hash);
        route=(await this.observeAddress(target.event,target.route.server,path))?.route;
      }else route=this.address(target.event);
      if(!route||!bd(route,target.route))throw Error('The authorized Introduction address changed.');
      abort.throwIfAborted();return work(abort);
    },{signal,settleWorkOnAbort:true});
  }
  // Legacy companions are read only during coordinated 051/052 migration.
  isOriginCurrent(e, t, r) {
    if (!r || !t || !r.token || !Number.isSafeInteger(r.revision)) return !1;
    const s = JSON.stringify([e, "scope", r.token]),
      o = this.keys.get(s),
      i = this.grants.get(s);
    return !!o && !!i && o.route.sign === t.sign && o.route.box === t.box && i.origin.key === r.key && i.origin.revision === r.revision && i.valid();
  }
  async rememberProof(e, t, r, s, o) {
    !r || r.event !== s.sig || r.at !== s.at || o <= Date.now() || (await this.acceptCompanion({
      server: e,
      topic: t,
      payload: Qe(r),
      retain: !1
    }, o, s.at));
  }
  async acceptCompanion(e, t, r = Date.now()) {
    const s = JSON.parse(wr.decode(e.payload)),
      o = r;
    if (s?.v !== cl || s.path !== e.topic || !hc.test(s.event) || !Number.isSafeInteger(s.at) || !Number.isSafeInteger(s.until) || s.at > o + 5e3 || s.until <= o || s.until <= s.at || (e.topic === s.key && /^oz:spot:[a-f0-9]{32}$/.test(s.key) ? s.until !== Number.MAX_SAFE_INTEGER || o - s.at > 45e3 : s.until - s.at > 45e3) || !Lt.test(s.sign) || !Lt.test(s.box) || !/^[a-f0-9]{64}$/.test(s.token) || s.token !== (await In(s.sign))) return;
    const i = ml(s);
    if (!(await Xr(s.sign, s.sig, i)) || (s.group ? !(await Xr(s.group, s.groupSig, i)) : s.groupSig !== "")) return;
    const n = s.group ? "persona:" + (await In(s.group)) : "";
    for (const [u, h] of this.proofs) (h.expires ?? h.proof.until) <= Date.now() && this.proofs.delete(u);
    if (this.proofs.size >= 8192 && !this.proofs.has(s.event) || this.proofs.has(s.event) && !t) return;
    this.proofs.set(s.event, {
      proof: s,
      route: {
        sign: s.sign,
        box: s.box,
        server: e.server
      },
      groupId: n,
      expires: t
    });
    const a = [...this.proofs.values()].some(u => u.proof.event !== s.event && u.route.sign === s.sign && !u.expires && u.proof.until > o);
    this.latestAvailable = !t && !a ? s.sign : "", this.dispatchEvent(new Event("change")), this.latestAvailable = "";
  }
  verified(e) {
    const inline=e&&(this.addressProofs052.get(e.sig)??this.restoredAddresses052.get(e));
    if(inline&&e.action==='upsert'&&inline.expires>Date.now()&&inline.route.sign===e.publicKey&&inline.route.box===e.intro?.box)return inline;
    const t = e && this.proofs.get(e.sig),
      r = t?.proof;
    if (t && r && e.action === "upsert" && (t.expires ?? e.until) > Date.now() && r.until === e.until && r.at === e.at && r.token === e.token && r.sign === e.publicKey && r.revision === e.revision && r.key === e.key && (!r.group || e.expression?.name)) return t;
  }
  address(e) {
    return this.verified(e)?.route;
  }
  peerId(e) {
    return this.verified(e)?.groupId || e.token;
  }
  newlyOnline(e) {
    return !!this.latestAvailable && this.latestAvailable === e.sign;
  }
  online(e) {
    return navigator.onLine && Oe.status().some(t => t.id === e && ["READY", "CONNECTED", "RESTORING"].includes(t.state));
  }
  async seal(e, t) {
    if (await this.ready, !bl(t)) throw Error("Invalid private event binding.");
    const r = this.mail.get(await vr(t.from.sign));
    if (!r || r.owner !== e || r.route.box !== t.from.box) throw Error("Private sender is unavailable.");
    const s = await vr(t.to.sign),
      o = Qe([Gt, t.id, t.kind, t.requestId, [t.from.sign, t.from.box], [t.to.sign, t.to.box], t.at, t.seq, t.data]);
    if (o.length > 105e4) throw Error("Private payload is too large.");
    const i = await Vt(r.signer, o),
      n = Qe([fl(o), i]),
      a = Qe([Gt, s]),
      u = await yl.createSenderContext({
        recipientPublicKey: await gl(t.to.box),
        info: a
      }),
      h = ir(u.enc),
      p = await u.seal(n, Qe([Gt, s, h])),
      g = JSON.stringify([Gt, h, fl(p)]);
    if (g.length > hl) throw Error("Private payload exceeds broker capacity.");
    return Tn(e), {
      k: r,
      to: s,
      payload: g
    };
  }
  async send(e, t, signal) {
    signal?.throwIfAborted();
    const {
      to: r,
      payload: s
    } = await this.seal(e, t);
    signal?.throwIfAborted();
    await Oe.publish({
      server: t.to.server,
      topic: r,
      signal,
      qos: 1,
      payload: s,
      timeout: 8e3
    });
  }
  async call(e, t, r, s = {}) {
    const policyGeneration = t === 'policy' ? this.connectionGeneration052(e) : '';
    const policyVersion = this.policyVersions052.get(e) ?? 0;
    const o = crypto.randomUUID(),
      i = Date.now(),
      n = r?.route.sign ?? "",
      {
        to: a = "",
        id: u = "",
        sealed: h = "",
        cursor: p = ""
      } = s,
      g = ir(await crypto.subtle.digest("SHA-256", cs.encode(h))),
      m = r ? await Vt(r.signer, Qe(["oz-time-1", t, o, i, n, a, u, g, p])) : "";
    if (this.calls.size >= 48) throw Error("Retrieval busy");
    let d;
    const w = new Promise((_, A) => {
      this.calls.set(o, {
        server: e,
        finish: v => v.ok ? _(v) : A(Error(v.error ?? "Relay rejected operation"))
      }), d = window.setTimeout(() => A(Error("Relay receipt unavailable")), 6500);
    });
    try {
      const [, _] = await Promise.all([Oe.publish({
        server: e,
        topic: "/oz/time/v1/request",
        qos: 1,
        payload: JSON.stringify({
          op: t,
          nonce: o,
          at: i,
          key: n,
          to: a,
          id: u,
          sealed: h,
          cursor: p,
          sig: m
          ,...(t==='policy'?{clientProtocol:'OZ-052'}:{})
        }),
        timeout: 6500
      }), w]);
      if (t === 'policy') {
        if (policyGeneration !== this.connectionGeneration052(e)) throw Error('Policy connection generation changed.');
        // A newer passive update received during the initial request wins.
        if ((this.policyVersions052.get(e) ?? 0) === policyVersion || this.serverProtocols052.get(e)?.generation !== policyGeneration) this.acceptRecoveryPolicy052(_, e);
      }
      return _;
    } finally {
      clearTimeout(d), this.calls.delete(o);
    }
  }
  async custodyId052(t) {
    const id=t.kind==='ack' ? 'receipt:'+t.data.eventId+':'+t.data.result : t.id;
    const digest=ir(await crypto.subtle.digest('SHA-256',Qe([t.from.sign,t.to.sign,t.requestId,id])));
    return String(t.at).padStart(16,'0')+String(t.seq).padStart(16,'0')+digest;
  }
  async deposit(e, t) {
    const {
        k: r,
        payload: s
      } = await this.seal(e, t),
      n = await this.custodyId052(t);
    return (await this.call(t.to.server, "put", r, {
      id: n,
      to: t.to.sign,
      sealed: s
    })).expires;
  }
  releaseRecoveryOwner052(server) {
    const lease=this.recoveryOwners052.get(server);
    if(!lease)return;
    this.recoveryOwners052.delete(server);lease.abort.abort();lease.release?.();
  }
  async ownsRecovery052(server,generation,personas) {
    // Only equivalent authorized selections share scheduled work. A lock is
    // released by the browser if its owning document disappears.
    const basis=JSON.stringify([server,personas.map(persona=>[persona.id,persona.endpoints.map(endpoint=>{
      const grant=this.grants.get(endpoint.id);
      return grant?.valid() ? [endpoint.route.sign,grant.origin.key,grant.origin.revision] : endpoint.route.sign;
    })])]);
    let existing=this.recoveryOwners052.get(server);
    if(existing?.generation===generation && existing.basis===basis)return existing.held;
    this.releaseRecoveryOwner052(server);
    const lease={generation,basis,held:false,abort:new AbortController()};
    this.recoveryOwners052.set(server,lease);
    const name='oz-private-recovery-052/'+ir(await crypto.subtle.digest('SHA-256',cs.encode(basis)));
    if(lease.abort.signal.aborted)return false;
    void navigator.locks.request(name,{signal:lease.abort.signal},async()=>{
      if(lease.abort.signal.aborted)return;
      lease.held=true;
      // The active owner refreshes pending encrypted cleanup on takeover,
      // including records admitted by a tab that has already closed.
      try {await this.cleanup052.reload(server);}catch(error){this.recoveryError052=error.message;}
      if(lease.abort.signal.aborted)return;
      this.scheduleOwner052?.(server);
      await new Promise(resolve=>{lease.release=resolve;});
    }).catch(error=>{if(!lease.abort.signal.aborted)this.recoveryError052=error.message;});
    return false;
  }
  async consolidateFor(e, t, periodic=false) {
    await this.ready;
    const owners=[...new Set(e)].filter(owner=>typeof owner==='string'&&!ut.has(owner)).sort();
    const keys=[...this.mail.values()].filter(endpoint=>owners.includes(endpoint.owner)).sort((a,b)=>a.route.sign.localeCompare(b.route.sign));
    const personas=owners.map(id=>({id,endpoints:keys.filter(endpoint=>endpoint.owner===id)})).filter(persona=>persona.endpoints.length);
    if(!personas.length){
      if(periodic && t)this.releaseRecoveryOwner052(t);
      return;
    }
    const brokers = Oe.status().filter(row => (!t || row.id === t) && this.online(row.id));
    const outcomes = await Promise.allSettled(brokers.map(async server => {
      await this.ensureProtocol052(server.id);
      const limits=this.serverProtocols052.get(server.id)?.limits??this.recoveryCaps052;
      if(personas.length>limits.personas||keys.length>limits.endpoints)throw Error('The selected Persona consolidation exceeds '+server.id+'’s advertised authorization capacity.');
      const generation=JSON.stringify([server.generation??0,server.lastConnection]);
      const jobKey=JSON.stringify([server.id,generation,personas.map(persona=>[persona.id,persona.endpoints.map(endpoint=>endpoint.route.sign)])]);
      if(periodic && !await this.ownsRecovery052(server.id,generation,personas))return;
      if(this.recovering.has(jobKey))return this.recovering.get(jobKey);
      if(this.recovering.size>=48)throw Error('Private consolidation busy.');
      const active=()=>Oe.status().some(row=>row.id===server.id&&Jt(row.state)&&JSON.stringify([row.generation??0,row.lastConnection])===generation)&&keys.every(endpoint=>this.mail.get(endpoint.mailbox)===endpoint&&!ut.has(endpoint.owner));
      const work=(async()=>{
        let cursor=this.recoveryCursors052.get(jobKey) ?? '';
        const visited=new Set(), byKey=new Map(keys.map(endpoint=>[endpoint.route.sign,endpoint]));
        let failedRows=0;
        for(let page=0;page<64;page++){
          if(!active())throw Error('Consolidation connection or Persona authorization changed.');
          const response=await this.consolidateCall052(server.id,personas,cursor,active);this.recoveryStats052.pages++;
          if(!active())throw Error('Consolidation generation changed.');
          for(const item of response.rows??[]){
            const endpoint=byKey.get(item?.key),record=item?.record;
            if(!endpoint||endpoint.owner!==item.persona||!Number.isSafeInteger(record?.expires)||record.expires<=Date.now()||typeof record.sealed!=='string'||!/^[a-f0-9]{96}$/.test(record.id))continue;
            if(!active())throw Error('Consolidation authorization changed.');
            try { await this.recoverRow052(server.id, endpoint, record, active); }
            catch { failedRows++; }
          }
          const next=response.next??'';
          if(response.complete===true&&!next){
            this.recoveryCursors052.delete(jobKey);
            if(failedRows)throw Error('Private recovery deferred '+failedRows+' object(s); custody is preserved.');
            this.recoveryStats052.completed++;this.recoveryError052='';return;
          }
          if(!next||visited.has(next)||next.length>4096)throw Error('Invalid consolidation continuation.');
          visited.add(next);cursor=next;
        }
        if(this.recoveryCursors052.size>=48&&!this.recoveryCursors052.has(jobKey))this.recoveryCursors052.delete(this.recoveryCursors052.keys().next().value);
        this.recoveryCursors052.set(jobKey,cursor);
        throw Error('Consolidation page budget reached; the next cycle continues from its signed cursor.');
      })();
      this.recovering.set(jobKey,work);
      try{await work;}catch(error){this.recoveryStats052.errors++;this.recoveryError052=error.message;throw error;}finally{this.recovering.delete(jobKey);}
    }));
    const failed=outcomes.find(result=>result.status==='rejected');
    if(failed)throw failed.reason;
  }
  async recoverRow052(server, endpoint, record, active) {
    const key=await this.cleanup052.keyFor(server,endpoint,record.id);
    await this.cleanup052.ready;
    if(this.cleanup052.pending.has(key))return;
    if(this.recoveryRows052.has(key))return this.recoveryRows052.get(key);
    if(this.recoveryRows052.size>=48)throw Error('Private processing busy.');
    const work=(async()=>{
      if(!active())throw Error('Private authorization changed.');
      const processed=await this.open({server,topic:endpoint.mailbox,payload:cs.encode(record.sealed),retain:false},true,record);
      if(processed===true){
        await this.cleanup052.enqueue(server,endpoint,record,key);
        this.recoveryStats052.records++;
      }
    })();
    this.recoveryRows052.set(key,work);
    try{return await work;}finally{this.recoveryRows052.delete(key);}
  }
  connectionGeneration052(server) {
    const row = Oe.status().find(row => row.id === server);
    return JSON.stringify([row?.generation ?? 0, row?.lastConnection]);
  }
  cleanupEndpoint052(owner, key) {
    if (ut.has(owner)) return;
    const endpoint = this.cleanupKeys052.get(key);
    return endpoint?.owner === owner ? endpoint : undefined;
  }
  acceptRecoveryPolicy052(response, server) {
    if (!server) return;
    const generation = this.connectionGeneration052(server);
    const bounded = (value, fallback, maximum) => Number.isSafeInteger(value) && value > 0 ? Math.min(maximum, value) : fallback;
    const capabilities = Array.isArray(response.capabilities) ? response.capabilities.filter(value => typeof value === 'string').slice(0, 64) : [];
    const previous = this.serverProtocols052.get(server);
    const sameGeneration = previous?.generation === generation;
    const policy = {
      memoryBroadcastSeconds: bounded(response.memoryBroadcastSeconds, 15, 3600),
      generation, protocol: response.protocol ?? 'legacy', supported: capabilities.includes('persona-consolidation-v2'), capabilities,
      revision: typeof response.policyRevision === 'string' ? response.policyRevision.slice(0, 128) : '',
      intervalMs: bounded(response.interval, 300, 86400) * 1000,
      limits: {personas: bounded(response.consolidatePersonas, 32, 128), endpoints: bounded(response.consolidateEndpoints, 256, 1024)},
      dropBatchEndpoints: bounded(response.dropBatchEndpoints, 32, 256), dropBatchIDs: bounded(response.dropBatchIDs, 128, 1024),
      privateRetentionSeconds: bounded(response.privateRetentionSeconds, 604800, 31536000),
      responseRows: bounded(response.responseRows, 32, 256), responseBytes: bounded(response.responseBytes, 1048576, 2097152)
    };
    this.serverProtocols052.set(server, policy);
    this.policyVersions052.set(server, (this.policyVersions052.get(server) ?? 0) + 1);
    this.interval = policy.intervalMs; this.recoveryCaps052 = {...policy.limits};
    const memorySupported = caps => caps.includes('shared-memory-v1') || caps.includes('shared-network-memory-v1');
    if (!sameGeneration || previous.memoryBroadcastSeconds !== policy.memoryBroadcastSeconds || memorySupported(previous.capabilities) !== memorySupported(capabilities)) {
      memoryController052.serverPolicy(server, generation, capabilities, policy.memoryBroadcastSeconds);
    }
    if (!sameGeneration || previous.dropBatchIDs !== policy.dropBatchIDs || previous.dropBatchEndpoints !== policy.dropBatchEndpoints || previous.capabilities.includes('cleanup-batch') !== capabilities.includes('cleanup-batch')) this.cleanup052?.wake(server);
    return !sameGeneration || previous.intervalMs !== policy.intervalMs || previous.supported !== policy.supported;
  }
  async ensureProtocol052(server) {
    const generation = this.connectionGeneration052(server);
    if (this.serverProtocols052.get(server)?.generation !== generation) {
      let pending = this.policyCalls052.get(server);
      if (pending?.generation !== generation) {
        pending = {generation};
        pending.promise = this.call(server, 'policy').finally(() => {
          if (this.policyCalls052.get(server) === pending) this.policyCalls052.delete(server);
        });
        this.policyCalls052.set(server, pending);
      }
      await pending.promise;
    }
    if (generation !== this.connectionGeneration052(server)) throw Error('Policy connection generation changed.');
    if (!this.serverProtocols052.get(server)?.supported) {
      this.recoveryError052 = 'SERVER-052 is required for coordinated Persona consolidation. Pending private objects remain preserved.';
      throw Error(this.recoveryError052);
    }
  }
  async consolidateCall052(server,personas,cursor,active){
    const nonce=crypto.randomUUID(),at=Date.now();
    const list=personas.map(persona=>[persona.id,persona.endpoints.map(endpoint=>endpoint.route.sign)]);
    const digest=ir(await crypto.subtle.digest('SHA-256',Qe(list)));
    const proofs=await Promise.all(personas.map(async persona=>({id:persona.id,endpoints:await Promise.all(persona.endpoints.map(async endpoint=>({key:endpoint.route.sign,sig:await Vt(endpoint.signer,Qe(['oz-time-2','consolidate',nonce,at,persona.id,endpoint.route.sign,digest,cursor]))})))})));
    if(!active())throw Error('Private authorization changed before submission.');
    if(this.calls.size>=48)throw Error('Private consolidation busy');
    let timer;const reply=new Promise((resolve,reject)=>{this.calls.set(nonce,{server,finish:response=>response.ok?resolve(response):reject(Error(response.error??'Consolidation unavailable'))});timer=setTimeout(()=>reject(Error('Consolidation response deadline')),10000);});
    try{
      this.recoveryStats052.requests++;
      const [,response]=await Promise.all([Oe.publish({server,topic:'/oz/time/v1/request',qos:1,timeout:10000,payload:JSON.stringify({v:'oz-time-2',op:'consolidate',nonce,at,personas:proofs,cursor})}),reply]);
      if(response.v!=='oz-time-2'||response.op!=='consolidate'||!Array.isArray(response.rows)||response.rows.length>256)throw Error('Invalid consolidated response');
      return response;
    }finally{clearTimeout(timer);this.calls.delete(nonce);}
  }
  async dropBatchCall052(server, groups, authorized) {
    const generation = this.connectionGeneration052(server), nonce = crypto.randomUUID(), at = Date.now();
    const list = groups.map(({endpoint, ids}) => [endpoint.route.sign, ids]);
    const digest = ir(await crypto.subtle.digest('SHA-256', Qe(list)));
    const items = await Promise.all(groups.map(async ({endpoint, ids}) => ({
      key: endpoint.route.sign, ids,
      sig: await Vt(endpoint.signer, Qe(['oz-time-2', 'drop-batch', nonce, at, endpoint.route.sign, digest]))
    })));
    if (!authorized() || generation !== this.connectionGeneration052(server)) throw Error('Private cleanup connection or ownership changed.');
    if (this.calls.size >= 48) throw Error('Private cleanup busy');
    let timer;
    const reply = new Promise((resolve, reject) => {
      this.calls.set(nonce, {server, finish: response => response.ok ? resolve(response) : reject(Error(response.error ?? 'Private cleanup rejected'))});
      timer = setTimeout(() => reject(Error('Private cleanup response deadline')), 10000);
    });
    try {
      const [, response] = await Promise.all([Oe.publish({server, topic: '/oz/time/v1/request', qos: 1, timeout: 10000, payload: JSON.stringify({v: 'oz-time-2', op: 'drop-batch', nonce, at, items})}), reply]);
      if (generation !== this.connectionGeneration052(server)) throw Error('Private cleanup connection generation changed.');
      if (response.v !== 'oz-time-2' || response.op !== 'drop-batch') throw Error('Invalid private cleanup response');
      return response;
    } finally { clearTimeout(timer); this.calls.delete(nonce); }
  }
  startRecovery(e) {
    if(this.selectors){this.selectors=e;this.scheduleConsolidation?.();return;}
    this.selectors = e, Oe.subscribe({
      owner: "private-custody",
      topic: "/oz/time/v1/reply",
      qos: 1
    });
    const interval = server => this.serverProtocols052.get(server)?.intervalMs ?? 300000;
    const schedule = (server, delay, reason) => {
      clearTimeout(this.recoveryTimers052.get(server));
      const version = (this.recoveryVersions052.get(server) ?? 0) + 1;
      this.recoveryVersions052.set(server, version);
      this.recoverySchedule052.set(server, {at: Date.now() + delay, reason});
      this.recoveryTimers052.set(server, setTimeout(() => void run(server, version), delay));
    };
    const run = async (server, version) => {
      this.recoveryTimers052.delete(server); this.recoverySchedule052.delete(server);
      const generation = this.connected.get(server);
      if (!generation || !this.online(server)) return;
      try { await this.consolidateFor(this.selectors(), server, true); }
      catch (error) { this.recoveryError052 = error.message; }
      finally {
        // A passive policy update or new generation already owns its new timer.
        const policy = this.serverProtocols052.get(server);
        if (this.connected.get(server) === generation && this.recoveryVersions052.get(server) === version && this.online(server) && policy?.generation === generation && policy.supported === true) schedule(server, interval(server) * (.9 + Math.random() * .2), 'periodic');
      }
    };
    this.scheduleOwner052=server=>{if(this.connected.has(server))schedule(server,0,'owner');};
    this.scheduleConsolidation = () => {
      for (const server of this.connected.keys()) {
        const pending=this.recoverySchedule052.get(server);
        if(pending && pending.at<=Date.now()+3000)continue;
        schedule(server, 500 + Math.random() * 2500, 'endpoint-change');
      }
    };
    const initialPolicy = async (server, generation, attempt = 0) => {
      this.policyRetryTimers052.delete(server);
      if (this.connected.get(server) !== generation) return;
      try {
        await this.ensureProtocol052(server);
        if (this.connected.get(server) !== generation) return;
        if (this.recoverySchedule052.get(server)?.reason !== 'policy') schedule(server, 500 + Math.random() * 2500, 'reconnect');
        this.cleanup052.wake(server);
      } catch (error) {
        this.recoveryError052 = error.message;
        const policy = this.serverProtocols052.get(server);
        if (this.connected.get(server) === generation && attempt < 2 && !(policy?.generation === generation && policy.supported === false)) this.policyRetryTimers052.set(server, setTimeout(() => void initialPolicy(server, generation, attempt + 1), (2000 * 2 ** attempt) * (.9 + Math.random() * .2)));
      }
    };
    const r = () => {
        for (const s of Oe.status()) {
          if (!(this.online(s.id) && s.subscriptions.some(i => i.topic === "/oz/time/v1/reply" && i.status === "acknowledged"))) {
            this.releaseRecoveryOwner052(s.id); this.connected.delete(s.id); clearTimeout(this.recoveryTimers052.get(s.id)); this.recoveryTimers052.delete(s.id); this.recoverySchedule052.delete(s.id); clearTimeout(this.policyRetryTimers052.get(s.id)); this.policyRetryTimers052.delete(s.id); this.cleanup052.suspend(s.id);
            continue;
          }
          const generation = this.connectionGeneration052(s.id);
          if (this.connected.get(s.id) !== generation) {
            this.releaseRecoveryOwner052(s.id);
            clearTimeout(this.recoveryTimers052.get(s.id)); this.recoveryTimers052.delete(s.id); this.recoverySchedule052.delete(s.id);
            clearTimeout(this.policyRetryTimers052.get(s.id)); this.policyRetryTimers052.delete(s.id);
            this.connected.set(s.id, generation); this.dispatchEvent(new Event('available'));
            // Policy is retrieved once per connection. Later changes arrive on
            // the same subscribed reply channel, independently of consolidation.
            void initialPolicy(s.id, generation);
          }
        }
      };
    this.addEventListener("policy", event => {
      const servers = event.detail?.server ? [event.detail.server] : [...this.connected.keys()];
      for (const server of servers) if (this.connected.has(server)) {
        const pending=this.recoverySchedule052.get(server);
        if (!this.serverProtocols052.get(server)?.supported) {
          clearTimeout(this.recoveryTimers052.get(server));this.recoveryTimers052.delete(server);this.recoverySchedule052.delete(server);
        } else if (!pending || !['endpoint-change','reconnect'].includes(pending.reason) || !this.selectors().length) {
          schedule(server, interval(server) * (.9 + Math.random() * .2), 'policy');
        }
      }
    }), Oe.addEventListener("status", r), r();
    controllers052.register('persona-consolidation','Authenticated Persona-list recovery with passive policy updates and independent timers',()=>({state:this.recovering.size?'active':this.recoveryError052?'error':'idle',active:this.recovering.size,intervalMs:this.interval,capacity:this.recoveryCaps052,next:[...this.recoverySchedule052].map(([server,value])=>({server,...value})),...this.recoveryStats052,lastError:this.recoveryError052??''}));
  }
  async open(e, t = !1, record) {
    await this.ready;
    const r = this.mail.get(e.topic);
    if (!r || !this.consumer) return;
    const s = JSON.parse(wr.decode(e.payload));
    if (!Array.isArray(s) || s.length !== 3) return;
    const [o, i, n] = s;
    if (o !== Gt || !Lt.test(i) || typeof n != "string") return;
    const a = {
        privateKey: r.decryptor,
        publicKey: await gl(r.route.box)
      },
      h = await (await yl.createRecipientContext({
        recipientKey: a,
        enc: Br(i),
        info: Qe([o, e.topic])
      })).open(pl(n), Qe([o, e.topic, i])),
      p = JSON.parse(wr.decode(h));
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] != "string") return;
    const g = pl(p[0]),
      m = JSON.parse(wr.decode(g));
    if (!Array.isArray(m) || m.length !== 9 || m[0] !== Gt) return;
    const [, d, w, _, A, v, S, k, E] = m;
    if (!Array.isArray(A) || A.length !== 2 || !Array.isArray(v) || v.length !== 2) return;
    const I = {
      id: d,
      kind: w,
      requestId: _,
      at: S,
      seq: k,
      data: E,
      from: {
        sign: A[0],
        box: A[1],
        server: e.server
      },
      to: {
        sign: v[0],
        box: v[1],
        server: e.server
      }
    };
    if (record && (!bl(I) || record.source !== I.from.sign || record.id !== await this.custodyId052(I))) return;
    if (!(!bl(I) || !bd(I.to, {
      ...r.route,
      server: e.server
    }) || !(await Xr(I.from.sign, p[1], g))) && !ut.has(r.owner)) return await this.consumer(r.owner, I, t);
  }
}

const Nr = new vd(),
  jr = "oz.v9.badge.",
  $n = (l, e) => jr + JSON.stringify([l, e]),
  dc = new EventTarget();

addEventListener("oz:scoped-storage", l => {
  if (l.key?.startsWith(jr)) try {
    const [e] = JSON.parse(l.key.slice(jr.length));
    typeof e == "string" && Hn(e);
  } catch {}
});

function Hn(l) {
  dc.dispatchEvent(new CustomEvent("change", {
    detail: l
  }));
}

function Gn(l, e) {
  try {
    const t = JSON.parse(je.getItem($n(l, e)) ?? "null");
    return typeof t?.outcome != "string" || !t.outcome || !t.savedAt ? void 0 : {
      ...t,
      topic: e,
      title: t.title || e,
      id: t.id ?? JSON.stringify([t.savedAt, t.package, t.context, t.outcome])
    };
  } catch {
    return;
  }
}

function _d(l) {
  const e = [];
  for (let t = 0; t < je.length; t++) {
    const r = je.key(t);
    if (r?.startsWith(jr)) try {
      const [s, o] = JSON.parse(r.slice(jr.length));
      if (s !== l) continue;
      const i = Gn(l, o);
      i && e.push(i);
    } catch {}
  }
  return e.sort((t, r) => t.title.localeCompare(r.title));
}

function Qd(l, e) {
  const t = Gn(l, e.topic),
    r = t?.outcome === e.outcome && t.context === e.context && t.package === e.package && t.version === e.version;
  je.setItem($n(l, e.topic), JSON.stringify({
    ...e,
    id: r ? t.id : crypto.randomUUID(),
    public: r ? t.public === !0 : !1
  })), Hn(l);
}

function Xd(l, e, t) {
  const r = Gn(l, e);
  r && (je.setItem($n(l, e), JSON.stringify({
    ...r,
    public: t
  })), Hn(l));
}

function Zd(l, e) {
  je.removeItem($n(l, e)), Hn(l);
}

const wl = ({
  topic: l,
  title: e,
  outcome: t
}) => ({
  topic: l,
  title: e,
  outcome: t
});

function yc(l) {
  if (!l.expression?.badges && !l.expression?.personaBadges) return l;
  const {
    expression: {
      badges: e,
      personaBadges: t,
      ...r
    },
    ...s
  } = l;
  return Object.keys(r).length ? {
    ...s,
    expression: r
  } : s;
}

function Ed(l, e, t, r) {
  const s = yc(l),
    o = {
      ...s.expression
    };
  if (t && r) {
    const i = Gn(e, t);
    i?.id === r && (o.badges = [wl(i)]);
  }
  if (o.name) {
    const i = _d(e).filter(n => n.public === !0).map(wl);
    i.length && (o.personaBadges = i);
  }
  return Object.keys(o).length ? {
    ...s,
    expression: o
  } : s;
}

function Sd(l) {
  const e = ui(l),
    t = (e.south + e.north) / 2,
    r = (e.west + e.east) / 2,
    s = new Set();
  for (const o of [-1, 0, 1]) for (const i of [-1, 0, 1]) {
    const n = t + o * (e.north - e.south);
    n <= -90 || n >= 90 || s.add(Sc(n, (r + i * (e.east - e.west) + 540) % 360 - 180, l.length));
  }
  return s;
}

function Ad(l, e) {
  const t = Math.min(l.length, e.length, 5);
  return Sd(l.slice(0, t)).has(e.slice(0, t));
}

function ey(l, e) {
  if (l.startsWith(e) || e.startsWith(l)) return "Distance unknown";
  const t = ui(l),
    r = ui(e),
    s = Math.PI / 180,
    o = (t.south + t.north) / 2,
    i = (r.south + r.north) / 2,
    n = (r.east + r.west - t.east - t.west) / 2,
    a = Math.sin((i - o) * s / 2) ** 2 + Math.cos(o * s) * Math.cos(i * s) * Math.sin(n * s / 2) ** 2,
    u = 12742 * Math.asin(Math.sqrt(Math.min(1, a))),
    h = 55.7 * (t.north - t.south + (r.north - r.south) + (t.east - t.west) + (r.east - r.west));
  return u > 2 * h ? "≈ " + Math.round(u) + " km" : "Distance unknown";
}

class at extends Error {
  constructor(e) {
    super(e), this.issue = e;
  }
}

const Tt = {
  deviceTimeoutMs: 12e3,
  waitLimitMs: 3e4,
  freshForMs: 15 * 6e4,
  clockToleranceMs: 5e3
};

class kd extends EventTarget {
  constructor(e) {
    super(), this.provider = e;
  }
  #e = Object.freeze({
    state: "UNSET",
    authorizedMaximum: gr
  });
  #t;
  #o;
  #s;
  #m = !1;
  get snapshot() {
    return this.#e;
  }
  context() {
    const e = this.#e.area;
    if (e?.status !== "stale" && !(e?.source === "device" && this.#r(e.acquiredAt))) return e;
  }
  #f(e, t, r) {
    this.#e = Object.freeze({
      state: e,
      authorizedMaximum: gr,
      area: t && Object.freeze(t),
      issue: r
    }), this.dispatchEvent(new Event("change"));
  }
  explain() {
    this.#m = !0, (this.#e.state === "UNSET" || this.#e.state === "CLEARED") && this.#f("EXPLAINING");
  }
  async acquire({
    alreadyGranted: e = !1
  } = {}) {
    if (!this.#m && !e || this.#t) return;
    const t = new AbortController();
    this.#t = t;
    const r = Math.min(gr, 5),
      s = () => this.#t === t;
    if (this.#f(e ? "ACQUIRING" : "REQUESTING_PERMISSION", this.#e.area), !s()) return;
    const o = setTimeout(() => this.#n(t, "timeout"), Tt.waitLimitMs),
      i = () => clearTimeout(o);
    t.signal.addEventListener("abort", i, {
      once: !0
    });
    try {
      const n = await this.provider.acquire({
        maximum: r,
        timeoutMs: Tt.deviceTimeoutMs,
        signal: t.signal,
        alreadyGranted: e,
        onPermission: u => {
          s() && u === "granted" && this.#f("ACQUIRING", this.#e.area);
        }
      });
      if (!s()) return;
      const a = Date.now();
      if (!Tr(n.geohash, r) || !Number.isFinite(n.acquiredAt) || n.acquiredAt <= 0 || n.acquiredAt > a + Tt.clockToleranceMs || this.#r(n.acquiredAt) || !["within-reported-accuracy", "spans-cells"].includes(n.coverage)) throw new at("invalid-fix");
      this.#c(), this.#s ??= this.provider.watchPermission(u => this.#a(u)), this.#f("READY", {
        version: 1,
        geohash: n.geohash,
        precision: n.geohash.length,
        authorizedMaximum: r,
        source: "device",
        acquiredAt: n.acquiredAt,
        coverage: n.coverage,
        status: n.coverage === "spans-cells" ? "uncertain" : "ready"
      }), this.#d();
    } catch (n) {
      this.#n(t, n instanceof at ? n.issue : "unavailable");
    } finally {
      i();
    }
  }
  #n(e, t) {
    if (this.#t !== e) return;
    this.#c();
    const r = t === "denied" ? "DENIED" : t === "insecure" || t === "unavailable" ? "UNAVAILABLE" : "ERROR",
      s = this.context();
    this.#f(r, t === "denied" && s?.source === "device" ? void 0 : s, t), t === "denied" && (this.#i(), clearTimeout(this.#o));
  }
  #c() {
    const e = this.#t;
    this.#t = void 0, e?.abort();
  }
  cancelAcquisition() {
    if (!this.#t) return;
    this.#c();
    const e = this.context();
    this.#f(e ? "READY" : "EXPLAINING", e);
  }
  setManual(e, t = Date.now()) {
    const r = e.trim().toLowerCase(),
      s = gr;
    return Tr(r, s) ? (!this.#t && this.#e.state === "READY" && this.#e.area?.source === "manual" && this.#e.area.geohash === r || (this.#c(), this.#i(), clearTimeout(this.#o), this.#f("READY", {
      version: 1,
      geohash: r,
      precision: r.length,
      authorizedMaximum: s,
      source: "manual",
      acquiredAt: t,
      status: "ready",
      coverage: "selected"
    })), !0) : !1;
  }
  restore(e, replace = false) {
    return !e || e.version !== 1 || !Tr(e.geohash) || e.geohash.length !== e.precision || e.status === "stale" || !Number.isFinite(e.acquiredAt) || e.acquiredAt <= 0 || e.acquiredAt > Date.now() + Tt.clockToleranceMs ? !1 : e.source === "manual" ? this.setManual(e.geohash, e.acquiredAt) : e.source !== "device" || this.#r(e.acquiredAt) || !["within-reported-accuracy", "spans-cells"].includes(e.coverage) || !replace && this.#e.area || this.#t ? !1 : (this.#s ??= this.provider.watchPermission(t => this.#a(t)), this.#f("READY", {
      ...e,
      authorizedMaximum: gr,
      status: e.coverage === "spans-cells" ? "uncertain" : "ready"
    }), this.#d(), !0);
  }
  clear() {
    this.#c(), this.#i(), clearTimeout(this.#o), this.#f("CLEARED");
  }
  checkPermission() {
    return this.provider.checkPermission().catch(() => {});
  }
  async resume() {
    if (this.#h(), this.#e.area?.source !== "device") return;
    const e = this.#e.area,
      t = await this.checkPermission();
    this.#e.area === e && t && this.#a(t);
  }
  #a(e) {
    e === "granted" || this.#e.area?.source !== "device" || (this.#c(), this.#i(), clearTimeout(this.#o), this.#f("DENIED", void 0, "denied"));
  }
  #i() {
    this.#s?.(), this.#s = void 0;
  }
  #r(e) {
    const t = Date.now() - e;
    return t >= Tt.freshForMs || t < -5e3;
  }
  #h() {
    const {
      area: e,
      state: t
    } = this.#e;
    e?.source === "device" && e.status !== "stale" && this.#r(e.acquiredAt) && this.#f(this.#t ? t : "STALE", this.#y(e));
  }
  #d() {
    clearTimeout(this.#o);
    const e = this.#e.area;
    e?.source === "device" && (this.#o = setTimeout(() => this.#h(), Math.max(0, Tt.freshForMs - (Date.now() - e.acquiredAt))));
  }
  #y(e) {
    return e && {
      ...e,
      status: "stale"
    };
  }
}

class Id {
  #e = !1;
  async acquire({
    maximum: e,
    timeoutMs: t,
    signal: r,
    alreadyGranted: s,
    onPermission: o
  }) {
    if (!window.isSecureContext) throw new at("insecure");
    const i = navigator.geolocation;
    if (!i) throw new at("unavailable");
    if (s && (await this.checkPermission()) !== "granted") throw new at("denied");
    if (r.aborted || this.#e) throw new at("busy");
    return this.checkPermission().then(n => {
      n && !r.aborted && o(n);
    }), new Promise((n, a) => {
      this.#e = !0;
      const u = () => a(new at("timeout")),
        h = () => {
          this.#e = !1, r.removeEventListener("abort", u);
        };
      r.addEventListener("abort", u, {
        once: !0
      });
      try {
        i.getCurrentPosition(p => {
          if (h(), !r.aborted) try {
            const {
                latitude: g,
                longitude: m,
                accuracy: d
              } = p.coords,
              {
                geohash: w,
                coverage: _
              } = Ac(g, m, d, e);
            n({
              geohash: w,
              coverage: _,
              acquiredAt: p.timestamp
            });
          } catch {
            a(new at("invalid-fix"));
          }
        }, p => {
          h(), !r.aborted && a(new at(p.code === 1 ? "denied" : p.code === 3 ? "timeout" : "unavailable"));
        }, {
          enableHighAccuracy: !1,
          maximumAge: 0,
          timeout: t
        });
      } catch {
        h(), a(new at("unavailable"));
      }
    });
  }
  async #t() {
    try {
      return await navigator.permissions?.query({
        name: "geolocation"
      });
    } catch {
      return;
    }
  }
  async checkPermission() {
    return (await this.#t())?.state;
  }
  watchPermission(e) {
    let t = !0,
      r;
    const s = () => {
      t && r && e(r.state);
    };
    return this.#t().then(o => {
      !t || !o || (r = o, r.addEventListener("change", s), s());
    }), () => {
      t = !1, r?.removeEventListener("change", s);
    };
  }
}

const vl = "geo-area";

class Pd extends EventTarget {
  constructor(collection, transport) {
    super();
    this.collection = collection;
    this.transport = transport;
    collection.addEventListener("change", this.#reconcile);
    transport.addEventListener("status", () => this.dispatchEvent(new Event("change")));
  }

  #leases = new Map();

  // Geographic leases belong to the Pin collection, not the document lifecycle.
  // The transport retains desired ownership and restores broker SUBACK state.
  resume() {
    this.#reconcile();
  }
  context() {
    return this.collection.resolve('home');
  }
  permits(path) {
    const lease = this.#leases.get(path);
    return !!lease && lease.expires > Date.now();
  }
  #reconcile = () => {
    // A fixed Pin can keep a common prefix alive after a device fix expires.
    const desired = new Map();
    for (const pin of this.collection.enabled()) {
      for (const path of Yn(pin.geohash)) {
        desired.set(path, Math.max(desired.get(path) ?? 0, pin.expires));
      }
    }
    // Acquire new/renewed ownership before releasing obsolete routes. A common
    // prefix remains subscribed when a different Pin is moved or removed.
    for (const [path, expires] of desired) {
      const old = this.#leases.get(path);
      if (old?.expires === expires && expires > Date.now()) continue;
      const release = this.transport.subscribe({owner: vl, servers: 'all', topic: path, qos: 0, expires});
      this.#leases.set(path, {expires, release});
      old?.release();
    }
    for (const [path, lease] of this.#leases) {
      if (!desired.has(path)) {
        this.#leases.delete(path);
        lease.release();
      }
    }
    this.dispatchEvent(new Event("change"));
  };
  status() {
    const e = this.transport.status();
    return [...this.#leases.keys()].sort((t, r) => t.length - r.length || t.localeCompare(r)).map(t => ({
      topic: t,
      brokers: e.map(r => {
        const s = r.subscriptions.find(n => n.topic === t && n.owners.includes(vl)),
          o = ["CONNECTED", "RESTORING", "READY"].includes(r.state);
        let i = "waiting";
        return o && s?.status === "acknowledged" ? i = "subscribed" : o && s?.status === "SUBACK rejected" ? i = "rejected" : o ? i = "subscribing" : r.lastConnection && r.state !== "STOPPED" && (i = "reconnecting"), {
          id: r.id,
          state: i
        };
      })
    }));
  }
}

const Ye = new kd(new Id()),
  pins = new PinCollection({store: je, area: Ye, encode: Sc, bounds: ui, paths: Yn, freshForMs: Tt.freshForMs}),
  Ur = new Pd(pins, Oe),
  fs = "oz.geo.device-paused",
  Zr = "oz.geo.active-area",
  oi = "oz.geo.manual-area";

let Lr = !1;

try {
  Lr = je.getItem(fs) === "1";
} catch {}

let Ir = 0,
  Pr = !1,
  El = !1;

function gc(l) {
  Ir++, Lr = l;
  try {
    l ? je.setItem(fs, "1") : je.removeItem(fs);
  } catch {}
}

function ty() {
  gc(!0);
}

async function ry() {
  gc(!1), await Ye.acquire(), Pr && !Lr && Ur.resume();
}

async function ny() {
  if (El) return pins.init();
  El = !0;
  await pins.init();
  let l,
    e = null;
  try {
    l = JSON.parse(je.getItem(Zr) ?? "null"), e = je.getItem(oi);
  } catch {}
  let t = l?.source === "device" ? l : void 0;
  let applyingPeerArea = false;
  // Whichever tab owns the live runtime must also see HOME edits from the Pins screen.
  addEventListener("oz:scoped-storage", async event => {
    if (event.key === fs || event.key === null) {
      Lr = je.getItem(fs) === '1';
      Ir++;
    }
    if (event.key !== Zr && event.key !== null) return;
    const raw = je.getItem(Zr);
    let area;
    try { area = JSON.parse(raw); } catch { return; }
    const allowed = area?.source !== 'device' || await Ye.checkPermission() === 'granted';
    if (raw !== je.getItem(Zr)) return;
    t = undefined;
    applyingPeerArea = true;
    try {
      if (!area || !allowed || !Ye.restore(area, true)) Ye.clear();
    } finally {
      applyingPeerArea = false;
    }
  });
  Ye.addEventListener("change", () => {
    if (applyingPeerArea) return;
    const o = Ye.snapshot;
    try {
      o.state === "READY" && o.area ? (je.setItem(Zr, JSON.stringify(o.area)), je.removeItem(oi), t = void 0) : (o.state === "CLEARED" || o.state === "DENIED" && !o.area) && (je.removeItem(Zr), je.removeItem(oi), t = void 0);
    } catch {}
  }), !(l?.source === "manual" && Ye.restore(l)) && Tr(e) && Ye.setManual(e);
  const r = () => {
      // Retain authorized geographic leases during freeze/BFCache. Device
      // acquisition can be cancelled without detaching configured Pins.
      Pr = !1, Ir++, Ye.cancelAcquisition();
    },
    s = async () => {
      const o = ++Ir;
      Pr = !0;
      // Pin reconciliation is independent of the asynchronous GPS permission check.
      Ur.resume();
      await Ye.resume();
      if (!Pr || o !== Ir) return;
      Ur.resume();
      if (Lr || Ye.context()) return;
      const i = await Ye.checkPermission();
      if (!Pr || o !== Ir || Lr) return;
      const n = t;
      if (t = void 0, i === "granted" && !Ye.restore(n)) await Ye.acquire({
        alreadyGranted: !0
      });else if (n && i !== "granted") try {
        je.removeItem(Zr);
      } catch {}
    };
  addEventListener("pagehide", r), addEventListener("pageshow", () => void s()), document.addEventListener("freeze", r), document.addEventListener("resume", () => void s()), document.addEventListener("visibilitychange", () => {
    document.hidden || s();
  }), s();
}

const Jt = l => ["CONNECTED", "RESTORING", "READY"].includes(l),
  si = (l, e) => JSON.stringify([l, e]),
  Td = new TextDecoder(),
  Nt = (l, e) => JSON.stringify([l, e.source, e.key]);

const oz48PermanentExpiry=Number.MAX_SAFE_INTEGER, oz48ObserverLifetime=900000;
class Od extends EventTarget {
  #observers = new Map();
  #countedParticipants = new Map();
  #t = new Map();
  #o = new Map();
  #s = new Map();
  #m = new Map();
  #n = !1;
  #c = !1;
  #a = 0;
  #i = !1;
  #r = 0;
  #h = "";
  #d = !1;
  constructor() {
    super(), Oe.addEventListener("status", () => this.#l()), Oe.addEventListener("message", e => void this.#_(e.detail)), Ye.addEventListener("change", () => this.#l()), dc.addEventListener("change", e => {
      const t = e.detail;
      for (const r of this.#t.values()) r.grant.persona === t && (r.generation++, r.due.clear());
      this.#l();
    }), Ur.addEventListener("change", () => this.#l()), pins.addEventListener("change", () => this.#l()), setInterval(() => {
      this.#n && (this.#l(), ++this.#r % 60 === 0 && xc(Date.now()).catch(() => {}));
    }, 1e3);
    memoryController052.onRows(async(event,rows)=>{if(event.topic.startsWith('/oz/geohash/'))for(const row of rows){if(event.signal?.aborted)break;await this.#C(event,row);}});
    controllers052.register('topic-enrolment','Independent signed Topic participation, meaningful changes and QoS 0 renewals',()=>({state:this.#n?'active':'paused',enrolments:this.#t.size,observers:this.#observers.size,refreshMs:Pc,qos:0}));
  }
  #receiveScopes(now=Date.now()) {
    return [...this.#t.values(),...this.#observers.values()].filter(entry=>entry.grant.expires>now);
  }
  observeTopic(owner, topic) {
    if (!owner || !topic?.key || !topic?.hash || ut.has(owner)) return;
    const id = Nt(owner, topic);
    if (this.#t.has(id)) return;
    const expires = Date.now() + oz48ObserverLifetime;
    const old = this.#observers.get(id);
    if (old) {
      old.grant.expires = expires;
      // Renew in-place so opening the same Topic again never drops its only route owner.
      for (const [path, release] of old.routes) {
        old.routes.set(path, this.#observerLease(old, path));
        release();
      }
    } else {
      this.#observers.set(id, {
        grant: {persona: owner, topic: {...topic}, operation: 'observe:' + id, expires},
        routes: new Map()
      });
    }
    this.#l();
  }
  visitingTopics(owner, now = Date.now()) {
    return [...this.#observers.values()]
      .filter(({grant}) => grant.persona === owner && grant.expires > now)
      .map(({grant}) => grant.topic);
  }
  #observerLease(row, path) {
    return Oe.subscribe({owner: row.grant.operation, servers: 'all', topic: path, qos: 0, expires: row.grant.expires});
  }
  #dropObserver(id) {
    const row=this.#observers.get(id);if(!row)return;
    this.#observers.delete(id);for(const release of row.routes.values())release();row.routes.clear();
  }
  topicPathPermitted(owner,topic,operation,path,now=Date.now()) {
    if(!this.#n || !Ur.permits(path.split('/').slice(0,4).join('/')))return false;
    return this.#receiveScopes(now).some(entry=>entry.grant.persona===owner&&entry.grant.topic.source===topic.source&&entry.grant.topic.key===topic.key&&entry.routes.has(path));
  }
  get available() {
    return this.#c;
  }
  get running() {
    return this.#n;
  }
  get error() {
    return this.#h;
  }
  get duplicate() {
    return this.#d;
  }
  get geographicArea() {
    return Ur.context();
  }
  pinSelection(record, localLegacy = false) {
    if (record && record.pinWorkspace === pins.workspaceId) {
      // All is a live scope, not a snapshot of the Pins present at JOIN time.
      if (record.pinMode === "all" && !record.requiresAuthorization) return pins.enabled().map(pin => pin.id);
      if (Array.isArray(record.pinIds)) return [...new Set(record.pinIds.filter(id => typeof id === "string" && id.length))];
    }
    if (localLegacy && !record?.requiresAuthorization && record?.pinWorkspace === undefined && record?.pinIds === undefined)
      return ["home"];
    return [];
  }
  #publication(grant) {
    const paths = new Map();
    const ids = new Set(this.pinSelection(grant));
    for (const pin of pins.enabled()) {
      if (!ids.has(pin.id)) continue;
      for (const path of Yn(pin.geohash, grant.topic.hash))
        paths.set(path, Math.max(paths.get(path) ?? 0, pin.expires));
    }
    return paths;
  }
  async init() {
    try {
      await new Promise((e, t) => {
        navigator.locks.request("oz-live-runtime", {
          ifAvailable: !0
        }, async r => {
          if (!r) {
            this.#d = !0, this.#h = "ENROL is open in another OZ window.", e(), this.#A();
            return;
          }
          await this.#g(), e(), await new Promise(() => {});
        }).catch(t);
      });
    } catch {
      this.#h = "Local enrolment storage is unavailable.";
    }
    this.#w();
  }
  async #g() {
    for (let e of await kc()) {
      this.#o.set(e.id,e);
      if(!await this.#b(e))continue;
      if(e.expires!==oz48PermanentExpiry || e.pinWorkspace===undefined && e.pinIds===undefined){
        const next=await Vn(e.id,current=>{
          if (!current?.intended || current.requiresAuthorization || current.operation!==e.operation || current.revision!==e.revision) return;
          const binding = current.pinWorkspace===undefined && current.pinIds===undefined ? {pinIds:["home"], pinWorkspace:pins.workspaceId} : {};
          return {...current, ...binding, expires:oz48PermanentExpiry,
            ...(current.enrolSnapshot ? {enrolSnapshot:{...current.enrolSnapshot,...binding}} : {})};
        });
        if(!next)continue;
        e=next;this.#o.set(e.id,e);
      }
      this.#E(e);
    }
    this.#h = "", this.#d = !1, this.#c = !0, this.#n = !0, this.#l(), this.#w();
  }
  async #A() {
    try {
      await navigator.locks.request("oz-live-runtime", async () => {
        await this.#g(), await new Promise(() => {});
      });
    } catch {
      this.#d = !1, this.#h = "Local enrolment storage is unavailable.", this.#w();
    }
  }
  async #b(e) {
    if (!e || e.requiresAuthorization || !e.intended || e.workspace !== "local" || e.scope !== "public-topic" || e.authorization !== $r || (e.expires !== oz48PermanentExpiry && e.expires - e.approvedAt !== Ms) || e.approvedAt > Date.now() || !e.persona || !e.operation || e.id !== Nt(e.persona, e.topic) || !Bs(e.disclosure) || !e.identity?.privateKey || !Number.isSafeInteger(e.revision) || !Number.isSafeInteger(e.sequence)) return !1;
    try {
      return (await Ic(e.topic.source, e.topic.key)).hash === e.topic.hash;
    } catch {
      return !1;
    }
  }
  pause() {
    this.#n = !1;
    for (const e of this.#t.values()) {
      e.generation++, e.confirmed.clear(), e.due.clear();
      for (const t of e.routes.values()) t();
      e.routes.clear();
    }
    for(const row of this.#observers.values()){for(const release of row.routes.values())release();row.routes.clear();}
    this.#s.clear(), this.#m.clear(), this.#w();
  }
  resume() {
    this.#c && (this.#n = !0, this.#l());
  }
  records(e) {
    return [...this.#o.values()].filter(t => t.persona === e && t.intended);
  }
  record(e, t) {
    return this.#o.get(Nt(e, t));
  }
  canUpdate(e, t) {
    const r = this.record(e, t);
    return !!r?.intended && !r.requiresAuthorization && r.expires > Date.now() && r.authorization === $r;
  }
  listening(e, t) {
    const r = this.#t.get(Nt(e, t));
    const observer=this.#observers.get(Nt(e,t)),scope=r??observer;
    return this.#n && !!scope && scope.grant.expires>Date.now() && this.#p().some(s => this.#v(scope, s));
  }
  state(e, t) {
    const r = this.record(e, t);
    if (!r?.intended) return "Disconnected";
    if (r.requiresAuthorization) return "Review and reconnect";
    if (r.expires <= Date.now() || r.authorization !== $r) return "Review required";
    const publication = this.#publication(r);
    if (!publication.size) {
      const paused=this.pinSelection(r).length>0;
      const labels={en:["No Pins selected","Selected Pins unavailable"],he:["לא נבחרו נעיצות","הנעיצות שנבחרו אינן זמינות"],ru:["Метки не выбраны","Выбранные метки недоступны"]};
      return (labels[pinLocale()]??labels.en)[Number(paused)];
    }
    const s = this.#t.get(r.id);
    if (!this.#n || !s) return "Waiting";
    const servers = this.#p();
    const confirmed = servers.filter(server=>{
      const ack = s.confirmed.get(server.id);
      return Jt(server.state) && ack && ack.epoch===server.lastConnection && ack.until>Date.now();
    });
    if (servers.length && confirmed.length===servers.length && confirmed.every(server=>s.confirmed.get(server.id).complete)) return "Discoverable";
    if (confirmed.length) return "Partial coverage";
    if (servers.some(server=>server.subscriptions.some(sub=>publication.has(sub.topic) && sub.status==="SUBACK rejected"))) return "Subscription rejected";
    if (!servers.some(server=>Jt(server.state))) return "Waiting for connection";
    return s.unknown ? "Waiting to confirm participation" : "Connecting";
  }
  async prepareIdentity(e, t) {
    const r = this.record(e, t);
    return r && (await this.#b(r)) ? r.identity : Ns();
  }
  published053(grant) {
    const entry=this.#t.get(grant.id), servers=this.#p(), now=Date.now();
    if(!this.#n||entry?.grant.revision!==grant.revision||!servers.length)return false;
    const publication=this.#publication(grant);
    return servers.every(server=>{
      if(!Jt(server.state))return false;
      const previous=entry.previous.get(server.id);
      if(previous&&[...previous].some(([path,until])=>until>now&&!publication.has(path)))return false;
      if(!publication.size)return true;
      const sent=entry.confirmed.get(server.id);
      return sent?.complete&&sent.epoch===server.lastConnection&&sent.until>now;
    });
  }
  async refreshPersona(owner, project) {
    if(!this.#c||!this.#n)throw Error('Participation is unavailable');
    for(const grant of this.records(owner)){
      if(!this.canUpdate(owner,grant.topic))continue;
      const result=project(grant);if(!result||!Bs(result.disclosure,true))continue;
      // A background expression/profile update can never change a reviewed audience.
      result.snapshot={...result.snapshot,pinIds:this.pinSelection(grant),pinWorkspace:grant.pinWorkspace,pinMode:grant.pinMode==="all"?"all":"custom"};
      const nextDisclosure=yc(result.disclosure);
      if(JSON.stringify(nextDisclosure)===JSON.stringify(grant.disclosure)&&JSON.stringify(result.snapshot)===JSON.stringify(grant.enrolSnapshot))continue;
      const next=await Vn(grant.id,current=>current?.intended&&current.operation===grant.operation&&current.revision===grant.revision?{...current,revision:current.revision+1,disclosure:nextDisclosure,enrolSnapshot:result.snapshot}:undefined);
      if(!next)throw Error('Participation changed; retry synchronization');
      this.#o.set(next.id,next);this.#E(next);
    }
    this.#w();this.#l();
  }
  async enrol(e, t, r, s, o, i, n) {
    if (Tn(e), !this.#c || !this.#n || !e || !Bs(r, !0)) throw Error("This participation cannot be authorized.");
    const a = Nt(e, t),
      u = this.#o.get(a),
      h = this.canUpdate(e, t),
      p = h ? u.identity : i ?? (await Ns());
    if (i && p.token !== i.token) throw Error("Topic identity changed. Review again.");
    const pinIds = this.pinSelection(n), pinWorkspace = pins.workspaceId, pinMode = n?.pinMode === "all" ? "all" : "custom";
    if (!n || n.pinWorkspace !== pinWorkspace || !Array.isArray(n.pinIds))
      throw Error("Review the selected Pins.");
    const g = Date.now();
    if (!o()) throw Error("Review the current persona and topic again.");
    const m = await Vn(a, d => {
      if (!(ut.has(e) || (d?.revision ?? 0) !== s || !o())) return {
        id: a,
        workspace: "local",
        persona: e,
        topic: t,
        identity: p,
        authorization: $r,
        revision: s + 1,
        operation: h ? u.operation : crypto.randomUUID(),
        scope: "public-topic",
        approvedAt: g,
        expires: oz48PermanentExpiry,
        disclosure: yc(r),
        pinIds,
        pinWorkspace,
        pinMode,
        enrolSnapshot: {...n,pinIds,pinWorkspace,pinMode},
        intended: !0,
        sequence: h ? d?.sequence ?? 0 : 0
      };
    });
    if (!m) throw Error("The underlying permission changed. Review again.");
    Tn(e), this.#o.set(a, m), this.#E(m), this.#w(), this.#l();
  }
  #E(e) {
    this.#dropObserver(e.id);
    const t = this.#t.get(e.id);
    if (t) {
      if (t.grant.operation !== e.operation) {
        for (const release of t.routes.values()) release();
        t.routes.clear();
      }
      t.grant = e, t.unknown = !1, t.generation++, t.confirmed.clear(), t.due.clear();
    } else this.#t.set(e.id, {
      grant: e,
      routes: new Map(),
      previous: new Map(),
      availability: new Map(),
      publicationKey: "",
      confirmed: new Map(),
      due: new Map(),
      generation: 0,
      busy: !1
    });
  }
  async disconnect(e, t, r) {
    if (!this.#c) throw Error("Local enrolment storage is unavailable.");
    const s = Nt(e, t),
      o = this.#t.get(s),
      i = await Vn(s, a => {
        if (!(!a?.intended || a.revision !== r)) return {
          ...a,
          intended: !1,
          revision: a.revision + 1,
          sequence: a.sequence + 1,
          operation: crypto.randomUUID()
        };
      });
    if (!i) throw Error("The enrolment changed. Refresh its controls.");
    this.#o.set(s, i), this.#w();
    let n = !1;
    if (o) {
      this.#x(s, o), this.#l();
      const a = [],
        u = Date.now();
      if (i.expires > u) {
        const packets=new Map();
        for (const server of this.#p()) if (Jt(server.state)) for (const path of o.previous.get(server.id)?.keys() ?? []) {
          if(!packets.has(path))packets.set(path,js(Us(t,i.disclosure,i.identity,path.split("/")[3],i.revision,i.sequence,u,Math.min(u+Jn,i.expires),"withdraw"),i.identity.privateKey).then(JSON.stringify));
          a.push(packets.get(path).then(payload=>Oe.publish({server:server.id,topic:path,payload,qos:0,timeout:4000})));
        }
      }
      const h = await Promise.allSettled(a);
      n = h.length > 0 && h.every(p => p.status === "fulfilled" && p.value === "sent") && this.#p().every(p => Jt(p.state));
    }
    return this.#w(), n;
  }
  async retirePersona(e) {
    for(const [id,row] of this.#observers)if(row.grant.persona===e)this.#dropObserver(id);
    const t = [...this.#o.values()].filter(s => s.persona === e),
      r = await Promise.allSettled(t.filter(s => s.intended && !s.requiresAuthorization && s.expires > Date.now()).map(s => this.disconnect(e, s.topic, s.revision)));
    for (const s of t) {
      const o = this.#t.get(s.id);
      o && this.#x(s.id, o), this.#o.delete(s.id);
      for (const i of this.#m.values()) i.owners.delete(s.operation);
    }
    return this.#l(), r.filter(s => s.status === "rejected" || !s.value).length;
  }
  #S(e, t) {
    return Oe.subscribe({
      owner: "enrol:" + e.operation,
      servers: "all",
      topic: t,
      qos: 0,
      expires: e.expires
    });
  }
  #p() {
    return Oe.status();
  }
  #v(e, t) {
    return Jt(t.state) && t.subscriptions.some(sub=>e.routes.has(sub.topic) && sub.status==="acknowledged");
  }
  #x(e, t) {
    this.#t.delete(e), t.generation++;
    for (const r of t.routes.values()) r();
    t.routes.clear(), t.confirmed.clear(), t.due.clear();
  }
  #l() {
    this.#i || (this.#i = !0, queueMicrotask(() => {
      this.#i = !1, this.#R();
    }));
  }
  #w() {
    this.dispatchEvent(new Event("change"));
  }
  #R() {
    if (!this.#n) {
      this.#w();
      return;
    }
    const e = Date.now(), r = this.#p();
    for (const [id, row] of this.#observers) {
      if (row.grant.expires <= e || this.#t.has(id) || ut.has(row.grant.persona)) {
        this.#dropObserver(id);
        continue;
      }
      const desired = new Set(pins.routes(row.grant.topic.hash));
      for (const [path, release] of row.routes) {
        if (desired.has(path)) continue;
        row.routes.delete(path);
        release();
      }
      for (const path of desired) {
        if (!row.routes.has(path)) row.routes.set(path, this.#observerLease(row, path));
      }
    }
    for (const [o, i] of this.#t) {
      const n = i.grant;
      if (n.expires <= e) {
        this.#x(o, i);
        continue;
      }
      // A grant listens like an Observer across the entire enabled Pin collection.
      // Its signed participation only goes to routes owned by its reviewed Pin set.
      const listening = new Set(pins.routes(n.topic.hash));
      for (const [path, release] of i.routes) if (!listening.has(path)) { release(); i.routes.delete(path); }
      for (const path of listening) if (!i.routes.has(path)) i.routes.set(path, this.#S(n, path));
      const publication = this.#publication(n);
      const key = JSON.stringify([...publication].sort(([a],[b])=>a.localeCompare(b)));
      if (i.publicationKey !== key) {
        i.publicationKey = key;
        i.generation++;
        i.confirmed.clear();
        i.due.clear();
      }
      const ready = [];
      for (const server of r) {
        const previously = i.previous.get(server.id);
        if (previously) for (const [path, until] of previously) if (until <= e) previously.delete(path);
        if (!Jt(server.state)) {
          i.availability.delete(server.id); i.due.delete(server.id); i.confirmed.delete(server.id);
          continue;
        }
        const acknowledged = new Set(server.subscriptions.filter(sub=>sub.status==="acknowledged").map(sub=>sub.topic));
        const paths = [...publication.keys()].filter(path=>acknowledged.has(path));
        const signature = JSON.stringify([server.lastConnection,...paths]);
        if (i.availability.get(server.id)!==signature) {
          i.availability.set(server.id,signature); i.due.delete(server.id); i.confirmed.delete(server.id);
        }
        if ((i.due.get(server.id) ?? 0)>e) continue;
        const removed = [...(previously?.keys() ?? [])].filter(path=>!publication.has(path));
        if (paths.length || removed.length) ready.push({server, paths, removed, signature});
      }
      if (!i.busy && ready.length) this.#I(o, i, ready, publication);
    }
    for (const [identity, sample] of this.#countedParticipants) if (sample.until <= e) this.#countedParticipants.delete(identity);
    for (const [o, i] of this.#m) i.expiry <= e && this.#m.delete(o);
    for (const [o, i] of this.#s) i.event.until <= e && this.#s.delete(o);
    this.#w();
  }
  async #I(id, entry, batches, publication) {
    entry.busy = true;
    const grant = entry.grant, generation = entry.generation;
    const current = () => this.#n && this.#t.get(id) === entry && entry.generation === generation && Date.now() < grant.expires;
    const due = Date.now() + Pc;
    for (const {server} of batches) entry.due.set(server.id, due);
    try {
      // Withdrawals use a lower sequence than current coverage. A receiver running 048
      // can hear both on overlapping prefixes and still retain the latest active record.
      const withdrawing = batches.some(batch=>batch.removed.length);
      const at = Date.now(), wireLimit = Math.min(at+Jn,grant.expires);
      const expiryByPath = new Map([...publication].map(([path,deadline])=>[path,Math.min(wireLimit,deadline)]));
      // 048 uses a single replay cursor per identity. Give longer-lived coverage the
      // newer sequence when device freshness and fixed Pin lifetimes diverge.
      const expiryGroups = [...new Set(expiryByPath.values())].sort((a,b)=>a-b);
      const count = expiryGroups.length + Number(withdrawing);
      const update = await Vn(id, row => row?.intended && row.operation===grant.operation && row.revision===grant.revision
        ? {...row, sequence:row.sequence + count} : undefined);
      if (!update || !current()) return;
      const first = update.sequence-count+1;
      const activeSequence = new Map(expiryGroups.map((expiry,index)=>[expiry,first+Number(withdrawing)+index]));
      const fields = Ed(grant.disclosure, grant.persona, grant.topic.source === "semantic" ? grant.topic.key : undefined, grant.enrolSnapshot?.badge);
      const packets = new Map();
      const signed = (path, action) => {
        const key = action + path;
        if (!packets.has(key)) packets.set(key, (async () => {
          const expires = action==="withdraw" ? wireLimit : expiryByPath.get(path);
          const sequence = action==="withdraw" ? first : activeSequence.get(expires);
          const unsigned=Us(grant.topic,fields,grant.identity,path.split('/')[3],grant.revision,sequence,at,expires,action);
          if(action==='upsert'){
            const intro=await Nr.addressMaterial(grant.persona,grant.identity,unsigned,!!grant.enrolSnapshot?.peerBinding,current);
            if(!intro)throw Error('Participation authorization changed');unsigned.intro=intro;
          }
          const event=await js(unsigned,grant.identity.privateKey);
          return {body:JSON.stringify(event)};
        })());
        return packets.get(key);
      };
      const processServer = async ({server, paths, removed, signature}) => {
        const connected = () => current() && this.#p().some(now=>now.id===server.id && Jt(now.state) && now.lastConnection===server.lastConnection);
        const previous = entry.previous.get(server.id) ?? new Map();
        entry.previous.set(server.id,previous);
        // Failed withdrawals age out under the original short-lived lease.
        // Renew valid areas concurrently so an unreachable old route cannot block them.
        const withdraw = async path => {
          if (!connected()) return;
          const packet = await signed(path,"withdraw");
          if (!connected() || this.#publication(grant).has(path)) return;
          const sent = await Oe.publish({server:server.id,topic:path,payload:packet.body,qos:0,timeout:4000});
          if (sent==="sent") previous.delete(path);
        };
        const withdrawRemoved = async () => {
          for (let offset=0;offset<removed.length && connected();offset+=4)
            await Promise.allSettled(removed.slice(offset,offset+4).map(withdraw));
        };
        const withdrawals = withdrawRemoved();
        let success = true, confirmedUntil = wireLimit;
        const send = async path => {
          const until = expiryByPath.get(path);
          confirmedUntil = Math.min(confirmedUntil,until);
          const packet = await signed(path,"upsert");
          if (!connected() || Date.now()>=until || !this.#publication(grant).has(path)) return false;
          previous.set(path,until);
          return this.submitLive(server.id,path,packet.body);
        };
        for (let offset=0;offset<paths.length && connected();offset+=8) {
          const batch=await Promise.all(paths.slice(offset,offset+8).map(send));
          success = success && batch.every(Boolean);
        }
        await withdrawals;
        if (!connected() || entry.availability.get(server.id)!==signature) return;
        entry.unknown = !success;
        if (success && paths.length) entry.confirmed.set(server.id,{until:confirmedUntil,epoch:server.lastConnection??0,complete:paths.length===publication.size});
      };
      await Promise.all(batches.map(processServer));
    } catch {
      if (current()) entry.unknown = true;
    } finally {
      entry.busy = false;
      this.#l();
    }
  }
  async submitLive(e, t, r) {
    try {
      return (await Oe.publish({
        server: e,
        topic: t,
        payload: r,
        qos: 0,
        timeout: 4e3
      }))==='sent';
    } catch {
      return !1;
    }
  }
  #k(e) {
    if (!this.#n || e.signal?.aborted) return false;
    const broker = this.#p().find(server => server.id === e.server);
    if (!broker || e.connection != null && broker.lastConnection !== e.connection || !Jt(broker.state) || !broker.subscriptions.some(sub => sub.topic === e.topic && sub.status === 'acknowledged')) return false;
    if (Ur.permits(e.topic)) return true;
    const prefix = e.topic.split('/').slice(0, 4).join('/');
    return Ur.permits(prefix) && this.#receiveScopes().some(scope => scope.routes.has(e.topic));
  }
  async #_(e) {
    if (!e.topic.startsWith("/oz/geohash/") || e.payload.byteLength > Tc || e.retain) return;
    const sourceConnection = Oe.status().find(server => server.id === e.server)?.lastConnection;
    const receipt = {topic:e.topic, server:e.server, connection:sourceConnection};
    const sameConnection = () => Oe.status().some(server => server.id === e.server && server.lastConnection === sourceConnection);
    const t = Td.decode(e.payload);
    if (!(this.#a >= 64)) {
      this.#a++;
      try {
        if (t.startsWith('{"kind":"OZ_NETWORK_MEMORY",')) {
          await this.#C(e, JSON.parse(t).record);
          return;
        }
        if (t.includes('"OZ_RECAP"') && (await this.#B(e, t))) return;
        if (!this.#k(e)) {
          const pending = new Set(this.#receiveScopes().filter(entry => entry.grant.expires > Date.now() && entry.routes.has(e.topic)).map(entry => entry.grant.operation));
          if (!pending.size || !(await this.#N(e, pending))) return;
        }
        const r = await Qn(e.payload, e.topic, e.retain);
        if (!r || !sameConnection() || !this.#k(e) || r.until <= Date.now() || r.kind === "participant" && (!this.#receiveScopes().some(h => h.grant.topic.key === r.key && h.grant.topic.source === r.source && h.routes.has(e.topic)) || [...this.#o.values()].some(h => h.identity?.token === r.token))) return;
        if(r.intro)await Nr.observeAddress(r,e.server,e.topic,Number.MAX_SAFE_INTEGER,true);
        const observe = () => {
          const owners = r.kind === "participant" ? this.#receiveScopes().filter(entry => entry.grant.topic.source === r.source && entry.grant.topic.key === r.key && entry.grant.expires > Date.now() && entry.routes.has(e.topic)).map(entry => ({owner: entry.grant.persona, operation: entry.grant.operation, label: entry.grant.topic.label})) : [];
          this.dispatchEvent(new CustomEvent("peer-observation", {detail: {event: r, owners, area: e.topic.split("/")[3], path: e.topic, server: e.server, connection: sourceConnection}}));
        };
        const identity = gs(r),
          s = r.kind === "participant" ? JSON.stringify([identity, e.topic]) : identity,
          o = si(e.server, e.topic),
          i = () => {
            const h = this.#s.get(s);
            return h?.event.sequence === r.sequence && h.event.action === r.action && h.event.until === r.until && h.event.revision === r.revision ? (h.seen.set(o, receipt), observe(), this.#w(), !0) : !1;
          };
        if (i()) return;
        if (!(await Oc(s, {
          sequence: r.sequence,
          revision: r.revision,
          until: r.at + Jn + 5e3
        }))) {
          i();
          return;
        }
        if (!sameConnection() || !this.#k(e) || r.until <= Date.now()) return;
        const a = this.#s.get(s);
        if (a && a.event.sequence >= r.sequence) return;
        if (r.action === "withdraw") {
          this.#s.delete(s);
          for (const [h, p] of this.#m) p.event.token === r.token && p.event.key === r.key && (r.kind !== "participant" || p.path === e.topic) && this.#m.delete(h);
        } else this.#s.set(s, {
          event: r,
          seen: new Map([[o, receipt]])
        });
        observe();
        if (r.action === "upsert" && r.kind !== "spot-enrol" && (r.kind !== "participant" || (this.#countedParticipants.get(identity)?.sequence ?? 0) < r.sequence)) {
          if (r.kind === "participant") this.#countedParticipants.set(identity,{sequence:r.sequence,until:r.until});
          const origins = pins.match(e.topic);
          cc.discovery(origins.length && r.kind === "spot" && r.cell ? origins.some(pin => Ad(pin.geohash, r.cell)) ? "near" : "far" : "unknown");
        }
        this.#w();
      } catch {} finally {
        this.#a--;
      }
    }
  }
  async #N(e, t) {
    const r = () => this.#p().find(i => i.id === e.server),
      s = r()?.lastConnection,
      o = () => this.#n && r()?.lastConnection === s && this.#receiveScopes().some(i => t.has(i.grant.operation) && i.grant.expires > Date.now() && i.routes.has(e.topic));
    return !s || !o() ? !1 : this.#k(e) ? !0 : new Promise(i => {
      const n = h => {
          clearTimeout(u), Oe.removeEventListener("status", a), i(h);
        },
        a = () => {
          o() ? this.#k(e) && n(!0) : n(!1);
        },
        u = setTimeout(() => n(!1), 3500);
      Oe.addEventListener("status", a), a();
    });
  }
  async #C(e, t) {
    const r = Date.now(),
      s = t?.packet;
    if (e.signal?.aborted || !s || s.kind !== "participant" || t.source !== e.topic || t.expires <= r || t.at !== s.at || s.at > r + 5e3) return;
    const o = await Qn(new TextEncoder().encode(JSON.stringify(s)), e.topic, !1, t.at);
    if (!o || o.kind !== "participant" || o.action !== "upsert" || [...this.#o.values()].some(a => a.identity?.token === o.token)) return;
    const i = this.#receiveScopes().filter(a => a.grant.expires > r && a.grant.topic.key === o.key && a.grant.topic.source === o.source && a.routes.has(e.topic)).map(a => ({
        owner: a.grant.persona,
        operation: a.grant.operation,
        label: a.grant.topic.label
      })),
      n = new Set(i.map(a => a.operation));
    if(!n.size||!(await this.#N(e,n))||e.signal?.aborted)return;
    if(o.intro)await Nr.observeAddress(o,e.server,e.topic,t.expires,true);
    if(t.proof&&!e.signal?.aborted)await Nr.rememberProof(e.server,e.topic,t.proof,o,t.expires);
    if(!this.#k(e)||t.expires<=Date.now())return;
    const active=new Set(this.#receiveScopes().filter(row=>row.routes.has(e.topic)).map(row=>row.grant.operation));
    const owners=i.filter(owner=>active.has(owner.operation));
    if(!owners.length)return;
    this.dispatchEvent(new CustomEvent("peer-observation", {
      detail: {
        event: o,
        owners,
        server: e.server,
        area: e.topic.split("/")[3],
        path: e.topic,
        historical: !0,
        recap: {
          ingress: o.at,
          expiry: t.expires
        }
      }
    })); this.#w();
  }
  async #B(e, t) {
    const r = JSON.parse(t);
    if (r?.kind !== "OZ_RECAP") return !1;
    const s = r.record,
      o = Date.parse(s?.At),
      i = Date.parse(s?.Expires),
      n = Date.now();
    if (!Number.isFinite(o) || !Number.isFinite(i) || o > n || i <= n || typeof s?.Payload != "string") return !0;
    const a = Uint8Array.from(atob(s.Payload), m => m.charCodeAt(0)),
      u = await Qn(a, e.topic, !1, o);
    if (!u || u.kind !== "participant" || u.action !== "upsert" || [...this.#o.values()].some(m => m.identity?.token === u.token)) return !0;
    const h = new Set(this.#receiveScopes().filter(m => m.grant.expires > n && m.grant.topic.key === u.key && m.grant.topic.source === u.source && m.routes.has(e.topic)).map(m => m.grant.operation));
    if (!h.size || !(await this.#N(e, h)) || i <= Date.now()) return !0;
    const p = JSON.stringify([u.token, u.key, u.sequence, e.topic]),
      g = this.#receiveScopes().filter(m => h.has(m.grant.operation)).map(m => ({
        owner: m.grant.persona,
        operation: m.grant.operation,
        label: m.grant.topic.label
      }));
    if(u.intro)await Nr.observeAddress(u,e.server,e.topic,i,true);
    if(!this.#k(e)||i<=Date.now())return true;
    return this.dispatchEvent(new CustomEvent("peer-observation", {
      detail: {
        event: u,server:e.server,
        owners: g,
        area: e.topic.split("/")[3],
        path: e.topic,
        historical: !0,
        recap: {
          ingress: o,
          expiry: i
        }
      }
    })), this.#m.set(p, {
      event: u,
      ingress: o,
      expiry: i,
      path: e.topic,
      owners: h
    }), this.#w(), !0;
  }
  earlier(e, t) {
    const r = this.#t.get(Nt(e, t)),
      s = Date.now();
    if (!r || r.grant.expires <= s) return [];
    const records = [...this.#m.values(), ...(this.rememberedRecaps?.(e) ?? [])].filter(i => Ot(i.event, e) && i.owners.has(r.grant.operation) && i.event.until <= s && i.expiry > s && r.routes.has(i.path));
    return [...new Map(records.map(i => [JSON.stringify([gs(i.event),i.event.sequence]), i])).values()].sort((a,b) => b.ingress-a.ingress);
  }
  people(e, t) {
    const r=this.#t.get(Nt(e,t))??this.#observers.get(Nt(e,t)),now=Date.now();
    if(!r||!this.#n||r.grant.expires<=now)return [];
    const people = new Map();
    for (const row of this.#s.values()) {
      const event = row.event;
      if (event.until <= now || event.kind !== 'participant' || event.action !== 'upsert' || event.key !== t.key || event.source !== t.source || !Ot(event,e) || ![...row.seen.values()].some(msg => r.routes.has(msg.topic) && this.#k(msg))) continue;
      const old = people.get(event.token);
      if (!old || old.sequence < event.sequence || old.sequence === event.sequence && !Nr.address(old) && Nr.address(event)) people.set(event.token, event);
    }
    return [...people.values()];
  }
  observedTopics(owner, now = Date.now()) {
    if (!owner || !this.#n) return [];
    const topics = new Map();
    for (const scope of this.#receiveScopes(now)) {
      if (scope.grant.persona !== owner) continue;
      const topic = scope.grant.topic;
      topics.set(Nt(owner,topic), topic);
    }
    const active = new Set();
    for (const {event,seen} of this.#s.values()) {
      if (event.kind !== "participant" || event.until <= now || !Ot(event,owner)) continue;
      const id = Nt(owner,event);
      if (topics.has(id) && !active.has(id) && [...seen.values()].some(msg => this.topicPathPermitted(owner,event,null,msg.topic,now) && this.#k(msg))) active.add(id);
    }
    return [...active].map(id => topics.get(id));
  }
  connectedTopics(e) {
    return this.records(e).filter(t => this.state(e, t.topic) === "Discoverable").map(t => t.topic);
  }
  acquireSpotRange(precision) {
    // Compatibility with existing Spot range controls. All authorized prefixes already hold leases.
    return this.#n && pins.enabled().some(pin => pin.precision >= precision);
  }
  permitsSpotPath(path) {
    return this.#n && Ur.permits(path);
  }
  spots() {
    return this.spotSource ? this.spotSource() : this.#M().filter(e => e.kind === "spot" && Ot(e));
  }
  spotCreator(e) {
    return this.#M().find(t => Ot(t) && t.kind === "spot-enrol" && t.key === e.key && t.token === e.token && t.cell === e.cell && t.revision === e.revision);
  }
  #M() {
    return [...this.#s.values()].filter(e => e.event.until > Date.now() && [...e.seen.values()].some(t => this.#k(t))).map(e => e.event);
  }
}

const Ze = new Od(),
  Rd = 12e4,
  Cd = 24e4,
  Md = (l, e = Date.now()) => ({
    green: l !== null && e - l < Rd,
    listed: l !== null && e - l < Cd
  }),
  lt = (l, e) => JSON.stringify([l, e]),
  er = l => "scope:" + gs(l),
  Sl = l => {
    const e = l.expression?.name && Nr.peerId(l);
    return e && e !== l.token ? e : er(l);
  };

function Yt(l) {
  return l.kind === "spot-enrol";
}

const Bd = new Set(["I AM", "WHAT I WANT", "MY EMOJIS", "My words"]);

function Nd(l, e) {
  if (!l || l.event.action === "withdraw" || e.action === "withdraw" || !!l.event.expression?.name != !!e.expression?.name) return [];
  const t = new Map(Ls(e.expression).map(([s, o]) => [s, o])),
    r = l.previous.filter(s => t.has(s.label) && t.get(s.label) !== s.value);
  for (const [s, o] of Ls(l.event.expression)) {
    if (!Bd.has(s) || !t.has(s) || t.get(s) === o) continue;
    const i = r.find(n => n.label === s && n.value === o);
    i ? i.at = l.event.at : r.push({
      label: s,
      value: o,
      at: l.event.at
    });
  }
  return r;
}

const bc = new Promise((l, e) => {
  const t = indexedDB.open("oz-peer-memory", 1);
  t.onupgradeneeded = () => {
    t.result.createObjectStore("keys"), t.result.createObjectStore("contexts");
  }, t.onsuccess = () => l(t.result), t.onerror = () => e(t.error);
});

async function sr(l, e, t) {
  const r = await bc;
  return new Promise((s, o) => {
    const i = r.transaction(l, e),
      n = t(i.objectStore(l));
    i.oncomplete = () => s(n.result), i.onabort = () => o(i.error ?? Error("Peer memory storage failed."));
  });
}

const Cs = navigator.locks.request("oz-peer-memory-key", async () => {
  const l = await sr("keys", "readonly", t => t.get("storage"));
  if (l) return l;
  const e = await crypto.subtle.generateKey({
    name: "AES-GCM",
    length: 256
  }, !1, ["encrypt", "decrypt"]);
  return await sr("keys", "readwrite", t => t.add(e, "storage")), e;
});

function jd(l, e) {
  return l.mode === e.mode && JSON.stringify([l.roles, l.relevants, l.expression]) === JSON.stringify([e.roles, e.relevants, e.expression]);
}

const ar = new TextEncoder(),
  mc = new TextDecoder();

class iy extends EventTarget {
  constructor(e, t) {
    super(), this.ws = e, this.spots = t, this.rows = new Map(), this.received = new Map(), this.saved = Promise.resolve(), this.awaiting = new Map(), this.error = "", Ze.rememberedRecaps = r => this.forOwner(r).filter(row=>row.recap&&this.retained(row)&&sourceObservations(row)[row.path]?.sequence===row.event.sequence).map(row=>({
        event:row.event,...row.recap,path:row.path,owners:new Set([row.operation])
      })), this.ready = this.restore().catch(() => {
      this.error = "Saved peer knowledge could not be opened.", this.changed();
    }), Ze.addEventListener("peer-observation", r => {
      const s = r.detail,
        o = e.owner?.id,
        n = Ze.spots().find(u => u.key === s.event.key && u.token === s.event.token && u.revision === s.event.revision && u.cell === s.event.cell),
        a = s.event.kind === "participant" || s.path === s.event.key ? s.owners : o && s.event.kind === "spot-enrol" && n ? [{
          owner: o,
          operation: "geo",
          label: n.title
        }] : [];
      this.ready.then(async()=>{
        const group=s.event.action==="upsert"&&s.event.expression?.name&&s.event.intro?.group
          ? (Nr.verified(s.event)?.groupId||await Nr.groupIdentity053(s.event)) : undefined;
        this.observe({...s,group053:group},a);
      }).catch(error=>console.warn("OZ peer observation",error));
    }), Nr.addEventListener("change", () => {
      this.ready.then(() => {
        for (const [r, s] of this.awaiting) {
          if (s.deadline <= Date.now()) {
            this.awaiting.delete(r);
            continue;
          }
          hi(s.detail.event, s.scope.owner) !== "await-proof" && (this.awaiting.delete(r), this.observe(s.detail, [s.scope]));
        }
        this.bindCurrent();
      });
    });
  }
  changed() {
    this.dispatchEvent(new Event("change"));
  }
  async restore() {
    await wc(async e => {
      if(!e.recoveryOnly&&e.event?.action==='upsert'&&e.event.intro&&e.addressServer&&(!e.historical||e.recap?.expiry>Date.now())){
        const expires=e.historical?e.recap.expiry:Number.MAX_SAFE_INTEGER;
        if(e.verifiedAddress052?.sig===e.event.sig){
          // The authenticated encrypted row records a previous verification.
          // The demand controller rechecks the signed record on use.
          Nr.restoredAddresses052.set(e.event,{expires,groupId:e.verifiedAddress052.groupId,
            route:{sign:e.event.publicKey,box:e.event.intro.box,server:e.addressServer}});
        }else await Nr.observeAddress(e.event,e.addressServer,e.path,expires,false,false);
      }
      if(e.event?.action==="upsert"&&e.event.expression?.name&&e.event.intro?.group&&!e.recoveryOnly&&(!e.historical||e.recap?.expiry>Date.now())){
        const group=await Nr.groupIdentity053(e.event);
        if(group)e.peerKey=group;
        else e.peerKey=er(e.event);
      }
      if(e.event?.intro?.group===""&&e.peerKey?.startsWith("persona:"))e.peerKey=er(e.event);
      // 052 saved the preceding disclosure separately. Import only values still
      // authorized under this named, nonwithdrawn source.
      if(e.event.action==="withdraw"||e.left||!e.event.expression?.name){delete e.knownDisclosure;if(!e.event.expression?.name&&e.peerKey.startsWith("persona:"))e.peerKey=er(e.event);}
      if(e.knownDisclosure){e.retained053=rememberFields(e.retained053,{...e.event,...e.knownDisclosure},e.event,e.historical?e.recap?.expiry:0);delete e.knownDisclosure;}
      e.handle ? this.rows.set(lt(e.owner, e.context), e) : this.set({
        ...e,
        handle: crypto.randomUUID(),
        firstSeen: e.lastSeen
      });
    }, () => {
      this.error = "Some saved peer observations are unreadable.", ci("peer observations");
    });
    this.bindCurrent();this.changed();
  }
  set(e) {
    if (ut.has(e.owner)) return;
    const t = lt(e.owner, e.context);
    this.rows.set(t, e), this.saved = this.saved.then(() => vc(e)).catch(() => {
      this.error = "Peer knowledge could not be saved on this device.", ci("peer observation write"), this.changed();
    });
  }
  settled() {
    return this.saved;
  }
  async forgetOwner(e) {
    await this.ready;
    for (const [t, r] of this.rows) r.owner === e && (this.rows.delete(t), this.received.delete(t));
    for (const [t, r] of this.awaiting) r.scope.owner === e && this.awaiting.delete(t);
    await this.saved, this.changed();
  }
  async deletePeer(e, t) {
    await this.ready;
    const r = this.forPeer(e, t, true);
    await this.saved;
    for (const s of r) {
      const o = await crypto.subtle.digest("SHA-256", ar.encode(lt(e, s.context)));
      await sr("contexts", "readwrite", n => n.delete(o));
      const i = lt(e, s.context);
      this.rows.get(i) === s && this.rows.delete(i), this.received.delete(i), this.awaiting.delete(i);
      for (const [key,pending] of this.awaiting) if (pending.scope.owner === e && gs(pending.detail.event) === s.context) this.awaiting.delete(key);
    }
    this.changed();
  }
  observe(e, t) {
    const {
      event: r,
      area: s,
      path: o
    } = e;
    if (r.action === "withdraw") {
      for (const i of this.rows.values()) {
        if (e.path === r.key && !t.some(h => h.owner === i.owner && h.operation === i.operation) || !Ot(r, i.owner)) continue;
        const n = i.event;
        if (n.token !== r.token || n.key !== r.key || n.source !== r.source || n.kind !== r.kind && !(r.kind === "spot" && Yt(n))) continue;
        const receiptKey = lt(i.owner, i.context);
        let withdrawalRevocations=i.revoked053;
        if (r.kind === "participant" && e.path.startsWith("/oz/geohash/")) {
          const paths = this.geoPaths(i);
          // A withdrawal also revokes an expired live lease retained for
          // asynchronous INTRO. Preserve unrelated surviving geographic routes.
          const receipt=paths[o]??i.geoPaths?.[o]??sourceObservations(i)[o]??(i.path===o?n:undefined);
          if(!receipt||receipt.sequence>=r.sequence||n.revision>r.revision)continue;
          delete paths[o];
          const seen = this.received.get(receiptKey);
          if (seen) this.received.set(receiptKey, {...seen, epochs: seen.epochs.filter(epoch => epoch.path !== o)});
          const revoked={...i.revoked053,[o]:{revision:r.revision,sequence:r.sequence}};
          const sources={...sourceObservations(i)};delete sources[o];
          withdrawalRevocations=revoked;
          const surviving=Object.keys(paths)[0]??Object.keys(sources)[0];
          if (surviving) {
            const alternate = Ze.people(i.owner,r).find(event=>event.token===r.token&&Object.hasOwn(paths,"/oz/geohash/"+event.prefix+"/"+event.hash));
            const activePath = alternate ? "/oz/geohash/" + alternate.prefix + "/" + alternate.hash : surviving;
            this.set({...i,geoPaths:paths,revoked053:revoked,sources053:sources,retained053:undefined,event:alternate??i.event,path:activePath,area:activePath.split("/")[3]});
            continue;
          }
        } else if (n.revision > r.revision || n.sequence >= r.sequence) continue;
        this.received.delete(receiptKey);
        if (e.path === r.key) {
          this.set({
            ...i, sources053:{},retained053:[], knownDisclosure:undefined, previous:[], verifiedAddress052:undefined,
            left: !0,
            event: {
              ...i.event,expression:undefined,roles:[],relevants:[],intro:undefined,
              action: "withdraw",
              at: r.at,
              sequence: r.sequence,
              revision: r.revision
            },
            lastSeen: r.at
          }), !i.left && !e.historical && this.spots.participantActivity(r.key, i.owner, r, "participant disconnected");
          continue;
        }
        const a = {
          ...r,
          kind: n.kind,
          title: "",
          description: "",
          roles: [],
          relevants: []
        };
        delete a.expression;
        const u = Yt(n) ? i.owner === this.ws.owner?.id && this.permitted(i) : t.some(h => h.owner === i.owner && h.operation === i.operation);
        this.set({
          ...i,
          event: a, revoked053:withdrawalRevocations, sources053:{},retained053:[], knownDisclosure:undefined, verifiedAddress052:undefined,
          geoPaths: {},
          previous: [],
          lastSeen: u ? Math.max(i.lastSeen, r.at) : i.lastSeen
        });
      }
      this.changed();
      return;
    }
    for (const i of t) {
      if (ut.has(i.owner) || this.owns(i.owner, r)) continue;
      const n = gs(r),
        a = lt(i.owner, n),
        u = hi(r, i.owner);
      if (u === "await-proof") {
        const now=Date.now();
        for (const [m,d] of this.awaiting)if(d.deadline<=now)this.awaiting.delete(m);
        const pendingKey = r.kind === "participant" ? lt(a,o) : a;
        if(this.awaiting.size>=512&&!this.awaiting.has(pendingKey))this.awaiting.delete(this.awaiting.keys().next().value);
        (this.awaiting.get(pendingKey)?.detail.event.sequence ?? -1) < r.sequence && this.awaiting.set(pendingKey, {
          deadline:Math.min(r.until,now+Jn),detail: e,
          scope: i
        });
        continue;
      }
      if (u === "deny") continue;
      const h = this.rows.get(a), geographic = r.kind === "participant" && o.startsWith("/oz/geohash/");
      if(h?.event.action==="withdraw"&&(r.revision<h.event.revision||r.sequence<=h.event.sequence))continue;
      const revoked=h?.revoked053?.[o];
      if(revoked&&(revoked.revision>r.revision||revoked.revision===r.revision&&revoked.sequence>=r.sequence))continue;
      const paths = geographic ? this.geoPaths(h) : undefined;
      if (geographic && (paths[o]?.sequence ?? -1) <= r.sequence) paths[o] = {sequence:r.sequence, until:e.historical ? e.recap?.expiry ?? r.until : r.until};
      const previousSource=h&&sourceObservations(h)[o];
      const currentPacket=!previousSource||r.revision>=previousSource.revision&&r.sequence>=previousSource.sequence;
      if (!e.historical && currentPacket && r.action === "upsert" && Date.now() - r.at < 9e4 && (!h || geographic || h.event.revision <= r.revision && h.event.sequence <= r.sequence && h.event.at <= r.at)) {
        const seen = this.received.get(a), at = Math.min(Date.now(), r.at), receipts = new Map((seen?.epochs ?? []).filter(epoch => Date.now() - epoch.at < 9e4 && epoch.until > Date.now()).map(epoch => [JSON.stringify([epoch.id, epoch.connection, epoch.path]), epoch]));
        for (const server of Oe.status()) {
          if (server.id !== e.server || e.connection !== server.lastConnection || !["READY", "CONNECTED", "RESTORING"].includes(server.state) || !server.subscriptions.some(sub => sub.topic === o && sub.status === "acknowledged")) continue;
          const epoch = {id: server.id, connection: server.lastConnection, path: o, at, until: r.until};
          receipts.set(JSON.stringify([epoch.id, epoch.connection, epoch.path]), epoch);
        }
        this.received.set(a, {at: Math.max(seen?.at ?? 0, at), epochs: [...receipts.values()]});
      }
      if (h && (h.event.revision > r.revision || h.event.sequence > r.sequence || h.event.at > r.at || h.event.sequence === r.sequence && !(h.historical && !e.historical))) {
        const sources=observeSource(h,r,o,e.historical?e.recap?.expiry:0,true);
        const changedPath=geographic&&JSON.stringify(h.geoPaths)!==JSON.stringify(paths);
        const changedScope=!geographic&&!e.historical&&h.event.sequence===r.sequence&&(h.operation!==i.operation||h.path!==o||h.area!==s);
        if(sources!==h.sources053||changedPath||changedScope)
          this.set({...h,...(changedScope&&{...i,area:s,path:o}),...(changedPath&&{geoPaths:paths}),sources053:sources});
        continue;
      }
      const scopeContinues=sameDisclosureScope(h,r);
      const p=e.group053||Sl(r);
      const g=h&&h.event.publicKey===r.publicKey;
      !e.historical && o === r.key && (!h || h.left || !jd(h.event, r)) && this.spots.participantActivity(r.key, i.owner, r, !h || h.left ? "participation received" : "participation updated"), this.set({
        ...i,
        area: s,
        path: o,
        ...(paths && {geoPaths: paths}),
        context: n,
        event: r,
        addressServer:e.server??h?.addressServer,
        verifiedAddress052:r.intro&&Nr.verified(r)?{sig:r.sig,groupId:Nr.verified(r).groupId}:undefined,
        peerKey: p,
        left: !1,
        historical: !!e.historical,
        recap: e.recap,
        handle: g ? h.handle : crypto.randomUUID(),
        firstSeen: g ? h.firstSeen : r.at,
        lastSeen: r.at,
        privacySince053:scopeContinues?h.privacySince053:(h?r.at:undefined),
        sources053:observeSource(h,r,o,e.historical?e.recap?.expiry:0,false),
        revoked053:h?.revoked053,
        previous:[]

      });
    }
    t.length && this.changed();
  }
  bindCurrent() {
    let e = !1;
    for (const t of this.rows.values()) {
      if (!Ot(t.event, t.owner) || !t.event.expression?.name) continue;
      const r = Sl(t.event);
      if (r === er(t.event) || r === t.peerKey) continue;
      const s = t.peerKey !== er(t.event) && t.peerKey !== r;
      this.set({
        ...t,
        peerKey: r,
        handle: s ? crypto.randomUUID() : t.handle,
        firstSeen: s ? t.event.at : t.firstSeen
      }), e = !0;
    }
    e && this.changed();
  }
  retained(row,now=Date.now()){
    return !!row&&!row.recoveryOnly&&!row.left&&row.event.action==="upsert"&&
      (row.sources053?Object.values(row.sources053).some(source=>!source.expiry||source.expiry>now):!row.historical||row.recap?.expiry>now);
  }
  published(row,path,now=Date.now()){
    if(!this.retained(row,now))return false;
    const sources=sourceObservations(row);
    const valid=([p,source])=>!source.expiry&&source.until>now&&this.permitsPath(row,p,now);
    return path?sources[path]&&valid([path,sources[path]]):Object.entries(sources).some(valid);
  }
  identity(owner,key){
    if(!key)return key;
    const context=key.startsWith("scope:")?key.slice(6):null;
    const row=context&&this.rows.get(lt(owner,context));
    const observed=row&&this.retained(row)&&row.event.expression?.name?row.peerKey:key;
    return this.relationshipIdentity?.(owner,observed)||observed;
  }
  forOwner(e) {
    return [...this.rows.values()].filter(t => t.owner === e);
  }
  byContext(e, t) {
    return this.rows.get(lt(e, t));
  }
  forPeer(e, t, includeRetired=false) {
    const key=this.identity(e,t);
    return this.forOwner(e).filter(r=>this.identity(e,r.peerKey)===key&&(includeRetired||this.retained(r)&&Ot(r.event,e))).sort((r, s) => s.lastSeen - r.lastSeen || r.context.localeCompare(s.context));
  }
  owns(e, t) {
    if (t.kind === "participant") return Ze.record(e, t)?.identity?.token === t.token;
    const r = this.spots.relation(t.key, e);
    return r?.identity?.token === t.token || r?.author?.token === t.token;
  }
  geoPaths(row, now = Date.now()) {
    if (!row || row.event.action !== "upsert") return {};
    const paths = row.geoPaths ?? {[row.path]: {sequence:row.event.sequence, until:row.historical ? row.recap?.expiry ?? row.event.until : row.event.until}};
    return Object.fromEntries(Object.entries(paths).filter(([path,receipt]) => path.startsWith("/oz/geohash/") && receipt.until > now));
  }
  permitsPath(e, path, now) {
    if (Yt(e.event) && path === e.event.key) {
      const link = this.spots.relation(e.event.key, e.owner);
      return !e.left && !link?.deleted && (link?.state === "observer" || link?.state === "participant" || (this.spots.visits054?.get(link?.key)??0)>now) && Ot(e.event, e.owner);
    }
    if (!pins.match(path).length) return false;
    return Yt(e.event) ? Ze.permitsSpotPath(path) : Ze.topicPathPermitted(e.owner,e.event,e.operation,path,now);
  }
  permitted(e, t = Date.now()) {
    if (e.recoveryOnly || this.owns(e.owner, e.event)) return !1;
    if (e.event.action !== "upsert") return false;
    const paths = e.event.kind === "participant" ? Object.keys(this.geoPaths(e,t)) : [e.path];
    return paths.some(path => this.permitsPath(e,path,t));
  }
  remembered(e, t = Date.now()) {
    if(e.recoveryOnly||e.left||e.event.action!=="upsert"||this.owns(e.owner,e.event)||!Ot(e.event,e.owner))return false;
    if(e.historical)return !!e.recap && e.recap.expiry>t && this.permitted(e,t);
    // A live lease expiring only ends current presence. The saved scoped
    // address can initiate private delivery while its original audience is authorized.
    return !!e.event.intro && !!e.addressServer && this.permitsPath(e,e.path,t);
  }
  current(e, now = Date.now()) {
    if (!this.retained(e,now)||!this.permitted(e,now)) return false;
    const received = this.received.get(lt(e.owner, e.context));
    if (!received || now - received.at >= 9e4 || !navigator.onLine) return !1;
    return Oe.status().some(server => ["READY", "CONNECTED", "RESTORING"].includes(server.state) && received.epochs.some(epoch => epoch.id === server.id && epoch.connection === server.lastConnection && this.published(e,epoch.path ?? e.path,now) && now - (epoch.at ?? received.at) < 9e4 && (epoch.until ?? e.event.until) > now && server.subscriptions.some(sub => sub.topic === (epoch.path ?? e.path) && sub.status === "acknowledged")));
  }
  active(e, filter) {
    const peers=new Map(),rowsForOwner=this.forOwner(e).filter(row=>this.retained(row)&&!this.owns(e,row.event)&&Ot(row.event,e));
    for (const row of rowsForOwner) {
      const key=this.identity(e,row.peerKey);
      const peer = peers.get(key);
      if (peer) {
        peer.contexts.push(row);
        peer.lastSeen = Math.max(peer.lastSeen, row.lastSeen);
      } else peers.set(key, {key, lastSeen: row.lastSeen, sample: row, contexts: [row]});
    }
    const rows = [];
    for (const peer of peers.values()) {
      const matching = peer.contexts.filter(row => !filter?.enabled || Rc(row.event, filter)).sort((a, b) => Number(this.current(b)) - Number(this.current(a)) || Number(b.event.action === "upsert") - Number(a.event.action === "upsert") || oz45StableCompare(a.context,b.context));
      if (!matching.length) continue;
      peer.sample = matching[0];
      peer.online = peer.contexts.some(row => this.current(row));
      rows.push(peer);
    }
    const now = Date.now(), order = peer => ({key:peer.key,online:peer.online,at:peer.lastSeen,name:peer.sample?.event.expression?.name??peer.sample?.knownDisclosure?.expression?.name});
    return rows.sort((a,b) => oz45PeerOrder(order(a),order(b),now));
  }
  online(e, filter) {
    return this.active(e, filter).filter(peer => peer.online);
  }
}

async function wc(l, e) {
  const t = await Cs,
    r = await sr("contexts", "readonly", s => s.getAll());
  for (const s of r) try {
    const o = await crypto.subtle.decrypt({
        name: "AES-GCM",
        iv: s.iv,
        additionalData: s.id
      }, t, s.data),
      i = JSON.parse(mc.decode(o));
    if (!i.owner || !i.event || gs(i.event) !== i.context || !Array.isArray(i.previous)) throw Error();
    const n = new Uint8Array(await crypto.subtle.digest("SHA-256", ar.encode(lt(i.owner, i.context)))),
      a = new Uint8Array(s.id);
    if (n.length !== a.length || !n.every((u, h) => u === a[h])) throw Error();
    await l(i);
  } catch {
    e();
  }
}

async function vc(l) {
  const e = await Cs,
    t = crypto.getRandomValues(new Uint8Array(12)),
    r = await crypto.subtle.digest("SHA-256", ar.encode(lt(l.owner, l.context))),
    s = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv: t,
      additionalData: r
    }, e, ar.encode(JSON.stringify(l)));
  await sr("contexts", "readwrite", o => o.put({
    id: r,
    iv: t,
    data: s
  }, r));
}

async function oy(l) {
  const e = lt(l.owner, l.context);
  return navigator.locks.request("oz-peer-recovery/" + e, async () => {
    const t = await crypto.subtle.digest("SHA-256", ar.encode(e)),
      r = await sr("contexts", "readonly", s => s.get(t));
    if (r) {
      const s = await crypto.subtle.decrypt({
          name: "AES-GCM",
          iv: r.iv,
          additionalData: t
        }, await Cs, r.data),
        o = JSON.parse(mc.decode(s));
      if (o.owner !== l.owner || o.context !== l.context) throw Error("Conflicting local observation");
      if (o.event.revision > l.event.revision || o.event.sequence >= l.event.sequence || o.event.at > l.event.at) return !1;
    }
    return await vc({
      ...l,
      recoveryOnly: !0
    }), !0;
  });
}

async function Ud(l, e = !1) {
  const t = [];
  let r = 0,
    s = !1;
  await wc(n => {
    n.owner === l ? t.push(crypto.subtle.digest("SHA-256", ar.encode(lt(l, n.context)))) : s = !0;
  }, () => r++);
  const o = await Promise.all(t),
    i = await bc;
  return await new Promise((n, a) => {
    const u = i.transaction("contexts", "readwrite"),
      h = u.objectStore("contexts");
    if (e && !s && r) h.clear(), r = 0;else for (const p of o) h.delete(p);
    u.oncomplete = () => n(), u.onabort = () => a(u.error);
  }), r;
}

const Dr = "oz.persona.deletion.pending";

function Pn(l, e, t) {
  return new Promise((r, s) => {
    const o = l.transaction(e, "readwrite", {
      durability: "strict"
    });
    o.oncomplete = () => r(), o.onabort = () => s(o.error ?? Error("Local deletion was interrupted.")), t(o);
  });
}

function ai(l, e) {
  const t = l.openCursor();
  t.onsuccess = () => {
    const r = t.result;
    r && (e(String(r.key), r.value) && r.delete(), r.continue());
  };
}

async function Ld(l) {
  await Pn(await ps, ["settings"], e => {
    const t = e.objectStore("settings"),
      r = t.get(Dr);
    r.onsuccess = () => {
      if (r.result && r.result !== l) {
        e.abort();
        return;
      }
      t.put(l, Dr);
    };
  }), ut.add(l);
}

const Al = "oz.memory.clock.",
  xl = "oz.memory.browser/";

function li(l) {
  try {
    return JSON.parse(l);
  } catch {
    ci("malformed shared preference");
    return;
  }
}

const kl = l => l.startsWith(Al) ? l.slice(Al.length) : l;

async function Dd(l) {
  const e = await ps,
    t = e.transaction("settings"),
    r = t.objectStore("settings"),
    s = "live.persona.profile.",
    o = r.get("defaultPersona"),
    i = r.get("live.personas"),
    n = r.getAllKeys(IDBKeyRange.bound(s, s + "￿"));
  return new Promise((a, u) => {
    t.oncomplete = () => {
      try {
        const h = JSON.parse(i.result ?? "[]");
        a(o.result?.id === l && Array.isArray(h) && h.every(p => p?.id === l) && n.result.every(p => p === s + l));
      } catch {
        a(!1);
      }
    }, t.onabort = () => u(t.error);
  });
}

async function _c(l) {
  ut.add(l);
  const [e, t] = await Mc(),
    r = t.filter(h => h.persona === l),
    s = new Set(r.map(h => h.id)),
    o = t.filter(h => h.persona !== l && !h.deleted),
    i = new Set(r.filter(h => (h.created || h.imported) && !o.some(p => p.id === h.id)).map(h => h.id)),
    n = ["oz.questions.visit", "oz.spot.activity", "oz.spot.detail"];
  for (const h of n) {
    const p = je.getItem(h);
    if (p && ((h === "oz.questions.visit" && li(p)?.owner === l || h === "oz.spot.detail" && i.has(p)) && je.removeItem(h), h === "oz.spot.activity")) {
      const g = li(p);
      Array.isArray(g) && je.setItem(h, JSON.stringify(g.filter(m => m?.owner !== l && !i.has(m?.id))));
    }
  }
  if (!(await Bc())) throw Error("The durable preference store is unavailable.");
  for (const h of [localStorage, sessionStorage]) {
    for (const p of Object.keys(h)) Ds(kl(p), l) && h.removeItem(p);
    if (h === sessionStorage) {
      const p = h.getItem("oz.questions.visit");
      p && li(p)?.owner === l && h.removeItem("oz.questions.visit"), i.has(h.getItem("oz.spot.detail") ?? "") && h.removeItem("oz.spot.detail");
    }
  }
  await Pn(await Nc, ["links", "memory"], h => {
    const p = h.objectStore("memory");
    for (const g of e) if (s.has(g.id)) {
      if (i.has(g.id)) p.delete(g.id);
    }
    ai(h.objectStore("links"), (g, m) => m.persona === l);
  }), await Pn(await jc, ["grants", "spots"], h => {
    for (const p of ["grants", "spots"]) ai(h.objectStore(p), (g, m) => m.persona === l);
  }), await Nr.forgetOwner(l);
  const a = await Dd(l),
    u = (await Dc(l, a)) + (await Ud(l, a));
  return await Pn(await ps, ["settings"], h => {
    const p = h.objectStore("settings"),
      g = p.get("defaultPersona"),
      m = p.get("live.personas"),
      d = p.get("live.foreground"),
      w = p.get("live.foreground.history");
    w.onsuccess = () => {
      const _ = [g.result, ...JSON.parse(m.result ?? "[]")].filter(S => S && S.id !== l);
      _.length ? p.put(_[0], "defaultPersona") : p.delete("defaultPersona"), p.put(JSON.stringify(_.slice(1)), "live.personas");
      const A = (Array.isArray(w.result) ? w.result : []).filter(S => _.some(k => k.id === S)),
        v = _.some(S => S.id === d.result) ? d.result : A[0] ?? _[0]?.id;
      v ? p.put(v, "live.foreground") : p.delete("live.foreground"), p.put(A, "live.foreground.history"), p.delete(Dr);
    }, ai(p, _ => {
      const A = kl(_);
      return A.startsWith(xl) ? !!Ds(A.slice(xl.length), l) : ["live.persona.profile.", "live.interests.", "live.persona.filters.006b."].some(v => A === v + l) || ["text:", "semantic:"].some(v => A.startsWith("oz.removed.interest." + l + "." + v));
    });
  }), {
    removed: i,
    unidentified: u
  };
}

async function Fd() {
  await navigator.locks.request("oz-persona-delete-commit", async () => {
    const l = await Cc(Dr);
    if (typeof l != "string") return;
    const e = await _c(l);
    sessionStorage.setItem("oz.restore.result", "Persona deleted locally. Remote withdrawal could not be confirmed after interruption." + (e.unidentified ? " Some older encrypted records have no recoverable owner binding." : ""));
  });
}

const sy = Object.freeze(Object.defineProperty({
  __proto__: null,
  beginDeletion: Ld,
  finishPendingDeletion: Fd,
  pendingDeletion: Dr,
  purgePersona: _c
}, Symbol.toStringTag, {
  value: "Module"
}));

export { pins, Gn as A, wc as B, Lc as C, oy as D, Xd as E, _d as F, ry as G, ty as H, Zd as I, Qd as J, zd as K, ny as L, Vd as M, Ld as N, _c as O, iy as P, sy as _, bl as a, qd as b, td as c, Ze as d, ey as e, Md as f, Oe as g, Ht as h, Yt as i, Ws as j, Kd as k, cd as l, gs as m, dc as n, Ur as o, Ot as p, Ye as q, Fs as r, Ed as s, cc as t, Gd as u, hs as v, Nr as w, Jd as x, ul as y };

/* OZ resource 094 */
