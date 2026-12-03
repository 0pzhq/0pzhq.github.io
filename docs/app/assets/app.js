import "./oz-analytics-087.js";
import {runtime as ozRuntime, localStorage, sessionStorage, indexedDB, navigator, BroadcastChannel} from "../_host/runtime.mjs";
import {installHud068, syncHud068Route, hud068PeerList, hud068ScrollHost, anchorHud068Dialog, showHudSelector} from "./hud-068.js";
import {versionVisibility} from "./version-visibility.js";
import {createPersonaCallsign, personaCallsignPattern} from "./index.js";
import {clientExperienceText, clientInterfaceText} from "./client-copy.js";
import {clientClosureText} from "./client-closure-copy.js";
import {chatEntryText} from "./chat-entry-copy.js";
import {topicCopy} from "./topic-copy.js";
import {creativeOption, creativeRole} from "./creative-copy.js";
import {emptyStateText} from "./empty-state-copy.js";
import {activityText, activityCount, activityRelative} from "./chat-activity-copy.js";
import {chatAccessibilityText} from "./chat-accessibility-copy.js";
import {profileLabel} from "./profile-labels.js";
import {questionnaireText} from "./questionnaire-copy.js";
import {profileDialogText} from "./profile-dialog-copy.js";
import {fixedOptionLabel} from "./fixed-option-labels.js";
import {fixedOptionMeaning, fixedValidationMessage, fixedNotice} from "./fixed-meaning-copy.js";
import {peerText} from "./peer-copy.js";
import {localizeClientShell} from "./client-static-copy.js";
import {radarLayout, radarMarkerSize, radarZoomMin, radarZoomMax} from "./radar-layout.js";
import {renderMembership061} from "./membership-061.js";
import {publicationFields,conversationGroups,sourceObservations} from "./peer-knowledge.js";
import {TopicEdits} from "./topic-edits.js";
import {SpotEdits054} from "./spot-edits.js";
import {SpotVisitors054} from "./spot-visitors.js";
import { HTTPSCatalogController } from "./catalog-https.js";
import {TopicHeat} from "./topic-heat.js";
import {GeoTopicDiscovery,geoTopicCopy,geoTopicReceiptLabel} from "./geo-topic-099.js";
import {SpotLists054,spotText054,rangeCoverage054} from "./spot-lists.js";
import {pinViewText, renderViewSelector, selectValidPinId, spotOrigins} from "./pin-views.js";
import { installPinManager, pinHudCopy102 } from "./pin-manager.js";
import {hudUxText093} from "./hud-ux-copy-093.js";
const ux093 = key => hudUxText093(Ih(),key);
const oz094RetryCopy={en:'Not confirmed. Review and try again.',he:'לא נשמר. יש לבדוק ולנסות שוב.',ru:'Не сохранено. Проверьте и повторите.',ja:'保存できませんでした。確認して再試行してください。',zh:'未保存。请检查后重试。',ko:'저장되지 않았습니다. 확인 후 다시 시도하세요.',es:'No se guardó. Revisa e inténtalo de nuevo.',pt:'Não foi salvo. Revise e tente novamente.',hi:'सहेजा नहीं गया। जाँचें और फिर कोशिश करें।',de:'Nicht gespeichert. Prüfen und erneut versuchen.',fr:'Non enregistré. Vérifiez et réessayez.',it:'Non salvato. Controlla e riprova.',pl:'Nie zapisano. Sprawdź i spróbuj ponownie.',uk:'Не збережено. Перевірте й повторіть.',nl:'Niet opgeslagen. Controleer en probeer opnieuw.',el:'Δεν αποθηκεύτηκε. Ελέγξτε και δοκιμάστε ξανά.',cs:'Neuloženo. Zkontrolujte a zkuste znovu.',sv:'Inte sparat. Granska och försök igen.'};
const oz094Copy=key=>oz094RetryCopy[Ih().split('-')[0]]??oz094RetryCopy.en;
import {GeoIpBootstrap} from "./geoip-bootstrap.js";
import {aw as geoIpEncode, X as geoIpBounds} from "./index.js";
import { restorePinBindings } from "./pin-restore.js";
import { pins, memoryController052 } from "./data.js";
import {controllers052,reachabilityController052,policy052} from "./protocol-controllers.js";
import {peerOrder as oz45PeerOrder, topicRef as oz45TopicRef, aggregateTopics as oz45AggregateTopics, topicFields as oz45TopicFields, differenceFields as oz45DifferenceFields, stableCompare as oz45StableCompare} from "./peer-order.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f || (m.f = ["./web-bootstrap.js", "./index.js", "./preference.js"])) => i.map(i => d[i]);

import { e as Co, v as yh, a as T0, c as qt, r as _o, d as wi, f as q0, g as Fs, h as jn, E as Hc, i as cf, t as Yn, j as ru, k as En, l as fixedBaseLabel, m as bh, b as Fe, n as $0, o as Ns, p as kr, q as Gs, u as au, w as Za, x as Si, y as Zs, z as cu, A as lo, B as ud, C as O0, D as wh, F as Es, G as M0, H as lf, I as Os, J as dl, K as ni, L as Mn, M as L0, N as N0, O as df, P as j0, Q as verifySpotAnnouncement, R as rr, S as B0, T as ul, U as signSpotAnnouncement, V as H0, W as F0, X as fl, Y as fd, Z as K0, _ as Go, $ as V0, a0 as W0, a1 as fixedBaseChoices, a2 as lu, a3 as Ms, a4 as J0, a5 as Sh, a6 as uo, a7 as _0, a8 as G0, a9 as Z0, aa as Lo, ab as xh, ac as Ya, ad as Y0, ae as Q0, af as Eh, ag as eo, ah as Qa, ai as X0, aj as ev, ak as zh, al as tv, am as nv, an as Ah, ao as Na, ap as pl, aq as sv, ar as uf, as as iv, at as ov, au as rv, s as Zo, av } from "./index.js";

import { h as cv, N as lv, c as Xs, m as du, R as li, g as Yo, b as gs, j as Vn, k as dv, e as Ch, s as Ih, r as uv } from "./preference.js";

import { l as Ph, w as kt, v as Sr, r as js, a as Rh, b as Th, prepareAdmission052, i as ds, f as pv, d as Ee, e as hv, P as gv, p as xr, g as wt, h as qh, j as Kc, k as $h, m as uu, n as fu, o as Xa, t as xn, q as Jt, s as Jn, u as mv, x as Zi, y as ec, A as pd, B as vv, C as yv, D as bv, E as wv, F as kv, G as Sv, H as ff, I as xv, J as Ev, K as zv, L as Av, N as Iv, O as Pv } from "./data.js";

const Io = window.ozShipping.selected.client,
  fo = "oz.website.basket.v1",
  Rv = "live.personas",
  Oh = "live.foreground",
  hd = typeof BroadcastChannel == "function" ? new BroadcastChannel("oz.workspace.028") : null,
  Mh = new EventTarget();

function pu() {
  Mh.dispatchEvent(new Event("change"));
}

hd && (hd.onmessage = pu);

addEventListener("oz:scoped-storage", t => {
  (t.key === fo || t.key === null) && pu();
});

function Nr() {
  pu(), hd?.postMessage(1);
}

const tc = t => new Promise((e, n) => {
    t.onsuccess = () => e(t.result), t.onerror = () => n(t.error);
  }),
  Tv = t => new Promise((e, n) => {
    t.oncomplete = () => e(), t.onabort = () => n(t.error ?? Error("Workspace transaction failed"));
  }),
  _t = t => t.source + ":" + t.key,
  hu = t => {
    const e = JSON.parse(t ?? "[]");
    if (!Array.isArray(e)) throw Error("Workspace data unavailable");
    return e;
  };

function gu() {
  const t = hu(localStorage.getItem(fo));
  if (t.some(e => !e || e.source !== "semantic" || !e.key || !Number.isFinite(e.addedAt))) throw Error("Temporary basket unavailable");
  return t;
}

async function qv() {
  return indexedDB.databases && !(await indexedDB.databases()).some(t => t.name === "oz-client") ? null : new Promise((t, e) => {
    const n = indexedDB.open("oz-client");
    let s = !1,
      i = !1;
    n.onupgradeneeded = o => {
      s = o.oldVersion === 0, n.transaction.abort();
    }, n.onerror = () => {
      i || (i = !0, s ? t(null) : e(Error("Workspace unavailable")));
    }, n.onblocked = () => {
      i = !0, e(Error("Workspace busy"));
    }, n.onsuccess = () => {
      i ? n.result.close() : t(n.result);
    };
  });
}

async function $v(t) {
  const [e, n, s, i, o] = await Promise.all(["defaultPersona", Rv, Oh, "oz.portability.rollback", "oz.persona.deletion.pending"].map(c => tc(t.get(c))));
  if (i || o || !e) throw Error("Workspace is not available");
  const r = [e, ...hu(n)];
  if (r.some(c => !c || typeof c.id != "string" || !c.id || typeof c.name != "string") || new Set(r.map(c => c.id)).size !== r.length) throw Error("Persona roster unavailable");
  const a = await Promise.all(r.map(async c => {
    const l = await tc(t.get("live.persona.profile." + c.id)),
      d = l ? JSON.parse(l) : c;
    return {
      id: c.id,
      name: d.name ?? c.name
    };
  }));
  if (s && !a.some(c => c.id === s)) throw Error("Selected Persona unavailable");
  return {
    owners: a,
    owner: s ?? e.id
  };
}

async function jr(t, e, n = !1) {
  if (!navigator.locks) throw Error("Workspace locking unavailable");
  return navigator.locks.request("oz-persona-portability-window", {
    mode: "shared",
    ifAvailable: !0
  }, async s => {
    if (!s) throw Error("Workspace busy");
    const i = await qv();
    if (!i) {
      if (n) return e(null, null);
      throw Error("Workspace not initialized");
    }
    try {
      const o = i.transaction("settings", t),
        r = o.objectStore("settings"),
        a = Tv(o);
      a.catch(() => {});
      try {
        const c = await e(r, await $v(r));
        return await a, c;
      } catch (c) {
        try {
          o.abort();
        } catch {}
        throw c;
      }
    } finally {
      i.close();
    }
  });
}

const nc = t => "live.interests." + t;

function Er(t, e) {
  if (!t.owners.some(n => n.id === e)) throw Error("Persona unavailable");
}

async function to(t, e) {
  const n = hu(await tc(t.get(nc(e))));
  if (n.some(s => !s || !["text", "semantic"].includes(s.source) || typeof s.key != "string" || typeof s.label != "string")) throw Error("Saved Interests unavailable");
  return n;
}

async function mu() {
  return jr("readonly", async (t, e) => t ? {
    ...e,
    state: "existing",
    rows: await to(t, e.owner)
  } : {
    state: "first",
    owners: [],
    rows: gu()
  }, !0);
}

function gd(t, e, n, s, i) {
  const o = nc(e),
    r = Date.now();
  t.put(JSON.stringify(n), o), t.put(r, "oz.memory.clock." + o);
  const a = "oz.removed.interest." + e + "." + _t(s);
  i ? t.delete(a) : t.put(r, a);
}

async function Ov(t) {
  await jr("readwrite", async (e, n) => {
    Er(n, t);
    const s = await tc(e.get("live.foreground.history")),
      i = [...new Set([t, n.owner, ...(Array.isArray(s) ? s : [])])];
    e.put(i.filter(o => n.owners.some(r => r.id === o)), "live.foreground.history"), e.put(t, Oh);
  }), Nr();
}

async function Lh(t, e, n) {
  const s = await jr("readwrite", async (i, o) => {
    Er(o, t);
    const r = await to(i, t),
      a = r.findIndex(c => _t(c) === _t(e));
    return a >= 0 !== n && (n ? r.push({
      ...e,
      addedAt: e.addedAt ?? Date.now()
    }) : r.splice(a, 1), gd(i, t, r, e, n)), r;
  });
  return Nr(), s;
}

async function Mv(t, e, n) {
  t !== e && (await jr("readwrite", async (s, i) => {
    Er(i, t), Er(i, e);
    const [o, r] = await Promise.all([to(s, t), to(s, e)]),
      a = o.find(c => _t(c) === _t(n));
    if (a) {
      if (r.some(c => _t(c) === _t(n)) || gd(s, e, [...r, a], a, !0), !(await to(s, e)).some(c => _t(c) === _t(n))) throw Error("Destination write failed");
      gd(s, t, o.filter(c => _t(c) !== _t(n)), a, !1);
    }
  }), Nr());
}

async function Lv(t, e) {
  await navigator.locks.request(fo, async () => {
    if ((await mu()).state !== "first") throw Error("Workspace changed. Select the current Persona.");
    const s = gu(),
      i = s.findIndex(o => _t(o) === _t(t));
    i >= 0 && s.splice(i, 1), localStorage.setItem(fo, JSON.stringify(s));
  }), Nr();
}

async function Nv(t) {
  return navigator.locks.request(fo, async () => {
    const e = gu();
    return e.length ? (await jr("readwrite", async (n, s) => {
      Er(s, t);
      const i = await to(n, t),
        o = new Set(i.map(_t));
      for (const r of e) o.has(_t(r)) || (i.push(r), o.add(_t(r))), n.delete("oz.removed.interest." + t + "." + _t(r));
      n.put(JSON.stringify(i), nc(t)), n.put(Date.now(), "oz.memory.clock." + nc(t));
    }), localStorage.removeItem(fo), Nr(), !0) : !1;
  });
}

function jv(t) {
  return t.map((e, n) => ({
    v: e,
    i: n
  })).sort((e, n) => (n.v.addedAt ?? 0) - (e.v.addedAt ?? 0) || n.i - e.i).map(e => e.v);
}

const ea = new Map();

function Nh(t) {
  const e = t || "en";
  return ea.has(e) || ea.set(e, fetch(ozRuntime.websiteURL("oz-031/topics/" + encodeURIComponent(e) + ".json"), {
    credentials: "omit",
    signal: AbortSignal.timeout(5e3)
  }).then(n => {
    if (!n.ok) throw Error("Catalog labels unavailable");
    return n.json();
  }).catch(n => {
    throw ea.delete(e), n;
  })), ea.get(e);
}

function gl(t, e) {
  const n = document.createElement(t);
  return n.textContent = e, n;
}

async function Dv(t, e, n, s, i, o) {
  const r = o?.labels ?? (await Nh(n).catch(() => ({}))),
    a = document.createElement("div"),
    c = (l, d) => {
      const u = gl("button", l);
      return u.type = "button", u.onclick = async () => {
        u.disabled = !0;
        try {
          await d();
        } catch (h) {
          i(h.message);
        } finally {
          u.disabled = !1;
        }
      }, u;
    };
  for (const l of jv(e.rows)) {
    const d = document.createElement("div");
    d.className = "oz-saved-row", d.dataset.topicSource = l.source, d.dataset.topicKey = l.key;
    const u = l.source === "semantic" ? r[l.key] : void 0,
      h = u?.[0] ?? l.label,
      m = "Copy Topic Link",
      g = document.createElement("div");
    g.className = "oz-saved-label";
    const f = c(h, () => s({
      ...l,
      label: h
    }));
    f.className = "oz-saved-name", g.append(f), u?.[1] && g.append(gl("small", u[1]));
    const b = document.createElement("div");
    if (b.className = "oz-saved-actions", l.source === "semantic" && (o ? o.linkable.has(l.key) : u)) {
      const w = c("⧉", async () => {
        await navigator.clipboard.writeText(new URL(ozRuntime.appURL("?topic=" + encodeURIComponent(l.key))).href), i("Topic link copied");
      });
      w.className = "oz-saved-copy", w.ariaLabel = m, w.title = m, b.append(w);
    }
    if (e.state === "existing" && e.owners.length > 1) {
      const w = document.createElement("select");
      w.ariaLabel = "Move " + h + " to Persona", w.add(new Option("Move to…", ""));
      for (const I of e.owners) I.id !== e.owner && w.add(new Option(I.name, I.id));
      w.onchange = async () => {
        w.disabled = !0;
        try {
          await Mv(e.owner, w.value, l);
        } catch (I) {
          i(I.message);
        } finally {
          w.disabled = !1, w.value = "";
        }
      }, b.append(w);
    }
    const k = c("×", () => e.state === "first" ? Lv(l, !1) : Lh(e.owner, l, !1));
    k.className = "oz-saved-remove", k.ariaLabel = "Remove " + h, k.title = k.ariaLabel, b.append(k), d.append(g, b), a.append(d);
  }
  e.rows.length || a.append(gl("p", "No saved interests yet.")), t.replaceChildren(a);
}

const Oi = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;

function Vc(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}

function md(t) {
  if (!Number.isSafeInteger(t) || t < 0) throw new Error("positive integer expected, got " + t);
}

function zi(t, ...e) {
  if (!Vc(t)) throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length)) throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}

function jh(t) {
  if (typeof t != "function" || typeof t.create != "function") throw new Error("Hash should be wrapped by utils.createHasher");
  md(t.outputLen), md(t.blockLen);
}

function sc(t, e = !0) {
  if (t.destroyed) throw new Error("Hash instance has been destroyed");
  if (e && t.finished) throw new Error("Hash#digest() has already been called");
}

function Bv(t, e) {
  zi(t);
  const n = e.outputLen;
  if (t.length < n) throw new Error("digestInto() expects output buffer of length at least " + n);
}

function ic(...t) {
  for (let e = 0; e < t.length; e++) t[e].fill(0);
}

function ml(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}

function Hn(t, e) {
  return t << 32 - e | t >>> e;
}

const Dh = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function",
  Uv = Array.from({
    length: 256
  }, (t, e) => e.toString(16).padStart(2, "0"));

function no(t) {
  if (zi(t), Dh) return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++) e += Uv[t[n]];
  return e;
}

const is = {
  _0: 48,
  _9: 57,
  A: 65,
  F: 70,
  a: 97,
  f: 102
};

function pf(t) {
  if (t >= is._0 && t <= is._9) return t - is._0;
  if (t >= is.A && t <= is.F) return t - (is.A - 10);
  if (t >= is.a && t <= is.f) return t - (is.a - 10);
}

function oc(t) {
  if (typeof t != "string") throw new Error("hex string expected, got " + typeof t);
  if (Dh) return Uint8Array.fromHex(t);
  const e = t.length,
    n = e / 2;
  if (e % 2) throw new Error("hex string expected, got unpadded hex of length " + e);
  const s = new Uint8Array(n);
  for (let i = 0, o = 0; i < n; i++, o += 2) {
    const r = pf(t.charCodeAt(o)),
      a = pf(t.charCodeAt(o + 1));
    if (r === void 0 || a === void 0) {
      const c = t[o] + t[o + 1];
      throw new Error('hex string expected, got non-hex character "' + c + '" at index ' + o);
    }
    s[i] = r * 16 + a;
  }
  return s;
}

function Bh(t) {
  if (typeof t != "string") throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}

function vu(t) {
  return typeof t == "string" && (t = Bh(t)), zi(t), t;
}

function _n(...t) {
  let e = 0;
  for (let s = 0; s < t.length; s++) {
    const i = t[s];
    zi(i), e += i.length;
  }
  const n = new Uint8Array(e);
  for (let s = 0, i = 0; s < t.length; s++) {
    const o = t[s];
    n.set(o, i), i += o.length;
  }
  return n;
}

class Uh {}

function Hv(t) {
  const e = s => t().update(vu(s)).digest(),
    n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}

function Wc(t = 32) {
  if (Oi && typeof Oi.getRandomValues == "function") return Oi.getRandomValues(new Uint8Array(t));
  if (Oi && typeof Oi.randomBytes == "function") return Uint8Array.from(Oi.randomBytes(t));
  throw new Error("crypto.getRandomValues must be defined");
}

function Fv(t, e, n, s) {
  if (typeof t.setBigUint64 == "function") return t.setBigUint64(e, n, s);
  const i = BigInt(32),
    o = BigInt(4294967295),
    r = Number(n >> i & o),
    a = Number(n & o),
    c = s ? 4 : 0,
    l = s ? 0 : 4;
  t.setUint32(e + c, r, s), t.setUint32(e + l, a, s);
}

function Kv(t, e, n) {
  return t & e ^ ~t & n;
}

function Vv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}

class Wv extends Uh {
  constructor(e, n, s, i) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = s, this.isLE = i, this.buffer = new Uint8Array(e), this.view = ml(this.buffer);
  }
  update(e) {
    sc(this), e = vu(e), zi(e);
    const {
        view: n,
        buffer: s,
        blockLen: i
      } = this,
      o = e.length;
    for (let r = 0; r < o;) {
      const a = Math.min(i - this.pos, o - r);
      if (a === i) {
        const c = ml(e);
        for (; i <= o - r; r += i) this.process(c, r);
        continue;
      }
      s.set(e.subarray(r, r + a), this.pos), this.pos += a, r += a, this.pos === i && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    sc(this), Bv(e, this), this.finished = !0;
    const {
      buffer: n,
      view: s,
      blockLen: i,
      isLE: o
    } = this;
    let {
      pos: r
    } = this;
    n[r++] = 128, ic(this.buffer.subarray(r)), this.padOffset > i - r && (this.process(s, 0), r = 0);
    for (let u = r; u < i; u++) n[u] = 0;
    Fv(s, i - 8, BigInt(this.length * 8), o), this.process(s, 0);
    const a = ml(e),
      c = this.outputLen;
    if (c % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
    const l = c / 4,
      d = this.get();
    if (l > d.length) throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < l; u++) a.setUint32(4 * u, d[u], o);
  }
  digest() {
    const {
      buffer: e,
      outputLen: n
    } = this;
    this.digestInto(e);
    const s = e.slice(0, n);
    return this.destroy(), s;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const {
      blockLen: n,
      buffer: s,
      length: i,
      finished: o,
      destroyed: r,
      pos: a
    } = this;
    return e.destroyed = r, e.finished = o, e.length = i, e.pos = a, i % n && e.buffer.set(s), e;
  }
  clone() {
    return this._cloneInto();
  }
}

const zs = Uint32Array.from([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]),
  Jv = Uint32Array.from([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]),
  As = new Uint32Array(64);

class _v extends Wv {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = zs[0] | 0, this.B = zs[1] | 0, this.C = zs[2] | 0, this.D = zs[3] | 0, this.E = zs[4] | 0, this.F = zs[5] | 0, this.G = zs[6] | 0, this.H = zs[7] | 0;
  }
  get() {
    const {
      A: e,
      B: n,
      C: s,
      D: i,
      E: o,
      F: r,
      G: a,
      H: c
    } = this;
    return [e, n, s, i, o, r, a, c];
  }
  set(e, n, s, i, o, r, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = s | 0, this.D = i | 0, this.E = o | 0, this.F = r | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4) As[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const h = As[u - 15],
        m = As[u - 2],
        g = Hn(h, 7) ^ Hn(h, 18) ^ h >>> 3,
        f = Hn(m, 17) ^ Hn(m, 19) ^ m >>> 10;
      As[u] = f + As[u - 7] + g + As[u - 16] | 0;
    }
    let {
      A: s,
      B: i,
      C: o,
      D: r,
      E: a,
      F: c,
      G: l,
      H: d
    } = this;
    for (let u = 0; u < 64; u++) {
      const h = Hn(a, 6) ^ Hn(a, 11) ^ Hn(a, 25),
        m = d + h + Kv(a, c, l) + Jv[u] + As[u] | 0,
        f = (Hn(s, 2) ^ Hn(s, 13) ^ Hn(s, 22)) + Vv(s, i, o) | 0;
      d = l, l = c, c = a, a = r + m | 0, r = o, o = i, i = s, s = m + f | 0;
    }
    s = s + this.A | 0, i = i + this.B | 0, o = o + this.C | 0, r = r + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, l = l + this.G | 0, d = d + this.H | 0, this.set(s, i, o, r, a, c, l, d);
  }
  roundClean() {
    ic(As);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), ic(this.buffer);
  }
}

const vd = Hv(() => new _v());

class Hh extends Uh {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, jh(e);
    const s = vu(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function") throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const i = this.blockLen,
      o = new Uint8Array(i);
    o.set(s.length > i ? e.create().update(s).digest() : s);
    for (let r = 0; r < o.length; r++) o[r] ^= 54;
    this.iHash.update(o), this.oHash = e.create();
    for (let r = 0; r < o.length; r++) o[r] ^= 106;
    this.oHash.update(o), ic(o);
  }
  update(e) {
    return sc(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    sc(this), zi(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const {
      oHash: n,
      iHash: s,
      finished: i,
      destroyed: o,
      blockLen: r,
      outputLen: a
    } = this;
    return e = e, e.finished = i, e.destroyed = o, e.blockLen = r, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = s._cloneInto(e.iHash), e;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}

const Fh = (t, e, n) => new Hh(t, e).update(n).digest();

Fh.create = (t, e) => new Hh(t, e);

const yu = BigInt(0),
  yd = BigInt(1);

function rc(t, e = "") {
  if (typeof t != "boolean") {
    const n = e && `"${e}"`;
    throw new Error(n + "expected boolean, got type=" + typeof t);
  }
  return t;
}

function fi(t, e, n = "") {
  const s = Vc(t),
    i = t?.length,
    o = e !== void 0;
  if (!s || o && i !== e) {
    const r = n && `"${n}" `,
      a = o ? ` of length ${e}` : "",
      c = s ? `length=${i}` : `type=${typeof t}`;
    throw new Error(r + "expected Uint8Array" + a + ", got " + c);
  }
  return t;
}

function ta(t) {
  const e = t.toString(16);
  return e.length & 1 ? "0" + e : e;
}

function Kh(t) {
  if (typeof t != "string") throw new Error("hex string expected, got " + typeof t);
  return t === "" ? yu : BigInt("0x" + t);
}

function Po(t) {
  return Kh(no(t));
}

function Vh(t) {
  return zi(t), Kh(no(Uint8Array.from(t).reverse()));
}

function Jc(t, e) {
  return oc(t.toString(16).padStart(e * 2, "0"));
}

function Wh(t, e) {
  return Jc(t, e).reverse();
}

function Dt(t, e, n) {
  let s;
  if (typeof e == "string") try {
    s = oc(e);
  } catch (o) {
    throw new Error(t + " must be hex string or Uint8Array, cause: " + o);
  } else if (Vc(e)) s = Uint8Array.from(e);else throw new Error(t + " must be hex string or Uint8Array");
  const i = s.length;
  if (typeof n == "number" && i !== n) throw new Error(t + " of length " + n + " expected, got " + i);
  return s;
}

const vl = t => typeof t == "bigint" && yu <= t;

function bd(t, e, n) {
  return vl(t) && vl(e) && vl(n) && e <= t && t < n;
}

function Gv(t, e, n, s) {
  if (!bd(e, n, s)) throw new Error("expected valid " + t + ": " + n + " <= n < " + s + ", got " + e);
}

function Jh(t) {
  let e;
  for (e = 0; t > yu; t >>= yd, e += 1);
  return e;
}

const Dr = t => (yd << BigInt(t)) - yd;

function Zv(t, e, n) {
  if (typeof t != "number" || t < 2) throw new Error("hashLen must be a number");
  if (typeof e != "number" || e < 2) throw new Error("qByteLen must be a number");
  if (typeof n != "function") throw new Error("hmacFn must be a function");
  const s = m => new Uint8Array(m),
    i = m => Uint8Array.of(m);
  let o = s(t),
    r = s(t),
    a = 0;
  const c = () => {
      o.fill(1), r.fill(0), a = 0;
    },
    l = (...m) => n(r, o, ...m),
    d = (m = s(0)) => {
      r = l(i(0), m), o = l(), m.length !== 0 && (r = l(i(1), m), o = l());
    },
    u = () => {
      if (a++ >= 1e3) throw new Error("drbg: tried 1000 values");
      let m = 0;
      const g = [];
      for (; m < e;) {
        o = l();
        const f = o.slice();
        g.push(f), m += o.length;
      }
      return _n(...g);
    };
  return (m, g) => {
    c(), d(m);
    let f;
    for (; !(f = g(u()));) d();
    return c(), f;
  };
}

function bu(t, e, n = {}) {
  if (!t || typeof t != "object") throw new Error("expected valid options object");
  function s(i, o, r) {
    const a = t[i];
    if (r && a === void 0) return;
    const c = typeof a;
    if (c !== o || a === null) throw new Error(`param "${i}" is invalid: expected ${o}, got ${c}`);
  }
  Object.entries(e).forEach(([i, o]) => s(i, o, !1)), Object.entries(n).forEach(([i, o]) => s(i, o, !0));
}

function hf(t) {
  const e = new WeakMap();
  return (n, ...s) => {
    const i = e.get(n);
    if (i !== void 0) return i;
    const o = t(n, ...s);
    return e.set(n, o), o;
  };
}

const cn = BigInt(0),
  tn = BigInt(1),
  pi = BigInt(2),
  _h = BigInt(3),
  Gh = BigInt(4),
  Zh = BigInt(5),
  Yv = BigInt(7),
  Yh = BigInt(8),
  Qv = BigInt(9),
  Qh = BigInt(16);

function yn(t, e) {
  const n = t % e;
  return n >= cn ? n : e + n;
}

function hn(t, e, n) {
  let s = t;
  for (; e-- > cn;) s *= s, s %= n;
  return s;
}

function gf(t, e) {
  if (t === cn) throw new Error("invert: expected non-zero number");
  if (e <= cn) throw new Error("invert: expected positive modulus, got " + e);
  let n = yn(t, e),
    s = e,
    i = cn,
    o = tn;
  for (; n !== cn;) {
    const a = s / n,
      c = s % n,
      l = i - o * a;
    s = n, n = c, i = o, o = l;
  }
  if (s !== tn) throw new Error("invert: does not exist");
  return yn(i, e);
}

function wu(t, e, n) {
  if (!t.eql(t.sqr(e), n)) throw new Error("Cannot find square root");
}

function Xh(t, e) {
  const n = (t.ORDER + tn) / Gh,
    s = t.pow(e, n);
  return wu(t, s, e), s;
}

function Xv(t, e) {
  const n = (t.ORDER - Zh) / Yh,
    s = t.mul(e, pi),
    i = t.pow(s, n),
    o = t.mul(e, i),
    r = t.mul(t.mul(o, pi), i),
    a = t.mul(o, t.sub(r, t.ONE));
  return wu(t, a, e), a;
}

function ey(t) {
  const e = Br(t),
    n = eg(t),
    s = n(e, e.neg(e.ONE)),
    i = n(e, s),
    o = n(e, e.neg(s)),
    r = (t + Yv) / Qh;
  return (a, c) => {
    let l = a.pow(c, r),
      d = a.mul(l, s);
    const u = a.mul(l, i),
      h = a.mul(l, o),
      m = a.eql(a.sqr(d), c),
      g = a.eql(a.sqr(u), c);
    l = a.cmov(l, d, m), d = a.cmov(h, u, g);
    const f = a.eql(a.sqr(d), c),
      b = a.cmov(l, d, f);
    return wu(a, b, c), b;
  };
}

function eg(t) {
  if (t < _h) throw new Error("sqrt is not defined for small field");
  let e = t - tn,
    n = 0;
  for (; e % pi === cn;) e /= pi, n++;
  let s = pi;
  const i = Br(t);
  for (; mf(i, s) === 1;) if (s++ > 1e3) throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1) return Xh;
  let o = i.pow(s, e);
  const r = (e + tn) / pi;
  return function (c, l) {
    if (c.is0(l)) return l;
    if (mf(c, l) !== 1) throw new Error("Cannot find square root");
    let d = n,
      u = c.mul(c.ONE, o),
      h = c.pow(l, e),
      m = c.pow(l, r);
    for (; !c.eql(h, c.ONE);) {
      if (c.is0(h)) return c.ZERO;
      let g = 1,
        f = c.sqr(h);
      for (; !c.eql(f, c.ONE);) if (g++, f = c.sqr(f), g === d) throw new Error("Cannot find square root");
      const b = tn << BigInt(d - g - 1),
        k = c.pow(u, b);
      d = g, u = c.sqr(k), h = c.mul(h, u), m = c.mul(m, k);
    }
    return m;
  };
}

function ty(t) {
  return t % Gh === _h ? Xh : t % Yh === Zh ? Xv : t % Qh === Qv ? ey(t) : eg(t);
}

const ny = ["create", "isValid", "is0", "neg", "inv", "sqrt", "sqr", "eql", "add", "sub", "mul", "pow", "div", "addN", "subN", "mulN", "sqrN"];

function sy(t) {
  const e = {
      ORDER: "bigint",
      MASK: "bigint",
      BYTES: "number",
      BITS: "number"
    },
    n = ny.reduce((s, i) => (s[i] = "function", s), e);
  return bu(t, n), t;
}

function iy(t, e, n) {
  if (n < cn) throw new Error("invalid exponent, negatives unsupported");
  if (n === cn) return t.ONE;
  if (n === tn) return e;
  let s = t.ONE,
    i = e;
  for (; n > cn;) n & tn && (s = t.mul(s, i)), i = t.sqr(i), n >>= tn;
  return s;
}

function tg(t, e, n = !1) {
  const s = new Array(e.length).fill(n ? t.ZERO : void 0),
    i = e.reduce((r, a, c) => t.is0(a) ? r : (s[c] = r, t.mul(r, a)), t.ONE),
    o = t.inv(i);
  return e.reduceRight((r, a, c) => t.is0(a) ? r : (s[c] = t.mul(r, s[c]), t.mul(r, a)), o), s;
}

function mf(t, e) {
  const n = (t.ORDER - tn) / pi,
    s = t.pow(e, n),
    i = t.eql(s, t.ONE),
    o = t.eql(s, t.ZERO),
    r = t.eql(s, t.neg(t.ONE));
  if (!i && !o && !r) throw new Error("invalid Legendre symbol result");
  return i ? 1 : o ? 0 : -1;
}

function ng(t, e) {
  e !== void 0 && md(e);
  const n = e !== void 0 ? e : t.toString(2).length,
    s = Math.ceil(n / 8);
  return {
    nBitLength: n,
    nByteLength: s
  };
}

function Br(t, e, n = !1, s = {}) {
  if (t <= cn) throw new Error("invalid field: expected ORDER > 0, got " + t);
  let i,
    o,
    r = !1,
    a;
  if (typeof e == "object" && e != null) {
    if (s.sqrt || n) throw new Error("cannot specify opts in two arguments");
    const h = e;
    h.BITS && (i = h.BITS), h.sqrt && (o = h.sqrt), typeof h.isLE == "boolean" && (n = h.isLE), typeof h.modFromBytes == "boolean" && (r = h.modFromBytes), a = h.allowedLengths;
  } else typeof e == "number" && (i = e), s.sqrt && (o = s.sqrt);
  const {
    nBitLength: c,
    nByteLength: l
  } = ng(t, i);
  if (l > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let d;
  const u = Object.freeze({
    ORDER: t,
    isLE: n,
    BITS: c,
    BYTES: l,
    MASK: Dr(c),
    ZERO: cn,
    ONE: tn,
    allowedLengths: a,
    create: h => yn(h, t),
    isValid: h => {
      if (typeof h != "bigint") throw new Error("invalid field element: expected bigint, got " + typeof h);
      return cn <= h && h < t;
    },
    is0: h => h === cn,
    isValidNot0: h => !u.is0(h) && u.isValid(h),
    isOdd: h => (h & tn) === tn,
    neg: h => yn(-h, t),
    eql: (h, m) => h === m,
    sqr: h => yn(h * h, t),
    add: (h, m) => yn(h + m, t),
    sub: (h, m) => yn(h - m, t),
    mul: (h, m) => yn(h * m, t),
    pow: (h, m) => iy(u, h, m),
    div: (h, m) => yn(h * gf(m, t), t),
    sqrN: h => h * h,
    addN: (h, m) => h + m,
    subN: (h, m) => h - m,
    mulN: (h, m) => h * m,
    inv: h => gf(h, t),
    sqrt: o || (h => (d || (d = ty(t)), d(u, h))),
    toBytes: h => n ? Wh(h, l) : Jc(h, l),
    fromBytes: (h, m = !0) => {
      if (a) {
        if (!a.includes(h.length) || h.length > l) throw new Error("Field.fromBytes: expected " + a + " bytes, got " + h.length);
        const f = new Uint8Array(l);
        f.set(h, n ? 0 : f.length - h.length), h = f;
      }
      if (h.length !== l) throw new Error("Field.fromBytes: expected " + l + " bytes, got " + h.length);
      let g = n ? Vh(h) : Po(h);
      if (r && (g = yn(g, t)), !m && !u.isValid(g)) throw new Error("invalid field element: outside of range 0..ORDER");
      return g;
    },
    invertBatch: h => tg(u, h),
    cmov: (h, m, g) => g ? m : h
  });
  return Object.freeze(u);
}

function sg(t) {
  if (typeof t != "bigint") throw new Error("field order must be bigint");
  const e = t.toString(2).length;
  return Math.ceil(e / 8);
}

function ig(t) {
  const e = sg(t);
  return e + Math.ceil(e / 2);
}

function og(t, e, n = !1) {
  const s = t.length,
    i = sg(e),
    o = ig(e);
  if (s < 16 || s < o || s > 1024) throw new Error("expected " + o + "-1024 bytes of input, got " + s);
  const r = n ? Vh(t) : Po(t),
    a = yn(r, e - tn) + tn;
  return n ? Wh(a, i) : Jc(a, i);
}

const po = BigInt(0),
  hi = BigInt(1);

function ac(t, e) {
  const n = e.negate();
  return t ? n : e;
}

function yl(t, e) {
  const n = tg(t.Fp, e.map(s => s.Z));
  return e.map((s, i) => t.fromAffine(s.toAffine(n[i])));
}

function rg(t, e) {
  if (!Number.isSafeInteger(t) || t <= 0 || t > e) throw new Error("invalid window size, expected [1.." + e + "], got W=" + t);
}

function bl(t, e) {
  rg(t, e);
  const n = Math.ceil(e / t) + 1,
    s = 2 ** (t - 1),
    i = 2 ** t,
    o = Dr(t),
    r = BigInt(t);
  return {
    windows: n,
    windowSize: s,
    mask: o,
    maxNumber: i,
    shiftBy: r
  };
}

function vf(t, e, n) {
  const {
    windowSize: s,
    mask: i,
    maxNumber: o,
    shiftBy: r
  } = n;
  let a = Number(t & i),
    c = t >> r;
  a > s && (a -= o, c += hi);
  const l = e * s,
    d = l + Math.abs(a) - 1,
    u = a === 0,
    h = a < 0,
    m = e % 2 !== 0;
  return {
    nextN: c,
    offset: d,
    isZero: u,
    isNeg: h,
    isNegF: m,
    offsetF: l
  };
}

function oy(t, e) {
  if (!Array.isArray(t)) throw new Error("array expected");
  t.forEach((n, s) => {
    if (!(n instanceof e)) throw new Error("invalid point at index " + s);
  });
}

function ry(t, e) {
  if (!Array.isArray(t)) throw new Error("array of scalars expected");
  t.forEach((n, s) => {
    if (!e.isValid(n)) throw new Error("invalid scalar at index " + s);
  });
}

const wl = new WeakMap(),
  ag = new WeakMap();

function kl(t) {
  return ag.get(t) || 1;
}

function yf(t) {
  if (t !== po) throw new Error("invalid wNAF");
}

let ay = class {
  constructor(e, n) {
    this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = n;
  }
  _unsafeLadder(e, n, s = this.ZERO) {
    let i = e;
    for (; n > po;) n & hi && (s = s.add(i)), i = i.double(), n >>= hi;
    return s;
  }
  precomputeWindow(e, n) {
    const {
        windows: s,
        windowSize: i
      } = bl(n, this.bits),
      o = [];
    let r = e,
      a = r;
    for (let c = 0; c < s; c++) {
      a = r, o.push(a);
      for (let l = 1; l < i; l++) a = a.add(r), o.push(a);
      r = a.double();
    }
    return o;
  }
  wNAF(e, n, s) {
    if (!this.Fn.isValid(s)) throw new Error("invalid scalar");
    let i = this.ZERO,
      o = this.BASE;
    const r = bl(e, this.bits);
    for (let a = 0; a < r.windows; a++) {
      const {
        nextN: c,
        offset: l,
        isZero: d,
        isNeg: u,
        isNegF: h,
        offsetF: m
      } = vf(s, a, r);
      s = c, d ? o = o.add(ac(h, n[m])) : i = i.add(ac(u, n[l]));
    }
    return yf(s), {
      p: i,
      f: o
    };
  }
  wNAFUnsafe(e, n, s, i = this.ZERO) {
    const o = bl(e, this.bits);
    for (let r = 0; r < o.windows && s !== po; r++) {
      const {
        nextN: a,
        offset: c,
        isZero: l,
        isNeg: d
      } = vf(s, r, o);
      if (s = a, !l) {
        const u = n[c];
        i = i.add(d ? u.negate() : u);
      }
    }
    return yf(s), i;
  }
  getPrecomputes(e, n, s) {
    let i = wl.get(n);
    return i || (i = this.precomputeWindow(n, e), e !== 1 && (typeof s == "function" && (i = s(i)), wl.set(n, i))), i;
  }
  cached(e, n, s) {
    const i = kl(e);
    return this.wNAF(i, this.getPrecomputes(i, e, s), n);
  }
  unsafe(e, n, s, i) {
    const o = kl(e);
    return o === 1 ? this._unsafeLadder(e, n, i) : this.wNAFUnsafe(o, this.getPrecomputes(o, e, s), n, i);
  }
  createCache(e, n) {
    rg(n, this.bits), ag.set(e, n), wl.delete(e);
  }
  hasCache(e) {
    return kl(e) !== 1;
  }
};

function cy(t, e, n, s) {
  let i = e,
    o = t.ZERO,
    r = t.ZERO;
  for (; n > po || s > po;) n & hi && (o = o.add(i)), s & hi && (r = r.add(i)), i = i.double(), n >>= hi, s >>= hi;
  return {
    p1: o,
    p2: r
  };
}

function ly(t, e, n, s) {
  oy(n, t), ry(s, e);
  const i = n.length,
    o = s.length;
  if (i !== o) throw new Error("arrays of points and scalars must have equal length");
  const r = t.ZERO,
    a = Jh(BigInt(i));
  let c = 1;
  a > 12 ? c = a - 3 : a > 4 ? c = a - 2 : a > 0 && (c = 2);
  const l = Dr(c),
    d = new Array(Number(l) + 1).fill(r),
    u = Math.floor((e.BITS - 1) / c) * c;
  let h = r;
  for (let m = u; m >= 0; m -= c) {
    d.fill(r);
    for (let f = 0; f < o; f++) {
      const b = s[f],
        k = Number(b >> BigInt(m) & l);
      d[k] = d[k].add(n[f]);
    }
    let g = r;
    for (let f = d.length - 1, b = r; f > 0; f--) b = b.add(d[f]), g = g.add(b);
    if (h = h.add(g), m !== 0) for (let f = 0; f < c; f++) h = h.double();
  }
  return h;
}

function bf(t, e, n) {
  if (e) {
    if (e.ORDER !== t) throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return sy(e), e;
  } else return Br(t, {
    isLE: n
  });
}

function dy(t, e, n = {}, s) {
  if (s === void 0 && (s = t === "edwards"), !e || typeof e != "object") throw new Error(`expected valid ${t} CURVE object`);
  for (const c of ["p", "n", "h"]) {
    const l = e[c];
    if (!(typeof l == "bigint" && l > po)) throw new Error(`CURVE.${c} must be positive bigint`);
  }
  const i = bf(e.p, n.Fp, s),
    o = bf(e.n, n.Fn, s),
    a = ["Gx", "Gy", "a", "b"];
  for (const c of a) if (!i.isValid(e[c])) throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);
  return e = Object.freeze(Object.assign({}, e)), {
    CURVE: e,
    Fp: i,
    Fn: o
  };
}

const wf = (t, e) => (t + (t >= 0 ? e : -e) / cg) / e;

function uy(t, e, n) {
  const [[s, i], [o, r]] = e,
    a = wf(r * t, n),
    c = wf(-i * t, n);
  let l = t - a * s - c * o,
    d = -a * i - c * r;
  const u = l < ms,
    h = d < ms;
  u && (l = -l), h && (d = -d);
  const m = Dr(Math.ceil(Jh(n) / 2)) + so;
  if (l < ms || l >= m || d < ms || d >= m) throw new Error("splitScalar (endomorphism): failed, k=" + t);
  return {
    k1neg: u,
    k1: l,
    k2neg: h,
    k2: d
  };
}

function wd(t) {
  if (!["compact", "recovered", "der"].includes(t)) throw new Error('Signature format must be "compact", "recovered", or "der"');
  return t;
}

function Sl(t, e) {
  const n = {};
  for (let s of Object.keys(e)) n[s] = t[s] === void 0 ? e[s] : t[s];
  return rc(n.lowS, "lowS"), rc(n.prehash, "prehash"), n.format !== void 0 && wd(n.format), n;
}

class fy extends Error {
  constructor(e = "") {
    super(e);
  }
}

const us = {
    Err: fy,
    _tlv: {
      encode: (t, e) => {
        const {
          Err: n
        } = us;
        if (t < 0 || t > 256) throw new n("tlv.encode: wrong tag");
        if (e.length & 1) throw new n("tlv.encode: unpadded data");
        const s = e.length / 2,
          i = ta(s);
        if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
        const o = s > 127 ? ta(i.length / 2 | 128) : "";
        return ta(t) + o + i + e;
      },
      decode(t, e) {
        const {
          Err: n
        } = us;
        let s = 0;
        if (t < 0 || t > 256) throw new n("tlv.encode: wrong tag");
        if (e.length < 2 || e[s++] !== t) throw new n("tlv.decode: wrong tlv");
        const i = e[s++],
          o = !!(i & 128);
        let r = 0;
        if (!o) r = i;else {
          const c = i & 127;
          if (!c) throw new n("tlv.decode(long): indefinite length not supported");
          if (c > 4) throw new n("tlv.decode(long): byte length is too big");
          const l = e.subarray(s, s + c);
          if (l.length !== c) throw new n("tlv.decode: length bytes not complete");
          if (l[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
          for (const d of l) r = r << 8 | d;
          if (s += c, r < 128) throw new n("tlv.decode(long): not minimal encoding");
        }
        const a = e.subarray(s, s + r);
        if (a.length !== r) throw new n("tlv.decode: wrong value length");
        return {
          v: a,
          l: e.subarray(s + r)
        };
      }
    },
    _int: {
      encode(t) {
        const {
          Err: e
        } = us;
        if (t < ms) throw new e("integer: negative integers are not allowed");
        let n = ta(t);
        if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new e("unexpected DER parsing assertion: unpadded hex");
        return n;
      },
      decode(t) {
        const {
          Err: e
        } = us;
        if (t[0] & 128) throw new e("invalid signature integer: negative");
        if (t[0] === 0 && !(t[1] & 128)) throw new e("invalid signature integer: unnecessary leading zero");
        return Po(t);
      }
    },
    toSig(t) {
      const {
          Err: e,
          _int: n,
          _tlv: s
        } = us,
        i = Dt("signature", t),
        {
          v: o,
          l: r
        } = s.decode(48, i);
      if (r.length) throw new e("invalid signature: left bytes after parsing");
      const {
          v: a,
          l: c
        } = s.decode(2, o),
        {
          v: l,
          l: d
        } = s.decode(2, c);
      if (d.length) throw new e("invalid signature: left bytes after parsing");
      return {
        r: n.decode(a),
        s: n.decode(l)
      };
    },
    hexFromSig(t) {
      const {
          _tlv: e,
          _int: n
        } = us,
        s = e.encode(2, n.encode(t.r)),
        i = e.encode(2, n.encode(t.s)),
        o = s + i;
      return e.encode(48, o);
    }
  },
  ms = BigInt(0),
  so = BigInt(1),
  cg = BigInt(2),
  na = BigInt(3),
  py = BigInt(4);

function gi(t, e) {
  const {
    BYTES: n
  } = t;
  let s;
  if (typeof e == "bigint") s = e;else {
    let i = Dt("private key", e);
    try {
      s = t.fromBytes(i);
    } catch {
      throw new Error(`invalid private key: expected ui8a of size ${n}, got ${typeof e}`);
    }
  }
  if (!t.isValidNot0(s)) throw new Error("invalid private key: out of range [1..N-1]");
  return s;
}

function hy(t, e = {}) {
  const n = dy("weierstrass", t, e),
    {
      Fp: s,
      Fn: i
    } = n;
  let o = n.CURVE;
  const {
    h: r,
    n: a
  } = o;
  bu(e, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    wrapPrivateKey: "boolean"
  });
  const {
    endo: c
  } = e;
  if (c && (!s.is0(o.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const l = dg(s, i);
  function d() {
    if (!s.isOdd) throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function u(J, E, T) {
    const {
        x: O,
        y: R
      } = E.toAffine(),
      D = s.toBytes(O);
    if (rc(T, "isCompressed"), T) {
      d();
      const ne = !s.isOdd(R);
      return _n(lg(ne), D);
    } else return _n(Uint8Array.of(4), D, s.toBytes(R));
  }
  function h(J) {
    fi(J, void 0, "Point");
    const {
        publicKey: E,
        publicKeyUncompressed: T
      } = l,
      O = J.length,
      R = J[0],
      D = J.subarray(1);
    if (O === E && (R === 2 || R === 3)) {
      const ne = s.fromBytes(D);
      if (!s.isValid(ne)) throw new Error("bad point: is not on curve, wrong x");
      const F = f(ne);
      let X;
      try {
        X = s.sqrt(F);
      } catch (te) {
        const ae = te instanceof Error ? ": " + te.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + ae);
      }
      d();
      const ie = s.isOdd(X);
      return (R & 1) === 1 !== ie && (X = s.neg(X)), {
        x: ne,
        y: X
      };
    } else if (O === T && R === 4) {
      const ne = s.BYTES,
        F = s.fromBytes(D.subarray(0, ne)),
        X = s.fromBytes(D.subarray(ne, ne * 2));
      if (!b(F, X)) throw new Error("bad point: is not on curve");
      return {
        x: F,
        y: X
      };
    } else throw new Error(`bad point: got length ${O}, expected compressed=${E} or uncompressed=${T}`);
  }
  const m = e.toBytes || u,
    g = e.fromBytes || h;
  function f(J) {
    const E = s.sqr(J),
      T = s.mul(E, J);
    return s.add(s.add(T, s.mul(J, o.a)), o.b);
  }
  function b(J, E) {
    const T = s.sqr(E),
      O = f(J);
    return s.eql(T, O);
  }
  if (!b(o.Gx, o.Gy)) throw new Error("bad curve params: generator point");
  const k = s.mul(s.pow(o.a, na), py),
    w = s.mul(s.sqr(o.b), BigInt(27));
  if (s.is0(s.add(k, w))) throw new Error("bad curve params: a or b");
  function I(J, E, T = !1) {
    if (!s.isValid(E) || T && s.is0(E)) throw new Error(`bad point coordinate ${J}`);
    return E;
  }
  function $(J) {
    if (!(J instanceof A)) throw new Error("ProjectivePoint expected");
  }
  function v(J) {
    if (!c || !c.basises) throw new Error("no endo");
    return uy(J, c.basises, i.ORDER);
  }
  const P = hf((J, E) => {
      const {
        X: T,
        Y: O,
        Z: R
      } = J;
      if (s.eql(R, s.ONE)) return {
        x: T,
        y: O
      };
      const D = J.is0();
      E == null && (E = D ? s.ONE : s.inv(R));
      const ne = s.mul(T, E),
        F = s.mul(O, E),
        X = s.mul(R, E);
      if (D) return {
        x: s.ZERO,
        y: s.ZERO
      };
      if (!s.eql(X, s.ONE)) throw new Error("invZ was invalid");
      return {
        x: ne,
        y: F
      };
    }),
    L = hf(J => {
      if (J.is0()) {
        if (e.allowInfinityPoint && !s.is0(J.Y)) return;
        throw new Error("bad point: ZERO");
      }
      const {
        x: E,
        y: T
      } = J.toAffine();
      if (!s.isValid(E) || !s.isValid(T)) throw new Error("bad point: x or y not field elements");
      if (!b(E, T)) throw new Error("bad point: equation left != right");
      if (!J.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
      return !0;
    });
  function N(J, E, T, O, R) {
    return T = new A(s.mul(T.X, J), T.Y, T.Z), E = ac(O, E), T = ac(R, T), E.add(T);
  }
  class A {
    constructor(E, T, O) {
      this.X = I("x", E), this.Y = I("y", T, !0), this.Z = I("z", O), Object.freeze(this);
    }
    static CURVE() {
      return o;
    }
    static fromAffine(E) {
      const {
        x: T,
        y: O
      } = E || {};
      if (!E || !s.isValid(T) || !s.isValid(O)) throw new Error("invalid affine point");
      if (E instanceof A) throw new Error("projective point not allowed");
      return s.is0(T) && s.is0(O) ? A.ZERO : new A(T, O, s.ONE);
    }
    static fromBytes(E) {
      const T = A.fromAffine(g(fi(E, void 0, "point")));
      return T.assertValidity(), T;
    }
    static fromHex(E) {
      return A.fromBytes(Dt("pointHex", E));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(E = 8, T = !0) {
      return M.createCache(this, E), T || this.multiply(na), this;
    }
    assertValidity() {
      L(this);
    }
    hasEvenY() {
      const {
        y: E
      } = this.toAffine();
      if (!s.isOdd) throw new Error("Field doesn't support isOdd");
      return !s.isOdd(E);
    }
    equals(E) {
      $(E);
      const {
          X: T,
          Y: O,
          Z: R
        } = this,
        {
          X: D,
          Y: ne,
          Z: F
        } = E,
        X = s.eql(s.mul(T, F), s.mul(D, R)),
        ie = s.eql(s.mul(O, F), s.mul(ne, R));
      return X && ie;
    }
    negate() {
      return new A(this.X, s.neg(this.Y), this.Z);
    }
    double() {
      const {
          a: E,
          b: T
        } = o,
        O = s.mul(T, na),
        {
          X: R,
          Y: D,
          Z: ne
        } = this;
      let F = s.ZERO,
        X = s.ZERO,
        ie = s.ZERO,
        ce = s.mul(R, R),
        te = s.mul(D, D),
        ae = s.mul(ne, ne),
        fe = s.mul(R, D);
      return fe = s.add(fe, fe), ie = s.mul(R, ne), ie = s.add(ie, ie), F = s.mul(E, ie), X = s.mul(O, ae), X = s.add(F, X), F = s.sub(te, X), X = s.add(te, X), X = s.mul(F, X), F = s.mul(fe, F), ie = s.mul(O, ie), ae = s.mul(E, ae), fe = s.sub(ce, ae), fe = s.mul(E, fe), fe = s.add(fe, ie), ie = s.add(ce, ce), ce = s.add(ie, ce), ce = s.add(ce, ae), ce = s.mul(ce, fe), X = s.add(X, ce), ae = s.mul(D, ne), ae = s.add(ae, ae), ce = s.mul(ae, fe), F = s.sub(F, ce), ie = s.mul(ae, te), ie = s.add(ie, ie), ie = s.add(ie, ie), new A(F, X, ie);
    }
    add(E) {
      $(E);
      const {
          X: T,
          Y: O,
          Z: R
        } = this,
        {
          X: D,
          Y: ne,
          Z: F
        } = E;
      let X = s.ZERO,
        ie = s.ZERO,
        ce = s.ZERO;
      const te = o.a,
        ae = s.mul(o.b, na);
      let fe = s.mul(T, D),
        we = s.mul(O, ne),
        Ce = s.mul(R, F),
        re = s.add(T, O),
        ye = s.add(D, ne);
      re = s.mul(re, ye), ye = s.add(fe, we), re = s.sub(re, ye), ye = s.add(T, R);
      let G = s.add(D, F);
      return ye = s.mul(ye, G), G = s.add(fe, Ce), ye = s.sub(ye, G), G = s.add(O, R), X = s.add(ne, F), G = s.mul(G, X), X = s.add(we, Ce), G = s.sub(G, X), ce = s.mul(te, ye), X = s.mul(ae, Ce), ce = s.add(X, ce), X = s.sub(we, ce), ce = s.add(we, ce), ie = s.mul(X, ce), we = s.add(fe, fe), we = s.add(we, fe), Ce = s.mul(te, Ce), ye = s.mul(ae, ye), we = s.add(we, Ce), Ce = s.sub(fe, Ce), Ce = s.mul(te, Ce), ye = s.add(ye, Ce), fe = s.mul(we, ye), ie = s.add(ie, fe), fe = s.mul(G, ye), X = s.mul(re, X), X = s.sub(X, fe), fe = s.mul(re, we), ce = s.mul(G, ce), ce = s.add(ce, fe), new A(X, ie, ce);
    }
    subtract(E) {
      return this.add(E.negate());
    }
    is0() {
      return this.equals(A.ZERO);
    }
    multiply(E) {
      const {
        endo: T
      } = e;
      if (!i.isValidNot0(E)) throw new Error("invalid scalar: out of range");
      let O, R;
      const D = ne => M.cached(this, ne, F => yl(A, F));
      if (T) {
        const {
            k1neg: ne,
            k1: F,
            k2neg: X,
            k2: ie
          } = v(E),
          {
            p: ce,
            f: te
          } = D(F),
          {
            p: ae,
            f: fe
          } = D(ie);
        R = te.add(fe), O = N(T.beta, ce, ae, ne, X);
      } else {
        const {
          p: ne,
          f: F
        } = D(E);
        O = ne, R = F;
      }
      return yl(A, [O, R])[0];
    }
    multiplyUnsafe(E) {
      const {
          endo: T
        } = e,
        O = this;
      if (!i.isValid(E)) throw new Error("invalid scalar: out of range");
      if (E === ms || O.is0()) return A.ZERO;
      if (E === so) return O;
      if (M.hasCache(this)) return this.multiply(E);
      if (T) {
        const {
            k1neg: R,
            k1: D,
            k2neg: ne,
            k2: F
          } = v(E),
          {
            p1: X,
            p2: ie
          } = cy(A, O, D, F);
        return N(T.beta, X, ie, R, ne);
      } else return M.unsafe(O, E);
    }
    multiplyAndAddUnsafe(E, T, O) {
      const R = this.multiplyUnsafe(T).add(E.multiplyUnsafe(O));
      return R.is0() ? void 0 : R;
    }
    toAffine(E) {
      return P(this, E);
    }
    isTorsionFree() {
      const {
        isTorsionFree: E
      } = e;
      return r === so ? !0 : E ? E(A, this) : M.unsafe(this, a).is0();
    }
    clearCofactor() {
      const {
        clearCofactor: E
      } = e;
      return r === so ? this : E ? E(A, this) : this.multiplyUnsafe(r);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(r).is0();
    }
    toBytes(E = !0) {
      return rc(E, "isCompressed"), this.assertValidity(), m(A, this, E);
    }
    toHex(E = !0) {
      return no(this.toBytes(E));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
    get px() {
      return this.X;
    }
    get py() {
      return this.X;
    }
    get pz() {
      return this.Z;
    }
    toRawBytes(E = !0) {
      return this.toBytes(E);
    }
    _setWindowSize(E) {
      this.precompute(E);
    }
    static normalizeZ(E) {
      return yl(A, E);
    }
    static msm(E, T) {
      return ly(A, i, E, T);
    }
    static fromPrivateKey(E) {
      return A.BASE.multiply(gi(i, E));
    }
  }
  A.BASE = new A(o.Gx, o.Gy, s.ONE), A.ZERO = new A(s.ZERO, s.ONE, s.ZERO), A.Fp = s, A.Fn = i;
  const Z = i.BITS,
    M = new ay(A, e.endo ? Math.ceil(Z / 2) : Z);
  return A.BASE.precompute(8), A;
}

function lg(t) {
  return Uint8Array.of(t ? 2 : 3);
}

function dg(t, e) {
  return {
    secretKey: e.BYTES,
    publicKey: 1 + t.BYTES,
    publicKeyUncompressed: 1 + 2 * t.BYTES,
    publicKeyHasPrefix: !0,
    signature: 2 * e.BYTES
  };
}

function gy(t, e = {}) {
  const {
      Fn: n
    } = t,
    s = e.randomBytes || Wc,
    i = Object.assign(dg(t.Fp, n), {
      seed: ig(n.ORDER)
    });
  function o(m) {
    try {
      return !!gi(n, m);
    } catch {
      return !1;
    }
  }
  function r(m, g) {
    const {
      publicKey: f,
      publicKeyUncompressed: b
    } = i;
    try {
      const k = m.length;
      return g === !0 && k !== f || g === !1 && k !== b ? !1 : !!t.fromBytes(m);
    } catch {
      return !1;
    }
  }
  function a(m = s(i.seed)) {
    return og(fi(m, i.seed, "seed"), n.ORDER);
  }
  function c(m, g = !0) {
    return t.BASE.multiply(gi(n, m)).toBytes(g);
  }
  function l(m) {
    const g = a(m);
    return {
      secretKey: g,
      publicKey: c(g)
    };
  }
  function d(m) {
    if (typeof m == "bigint") return !1;
    if (m instanceof t) return !0;
    const {
      secretKey: g,
      publicKey: f,
      publicKeyUncompressed: b
    } = i;
    if (n.allowedLengths || g === f) return;
    const k = Dt("key", m).length;
    return k === f || k === b;
  }
  function u(m, g, f = !0) {
    if (d(m) === !0) throw new Error("first arg must be private key");
    if (d(g) === !1) throw new Error("second arg must be public key");
    const b = gi(n, m);
    return t.fromHex(g).multiply(b).toBytes(f);
  }
  return Object.freeze({
    getPublicKey: c,
    getSharedSecret: u,
    keygen: l,
    Point: t,
    utils: {
      isValidSecretKey: o,
      isValidPublicKey: r,
      randomSecretKey: a,
      isValidPrivateKey: o,
      randomPrivateKey: a,
      normPrivateKeyToScalar: m => gi(n, m),
      precompute(m = 8, g = t.BASE) {
        return g.precompute(m, !1);
      }
    },
    lengths: i
  });
}

function my(t, e, n = {}) {
  jh(e), bu(n, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const s = n.randomBytes || Wc,
    i = n.hmac || ((T, ...O) => Fh(e, T, _n(...O))),
    {
      Fp: o,
      Fn: r
    } = t,
    {
      ORDER: a,
      BITS: c
    } = r,
    {
      keygen: l,
      getPublicKey: d,
      getSharedSecret: u,
      utils: h,
      lengths: m
    } = gy(t, n),
    g = {
      prehash: !1,
      lowS: typeof n.lowS == "boolean" ? n.lowS : !1,
      format: void 0,
      extraEntropy: !1
    },
    f = "compact";
  function b(T) {
    const O = a >> so;
    return T > O;
  }
  function k(T, O) {
    if (!r.isValidNot0(O)) throw new Error(`invalid signature ${T}: out of range 1..Point.Fn.ORDER`);
    return O;
  }
  function w(T, O) {
    wd(O);
    const R = m.signature,
      D = O === "compact" ? R : O === "recovered" ? R + 1 : void 0;
    return fi(T, D, `${O} signature`);
  }
  class I {
    constructor(O, R, D) {
      this.r = k("r", O), this.s = k("s", R), D != null && (this.recovery = D), Object.freeze(this);
    }
    static fromBytes(O, R = f) {
      w(O, R);
      let D;
      if (R === "der") {
        const {
          r: ie,
          s: ce
        } = us.toSig(fi(O));
        return new I(ie, ce);
      }
      R === "recovered" && (D = O[0], R = "compact", O = O.subarray(1));
      const ne = r.BYTES,
        F = O.subarray(0, ne),
        X = O.subarray(ne, ne * 2);
      return new I(r.fromBytes(F), r.fromBytes(X), D);
    }
    static fromHex(O, R) {
      return this.fromBytes(oc(O), R);
    }
    addRecoveryBit(O) {
      return new I(this.r, this.s, O);
    }
    recoverPublicKey(O) {
      const R = o.ORDER,
        {
          r: D,
          s: ne,
          recovery: F
        } = this;
      if (F == null || ![0, 1, 2, 3].includes(F)) throw new Error("recovery id invalid");
      if (a * cg < R && F > 1) throw new Error("recovery id is ambiguous for h>1 curve");
      const ie = F === 2 || F === 3 ? D + a : D;
      if (!o.isValid(ie)) throw new Error("recovery id 2 or 3 invalid");
      const ce = o.toBytes(ie),
        te = t.fromBytes(_n(lg((F & 1) === 0), ce)),
        ae = r.inv(ie),
        fe = v(Dt("msgHash", O)),
        we = r.create(-fe * ae),
        Ce = r.create(ne * ae),
        re = t.BASE.multiplyUnsafe(we).add(te.multiplyUnsafe(Ce));
      if (re.is0()) throw new Error("point at infinify");
      return re.assertValidity(), re;
    }
    hasHighS() {
      return b(this.s);
    }
    toBytes(O = f) {
      if (wd(O), O === "der") return oc(us.hexFromSig(this));
      const R = r.toBytes(this.r),
        D = r.toBytes(this.s);
      if (O === "recovered") {
        if (this.recovery == null) throw new Error("recovery bit must be present");
        return _n(Uint8Array.of(this.recovery), R, D);
      }
      return _n(R, D);
    }
    toHex(O) {
      return no(this.toBytes(O));
    }
    assertValidity() {}
    static fromCompact(O) {
      return I.fromBytes(Dt("sig", O), "compact");
    }
    static fromDER(O) {
      return I.fromBytes(Dt("sig", O), "der");
    }
    normalizeS() {
      return this.hasHighS() ? new I(this.r, r.neg(this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return no(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return no(this.toBytes("compact"));
    }
  }
  const $ = n.bits2int || function (O) {
      if (O.length > 8192) throw new Error("input is too large");
      const R = Po(O),
        D = O.length * 8 - c;
      return D > 0 ? R >> BigInt(D) : R;
    },
    v = n.bits2int_modN || function (O) {
      return r.create($(O));
    },
    P = Dr(c);
  function L(T) {
    return Gv("num < 2^" + c, T, ms, P), r.toBytes(T);
  }
  function N(T, O) {
    return fi(T, void 0, "message"), O ? fi(e(T), void 0, "prehashed message") : T;
  }
  function A(T, O, R) {
    if (["recovered", "canonical"].some(we => we in R)) throw new Error("sign() legacy options not supported");
    const {
      lowS: D,
      prehash: ne,
      extraEntropy: F
    } = Sl(R, g);
    T = N(T, ne);
    const X = v(T),
      ie = gi(r, O),
      ce = [L(ie), L(X)];
    if (F != null && F !== !1) {
      const we = F === !0 ? s(m.secretKey) : F;
      ce.push(Dt("extraEntropy", we));
    }
    const te = _n(...ce),
      ae = X;
    function fe(we) {
      const Ce = $(we);
      if (!r.isValidNot0(Ce)) return;
      const re = r.inv(Ce),
        ye = t.BASE.multiply(Ce).toAffine(),
        G = r.create(ye.x);
      if (G === ms) return;
      const pe = r.create(re * r.create(ae + G * ie));
      if (pe === ms) return;
      let me = (ye.x === G ? 0 : 2) | Number(ye.y & so),
        ee = pe;
      return D && b(pe) && (ee = r.neg(pe), me ^= 1), new I(G, ee, me);
    }
    return {
      seed: te,
      k2sig: fe
    };
  }
  function Z(T, O, R = {}) {
    T = Dt("message", T);
    const {
      seed: D,
      k2sig: ne
    } = A(T, O, R);
    return Zv(e.outputLen, r.BYTES, i)(D, ne);
  }
  function M(T) {
    let O;
    const R = typeof T == "string" || Vc(T),
      D = !R && T !== null && typeof T == "object" && typeof T.r == "bigint" && typeof T.s == "bigint";
    if (!R && !D) throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    if (D) O = new I(T.r, T.s);else if (R) {
      try {
        O = I.fromBytes(Dt("sig", T), "der");
      } catch (ne) {
        if (!(ne instanceof us.Err)) throw ne;
      }
      if (!O) try {
        O = I.fromBytes(Dt("sig", T), "compact");
      } catch {
        return !1;
      }
    }
    return O || !1;
  }
  function J(T, O, R, D = {}) {
    const {
      lowS: ne,
      prehash: F,
      format: X
    } = Sl(D, g);
    if (R = Dt("publicKey", R), O = N(Dt("message", O), F), "strict" in D) throw new Error("options.strict was renamed to lowS");
    const ie = X === void 0 ? M(T) : I.fromBytes(Dt("sig", T), X);
    if (ie === !1) return !1;
    try {
      const ce = t.fromBytes(R);
      if (ne && ie.hasHighS()) return !1;
      const {
          r: te,
          s: ae
        } = ie,
        fe = v(O),
        we = r.inv(ae),
        Ce = r.create(fe * we),
        re = r.create(te * we),
        ye = t.BASE.multiplyUnsafe(Ce).add(ce.multiplyUnsafe(re));
      return ye.is0() ? !1 : r.create(ye.x) === te;
    } catch {
      return !1;
    }
  }
  function E(T, O, R = {}) {
    const {
      prehash: D
    } = Sl(R, g);
    return O = N(O, D), I.fromBytes(T, "recovered").recoverPublicKey(O).toBytes();
  }
  return Object.freeze({
    keygen: l,
    getPublicKey: d,
    getSharedSecret: u,
    utils: h,
    lengths: m,
    Point: t,
    sign: Z,
    verify: J,
    recoverPublicKey: E,
    Signature: I,
    hash: e
  });
}

function vy(t) {
  const e = {
      a: t.a,
      b: t.b,
      p: t.Fp.ORDER,
      n: t.n,
      h: t.h,
      Gx: t.Gx,
      Gy: t.Gy
    },
    n = t.Fp;
  let s = t.allowedPrivateKeyLengths ? Array.from(new Set(t.allowedPrivateKeyLengths.map(r => Math.ceil(r / 2)))) : void 0;
  const i = Br(e.n, {
      BITS: t.nBitLength,
      allowedLengths: s,
      modFromBytes: t.wrapPrivateKey
    }),
    o = {
      Fp: n,
      Fn: i,
      allowInfinityPoint: t.allowInfinityPoint,
      endo: t.endo,
      isTorsionFree: t.isTorsionFree,
      clearCofactor: t.clearCofactor,
      fromBytes: t.fromBytes,
      toBytes: t.toBytes
    };
  return {
    CURVE: e,
    curveOpts: o
  };
}

function yy(t) {
  const {
      CURVE: e,
      curveOpts: n
    } = vy(t),
    s = {
      hmac: t.hmac,
      randomBytes: t.randomBytes,
      lowS: t.lowS,
      bits2int: t.bits2int,
      bits2int_modN: t.bits2int_modN
    };
  return {
    CURVE: e,
    curveOpts: n,
    hash: t.hash,
    ecdsaOpts: s
  };
}

function by(t, e) {
  const n = e.Point;
  return Object.assign({}, e, {
    ProjectivePoint: n,
    CURVE: Object.assign({}, t, ng(n.Fn.ORDER, n.Fn.BITS))
  });
}

function wy(t) {
  const {
      CURVE: e,
      curveOpts: n,
      hash: s,
      ecdsaOpts: i
    } = yy(t),
    o = hy(e, n),
    r = my(o, s, i);
  return by(t, r);
}

function ky(t, e) {
  const n = s => wy({
    ...t,
    hash: s
  });
  return {
    ...n(e),
    create: n
  };
}

const ho = {
    p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
    n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
    h: BigInt(1),
    a: BigInt(0),
    b: BigInt(7),
    Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
    Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
  },
  Sy = {
    beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
    basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
  },
  xy = BigInt(0),
  kf = BigInt(1),
  kd = BigInt(2);

function Ey(t) {
  const e = ho.p,
    n = BigInt(3),
    s = BigInt(6),
    i = BigInt(11),
    o = BigInt(22),
    r = BigInt(23),
    a = BigInt(44),
    c = BigInt(88),
    l = t * t * t % e,
    d = l * l * t % e,
    u = hn(d, n, e) * d % e,
    h = hn(u, n, e) * d % e,
    m = hn(h, kd, e) * l % e,
    g = hn(m, i, e) * m % e,
    f = hn(g, o, e) * g % e,
    b = hn(f, a, e) * f % e,
    k = hn(b, c, e) * b % e,
    w = hn(k, a, e) * f % e,
    I = hn(w, n, e) * d % e,
    $ = hn(I, r, e) * g % e,
    v = hn($, s, e) * l % e,
    P = hn(v, kd, e);
  if (!cc.eql(cc.sqr(P), t)) throw new Error("Cannot find square root");
  return P;
}

const cc = Br(ho.p, {
    sqrt: Ey
  }),
  ug = ky({
    ...ho,
    Fp: cc,
    lowS: !0,
    endo: Sy
  }, vd),
  Sf = {};

function lc(t, ...e) {
  let n = Sf[t];
  if (n === void 0) {
    const s = vd(Bh(t));
    n = _n(s, s), Sf[t] = n;
  }
  return vd(_n(n, ...e));
}

const ku = t => t.toBytes(!0).slice(1),
  Ro = ug.Point,
  Su = t => t % kd === xy;

function Sd(t) {
  const {
      Fn: e,
      BASE: n
    } = Ro,
    s = gi(e, t),
    i = n.multiply(s);
  return {
    scalar: Su(i.y) ? s : e.neg(s),
    bytes: ku(i)
  };
}

function fg(t) {
  const e = cc;
  if (!e.isValidNot0(t)) throw new Error("invalid x: Fail if x ≥ p");
  const n = e.create(t * t),
    s = e.create(n * t + BigInt(7));
  let i = e.sqrt(s);
  Su(i) || (i = e.neg(i));
  const o = Ro.fromAffine({
    x: t,
    y: i
  });
  return o.assertValidity(), o;
}

const ar = Po;

function pg(...t) {
  return Ro.Fn.create(ar(lc("BIP0340/challenge", ...t)));
}

function xf(t) {
  return Sd(t).bytes;
}

function zy(t, e, n = Wc(32)) {
  const {
      Fn: s
    } = Ro,
    i = Dt("message", t),
    {
      bytes: o,
      scalar: r
    } = Sd(e),
    a = Dt("auxRand", n, 32),
    c = s.toBytes(r ^ ar(lc("BIP0340/aux", a))),
    l = lc("BIP0340/nonce", c, o, i),
    {
      bytes: d,
      scalar: u
    } = Sd(l),
    h = pg(d, o, i),
    m = new Uint8Array(64);
  if (m.set(d, 0), m.set(s.toBytes(s.create(u + h * r)), 32), !hg(m, i, o)) throw new Error("sign: Invalid signature produced");
  return m;
}

function hg(t, e, n) {
  const {
      Fn: s,
      BASE: i
    } = Ro,
    o = Dt("signature", t, 64),
    r = Dt("message", e),
    a = Dt("publicKey", n, 32);
  try {
    const c = fg(ar(a)),
      l = ar(o.subarray(0, 32));
    if (!bd(l, kf, ho.p)) return !1;
    const d = ar(o.subarray(32, 64));
    if (!bd(d, kf, ho.n)) return !1;
    const u = pg(s.toBytes(l), ku(c), r),
      h = i.multiplyUnsafe(d).add(c.multiplyUnsafe(s.neg(u))),
      {
        x: m,
        y: g
      } = h.toAffine();
    return !(h.is0() || !Su(g) || m !== l);
  } catch {
    return !1;
  }
}

const cr = (() => {
    const n = (i = Wc(48)) => og(i, ho.n);
    ug.utils.randomSecretKey;
    function s(i) {
      const o = n(i);
      return {
        secretKey: o,
        publicKey: xf(o)
      };
    }
    return {
      keygen: s,
      getPublicKey: xf,
      sign: zy,
      verify: hg,
      Point: Ro,
      utils: {
        randomSecretKey: n,
        randomPrivateKey: n,
        taggedHash: lc,
        lift_x: fg,
        pointToBytes: ku,
        numberToBytesBE: Jc,
        bytesToNumberBE: Po,
        mod: yn
      },
      lengths: {
        secretKey: 32,
        publicKey: 32,
        publicKeyHasPrefix: !1,
        signature: 64,
        seed: 48
      }
    };
  })(),
  gg = t => !!t && typeof t == "object" && !Array.isArray(t),
  bn = (t, e) => gg(t) && Object.keys(t).every(n => e.includes(n)),
  Bt = (t, e = 256) => typeof t == "string" && !!t.trim() && t.length <= e && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(t),
  lr = (t, e, n) => Array.isArray(t) && t.length >= e && t.length <= n && new Set(t).size === t.length && t.every(s => Bt(s));

function Ut(t, e) {
  if (!t) throw Error(e);
}

function go(t) {
  return Ut(gg(t) && lr(t.moods, 0, 3) && lr(t.intentions, 0, 3) && lr(t.emojis, 0, 5), "Choose up to 3 moods, 3 intentions and up to 5 emojis."), {
    moods: t.moods.slice(),
    intentions: t.intentions.slice(),
    emojis: t.emojis.slice()
  };
}

function mg(t) {
  const e = go(t),
    n = e.moods.filter(i => i !== "neutral"),
    s = e.intentions.filter(i => i !== "neutral");
  return Ut(T0({
    iam: n.length ? n : void 0,
    want: s.length ? s : void 0,
    emojis: e.emojis.length ? e.emojis : void 0
  }), "Use the available moods, intentions and emojis."), e;
}

function Ln(t) {
  if (Ut(bn(t, ["presentation", "name", "fields", "interests", "spots", "roles", "role", "moods", "intentions", "emojis", "reference"]) && (t.presentation === "anonymous" ? t.name === void 0 : t.presentation === "persona" && Bt(t.name)), "Review the visiting card identity."), go(t), t.fields !== void 0) {
    Ut(bn(t.fields, ["gender", "age", "relationship", "languages", "occupation", "capabilities"]), "Review the selected card fields.");
    for (const [n, s] of Object.entries(t.fields)) Ut(["gender", "age"].includes(n) ? Bt(s) : lr(s, 0, 32), "Review the selected card values.");
  }
  for (const n of ["interests", "spots"]) t[n] !== void 0 && Ut(Array.isArray(t[n]) && t[n].every(s => bn(s, ["id", "label"]) && Bt(s.id, 512) && Bt(s.label, 512)) && new Set(t[n].map(s => s.id)).size === t[n].length, "Review the shared contexts.");
  if (t.roles !== void 0 && Ut(lr(t.roles, 0, 64), "Review the selected role."), t.role !== void 0 && Ut(Bt(t.role), "Review the selected role."), t.reference !== void 0) {
    const n = t.reference;
    Ut(bn(n, ["kind", "id", "label", "value"]) && Bt(n.kind, 32) && Bt(n.label, 1024) && (n.id === void 0 || Bt(n.id, 512)) && (n.value === void 0 || Bt(n.value, 512)), "Review the Introduction reference.");
  }
  return Ut(JSON.stringify(t).length <= 1e5, "This visiting card exceeds the private packet size."), structuredClone(t);
}

function vg(t, e) {
  return Bt(t, 192) && bn(e, ["source", "key", "placement", "trail"]) && yh(e.source, e.key) && (e.placement === void 0 || e.source === "semantic" && Bt(e.placement, 1024)) && Array.isArray(e.trail) && e.trail.length <= 16 && e.trail.every(n => Bt(n, 512)) && (e.source !== "text" || e.trail.length === 0);
}

function dc(t) {
  if(t?.spot!==undefined){
    const d=t.spot?.descriptor;
    Ut(bn(t,['text','spot'])&&bn(t.spot,['descriptor'])&&bn(d,['id','revision','title','description','mode','cell','topics','expression','publicKey','sig'])&&Os(d.id)&&typeof d.title==='string'&&t.text===d.title&&Bt(t.text,160)&&new TextEncoder().encode(t.text).length<=160&&Number.isSafeInteger(d.revision)&&d.revision>0&&['IRL','VIRTUAL'].includes(d.mode)&&typeof d.description==='string'&&(d.description===''||Bt(d.description,512))&&new TextEncoder().encode(d.description).length<=512&&/^[0123456789bcdefghjkmnpqrstuvwxyz]{3,12}$/.test(d.cell??'')&&/^04[a-f0-9]{128}$/.test(d.publicKey??'')&&/^[a-f0-9]{128}$/.test(d.sig??'')&&Array.isArray(d.topics)&&d.topics.length<=64&&d.topics.every(topic=>bn(topic,['id','label'])&&Bt(topic.id,192)&&Bt(topic.label,192))&&(d.expression===undefined||bn(d.expression,['iam','want','emojis'])&&T0(d.expression))&&JSON.stringify(t).length<=32768,'Invalid shared Spot reference.');
    return structuredClone(t);
  }
  if (t?.ice !== void 0) {
    const e = t.ice;
    return Ut(bn(t, ["text", "ice"]) && Bt(t.text, 2048), "Invalid Icebreaker"), e?.kind === "question" ? Ut(bn(e, ["kind", "pack", "id", "prompt", "choices"]) && Bt(e.pack, 1024) && Bt(e.id, 512) && e.prompt === t.text && Array.isArray(e.choices) && e.choices.length === 4 && new Set(e.choices).size === 4 && e.choices.every(n => Bt(n, 1024)), "Invalid Icebreaker question") : Ut(bn(e, ["kind", "question", "choice"]) && e.kind === "answer" && typeof e.question == "string" && e.question.length <= 96 && Number.isInteger(e.choice) && e.choice >= 0 && e.choice < 4, "Invalid Icebreaker answer"), structuredClone(t);
  }
  if (t?.topic !== void 0) return Ut(bn(t, ["text", "topic"]) && vg(t.text, t.topic), "Invalid shared Topic reference."), structuredClone(t);
  if (Ut(bn(t, ["text", "format", "url", "reply"]) && typeof t.text == "string" && t.text.length <= 16384 && (t.text.trim() || t.url) && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f\p{Bidi_Control}]/u.test(t.text), "Enter a message of up to 16,384 characters."), t.url !== void 0) {
    const e = new URL(t.url);
    Ut(Bt(t.url, 4096) && ["http:", "https:"].includes(e.protocol) && !e.username && !e.password, "Use a valid HTTP or HTTPS link.");
  }
  if (t.format !== void 0) {
    const e = t.format;
    Ut(bn(e, ["bold", "italic", "font", "color"]) && ["bold", "italic"].every(n => e[n] === void 0 || typeof e[n] == "boolean") && (e.font === void 0 || ["sans", "serif", "mono"].includes(e.font)) && (e.color === void 0 || ["default", "gold", "blue", "green"].includes(e.color)), "Review the message formatting.");
  }
  if (t.reply !== void 0) {
    const e = t.reply;
    Ut(bn(e, ["kind", "id", "label", "side", "revision"]) && ["message", "mood", "intention", "emoji", "topic", "spot", "item"].includes(e.kind) && Bt(e.id, 512) && typeof e.label == "string" && e.label.length <= 16384 && (e.side === void 0 || ["mine", "peer"].includes(e.side)) && (e.revision === void 0 || Number.isSafeInteger(e.revision)), "Review the reply reference.");
  }
  return structuredClone(t);
}

function uc(t) {
  if (!t) return [];
  const e = [],
    n = (s, i, o) => e.push({
      id: JSON.stringify([s, i]),
      label: o
    });
  for (const [s, i] of Object.entries(t.fields ?? {})) for (const o of Array.isArray(i) ? i : [i]) n(s, o, o);
  for (const s of ["interests", "spots"]) for (const i of t[s] ?? []) n(s, i.id, i.label);
  for (const s of ["moods", "intentions", "emojis", "roles"]) for (const i of t[s] ?? []) {
    const o = s === "moods" || s === "intentions" ? Co(s === "moods" ? "iam" : "want", i) : null;
    n(s, i, o ? [o.emoji, o.label].filter(Boolean).join(" ") : i);
  }
  return e;
}

function Ay(t, e) {
  let n = !1;
  if (e.kind === "item") n = [t.peerCard, t.ownCard].some(s => uc(s).some(i => i.id === e.id && i.label === e.label));else if (e.kind === "message") {
    const s = t.messages.find(i => i.id === e.id && i.delivery !== "Failed");
    n = !!s && [s.text, s.text.slice(0, 120), s.url].includes(e.label);
  } else if (e.kind === "topic" || e.kind === "spot") {
    const s = e.kind === "topic" ? "interests" : "spots";
    n = t.common ? t.common[s].some(i => i.id === e.id && i.label === e.label) : [t.ownCard, t.peerCard].every(i => i[s]?.some(o => o.id === e.id)) && [t.ownCard, t.peerCard].some(i => i[s]?.some(o => o.id === e.id && o.label === e.label));
  } else if (e.side === "mine" || e.side === "peer") {
    const s = e.side === "mine",
      i = s ? t.ownHud : t.peerHud,
      o = {
        mood: "moods",
        intention: "intentions",
        emoji: "emojis"
      }[e.kind],
      r = e.kind === "emoji" ? void 0 : Co(e.kind === "mood" ? "iam" : "want", e.id),
      a = [e.id, r?.label, r && r.emoji + " " + r.label];
    e.id === "neutral" && a.push("Neutral", "OK", "Chat"), n = !!o && i[o].includes(e.id) && a.includes(e.label) && e.revision === (s ? t.ownHudRevision : t.peerHudRevision);
  }
  Ut(n, "The referenced value changed or is unavailable. Review the reply before sending.");
}

const zr = new TextEncoder(),
  Cy = new TextDecoder("utf-8", {
    fatal: !0
  }),
  Yi = t => Array.from(new Uint8Array(t), e => e.toString(16).padStart(2, "0")).join(""),
  fc = t => Uint8Array.from(t.match(/../g), e => parseInt(e, 16)),
  ja = t => btoa(String.fromCharCode(...new Uint8Array(t))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");

function Ar(t) {
  if (typeof t != "string" || !/^[a-zA-Z0-9_-]+$/.test(t)) throw Error("Invalid Introduction link");
  const e = Uint8Array.from(atob(t.replaceAll("-", "+").replaceAll("_", "/")), n => n.charCodeAt(0));
  if (ja(e) !== t) throw Error("Invalid Introduction link");
  return e;
}

const dr = t => zr.encode(JSON.stringify(t)),
  xd = async t => new Uint8Array(await crypto.subtle.digest("SHA-256", t)),
  xu = () => Math.floor(Date.now() / 1e3),
  Eu = t => zr.encode("oz.introduction.1/" + t),
  Ht = (t, e = "Invalid Introduction") => {
    if (!t) throw Error(e);
  },
  xl = (...t) => {
    const e = new Uint8Array(t.reduce((s, i) => s + i.length, 0));
    let n = 0;
    for (const s of t) e.set(s, n), n += s.length;
    return e;
  };

async function yg(t, e) {
  const n = await crypto.subtle.importKey("raw", t, "HKDF", !1, ["deriveKey"]);
  return crypto.subtle.deriveKey({
    name: "HKDF",
    hash: "SHA-256",
    salt: Eu(e),
    info: zr.encode("content")
  }, n, {
    name: "AES-GCM",
    length: 256
  }, !1, ["encrypt", "decrypt"]);
}

async function bg(t, e, n, s) {
  return new Promise((i, o) => {
    const r = new WebSocket(t, ["oz-nostr-v1", "ozcap." + e]);
    let a = !1;
    const c = (d, u) => {
        if (!a) {
          a = !0, clearTimeout(l);
          try {
            r.close(1e3);
          } catch {}
          d ? o(d) : i(u);
        }
      },
      l = setTimeout(() => c(Error("Introduction relay timed out")), 9e3);
    r.onopen = () => {
      if (r.protocol !== "oz-nostr-v1") return c(Error("Unexpected relay"));
      r.send(JSON.stringify(n));
    }, r.onmessage = d => {
      try {
        Ht(typeof d.data == "string" && d.data.length < 54e3), s(JSON.parse(d.data), u => c(null, u));
      } catch (u) {
        c(u);
      }
    }, r.onerror = () => c(Error("Introduction relay unavailable")), r.onclose = () => c(Error("Introduction retrieval or publication did not complete"));
  });
}

function zu(t) {
  const {
    reference: e,
    spots: n,
    ...s
  } = Ln(t);
  return Ln(s);
}

function Iy(t) {
  const e = t.split(".");
  Ht(e.length === 4 && e[0] === "1" && /^[a-z][a-z0-9-]{0,31}$/.test(e[1]) && e[2].length === 126 && e[3].length === 43, "Invalid Introduction link");
  const n = Ar(e[2]),
    s = Ar(e[3]);
  Ht(n.length === 94 && n[0] === 1 && n[1] === 114 && s.length === 32);
  const i = Number(new DataView(n.buffer).getBigUint64(6));
  return Ht(Number.isSafeInteger(i)), Ht(i > xu(), "This Introduction link has expired"), {
    relay: e[1],
    cap: e[2],
    id: Yi(n.slice(30, 62)),
    expiration: i,
    secret: s
  };
}

async function Py(t, e, n) {
  if (typeof WebAssembly > "u") return cr.verify(n, t, e);
  const s = ozRuntime.appURL("shared/verify-schnorr.mjs");
  let i;
  try {
    i = await import(s);
  } catch {
    return cr.verify(n, t, e);
  }
  return i.verifySchnorr(t, fc(e), fc(n));
}

async function Ry(t) {
  const e = Iy(t),
    n = (await Ph(AbortSignal.timeout(5e3))).get(e.relay)?.nostr;
  Ht(n, "Introduction relay unavailable");
  let s;
  await bg(n.url, e.cap, ["REQ", "intro", {
    ids: [e.id]
  }], (v, P) => {
    if (v[0] === "EVENT" && v[1] === "intro" && !s) {
      s = v[2];
      return;
    }
    Ht(v[0] === "EOSE" && v[1] === "intro"), Ht(s, "Introduction unavailable"), P();
  });
  const {
    pubkey: i,
    kind: o,
    tags: r,
    created_at: a,
    content: c,
    sig: l
  } = s;
  Ht(s.id === e.id && o === 1064 && /^[0-9a-f]{64}$/.test(i) && /^[0-9a-f]{128}$/.test(l) && Number.isSafeInteger(a) && a + 86400 === e.expiration && JSON.stringify(r) === JSON.stringify([["expiration", String(e.expiration)]]));
  const d = await xd(dr([0, i, a, o, r, c]));
  Ht(Yi(d) === e.id && (await Py(d, i, l)), "Introduction signature is invalid");
  const u = Ar(c),
    h = await yg(e.secret, e.relay),
    m = await crypto.subtle.decrypt({
      name: "AES-GCM",
      iv: u.slice(0, 12),
      additionalData: Eu(e.relay)
    }, h, u.slice(12)),
    [g, f] = JSON.parse(Cy.decode(m));
  Ht(Array.isArray(g) && g.length === 8 && g[0] === "oz.external.1" && g[1] === e.relay && g[2] === i && g[3] === e.expiration && /^[0-9a-f-]{36}$/.test(g[4]));
  const [,,,, b, k, w, I] = g;
  Ht(k?.server === e.relay && /^04[0-9a-f]{128}$/.test(k.sign) && /^04[0-9a-f]{128}$/.test(k.box) && /^[0-9a-f]{128}$/.test(f));
  const $ = await crypto.subtle.importKey("raw", fc(k.sign), {
    name: "ECDSA",
    namedCurve: "P-256"
  }, !1, ["verify"]);
  return Ht(await crypto.subtle.verify({
    name: "ECDSA",
    hash: "SHA-256"
  }, $, fc(f), dr(g)), "Sender signature is invalid"), Ht(w.reference === void 0 && w.spots === void 0 && e.expiration > xu()), {
    invite: b,
    route: k,
    card: Ln(w),
    proof: I,
    expires: e.expiration
  };
}

async function Ty({
  relay: t,
  invite: e,
  route: n,
  disclosure: s,
  proof: i,
  sign: o,
  admission: prepareAdmission,
  remember: a
}) {
  const c = (await Ph(AbortSignal.timeout(5e3))).get(t);
  Ht(c?.nostr && c.mqtt, "External publication unavailable");
  const l = crypto.getRandomValues(new Uint8Array(32)),
    d = cr.utils.randomPrivateKey();
  const M = AbortSignal.timeout(10000);
  const admission = await prepareAdmission(c.mqtt.url, M, c.mqtt);
  const u = admission.serverSeconds ?? xu();
  const h = Yi(cr.getPublicKey(d)),
    m = u + 86400,
    g = ["oz.external.1", t, h, m, e, n, zu(s), i ?? null],
    f = dr([g, await o(dr(g))]);
  Ht(f.length < 34e3, "Disclosed Introduction exceeds the external size limit");
  const b = crypto.getRandomValues(new Uint8Array(12)),
    k = await yg(l, t),
    w = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv: b,
      additionalData: Eu(t)
    }, k, f),
    I = ja(xl(b, new Uint8Array(w))),
    $ = 1064,
    v = [["expiration", String(m)]],
    P = await xd(dr([0, h, u, $, v, I])),
    L = Yi(P);
  let N;
  try {
    N = Yi(cr.sign(P, d));
  } finally {
    d.fill(0);
  }
  const A = {
      id: L,
      pubkey: h,
      created_at: u,
      kind: $,
      tags: v,
      content: I,
      sig: N
    },
    Z = Yi(await xd(zr.encode(["oz.issue.1", t, L, m].join(`
`)))),
    J = await admission.credentials("oz-" + Z),
    E = await fetch(c.nostr.admission, {
      method: "POST",
      body: JSON.stringify({
        object: L,
        expires: m,
        proof: JSON.parse(J.password)
      }),
      signal: M,
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "no-referrer"
    });
  Ht(E.ok, "External publication admission unavailable");
  const T = await E.json(),
    O = new Uint8Array(62),
    R = new DataView(O.buffer);
  O.set([1, 114]), R.setUint32(2, T.epoch), R.setBigUint64(6, BigInt(m)), O.set(Ar(T.issuer), 14), O.set(P, 30);
  const D = await crypto.subtle.importKey("raw", Ar(T.readKey), {
      name: "HMAC",
      hash: "SHA-256"
    }, !1, ["sign"]),
    ne = new Uint8Array(await crypto.subtle.sign("HMAC", D, xl(zr.encode("oz.claim.1/" + t), new Uint8Array([0]), O)));
  await a(m), await bg(c.nostr.url, T.write, ["EVENT", A], (X, ie) => {
    Ht(X[0] === "OK" && X[1] === L && X[2] === !0, "Relay did not acknowledge durable publication"), ie();
  });
  const F = new URL("/i/", location.origin);
  return F.hash = ["1", t, ja(xl(O, ne)), ja(l)].join("."), F.href;
}

function qy() {
  let t;
  function e(n) {
    const s = n.target;
    if (!(s instanceof HTMLDialogElement) || !s.open) return;
    const {
      left: i,
      right: o,
      top: r,
      bottom: a
    } = s.getBoundingClientRect();
    if (n.clientX < i || n.clientX >= o || n.clientY < r || n.clientY >= a) return s;
  }
  document.addEventListener("pointerdown", n => {
    t = n.isPrimary && n.button === 0 ? e(n) : void 0;
  }, !0), document.addEventListener("pointercancel", () => {
    t = void 0;
  }, !0), document.addEventListener("click", n => {
    const s = t;
    t = void 0, !(!s || e(n) !== s) && (n.preventDefault(), n.stopImmediatePropagation(), typeof s.requestClose == "function" ? s.requestClose() : s.dispatchEvent(new Event("cancel", {
      cancelable: !0
    })) && s.close());
  }, !0);
}

const Q = t => document.getElementById(t),
  K = (t = "") => String(t ?? "").replace(/[&<>"']/g, e => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[e]);

const ui067 = (key, values) => clientInterfaceText(Ih(), key, values);
const uiClosure = (key, values) => clientClosureText(Ih(), key, values);
const uiShell = key => clientExperienceText(Ih()).shell[key];
const chatAccessibility = (key, values) => chatAccessibilityText(Ih(), key, values);
const profileText = key => profileLabel(Ih(), key);
const profileDialog = (key, values) => profileDialogText(Ih(), key, values);
// Keep protocol and persistence on the canonical index functions; localize only display results.
function Fc(field, value, context) {
  const fallback = fixedBaseLabel(field, value, context);
  if (!['gender','age','relationship'].includes(field) || typeof value !== 'string') return fallback;
  const id = field === 'relationship' ? value : ud(field, value);
  return fixedOptionLabel(Ih(), field, id) ?? fallback;
}
function fixedUiOption(field, option) {
  if (!option || !['gender','age','relationship'].includes(field)) return option;
  const original = fixedBaseChoices(field, [option.id]).find(item => item.id === option.id) ?? option;
  const translated = fixedOptionLabel(Ih(), field, option.id);
  return translated === undefined ? original : {...original, label:translated, meaning:fixedOptionMeaning(Ih(), field, option.id, original.meaning), fixedFamily:field};
}
function kh(field, selected) {
  const options = fixedBaseChoices(field, selected);
  return ['gender','age','relationship'].includes(field) ? options.map(item => fixedUiOption(field, item)) : options;
}
function profileFacetName(key) {
  const direct = profileLabel(Ih(), key);
  if (direct !== undefined) return direct;
  const interfaceKeys = {roles:'opportunityRoles', iam:'iAm', want:'iWant'};
  if (Object.hasOwn(interfaceKeys, key)) return ui067(interfaceKeys[key]);
  if (key === 'mode') return String(Ih() ?? '').toLowerCase().split('-')[0] === 'en' ? 'Virtual / IRL' : ui067('virtualMode') + ' / ' + ui067('physicalMode');
  return Yn[key] ?? key;
}
function profileFacetChoice(field, value) {
  return ru(field, value) === 'Participant kind' ? profileText('participantKind') : profileFacetName(field);
}
const ui067Html = (key, values) => K(ui067(key, values));

function ct(t) {
  const e = Q("toast");
  e.textContent = t, e.hidden = !1, setTimeout(() => {
    e.textContent === t && (e.hidden = !0);
  }, 2500);
}

function bs() {
  return hud068ScrollHost().scrollTop;
}

function Gt(t = 0) {
  hud068ScrollHost().scrollTop = t;
}

function pc(t, e) {
  const n = document.activeElement,
    s = n?.id,
    i = n && t.contains(n) ? Object.entries(n.dataset) : [],
    o = bs();
  e(), (s ? document.getElementById(s) : i.length ? t.querySelector(i.map(([a, c]) => "[data-" + a.replace(/[A-Z]/g, l => "-" + l.toLowerCase()) + '="' + CSS.escape(c) + '"]').join("")) : null)?.focus({
    preventScroll: !0
  }), Gt(o);
}

const mi = t => t.map(([e, n]) => `<div class="e-peerrow"><span>${K(e)}</span><strong>${K(n)}</strong></div>`).join(""),
  Ef = 1440 * 60 * 1e3;

function zf(t, e) {
  if (!t.length || e - t[t.length - 1].at >= Ef) return [];
  let n = t.length - 1;
  for (; n > 0 && t[n].at - t[n - 1].at < Ef;) n--;
  return t.slice(n);
}

function Ed(t, e) {
  const n = (t?.signals ?? []).filter(u => u.at <= e).slice().sort((u, h) => u.at - h.at),
    s = zf(n.filter(u => u.kind === "poke"), e),
    i = zf(n.filter(u => u.kind === "ping" || u.kind === "pong"), e);
  let o = 0,
    r = 0;
  for (const u of s) u.mine ? (o++, r = 0) : (r++, o = 0);
  const a = new Map(i.filter(u => u.kind === "ping").map(u => [u.id, u]));
  let c = 0;
  for (const u of i) {
    const h = u.pingId && a.get(u.pingId);
    u.kind === "pong" && h && h.mine !== u.mine && (a.delete(h.id), c++);
  }
  const l = [...a.values()].filter(u => u.mine),
    d = [...a.values()].filter(u => !u.mine);
  return {
    mine: o,
    peer: r,
    pokeAt: s.at(-1)?.at ?? null,
    rallies: c,
    rallyAt: i.at(-1)?.at ?? null,
    outgoingPingIds: l.map(u => u.id),
    outgoingPings: l.length,
    incomingPings: d.length,
    outgoingPingId: l[0]?.id,
    incomingPingId: d[0]?.id
  };
}

const Cr = JSON.parse('[{"id":"oz.deep02.buy-sell-share.en","version":"1.0.0","file":"buy-sell-share.json","hash":"8e561df1c26e1498985b2cf275dd22934c345daf589f60a18208409adba00fe8","contexts":["oz:l1:mainstream:buy-sell-share","l2:buy-sell-share:find-exchange-things","oz:od:70020300000000000","oz:od:70070000000000000","oz:od:70090000000000000","oz:od:70111000000000000","l2:buy-sell-share:goods-creative-items","oz:od:70010100000000000","oz:od:70010000000000000","oz:od:70010200000000000","oz:od:70030500000000000","oz:od:70030000000000000","oz:od:70030600000000000","oz:od:70010403000000000","oz:od:70030402000000000","topic:oz:activity:borrow-a-tool","topic:oz:activity:buy-it-together","topic:oz:activity:give-something-away","topic:oz:activity:hunt-for-a-bargain","topic:oz:activity:pool-an-order","topic:oz:activity:run-a-swap-night","topic:oz:activity:share-useful-equipment","topic:oz:activity:try-before-buying","topic:oz:od:70110100000000000","topic:oz:od:70110200000000000","topic:oz:od:70020200000000000","topic:oz:od:70020000000000000","topic:oz:od:70110802000000000","topic:oz:od:70110401000000000","topic:oz:od:70110300000000000","topic:oz:od:70110400000000000","topic:oz:od:70110803000000000","topic:oz:od:70100200000000000","topic:oz:od:70110500000000000","topic:oz:od:70100000000000000","topic:oz:od:70120000000000000","topic:oz:od:70110805000000000","topic:oz:od:70100300000000000","topic:oz:od:70110701000000000","topic:oz:od:70110700000000000","topic:oz:od:70110702000000000","topic:oz:od:70110800000000000","topic:oz:od:70110900000000000","topic:oz:od:70110403000000000","topic:oz:od:70020600000000000","topic:oz:od:70020300000000000","topic:oz:od:70020301000000000","topic:oz:od:70020302000000000","topic:oz:od:70020304000000000","topic:oz:od:70020305000000000","topic:oz:od:70070000000000000","topic:oz:od:70070100000000000","topic:oz:od:70070200000000000","topic:oz:od:70070300000000000","topic:oz:od:70070400000000000","topic:oz:od:70070600000000000","topic:oz:od:70090000000000000","topic:oz:od:70090200000000000","topic:oz:od:70090201000000000","topic:oz:od:70090401000000000","topic:oz:od:70090501000000000","topic:oz:od:70090202000000000","topic:oz:od:70090402000000000","topic:oz:od:70090502000000000","topic:oz:od:70090400000000000","topic:oz:od:70090500000000000","topic:oz:od:70090600000000000","topic:oz:od:70111000000000000","topic:oz:od:70111003000000000","topic:oz:od:70111004000000000","topic:oz:od:70111006000000000","topic:oz:od:70111008000000000","topic:oz:activity:commission-a-handmade-gift","topic:oz:activity:find-a-vintage-piece","topic:oz:activity:restore-and-resell-a-find","topic:oz:activity:sell-my-creations","topic:oz:activity:start-a-toy-library","topic:oz:activity:trade-collectibles","topic:oz:od:70010100000000000","topic:oz:od:70010101000000000","topic:oz:od:70010102000000000","topic:oz:od:70010104000000000","topic:oz:od:70010105000000000","topic:oz:od:70010106000000000","topic:oz:od:70010000000000000","topic:oz:od:70010300000000000","topic:oz:od:70010400000000000","topic:oz:od:70010406000000000","topic:oz:od:70010500000000000","topic:oz:od:70010404000000000","topic:oz:od:70010405000000000","topic:oz:od:70010600000000000","topic:oz:od:70010700000000000","topic:oz:od:70010200000000000","topic:oz:activity:exchange-books","topic:oz:od:70010201000000000","topic:oz:od:70010206000000000","topic:oz:od:70010204000000000","topic:oz:od:70010205000000000","topic:oz:od:70030500000000000","topic:oz:activity:swap-clothes","topic:oz:od:70030501000000000","topic:oz:od:70030505000000000","topic:oz:od:70030502000000000","topic:oz:od:70030506000000000","topic:oz:od:70030508000000000","topic:oz:od:70030507000000000","topic:oz:od:70030503000000000","topic:oz:od:70030000000000000","topic:oz:od:70030401000000000","topic:oz:od:70030200000000000","topic:oz:od:70030300000000000","topic:oz:od:70030400000000000","topic:oz:od:70030600000000000","topic:oz:od:70030605000000000","topic:oz:od:70030606000000000","topic:oz:od:70030602000000000","topic:oz:od:70030607000000000","topic:oz:od:70030608000000000","topic:oz:od:70030601000000000","topic:oz:od:70030603000000000","topic:oz:od:70010403000000000","topic:oz:od:70010403001000000","topic:oz:od:70010403002000000","topic:oz:od:70010403003000000","topic:oz:od:70010403004000000","topic:oz:od:70030402000000000","topic:oz:od:70030402001000000","topic:oz:od:70030402002000000","topic:oz:od:70030402003000000","topic:oz:od:70030402005000000","topic:oz:od:70030402006000000","topic:oz:od:70030402007000000","topic:oz:od:70030402008000000","topic:oz:od:70030402010000000"],"label":"candidate-review"},{"id":"oz.deep02.home-living.en","version":"1.0.0","file":"home-living.json","hash":"4083e8e36a26592e497013904ab78d3f6dec79be5231580c42deec7864d6ae74","contexts":["oz:l1:mainstream:home-living","l2:home-living:home-spaces-design","l2:home-living:garden-daily-living","oz:od:70080000000000000","oz:od:70080100000000000","oz:od:70080200000000000","oz:od:70080300000000000","oz:od:70080400000000000","oz:od:70080600000000000","oz:od:70080701000000000","oz:od:70080800000000000","oz:od:70080703000000000","oz:od:70080702000000000","oz:od:70080500000000000","oz:od:70080501000000000","oz:od:70080503001000000","oz:od:70080503003000000","oz:od:70080503002000000","oz:od:70080503000000000","oz:od:10080000000000000","oz:od:10080200000000000","oz:od:10080600000000000","oz:od:10080100000000000","oz:od:10080900000000000","oz:od:10080300000000000","oz:od:70050000000000000","oz:activity:rescue-a-houseplant","oz:activity:start-a-balcony-garden","oz:od:70050100000000000","oz:od:70050300000000000","oz:od:70050400000000000","oz:od:70050500000000000","oz:od:70050700000000000","oz:od:70050900000000000","oz:od:70051000000000000","oz:od:70050800000000000","oz:activity:swap-cuttings","oz:od:70050801000000000","oz:od:70050802000000000","oz:od:70050804000000000","oz:od:70050806000000000","oz:od:70050808000000000","oz:activity:design-a-tiny-space","oz:activity:find-a-housemate","oz:activity:hunt-for-a-home","oz:activity:make-a-room-cozy","oz:activity:plan-a-kitchen","oz:activity:rearrange-a-room","oz:activity:refresh-a-balcony","oz:activity:share-a-renovation","oz:activity:compost-together","oz:activity:declutter-a-cupboard","oz:activity:host-a-dinner-at-home","oz:activity:organize-a-pantry","oz:activity:try-a-zero-waste-week"],"label":"candidate-editorial-acceptance-pending"},{"id":"oz.deep02.help-services.en","version":"1.0.0","file":"help-services.json","hash":"3f8e2d7bead98a81626bb2aee6afc5202ebaa1b55adf3e2e046cb82215fe3767","contexts":["oz:l1:mainstream:help-services","l2:help-services:practical-local-help","l2:help-services:professional-help","oz.deep02.help-services.en.context.branch.od-10100800000000000","oz.deep02.help-services.en.context.branch.od-10100300000000000","oz.deep02.help-services.en.context.branch.od-10100900000000000","l2:help-services:adult-services","oz:activity:find-a-lost-item","oz:activity:get-a-lift","oz:activity:get-help-with-paperwork","oz:activity:lend-a-hand","oz:activity:move-a-sofa","oz:activity:run-an-errand","oz:activity:set-up-a-phone","oz:activity:translate-a-conversation","oz:activity:book-a-consultation","oz:activity:find-a-good-accountant","oz:activity:find-a-tutor","oz:activity:get-a-document-translated","oz:activity:get-a-legal-question-answered","oz:activity:hire-a-local-guide","oz:activity:hire-a-photographer","oz:activity:work-with-a-personal-organizer","oz:od:10100100000000000","oz:od:10100701000000000","oz:od:10100601000000000","oz:od:10100200000000000","oz:od:10100501000000000","oz:od:10100500000000000","oz:od:10100503000000000","oz:od:10100600000000000","oz:od:10100604000000000","oz:od:10100103000000000","oz:od:10100703000000000","oz:od:10100606000000000","oz:od:10100104000000000","oz:od:10100700000000000","oz:od:10101000000000000","oz:od:10100705000000000","oz:od:10100504000000000","oz:od:10101001000000000","oz:od:10101002000000000","oz:od:10100101000000000","oz:od:10101200000000000","oz:od:10101003000000000","oz:od:10100800000000000","oz:od:10100801000000000","oz:od:10100802000000000","oz:od:10100804000000000","oz:od:10100805000000000","oz:od:10100806000000000","oz:od:10100807000000000","oz:od:10100300000000000","oz:od:10100301000000000","oz:od:10100305000000000","oz:od:10100302000000000","oz:od:10100303000000000","oz:od:10100306000000000","oz:od:10100307000000000","oz:od:10100308000000000","oz:od:10100900000000000","oz:od:10100901000000000","oz:od:10100902000000000","oz:od:10100903000000000","oz:od:10100905000000000","oz:od:10100906000000000","oz:od:10100907000000000","oz:od:10100908000000000","oz:activity:arrange-a-private-performance","oz:activity:book-a-boudoir-shoot","oz:activity:book-a-submission-session","oz:activity:book-intimacy-coaching","oz:activity:commission-an-erotic-artist","oz:activity:find-a-fetish-professional","oz:activity:hire-a-dominatrix","oz:activity:hire-a-professional-companion"],"label":"candidate"},{"id":"oz.deep02.people.en","version":"3.0.0-draft.8","file":"people.json","hash":"6a619b34936741dd5e2aeadea6f174c4b0a0eebad8ded7bdc6238a4ef8bbc69e","contexts":["oz:l1:mainstream:people-relationships","l2:people-relationships:connections-friendship","oz:group:people-relationships:attraction-anticipation","oz:group:people-relationships:friendship","oz:od:75110000000000000","l2:people-relationships:adult-relationships-intimacy","oz:group:people-relationships:boundaries-fallout","oz:group:people-relationships:desire-sensation","oz:group:people-relationships:dominance-submission","oz:group:people-relationships:fetishes","oz:group:people-relationships:intimacy-taboo","oz:od:75110900000000000","oz:group:people-relationships:touch-anticipation","l2:people-relationships:human-interaction-emotions","oz:group:people-relationships:attachment-letting-go","oz:group:people-relationships:connection-belonging","oz:group:people-relationships:feelings-between-people","oz:group:people-relationships:instinct-disruption","oz:group:people-relationships:power-influence","oz:group:people-relationships:rivalry-negotiation","oz:group:people-relationships:trust-betrayal","oz:activity:be-my-wingmate","oz:activity:share-an-awkward-silence","oz:activity:meet-someone-unlike-me","oz:activity:change-my-mind","oz:activity:make-me-laugh","oz:activity:have-an-intimate-conversation","act:user-example:falafel-on-the-beach","act:user-example:speed-dating","act:user-example:have-an-argument","oz:activity:meet-someone-new","oz:activity:meet-for-coffee","oz:activity:go-on-a-blind-date","oz:activity:have-a-first-date","oz:activity:walk-and-talk","oz:activity:make-a-new-friend","oz:activity:find-a-plus-one","oz:activity:spend-an-evening-offline","oz:activity:gaslight-someone","oz:activity:roast-each-other","oz:activity:play-devil-s-advocate","oz:activity:tell-me-a-brutal-truth","oz:activity:talk-me-out-of-it","oz:activity:play-the-villain","oz:activity:test-my-boundaries","oz:activity:share-a-secret","oz:activity:outsmart-me","oz:activity:call-my-bluff","oz:activity:let-me-vent","oz:activity:start-a-rivalry","oz:activity:make-a-pact","oz:activity:push-my-buttons","oz:activity:play-with-jealousy","oz:activity:keep-me-guessing","oz:activity:turn-the-tables","oz:activity:play-a-double-game","oz:activity:break-the-ice-badly","oz:od:60110508000000000","oz:od:60110506001000000","oz:mc:cfe3db3a94acaab8cbbf","oz:mc:935f3f7094748ac9a661","oz:mc:ac6f3e4fe7f624035106","oz:mc:c9d17a5a7b04322bf52b","oz:mc:8555deb0a09bc5325325","oz:mc:2338ef70ef7a4c19584c","oz:mc:43ec3e9304f15ba692e6","oz:mc:52ce9d9d382e20e5c691","oz:mc:fb2c13185cb05d0ac764","oz:mc:d0b439dfd913d278030b","oz:mc:88f490b8a37685d587d7","oz:mc:0135c4166bde29fac31e","oz:mc:3af845673c590f1dc60e","oz:mc:6bcc0f548ac5836e5e90","oz:mc:2fc6b96b75896dd1976e","oz:mc:ba7724a81cffb49ac61a","oz:mc:5c8bd32ac42083b889a1","oz:mc:f51f6848f500dfb51b4e","oz:mc:a3d8d1d63e5132e46c15","oz:mc:c03628263beee5539919","oz:mc:ecfa55680769dd487508","oz:mc:c3abe76a33cc699a8772","oz:mc:7fd8ee6cb09adb75451e","oz:mc:438649de5d4d8f515ba5","oz:mc:355adf01ae8a51dd6fcb","oz:mc:7de484b8b4449e0209cc","oz:mc:f0d7a3e27b75dc481d5e","oz:mc:054cb00a96ca06166b2e","oz:mc:82e126beaf5547778913","oz:mc:b2103e0d40c4fb3fd3e3","oz:mc:59064f6c1901c39f4487","oz:mc:8895d0b7c03213a86cab","oz:mc:fa00d082d89284ddb7ca","oz:mc:f8e33848fcefe0e33f46","oz:mc:bb852fbb0e388b04e9d9","oz:mc:7c475641d63eefa510a9","oz:mc:e544f68f86abae12bef2","oz:mc:a9f33dd2a98e761f9c8c","oz:mc:46736eb1a24e8cf36dfe","oz:mc:8c47ca688f13fec10b08","oz:mc:53d54439af5c19afa7ce","oz:mc:2e530dfc4e68172d02fd","oz:mc:915e54a4950b4e7f5474","oz:mc:0af73e35895a9c689f71","oz:mc:efd32964cd221991a8a0","oz:mc:640ab53315b9dd36cf22","oz:mc:42707409d314b3a5d807","oz:mc:2aa1196d6148b038599b","oz:mc:5190230b231a70bec14d","oz:mc:6f48f61cbee1f5feb6b8","oz:mc:545e84d1b04b91b90031","oz:mc:7235f9b3952eb7b3e11b","oz:mc:328d19a1472a411ef007","oz:mc:bbdf66f29eef3a9c390d","oz:mc:43953182a72aaa9c3132","oz:mc:78e76c9103390886c935","oz:mc:c806c34bc40df21d942d","oz:mc:ede0572df188e259a3e0","oz:mc:ece78a4f2ee5c489b354","oz:mc:2ee78a4bafc6d1630279","oz:mc:07a0e7f5b15330586a88","oz:mc:b14634eebe04e82f67dd","oz:mc:5ba4de3116dfd87dc22a","oz:mc:0d0f0707022779dbfdf8","oz:mc:58ad4eead5c3cbf95229","oz:mc:d1f1cf5aa3f658edfa67","oz:mc:bccb62848c340d3b1b71","oz:mc:cadcd6b7bf9a2fec95b9","oz:mc:5d35e26ce7e50dd0c222","oz:mc:1c237ceccd961a3766f8","oz:mc:9e5198f0ce4201245079","oz:mc:b57384faa75695282981","oz:mc:f41db0ea1f26730f4585","oz:mc:7338a1f4f0972f92c41c","oz:mc:3448d4bbdae9c76df542","oz:mc:8232a4d102130f1d455c","oz:mc:c3dc9c8b1f76ac5ecf20","oz:mc:7b03dc78d91d766b6bc5","oz:mc:a8117da1949323758e77","oz:mc:2b72eb51f1ab0f074887","oz:mc:8013ec0d93842faa28da","oz:mc:d4c24a6a8f86aa43baec","oz:mc:ffbc667fd56ab1fb0e7d","oz:mc:2a06d3b71d1f8c508278","oz:mc:daaa65f13455ee6e31e1","oz:mc:8ba7b3909e94d5a60614","oz:mc:f94c6a5dfaa0ed8ec793","oz:mc:992d26bd0c2816a3c064","oz:mc:011d91dcf80bee4bc476","oz:mc:a5d928d7b8deeaf4f47e","oz:mc:7b2677ad17b0d0255421","oz:mc:664bb848460fb1ae80f1","oz:mc:a7c9fa9b807fd62407cc","oz:mc:5ed9ef7976fd59b075d5","oz:mc:45513bb926829b736056","oz:mc:d0105242399f5dad1858","oz:mc:2d740f2e4e494c62d125","oz:mc:4bb35f241a126b1875b2","oz:mc:6e4c5691d91829dd4523","oz:mc:30570ed50bbd4753311c","oz:mc:51da6652fe38a956be02","oz:mc:440062ae14d32896ad3a","oz:mc:44a0e5a05559e60c6697","oz:mc:5eb07debfa2e86ca6e67","oz:mc:84b3ac1a7c26f2e86b10","oz:mc:3cbc7a36560c0c08d9bf","oz:mc:340814414809f8252621","oz:mc:27930ed4495beadb86ad","oz:mc:e5fc1082611333fbd963","oz:mc:61b4d7a28683478536f1","oz:mc:c85bfa47819fe70346d1","oz:mc:44154ab0d49c759eb52e","oz:mc:9d5cf799279738a7295e","oz:mc:5478ccebfa1740587755","oz:mc:c03dd646d926801a0a75","oz:mc:d13a6b9aeefcffeb6270","oz:mc:4fd7a56c0f7ceeb02553","oz:mc:d044824c8f2eba4eaac6","oz:mc:307ac123e20c8c23347b","oz:mc:3d4c1b9560c68c92a9d1","oz:mc:077e957910f280080c3f","oz:mc:49e01ca28c8dac67885b","oz:mc:7272c2de9ba3433456ea","oz:mc:90620b82b4b2aa609277","oz:mc:36eb412a8352fa552918","oz:mc:9fc2f1cb40789bb64e25","oz:mc:61cd07e6f28cdafcdf80","oz:mc:e2692ba7b381b9bd453b","oz:mc:e22d06000ddaf3863c0a","oz:mc:601912735ca2bf11bed2","oz:mc:3a406ad7495e61b3a68c","oz:mc:44db0bff123009a9cc6c","oz:mc:2b50383d9fb3990478be","oz:mc:3fdfe2b36d0dedace857","oz:mc:e26637fe3b95a3ebf7ca","oz:mc:2a6b82aa3003ca24f9be","oz:mc:9d2f2684910acfc1ac2a","oz:mc:eef5bf3f03e6331d19ec","oz:mc:7b4188398e75c8bd54bb","oz:mc:8477b8e84335ab40d213","oz:mc:0a3a91e3ba16555ee261","oz:mc:c989505c53a432741d48","oz:mc:997b26ef347b7c4dee71","oz:mc:ae839b2ca9019ec54b4a","oz:mc:635c2a89e38a766f3062","oz:mc:564707da1cfd27a05a64","oz:mc:f79b6e3abac9a45ed6b3","oz:mc:5dc28771bd5da71fe581","oz:mc:92bc9dec188eeb436fa6","oz:mc:79d8dfdf87c51e3fb384","oz:mc:56ff15e795f1523bdf83","oz:mc:52b31c562d8d1ca349d5","oz:mc:5f3a03a34e4a3518687b"],"label":"incomplete-draft"}]'),
  zd = ({
    tierCode: t,
    catalyst: e
  }) => JSON.stringify([t, e]);

function In(t, e) {
  if (!t) throw new Error(e);
}

function $y(t, e, n, s) {
  const i = t.id === "oz.deep02.buy-sell-share.en";
  In(t.schema === 2 && t.language === "en" && (t.selection.id === "rotate-and-interleave-v1" || i && t.selection.id === "bss-rotate-bank-interleave-v1"), "Unsupported catalog format"), In(e.schema === 1 && n.schema === 1 && n.spectrum.responses === 10, "Invalid catalog units");
  const o = new Map(e.contexts.map(m => [m.id, m])),
    r = o.get(t.entryContext);
  In(r?.level === "L1" && r.parent === null && o.size === e.contexts.length, "Invalid navigation");
  const a = new Map(n.catalysts.map(m => [zd(m), m.affiliations])),
    c = new Map(),
    l = new Set(),
    d = new Set(i ? ["L1", "L2", "L3", "TOPIC"] : ["L1", "L2", "L3", "L4"]);
  for (const m of o.values()) {
    const g = o.get(m.parent),
      f = m === r || m.level === "L2" && g?.level === "L1" || m.level === "L3" && g?.level === "L2" || ["L4", "TOPIC"].includes(m.level) && (g?.level === "L2" || g?.level === "L3");
    In(d.has(m.level) && typeof m.adultRequired == "boolean" && f && m.spectra.poles.length === 2, "Invalid context");
  }
  for (const [m, g] of s) {
    const f = o.get(m.context);
    In(f?.banks?.includes(m.slug) && g.schema === 1 && g.slug === m.slug && g.context === m.context && g.id === m.id && g.version === m.version && !c.has(m.slug), "Invalid bank descriptor");
    const b = new Set(g.sourceIndices);
    In(g.sourceIndices.every(k => f.sourceIndices.includes(k)), "Invalid bank source");
    for (const k of g.questions) {
      const w = i ? k.eligibility?.adultRequired === !0 : k.eligibility?.sourceAdultRequired === !0 || k.eligibility?.anchorAdultRequired === !0;
      In(k.context === f.id && b.has(k.sourceIndex) && !l.has(k.id) && k.revision === 1 && k.prompt && k.localeKey && k.choices.length === 4 && new Set(k.choices.map(I => I.text)).size === 4 && k.adult === w, "Invalid question"), k.choices.forEach((I, $) => In(I.key === "ABCD"[$] && I.text && [-1, 0, 1].includes(I.signal) && I.catalysts.length && !I.polarityRefs.length && !I.attributeRefs.length && I.catalysts.every(v => a.has(zd(v)) && (k.adult || v.tierCode !== "nsfw")), "Invalid choice")), l.add(k.id);
    }
    c.set(m.slug, g.questions);
  }
  for (const m of o.values()) In(m === r || m.banks.every(g => c.has(g)), "Missing question bank");
  const {
    minDirectional: u,
    minLead: h
  } = n.spectrum;
  return In([u, h].every(m => Number.isInteger(m) && m > 0 && m <= 10), "Invalid spectrum rule"), {
    id: t.id,
    version: t.version,
    dependencies: t.dependencies,
    entryContext: r.id,
    contexts: o,
    bySlug: c,
    registry: a,
    rule: {
      minDirectional: u,
      minLead: h
    },
    selection: t.selection
  };
}

function wg(t, e) {
  return [...t.contexts.values()].filter(n => n.parent === e);
}

function Ad(t, e, n) {
  let s = e.banks || [];
  if (t.selection.id === "bss-rotate-bank-interleave-v1" && s.length) {
    const i = n % s.length;
    s = s.slice(i).concat(s.slice(0, i));
  }
  return s.map(i => t.bySlug.get(i));
}

function mo(t, e, n = 0) {
  const s = t.contexts.get(e);
  if (!s || !Number.isSafeInteger(n) || n < 0) return [];
  let i;
  if (s.level === "L1") {
    let c = wg(t, s.id);
    if (t.selection.id === "bss-rotate-bank-interleave-v1" && c.length) {
      const l = n % c.length;
      c = c.slice(l).concat(c.slice(0, l));
    }
    i = c.map(l => mo(t, l.id, n));
  } else i = Ad(t, s, n);
  const o = i.filter(c => c.length).map(c => {
      const l = n % c.length;
      return c.slice(l).concat(c.slice(0, l));
    }),
    r = new Map(),
    a = Math.max(0, ...o.map(c => c.length));
  for (let c = 0; c < a && r.size < t.selection.length; c++) for (const l of o) {
    const d = l[c];
    if (d && !r.has(d.id) && r.set(d.id, d), r.size === t.selection.length) break;
  }
  return r.size === t.selection.length ? [...r.values()] : [];
}

function Cd(t, e, n) {
  const s = t.contexts.get(e);
  if (!s || !Array.isArray(n) || n.length !== t.selection.length) return [];
  const i = s.level === "L1" ? wg(t, s.id).flatMap(a => Ad(t, a, 0)) : Ad(t, s, 0),
    o = new Map(i.flat().map(a => [a.id, a])),
    r = n.map(a => Array.isArray(a) && o.get(a[0])?.revision === a[1] ? o.get(a[0]) : void 0);
  return r.every(Boolean) && new Set(r).size === r.length ? r : [];
}

function kg(t, e, n, s, i, o) {
  const r = Cd(t, e, s);
  In(r.length === 10 && i.length === 10 && [...i].every(f => Number.isInteger(f) && f >= 0 && f < 4), "Incomplete or ineligible session");
  const a = t.contexts.get(e),
    c = r.map((f, b) => {
      const k = f.choices[i[b]];
      return {
        question: f.id,
        revision: f.revision,
        source: f.source,
        sourceIndex: f.sourceIndex,
        originContext: f.context,
        choice: k.key,
        signal: k.signal,
        contributions: k.catalysts.map(w => ({
          ...w,
          affiliations: t.registry.get(zd(w))
        }))
      };
    }),
    l = f => c.filter(b => b.signal === f).length,
    [d, u, h] = [-1, 1, 0].map(l),
    m = d + u < t.rule.minDirectional ? "Insufficient evidence" : Math.abs(d - u) < t.rule.minLead ? "Mixed evidence" : a.spectra.poles[+(u > d)],
    g = {
      kind: "hypothetical-questionnaire",
      owner: o,
      package: t.id,
      version: t.version,
      dependencies: t.dependencies,
      context: e,
      selection: {
        policy: t.selection.id,
        seed: n
      },
      dimension: a.spectra.dimension,
      outcome: m,
      left: d,
      right: u,
      other: h,
      trace: c
    };
  return t.id === "oz.deep02.buy-sell-share.en" && (g.badgeContext = a.level === "TOPIC" && a.taxonomyTopicId ? "direct:" + a.taxonomyTopicId : e, g.taxonomyTopicId = a.level === "TOPIC" ? a.taxonomyTopicId : null), g;
}

const Oy = new TextDecoder();

async function My(t) {
  const e = Uint8Array.from(atob(t), s => s.charCodeAt(0)),
    n = new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(n).arrayBuffer());
}

function Ly(t) {
  const e = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298],
    n = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225],
    s = t.length,
    i = Math.ceil((s + 9) / 64) * 64,
    o = new Uint8Array(i);
  o.set(t), o[s] = 128;
  const r = BigInt(s) * 8n;
  for (let l = 0; l < 8; l++) o[i - 1 - l] = Number(r >> BigInt(l * 8) & 255n);
  const a = new Int32Array(64),
    c = (l, d) => l >>> d | l << 32 - d;
  for (let l = 0; l < i; l += 64) {
    for (let I = 0; I < 16; I++) {
      const $ = l + I * 4;
      a[I] = o[$] << 24 | o[$ + 1] << 16 | o[$ + 2] << 8 | o[$ + 3];
    }
    for (let I = 16; I < 64; I++) {
      const $ = a[I - 15],
        v = a[I - 2];
      a[I] = a[I - 16] + (c($, 7) ^ c($, 18) ^ $ >>> 3) + a[I - 7] + (c(v, 17) ^ c(v, 19) ^ v >>> 10) | 0;
    }
    let [d, u, h, m, g, f, b, k] = n;
    for (let I = 0; I < 64; I++) {
      const $ = c(g, 6) ^ c(g, 11) ^ c(g, 25),
        v = k + $ + (g & f ^ ~g & b) + e[I] + a[I] | 0,
        P = c(d, 2) ^ c(d, 13) ^ c(d, 22),
        L = P + (d & u ^ d & h ^ u & h) | 0;
      k = b, b = f, f = g, g = m + v | 0, m = h, h = u, u = d, d = v + L | 0;
    }
    const w = [d, u, h, m, g, f, b, k];
    for (let I = 0; I < 8; I++) n[I] = n[I] + w[I] | 0;
  }
  return n.map(l => (l >>> 0).toString(16).padStart(8, "0")).join("");
}

async function Ny(t) {
  if (!globalThis.crypto?.subtle) return Ly(t);
  const e = await crypto.subtle.digest("SHA-256", t);
  return Array.from(new Uint8Array(e), n => n.toString(16).padStart(2, "0")).join("");
}

async function jy(t, e) {
  async function n(l, d, u) {
    if (!t[l]) throw new Error("Catalog resource missing");
    const h = await My(t[l]);
    if (u !== void 0 && u !== h.length || (await Ny(h)) !== d) throw new Error("Catalog integrity check failed");
    return JSON.parse(Oy.decode(h));
  }
  const s = await n("manifest.json", e),
    i = new Map(s.data.map(l => [l.path, l])),
    o = l => n(l.path, l.sha256, l.size),
    [r, a, c] = await Promise.all([o(i.get("contexts.json")), o(i.get("semantics.json")), Promise.all(s.banks.map(async l => [l, await o(l)]))]);
  return $y(s, r, a, c);
}

let El;

async function nn() {
  const t = await cv();
  return El?.source !== t && (El = {
    source: t,
    graph: new lv(t)
  }), El.graph;
}

const zl = new Map(),
  To = new Map(),
  ur = new Map();

let hc, sa;

function Sg(t) {
  let e = zl.get(t.hash);
  return e || (e = fetch("./questions/" + t.file).then(n => {
    if (!n.ok) throw Error("Question package unavailable.");
    return n.json();
  }).then(n => jy(n, t.hash)).then(n => {
    To.set(t.hash, n);
    for (const s of n.contexts.values()) {
      if (mo(n, s.id).length !== 10) continue;
      let i = s,
        o = 1;
      for (; i.parent;) i = n.contexts.get(i.parent), o++;
      const r = {
        key: JSON.stringify([t.id, t.version, t.hash, s.id]),
        topic: s.taxonomyTopicId || s.id.replace(/^topic:/, ""),
        context: s.id,
        level: s.level,
        manifest: t.hash,
        package: t.id,
        version: t.version,
        label: s.name,
        depth: o
      };
      for (const a of [r.topic, s.id, ...(s.sourceTopicIds || s.sourceIds || [])]) ur.has(a) || ur.set(a, new Map()), ur.get(a).set(r.key, r);
    }
    return n;
  }).catch(n => {
    throw zl.delete(t.hash), n;
  }), zl.set(t.hash, e)), e;
}

function Af(t) {
  const e = To.get(t.manifest);
  return e ? mo(e, t.context).filter(n => !n.adult).map(n => ({
    kind: "question",
    pack: t.key,
    id: n.id,
    prompt: n.prompt,
    choices: n.choices.map(s => String(s.text))
  })) : [];
}

function Au() {
  return sa || (sa = Promise.allSettled(Cr.map(Sg)).then(() => {
    window.dispatchEvent(new Event("oz:question-catalog")), To.size < Cr.length && (sa = void 0);
  })), sa;
}

function xg() {
  nn().then(t => {
    hc !== t && (hc = t, window.dispatchEvent(new Event("oz:question-catalog")));
  }).catch(() => {});
}

function Dy(t) {
  const e = new Map();
  for (const n of t) {
    if (!n.id.startsWith("semantic:")) continue;
    const s = n.id.slice(9),
      i = a => {
        e.has(a.key) || e.set(a.key, a);
      },
      o = hc?.forTopic(s),
      r = new Set([s, ...(o ? hc.trail(o).flatMap(a => [a.id, a.concept?.conceptId || ""]) : [])]);
    for (const a of r) for (const c of ur.get(a)?.values() ?? []) {
      if (a !== s && a !== c.topic && a !== c.context) continue;
      i(c);
      const l = To.get(c.manifest);
      let d = l.contexts.get(c.context)?.parent;
      for (; d;) {
        for (const u of ur.get(d)?.values() ?? []) u.context === d && u.manifest === c.manifest && i(u);
        d = l.contexts.get(d)?.parent;
      }
    }
  }
  return [...e.values()];
}

function Eg(t, e) {
  const n = To.get(t.manifest)?.contexts.get(t.context);
  if (!n) return;
  const s = n.spectra.poles.indexOf(e),
    i = s >= 0 ? "pole-" + s : e === "Mixed evidence" ? "mixed" : e === "Insufficient evidence" ? "insufficient" : "";
  if (i) return {
    identity: JSON.stringify([n.spectra.id, i]),
    label: e,
    determined: s >= 0
  };
}

function By(t, e) {
  const n = Eg(t, e?.label);
  if (!n || e.identity !== n.identity || Object.keys(e).some(s => !["identity", "label"].includes(s))) throw Error("Unavailable questionnaire result.");
  return n;
}

function zg(t, e) {
  try {
    const n = JSON.parse(localStorage.getItem("oz-v9:deep:" + e.manifest + ":" + t) || "null")?.results?.[e.context];
    if (n?.owner !== t || n?.context !== e.context || n?.package !== e.package || n?.version !== e.version || !Array.isArray(n.trace)) return;
    const s = To.get(e.manifest),
      i = n.trace.map(a => [a.question, a.revision]),
      o = n.trace.map(a => ["A", "B", "C", "D"].indexOf(a.choice)),
      r = kg(s, e.context, n.selection?.seed, i, o, t);
    return r.outcome === n.outcome ? Eg(e, r.outcome) : void 0;
  } catch {
    return;
  }
}

const vo = ["q-invite", "q-done", "q-share", "q-reveal"],
  Cu = t => t === "q-invite" || t === "q-done",
  Uy = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i,
  Iu = (t, e) => (t.games ??= {})[e] ??= {
    invites: []
  },
  Pu = t => Dy(t.interests);

function Hy(t, e, n) {
  return n.map(s => {
    const i = e.games?.[s.key],
      o = zg(t, s),
      r = i?.mine && i.peerGrant && i.peerResult ? {
        mine: i.mine.result,
        peer: i.peerResult,
        same: i.mine.result.determined && i.peerResult.determined ? i.mine.result.identity === i.peerResult.identity : null
      } : void 0;
    return {
      ...s,
      mineDone: !!o || !!i?.mine,
      peerDone: !!i?.peerDone,
      shared: !!i?.mine,
      invites: i?.invites.map(a => ({
        ...a
      })) ?? [],
      comparison: r
    };
  }).sort((s, i) => Number(s.mineDone && s.peerDone) - Number(i.mineDone && i.peerDone) || i.depth - s.depth || s.label.localeCompare(i.label) || s.key.localeCompare(i.key));
}

function Fy(t, e, n) {
  const s = t.games?.[e]?.invites.find(i => i.id === n && !i.mine);
  if (!s || s.state !== "pending") throw Error("Invitation already resolved.");
  s.state = "dismissed";
}

function Ag(t, e, n) {
  if (!t.mine || !t.peerGrant) return;
  const s = JSON.stringify([t.mine.grant, t.peerGrant]);
  if (t.reveal === s) return;
  const {
    identity: i,
    label: o
  } = t.mine.result;
  n("q-reveal", {
    key: e.key,
    grant: t.mine.grant,
    toGrant: t.peerGrant,
    result: {
      identity: i,
      label: o
    }
  }), t.reveal = s;
}

function Ky(t, e, n) {
  const s = n("q-invite", {
    key: e.key
  });
  return Iu(t, e.key).invites.push({
    id: s.id,
    mine: !0,
    state: "pending"
  }), s.id;
}

function Vy(t, e, n, s, i, o) {
  const r = zg(t, n);
  if (!r) throw Error("A compatible local completion is required.");
  const a = Iu(e, n.key),
    c = a.invites.filter(l => !l.mine && l.state === "pending" && (!s || l.id === s));
  for (const l of c) o("q-done", {
    key: n.key,
    invite: l.id
  }), l.state = "done";
  if (i && !a.mine) {
    const l = o("q-share", {
      key: n.key
    });
    a.mine = {
      grant: l.id,
      result: r
    }, Ag(a, n, o);
  }
}

function Wy(t, e, n, s) {
  const i = Iu(t, e.key),
    o = n.data,
    r = {
      "q-invite": ["key"],
      "q-share": ["key"],
      "q-done": ["key", "invite"],
      "q-reveal": ["key", "grant", "toGrant", "result"]
    }[n.kind];
  if (!r || Object.keys(o).some(a => !r.includes(a))) return !1;
  if (n.kind === "q-invite") i.invites.push({
    id: n.id,
    mine: !1,
    state: "pending"
  });else if (n.kind === "q-done") {
    const a = i.invites.find(c => c.mine && c.id === o.invite && c.state === "pending");
    if (!a) return !1;
    a.state = "done", i.peerDone = !0;
  } else if (n.kind === "q-share") {
    if (i.peerGrant && i.peerGrant !== n.id) return !1;
    i.peerGrant = n.id, i.peerDone = !0, Ag(i, e, s);
  } else {
    if (!Uy.test(o.grant) || !i.mine || i.mine.grant !== o.toGrant || !i.peerGrant || i.peerGrant !== o.grant) return !1;
    i.peerResult = By(e, o.result);
  }
  return !0;
}

function Jy(t, e) {
  const n = t.games?.[e.data.key];
  return e.kind === "q-reveal" ? !!n?.mine && n.mine.grant === e.data.grant && n.peerGrant === e.data.toGrant : e.kind === "q-share" ? n?.mine?.grant === e.id : !!n;
}

const un = "UNSENT",
  Cg = "Broker accepted · awaiting recipient",
  Da = "Received by recipient",
  Ig = "Outcome uncertain · retrying",
  _c = "Unavailable",
  Cf = "Submitting · awaiting confirmation",
  Vi = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  Ir = ["message", "hud", "poke", "ping", "pong", "reveal-request", "disclose", "confirm", "contexts", ...vo],
  _y = t => t === "message" || Cu(t),
  gc = t => ({
    interests: t.interests ?? [],
    spots: t.spots ?? []
  });

let Pr = (t, e) => gc(e.ownCard),
  fr = () => ({
    known: !1,
    aliases: []
  }),
  Pg = () => {
    throw Error("Questionnaire player unavailable.");
  };

function Gy(t) {
  Pg = t;
}

function Zy(t, e) {
  Pr = t, fr = e;
}

function Ur(t, e) {
  const n = Pr(t, e),
    s = e.peerContexts ?? gc(e.peerCard),
    i = o => n[o].filter(r => s[o].some(a => a.id === r.id));
  return {
    interests: i("interests"),
    spots: i("spots")
  };
}

function Qn(t, e, n = Date.now(), s = "") {
  return Object.entries(t.blocks ?? {}).some(([i, o]) => o.some(r => (i === e || r.aliases.includes(e) || !!s && r.aliases.includes(s)) && (r.through === void 0 || n >= r.from && n <= r.through)));
}

function io(t, e, n, s) {
  const i = Nt.get(t);
  return i ? Qn(i, e, n, s) : !1;
}

function Yy(t, e) {
  return Object.entries(Nt.get(t)?.blocks ?? {}).some(([n, s]) => n.startsWith("persona:") && s.some(i => i.through === void 0 || e >= i.from && e <= i.through));
}

function Ks(t, e, n) {
  return Qn(t, e.peerKey, n, e.remote.sign);
}

function Qo(t, e) {
  const n = t.requests[e.requestId];
  return e.active && n?.status === "accepted" && !n.recovered && n.conversationId === e.id && n.peerKey === e.peerKey && !Ks(t, n) ? n : void 0;
}

const privateIdentityCache053=new WeakMap();
function relationshipIdentity053(owner,key){
  const state=Nt.get(owner);if(!state)return key;
  let aliases=privateIdentityCache053.get(state);
  if(!aliases){
    aliases=new Map();
    for(const request of Object.values(state.requests)){
      if(request.recovered||request.status!=="accepted")continue;
      if(!request.revealedPersona053||!request.priorPeerKey053)continue;
      const old=aliases.get(request.priorPeerKey053);
      aliases.set(request.priorPeerKey053,old===undefined||old===request.revealedPersona053?request.revealedPersona053:null);
    }
    privateIdentityCache053.set(state,aliases);
  }
  return aliases.get(key)||key;
}
function canonical053(owner,key){return Ft.memory.identity(owner,key);}
function samePeer053(owner,a,b){return canonical053(owner,a)===canonical053(owner,b);}
function unreadMessageIds084(conversation) {
  if (!conversation.unseenMessages?.length) return [];
  const messages = new Set((conversation.messages ?? []).filter(message => !message.mine && !message.kind).map(message => message.id));
  return [...new Set(conversation.unseenMessages ?? [])].filter(id => messages.has(id));
}
function unreadSummary084(state, identity, eligible) {
  const peers = new Map(), conversations = [];
  let total = 0;
  for (const conversation of Object.values(state?.convs ?? {})) {
    if (!eligible(conversation)) continue;
    const count = unreadMessageIds084(conversation).length;
    if (!count) continue;
    const peer = identity(conversation.peerKey);
    peers.set(peer, (peers.get(peer) ?? 0) + count);
    conversations.push(conversation.id);
    total += count;
  }
  return {total, peers, conversations};
}
function ia(t, e) {
  const {
      games: n,
      openedIds: s,
      mutedUntil: i,
      ...o
    } = e,
    r = !!Nt.get(t)?.requests[e.requestId]?.recovered,
    a = Ur(t, e),
    c = Math.max(e.lastSeen ?? 0, fr(t, e.peerKey).seen ?? 0) || void 0,
    l = new Set(e.messages.map(m => m.id)),
    d = (Array.isArray(e.pendingIds) ? e.pendingIds : []).filter(m => l.has(m)),
    u = Nt.get(t)?.out,
    h = e.messages.map(m => {
      const g = u?.[m.id];
      return {
        ...m,
        canCancel: !!(m.mine && !m.kind && g?.event.requestId === e.requestId && !g.attempted)
      };
    });
  return structuredClone({
    ...o,peerKey:canonical053(t,e.peerKey),
    active: e.active && !r,
    admitted: e.active,
    requiresAuthorization: r,
    canSend: !!Qo(Nt.get(t), e),
    common: a,
    lastSeen: c,
    liveSeen: !!Math.max(e.lastSeen ?? 0, fr(t, e.peerKey).live ?? 0) && Date.now() - Math.max(e.lastSeen ?? 0, fr(t, e.peerKey).live ?? 0) < 9e4,
    blocked: io(t, e.peerKey),
    messages: h,
    pendingIds: d,
    unseenMessages: unreadMessageIds084(e),
    unread: d.length,
    pending: !!d.length,
    at: e.lastMessageAt ?? 0
  });
}

function yo(t, e, n) {
  if (!e.active || io(t, e.peerKey)) throw Error(ui067("conversationUnavailable"));
  const s = Pu(Ur(t, e)).find(i => i.key === n);
  if (!s) throw Error("This shared questionnaire is unavailable.");
  return s;
}

function Rg(t, e) {
  if (!e.games) return;
  const n = new Set(Pu(Ur(t, e)).map(s => s.key));
  for (const s of Object.keys(e.games)) n.has(s) || delete e.games[s];
}

function Tg(t, e, n) {
  if (e.ice?.kind !== "answer") return !0;
  const s = t.messages.find(i => i.id === e.ice.question && i.mine !== n)?.ice;
  return s?.kind === "question" && s.choices[e.ice.choice] === e.text && !t.messages.some(i => i.mine === n && i.ice?.kind === "answer" && i.ice.question === e.ice.question);
}

function Ru(t, e, n, s = !1) {
  if (n.kind === "item" && n.id.startsWith('["public",')) {
    const i = JSON.parse(n.id);
    if (!Array.isArray(i) || i.length !== 4 || !/^[a-f0-9]{64}$/.test(i[1]) || typeof i[2] != "string" || typeof i[3] != "string") throw Error("Invalid disclosed item.");
    if (s || window.OZPeers?.referenceItems(t, e.peerKey).some(o => o.id === n.id && o.label === n.label)) return;
  }
  Ay({
    ...e,
    common: Ur(t, e)
  }, n);
}

const Nt = new Map(),
  qg = new BroadcastChannel("oz-private-commits-1");

let Gn,
  Wi = () => {
    throw Error("The visiting card provider is unavailable.");
  };

function Qy(t) {
  Wi = t;
}

function Qi(t) {
  wi(t);
  const e = Gn?.owners.find(n => n.id === t);
  if (!e) throw Error("The owning Persona is unavailable.");
  return e;
}

const $g = () => ({
    v: 1,
    seq: 0,
    requests: {},
    convs: {},
    seen: {},
    out: {}
  }),
  Wn = (t, e) => t?.sign === e?.sign && t?.box === e?.box && t?.server === e?.server,
  Mi = (t, e) => Math.max(t ?? 0, Math.min(e, Date.now())),
  oa = t => {
    const {
      local: e,
      remote: n,
      ...s
    } = t;
    return structuredClone(s);
  };

function Og(t, e = !1) {
  window.dispatchEvent(new CustomEvent("oz:private-change", {
    detail: t
  })), e && window.dispatchEvent(new CustomEvent("oz:private-notice", {
    detail: t
  }));
}

async function Tu(t, e) {
  const n = await js(t);
  if (n && n.v !== 1) throw Error("Private memory needs a compatible client.");
  const s = n ?? $g();
  for (const i of ["requests", "convs", "seen", "out"]) {
    if (!s[i] || typeof s[i] != "object" || Array.isArray(s[i])) throw Error("Private record collection needs recovery.");
    for (const [o, r] of Object.entries(s[i])) {
      let a = !0;
      if (i === "requests" && (a = r?.id === o && typeof r.peerKey == "string" && Sr(r.local) && Sr(r.remote) && (r.status !== "pending" || !!r.card)), i === "out" && (a = r?.event?.id === o && Rh(r.event) && !!s.requests[r.event.requestId]), i === "seen" && (a = typeof r == "string"), i === "convs" && (a = r?.id === o && !!s.requests[r.requestId] && !!r.ownCard && !!r.peerCard && !!r.ownHud && !!r.peerHud && Array.isArray(r.messages) && Array.isArray(r.signals) && Array.isArray(r.openedIds)), !a) {
        qt("private " + i), e?.push(c => {
          c[i][o] = r;
        }), delete s[i][o];
        continue;
      }
      if (i === "convs") for (const c of ["messages", "signals"]) {
        const l = r[c].filter(d => !d || typeof d.id != "string" || !Number.isFinite(d.at) || c === "messages" && (typeof d.text != "string" || d.topic !== void 0 && !vg(d.text, d.topic) || d.spot !== void 0 && (() => {try {dc({text:d.text,spot:d.spot});return false;}catch{return true;}})()));
        l.length && (qt("private " + c), r[c] = r[c].filter(d => !l.includes(d)), e?.push(d => {
          const u = d.convs[o];
          u && u[c].push(...l);
        }));
      }
    }
  }
  if (!s.version11) {
    for (const i of Object.values(s.convs)) i.pendingIds = i.unread ? i.messages.filter(o => !o.mine && !i.openedIds.includes(o.id)).slice(-i.unread).map(o => o.id) : [], i.lastMessageAt = i.messages.reduce((o, r) => Math.max(o, r.at), 0), delete i.hudEvidence;
    for (const i of Object.values(s.out)) i.attempted = !["Queued locally", un].includes(i.delivery), i.attempted || (i.delivery = un, Vs(s, i.event, un));
    s.version11 = !0;
  }
  for (const i of Object.values(s.convs)) if (!Array.isArray(i.unseenMessages)) {
    const o = new Set(i.pendingIds ?? []),
      r = new Set(i.openedIds);
    i.unseenMessages = i.messages.filter(a => !a.mine && !a.kind && o.has(a.id) && !r.has(a.id)).map(a => a.id);
  }
  return s;
}

async function Ot(t, e, n = !1, signal) {
  return Qi(t.owner), navigator.locks.request("oz-private-txn/" + t.owner, signal?{signal}:{}, async () => {
    wi(t.owner);
    const s = [],
      i = await Tu(t.owner, s),
      o = Object.keys(i.out),
      r = await e(i),
      a = Date.now();
    for (const l of o) i.out[l] || ((i.retired ??= {})[l] = a);
    t.requestId && i.requests[t.requestId] && (i.requests[t.requestId].changedAt = a), t.conversationId && i.convs[t.conversationId] && (i.convs[t.conversationId].changedAt = a);
    const c = s.length ? structuredClone(i) : i;
    signal?.throwIfAborted();
    return s.forEach(l => l(c)), wi(t.owner), await Th(t.owner, c), Nt.set(t.owner, i), qg.postMessage(t), n || Og(t), r;
  });
}

qg.onmessage = async ({
  data: t
}) => {
  Gn?.owners.some(e => e.id === t?.owner) && (await navigator.locks.request("oz-private-txn/" + t.owner, async () => Nt.set(t.owner, await Tu(t.owner))), t.kind !== "draft" && (Og(t), Yt()));
};

function wn(t, e, n, s, i = crypto.randomUUID()) {
  if (e.recovered) throw Error("This action requires the original device or a new accepted Introduction.");
  const o = {
    id: i,
    requestId: e.id,
    kind: n,
    at: Date.now(),
    seq: ++t.seq,
    from: e.local,
    to: e.remote,
    data: s
  };
  return t.out[i] = {
    event: o,
    delivery: un
  }, o;
}

function Mg(t, e, n, s) {
  const i = e.card,
    o = e.direction === "sent" ? i : n,
    r = e.direction === "sent" ? n : i,
    a = e.prev ?? e.id,
    c = t.convs[a];
  if (c?.active && c.requestId !== e.id) throw Error("Conversation already admitted.");
  e.status = "accepted", e.responseCard = n, e.conversationId = a;
  const l = r.presentation === "persona" ? r.name : "Anonymous",
    d = {
      id: a,
      peerKey: e.peerKey,
      peerName: l,
      requestId: e.id,
      active: !0,
      ownCard: o,
      peerCard: r,
      lastMessageAt: c?.lastMessageAt ?? 0,
      pendingIds: [],
      unseenMessages: c ? unreadMessageIds084(c) : [],
      ownHud: go(o),
      peerHud: go(r),
      ownHudRevision: 0,
      peerHudRevision: 0,
      peerHudAt: e.direction === "received" ? e.at : s,
      hudDelivery: "",
      removedIds: c?.removedIds,
      clearedBefore: c?.clearedBefore,
      messages: c?.messages ?? [],
      signals: [],
      draft: c?.draft ?? {},
      mutedUntil: c?.mutedUntil ?? 0,
      unread: c?.unread ?? 0,
      openedIds: c?.openedIds ?? [],
      at: s,
      lastSeen: Math.max(c?.lastSeen ?? 0, e.lastSeen ?? 0) || void 0
    };
  return t.convs[a] = d, d;
}

function Lg(t, e, n) {
  e.active = !1, e.removal = n;
  for (const [s, i] of Object.entries(t.out)) {
    if (i.event.requestId !== e.requestId || !Ir.includes(i.event.kind)) continue;
    const o = e.messages.find(r => r.id === s);
    o && (o.delivery = "Admission ended · receipt unavailable"), delete t.out[s];
  }
}

function Id(t, e, n) {
  t.signals.some(s => s.id === e.id) || t.signals.push({
    id: e.id,
    kind: e.kind,
    mine: n,
    at: Math.min(e.at, Date.now()),
    ...(e.kind === "pong" ? {
      pingId: e.data.pingId
    } : {})
  });
}

function Vs(t, e, n) {
  const s = t.requests[e.requestId];
  if (!s) return;
  const i = s.conversationId ? t.convs[s.conversationId] : void 0;
  if (["intro", "accept", "decline", "cancel", "canceled"].includes(e.kind) && !(e.kind === "intro" && (s.cancelRequested || s.status !== "pending")) && (s.delivery = n), !(!i || i.requestId !== s.id)) {
    if (_y(e.kind)) {
      const o = i.messages.find(r => r.id === e.id);
      o && (o.delivery = n, o.changedAt = Date.now()), n === Da && e.kind === "message" && o?.answersIds && (i.pendingIds = (i.pendingIds ?? []).filter(r => !o.answersIds.includes(r)), i.unread = i.pendingIds.length);
    }
    if (n === _c && vo.includes(e.kind)) {
      const o = i.games?.[e.data.key],
        r = o?.invites.find(a => a.id === e.id);
      r && (r.state = "unavailable"), e.kind === "q-share" && o?.mine?.grant === e.id && (delete o.mine, delete o.reveal, delete o.peerResult), e.kind === "q-reveal" && o && delete o.reveal;
    }
    e.kind === "confirm" && n === Da && (i.pendingIds = (i.pendingIds ?? []).filter(o => o !== e.data.message), i.unread = i.pendingIds.length), e.kind === "hud" && e.seq === i.ownHudRevision && (i.hudDelivery = n), e.kind === "remove" && (i.removal = n), e.kind === "disclose" && i.lastDisclosureId === e.id && (i.presentationDelivery = n),
      e.kind==="reveal-request"&&i.revealSent053===e.id&&n===_c&&(i.revealSent053=undefined),
      e.kind==="disclose"&&i.lastDisclosureId===e.id&&e.data?.request&&n===_c&&(i.ownPresentation=undefined,i.revealReceived053=e.data.request),
 i.lastIceId === e.id && (i.iceDelivery = n), ["poke", "ping", "pong"].includes(e.kind) && n === Da && Id(i, e, !0);
  }
}

const mc = t => ["hud", "poke", "ping", "pong", "probe"].includes(t),
  Pd = "In relay custody · awaiting recipient",
  Ws = new Map(),
  ii = new Set();

let Al = !1;

function Yt() {
  Al || (Al = !0, queueMicrotask(() => {
    Al = !1, Ng();
  }));
}

let privateOutboxTimer052;

async function Ng() {
  clearTimeout(privateOutboxTimer052);
  const now = Date.now(), pending = new Set();
  let next = Infinity;
  for (const [owner, state] of Nt) {
    if (_o.has(owner) || !Gn?.owners.some(row => row.id === owner)) continue;
    const blocked = new Set();
    const rows = Object.values(state.out).sort((a, b) => a.event.seq - b.event.seq);
    for (const {event, held, custodyUntil} of rows) {
      pending.add(event.id);
      if (held || state.requests[event.requestId]?.recovered) continue;
      if (mc(event.kind)) {
        const expires = event.at + 30000;
        if (now >= expires) {
          if (!ii.has(event.id)) {
            ii.add(event.id);
            Ot({owner, kind:'expire'}, value => {
              if (value.out[event.id]) { Vs(value,event,'Expired'); delete value.out[event.id]; }
            }).catch(() => {}).finally(() => { ii.delete(event.id); });
            next = Math.min(next, now + 1500);
          }
          continue;
        }
        next = Math.min(next, expires);
      }
      // A synchronized PUT already transferred retry ownership to recipient
      // consolidation. Later messages in this conversation can still progress.
      if (custodyUntil > now) { next = Math.min(next, custodyUntil); continue; }
      if (event.kind === 'intro' && state.requests[event.requestId]?.prev && rows.some(row => row.event.kind === 'remove' && state.requests[row.event.requestId]?.conversationId === state.requests[event.requestId].prev)) continue;
      const chain = event.requestId + (event.kind === 'cancel' ? '/cancel' : '');
      if (blocked.has(chain)) continue;
      // Preserve the first live attempt's ordering. An ephemeral event already
      // awaiting its own receipt/expiry cannot hold durable work for 30s.
      const transientWaiting=mc(event.kind) && !ii.has(event.id) && (state.out[event.id].attempted || Ws.has(event.id));
      if(!transientWaiting)blocked.add(chain);
      if (!kt.online(event.to.server) || ii.has(event.id) || ii.size >= 48) continue;
      const retry = Math.max(Ws.get(event.id) ?? 0,state.out[event.id].retryAfter052 ?? 0);
      if (retry > now) { next = Math.min(next, retry); continue; }
      ii.add(event.id);
      Ws.set(event.id, now + 30000);
      navigator.locks.request('oz-private-send-052/'+owner+'/'+event.id,{ifAvailable:true},lock=>lock && eb(owner,event))
        .catch(() => {}).finally(() => { ii.delete(event.id); Yt(); });
    }
  }
  for (const id of Ws.keys()) if (!pending.has(id)) Ws.delete(id);
  if (Number.isFinite(next)) privateOutboxTimer052 = setTimeout(Yt, Math.min(2147000000, Math.max(1, next - Date.now())));
}

async function If(t, e, n, s) {
  const i = r => s !== void 0 ? r.delivery !== Pd || r.custodyUntil !== s : r.delivery !== n && r.delivery !== Pd && (r.delivery !== Cg || n !== Ig),
    o = Nt.get(t)?.out[e.id];
  !o || !i(o) || (await Ot({
    owner: t,
    kind: "delivery",
    requestId: e.requestId
  }, r => {
    const a = r.out[e.id];
    !a || !i(a) || (s !== void 0 && (a.custodyUntil = s), a.delivery = n, Vs(r, e, n));
  }));
}

const Rr = new Map(), reachabilityBackoff052=new Map();

function heardWhileProbing052(owner,peerKey,acknowledgedID) {
  if(!Rr.size)return;
  const state=Nt.get(owner);
  for(const [id,pending] of Rr){
    if(id===acknowledgedID||pending.owner!==owner||vo.includes(pending.e.kind))continue;
    const request=state?.requests[pending.e.requestId],chat=request?.conversationId&&state.convs[request.conversationId];
    if(chat?.active&&chat.requestId===request.id&&request.peerKey===peerKey&&!request.recovered&&!Ks(state,request))
      pending.resolve(true);
  }
}

async function Xy(t, e, signal) {
  const ownerState = Nt.get(t), request = ownerState?.requests[e.requestId];
  const conversation = request?.conversationId && ownerState.convs[request.conversationId];
  if (!request || request.recovered || !conversation?.active || conversation.requestId !== request.id || Ks(ownerState, request) || !Wn(request.local, e.from) || !Wn(request.remote, e.to) || !kt.hasEndpoint(t, request.local)) throw Error('Private reachability authorization changed.');
  const state = window.OZPeers?.presence(t, request.peerKey);
  // Operation-specific authorization probes remain distinct. Plain reachability
  // is shared only inside the same authorized Persona and private endpoint pair.
  // Icebreaker PING/PONG, POKE and HUD still proceed as their original events;
  // this preflight only avoids a separate network probe when LAST HEARD is fresh.
  if(!vo.includes(e.kind)){
    const key=JSON.stringify([t,e.requestId,e.from.sign,e.to.sign]);
    if(state?.heardAt&&Date.now()-state.heardAt<policy052.peerSilenceMs){
      reachabilityBackoff052.delete(key);return true;
    }
    if((reachabilityBackoff052.get(key)??0)>Date.now())throw Error("Awaiting fresh peer activity");
    return reachabilityController052.run(key,async abort=>{
      try{return await XyProbe052(t,e,abort);}
      catch(error){
        if(!abort.aborted){
          if(reachabilityBackoff052.size>=128)reachabilityBackoff052.delete(reachabilityBackoff052.keys().next().value);
          reachabilityBackoff052.set(key,Date.now()+policy052.peerRetryMs);
        }
        throw error;
      }
    },{signal});
  }
  return XyProbe052(t,e);
}

async function XyProbe052(t, e, signal) {
  const n = crypto.randomUUID();
  let s = 0, cancel;
  try {
    signal?.throwIfAborted();
    const i = new Promise((a, c) => {
        cancel=()=>c(Error("Reachability demand ended"));
        signal?.addEventListener("abort",cancel,{once:true});
        Rr.set(n, {
          owner: t,
          e,
          resolve: a
        }), s = window.setTimeout(() => c(Error("No recipient response")), 4500);
      }),
      o = vo.includes(e.kind) ? {
        operation: e.kind,
        key: e.data.key,
        ...(e.kind === "q-reveal" ? {
          grant: e.data.grant,
          toGrant: e.data.toGrant
        } : {})
      } : {},
      [, r] = await Promise.all([kt.send(t, {
        ...e,
        id: n,
        kind: "probe",
        at: Date.now(),
        data: o
      },signal), i]);
    return r;
  } finally {
    clearTimeout(s);if(cancel)signal?.removeEventListener("abort",cancel);Rr.delete(n);
  }
}

async function eb(t, e) {
  if (!kt.online(e.to.server)) return;
  const n = Ir.includes(e.kind);
  let s = !0;
  if (n && mc(e.kind)) try {
    s = await Xy(t, e);
  } catch {
    Date.now() - e.at > 3e4 && (await Ot({
      owner: t,
      kind: "delivery"
    }, r => {
      r.out[e.id] && (Vs(r, e, "Expired"), delete r.out[e.id]);
    }));
    return;
  }
  if (!(await Ot({
    owner: t,
    kind: "delivery",
    requestId: e.requestId
  }, r => {
    const a = r.out[e.id];
    if (!a || a.held || a.custodyUntil > Date.now() || a.retryAfter052 > Date.now() || r.requests[e.requestId]?.recovered) return !1;
    const c = r.requests[e.requestId],
      l = c?.conversationId ? r.convs[c.conversationId] : void 0;
    if (n) {
      let d = !!l?.active && l.requestId === c.id && !Ks(r, c);
      if (d && l) try {
        !s && !["message", "hud", "disclose", "poke", "ping", "pong"].includes(e.kind) && (d = !1), vo.includes(e.kind) && (yo(t, l, e.data.key), d = d && Jy(l, e)), e.kind === "message" && e.data.reply && !a.attempted && Ru(t, l, e.data.reply), e.kind === "contexts" && JSON.stringify(e.data) !== JSON.stringify(Pr(t, l)) && (d = !1);
      } catch {
        d = !1;
      }
      if (!d) return Vs(r, e, _c), delete r.out[e.id], !1;
    }
    a.retryAfter052=Date.now()+30000;
    return a.attempted || (a.attempted = !0, a.delivery = Cf, Vs(r, e, Cf)), !0;
  }))) {
    Yt();
    return;
  }
  let o = !1;
  try {
    await kt.send(t, e), o = !0;
  } catch {}
  if (await If(t, e, o ? Cg : Ig), !mc(e.kind)) {
    o && (await new Promise(a => setTimeout(a, 850)));
    const r = Nt.get(t)?.out[e.id];
    if (!r || (r.custodyUntil ?? 0) > Date.now()) return;
    try {
      const a = await kt.deposit(t, e);
      await If(t, e, Pd, a), Yt();
    } catch {}
  }
}

function Pf(t, e, n) {
  return e && Wn(e.local, n.to) && Wn(e.remote, n.from);
}

function jg(t) {
  if (!t.origin) return {};
  const {
    key: e,
    token: n,
    revision: s
  } = t.origin;
  return {
    origin: {
      key: e,
      token: n,
      revision: s
    }
  };
}

function Cl(t, e, n, s = {}) {
  return Object.values(t.out).find(o => o.event.requestId === e.id && o.event.kind === n)?.event ?? wn(t, e, n, s);
}

async function tb(t, e, n = !1) {
  if (Nt.get(t)?.requests[e.requestId]?.recovered || e.at > Date.now() + 5e3 || !Vi.test(e.id) || !Vi.test(e.requestId) || !Gn?.owners.some(d => d.id === t)) return;
  const s = {
    owner: t,
    kind: e.kind,
    requestId: e.requestId
  };
  if (e.kind === "probe") {
    const d = Nt.get(t),
      u = d?.requests[e.requestId],
      h = u?.conversationId && d?.convs[u.conversationId];
    if (!d || !u || !Pf(d, u, e) || !h || !h.active || h.requestId !== u.id || Ks(d, u, e.at)) return;
    !n && window.OZPeers?.notePrivate(t, e);
    let m = !0;
    if (vo.includes(e.data?.operation)) try {
      if (yo(t, h, e.data.key), e.data.operation === "q-reveal") {
        const g = h.games?.[e.data.key];
        m = !!g?.mine && g.mine.grant === e.data.toGrant && g.peerGrant === e.data.grant;
      }
    } catch {
      m = !1;
    }
    await kt.send(t, {
      id: crypto.randomUUID(),
      kind: "ack",
      requestId: u.id,
      seq: 0,
      at: Date.now(),
      from: e.to,
      to: e.from,
      data: {
        eventId: e.id,
        result: m ? "received" : "unavailable"
      }
    }).catch(() => {});
    return;
  }
  if (e.kind === "ack") {
    const d = e.data?.eventId;
    if (!Vi.test(d) || !["received", "unavailable"].includes(e.data?.result)) return;
    const u = Rr.get(d);
    if (u && u.owner === t && u.e.requestId === e.requestId && Wn(u.e.from, e.to) && Wn(u.e.to, e.from)) {
      !n && window.OZPeers?.notePrivate(t, e);
      u.resolve(e.data.result === "received");
      return;
    }
    return Nt.get(t)?.out[d] && (await Ot(s, m => {
      const g = m.out[d];
      if (!g || g.event.requestId !== e.requestId || !Wn(g.event.from, e.to) || !Wn(g.event.to, e.from)) return;
      !n && window.OZPeers?.notePrivate(t, e);
      const f = m.requests[e.requestId],
        b = e.data.result === "received";
      f && Ks(m, f, e.at) && Ir.includes(g.event.kind) || (Vs(m, g.event, b ? Da : _c), !b && g.event.kind === "intro" && f?.status === "pending" && (f.status = "unavailable"), delete m.out[d], Ws.delete(d), s.conversationId = f?.conversationId);
    }), Yt()), !0;
  }
  let i = !1;
  const o = [e.from.sign, e.to.sign, e.requestId, e.id].join("/"),
    r = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify([e.kind, e.seq, e.at, e.data])))), d => d.toString(16).padStart(2, "0")).join(""),
    a = Nt.get(t)?.seen[o];
  let c = a === void 0 ? void 0 : a === r;
  if (a === void 0 && (c = await Ot(s, async d => {
    if (d.seen[o] !== void 0) return d.seen[o] === r;
    if (d.deletedRequests?.[e.requestId]) return !1;
    let u = d.requests[e.requestId];
    if (u && !Pf(d, u, e)) return;
    const m = await (async () => {
      if (!u && e.kind === "accept" && Vi.test(e.data?.externalInvite)) {
        const g = d.externalOffers?.[e.data.externalInvite];
        if (!g || g.expires * 1e3 <= Date.now() || !Wn(g.route, e.to) || e.data.conversationId !== e.requestId) return !1;
        const f = "private:" + e.from.sign;
        if (Qn(d, f, e.at, e.from.sign) || Object.values(d.convs).some(b => b.active && b.peerKey === f)) return !1;
        u = {
          id: e.requestId,
          peerKey: f,
          peerName: Ln(e.data.card).name ?? "Anonymous",
          direction: "sent",
          status: "pending",
          delivery: "External Introduction",
          at: e.at,
          card: g.card,
          local: g.route,
          remote: e.from,
          externalInvite: e.data.externalInvite
        }, d.requests[u.id] = u;
      }
      if (u && Ks(d, u, e.at) || Qn(d, "private:" + e.from.sign, e.at, e.from.sign)) return d.seen[o] = "blocked", !1;
      if (u && u.remoteSeq !== void 0 && e.seq <= u.remoteSeq && mc(e.kind)) return !1;
      if (e.kind === "intro" && !u) {
        if (!kt.isOriginCurrent(t, e.to, e.data?.origin)) return;
        const g = Ln(e.data.card),
          f = g.presentation === "persona" ? await kt.verifyPresentation(e.from, e.data.proof) : void 0,
          b = Vi.test(e.data.previous) ? d.convs[e.data.previous] : void 0,
          k = b && !b.active && Wn(d.requests[b.requestId]?.remote, e.from) ? b : void 0,
          w = k?.peerKey ?? f ?? "private:" + e.from.sign;
        if (Qn(d, w, e.at, e.from.sign)) return d.seen[o] = "blocked", !1;
        u = {
          id: e.requestId,
          peerKey: w,
          peerName: g.name ?? "Anonymous",
          direction: "received",
          status: "pending",
          delivery: "Received",
          at: Math.min(e.at, Date.now()),
          lastSeen: n ? void 0 : Math.min(e.at, Date.now()),
          card: g,
          offerId: e.id,
          local: e.to,
          remote: e.from,
          prev: k?.id,
          origin: {
            key: e.data.origin.key,
            revision: e.data.origin.revision,
            token: e.data.origin.token
          }
        }, d.requests[u.id] = u;
        const I = Object.values(d.convs).some(v => v.active && v.peerKey === w),
          $ = Object.values(d.requests).find(v => v.id !== u.id && v.peerKey === w && v.status === "pending");
        I || $ && $.id < u.id ? (u.status = "declined", Cl(d, u, "decline")) : ($ && $.direction === "sent" && !$.cancelRequested && ($.cancelRequested = !0, wn(d, $, "cancel", jg($))), i = !0);
      } else if (e.kind === "cancel") {
        if (!u) {
          if (!kt.isOriginCurrent(t, e.to, e.data?.origin)) return;
          u = {
            id: e.requestId,
            local: e.to,
            remote: e.from,
            peerKey: "private:" + e.from.sign,
            peerName: "Anonymous",
            direction: "received",
            status: "canceled",
            delivery: un,
            at: Math.min(e.at, Date.now())
          }, d.requests[u.id] = u;
        }
        if (u.direction !== "received") return !1;
        u.status === "pending" && (u.status = "canceled"), u.status === "canceled" && Cl(d, u, "canceled");
      } else if (u) {
        if (e.kind === "intro") {
          if (u.direction !== "received" || u.offerId && e.id !== u.offerId) return !1;
          u.status === "canceled" && Cl(d, u, "canceled");
        } else if (["accept", "decline", "canceled"].includes(e.kind)) {
          if (u.direction !== "sent" || u.status !== "pending") return !1;
          if (e.kind === "accept") {
            const g = Ln(e.data?.card);
            if (e.data.conversationId !== (u.prev ?? u.id)) return !1;
            n || (u.lastSeen = Mi(u.lastSeen, e.at)), Mg(d, u, g, Math.min(e.at, Date.now()));
          } else u.status = e.kind === "decline" ? "declined" : "canceled", n || (u.lastSeen = Mi(u.lastSeen, e.at));
          u.delivery = "Confirmed";
          for (const [g, f] of Object.entries(d.out)) f.event.requestId === u.id && ["intro", "cancel"].includes(f.event.kind) && delete d.out[g];
        } else {
          const g = u.conversationId ? d.convs[u.conversationId] : void 0;
          if (n && u.status === "pending") return;
          if (!g || g.requestId !== u.id || u.status !== "accepted") return !1;
          if (s.conversationId = g.id, e.kind === "remove") Lg(d, g, "Removed");else {
            if (!g.active || !Ir.includes(e.kind)) return !1;
            if (e.kind === "message") {
              const f = dc(e.data),
                b = f.ice?.kind === "answer" ? f.ice.question : f.reply?.kind === "message" ? f.reply.id : void 0;
              if (n && b && !g.messages.some(w => w.id === b) && !g.removedIds?.[b] && !g.clearedBefore) return;
              if (!Tg(g, f, !1)) return !1;
              f.reply?.side && (f.reply.side = f.reply.side === "mine" ? "peer" : "mine");
              let k = !1;
              if (f.reply) {
                const w = f.reply;
                try {
                  Ru(t, g, w, !0);
                } catch {
                  delete f.reply, k = !0;
                }
              }
              (g.unseenMessages ??= []).push(e.id), g.messages.push({
                ...f,
                id: e.id,
                at: Math.min(e.at, Date.now()),
                mine: !1,
                delivery: "Received",
                senderName: g.peerName,
                ...(k ? {
                  replyUnavailable: k
                } : {})
              }), (g.pendingIds ??= []).push(e.id), g.unread = g.pendingIds.length, g.lastMessageAt = Mi(g.lastMessageAt, e.at), i = !0;
            } else if (e.kind === "confirm") {
              const f = g.messages.find(b => b.mine && b.id === e.data?.message && (!b.request || b.request === u.id));
              if (!f) return n && !g.removedIds?.[e.data.message] && !g.clearedBefore ? void 0 : !1;
              f.acknowledged = !0, f.changedAt = Date.now();
            } else if (e.kind === "contexts") {
              const f = e.data,
                b = k => Array.isArray(k) && k.length <= 1e3 && new Set(k.map(w => w?.id)).size === k.length && k.every(w => typeof w?.id == "string" && w.id.length <= 512 && typeof w.label == "string" && w.label.length <= 512 && Object.keys(w).every(I => I === "id" || I === "label"));
              if (!b(f?.interests) || !b(f?.spots)) return !1;
              g.peerContexts = {
                interests: f.interests,
                spots: f.spots
              }, Rg(t, g);
            } else if (vo.includes(e.kind)) {
              await Au();
              let f;
              try {
                f = yo(t, g, e.data?.key);
              } catch {
                return n ? void 0 : !1;
              }
              if (!Wy(g, f, e, (b, k) => wn(d, u, b, k))) return !1;
              Cu(e.kind) && (g.messages.push({
                id: e.id,
                request: u.id,
                kind: e.kind,
                question: f.key,
                text: f.label,
                at: e.at,
                mine: !1,
                delivery: "Received"
              }), (g.pendingIds ??= []).push(e.id), g.unread = g.pendingIds.length, g.lastMessageAt = Mi(g.lastMessageAt, e.at), i = !0);
            } else if(e.kind==="reveal-request"){
              if(!bn(e.data,[])||Object.keys(e.data).length||g.ownCard.presentation!=="anonymous"||g.ownPresentation?.name)return false;
              if(g.revealReceived053&&g.revealReceived053!==e.id)return false;
              g.revealReceived053=e.id;
            } else if (e.kind === "disclose") {
              const f = e.data?.name;
              if(!Dg(f))return false;
              if(e.data.request||e.data.proof){
                if(g.revealSent053!==e.data.request||!Vi.test(e.data.request))return false;
                const proven=await kt.verifyPresentation(e.from,e.data.proof);
                if(!proven||Qn(d,proven,e.at,e.from.sign))return false;
                u.priorPeerKey053=u.peerKey;u.revealedPersona053=proven;
                g.peerKey=u.peerKey=proven;u.peerName=f;
                g.revealSent053=undefined;
                privateIdentityCache053.delete(d);
              }
              g.peerPresentation = {
                name: f
              }, g.peerName = f;
            } else if (e.kind === "hud") {
              const f = mg(e.data);
              e.seq > g.peerHudRevision && (g.peerHud = f, g.peerHudRevision = e.seq, g.peerHudAt = Math.min(e.at, Date.now()));
            } else {
              if (e.kind === "pong" && !g.signals.some(f => f.kind === "ping" && f.mine && f.id === e.data?.pingId)) {
                const f = d.out[e.data?.pingId]?.event;
                if (!f || f.kind !== "ping" || f.requestId !== u.id) return !1;
                Id(g, f, !0);
              }
              if (e.kind === "pong" && !Ed(g, Date.now()).outgoingPingIds.includes(e.data?.pingId)) return !1;
              Id(g, e, !1), i = e.kind === "poke" && Date.now() - e.at < 864e5;
            }
          }
          n || (g.lastSeen = Mi(g.lastSeen, e.at));
        }
      } else return;
      return u && (u.remoteSeq = Math.max(u.remoteSeq ?? 0, e.seq), n || (u.lastSeen = Mi(u.lastSeen, e.at)), s.conversationId = u.conversationId), !0;
    })();
    return m !== void 0 && (d.seen[o] = m ? r : "rejected"), m;
  }).catch(() => {})), c === void 0) return;
  c && !n && window.OZPeers?.notePrivate(t, e);
  i && window.dispatchEvent(new CustomEvent("oz:private-notice", {
    detail: s
  }));
  const l = {
    id: crypto.randomUUID(),
    requestId: e.requestId,
    from: e.to,
    to: e.from,
    kind: "ack",
    seq: 0,
    at: Date.now(),
    data: {
      eventId: e.id,
      result: c ? "received" : "unavailable"
    }
  };
  return n ? (l.at = e.at, await kt.deposit(t, l)) : kt.send(t, l).catch(() => {}), Yt(), !0;
}

const Dg = t => typeof t == "string" && !!t.trim() && t.length <= 256 && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(t);

function ra(t, e) {
  const n = window.OZPeers?.resolveTarget(t, e.peerKey, e.origin);
  if (!n || !Wn(n.route, e.route) || n.origin?.token !== e.origin.token || n.origin?.revision !== e.origin.revision) throw Error("This peer or the reviewed context is no longer available.");
  return n;
}

function sn(t) {
  return Qi(t), Nt.get(t) ?? $g();
}

const mt = {
  consolidateFor: t => kt.consolidateFor(t),
  pending(t, e) {
    return Object.values(sn(t).requests).filter(n => n.status === "pending" && n.direction === e).sort((n, s) => s.at - n.at || n.id.localeCompare(s.id)).map(oa);
  },
  request(t, e) {
    const n = sn(t).requests[e];
    return n ? oa(n) : null;
  },
  hasUnreadContactMessage(t) {
    return this.unreadConversations(t).length > 0;
  },
  unreadSummary(t) {
    const state = Nt.get(t);
    return unreadSummary084(state, key => canonical053(t, key), conversation => !!Qo(state, conversation));
  },
  unreadConversations(t) {
    return this.unreadSummary(t).conversations;
  },
  unreadForPeer(t, key) {
    if (!t || !key || !Nt.has(t)) return 0;
    const state = Nt.get(t), peer = canonical053(t, key);
    return Object.values(state.convs).reduce((total, conversation) => total + (conversation.unseenMessages?.length && Qo(state, conversation) && canonical053(t, conversation.peerKey) === peer ? unreadMessageIds084(conversation).length : 0), 0);
  },
  async viewedMessages(t, e, n, s) {
    const i = new Set(s);
    i.size && (await Ot({
      owner: t,
      kind: "viewed",
      conversationId: e
    }, o => {
      const r = o.convs[e];
      r?.requestId === n && Qo(o, r) && (r.unseenMessages = unreadMessageIds084(r).filter(a => !i.has(a)));
    }));
  },
  conversations(t) {
    return Object.values(sn(t).convs).map(e => ia(t, e)).sort((e, n) => n.at - e.at || e.id.localeCompare(n.id));
  },
  contactAddress(t, e) {
    const n = sn(t),
      s = Object.values(n.convs).find(i => samePeer053(t,i.peerKey,e) && Qo(n, i));
    return s && {
      id: s.id,
      requestId: s.requestId
    };
  },
  conversation(t, e) {
    const n = sn(t).convs[e];
    return n ? ia(t, n) : null;
  },
  relationship(t, e) {
    const n = sn(t),
      s = Object.values(n.requests).filter(r => samePeer053(t,r.peerKey,e)).sort((r, a) => a.at - r.at),
      i = Object.values(n.convs).filter(r => samePeer053(t,r.peerKey,e)).sort((r, a) => a.at - r.at),
      o = s.find(r => r.status === "pending" && !r.recovered);
    return structuredClone({
      contact: i.some(r => r.active && !n.requests[r.requestId]?.recovered) ? ia(t, i.find(r => r.active && !n.requests[r.requestId]?.recovered)) : null,
      history: i[0] ? ia(t, i[0]) : null,
      pending: o ? oa(o) : null,
      cards: s.filter(r => r.status === "accepted").map(oa),
      lastSeen: Math.max(0, ...s.map(r => r.lastSeen ?? 0), ...i.map(r => r.lastSeen ?? 0)) || null
    });
  },
  async copyExternal(t, e) {
    const n = sn(t).requests[e];
    if (Gn.owner?.id !== t || !n || n.direction !== "sent" || n.recovered || n.cancelRequested || !n.card || !["pending", "accepted"].includes(n.status)) throw Error("This sent Introduction is unavailable.");
    const s = zu(n.card);
    await Wi(t, s);
    const i = crypto.randomUUID(),
      o = n.local.server,
      r = await kt.pair(t, "external/" + i, o),
      a = s.presentation === "persona" ? await kt.presentationProof(t, r, n.origin) : void 0;
    return Ty({
      relay: o,
      invite: i,
      route: r,
      disclosure: s,
      proof: a,
      sign: c => kt.signExternal(t, r, c),
      admission: prepareAdmission052,
      remember: c => Ot({
        owner: t,
        kind: "external"
      }, async l => {
        if (Gn.owner?.id !== t || !l.requests[e]?.card || l.requests[e].cancelRequested || !["pending", "accepted"].includes(l.requests[e].status)) throw Error("Introduction changed.");
        await Wi(t, s);
        const d = l.externalOffers ??= {};
        for (const [u, h] of Object.entries(d)) h.expires * 1e3 <= Date.now() && delete d[u];
        d[i] = {
          route: r,
          card: s,
          expires: c
        };
      })
    });
  },
  async openExternal(t, e) {
    if (Gn.owner?.id !== t || !Vi.test(e.invite) || !Sr(e.route) || e.expires * 1e3 <= Date.now()) throw Error("Introduction unavailable.");
    const n = await kt.pair(t, "receive/" + e.invite, e.route.server),
      s = e.card.presentation === "persona" && (await kt.verifyPresentation(e.route, e.proof)) || "private:" + e.route.sign;
    return Ot({
      owner: t,
      kind: "external"
    }, i => {
      if (Qn(i, s, Date.now(), e.route.sign)) throw Error("Introduction unavailable.");
      const o = Object.values(i.requests).find(a => a.externalInvite === e.invite && a.direction === "received" && Wn(a.remote, e.route));
      if (o) return o.id;
      if (Object.values(i.convs).some(a => a.active && a.peerKey === s)) throw Error("This contact already exists.");
      const r = crypto.randomUUID();
      return i.requests[r] = {
        id: r,
        externalInvite: e.invite,
        direction: "received",
        status: "pending",
        at: Date.now(),
        delivery: "External link",
        card: Ln(e.card),
        peerName: e.card.name ?? "Anonymous",
        peerKey: s,
        local: n,
        remote: e.route
      }, r;
    });
  },
  async previewCard(t, e, n) {
    Qi(t);
    const s = Ln(e);
    return await Wi(t, s, n ? ra(t, n) : void 0), s;
  },
  async sendIntro(t, e, n) {
    const s=Ln(n),cardDigest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(s))))).join(",");
    // Repeated equivalent submissions recover the same durable request, even
    // when the original response to the local UI was lost. Never re-enqueue.
    const matches=g=>g.direction==='sent'&&g.status==='pending'&&!g.recovered&&samePeer053(t,g.peerKey,e.peerKey)&&JSON.stringify(g.card)===JSON.stringify(s)&&g.origin?.token===e.origin?.token&&g.origin?.key===e.origin?.key&&g.origin?.revision===e.origin?.revision;
    const prior=Object.values(sn(t).requests).find(matches);if(prior)return prior.id;
    return kt.introduction(t,e,async(signal)=>{
    if (Qi(t), ra(t, e), io(t, e.peerKey)) throw Error("Unblock this peer to send an INTRO.");
    const i=crypto.randomUUID();
    const existing=await Ot({
      owner: t,
      kind: "send",
      requestId: i
    }, async o => {
      if (Qn(o, e.peerKey)) throw Error("This peer is blocked.");
      const previous=Object.values(o.requests).find(matches);if(previous)return previous.id;
      if (Object.values(o.convs).some(g => samePeer053(t,g.peerKey,e.peerKey) && g.active && !o.requests[g.requestId]?.recovered) || Object.values(o.requests).some(g => samePeer053(t,g.peerKey,e.peerKey) && g.status === "pending" && !g.recovered)) throw Error("This peer already has an active or pending Introduction.");
      const r = Object.values(o.convs).find(g => samePeer053(t,g.peerKey,e.peerKey) && !g.active && !o.requests[g.requestId]?.recovered),
        a = r ? {
          ...o.requests[r.requestId].local,
          server: e.route.server
        } : await kt.pair(t, i, e.route.server),
        c = s.presentation === "persona" ? await kt.presentationProof(t, a, e.origin) : void 0,
        l = ra(t, e);
      await Wi(t, s, l), ra(t, e);signal.throwIfAborted();
      const d = {
        id: i,
        peerKey: l.peerKey,
        peerName: l.peerName,
        direction: "sent",
        card: s,
        status: "pending",
        delivery: un,
        origin: structuredClone(l.origin),
        at: Date.now(),
        local: a,
        remote: l.route,
        prev: r?.id
      };
      o.requests[i] = d;
      const {
        key: u,
        token: h,
        revision: m
      } = d.origin;
      wn(o, d, "intro", {
        card: s,
        origin: {
          key: u,
          token: h,
          revision: m
        },
        ...(c ? {
          proof: c
        } : {}),
        ...(r ? {
          previous: r.id
        } : {})
      });
    },false,signal); Yt();return existing||i;
    },{cardDigest});
  },
  async resolveIntro(t, e, n, s) {
    const i = {
      owner: t,
      kind: n,
      requestId: e
    };
    return await Ot(i, async o => {
      const r = o.requests[e];
      if (r?.recovered) throw Error("This restored Introduction requires the original authorized device.");
      if (!r || r.status !== "pending") throw Error("This Introduction is already resolved or unavailable.");
      if (n === "cancel" && r.direction === "sent") r.cancelRequested || (r.cancelRequested = !0, r.delivery = "Cancellation queued", wn(o, r, "cancel", jg(r)));else if (n === "accept" && r.direction === "received") {
        if (Ks(o, r)) throw Error("This peer is blocked.");
        const a = Ln(s);
        await Wi(t, a);
        const c = Mg(o, r, a, Date.now());
        r.delivery = un, i.conversationId = c.id, wn(o, r, "accept", {
          ...(r.externalInvite ? {
            externalInvite: r.externalInvite
          } : {}),
          card: a,
          conversationId: c.id
        });
      } else if (n === "decline" && r.direction === "received") r.status = "declined", r.delivery = un, wn(o, r, "decline", {});else throw Error("That action does not apply to this Introduction.");
    }), Yt(), e;
  },
  async chat(t, e, n, s = {}, i) {
    if (!["message", "hud", "poke", "ping", "pong", "reveal-request", "disclose"].includes(n)) throw Error("Unknown conversation action.");
    const o = await Ot({
      owner: t,
      kind: n,
      conversationId: e
    }, async r => {
      const a = r.convs[e];
      if (!a?.active) throw Error("A new accepted Introduction is required.");
      const c = Qo(r, a);
      if (!c) throw Error(ui067("conversationUnavailable"));
      if (i !== void 0 && (c.id !== i || Gn.owner?.id !== t)) throw Error("The sharing Persona or private admission changed.");
      let l = {};
      if (n === "message") {
        if (l = dc(s), !Tg(a, l, !0)) throw Error("This Icebreaker has already been answered or changed.");
        l.reply && Ru(t, a, l.reply);
      } else if(n==="reveal-request"){
        if(a.peerCard.presentation!=="anonymous"||a.peerPresentation?.name)throw Error("Peer already identified.");
        if(a.revealSent053)return a.revealSent053;
      } else if (n === "disclose") {
        const u = Qi(t).name;
        if (!Dg(u) || u !== s?.name) throw Error("Review the owning Persona name before sharing.");
        l={name:u};
        if(s.request){
          if(a.revealReceived053!==s.request||a.ownCard.presentation!=="anonymous"||a.ownPresentation?.name)throw Error("Reveal request changed.");
          const proof=await kt.privatePresentationProof(t,c.local);
          if(!proof||Gn.owner?.id!==t||Qi(t).name!==u)throw Error("Persona proof unavailable.");
          l={name:u,request:s.request,proof};
        }
      } else if (n === "hud") l = mg(s);else if (n === "ping" || n === "pong") {
        const u = Ed(a, Date.now()),
          h = Object.values(r.out).filter(m => m.event.requestId === c.id).map(m => m.event);
        if (n === "pong") {
          if (!s?.pingId || s.pingId !== u.incomingPingId || h.some(m => m.kind === "pong" && m.data.pingId === s.pingId)) throw Error("There is no matching unanswered PING.");
          l = {
            pingId: s.pingId
          };
        }
      }
      if (n === "hud") for (const [u, h] of Object.entries(r.out)) h.event.requestId === c.id && h.event.kind === "hud" && !h.attempted && delete r.out[u];
      const d = wn(r, c, n, l);
      if(n==="reveal-request")a.revealSent053=d.id;
      if(n==="disclose"&&l.request){a.revealReceived053=undefined;a.lastReveal053=l.request;}
      return n === "message" && a.messages.push({
        ...l,
        id: d.id,
        mine: !0,
        at: d.at,
        delivery: un,
        request: c.id,
        answersIds: [...(a.pendingIds ?? [])],
        senderName: a.ownPresentation?.name ?? a.ownCard.name ?? "Anonymous"
      }), n === "message" && (a.pendingIds = [], a.unread = 0), n === "disclose" && (a.ownPresentation = l, a.presentationDelivery = un, a.lastDisclosureId = d.id), ["poke", "ping", "pong"].includes(n) && (a.iceDelivery = un, a.lastIceId = d.id), n === "hud" && (a.ownHud = l, a.ownHudRevision = d.seq, a.hudDelivery = un), n === "message" && (a.lastMessageAt = d.at), d.id;
    });
    return Yt(), o;
  },
  pendingCleanups(t) {
    return Object.keys(sn(t).cleanup ?? {});
  },
  canDeletePeer(t, e) {
    const n = sn(t),
      s = Object.values(n.requests).filter(o => samePeer053(t,o.peerKey,e)),
      i = Object.values(n.convs).filter(o => samePeer053(t,o.peerKey,e));
    return n.cleanup?.[e] ? !0 : i.some(o => o.active && n.requests[o.requestId] && !n.requests[o.requestId].recovered && kt.hasEndpoint(t, n.requests[o.requestId].local)) ? !1 : i.length > 0 || s.some(o => o.recovered || !kt.hasEndpoint(t, o.local) || o.status !== "pending");
  },
  async deletePeer(t, e, n) {
    if (!this.canDeletePeer(t, e)) throw Error("Use REMOVE CONTACT for this relationship.");
    const s = await Ot({
      owner: t,
      kind: "delete-peer"
    }, i => {
      if (i.cleanup?.[e]) return i.cleanup[e];
      const o = [],
        r = new Set(Object.values(i.requests).filter(a => samePeer053(t,a.peerKey,e)).map(a => a.id));
      for (const a of Object.values(i.convs)) samePeer053(t,a.peerKey,e) && (r.add(a.requestId), delete i.convs[a.id]);
      for (const a of r) {
        const c = i.requests[a];
        c && o.push(c.local.sign), delete i.requests[a], (i.deletedRequests ??= {})[a] = !0;
      }
      for (const [a, c] of Object.entries(i.out)) r.has(c.event.requestId) && (delete i.out[a], Ws.delete(a));
      for (const a of Object.keys(i.seen)) r.has(a.split("/")[2]) && delete i.seen[a];
      return (i.cleanup ??= {})[e] = o.filter(a => !Object.values(i.requests).some(c => c.local.sign === a) && !Object.values(i.externalOffers ?? {}).some(c => c.route.sign === a));
    });
    await kt.dropPairs(t, s), await n(t, e), await Ot({
      owner: t,
      kind: "delete-peer"
    }, i => {
      delete i.cleanup?.[e];
    });
  },
  async removeContact(t, e) {
    await Ot({
      owner: t,
      kind: "remove",
      conversationId: e
    }, n => {
      const s = n.convs[e];
      if (!s?.active) throw Error("This Contact is already inactive.");
      const i = n.requests[s.requestId];
      Lg(n, s, i.recovered ? "Removed on this device" : "Removal queued"), i.recovered || wn(n, i, "remove", {});
    }), Yt();
  },
  icebreakers(t, e, n = Date.now()) {
    return Ed(sn(t).convs[e], n);
  },
  async setDraft(t, e, n) {
    await Ot({
      owner: t,
      kind: "draft",
      conversationId: e
    }, s => {
      s.convs[e] && (s.convs[e].draft = structuredClone(n));
    }, !0);
  },
  async acknowledge(t, e, n) {
    await Ot({
      owner: t,
      kind: "confirm",
      conversationId: e
    }, s => {
      const i = s.convs[e],
        o = i && s.requests[i.requestId];
      if (!o || !i?.active || Ks(s, o) || !i.pendingIds?.includes(n)) throw Error("Acknowledgement unavailable.");
      Object.values(s.out).some(r => r.event.requestId === o.id && r.event.kind === "confirm" && r.event.data.message === n) || wn(s, o, "confirm", {
        message: n
      });
    }), Yt();
  },
  async cancelUnsent(t, e, n) {
    await Ot({
      owner: t,
      kind: "cancel-unsent",
      conversationId: e
    }, s => {
      const i = s.convs[e],
        o = s.out[n];
      if (!i || !o || o.event.kind !== "message" || o.event.requestId !== i.requestId || o.attempted) throw Error("Transmission already started or the message is unavailable.");
      (i.removedIds ??= {})[n] = Date.now(), delete s.out[n], i.messages = i.messages.filter(r => r.id !== n), i.lastMessageAt = i.messages.reduce((r, a) => Math.max(r, a.at), 0);
    }), Yt();
  },
  isBlocked(t, e) {
    return Qi(t), io(t, e);
  },
  async setBlocked(t, e, n) {
    await Ot({
      owner: t,
      kind: "block"
    }, s => {
      const i = fr(t, e),
        o = Object.values(s.requests).filter(a => samePeer053(t,a.peerKey,e));
      if (!i.known && !o.length) throw Error("Unknown peer association.");
      if (n === Qn(s, e)) return;
      const r = (s.blocks ??= {})[e] ??= [];
      if (n) {
        r.push({
          from: Date.now(),
          aliases: [...new Set([...i.aliases,...o.flatMap(a=>[a.peerKey,a.remote.sign,a.priorPeerKey053].filter(Boolean))])]
        });
        for (const [a, c] of Object.entries(s.out)) s.requests[c.event.requestId] && samePeer053(t,s.requests[c.event.requestId].peerKey,e) && (Ir.includes(c.event.kind) || c.event.kind === "intro") && (Vs(s, c.event, _c), delete s.out[a]);
      } else {
        const a = r.findLast(c => c.through === void 0);
        a && (a.through = Date.now());
      }
    });
  },
  questions(t, e) {
    const n = sn(t).convs[e];
    return n?.active && !io(t, n.peerKey) ? Hy(t, n, Pu(Ur(t, n))) : [];
  },
  canPlay(t, e, n) {
    const s = sn(t).convs[e];
    try {
      return !!s && !!yo(t, s, n);
    } catch {
      return !1;
    }
  },
  playQuestion(t, e, n, s) {
    const i = sn(t).convs[e];
    if (!i) throw Error("Unknown conversation.");
    const o = yo(t, i, n);
    if (s && !i.games?.[n]?.invites.some(r => r.id === s && !r.mine && r.state === "pending")) throw Error("Invitation unavailable.");
    Pg(t, e, o, s);
  },
  async inviteQuestion(t, e, n) {
    return aa(t, e, n, "invite");
  },
  async dismissQuestion(t, e, n, s) {
    return aa(t, e, n, "dismiss", s);
  },
  async finishQuestion(t, e, n, s) {
    return aa(t, e, n, "finish", s);
  },
  async shareQuestion(t, e, n, s) {
    return aa(t, e, n, "share", s);
  },
  async clearHistory(t, e, n) {
    await Ot({
      owner: t,
      kind: "history",
      conversationId: e
    }, s => {
      const i = s.convs[e];
      if (i) {
        const o = Date.now(),
          r = new Set(n ?? i.messages.map(a => a.id));
        for (const a of r) (i.removedIds ??= {})[a] = o;
        n || (i.clearedBefore = o), i.messages = i.messages.filter(a => !r.has(a.id)), i.lastMessageAt = i.messages.reduce((a, c) => Math.max(a, c.at), 0), i.pendingIds = (i.pendingIds ?? []).filter(a => i.messages.some(c => c.id === a)), i.unread = i.pendingIds.length, i.unseenMessages = i.unseenMessages?.filter(a => !r.has(a)), i.openedIds = i.openedIds.filter(a => i.messages.some(c => c.id === a));
      }
    });
  }
};

async function aa(t, e, n, s, i) {
  await Au();
  const o = await Ot({
    owner: t,
    kind: "question",
    conversationId: e
  }, r => {
    const a = r.convs[e];
    if (!a) throw Error("Unknown conversation.");
    const c = yo(t, a, n),
      l = r.requests[a.requestId];
    if (Ks(r, l)) throw Error("This peer is blocked.");
    const d = (u, h) => {
      const m = wn(r, l, u, h);
      return Cu(u) && (a.messages.push({
        id: m.id,
        kind: u,
        question: n,
        request: l.id,
        text: c.label,
        at: m.at,
        mine: !0,
        delivery: un
      }), a.lastMessageAt = m.at), m;
    };
    if (s === "invite") return Ky(a, c, d);
    if (s === "dismiss") {
      Fy(a, n, i);
      return;
    }
    Vy(t, a, c, i, s === "share", d);
  });
  return Yt(), o;
}

async function nb(t) {
  const e = Nt.get(t);
  !e || !Object.values(e.convs).some(s => s.active && !e.requests[s.requestId]?.recovered && !Qn(e, s.peerKey) && JSON.stringify(s.ownContexts ?? gc(s.ownCard)) !== JSON.stringify(Pr(t, s))) || (await Ot({
    owner: t,
    kind: "common"
  }, s => {
    for (const i of Object.values(s.convs)) {
      if (!i.active || s.requests[i.requestId]?.recovered || Qn(s, i.peerKey)) continue;
      const o = Pr(t, i);
      JSON.stringify(i.ownContexts ?? gc(i.ownCard)) !== JSON.stringify(o) && (i.ownContexts = o, Rg(t, i), wn(s, s.requests[i.requestId], "contexts", o));
    }
  }), Yt());
}

async function sb(t) {
  for (const [e, n] of Rr) n.owner === t && (n.resolve(!1), Rr.delete(e));
  await navigator.locks.request("oz-private-txn/" + t, () => {
    for (const e of Object.keys(Nt.get(t)?.out ?? {})) Ws.delete(e), ii.delete(e);
    Nt.delete(t);
  });
}

async function ib(t) {
  Gn = t, await Promise.all(t.owners.map(async e => {
    await navigator.locks.request("oz-private-txn/" + e.id, async () => {
      try {
        Nt.set(e.id, await Tu(e.id));
      } catch {
        qt("private memory for a Persona");
      }
    });
  }));
}

async function ob() {
  await Au(), window.OZPrivate = mt, kt.receive(tb), kt.startRecovery(() => Gn?.owners.map(t => t.id) ?? []), kt.addEventListener("available", () => {
    Ws.clear(), Yt();
  }), kt.addEventListener("change", () => {
    for (const t of Nt.values()) for (const e of Object.values(t.out)) kt.newlyOnline(e.event.to) && Ws.delete(e.event.id);
    Yt();
  }), window.addEventListener("online", () => {
    Ws.clear(), Yt();
  }), Yt();
}

const Xo = t => ({
  kind: ds(t.event) ? "spot" : "topic",
  id: t.event.key,
  label: t.label,
  key: t.event.key,
  token: t.event.token,
  revision: t.event.revision
});

function rb(t, e, n) {
  async function s(a) {
    if (await e.ready, !window.OZPrivate || !t.owners.some(c => c.id === a)) throw Error("The owning Persona is unavailable.");
    if (e.error) throw Error(e.error);
  }
  function i(a, c) {
    if (!(typeof c != "string" || !/^[0-9a-f-]{36}$/i.test(c))) return e.forOwner(a).find(l => l.handle === c)?.peerKey || mt.conversation(a, c)?.peerKey || mt.request(a, c)?.peerKey;
  }
  function o(a, c) {
    const l = e.forPeer(a, c),
      d = l.slice().sort((f, b) => f.firstSeen - b.firstSeen || f.handle.localeCompare(b.handle))[0],
      u = mt.relationship(a, c),
      h = Math.max(u.lastSeen ?? 0, ...l.map(f => f.lastSeen)) || null,
      m = l.find(f => e.current(f)),
      g = l.find(f => f.event.action === "upsert");
    return {
      peerId: d?.handle || u.contact?.id || u.history?.id || u.pending?.id,
      name: oz46KnownEvent(m)?.expression?.name || u.contact?.peerName || u.pending?.peerName || u.history?.peerName || oz46KnownEvent(g)?.expression?.name || "Anonymous participant",
      lastSeen: h,
      green: !!window.OZPeers?.presence(a, c).online,
      activeContact: !!u.contact
    };
  }
  function r(a) {
    return {
      contextId: a.handle,
      kind: ds(a.event) ? "spot" : "topic",
      source: a.event.source,
      key: a.event.key,
      label: a.label,
      lastSeen: a.lastSeen,
      status: a.event.action === "withdraw" ? "withdrawn" : e.current(a) ? "current" : "remembered"
    };
  }
  return {
    currentOwner: () => t.owner ? {
      id: t.owner.id,
      name: t.owner.name
    } : null,
    async online(a) {
      await s(a);
      const c = await q0(a);
      return e.active(a, c).filter(l => window.OZPeers?.presence(a, l.key).online).map(l => ({
        ...o(a, l.key),
        contexts: l.contexts.map(r),
        matchingContextId: l.sample.handle
      })).sort((l,d)=>oz45PeerOrder({key:l.peerId,name:l.name,online:l.green,at:l.lastSeen},{key:d.peerId,name:d.name,online:d.green,at:d.lastSeen}));
    },
    async mine(a) {
      return await s(a), [...new Map(mt.conversations(a).filter(c => c.active || c.admitted && c.requiresAuthorization).map(c => [c.peerKey, c])).values()].map(c => ({
        ...o(a, c.peerKey),
        conversationId: c.id
      })).sort((c,l)=>oz45PeerOrder({key:c.peerId,name:c.name,online:c.green,at:c.lastSeen},{key:l.peerId,name:l.name,online:l.green,at:l.lastSeen}));
    },
    async inspect(a, c) {
      await s(a);
      const l = i(a, c);
      if (!l) return null;
      const d = mt.relationship(a, l),
        u = e.forPeer(a, l),
        h = d.contact ?? d.history;
      return {
        ...o(a, l),
        contexts: u.map(m => ({
          ...r(m),
          projection: m.event.action === "withdraw" ? null : structuredClone({
            mode: m.event.mode,
            roles: m.event.roles,
            relevants: m.event.relevants,
            expression: m.event.expression ?? {}
          }),
          previous: structuredClone(m.previous)
        })),
        pending: d.pending ? {
          id: d.pending.id,
          direction: d.pending.direction,
          delivery: d.pending.delivery
        } : null,
        conversationId: h?.id ?? null,
        privateConversation: h ? {
          id: h.id,
          active: h.active,
          presentation: h.peerName,
          hud: h.peerHud,
          hudAt: h.peerHudAt ?? null,
          source: h.peerHudRevision ? "received-hud" : "accepted-card"
        } : null,
        exchangedCards: d.cards.map(m => ({
          id: m.id,
          direction: m.direction,
          at: m.at,
          card: m.card,
          responseCard: m.responseCard
        }))
      };
    },
    async selectTarget(a, c, l) {
      await s(a);
      const d = i(a, c);
      if (!d) return null;
      const u = e.forPeer(a, d).find(m => m.handle === l),
        h = mt.relationship(a, d);
      return !u || h.contact || h.pending ? null : n(a, d, Xo(u)) ?? null;
    }
  };
}

function Ye(t = location.hash) {
  const [e, ...n] = t.slice(1).split("/");
  try {
    if (e === "peers" && (!n.length || n.length === 1 && ["active", "contacts", "my", "online"].includes(n[0]))) return {
      screen: "peers",
      mode: n.length ? n[0] === "my" || n[0] === "contacts" ? "contacts" : "active" : undefined
    };
    if (e === "live" && n.length === 1 && n[0] === "around") return {screen:"explore",liveAround:true};
    if (e === "live" && n.length === 1 && n[0] === "now") return {
      screen: "live"
    };
    if (e === "spots" && n.length === 1 && ["my","member","online","radar"].includes(n[0])) return {
      screen: "spots",
      mode: n[0] === "radar" ? "online" : n[0],
      view: n[0] === "radar" ? "radar" : "list"
    };
    if ((!e || e === "live") && !n.length) return { screen: "live" };
    if (e === "single-peer" && n.length === 2 && n.every(Boolean)) return {
      screen: "single-peer",
      owner: decodeURIComponent(n[0]),
      peer: decodeURIComponent(n[1])
    };
    if (e === "chats") {
      if (!n.length || n[0] === "introductions" && (n.length === 1 || n.length === 2 && ["received", "sent"].includes(n[1]))) return {
        screen: "chats",
        tab: "introductions",
        box: n[1] === "sent" ? "sent" : "received"
      };
      if (n.length === 1 && ["private", "spot"].includes(n[0])) return {
        screen: "chats",
        tab: n[0]
      };
      if (n[0] === "private" && n[3] === "q" && [4, 5].includes(n.length) && n.every(Boolean)) return {
        screen: "chats",
        tab: "private",
        owner: decodeURIComponent(n[1]),
        conversation: decodeURIComponent(n[2]),
        question: n[4] ? decodeURIComponent(n[4]) : ""
      };
      if (n[0] === "private" && n.length === 3 && n.every(Boolean)) return {
        screen: "chats",
        tab: "private",
        owner: decodeURIComponent(n[1]),
        conversation: decodeURIComponent(n[2])
      };
    }
    const s = decodeURIComponent(n.slice(e === "topic" ? 1 : 0).join("/"));
    if (e === "catalog" && (s === "discover" || s === "installed")) return {
      screen: e,
      tab: s
    };
    if ((e === "spot-detail" || e === "spot-configure") && /^oz:spot:[0-9a-f]{32}$/.test(s)) return {
      screen: e,
      id: s
    };
    if (e === "explore") return {
      screen: e,
      placement: s || void 0
    };
    if (e === "topic" && (!n.length || ["semantic", "text"].includes(n[0]) && s)) return {
      screen: e,
      source: n[0],
      key: s || void 0
    };
    if (["saved", "catalog", "spots", "spot-draft", "spot-review", "spot-detail", "network", "area", "personas", "review", "enrol", "questions", "topic-entry-page"].includes(e) && !n.length) return {
      screen: e
    };
  } catch {}
  return {
    screen: "spots",
    mode: "online",
    view: "radar"
  };
}

const $n = t => "#topic/" + t.source + "/" + encodeURIComponent(t.key),
  ab = t => t === "navigator" ? "#explore" : "#explore/" + encodeURIComponent(t),
  Ds = t => "#spot-detail/" + encodeURIComponent(t),
  Bg = t => "#spot-configure/" + encodeURIComponent(t);

function No(t, e) {
  history.replaceState({
    ...history.state,
    ozLayer: t ? {
      layer: t,
      owner: e,
      hash: location.hash
    } : void 0
  }, "");
}

const peerUi = (key, values) => peerText(Ih(), key, values);
const ozPeerDetailCopy = {"en":{"details":"Peer persona details","firstSeen":"First seen","shared":"Shared across Topics","unavailable":"This peer is unavailable to this Persona.","viewChat":"VIEW CHAT","chat":"CHAT","viewSent":"View sent INTRO","viewReceived":"View received INTRO","reviewIntro":"REVIEW INTRO","addressMissing":"The private address for this participation is unavailable.","introUnavailable":"This participation is unavailable for INTRO.","cancelPending":"Cancellation pending","introPending":"Introduction pending","restoredContact":"Restored contact","previousContact":"Previous contact","discovered":"Discovered","removeReference":"Remove reference","spotCount":"Spots · {count}","yourIntro":"Your introduction","theirResponse":"Their response","theirIntro":"Their introduction","yourResponse":"Your response","showIntro":"Show Introduction","deletePeer":"DELETE PEER","opening":"Opening this Persona’s peer workspace…","otherWorkspace":"This peer belongs to another Persona workspace.","myPeers":"My peers","current":"Current","remembered":"Remembered","withdrawn":"Withdrawn","deleteConfirm":"Delete this peer, their private history, drafts and pending deliveries from this Persona?"},"he":{"details":"פרטי הפרסונה של המשתתף","firstSeen":"נראה לראשונה","shared":"משותף לנושאים","unavailable":"המשתתף אינו זמין לפרסונה זו.","viewChat":"הצגת צ׳אט","chat":"צ׳אט","viewSent":"הצגת INTRO שנשלח","viewReceived":"הצגת INTRO שהתקבל","reviewIntro":"בדיקת INTRO","addressMissing":"הכתובת הפרטית של השתתפות זו אינה זמינה.","introUnavailable":"ההשתתפות אינה זמינה ל-INTRO.","cancelPending":"הביטול ממתין","introPending":"ההיכרות ממתינה","restoredContact":"איש קשר ששוחזר","previousContact":"איש קשר קודם","discovered":"התגלה","removeReference":"הסרת הפניה","spotCount":"ספוטים · {count}","yourIntro":"ההיכרות שלך","theirResponse":"התגובה שלהם","theirIntro":"ההיכרות שלהם","yourResponse":"התגובה שלך","showIntro":"הצגת היכרות","deletePeer":"מחיקת משתתף","opening":"פותח את סביבת המשתתפים של הפרסונה…","otherWorkspace":"המשתתף שייך לסביבת פרסונה אחרת.","myPeers":"המשתתפים שלי","current":"נוכחי","remembered":"נשמר בזיכרון","withdrawn":"בוטל","deleteConfirm":"למחוק את המשתתף, ההיסטוריה הפרטית, הטיוטות והמשלוחים הממתינים שלו מפרסונה זו?"},"ru":{"details":"Данные персоны участника","firstSeen":"Впервые замечен","shared":"Общее для тем","unavailable":"Этот участник недоступен для данной персоны.","viewChat":"ОТКРЫТЬ ЧАТ","chat":"ЧАТ","viewSent":"Открыть отправленное INTRO","viewReceived":"Открыть полученное INTRO","reviewIntro":"ПРОСМОТРЕТЬ INTRO","addressMissing":"Приватный адрес этого участия недоступен.","introUnavailable":"Это участие недоступно для INTRO.","cancelPending":"Отмена ожидается","introPending":"Знакомство ожидается","restoredContact":"Восстановленный контакт","previousContact":"Прежний контакт","discovered":"Обнаружен","removeReference":"Удалить ссылку","spotCount":"Споты · {count}","yourIntro":"Ваше знакомство","theirResponse":"Их ответ","theirIntro":"Их знакомство","yourResponse":"Ваш ответ","showIntro":"Показать знакомство","deletePeer":"УДАЛИТЬ УЧАСТНИКА","opening":"Открываем пространство участников этой персоны…","otherWorkspace":"Этот участник относится к пространству другой персоны.","myPeers":"Мои участники","current":"Текущее","remembered":"Сохранено в памяти","withdrawn":"Отозвано","deleteConfirm":"Удалить этого участника, его личную историю, черновики и ожидающие доставки данные из этой персоны?"},"ja":{"details":"相手のペルソナ詳細","firstSeen":"初回確認","shared":"トピック間で共通","unavailable":"このペルソナでは相手を利用できません。","viewChat":"チャットを見る","chat":"チャット","viewSent":"送信済みINTROを見る","viewReceived":"受信したINTROを見る","reviewIntro":"INTROを確認","addressMissing":"この参加のプライベートアドレスは利用できません。","introUnavailable":"この参加ではINTROを利用できません。","cancelPending":"キャンセル待ち","introPending":"紹介待ち","restoredContact":"復元された連絡先","previousContact":"以前の連絡先","discovered":"発見済み","removeReference":"参照を削除","spotCount":"スポット · {count}","yourIntro":"あなたの紹介","theirResponse":"相手の応答","theirIntro":"相手の紹介","yourResponse":"あなたの応答","showIntro":"紹介を表示","deletePeer":"相手を削除","opening":"このペルソナの相手ワークスペースを開いています…","otherWorkspace":"この相手は別のペルソナのワークスペースに属しています。","myPeers":"相手一覧","current":"現在","remembered":"記録済み","withdrawn":"取り下げ済み","deleteConfirm":"この相手、非公開履歴、下書き、保留中の配信をこのペルソナから削除しますか？"},"ko":{"details":"상대 페르소나 세부 정보","firstSeen":"처음 확인","shared":"주제 간 공유","unavailable":"이 페르소나에서는 상대를 사용할 수 없습니다.","viewChat":"채팅 보기","chat":"채팅","viewSent":"보낸 INTRO 보기","viewReceived":"받은 INTRO 보기","reviewIntro":"INTRO 검토","addressMissing":"이 참여의 비공개 주소를 사용할 수 없습니다.","introUnavailable":"이 참여에서는 INTRO를 사용할 수 없습니다.","cancelPending":"취소 대기 중","introPending":"소개 대기 중","restoredContact":"복원된 연락처","previousContact":"이전 연락처","discovered":"발견됨","removeReference":"참조 제거","spotCount":"스팟 · {count}","yourIntro":"내 소개","theirResponse":"상대의 응답","theirIntro":"상대의 소개","yourResponse":"내 응답","showIntro":"소개 보기","deletePeer":"상대 삭제","opening":"이 페르소나의 상대 작업 공간을 여는 중…","otherWorkspace":"이 상대는 다른 페르소나 작업 공간에 속합니다.","myPeers":"내 상대","current":"현재","remembered":"기억됨","withdrawn":"철회됨","deleteConfirm":"이 페르소나에서 상대, 비공개 기록, 초안 및 대기 중인 전송을 삭제하시겠습니까?"},"zh":{"details":"对方身份详情","firstSeen":"首次发现","shared":"话题间共享","unavailable":"此身份无法访问该参与者。","viewChat":"查看聊天","chat":"聊天","viewSent":"查看已发送的 INTRO","viewReceived":"查看收到的 INTRO","reviewIntro":"查看 INTRO","addressMissing":"此参与的私密地址不可用。","introUnavailable":"此参与无法用于 INTRO。","cancelPending":"等待取消","introPending":"等待介绍","restoredContact":"已恢复的联系人","previousContact":"以前的联系人","discovered":"已发现","removeReference":"移除引用","spotCount":"地点 · {count}","yourIntro":"你的介绍","theirResponse":"对方的回应","theirIntro":"对方的介绍","yourResponse":"你的回应","showIntro":"显示介绍","deletePeer":"删除参与者","opening":"正在打开此身份的参与者工作区…","otherWorkspace":"该参与者属于其他身份工作区。","myPeers":"我的参与者","current":"当前","remembered":"已记住","withdrawn":"已撤回","deleteConfirm":"要从此身份中删除该参与者、其私密历史、草稿和待发送内容吗？"},"es":{"details":"Detalles de la Persona de la otra persona","firstSeen":"Visto por primera vez","shared":"Compartido entre temas","unavailable":"Esta persona no está disponible para esta Persona.","viewChat":"VER CHAT","chat":"CHAT","viewSent":"Ver INTRO enviado","viewReceived":"Ver INTRO recibido","reviewIntro":"REVISAR INTRO","addressMissing":"La dirección privada de esta participación no está disponible.","introUnavailable":"Esta participación no está disponible para INTRO.","cancelPending":"Cancelación pendiente","introPending":"Introducción pendiente","restoredContact":"Contacto restaurado","previousContact":"Contacto anterior","discovered":"Descubierto","removeReference":"Eliminar referencia","spotCount":"Spots · {count}","yourIntro":"Tu presentación","theirResponse":"Su respuesta","theirIntro":"Su presentación","yourResponse":"Tu respuesta","showIntro":"Mostrar presentación","deletePeer":"ELIMINAR PERSONA","opening":"Abriendo el espacio de personas de esta Persona…","otherWorkspace":"Esta persona pertenece al espacio de otra Persona.","myPeers":"Mis contactos","current":"Actual","remembered":"Recordado","withdrawn":"Retirado","deleteConfirm":"¿Eliminar de esta Persona a esta persona, su historial privado, borradores y entregas pendientes?"},"pt":{"details":"Detalhes da Persona da outra pessoa","firstSeen":"Visto pela primeira vez","shared":"Compartilhado entre Tópicos","unavailable":"Esta pessoa não está disponível para esta Persona.","viewChat":"VER CHAT","chat":"CHAT","viewSent":"Ver INTRO enviado","viewReceived":"Ver INTRO recebido","reviewIntro":"REVISAR INTRO","addressMissing":"O endereço privado desta participação não está disponível.","introUnavailable":"Esta participação não está disponível para INTRO.","cancelPending":"Cancelamento pendente","introPending":"Apresentação pendente","restoredContact":"Contato restaurado","previousContact":"Contato anterior","discovered":"Descoberto","removeReference":"Remover referência","spotCount":"Spots · {count}","yourIntro":"Sua apresentação","theirResponse":"Resposta da outra pessoa","theirIntro":"Apresentação da outra pessoa","yourResponse":"Sua resposta","showIntro":"Mostrar apresentação","deletePeer":"EXCLUIR PESSOA","opening":"Abrindo o espaço de pessoas desta Persona…","otherWorkspace":"Esta pessoa pertence ao espaço de outra Persona.","myPeers":"Minhas pessoas","current":"Atual","remembered":"Memorizado","withdrawn":"Retirado","deleteConfirm":"Excluir desta Persona esta pessoa, seu histórico privado, rascunhos e entregas pendentes?"},"hi":{"details":"दूसरे व्यक्ति की पर्सोना का विवरण","firstSeen":"पहली बार देखा","shared":"विषयों में साझा","unavailable":"यह व्यक्ति इस पर्सोना के लिए उपलब्ध नहीं है।","viewChat":"चैट देखें","chat":"चैट","viewSent":"भेजा गया INTRO देखें","viewReceived":"प्राप्त INTRO देखें","reviewIntro":"INTRO की समीक्षा","addressMissing":"इस भागीदारी का निजी पता उपलब्ध नहीं है।","introUnavailable":"यह भागीदारी INTRO के लिए उपलब्ध नहीं है।","cancelPending":"रद्द करना लंबित","introPending":"परिचय लंबित","restoredContact":"बहाल संपर्क","previousContact":"पिछला संपर्क","discovered":"खोजा गया","removeReference":"संदर्भ हटाएँ","spotCount":"स्पॉट · {count}","yourIntro":"आपका परिचय","theirResponse":"उनका जवाब","theirIntro":"उनका परिचय","yourResponse":"आपका जवाब","showIntro":"परिचय दिखाएँ","deletePeer":"व्यक्ति हटाएँ","opening":"इस पर्सोना का व्यक्ति कार्यक्षेत्र खुल रहा है…","otherWorkspace":"यह व्यक्ति किसी अन्य पर्सोना के कार्यक्षेत्र से जुड़ा है।","myPeers":"मेरे लोग","current":"वर्तमान","remembered":"याद रखा गया","withdrawn":"वापस लिया गया","deleteConfirm":"इस पर्सोना से इस व्यक्ति, उनके निजी इतिहास, ड्राफ़्ट और लंबित डिलीवरी को हटाएँ?"},"de":{"details":"Persona-Details der anderen Person","firstSeen":"Erstmals gesehen","shared":"Themenübergreifend geteilt","unavailable":"Diese Person ist für diese Persona nicht verfügbar.","viewChat":"CHAT ANSEHEN","chat":"CHAT","viewSent":"Gesendetes INTRO ansehen","viewReceived":"Empfangenes INTRO ansehen","reviewIntro":"INTRO PRÜFEN","addressMissing":"Die private Adresse dieser Teilnahme ist nicht verfügbar.","introUnavailable":"Diese Teilnahme ist für INTRO nicht verfügbar.","cancelPending":"Stornierung ausstehend","introPending":"Vorstellung ausstehend","restoredContact":"Wiederhergestellter Kontakt","previousContact":"Früherer Kontakt","discovered":"Entdeckt","removeReference":"Verweis entfernen","spotCount":"Spots · {count}","yourIntro":"Deine Vorstellung","theirResponse":"Antwort der anderen Person","theirIntro":"Vorstellung der anderen Person","yourResponse":"Deine Antwort","showIntro":"Vorstellung anzeigen","deletePeer":"PERSON LÖSCHEN","opening":"Personenbereich dieser Persona wird geöffnet…","otherWorkspace":"Diese Person gehört zum Bereich einer anderen Persona.","myPeers":"Meine Personen","current":"Aktuell","remembered":"Gemerkt","withdrawn":"Zurückgezogen","deleteConfirm":"Diese Person samt privatem Verlauf, Entwürfen und ausstehenden Zustellungen aus dieser Persona löschen?"},"fr":{"details":"Détails de la Persona de la personne","firstSeen":"Première apparition","shared":"Partagé entre les sujets","unavailable":"Cette personne est indisponible pour cette Persona.","viewChat":"VOIR LE CHAT","chat":"CHAT","viewSent":"Voir l’INTRO envoyé","viewReceived":"Voir l’INTRO reçu","reviewIntro":"EXAMINER L’INTRO","addressMissing":"L’adresse privée de cette participation est indisponible.","introUnavailable":"Cette participation est indisponible pour INTRO.","cancelPending":"Annulation en attente","introPending":"Présentation en attente","restoredContact":"Contact restauré","previousContact":"Ancien contact","discovered":"Découvert","removeReference":"Retirer la référence","spotCount":"Spots · {count}","yourIntro":"Votre présentation","theirResponse":"Sa réponse","theirIntro":"Sa présentation","yourResponse":"Votre réponse","showIntro":"Afficher la présentation","deletePeer":"SUPPRIMER LA PERSONNE","opening":"Ouverture de l’espace de personnes de cette Persona…","otherWorkspace":"Cette personne appartient à l’espace d’une autre Persona.","myPeers":"Mes personnes","current":"Actuel","remembered":"Mémorisé","withdrawn":"Retiré","deleteConfirm":"Supprimer de cette Persona cette personne, son historique privé, ses brouillons et ses envois en attente ?"},"it":{"details":"Dettagli della Persona dell’altra persona","firstSeen":"Prima apparizione","shared":"Condiviso tra gli argomenti","unavailable":"Questa persona non è disponibile per questa Persona.","viewChat":"VEDI CHAT","chat":"CHAT","viewSent":"Vedi INTRO inviato","viewReceived":"Vedi INTRO ricevuto","reviewIntro":"ESAMINA INTRO","addressMissing":"L’indirizzo privato di questa partecipazione non è disponibile.","introUnavailable":"Questa partecipazione non è disponibile per INTRO.","cancelPending":"Annullamento in sospeso","introPending":"Presentazione in sospeso","restoredContact":"Contatto ripristinato","previousContact":"Contatto precedente","discovered":"Scoperto","removeReference":"Rimuovi riferimento","spotCount":"Spot · {count}","yourIntro":"La tua presentazione","theirResponse":"La sua risposta","theirIntro":"La sua presentazione","yourResponse":"La tua risposta","showIntro":"Mostra presentazione","deletePeer":"ELIMINA PERSONA","opening":"Apertura dello spazio persone di questa Persona…","otherWorkspace":"Questa persona appartiene allo spazio di un’altra Persona.","myPeers":"Le mie persone","current":"Attuale","remembered":"Memorizzato","withdrawn":"Ritirato","deleteConfirm":"Eliminare da questa Persona questa persona, la sua cronologia privata, le bozze e gli invii in sospeso?"},"pl":{"details":"Szczegóły Persony drugiej osoby","firstSeen":"Pierwszy raz widziano","shared":"Wspólne dla tematów","unavailable":"Ta osoba jest niedostępna dla tej Persony.","viewChat":"ZOBACZ CZAT","chat":"CZAT","viewSent":"Zobacz wysłane INTRO","viewReceived":"Zobacz otrzymane INTRO","reviewIntro":"SPRAWDŹ INTRO","addressMissing":"Prywatny adres tego uczestnictwa jest niedostępny.","introUnavailable":"To uczestnictwo jest niedostępne dla INTRO.","cancelPending":"Oczekiwanie na anulowanie","introPending":"Oczekiwanie na przedstawienie","restoredContact":"Przywrócony kontakt","previousContact":"Poprzedni kontakt","discovered":"Odkryto","removeReference":"Usuń odniesienie","spotCount":"Spoty · {count}","yourIntro":"Twoje przedstawienie","theirResponse":"Odpowiedź drugiej osoby","theirIntro":"Przedstawienie drugiej osoby","yourResponse":"Twoja odpowiedź","showIntro":"Pokaż przedstawienie","deletePeer":"USUŃ OSOBĘ","opening":"Otwieranie przestrzeni osób tej Persony…","otherWorkspace":"Ta osoba należy do przestrzeni innej Persony.","myPeers":"Moje osoby","current":"Bieżące","remembered":"Zapamiętane","withdrawn":"Wycofane","deleteConfirm":"Usunąć z tej Persony tę osobę, jej prywatną historię, szkice i oczekujące wiadomości?"},"uk":{"details":"Дані Персони іншої людини","firstSeen":"Вперше помічено","shared":"Спільне для тем","unavailable":"Ця людина недоступна для цієї Персони.","viewChat":"ПЕРЕГЛЯНУТИ ЧАТ","chat":"ЧАТ","viewSent":"Переглянути надіслане INTRO","viewReceived":"Переглянути отримане INTRO","reviewIntro":"ПЕРЕГЛЯНУТИ INTRO","addressMissing":"Приватна адреса цієї участі недоступна.","introUnavailable":"Ця участь недоступна для INTRO.","cancelPending":"Очікується скасування","introPending":"Очікується знайомство","restoredContact":"Відновлений контакт","previousContact":"Попередній контакт","discovered":"Знайдено","removeReference":"Видалити посилання","spotCount":"Споти · {count}","yourIntro":"Ваше представлення","theirResponse":"Їхня відповідь","theirIntro":"Їхнє представлення","yourResponse":"Ваша відповідь","showIntro":"Показати представлення","deletePeer":"ВИДАЛИТИ ЛЮДИНУ","opening":"Відкриваємо простір людей цієї Персони…","otherWorkspace":"Ця людина належить до простору іншої Персони.","myPeers":"Мої люди","current":"Поточне","remembered":"Збережене в пам’яті","withdrawn":"Відкликане","deleteConfirm":"Видалити з цієї Персони цю людину, її приватну історію, чернетки та доставки в очікуванні?"},"nl":{"details":"Persona-details van de ander","firstSeen":"Voor het eerst gezien","shared":"Gedeeld tussen Topics","unavailable":"Deze persoon is niet beschikbaar voor deze Persona.","viewChat":"CHAT BEKIJKEN","chat":"CHAT","viewSent":"Verzonden INTRO bekijken","viewReceived":"Ontvangen INTRO bekijken","reviewIntro":"INTRO BEOORDELEN","addressMissing":"Het privéadres voor deze deelname is niet beschikbaar.","introUnavailable":"Deze deelname is niet beschikbaar voor INTRO.","cancelPending":"Annulering in behandeling","introPending":"Voorstelling in behandeling","restoredContact":"Hersteld contact","previousContact":"Eerder contact","discovered":"Ontdekt","removeReference":"Verwijzing verwijderen","spotCount":"Spots · {count}","yourIntro":"Jouw introductie","theirResponse":"Hun reactie","theirIntro":"Hun introductie","yourResponse":"Jouw reactie","showIntro":"Introductie tonen","deletePeer":"PERSOON VERWIJDEREN","opening":"Personenwerkruimte van deze Persona openen…","otherWorkspace":"Deze persoon hoort bij de werkruimte van een andere Persona.","myPeers":"Mijn personen","current":"Huidig","remembered":"Onthouden","withdrawn":"Ingetrokken","deleteConfirm":"Deze persoon, de privégeschiedenis, concepten en wachtende verzendingen uit deze Persona verwijderen?"},"el":{"details":"Στοιχεία Περσόνας του άλλου ατόμου","firstSeen":"Πρώτη εμφάνιση","shared":"Κοινά στα Θέματα","unavailable":"Αυτό το άτομο δεν είναι διαθέσιμο για αυτή την Περσόνα.","viewChat":"ΠΡΟΒΟΛΗ ΣΥΝΟΜΙΛΙΑΣ","chat":"ΣΥΝΟΜΙΛΙΑ","viewSent":"Προβολή απεσταλμένου INTRO","viewReceived":"Προβολή ληφθέντος INTRO","reviewIntro":"ΕΛΕΓΧΟΣ INTRO","addressMissing":"Η ιδιωτική διεύθυνση αυτής της συμμετοχής δεν είναι διαθέσιμη.","introUnavailable":"Αυτή η συμμετοχή δεν είναι διαθέσιμη για INTRO.","cancelPending":"Εκκρεμεί ακύρωση","introPending":"Εκκρεμεί γνωριμία","restoredContact":"Επαφή που επαναφέρθηκε","previousContact":"Προηγούμενη επαφή","discovered":"Εντοπίστηκε","removeReference":"Αφαίρεση αναφοράς","spotCount":"Spot · {count}","yourIntro":"Η παρουσίασή σας","theirResponse":"Η απάντησή τους","theirIntro":"Η παρουσίασή τους","yourResponse":"Η απάντησή σας","showIntro":"Προβολή παρουσίασης","deletePeer":"ΔΙΑΓΡΑΦΗ ΑΤΟΜΟΥ","opening":"Άνοιγμα χώρου ατόμων αυτής της Περσόνας…","otherWorkspace":"Αυτό το άτομο ανήκει στον χώρο άλλης Περσόνας.","myPeers":"Τα άτομα μου","current":"Τρέχον","remembered":"Απομνημονευμένο","withdrawn":"Αποσυρμένο","deleteConfirm":"Να διαγραφούν από αυτή την Περσόνα το άτομο, το ιδιωτικό ιστορικό, τα πρόχειρα και οι εκκρεμείς αποστολές του;"},"cs":{"details":"Údaje Persony druhé osoby","firstSeen":"Poprvé viděno","shared":"Sdílené napříč Tématy","unavailable":"Tato osoba není pro tuto Personu dostupná.","viewChat":"ZOBRAZIT CHAT","chat":"CHAT","viewSent":"Zobrazit odeslané INTRO","viewReceived":"Zobrazit přijaté INTRO","reviewIntro":"ZKONTROLOVAT INTRO","addressMissing":"Soukromá adresa této účasti není dostupná.","introUnavailable":"Tuto účast nelze použít pro INTRO.","cancelPending":"Čeká na zrušení","introPending":"Čeká na představení","restoredContact":"Obnovený kontakt","previousContact":"Předchozí kontakt","discovered":"Objeveno","removeReference":"Odebrat odkaz","spotCount":"Spoty · {count}","yourIntro":"Vaše představení","theirResponse":"Jejich odpověď","theirIntro":"Jejich představení","yourResponse":"Vaše odpověď","showIntro":"Zobrazit představení","deletePeer":"SMAZAT OSOBU","opening":"Otevírání prostoru osob této Persony…","otherWorkspace":"Tato osoba patří do prostoru jiné Persony.","myPeers":"Moje osoby","current":"Aktuální","remembered":"Zapamatované","withdrawn":"Odvolané","deleteConfirm":"Smazat z této Persony tuto osobu, její soukromou historii, koncepty a čekající doručení?"},"sv":{"details":"Personuppgifter för den andras Persona","firstSeen":"Sågs första gången","shared":"Delat mellan ämnen","unavailable":"Den här personen är inte tillgänglig för denna Persona.","viewChat":"VISA CHATT","chat":"CHATT","viewSent":"Visa skickat INTRO","viewReceived":"Visa mottaget INTRO","reviewIntro":"GRANSKA INTRO","addressMissing":"Den privata adressen för deltagandet är inte tillgänglig.","introUnavailable":"Det här deltagandet är inte tillgängligt för INTRO.","cancelPending":"Avbokning väntar","introPending":"Introduktion väntar","restoredContact":"Återställd kontakt","previousContact":"Tidigare kontakt","discovered":"Upptäckt","removeReference":"Ta bort referens","spotCount":"Spots · {count}","yourIntro":"Din introduktion","theirResponse":"Deras svar","theirIntro":"Deras introduktion","yourResponse":"Ditt svar","showIntro":"Visa introduktion","deletePeer":"TA BORT PERSON","opening":"Öppnar denna Personas personyta…","otherWorkspace":"Den här personen tillhör en annan Personas arbetsyta.","myPeers":"Mina personer","current":"Aktuell","remembered":"I minnet","withdrawn":"Återkallad","deleteConfirm":"Ta bort personen, dess privata historik, utkast och väntande leveranser från denna Persona?"}};
function ozPeerDetail(key, values={}) {
  const lang=String(Ih()||"en").toLowerCase().split(/[-_]/)[0];
  const text=(ozPeerDetailCopy[lang]??ozPeerDetailCopy.en)[key]??ozPeerDetailCopy.en[key]??"";
  return text.replace(/\{(\w+)\}/g,(token,name)=>Object.hasOwn(values,name)?String(values[name]):token);
}

function cb(t) {
  return t?.personaBadges?.length ? `<details class="oz-public-persona"><summary>${K(peerUi("badges"))}</summary>
    <ul>${t.personaBadges.map(e => `<li><strong>${K(e.outcome)}</strong> · ${K(e.title)}</li>`).join("")}</ul>
  </details>` : "";
}

const Ug = t => new Date(t).toISOString();

function Hg(t, e) {
  const n = Math.max(0, Math.floor((e - t) / 1e3));
  if (String(Ih()).toLowerCase().split('-')[0] === 'en') return "Last seen " + (n < 60 ? n + "s" : n < 3600 ? Math.floor(n / 60) + "m" : n < 86400 ? Math.floor(n / 3600) + "h" : Math.floor(n / 86400) + "d") + " ago";
  const [amount, unit] = n < 60 ? [n, 'second'] : n < 3600 ? [Math.floor(n / 60), 'minute'] : n < 86400 ? [Math.floor(n / 3600), 'hour'] : [Math.floor(n / 86400), 'day'];
  return ui067('lastSeen', {time:new Intl.RelativeTimeFormat(Ih(), {numeric:'always', style:'short'}).format(-amount, unit)});
}

function Hr(t, e = Date.now(), n = !0) {
  return t ? `<time class="oz-last-seen" data-live="${n}" datetime="${Ug(t)}" title="${K(new Date(t).toLocaleString())}"><i class="oz-seen-lamp${n && e - t < 9e4 ? " recent" : ""}"></i>${Hg(t, e)}</time>` : `<span class="oz-last-seen"><i class="oz-seen-lamp"></i>${K(ui067('lastSeenUnknown'))}</span>`;
}

function lb(t) {
  oz34RefreshPeerPresence(t);
  const e = Date.now();
  for (const n of t.querySelectorAll("time.oz-last-seen")) {
    const s = Date.parse(n.dateTime),
      i = Hg(s, e);
    n.firstElementChild?.classList.toggle("recent", n.dataset.live !== "false" && e - s < 9e4), n.lastChild?.nodeType === Node.TEXT_NODE && n.lastChild.textContent !== i && (n.lastChild.textContent = i);
  }
}

function oz46KnownEvent(row){
  if(!row?.event||!row.sources053)return row?.event;
  if(row.event.action!=="upsert"||row.left)return;
  const now=Date.now();let best,active=false;
  for(const [path,source] of Object.entries(row.sources053)){
    if(source.expiry&&source.expiry<=now)continue;
    const published=!!Ft.memory.published(row,path,now);
    if(!best||published&&!active||published===active&&source.sequence>best.sequence){best=source;active=published;}
  }
  if(!best)return;
  return {...row.event,...best.publication,expression:best.publication.expression};
}
function oz45PeerListOrder(peer) {
  return {key:peer.key,online:!!peer.status?.online,at:peer.status?.at,name:oz46KnownEvent(peer.sample)?.expression?.name || peer.conversation?.peerPresentation?.name || peer.conversation?.peerName};
}
function oz094ObservedPins(memory,rows){
 const ids=new Set(),now=Date.now(),brokers=wt.status();
 for(const row of rows){
  if(!memory.current(row,now))continue;
  const receipt=memory.received.get(JSON.stringify([row.owner,row.context]));
  for(const epoch of receipt?.epochs??[]){const path=epoch.path??row.path;
   if(!path||!memory.published(row,path,now)||now-(epoch.at??receipt.at)>=90000||(epoch.until??row.event.until)<=now)continue;
   if(!brokers.some(b=>['READY','CONNECTED','RESTORING'].includes(b.state)&&b.id===epoch.id&&b.lastConnection===epoch.connection&&b.subscriptions.some(sub=>sub.topic===path&&sub.status==='acknowledged')))continue;
   if(path.startsWith('/oz/geohash/')){for(const pin of pins.match(path))ids.add(pin.id);}
   else if(ds(row.event)&&path===row.event.key){const spot=Bn.memory.get(path),link=Bn.relation(path,row.owner);if(spot&&Bn.viewable(spot,row.owner)){for(const pin of spotOrigins(spot,Bn.info(spot).cell,pins.enabled(),undefined,now-Es))ids.add(pin.id);if(link?.author&&link.pinWorkspace===pins.workspaceId&&pins.resolve(link.pinId))ids.add(link.pinId);}}
  }
 }
 return pins.enabled().filter(pin=>ids.has(pin.id));
}
function oz094PinEvidence(memory,rows){const found=oz094ObservedPins(memory,rows);return found.length?`<section class="hud094-peer-pins"><h2>${K(pinViewText(Ih()).via)} · ${K(pinViewText(Ih()).pins)}</h2><div>${found.map(pin=>`<span><i aria-hidden="true"></i><bdi>${K(pin.name)}</bdi></span>`).join('')}</div></section>`:'';}
function oz094ExpressionLink(family,value,content,label){return `<button type="button" class="hud094-expression" data-hud094-family="${K(family)}" data-hud094-value="${K(value)}" title="${K(label)}" aria-label="${K(label)}">${content}</button>`;}
function oz45TopicLink(id,label,extra='') {
  const ref=oz45TopicRef(id);
  return ref ? `<a ${extra.includes('class=') ? '' : 'class="oz45-topic-link"'} data-peer-topic href="${K($n(ref))}" ${extra}>${K(label)}</a>` : `<span ${extra}>${K(label)}</span>`;
}

// One peer renderer shared by discovery, Spots, contacts, chats and selectors.
function pr(t, e = new Map(), n = {}) {
  const conversation = n.conversation,
    card = n.card ?? conversation?.peerCard,
    expression = t?.expression ?? {},
    fields = { ...(card?.fields ?? {}), ...(expression.traits ?? {}) },
    name = n.name || expression.name?.trim() || conversation?.peerPresentation?.name || (card?.presentation === "persona" ? card.name : "") || conversation?.peerName || peerUi("anonymousParticipant"),
    context = n.context ?? (t ? JSON.stringify([t.kind, t.source, t.key, t.token]) : ""),
    owner = n.owner ?? window.OZPeers?.currentOwner?.()?.id ?? "",
    requestedKey = n.key ?? conversation?.peerKey ?? "",
    presence = window.OZPeers?.presence?.(owner, requestedKey || t) ?? {},
    key = requestedKey || presence.key || "",
    online = n.online ?? presence.online ?? false,
    active = n.active ?? presence.active ?? false,
    contact = n.contact ?? presence.contact ?? false,
    at = n.at === void 0 ? presence.at ?? conversation?.lastSeen ?? t?.at : n.at,
    hud = n.hud ?? (t?.expression ? { moods: expression.iam, intentions: expression.want, emojis: expression.emojis } : conversation?.peerHud ?? card ?? {}),
    list = value => Array.isArray(value) ? value : value ? [value] : [],
    gender = expression.gender ?? list(fields.gender)[0],
    age = expression.age ?? list(fields.age)[0],
    metadata = [],
    styledLabel = value => /^[A-Z][A-Z \u2013\u2014/&-]+$/.test(value) && value !== "AI" ? value.charAt(0) + value.slice(1).toLowerCase() : value;
  if (gender) {
    const label = Fc("gender", gender), symbol = { "gender.woman": "♀", "gender.man": "♂", "gender.ai": "AI", woman: "♀", man: "♂", female: "♀", male: "♂" }[gender] ?? styledLabel(label);
    metadata.push(`<span class="oz-peer-gender" title="${K(label)}">${K(symbol)}</span>`);
  }
  if (age) metadata.push(`<span title="${K(Fc("age", age))}">${K(Fc("age", age))}</span>`);
  const relationships = list(fields.relationship).map(value => Fc("relationship", value));
  if (relationships.length) metadata.push(`<span class="oz-peer-relationship" title="${K(relationships.join(" · "))}">${K(relationships.map(styledLabel).join(" · "))}</span>`);
  const languages = list(fields.languages);
  if (languages.length) metadata.push(`<span class="oz-peer-languages" title="${K(languages.map(value => Fc("languages", value)).join(" · "))}">${K(languages.map(value => /^[a-z]{2,3}(?:-[a-z0-9]+)*$/i.test(value) ? value.toUpperCase() : Fc("languages", value)).join(" · "))}</span>`);
  const icon = (value, family) => {
    const glyph = family === "emojis" ? value : value === "neutral" ? "○" : Co(family === "moods" ? "iam" : "want", value)?.emoji;
    const label=family==="emojis"?value:value==="neutral"?"Neutral":localizedExpression(family==="moods"?"iam":"want",value)?.label??value;
    return glyph ? `<span class="oz-peer-expression" data-expression="${family}" role="img" title="${K(label)}" aria-label="${K(label)}">${K(glyph)}</span>` : "";
  }, icons = ["moods", "intentions", "emojis"].map(family => list(hud[family]).map(value => icon(value, family)).join("")).join(""),
    relevants = n.relevants ?? (t ? t.relevants ?? [] : card?.interests ?? []),
    seen = new Set(),
    chips = relevants.map(item => typeof item === "string" ? { id: item } : item).filter(item => item?.id && !seen.has(oz47TopicId(item.id)) && seen.add(oz47TopicId(item.id))).map(item => {
      const label = oz34PeerTopicLabel(item.id, e, item.label);
      return oz45TopicLink(item.id,label,`class="oz-peer-chip oz45-topic-link" data-oz-peer-topic="${K(item.id)}" title="${K(label)}"`);
    }).join(""),
    intro = n.note ? `<span class="oz-peer-note" title="${K(n.note)}">${K(n.note)}</span>` : "",
    stateText = peerUi(online ? "online" : "offline"),
    statusTitle = [contact ? peerUi("contact") : "", active ? peerUi("activeContext") : "", stateText].filter(Boolean).join(" · "),
    status = `<span class="oz-peer-presence${online ? " is-online" : ""}" data-peer-presence data-presence-owner="${K(owner)}" data-presence-key="${K(key)}" data-presence-context="${K(context)}" title="${K(statusTitle)}" aria-label="${K(statusTitle)}"><span class="oz-peer-dot" aria-hidden="true"></span><span class="oz-peer-status-label">${K(stateText)}</span></span>`,
    flags = `${n.anonymous ? `<span class="oz46-anonymous" title="${K(peerUi('anonymous'))}" aria-label="${K(peerUi('anonymous'))}">◉</span>` : ""}${contact ? `<span class="oz-peer-contact" title="${K(peerUi('contact'))}" aria-label="${K(peerUi('contact'))}">◇</span>` : ""}${active ? `<span class="oz-peer-active" title="${K(peerUi('activeContext'))}" aria-label="${K(peerUi('activeContext'))}">${K(peerUi('active'))}</span>` : ""}`,
    isAI = gender === "gender.ai" || String(gender ?? "").toLowerCase() === "ai",
    monogram = Array.from(String(name).trim())[0]?.toUpperCase() || "?",
    avatar = `<span class="oz-peer-avatar${isAI ? " is-ai" : ""}${online ? " is-online" : ""}" aria-hidden="true" title="${K(statusTitle)}">${K(monogram)}</span>`,
    identity = `<span class="oz-peer-identity${metadata.length ? " with-metadata" : ""}${isAI ? " is-ai" : ""}">${avatar}<strong class="oz-peer-name" title="${K(name)}">${n.topicHeader ? oz45TopicLink(n.topicHeader.id,name) : K(name)}</strong>${metadata.length ? `<span class="oz-peer-meta">${metadata.join("")}</span>` : ""}</span>`,
    send = n.send,
    relevantActions = n.relevantActions,
    action = n.action,
    heading = send ? `<button type="button" class="topic-peer-profile" aria-label="${K(ui067('openNamed', {name}))}">${identity}</button>` : identity,
    controls = relevantActions ? `<button type="button" class="topic-peer-send oz47-invite-peer" data-oz47-peer-action="invite" title="${K(peerUi('inviteTitle'))}">${K(peerUi('inviteButton'))}</button><button type="button" class="topic-peer-send" data-oz47-peer-action="send">${K(String(Ih()).toLowerCase().split('-')[0]==='en' ? 'SEND' : ui067('send'))}</button>` : send ? `<button type="button" class="topic-peer-send" ${send.spot ? 'data-spot-send' : 'data-topic-send'}="${K(send.id)}" data-request-id="${K(send.requestId)}" data-owner="${K(send.owner)}" aria-label="${K(ui067(send.spot ? 'sendSpotTo' : 'sendTopicTo', {name}))}">${K(String(Ih()).toLowerCase().split('-')[0]==='en' ? 'SEND' : ui067('send'))}</button>` : "",
    unread = n.unread ?? (owner && key ? mt.unreadForPeer(owner, key) : 0),
    alerts = `${unread ? `<b class="ozpc-unread" aria-label="${K(ui067('unreadMessageCount084', {count: unread}))}">${Number(unread)}</b>` : n.pending ? `<b class="ozpc-pending" aria-label="${K(peerUi('ackPending'))}">●</b>` : ""}`,
    content = `<span class="oz-peer-identity-row">${heading}<span class="oz-peer-expressions">${icons}</span></span><span class="oz-peer-detail-row"><span class="oz-peer-relevants" aria-label="${K(peerUi('relevantTopics'))}">${chips}<span class="oz-peer-more" hidden></span></span>${intro}<span class="oz-peer-tail">${flags}${alerts}${status}${controls}</span></span>`,
    common = `data-participant="${K(t?.token ?? "")}" data-peer-key="${K(key)}" data-peer-context="${K(context)}"`,
    classes = "oz-person oz-peer-card" + (action?.pc ? " ozpc-entry" : action?.request ? " oz-intro-row" : "");
  if (n.topicHeader) return `<span class="${classes} oz45-topic-header"><span class="oz-peer-identity-row">${identity}<span class="oz-peer-expressions">${icons}<small class="oz45-topic-state">${K(n.topicHeader.status)}</small></span></span></span>`;
  oz34PreparePeerRows();
  if (action) return `<article role="button" tabindex="0" class="${classes}" ${common}${action.pc ? ` data-pc="${K(action.pc)}"` : ""}${action.id ? ` data-id="${K(action.id)}"` : ""}${action.requestId ? ` data-request-id="${K(action.requestId)}"` : ""}${action.request ? ` data-request="${K(action.request)}"` : ""} aria-label="${K(action.label ?? ui067('openNamed', {name}))}">${content}</article>`;
  return `<article class="${classes}" ${send ? "" : `role="link" tabindex="0" aria-label="${K(ui067('openNamed', {name}))}"`} ${common}${n.label || n.subtitle ? ` title="${K([n.subtitle, n.label].filter(Boolean).join(" · "))}"` : ""}>${content}</article>`;
}
const oz34PeerLabels = new Map(), oz34PeerObservedRows = new Set();
let oz34PeerLabelsPromise, oz34PeerLabelGeneration = 0, oz34PeerFrame = 0, oz34PeerObserver, oz34PeerResize;
function oz34PeerTopicLabel(id, labels, fallback) {
  const bare = String(id).replace(/^semantic:/, ""),
    label = labels?.get(id) ?? labels?.get(bare) ?? labels?.get("semantic:" + bare) ?? oz34PeerLabels.get(id) ?? oz34PeerLabels.get(bare) ?? fallback;
  if (label && !/^(?:semantic:)?(?:oz|act|l2):/.test(label)) return label;
  if (String(id).startsWith("text:")) return String(id).slice(5);
  const tail = bare.split(":").pop().replace(/[-_]+/g, " ");
  return /[a-z]/i.test(tail) && !/^[a-f0-9]{20,}$/i.test(tail) ? tail.charAt(0).toUpperCase() + tail.slice(1) : "Topic";
}
const oz47Rotation=new Map(),oz47RowFit=new WeakMap();let oz47RankCache;
function oz47TopicId(value){if(typeof value!=="string")return "";return value.replace(/^semantic:/,"");}
function oz47RankTopics(chips){
 const owner=Le.owner?.id,now=Date.now();
 if(!oz47RankCache||oz47RankCache.owner!==owner||now-oz47RankCache.at>3000){
  const saved=new Set(Le.interestsOwner===owner?Le.interests.map(x=>oz47TopicId(fn(x))):[]),counts=new Map();
  if(owner&&Ft?.memory)for(const peer of Ft.memory.active(owner))for(const row of peer.contexts)if(Ft.memory.current(row)&&!ds(row.event)){const id=oz47TopicId(fn(row.event));if(!counts.has(id))counts.set(id,new Set());counts.get(id).add(peer.key);}
  oz47RankCache={owner,at:now,saved,counts};
 }
 const {saved,counts}=oz47RankCache;
 return chips.slice().sort((a,b)=>{const x=oz47TopicId(a.dataset.ozPeerTopic),y=oz47TopicId(b.dataset.ozPeerTopic);return Number(saved.has(y))-Number(saved.has(x))|| (counts.get(y)?.size??0)-(counts.get(x)?.size??0)||x.localeCompare(y);});
}
function oz34FitPeerTopics(row) {
 const width=row.clientWidth;if(!width)return;
 const chips=[...row.querySelectorAll(":scope > .oz-peer-chip")],more=row.querySelector(":scope > .oz-peer-more");
 if(!more||!chips.length){if(more)more.hidden=true;return;}
 const card=row.closest(".oz-peer-card"), key=[card?.querySelector('[data-presence-owner]')?.dataset.presenceOwner,card?.dataset.peerKey||card?.dataset.peerContext,card?.dataset.peerContext,location.hash].join('|');
 const ids=chips.map(c=>c.dataset.ozPeerTopic),signature=ids.slice().sort().join('|'),now=Date.now();
 let state=oz47Rotation.get(key);
 if(!state||state.signature!==signature){const order=oz47RankTopics(chips).map(c=>c.dataset.ozPeerTopic);const hash=[...key].reduce((h,c)=>(Math.imul(h,31)+c.charCodeAt(0))>>>0,0);state={signature,order,cursor:0,next:now+3500+hash%3500,count:0,touched:now};oz47Rotation.set(key,state);}
 state.touched=now;
 if(now>=state.next&&!card?.matches(':hover')&&!row.contains(document.activeElement)&&!document.hidden){state.cursor=(state.cursor+Math.max(1,state.count))%state.order.length;state.next=now+Math.max(1000,Math.min(8000,Math.floor(120000*Math.max(1,state.count)/state.order.length)));}
 const fitKey=[width,signature,state.cursor,chips.map(x=>x.textContent).join('|')].join('~');if(oz47RowFit.get(row)===fitKey)return;oz47RowFit.set(row,fitKey);
 const ordered=state.order.slice(state.cursor).concat(state.order.slice(0,state.cursor)),map=new Map(chips.map(c=>[c.dataset.ozPeerTopic,c]));
 // CSS order rather than moving links or replacing rows, preserving focus and click targets.
 for(const [i,id] of ordered.entries()){const chip=map.get(id);if(chip){chip.hidden=false;chip.style.order=String(i);chip.style.removeProperty('max-width');}}
 more.hidden=true;more.style.order=String(chips.length+1);for(const [index,id] of ordered.entries())map.get(id)?.classList.toggle("oz48-separator",index>0);
 const gap=parseFloat(getComputedStyle(row).columnGap)||0, widths=ordered.map(id=>map.get(id)?.getBoundingClientRect().width??0);
 if(widths.reduce((sum,v)=>sum+v,0)+gap*Math.max(0,chips.length-1)<=width+.5){state.count=chips.length;return;}
 more.hidden=false;more.textContent='+'+chips.length;
 let count=0,used=0;const reserve=more.getBoundingClientRect().width+(parseFloat(getComputedStyle(more).marginInlineStart)||0)+gap;
 for(const value of widths){const next=value+(count?gap:0);if(used+next+reserve>width+.5)break;used+=next;count++;}
 // Very narrow rows still expose the entire first label via its title / link.
 if(!count){count=1;const first=map.get(ordered[0]);first.style.maxWidth=Math.max(20,width-reserve)+'px';}
 state.count=count;more.textContent='+'+(chips.length-count);more.hidden=count===chips.length;
 const visible=new Set(ordered.slice(0,count));for(const chip of chips)chip.hidden=!visible.has(chip.dataset.ozPeerTopic);for(const [index,id] of ordered.entries())map.get(id)?.classList.toggle("oz48-separator",index>0);
 const hidden=ordered.slice(count).map(id=>map.get(id)?.textContent||id);more.title=hidden.join(' · ');more.setAttribute('aria-label',peerUi('moreTopics', {count:hidden.length, topics:hidden.join(', ')}));
}
setInterval(()=>{if(!document.hidden){for(const [key,state] of oz47Rotation)if(Date.now()-state.touched>600000)oz47Rotation.delete(key);for(const row of oz34PeerObservedRows)if(row.isConnected&&row.getClientRects().length)oz34FitPeerTopics(row);}},1000);
function oz34RefreshPeerPresence(root = document) {
  const api = window.OZPeers;
  if (!api?.presence) return;
  for (const element of root.querySelectorAll("[data-peer-presence]")) {
    const state = api.presence(element.dataset.presenceOwner, element.dataset.presenceKey || { context: element.dataset.presenceContext });
    if (!state) continue;
    const text = peerUi(state.online ? "online" : "offline"), label = element.querySelector(".oz-peer-status-label"),
      title = [state.contact ? peerUi("contact") : "", state.active ? peerUi("activeContext") : "", text, state.at ? ui067('lastSeen', {time:new Date(state.at).toLocaleString(Ih())}) : ""].filter(Boolean).join(" · ");
    element.classList.toggle("is-online", !!state.online);
    const avatar = element.closest(".oz-peer-card")?.querySelector(".oz-peer-avatar");
    if (avatar) { avatar.classList.toggle("is-online", !!state.online); avatar.title = title; }
    if (label && label.textContent !== text) label.textContent = text;
    element.title = title; element.setAttribute("aria-label", title);
  }
}
function oz34PreparePeerRows() {
  if (!oz34PeerObserver && document.getElementById("client-controls")) {
    oz34PeerResize = new ResizeObserver(entries => entries.forEach(entry => oz34FitPeerTopics(entry.target)));
    oz34PeerObserver = new MutationObserver(records => {
      if (records.some(record => [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 && (node.matches?.(".oz-peer-card,.oz-peer-relevants") || node.querySelector?.(".oz-peer-card,.oz-peer-relevants"))))) oz34QueuePeerRows();
    });
    oz34PeerObserver.observe(document.getElementById("client-controls"), { childList: true, subtree: true });
    document.fonts?.ready?.then(oz34QueuePeerRows);
    window.addEventListener("oz:private-change", () => oz34RefreshPeerPresence());
    window.addEventListener("oz:peers-presence", () => oz34RefreshPeerPresence());
    window.addEventListener("oz:language", () => oz34RefreshPeerPresence());
    window.addEventListener("offline", () => oz34RefreshPeerPresence());
    wt.addEventListener("status", () => oz34RefreshPeerPresence());
    Xs.addEventListener("change", () => { oz34PeerLabelGeneration++; oz34PeerLabels.clear(); oz34PeerLabelsPromise = void 0; oz34PreparePeerRows(); });
  }
  if (!oz34PeerLabelsPromise) {
    const generation = ++oz34PeerLabelGeneration;
    oz34PeerLabelsPromise = nn().then(catalog => {
      if (generation !== oz34PeerLabelGeneration) return;
      for (const [id, concept] of catalog.concepts) oz34PeerLabels.set(id, concept.reviewLabel);
      for (const chip of document.querySelectorAll("[data-oz-peer-topic]")) {
        const label = oz34PeerTopicLabel(chip.dataset.ozPeerTopic);
        if (label !== chip.textContent) { chip.textContent = label; chip.title = label; }
      }
      oz34QueuePeerRows();
    }).catch(() => { if (generation === oz34PeerLabelGeneration) oz34PeerLabelsPromise = void 0; });
  }
  oz34QueuePeerRows();
}
function oz34QueuePeerRows() {
  if (oz34PeerFrame) return;
  oz34PeerFrame = requestAnimationFrame(() => {
    oz34PeerFrame = 0;
    for (const row of oz34PeerObservedRows) if (!row.isConnected) { oz34PeerResize?.unobserve(row); oz34PeerObservedRows.delete(row); }
    for (const row of document.querySelectorAll(".oz-peer-relevants")) {
      if (!oz34PeerObservedRows.has(row)) { oz34PeerObservedRows.add(row); oz34PeerResize?.observe(row); }
      oz34FitPeerTopics(row);
    }
  });
}

const topicEdits053=new TopicEdits({
  storage:Fe, grantFor:(owner,topic)=>Ee.record(owner,topic), eligible:(owner,topic)=>Ee.canUpdate(owner,topic),
  apply:async (row,grant,valid)=>{
    await Ee.enrol(row.owner,row.topic,row.disclosure,grant.revision,valid,grant.identity,row.snapshot);
    rememberEnrolExpressions(row.owner,row.snapshot,grant.enrolSnapshot??Qg(grant.disclosure));
  },
  published:grant=>Ee.published053(grant)
});
function oz47PendingSnapshot(grant){return topicEdits053.local(grant);}
function oz47QueueTopic(owner,topic,grant,snapshot,disclosure){topicEdits053.edit(owner.id,topic,grant,snapshot,disclosure);}
function oz47RestoreTopics(){
  for(const owner of Le.owners)for(const grant of Ee.records(owner.id))topicEdits053.restore(grant,row=>Number.isFinite(row.due)&&Mn(row.disclosure,true)&&Go(row.snapshot));
  Ee.addEventListener("change",()=>{for(const id of topicEdits053.entries.keys())topicEdits053.check(id);});
}
import {extraAppCopy, extraTopicRows} from "./client-extra-copy.js";
function ozTopicRow(key) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (extraTopicRows[locale] || extraTopicRows.en)[key];
}
function ozTopicCount(raw) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  const forms = (extraTopicRows[locale] || extraTopicRows.en).count;
  const value = Number(raw);
  const numeric = Number.isFinite(value);
  const category = numeric ? new Intl.PluralRules(locale).select(value) : 'other';
  const formatted = numeric ? new Intl.NumberFormat(locale).format(value) : String(raw);
  return (forms[category] || forms.other).replace('{count}', () => formatted);
}
const labels053={
 ...extraAppCopy.labels053,
 en:["Visibility","Anonymous","JOIN","Publication pending","UPDATE","DISCONNECT","Save topic","ASK REVEAL","REVEAL REQUESTED","REVEAL","Cancel","Remove","Remove contact","A new introduction will be needed to send again.","Previously published","Earlier conversations","Bearing unknown","Stay anonymous","Request sent","ACCEPT AND JOIN"],
 he:["נראות","אנונימי","הצטרפות","ממתין לפרסום","עדכון","התנתקות","שמירת נושא","בקשת חשיפה","בקשת חשיפה התקבלה","חשיפה","ביטול","הסרה","הסרת איש קשר","כדי לשלוח שוב תידרש היכרות חדשה.","פורסם בעבר","שיחות קודמות","כיוון לא ידוע","להישאר אנונימי","הבקשה נשלחה","אישור והצטרפות"],
 ru:["Видимость","Анонимно","ВСТУПИТЬ","Ожидает публикации","ИЗМЕНИТЬ","ОТКЛЮЧИТЬСЯ","Сохранить тему","УЗНАТЬ ИМЯ","ЗАПРОС ИМЕНИ","РАСКРЫТЬ","Отмена","Удалить","Удалить контакт","Чтобы написать снова, потребуется новое знакомство.","Публиковалось ранее","Предыдущие беседы","Направление неизвестно","Остаться анонимным","Запрос отправлен","ПОДТВЕРДИТЬ И ВСТУПИТЬ"],
 hi:["दृश्यता","गुमनाम","जुड़ें","प्रकाशन लंबित","बदलें","अलग हों","विषय सहेजें","पहचान पूछें","पहचान का अनुरोध","पहचान बताएँ","रद्द करें","हटाएँ","संपर्क हटाएँ","फिर संदेश भेजने के लिए नया परिचय चाहिए।","पहले प्रकाशित","पिछली बातचीत","दिशा अज्ञात","गुमनाम रहें","अनुरोध भेजा गया","स्वीकार करें और जुड़ें"],
 es:["Visibilidad","Anónimo","UNIRSE","Publicación pendiente","EDITAR","DESCONECTAR","Guardar tema","PEDIR IDENTIDAD","IDENTIDAD SOLICITADA","REVELAR","Cancelar","Eliminar","Eliminar contacto","Para volver a escribir se necesita otra presentación.","Publicado anteriormente","Conversaciones anteriores","Rumbo desconocido","Seguir en el anonimato","Solicitud enviada","ACEPTAR Y UNIRSE"],
 pt:["Visibilidade","Anônimo","ENTRAR","Publicação pendente","EDITAR","DESCONECTAR","Salvar tópico","PEDIR IDENTIDADE","IDENTIDADE SOLICITADA","REVELAR","Cancelar","Remover","Remover contato","Uma nova apresentação será necessária para enviar novamente.","Publicado anteriormente","Conversas anteriores","Direção desconhecida","Continuar anônimo","Solicitação enviada","ACEITAR E ENTRAR"],
 ja:["公開範囲","匿名","参加","公開待ち","編集","退出","トピックを保存","開示を依頼","開示の依頼","開示する","キャンセル","削除","連絡先を削除","再び送信するには新たな紹介が必要です。","過去の公開情報","以前の会話","方位不明","匿名のまま","依頼済み","確定して参加"],
 ko:["공개 범위","익명","참여","게시 대기 중","수정","나가기","주제 저장","공개 요청","공개 요청 받음","공개","취소","삭제","연락처 삭제","다시 보내려면 새로운 소개가 필요합니다.","이전 공개 정보","이전 대화","방향 알 수 없음","익명 유지","요청 전송됨","확인하고 참여"],
 zh:["可见性","匿名","加入","等待发布","编辑","退出","保存话题","请求公开身份","收到身份公开请求","公开","取消","移除","移除联系人","再次发送消息需要重新介绍。","以前发布","以前的对话","方向未知","保持匿名","请求已发送","确认并加入"]
};
const labelKeys053="visibility anonymous join pending update disconnect saveTopic ask requested reveal cancel remove removeContact removeMessage previous history bearing stay sent acceptJoin".split(" ");
function ui053(key){return (labels053[Ih().split("-")[0]]??labels053.en)[labelKeys053.indexOf(key)];}
function confirmRemove053(anchor,name,remove){
 const dialog=oz46Dialog(anchor,ui053("removeContact"),`<p><bdi>${K(name)}</bdi> · ${K(ui053("removeMessage"))}</p><button type="button" data-remove-confirm data-oz-danger>${K(ui053("remove"))}</button>`,async(button,d)=>{
   if(!button.hasAttribute("data-remove-confirm")||button.disabled)return;
   button.disabled=true;try{await remove();d.close();}catch(error){ct(error.message);button.disabled=false;}
 });
 dialog.classList.add("oz-confirm-dialog");
 const cancel=dialog.querySelector("[data-oz46-close]");cancel.textContent=ui053("cancel");cancel.focus();
}
// Use the same client confirmation surface for peer history deletion. The
// existing localized warning and deletion operation retain their meaning.
function confirmDeletePeer092(anchor,remove){
 const dialog=oz46Dialog(anchor,ozPeerDetail("deletePeer"),`<p>${K(ozPeerDetail("deleteConfirm"))}</p><button type="button" data-confirm-delete-peer>${K(ozPeerDetail("deletePeer"))}</button>`,async(button,d)=>{
   if(!button.hasAttribute("data-confirm-delete-peer")||button.disabled)return;
   button.disabled=true;
   try{await remove();d.close();}catch(error){ct(error.message);button.disabled=false;}
 });
 dialog.classList.add("oz-confirm-dialog");
 const cancel=dialog.querySelector("[data-oz46-close]");cancel.textContent=ui053("cancel");cancel.focus();
 return dialog;
}
const gamebarExpressionKeys = {
  iam: {label: 'iAm', all: 'allMoods', share: 'shareIAm'},
  want: {label: 'iWant', all: 'allIntentions', share: 'shareIWant'},
  emojis: {label: 'myEmojis', all: 'allEmojis', share: 'shareEmojis'}
};
const gamebarExpressionLabel = field => ui067(gamebarExpressionKeys[field].label);

function oz55BarChips(valuesFor, attribute, enabled = true, fields = ['iam', 'want', 'emojis']) {
  const empty = {iam: '○', want: '◇', emojis: '☺'};
  return fields.map(field => {
    const options = zn(field, true);
    const values = (valuesFor(field) ?? []).map(value => {
      const option = options.find(item => item.id === value) ?? (field === 'emojis' ? null : localizedExpression(field, value));
      return {label: option?.label ?? value, glyph: option?.emoji ?? value, text: !option?.emoji && field !== 'emojis'};
    });
    const label = [gamebarExpressionLabel(field), ...values.map(value => value.label)].join(' · ');
    const content = values.length ? values.map(value =>
      `<span aria-hidden="true"${value.text ? ' class="oz-hud-text" dir="auto"' : ''}>${K(value.glyph)}</span>`).join('') :
      `<span aria-hidden="true">${empty[field]}</span>`;
    return `<button type="button" class="oz47-hud-chip oz55-hud-chip${values.length ? '' : ' oz55-empty-chip'}" ${attribute}="${field}" aria-label="${K(label)}" title="${K(label)}" aria-haspopup="dialog"${enabled ? '' : ' disabled'}>${content}</button>`;
  }).join('');
}
// Empty legacy Spot snapshots inherit the current Persona. Explicit non-empty
// overrides and disclosure toggles remain untouched. Inheritance is local only.
function oz55SpotSnapshot(source,owner,link){
 const defaults=oo(owner),snapshot=source?.snapshot?On(source.snapshot):defaults;
 snapshot.oz46Overrides??={};
 for(const field of ['iam','want','emojis']){
  if(!snapshot[field]?.length||snapshot.oz46Overrides[field]===false||snapshot.oz46Overrides[field]===undefined&&link?.follows?.includes(field)){
   snapshot[field]=[...defaults[field]];snapshot.oz46Overrides[field]=false;
  }
 }
 return snapshot;
}
function topicEditorSnapshot(grant) {
  const stored=oz47PendingSnapshot(grant)??grant.enrolSnapshot;
  const draft=stored?On(stored):Qg(grant.disclosure);
  Object.assign(draft, topicPinBinding081(stored?.pinWorkspace?stored:grant));
  return draft;
}
// ODIGO-002: context-bound state, stable positions, one selection path.
let oz103WingRoute=location.hash,oz103PreviousOrder=[],oz103FitQueued=false,oz103DiscoveryKey='';
const oz103WingStates=new Map(),oz103SpotDrafts=new Map();
function oz102WingKey(owner,kind,context=''){return JSON.stringify([owner,kind,context]);}
function oz103SyncWingRoute(){
 if(oz103WingRoute===location.hash)return;
 oz103WingRoute=location.hash;oz103DiscoveryKey='';
 for(const [key,state] of oz103WingStates){if(state.route!==location.hash)oz103WingStates.delete(key);}
}
addEventListener('hashchange',()=>{oz103SyncWingRoute();oz103ScheduleFit();});
function oz103WingState(key,values,openDefault=false){
 oz103SyncWingRoute();
 let state=oz103WingStates.get(key);
 if(!state){const known=fd.flat(),previous=oz103PreviousOrder.filter(id=>known.includes(id)),order=[...new Set([...previous,...known])];state={open:!!openDefault,order,initial:new Set(values??[]),fitted:false,route:location.hash};oz103WingStates.set(key,state);}
 return state;
}
// Real measured capacity, not a fixed number of chips. Toggle events never
// change the composed order. Prefer previous positions when all selections fit.
function oz103FitCompact(compact){
 if(!compact?.isConnected||!compact.clientWidth)return;
 const wing=compact.closest('.oz102-role-wing'),state=oz103WingStates.get(wing.dataset.oz102Wing);if(!state)return;
 let buttons=[...compact.children];const widths=new Map();
 for(const b of buttons){b.hidden=false;widths.set(b.dataset.oz103Role,b.getBoundingClientRect().width);}
 const gap=parseFloat(getComputedStyle(compact).columnGap)||0,room=compact.clientWidth;
 const fits=order=>{let used=0,count=0;for(const id of order){const next=(widths.get(id)??0)+(count?gap:0);if(used+next>room+.5)break;used+=next;count++;}return count;};
 if(!state.fitted){const visible=new Set(state.order.slice(0,fits(state.order)));if([...state.initial].some(id=>!visible.has(id))){state.order=[...state.order.filter(id=>state.initial.has(id)),...state.order.filter(id=>!state.initial.has(id))];const byId=new Map(buttons.map(b=>[b.dataset.oz103Role,b]));state.order.forEach(id=>compact.append(byId.get(id)));buttons=[...compact.children];}state.fitted=true;oz103PreviousOrder=[...state.order];}
 const count=fits(state.order);buttons.forEach((b,i)=>{b.hidden=i>=count;});
}
const oz103Resize=new ResizeObserver(entries=>{for(const item of entries)oz103FitCompact(item.target);});
const oz103Observed=new WeakSet();
function oz103ScheduleFit(){if(oz103FitQueued)return;oz103FitQueued=true;requestAnimationFrame(()=>{oz103FitQueued=false;for(const compact of document.querySelectorAll('.oz103-compact')){if(!oz103Observed.has(compact)){oz103Observed.add(compact);oz103Resize.observe(compact);}oz103FitCompact(compact);}});}
const oz103RoleFilterCopy={en:['Clear','All','No matching Role evidence yet'],he:['נקה','הכול','אין עדיין התאמת תפקידים'],ru:['Очистить','Все','Нет подтверждённых совпадений ролей'],es:['Limpiar','Todos','Sin coincidencias de roles confirmadas'],pt:['Limpar','Todos','Ainda sem correspondências de papéis'],hi:['साफ़ करें','सभी','भूमिकाओं का मिलान अभी नहीं मिला'],ja:['クリア','すべて','一致するロール情報はまだありません'],ko:['해제','모두','일치하는 역할 정보가 아직 없습니다'],zh:['清除','全部','暂无匹配的角色信息'],de:['Leeren','Alle','Noch keine bestätigten Rollenübereinstimmungen'],fr:['Effacer','Tout','Aucun rôle correspondant confirmé'],it:['Azzera','Tutti','Nessun ruolo corrispondente confermato'],pl:['Wyczyść','Wszystkie','Brak potwierdzonych dopasowań ról'],uk:['Очистити','Усі','Немає підтверджених збігів ролей'],nl:['Wissen','Alle','Nog geen bevestigde rolmatches'],el:['Εκκαθάριση','Όλοι','Δεν έχουν επιβεβαιωθεί αντίστοιχοι ρόλοι'],cs:['Vymazat','Vše','Zatím žádné potvrzené shody rolí'],sv:['Rensa','Alla','Inga bekräftade rollmatchningar ännu']};
function oz103Copy(){return oz103RoleFilterCopy[Ih().split('-')[0]]??oz103RoleFilterCopy.en;}
function oz102RoleContents(values,attrs,state,filter=false){
 const selected=new Set(values??[]),known=fd.flat();state??={order:known};
 const button=id=>oz51RoleText(id,selected.has(id),{...attrs(id),'oz103-role':id});
 const copy=filter?oz103Copy():[];
 return `<summary><span class="oz102-role-label">${K(ui067('roles'))}</span><span class="oz103-compact">${state.order.map(button).join('')}</span>${filter?`<span class="oz103-filter-actions"><button type="button" data-oz103-role-filter="clear">${K(copy[0])}</button><button type="button" data-oz103-role-filter="all">${K(copy[1])}</button></span>`:''}<svg class="oz102-wing-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></summary><div class="oz102-role-grid">${fd.map(group=>`<div class="oz102-role-family">${group.map(button).join('')}</div>`).join('')}</div>`;
}
function oz103WingMarkup(values,owner,kind,attrs,context=''){const key=oz102WingKey(owner,kind,context),state=oz103WingState(key,values,true);if(kind==='topic-editor')state.route='#enrol';else if(kind==='spot-editor'&&!['#spot-draft','#enrol'].includes(location.hash)&&!location.hash.startsWith('#spot-configure/'))state.route=context?'#enrol':'#spot-draft';oz103ScheduleFit();return `<details class="oz102-role-wing" data-oz102-wing="${K(key)}"${state.open?' open':''}>${oz102RoleContents(values,attrs,state)}</details>`;}
function oz102EditorWing(values,owner,kind,context=''){return oz103WingMarkup(values,owner,kind,id=>({field:'roles',value:id}),context);}
// Native summary keyboard and pointer activation, with interactive compact
// buttons exempted from the disclosure's default toggle action.
document.addEventListener('click',event=>{const summary=event.target.closest?.('.oz102-role-wing>summary');if(!summary||event.defaultPrevented)return;const wing=summary.parentElement;if(event.target.closest('button')){event.preventDefault();return;}event.preventDefault();wing.open=!wing.open;const state=oz103WingStates.get(wing.dataset.oz102Wing);if(state)state.open=wing.open;if(wing.open)requestAnimationFrame(()=>{if(wing.isConnected&&wing.open)wing.scrollIntoView({block:'nearest',inline:'nearest'});});oz103ScheduleFit();},true);
function oz102ChangeRole(values,roleId,change){if(!fd.flat().includes(roleId))return;const next=oz46ToggleRole(values??[],roleId);oz46Remember('roles',next);return change(next);}
function oz103RenderWing(node,key,values,change,{open=false,filter=false}={}){
 const state=oz103WingState(key,values,open),changed=node.dataset.oz102Wing!==key;node.dataset.oz102Wing=key;
 if(changed||node.open!==state.open)node.open=state.open;
 const selected=new Set(values??[]),signature=JSON.stringify([key,Ih(),filter]);
 if(node.dataset.draw!==signature){node.innerHTML=oz102RoleContents(values,id=>({rolepick:id}),state,filter);node.dataset.draw=signature;}
 // Update only pressed states in-place. Do not destroy the target under the cursor.
 for(const button of node.querySelectorAll('[data-oz103-role]')){const pressed=String(selected.has(button.dataset.oz103Role));if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);}
 node.onclick=event=>{const button=event.target.closest('button');if(!button||node.hidden)return;const roleId=button.dataset.rolepick,action=button.dataset.oz103RoleFilter;if(roleId||action)change(roleId,action);};
 oz103ScheduleFit();
}
function oz93RoleSummary(id,before,values,change,visible=true,autoOpen=false){
 let node=document.getElementById(id);const parent=before.closest('#topic,#spot-detail')||before.parentElement;
 if(!node){node=document.createElement('details');node.id=id;node.className='oz102-role-wing';parent.append(node);}
 if(node.parentNode!==parent)parent.append(node);node.hidden=!visible;if(!visible)return;
 const key=oz102WingKey(Le.owner?.id,id,location.hash);
 oz103RenderWing(node,key,values,change,{open:autoOpen});
}
function oz103SpotDraft(owner,id){const key=JSON.stringify([owner.id,id]);let values=oz103SpotDrafts.get(key);if(!values){values=[...oo(owner).roles];oz103SpotDrafts.set(key,values);if(oz103SpotDrafts.size>128)oz103SpotDrafts.delete(oz103SpotDrafts.keys().next().value);}return values;}
function oz103SetSpotDraft(owner,id,values){oz103SpotDrafts.set(JSON.stringify([owner.id,id]),[...values]);}
// CLIENT-100: prospective controls are a private, owner/topic-scoped draft.
const oz100Prejoin=new Map();
const oz100PrejoinKey=(owner,topic)=>JSON.stringify([owner.id,topic.source,topic.key]);
function oz100PrejoinDraft(owner,topic){
 const key=oz100PrejoinKey(owner,topic);let draft=oz100Prejoin.get(key);
 if(!draft){const defaults=newTopicEditorSnapshot(owner,Le.interests);draft={presentation:defaults.presentation,roles:[...defaults.roles]};oz100Prejoin.set(key,draft);if(oz100Prejoin.size>128)oz100Prejoin.delete(oz100Prejoin.keys().next().value);}
 return draft;
}
function oz100IsVisitor(owner,topic){return Ye().screen==='topic'&&Le.owner?.id===owner.id&&Le.selected?.source===topic.source&&Le.selected?.key===topic.key&&!Ee.record(owner.id,topic)?.intended;}
function oz100PrejoinChange(owner,topic,apply){if(!oz100IsVisitor(owner,topic))return;apply(oz100PrejoinDraft(owner,topic));oz47RenderTopicBar(owner,topic,false);}
function oz097TopicCurrent(owner,topic){
 return Ye().screen==='topic'&&Le.owner===owner&&Le.selected===topic&&Ee.canUpdate(owner.id,topic)?Ee.record(owner.id,topic):null;
}
function oz097TopicChange(owner,topic,change,operation){
 const grant=oz097TopicCurrent(owner,topic);if(!grant||operation!==undefined&&grant.operation!==operation)return false;
 try{
  const draft=topicEditorSnapshot(grant);change(draft);
  const snapshot=bc(draft,owner),disclosure=Jn(ro(snapshot,snapshot.personaName??owner.name),owner.id,topic.source==='semantic'?topic.key:undefined,snapshot.badge);
  if(!Mn(disclosure,true))throw Error(ui067('checkSelectedFields'));
  oz47QueueTopic(owner,topic,grant,snapshot,disclosure);oz47RenderTopicBar(owner,topic,true);return true;
 }catch(error){ct(error.message);return false;}
}
function oz097TopicParticipation(owner,topic,grant){
 let host=Q('oz097-topic-participation');if(!host){host=document.createElement('div');host.id='oz097-topic-participation';host.className='hud097-participation';Q('topic-people').before(host);}
 const editable=!!grant&&!!oz097TopicCurrent(owner,topic),visitor=oz100IsVisitor(owner,topic);host.hidden=!(editable||visitor);
 // Retain the real groups on the host whenever they are not in a desktop HUD slot.
 const draft=editable?topicEditorSnapshot(grant):visitor?oz100PrejoinDraft(owner,topic):null;
 for(const [id,field,title,options] of [
  ['oz098-topic-mode','mode',ui067('mode'),[['VIRTUAL',ui067('virtualMode'),'virtualMode'],['IRL',ui067('physicalMode'),'physicalMode']]],
  ['oz098-topic-visibility','presentation',ui053('visibility'),[['anonymous',ui053('anonymous'),'053.anonymous'],['persona',owner.name]]]
 ]){
  let group=Q(id);if(!group){group=document.createElement('div');group.id=id;group.className='hud097-settings';host.append(group);}
  const visible=editable||visitor&&field==='presentation';group.hidden=!visible;if(!visible)continue;
  const html=`<span>${K(title)}</span>${Nf(field,options,draft[field])}`;
  if(group.dataset.draw!==html){group.innerHTML=html;group.dataset.draw=html;}
  group.onclick=event=>{const button=event.target.closest('button[data-field]');if(!button||button.disabled||button.dataset.field!==field)return;const value=button.dataset.value;if(!options.some(option=>option[0]===value))return;
   if(visitor)oz100PrejoinChange(owner,topic,d=>{d.presentation=value;});else oz097TopicChange(owner,topic,d=>{d[field]=value;if(field==='presentation')d.personaName=owner.name;},grant.operation);
  };
 }
}
function oz47RenderTopicBar(owner,topic,enrolled){
 const bar=Q('oz47-topic-gamebar');
 let expressions=Q('oz75-topic-expressions');
 bar.hidden=!enrolled||Ye().screen!=='topic';
 const grant=!bar.hidden&&Ee.record(owner.id,topic),visitor=oz100IsVisitor(owner,topic);
 oz93RoleSummary('oz93-topic-roles',Q('topic-people'),grant?topicEditorSnapshot(grant).roles:visitor?oz100PrejoinDraft(owner,topic).roles:[],roleId=>{
  if(Ye().screen!=='topic'||Le.owner?.id!==owner.id||Le.selected!==topic)return;
  if(oz100IsVisitor(owner,topic)){oz102ChangeRole(oz100PrejoinDraft(owner,topic).roles,roleId,roles=>oz100PrejoinChange(owner,topic,d=>{d.roles=[...roles];}));return;}
  if(!grant||!Ee.canUpdate(owner.id,topic))return;
  oz102ChangeRole(topicEditorSnapshot(Ee.record(owner.id,topic)??grant).roles,roleId,roles=>oz097TopicChange(owner,topic,draft=>{draft.roles=roles;},grant.operation));
 },Ye().screen==='topic'&&(!!grant||visitor),visitor);
 const roleSummary=Q('oz93-topic-roles');if(roleSummary)roleSummary.dataset.oz100Prejoin=String(visitor);
 oz097TopicParticipation(owner,topic,grant);oz101HideControl(owner,topic);
 if(!grant){bar.hidden=true;if(expressions)expressions.hidden=true;const edit=Q('oz098-topic-edit');if(edit)edit.hidden=true;return;}
 // Keep one live expression host. HUD relocates it; UPDATE stays with Topic actions.
 if(!expressions){expressions=document.createElement('div');expressions.id='oz75-topic-expressions';expressions.className='oz47-topic-hud';bar.prepend(expressions);}
 expressions.hidden=false;
 const draft=topicEditorSnapshot(grant), html=oz55BarChips(field=>oz46ExprValues(draft,owner,field),'data-oz47-hud');
 if(expressions.dataset.draw!==html){expressions.innerHTML=html;expressions.dataset.draw=html;}
 let update=Q('oz098-topic-edit')||bar.querySelector('[data-oz47-hud-full]');
 if(!update){update=document.createElement('button');update.type='button';update.setAttribute('data-oz47-hud-full','');bar.append(update);}
 update.id='oz098-topic-edit';update.hidden=false;update.setAttribute('aria-label',oz098Text('edit'));update.textContent=oz098Text('edit');
 const currentContext=()=>Ye().screen==='topic'&&Le.owner?.id===owner.id&&Le.selected===topic&&Ee.canUpdate(owner.id,topic);
 update.onclick=()=>{if(currentContext())Q('topic-tune').click();};
 expressions.onclick=event=>{
  event.stopPropagation();
  const button=event.target.closest('button[data-oz47-hud]');
  if(!button||button.disabled||!currentContext())return;
  const field=button.dataset.oz47Hud,current=Ee.record(owner.id,topic);if(!field||!current)return;
  const opts=zn(field),limit=field==='emojis'?5:3;
  let values=oz46ExprValues(topicEditorSnapshot(current),owner,field).slice();
  const render=()=>pn(opts.map(x=>Ai(x,values.includes(x.id),{value:x.id},field==='emojis',values.length>=limit&&!values.includes(x.id))).join(''),field==='emojis');
  oz46Dialog(button,gamebarExpressionLabel(field),render(),(node,dialog)=>{
   const value=node.dataset.value;if(!value)return;
   const latest=currentContext()&&Ee.record(owner.id,topic);
   if(!latest){dialog.close();return;}
   // Rebase on the latest pending snapshot, preserving changes to other fields.
   const snapshot=topicEditorSnapshot(latest);values=oz46ExprValues(snapshot,owner,field).slice();
   if(values.includes(value))values=values.filter(v=>v!==value);else if(values.length<limit)values.push(value);else return;
   oz46SetExpression(snapshot,owner,field,values);const revised=bc(snapshot,owner),disclosure=Jn(ro(revised,revised.personaName??owner.name),owner.id,topic.source==='semantic'?topic.key:void 0,revised.badge);
   if(!Mn(disclosure,true))return;oz47QueueTopic(owner,topic,latest,revised,disclosure);oz47RenderTopicBar(owner,topic,true);
   for(const tile of dialog.querySelectorAll('[data-value]')){tile.setAttribute('aria-pressed',String(values.includes(tile.dataset.value)));tile.disabled=values.length>=limit&&!values.includes(tile.dataset.value);}
  });
 };
}

function oz48DirectPeers(owner,events){
 const out=new Map();
 for(const event of events){
   const key=canonical053(owner,"scope:"+uu(event)),previous=out.get(key);
   if(!previous||event.at>previous.at||event.at===previous.at&&event.sequence>previous.sequence)out.set(key,event);
 }
 return [...out.values()];
}
function oz48TopicUrl(topic){return topic.source==='semantic'?new URL(ozRuntime.appURL('?topic='+encodeURIComponent(topic.key))).href:new URL(ozRuntime.appURL($n(topic))).href;}
const ozTopicText = key => topicCopy(Ih(),key);
const oz48CopyState=new Map();
function oz48CopyFeedback(button,url){
 const key=url,until=Date.now()+2000;oz48CopyState.set(key,until);
 const refresh=()=>{for(const node of document.querySelectorAll('[data-oz47-copy],#oz48-footer-cc'))if(node.dataset.oz47Copy===key){const copied=(oz48CopyState.get(key)??0)>Date.now();node.classList.toggle('oz48-copied',copied);node.setAttribute('aria-label',copied?ozTopicText('copied'):ozTopicText('copy'));}};
 refresh();setTimeout(()=>{if(oz48CopyState.get(key)===until){oz48CopyState.delete(key);refresh();}},2000);
}
function oz48CopyTopic(button,topic,enrolled){const url=oz48TopicUrl(topic),text=`🌐 ${ozTopicText(enrolled?'joinClipboard':'foundClipboard')}\n\n✨ ${topic.label}\n\n${url}`;
 return navigator.clipboard.writeText(text).then(()=>oz48CopyFeedback(button,url)).catch(error=>ct(error.message));}
function oz48Footer(topic,enrolled){const url=oz48TopicUrl(topic),cc=Q('oz48-footer-cc'),link=Q('oz48-footer-url');cc.dataset.oz47Copy=url;link.href=url;cc.classList.toggle('oz48-copied',(oz48CopyState.get(url)??0)>Date.now());cc.onclick=()=>void oz48CopyTopic(cc,topic,enrolled);}
function oz47RelevantPeers(owner,topic,direct,filter){
 const target=oz47TopicId(fn(topic)),directKeys=new Set(),directTokens=new Set(direct.map(x=>x.token));
 const all=Ft.memory.active(owner);
 for(const peer of all)if(peer.contexts.some(row=>directTokens.has(row.event.token)||(!ds(row.event)&&Ft.memory.current(row)&&row.event.source===topic.source&&row.event.key===topic.key)))directKeys.add(peer.key);
 const out=new Map();
 for(const peer of all){if(directKeys.has(peer.key)||mt.isBlocked(owner,peer.key))continue;
 const matching=peer.contexts.filter(row=>!row.recoveryOnly&&row.event.action==='upsert'&&(oz46KnownEvent(row)?.relevants??[]).some(id=>oz47TopicId(id)===target)&&(!filter?.enabled||bh(row.event,filter)));
 if(!matching.length)continue;
 matching.sort((a,b)=>Number(Ft.memory.current(b))-Number(Ft.memory.current(a))||oz45StableCompare(a.context,b.context));
 const sample=matching[0],conversation=mt.relationship(owner,peer.key).contact,status=window.OZPeers?.presence(owner,peer.key)??{online:peer.online,at:peer.lastSeen};out.set(peer.key,{key:peer.key,sample,conversation,status});}
 return [...out.values()].sort((a,b)=>oz45PeerOrder(oz45PeerListOrder(a),oz45PeerListOrder(b)));
}
function oz47InviteRow(topic,enrolled,question,earned){
 const url=oz48TopicUrl(topic);
 return `<div class="oz47-empty-actions"><div class="oz47-action-row"><span>${K(ozTopicText(enrolled?'joinLabel':'foundLabel'))}</span><a class="oz47-subtle" href="${K(url)}" target="_blank" rel="noopener noreferrer">↗ URL</a><button type="button" data-oz47-copy="${K(url)}" class="oz47-subtle oz48-cc${(oz48CopyState.get(url)??0)>Date.now()?' oz48-copied':''}" aria-label="${K(ozTopicText('copy'))}"><span class="oz48-cc-label">⧉ CC</span><span class="oz48-cc-check" aria-hidden="true">✓</span></button><button type="button" data-oz47-invite class="oz47-strong">${K(ozTopicText('invite'))}</button></div>${question?`<div class="oz47-action-row"><span>${K(ozTopicText(earned?'challengePrompt':'earnPrompt'))}</span><button type="button" class="oz47-strong" ${earned?'data-oz47-challenge':`data-questions="${K(topic.key)}" data-context="${K(question)}" data-topic-label="${K(topic.label)}"`}>${K(ozTopicText(earned?'challenge':'qualify'))}</button></div>`:''}</div>`;
}
function db(t,e,n,s=t.length,i=false,o='Disconnected',r,extras){
 const now=Date.now();t=t.slice().sort((a,b)=>oz45PeerOrder({key:a.token,name:a.expression?.name,online:true,at:a.at},{key:b.token,name:b.expression?.name,online:true,at:b.at},now));
 const relevant=extras?.relevant??[],head=`<div class="oz-people-head"><strong>${K(ozTopicText('people'))}</strong>${t.length?`<span>${t.length}</span>`:''}</div>`;
 const people=t.length?`<div class="oz-people-list">${t.map(l=>pr(l,e,{send:r?.get(l)})).join('')}</div>`:'';
 const related=relevant.length?`<div class="oz-people-head oz47-relevant-head"><strong>${K(ozTopicText('relevant'))}</strong><span>${relevant.length}</span></div><div class="oz-people-list">${relevant.map(peer=>pr(oz46KnownEvent(peer.sample),e,{owner:extras.owner,key:peer.key,context:peer.sample.context,anonymous:!peer.sample.event.expression?.name,at:peer.status.at,online:peer.status.online,active:peer.status.active,contact:peer.status.contact,conversation:peer.conversation,relevantActions:true})).join('')}</div>`:'';
 return head+people+(!t.length&&extras?oz47InviteRow(extras.topic,extras.enrolled,extras.question,extras.earned):'')+related;
}


function Rd(t, e, n) {
  const s = t.relation(e, n),text=spotText054(Ih());
  return s?.imported ? ozTopicText("enrolToUse") : s?.state === "observer" ? text.visitorMode : s?.state === "participant" ? t.pinHeld(s) ? spotPinText("paused") : text.memberMode : text.notEnrolled;
}

function oz54OwnSpot(store, spot, owner) {
  const link=store.relation(spot.id,owner);
  return !!link?.author&&!link.deleted;
}
function oz54MemberSpot(store, spot, owner) {
  const link=store.relation(spot.id,owner);
  return !!link&&!link.deleted&&(link.state==="participant"||link.state==="observer"&&link.saved&&!!link.grant);
}
function renderSpotRow(store, spot, owner, memberCount, {muted = false, index, proximity} = {}) {
  const info=store.info(spot),link=store.relation(spot.id,owner),own=oz54OwnSpot(store,spot,owner),text=spotText054(Ih());
  const pin=own&&link.pinWorkspace===pins.workspaceId?pins.list().find(row=>row.id===link.pinId):null;
  const count=own?store.visitorCount?.(spot.id,owner):undefined;
  const visitors=own?`<span class="oz54-spot-visitors" title="${K(Number.isFinite(count)?text.visitors:text.unknown)}">${Number.isFinite(count)?count:'—'} ${K(text.visitors)}</span>`:'';
  const members=own&&memberCount!==undefined?`<span class="oz54-spot-members">${memberCount} ${K(text.members)}</span>`:'';
  const heat=`<span class="oz50-topic-heat" data-oz54-spot-heat="${K(spot.id)}" dir="ltr" role="img" aria-label="${K(ozEntryMessage('spotHeat'))}">${'<span aria-hidden="true"></span>'.repeat(6)}</span>`;
  const detail = pin?.name ?? proximity;
  return `<div class="oz54-spot-row${own?' oz54-spot-owned':''}${muted?' oz54-spot-muted':''}" data-oz54-spot-row="${K(spot.id)}" data-oz54-label="${K(info.title)}" data-oz54-owned="${Number(own)}" role="listitem"><button type="button" class="oz54-spot-open" data-spot="${K(spot.id)}" aria-label="${K(info.title)}">${index?`<span class="oz54-radar-number" aria-hidden="true">${index}</span>`:'<span class="oz54-spot-symbol" aria-hidden="true">⌖</span>'}<span class="oz54-spot-title"><strong dir="auto">${K(info.title)}</strong>${detail?`<small dir="auto">${K(detail)}</small>`:''}</span></button><div class="oz54-spot-trailing">${visitors}${members}${own?`<button type="button" class="oz54-spot-edit" data-spot-edit="${K(spot.id)}" aria-label="${K(text.edit+' '+info.title)}">${K(text.edit)}</button>`:''}${heat}</div></div>`;
}

const fb = t => t === "moods" ? "iam" : t === "intentions" ? "want" : "emojis";

function localizedRole(id) { return creativeRole(id, Ih(), jn(id)); }
function localizedExpression(family, id) { return creativeOption(family, Co(family, id), Ih()); }
function refreshCreativeDialogs() {
  for (const node of document.querySelectorAll('dialog[open] [data-oz-creative-family]')) {
    const family = node.dataset.ozCreativeFamily, id = node.dataset.ozCreativeId;
    if (family === 'roles') { const label = localizedRole(id); node.textContent = label; node.title = label; continue; }
    const option = localizedExpression(family, id); if (!option) continue;
    node.title = option.description ?? option.meaning ?? option.label;
    node.setAttribute('aria-label', option.label);
    const label = node.querySelector('.oz-tile-name'); if (label) label.textContent = option.label;
  }
}
window.addEventListener('oz:language', refreshCreativeDialogs);
function zn(t, e = !1) {
  return t === "emojis" ? Hc.map(([n, s]) => ({
    id: n,
    label: s,
    emoji: n
  })) : e ? [{
    id: "neutral",
    label: "Neutral",
    emoji: "○"
  }, ...cf[t].map(option => ({...creativeOption(t, option, Ih()), creativeFamily:t}))] : cf[t].map(option => ({...creativeOption(t, option, Ih()), creativeFamily:t}));
}

function qu(t, e) {
  return (t.emoji ? `<span class="oz-tile-icon" aria-hidden="true">${K(t.emoji)}</span>` : "") + (e ? "" : `<span class="oz-tile-name">${K(t.label)}</span>`);
}

function Kg(t) {
  return Object.entries(t).map(([e, n]) => ` data-${e}="${K(n)}"`).join("");
}

function Ai(t, e, n, s = !1, i = !1) {
  if (t.creativeFamily) t = {...(localizedExpression(t.creativeFamily, t.id) ?? t), creativeFamily:t.creativeFamily};
  const o = t.description ?? t.meaning ?? t.label;
  return `<button type="button" class="oz-tile${s ? " oz-icon-tile" : ""}"${Kg(n)}${t.creativeFamily ? ` data-oz-creative-family="${K(t.creativeFamily)}" data-oz-creative-id="${K(t.id)}"` : ""}
    aria-pressed="${e}" aria-label="${K(t.label)}" title="${K(o)}"${i ? " disabled" : ""}>${qu(t, s)}</button>`;
}

function Tr(t, e, n, s = !1, i = !1, o = "") {
  return `<label class="oz-tile${s ? " oz-icon-tile" : ""}" title="${K(t.description ?? t.meaning ?? t.label)}"><input type="checkbox"
    class="oz-tile-input"${Kg(n)} value="${K(t.id)}" aria-label="${K(t.label)}"${e ? " checked" : ""}${i ? " disabled" : ""}>${o || qu(t, s)}</label>`;
}

function pn(t, e = !1, n = !1) {
  return `<div class="oz-tiles${e ? " oz-icon-grid" : n ? " oz-compact-grid" : ""}">${t}</div>`;
}

function Fr(t, e, n = !1) {
  return e.length ? e.map(s => {
    const i = t.find(o => o.id === s) ?? {
      label: s
    };
    return `<span class="oz-summary-chip" title="${K(i.label)}"${n ? ` role="img" aria-label="${K(i.label)}"` : ""}>${qu(i, n)}</span>`;
  }).join("") : `<span class="pf-empty">${K(profileText("notSet"))}</span>`;
}

function vc(t, e = !1, n = !1) {
  return `<input type="checkbox" class="oz-switch" role="switch" ${t}${e ? " checked" : ""}${n ? " disabled" : ""}>`;
}

const Ba = {
  get moods() { return zn("iam", !0); },
  get intentions() { return zn("want", !0); },
  get emojis() { return zn("emojis"); }
};

function ki(t, e) {
  if (e === "neutral") return "Neutral";
  const n = Co(t === "moods" ? "iam" : "want", e);
  return n ? n.emoji + " " + n.label : e;
}

function localizedKi(family, id) {
  if (id === 'neutral') return 'Neutral';
  const option = localizedExpression(family === 'moods' ? 'iam' : 'want', id);
  return option ? option.emoji + ' ' + option.label : id;
}
function hr(t, e) {
  const n = [];
  for (const [r, a] of Object.entries(t.fields || {})) {
    if (!Object.hasOwn(Yn, r)) continue;
    const c = Array.isArray(a) ? a : [a],
      l = r === "gender" || r === "age" ? profileFacetChoice(r, c[0] ?? "") : profileFacetName(r),
      d = r === "relationship" && En(c) ? " · " + fixedNotice(Ih(), "conflict") : "";
    n.push([l, c.map(u => Fc(r, u)).join(" · ") + d]);
  }
  const s = (t.interests ?? []).map(r => ({id:r.id,label:oz34PeerTopicLabel(r.id,e,r.label)}));
   t.spots?.length && n.push(["Spots", t.spots.map(r => r.label).join(" · ")]);
  const i = t.roles ?? (t.role ? [t.role] : []);
  i.length && n.push(["Opportunity role", i.map(localizedRole).join(" · ")]), n.push(["Mood", (t.moods ?? []).map(r => localizedKi("moods", r)).join(" · ")]), n.push(["Intention", (t.intentions ?? []).map(r => localizedKi("intentions", r)).join(" · ")]), t.emojis?.length && n.push(["Emojis", t.emojis.join(" ")]), t.reference && t.reference.kind!=="topic" && n.push(["Reason · " + t.reference.kind, t.reference.label]);
  const o = s.length ? `<details class="oz-compact-interests"${e?" open":""}><summary>${K(profileText("interests"))} · ${s.length}</summary><div class="oz45-chips">${s.map(r=>e?oz45TopicLink(r.id,r.label):`<span>${K(r.label)}</span>`).join("")}</div></details>` : "";
  return `<article class="oz-intro-card"><div class="oz-intro-identity"><span class="oz-person-icon" aria-hidden="true">◇</span><strong>${K(t.presentation === "persona" ? t.name : "Anonymous")}</strong></div><dl>${n.map(([r, a]) => `<div><dt>${K(r)}</dt><dd>${K(a)}</dd></div>`).join("")}</dl>${t.reference?.kind==="topic"?`<div class="oz45-intro-reason">${K(introText("reasonTitle"))} · ${e?oz45TopicLink(t.reference.id??t.reference.value,oz34PeerTopicLabel(t.reference.id??t.reference.value,e,t.reference.label)):K(oz34PeerTopicLabel(t.reference.id??t.reference.value,e,t.reference.label))}</div>`:""}${o}</article>`;
}

const Vg = (t, e) => "#single-peer/" + encodeURIComponent(t) + "/" + encodeURIComponent(e);

function yc(t, e, n) {
  e=canonical053(t,e);
  const s = Vg(t, e),
    i = location.hash || "#live";
  s !== location.hash && (history.replaceState({
    ...history.state,
    ozPeerReturn: {
      owner: t,
      hash: i,
      top: bs()
    }
  }, ""), location.hash = s, history.replaceState({
    ...history.state,
    ozPeerSource: {
      owner: t,
      hash: s,
      from: i,
      context: n
    }
  }, ""));
}

const Il = t => K(new Date(t).toLocaleString()),
  Pl = t => (ds(t.event) ? "Spot" : "Topic") + " · " + t.label,
  ca = t => Math.max(0, ...t.map(e => e || 0)) || null;

const isPeerContact = conversation => conversation.active || conversation.admitted && conversation.requiresAuthorization;

function chatFilterEvidence(card, hud = card) {
  const fields = card?.fields;
  const first = value => Array.isArray(value) ? value[0] : value;
  return {
    action: 'upsert', mode: card?.mode, roles: card?.roles ?? [],
    relevants: (card?.interests ?? []).map(interest => interest.id.replace(/^semantic:/, '')),
    expression: {
      gender: first(fields?.gender), age: first(fields?.age), traits: fields,
      iam: hud?.moods, want: hud?.intentions, emojis: hud?.emojis
    }
  };
}

function pb(t, e, n, s) {
  const i = new gv(t, e),
    o = new Map(),
    livePrivate = new Map(),
    heardPublic052 = new Map(),
    probeAfter = new Map(),
    peopleChoices = new Map();
  const oz45OpenFolds=new Map(),oz101SeenSpotFolds=new Set();
  let oz45DetailSeen="";
  let probing=0, demandTimer052, wakeQueued052=false;
  let demand052={id:'',attempts:0};
  controllers052.register('private-conversation','Demand-owned authenticated private objects, durable custody and receipts',()=>{
    let conversations=0,pendingObjects=0,pendingIntroductions=0;
    for(const [owner,state] of Nt){if(_o.has(owner))continue;conversations+=Object.values(state.convs??{}).filter(row=>row.active).length;pendingObjects+=Object.keys(state.out??{}).length;pendingIntroductions+=Object.values(state.requests??{}).filter(row=>row.status==='pending').length;}
    return {state:pendingObjects?'active':'idle',conversations,pendingObjects,pendingIntroductions,reachabilityDemand:!!demand052.id,probing,lastHeardEntries:heardPublic052.size+livePrivate.size};
  });
  let r = !1,
    a = "",
    c = "",
    l,
    d = 0,
    u = !1;
  function h() {
    if (r || !t.owner) return;
    r = !0;
    const A = ++d;
    nn().then(Z => {
      if (A === d) {
        o.clear();
        for (const [M, J] of Z.concepts) o.set(M, J.reviewLabel), o.set("semantic:" + M, J.reviewLabel);
        L();
      }
    }).catch(() => {
      A === d && (r = !1);
    });
  }
  Xs.addEventListener("change", () => {
    r = !1, h();
  });
  window.addEventListener("oz:language", L);
  function m(A, Z, M) {
    if (!M || !t.owners.some(T => T.id === A)) return;
    const J = i.forPeer(A, Z).find(T => T.event.key === M.key && T.event.token === M.token && T.event.revision === M.revision && (!M.kind || M.kind === Xo(T).kind) && (i.current(T) || i.remembered(T)));
    if (!J || ds(J.event) && e.relation(J.event.key, A)?.identity?.token === J.event.token) return;
    // The display cache is bounded and may have evicted a signed address.
    // INTRO revalidates that address against the saved event before admission.
    const E = kt.address(J.event) ?? (J.event.intro && J.addressServer && {sign:J.event.publicKey,box:J.event.intro.box,server:J.addressServer});
    if (E) return {
      peerKey: Z,
      peerName: J.event.expression?.name ?? "Anonymous participant",
      route: structuredClone(E),
      origin: Xo(J),
      event: structuredClone(J.event)
    };
  }
  function g(A, Z) {
    const M = new Map();
    for (const J of i.forPeer(A, Z)) {
      if (J.left || J.event.action !== "upsert" || !xr(J.event, A) || !i.current(J) && !i.remembered(J)) continue;
      const E = (T, O, R) => {
        const D = JSON.stringify(["public", J.event.token, T, O]);
        D.length <= 512 && R.length <= 512 && M.set(D, {
          id: D,
          label: R
        });
      };
      for (const T of J.event.relevants) E("relevant", T, o.get(T) ?? T);
      for (const T of J.event.roles) E("role", T, jn(T));
      for (const [T, O] of Fs(J.event.expression)) for (const R of O.split(" · ")) R && E(T, R, R);
      ds(J.event) && E("spot", J.event.key, J.label);
    }
    return [...M.values()];
  }
  function evidenceKey052(event){
    const grouped=event.expression?.name&&kt.verified(event)?.groupId;
    return grouped||"scope:"+uu(event);
  }
  function privateOnline(signal, now, brokers = wt.status()) {
    return !!signal && navigator.onLine && now - signal.at < 9e4 && brokers.some(server =>
      server.id === signal.server && server.lastConnection === signal.connection && Bi(server.state));
  }
  function presence(owner, peer) {
    if (!owner) return {online: false, active: false, contact: false, at: null, key: ""};
    const context = typeof peer === "object" && peer ? peer.context ?? (peer.kind ? uu(peer) : "") : "";
    const row = context ? i.byContext(owner, context) : null;
    const key = canonical053(owner,typeof peer==="string"?peer:row?.peerKey??(peer?.kind?evidenceKey052(peer):""));
    const rows = key ? i.forPeer(owner, key) : row ? [row] : [];
    const active = rows.some(entry => i.current(entry));
    const state = Nt.get(owner), contacts = Object.values(state?.convs ?? {}).filter(entry => samePeer053(owner,entry.peerKey,key) && entry.active);
    const live = livePrivate.get(JSON.stringify([owner, key]));
    const online = active || privateOnline(live, Date.now());
    // Historical UI grouping can remember an earlier disclosure. Extending
    // infrastructure reachability requires the current signed identity binding.
    const heardAt=ca([live?.at,heardPublic052.get(JSON.stringify([owner,key])),...rows
      .filter(entry=>evidenceKey052(entry.event)===key)
      .map(entry=>i.received.get(JSON.stringify([owner,entry.context]))?.at??0)]);
    return {key,online,active,contact:!!contacts.length,heardAt,at:ca([live?.at,...rows.map(entry=>entry.lastSeen),...contacts.map(entry=>entry.lastSeen)])};
  }
  function networkPresence(owner, now) {
    const peers = new Set(), people = new Set(), anonymous = new Set(), areas = new Set(), agents = new Set();
    const brokers = wt.status();
    const remember = key => {
      if (!key) return;
      (key.startsWith('scope:') ? anonymous : people).add(key);
    };
    for (const row of i.forOwner(owner)) {
      if (!i.current(row, now)) continue;
      const key = i.identity(owner, row.peerKey);
      peers.add(key);
      remember(key);
      if (['ai', 'gender.ai'].includes(row.event.expression?.gender)) agents.add(key);
      for (const path of Object.keys(i.geoPaths(row, now))) {
        if (i.published(row, path, now) && i.permitsPath(row, path, now)) areas.add(path.split('/')[3]);
      }
    }
    for (const [reference, signal] of livePrivate) {
      if (!privateOnline(signal, now, brokers)) continue;
      const [persona, peer] = JSON.parse(reference);
      if (persona === owner && !mt.isBlocked(owner, peer)) remember(i.identity(owner, peer));
    }
    for (const key of agents) people.delete(key);
    return {peers: peers.size, online: people.size || (anonymous.size ? undefined : 0), areas};
  }
  function notePrivate(owner, event) {
    const state = Nt.get(owner), request = state?.requests[event.requestId];
    if (!request || request.recovered || !Wn(request.remote, event.from) || !Wn(request.local, event.to) || Date.now() - event.at >= 9e4 || event.at > Date.now() + 5e3) return;
    const server = wt.status().find(entry => entry.id === event.from.server && ["READY", "CONNECTED", "RESTORING"].includes(entry.state));
    if (!server) return;
    const key=JSON.stringify([owner,canonical053(owner,request.peerKey)]);
    if(livePrivate.size>=4096&&!livePrivate.has(key))livePrivate.delete(livePrivate.keys().next().value);
    livePrivate.set(key, {at: Math.max(livePrivate.get(key)?.at??0, Math.min(Date.now(),event.at)), server: server.id, connection: server.lastConnection});
    heardWhileProbing052(owner,request.peerKey,event.kind==="ack"?event.data?.eventId:undefined);
    if(demand052.id)wakeDemand052();
    window.dispatchEvent(new Event("oz:peers-presence"));
    L();
  }
  function choices(owner, screen) {
    const key = screen + ':' + owner;
    if (!peopleChoices.has(key)) {
      const mode = Fe.getItem('oz.' + screen + '.mode.' + owner);
      const online = Fe.getItem('oz.' + screen + '.online.' + owner);
      peopleChoices.set(key, {mode: mode === 'contacts' ? 'contacts' : 'active', online: online === null ? screen === 'peers' : online === 'true'});
    }
    return peopleChoices.get(key);
  }
  function changeChoice(owner, screen, key, value) {
    const state = choices(owner, screen);
    if (state[key] === value) return;
    state[key] = value;
    try { Fe.setItem('oz.' + screen + '.' + key + '.' + owner, String(value)); } catch {}
  }
  const filterFor = owner => n.owner === owner ? n.state : undefined;
  const isInbox = route => route.screen === 'chats' && !route.conversation && route.tab !== 'spot';
  function syncPeopleSubmenu() {
    const menu = Q('people-submenu'), route = Ye(), owner = t.owner?.id, retained = hud068PeerList(route, owner);
    menu.hidden = !owner || route.screen !== 'peers' && !isInbox(route) && !retained;
    if (menu.hidden) return;
    const screen = retained ? 'peers' : route.screen;
    if (screen === 'peers' && route.mode) changeChoice(owner, screen, 'mode', route.mode);
    const state = choices(owner, screen);
    const {people} = clientExperienceText(Ih());
    const filter = Q('hud096-people-filter') ?? menu.querySelector('[data-peers-filter]');
    filter.textContent = people[0];
    filter.setAttribute('aria-pressed', String(!!filterFor(owner)?.enabled));
    for (const [index, button] of [...menu.querySelectorAll('[data-peers-mode]')].entries()) {
      button.textContent = people[index + 1];
      button.setAttribute('aria-pressed', String(button.dataset.peersMode === state.mode));
    }
    Q('people-online-label').textContent = people[3];
    (Q('hud096-people-online')?.querySelector('[data-peers-online]') ?? menu.querySelector('[data-peers-online]')).checked = state.online;
  }
  function chatListFilter(owner) {
    const {mode, online} = choices(owner, 'chats');
    const filter = filterFor(owner);
    const matches = filter?.enabled ? new Set(i.active(owner, filter).map(peer => peer.key)) : null;
    return {
      mode, restricted: mode === 'contacts' || online || !!matches,
      includes(peer, card, hud) {
        const key = i.identity(owner, peer);
        return (!online || presence(owner, key).online) &&
          (!matches || matches.has(key) || bh(chatFilterEvidence(card, hud), filter));
      }
    };
  }
  function contactRows(owner) {
    const peers = new Map();
    for (const conversation of mt.conversations(owner)) {
      if (!isPeerContact(conversation)) continue;
      const previous = peers.get(conversation.peerKey);
      if (!previous || Number(conversation.active) > Number(previous.active) || conversation.active === previous.active && (conversation.lastSeen ?? conversation.at ?? 0) > (previous.lastSeen ?? previous.at ?? 0)) peers.set(conversation.peerKey, conversation);
    }
    return peers;
  }
  function wakeDemand052(){
    if(wakeQueued052)return;
    wakeQueued052=true;
    queueMicrotask(()=>{wakeQueued052=false;probeContacts();});
  }
  function probeContacts() {
    clearTimeout(demandTimer052);
    const owner=t.owner?.id,route=Ye(),state=Nt.get(owner);
    const conversation=route.screen==='chats'&&route.tab==='private'&&route.owner===owner&&state?.convs?.[route.conversation];
    const request=conversation&&state.requests[conversation.requestId];
    if(!owner||!window.OZPrivate||document.hidden||Ee.duplicate||!ozRuntime.isAppLocation()||!conversation?.active||
       !request||request.recovered||Ks(state,request)||!kt.hasEndpoint(owner,request.local)){
      demand052.abort?.abort();demand052={id:'',attempts:0};return;
    }
    const demandId=JSON.stringify([owner,conversation.id,request.id]);
    if(demand052.id!==demandId){
      demand052.abort?.abort();demand052={id:demandId,attempts:0,abort:new AbortController()};
    }
    if(probing||!kt.online(request.remote.server))return;
    const now=Date.now(),heard=presence(owner,conversation.peerKey);
    if(heard.heardAt&&now-heard.heardAt<policy052.peerSilenceMs){
      demand052.attempts=0;
      demandTimer052=setTimeout(wakeDemand052,Math.max(1,heard.heardAt+policy052.peerSilenceMs-now));
      return;
    }
    if(demand052.attempts>=2)return;
    const until=probeAfter.get(demandId)??0;
    if(until>now){demandTimer052=setTimeout(wakeDemand052,until-now);return;}
    demand052.attempts++;
    if(probeAfter.size>=64&&!probeAfter.has(demandId))probeAfter.delete(probeAfter.keys().next().value);
    probing++;
    Xy(owner,{requestId:request.id,seq:0,kind:'probe',from:request.local,to:request.remote,data:{}},demand052.abort.signal)
      .catch(()=>{}).finally(()=>{
        // Match the failed-probe backoff shared with user-initiated interactions.
        probeAfter.set(demandId,Date.now()+policy052.peerRetryMs);
        probing--;window.dispatchEvent(new Event("oz:peers-presence"));wakeDemand052();L();
      });
  }
  const f = {
    openPeer: yc,
    resolveTarget: m,
    referenceItems: g,
    presence,
    notePrivate,
    ...rb(t, i, m)
  };
  Object.assign(window, {
    OZPeers: f
  });
  const b = A => !!m(A.owner, A.peerKey, Xo(A));
  function k() {
    const A = history.state?.ozPeerSource;
    A && A.owner === t.owner?.id && A.hash === location.hash && A.from && A.from !== location.hash ? history.back() : location.hash = "#peers";
  }
  function w(A) {
    return '<dl class="oz-person-fields">' + A.map(([Z, M]) => `<div><dt>${K(Z)}</dt><dd>${K(M)}</dd></div>`).join("") + "</dl>";
  }
  function oz45PeerFields(fields, owner, peerName, {omitHud=false, commonTopics=null, names=null}={}) {
    const rows=[];
    const put=(label,html)=>{if(html)rows.push(`<div><dt>${K(label)}</dt><dd>${html}</dd></div>`);};
    const wrap=(field,id,html)=>{
      const topics=commonTopics?.get(JSON.stringify([field,id]));
      return topics ? `<span class="oz45-shared-value" title="${K('Shared in '+topics.map(topic=>names?.get(topic)??topic).join(' · '))}">${html}</span>` : html;
    };
    for(const [field,values] of fields){
      if(omitHud && ['iam','want','emojis'].includes(field))continue;
      const list=[...values];
      if(field==='relevants'){
        put(profileText('relevantsShort'),`<span class="oz45-chips">${list.map(([id,value])=>{
          const label=oz34PeerTopicLabel(value,o), ref=oz45TopicRef(value);
          const saved=ref && t.interestsOwner===owner && t.interests.some(item=>item.source===ref.source&&item.key===ref.key);
          return wrap(field,id,`<span class="oz45-collect-chip">${oz45TopicLink(value,label)}${ref?`<button type="button" class="oz45-collect" data-oz45-collect="${K(ref.source+':'+ref.key)}" data-oz45-label="${K(label)}" aria-label="${K(saved?'Saved '+label:'Save '+label)}" ${saved?'disabled':''}>${saved?'✓':'+'}</button>`:''}</span>`);
        }).join('')}</span>`);continue;
      }
      if(field==='name') {const html=list.filter(([,value])=>value!==peerName).map(([id,value])=>wrap(field,id,K(value))).join(' · ');put('Name',html);continue;}
      if(field==='iam'||field==='want'||field==='emojis'){
        const family=field==='iam'?'moods':field==='want'?'intentions':'emojis';
        const html=list.map(([id,value])=>{const item=field==='emojis'?{emoji:value,label:value}:localizedExpression(field,value);const glyph=item?.emoji??(value==='neutral'?'○':'');return glyph?wrap(field,id,field==='emojis'?`<span class="oz45-expression" role="img" title="${K(item?.label??value)}" aria-label="${K(item?.label??value)}">${K(glyph)}</span>`:oz094ExpressionLink(family,value,K(glyph),item?.label??value)):'';}).join('');
        put(field==='iam'?'Mood':field==='want'?'Intention':'Emojis',html);continue;
      }
      const trait=field.startsWith('trait:')?field.slice(6):null;
      const labels={mode:ui067('mode'),roles:profileText('role'),gender:profileText('gender'),age:profileText('age'),words:profileText('words'),badges:profileText('badges'),personaBadges:profileText('personaBadges')};
      const label=trait?profileFacetName(trait):labels[field];if(!label)continue;
      put(label,list.map(([id,value])=>wrap(field,id,field==='roles'?oz094ExpressionLink('roles',value,K(localizedRole(value)),localizedRole(value)):K(field==='gender'||field==='age'?Fc(field,value):trait?Fc(trait,value):field==='badges'||field==='personaBadges'?value.outcome+' · '+value.title:String(value)))).join(' · '));
    }
    return rows.length?`<dl class="oz-person-fields oz45-fields">${rows.join('')}</dl>`:'';
  }
  function ozSinglePeerPersonaField(field) {
    return field === 'gender' || field === 'age' || field === 'words' || field === 'personaBadges' ||
      field === 'iam' || field === 'want' || field === 'emojis' || field.startsWith('trait:');
  }
  function ozSinglePeerHud(fields, contact) {
    const values = field => [...(fields.get(field)?.values() ?? [])];
    const expressions = Object.fromEntries([['moods','iam'], ['intentions','want'], ['emojis','emojis']].map(([family, field]) =>
      [family, [...new Set([...(contact?.peerHud?.[family] ?? []), ...values(field)])]]));
    const glyphs = ozChatExpressionValues(expressions,{reply:(family,value,text,title)=>family==='emojis'?`<span class="expression-value" title="${K(title)}">${text}</span>`:oz094ExpressionLink(family,value,text,title)});
    const card = contact?.peerCard?.fields ?? {};
    const attributes = ['gender', 'age', ...new Set([
      ...[...fields.keys()].filter(field => field.startsWith('trait:')).map(field => field.slice(6)),
      ...Object.keys(card).filter(field => field !== 'gender' && field !== 'age' && Object.hasOwn(Yn, field))
    ])].flatMap(field => {
      const shared = card[field] ?? [];
      const disclosed = new Set([...values(field === 'gender' || field === 'age' ? field : 'trait:' + field), ...[shared].flat()]);
      return [...disclosed].map(value => {
        const label = Fc(field, value);
        return `<bdi title="${K(profileFacetName(field) + ' · ' + label)}">${K(label)}</bdi>`;
      });
    });
    const badges = values('personaBadges').map(({outcome, title}) =>
      `<bdi class="oz-single-peer-badge" title="${K(title)}">${K(outcome)} · ${K(title)}</bdi>`);
    const words = values('words').map(value => `<bdi>${K(value)}</bdi>`);
    const details = [...attributes, ...badges, ...words].join('');
    return glyphs || details ? `<div class="oz-single-peer-hud" role="group" aria-label="${K(ozPeerDetail('details'))}">${details}${glyphs ? `<div class="peer-expressions expression-strip" role="group" aria-label="${K(ui067('peerExpressions'))}">${glyphs}</div>` : ''}</div>` : '';
  }
  function oz45Topics(records, owner, peerName, personaFields) {
    const {groups,common,commonTopics}=oz45AggregateTopics(records,row=>i.published(row));
    // Compute common fields only from live publications. Other known values
    // are presented with their original Topic and a separate history style.
    common.clear();commonTopics.clear();
    const counts=new Map();
    for(const group of groups){
      const {current,known}=publicationFields(group.records,(row,path)=>i.published(row,path));
      group.fields=current;group.past=oz45DifferenceFields(known,current);
      for(const [field,values] of current)for(const [id,value] of values){
        const key=JSON.stringify([field,id]);let row=counts.get(key);
        if(!row)counts.set(key,row={field,id,value,topics:[]});row.topics.push(group.id);
      }
    }
    for(const [key,row] of counts)if(row.topics.length>1 && row.field !== 'mode' && !ozSinglePeerPersonaField(row.field)){
      if(!common.has(row.field))common.set(row.field,new Map());
      common.get(row.field).set(row.id,row.value);commonTopics.set(key,row.topics);
    }
    for(const group of groups){
      group.unique=oz45DifferenceFields(oz45DifferenceFields(group.fields,common),personaFields);
      group.past=oz45DifferenceFields(group.past,personaFields);
    }
    const label=group=>oz34PeerTopicLabel(group.primary.event.key,o,group.primary.label);
    const names=new Map(groups.map(group=>[group.id,label(group)]));
    const rank={Current:0,Remembered:1,Withdrawn:2};
    groups.sort((a,b)=>rank[a.status]-rank[b.status]||oz45StableCompare(label(a),label(b))||oz45StableCompare(a.id,b.id));
    const commonHtml=oz45PeerFields(common,owner,peerName,{commonTopics,names});
    const html=groups.map(group=>{
      const row=group.primary, values=key=>[...(group.unique.get(key)?.values()??[])];
      const hud={moods:values('iam'),intentions:values('want'),emojis:values('emojis')};
      const summary=pr(undefined,o,{name:label(group),hud,topicHeader:{id:group.id,status:({Current:ozPeerDetail("current"),Remembered:ozPeerDetail("remembered"),Withdrawn:ozPeerDetail("withdrawn")}[group.status]??group.status)+(row.oz46Anonymous?" · "+peerUi("anonymousParticipant"):"")}});
      const fields=oz45PeerFields(group.unique,owner,peerName,{omitHud:true});
      const past=oz45PeerFields(group.past,owner,"");
      const heard = [...new Set(group.records.flatMap(record=>Object.keys(i.geoPaths(record)).flatMap(path=>pins.match(path).map(pin=>pin.name))))];
      const areaInfo = heard.length ? `<small class="oz45-context-date" dir="auto">${K(pinViewText(Ih()).via)} · ${K(heard.join(' · '))}</small>` : "";
      const history=past?`<section class="oz053-past"><small>${K(ui053("previous"))}</small>${past}</section>`:"";
      return `<details class="oz45-topic-fold ${group.status==="Current"?"":"oz053-past"}" data-oz45-fold-key="${K('topic:'+group.id)}"><summary>${summary}<span class="oz45-chevron" aria-hidden="true">⌄</span></summary><div class="oz45-topic-body"><small class="oz45-context-date">${K(ozPeerDetail("firstSeen"))} · ${Il(row.firstSeen??row.event.at)}</small>${areaInfo}${fields}${history}</div></details>`;
    }).join('');
    return (commonHtml?`<section class="oz-peer-section oz45-common"><h2>${K(ozPeerDetail("shared"))}</h2>${commonHtml}</section>`:'')+(html?`<section class="oz-peer-section oz45-topics"><h2>${K(clientExperienceText(Ih()).pulse[5])} <small>${groups.length}</small></h2>${html}</section>`:'');
  }
  function $(A) {
    const orderNow = Date.now(), {mode, online: only} = choices(A, 'peers'),
      filter = filterFor(A),
      contacts = contactRows(A),
      rows = mode === "contacts" ? [...contacts.values()].map(conversation => {
        const contexts = i.forPeer(A, conversation.peerKey), sample = contexts.slice().sort((l,r)=>Number(i.current(r))-Number(i.current(l)) || Number(r.event.action === "upsert")-Number(l.event.action === "upsert") || oz45StableCompare(l.context,r.context))[0];
        return {key: conversation.peerKey, sample, contexts, conversation};
      }) : i.active(A, filter).map(peer => ({...peer, conversation: contacts.get(peer.key)})),
      visible = rows.map(peer => ({...peer, status: presence(A, peer.key)})).filter(peer => !only || peer.status.online).sort((left, right) => oz45PeerOrder(oz45PeerListOrder(left), oz45PeerListOrder(right), orderNow));
    const cards = visible.map(peer => pr(oz46KnownEvent(peer.sample), o, {
      anonymous:!!peer.sample&&!peer.sample.event.expression?.name,
      owner: A, key: peer.key, context: peer.sample?.context,
      name: oz46KnownEvent(peer.sample)?.expression?.name || peer.conversation?.peerName,
      at: peer.status.at, online: peer.status.online, active: peer.status.active,
      contact: peer.status.contact, historical: !peer.status.active,
      conversation: peer.conversation,
      card: peer.conversation?.peerCard, hud: peer.conversation?.peerHud
    })).join("");
    const empty = i.error || (mode === "contacts" ? only ? ui067("noOnlineContacts") : ui067("acceptedIntros") : only ? ui067("noOnlinePeers") : filter?.enabled ? ui067("noMatchingPeers") : ui067("peersAppear"));
    return cards ? `<div class="oz-people-list">${cards}</div>` : `<p class="oz-people-empty">${K(empty)}</p>`;
  }
  function v(A, Z) {
    const canonical=canonical053(A,Z);
    if(canonical!==Z){const hash=Vg(A,canonical);history.replaceState({...history.state,ozPeerSource:{...history.state?.ozPeerSource,hash}},"",hash);Z=canonical;}
    const M = mt.relationship(A, Z),
      J = i.forPeer(A, Z).filter(row=>i.retained(row)&&xr(row.event,A)),
      E = history.state?.ozPeerSource,
      T = E?.owner === A && E.hash === location.hash ? E.context : void 0;
    if (!J.length && T && Z === "scope:" + T) {
      const B = i.byContext(A, T);
      if (B?.event.expression?.name && B.peerKey !== Z && i.current(B)) {
        const W = Vg(A, B.peerKey);
        return history.replaceState({
          ...history.state,
          ozPeerSource: {
            ...E,
            hash: W
          }
        }, "", W), v(A, B.peerKey);
      }
    }
    const O = T ? J.find(B => B.context === T) : J.find(b),
      R = J.find(B => i.current(B)),
      D = J.find(B => B.event.action === "upsert"),
      publishedName=J.find(row=>i.published(row)&&oz46KnownEvent(row)?.expression?.name),
      ne = oz46KnownEvent(publishedName)?.expression?.name || M.contact?.peerName || M.pending?.peerName || M.history?.peerName || oz46KnownEvent(D)?.expression?.name || peerUi("anonymousParticipant"),
      F = ca([M.lastSeen, ...J.map(B => B.lastSeen)]),
      X = ca([M.lastSeen, ...J.filter(B => !B.historical && !B.left).map(B => B.lastSeen)]);
    if (!J.length && !M.contact && !M.pending && !M.history) return `<p class="oz-people-empty">${K(ozPeerDetail("unavailable"))}</p>`;
    const peerPresence = presence(A,Z);
    oz45DetailSeen=Hr(peerPresence.at ?? F,Date.now(),peerPresence.online);
    const ie = mt.isBlocked(A, Z);
    let ce = "";
    if (M.contact) ce = `<button type="button" class="oz-enrol-primary" data-peer-chat="${K(M.contact.id)}" data-request-id="${K(M.contact.requestId)}">${K(ozPeerDetail(ie ? "viewChat" : "chat"))}</button>`;else if (M.pending) ce = `<button type="button" class="oz-enrol-primary" data-peer-pending>${K(ozPeerDetail(M.pending.direction === "sent" ? "viewSent" : ie ? "viewReceived" : "reviewIntro"))}</button>`;else if (ie) ce = `<p>${K(ui067("peerBlocked"))}</p>`;else if (O && b(O)) ce = `<button type="button" class="oz-enrol-primary" data-peer-intro="${K(O.context)}">INTRO</button>`;else {
      const B = J.find(b);
      ce = `<p role="status">${K(ozPeerDetail(O && (i.current(O) || i.remembered(O)) ? "addressMissing" : "introUnavailable"))}</p>` + (B ? `<button type="button" data-intro-context="${K(B.context)}">${K(ui067("openNamed",{name:o.get(B.event.key) ?? B.label}))}</button>` : "");
    }
    const te = M.contact ? peerUi("contact") : ozPeerDetail(M.pending ? M.pending.cancelRequested ? "cancelPending" : "introPending" : M.history?.requiresAuthorization && M.history.admitted ? "restoredContact" : M.history ? "previousContact" : "discovered"),
      spotSection = () => {
        const refs=J.filter(row=>ds(row.event)&&!e.relation(row.event.key,A)?.hiddenRefs?.includes(row.context)), ids=new Set();
        let physical=0,virtual=0;
        const html=refs.map(row=>{
          const spot=e.memory.get(row.event.key), relation=e.relation(row.event.key,A);
          if(!spot||ids.has(spot.id)||!e.viewable(spot,A))return '';
          ids.add(spot.id); e.info(spot).mode==='IRL'?physical++:virtual++;
          const people=i.forOwner(A).filter(x=>ds(x.event)&&x.event.key===spot.id&&xr(x.event,A));
          const past=!refs.some(ref=>ref.event.key===spot.id&&i.published(ref));
          const peopleCount=new Set(people.filter(ref=>i.published(ref)).map(ref=>i.identity(A,ref.peerKey))).size;
          return '<div'+(past?' class="oz053-past"':'')+'>'+renderSpotRow(e,spot,A,people.length?peopleCount:undefined,{muted:relation?.state!=='participant'})+'</div>'+(relation?.state!=='participant'?`<button type="button" class="oz45-remove-ref" data-remove-spot-ref="${K(row.context)}">${K(ozPeerDetail("removeReference"))}</button>`:'');
        }).join('');
        return html?`<details class="oz45-section-fold" data-oz45-fold-key="spots"><summary><strong>${K(ozPeerDetail("spotCount",{count:ids.size}))}</strong><small>${[virtual?virtual+" "+K(clientExperienceText(Ih()).shell.virtual):"",physical?physical+" "+K(clientExperienceText(Ih()).shell.physical):""].filter(Boolean).join(' · ')}</small><span class="oz45-chevron" aria-hidden="true">⌄</span></summary><div>${html}</div></details>`:'';
      },
      fe = (M.cards ?? []).map(B => {
        if (!B.card) return "";
        const W = B.direction === "sent" ? [ozPeerDetail("yourIntro"), ozPeerDetail("theirResponse")] : [ozPeerDetail("theirIntro"), ozPeerDetail("yourResponse")];
        return `<section class="oz-peer-context"><h3>${K(W[0])}</h3><p>${Il(B.at)}</p>${hr(B.card, o)}${B.responseCard ? `<h3>${K(W[1])}</h3>${hr(B.responseCard, o)}` : ""}</section>`;
      });
    const {current} = publicationFields(J,(row,path)=>i.published(row,path));
    const personaFields = new Map([...current].filter(([field])=>ozSinglePeerPersonaField(field)));
    const topics = oz45Topics(J.filter(row=>!ds(row.event)),A,ne,personaFields);
    const canDelete = mt.canDeletePeer(A,Z);
    if (!M.contact && M.history && !M.pending) ce += `<button type="button" data-peer-chat="${K(M.history.id)}" data-request-id="${K(M.history.requestId)}">${K(ozPeerDetail("viewChat"))}</button>`;
    return `<header data-peer-key="${K(Z)}"><div class="oz-peer-heading"><div class="oz-person-icon" aria-hidden="true">◇</div><div><h1${!publishedName&&!M.contact?.peerName&&!M.pending?.peerName&&!M.history?.peerName&&D?.event.expression?.name?' class="oz053-past"':''}>${K(ne)}</h1><p>${K(te)}${R&&!R.event.expression?.name?" · "+K(peerUi("anonymous")):""} <span data-oz45-detail-seen></span></p></div></div>
      ${ozSinglePeerHud(personaFields,M.contact)}</header><div class="oz-peer-actions oz-peer-primary">${ce}</div>
      ${topics}${spotSection()}
      ${fe.some(Boolean)?`<details class="oz45-section-fold oz45-introduction" data-oz45-fold-key="intro"><summary><strong>${K(ozPeerDetail("showIntro"))}</strong><span class="oz45-chevron" aria-hidden="true">⌄</span></summary><div>${fe.join('')}</div></details>`:''}
      <div class="oz-peer-actions oz-peer-management">${M.contact&&!canDelete?`<button type="button" data-peer-remove>${K(ui067("removeContact"))}</button>`:""}<button type="button" data-peer-block>${K(ui067(ie ? "unblock" : "block"))}</button>${canDelete?`<button type="button" data-delete-peer>${K(ozPeerDetail("deletePeer"))}</button>`:""}</div>${oz094PinEvidence(i,J)}`;
  }
  function P() {
    syncPeopleSubmenu();
    const A = Ye(),
      Z = t.owner?.id;
    const retained = hud068PeerList(A, Z), list = Q("peers");
    if(Z&&(A.screen==='peers'||retained)&&choices(Z,'peers').mode==='active')e.discoverPeers(Z);
    if (retained && Z && window.OZPrivate) {
      const html = $(Z);
      if (list.dataset.hud068Draw !== html || list.dataset.hud068Owner !== Z) {
        const active = document.activeElement?.closest?.('[data-peer-key]'), key = list.contains(active) ? active.dataset.peerKey : null;
        list.innerHTML = html; list.dataset.hud068Draw = html; list.dataset.hud068Owner = Z;
        if (key) list.querySelector('[data-peer-key="'+CSS.escape(key)+'"]')?.focus({preventScroll:true});
      }
      list.hidden = false; oz34RefreshPeerPresence(list);
    } else if (A.screen !== "peers") {
      delete list.dataset.hud068Draw; delete list.dataset.hud068Owner; list.hidden = true;
    }
    if (clearTimeout(l), !Z || !(A.screen === "single-peer" || A.screen === "peers")) {
      a = "";
      if (retained) l = window.setTimeout(L, 1000);
      return;
    }
    const M = Q(A.screen);
    if (A.screen === 'peers') { delete M.dataset.hud068Draw; delete M.dataset.hud068Owner; }
    if (!window.OZPrivate) {
      M.innerHTML = `<p class="oz-people-empty">${K(ozPeerDetail("opening"))}</p>`;
      return;
    }
    let J = A.screen === "peers" ? $(Z) : A.owner === Z ? v(Z, A.peer) : `<p class="oz-people-empty">${K(ozPeerDetail("otherWorkspace"))}</p><button type="button" data-go="#peers">${K(ozPeerDetail("myPeers"))}</button>`;
    if (i.error && (J += `<p role="alert">${K(i.error)}</p>`), J !== a || c !== location.hash) {
      const O = document.activeElement instanceof HTMLElement && M.contains(document.activeElement) ? document.activeElement : void 0,
        R = O ? Array.from(O.attributes).filter(X => X.name.startsWith("data-")) : [],
        D = bs(),
        ne = X => X.dataset.oz45FoldKey ?? [X.closest("[data-peer-key]")?.dataset.peerKey, X.closest(".oz-intro-card")?.querySelector(".oz-intro-identity strong")?.textContent, X.querySelector("summary")?.textContent].join(`
`),
        F = c === location.hash ? new Set([...M.querySelectorAll("details[open]")].map(ne)) : new Set(oz45OpenFolds.get(location.hash)??["spots"]);
      M.innerHTML = J;
      for (const X of M.querySelectorAll("details")) {const key=ne(X);X.open=F.has(key)||(key==='spots'&&!oz101SeenSpotFolds.has(location.hash)&&!oz45OpenFolds.has(location.hash));if(key==='spots')oz101SeenSpotFolds.add(location.hash);}
      oz34RefreshPeerPresence(M);
      if (a = J, c = location.hash, R.length) {
        const X = M.querySelectorAll("button,input,a[href],[role=link],[role=button]");
        for (const ie of X) if (R.every(ce => ie.getAttribute(ce.name) === ce.value)) {
          ie.focus({
            preventScroll: !0
          });
          break;
        }
      }
      Gt(D);
    }
    const seen=M.querySelector("[data-oz45-detail-seen]");
    if(seen && seen.innerHTML!==oz45DetailSeen) seen.innerHTML=oz45DetailSeen;
    const E = Date.now(),
      T = i.forOwner(Z).flatMap(O => [O.lastSeen + 12e4, O.lastSeen + 24e4, O.event.until]).filter(O => O > E);
    l = window.setTimeout(L, Math.min(1e3, ...T.map(O => O - E)));
    oz34RefreshPeerPresence(M);
  }
  function L() {
    u || (u = !0, queueMicrotask(() => {
      u = !1, P();
    }));
  }
  function N(A) {
    const Z = A.closest("[data-peer-context]");
    if (!Z || A.closest("details,summary,[data-pc],[data-request],[data-topic-send],[data-spot-send],[data-oz47-peer-action],[data-peer-action],[data-peer-topic-overflow]") || !t.owner) return !1;
    const M = Z.dataset.peerContext,
      J = M && i.byContext(t.owner.id, M),
      E = Z.dataset.peerKey || J && J.peerKey;
    return E ? (yc(t.owner.id, E, M || void 0), !0) : !1;
  }
  document.addEventListener("click", event => {
    const creative=event.target instanceof Element&&event.target.closest('[data-hud094-family]');
    if(creative&&Ye().screen==='single-peer'){
      event.preventDefault();event.stopPropagation();
      const family=creative.dataset.hud094Family,value=creative.dataset.hud094Value;
      const item=family==='roles'?{label:localizedRole(value)}:localizedExpression(family==='moods'?'iam':'want',value);
      if(item?.label){oz46Dialog(creative,item.label,`<div class="hud094-inspector"><strong>${K(item.label)}</strong>${item.description?`<p>${K(item.description)}</p>`:''}</div>`,()=>{});}return;
    }
    const link=event.target instanceof Element && event.target.closest("a[data-peer-topic]");
    if (!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const ref=Ye(link.hash);
    if(ref.screen!=="topic" || !ref.source || !ref.key || !t.owner) return;
    event.preventDefault(); event.stopPropagation();
    t.select(ref.source,ref.key,link.textContent||ref.key).catch(error=>ct(error.message));
  },true);
  document.addEventListener("toggle", event=>{
    if(!(event.target instanceof HTMLDetailsElement)||!event.target.dataset.oz45FoldKey||!event.target.isConnected||Ye().screen!=="single-peer")return;
    oz45OpenFolds.set(location.hash,[...Q("single-peer").querySelectorAll("details[open][data-oz45-fold-key]")].map(node=>node.dataset.oz45FoldKey));
  },true);
  document.addEventListener("change", event => {
    if (!(event.target instanceof HTMLInputElement) || !event.target.hasAttribute("data-peers-online") || !t.owner) return;
    const route = Ye();
    const retained = hud068PeerList(route, t.owner.id);
    if (route.screen !== 'peers' && !isInbox(route) && !retained) return;
    changeChoice(t.owner.id, retained ? 'peers' : route.screen, 'online', event.target.checked);
    if (isInbox(route)) window.dispatchEvent(new Event('oz:chat-list-filters'));
    L();
  });
  document.addEventListener("keydown", A => {
    if ((A.key === "Enter" || A.key === " ") && A.target instanceof HTMLElement && A.target.matches("article.oz-peer-card[role=button]")) { A.preventDefault(); A.target.click(); return; }
    (A.key === "Enter" || A.key === " ") && A.target instanceof HTMLElement && A.target.matches("[data-peer-context]") && N(A.target) && A.preventDefault();
  }), document.addEventListener("click", A => {
    if (!(A.target instanceof Element)) return;
    if (N(A.target)) return;
    const M = A.target.closest("button"),
      J = Ye(),
      E = t.owner?.id;
    if (!M || !E) return;
    if (M.dataset.peersMode) {
      const mode = M.dataset.peersMode;
      if (isInbox(J)) {
        changeChoice(E, 'chats', 'mode', mode);
        window.dispatchEvent(new Event('oz:chat-list-filters'));
        L();
      } else if (hud068PeerList(J, E)) { changeChoice(E, 'peers', 'mode', mode); L(); }
      else if (J.screen === 'peers') location.hash = '#peers/' + mode;
      return;
    }
    if (M.hasAttribute("data-peers-filter")) {
      Q("people-filter-open").click();
      anchorHud068Dialog(document.querySelector("dialog.pf-sidebar[open]"),M);
      return;
    }
    if (J.screen !== "single-peer" || J.owner !== E) return;
    if (M.dataset.oz45Collect) {
      const ref=oz45TopicRef(M.dataset.oz45Collect), owner=t.owner;
      if(!ref||!owner||t.interestsOwner!==owner.id)return;
      M.disabled=true;
      au(ref.source,ref.key,M.dataset.oz45Label).then(topic=>{
        if(t.owner!==owner||t.interestsOwner!==owner.id||location.hash!==Vg(E,J.peer))return;
        return t.setSaved(owner,topic,true);
      }).then(()=>L()).catch(error=>{M.disabled=false;ct(error.message);});
      return;
    }
    if (M.dataset.contextReply && M.dataset.conversationId) {
      const O = mt.conversation(E, M.dataset.conversationId);
      if (M.dataset.contextReply === "item") {
        const F = [...uc(O?.peerCard), ...g(E, J.peer)].find(X => X.id === M.dataset.value);
        O?.peerKey === J.peer && O.canSend && F && s?.openChat(E, O.id, {
          kind: "item",
          ...F
        });
        return;
      }
      const R = {
        mood: "moods",
        intention: "intentions",
        emoji: "emojis"
      }[M.dataset.contextReply];
      if (R) {
        const F = M.dataset.value || "";
        O?.canSend && O.peerKey === J.peer && O.peerHud[R].includes(F) && s?.openChat(E, O.id, {
          kind: M.dataset.contextReply,
          id: F,
          label: F,
          side: "peer",
          revision: O.peerHudRevision
        });
        return;
      }
      const D = M.dataset.contextReply === "topic" ? "topic" : "spot",
        ne = O?.common[D === "topic" ? "interests" : "spots"].find(F => F.id === M.dataset.value);
      O?.peerKey === J.peer && O.canSend && ne && s?.openChat(E, O.id, {
        kind: D,
        id: ne.id,
        label: ne.label
      });
      return;
    }
    if (M.dataset.removeSpotRef) {
      const O = i.byContext(E, M.dataset.removeSpotRef);
      O && e.hideReference(O.event.key, E, O.context).catch(R => ct(R.message));
      return;
    }
    const T = mt.relationship(E, J.peer);
    if (M.hasAttribute("data-delete-peer")) confirmDeletePeer092(M,async()=>{
      if(t.owner?.id!==E)throw Error("Persona changed");
      await mt.deletePeer(E, J.peer, (O, R) => i.deletePeer(O, R));
      if(t.owner?.id===E&&Ye().screen==="single-peer"&&Ye().peer===J.peer)location.hash="#peers/my";
    });else if (M.hasAttribute("data-peer-block")) mt.setBlocked(E, J.peer, !mt.isBlocked(E, J.peer)).catch(O => ct(O.message));else if (M.hasAttribute("data-peer-chat")) {
      const O = M.dataset.peerChat && mt.conversation(E, M.dataset.peerChat);
      O && O.peerKey === J.peer && O.requestId === M.dataset.requestId ? s ? s.openChat(E, O.id) : location.hash = "#chats/private/" + encodeURIComponent(E) + "/" + encodeURIComponent(O.id) : ct(ui067("conversationUnavailable"));
    } else if (M.dataset.introContext) {
      const O = i.byContext(E, M.dataset.introContext);
      if (!O || O.peerKey !== J.peer || !b(O)) {
        ct(ozChatNotice("introParticipation"));
        return;
      }
      history.replaceState({
        ...history.state,
        ozPeerSource: {
          ...history.state?.ozPeerSource,
          owner: E,
          hash: location.hash,
          context: O.context
        }
      }, ""), L();
    } else if (M.hasAttribute("data-peer-pending") && T.pending) window.dispatchEvent(new CustomEvent("oz-review-intro", {
      detail: {
        owner: E,
        id: T.pending.id
      }
    }));else if (M.dataset.peerIntro) {
      const O = i.byContext(E, M.dataset.peerIntro);
      if (!O || O.peerKey !== J.peer || T.contact || T.pending) {
        ct(ozChatNotice("introChanged"));
        return;
      }
      const R = Xo(O),
        D = () => t.owner?.id === E ? m(E, J.peer, R) : void 0;
      D() ? window.dispatchEvent(new CustomEvent("oz-open-intro", {
        detail: {
          owner: E,
          resolve: D
        }
      })) : ct(ozChatNotice("addressChanged"));
    } else M.hasAttribute("data-peer-remove") && T.contact && confirmRemove053(M,T.contact.peerName,()=>{if(t.owner?.id!==E)throw Error("Persona changed");return mt.removeContact(E,T.contact.id);});
  });
  for (const A of [i, Ee, kt, e]) A.addEventListener("change", L);
  for (const source of [n, Xs]) source.addEventListener('change', () => {
    L();
    if (isInbox(Ye())) window.dispatchEvent(new Event('oz:chat-list-filters'));
  });
  Ee.addEventListener("peer-observation",({detail})=>{
    const event=detail?.event,now=Date.now();
    if(detail?.historical||!event||now-event.at>=policy052.peerSilenceMs||event.at>now+5000)return;
    // A valid withdrawal and an expired live lease still provide recent,
    // authorized LAST HEARD evidence; neither makes the peer currently present.
    for(const scope of detail.owners??[]){
      const row=i.byContext(scope.owner,uu(event));
      if(!row||_o.has(scope.owner)||!xr(event,scope.owner))continue;
      const peerKey=evidenceKey052(event.action==="withdraw"?row.event:event);
      const key=JSON.stringify([scope.owner,peerKey]);
      if(heardPublic052.size>=4096&&!heardPublic052.has(key))heardPublic052.delete(heardPublic052.keys().next().value);
      heardPublic052.set(key,Math.max(heardPublic052.get(key)??0,Math.min(now,event.at)));
      heardWhileProbing052(scope.owner,peerKey);if(demand052.id)wakeDemand052();
    }
  });
  i.addEventListener("change", () => {if(demand052.id)wakeDemand052();window.dispatchEvent(new Event("oz:peers-presence"));});
  wt.addEventListener("status", () => { if(demand052.id)wakeDemand052();L();window.dispatchEvent(new Event("oz:peers-presence")); });
  document.addEventListener("visibilitychange", () => { wakeDemand052();if(!document.hidden)L(); });
  window.addEventListener("hashchange",wakeDemand052);
  window.addEventListener("oz:private-change",wakeDemand052);
  t.addEventListener("owner",wakeDemand052);
  setInterval(() => { if (!document.hidden) window.dispatchEvent(new Event("oz:peers-presence")); }, 1000);
  return window.addEventListener("oz:private-change", L), t.addEventListener("owner", L), {
    route(A) {
      wakeDemand052();
      (A === "peers" || A === "single-peer") && h(), P();
      const Z = history.state?.ozPeerReturn;
      Z?.hash === (location.hash || "#live") && Z.owner === t.owner?.id && (history.replaceState({
        ...history.state,
        ozPeerReturn: void 0
      }, ""), requestAnimationFrame(() => {
        (location.hash || "#live") === Z.hash && t.owner?.id === Z.owner && Gt(Z.top);
      }));
    },
    refreshHud: P,
    memory: i,
    chatListFilter,
    networkPresence,
    resolveTarget: m,
    back: k
  };
}

const oi = [["moods", "mood", "Mood"], ["intentions", "intention", "Intention"], ["emojis", "emoji", "Emoji"]],
  Wg = ["sans", "serif", "mono"],
  Jg = ["default", "gold", "blue", "green"];

function vi(t, e) {
  return e === "neutral" ? "Neutral" : t === "emojis" ? e : Co(t === "moods" ? "iam" : "want", e)?.label ?? e;
}

function hb(t, e) {
  return t === "emojis" ? "" : Co(t === "moods" ? "iam" : "want", e)?.emoji ?? "";
}

function Rf(t) {
  return Hc.find(e => e[0] === t)?.[1] || t;
}

function ozChatExpressionGlyph(family, value) {
  return family === 'emojis' ? value : value === 'neutral' ? '○' : hb(family, value);
}

function ozChatExpressionValues(hud, {detailed = false, suffix = '', reply} = {}) {
  return oi.map(([family, , group]) => {
    const values = (hud?.[family] ?? []).map(value => {
      const glyph = ozChatExpressionGlyph(family, value);
      if (!detailed && !glyph) return '';
      const label = family === 'emojis' ? Rf(value) : vi(family, value);
      const text = K(detailed ? [glyph, label].filter(Boolean).join(' ') : glyph);
      const title = group + ' · ' + label + suffix;
      return reply ? reply(family, value, text, title) : `<span class="expression-value" title="${K(title)}"${detailed ? '' : ` role="img" aria-label="${K(title)}"`}>${text}</span>`;
    }).join('');
    return detailed ? `<section class="hud-detail"><h3>${group}</h3><div>${values || '—'}</div></section>` : values;
  }).join('');
}

function Rl(t) {
  return t && Number.isFinite(t) ? new Date(t).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }) : "";
}

function la(t, compact = false) {
  return activityRelative(Ih(), t, Date.now(), compact);
}

function Ji(t) {
  if (!t) return "";
  try {
    const e = new URL(t);
    return ["https:", "http:"].includes(e.protocol) && !e.username && !e.password ? e.href : "";
  } catch {
    return "";
  }
}

function gb(t) {
  const e = [];
  let n = 0;
  for (const s of t.matchAll(/https?:\/\/[^\s<>"']+/giu)) {
    const i = s.index,
      o = s[0].replace(/[.,!?;:]+$/u, ""),
      r = Ji(o);
    r && (e.push(K(t.slice(n, i)), gt("inline-url", K(o), `data-url="${K(r)}" class="ozpc-url"`)), n = i + o.length);
  }
  return e.join("") + K(t.slice(n));
}

function mb(t, e) {
  return t.common[e];
}

function Tt(t) {
  return t.peerPresentation?.name || (t.peerCard?.presentation === "persona" ? t.peerCard.name || ui067("selectedPersona") : ui053("anonymous"));
}

function vb(t) {
  return Array.from(t.trim())[0]?.toLocaleUpperCase() || "◇";
}

function _g(t) {
  const e = t.peerCard?.presentation === "persona" ? t.peerCard.avatar : void 0;
  return typeof e == "string" && /^data:image\/png;base64,[a-zA-Z0-9+/]+=*$/u.test(e) ? `<i aria-hidden="true"><img alt="" src="${K(e)}"></i>` : `<i aria-hidden="true">${K(vb(Tt(t)))}</i>`;
}

function Rt(t) {
  return t.canSend;
}

function Tf(t) {
  return [t?.bold ? "ozpc-bold" : "", t?.italic ? "ozpc-italic" : "", Wg.includes(t?.font || "") ? "ozpc-font-" + t.font : "", Jg.includes(t?.color || "") ? "ozpc-ink-" + t.color : ""].join(" ");
}

function Fn(t) {
  return t instanceof Error ? t.message : "The operation could not be confirmed.";
}

function gt(t, e, n = "") {
  return `<button type="button" data-pc="${t}" ${n}>${e}</button>`;
}

function chatGroup053(group) {
  const primary=$u(group.primary,"open",[group.primary,...group.others].reduce((total,chat)=>total+(chat.canSend?unreadMessageIds084(chat).length:0),0));
  if(!group.others.length)return primary;
  const links=group.others.map(c=>`<button type="button" data-pc="open" data-id="${K(c.id)}" data-peer-key="${K(c.peerKey)}" data-request-id="${K(c.requestId)}">${K(new Date(c.at).toLocaleString())}</button>`).join("");
  return primary+`<details class="oz053-transcripts" data-chat-history="${K(group.primary.peerKey)}"><summary>${K(ui053("history"))} · ${group.others.length}</summary>${links}</details>`;
}
function $u(t, e, unread = t.canSend ? unreadMessageIds084(t).length : 0) {
  return pr(void 0, oz34PeerLabels, {
    conversation: t,
    owner: t.owner,
    key: t.peerKey,
    name: Tt(t),
    at: t.lastSeen,
    contact: !!t.active,
    unread,
    pending: t.pending,
    note: t.blocked ? ui067("blocked") : t.requiresAuthorization ? ui067("restored") : t.active ? "" : ui067("history"),
    action: { pc: e, id: t.id, requestId: t.requestId, label: ui067(e === "share-spot" ? "sendSpotTo" : e === "share" ? "sendTopicTo" : "openNamed", {name: Tt(t)}) }
  });
}

function yb(t) {
  try {
    return JSON.parse(localStorage.getItem("oz.private.preferences." + t) || "{}").askLinks !== !1;
  } catch {
    return !0;
  }
}

function Ua(t) {
  const message = {
    unsent: "queued",
    "queued locally": "queued",
    queued: "queued",
    pending: "queued",
    "submitting · awaiting confirmation": "sending",
    "broker accepted · awaiting recipient": "sentAwaitingReceipt",
    "in relay custody · awaiting recipient": "awaitingReceipt",
    "outcome uncertain · retrying": "retryPending",
    "relay unavailable · retry pending": "retryPending",
    "received by recipient": "received",
    received: "received",
    delivered: "received",
    unavailable: "deliveryFailed",
    failed: "deliveryFailed"
  }[String(t).toLowerCase()];
  return message ? ui067(message) : t;
}

function Tl(t) {
  return `${t.kind === "message" ? "Message" : t.kind[0].toUpperCase() + t.kind.slice(1)} · ${t.label}`;
}

function da(t, e) {
  if (e.kind === "item") return [...uc(t.peerCard), ...(window.OZPeers?.referenceItems(window.OZPeers.currentOwner()?.id, t.peerKey) ?? [])].some(o => o.id === e.id && o.label === e.label);
  if (e.kind === "message") return t.messages.some(o => o.id === e.id && (e.label === o.text || e.label === o.text.slice(0, 120)));
  if (e.kind === "topic" || e.kind === "spot") return mb(t, e.kind === "topic" ? "interests" : "spots").some(o => o.id === e.id && o.label === e.label);
  const n = oi.find(([, o]) => o === e.kind);
  if (!n || !e.side) return !1;
  const s = e.side === "mine" ? t.ownHud : t.peerHud;
  return (e.side === "mine" ? t.ownHudRevision : t.peerHudRevision) === e.revision && !!s?.[n[0]]?.includes(e.id) && (e.label === vi(n[0], e.id) || e.label === e.id);
}

import {chatHudCopy} from "./chat-hud-copy.js";
function ozChatHudText(key) {
 const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
 return (chatHudCopy[locale] || chatHudCopy.en)[key];
}
import {chatFormatCopy} from "./chat-format-copy.js";
function ozChatFormatText(key, values = {}) {
 const locale=String(Ih() || 'en').toLowerCase().split('-')[0];
 const template=(chatFormatCopy[locale] || chatFormatCopy.en)[key] ?? chatFormatCopy.en[key] ?? '';
 return template.replace(/\{(\w+)\}/g,(token,name)=>Object.hasOwn(values,name)?String(values[name]):token);
}
function ozChatFormatHtml(key, values = {}) { return K(ozChatFormatText(key, values)); }
function ozChatFormatError(message) {
 const known={"Conversation changed":"errConversation","Conversation changed.":"errConversation","Workspace changed.":"errWorkspace","Admission changed.":"errAdmission","Choose at least one Contact.":"errContact","Admission ended":"errEnded","Use an HTTP or HTTPS link without credentials.":"errUrl","Write a message first.":"errWrite","Persona or conversation changed.":"errPersona","The reviewed Persona changed.":"errReviewed"};
 return Object.hasOwn(known, message) ? ozChatFormatText(known[message]) : message;
}
import {chatEmojiCopy} from "./chat-emoji-copy.js";
function ozChatEmojiLabel(glyph, fallback) {
 const locale=String(Ih() || 'en').toLowerCase().split('-')[0];
 return (chatEmojiCopy[locale] || chatEmojiCopy.en)[glyph] ?? fallback;
}
const ozChatQuestionCopy = {"en":{"openQuestions":"OPEN QUESTIONS","play":"PLAY","dismiss":"DISMISS","viewResults":"VIEW RESULTS","viewStatus":"VIEW STATUS","invitation":"Invitation","completedMsg":"Completed","sharedQuestionnaires":"Shared questionnaires","receivedSuffix":"received invitation","you":"You","undetermined":"Undetermined result","same":"Same result","different":"Different results","waitShared":"Waiting for {name}’s shared result.","waitComplete":"Waiting for {name} to complete and share.","private":"Your result is private.","completeToShare":"Complete the questionnaire to share your result.","completed":"completed","available":"available","sharingAuthorized":"sharing authorized","completionUnknown":"completion unknown","receivedInvitation":"Received invitation","sendIcebreaker":"Send an Icebreaker","outgoingPending":"Outgoing invitation pending","inviteAgain":"INVITE AGAIN","invite":"INVITE","results":"RESULTS","status":"STATUS","unavailableInTopics":"This questionnaire is unavailable in the current shared Topics.","noEligible":"No eligible questionnaires for your shared Topics."},"he":{"openQuestions":"פתיחת השאלות","play":"משחק","dismiss":"סגירה","viewResults":"צפייה בתוצאות","viewStatus":"צפייה בסטטוס","invitation":"הזמנה","completedMsg":"הושלם","sharedQuestionnaires":"שאלונים משותפים","receivedSuffix":"התקבלה הזמנה","you":"את/ה","undetermined":"תוצאה לא נקבעה","same":"אותה תוצאה","different":"תוצאות שונות","waitShared":"בהמתנה לתוצאה ש-{name} ישתף/תשתף.","waitComplete":"בהמתנה לכך ש-{name} ישלים/תשלים וישתף/תשתף.","private":"התוצאה שלך פרטית.","completeToShare":"יש להשלים את השאלון כדי לשתף את התוצאה.","completed":"הושלם","available":"זמין","sharingAuthorized":"השיתוף אושר","completionUnknown":"לא ידוע אם הושלם","receivedInvitation":"התקבלה הזמנה","sendIcebreaker":"שליחת שובר קרח","outgoingPending":"הזמנה שנשלחה ממתינה","inviteAgain":"הזמנה חוזרת","invite":"הזמנה","results":"תוצאות","status":"סטטוס","unavailableInTopics":"השאלון אינו זמין בנושאים המשותפים הנוכחיים.","noEligible":"אין שאלונים מתאימים לנושאים המשותפים."},"ru":{"openQuestions":"ОТКРЫТЬ ВОПРОСЫ","play":"ИГРАТЬ","dismiss":"ЗАКРЫТЬ","viewResults":"ПОСМОТРЕТЬ РЕЗУЛЬТАТЫ","viewStatus":"ПОСМОТРЕТЬ СТАТУС","invitation":"Приглашение","completedMsg":"Завершено","sharedQuestionnaires":"Общие опросники","receivedSuffix":"получено приглашение","you":"Вы","undetermined":"Результат не определён","same":"Одинаковый результат","different":"Разные результаты","waitShared":"Ожидание результата, которым поделится {name}.","waitComplete":"Ожидание, пока {name} завершит опросник и поделится результатом.","private":"Ваш результат приватен.","completeToShare":"Завершите опросник, чтобы поделиться результатом.","completed":"завершено","available":"доступно","sharingAuthorized":"разрешено поделиться","completionUnknown":"завершение неизвестно","receivedInvitation":"Получено приглашение","sendIcebreaker":"Отправить ледокол","outgoingPending":"Отправленное приглашение ожидает ответа","inviteAgain":"ПРИГЛАСИТЬ СНОВА","invite":"ПРИГЛАСИТЬ","results":"РЕЗУЛЬТАТЫ","status":"СТАТУС","unavailableInTopics":"Этот опросник недоступен в текущих общих темах.","noEligible":"Для ваших общих тем нет подходящих опросников."},"es":{"openQuestions":"ABRIR PREGUNTAS","play":"JUGAR","dismiss":"CERRAR","viewResults":"VER RESULTADOS","viewStatus":"VER ESTADO","invitation":"Invitación","completedMsg":"Completado","sharedQuestionnaires":"Cuestionarios compartidos","receivedSuffix":"invitación recibida","you":"Tú","undetermined":"Resultado indeterminado","same":"Mismo resultado","different":"Resultados diferentes","waitShared":"Esperando el resultado compartido de {name}.","waitComplete":"Esperando a que {name} termine y comparta.","private":"Tu resultado es privado.","completeToShare":"Completa el cuestionario para compartir tu resultado.","completed":"completado","available":"disponible","sharingAuthorized":"uso compartido autorizado","completionUnknown":"finalización desconocida","receivedInvitation":"Invitación recibida","sendIcebreaker":"Enviar un rompehielos","outgoingPending":"Invitación enviada pendiente","inviteAgain":"INVITAR DE NUEVO","invite":"INVITAR","results":"RESULTADOS","status":"ESTADO","unavailableInTopics":"Este cuestionario no está disponible en los temas compartidos actuales.","noEligible":"No hay cuestionarios aptos para vuestros temas compartidos."},"pt":{"openQuestions":"ABRIR PERGUNTAS","play":"JOGAR","dismiss":"FECHAR","viewResults":"VER RESULTADOS","viewStatus":"VER STATUS","invitation":"Convite","completedMsg":"Concluído","sharedQuestionnaires":"Questionários compartilhados","receivedSuffix":"convite recebido","you":"Você","undetermined":"Resultado indeterminado","same":"Mesmo resultado","different":"Resultados diferentes","waitShared":"Aguardando o resultado compartilhado de {name}.","waitComplete":"Aguardando {name} concluir e compartilhar.","private":"Seu resultado é privado.","completeToShare":"Conclua o questionário para compartilhar seu resultado.","completed":"concluído","available":"disponível","sharingAuthorized":"compartilhamento autorizado","completionUnknown":"conclusão desconhecida","receivedInvitation":"Convite recebido","sendIcebreaker":"Enviar um quebra-gelo","outgoingPending":"Convite enviado pendente","inviteAgain":"CONVIDAR NOVAMENTE","invite":"CONVIDAR","results":"RESULTADOS","status":"STATUS","unavailableInTopics":"Este questionário não está disponível nos Tópicos compartilhados atuais.","noEligible":"Não há questionários elegíveis para seus Tópicos compartilhados."},"hi":{"openQuestions":"प्रश्न खोलें","play":"खेलें","dismiss":"बंद करें","viewResults":"नतीजे देखें","viewStatus":"स्थिति देखें","invitation":"आमंत्रण","completedMsg":"पूरा हुआ","sharedQuestionnaires":"साझा प्रश्नावलियाँ","receivedSuffix":"आमंत्रण मिला","you":"आप","undetermined":"नतीजा तय नहीं हुआ","same":"एक जैसा नतीजा","different":"अलग नतीजे","waitShared":"{name} के साझा किए गए नतीजे की प्रतीक्षा है।","waitComplete":"{name} के पूरा करके साझा करने की प्रतीक्षा है।","private":"आपका नतीजा निजी है।","completeToShare":"नतीजा साझा करने के लिए प्रश्नावली पूरी करें।","completed":"पूरा हुआ","available":"उपलब्ध","sharingAuthorized":"साझा करने की अनुमति है","completionUnknown":"पूरा होने की स्थिति अज्ञात","receivedInvitation":"आमंत्रण मिला","sendIcebreaker":"बात शुरू करने का संकेत भेजें","outgoingPending":"भेजा गया आमंत्रण लंबित","inviteAgain":"फिर आमंत्रित करें","invite":"आमंत्रित करें","results":"नतीजे","status":"स्थिति","unavailableInTopics":"यह प्रश्नावली मौजूदा साझा विषयों में उपलब्ध नहीं है।","noEligible":"आपके साझा विषयों के लिए कोई योग्य प्रश्नावली नहीं है।"},"ja":{"openQuestions":"質問を開く","play":"プレイ","dismiss":"閉じる","viewResults":"結果を見る","viewStatus":"状況を見る","invitation":"招待","completedMsg":"完了","sharedQuestionnaires":"共有された質問票","receivedSuffix":"招待を受信","you":"あなた","undetermined":"結果は未確定","same":"同じ結果","different":"異なる結果","waitShared":"{name}が結果を共有するのを待っています。","waitComplete":"{name}が完了して共有するのを待っています。","private":"あなたの結果は非公開です。","completeToShare":"結果を共有するには質問票を完了してください。","completed":"完了","available":"利用可能","sharingAuthorized":"共有が許可されています","completionUnknown":"完了状況は不明","receivedInvitation":"招待を受信","sendIcebreaker":"アイスブレーカーを送る","outgoingPending":"送信した招待は保留中","inviteAgain":"もう一度招待","invite":"招待","results":"結果","status":"状況","unavailableInTopics":"この質問票は現在の共通トピックでは利用できません。","noEligible":"共通トピックに利用できる質問票はありません。"},"ko":{"openQuestions":"질문 열기","play":"플레이","dismiss":"닫기","viewResults":"결과 보기","viewStatus":"상태 보기","invitation":"초대","completedMsg":"완료","sharedQuestionnaires":"공유 설문","receivedSuffix":"초대 받음","you":"나","undetermined":"결과 미확정","same":"같은 결과","different":"다른 결과","waitShared":"{name} 님이 결과를 공유하기를 기다리는 중입니다.","waitComplete":"{name} 님이 완료하고 공유하기를 기다리는 중입니다.","private":"내 결과는 비공개입니다.","completeToShare":"결과를 공유하려면 설문을 완료하세요.","completed":"완료","available":"사용 가능","sharingAuthorized":"공유 허용됨","completionUnknown":"완료 여부 알 수 없음","receivedInvitation":"초대 받음","sendIcebreaker":"아이스브레이커 보내기","outgoingPending":"보낸 초대 대기 중","inviteAgain":"다시 초대","invite":"초대","results":"결과","status":"상태","unavailableInTopics":"현재 공통 주제에서는 이 설문을 사용할 수 없습니다.","noEligible":"공통 주제에 해당하는 설문이 없습니다."},"zh":{"openQuestions":"打开问题","play":"开始","dismiss":"关闭","viewResults":"查看结果","viewStatus":"查看状态","invitation":"邀请","completedMsg":"已完成","sharedQuestionnaires":"共享问卷","receivedSuffix":"收到邀请","you":"你","undetermined":"结果未确定","same":"结果相同","different":"结果不同","waitShared":"正在等待{name}分享结果。","waitComplete":"正在等待{name}完成并分享。","private":"你的结果是私密的。","completeToShare":"完成问卷后才能分享结果。","completed":"已完成","available":"可用","sharingAuthorized":"已授权分享","completionUnknown":"完成状态未知","receivedInvitation":"收到邀请","sendIcebreaker":"发送破冰消息","outgoingPending":"已发送的邀请待回应","inviteAgain":"再次邀请","invite":"邀请","results":"结果","status":"状态","unavailableInTopics":"当前共同话题中无法使用此问卷。","noEligible":"你的共同话题中没有符合条件的问卷。"},"de":{"openQuestions":"FRAGEN ÖFFNEN","play":"SPIELEN","dismiss":"VERWERFEN","viewResults":"ERGEBNISSE ANSEHEN","viewStatus":"STATUS ANSEHEN","invitation":"Einladung","completedMsg":"Abgeschlossen","sharedQuestionnaires":"Gemeinsame Fragebögen","receivedSuffix":"Einladung erhalten","you":"Du","undetermined":"Ergebnis unbestimmt","same":"Gleiches Ergebnis","different":"Unterschiedliche Ergebnisse","waitShared":"Warte auf das geteilte Ergebnis von {name}.","waitComplete":"Warte darauf, dass {name} abschließt und teilt.","private":"Dein Ergebnis ist privat.","completeToShare":"Schließe den Fragebogen ab, um dein Ergebnis zu teilen.","completed":"abgeschlossen","available":"verfügbar","sharingAuthorized":"Teilen erlaubt","completionUnknown":"Abschluss unbekannt","receivedInvitation":"Einladung erhalten","sendIcebreaker":"Einen Eisbrecher senden","outgoingPending":"Gesendete Einladung ausstehend","inviteAgain":"ERNEUT EINLADEN","invite":"EINLADEN","results":"ERGEBNISSE","status":"STATUS","unavailableInTopics":"Dieser Fragebogen ist in den aktuell gemeinsamen Themen nicht verfügbar.","noEligible":"Für eure gemeinsamen Themen sind keine geeigneten Fragebögen verfügbar."},"fr":{"openQuestions":"OUVRIR LES QUESTIONS","play":"JOUER","dismiss":"IGNORER","viewResults":"VOIR LES RÉSULTATS","viewStatus":"VOIR LE STATUT","invitation":"Invitation","completedMsg":"Terminé","sharedQuestionnaires":"Questionnaires partagés","receivedSuffix":"invitation reçue","you":"Vous","undetermined":"Résultat indéterminé","same":"Même résultat","different":"Résultats différents","waitShared":"En attente du résultat partagé par {name}.","waitComplete":"En attente que {name} termine et partage.","private":"Votre résultat est privé.","completeToShare":"Terminez le questionnaire pour partager votre résultat.","completed":"terminé","available":"disponible","sharingAuthorized":"partage autorisé","completionUnknown":"achèvement inconnu","receivedInvitation":"Invitation reçue","sendIcebreaker":"Envoyer un brise-glace","outgoingPending":"Invitation envoyée en attente","inviteAgain":"INVITER À NOUVEAU","invite":"INVITER","results":"RÉSULTATS","status":"STATUT","unavailableInTopics":"Ce questionnaire est indisponible dans les sujets actuellement partagés.","noEligible":"Aucun questionnaire admissible pour vos sujets partagés."},"it":{"openQuestions":"APRI LE DOMANDE","play":"GIOCA","dismiss":"IGNORA","viewResults":"VEDI RISULTATI","viewStatus":"VEDI STATO","invitation":"Invito","completedMsg":"Completato","sharedQuestionnaires":"Questionari condivisi","receivedSuffix":"invito ricevuto","you":"Tu","undetermined":"Risultato indeterminato","same":"Stesso risultato","different":"Risultati diversi","waitShared":"In attesa del risultato condiviso da {name}.","waitComplete":"In attesa che {name} completi e condivida.","private":"Il tuo risultato è privato.","completeToShare":"Completa il questionario per condividere il risultato.","completed":"completato","available":"disponibile","sharingAuthorized":"condivisione autorizzata","completionUnknown":"completamento sconosciuto","receivedInvitation":"Invito ricevuto","sendIcebreaker":"Invia un rompighiaccio","outgoingPending":"Invito inviato in sospeso","inviteAgain":"INVITA DI NUOVO","invite":"INVITA","results":"RISULTATI","status":"STATO","unavailableInTopics":"Questo questionario non è disponibile negli argomenti attualmente condivisi.","noEligible":"Nessun questionario idoneo per i vostri argomenti condivisi."},"pl":{"openQuestions":"OTWÓRZ PYTANIA","play":"GRAJ","dismiss":"ODRZUĆ","viewResults":"ZOBACZ WYNIKI","viewStatus":"ZOBACZ STATUS","invitation":"Zaproszenie","completedMsg":"Ukończono","sharedQuestionnaires":"Wspólne kwestionariusze","receivedSuffix":"otrzymano zaproszenie","you":"Ty","undetermined":"Wynik nieokreślony","same":"Taki sam wynik","different":"Różne wyniki","waitShared":"Oczekiwanie na udostępniony wynik osoby {name}.","waitComplete":"Oczekiwanie, aż {name} ukończy i udostępni wynik.","private":"Twój wynik jest prywatny.","completeToShare":"Ukończ kwestionariusz, aby udostępnić wynik.","completed":"ukończono","available":"dostępne","sharingAuthorized":"udostępnianie dozwolone","completionUnknown":"ukończenie nieznane","receivedInvitation":"Otrzymane zaproszenie","sendIcebreaker":"Wyślij pytanie na przełamanie lodów","outgoingPending":"Wysłane zaproszenie oczekuje","inviteAgain":"ZAPROŚ PONOWNIE","invite":"ZAPROŚ","results":"WYNIKI","status":"STATUS","unavailableInTopics":"Ten kwestionariusz jest niedostępny w obecnych wspólnych Tematach.","noEligible":"Brak kwalifikujących się kwestionariuszy dla wspólnych Tematów."},"uk":{"openQuestions":"ВІДКРИТИ ЗАПИТАННЯ","play":"ГРАТИ","dismiss":"ВІДХИЛИТИ","viewResults":"ПЕРЕГЛЯНУТИ РЕЗУЛЬТАТИ","viewStatus":"ПЕРЕГЛЯНУТИ СТАТУС","invitation":"Запрошення","completedMsg":"Завершено","sharedQuestionnaires":"Спільні опитувальники","receivedSuffix":"отримане запрошення","you":"Ви","undetermined":"Невизначений результат","same":"Однаковий результат","different":"Різні результати","waitShared":"Очікуємо на поширений результат від {name}.","waitComplete":"Очікуємо, поки {name} завершить і поділиться результатом.","private":"Ваш результат приватний.","completeToShare":"Завершіть опитувальник, щоб поділитися результатом.","completed":"завершено","available":"доступно","sharingAuthorized":"поширення дозволено","completionUnknown":"статус завершення невідомий","receivedInvitation":"Отримане запрошення","sendIcebreaker":"Надіслати запитання для знайомства","outgoingPending":"Надіслане запрошення очікує","inviteAgain":"ЗАПРОСИТИ ЗНОВУ","invite":"ЗАПРОСИТИ","results":"РЕЗУЛЬТАТИ","status":"СТАТУС","unavailableInTopics":"Цей опитувальник недоступний у поточних спільних Темах.","noEligible":"Для ваших спільних Тем немає відповідних опитувальників."},"nl":{"openQuestions":"VRAGEN OPENEN","play":"SPELEN","dismiss":"NEGEREN","viewResults":"RESULTATEN BEKIJKEN","viewStatus":"STATUS BEKIJKEN","invitation":"Uitnodiging","completedMsg":"Voltooid","sharedQuestionnaires":"Gedeelde vragenlijsten","receivedSuffix":"ontvangen uitnodiging","you":"Jij","undetermined":"Onbepaald resultaat","same":"Hetzelfde resultaat","different":"Verschillende resultaten","waitShared":"Wachten op het gedeelde resultaat van {name}.","waitComplete":"Wachten tot {name} afrondt en deelt.","private":"Je resultaat is privé.","completeToShare":"Rond de vragenlijst af om je resultaat te delen.","completed":"voltooid","available":"beschikbaar","sharingAuthorized":"delen toegestaan","completionUnknown":"voltooiing onbekend","receivedInvitation":"Ontvangen uitnodiging","sendIcebreaker":"Een ijsbreker sturen","outgoingPending":"Verzonden uitnodiging in behandeling","inviteAgain":"OPNIEUW UITNODIGEN","invite":"UITNODIGEN","results":"RESULTATEN","status":"STATUS","unavailableInTopics":"Deze vragenlijst is niet beschikbaar in de huidige gedeelde Topics.","noEligible":"Geen geschikte vragenlijsten voor jullie gedeelde Topics."},"el":{"openQuestions":"ΑΝΟΙΓΜΑ ΕΡΩΤΗΣΕΩΝ","play":"ΠΑΙΞΤΕ","dismiss":"ΑΠΟΡΡΙΨΗ","viewResults":"ΠΡΟΒΟΛΗ ΑΠΟΤΕΛΕΣΜΑΤΩΝ","viewStatus":"ΠΡΟΒΟΛΗ ΚΑΤΑΣΤΑΣΗΣ","invitation":"Πρόσκληση","completedMsg":"Ολοκληρώθηκε","sharedQuestionnaires":"Κοινά ερωτηματολόγια","receivedSuffix":"λήφθηκε πρόσκληση","you":"Εσείς","undetermined":"Απροσδιόριστο αποτέλεσμα","same":"Ίδιο αποτέλεσμα","different":"Διαφορετικά αποτελέσματα","waitShared":"Αναμονή για το κοινοποιημένο αποτέλεσμα του {name}.","waitComplete":"Αναμονή για να ολοκληρώσει και να κοινοποιήσει ο/η {name}.","private":"Το αποτέλεσμά σας είναι ιδιωτικό.","completeToShare":"Ολοκληρώστε το ερωτηματολόγιο για να κοινοποιήσετε το αποτέλεσμά σας.","completed":"ολοκληρώθηκε","available":"διαθέσιμο","sharingAuthorized":"επιτρέπεται η κοινοποίηση","completionUnknown":"η ολοκλήρωση είναι άγνωστη","receivedInvitation":"Ληφθείσα πρόσκληση","sendIcebreaker":"Αποστολή ερώτησης γνωριμίας","outgoingPending":"Η απεσταλμένη πρόσκληση εκκρεμεί","inviteAgain":"ΠΡΟΣΚΛΗΣΗ ΞΑΝΑ","invite":"ΠΡΟΣΚΛΗΣΗ","results":"ΑΠΟΤΕΛΕΣΜΑΤΑ","status":"ΚΑΤΑΣΤΑΣΗ","unavailableInTopics":"Αυτό το ερωτηματολόγιο δεν είναι διαθέσιμο στα τρέχοντα κοινά Θέματα.","noEligible":"Δεν υπάρχουν επιλέξιμα ερωτηματολόγια για τα κοινά σας Θέματα."},"cs":{"openQuestions":"OTEVŘÍT OTÁZKY","play":"HRÁT","dismiss":"ODMÍTNOUT","viewResults":"ZOBRAZIT VÝSLEDKY","viewStatus":"ZOBRAZIT STAV","invitation":"Pozvánka","completedMsg":"Dokončeno","sharedQuestionnaires":"Sdílené dotazníky","receivedSuffix":"přijatá pozvánka","you":"Vy","undetermined":"Neurčený výsledek","same":"Stejný výsledek","different":"Odlišné výsledky","waitShared":"Čekání na sdílený výsledek od {name}.","waitComplete":"Čekání, až {name} dokončí dotazník a výsledek nasdílí.","private":"Váš výsledek je soukromý.","completeToShare":"Dokončete dotazník, abyste mohli výsledek sdílet.","completed":"dokončeno","available":"dostupné","sharingAuthorized":"sdílení povoleno","completionUnknown":"dokončení není známo","receivedInvitation":"Přijatá pozvánka","sendIcebreaker":"Poslat otázku na prolomení ledů","outgoingPending":"Odeslaná pozvánka čeká","inviteAgain":"POZVAT ZNOVU","invite":"POZVAT","results":"VÝSLEDKY","status":"STAV","unavailableInTopics":"Tento dotazník není v současných společných Tématech dostupný.","noEligible":"Pro vaše společná Témata nejsou žádné vhodné dotazníky."},"sv":{"openQuestions":"ÖPPNA FRÅGOR","play":"SPELA","dismiss":"AVVISA","viewResults":"VISA RESULTAT","viewStatus":"VISA STATUS","invitation":"Inbjudan","completedMsg":"Slutfört","sharedQuestionnaires":"Delade frågeformulär","receivedSuffix":"mottagen inbjudan","you":"Du","undetermined":"Obestämt resultat","same":"Samma resultat","different":"Olika resultat","waitShared":"Väntar på {name}s delade resultat.","waitComplete":"Väntar på att {name} ska slutföra och dela.","private":"Ditt resultat är privat.","completeToShare":"Slutför frågeformuläret för att dela ditt resultat.","completed":"slutfört","available":"tillgängligt","sharingAuthorized":"delning godkänd","completionUnknown":"slutförande okänt","receivedInvitation":"Mottagen inbjudan","sendIcebreaker":"Skicka en isbrytare","outgoingPending":"Skickad inbjudan väntar","inviteAgain":"BJUD IN IGEN","invite":"BJUD IN","results":"RESULTAT","status":"STATUS","unavailableInTopics":"Detta frågeformulär är inte tillgängligt i de nuvarande gemensamma ämnena.","noEligible":"Det finns inga lämpliga frågeformulär för era gemensamma ämnen."}}
function ozChatQuestion(key, values={}) {
  const locale=String(Ih()||"en").toLowerCase().split(/[-_]/)[0];
  const msg=(ozChatQuestionCopy[locale]??ozChatQuestionCopy.en)[key]??ozChatQuestionCopy.en[key]??"";
  return msg.replace(/\{(\w+)\}/g,(token,name)=>Object.hasOwn(values,name)?String(values[name]):token);
}
function bb(t, e, n, s) {
  let i,
    o = {
      text: ""
    },
    r,
    a;
  const c = new Map(),
    l = new Set();
  let d = "";
  const u = new WeakMap();
  function h(x, q) {
    if (u.get(x) === q) return;
    const p = document.activeElement,
      y = p && x.contains(p) ? p.closest("button[data-pc]") : void 0,
      C = y ? ["data-pc", "data-family", "data-value", "data-ping-id"].filter(_ => y.hasAttribute(_)) : [];
    x.innerHTML = q, C.length && y && x.querySelector(C.map(_ => "[" + _ + '="' + CSS.escape(y.getAttribute(_)) + '"]').join(""))?.focus({
      preventScroll: !0
    }), u.set(x, q);
  }
  let m = Promise.resolve();
  const g = x => JSON.stringify([x.owner, x.id]),
    f = () => i?.id && i.owner === t.owner?.id ? e.conversation(i.owner, i.id) : void 0,
    b = x => i === x && t.owner?.id === x.owner;
  function k(x) {
    if (!i?.id || !b(i)) return;
    const q = i,
      p = structuredClone(x);
    o = p, c.set(g(q), p), m = m.then(() => e.setDraft(q.owner, q.id, p)).catch(y => {
      b(q) && ct(ozChatNotice("draftFailed") + Fn(y));
    });
  }
  function w(x, q, anchor) {
    r?.close();
    const p = document.createElement("dialog");
    return r = p, p.className = "ozpc-sheet", p.setAttribute("aria-label", x), p.innerHTML = `<header><h2>${K(x)}</h2><button type="button" data-close aria-label="${ozChatFormatHtml("close", {name:x})}">✕</button></header><div class="ozpc-sheet-body">${q}</div><p class="ozpc-error" role="status"></p>`, p.querySelector("[data-close]").onclick = () => p.close(), p.addEventListener("close", () => {
      p.remove(), r === p && (r = void 0);
    }, {
      once: !0
    }), document.getElementById("client-controls").append(p), p.showModal(), anchorHud068Dialog(p,anchor), p;
  }
  function I(x, q) {
    const p = x.querySelector(".ozpc-error");
    p && (p.textContent = q);
  }
  async function $(x, q) {
    try {
      await x();
    } catch (p) {
      const message=ozChatFormatError(Fn(p)); q?.open ? I(q, message) : ct(message);
    }
  }
  function v(x) {
    const q = Ji(x);
    if (!q || !i) return;
    if (!yb(i.owner)) {
      window.open(q, "_blank", "noopener,noreferrer");
      return;
    }
    const p = w(ui067("openExternalLink"), `<p class="ozpc-break">${K(q)}</p><a class="ozpc-commit" data-external href="${K(q)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${ui067Html("openLink")}</a>`);
    p.querySelector("a").onclick = () => p.close();
  }
  const P = document.getElementById("chat-transmitter"),
    L = {moods: "iAm", intentions: "iWant", emojis: "myEmojis"},
    N = ozChatExpressionGlyph;
  function A(x, q = !1) {
    return ozChatExpressionValues(x.peerHud, {
      detailed: q,
      suffix: x.peerHudRevision ? '' : ' · ' + chatAccessibility('initialCard'),
      reply: Rt(x) ? (family, value, text, title) => gt('expression', text, `class="expression-value" data-family="${family}" data-value="${K(value)}" data-revision="${K(x.peerHudRevision)}" title="${K(title)}" aria-label="${K(chatAccessibility('replyTo', {name:title}))}"`) : undefined
    });
  }
  function Z(x) {
    return Rt(x) ? e.questions(i.owner, x.id) : [];
  }
  function M(x, q = !1) {
    const p = e.icebreakers(i.owner, x.id),
      y = Rt(x),
      C = p.incomingPingId,
      _ = Z(x),
      j = _.some(Me => Me.invites.some(_e => !_e.mine && _e.state === "pending")),
      de = Me => Me ? `<span class="ice-time"> · ${K(la(Me, true))}</span>` : "",
      Se = C ? "PONG" : "PING",
      Ne = (Me, _e, rt, dt, ft = "") => gt(y ? Me : "expand", (y ? `<span class="ice-icon" aria-hidden="true">${_e}</span>` : "") + rt, `class="ice-chip" title="${K(dt)}" aria-label="${K(dt)}" ${ft}`),
      Ge = activityText(Ih(), y ? "pokeSend" : "pokePassive", {mine:activityCount(Ih(),p.mine),peer:activityCount(Ih(),p.peer)}),
      Je = activityText(Ih(), y ? C ? "returnPing" : "sendPing" : "pingPong") + ". " + activityText(Ih(), "pingCounts", {outgoing:activityCount(Ih(),p.outgoingPings),incoming:activityCount(Ih(),p.incomingPings),completed:activityCount(Ih(),p.rallies)}),
      et = Ne("poke", "☞", `POKE <b>${K(activityCount(Ih(),p.mine))}</b>${de(p.pokeAt)}`, Ge, `data-peer-key="${K(x.peerKey)}"`) + Ne(C ? "pong" : "ping", "↔", `${Se} <b>${K(activityCount(Ih(),p.outgoingPings))}</b><span class="ice-rallies"> · ✓${K(activityCount(Ih(),p.rallies))}</span>${de(p.rallyAt)}`, Je, C ? `data-ping-id="${K(C)}"` : "") + (_.length ? gt("q", "[Q]" + (j ? '<span aria-hidden="true"> •</span>' : ""), `class="ice-chip ${j ? "ozpc-invited" : ""}" aria-label="${K(chatAccessibility(j ? 'sharedInvite' : 'shared'))}"`) : "");
    return q ? `<section class="hud-detail"><h3>${K(ozChatHudText("icebreakers"))}</h3><p>${K(activityText(Ih(), "pokeDetail", {mine:activityCount(Ih(),p.mine),peer:activityCount(Ih(),p.peer)}))}${p.pokeAt ? " · " + K(la(p.pokeAt)) : ""}</p>
      <p>${K(activityText(Ih(), "pingDetail", {outgoing:activityCount(Ih(),p.outgoingPings),incoming:activityCount(Ih(),p.incomingPings),completed:activityCount(Ih(),p.rallies)}))}${p.rallyAt ? " · " + K(la(p.rallyAt)) : ""}</p>
      <div class="hud-actions">${y ? et : ""}${y && C ? gt("ping", K(ozChatHudText("sendAgain"))) : ""}</div>
      ${x.iceDelivery ? `<small>${K(Ua(x.iceDelivery))}</small>` : ""}</section>` : et;
  }
  function J(x, q) {
    return `<div class="local-expressions expression-strip">${oi.flatMap(([y]) => (oz46HudDrafts.get("hud:"+i.owner+":"+x.id)??x.ownHud)[y].map(C => {
      const _ = N(y, C);
      return _ ? gt(Rt(x) ? "local" : "configure", K(_), `class="expression-value" data-family="${y}" aria-label="${ui067Html(L[y])}"`) : "";
    })).join("")}</div>` + gt("configure", `<span aria-hidden="true">⚙</span><small>${K(q)}</small>`, `class="local-config" aria-label="${K(chatAccessibility('configure',{name:q}))}" title="${K(chatAccessibility('conversationExpressions',{name:q}))}"`);
  }
  function E(x, q) {
    if (q === "receive") return `<p class="hud-source">${K(ozChatHudText(x.peerHudRevision ? "lastReceived" : "initialExpressions"))}</p>` + A(x, !0) + M(x, !0);
    const p = oi.map(([C]) => {
        const _ = (oz46HudDrafts.get("hud:"+i.owner+":"+x.id)??x.ownHud)[C].map(j => [N(C, j), C === "emojis" ? Rf(j) : vi(C, j)].filter(Boolean).join(" ")).join(" · ") || "—";
        return gt("edit-hud", `<strong>${ui067Html(L[C])}</strong><span>${K(_)}</span>`, `class="local-family" data-family="${C}" ${Rt(x) ? "" : "disabled"}`);
      }).join(""),
      y = Rt(x) && t.owner?.name !== x.ownCard.name && t.owner?.name !== x.ownPresentation?.name;
    return p + (x.hudDelivery ? `<p aria-live="polite">${K(Ua(x.hudDelivery))}</p>` : "") + (y ? gt("disclose", K(ozChatPrivacyText("shareName"))) : "");
  }
  function T(x, q, anchor) {
    const p = q === "receive" ? Tt(x) : t.owners.find(C => C.id === i?.owner)?.name || "Persona",
      y = w(p + " · " + ozChatHudText(q === "receive" ? "communicationHud" : "myExpressions"), E(x, q), anchor);
    y.dataset.panel = q, y.addEventListener("click", ge);
  }
  const O = x => Array.from(x.children).forEach((q, p) => {
      q.hidden = (p + 1) * 28 > x.clientWidth;
    }),
    R = new ResizeObserver(x => x.forEach(({
      target: q
    }) => O(q)));
  let D = [];
  function ne() {
    D.forEach(x => R.unobserve(x)), D = Array.from(document.querySelectorAll("#chats .expression-strip, #chat-transmitter .expression-strip")), D.forEach(x => {
      O(x), R.observe(x);
    });
  }
  let F = 0;
  const X = new Set();
  function ie() {
    F || (F = requestAnimationFrame(() => {
      F = 0;
      const x = i,
        q = n.querySelector("[data-thread]"),
        p = Ye();
      if (!x || !x.id || x.question !== void 0 || !b(x) || !q || document.hidden || document.querySelector("dialog[open]") || p.screen !== "chats" || p.owner !== x.owner || p.conversation !== x.id) return;
      const y = f(),
        C = q.getBoundingClientRect();
      if (!y?.canSend || !C.height || !y.unseenMessages?.length) return;
      const _ = y.unseenMessages.filter(j => {
        if (X.has(j)) return !1;
        const de = q.querySelector('[data-message="' + CSS.escape(j) + '"]')?.getBoundingClientRect();
        return de && de.height > 0 && de.bottom > C.top && de.top < C.bottom;
      });
      _.length && (_.forEach(j => X.add(j)), e.viewedMessages(x.owner, x.id, y.requestId, _).catch(j => {
        b(x) && ct(Fn(j));
      }).finally(() => _.forEach(j => X.delete(j))));
    }));
  }
  document.addEventListener("close", ie, !0);
  function ce(x) {
    const q = Z(x);
    return x.messages.map((p, y) => {
      const C = p.question && q.find(Je => Je.key === p.question && p.request === x.requestId),
        _ = C && C.invites.find(Je => Je.id === p.id),
        j = y > 0 && x.messages[y - 1].mine === p.mine,
        de = C && p.kind === "q-invite" && _ && !p.mine && _.state === "pending" ? gt("play", K(ozChatQuestion(C.mineDone ? "openQuestions" : "play"))) + gt("dismiss", K(ozChatQuestion("dismiss"))) : C && p.kind === "q-done" ? gt("results", K(ozChatQuestion(C.comparison ? "viewResults" : "viewStatus"))) : "",
        Se = p.ice,
        Ne = Se?.kind === "question" ? '<div class="ozpc-options">' + Se.choices.map((Je, et) => {
          const Me = x.messages.some(_e => _e.ice?.kind === "answer" && _e.ice.question === p.id && _e.mine);
          return Rt(x) && !p.mine && !Me ? gt("ice-answer", K(Je), 'data-choice="' + et + '"') : "<span>" + K(Je) + "</span>";
        }).join("") + "</div>" : Se?.kind === "answer" ? "<blockquote>" + K(x.messages.find(Je => Je.id === Se.question)?.text || "Icebreaker") + "</blockquote>" : "",
        Ge = p.mine ? p.acknowledged ? ui067("acknowledged") : Ua(p.delivery) : "";
      return `<article class="ozpc-message ${p.mine ? "ozpc-mine" : ""} ${j ? "ozpc-grouped" : ""}" data-message="${K(p.id)}" ${p.question ? `data-qkey="${K(p.question)}"` : ""}>
        ${p.reply ? `<blockquote>${K(Tl(p.reply))}</blockquote>` : p.replyUnavailable ? `<blockquote>${ui067Html("replyUnavailable")}</blockquote>` : ""}
        ${p.spot ? gt("open-spot",`<span class="ozpc-topic-mark" aria-hidden="true">◎</span><span class="ozpc-topic-copy"><small>${ui067Html("spot")}</small><strong>${K(p.text)}</strong></span><span class="ozpc-topic-arrow" aria-hidden="true">›</span>`,`class="ozpc-topic" aria-label="${ui067Html("openSpot", {name: p.text})}"`) : p.topic ? gt("open-topic", `<span class="ozpc-topic-mark" aria-hidden="true">◇</span><span class="ozpc-topic-copy"><small>${ui067Html("topic")}</small><strong>${K(p.text)}</strong>${p.topic.trail.length ? "<span>" + K(p.topic.trail.join(" › ")) + "</span>" : ""}</span><span class="ozpc-topic-arrow" aria-hidden="true">›</span>`, `class="ozpc-topic" aria-label="${ui067Html("openTopic", {name: p.text})}"`) : `<p class="${Tf(p.format)}">${p.kind === "q-invite" ? "[Q] "+K(ozChatQuestion("invitation"))+" · " : p.kind === "q-done" ? "[Q] "+K(ozChatQuestion("completedMsg"))+" · " : ""}${p.kind ? K(p.text) : gb(p.text)}</p>${Ji(p.url) ? gt("url", K(p.url), 'class="ozpc-url"') : ""}`}
        <div class="ozpc-line ozpc-message-footer"><time title="${K(Rl(p.at))}">${K(new Date(p.at).toLocaleTimeString(void 0, {
        hour: "2-digit",
        minute: "2-digit"
      }))}</time><small>${K(Ge)}</small>
        ${Ne}${de}${Rt(x) && !p.mine && x.pendingIds?.includes(p.id) ? gt("ack", ui067Html("ack")) : ""}${Rt(x) && p.canCancel ? gt("cancel-unsent", K(ui053("cancel"))) : ""}
        ${!p.kind && Rt(x) ? gt("message-actions", "⋯", `class="ozpc-subtle" aria-label="${ui067Html("messageActions")}"`) : ""}</div></article>`;
    }).join("") || `<p class="ozpc-empty">${ui067Html("noLocalMessages")}</p>`;
  }
  function te(x, q) {
    return "#chats/private/" + encodeURIComponent(x.owner) + "/" + encodeURIComponent(x.id) + "/q" + (q ? "/" + encodeURIComponent(q) : "");
  }
  function ae(x) {
    const q = Z(x),
      p = i.question,
      y = p ? q.filter(C => C.key === p) : q;
    n.innerHTML = `<section class="ozpc ozpc-questions" data-question-screen><h2>${K(ozChatQuestion("sharedQuestionnaires"))}</h2><small>${K(Tt(x))} · ${K(t.owner?.name || "")}</small>
    ${y.map(C => {
      const _ = C.invites.filter(Ne => !Ne.mine && Ne.state === "pending"),
        j = C.comparison,
        de = C.invites.some(Ne => Ne.mine && Ne.state === "pending"),
        Se = j ? `<div class="ozpc-comparison ${j.same === !0 ? "same" : j.same === !1 ? "different" : ""}"><div><small>${K(ozChatQuestion("you"))}</small><strong>${K(j.mine.label)}</strong></div><div><small>${K(Tt(x))}</small><strong>${K(j.peer.label)}</strong></div></div><small>${K(ozChatQuestion(j.same === null ? "undetermined" : j.same ? "same" : "different"))}</small>` : `<p>${K(ozChatQuestion(C.mineDone ? C.shared ? C.peerDone ? "waitShared" : "waitComplete" : "private" : "completeToShare",{name:Tt(x)}))}</p>`;
      return `<article data-qkey="${K(C.key)}"><h3>${K(C.label)}</h3><small>${q.some(Ne => Ne.key !== C.key && Ne.label === C.label) ? K(C.level) + " · " : ""}${K(C.package.split(".").slice(2, -1).join(" "))} · ${K(C.version)}</small><p>${K(ozChatQuestion("you"))} · ${K(ozChatQuestion(C.mineDone ? "completed" : "available"))}${C.shared ? " · "+K(ozChatQuestion("sharingAuthorized")) : ""}　 ${K(Tt(x))} · ${K(ozChatQuestion(C.peerDone ? "completed" : "completionUnknown"))}</p>
      ${_.map(Ne => `<div data-invite="${K(Ne.id)}"><small>${K(ozChatQuestion("receivedInvitation"))}</small> ${gt("play", K(ozChatQuestion(C.mineDone ? "openQuestions" : "play")))} ${gt("dismiss", K(ozChatQuestion("dismiss")))}</div>`).join("")}
      <div class="ozpc-options">${Af(C).length ? gt("ice-choose", K(ozChatQuestion("sendIcebreaker"))) : ""}${_.length ? "" : gt("play", K(ozChatQuestion(C.mineDone ? "openQuestions" : "play")))}${de ? "<small>"+K(ozChatQuestion("outgoingPending"))+"</small>" : gt("invite", K(ozChatQuestion(C.invites.some(Ne => Ne.mine) ? "inviteAgain" : "invite")))}${C.mineDone && !C.shared ? gt("share-result", K(ozChatPrivacyText("shareResult"))) : ""}${!p && (j || C.peerDone || C.shared) ? gt("results", K(ozChatQuestion(j ? "results" : "status"))) : ""}</div>${p ? Se : ""}</article>`;
    }).join("") || `<p>${Rt(x) ? K(ozChatQuestion(p ? "unavailableInTopics" : "noEligible")) : Ce(x)}</p>`}</section>`;
  }
  function fe(x) {
    x.style.height = "auto", x.value && (x.style.height = Math.min(64, Math.max(33, x.scrollHeight + 2)) + "px");
  }
  function we(x) {
    const q = n.querySelector("[data-draft-reference]");
    if (!q) return;
    q.innerHTML = o.reply ? `<div>${ui067Html("replyTo")} <strong>${K(Tl(o.reply))}</strong>${da(x, o.reply) ? "" : `<small>${ui067Html("replyRefChanged")}</small>`}</div>${gt("remove-ref", "✕", `aria-label="${ui067Html("removeDraftReference")}"`)}` : "", q.hidden = !o.reply;
    const p = n.querySelector("[data-composer]");
    p.className = Tf(o.format), p.value !== (o.text || "") && (p.value = o.text || ""), fe(p);
    const y = n.querySelector("[data-url-preview]"),
      C = n.querySelector("[data-send]"),
      _ = l.has(g(i));
    C.disabled = !Rt(x) || _ || !o.text?.trim() || !!(o.url && !Ji(o.url)) || !!(o.reply && !da(x, o.reply)), C.textContent = ui067(_ ? "sending" : "send"), p.placeholder = Rt(x) ? ui067("messageTo", {name: Tt(x)}) : ui067("readOnlyConversation"), y.textContent = o.url ? ui067("link") + " · " + o.url : "", y.hidden = !o.url;
  }
  function Ce(x) {
    if (x.requiresAuthorization) return ui067("restoredHistory");
    if (x.blocked) return ui067("peerBlocked");
    if (!Rt(x)) return ui067("readOnlyHistory");
    const q = wt.status().find(p => p.id === qh)?.state;
    return !navigator.onLine || !q || !["READY", "RESTORING", "CONNECTED"].includes(q) ? ui067("privateOffline") : "";
  }
  function re(x) {
    const q = n.querySelector("[data-chat-seen]"),
      p = n.querySelector(".ozpc-person"),
      y = x.lastSeen;
    p?.classList.toggle("ozpc-online", !!y && x.liveSeen !== !1 && Date.now() - y < 9e4), q && (q.textContent = y ? la(y) : "—", q.title = y ? ui067("lastSeen", {time: Rl(y)}) : ui067("lastSeenUnknown"));
  }
  function ye(x, q) {
    const p = n.querySelector("[data-conversation]");
    (q || !p) && (n.innerHTML = `<div class="ozpc" data-conversation><header class="ozpc-header" data-head></header><div data-state class="ozpc-state" role="status"></div><div class="ozpc-scroll"><div class="ozpc-thread" aria-label="Message history" data-thread tabindex="0"></div>${gt("latest", "↓", 'class="ozpc-latest" aria-label="Latest message" hidden')}</div><form class="ozpc-compose"><div class="ozpc-ref" data-draft-reference hidden></div><span data-url-preview class="ozpc-break"></span><label class="ozpc-a11y" for="ozpc-text">Private message</label><textarea id="ozpc-text" data-composer rows="1" placeholder="Private message…"></textarea><div class="ozpc-controls">${gt("tools", "＋", 'aria-label="Composition tools"')}${gt("reply-picker", "Reply to…", 'class="ozpc-subtle"')}<button type="submit" class="ozpc-commit" data-send>Send</button></div></form></div>`);
    for (const [selector, key] of [["[data-thread]", "messageHistory"], ["[data-pc=latest]", "latestMessage"], ["[data-pc=tools]", "composeTools"]]) {
      n.querySelector(selector).setAttribute("aria-label", ui067(key));
    }
    n.querySelector('label[for="ozpc-text"]').textContent = ui067("privateMessage");
    n.querySelector("[data-pc=reply-picker]").textContent = ui067("replyTo");
    const y = t.owners.find(Se => Se.id === i.owner)?.name || "Persona";
    h(n.querySelector("[data-head]"), `<button type="button" class="ozpc-person" data-peer-key="${K(x.peerKey)}" data-pc="peer" aria-label="${ui067Html("openPeer", {name: Tt(x)})}">${_g(x)}<strong>${K(Tt(x))}</strong></button>
      <time class="ozpc-last-seen" data-chat-seen></time><div class="peer-expressions expression-strip" aria-label="${ui067Html("peerExpressions")}"></div>
      ${Rt(x)&&x.revealReceived053&&!x.ownPresentation?.name?gt("reveal-select",K(ui053("requested")),'class="oz053-reveal"'):''}
      ${Rt(x)&&x.peerCard.presentation==="anonymous"&&!x.peerPresentation?.name?gt("ask-reveal",K(ui053(x.revealSent053?"sent":"ask")),'class="oz053-reveal"'+(x.revealSent053?' disabled':'')):''}
      ${gt("privacy", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>', `class="hud-tool" aria-label="${ui067Html("conversationPrivacy")}"`)}
      ${gt("expand", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', `class="hud-tool" aria-label="${ui067Html("expandCommunication")}" aria-haspopup="dialog"`)}`), re(x), h(n.querySelector(".peer-expressions"), A(x)), n.querySelector("[data-conversation]")?.append(P), P.hidden = !1, Q("context-dock").hidden=false, h(P, '<div class="receiving-ice" data-ice>' + M(x) + '</div><div class="ozpc-self-game">' + J(x, y) + "</div>"), ne(), r?.open && r.dataset.panel && h(r.querySelector(".ozpc-sheet-body"), E(x, r.dataset.panel)), n.querySelector("[data-state]").textContent = Ce(x);
    const C = n.querySelector("[data-thread]"),
      _ = ce(x),
      j = n.querySelector("[data-pc=latest]"),
      de = () => C.scrollHeight - C.clientHeight - C.scrollTop < 20;
    if (q || d !== _) {
      const Se = q || de(),
        Ne = C.scrollTop,
        Ge = C.lastElementChild?.getAttribute("data-message"),
        Je = document.activeElement?.closest("[data-message] [data-pc]"),
        et = Je?.closest("[data-message]")?.dataset.message;
      C.innerHTML = _, d = _, et && Je?.dataset.pc && C.querySelector('[data-message="' + CSS.escape(et) + '"] [data-pc="' + CSS.escape(Je.dataset.pc) + '"]')?.focus({
        preventScroll: !0
      }), C.scrollTop = Se ? C.scrollHeight : Ne;
      const Me = C.lastElementChild;
      !q && Se && Me?.dataset.message && Me.dataset.message !== Ge && !Me.classList.contains("ozpc-mine") && matchMedia("(prefers-reduced-motion:no-preference)").matches && Me.animate([{
        opacity: .62,
        transform: "translateY(2px)"
      }, {
        opacity: 1,
        transform: "none"
      }], {
        duration: 135,
        easing: "ease-out"
      });
    }
    C.onscroll = () => {
      j.hidden = de(), ie();
    }, j.hidden = de(), ie(), n.querySelectorAll(".ozpc-compose button,.ozpc-compose textarea").forEach(Se => Se.disabled = !Rt(x) || l.has(g(i))), we(x);
  }
  function G(x = !1) {
    if (!i || !b(i)) return;
    if (i.mode === "spot") {
      n.innerHTML = `<div class="ozpc"><h2>${K(chatEntryText(Ih(),"spotTitle"))}</h2><p class="ozpc-empty">${K(chatEntryText(Ih(),"groupUnavailable"))}</p><a href="#spots" class="ozpc-entry">${K(chatEntryText(Ih(),"browseSpots"))}</a></div>`;
      return;
    }
    if (!i.id) {
      const p = e.conversations(i.owner);
      n.innerHTML = `<div class="ozpc ozpc-list">${conversationGroups(p).map(chatGroup053).join("") || `<p class="ozpc-empty">${K(chatEntryText(Ih(),"noPrivate"))}</p>`}</div>`;
      return;
    }
    const q = f();
    if (!q) {
      n.innerHTML = `<div class="ozpc"><p class="ozpc-empty">${K(chatEntryText(Ih(),"workspaceUnavailable"))}</p></div>`;
      return;
    }
    if (i.question !== void 0) {
      ae(q);
      return;
    }
    ye(q, x);
  }
  function pe(x, q, p, anchor) {
    const y = structuredClone(oz46HudDrafts.get("hud:"+x.owner+":"+q.id)??q.ownHud),
      C = q.ownHudRevision,
      _ = p === "emojis" ? 5 : 3,
      j = zn(fb(p), !0),
      de = pn(j.map(Ge => Ai(Ge, y[p].includes(Ge.id), {
        value: Ge.id
      }, p === "emojis")).join(""), p === "emojis"),
      Se = w(ui067(L[p]), `
      <fieldset data-hud-group="${p}"><legend>${K(oi.find(([Ge]) => Ge === p)[2])} · <span data-count aria-live="polite"></span></legend>${de}</fieldset>
      `, anchor);
    function Ne() {
      const Ge = y[p];
      Se.querySelector("[data-count]").textContent = `${new Intl.NumberFormat(Ih()).format(Ge.length)} · ${ozChatFormatText("choose", {count:p === "emojis" ? "0–5" : "1–3"})}`, Se.querySelectorAll("[data-value]").forEach(Je => {
        Je.disabled = !Ge.includes(Je.dataset.value) && Ge.length >= _;
      });
    }
    Ne(), Se.addEventListener("click", Ge => {
      const Je = Ge.target.closest("button[data-value]");
      if (!Je) return;
      const current=f();
      if(!b(x)||!current||current.requestId!==q.requestId||!Rt(current)){Se.close();return;}
      const et = Je.closest("[data-hud-group]").dataset.hudGroup,
        Me = Je.dataset.value;
      if (y[et].includes(Me)) y[et] = y[et].filter(_e => _e !== Me);else if (y[et].length < (et === "emojis" ? 5 : 3)) y[et].push(Me);else {
        I(Se, ozChatFormatText("chooseUpTo", {count:et === "emojis" ? 5 : 3}));
        return;
      }
      I(Se, ""), Je.setAttribute("aria-pressed", String(y[et].includes(Me))), Ne();
      const value=structuredClone(y), key='hud:'+x.owner+':'+q.id;
      oz46HudDrafts.set(key,value);oz46Schedule(key,async()=>{const current=e.conversations(x.owner).find(v=>v.id===q.id);if(current?.active&&current.requestId===q.requestId)await e.chat(x.owner,q.id,'hud',value,q.requestId);if(oz46HudDrafts.get(key)===value)oz46HudDrafts.delete(key);});
    });
  }

  function me(x, q) {
    const p = f();
    if (!b(x) || !p?.active || !da(p, q)) {
      ct(ozChatNotice("replyChanged"));
      return;
    }
    k({
      ...o,
      reply: q
    }), we(p), n.querySelector("[data-composer]")?.focus();
  }
  function ee(x, q) {
    const p = [],
      y = (j, de) => de.length ? `<fieldset><legend>${K(j)}</legend><div class="ozpc-options">${de.map(Se => `<button type="button" data-reference="${p.push(Se) - 1}">${K(Tl(Se))}</button>`).join("")}</div></fieldset>` : "";
    let C = "";
    for (const j of ["mine", "peer"]) {
      const de = j === "mine" ? q.ownHud : q.peerHud,
        Se = j === "mine" ? q.ownHudRevision : q.peerHudRevision,
        Ne = oi.flatMap(([Ge, Je]) => (de?.[Ge] || []).map(et => ({
          kind: Je,
          id: et,
          label: vi(Ge, et),
          side: j,
          revision: Se
        })));
      C += y(j === "mine" ? ozChatFormatText("yourHud") : `${Tt(q)} · HUD`, Ne);
    }
    C += y(ozChatFormatText("messages"), q.messages.slice().reverse().map(j => ({
      kind: "message",
      id: j.id,
      label: j.text.slice(0, 120)
    })));
    const _ = w(ui067("replyTo"), C || `<p>${ui067Html("noReplyTargets")}</p>`);
    _.addEventListener("click", j => {
      const de = j.target.closest("[data-reference]");
      de && (_.close(), me(x, p[Number(de.dataset.reference)]));
    });
  }
  function ue(x, q) {
    const p = w(ui067("conversationPrivacy") + " · " + Tt(q), `<div class="ozpc-options">${gt("block", ui067Html(q.blocked ? "unblock" : "block"))}${gt("history", ui067Html("clearHistory"), q.messages.length ? "" : "disabled")}${gt("remove", ui067Html("removeContact"), q.active || q.admitted ? "" : "disabled")}</div>`),
      y = () => {
        const C = f();
        if (!C || !b(x)) {
          p.close();
          return;
        }
        p.querySelector("[data-pc=block]").textContent = ui067(C.blocked ? "unblock" : "block"), p.querySelector("[data-pc=remove]").disabled = !(C.active || C.admitted), p.querySelector("[data-pc=history]").disabled = !C.messages.length;
      };
    window.addEventListener("oz:private-change", y), p.addEventListener("close", () => window.removeEventListener("oz:private-change", y), {
      once: !0
    }), p.addEventListener("click", C => {
      const _ = C.target.closest("[data-pc]")?.dataset.pc,
        j = f();
      if (!(!b(x) || !j || !_)) {
        if (_ === "history") {
          Te(x, j);
          return;
        }
        _ === "block" && $(async () => {
          await e.setBlocked(x.owner, q.peerKey, !j.blocked), p.close();
        }, p), _ === "remove" && confirmRemove053(C.target.closest("button"),Tt(j),async()=>{
          if(!b(x)||f()?.requestId!==j.requestId)throw Error("Conversation changed");
          await e.removeContact(x.owner,q.id);p.close();
        });
      }
    });
  }
  function Te(x, q) {
    const p = w(ozChatPrivacyText("historyTitle"), `<p>${ozChatPrivacyHtml("historyExplanation")}</p><div class="ozpc-history">${q.messages.map(y => Tr({
      id: y.id,
      label: (y.mine ? ozChatPrivacyText("you") : y.senderName || Tt(q)) + " · " + y.text.slice(0, 180)
    }, !1, {}, !1, !1, `<span><small>${y.mine ? ozChatPrivacyText("you") : K(y.senderName || Tt(q))} · ${K(Rl(y.at))}</small>${K(y.text.slice(0, 180))}</span>`)).join("") || `<p>${ozChatPrivacyHtml("noMessages")}</p>`}</div>${q.messages.length ? `<div class="ozpc-options"><button data-picked disabled>${ozChatPrivacyHtml("clearSelected")}</button><button data-all>${ozChatPrivacyHtml("clearAll")}</button></div>` : ""}`);
    p.addEventListener("change", () => {
      const y = p.querySelector("[data-picked]");
      y && (y.disabled = !p.querySelector("input:checked"));
    }), p.addEventListener("click", y => {
      const C = y.target.closest("[data-picked],[data-all]");
      if (!C || !b(x)) return;
      const j = C.hasAttribute("data-all") ? q.messages.map(Se => Se.id) : [...p.querySelectorAll("input:checked")].map(Se => Se.value);
      if (!j.length) {
        I(p, ozChatPrivacyText("chooseMessages"));
        return;
      }
      const de = w(ozChatPrivacyText("clearTitle"), `<p>${ozChatPrivacyHtml("clearConfirm", {count: new Intl.NumberFormat(Ih()).format(j.length), name: Tt(q)})}</p><button type="button" data-clear class="ozpc-commit">${ozChatPrivacyHtml("clearTitle")}</button>`);
      de.querySelector("button[data-clear]").addEventListener("click", () => void $(async () => {
        if (!b(x)) throw Error("Workspace changed.");
        await e.clearHistory(x.owner, q.id, j), de.close(), G();
      }, de));
    });
  }
  function B(x, q, p) {
    const y = e.conversations(x.owner).filter(de => Rt(de) && de.id !== q.id),
      C = w(ozChatHudText("sendContacts"), `<p>${K(ozChatHudText(p.reply ? "replyContext" : "reviewContent"))}</p><blockquote>${K(p.text)}${p.url ? "<br>" + K(p.url) : ""}</blockquote><div>${y.length ? pn(y.map(de => Tr({
        id: de.id,
        label: Tt(de)
      }, !1, {
        to: de.id
      })).join(""), !1, !0) : `<p>${K(ozChatHudText("noContacts"))}</p>`}</div>${y.length ? `<button type="button" data-forward class="ozpc-commit" disabled>${K(ozChatHudText("sendSelected"))}</button>` : ""}<div data-results role="status"></div>`),
      _ = C.querySelector("[data-forward]");
    if (!_) return;
    const j = () => {
      _.disabled = !C.querySelector("[data-to]:checked:not(:disabled)");
    };
    C.addEventListener("change", j), _.onclick = () => void $(async () => {
      if (!b(x) || !f()?.active) throw Error("Admission changed.");
      const de = [...C.querySelectorAll("[data-to]:checked")];
      if (!de.length) throw Error("Choose at least one Contact.");
      _.disabled = !0, I(C, "");
      for (const Se of de) {
        if (!b(x)) return;
        const Ne = e.conversation(x.owner, Se.dataset.to),
          Ge = document.createElement("p");
        try {
          if (!Ne?.active) throw Error("Admission ended");
          await e.chat(x.owner, Ne.id, "message", se(p, !1)), Ge.textContent = `${Tt(Ne)} · ${ozChatHudText("locallySubmitted")}`, Se.checked = !1, Se.disabled = !0;
        } catch (Je) {
          Ge.textContent = (Ne ? Tt(Ne) : ozChatFormatText("contact")) + " · " + ozChatFormatError(Fn(Je));
        }
        C.querySelector("[data-results]").append(Ge);
      }
      j();
    }, C);
  }
  function W(x, q, p) {
    const y = w(ui067("messageActions"), `<blockquote>${K(p.text)}</blockquote>${Rt(q) ? `<div class="ozpc-options"><button type="button" data-reply>${K(ozChatHudText("replyMessage"))}</button>${p.topic ? "" : `<button type="button" data-forward>${K(ozChatHudText("forward"))}</button>`}</div>` : ""}`);
    y.querySelector("[data-reply]")?.addEventListener("click", () => {
      y.close(), me(x, {
        kind: "message",
        id: p.id,
        label: p.text.slice(0, 120)
      });
    }), y.querySelector("[data-forward]")?.addEventListener("click", () => {
      b(x) && B(x, q, p);
    });
  }
  function V(x, q) {
    const p = o.format || {},
      y = w(ui067("composeTools"), `<fieldset><legend>${ozChatFormatHtml("appearance")}</legend><div class="ozpc-options"><label>${ozChatFormatHtml("font")} <select data-font>${Wg.map(_ => `<option value="${_}" ${p.font === _ ? "selected" : ""}>${ozChatFormatHtml(_ === "sans" ? "sans" : _ === "serif" ? "serif" : "mono")}</option>`).join("")}</select></label><label>${ozChatFormatHtml("color")} <select data-color>${Jg.map(_ => `<option value="${_}" ${p.color === _ ? "selected" : ""}>${ozChatFormatHtml(_)}</option>`).join("")}</select></label></div><label class="ozpc-check">${vc("data-bold", !!p.bold)} ${ozChatFormatHtml("bold")}</label><label class="ozpc-check">${vc("data-italic", !!p.italic)} ${ozChatFormatHtml("italic")}</label></fieldset><fieldset><legend>${ozChatFormatHtml("emoticons")}</legend><div class="ozpc-options">${Hc.map(([_, j]) => `<button type="button" data-emoji="${K(_)}" aria-label="${K(ozChatEmojiLabel(_, j))}">${K(_)}</button>`).join("")}</div></fieldset><label>${ozChatFormatHtml("link")} <input type="url" data-url placeholder="https://" value="${K(o.url || "")}"></label><button class="ozpc-commit" type="button" data-apply>${ozChatFormatHtml("apply")}</button><button type="button" data-multi>${ozChatFormatHtml("sendDraft")}</button>`);
    function C() {
      if (!b(x) || !f()?.active) throw Error("Admission changed.");
      const _ = y.querySelector("[data-url]").value.trim();
      if (_ && !Ji(_)) throw Error("Use an HTTP or HTTPS link without credentials.");
      const j = {
        font: y.querySelector("[data-font]").value,
        color: y.querySelector("[data-color]").value
      };
      y.querySelector("[data-bold]").checked && (j.bold = !0), y.querySelector("[data-italic]").checked && (j.italic = !0), k({
        ...o,
        url: _ || void 0,
        format: j
      }), we(q);
    }
    y.querySelector("[data-apply]").addEventListener("click", () => {
      try {
        C(), y.close();
      } catch (_) {
        I(y, ozChatFormatError(Fn(_)));
      }
    }), y.addEventListener("click", _ => {
      const j = _.target.closest("[data-emoji]");
      if (j) try {
        C(), k({
          ...o,
          text: (o.text || "") + j.dataset.emoji
        }), y.close(), G(), n.querySelector("textarea")?.focus();
      } catch (de) {
        I(y, ozChatFormatError(Fn(de)));
      }
    }), y.querySelector("[data-multi]").addEventListener("click", () => {
      try {
        if (C(), !o.text.trim()) throw Error("Write a message first.");
        B(x, q, o);
      } catch (_) {
        I(y, ozChatFormatError(Fn(_)));
      }
    });
  }
  function se(x, q = !0) {
    const p = {
      text: x.text
    };
    return x.url && (p.url = x.url), x.format && (p.format = x.format), x.reply && q && (p.reply = x.reply), p;
  }
  async function ke() {
    const x = i,
      q = f();
    if (!x || !q || !Rt(q) || l.has(g(x))) return;
    if (!o.text?.trim()) {
      ct(ozChatNotice("chooseMessage"));
      return;
    }
    if (o.url && !Ji(o.url)) {
      ct(ozChatNotice("reviewLink"));
      return;
    }
    if (o.reply && !da(q, o.reply)) {
      ct(ozChatNotice("replyReview"));
      return;
    }
    const p = g(x),
      y = o;
    c.set(p, y), l.add(p), G();
    try {
      await m; await e.chat(x.owner, q.id, "message", se(y));
      globalThis.OZGTM?.track("chat_message_submitted",{action:"local_submission"});
      if(c.get(p) === y) {
        const C = {
          text: ""
        };
        c.set(p, C), i && g(i) === p ? k(C) : await e.setDraft(x.owner, q.id, C);
      }
    } catch (C) {
      i && g(i) === p && ct(Fn(C));
    } finally {
      l.delete(p), i && g(i) === p && (G(), n.querySelector("[data-composer]")?.focus({
        preventScroll: !0
      }));
    }
  }
  n.addEventListener("submit", x => {
    x.target.matches(".ozpc-compose") && (x.preventDefault(), ke());
  }), n.addEventListener("input", x => {
    const q = x.target,
      p = f();
    q.matches("[data-composer]") && p && Rt(p) && (k({
      ...o,
      text: q.value
    }), we(p));
  }), n.addEventListener("keydown", x => {
    !x.isComposing && x.key === "Enter" && !x.shiftKey && x.target.matches("[data-composer]") && i && !matchMedia("(pointer: coarse)").matches && !(navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) && (x.preventDefault(), ke());
  });
  function ge(x) {
    const q = x.target.closest("button[data-pc]"),
      p = i;
    if (!q || q.disabled || !p || !b(p)) return;
    const y = q.dataset.pc;
    if (y === "open" && q.dataset.id) {
      const _ = e.conversation(p.owner, q.dataset.id);
      _?.peerKey === q.dataset.peerKey && _.requestId === q.dataset.requestId ? s.openChat(p.owner, _.id) : ct(ui067("conversationUnavailable"));
      return;
    }
    const C = f();
    if (C) {
      if(y==='open-spot'){
        const message=C.messages.find(row=>row.id===q.closest('[data-message]')?.dataset.message);
        if(message?.spot)window.OZSpots?.openShared(p.owner,message.spot.descriptor).catch(error=>ct(Fn(error)));
        return;
      }
      if (y === "open-topic") {
        const _ = C.messages.find(j => j.id === q.closest("[data-message]")?.dataset.message);
        _?.topic && s.openTopic(p.owner, _.topic, _.text).catch(j => {
          if (!b(p)) return;
          const de = n.querySelector('[data-message="' + CSS.escape(_.id) + '"]');
          if (!de || de.querySelector(".ozpc-topic-unavailable")) return;
          const Se = document.createElement("p");
          Se.className = "ozpc-topic-unavailable", Se.setAttribute("role", "status"), Se.textContent = Fn(j), de.querySelector(".ozpc-message-footer")?.before(Se);
        });
        return;
      }
      if (y === "latest") {
        const _ = n.querySelector("[data-thread]");
        _ && (_.scrollTop = _.scrollHeight);
        return;
      }
      if (y === "expand") {
        T(C, "receive", q);
        return;
      }
      if (y === "configure") {
        T(C, "transmit", q);
        return;
      }
      if (y === "q") {
        r?.close(), ze(p);
        return;
      }
      if (["ack", "cancel-unsent"].includes(y || "")) {
        const _ = q.closest("[data-message]")?.dataset.message;
        _ && $(() => y === "ack" ? e.acknowledge(p.owner, C.id, _) : e.cancelUnsent(p.owner, C.id, _));
        return;
      }
      if (["play", "invite", "dismiss", "results", "share-result"].includes(y || "")) {
        const _ = q.closest("[data-qkey]")?.dataset.qkey,
          j = Z(C).find(Se => Se.key === _),
          de = q.closest("[data-invite]")?.dataset.invite || q.closest("[data-message]")?.dataset.message;
        if (!j) return;
        if (y === "results" && ze(p, j.key), y === "invite" && (q.disabled = !0, $(() => e.inviteQuestion(p.owner, C.id, j.key)).finally(() => {
          b(p) && G();
        })), y === "dismiss" && de && $(() => e.dismissQuestion(p.owner, C.id, j.key, de)), y === "play" && $(async () => {
          s.play(p.owner, C.id, j, de);
        }), y === "share-result") {
          const Se = w(ozChatPrivacyText("shareResult"), `<p>${ozChatPrivacyHtml("resultConfirm", {topic: j.label, name: Tt(C)})}</p><button class="ozpc-commit" data-authorize>${ozChatPrivacyHtml("shareResult")}</button>`);
          Se.querySelector("[data-authorize]").onclick = () => void $(async () => {
            if (!b(p)) throw Error("Conversation changed.");
            await e.shareQuestion(p.owner, C.id, j.key), Se.close();
          }, Se);
        }
        return;
      }
      if (y === "ice-choose" && Rt(C)) {
        const _ = q.closest("[data-qkey]")?.dataset.qkey,
          j = Z(C).find(Ne => Ne.key === _);
        if (!j) return;
        const de = Af(j),
          Se = w(ozChatHudText("chooseIcebreaker"), de.map((Ne, Ge) => '<button type="button" data-ice-prompt="' + Ge + '">' + K(Ne.prompt) + "</button>").join(""));
        Se.addEventListener("click", Ne => {
          const Ge = Ne.target.closest("[data-ice-prompt]");
          if (!Ge || !b(p)) return;
          const Je = de[Number(Ge.dataset.icePrompt)];
          Je && (Ge.disabled = !0, $(async () => {
            await e.chat(p.owner, C.id, "message", {
              text: Je.prompt,
              ice: Je
            }), Se.close();
          }, Se));
        });
        return;
      }
      if (y === "ice-answer" && Rt(C)) {
        const _ = q.closest("[data-message]")?.dataset.message,
          j = C.messages.find(Ne => Ne.id === _),
          de = Number(q.dataset.choice);
        if (!_ || j?.mine || j?.ice?.kind !== "question" || !Number.isInteger(de)) return;
        const Se = j.ice.choices[de];
        if (!Se) return;
        q.disabled = !0, $(() => e.chat(p.owner, C.id, "message", {
          text: Se,
          ice: {
            kind: "answer",
            question: _,
            choice: de
          }
        }));
        return;
      }
      if(y==="ask-reveal"&&Rt(C)){
        q.disabled=true;$(async()=>{await e.chat(p.owner,C.id,"reveal-request",{},C.requestId);});return;
      }
      if(y==="reveal-select"&&Rt(C)&&C.revealReceived053){
        const request=C.revealReceived053,owner=t.owner,name=owner.name;
        const dlg=w(ui053("requested"),`<div class="oz053-reveal-options"><label><input type="radio" name="visibility" value="anonymous" checked> ${K(ui053("anonymous"))}</label><label><input type="radio" name="visibility" value="persona"> <bdi>${K(name)}</bdi></label><button type="button" data-accept-reveal disabled>${K(ui053("reveal"))}</button></div>`);
        const accept=dlg.querySelector("[data-accept-reveal]");
        dlg.onchange=()=>{accept.disabled=dlg.querySelector("input:checked")?.value!=="persona";};
        accept.onclick=()=>{if(accept.disabled||dlg.querySelector("input:checked")?.value!=="persona")return;accept.disabled=true;$(async()=>{
          if(!b(p)||t.owner!==owner||owner.name!==name||f()?.requestId!==C.requestId)throw Error("Persona or conversation changed.");
          await e.chat(owner.id,C.id,"disclose",{name,request},C.requestId);dlg.close();
        },dlg).finally(()=>{accept.disabled=false;});};return;
      }
      if (y === "disclose" && Rt(C)) {
        const _ = t.owner.name,
          j = w(ozChatPrivacyText("sharePersona"), `<p>${ozChatPrivacyHtml("nameConfirm", {persona: _, name: Tt(C)}, "persona")}</p><button class="ozpc-commit" data-share-name>${ozChatPrivacyHtml("shareName")}</button>`);
        j.querySelector("[data-share-name]").onclick = () => void $(async () => {
          if (!b(p) || t.owner?.name !== _) throw Error("The reviewed Persona changed.");
          await e.chat(p.owner, C.id, "disclose", {
            name: _
          }), j.close();
        }, j);
        return;
      }
      if (y === "peer") {
        s.openPeer(p.owner, C.peerKey);
        return;
      }
      if (y === "privacy") {
        ue(p, C);
        return;
      }
      if (y === "inline-url") {
        v(q.dataset.url || "");
        return;
      }
      if (y === "url" || y === "message-actions") {
        const _ = C.messages.find(j => j.id === q.closest("[data-message]")?.dataset.message);
        if (!_) return;
        y === "url" ? v(_.url || "") : W(p, C, _);
        return;
      }
      if (Rt(C)) {
        if (y === "edit-hud" || y === "local") {
          // The inspector closes when its picker opens. Anchor to a surviving
          // transmitter control, including when this expression family is empty.
          const anchor = y === "edit-hud" ? [...P.querySelectorAll('button[data-pc="local"]')].find(button => button.dataset.family === q.dataset.family && !button.hidden && button.getClientRects().length) ?? P.querySelector('button[data-pc="configure"]') : q;
          pe(p, C, q.dataset.family, anchor);
          return;
        }
        if (y === "expression") {
          const _ = oi.find(([j]) => j === q.dataset.family);
          _ && q.dataset.value && String(C.peerHudRevision) === q.dataset.revision && (r?.close(), me(p, {
            kind: _[1],
            id: q.dataset.value,
            label: vi(_[0], q.dataset.value),
            side: "peer",
            revision: C.peerHudRevision
          }));
          return;
        }
        if (y === "reply-picker") {
          ee(p, C);
          return;
        }
        if (y === "remove-ref") {
          const _ = {
            ...o
          };
          delete _.reply, k(_), we(C);
          return;
        }
        if (y === "tools") {
          V(p, C);
          return;
        }
        if (y === "poke" || y === "ping" || y === "pong") {
          const _ = y === "pong" ? {
            pingId: q.dataset.pingId
          } : {};
          q.disabled = !0, $(async () => {
            try {
              await e.chat(p.owner, C.id, y, _);
            } finally {
              q.disabled = !1, b(p) && G();
            }
          });
        }
      }
    }
  }
  n.addEventListener("click", ge), P.addEventListener("click", event=>{event.stopPropagation();ge(event);});
  function qe() {
    P.hidden = !0, Q("context-dock").append(P), P.replaceChildren(), u.delete(P), R.disconnect(), D = [], a && clearInterval(a), a = void 0, r?.close(), i = void 0, o = {
      text: ""
    };
  }
  function Be(x, q, p, y) {
    if (t.owner?.id !== x) {
      qe(), n.replaceChildren();
      return;
    }
    if (i?.id === p && i?.owner === x && i.mode === q && i.question === y) {
      G();
      return;
    }
    if (qe(), i = {
      mode: q,
      owner: x,
      id: p,
      question: y
    }, d = "", p) {
      const C = f();
      o = structuredClone(c.get(g(i)) || C?.draft || {
        text: ""
      }), typeof o.text != "string" && (o.text = "");
    }
    G(!0), a = setInterval(() => {
      if (!i) return;
      if (!i.id) {
        G();
        return;
      }
      const C = f(),
        _ = P.querySelector("[data-ice]");
      C && _ && (re(C), h(_, M(C)), r?.open && r.dataset.panel === "receive" && h(r.querySelector(".ozpc-sheet-body"), E(C, "receive")));
    }, 1e3);
  }
  window.addEventListener("oz:language", () => { if (i) G(); });
  addEventListener("oz:question-catalog", () => {
    i && G();
  }), addEventListener("oz:private-change", x => {
    const q = x.detail?.owner;
    i?.owner === q && G();
  }), wt.addEventListener("status", () => {
    const x = f(),
      q = n.querySelector("[data-state]");
    x && q && (q.textContent = Ce(x));
  }), t.addEventListener("owner", () => {
    i && i.owner !== t.owner?.id && (qe(), n.replaceChildren());
  }), document.addEventListener("visibilitychange", () => {
    !document.hidden && i && G();
  });
  const Ve = window.visualViewport,
    ot = () => {
      document.documentElement.style.setProperty("--oz-visible-height", Math.round(Ve?.height || innerHeight) + "px");
      const x = n.querySelector("[data-composer]");
      x && (fe(x), ie());
    };
  Ve?.addEventListener("resize", ot), ot();
  const be = crypto.randomUUID();
  function ze(x, q) {
    const p = location.hash,
      y = history.state?.ozChatBack;
    location.hash = te(x, q), history.replaceState({
      ...history.state,
      ozQReturn: {
        from: p,
        visit: be,
        owner: x.owner
      },
      ozChatBack: y
    }, "");
  }
  function Ke() {
    const x = i;
    if (!x?.id || !b(x)) {
      location.hash = "#chats/private";
      return;
    }
    if (x.question !== void 0) {
      const q = "#chats/private/" + encodeURIComponent(x.owner) + "/" + encodeURIComponent(x.id),
        p = x.question ? te(x) : q,
        y = history.state?.ozQReturn;
      if (y?.visit === be && y.owner === x.owner && y.from === p) history.back();else {
        const C = history.state?.ozChatBack;
        location.hash = p, C && history.replaceState({
          ...history.state,
          ozChatBack: C
        }, "");
      }
    } else s.back();
  }
  function U(x, q, p) {
    i?.owner === x && i.id === q && f()?.canSend && me(i, p);
  }
  return {
    back: Ke,
    replyToContext: U,
    showPrivate: (x, q, p) => Be(x, "private", q, p),
    showSpot: x => Be(x, "spot"),
    hide: () => {
      i && (qe(), n.replaceChildren());
    }
  };
}

const ua = (t, e) => JSON.stringify([t.id, e.source, e.key]);

class wb {
  readDraft(e, n) {
    try {
      return JSON.parse(Fe.getItem("oz.enrol.draft." + ua(e, n)) ?? "null") ?? void 0;
    } catch {
      return;
    }
  }
  writeDraft(e, n) {
    Fe.setItem("oz.enrol.draft." + ua(e, n.target), JSON.stringify(n));
  }
  clearDraft(e, n) {
    Fe.removeItem("oz.enrol.draft." + ua(e, n));
  }
  drafts(e) {
    const n = [];
    for (let s = 0; s < Fe.length; s++) {
      const i = Fe.key(s);
      if (i?.startsWith("oz.enrol.draft.")) try {
        const [o, r, a] = JSON.parse(i.slice(15));
        if (o === e.id) {
          const c = this.readDraft(e, {
            source: r,
            key: a
          });
          c?.target && n.push(c);
        }
      } catch {}
    }
    return n;
  }
  review(e, n) {
    try {
      return JSON.parse(Fe.getItem("oz.private.review." + ua(e, n)) ?? "null") ?? {
        status: "",
        note: ""
      };
    } catch {
      return {
        status: "",
        note: ""
      };
    }
  }
}

function qf(t) {
  if (!Za("gender", t.gender) || !Za("age", t.age) || t.fields006b && !Gs(t.fields006b)) throw Error("Review the Persona identity fields.");
  const e = En(t.fields006b?.values.relationship ?? []);
  if (e) throw Error(e);
}

const _i = t => "live.persona.profile." + t;

async function $f(t) {
  const e = await Ns(_i(t.id));
  if (!e) return t;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return qt("Persona profile"), t;
  }
  if (!n || typeof n != "object" || Array.isArray(n)) return qt("Persona profile"), t;
  for (const s of ["iam", "want", "emojis"]) n[s] !== void 0 && !Array.isArray(n[s]) && (qt("Persona expressions"), delete n[s]);
  return {
    ...t,
    ...n,
    id: t.id
  };
}

const ql = async t => JSON.parse((await Ns(t)) ?? "[]"),
  fn = t => t.source + ":" + t.key;

class kb extends EventTarget {
  constructor() {
    super(...arguments), this.privateTopics = new wb(), this.owners = [], this.interests = [], this.topicReturn = "#explore", this.generation = 0, this.selection = 0, this.topicVisit = crypto.randomUUID();
  }
  chatOrigin(e) {
    const n = Ye(e);
    return n.screen === "chats" && n.tab === "private" && n.owner === this.owner?.id && !!n.conversation && n.question === void 0;
  }
  peerOrigin(e) {
    const n = Ye(e);
    return n.screen === "single-peer" && n.owner === this.owner?.id;
  }
  topicOrigin(e) {
    return typeof e == "string" && (e.startsWith("#explore") || e === "#live/around" || e === "#topic-entry-page" || e === "#saved" || e === "#personas" || e.startsWith("#spot-detail/") || this.chatOrigin(e) || this.peerOrigin(e));
  }
  restoreTopicEntry() {
    const e = history.state,
      n = this.topicOrigin(e?.ozReturn) ? e.ozReturn : "#explore",
      s = e && "ozTopicContext" in e ? e.ozTopicContext : this.context;
    n === this.topicReturn && JSON.stringify(this.context) === JSON.stringify(s) || (this.topicReturn = n, this.context = s, this.dispatchEvent(new Event("topic")));
  }
  backFromTopic() {
    (this.chatOrigin(this.topicReturn) || this.peerOrigin(this.topicReturn)) && history.state?.ozTopicVisit === this.topicVisit ? history.back() : location.hash = this.topicReturn;
  }
  async start() {
    const e = await $0();
    let n = [];
    try {
      if (n = await ql("live.personas"), !Array.isArray(n)) throw Error();
    } catch {
      qt("Persona roster"), n = [];
    }
    const s = [e, ...n].filter(a => {
      const c = a && typeof a.id == "string" && typeof a.name == "string";
      return c || qt("Persona roster entry"), c;
    });
    if (!s.length) throw Error("The saved Persona roster could not be opened.");
    const [i, ...o] = await Promise.all(s.map(async a => {
      try {
        return await $f(a);
      } catch {
        return qt("Persona profile"), a;
      }
    }));
    this.owners = [...new Map([i, ...o].map(a => [a.id, a])).values()];
    const r = await Ns("live.foreground");
    await this.switchPersona(this.owners.find(a => a.id === r) ?? i);
  }
  async switchPersona(e) {
    wi(e.id);
    const n = this.owners.find(o => o.id === e.id);
    if (!n) throw Error("This Persona is no longer available.");
    const s = ++this.generation;
    if (this.selection++, this.owner = n, this.topicReturn.startsWith("#chats/") && !this.chatOrigin(this.topicReturn) && (this.topicReturn = "#explore"), this.interestsOwner = void 0, this.interests = [], this.dispatchEvent(new Event("owner")), await kr, s !== this.generation) return;
    await Ov(n.id);
    const i = await ql("live.interests." + n.id).catch(() => (qt("saved Topics"), []));
    s === this.generation && (this.interests = i, this.interestsOwner = n.id, this.dispatchEvent(new Event("change")));
  }
  async detachPersona(e) {
    if (this.owners = this.owners.filter(o => o.id !== e), this.owner?.id !== e) {
      this.dispatchEvent(new Event("change"));
      return;
    }
    const n = await Ns("live.foreground.history"),
      i = (Array.isArray(n) ? n.map(o => this.owners.find(r => r.id === o)).find(Boolean) : void 0) ?? this.owners[0];
    if (i) {
      await this.switchPersona(i);
      return;
    }
    this.generation++, this.selection++, this.owner = void 0, this.interests = [], this.interestsOwner = void 0, this.dispatchEvent(new Event("owner"));
  }
  async addPersona(name, profile = {}) {
    qf(profile);
    const generation = this.generation;
    const owner = await navigator.locks.request("oz-persona-list", async () => {
      const db = await kr;
      const transaction = db.transaction("settings", "readwrite");
      const store = transaction.objectStore("settings");
      const complete = Tv(transaction);
      complete.catch(() => {});
      try {
        const roster = hu(await tc(store.get("live.personas")));
        let chosenName = name;
        if (!chosenName) {
          const first = await tc(store.get("defaultPersona"));
          const identities = [first, ...roster].filter(entry => typeof entry?.id === "string");
          const profiles = await Promise.all(identities.map(entry => tc(store.get(_i(entry.id)))));
          const names = identities.map(entry => entry.name);
          for (const saved of profiles) {
            if (!saved) continue;
            try { names.push(JSON.parse(saved)?.name); } catch { qt("Persona profile"); }
          }
          chosenName = createPersonaCallsign(names);
        }
        const entry = {id: crypto.randomUUID(), name: chosenName};
        const values = {...profile, name: chosenName};
        store.put(JSON.stringify([...roster, entry]), "live.personas");
        store.put(JSON.stringify(values), _i(entry.id));
        store.put(Date.now(), "oz.memory.clock." + _i(entry.id));
        await complete;
        return {...values, id: entry.id};
      } catch (error) {
        try { transaction.abort(); } catch {}
        throw error;
      }
    });
    this.owners.push(owner);
    if (generation === this.generation) await this.switchPersona(owner);
    else this.dispatchEvent(new Event("change"));
  }
  async savePersona(e, n) {
    if (qf(n), !this.owners.includes(e)) throw Error("The acting Persona changed.");
    const oz46Before=structuredClone(e);
    await navigator.locks.request(_i(e.id), async () => {
      if (!this.owners.includes(e)) throw Error("The acting Persona changed.");
      const s = await Ns(_i(e.id)),
        i = s ? JSON.parse(s) : {};
      if (!i || typeof i != "object" || Array.isArray(i)) throw Error("Persona storage is invalid.");
      const o = i.fields006b === void 0 ? e.fields006b : i.fields006b;
      if (o !== void 0 && !Gs(o) || n.fields006b !== void 0 && !Gs(n.fields006b)) throw Error("Persona field storage is invalid or from a newer version.");
      const r = {
        ...i,
        ...n
      };
      n.fields006b && o && (r.fields006b = {
        ...o,
        ...n.fields006b,
        values: {
          ...o.values,
          ...n.fields006b.values
        }
      }), wi(e.id), await Ns(_i(e.id), JSON.stringify(r)), Object.assign(e, r), oz46QueuePersona(e,oz46Before), this.dispatchEvent(new Event("profile"));
    });
  }
  async setSaved(e, n, s) {
    wi(e.id);
    const i = await Lh(e.id, n, s);
    return this.owner?.id === e.id && (this.interests = i, this.dispatchEvent(new Event("change"))), s;
  }
  async select(e, n, s, i) {
    const o = ++this.selection,
      r = location.hash,
      a = await au(e, n, s);
    if (o !== this.selection || r !== location.hash) return;
    this.topicOrigin(r) ? this.topicReturn = r : r === $n(a) ? this.topicReturn = history.state?.ozReturn || "#explore" : (this.chatOrigin(this.topicReturn) || this.peerOrigin(this.topicReturn)) && (this.topicReturn = "#explore"), this.topicOrigin(this.topicReturn) || (this.topicReturn = "#explore"), this.selected = a, this.context = i;
    const c = this.chatOrigin(r);
    c && history.replaceState({
      ...history.state,
      ozTopicThreadTop: document.querySelector("[data-thread]")?.scrollTop
    }, ""), location.hash = $n(a), history.replaceState({
      ...history.state,
      ozReturn: this.topicReturn,
      ozTopicContext: i,
      ...(c || this.peerOrigin(r) ? {
        ozTopicVisit: this.topicVisit
      } : {})
    }, ""), this.dispatchEvent(new Event("topic"));
  }
  cancelSelection() {
    this.selection++;
  }
}

const os = () => window.OZPrivate,
  Gg = fd.flat(),
  Zg = (t, e) => JSON.stringify([t, e]),
  qs = t => JSON.stringify([t.kind, t.id ?? "", t.label, t.value ?? ""]),
  Of = t => JSON.stringify([t.peerKey, t.origin?.kind, t.origin?.id, t.event?.revision, t.route]),
  qr = () => ({
    presentation: "persona",
    fields: [],
    interests: [],
    spots: [],
    roles: [],
    moods: [],
    intentions: [],
    emojis: []
  }),
  Sb = (t, e) => "intro.settings.rc10." + t + "." + e,
  fa = t => t.recovered ? "Restored · original device required" : t.cancelRequested && t.status === "pending" ? "Cancellation pending" : Ua(t.delivery) || (t.direction === "received" ? "Received on this client" : "Submitted locally"),
  si = (t, e, kind = "") => `<section class="oz-intro-section${kind ? " oz-intro-" + kind : ""}"><h3>${K(t)}</h3>${e}</section>`,
  ri = new Map();

function Mf(t, e) {
  const s = (ri.get(t) ?? Promise.resolve()).catch(() => {}).then(async () => $h(await Kc(t), e, t));
  return ri.set(t, s), s.then(() => {
    ri.get(t) === s && ri.delete(t);
  }, () => {
    ri.get(t) === s && ri.delete(t);
  }), s;
}

async function xb(t) {
  return await ri.get(t), js(await Kc(t));
}

function Eb(t) {
  if (!t) return qr();
  const e = JSON.parse(t),
    n = qr();
  if (e?.version !== 1 || !["anonymous", "persona"].includes(e.presentation)) throw Error("Saved INTRO choices could not be read.");
  n.presentation = e.presentation;
  for (const s of ["fields", "interests", "spots", "roles", "moods", "intentions", "emojis"]) {
    if (!Array.isArray(e[s]) || !e[s].every(i => typeof i == "string")) throw Error("Saved INTRO choices could not be read.");
    n[s] = [...e[s]];
  }
  return n;
}

function zb(t, e, n) {
  const {
    reference: s,
    ...i
  } = t;
  return JSON.stringify({
    version: 1,
    ...i,
    spots: i.spots.filter(o => n.records.get(o)?.persona === e)
  });
}

function Li(t, e, n, s, i) {
  const o = new Map(),
    r = i ?? (t.owner?.id === n.id ? t.interests : []),
    a = (u, h) => o.set(Zg(u, h), {
      key: u,
      value: h,
      title: (u === "gender" || u === "age" ? profileFacetChoice(u, h) : profileFacetName(u)) + " · " + Fc(u, h, r)
    });
  for (const u of ["gender", "age"]) {
    const h = Si(u, n[u] ?? "");
    h && a(u, h);
  }
  if (Gs(n.fields006b)) for (const u of Zs) {
    const h = n.fields006b?.values[u] ?? [];
    if (!(u === "relationship" && En(h))) for (const m of h) cu(u, m) && a(u, m);
  }
  const c = r.map(u => ({
      id: fn(u),
      label: u.label
    })),
    l = new Map();
  for (const u of e.records.values()) u.persona === n.id && u.intended && !u.requiresAuthorization && u.expires > Date.now() && l.set(u.id, {
    id: u.id,
    label: u.title
  });
  for (const u of Ee.spots()) u.kind === "spot" && l.set(u.key, {
    id: u.key,
    label: u.title
  });
  s?.origin.kind === "spot" && s.origin.id && l.set(s.origin.id, {
    id: s.origin.id,
    label: s.origin.label
  });
  const d = [];
  if (s) {
    const u = s.event,
      h = s.origin.kind === "topic" && u ? u.source + ":" + u.key : s.origin.id;
    if (d.push({
      kind: s.origin.kind,
      id: h,
      label: s.origin.label
    }), u) {
      for (const m of u.relevants) d.push({
        kind: "interest",
        id: m,
        label: c.find(g => g.id === m)?.label ?? m
      });
      for (const m of u.expression?.iam ?? []) d.push({
        kind: "mood",
        value: m,
        label: ki("moods", m)
      });
      for (const m of u.expression?.want ?? []) d.push({
        kind: "intention",
        value: m,
        label: ki("intentions", m)
      });
      for (const m of u.expression?.emojis ?? []) d.push({
        kind: "emoji",
        value: m,
        label: m
      });
      for (const m of u.roles) d.push({
        kind: "role",
        value: m,
        label: jn(m)
      });
    }
  }
  return {
    fields: o,
    interests: c,
    spots: [...l.values()],
    references: d
  };
}

function Ab(t, e, n) {
  const d=qr();d.fields=[...e.fields.keys()];d.moods=lo("iam",t.iam??[]).slice(0,3);d.intentions=lo("want",t.want??[]).slice(0,3);d.emojis=[...(t.emojis??[])].slice(0,5);return d;
}

function pa(t, e, n) {
  const s = {
    presentation: t.presentation,
    fields: {},
    interests: [],
    spots: [],
    moods: [...(t.moods.length?t.moods:lo("iam",e.iam??[]).slice(0,3))],
    intentions: [...(t.intentions.length?t.intentions:lo("want",e.want??[]).slice(0,3))],
    emojis: [...(t.emojis.length?t.emojis:(e.emojis??[]).slice(0,5))]
  };
  if (t.presentation === "persona") {
    if (!e.name?.trim()) throw Error("Choose an available Persona presentation.");
    s.name = e.name;
  }
  for (const i of t.fields) {
    const o = n.fields.get(i);
    if (!o) throw Error("A selected profile field changed. Remove the unavailable choice and review again.");
    o.key === "age" || o.key === "gender" ? s.fields[o.key] = o.value : s.fields[o.key] = [...(s.fields[o.key] ?? []), o.value];
  }
  for (const i of ["interests", "spots"]) for (const o of t[i]) {
    const r = n[i].find(a => a.id === o);
    if (!r) throw Error("A selected interest or Spot is unavailable. Remove it and review again.");
    s[i].push({
      ...r
    });
  }
  if (En(s.fields.relationship ?? [])) throw Error("Review the conflicting relationship values.");
  if (t.roles.length) {
    if (t.roles.some(i => !Gg.includes(i))) throw Error("Remove the unavailable opportunity role.");
    s.roles = [...t.roles];
  }
  for (const i of ["moods", "intentions", "emojis"]) {
    const r = i === "emojis" ? 5 : 3;
    if (t[i].length < 0 || t[i].length > r || !t[i].every(a => Ba[i].some(c => c.id === a))) throw Error(i === "emojis" ? "Choose up to five available emojis." : "Choose up to three available " + i + ".");
  }
  if (t.reference) {
    const i = n.references.find(o => qs(o) === qs(t.reference));
    if (!i) throw Error("The selected reason changed or was withdrawn. Remove it or choose a current reason.");
    s.reference = {
      ...i
    };
  }
  return s;
}

import {introCopy} from "./intro-copy.js";
import {introControlsText} from "./intro-controls-copy.js";
import {introResidualText, introResidualStatus} from "./intro-residual-copy.js";
const introRes = key => introResidualText(Ih(), key);
const introCtl = (key, values) => introControlsText(Ih(), key, values);
function introText(key) {
  const lang = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (introCopy[lang] || introCopy.en)[key];
}
function Cb(t, e, n) {
  let s, i;
  const operations=new Map(),noticeRecords=new Map();
  const refreshNotices=()=>{for(const row of document.querySelectorAll('#hud094-intro-transactions > aside')){row.hidden=row.dataset.owner!==t.owner?.id;const record=noticeRecords.get(row.dataset.key);if(record){try{const current=os()?.request(record.owner,record.id);if(current)row.querySelector('span').textContent=(record.name?record.name+' · ':'')+introResidualStatus(Ih(),current.status==='pending'?fa(current):current.status==='accepted'?'INTRO accepted.':fa(current));}catch{}}}};
  t.addEventListener('owner',refreshNotices);
  const operationKey=(v,target)=>JSON.stringify([v.owner,v.view==='sender'?target?.peerKey??v.binding:v.requestId]);
  function notifyOperation(v,key,message,action){
    let tray=document.getElementById('hud094-intro-transactions');
    if(!tray){tray=document.createElement('div');tray.id='hud094-intro-transactions';tray.setAttribute('aria-live','polite');document.getElementById('client-controls').append(tray);}
    let row=[...tray.children].find(el=>el.dataset.key===key);
    if(!row){row=document.createElement('aside');row.dataset.key=key;tray.append(row);}row.dataset.owner=v.owner;row.hidden=t.owner?.id!==v.owner;
    row.replaceChildren();const label=document.createElement('span');label.textContent=v.recipientName?v.recipientName+' · '+message:message;row.append(label);
    if(action){const button=document.createElement('button');button.type='button';button.textContent=action.label;button.onclick=()=>{if(t.owner?.id!==v.owner)return;noticeRecords.delete(key);row.remove();action.run();};row.append(button);}
    const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',ui067('close'));close.onclick=()=>{noticeRecords.delete(key);row.remove();};row.append(close);
    while(tray.children.length>12){const old=tray.firstElementChild;noticeRecords.delete(old.dataset.key);old.remove();}
  }
  const o = v => t.owners.find(P => P.id === v);
  Qy(async (v, P, L) => {
    const N = o(v);
    if (!N) throw Error("The card's owning Persona is unavailable.");
    const A = JSON.parse((await Ns("live.interests." + v)) ?? "[]"),
      Z = Li(t, e, N, L, A),
      M = qr();
    M.presentation = P.presentation;
    for (const [E, T] of Object.entries(P.fields ?? {})) {
      const O = Array.isArray(T) ? T : [T];
      for (const R of O) M.fields.push(Zg(E, R));
    }
    if (M.interests = (P.interests ?? []).map(E => E.id), M.spots = (P.spots ?? []).map(E => E.id), P.role && P.roles) throw Error("Choose one role representation.");
    M.roles = P.roles ?? (P.role ? [P.role] : []), M.moods = P.moods, M.intentions = P.intentions, M.emojis = P.emojis, M.reference = P.reference;
    const J = pa(M, N, Z);
    if (J.name !== P.name || (P.interests ?? []).some((E, T) => E.label !== J.interests[T]?.label) || (P.spots ?? []).some((E, T) => E.label !== J.spots[T]?.label)) throw Error("A shared name or context changed. Review the current values.");
  });
  const r = v => {
    const P = v.resolve?.();
    return P && Of(P) === v.binding ? P : void 0;
  };
  function a(v, P = !1) {
    if (!v.draftKey) return;
    const L = P ? "" : JSON.stringify({
      version: 1,
      ...v.draft
    });
    Mf(v.draftKey, L).catch(() => {
      l(v) && (v.status = "Local draft storage is unavailable.", u(v));
    });
  }
  const c = v => v.requestId ? os()?.request(v.owner, v.requestId) : void 0;
  function l(v) {
    return s === v && v.dialog.isConnected && t.owner?.id === v.owner;
  }
  function d(v) {
    v.dialog.open && v.dialog.close(), v.dialog.remove(), s === v && (s = void 0);
  }
  function u(v,force=false) {
    if (!l(v)) return;
    // The prior renderer destroyed an open native select/nested picker on
    // unrelated private-change events. Do not replace an active subinteraction.
    if(v.dialog.querySelector('dialog[open]')||(!force&&v.phase==='edit'&&v.dialog.querySelector('details[data-detail="reason"][open]')))return;
    const P = o(v.owner),
      L = c(v),
      N = r(v);
    if (!P) return d(v);
    const A = Li(t, e, P, N),
      Z = v.draft,
      M = v.view === "sender" ? !!N : !!L && L.status === "pending" && !L.recovered;
    v.addressable = M;
    const J = !v.busy && !v.finding && !v.awaiting && !v.changedOffer;
    let E = "",
      T = "";
    const O = v.busy ? v.status : v.finding ? introCtl("loading", {name:P.name}) : "";
    if (L ? E += si(introCtl(L.direction === "received" ? "receivedCard" : "submittedCard"), hr(L.card) + `<p class="oz-intro-note">${K(introResidualStatus(Ih(), fa(L)))} · ${K(new Date(L.at).toLocaleString())}</p>` + (L.card.reference?.id && h(L.card.reference, v.owner) ? `<button class="oz-intro-link" data-action="visit">${K(introCtl("openContext"))}</button>` : "") + `<button class="oz-intro-link" data-action="peer">${K(introCtl("openPeer"))}</button>`) : v.view === "sender" && (E += si(introCtl("toName", {name:v.recipientName}), `<p class="oz-intro-note">${K(v.origin?.label)}</p>`)), L?.recovered || v.phase === "closed" || v.phase === "pending" || v.view === "sent" || v.view === "recipient" && !M) L?.status === "accepted" && L.conversationId && (T += `<button data-action="chat" data-primary>${K(introCtl("openPrivate"))}</button>`), L?.status === "pending" && !location.hash.startsWith("#chats/introductions") && (T += `<button data-action="inbox">${K(L.direction === "received" ? introCtl("openReceived") : L.direction === "sent" ? introCtl("openSent") : "Open " + L.direction.toUpperCase())}</button>`), L?.status === "pending" && L.direction === "sent" && !L.recovered && !L.cancelRequested && (T += `<button data-action="cancel-request" ${J ? "" : "disabled"}>${K(introCtl("cancelIntro"))}</button>`), L?.direction === "sent" && !L.recovered && !L.cancelRequested && ["accepted", "pending"].includes(L.status) && (T += `<button data-action="external">${K(introCtl("copyAsLink"))}</button>`), T += `<button data-action="close">${K(ui067("close"))}</button>`;else if (v.phase === "preview") {
      try {
        const ce = pa(Z, P, A);
        if (JSON.stringify(ce) !== v.reviewed) throw Error("The card changed. Edit and review the current values.");
        E += si(introRes(v.view === "recipient" ? "responsePreview" : "cardPreview"), hr(ce), "preview");
      } catch (ce) {
        v.reviewed = void 0, v.status = fixedValidationMessage(Ih(), ce.message);
      }
      const ie = J && M && !!v.reviewed;
      M || (E += `<p class="oz-intro-error">${K(introText("dest"))}</p>`), E += `<p class="oz-intro-note oz-intro-consent">${K(introText(v.view === "recipient" ? "acceptWarning" : "sendWarning"))}</p>`, T += `<button data-action="edit" ${v.busy ? "disabled" : ""}>${K(introCtl("edit"))}</button><button data-action="submit" data-primary ${ie ? "" : "disabled"}>${K(v.view === "recipient" ? introCtl("accept") : ui067("send"))}</button>`;
    } else {
      E += `<fieldset class="oz-intro-presentation"><legend>${K(introText("howAppear"))}</legend><div class="oz-intro-pair"><button type="button" data-mode="anonymous" aria-pressed="${Z.presentation === "anonymous"}">${K(introText("anonymous"))}</button><button type="button" data-mode="persona" aria-pressed="${Z.presentation === "persona"}"><bdi>${K(P.name)}</bdi></button></div></fieldset>`;
      const ie = (ce, te, ae, fe) => {
        const we = Z[ce],
          Ce = new Set(ae.map(ee => ee.id)),
          re = we.filter(ee => !Ce.has(ee));
        if (!ae.length && !re.length) return "";
        if(['roles','moods','intentions','emojis'].includes(ce)){
          const kind=ce==='roles'?'roles':fb(ce), selected=we.length?we:ce==='roles'?[]:ce==='moods'?lo('iam',P.iam??[]).slice(0,3):ce==='intentions'?lo('want',P.want??[]).slice(0,3):[...(P.emojis??[])].slice(0,5);
          if(ce==='roles')return oz103WingMarkup(selected,v.owner,'intro-roles',id=>({'intro-pick':'roles',value:id}),v.requestId??v.recipientName??v.view);
          if(ce==='moods'||ce==='intentions')return `<div class="oz-intro-family"><button type="button" class="oz93-expression-open" data-intro-more="${ce}" aria-haspopup="dialog"><span class="oz-intro-family-label">${K(ui067(ce==='moods'?'iAm':'iWant'))}<small>${selected.length} / ${K(fe)}</small></span><span class="oz93-expression-values">${oz93ExpressionSummary(kind,selected)||`<span class="oz93-expression-empty">${K(ui067(ce==='moods'?'allMoods':'allIntentions'))}</span>`}</span><span class="oz93-picker-arrow" aria-hidden="true">＋</span></button></div>`;
          return `<div class="oz46-row oz-intro-family" role="group" aria-label="${K(te)}"><span class="oz-intro-family-label">${K(ui067(ce==='roles'?'roles':ce==='moods'?'iAm':ce==='intentions'?'iWant':'myEmojis'))}${fe ? `<small>${selected.length} / ${K(fe)}</small>` : ""}</span><div class="oz46-chips">${oz46Chips(kind,selected,ae,id=>({'intro-pick':ce,value:id}),ce!=='roles',Number(fe)||Infinity)}</div><button type="button" class="oz46-more" data-intro-more="${ce}" aria-haspopup="dialog" aria-label="${K(String(Ih()).toLowerCase().split('-')[0] === 'en' ? 'All ' + te : ui067(ce==='roles'?'allRoles':ce==='moods'?'allMoods':ce==='intentions'?'allIntentions':'allEmojis'))}">+</button></div>`;
        }
        if(ce==='fields')return `<fieldset class="oz-intro-fields"><legend>${K(te)}</legend><div class="oz46-chips">${ae.map(x=>Tr(x,we.includes(x.id),{section:ce})).join('')}</div></fieldset>`;
        const ye = ce === "emojis",
          G = [...ae, ...re.map(ee => ({
            id: ee,
            label: introRes("unavailableChoice")
          }))],
          pe = Z.fields.map(ee => A.fields.get(ee)).filter(ee => ee?.key === "relationship").map(ee => ee.value),
          me = G.map(ee => {
            const ue = we.includes(ee.id),
              Te = ce === "fields" ? A.fields.get(ee.id) : void 0,
              B = !ue && (!!fe && we.length >= Number(fe) || Te?.key === "relationship" && !!En([...pe, Te.value]));
            return Tr(ee, ue, {
              section: ce
            }, ye, B);
          }).join("");
        return `<details class="oz-intro-choices" data-detail="${ce}" ${v.openDetails.has(ce) ? "open" : ""}><summary><span>${K(te)}</span><span class="oz-intro-count">${we.length}${fe ? " / " + K(fe) : ""}</span></summary>
          ${we.length ? `<div class="oz-field-summary">${Fr(G, we, ye)}</div>` : ""}${pn(me, ye, !fe)}</details>`;
      };
      if (E += si(introRes("optionalDisclosure"), ie("fields", introRes("profileFields"), [...A.fields].map(([ce, te]) => ({
        id: ce,
        label: te.title
      }))) + ie("interests", profileText("interests"), A.interests) + ie("spots", introRes("spots"), A.spots) + ie("roles", String(Ih()).toLowerCase().split("-")[0] === "en" ? "Opportunity role" : ui067("opportunityRoles"), Gg.map(ce => ({
        id: ce,
        label: jn(ce)
      }))), "disclosure"), E += si(introRes("privateHud"), ie("moods", introRes("moodOptional"), Ba.moods, "3") + ie("intentions", introRes("intentOptional"), Ba.intentions, "3") + ie("emojis", introRes("emojiOptional"), Ba.emojis, "5"), "hud"), v.view === "sender") {
        const ce = !Z.reference || A.references.some(te => qs(te) === qs(Z.reference));
        const reasonLabel=ref=>ref.kind==='interest'||ref.kind==='topic'?oz34PeerTopicLabel(ref.id,oz34PeerLabels,ref.label):ref.kind==='role'?localizedRole(ref.value):ref.kind==='mood'||ref.kind==='intention'?localizedExpression(ref.kind==='mood'?'iam':'want',ref.value)?.label??ref.label:ref.label;
        const current=Z.reference?(ce?reasonLabel(Z.reference):introRes("unavailablePick")):introRes("none");
        const reasonMarkup=si(introText("reasonTitle"), `<details class="hud094-reason" data-detail="reason"><summary>${K(current)}</summary><div class="hud094-reason-options"><button type="button" data-intro-reason="" aria-pressed="${!Z.reference}">${K(introRes("none"))}</button>${A.references.map(te=>`<button type="button" data-intro-reason="${K(qs(te))}" aria-pressed="${!!Z.reference&&qs(te)===qs(Z.reference)}">${K(reasonLabel(te))}</button>`).join('')}</div></details>`,"reason");
        // Reason belongs next to the recipient before the disclosure controls.
        const split=E.indexOf('<fieldset class="oz-intro-presentation"');
        E=split>=0?E.slice(0,split)+reasonMarkup+E.slice(split):E+reasonMarkup;
      }
      M || (E += `<p class="oz-intro-error">${K(introText("dest"))}</p>`), v.view === "recipient" ? T += `<button data-action="decline" ${J ? "" : "disabled"}>${K(introCtl("decline"))}</button><button data-action="ignore">${K(introText("closeForNow"))}</button>` : T += `<button data-action="discard">${K(introCtl("cancel"))}</button>`, T += `<button data-action="preview" data-primary ${J && M ? "" : "disabled"}>${K(introCtl(v.view === "recipient" ? "previewResponse" : "preview"))}</button>`;
    }
    const R = v.dialog.querySelector('.oz-intro-body')?.scrollTop??0,
      D = v.dialog.contains(document.activeElement) ? document.activeElement : null,
      ne = D?.dataset.action,
      F = D?.dataset.section,
      X = D?.value,
      focusSelector = F && X ? `[data-section="${CSS.escape(F)}"][value="${CSS.escape(X)}"]` :
        ne ? `[data-action="${CSS.escape(ne)}"]` :
        D?.dataset.mode ? `[data-mode="${CSS.escape(D.dataset.mode)}"]` :
        D?.dataset.introPick ? `[data-intro-pick="${CSS.escape(D.dataset.introPick)}"][data-value="${CSS.escape(D.dataset.value)}"]` :
        D?.dataset.introMore ? `[data-intro-more="${CSS.escape(D.dataset.introMore)}"]` :
        D?.hasAttribute("data-reference") ? "[data-reference]" :
        D?.matches("summary") && D.parentElement?.dataset.detail ? `details[data-detail="${CSS.escape(D.parentElement.dataset.detail)}"] > summary` : null;
    v.dialog.dataset.introView = v.view;
    v.dialog.dataset.introPhase = v.phase;
    v.dialog.setAttribute("aria-labelledby", "oz-intro-title");
    const markup = `<header class="oz-intro-head"><div><h2 id="oz-intro-title" tabindex="-1">${K(introCtl(v.view === "sender" ? "introTitle" : v.view === "sent" ? "sentTitle" : "receivedTitle"))}</h2><small>${K(introCtl("workspace", {name:P.name}))}</small></div><button type="button" data-action="close" aria-label="${K(introCtl("closeAria"))}">×</button></header><div class="oz-intro-body">${E}</div><p class="oz-intro-message" role="status">${K(introResidualStatus(Ih(), O || v.status))}</p><footer class="oz-intro-buttons">${T}</footer>`;
    if(v.lastMarkup===markup)return;
    v.lastMarkup=markup;v.dialog.innerHTML=markup;
    const body=v.dialog.querySelector('.oz-intro-body');if(body)body.scrollTop=R;
    // Repainting a selection must not drop keyboard focus out of the dialog.
    // A new phase starts at its heading, never at an irreversible action.
    if (D) (focusSelector && v.dialog.querySelector(focusSelector) || v.dialog.querySelector("h2"))?.focus({preventScroll: !0});
  }
  function h(v, P) {
    return !v.id || t.owner?.id !== P ? !1 : v.kind === "spot" ? e.records.get(v.id)?.persona === P || Ee.spots().some(L => L.key === v.id) : v.kind === "topic" || v.kind === "interest" ? [...t.interests, ...Ee.records(P).map(L => L.topic)].some(L => fn(L) === v.id) : !1;
  }
  async function m(v, P) {
    if (!l(v) || v.busy || v.awaiting) return;
    const L = o(v.owner),
      N = os();
    if (!N || !L) {
      v.status = "Private operations are unavailable.", u(v);
      return;
    }
    let A;
    const Z = r(v),
      M = c(v);
    try {
      if (P === "send" && !Z) throw Error("This peer is no longer addressable from the selected context.");
      if (P !== "send" && (!M || M.status !== "pending" || M.direction === "sent" != (P === "cancel"))) throw Error("This INTRO is no longer available for that action.");
      if (M && v.offer !== JSON.stringify(M.card)) throw Error("The offered card changed. Close it and review the current offer.");
      if ((P === "send" || P === "accept") && (A = pa(v.draft, L, Li(t, e, L, Z)), v.phase !== "preview" || JSON.stringify(A) !== v.reviewed)) throw Error("Review the current visiting card first.");
      if(P==='send'){
        const key=operationKey(v,Z);
        if(operations.has(key)){d(v);return;}
        // Save the reviewed draft before attempting local private custody. The
        // transaction remains in this controller; the workspace is released
        // immediately, not held until storage/network completion.
        v.busy=true;operations.set(key,true);
        const draft=JSON.stringify({version:1,...v.draft});
        const saved=Mf(v.draftKey,draft);
        d(v);
        notifyOperation(v,key,introRes('saving'));
        try{
          await saved;
          const requestId=await N.sendIntro(v.owner,Z,A);
          if(!requestId)throw Error('Unconfirmed introduction');
          a(v,true);Mf(Sb(v.owner,'sender'),zb(v.draft,v.owner,e)).catch(()=>{});
          const record=N.request(v.owner,requestId);noticeRecords.set(key,{id:requestId,owner:v.owner,name:v.recipientName});
          notifyOperation(v,key,introResidualStatus(Ih(),fa(record??{delivery:'Submitted locally'})),{label:introCtl('openSent'),run:()=>{location.hash='#chats/introductions/sent';}});
          $();
        }catch(error){
          let pending;try{const reviewed=JSON.stringify(Ln(A));pending=N.pending(v.owner,'sent').find(item=>samePeer053(v.owner,item.peerKey,Z.peerKey)&&JSON.stringify(item.card)===reviewed&&item.origin?.token===Z.origin?.token&&item.origin?.key===Z.origin?.key&&item.origin?.revision===Z.origin?.revision);}catch{}
          if(pending){noticeRecords.set(key,{id:pending.id,owner:v.owner,name:v.recipientName});a(v,true);notifyOperation(v,key,introResidualStatus(Ih(),fa(pending)),{label:introCtl('openSent'),run:()=>{location.hash='#chats/introductions/sent';}});}
          else{console.warn('OZ INTRO local queue',error);notifyOperation(v,key,oz094Copy('introRetry'),{label:introCtl('edit'),run:()=>{if(t.owner?.id===v.owner)k(v.owner,v.resolve);}});}
        }finally{operations.delete(key);}
        return;
      }
      v.busy = !0, v.status = {
        send: "Saving outgoing introduction…",
        accept: "Accepting introduction…",
        decline: "Declining introduction…",
        cancel: "Requesting cancellation…"
      }[P], u(v);
      let J;
      if (P === "send" ? J = await N.sendIntro(v.owner, Z, A) : await N.resolveIntro(v.owner, v.requestId, P, A), a(v, !0), A && Mf(Sb(v.owner, v.view === "sender" ? "sender" : "recipient"), zb(v.draft, v.owner, e)).catch(() => {
        l(v) && (v.status = "The action was saved. Last-used choices could not be saved.", u(v));
      }), !l(v)) return;
      if (v.busy = !1, v.submitted = !0, P === "send") {
        if (!J) throw Error("Submission outcome unknown. Check SENT before trying again.");
        v.requestId = J, v.view = "sent", v.phase = "pending", v.offer = JSON.stringify(A), v.status = fa(c(v) ?? {
          delivery: "Submitted locally · awaiting confirmation"
        });
      } else v.awaiting = P, v.phase = "pending", v.status = "Decision saved locally · awaiting confirmation.";
      g(v), $();
    } catch (J) {
      if (!l(v)) return;
      v.busy = !1, v.status = J.message || "Operation could not be confirmed. Check the pending request.", u(v);
    }
  }
  function g(v) {
    if (!l(v)) return;
    const P = c(v);
    if (P && v.offer && JSON.stringify(P.card) !== v.offer && (v.changedOffer = !0, v.reviewed = void 0, v.status = introText("offerChanged")), v.requestId && (P?.status !== "pending" || v.submitted || v.awaiting)) {
      if (P?.status === "accepted" && P.conversationId && v.awaiting === "accept") {
        d(v), n.openChat(v.owner, P.conversationId);
        return;
      }
      P?.status !== "pending" ? (v.phase = "closed", v.awaiting = void 0, v.status = P?.status === "accepted" ? "INTRO accepted." : P ? "INTRO resolved · " + P.status : "This request is no longer available.") : v.awaiting && (v.status = fa(P), /fail|reject|denied/i.test(v.status) && (v.awaiting = void 0, v.phase = v.view === "sent" ? "pending" : "edit", v.reviewed = void 0));
    }
    u(v);
  }
  function f(v) {
    const P = v.dialog;
    P.addEventListener("toggle", L => {
      const N = L.target;
      N.open && N.dataset.detail ? v.openDetails.add(N.dataset.detail) : N.dataset.detail && v.openDetails.delete(N.dataset.detail);
    }, !0), P.onchange = L => {
      if (!l(v) || v.finding || v.busy || v.phase !== "edit") return;
      const N = L.target;
      if (N.hasAttribute("data-reference")) {
        const A = r(v),
          Z = o(v.owner);
        v.draft.reference = Li(t, e, Z, A).references.find(M => qs(M) === N.value);
      } else if (N instanceof HTMLInputElement && N.dataset.section) {
        const A = N.dataset.section,
          Z = v.draft[A],
          M = A === "moods" || A === "intentions" ? 3 : A === "emojis" ? 5 : 1 / 0;
        if (N.checked && !Z.includes(N.value) && Z.length >= M) {
          N.checked = !1, v.status = "Choose up to " + M + " " + A + ".", u(v,true);
          return;
        }
        v.draft[A] = N.checked ? [...new Set([...Z, N.value])] : Z.filter(J => J !== N.value);
      }
      v.reviewed = void 0, v.status = "", a(v), u(v,true);
    }, P.onclick = L => {
      if (!l(v)) return;
      const N = L.target.closest("button"),
        A = N?.dataset.action;
      if (!N || N.disabled) return;
      if (A === "close" || A === "ignore" || A === "discard") {
        A === "discard" && !v.submitted && a(v, !0), d(v);
        return;
      }
      if (v.busy || v.finding) return;
      if(N.hasAttribute('data-intro-reason')){
        const owner=o(v.owner),target=r(v);if(!owner||v.phase!=='edit')return;
        v.draft.reference=Li(t,e,owner,target).references.find(ref=>qs(ref)===N.dataset.introReason);
        v.reviewed=void 0;v.status='';N.closest('details').open=false;v.openDetails.delete('reason');a(v);u(v,true);v.dialog.querySelector('details[data-detail="reason"] summary')?.focus({preventScroll:true});return;
      }
      if(N.dataset.introPick||N.dataset.introMore){const key=N.dataset.introPick??N.dataset.introMore,owner=o(v.owner),kind=key==='roles'?'roles':fb(key),max=key==='roles'?18:key==='emojis'?5:3,opts=key==='roles'?Gg.map(id=>({id,label:localizedRole(id)})):Ba[key],selected=v.draft[key].length?v.draft[key]:key==='roles'?[]:key==='moods'?lo('iam',owner.iam??[]).slice(0,3):key==='intentions'?lo('want',owner.want??[]).slice(0,3):[...(owner.emojis??[])].slice(0,5);
        const apply=values=>{v.draft[key]=values;oz46Remember(kind,values);v.reviewed=void 0;v.status='';a(v);};
        if(N.dataset.introMore||key==='moods'||key==='intentions'){let values=[...selected];const draw=()=>pn(opts.map(x=>Ai(x,values.includes(x.id),{pick:x.id},key==='emojis',!values.includes(x.id)&&values.length>=max)).join(''),key==='emojis');const dlg=oz46Dialog(N,key,draw(),(b,d)=>{if(!b.dataset.pick)return;const id=b.dataset.pick;values=values.includes(id)?values.filter(x=>x!==id):[...values,id].slice(0,max);apply(values);d.querySelector('.oz46-dialog-body').innerHTML=draw();});dlg.addEventListener('close',()=>u(v,true),{once:true});return;}
        const id=N.dataset.value;apply(key==='roles'?oz46ToggleRole(selected,id):selected.includes(id)?selected.filter(x=>x!==id):[...selected,id].slice(0,max));u(v,true);return;
      }
      if (N.dataset.mode === "anonymous" || N.dataset.mode === "persona") {
        v.draft.presentation = N.dataset.mode, v.reviewed = void 0, v.status = "", a(v), u(v,true);
        return;
      }
      if (A === "preview") {
        try {
          if (v.view === "sender" && !r(v)) throw Error("The bound recipient is no longer available.");
          const M = o(v.owner);
          v.reviewed = JSON.stringify(pa(v.draft, M, Li(t, e, M, r(v)))), v.phase = "preview", v.status = "", u(v,true), P.scrollTop = 0;
        } catch (M) {
          v.status = M.message;
          const J = v.status.includes("moods") ? "moods" : v.status.includes("intentions") ? "intentions" : v.status.includes("emojis") ? "emojis" : null;
          J && v.openDetails.add(J), u(v,true), J && v.dialog.querySelector(`[data-detail="${J}"] summary`)?.scrollIntoView({
            block: "nearest"
          });
        }
        return;
      }
      if (A === "edit") {
        v.phase = "edit", v.reviewed = void 0, v.status = "", u(v,true);
        return;
      }
      if (A === "submit") return void m(v, v.view === "sender" ? "send" : "accept");
      if (A === "decline") return void m(v, "decline");
      if (A === "cancel-request") return void m(v, "cancel");
      const Z = c(v);
      if (A === "external" && Z?.direction === "sent") {
        const M = document.createElement("dialog");
        M.className = "oz-intro-dialog oz-intro-external", M.setAttribute("aria-labelledby", "oz-intro-link-title"), document.getElementById("client-controls").append(M), v.dialog.addEventListener("close", () => {
          M.open && M.close();
        }, {
          once: !0
        }), M.innerHTML = `<header class="oz-intro-head"><h2 id="oz-intro-link-title">${K(introText("linkTitle"))}</h2></header><div class="oz-intro-body"><p class="oz-intro-consent">${K(introText("linkWarning"))}</p>${hr(zu(Z.card))}</div><p class="oz-intro-message" role="status"></p><footer class="oz-intro-buttons"><button type="button" data-intro-publish data-primary>${K(introText("publishCopy"))}</button><button type="button" data-intro-link-close>${K(introText("close"))}</button></footer>`;
        const J = M.querySelector("[data-intro-publish]"), E = M.querySelector("[data-intro-link-close]");
        E.onclick = () => M.close(), M.addEventListener("close", () => M.remove(), {
          once: !0
        });
        let T;
        J.onclick = async O => {
          O.stopPropagation(), J.disabled = !0;
          try {
            T || (T = await os().copyExternal(v.owner, Z.id)), await navigator.clipboard.writeText(T), M.querySelector("[role=status]").textContent = introText("copied"), J.textContent = introText("copyAgain");
          } catch (R) {
            M.querySelector("[role=status]").textContent = R instanceof Error ? R.message : introText("linkUnavailable"), T && (J.textContent = introText("copyPublished"));
          } finally {
            J.disabled = !1;
          }
        }, M.showModal();
        return;
      }
      if (A === "inbox" && Z) {
        d(v), location.hash = "#chats/introductions/" + Z.direction;
        return;
      }
      if (A === "chat" && Z?.status === "accepted" && Z.conversationId) {
        d(v), n.openChat(v.owner, Z.conversationId);
        return;
      }
      if (A === "peer" && Z) {
        d(v), n.openPeer(v.owner, Z.peerKey);
        return;
      }
      if (A === "visit" && Z?.card.reference && h(Z.card.reference, v.owner)) {
        const M = Z.card.reference;
        if (d(v), M.kind === "spot") location.hash = Ds(M.id);else {
          const J = [...t.interests, ...Ee.records(v.owner).map(E => E.topic)].find(E => fn(E) === M.id);
          J && (location.hash = $n(J));
        }
      }
    };
  }
  function b(v, P, L) {
    if (t.owner?.id !== P || !o(P)) return;
    s && d(s);
    const N = document.createElement("dialog");
    N.className = "oz-intro-dialog", N.setAttribute("aria-label", introCtl(v === "sender" ? "sendDialog" : v === "recipient" ? "reviewDialog" : "sentDialog"));
    const A = {
      dialog: N,
      owner: P,
      view: v,
      phase: v === "sent" ? "pending" : "edit",
      status: "",
      recipientName: "",
      draft: qr(),
      busy: !1,
      finding: v !== "sent",
      openDetails: new Set(),
      ...L
    };
    N.addEventListener('keydown',event=>{if(event.key==='Escape'&&!N.querySelector('dialog[open]')){event.preventDefault();d(A);}});
    v !== "sent" && (A.draftKey = "intro.draft.rc10." + JSON.stringify([P, v, v === "sender" ? A.binding : A.requestId])), s = A, f(A), N.addEventListener("close", () => {
      N.remove(), s === A && (s = void 0);
    }, {
      once: !0
    }), document.getElementById("client-controls").append(N), u(A), N.show(), N.querySelector('h2')?.focus({preventScroll:true}), A.finding && Promise.all([xb(A.draftKey), Ns("live.interests." + P)]).then(([Z, M]) => {
      if (!l(A)) return;
      const J = o(P);
      if (A.draft = Z ? Eb(Z) : Ab(J, Li(t, e, J, r(A), JSON.parse(M ?? "[]"))), A.finding = !1, Z) {
        const E = JSON.parse(Z);
        E.reference && typeof E.reference.kind == "string" && typeof E.reference.label == "string" && (A.draft.reference = E.reference), A.status = "Restored draft for this INTRO. Review current permissions before sharing.";
      }
      u(A);
    }).catch(() => {
      l(A) && (A.finding = !1, A.status = "Saved choices could not be loaded. Make a new selection.", u(A));
    });
  }
  function k(v, P) {
    const L = P();
    if (!L?.route || !L.origin) {
      ct(ozChatNotice("destinationUnavailable"));
      return;
    }
    if(operations.has(JSON.stringify([v,L.peerKey])))return;
    b("sender", v, {
      resolve: P,
      recipientName: L.peerName,
      origin: {
        ...L.origin
      },
      binding: Of(L)
    });
  }
  async function w(v, P) {
    const L = o(v);
    if (!L) {
      ct(ozChatNotice("introWorkspace"));
      return;
    }
    const N = os()?.request(v, P);
    if (!N || N.status !== "pending") {
      ct(ozChatNotice("introNotPending"));
      return;
    }
    t.owner?.id !== v && (await t.switchPersona(L)), !(t.owner?.id !== v || os()?.request(v, P)?.status !== "pending") && b(N.direction === "sent" ? "sent" : "recipient", v, {
      requestId: P,
      recipientName: N.peerName,
      offer: JSON.stringify(N.card)
    });
  }
  function I(v, P = "received") {
    i = {
      host: v,
      tab: P
    };
    const L = t.owner,
      N = os(),
      filters = L && N ? Ft.chatListFilter(L.id) : null,
      pending = L && N && filters.mode !== 'contacts' ? [...N.pending(L.id, "received"), ...N.pending(L.id, "sent")] : [],
      Z = pending.filter(request => filters.includes(request.peerKey, request.direction === 'received' ? request.card : undefined)).map(M => ({
        at: M.at,
        id: M.id,
        html: pr(void 0, oz34PeerLabels, {
          owner: L.id,
          key: M.peerKey,
          card: M.direction === "received" ? M.card : void 0,
          name: M.direction === "received" ? (M.card?.presentation === "persona" ? M.card.name : "Anonymous") : M.peerName,
          at: M.at,
          note: (M.direction === "sent" ? ui067("sentIntro") : ui067("receivedIntro")) + " · " + fa(M),
          action: { request: M.id }
        })
      }));
    if (L && N) for (const group of conversationGroups(N.conversations(L.id))) {
      const conversations = [group.primary, ...group.others];
      if (filters.mode === 'contacts' && !conversations.some(isPeerContact)) continue;
      if (!conversations.some(chat => filters.includes(chat.peerKey, chat.peerCard, chat.peerHud))) continue;
      Z.push({at: group.primary.at || 0, id: group.primary.id, html: chatGroup053(group)});
    }
    Z.sort((M, J) => J.at - M.at || M.id.localeCompare(J.id));
    const {people} = clientExperienceText(Ih());
    const html = Z.length ? `<div class="ozpc ozpc-list">${Z.map(M => M.html).join("")}</div>` :
      `<p class="oz-intro-note">${K(people[filters?.restricted ? 5 : 4])}</p>`;
    if (v.dataset.draw !== html) {
      const open = new Set([...v.querySelectorAll('details[data-chat-history][open]')].map(detail => detail.dataset.chatHistory));
      const focused = v.contains(document.activeElement) ? document.activeElement : null;
      const selector = focused?.dataset.id ? `[data-id="${CSS.escape(focused.dataset.id)}"]` :
        focused?.dataset.request ? `[data-request="${CSS.escape(focused.dataset.request)}"]` : '';
      v.innerHTML = html;
      v.dataset.draw = html;
      for (const detail of v.querySelectorAll('details[data-chat-history]')) detail.open = open.has(detail.dataset.chatHistory);
      if (selector) v.querySelector(selector)?.focus({preventScroll: true});
    }
    v.onclick = M => {
      const J = M.target.closest("[data-request]"),
        E = M.target.closest("[data-pc=open]");
      if (E?.dataset.id && L && t.owner?.id === L.id) {
        const T = N?.conversation(L.id, E.dataset.id);
        T && T.peerKey === E.dataset.peerKey && T.requestId === E.dataset.requestId ? n?.openChat(L.id, T.id) : ct(ui067("conversationUnavailable"));
      }
      J?.dataset.request && L && t.owner?.id === L.id && w(L.id, J.dataset.request);
    };
  }
  function $() {
    i?.host.isConnected && !i.host.hidden && location.hash.startsWith("#chats") && I(i.host, i.tab);
  }
  window.addEventListener('oz:language', $);
  window.addEventListener('oz:chat-list-filters', $);
  window.addEventListener('oz:peers-presence', $);
  window.addEventListener("oz-open-intro", v => {
    const P = v.detail;
    P && typeof P.owner == "string" && typeof P.resolve == "function" && k(P.owner, P.resolve);
  }), window.addEventListener("oz-review-intro", v => {
    const P = v.detail;
    P?.owner && P?.id && w(P.owner, P.id);
  }), window.addEventListener("oz:private-change", () => {
    $(), refreshNotices(), s && !s.busy && g(s);
  }), window.addEventListener("oz:private-notice", v => {
    const {
      kind: P,
      owner: L,
      requestId: N
    } = v.detail ?? {};
    if (P !== "intro" || !o(L) || !os()?.pending(L, "received").some(T => T.id === N)) return;
    const A = document.createElement("aside");
    A.className = "oz-intro-notice", A.setAttribute("aria-label", "Introduction notification");
    const Z = os()?.request(L, N),
      M = Z?.card.presentation === "persona" && Z.card.name ? Z.card.name : "Anonymous participant";
    A.innerHTML = `<span>${K(uiClosure("introFrom",{name:M}))} · ${K(o(L)?.name)}</span><button type="button" data-review>${K(uiClosure("review"))}</button><button type="button" aria-label="${K(uiClosure("dismiss"))}">×</button>`, A.onclick = async T => {
      const O = T.target.closest("button");
      O && (A.remove(), O.hasAttribute("data-review") && (location.hash = "#chats/introductions/received", await w(L, N)));
    };
    let J = document.querySelector(".oz-intro-notices");
    J || (J = document.createElement("div"), J.className = "oz-intro-notices", J.setAttribute("aria-live", "polite"), document.getElementById("client-controls").append(J)), J.append(A);
    const E = () => {
      os()?.request(L, N)?.status !== "pending" && (A.remove(), window.removeEventListener("oz:private-change", E));
    };
    window.addEventListener("oz:private-change", E);
  }), window.addEventListener('hashchange',()=>{if(s&&!s.busy)d(s);}), t.addEventListener("owner", () => {
    s && t.owner?.id !== s.owner && d(s), $();
  }), t.addEventListener("profile", () => {
    s && g(s);
  });
  for (const v of [Ee, kt]) v.addEventListener("change", () => {
    const P = s;
    !P || P.view !== "sender" || P.busy || !l(P) || !!r(P) !== P.addressable && u(P);
  });
  return wt.addEventListener("status", $), {
    renderInbox: I,
    review: w,
    openSender: k
  };
}

let ha,
  $r = !0;

function Ib(t) {
  $r !== !!t && ($r = !!t, window.dispatchEvent(new Event("oz:sound-change")));
}

function Pb() {
  return $r;
}

function Yg() {
  if (!$r) return null;
  try {
    return ha ||= new (window.AudioContext || window.webkitAudioContext)(), ha.state === "suspended" && ha.resume(), ha;
  } catch {
    return null;
  }
}

function Ni(t, e, n = .025, s = "sine", i = null, o = 0) {
  const r = Yg();
  if (!r) return;
  const a = r.currentTime + o,
    c = r.createOscillator(),
    l = r.createGain();
  c.type = s, c.frequency.setValueAtTime(t, a), i !== null && c.frequency.linearRampToValueAtTime(i, a + e), l.gain.setValueAtTime(Math.max(1e-4, n), a), l.gain.exponentialRampToValueAtTime(1e-4, a + e), c.connect(l), l.connect(r.destination), c.start(a), c.stop(a + e + .008);
}

function Td(t, e = 1) {
  if ($r) {
    if (t === "unlock") {
      Yg();
      return;
    }
    if (t === "appear" && Ni(2200, .04, .022), t === "confirm" && Ni(900, .075, .028), t === "finish" && (Ni(440, .55, .034), Ni(660, .4, .018, "sine", null, .08)), t === "timeout" && Ni(800, .17, .052, "sawtooth", 200), t === "tick") {
      const n = Math.max(0, Math.min(1, e)),
        s = n > .66 ? 1500 : n > .47 ? 1700 : n > .33 ? 1900 : n > .2 ? 2100 : n > .1 ? 2300 : 2500;
      Ni(s, .025, .014);
    }
  }
}

function Rb(t) {
  return t > .66 ? 2e3 : t > .47 ? 1500 : t > .33 ? 1e3 : t > .2 ? 600 : t > .1 ? 350 : 150;
}

const ji = "oz.notification.muted";

function Tb(t, e) {
  const n = document.getElementById("oz-mute"),
    s = () => {
      const i = Fe.getItem(ji) === "1";
      Ib(!i), n.setAttribute("aria-pressed", String(i)), n.title = n.ariaLabel = ui067(i ? "unmute" : "mute");
    };
  window.addEventListener("oz:language", s);
  n.onclick = () => {
    Fe.setItem(ji, Fe.getItem(ji) === "1" ? "0" : "1"), s();
  }, addEventListener("oz:scoped-storage", i => {
    i.key === ji && s();
  }), s(), document.addEventListener("pointerdown", () => {
    Fe.getItem(ji) !== "1" && Td("unlock");
  }, {
    once: !0
  }), addEventListener("oz:private-notice", i => {
    const {
      owner: o,
      conversationId: r,
      kind: a
    } = i.detail;
    if (o !== t.owner?.id || !["message", "poke", "q-invite", "q-done"].includes(a)) return;
    const c = window.OZPrivate.conversation(o, r);
    if (!c?.active || c.blocked || (Fe.getItem(ji) !== "1" && Td("confirm"), a !== "poke" || document.hidden)) return;
    const l = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const d of document.querySelectorAll("[data-peer-key],[data-peer-context]")) !d.getClientRects().length || (d.dataset.peerKey || d.dataset.peerContext && e(o, d.dataset.peerContext)) !== c.peerKey || d.animate(l ? [{
      outline: "2px solid #ffda54"
    }, {
      outline: "2px solid #ffda54"
    }] : [{
      boxShadow: "inset 0 0 0 2px #ffda54",
      backgroundColor: "#65532b"
    }, {
      boxShadow: "inset 0 0 0 2px transparent"
    }], {
      duration: 500,
      easing: "ease-out"
    });
  });
}

function qb(t, e, n) {
  const s = Q("topic-share-dialog"),
    i = Q("topic-share-contacts"),
    o = new EventTarget();
  let r,
    a = !1,
    c = "",challenge="";
  const inTopicContext=topic=>location.hash===$n(topic)||(Ye().screen==="enrol"&&!history.state?.ozSpotEnrolReturn&&t.selected===topic);
  function l() {
    if (t.owner && t.selected && inTopicContext(t.selected)) return {
      owner: t.owner.id,
      topic: t.selected,
      placement: t.context?.placement
    };
  }
  const d = f => t.owner?.id === f.owner && t.selected === f.topic && inTopicContext(f.topic);
  function u(f, b) {
    const k = e.byContext(f, uu(b));
    if (!k || k.recoveryOnly || k.event.sequence !== b.sequence || k.event.publicKey !== b.publicKey) return;
    const w = mt.contactAddress(f, k.peerKey);
    return w && {
      ...w,
      owner: f
    };
  }
  async function h(f, b) {
    if (!(a || !d(f))) {
      a = !0;
      try {
        const {
            source: k,
            key: w,
            label: I
          } = f.topic,
          $ = {
            source: k,
            key: w,
            trail: []
          };
        if (k === "semantic") {
          const v = await nn().catch(() => {}),
            P = v?.concepts.get(w);
          if (!v || !P || !du(P) || P.record?.retiredEditorial) throw Error("This Topic is unavailable in your Navigator catalog.");
          const L = v.topicContext(w, f.placement);
          L.placement && ($.placement = L.placement), $.trail = L.trail.filter(N => N.id !== li && N.id !== L.placement).map(N => N.title);
        }
        if (!d(f)) return;
        await mt.chat(f.owner, b.id, "message", {
          text: I,
          topic: $
        }, b.requestId), d(f) && n(f.owner, b.id);
      } catch (k) {
        d(f) && ct(k instanceof Error ? k.message : "The Topic could not be shared.");
      } finally {
        a = !1;
      }
    }
  }
  function m() {
    if (!r) return;
    if (!d(r)) {
      s.close();
      return;
    }
    const now=Date.now(), order=w=>{const p=window.OZPeers?.presence(r.owner,w.peerKey);return {key:w.peerKey,name:Tt(w),online:!!p?.online,at:p?.at??w.lastSeen};};
    const b = mt.conversations(r.owner).filter(w => w.canSend&&(!challenge||mt.questions(r.owner,w.id).some(q=>JSON.parse(q.key).at(-1)===challenge))).sort((a,b)=>oz45PeerOrder(order(a),order(b),now)).map(w => $u(w, "share")).join("") || `<p class="ozpc-empty">${ui067Html(challenge ? "noBadgeConversations" : "noShareContacts")}</p>`;
    if (b === c) return;
    const k = i.contains(document.activeElement) ? document.activeElement.dataset.id : void 0;
    i.innerHTML = b, c = b, k && i.querySelector('[data-id="' + CSS.escape(k) + '"]')?.focus({
      preventScroll: !0
    });
  }
  Q("topic-share").onclick = () => {
    challenge=""; r = l(), r && (Q("topic-share-heading").textContent=ui067("shareTopic"),Q("topic-share-title").textContent = r.topic.label, m(), s.showModal());
  }, s.querySelector("[data-close]").onclick = () => s.close(), s.addEventListener("close", () => {
    s.open || (r = void 0, c = "", i.replaceChildren());
  }), s.onclick = f => {
    const b = f.target.closest('[data-pc="share"]'),
      k = r;
    if(!b||!k||!s.open)return;
    const q=challenge&&mt.questions(k.owner,b.dataset.id).find(x=>JSON.parse(x.key).at(-1)===challenge);s.close();
    if(challenge){if(!q){ct(ozChatNotice("questionnaireUnavailable"));return;}mt.inviteQuestion(k.owner,b.dataset.id,q.key).then(()=>n(k.owner,b.dataset.id)).catch(error=>ct(error.message));}
    else h(k,{id:b.dataset.id,requestId:b.dataset.requestId});
  }, Q("topic-people").addEventListener("click", f => {
    const action=f.target.closest('button,a');if(!action)return;
    const current=l();if(!current)return;
    if(action.hasAttribute('data-oz47-invite')){Q('topic-share').click();return;}
    if(action.dataset.oz47Copy){void oz48CopyTopic(action,current.topic,Ee.canUpdate(current.owner,current.topic));return;}
    if(action.hasAttribute('data-questions')){Ri.action(action);return;}
    if(action.hasAttribute('data-oz47-challenge')){r=current;challenge=gh(r.topic.key,true);c='';Q('topic-share-heading').textContent=ui067("challengeSomeone");Q('topic-share-title').textContent=r.topic.label;m();s.showModal();return;}
    if(action.dataset.oz47PeerAction){f.stopPropagation();const card=action.closest('.oz-peer-card'),peer=card?.dataset.peerKey,context=card?.dataset.peerContext;if(!peer||mt.isBlocked(current.owner,peer))return;
      if(!oz47RelevantPeers(current.owner,current.topic,Ee.people(current.owner,current.topic),void 0).some(x=>x.key===peer)){ct(ozChatNotice("peerNotRelevant"));return;}
      const contact=mt.contactAddress(current.owner,peer);if(contact){if(action.dataset.oz47PeerAction==='invite')h(current,contact);else n(current.owner,contact.id);}else{yc(current.owner,peer,context);ct(ozChatNotice("introduceFirst"));}return;}
    const b = f.target.closest("[data-topic-send]");
    if (!b) return;
    f.stopPropagation();
    const k = l(),
      w = b.closest("[data-peer-context]")?.dataset.peerContext;
    if (!k || k.owner !== b.dataset.owner || !w) return;
    const I = e.byContext(k.owner, w),
      $ = I && I.event.source === k.topic.source && I.event.key === k.topic.key && e.current(I) && u(k.owner, I.event);
    $ && $.id === b.dataset.topicSend && $.requestId === b.dataset.requestId ? h(k, $) : ct(ozChatNotice("peerUnavailable"));
  });
  const g = () => {
    s.open && s.close();
  };
  return t.addEventListener("owner", g), t.addEventListener("topic", g), window.addEventListener("hashchange", g), e.addEventListener("change", () => o.dispatchEvent(new Event("change"))), window.addEventListener("oz:private-change", f => {
    f.detail?.owner === t.owner?.id && (s.open && m(), o.dispatchEvent(new Event("change")));
  }), {
    recipient: u,
    changes: o
  };
}

const Di = 60;

function $b() {
  const t = document.createElement("span");
  return t.setAttribute("aria-hidden", "true"), {
    cell: t,
    time: -1 / 0,
    rx: 0,
    tx: !1,
    discovery: !1,
    paintedTime: -1 / 0,
    light: 0
  };
}

function Ob(t, e) {
  const n = Array.from({
      length: Di
    }, $b),
    s = d => n[(d % Di + Di) % Di];
  let i = e.packets.rx,
    o = e.packets.tx,
    r = Math.floor(Date.now() / 1e3),
    a = 0,
    c = 0;
  function labelActivity(count) {
    t.setAttribute("aria-label", count ? ui067("networkMeterActive", {count}) : ui067("networkMeterIdle"));
  }
  window.addEventListener("oz:language", () => labelActivity(Number(t.dataset.active)));
  t.replaceChildren(...n.map((d, u) => s(r - Di + 1 + u).cell));
  function l() {
    if (clearTimeout(a), cancelAnimationFrame(c), a = c = 0, document.hidden) return;
    const d = Date.now(),
      u = Math.floor(d / 1e3),
      h = u - Di + 1;
    if (u !== r) {
      const f = u < r ? h : Math.max(h, r + 1),
        b = [];
      for (let k = f; k <= u; k++) b.push(s(k).cell);
      t.append(...b), r = u;
    }
    let m = 0,
      g = 0;
    for (const f of n) f.time >= h && f.time <= u && (m = Math.max(m, f.rx));
    for (const f of n) {
      const {
        cell: b
      } = f;
      if (f.time < h || f.time > u) {
        f.light && (b.removeAttribute("data-signal"), b.style.removeProperty("--lamp"), f.light = 0);
        continue;
      }
      g++;
      const k = [f.rx && "rx", f.tx && "tx", f.discovery && "discovery"].filter(Boolean).join(" "),
        w = m ? f.rx / m : 0,
        I = f.rx ? .028 + .972 * Math.pow(w, .91) : f.discovery ? .3 : .18;
      b.dataset.signal !== k && (b.dataset.signal = k), (f.light !== I || f.paintedTime !== f.time) && (b.style.setProperty("--settle", f.paintedTime === f.time ? "95ms" : "0ms"), b.style.setProperty("--lamp", String(I)), f.paintedTime = f.time, f.light = I);
    }
    t.dataset.active !== String(g) && (t.dataset.active = String(g), labelActivity(g)), g && (a = window.setTimeout(l, 1e3 - d % 1e3));
  }
  e.addEventListener("traffic", d => {
    const u = d.detail;
    let h = 0;
    if (u === "rx") {
      if (h = e.packets.rx - i, h <= 0) return;
      i = e.packets.rx;
    } else if (u === "tx") {
      if (e.packets.tx === o) return;
      o = e.packets.tx;
    } else if (u !== "discovery-near" && u !== "discovery-far" && u !== "discovery-unknown") return;
    const m = Math.floor(Date.now() / 1e3),
      g = s(m);
    g.time !== m && (g.time = m, g.rx = 0, g.tx = g.discovery = !1), u === "rx" ? g.rx += h : u === "tx" ? g.tx = !0 : g.discovery = !0, !document.hidden && !c && (c = requestAnimationFrame(l));
  }), document.addEventListener("visibilitychange", l), window.addEventListener("pageshow", l), l();
}

function Mb(t, e) {
  const n = t.firstElementChild,
    s = n.firstElementChild,
    i = matchMedia("(prefers-reduced-motion: reduce)"),
    o = 22,
    r = 1.9;
  let a = 0,
    c = 0,
    l = Math.random() * 2 * Math.PI,
    d = 0,
    u = 0,
    h = 0,
    m = 0,
    g = !1,
    f = -1 / 0,
    b;
  function k($) {
    const v = Math.min(devicePixelRatio || 1, 2),
      P = document.createElement("canvas");
    P.width = P.height = Math.round(o * v);
    const L = P.getContext("2d");
    return L.scale(P.width / o, P.height / o), L.fillStyle = $, L.beginPath(), L.arc(o / 2, o / 2, .95, 0, Math.PI * 2), L.fill(), 'url("' + P.toDataURL() + '")';
  }
  function w($) {
    if (!g || i.matches || document.hidden || (m = requestAnimationFrame(w), h && $ - h < 32)) return;
    const v = h ? Math.min(($ - h) / 1e3, .1) : 0;
    h = $, $ >= u && (d = (Math.random() - .5) * .23, u = $ + 6e3 + Math.random() * 9e3), l += d * v, a = (a + Math.cos(l) * r * v + o) % o, c = (c + Math.sin(l) * r * v + o) % o, n.style.transform = "translate3d(" + a + "px," + c + "px,0)";
  }
  function I() {
    if (cancelAnimationFrame(m), h = 0, g = !!t.clientWidth && t.clientWidth > e.getBoundingClientRect().width + 16, document.hidden || i.matches || !g) {
      b?.cancel();
      return;
    }
    m = requestAnimationFrame(w);
  }
  return n.style.backgroundImage = k("#414141"), s.style.backgroundImage = k("#409566"), new ResizeObserver(I).observe(t), document.addEventListener("visibilitychange", I), i.addEventListener("change", I), I(), () => {
    const $ = performance.now();
    !g || document.hidden || i.matches || $ - f < 2500 || (f = $, b = s.animate([{
      opacity: 0
    }, {
      opacity: .9,
      offset: .22
    }, {
      opacity: 0
    }], {
      duration: 1900,
      easing: "ease-in-out"
    }));
  };
}

function Qg(t) {
  const e = t?.expression ?? {};
  return {
    presentation: e.name ? "persona" : "anonymous",
    personaName: e.name,
    mode: t?.mode ?? "VIRTUAL",
    roles: [...(t?.roles ?? [])],
    relevants: [...(t?.relevants ?? [])],
    relevantsEnabled: t?.relevantsEnabled !== false,
    iam: lo("iam", e.iam ?? []),
    want: lo("want", e.want ?? []),
    emojis: [...(e.emojis ?? [])],
    words: e.words ?? "",
    age: e.age ?? "",
    gender: e.gender ?? "",
    traits: structuredClone(e.traits ?? {}),
    share: {
      iam: !!e.iam,
      want: !!e.want,
      emojis: !!e.emojis,
      words: !!e.words,
      age: !!e.age,
      gender: !!e.gender
    },
    advanced: !1
  };
}

function On(t) {
  const e = structuredClone(t);
  return e.traits = e.traits ?? {}, e.relevantsEnabled ??= true, e.iam = lo("iam", e.iam), e.want = lo("want", e.want), e;
}

function oo(t, e = []) {
  const n = Qg();
  n.oz46Overrides={iam:false,want:false,emojis:false};
  n.presentation = "persona", n.personaName = t.name, n.age = Si("age", t.age ?? ""), n.gender = Si("gender", t.gender ?? "");
  for (const s of ["iam", "want"]) n[s] = lo(s, t[s] ?? []).filter(i => !!Co(s, i));
  if (n.emojis = [...new Set(t.emojis ?? [])].filter(s => Hc.some(([i]) => i === s)).slice(0, 5), n.share = {
    iam: !0,
    want: !0,
    emojis: !0,
    words: !0,
    age: !!n.age,
    gender: !!n.gender
  }, n.relevants = [], Gs(t.fields006b)) for (const s of Zs) {
    const i = t.fields006b.values[s] ?? [];
    if (s === "relationship" && En(i)) continue;
    const o = i.filter(r => cu(s, r));
    o.length && (n.traits[s] = o);
  }
  return n;
}

const enrolExpressionFields = ["iam", "want", "emojis"];
const enrolExpressionKey = owner => "oz.enrol.last-expressions." + owner;

function lastEnrolExpressions(owner) {
  try {
    const saved = JSON.parse(Fe.getItem(enrolExpressionKey(owner)) ?? "null");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function rememberEnrolExpressions(owner, snapshot, previous) {
  const changed = enrolExpressionFields.filter(field => Array.isArray(snapshot[field])
    && !$l(snapshot[field], previous?.[field]));
  if (!changed.length) return;
  const saved = lastEnrolExpressions(owner);
  for (const field of changed) saved[field] = [...snapshot[field]];
  try {
    Fe.setItem(enrolExpressionKey(owner), JSON.stringify(saved));
  } catch (error) {
    console.warn("OZ could not remember enrolment expressions", error);
  }
}

function newTopicEditorSnapshot(owner, interests) {
  const draft = oo(owner, interests);
  const saved = lastEnrolExpressions(owner.id);
  for (const field of enrolExpressionFields) {
    if (draft[field].length || !Array.isArray(saved[field])) continue;
    const valid = new Set(zn(field).map(option => option.id));
    draft[field] = [...new Set(saved[field])].filter(id => valid.has(id));
    draft.oz46Overrides[field] = draft[field].length > 0;
  }
  return draft;
}

function bc(t,e){const r=On(t);r.personaName=e.name;r.peerBinding=r.presentation==='persona';r.oz46Overrides??={};const defaults=oo(e);for(const key of ['iam','want','emojis']){if(!r[key]?.length||r.oz46Overrides[key]===false){r[key]=[...defaults[key]];r.oz46Overrides[key]=false;}else if(r.oz46Overrides[key]===undefined)r.oz46Overrides[key]=!$l(r[key],defaults[key]);}return r;}

function ro(t, e) {
  const n = {};
  t.presentation === "persona" && (n.name = e);
  for (const i of ["iam", "want", "emojis"]) t.share[i] && t[i].length && (n[i] = [...t[i]]);
  const s = {};
  for (const i of Zs) t.traits?.[i]?.length && (s[i] = [...t.traits[i]]);
  Object.keys(s).length && (n.traits = s);
  for (const i of ["words", "gender", "age"]) t.share[i] && t[i].trim() && (n[i] = i === "words" ? t[i].trim() : ud(i, t[i]));
  return {
    mode: t.mode,
    roles: [...t.roles],
    relevants: t.relevantsEnabled===false?[]:[...t.relevants],
    ...(Object.keys(n).length ? {
      expression: n
    } : {})
  };
}

const wc = t => t ? "Other participants can recognize this Persona across Topics and Spots where you also share it." : "This peer presentation is scoped to this context.",
  Bi = t => ["READY", "CONNECTED", "RESTORING"].includes(t),
  jo = t => ({
    id: t,
    lastSeen: 0,
    routes: {}
  }),
  Do = (t, e) => ({
    key: wh(e, t),
    id: t,
    persona: e,
    state: "ignore",
    saved: !1,
    created: !1,
    rev: 0
  }),
  $l = (t, e) => JSON.stringify(t) === JSON.stringify(e);

// Only the local owner link carries Pin identity. The signed descriptor keeps
// the original geographic cell for the entire lifetime of the Spot.
function spotPinText(key) {
  const language = (Ih() || "en").split("-")[0].toLowerCase();
  const strings = {
    label: ["Pin", "נעיצה", "Метка"],
    choose: ["Select an enabled Pin.", "יש לבחור נעיצה פעילה.", "Выберите включённую метку."],
    missing: ["Unavailable Pin", "נעיצה לא זמינה", "Метка недоступна"],
    disabled: ["Unavailable", "לא זמין", "Недоступна"],
    fixed: ["Fixed Spot cell", "תא גאוגרפי קבוע לספוט", "Закреплённая ячейка спота"],
    signed: ["This Spot keeps its published cell. To change its Pin, choose one that covers the cell at this precision.", "התא שפורסם עבור הספוט קבוע. לשינוי הנעיצה יש לבחור נעיצה שמכסה את התא ברמת הפירוט הזו.", "Спот сохраняет опубликованную ячейку. Для смены метки выберите ту, которая охватывает ячейку с этой точностью."],
    held: ["Paused · Pin unavailable for this Spot’s fixed location", "מושהה · הנעיצה אינה זמינה במיקום הקבוע של הספוט", "Приостановлено · метка недоступна для закреплённого места спота"],
    local: ["Your Pin", "הנעיצה שלך", "Ваша метка"],
    paused: ["Paused", "מושהה", "Приостановлено"]
  };
  const extra = {"de":{"label":"Pin","choose":"Wähle einen aktivierten Pin.","missing":"Pin nicht verfügbar","disabled":"Nicht verfügbar","fixed":"Feste Spot-Zelle","signed":"Dieser Spot behält seine veröffentlichte Zelle. Um den Pin zu ändern, wähle einen, der die Zelle mit dieser Genauigkeit abdeckt.","held":"Pausiert · Pin für den festen Standort dieses Spots nicht verfügbar","local":"Dein Pin","paused":"Pausiert"},"fr":{"label":"Pin","choose":"Sélectionnez un Pin activé.","missing":"Pin indisponible","disabled":"Indisponible","fixed":"Cellule fixe du Spot","signed":"Ce Spot conserve sa cellule publiée. Pour changer son Pin, choisissez-en un qui couvre la cellule à cette précision.","held":"En pause · Pin indisponible pour l’emplacement fixe de ce Spot","local":"Votre Pin","paused":"En pause"},"it":{"label":"Pin","choose":"Seleziona un Pin abilitato.","missing":"Pin non disponibile","disabled":"Non disponibile","fixed":"Cella fissa dello Spot","signed":"Questo Spot mantiene la cella pubblicata. Per cambiare Pin, scegline uno che copra la cella con questa precisione.","held":"In pausa · Pin non disponibile per la posizione fissa di questo Spot","local":"Il tuo Pin","paused":"In pausa"},"pl":{"label":"Pin","choose":"Wybierz włączony Pin.","missing":"Pin niedostępny","disabled":"Niedostępny","fixed":"Stała komórka Spotu","signed":"Ten Spot zachowuje opublikowaną komórkę. Aby zmienić Pin, wybierz taki, który obejmuje ją z tą dokładnością.","held":"Wstrzymano · Pin jest niedostępny dla stałej lokalizacji tego Spotu","local":"Twój Pin","paused":"Wstrzymano"},"uk":{"label":"Пін","choose":"Виберіть увімкнений Пін.","missing":"Пін недоступний","disabled":"Недоступно","fixed":"Фіксована комірка Споту","signed":"Цей Спот зберігає опубліковану комірку. Щоб змінити Пін, виберіть той, що покриває комірку з цією точністю.","held":"Призупинено · Пін недоступний для фіксованого розташування цього Споту","local":"Ваш Пін","paused":"Призупинено"},"nl":{"label":"Pin","choose":"Selecteer een ingeschakelde Pin.","missing":"Pin niet beschikbaar","disabled":"Niet beschikbaar","fixed":"Vaste Spotcel","signed":"Deze Spot behoudt de gepubliceerde cel. Kies voor een andere Pin een Pin die de cel met deze nauwkeurigheid dekt.","held":"Gepauzeerd · Pin niet beschikbaar voor de vaste locatie van deze Spot","local":"Je Pin","paused":"Gepauzeerd"},"el":{"label":"Pin","choose":"Επιλέξτε ένα ενεργοποιημένο Pin.","missing":"Μη διαθέσιμο Pin","disabled":"Μη διαθέσιμο","fixed":"Σταθερό κελί Spot","signed":"Αυτό το Spot διατηρεί το δημοσιευμένο κελί του. Για να αλλάξετε Pin, επιλέξτε ένα που καλύπτει το κελί με αυτή την ακρίβεια.","held":"Σε παύση · Το Pin δεν είναι διαθέσιμο για τη σταθερή τοποθεσία αυτού του Spot","local":"Το Pin σας","paused":"Σε παύση"},"cs":{"label":"Pin","choose":"Vyberte zapnutý Pin.","missing":"Nedostupný Pin","disabled":"Nedostupné","fixed":"Pevná buňka Spotu","signed":"Tento Spot si ponechává zveřejněnou buňku. Pro změnu Pinu vyberte takový, který buňku při této přesnosti pokrývá.","held":"Pozastaveno · Pin není dostupný pro pevnou polohu tohoto Spotu","local":"Váš Pin","paused":"Pozastaveno"},"sv":{"label":"Pin","choose":"Välj en aktiverad Pin.","missing":"Pin inte tillgänglig","disabled":"Inte tillgänglig","fixed":"Fast Spot-cell","signed":"Den här Spotten behåller sin publicerade cell. Om du vill byta Pin väljer du en som täcker cellen med denna precision.","held":"Pausad · Pin är inte tillgänglig för Spottens fasta plats","local":"Din Pin","paused":"Pausad"}};
  return extra[language]?.[key] ?? strings[key][language === "he" ? 1 : language === "ru" ? 2 : 0];
}
function spotPinAllows(link, cell) {
  if (!link || !cell || link.pinWorkspace !== pins.workspaceId) return false;
  const pin = pins.resolve(link.pinId);
  if (!pin) return false;
  if (link.legacyPinAnchor) {
    // Keep 048 device freshness/proximity and manually anchored Spot behavior.
    return pins.get(link.pinId).precision >= cell.length && (link.anchorSource !== "device" || pin.source === "device" && pin.geohash.startsWith(cell));
  }
  return pin.geohash.length >= cell.length && (pin.geohash.startsWith(cell) || link.anchorSource === "device" && pin.source === "device");
}
function spotPinForReview(draft, link, fixedCell) {
  if (typeof draft.pinId !== "string" || draft.pinWorkspace !== pins.workspaceId) return;
  const pin = pins.resolve(draft.pinId);
  if (!pin || !draft.cell || fixedCell && fixedCell !== draft.cell) return;
  if (link && link.pinId === pin.id && spotPinAllows(link, draft.cell)) return pin;
  if (pin.geohash.startsWith(draft.cell)) return pin;
}
// Authored definitions and Spot membership renewals are independent clocks.
const spotAnnouncementInterval085 = 60000;
class Lb extends EventTarget {
  memberPackets052 = new WeakMap();
  sent054 = new Map();
  visits054 = new Map();
  constructor(e) {
    super(), this.ws = e, this.memory = new Map(), this.links = new Map(), this.states = new Map(), this.activity = [], this.leases = new Map(), this.next = new Map(), this.jobs = new Set(), this.epochs = new Map(), this.expired = new Set(), this.writes = Promise.resolve(), this.initialized = !1, this.synchronized = !1, this.loading = !1, this.incoming = 0, this.ticking = !1, this.wantedAgain = !1, this.placementState = new Map(), pins.addEventListener("change", () => this.tick()), fu.addEventListener("change", n => void this.refreshOwner(n.detail, !0)), wt.addEventListener("message", n => void this.receive(n.detail).catch(() => {})), Ee.addEventListener("peer-observation", n => {
      const s = n.detail;
      s.event.kind === "spot" && this.legacy(s.event, s.path);
    }), Ee.spotSource = () => this.onlineSpots().map(n => this.event(n)), Ee.addEventListener("change", () => this.tick()), Xa.addEventListener("change", () => this.tick());
    memoryController052.onRows(async(event,rows)=>{for(const row of rows){if(event.signal?.aborted)return;if(row.packet?.kind==='spot-definition'||row.packet?.kind==='spot-enrol')await this.receive({...event,memoryRecord:row});}});
    this.edits054 = new SpotEdits054({storage:Fe,relation:(id,owner)=>this.relation(id,owner),descriptor:id=>this.descriptor(id),ready:()=>this.ready&&this.synchronized,apply:(...args)=>this.applyEdit054(...args),published:(...args)=>this.editPublished054(...args)});
    this.edits054.addEventListener('change',()=>this.change());
    this.visitors054 = new SpotVisitors054({storage:Fe,relation:(id,owner)=>this.relation(id,owner),descriptor:id=>this.descriptor(id),owners:()=>[...this.links.values()].filter(link=>link.author&&!link.deleted&&['participant','observer'].includes(link.state)),servers:()=>wt.status().filter(server=>Bi(server.state)),ack:(server,id)=>this.acknowledged(server,id),publish:packet=>wt.publish(packet),changed:()=>this.change(),running:()=>Ee.running,interval:ul});
    controllers052.register('spot-enrolment','Independent signed Spot participation and QoS 0 renewals; authored definitions every 60 seconds',()=>({state:this.ready?'active':'loading',enrolments:[...this.links.values()].filter(link=>link.state==='participant').length,subscriptions:this.leases.size,pending:this.jobs.size,refreshMs:ul,announcementMs:spotAnnouncementInterval085,qos:0}));
  }
  get ready() {
    return this.initialized;
  }
  change() {
    this.dispatchEvent(new Event("change"));
  }
  serial(e) {
    const n = this.writes.then(e);
    return this.writes = n.catch(() => {}), n;
  }
  async store(e, n, s = !1) {
    // Retire obsolete relay identities when old local memory is first written.
    if (e) { delete e.carrier; delete e.carriers; }
    n && !n.pendingExit && wi(n.persona), await O0(e, n, s), e && this.memory.set(e.id, e), n && (s ? this.links.delete(n.key) : this.links.set(n.key, n));
  }
  relation(e, n = this.ws.owner?.id) {
    return n ? this.links.get(wh(n, e)) : void 0;
  }
  edit(id,owner,value) {
    if(!value?.creator||!Go(value.creator.snapshot)||!Mn(value.creator.disclosure,true))throw Error('Check the selected Spot fields.');
    return this.edits054.edit(id,owner,value);
  }
  localEdit(id,owner=this.ws.owner?.id){return this.edits054.local(id,owner);}
  pendingEdit(id,owner=this.ws.owner?.id){return this.edits054.pending(id,owner);}
  cancelEdits(id,owner){this.edits054.cancel(id,owner);}
  async applyEdit054(id,owner,value,valid) {
    const receipt=await this.serial(async()=>{
      const link=this.relation(id,owner),record=this.memory.get(id),publication=value.publication;
      if(!valid()||!this.synchronized||!record?.descriptor||!link?.grant||link.deleted||!['participant','observer'].includes(link.state))return false;
      if(!Go(value.creator.snapshot)||!Mn(value.creator.disclosure,true))throw Error('Check the selected Spot fields.');
      let descriptor=record.descriptor,next={...link,rev:link.rev+1,grant:value.creator,follows:this.followFields(owner,value.creator)};
      if(publication){
        if(!link.author||publication.persona!==owner||!spotPinForReview(publication,link,descriptor.cell))throw Error(spotPinText('signed'));
        descriptor=await dl({...descriptor,revision:descriptor.revision+1,title:publication.title,description:publication.description,mode:publication.mode,topics:publication.topics??descriptor.topics,expression:publication.expression},link.author);
        const pin=spotPinForReview(publication,link,descriptor.cell);
        if(!pin||!valid())return false;
        next={...next,pinId:pin.id,pinWorkspace:pins.workspaceId,anchorSource:pin.source,legacyPinAnchor:false};
      }
      if(!valid()||this.relation(id,owner)!==link)return false;
      await this.store(publication?{...record,descriptor}:undefined,next);
      rememberEnrolExpressions(owner,value.creator.snapshot,link.grant.snapshot);
      if(publication)this.invalidate(id);
      return {revision:next.rev,signature:publication?descriptor.sig:null};
    });
    this.change();this.tick();return receipt;
  }
  editPublished054(id,owner,value,receipt) {
    const link=this.relation(id,owner);if(!link||!receipt)return false;
    if(link.state!=='participant')return true;
    const evidence=this.sent054.get(link.key);
    if(!evidence||evidence.revision<receipt.revision)return false;
    if(receipt.signature&&rr(this.descriptor(id)?.cell??'').some(path=>evidence.paths?.get(path)!==receipt.signature))return false;
    return true;
  }
  visitorCount(id,owner=this.ws.owner?.id){return this.visitors054.count(id,owner);}
  observe(id,owner=this.ws.owner?.id) {
    const record=this.memory.get(id),link=this.relation(id,owner);
    if(!owner||_o.has(owner)||!record?.descriptor||link?.deleted||!this.viewable(record,owner)||link?.state==='participant')return;
    const next=link??{...Do(id,owner),state:'observer'};
    if(!link)this.links.set(next.key,next);
    this.visits054.set(next.key,Date.now()+900000);
    this.syncLeases();this.tick();
  }
  // ACTIVE asks the existing passive Spot channel for all already-discoverable
  // memberships. This does not JOIN, publish a Persona or send visitor leases.
  discoverPeers(owner=this.ws.owner?.id) {
    if(!owner||owner!==this.ws.owner?.id||_o.has(owner)||!Ee.running)return;
    const until=Date.now()+900000;
    let acquired=false;
    for(const record of this.memory.values()) {
      const link=this.relation(record.id,owner);
      if(!record.descriptor||link?.deleted||link?.state==='ignore'||!this.viewable(record,owner))continue;
      if(link?.state==='participant')continue;
      const next=link??{...Do(record.id,owner),state:'observer'};
      if(!link){this.links.set(next.key,next);acquired=true;}
      if((this.visits054.get(next.key)??0)<until-60000)this.visits054.set(next.key,until);
    }
    this.syncLeases();
    if(acquired)this.tick();
  }
  visitView(id,owner=this.ws.owner?.id) {
    const key=id&&owner?wh(owner,id):'';
    if(this.currentVisit054!==key){this.currentVisit054=key;if(id&&owner)this.observe(id,owner);}
    this.visitors054.view(id,owner);
  }
  async openShared054(owner,descriptor) {
    if(owner!==this.ws.owner?.id||!await _0(descriptor))throw Error('This Spot invitation could not be verified.');
    await this.serial(async()=>{
      if(owner!==this.ws.owner?.id)return;
      const old=this.memory.get(descriptor.id)??jo(descriptor.id),current=old.descriptor;
      if(current&&(current.publicKey!==descriptor.publicKey||current.cell!==descriptor.cell))throw Error('This Spot invitation conflicts with the known Spot.');
      const next=!current||current.revision<descriptor.revision?descriptor:current;
      await this.store({...old,descriptor:next,recoveryOnly:old.recoveryOnly??!old.lastSeen,sharedOwners:[...new Set([...(old.sharedOwners??[]),owner])]});
    });
    this.change();return descriptor.id;
  }
  note(e, n, s = Date.now(), i, o) {
    if (i && _o.has(i)) return;
    const r = o ? {
      ...o,
      expression: o.expression?.name ? {
        name: o.expression.name
      } : void 0,
      roles: [],
      relevants: [],
      description: "",
      title: ""
    } : void 0;
    this.activity.unshift({
      id: e,
      text: n,
      at: s,
      owner: i,
      event: r
    }), this.activity.length > 80 && this.activity.pop();
    try {
      Fe.setItem("oz.spot.activity", JSON.stringify(this.activity));
    } catch {
      qt("Spot activity");
    }
  }
  descriptor(e) {
    return this.memory.get(e)?.descriptor;
  }
  info(e,owner=this.ws.owner?.id) {
    const pending=this.localEdit(e.id,owner)?.publication;
    const n = pending ?? e.descriptor ?? e.legacy ?? this.relation(e.id,owner)?.imported;
    return {
      id: e.id,
      title: n?.title ?? "Spot",
      description: n?.description ?? "",
      mode: n?.mode ?? "VIRTUAL",
      cell: n?.cell ?? "",
      topics: n?.topics ?? [],
      expression: n?.expression
    };
  }
  event(e) {
    if (!e.descriptor) return e.legacy;
    const n = e.descriptor;
    return {
      v: "oz-live-1",
      kind: "spot",
      source: "semantic",
      key: e.id,
      hash: e.id.slice(8, 24),
      token: e.id.slice(8),
      publicKey: n.publicKey,
      revision: n.revision,
      sequence: e.lastSeen,
      action: "upsert",
      at: e.lastSeen,
      until: e.definitionKnown ? e.definitionExpires??Number.MAX_SAFE_INTEGER : e.lastSeen + Es,
      mode: n.mode,
      roles: [],
      relevants: [],
      title: n.title,
      description: n.description,
      cell: n.cell,
      prefix: n.cell,
      sig: n.sig
    };
  }
  viewable(e, n = this.ws.owner?.id) {
    return !!(e.descriptor || e.legacy) && xr(this.event(e), n) && (e.sharedOwners?.includes(n) || this.relation(e.id, n)?.saved || this.relation(e.id, n)?.state === "observer" || Object.keys(e.routes).some(s => Ee.permitsSpotPath(s)));
  }
  onlineSpots(range, owner = this.ws.owner?.id, now = Date.now(), scope = pins.enabled()) {
    if (!scope.length) return [];
    return [...this.memory.values()].filter(record => !record.recoveryOnly && (record.definitionKnown ? (record.definitionExpires??Number.MAX_SAFE_INTEGER)>now : record.lastSeen>now-Es) &&
      this.viewable(record,owner) && spotOrigins(record,this.info(record).cell,scope,range,record.definitionKnown?0:now-Es).length)
      .sort((a,b) => b.lastSeen - a.lastSeen || a.id.localeCompare(b.id));
  }
  inRange(record, range, scope = pins.enabled()) {
    return spotOrigins(record, this.info(record).cell, scope, range).length > 0;
  }
  saved(e) {
    return [...this.links.values()].filter(n => n.persona === e && n.saved && !n.deleted).map(n => this.memory.get(n.id)).filter(n => !!n).sort((n, s) => +(this.relation(s.id, e)?.state === "participant") - +(this.relation(n.id, e)?.state === "participant") || s.lastSeen - n.lastSeen || n.id.localeCompare(s.id));
  }
  local(e, n = this.ws.owner?.id) {
    const s = this.relation(e, n),
      i = this.memory.get(e);
    if (!(!s || !i || s.deleted || !s.saved)) return s.imported ? s.imported : {
      ...this.info(i,n),
      id: e,
      persona: s.persona,
      identity: s.author ?? s.identity,
      creator: s.grant,
      intended: s.state === "participant",
      expires: Number.MAX_SAFE_INTEGER,
      revision: i.descriptor?.revision ?? 0,
      sequence: s.rev
    };
  }
  get records() {
    return new Map(this.ws.owner ? this.saved(this.ws.owner.id).map(e => [e.id, this.local(e.id)]) : []);
  }
  async init() {
    if (!this.loading) {
      this.loading = !0;
      try {
        await this.restore();
      } finally {
        this.loading = !1;
      }
      this.change(), this.tick();
    }
  }
  async restore() {
    const e = Ee.available;
    try {
      const i = JSON.parse(Fe.getItem("oz.spot.activity") ?? "[]");
      Array.isArray(i) && this.activity.splice(0, this.activity.length, ...i.filter(o => o && typeof o.text == "string" && Number.isFinite(o.at)).slice(0, 80));
    } catch {
      qt("Spot activity");
    }
    const [n, s] = await M0();
    this.memory.clear(), this.links.clear(), this.placementState.clear(), this.expired.clear();
    for (const i of n) {
      if (Object.hasOwn(i, "carrier") || Object.hasOwn(i, "carriers")) await this.store(i);
      else this.memory.set(i.id, i);
      i.lastSeen + Es <= Date.now() && this.expired.add(i.id);
    }
    for (const link of s) {
      if (link.author && !Object.hasOwn(link, "pinId")) {
        const migrated = {...link, pinId: "home", pinWorkspace: pins.workspaceId, legacyPinAnchor: true};
        if (e && !_o.has(link.persona)) await this.store(void 0, migrated); else this.links.set(link.key, migrated);
      } else this.links.set(link.key, link);
      if (link.imported && !this.memory.has(link.id)) this.memory.set(link.id, jo(link.id));
    }
    for (const i of e ? await lf() : []) {
      if (!Os(i.id) || this.relation(i.id, i.persona) || !i.persona) continue;
      const o = Do(i.id, i.persona),
        r = this.memory.get(i.id) ?? jo(i.id);
      if (o.saved = !0, o.created = !0, o.rev = 1, !i.requiresAuthorization && i.identity?.privateKey && i.id === "oz:spot:" + i.identity.token.slice(0, 32)) {
        const a = await dl({
          id: i.id,
          revision: i.revision,
          title: i.title,
          description: i.description ?? "",
          mode: i.mode,
          cell: i.cell,
          topics: []
        }, i.identity);
        r.descriptor = a, o.author = i.identity, o.pinId = "home", o.pinWorkspace = pins.workspaceId, o.legacyPinAnchor = true, o.state = "exited", o.grant = i.creator, i.intended && i.expires > Date.now() && i.creator && (o.identity = await ni(), o.state = "participant", o.follows = []);
      } else o.imported = i, o.state = "exited";
      await this.store(r, o);
    }
    this.initialized = !0, this.synchronized = e;
  }
  async create(e, n) {
    const s = await ni(),
      i = await ni(),
      o = "oz:spot:" + s.token.slice(0, 32);
    if (!e.creator || !Mn(e.creator.disclosure, !0)) throw Error("Review the Spot participation fields.");
    const r = await dl({
      id: o,
      revision: 1,
      title: e.title,
      description: e.description,
      cell: e.cell,
      mode: e.mode,
      topics: e.topics ?? [],
      expression: e.expression
    }, s);
    return await this.serial(async () => {
      const pin = spotPinForReview(e);
      if (!this.synchronized || !this.ready || !Ee.running || !n() || !pin) throw Error(spotPinText("choose"));
      const a = {
        ...Do(o, e.persona),
        created: !0,
        saved: !0,
        state: "participant",
        rev: 1,
        author: s,
        identity: i,
        anchorSource: pin.source,
        pinId: pin.id,
        pinWorkspace: pins.workspaceId,
        grant: e.creator,
        follows: this.followFields(e.persona, e.creator)
      };
      await this.store({
        ...jo(o),
        descriptor: r
      }, a);
    }), this.change(), this.tick(), o;
  }
  async update(e, n, s, i) {
    return await this.serial(async () => {
      const o = this.relation(e, n.persona),
        r = this.memory.get(e);
      if (!this.synchronized || !o?.author || o.deleted || !r?.descriptor || r.descriptor.revision !== s || !spotPinForReview(n, o, r.descriptor.cell) || !i()) throw Error("The reviewed Spot changed.");
      const a = await dl({
        ...r.descriptor,
        revision: s + 1,
        title: n.title,
        description: n.description,
        mode: n.mode,
        topics: n.topics ?? r.descriptor.topics,
        expression: Object.hasOwn(n, "expression") ? n.expression : r.descriptor.expression
      }, o.author);
      const pin = spotPinForReview(n, o, r.descriptor.cell);
      if (!pin || !i()) throw Error(spotPinText("choose"));
      const nextLink = o.pinId === pin.id && o.pinWorkspace === pins.workspaceId ? o : {
        ...o, pinId: pin.id, pinWorkspace: pins.workspaceId, anchorSource: pin.source, legacyPinAnchor: false, rev: o.rev + 1
      };
      await this.store({...r, descriptor: a}, nextLink), this.invalidate(e);
    }), this.change(), this.tick(), e;
  }
  followFields(e, n) {
    const s = this.ws.owners.find(c => c.id === e);
    if (!s) return [];
    const i = oo(s),
      o = n.snapshot,
      r = ["iam", "want", "emojis", "age", "gender"].filter(c => o.share[c] && (o.oz46Overrides?.[c]===false || $l(o[c], i[c])));
    o.presentation === "persona" && o.personaName === s.name && r.push("name");
    const a = s.fields006b?.values ?? {};
    for (const c of Object.keys(o.traits)) o.traits[c]?.length && $l(o.traits[c], a[c]) && r.push("trait:" + c);
    return r;
  }
  async refreshOwner(e, n = !1) {
    const s = this.ws.owners.find(i => i.id === e);
    !s || !this.ready || (await this.serial(async () => {
      for (const i of this.links.values()) {
        if (i.persona !== e || i.state !== "participant" || !i.grant) continue;
        const o = oo(s),
          r = On(i.grant.snapshot);
        for (const c of [...new Set([...(i.follows??[]), ...["iam","want","emojis"].filter(k=>r.share[k]&&r.oz46Overrides?.[k]===false)])]) if (c === "name") r.personaName = s.name;else if (c.startsWith("trait:")) {
          const l = c.slice(6);
          r.traits[l] = [...(s.fields006b?.values[l] ?? [])];
        } else r[c] = o[c];
        const a = ro(r, r.personaName ?? s.name);
        !Mn(a, !0) || !n && $l(a, i.grant.disclosure) || (await this.store(void 0, {
          ...i,
          rev: i.rev + 1,
          grant: {
            snapshot: r,
            disclosure: a
          }
        }));
      }
    }), this.change(), this.tick());
  }
  async join(e, n, s, i) {
    if (!Mn(s.disclosure, !0)) throw Error("Review the participation fields.");
    const o = await ni();
    await this.serial(async () => {
      const r = this.memory.get(e),
        a = this.relation(e, n) ?? Do(e, n);
      if (!this.synchronized || !r?.descriptor || !i() || this.ws.owner?.id !== n || !this.viewable(r, n)) throw Error("This Spot or its review changed.");
      if (a.state === "participant") throw Error("Already participating.");
      const c = {
          ...a,
          state: "participant",
          identity: a.identity ?? o,
          rev: a.rev + 1,
          saved: !0,
          deleted: !1,
          pendingExit: !1,
          pendingExitServers: undefined,
          recoveryState: void 0,
          imported: void 0,
          grant: s,
          follows: this.followFields(n, s)
        },
        l = ![...this.links.values()].some(d => d.id === e && d.state === "participant");
      await this.store(void 0, c), l && this.invalidate(e);
    }), this.change(), this.tick();
  }
  async configure(e, n, s) {
    await this.serial(async () => {
      const i = this.relation(e, n);
      if (!this.synchronized || i?.state !== "participant" || !Mn(s.disclosure, !0)) throw Error("Review the current participation.");
      await this.store(void 0, {
        ...i,
        rev: i.rev + 1,
        grant: s,
        follows: this.followFields(n, s)
      });
    }), this.change(), this.tick();
  }
  async setState(e, n, s) {
    if(s==='ignore'||s==='delete'){
      this.cancelEdits(e,n);await this.edits054.settle(e,n);
      this.visits054.delete(wh(n,e));this.visitors054.leave(e,n);
    }
    await this.serial(async () => {
      const i = this.memory.get(e),
        o = this.relation(e, n) ?? Do(e, n);
      if (!this.synchronized || !i || this.ws.owner?.id !== n || !o.saved && !this.viewable(i, n)) return;
      const r = {
        ...o,
        recoveryState: void 0,
        state: s === "observer" ? "observer" : o.saved ? "exited" : "ignore",
        rev: o.rev + 1,
        pendingExit: o.pendingExit || o.state === "participant",
        pendingExitServers: o.pendingExit ? o.pendingExitServers : o.state==="participant" ? wt.status().map(server=>server.id) : undefined,
        deleted: s === "delete",
        saved: s !== "delete" && o.saved
      };
      r.deleted && (r.grant = void 0, r.follows = [], r.author = void 0, r.imported = void 0);
      const a = (await lf()).find(c => c.id === e && c.persona === n);
      a && s === "delete" ? await L0(e) : a && a.intended && (await N0({
        ...a,
        intended: !1,
        expires: 0,
        revision: a.revision + 1
      })), await this.store(void 0, r), [...this.links.values()].some(c => c.id === e && c.state === "participant") || this.invalidate(e);
    }), this.change(), this.tick();
  }
  async hideReference(e, n, s) {
    this.ws.owner?.id === n && (await this.serial(async () => {
      const i = this.relation(e, n) ?? Do(e, n);
      await this.store(void 0, {
        ...i,
        rev: i.rev + 1,
        hiddenRefs: [...new Set([...(i.hiddenRefs ?? []), s])]
      });
    }), this.change());
  }
  async retirePersona(e) {
    const n = [];
    await this.serial(async () => {
      for (const o of this.links.values()) if (o.persona === e && (o.state === "participant" || o.pendingExit)) {
        const r = {
          ...o,
          state: "exited",
          pendingExit: !0,
          rev: o.rev + 1
        };
        await this.store(void 0, r), n.push(r);
      }
    }), this.syncLeases();
    let s = 0;
    const i = wt.status();
    for (const o of n) {
      const r = await Promise.allSettled(i.filter(a => Bi(a.state)).map(a => this.sendMember(o, a.id, a.lastConnection ?? 0, !0)));
      (!r.length || r.length !== i.length || r.some(a => a.status !== "fulfilled" || !a.value)) && s++;
    }
    return s;
  }
  forgetPersona(e, n) {
    const s = new Set();
    for (const [o, r] of this.links) r.persona === e && (s.add(r.id), this.links.delete(o), this.placementState.delete(o));
    for (const o of n) this.memory.delete(o), this.states.delete(o), this.invalidate(o);
    const i = this.activity.filter(o => o.owner !== e && !n.has(o.id));
    this.activity.splice(0, this.activity.length, ...i), this.syncLeases(), this.change(), this.tick();
  }
  withdraw(e, n) {
    return this.setState(e, n, "ignore");
  }
  retry(e) {
    this.invalidate(e), this.tick();
  }
  invalidate(e) {
    for (const n of this.next.keys()) !n.includes("|member|") && n.includes(e) && this.next.delete(n);
  }
  async legacy(e, n) {
    !this.ready || !Os(e.key) || (await this.serial(async () => {
      const s = this.memory.get(e.key) ?? jo(e.key);
      if (s.descriptor || (s.legacy?.sequence ?? 0) > e.sequence) return;
      if (e.action === "withdraw") {
        await this.store({
          ...s,
          legacy: void 0,
          lastSeen: 0,
          routes: {}
        }), this.change();
        return;
      }
      const i = s.lastSeen;
      await this.store({
        ...s,
        recoveryOnly: !1,
        legacy: e,
        lastSeen: Math.max(i, e.at),
        routes: {
          ...s.routes,
          [n]: e.at
        }
      }), i < e.at - Es && this.note(e.key, "appeared", e.at), this.change();
    }));
  }
  acknowledged(e, n) {
    const s = wt.status().find(i => i.id === e);
    return !!s && Bi(s.state) && s.subscriptions.some(i => i.topic === n && i.status === "acknowledged");
  }
  async waitForAck(e, n, s) {
    if (this.acknowledged(e, n)) return !0;
    const i = () => wt.status().some(o => o.id === e && o.lastConnection === s && Bi(o.state) && o.subscriptions.some(r => r.topic === n && r.status !== "SUBACK rejected"));
    return i() ? new Promise(o => {
      const r = l => {
          clearTimeout(c), wt.removeEventListener("status", a), o(l);
        },
        a = () => {
          i() ? this.acknowledged(e, n) && r(!0) : r(!1);
        },
        c = setTimeout(() => r(!1), 3500);
      wt.addEventListener("status", a), a();
    }) : !1;
  }
  async receive(e) {
    if (!this.ready || !Ee.running || e.retain) return;
    if(!e.memoryRecord&&(e.payload.length>df||this.incoming>=128))return;
    const n = Os(e.topic),
      s = e.topic.startsWith("/oz/geohash/");
    if (!n && !s) return;
    const i = wt.status().find(h => h.id === e.server)?.lastConnection;
    const current=()=>!e.signal?.aborted&&this.connected(e.server,i);
    if (!i || e.connection!=null&&e.connection!==i || !current()) return;
    let a=e.payload, c=Date.now(), l=false, recapExpires=0, r;
    if(e.memoryRecord){
      const record=e.memoryRecord;
      if(!record.packet||record.source!==e.topic||record.at!==record.packet.at||!Number.isSafeInteger(record.expires)||record.expires<=c)return;
      r=record.packet;a=new TextEncoder().encode(JSON.stringify(r));if(a.length>df)return;
      c=record.at;l=true;recapExpires=record.expires;
    }else{
      if(a[0]!==123)return;
      r=JSON.parse(new TextDecoder().decode(a));
    }
    if (r?.kind === "OZ_RECAP") {
      const h = r.record,
        m = Date.parse(h?.At),
        g = Date.parse(h?.Expires);
      if (!Number.isFinite(m) || !Number.isFinite(g) || m > c || g <= c || typeof h?.Payload != "string" || (a = Uint8Array.from(atob(h.Payload), f => f.charCodeAt(0)), a.length > df)) return;
      r = JSON.parse(new TextDecoder().decode(a)), c = m, l = !0, recapExpires = g;
    }
    if(n&&!l&&r?.v==='oz-spot-visit-1'){
      if(a.length<=4096&&this.acknowledged(e.server,e.topic)&&current())await this.visitors054.receive(r,e.server);
      return;
    }
    if(s&&r.kind!=='spot-definition'&&!(l&&r.kind==='spot-carry')||n&&r.kind!=='spot-enrol')return;
    const d = () => [...this.links.values()].filter(h => h.id === e.topic && !this.pinHeld(h) && (h.state === "observer" || h.state === "participant" || (this.visits054.get(h.key)??0)>Date.now())),
      u = n ? d() : [];
    this.incoming++;
    try {
      if (!(await this.waitForAck(e.server, e.topic, i)) || !current() || l && recapExpires <= Date.now()) return;
      if (n) {
        if (!u.length) return;
        const h = await j0(a, e.topic, !1, c);
        if (!h || !current() || !this.acknowledged(e.server, e.topic)) return;
        if(h.intro)await kt.observeAddress(h,e.server,e.topic,l?recapExpires:Number.MAX_SAFE_INTEGER,true);
        if(!current()||!this.acknowledged(e.server,e.topic))return;
        const m = this.memory.get(h.key);
        if (!m?.descriptor || h.cell !== m.descriptor.cell) return;
        const g = u.filter(f => d().some(b => b.key === f.key && b.state === f.state && b.rev === f.rev)).map(f => ({
          owner: f.persona,
          operation: f.key,
          label: m.descriptor.title
        }));
        g.length && Ee.dispatchEvent(new CustomEvent("peer-observation", {
          detail: {
            event: h,
            owners: g,
            area: m.descriptor.cell,
            path: e.topic,
            server: e.server,
            connection: i,
            historical: l,
            ...(l?{recap:{ingress:h.at,expiry:recapExpires}}:{})
          }
        }));
      } else {
        const h = r,
          m = () => Ee.permitsSpotPath(e.topic) || [...this.leases.values()].some(g => g.path === e.topic);
        if (!m() || !(await verifySpotAnnouncement(h, e.topic, c, this.descriptor(h.key), l))) return;
        await this.serial(async () => {
          if (!current() || !m() || !this.acknowledged(e.server, e.topic) || l && recapExpires <= Date.now()) return;
          const g = this.memory.get(h.key) ?? jo(h.key),
            f = g.descriptor;
          if (f && (f.publicKey !== h.descriptor.publicKey || f.cell !== h.descriptor.cell || f.revision > h.descriptor.revision || f.revision === h.descriptor.revision && f.sig !== h.descriptor.sig)) return;
          if (l) {
            const newer=!f || f.revision<h.descriptor.revision || !g.definitionKnown || h.at>(g.definitionAt??0);
            // An older snapshot can add route knowledge but cannot replace a
            // newer live observation or restart the author's publication.
            const refreshExpiry=h.at===(g.definitionAt??0)&&g.definitionExpires!==Number.MAX_SAFE_INTEGER&&g.definitionExpires!==recapExpires;
            (newer || !g.routes[e.topic] || refreshExpiry) && (await this.store({
              ...g,
              descriptor: h.descriptor,
              definitionKnown:true,
              definitionExpires:newer||refreshExpiry?recapExpires:g.definitionExpires,
              definitionAt:Math.max(g.definitionAt??0,h.at),
              lastSeen:Math.max(g.lastSeen??0,h.at),
              routes: {
                ...g.routes,
                [e.topic]: Math.max(g.routes[e.topic]??0,h.at)
              }
            }), this.change());
            return;
          }
          if ((g.announcementSequence ?? 0) > h.sequence || (g.announcementAt ?? 0) > h.at || g.announcementSequence === h.sequence && (g.routes[e.topic] ?? 0) >= h.at) return;
          const k = g.lastSeen;
          const I = !f || f.revision < h.descriptor.revision;
          if (await this.store({
            ...g,
            recoveryOnly: !1,
            descriptor: I ? h.descriptor : f,
            definitionKnown:true,
            definitionExpires:Number.MAX_SAFE_INTEGER,
            definitionAt:h.at,
            legacy: void 0,
            lastSeen: Math.max(k, h.at),
            routes: {
              ...g.routes,
              [e.topic]: Math.max(g.routes[e.topic] ?? 0, h.at)
            },
            announcementSequence: h.sequence,
            announcementAt: h.at
          }), this.expired.delete(h.key), !k || h.at - k >= Es ? this.note(h.key, "appeared", h.at) : f && I && this.note(h.key, "updated", h.at), h.at > k) {
            const origins = pins.match(e.topic), cell = h.descriptor.cell;
            const P = origins.some(pin => pin.geohash.length >= 4 && pin.geohash.slice(0,4) === cell.slice(0,4)) ? "near" :
              origins.some(pin => pin.geohash.length >= 4) ? "far" : "unknown";
            xn.discovery(P);
          }
          this.change();
        });
      }
    } finally {
      this.incoming--;
    }
  }
  participantActivity(e, n, s, i) {
    this.note(e, i, s.at, n, s), this.change();
  }
  mayPublish(e) {
    if (e.state !== "participant" || _o.has(e.persona) || !e.author?.privateKey) return !1;
    const descriptor = this.descriptor(e.id);
    if (!descriptor || descriptor.publicKey !== e.author.publicKey || e.id !== "oz:spot:" + e.author.token.slice(0, 32)) return !1;
    return spotPinAllows(e, descriptor.cell);
  }
  pinHeld(link) {
    return !!link?.author && link.state === "participant" && !spotPinAllows(link, this.descriptor(link.id)?.cell);
  }
  syncLeases() {
    const e = new Map();
    if (Ee.running) for (const n of this.links.values()) {
      if (_o.has(n.persona) || this.pinHeld(n)) continue;
      (n.state === "participant" || n.state === "observer" || (this.visits054.get(n.key)??0)>Date.now()) && e.set(n.key, B0(n.id));
    }
    for (const [n, s] of this.leases) e.has(n) || (this.leases.delete(n), s.release());
    for (const [n, s] of e) this.leases.has(n) || this.leases.set(n, {
      path: s,
      release: wt.subscribe({
        owner: "spot/" + n,
        servers: "all",
        topic: s,
        qos: 0
      })
    });
  }
  tick() {
    if (!(!this.ready || this.loading)) {
      if (Ee.available && !this.synchronized) {
        this.init();
        return;
      }
      if (this.ticking) {
        this.wantedAgain = !0;
        return;
      }
      this.ticking = !0;
      try {
        const visitNow=Date.now();
        for(const [key,until] of this.visits054)if(until<=visitNow){this.visits054.delete(key);const link=this.links.get(key);if(link&&!link.saved&&link.state==='observer')this.links.delete(key);}
        this.edits054.resume();
        for (const link of this.links.values()) {
          if (!link.author) { this.placementState.delete(link.key); continue; }
          const held = this.pinHeld(link);
          if (this.placementState.get(link.key) !== held) {
            this.placementState.set(link.key, held);
            this.invalidate(link.id);
            for (const key of this.next.keys()) if (key.includes("|member|" + link.key + "|")) this.next.delete(key);
          }
        }
        this.syncLeases();
        this.visitors054.tick();
        const e = Date.now();
        for (const i of this.memory.values()) !i.definitionKnown && i.lastSeen && e - i.lastSeen >= Es && !this.expired.has(i.id) && (this.expired.add(i.id), this.note(i.id, "became inactive", i.lastSeen + Es), this.change());
        if (!Ee.running) {
          this.epochs.clear();
          return;
        }
        const n = [...this.links.values()].filter(i => this.mayPublish(i));
        const signing=new Map(), activeKeys=new Set(), servers=wt.status();
        let s=e+ul;
        for (const i of servers) {
          if (!Bi(i.state)) {
            this.epochs.delete(i.id);
            continue;
          }
          const o = i.lastConnection ?? 0;
          const generation = i.generation ?? 0;
          const epoch = JSON.stringify([generation,o]);
          if (this.epochs.get(i.id) !== epoch) {
            this.epochs.set(i.id, epoch);
            for (const r of this.next.keys()) r.startsWith(i.id + "|") && this.next.delete(r);
          }
          for (const owner of n) {
            const record = this.memory.get(owner.id);
            if (!record?.descriptor || !owner.author) continue;
            for (const path of rr(record.descriptor.cell)) {
              const key = [i.id, "announcement", owner.id, path].join("|");
              activeKeys.add(key);
              const due = this.next.get(key) ?? 0;
              if (!this.jobs.has(key) && due <= e) {
                this.next.set(key, e + spotAnnouncementInterval085);
                this.run(key, async () => {
                  const scope=JSON.stringify([record.descriptor.sig,path]);
                  if(!signing.has(scope))signing.set(scope,signSpotAnnouncement(record.descriptor,owner.author,path,e,e));
                  const packet=await signing.get(scope),link=this.links.get(owner.key);
                  if(!this.connected(i.id,o,generation)||!link||!this.mayPublish(link)||this.descriptor(owner.id)?.sig!==record.descriptor.sig)return;
                  const sent=await wt.publish({server: i.id, topic: path, payload: JSON.stringify(packet), qos: 0, timeout: 4000});
                  if(sent!=='sent')throw Error('Spot announcement not sent');
                  if(this.connected(i.id,o,generation)&&this.descriptor(owner.id)?.sig===record.descriptor.sig){const evidence=this.sent054.get(owner.key)??{revision:0,paths:new Map()};evidence.paths.set(path,record.descriptor.sig);this.sent054.set(owner.key,evidence);this.edits054.resume();}
                });
              }
              s = Math.min(s, this.next.get(key) ?? s);
            }
          }
          for (const r of this.links.values()) {
            if (_o.has(r.persona) || r.state !== "participant" && !r.pendingExit || !r.identity) continue;
            if(r.pendingExit&&r.pendingExitServers?.length&&!r.pendingExitServers.includes(i.id))continue;
            const held = this.pinHeld(r);
            if (held && !r.sequence) continue;
            const a = [i.id, "member", r.key, r.rev, held ? "held" : "active"].join("|");
            activeKeys.add(a);
            this.jobs.has(a) || (this.next.get(a) ?? 0) > e || !r.pendingExit && !held && !this.acknowledged(i.id, r.id) || (this.next.set(a, r.pendingExit || held ? Infinity : e + ul), this.run(a, () => this.sendMember(r, i.id, o)));
          }
        }
        for(const key of this.next.keys())if(!activeKeys.has(key)&&!this.jobs.has(key))this.next.delete(key);
        clearTimeout(this.nextTimer), this.nextTimer = setTimeout(() => this.tick(), Math.max(15, s - Date.now()));
      } finally {
        this.ticking = !1, this.wantedAgain && (this.wantedAgain = !1, queueMicrotask(() => this.tick()));
      }
    }
  }
  connected(e, n, generation) {
    return Ee.running && wt.status().some(s => s.id === e && s.lastConnection === n && (generation === undefined || (s.generation ?? 0) === generation) && Bi(s.state));
  }
  run(e, n) {
    const due = this.next.get(e);
    this.jobs.add(e), n().catch(() => {
      // An invalidation or reconnect must not be overwritten by an old job.
      if (this.next.get(e) === due) this.next.set(e, Date.now() + 3e3);
    }).finally(() => {
      this.jobs.delete(e);
      if (e.includes("|announcement|")) this.tick();
    });
  }
  async prepareMember052(link,descriptor,withdraw,held){
    const authorized=()=>{
      const current=this.links.get(link.key);
      return !!current&&current.rev===link.rev&&current.identity?.token===link.identity.token&&
        this.pinHeld(current)===held&&(withdraw?(current.pendingExit||held):current.state==='participant');
    };
    const sequence=await this.serial(async()=>{
      if(!authorized())return 0;
      const latest=this.links.get(link.key);
      latest.sequence=Math.max(Date.now(),(latest.sequence??0)+1);
      await this.store(undefined,latest);
      return latest.sequence;
    });
    if(!sequence)return;
    const topic=await au('semantic',link.id), at=Date.now();
    const fields=!withdraw&&link.grant?Jn(link.grant.disclosure,link.persona):{mode:'VIRTUAL',roles:[],relevants:[]};
    const event={...F0(topic,fields,link.identity,descriptor.cell,link.rev,sequence,at,Number.MAX_SAFE_INTEGER,withdraw?'withdraw':'upsert'),
      kind:'spot-enrol',cell:descriptor.cell,description:''};
    if(!withdraw){
      const intro=await kt.addressMaterial(link.persona,link.identity,event,!!link.grant?.snapshot.peerBinding,()=>Ee.running&&authorized());
      if(!intro)return;
      event.intro=intro;
    }
    return H0(event,link.identity.privateKey);
  }
  async sendMember(link,server,generation,retiring=false) {
    const descriptor=this.descriptor(link.id);
    if(!descriptor||!link.identity)return false;
    const held=this.pinHeld(link), withdraw=!!link.pendingExit||held;
    const current=()=>{
      const now=this.links.get(link.key);
      return this.connected(server,generation)&&now?.rev===link.rev&&now.identity?.token===link.identity.token&&
        this.pinHeld(now)===held&&(withdraw?(now.pendingExit||held):now.state==='participant');
    };
    if(!current())return false;
    // Concurrent brokers get the same signed renewal/sequence for this round.
    let cached=this.memberPackets052.get(link);
    if(!cached||cached.withdraw!==withdraw||cached.held!==held||Date.now()-cached.at>=1000){
      cached={at:Date.now(),withdraw,held,packet:this.prepareMember052(link,descriptor,withdraw,held)};
      this.memberPackets052.set(link,cached);
    }
    const packet=await cached.packet;
    if(!packet||!current())return false;
    const sent=await wt.publish({server,topic:link.id,payload:JSON.stringify(packet),qos:0,timeout:4000});
    if(sent!=='sent')throw Error('Spot participation submission failed');
    if(withdraw&&!retiring&&current()){
      if(link.pendingExit)await this.serial(async()=>{
        const latest=this.links.get(link.key);
        if(latest?.rev!==link.rev||!latest.pendingExit)return;
        const configured=wt.status().map(broker=>broker.id);
        const pending=(latest.pendingExitServers?.length?latest.pendingExitServers:configured).filter(id=>id!==server&&configured.includes(id));
        await this.store(undefined,{...latest,pendingExit:pending.length>0,pendingExitServers:pending.length?pending:undefined});
      });
      Ee.dispatchEvent(new CustomEvent('peer-observation',{detail:{event:packet,owners:[{owner:link.persona,operation:link.key,label:descriptor.title}],area:descriptor.cell,path:link.id}}));
    }else if(!withdraw){this.states.set(link.id,'Participation sent');const evidence=this.sent054.get(link.key)??{revision:0,paths:new Map()};evidence.revision=Math.max(evidence.revision,link.rev);this.sent054.set(link.key,evidence);this.edits054.resume();}
    this.change();return true;
  }
}

function knownActiveTopics(owner, spots) {
  const attached = spots.flatMap(spot => (spot.descriptor?.topics ?? []).map(topic =>
    ({source: "semantic", key: topic.id, label: topic.label})));
  const topics = [...Ee.connectedTopics(owner), ...Ee.observedTopics(owner), ...attached];
  return [...new Map(topics.map(topic => [fn(topic), topic])).values()];
}

// BASELINE-046: owner-scoped live state and compact selectors.
const oz46Timers = new Map(), oz46HudDrafts=new Map();
function oz46Schedule(key, job, delay=30000) {
  clearTimeout(oz46Timers.get(key)?.timer);
  const entry={job};
  const run=async()=>{
    if(oz46Timers.get(key)!==entry)return;
    try { await job(); if(oz46Timers.get(key)===entry)oz46Timers.delete(key); }
    catch(error){if(oz46Timers.get(key)===entry)entry.timer=setTimeout(run,30000);console.warn('OZ sync pending',error);}
  };
  entry.timer=setTimeout(run,delay);oz46Timers.set(key,entry);
}
function oz46Cancel(key){clearTimeout(oz46Timers.get(key)?.timer);oz46Timers.delete(key);}
function oz46RecentKey(kind){return 'oz.046.recent.'+kind+(kind==='roles'?'':'.'+(Le.owner?.id??''));}
function oz46Recent(kind){try{return JSON.parse(Fe.getItem(oz46RecentKey(kind))||'[]');}catch{return [];}}
function oz46Remember(kind,values){try{Fe.setItem(oz46RecentKey(kind),JSON.stringify([...new Set([...values,...oz46Recent(kind)])].slice(0,32)));}catch{}}
function oz46Choices(kind,selected,options,count=5){const ids=[...new Set([...selected,...oz46Recent(kind),...options.map(x=>x.id)])];return ids.filter(id=>options.some(x=>x.id===id)).slice(0,Math.max(count,selected.length)).map(id=>options.find(x=>x.id===id));}
function oz51RoleText(id,selected,attrs){return `<button type="button" class="oz51-role-text"${Kg(attrs)} data-oz-creative-family="roles" data-oz-creative-id="${K(id)}" aria-pressed="${selected}" title="${K(localizedRole(id))}">${K(localizedRole(id))}</button>`;}
function oz46Chips(kind,selected,options,attrs,iconOnly=false,limit=Infinity){return oz46Choices(kind,selected,options,5).map(x=>kind==='roles'?oz51RoleText(x.id,selected.includes(x.id),attrs(x.id)):Ai(x,selected.includes(x.id),attrs(x.id),iconOnly,selected.length>=limit&&!selected.includes(x.id))).join('');}
function oz46Dialog(anchor,title,content,click){const d=document.createElement('dialog');d.className='oz-expression-dialog oz46-dialog';if(anchor.closest('.oz46-enrol,#topic-editor'))d.classList.add('oz061-editor-dialog');d.setAttribute('aria-label',title);d.innerHTML=`<header><h2>${K(title)}</h2><button type="button" data-oz46-close>${ui067Html("done")}</button></header><div class="oz46-dialog-body">${content}</div>`;d.onclick=ev=>{ev.stopPropagation();const b=ev.target.closest('button,[data-pc=share-spot]');if(!b||b.getAttribute('aria-disabled')==='true')return;if(b.hasAttribute('data-oz46-close'))d.close();else click(b,d);};d.addEventListener('close',()=>{d.remove();if(anchor.isConnected)anchor.focus({preventScroll:true});},{once:true});(anchor.closest('dialog')??document.getElementById('client-controls')).append(d);if(d.querySelector("[data-oz-danger],[data-confirm-delete-peer]")){d.showModal();anchorHud068Dialog(d,anchor);}else showHudSelector(d,anchor);return d;}
function oz46ToggleRole(values,id){return values.includes(id)?values.filter(value=>value!==id):[...new Set([...values,id])];}
function oz46ExprValues(draft,actor,field){if(draft.oz46Overrides?.[field]===false)return oo(actor)[field]??[];if(draft.oz46Overrides?.[field]||draft[field]?.length)return draft[field]??[];return oo(actor)[field]??[];}
function oz46SetExpression(draft,actor,field,values){draft.oz46Overrides??={};draft.oz46Overrides[field]=values.length>0;draft[field]=values.length?[...values]:[...(oo(actor)[field]??[])];if(!values.length)draft.oz46Overrides[field]=false;oz46Remember(field,values);}
function oz46Projection(snapshot,previous,owner){const r=On(snapshot), before=oo(previous), after=oo(owner);r.oz46Overrides??={};for(const key of ['iam','want','emojis']){if(!r.oz46Overrides[key]&&(r.oz46Overrides[key]===false||!r[key]?.length||$l(r[key],before[key]))){r[key]=[...after[key]];r.oz46Overrides[key]=false;}}if(r.presentation==='persona')r.personaName=owner.name;for(const key of ['age','gender'])if(r.share[key]&&r[key]===before[key])r[key]=after[key];for(const key of Zs)if(r.traits[key]?.length&&$l(r.traits[key],before.traits[key]))r.traits[key]=[...(after.traits[key]??[])];return r;}
function oz46QueuePersona(owner,previous){const key='oz.046.pending.persona.'+owner.id;let pending;try{pending=JSON.parse(Fe.getItem(key)||'null');}catch{}const record={previous:pending?.previous??previous,due:Date.now()+30000};try{Fe.setItem(key,JSON.stringify(record));}catch{}oz46ResumePersona(owner.id,record);}
function oz46ResumePersona(id,record){const key='oz.046.pending.persona.'+id;oz46Schedule(key,async()=>{const owner=Le.owners.find(x=>x.id===id);if(!owner){Fe.removeItem(key);return;}if(!Ee.available||!Ee.running||!Bn.ready)throw Error('Participation is not ready');await Ee.refreshPersona(id,grant=>{if(!grant.enrolSnapshot)return;const pending=oz47PendingSnapshot(grant),snapshot=oz46Projection(pending??grant.enrolSnapshot,record.previous,owner),disclosure=Jn(ro(snapshot,snapshot.personaName??owner.name),id,grant.topic.source==='semantic'?grant.topic.key:void 0,snapshot.badge);if(pending){oz47QueueTopic(owner,grant.topic,grant,snapshot,disclosure);return;}return {snapshot,disclosure};});await Bn.refreshOwner(id);for(const conv of mt.conversations(id)){if(!conv.active)continue;const key='hud:'+id+':'+conv.id;if(oz46HudDrafts.has(key))continue;const previous=record.previous,next={...conv.ownHud};for(const [hud,field,max] of [['moods','iam',3],['intentions','want',3],['emojis','emojis',5]]){const before=(previous[field]??[]).slice(0,max);if($l(next[hud],before)||!next[hud]?.length)next[hud]=(owner[field]??[]).slice(0,max);}if(!$l(next,conv.ownHud))await mt.chat(id,conv.id,'hud',next);}const latest=JSON.parse(Fe.getItem(key)||'null');if(!latest||latest.due===record.due)Fe.removeItem(key);},Math.max(0,record.due-Date.now()));}
function oz46RestorePending(){for(const owner of Le.owners){try{const p=JSON.parse(Fe.getItem('oz.046.pending.persona.'+owner.id)||'null');if(p?.previous&&Number.isFinite(p.due))oz46ResumePersona(owner.id,p);}catch{}}}

function oz93ExpressionSummary(field, values) {
  const options=zn(field);
  return values.map(id=>{const option=options.find(x=>x.id===id)??localizedExpression(field,id);return `<span class="oz93-expression-value" title="${K(option?.label??id)}"><span aria-hidden="true">${K(option?.emoji??'')}</span><span>${K(option?.label??id)}</span></span>`;}).join('');
}
function Or(field, values) {
  const options = zn(field), {label, all} = gamebarExpressionKeys[field];
  if(field==='iam'||field==='want')return `<div class="oz-expression-field oz46-row"><button type="button" class="oz93-expression-open" data-expression="${field}" aria-haspopup="dialog"><span class="oz46-label" data-oz-copy="${label}">${ui067Html(label)}</span><span class="oz93-expression-values">${oz93ExpressionSummary(field,values)||`<span class="oz93-expression-empty" data-oz-copy="${all}">${ui067Html(all)}</span>`}</span><span class="oz93-picker-arrow" aria-hidden="true">＋</span></button></div>`;
  const chips = oz46Chips(field, values, options, id => ({expression: field, quick: id}), true, field === 'emojis' ? 5 : Infinity);
  return `<div class="oz-expression-field oz46-row"><span class="oz46-label" data-oz-copy="${label}">${ui067Html(label)}</span><div class="oz46-chips oz-expression-summary">${chips}</div><button type="button" class="oz46-more" aria-haspopup="dialog" data-expression="${field}" data-oz-aria-copy="${all}" aria-label="${ui067Html(all)}">+</button></div>`;
}
function Ou(t,e,n){const kind=t.dataset.expression,opts=zn(kind),max=kind==='emojis'?5:Infinity,returnHost=t.closest('.oz-expression-field')?.parentElement;let values=[...e];const apply=id=>{values=values.includes(id)?values.filter(x=>x!==id):[...values,id].slice(0,max);oz46Remember(kind,values);n([...values]);};if(t.dataset.quick&&kind==='emojis'){apply(t.dataset.quick);const field=t.closest('.oz-expression-field');if(field?.isConnected)field.outerHTML=Or(kind,values);return;}
const draw=()=>pn(opts.map(x=>Ai(x,values.includes(x.id),{pick:x.id},kind==='emojis',!values.includes(x.id)&&values.length>=max)).join(''),kind==='emojis');const d=oz46Dialog(t,gamebarExpressionLabel(kind),draw(),(b,dialog)=>{if(!b.dataset.pick)return;apply(b.dataset.pick);dialog.querySelector('.oz46-dialog-body').innerHTML=draw();});d.addEventListener('close',()=>{const field=t.closest('.oz-expression-field');if(field?.isConnected)field.outerHTML=Or(kind,values);const focus=returnHost?.querySelector(`[data-expression="${kind}"]`);if(focus?.getClientRects().length)focus.focus({preventScroll:true});},{once:true});}

const gn=(t,e)=>`<section class="e-card oz46-section">${t?`<div class="e-cardtitle">${K(t)}</div>`:''}${e}</section>`,
  jb=(t,e,n,s)=>`<button type="button" class="e-chip${s?' on':''}" data-field="${K(t)}" data-value="${K(e)}" aria-pressed="${s}">${K(n)}</button>`,
  Lf=(t,e)=>`<div class="e-chips">${t.map(n=>jb('roles',n,localizedRole(n),e.includes(n))).join('')}</div>`,
  er=(t,key,n,s=false)=>`<label class="e-check oz46-share">${vc(`data-share="${t}" data-oz-aria-copy="${key}" aria-label="${ui067Html(key)}"`,n,s)}</label>`,
  Nf=(t,e,n)=>`<div class="e-segment">${e.map(([s,i,key])=>`<button type="button" data-field="${t}" data-value="${K(s)}" class="${n===s?'on':''}" aria-pressed="${n===s}"${key ? ` data-oz-copy="${key}"` : ''}>${K(i)}</button>`).join('')}</div>`,
  qd=(t,e)=>`<div class="oz47-enrol-head"><h2 class="oz46-topic-title">${K(e.label)}</h2><span class="oz47-title-chip">${K(t)}</span></div>`,
  jf=(t,e,n)=>n[t]?`<label class="oz-tile oz46-attribute" title="${K(e)}"><input type="checkbox" class="oz-tile-input" data-share="${t}" ${n.share[t]?'checked':''} aria-label="${K(e)}">${K(Fc(t,n[t]))}</label>`:'';
function $d(t,e,n,s,i,o,r=false,a,c=i){
 const profile=oo(e),available=Gs(e.fields006b)?e.fields006b.values:{},traits=Zs.map(k=>{const selected=t.traits?.[k]??[],valid=(available[k]??[]).filter(v=>cu(k,v)),vals=[...new Set([...selected,...valid])];return vals.map(v=>Tr({id:v,label:Fc(k,v,s)},selected.includes(v),{trait:k,'trait-value':v},false,k==='relationship'&&!selected.includes(v)&&!!En([...selected,v]))).join('');}).join(''),h=new Map(s.map(k=>[fn(k),k.label])),m=[...new Set([...h.keys(),...t.relevants])],g=m.map(k=>Tr({id:k,label:h.get(k)??k},t.relevants.includes(k),{relevant:k},false,t.relevantsEnabled===false)).join(''),attrs=jf('gender','Gender',t)+jf('age','Age group',t)+traits;
 const expression=key=>`<div class="oz46-expression">${Or(key,oz46ExprValues(t,e,key))}${er(key,gamebarExpressionKeys[key].share,t.share[key])}</div>`;
 return `<div class="e-page oz46-enrol" data-oz-screen="enrol">
 ${!r?'<div class="oz053-editor-body">':''}
 ${r?'':'<span class="oz46-screen-title oz47-inline-enrol" hidden>ENROL</span>'}
 ${n.authored?'':gn('',`<div class="oz46-row"><span data-oz-copy="mode">${ui067Html('mode')}</span>${Nf('mode',[['VIRTUAL',ui067('virtualMode'),'virtualMode'],['IRL',ui067('physicalMode'),'physicalMode']],t.mode)}</div>`)}
 ${gn('',`<div class="oz46-row"><input class="oz46-words" data-text="words" data-oz-placeholder-copy="whatInMind" placeholder="${ui067Html("whatInMind")}" value="${K(t.words)}"><button type="button" class="oz46-more" data-expand-words data-oz-aria-copy="openTextEditor" aria-label="${ui067Html("openTextEditor")}">⤢</button>${er('words','shareWords',t.share.words)}</div>`)}
 ${attrs?gn('',`<div class="oz46-row oz46-attributes"><div class="oz46-chips">${attrs}</div></div>`):''}
 ${gn('',expression('iam'))}${gn('',expression('want'))}${gn('',expression('emojis'))}
 ${!n.spot&&a?gn(ui067('myBadges'),`<div class="oz46-chips"><label class="oz-tile"><input type="checkbox" class="oz-tile-input" data-share-badge="${K(a.id)}" ${t.badge===a.id?'checked':''}>${K(a.outcome)}</label></div>`):''}

 ${g?gn('',`<div class="oz51-relevants-head"><span>${K(ozDisclosureText("myRelevants"))}</span>${vc(`data-relevants-enabled aria-label="${K(uiClosure("shareRelevants"))}"`,t.relevantsEnabled!==false)}</div><div class="oz46-wrap" data-oz51-relevants>${g}</div>`):''}
 ${oz102EditorWing(t.roles,e.id,n.spot?'spot-editor':'topic-editor',n.key??n.label??'')}
 ${!r?'</div><div class="oz061-enrol-action-slot"></div>':''}
 ${!r||n.spot?`<div class="${r?'oz054-spot-visibility':'oz053-sticky'}"><div class="oz053-visibility" dir="${Ih().startsWith("he")?"rtl":"ltr"}"><span data-oz-copy="053.visibility">${K(ui053("visibility"))}</span>${Nf('presentation',[['anonymous',ui053('anonymous'),'053.anonymous'],['persona',e.name]],t.presentation)}</div>${n.spot?'':enrolPinChoices(t)}${!n.spot&&c?`<button type="button" id="topic-disconnect" class="e-quiet" data-oz-copy="053.disconnect">${K(ui053('disconnect'))}</button>`:''}</div>`:''}
 </div>`;
}

function Od(t, e, n, s, i) {
  t.oninput = o => {
    const r = e(),
      a = o.target;
    r && a.dataset.text === "words" && (r.draft.words = a.value, s());
  }, t.onchange = o => {
    const r = e();
    if (!r) return;
    const a = r.draft,
      c = o.target,
      l = c.dataset.share,
      d = c.dataset.relevant,
      u = c.dataset.trait;
    if (u && Zs.includes(u) && c.dataset.traitValue) {
      const h = c.dataset.traitValue;
      a.traits ??= {};
      const m = a.traits[u] ?? [];
      a.traits[u] = c.checked ? [...new Set([...m, h])] : m.filter(g => g !== h), s(), u === "relationship" && pc(t, n);
    }
    if(c.hasAttribute('data-relevants-enabled')){
      // Enabling the section never selects topics. Explicit choices survive a
      // pause and rerender; ro() excludes them from publication while paused.
      a.relevantsEnabled=c.checked;
      for(const input of t.querySelectorAll('[data-relevant]')){
        input.checked=a.relevants.includes(input.dataset.relevant);
        input.disabled=!c.checked;
      }
      s();return;
    }
    if(d&&c.checked&&a.relevantsEnabled===false){
      a.relevantsEnabled=true;
      const master=t.querySelector('[data-relevants-enabled]');if(master)master.checked=true;
    }
    l && (a.share[l] = c.checked), d && (a.relevants = c.checked ? [...new Set([...a.relevants, d])] : a.relevants.filter(h => h !== d)), c.hasAttribute("data-share-badge") && (a.badge = c.checked ? c.dataset.shareBadge : void 0), (l || d || c.hasAttribute("data-share-badge")) && s();
  };const editorClick = o => {
    const r = e(),
      a = o.target.closest("button");
    if (!r || !a) return;
    const {
        draft: c,
        actor: l
      } = r,
      d = a.dataset.expression;
    if (d) {
      Ou(a, oz46ExprValues(c,l,d), h => {
        e()?.draft === c && (oz46SetExpression(c,l,d,h), s());
      });
      return;
    }

    if(a.hasAttribute('data-expand-words')){const dlg=oz46Dialog(a,ui067('whatInMind'),`<textarea class="e-textarea" aria-label="${K(ui067('whatInMind'))}">${K(c.words)}</textarea>`,()=>{});const input=dlg.querySelector('textarea');input.oninput=()=>{if(e()?.draft===c){c.words=input.value;const field=t.querySelector('[data-text=words]');if(field)field.value=c.words;s();}};return;}
    const u = a.dataset.value ?? "";
    switch (a.dataset.field) {
      case "presentation":
        c.presentation = u; c.personaName=l.name;
        break;
      case "mode":
        c.mode = u;
        break;
      case "emojis":
        if (c.emojis.length === 5 && !c.emojis.includes(u)) {
          i("Choose up to five emojis.");
          return;
        }
        c.emojis = c.emojis.includes(u) ? c.emojis.filter(h => h !== u) : [...c.emojis, u];
        break;
      case "roles":
        {
          const h = u;
          c.roles=oz46ToggleRole(c.roles,h);oz46Remember("roles",c.roles);
          break;
        }
      default:
        if (a.hasAttribute("data-advanced")) c.advanced = !c.advanced;else if (a.hasAttribute("data-clear")) c.roles = [];else if (a.hasAttribute("data-use-name")) c.personaName = l.name;else if (a.hasAttribute("data-use-identity")) c.gender = Si("gender", l.gender ?? ""), c.age = Si("age", l.age ?? ""), c.gender || (c.share.gender = !1), c.age || (c.share.age = !1);else return;
    }
    s(a.dataset.field === "presentation"), pc(t, n);
  };
  t.addEventListener('click',editorClick);
  if(['topic-editor','spot-configure-fields'].includes(t.id))document.addEventListener('click',event=>{if(Ye().screen===(t.id==='topic-editor'?'enrol':'spot-configure')&&!t.contains(event.target)&&event.target.closest?.('[data-oz097-owner="'+t.id+'"]'))editorClick(event);});
}

const Db = ["name", "gender", "age"],
  Bb = ["iam", "want", "emojis"];

function Df(t, e) {
  const n = t.disclosure.expression,
    s = e.disclosure.expression;
  return e.snapshot.peerBinding === !0 && t.snapshot.peerBinding !== !0 || e.disclosure.relevants.some(i => !t.disclosure.relevants.includes(i)) || !!s?.words && !t.snapshot.share.words || Db.some(i => s?.[i] !== void 0 && s[i] !== n?.[i]) || Bb.some(i => s?.[i]?.some(o => !n?.[i]?.includes(o))) || Zs.some(i => s?.traits?.[i]?.some(o => !n?.traits?.[i]?.includes(o)));
}

const Pe = t => document.getElementById(t),
  bt = t => Pe(t);

import {extraDisclosureText} from "./client-extra-copy.js";
function ozDisclosureText(key) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (extraDisclosureText[locale] || extraDisclosureText.en)[key];
}
function ozDisclosureField(field) {
  const labels = {"Shared persona name": ozDisclosureText("sharedPersonaName"),
    "I AM": ui067("iAm"), "WHAT I WANT": ui067("iWant"), "MY EMOJIS": ui067("myEmojis"),
    "My words": profileText("words"), "Gender": profileText("gender"), "Age group": profileText("age"),
    "MY BADGES": ui067("myBadges"), "Public Persona badges": profileText("personaBadges"),
    "Relationship type": profileText("relationship"), "Languages": profileText("languages"),
    "Occupation": profileText("occupation"), "Skills / capabilities": profileText("capabilities")};
  return Object.hasOwn(labels, field) ? labels[field] : field;
}
function Ub(t, e, n, s) {
  const i = () => t.owner;
  const text061 = key => {
    const words = {
      en:['HIDE','SEEN','EDIT','visitors','members currently seen','Spot details','Not shared'],
      he:['הסתרה','גלוי','עריכה','מבקרים','חברים שנראים כעת','פרטי ספוט','לא משותף'],
      ru:['СКРЫТЬ','ВИДЕН','ИЗМЕНИТЬ','посетители','видимые сейчас участники','Сведения о споте','Не публикуется'],
      hi:['छिपाएँ','दिखें','बदलें','आगंतुक','अभी दिख रहे सदस्य','स्पॉट का विवरण','साझा नहीं'],
      es:['OCULTAR','VISIBLE','EDITAR','visitantes','miembros visibles ahora','Detalles del Spot','No compartido'],
      pt:['OCULTAR','VISÍVEL','EDITAR','visitantes','membros visíveis agora','Detalhes do Spot','Não compartilhado'],
      ja:['非表示','表示','編集','訪問者','現在見えるメンバー','スポットの詳細','共有しない'],
      ko:['숨기기','보임','편집','방문자','현재 보이는 멤버','스팟 정보','공유 안 함'],
      zh:['隐藏','可见','编辑','访客','当前可见成员','地点详情','未分享'],
      de:["AUSBLENDEN","SICHTBAR","BEARBEITEN","Besucher","aktuell sichtbare Mitglieder","Spot-Details","Nicht geteilt"],fr:["MASQUER","VISIBLE","MODIFIER","visiteurs","membres actuellement visibles","Détails du Spot","Non partagé"],it:["NASCONDI","VISIBILE","MODIFICA","visitatori","membri attualmente visibili","Dettagli dello Spot","Non condiviso"],pl:["UKRYJ","WIDOCZNY","EDYTUJ","odwiedzający","obecnie widoczni członkowie","Szczegóły Spotu","Nieudostępnione"],uk:["ПРИХОВАТИ","ВИДИМО","РЕДАГУВАТИ","відвідувачі","зараз видимі учасники","Деталі Споту","Не поширено"],nl:["VERBERGEN","ZICHTBAAR","BEWERKEN","bezoekers","momenteel zichtbare leden","Spotdetails","Niet gedeeld"],el:["ΑΠΟΚΡΥΨΗ","ΟΡΑΤΟ","ΕΠΕΞΕΡΓΑΣΙΑ","επισκέπτες","μέλη που φαίνονται τώρα","Λεπτομέρειες Spot","Δεν κοινοποιείται"],cs:["SKRÝT","VIDITELNÉ","UPRAVIT","návštěvníci","právě viditelní členové","Podrobnosti Spotu","Nesdíleno"],sv:["DÖLJ","SYNLIG","REDIGERA","besökare","medlemmar som syns nu","Spotdetaljer","Delas inte"]
    };
    return (words[Ih().split('-')[0]]??words.en)[['hide','seen','edit','visitors','members','details','unshared'].indexOf(key)];
  };
  const person061='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4.5 21v-3a7.5 7.5 0 0 1 15 0v3z"/></svg>';
  function count061(node,value,label) {
    const shown=value===undefined?'—':String(value),html=person061+'<span class="oz061-count">'+shown+'</span>';
    if(node.dataset.draw!==html){node.innerHTML=html;node.dataset.draw=html;}
    node.setAttribute('aria-label',shown+' '+label);
  }
  function refreshSpotCounters061(rows) {
    if(document.hidden||Ye().screen!=='spot-detail'||!i())return;
    const owner=i().id,link=e.relation(N,owner),record=e.memory.get(N),available=!!record&&(e.viewable(record,owner)||!!link?.saved);
    const visitor=Pe('spot-visitors'),members=Pe('spot-members');
    visitor.hidden=!link?.author;
    if(link?.author){
      const value=e.visitorCount(N,owner);count061(visitor,value,text061('visitors'));
      visitor.title=uiClosure(value===undefined?'visitorWait':'visitorLive');
    }
    members.hidden=!available;
    if(available){count061(members,(rows??w(N,owner)).filter(row=>s.current(row)).length,text061('members'));members.title=text061('members');}
  }
  let o = [],
    r = {},
    a = "online",
    c = "radar",
    spotSort054 = "activity",
    l = 3,
    radarZoom = 1,
    h = "",
    m = 0,
    radarEntry = null, defaultPin088 = "";
  function supportedRange(scope) {
    return Math.max(3, ...scope.map(pin => pin.geohash.length));
  }
  function g() {
    const p = i()?.id ?? "";
    if (h === p) return;
    h = p;
    let y = {};
    try {
      y = JSON.parse(Fe.getItem("oz.spots.view." + p) ?? "{}");
    } catch {}
    a = ["my","member"].includes(y.mode) ? y.mode : "online", c = y.view === "list" ? "list" : "radar";
    radarZoom = Number.isFinite(y.zoom) ? Math.max(radarZoomMin, Math.min(radarZoomMax, y.zoom)) : 1;
    // Migrate the legacy view preferences without assigning them discovery authority.
    const scope = pins.enabled();
    const preferred = [y.defaultPin, y.livePin, y.browsePin, y.radarPin];
    defaultPin088 = preferred.find(id => scope.some(pin => pin.id === id)) ?? preferred.find(id => typeof id === "string" && id) ?? "";
    l = [3, 4, 5, 6].includes(y.range) ? y.range : 3;
    spotSort054 = ["activity","owner","abc"].includes(y.sort) ? y.sort : "activity";
  }
  function f(p = l, scope = pins.enabled()) {
    return Math.min([3,4,5,6].includes(p) ? p : l, supportedRange(scope));
  }
  function b(p = l) {
    return p === 6 ? 6 : 5;
  }
  function k() {
    Fe.setItem("oz.spots.view." + h, JSON.stringify({
      mode: a,
      view: c,
      sort: spotSort054,
      range: l, defaultPin: defaultPin088, radarPin: defaultPin088, browsePin: defaultPin088, livePin: defaultPin088,
      zoom: radarZoom
    }));
  }
  const w = (spot,owner)=>{
    const peers=new Map();
    for(const row of s.forOwner(owner)){
      if(row.event.kind!=="spot-enrol"||row.event.key!==spot||!s.retained(row)||!xr(row.event,owner))continue;
      const key=s.identity(owner,row.peerKey),old=peers.get(key);
      if(!old||Number(s.current(row))>Number(s.current(old))||s.current(row)===s.current(old)&&row.lastSeen>old.lastSeen)peers.set(key,row);
    }
    return [...peers.values()];
  };
  function memberCount(spot, owner) {
    if (!oz54OwnSpot(e, spot, owner)) return undefined;
    const rows = w(spot.id, owner);
    return rows.length ? rows.filter(row => s.current(row)).length : undefined;
  }

  const radarView = Pe('radar-view'), radarField = Pe('radar-field'), radarInput = Pe('radar-zoom');
  const radarMarkers = Pe('radar-markers'), radarList = Pe('radar-list'), radarRings = Pe('radar-rings');
  let radarState;
  radarInput.min = radarZoomMin;
  radarInput.max = radarZoomMax;
  radarInput.oninput = () => { radarZoom = radarInput.valueAsNumber; drawRadar(); };
  radarInput.onchange = k;
  new ResizeObserver(drawRadar).observe(radarField);

  function updateRadarMarkup(host, html) {
    if (host.dataset.draw === html) return;
    const focus = host.contains(document.activeElement) ? document.activeElement : null;
    const id = focus?.dataset.spot ?? focus?.dataset.spotEdit;
    const attribute = focus?.dataset.spotEdit ? 'data-spot-edit' : 'data-spot';
    host.innerHTML = html;
    host.dataset.draw = html;
    if (id) host.querySelector(`[${attribute}="${CSS.escape(id)}"]`)?.focus({preventScroll: true});
  }

  function drawRadar() {
    const diameter = radarField.clientWidth;
    if (radarView.hidden || !radarState || !diameter) return;
    const {spots, scope, ceiling, owner} = radarState;
    const locale = Ih(), {radar: copy} = clientExperienceText(locale);
    const numbers = new Intl.NumberFormat(locale, {maximumFractionDigits: 2});
    const contacts = spots.map(spot => ({spot, id: spot.id, ...e.info(spot)}));
    const markerSize = radarMarkerSize(diameter, contacts.length);
    radarField.style.setProperty('--radar-marker-size', markerSize + 'px');
    radarField.classList.toggle('oz-radar-dense', markerSize === 24);
    const rings = radarLayout(contacts, scope.map(pin => pin.geohash), {diameter, zoom: radarZoom, ceiling});
    const markers = [], rows = [], positions = [];
    for (const [ringIndex, ring] of rings.entries()) {
      const proximity = ring.precision ? `${copy[4]} · ${numbers.format(ring.precision)}` : copy[5];
      for (const contact of ring.contacts) {
        const {id, title, x, y, spot, index} = contact;
        const number = numbers.format(index);
        const own = oz54OwnSpot(e, spot, owner);
        const label = `${number} · ${title} · ${proximity}`;
        const classes = [own && 'oz-radar-owned', !ring.precision && 'oz-radar-unknown'].filter(Boolean).join(' ');
        markers.push(`<button type="button" class="oz-radar-mark ${classes}" data-spot="${K(id)}" data-radar-ring="${ringIndex + 1}" data-precision="${ring.precision}" aria-label="${K(label)}" title="${K(label)}">${K(number)}</button>`);
        rows.push(renderSpotRow(e, spot, owner, memberCount(spot, owner), {index: number, proximity}));
        positions.push([x, y]);
      }
    }
    radarField.setAttribute('aria-label', copy[0]);
    const center = Pe('radar-center');
    center.setAttribute('aria-label', scope.length ? pinViewText(locale).all : pinViewText(locale).none);
    center.classList.toggle('oz-radar-centered', !!scope.length);
    updateRadarMarkup(radarRings, rings.map(ring =>
      `<span class="oz-radar-ring" data-precision="${ring.precision}" style="--ring-diameter:${(ring.radius * 2).toFixed(2)}px"></span>`).join(''));
    updateRadarMarkup(radarMarkers, markers.join(''));
    updateRadarMarkup(radarList, rows.join(''));
    positions.forEach(([x, y], index) => {
      const marker = radarMarkers.children[index];
      marker.style.setProperty('--radar-x', x.toFixed(2) + 'px');
      marker.style.setProperty('--radar-y', y.toFixed(2) + 'px');
    });
    const zoomLabel = numbers.format(radarZoom) + '×';
    if (document.activeElement !== radarInput || radarInput.valueAsNumber !== radarZoom) radarInput.value = radarZoom;
    radarInput.setAttribute('aria-valuetext', zoomLabel);
    Pe('radar-zoom-value').textContent = zoomLabel;
    Pe('radar-zoom-label').textContent = copy[1];
    Pe('radar-empty').hidden = !!positions.length;
    Pe('radar-empty').textContent = scope.length ? copy[2] : pinViewText(locale).none;
  }

  const pulse = Pe('network-pulse');
  let pulseView;
  function drawNetworkPulse() {
    if (!pulseView || document.hidden || Ye().screen !== 'live') return;
    const {owner, visibleSpots, ownedSpots, allPins} = pulseView;
    const now = Date.now(), ready = navigator.onLine && wt.status().some(server => Bi(server.state));
    const presence = Ft.networkPresence(owner, now);
    const spots = e.onlineSpots(undefined, owner, now, allPins);
    const areas = presence.areas;
    for (const spot of spots) {
      const cell = e.info(spot).cell;
      if (Y0(cell)) areas.add(cell);
      for (const [route, seen] of Object.entries(spot.routes)) {
        const area = route.split('/')[3];
        if (seen > now - Es && Y0(area) && Ee.permitsSpotPath(route) && allPins.some(pin => pin.geohash.startsWith(area))) areas.add(area);
      }
    }
    const visitors = ownedSpots.map(spot => e.visitorCount(spot.id, owner)).filter(Number.isFinite);
    const values = [visitors.length ? visitors.reduce((sum, count) => sum + count, 0) : undefined,
      ready ? presence.peers : undefined, ready ? presence.online : undefined, visibleSpots,
      knownActiveTopics(owner, spots).length, areas.size];
    const locale = Ih(), {pulse: labels, pulseDetails} = clientExperienceText(locale);
    const numbers = new Intl.NumberFormat(locale);
    pulse.setAttribute('aria-label', labels[0]);
    const html = values.map((value, index) => `<div title="${K(pulseDetails[index])}"><dt dir="auto">${K(labels[index + 1])}</dt><dd dir="auto">${value === undefined ? '—' : K(numbers.format(value))}</dd></div>`).join('');
    if (pulse.dataset.draw !== html) { pulse.innerHTML = html; pulse.dataset.draw = html; }
  }
  window.addEventListener('oz:peers-presence', drawNetworkPulse);
  const identities054=new Map();
  const list054=new SpotLists054({heat:new TopicHeat(),owner:()=>i()?.id,locale:Ih,resolve:(owner,token)=>{
    const peer=identities054.get(token)??token;
    return mt.isBlocked(owner,peer)?null:peer;
  }});
  let paintSlot054=-1,paintOwner054='';
  function paint054(force=false,forceOrder=false){
    const owner=i()?.id,slot=Math.floor(Date.now()/10000);
    if(!owner||document.hidden||!force&&slot===paintSlot054&&owner===paintOwner054)return;
    if(![...document.querySelectorAll('[data-oz54-spot-heat]')].some(node=>!node.closest('[hidden]')))return;
    paintSlot054=slot;paintOwner054=owner;
    identities054.clear();
    for(const row of s.forOwner(owner)){
      if(row.recoveryOnly||!row.event?.token)continue;
      identities054.set(row.event.token,s.identity(owner,row.peerKey));
    }
    list054.sort=spotSort054;list054.paint(force,forceOrder);
  }
  Ee.addEventListener('peer-observation',({detail})=>{
    const event=detail?.event;
    if(detail?.historical||!event||event.action!=='upsert'||event.kind!=='spot-enrol')return;
    for(const {owner} of detail.owners??[])list054.record(owner,event.key,event.token,event.at);
  });
  setInterval(()=>{paint054();refreshSpotCounters061();},1000);
  document.addEventListener('visibilitychange',()=>paint054(true));
  document.addEventListener('pointerout',event=>{
    const host=event.target.closest?.('[data-oz54-list]');
    if(host&&!host.contains(event.relatedTarget))list054.order(host);
  });
  document.addEventListener('focusout',event=>{
    const host=event.target.closest?.('[data-oz54-list]');
    if(host&&!host.contains(event.relatedTarget))queueMicrotask(()=>list054.order(host));
  });
  Pe('oz54-list-controls').onclick=event=>{
    const sort=event.target.closest('[data-spot-sort]')?.dataset.spotSort;
    if(!['activity','owner','abc'].includes(sort))return;
    spotSort054=sort;k();x();paint054(true,true);
  };
  function I() {
    const p = bt("spot-topic-id").value,
      y = o.some(_ => _.id === p),
      C = Pe("spot-add-topic");
    C.disabled = !p || y, C.textContent = y ? uiClosure("topicAdded") : uiShell("addSelectedTopic");
  }
  Pe("spot-topic-id").addEventListener("change", I);
  function $() {
    I();
    Pe("spot-tags").innerHTML = o.map(p => `<button type="button" data-remove-tag="${K(p.id)}" aria-label="${K(ui053("remove"))} ${K(p.label)}">${K(p.label)} ×</button>`).join("");
  }
  Pe("spot-tags").onclick = p => {
    const y = p.target.closest("[data-remove-tag]")?.dataset.removeTag;
    y && (o = o.filter(C => C.id !== y), $(), me());
  };
  Pe("spot-add-topic").onclick = () => {
    const p = Pe("spot-topic-id").selectedOptions[0];
    p && !o.some(y => y.id === p.value) && (o.push({id:p.value,label:p.text}), $(), me());
  };
  let v = "",
    P,
    L,
    N = Fe.getItem("oz.spot.detail") ?? "",
    A = 0,
    Z = 0,
    M,
    J,
    E,
    T = Fe.getItem("oz.spot.browse") === "spots" ? "spots" : "live";
  function O(p) {
    T = p, Fe.setItem("oz.spot.browse", p);
  }
  O(T);
  const R = Pe("spot-draft-form"),
    D = Pe("spot-enrol-fields"),
    ne = () => P && L && P === i() && Ye().screen === "spot-draft" ? {
      actor: P,
      draft: L
    } : void 0;
  function F() {
    Pe("spot-draft").querySelector(".v9-overline").textContent = v ? uiShell("spotSettings") : uiShell("createSpot");
    Pe("spot-draft").querySelector("h2").textContent = v ? e.records.get(v)?.title ?? ui067("spot") : ui067("newSpot");
    Pe("spot-draft-actions").hidden = !!v;
    Pe("spot-edit-pending").hidden = !v || !e.pendingEdit?.(v,P?.id);
    Pe("spot-draft-enrol").hidden = false;
    D.innerHTML = L && P ? $d(L, P, {
      spot: !0,
      authored: true,
      label: bt("spot-draft-title").value
    }, t.interests, !1, "", !0) : "";
  }
  Od(D, ne, F, me, p => {
    Pe("spot-result").textContent = p;
  });
  function X(p, y = !1, C = !1) {
    const _ = new Map(t.interests.map(j => [fn(j), j.label]));
    return [[ozDisclosureText("presentation"), p.expression?.name ?? ozDisclosureText("anonymous")], ...(y ? [[ozDisclosureText("peerIdentity"), ozDisclosureText(C ? "recognizable" : "contextScoped")], [ozDisclosureText("privatelyAddressable"), ozDisclosureText("introExplanation")]] : []), [ozDisclosureText("participationMode"), p.mode === "VIRTUAL" ? ui067("virtualMode") : p.mode === "IRL" ? ui067("physicalMode") : p.mode], [ozDisclosureText("roles"), p.roles.map(localizedRole).join(" · ") || ozDisclosureText("none")], [ozDisclosureText("myRelevants"), p.relevants.map(j => _.get(j) ?? j).join(" · ") || ozDisclosureText("none")], ...Fs(p.expression).filter(([j]) => y || j !== "Public Persona badges").map(([field, value]) => [ozDisclosureField(field), value])];
  }
  const ie = ["spot-draft-title", "spot-description", "spot-mode", "spot-scope", "spot-topic-search", "spot-topic-id"],
    ce = Pe("spot-configure-fields");
  function te() {
    const p = Ye();
    return p.screen === "spot-configure" && E?.id === p.id && E.owner === i() ? E : void 0;
  }
  function ae() {
    const p=Ye(),owner=i()?.id;
    if(p.screen!=="spot-configure"||!p.id||!owner)return;
    const link=e.relation(p.id,owner);
    return link?.saved&&!link.deleted&&!link.imported&&link.grant&&["participant","observer"].includes(link.state)?e.local(p.id,owner):undefined;
  }
  function fe() {
    const p=te(),y=ae();
    ce.innerHTML=p&&y?$d(p.draft,p.owner,{spot:true,key:y.id,label:y.title},t.interests,true,"",true):"";
  }
  function we() {
    const p=te();if(!p)return;
    const state=e.edits054?.status(p.id,p.owner.id),pending=!!e.pendingEdit?.(p.id,p.owner.id);
    Pe("spot-configure-pending").hidden=!pending;
    Pe("spot-configure-status").textContent=p.error??state?.error??(pending?(uiClosure(wt.status().some(server=>Bi(server.state))?"changesPending":"changesOffline")):"");
  }
  Od(ce,()=>{const p=te();return p?{actor:p.owner,draft:p.draft}:undefined;},fe,()=>{
    const p=te(),y=ae();if(!p||!y)return;
    const snapshot=bc(p.draft,p.owner),creator={snapshot,disclosure:ro(snapshot,snapshot.personaName??p.owner.name)};
    if(!Mn(creator.disclosure,true)){p.error=ui067("checkSelectedFields");we();return;}
    p.error=undefined;e.edit(p.id,p.owner.id,{creator});we();
  },ct);
  function G() {
    const p=Ye();
    if(p.screen!=="spot-configure"||!p.id||!e.ready||!i())return;
    const y=ae();
    if(!y?.creator){location.replace(Ds(p.id));return;}
    if(!te()){
      E={id:y.id,owner:i(),draft:On(e.localEdit?.(y.id,i().id)?.creator?.snapshot??y.creator.snapshot)};
      Pe("spot-configure").querySelector("h2").textContent=y.title;
      Pe("spot-configure-title").textContent="";
      fe();
    }
    we();
  }
  let spotPinId = "", spotPinWorkspace = "";
  const currentLink = () => v && P ? e.relation(v, P.id) : undefined;
  const fixedCell = () => v ? e.descriptor(v)?.cell : "";
  function draftPin() {
    return spotPinWorkspace === pins.workspaceId && pins.resolve(spotPinId);
  }
  function renderSpotPins() {
    const field = Pe("spot-pin-options");
    const cell = fixedCell(), link = currentLink(), localScope = spotPinWorkspace === pins.workspaceId;
    const choices = pins.list().map(pin => {
      const selected = localScope && pin.id === spotPinId;
      const usable = !!pins.resolve(pin.id) && (!cell || !!spotPinForReview({cell, pinId: pin.id, pinWorkspace: pins.workspaceId}, link, cell));
      return {id: pin.id, name: pin.name, selected, usable};
    });
    if (spotPinId && !choices.some(choice => choice.selected)) choices.push({id: "", name: spotPinText("missing"), selected: true, usable: false});
    field.closest("fieldset").dir = Pe("spot-area").dir = Ih() === "he" ? "rtl" : "ltr";
    Pe("spot-pin-label").textContent = spotPinText("label");
    const signature = JSON.stringify([choices, spotPinText("disabled")]);
    if (field.dataset.draw === signature) return;
    field.dataset.draw = signature;
    field.innerHTML = choices.map(choice => `<label title="${K(choice.usable ? choice.name : spotPinText("disabled"))}"><input type="radio" name="spot-placement-pin" value="${K(choice.id)}" ${choice.selected ? "checked" : ""} ${choice.usable ? "" : "disabled"}><bdi>${K(choice.name)}</bdi></label>`).join("");
  }
  Pe("spot-pin-options").addEventListener("change", event => {
    const choice = event.target;
    if (choice.name !== "spot-placement-pin" || !pins.resolve(choice.value)) return;
    spotPinId = choice.value; spotPinWorkspace = pins.workspaceId;
    me(); x();
  });
  function pe() {
    if (!P || P !== i()) return;
    const p = Object.fromEntries(ie.map(y => [y, bt(y).value]));
    return JSON.stringify({
      values: p,
      editing: v,
      pinId: spotPinId, pinWorkspace: spotPinWorkspace,
      enrol: L,
      tags: o,
      spotExpression: r,
      fine: bt("spot-fine").checked
    });
  }
  function me() {
    const p = pe();
    if (!(!p || !P)) try {
      Fe.setItem("oz.spot.draft." + P.id, p), Te("spotComposer", "oz.spot.draft." + P.id, p, "json");
      if(v&&Ye().screen==="spot-draft")queueAuthoredEdit054();
    } catch {
      Pe("spot-result").textContent = ui067("spotDraftSaveFailed");
    }
  }
  function ee() {
    const p = i();
    if (!(!["spot-draft", "spot-review"].includes(Ye().screen) || !p)) try {
      const y = JSON.parse(Fe.getItem("oz.spot.draft." + p.id) || "null");
      if (!y?.values) throw Error();
      P = p, v = y.editing || "";
      spotPinId = typeof y.pinId === "string" ? y.pinId : (currentLink()?.pinId ?? "home");
      spotPinWorkspace = typeof y.pinWorkspace === "string" ? y.pinWorkspace : (currentLink()?.pinWorkspace ?? pins.workspaceId);
      o = y.tags ?? [], r = y.spotExpression ?? {}, m++, $(), L = y.enrol ? On(y.enrol) : {...oo(p, t.interests),relevantsEnabled:true};
      const pending=v&&e.localEdit?.(v,p.id);
      if(pending?.creator)L=On(pending.creator.snapshot);
      for (const C of ie) C !== "spot-topic-id" && typeof y.values[C] == "string" && (bt(C).value = y.values[C]);
      bt("spot-fine").checked = y.fine === !0, F(), Pe("spot-topic-choice").hidden = !1, Pe("spot-draft-owner").textContent = p.name, Pe("spot-result").textContent = "", No("spot-draft", p.id), Pe("spot-topic-choice").hidden || ge(y.values["spot-topic-id"]);
    } catch {
      location.replace("#" + T);
    }
  }
  const ue = p => {
    D.contains(p.target) || me();
  };
  R.addEventListener("input",ue);R.addEventListener("change",ue);
  Pe("spot-cancel").onclick=()=>{
    if(J)return;
    const owner=P?.id,id=v;
    if(owner&&!id){
      Fe.removeItem("oz.spot.draft."+owner);
      Fe.removeItem("oz.spot.private."+owner);
      try{const key="oz.portability.session."+owner,session=JSON.parse(Fe.getItem(key)??"null");if(session){delete session.spotComposer;Fe.setItem(key,JSON.stringify(session));}}catch{}
    }
    P=undefined;L=undefined;v="";M=undefined;R.reset();
    location.hash=id?Ds(id):"#"+T;
  };
  Pe("spot-resume").hidden=true;
  Pe("anything-text").oninput=()=>{
    i()&&(Fe.setItem("oz.live.composer."+i().id,bt("anything-text").value),Te("liveComposer","oz.live.composer."+i().id,bt("anything-text").value,"text"));
  };
  function Te(p, y, C, _) {
    const j = i()?.id;
    if (!j) return;
    const de = "oz.portability.session." + j;
    try {
      const Se = JSON.parse(Fe.getItem(de) ?? "null");
      if (!Se) return;
      Se[p] = {
        key: y,
        encoding: _,
        value: _ === "json" ? JSON.parse(C) : C
      }, Fe.setItem(de, JSON.stringify(Se));
    } catch {}
  }
  t.addEventListener("change", () => {
    ne() && F(), te() && fe();
  }), t.addEventListener("profile", () => {
    te() && !E?.review && fe(), ne() && (Pe("spot-draft-owner").textContent = P.name, F());
  }), t.addEventListener("owner", () => {
    E?.review?.close();
    try {
      const p = JSON.parse(Fe.getItem("oz.portability.session." + i()?.id) ?? "{}");
      for (const y of ["spotComposer", "liveComposer"]) {
        const C = p[y];
        C && Fe.getItem(C.key) === null && Fe.setItem(C.key, C.encoding === "json" ? JSON.stringify(C.value) : C.value);
      }
    } catch {}
    M = void 0, Z++, Ye().screen === "spot-review" && location.replace("#personas"), P = void 0, L = void 0, R.reset(), F(), bt("anything-text").value = Fe.getItem("oz.live.composer." + i()?.id) ?? "ANYTHING", bt("around-you").checked = Fe.getItem("oz.live.around." + i()?.id) === "true", ee(), x();
  });
  const B = () => {
      const pin = draftPin(), cell = fixedCell();
      if (!pin) return "";
      if (cell) return spotPinForReview({cell, pinId: pin.id, pinWorkspace: spotPinWorkspace}, currentLink(), cell) ? cell : "";
      return pin.geohash.slice(0, bt("spot-fine").checked ? 6 : 5);
    },
    W = (p, y) => JSON.stringify(["oz.spot.return", p, y]);
  function V(p, y) {
    const C = history.state?.ozSpotBack;
    if (C?.owner === p && C.id === y) return C;
    try {
      return JSON.parse(Fe.getItem(W(p, y)) ?? "null") ?? void 0;
    } catch {
      return;
    }
  }
  const se = p => {
    const y = i()?.id;
    if (!y) return;
    const C = Ye().screen,
      _ = ["live", "spots", "topic", "single-peer"].includes(C) ? location.hash || "#live" : "#" + T;
    (C === "live" || C === "spots") && O(C);
    const j = ["spot-review", "spot-draft", "spot-configure"].includes(C),
      de = j && V(y, p) || {
        hash: _,
        owner: y,
        top: j ? 0 : bs(),
        peerSource: history.state?.ozPeerSource
      };
    Fe.setItem(W(y, p), JSON.stringify(de)), N = p, Fe.setItem("oz.spot.detail", p), A = de.top, history.replaceState({
      ...history.state,
      ozSpotRestore: de
    }, ""), location.hash = Ds(p), history.replaceState({
      ...history.state,
      ozSpotBack: {
        ...de,
        id: p
      }
    }, ""), x();
  };
  function ke() {
    const p = i()?.id,
      y = p ? V(p, N) : void 0;
    y && y.owner === i()?.id ? (location.hash = y.hash, history.replaceState({
      ...history.state,
      ozSpotRestore: y,
      ozPeerSource: y.peerSource
    }, "")) : location.hash = "#" + T;
  }
  document.addEventListener("click", p => {
    const edit=p.target.closest("[data-spot-edit]");
    if(edit){
      const spot=e.memory.get(edit.dataset.spotEdit);
      if(spot&&oz54OwnSpot(e,spot,i()?.id)){p.preventDefault();se(spot.id);Ke();}
      return;
    }
    const y = p.target.closest("[data-spot]");
    y?.dataset.spot && se(y.dataset.spot);
  });
  async function ge(p) {
    const y = ++Z,
      C = bt("spot-topic-search").value.trim(),
      _ = Pe("spot-topic-id");
    if (_.replaceChildren(), I(), !!C) try {
      const j = await nn();
      if (y !== Z || location.hash !== "#spot-draft" || P?.id !== i()?.id) return;
      for (const de of j.search(C).filter(Se => Se.concept && du(Se.concept))) _.add(new Option(de.title, de.concept.conceptId));
      p && (_.value = p), I();
    } catch {
      y === Z && Ye().screen === "spot-draft" && P?.id === i()?.id && (Pe("spot-result").textContent = ui067("installNavigator"));
    }
  }
  bt("spot-topic-search").oninput = () => void ge(), Pe("spot-scope").onchange = () => {
    Pe("spot-topic-choice").hidden = !1;
  }, bt("spot-fine").onchange = x;
  function qe(p, y) {
    const C = i();
    g();
    C && (O(y), v = "", spotPinId = selectValidPinId(pins.enabled(), [defaultPin088]), spotPinWorkspace = pins.workspaceId, o = [], r = {}, m++, $(), Pe("spot-draft-form").reset(), Pe("spot-topic-choice").hidden = !1, P = C, L = {...oo(C, t.interests),relevantsEnabled:true}, bt("spot-draft-title").value = p, F(), bt("spot-fine").checked = !1, Pe("spot-draft-owner").textContent = C.name, Pe("spot-result").textContent = "", me(), location.hash = "spot-draft", No("spot-draft", P?.id), x());
  }
  Pe("anything-form").onsubmit = p => {
    p.preventDefault();
    const y = bt("anything-text").value.trim();
    y && (Be.close(), qe(y, Ve()));
  };
  const Be = Pe("quick-spot"),
    Ve = () => Ye().screen === "spots" ? "spots" : "live";
  Pe("spot-create").onclick = () => {
    Be.showModal(), bt("anything-text").select();
  }, Be.querySelector("[data-close]").onclick = () => Be.close(), Pe("blank-spot").onclick = () => {
    Be.close(), qe("", Ve());
  }, Pe("live-tabs").addEventListener("click", p => {
    const y = p.target.closest("[data-spot-mode]");
    if(y){const view=y.dataset.spotMode;a=view==="radar"?"online":view;c=view==="radar"?"radar":"list";k();location.hash="#spots/"+view;x();}
  }), Pe("spot-draft-form").onsubmit = async p => {
    p.preventDefault();
    if(J)return;
    if(v){queueAuthoredEdit054();return;}
    const intent=buildSpotIntent054();if(!intent)return;
    M=intent;J=intent;
    const submit=Pe("spot-create-submit"),cancel=Pe("spot-cancel");
    submit.disabled=true;cancel.disabled=true;R.inert=true;submit.textContent=ui067("creating");
    const valid=()=>M===intent&&i()?.id===intent.persona&&Ye().screen==="spot-draft"&&JSON.stringify(buildSpotIntent054(false)?.publication)===JSON.stringify(intent.publication);
    try{
      const id=await e.create(intent.publication,valid);
      globalThis.OZGTM?.track("spot_created",{action:"create"});
      if(valid()){
        Fe.removeItem("oz.spot.draft."+intent.persona);
        Fe.removeItem("oz.spot.private."+intent.persona);
        se(id);
      }
    }catch(error){if(M===intent)Pe("spot-result").textContent=error.message;}
    finally{
      if(J===intent)J=undefined;
      R.inert=false;submit.disabled=false;cancel.disabled=false;submit.textContent=clientExperienceText(Ih()).live[4];
    }
  };
  function buildSpotIntent054(report=true){
    const fail=message=>{if(report)Pe("spot-result").textContent=message;return undefined;};
    const title=bt("spot-draft-title").value.trim(),description=bt("spot-description").value.trim(),cell=B();
    if(!P||!L||P!==i())return fail(ui067("useActingPersona"));
    if(!cell)return fail(v?spotPinText("signed"):spotPinText("choose"));
    if(!title||new TextEncoder().encode(title).length>160||new TextEncoder().encode(description).length>512||/[\p{Cc}\p{Bidi_Control}]/u.test(title+description))return fail(ui067("checkSpotTitle"));
    if(bt("spot-scope").value==="TOPIC")return fail(ui067("spotScopePublic"));
    L.mode=bt("spot-mode").value==="IRL"?"IRL":"VIRTUAL";
    const snapshot=bc(L,P),creator={snapshot,disclosure:ro(snapshot,snapshot.personaName??P.name)},fields=Jn(creator.disclosure,P.id);
    if(!Mn(fields,true))return fail(ui067("checkSelectedFields"));
    const expression=Object.fromEntries(["iam","want","emojis"].filter(field=>creator.disclosure.expression?.[field]?.length).map(field=>[field,[...creator.disclosure.expression[field]]]));
    if(report)Pe("spot-result").textContent="";
    return {persona:P.id,editing:v,revision:e.descriptor(v)?.revision??0,fields,publication:{
      persona:P.id,mode:snapshot.mode,pinId:spotPinId,pinWorkspace:spotPinWorkspace,cell,
      title,description,topics:structuredClone(o),expression:Object.keys(expression).length?expression:undefined,creator
    }};
  }
  function queueAuthoredEdit054(){
    if(!v||J||P!==i())return;
    const intent=buildSpotIntent054();if(!intent)return;
    e.edit(v,P.id,{creator:intent.publication.creator,publication:intent.publication});
    Pe("spot-edit-pending").hidden=!e.pendingEdit(v,P.id);
  }
  function ot(){if(P?.id===i()?.id)location.hash="spot-draft";}
  function ze(){if(Ye().screen==="spot-review")location.replace(P?.id===i()?.id?"#spot-draft":"#"+T);}
  function Ke(p=false){
    const owner=i(),record=e.records.get(N),link=owner&&e.relation(N,owner.id);
    if(!record||!owner||record.persona!==owner.id||!record.requiresAuthorization&&!link?.author)return;
    P=owner;v=record.requiresAuthorization?"":N;
    const pending=v&&e.localEdit?.(v,owner.id),publication=pending?.publication,descriptor=publication??e.descriptor(N);
    o=structuredClone(descriptor?.topics??[]);r=structuredClone(descriptor?.expression??{});
    spotPinId=publication?.pinId??link?.pinId??"";spotPinWorkspace=publication?.pinWorkspace??link?.pinWorkspace??"";
    L=On(pending?.creator?.snapshot??record.creator?.snapshot??{...oo(owner,t.interests),relevantsEnabled:true});
    if(!pending)for(const field of ["iam","want","emojis"])if(r[field]?.length){L[field]=[...r[field]];L.share[field]=true;L.oz46Overrides??={};L.oz46Overrides[field]=true;}
    bt("spot-draft-title").value=publication?.title??record.title;
    bt("spot-mode").value=publication?.mode??record.mode;
    bt("spot-scope").value="PUBLIC";
    bt("spot-description").value=publication?.description??record.description;
    bt("spot-fine").checked=record.cell.length===6;
    Pe("spot-topic-choice").hidden=false;Pe("spot-draft-owner").textContent=owner.name;Pe("spot-result").textContent="";
    m++;$();F();me();location.hash="spot-draft";No("spot-draft",owner.id);x();
    if(p)requestAnimationFrame(()=>Pe("spot-draft-enrol-title").focus());
  }
  Pe("spot-update").onclick = () => Ke(), Pe("spot-configure-action").onclick = () => {
    const actor=i(),link=actor&&e.relation(N,actor.id);
    if(Ye().screen!=='spot-detail'||!link?.grant||!link.saved||link.deleted||!['participant','observer'].includes(link.state))return;
    location.hash=Bg(N);requestAnimationFrame(()=>Pe('spot-configure').querySelector('h2')?.focus());
  }, Pe("spot-withdraw").onclick = () => {const owner=i();if(!owner||Pe("spot-withdraw").disabled||Pe("spot-withdraw").hidden)return;oz101NetworkFeedback();void e.withdraw(N, owner.id).then(()=>x()).catch(p => ct(p.message));}, Pe("spot-retry").onclick = () => e.retry(N);
  function U() {
    const p = e.memory.get(N);
    !p || !i() || Ye().screen !== "spot-detail" || n({
      id: N,
      title: e.info(p).title
    });
  }
  function renderSpotBar054(owner,link) {
    const host=Pe('spot-expression-gamebar'),creator=e.localEdit(N,owner.id)?.creator??link?.grant;
    const snapshot=oz55SpotSnapshot(creator,owner,link);
    const editable=!!creator?.snapshot&&!!link?.saved&&['participant','observer'].includes(link.state);
    // The established resolver owns inheritance, including legacy follows and
    // empty overrides. This partition only presents each resolved group's origin.
    const fields=['iam','want','emojis'],personal=fields.filter(field=>snapshot.oz46Overrides[field]===false),overrides=fields.filter(field=>!personal.includes(field));
    const values=field=>oz46ExprValues(snapshot,owner,field);
    const chips=group=>oz55BarChips(values,'data-spot-expression',editable,group);
    const html=(personal.length?'<div class="oz061-persona-expressions" data-expression-origin="persona">'+chips(personal)+'</div>':'')+(overrides.length?'<div class="oz061-spot-expressions" data-expression-origin="spot"><span class="oz061-spot-label">SPOT</span>'+chips(overrides)+'</div>':'');
    if(host.dataset.draw!==html){host.dataset.draw=html;host.innerHTML=html;}
    for(const button of host.querySelectorAll('[data-spot-expression]')){
      const field=button.dataset.spotExpression,shared=!!snapshot.share[field];
      button.classList.toggle('oz061-unshared',!shared);button.dataset.shared=String(shared);
      button.dataset.expressionTitle??=button.title;
      const label=button.dataset.expressionTitle+(shared?'':' · '+text061('unshared'));
      button.setAttribute('aria-label',label);button.title=label;
    }
    host.onclick=event=>{
      const button=event.target.closest('[data-spot-expression]'),field=button?.dataset.spotExpression,id=N;
      const current=e.relation(id,owner.id),source=e.localEdit(id,owner.id)?.creator??current?.grant;
      if(!field||!source||i()?.id!==owner.id||button.disabled||!['participant','observer'].includes(current?.state))return;
      const draft=oz55SpotSnapshot(source,owner,current),opts=zn(field),limit=field==='emojis'?5:3;let values=oz46ExprValues(draft,owner,field).slice();
      const render=()=>pn(opts.map(item=>Ai(item,values.includes(item.id),{value:item.id},field==='emojis',values.length>=limit&&!values.includes(item.id))).join(''),field==='emojis');
      const dialog061=oz46Dialog(button,gamebarExpressionLabel(field),render(),(node,dialog)=>{
        const value=node.dataset.value;if(!value||i()?.id!==owner.id||N!==id||Ye().screen!=='spot-detail')return;
        const link=e.relation(id,owner.id);if(!link?.grant||!['participant','observer'].includes(link.state)){dialog.close();return;}
        if(values.includes(value))values=values.filter(item=>item!==value);else if(values.length<limit)values.push(value);else return;
        const latest=e.localEdit(id,owner.id)?.creator??link.grant, revised=oz55SpotSnapshot(latest,i(),link);
        oz46SetExpression(revised,i(),field,values);const next=bc(revised,i()),creator={snapshot:next,disclosure:ro(next,next.personaName??i().name)};
        if(!Mn(creator.disclosure,true))return;e.edit(id,owner.id,{creator});renderSpotBar054(owner,link);
        for(const tile of dialog.querySelectorAll('[data-value]')){tile.setAttribute('aria-pressed',String(values.includes(tile.dataset.value)));tile.disabled=values.length>=limit&&!values.includes(tile.dataset.value);}
      });
      dialog061.classList.add('oz061-spot-expression-dialog');
    };
  }
  let spotSendBusy084=false;
  const spotCurrent084=(owner,id)=>i()?.id===owner&&N===id&&Ye().screen==='spot-detail'&&Ye().id===id;
  function spotRecipient084(owner,row){
    const address=mt.contactAddress(owner,row.peerKey);
    return address&&{...address,owner,spot:true};
  }
  async function sendSpot084(owner,id,address,stillEligible=()=>true){
    if(spotSendBusy084||!spotCurrent084(owner,id))return false;
    spotSendBusy084=true;
    try{
      if(e.pendingEdit(id,owner)){await e.edits054.flush(e.edits054.key(id,owner));await e.edits054.settle(id,owner);}
      if(!spotCurrent084(owner,id)||!stillEligible())throw Error(ui067('conversationUnavailable'));
      const current=e.descriptor(id);
      if(!current||!await _0(current))throw Error(ui067('spotUnavailable'));
      const conversation=mt.conversation(owner,address.id);
      if(!spotCurrent084(owner,id)||!stillEligible()||!conversation?.canSend||conversation.requestId!==address.requestId)throw Error(ui067('conversationUnavailable'));
      await mt.chat(owner,conversation.id,'message',{text:current.title,spot:{descriptor:structuredClone(current)}},conversation.requestId);
      return true;
    }catch(error){ct(Fn(error));return false;}
    finally{spotSendBusy084=false;}
  }
  Pe('spot-people').addEventListener('click',async event=>{
    const button=event.target.closest('button[data-spot-send]');
    if(!button)return;
    event.preventDefault();event.stopPropagation();
    const owner=i()?.id,id=N,card=button.closest('[data-peer-context]');
    if(!owner||button.dataset.owner!==owner||!card||button.disabled)return;
    const address={id:button.dataset.spotSend,requestId:button.dataset.requestId};
    const eligible=()=>w(id,owner).some(row=>row.context===card.dataset.peerContext&&canonical053(owner,row.peerKey)===canonical053(owner,card.dataset.peerKey)&&(()=>{const fresh=spotRecipient084(owner,row);return fresh?.id===address.id&&fresh.requestId===address.requestId;})());
    button.disabled=true;
    try{if(await sendSpot084(owner,id,address,eligible)&&spotCurrent084(owner,id))Gr(owner,address.id);}
    finally{button.disabled=false;}
  });
  Pe('spot-share').onclick=async()=>{
    const owner=i()?.id,id=N;if(!owner||!spotCurrent084(owner,id))return;
    const descriptor=e.descriptor(id);if(!descriptor)return;
    const now=Date.now(),order=chat=>{const presence=window.OZPeers?.presence(owner,chat.peerKey);return {key:chat.peerKey,name:Tt(chat),online:!!presence?.online,at:presence?.at??chat.lastSeen};};
    const rows=mt.conversations(owner).filter(chat=>chat.canSend).sort((a,b)=>oz45PeerOrder(order(a),order(b),now));
    const dialog=oz46Dialog(Pe('spot-share'),ui067('shareSpot'),`<p><bdi>${K(descriptor.title)}</bdi></p><div class="oz54-spot-share-contacts">${rows.map(chat=>$u(chat,'share-spot')).join('')||`<p class="ozpc-empty">${ui067Html("noShareContacts")}</p>`}</div>`,async(button,layer)=>{
      if(button.dataset.pc!=='share-spot'||button.getAttribute('aria-disabled')==='true')return;
      if(!spotCurrent084(owner,id)){layer.close();return;}
      const address={id:button.dataset.id,requestId:button.dataset.requestId};
      button.setAttribute('aria-disabled','true');
      try{
        if(await sendSpot084(owner,id,address,()=>layer.open)){
          if(layer.open)layer.close();
          if(spotCurrent084(owner,id))Gr(owner,address.id);
        }
      }finally{button.removeAttribute('aria-disabled');}
    });
  };
  let modeBusy054=false;
  Pe("spot-enrol").onclick = U, Pe("spot-membership").onclick = async p => {
    const button=p.target.closest('button'),mode=button?.dataset.spotState,owner=i(),id=N;
    if(!owner||!mode||modeBusy054||button.disabled)return;
    const link=e.relation(id,owner.id);
    if(mode==='participant'&&!oz54MemberSpot(e,{id},owner.id)){U();return;}
    modeBusy054=true;button.disabled=true;
    try{
      if(mode==='observer'){
        if(link?.state==='participant'){oz101NetworkFeedback();await e.setState(id,owner.id,'observer');}
        else e.observe(id,owner.id);
      }else if(mode==='participant'&&link?.state!=='participant'){
        const pending=e.localEdit(id,owner.id)?.creator;
        const creator=pending??link?.grant;
        if(!creator){U();return;}
        if(!Mn(creator.disclosure,true))throw Error(ui067("checkSpotVisibility"));
        oz101NetworkFeedback();await e.join(id,owner.id,creator,()=>i()?.id===owner.id&&N===id&&Ye().screen==='spot-detail');
        globalThis.OZGTM?.track('spot_joined',{action:'join'});
      }
    }catch(error){ct(error.message);}finally{modeBusy054=false;x();}
  }, Pe("spot-delete").onclick = async () => {
    const p = i(),
      y = p?.id,
      C = Pe("spot-name").textContent;
    if(!y)return;
    const id=N,dialog=oz46Dialog(Pe('spot-delete'),ui067('removeSpot'),`<p>${ui067Html('removeSpotConfirm').replace(/\{(spot|name)\}/g, (_, key) => `<bdi>${K(key === "spot" ? C : p.name)}</bdi>`)}</p><button type="button" data-remove-spot>${K(ui053('remove'))}</button>`,async(button,layer)=>{if(!button.hasAttribute('data-remove-spot')||button.disabled)return;button.disabled=true;try{if(i()?.id!==y||N!==id)return;await e.setState(id,y,'delete');layer.close();ke();}catch(error){ct(error.message);button.disabled=false;}});
    dialog.querySelector('[data-oz46-close]').textContent=ui053('cancel');
  }, Pe("spot-view-pin").onchange = event => {
    oz51SelectPin(event.target.value);
  }, Pe("live-view-pin").onchange = event => {
    oz51SelectPin(event.target.value);
  }, Pe("spot-range").onclick = event => {
    const value=Number(event.target.closest('[data-spot-range]')?.dataset.spotRange);
    if(![3,4,5,6].includes(value))return;
    l=value;k();x();
  }, Pe("around-you").onchange = () => {
    i() && Fe.setItem("oz.live.around." + i().id, String(bt("around-you").checked)), x();
  };
  const oz51PinDialog=Pe('oz51-pin-dialog'), oz51PinButton=Pe('oz51-pin-switch');
  function oz51SelectPin(value){
    if (!pins.resolve(value)) return;
    g();
    if (defaultPin088 !== value) { defaultPin088 = value; k(); }
    // The default is a placement preference, not a filter or a network state.
    Pe("live-view-pin").value = Pe("spot-view-pin").value = value;
    oz51DrawPinBar();
  }
  function oz51PinSelector(){const screen=Ye().screen;return screen==='live'||(Q('device').hasAttribute('data-oz-hud')&&screen!=='spots')?Pe('live-view-pin'):Pe('spot-view-pin');}
  function oz51DrawPinBar(){
    const select=oz51PinSelector(),option=select.selectedOptions[0],current=option?.value??'';
    Pe('oz51-current-pin').textContent=option?.textContent??pinViewText(Ih()).none;
    oz51PinButton.dataset.selected=String(!!current);
    oz51PinButton.title=ux093('defaultPin')+' · '+(option?.textContent??'');
    oz51PinButton.setAttribute('aria-label',oz51PinButton.title);
    let label=oz51PinButton.querySelector('.oz93-pin-label');
    if(!label){label=document.createElement('small');label.className='oz93-pin-label';Pe('oz51-current-pin').before(label);}
    label.textContent=ux093('defaultPin');
    const manager=Pe('oz51-pin-edit');manager.title=ux093('managePins');manager.setAttribute('aria-label',ux093('managePins'));
    Pe('oz51-pin-title').textContent=ux093('defaultPin');
    const editAll=oz51PinDialog.querySelector('[data-pin-edit]');editAll.textContent=ux093('managePins');
    let add=oz51PinDialog.querySelector('[data-pin-add]');
    if(!add){add=document.createElement('button');add.type='button';add.setAttribute('data-pin-add','');editAll.before(add);}
    add.textContent='＋ '+ux093('addPin');
    let note=oz51PinDialog.querySelector('.oz93-pin-note');
    if(!note){note=document.createElement('p');note.className='oz93-pin-note';Pe('oz51-pin-options').before(note);}
    note.textContent=ux093('discoveryNote');
    let search=oz51PinDialog.querySelector('[data-hud094-pin-search]');
    if(!search){search=document.createElement('input');search.type='search';search.dataset.hud094PinSearch='';search.addEventListener('input',()=>{for(const row of Pe('oz51-pin-options').children)row.hidden=!row.textContent.toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase());});Pe('oz51-pin-options').before(search);}
    search.placeholder=({en:'Search Pins',he:'חיפוש נעיצות',ru:'Поиск меток',es:'Buscar pines',pt:'Buscar Pins',hi:'पिन खोजें',ja:'ピンを検索',ko:'핀 검색',zh:'搜索图钉',de:'Pins suchen',fr:'Rechercher des Pins',it:'Cerca Pin',pl:'Szukaj pinów',uk:'Пошук пінів',nl:'Pins zoeken',el:'Αναζήτηση Pins',cs:'Hledat piny',sv:'Sök Pins'})[Ih().split('-')[0]]??'Search Pins';search.setAttribute('aria-label',pinViewText(Ih()).pins);
    oz51PinDialog.querySelector('[data-close]').setAttribute('aria-label',ui067('close'));
    if(oz51PinButton.dataset.defaultPin!==current){oz51PinButton.dataset.defaultPin=current;window.dispatchEvent(new Event('oz:default-pin'));}
    if(!oz51PinDialog.open)return;
    const options=Pe('oz51-pin-options'),saved=pins.list(),signature=JSON.stringify([Ih(),current,saved.map(pin=>[pin.id,pin.name,pin.enabled,pin.location,pins.resolve(pin.id)?.geohash])]);
    if(options.dataset.draw===signature)return;
    options.dataset.draw=signature;options.replaceChildren(...saved.map(pin=>{
      const row=document.createElement('div');row.className='oz93-pin-choice';
      const button=document.createElement('button');button.type='button';button.dataset.pinView=pin.id;button.setAttribute('aria-pressed',String(pin.id===current));button.disabled=!pin.enabled||!pins.resolve(pin.id);
      const name=document.createElement('bdi');name.textContent=pin.name;
      const state=document.createElement('small'),live=pins.resolve(pin.id);
      state.textContent=!pin.enabled?ux093('paused'):!live?ux093('configurePin'):[pin.location?.city,pin.location?.country].filter(Boolean).join(' · ')||live.geohash;
      const mark=document.createElement('span');mark.className='hud094-pin-mark';mark.textContent=pin.id===current?'✓':live?'·':'○';mark.setAttribute('aria-hidden','true');
      button.append(name,state,mark);
      const edit=document.createElement('button');edit.type='button';edit.dataset.pinConfigure=pin.id;edit.textContent=ux093('editPin');edit.setAttribute('aria-label',ux093('editPin')+' · '+pin.name);
      row.append(button,edit);row.hidden=!!search.value&&!row.textContent.toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase());return row;
    }));
  }
  function oz51EditPins(id,adding=false){
    const origin=location.hash||'#live';if(oz51PinDialog.open)oz51PinDialog.close();
    if(id||adding){window.dispatchEvent(new CustomEvent('oz:pin-edit-context',{detail:{id,anchor:oz51PinButton}}));return;}
    if(location.hash==='#area')return;
    location.hash='#area';history.replaceState({...history.state,ozAreaReturn:origin},'');
  }
  oz51PinButton.onclick=()=>{
    const anchor=oz51PinButton.getBoundingClientRect();
    oz51PinDialog.style.setProperty('--quick-right', (window.innerWidth-anchor.right)+'px');
    oz51PinDialog.style.setProperty('--oz-pin-bottom', (window.innerHeight-anchor.top+6)+'px');
    if(oz51PinDialog.open){oz51PinDialog.close();return;}
    const search=oz51PinDialog.querySelector('[data-hud094-pin-search]');if(search){search.value='';Pe('oz51-pin-options').dataset.draw='';}
    showHudSelector(oz51PinDialog,oz51PinButton);oz51PinButton.setAttribute('aria-expanded','true');oz51DrawPinBar();
  };
  oz51PinDialog.addEventListener('close',()=>{oz51PinButton.setAttribute('aria-expanded','false');if(document.getElementById('pin-editor')?.open)return;if(Ye().screen==='live'||Ye().screen==='spots'||Q('device').hasAttribute('data-oz-hud'))oz51PinButton.focus({preventScroll:true});});
  oz51PinDialog.onclick=event=>{const button=event.target.closest('button');if(!button||button.disabled)return;if(button.hasAttribute('data-pin-view')){oz51SelectPin(button.dataset.pinView);oz51PinDialog.close();}else if(button.hasAttribute('data-pin-configure'))oz51EditPins(button.dataset.pinConfigure);else if(button.hasAttribute('data-pin-add'))oz51EditPins(null,true);else if(button.hasAttribute('data-pin-edit'))oz51EditPins();else if(button.hasAttribute('data-close'))oz51PinDialog.close();};
  Pe('oz51-pin-edit').onclick=()=>oz51EditPins();
  function x() {
    Pe("spot-resume").hidden = true;
    if(P?.id===i()?.id&&v){Pe("spot-edit-pending").hidden=!e.pendingEdit?.(v,P.id);const pending=e.edits054?.status(v,P.id);if(pending?.error)Pe("spot-result").textContent=pending.error;}
    bt("around-you").parentElement?.setAttribute("aria-pressed", String(bt("around-you").checked));
    const p = Ye();
    p.screen === "spot-detail" && p.id && (N = p.id), p.screen === "spot-review" && ze(), G(), g();
    const routeKey = location.hash + "\0" + (i()?.id ?? "");
    if (radarEntry !== routeKey) {
      radarEntry = routeKey;
      if (p.screen === "spots" && p.mode) { a = p.mode; c = p.view ?? "list"; }
    }
    const y = i()?.id ?? "", allPins = pins.enabled(), labels = pinViewText(Ih()),text054=spotText054(Ih());
    const {live: liveText} = clientExperienceText(Ih());
    const radar = c === "radar" && a === "online";
    const liveScreen=p.screen==="live"||p.screen==="spots"||!!p.liveAround;
    Pe('live-tabs').hidden=!liveScreen;Pe('live-actions').hidden=!liveScreen;
    pulse.hidden=p.screen!=='live'||!y;
    radarView.hidden=p.screen!=='spots'||!radar;
    Pe('browse-spot-results').hidden=!radarView.hidden;
    Pe('oz54-list-controls').hidden=!!p.liveAround||!liveScreen||p.screen==='spots'&&radar;
    Pe('live-now-controls').hidden=p.screen!=='live';
    Pe('spot-online-controls').hidden=p.screen!=='spots'||a!=='online'||radar;
    Pe('spot-radar-range').hidden=p.screen!=='spots'||!radar;
    Pe('spots').dataset.view=radar?'radar':'list';
    Pe('live-now').setAttribute('aria-pressed',String(p.screen==='live'));
    const aroundCopy=geoTopicCopy(Ih())[0],liveAround=Pe('live-around-topics');if(liveAround.textContent!==aroundCopy)liveAround.textContent=aroundCopy;if(liveAround.getAttribute('aria-pressed')!==String(!!p.liveAround))liveAround.setAttribute('aria-pressed',String(!!p.liveAround));
    for(const [index,key] of ['now','member','online','radar','create','my'].entries()){const node=Pe('live-tabs').querySelector(`[data-live-label="${key}"]`)??Pe('spot-create').querySelector(`[data-live-label="${key}"]`);if(node)node.textContent=liveText[index];}
    for(const button of Pe('live-tabs').querySelectorAll('[data-spot-mode]'))button.setAttribute('aria-pressed',String(p.screen==='spots'&&button.dataset.spotMode===(radar?'radar':a)));
    for(const button of Pe('oz54-list-controls').querySelectorAll('[data-spot-sort]')){button.textContent=text054[button.dataset.spotSort];button.setAttribute('aria-pressed',String(button.dataset.spotSort===spotSort054));}
    // Preserve the valid default; never persist an empty selection while Pins load.
    if (allPins.length) {
      const current = selectValidPinId(allPins, [defaultPin088]);
      if (defaultPin088 !== current) { defaultPin088 = current; k(); }
    }
    renderViewSelector(Pe("spot-view-pin"),Pe("spot-view-pin-label"),allPins,defaultPin088,labels);
    renderViewSelector(Pe("live-view-pin"),Pe("live-view-pin-label"),allPins,defaultPin088,labels);
    oz51DrawPinBar();
    Pe("around-pin-label").textContent = labels.near;
    // Discovery is the union of all enabled Pins. Only explicit range controls filter it.
    const liveScope = allPins, browseScope = allPins;
    const _ = f(l,browseScope);
    for(const item of e.activity){
      if(item.owner&&item.owner!==y||item.event&&item.event.action!=='upsert')continue;
      const record=e.memory.get(item.id);if(!record||!e.viewable(record,y))continue;
      list054.record(y,item.id,item.event?.token??'spot-author:'+record.descriptor?.publicKey,item.at);
    }
    for(const row of s.forOwner(y))if(!row.recoveryOnly&&!row.historical&&row.event?.kind==='spot-enrol'&&row.event.action==='upsert')list054.record(y,row.event.key,row.event.token,row.event.at);
    if (p.screen === "spot-draft" || p.screen === "spot-review") {
      renderSpotPins();
      const cell = B();
      Pe("spot-area").textContent = fixedCell() ? spotPinText("signed") + " · " + fixedCell() : cell ? spotPinText("fixed") + " · " + cell : spotPinText("choose");
      Pe("spot-fine-label").hidden = !!fixedCell() || draftPin()?.geohash?.length !== 6;
    }
    const de = (Y, he) => {
        const ve = Pe(Y);
        if (["browse-spot-results", "live-spots", "live-active-spots", "topic-spots"].includes(Y)) {
          list054.draw(ve,he);return;
        }
        delete ve.dataset.oz54List;
        if (ve.dataset.draw === he) return;
        const Ae = ve.contains(document.activeElement) ? document.activeElement.closest("[data-spot],[data-peer-context]") : null,
          xe = Ae && [...Ae.attributes].find(Re => ["data-spot", "data-peer-context"].includes(Re.name));
        ve.innerHTML = he;
        ve.dataset.draw = he, xe && ve.querySelector("[" + xe.name + '="' + CSS.escape(xe.value) + '"]')?.focus({
          preventScroll: !0
        });
      },
      Se = (spots, saved = false) => spots.map(spot => renderSpotRow(e, spot, y, memberCount(spot, y),
        {muted: saved && e.relation(spot.id,y)?.state === 'exited'})).join(''),
      Ne = Xa.status().flatMap(Y => Y.brokers.map(he => he.state)),
      Ge = wt.status().some(Y => ["READY", "RESTORING", "CONNECTED"].includes(Y.state)),
      Je = !liveScope.length ? labels.none : !Ge ? labels.offline : Ne.includes("subscribed") ? labels.noSpots : Ne.includes("rejected") ? labels.rejected : labels.connecting;
    if (p.screen === "spots") {
      const Y = a === "online",
        he = Y ? e.onlineSpots(_, y,Date.now(),browseScope).filter(spot=>radar||!oz54OwnSpot(e,spot,y)&&!oz54MemberSpot(e,spot,y)) : e.saved(y).filter(spot=>a==='my'?oz54OwnSpot(e,spot,y):!oz54OwnSpot(e,spot,y)&&oz54MemberSpot(e,spot,y));
      const ve = Pe("spot-range"),rangeHost=Pe(radar?'spot-radar-range':'spot-online-controls');
      if(ve.parentElement!==rangeHost)rangeHost.append(ve);
      const maxDigits = supportedRange(browseScope);
      const levels=Array.from({length:maxDigits-2},(_,index)=>maxDigits-index);
      const rangeHTML=levels.map((digits,index)=>{
        const name=text054[['near','further','far','widest'][index]],coverage=rangeCoverage054(browseScope,digits,fl,Ih());
        return `<button type="button" data-spot-range="${digits}" aria-pressed="${digits===_}" ${browseScope.length?'':'disabled'} title="${K(text054.coverage+' · '+coverage)}"><span>${K(name)}</span><small dir="ltr">${K(coverage)}</small></button>`;
      }).join('');
      if(ve.dataset.draw!==rangeHTML){ve.innerHTML=rangeHTML;ve.dataset.draw=rangeHTML;}
      ve.setAttribute('aria-label',text054.range+' · '+text054.coverage);
      if (radar) {
        radarState = {spots: he, scope: browseScope, ceiling: b(_), owner: y};
        drawRadar();
      } else de('browse-spot-results', Se(he, !Y));
      const paths = new Set(browseScope.map(pin => "/oz/geohash/" + pin.geohash.slice(0,_)));
      const states = wt.status().flatMap(server => server.subscriptions.filter(sub => paths.has(sub.topic)).map(sub => sub.status));
      Pe("spot-coverage").textContent = Y ? !browseScope.length ? radar ? '' : labels.none : !Ge ? labels.offline : states.includes("acknowledged") ? he.length || radar ? "" : text054.noNew : states.includes("SUBACK rejected") ? labels.rejected : labels.connecting : he.length ? "" : a==='my'?text054.noOwned:text054.noMember;
    }
    if (p.screen === "live") {
      const Y = bt("around-you").checked,
        he = e.onlineSpots(Y ? 4 : void 0, y, Date.now(),liveScope);
      de("live-spots", Se(he)), Pe("live-empty").textContent = he.length ? "" : Je;
      const saved = e.saved(y);
      const ve = saved.filter(spot => {
        const link = e.relation(spot.id,y);
        return link?.state === "participant" && !e.pinHeld(link);
      });
      de("live-active-spots", Se(ve) || `<p class="oz-people-empty">${ui067Html("noActiveSpots")}</p>`);
      if (y) {
        pulseView = {owner: y, visibleSpots: new Set([...he, ...ve].map(spot => spot.id)).size,
          ownedSpots: saved.filter(spot => oz54OwnSpot(e, spot, y)), allPins};
        drawNetworkPulse();
      }
      const Ae = e.activity.filter(xe => {
        const Re = e.memory.get(xe.id);
        return Re && (!xe.owner || xe.owner === y) && (!xe.event || xr(xe.event, y)) && e.viewable(Re, y) && (!Y || e.inRange(Re,4,liveScope));
      }).slice(0, 12);
      de("live-spot-activity", Ae.map(xe => `<p><time>${K(new Date(xe.at).toLocaleTimeString())}</time> ${K(e.info(e.memory.get(xe.id)).title)} · ${K(xe.text)}</p>`).join("") || `<p class="oz-people-empty">${K(emptyStateText(Ih(), Y ? 'noRecentInArea' : 'noRecent'))}</p>`);
    } else pulseView = undefined;
    queueMicrotask(()=>paint054(true));
    e.visitView(p.screen==='spot-detail'?N:undefined,y);
    Pe('spot-actions').hidden=Pe('spot-gamebar').hidden=p.screen!=='spot-detail';
    if (p.screen !== "spot-detail") return;
    const et = e.memory.get(N),
      Me = e.relation(N, y),
      _e = !!et && (e.viewable(et, y) || !!Me?.saved),
      rt = _e && et ? {...e.info(et),...(e.localEdit(N,y)?.publication??{})} : void 0,
      dt = Rd(e, N, y),
      ft = _e ? w(N, y) : [];
    const spotOrderNow = Date.now(), spotOrder = row => { const status=window.OZPeers?.presence(y,row.peerKey); return {key:row.peerKey+":"+row.context,name:row.event.expression?.name,online:!!status?.online,at:status?.at??row.lastSeen}; };
    ft.sort((a,b)=>oz45PeerOrder(spotOrder(a),spotOrder(b),spotOrderNow));
    const ownPin = Me?.author && Me.pinWorkspace === pins.workspaceId && pins.get(Me.pinId);
    Pe("spot-name").textContent = rt?.title ?? Me?.imported?.title ?? "Spot unavailable";
    Pe("spot-name").title = rt?.title ?? "";
    Pe("spot-information").textContent = rt&&Me?.author ? ownPin?.name??spotPinText('missing') : '';
    Pe("spot-information").title=Pe("spot-information").textContent;
    Pe('spot-detail').classList.toggle('oz54-owned-spot',!!Me?.author);
    refreshSpotCounters061(ft);
    Pe('spot-pending').hidden=!e.pendingEdit(N,y);Pe('spot-pending').title=ui053('pending');
    Pe("spot-body").textContent = rt?.description ?? "";
    Pe("spot-body").title = rt?.description ?? "";
    const spotIcons = rt?.expression ? [...(rt.expression.iam ?? []).map(id => id === "neutral" ? "○" : Co("iam", id)?.emoji ?? ""), ...(rt.expression.want ?? []).map(id => id === "neutral" ? "○" : Co("want", id)?.emoji ?? ""), ...(rt.expression.emojis ?? [])].filter(Boolean) : [];
    de("spot-description-fields", (rt?.topics ?? []).map(Y => `<a class="oz-spot-tag" href="#topic/semantic/${encodeURIComponent(Y.id)}" title="${K(Y.label)}">${K(Y.label)}</a>`).join("") + (spotIcons.length ? `<span class="oz-spot-expression">${spotIcons.map(K).join(" ")}</span>` : ""));
    // A signed public descriptor describes the Spot. It is not a replacement
    // for another participant's disclosure; preserve it below the live roster.
    Pe('spot-details').hidden=!(rt?.description||rt?.topics?.length||spotIcons.length);
    Pe('spot-details-label').textContent=text061('details');
    Pe("spot-membership").hidden = !_e || !et?.descriptor;
    Pe('spot-membership').setAttribute('aria-label',ui067('mode'));
    const member=!!Me?.grant&&!!Me?.saved&&!Me.deleted&&!Me.imported&&['participant','observer'].includes(Me.state);
    const roleSnapshot=member?(e.localEdit(N,y)?.creator?.snapshot??Me.grant.snapshot):null;
    const spotVisitor=!!_e&&!!et?.descriptor&&!member&&!!i();
    oz93RoleSummary('oz93-spot-roles',Pe('spot-people'),roleSnapshot?.roles??(spotVisitor?oz103SpotDraft(i(),N):[]),roleId=>{
      const spotId=N,actor=i(),route=Ye();if(route.screen!=='spot-detail'||route.id!==spotId||actor?.id!==y)return;
      if(!member){oz102ChangeRole(oz103SpotDraft(actor,spotId),roleId,values=>{oz103SetSpotDraft(actor,spotId,values);x();});return;}
      const link=e.relation(spotId,y),fence=link?.identity?.token??link?.author?.token??'';
      if(!link?.grant||!link.saved||link.deleted||!['participant','observer'].includes(link.state))return;
      // The same existing role picker and queued Spot edit used by configuration.
      // Re-read the latest snapshot at every selection to preserve pending edits.
      oz102ChangeRole((e.localEdit(spotId,y)?.creator?.snapshot??link.grant.snapshot).roles,roleId,values=>{
        const current=e.relation(spotId,y),active=Ye();
        if(active.screen!=='spot-detail'||active.id!==spotId||i()?.id!==y||!current?.grant||!current.saved||current.deleted||!['participant','observer'].includes(current.state)||(current.identity?.token??current.author?.token??'')!==fence)return;
        const draft=On(e.localEdit(spotId,y)?.creator?.snapshot??current.grant.snapshot);draft.roles=values;
        const snapshot=bc(draft,i()),creator={snapshot,disclosure:ro(snapshot,snapshot.personaName??i().name)};
        if(!Mn(creator.disclosure,true)){ct(ui067('checkSelectedFields'));return;}
        try{e.edit(spotId,y,{creator});}catch(error){ct(error?.message??ui067('checkSelectedFields'));}
      });
    },!!_e&&!!et?.descriptor&&(member||spotVisitor),spotVisitor);
    Pe('spot-membership').hidden=!member||!_e||!et?.descriptor;
    const eye=Pe('spot-eye');eye.hidden=!_e;renderMembership061(eye,member,dt);
    for (const Y of Pe("spot-membership").querySelectorAll("button")) {
      const he = Y.dataset.spotState,
        ve = he === (Me?.state==='participant'?'participant':'observer');
      Y.setAttribute('aria-pressed',String(ve));Y.disabled=ve||modeBusy054;
      Y.textContent=text061(he==='observer'?'hide':'seen');
      Y.title=he==='observer'?ui067('hideParticipation'):ui067('showParticipation',{spot: rt?.title ?? ui067('thisSpot')});
    }
    const enrol=Pe("spot-enrol");
    enrol.hidden=member||!_e||!et?.descriptor;
    const spotActionCopy082=({...extraAppCopy.spotActions,en:['JOIN SPOT','LEAVE SPOT'],he:['הצטרפות לספוט','עזיבת ספוט'],ru:['ВСТУПИТЬ В СПОТ','ПОКИНУТЬ СПОТ'],es:['UNIRSE AL SPOT','SALIR DEL SPOT'],pt:['ENTRAR NO SPOT','SAIR DO SPOT'],hi:['स्पॉट से जुड़ें','स्पॉट छोड़ें'],ja:['スポットに参加','スポットから退出'],ko:['스팟 참여','스팟 나가기'],zh:['加入地点','退出地点']})[Ih().split('-')[0]]??['JOIN SPOT','LEAVE SPOT'];
    enrol.textContent=spotActionCopy082[0];
    enrol.title=spotActionCopy082[0]+" · "+(rt?.title??"");
    Pe("spot-withdraw").textContent=spotActionCopy082[1];
    const St = wt.status().some(Y => ["READY", "RESTORING", "CONNECTED"].includes(Y.state) && Y.subscriptions.some(he => he.topic === N && he.status === "acknowledged"));
    Pe("spot-join-scope").textContent = e.pinHeld(Me) ? spotPinText('paused') : !Ge?ui067('networkOffline'):'';
    Pe("spot-outcome").textContent = _e ? Me?.recoveryState ? "Restored " + Me.recoveryState + " intent · review before reconnecting" : Me?.imported ? "Imported · review before publishing" : "" : "No Spot details available for this Persona.";
    Pe("spot-update").hidden = !(Me?.author || Me?.imported && !et?.descriptor) || !!Me?.deleted;
    Pe("spot-update").textContent = Me?.imported ? ui067("createFromCopy") : text061("edit")+' · '+text061('details');
    Pe("spot-configure-action").textContent = '⚙ '+text061('edit');
    Pe("spot-configure-action").title = ui067('editParticipation',{spot: rt?.title ?? ui067('thisSpot')});
    Pe("spot-configure-action").hidden = !member;
    Pe("spot-withdraw").hidden = !member;
    Pe("spot-delete").hidden = !Me?.saved;
    Pe('spot-more').hidden=!Me?.saved;
    Pe('spot-delete').textContent=ui067(Me?.author ? 'deleteSpot' : 'removeSavedSpot');
    Pe("spot-retry").hidden = !0;
    Pe('spot-share').disabled=!_e||!et?.descriptor;
    if(i())renderSpotBar054(i(),Me);
    const le = new Map(t.interests.map(Y => [fn(Y), Y.label]));
    de("spot-people", `<div class="oz-people-head"><strong>${ui067Html("people")}</strong><span>${ft.length}</span></div><div class="oz-people-list">` + (ft.length ? ft.map(Y => `<div class="${Y.historical || Y.left || Y.event.action === "withdraw" ? "oz-spot-muted" : ""}">${pr(oz46KnownEvent(Y), le, {
      anonymous:!Y.event.expression?.name,
      key: Y.peerKey,
      context: Y.context,
      at: Y.lastSeen,
      owner: y,
      send: et?.descriptor && spotRecipient084(y,Y),
      historical: Y.historical || Y.left || Y.event.action === "withdraw",
      subtitle: Y.left ? 'Previously here' : Y.historical ? 'Previously here' : ''
    })}</div>`).join("") : `<p class="oz-people-empty">${ui067Html("noOneHere")}</p>`)+'</div>');
    oz34QueuePeerRows();
  }
  addEventListener("hashchange", p => {
    const y = Ye(new URL(p.oldURL || location.href).hash);
    if(y.screen==="spot-configure"&&Ye().screen!=="spot-configure")E=undefined;
    if(Ye().screen==="spot-review"){
      // Retired review routes return to the editor; navigation can never publish.
      if(!P)ee();
      location.replace(P?.id===i()?.id?"#spot-draft":"#"+T);
      return;
    }
    if (Ye().screen === "spot-draft" && !P) {
      ee();
      return;
    }
    y.screen === "spot-detail" && Ye().screen === T && requestAnimationFrame(() => Gt(A));
    const C = history.state?.ozSpotRestore;
    C && C.owner === i()?.id && C.hash === (location.hash || "#live") && requestAnimationFrame(() => Gt(C.top)), x();
  }), Object.assign(window, {
    OZSpots: Object.freeze({
      currentOwner: () => i()?.id,
      online: (p, y) => {
        if (p !== i()?.id) return [];
        const C = f(y);
        return e.onlineSpots(C, p).map(_ => q(_, p, C));
      },
      mine: p => p === i()?.id ? e.saved(p).map(y => q(y, p)) : [],
      inspect: (p, y) => {
        const C = e.memory.get(y);
        return C && p === i()?.id && e.viewable(C, p) ? q(C, p) : null;
      },
      open: (p, y) => {
        const C = e.memory.get(y);
        C && p === i()?.id && e.viewable(C, p) && se(y);
      },
      openShared: async(owner,descriptor)=>{const id=await e.openShared054(owner,descriptor);if(owner===i()?.id)se(id);},
      reviewJoin: (p, y) => {
        const C = e.memory.get(y);
        C && p === i()?.id && e.viewable(C, p) && (se(y), n({
          id: y,
          title: e.info(C).title
        }));
      },
      observe: (p, y) => e.setState(y, p, "observer"),
      disconnect: (p, y) => e.setState(y, p, "ignore")
    })
  });
  function q(p, y, C = l) {
    const _ = e.info(p),
      j = w(p.id, y);
    return structuredClone({
      ..._,
      cell: _.cell.slice(0, b(C)),
      lastSeen: p.lastSeen || null,
      state: Rd(e, p.id, y),
      people: j.map(de => ({
        contextId: de.handle,
        name: de.event.expression?.name ?? "Anonymous participant",
        lastSeen: de.lastSeen,
        status: de.left ? "exited" : de.historical ? "remembered" : "received"
      }))
    });
  }
  window.addEventListener("oz:language", x);
  window.addEventListener("oz:private-change", event => {if(event.detail?.owner===i()?.id&&Ye().screen==='spot-detail')x();});
  return pins.addEventListener("change", x), Xs.addEventListener("change", x), t.addEventListener("topic", x), t.addEventListener("profile", x), t.addEventListener("owner", x), s.addEventListener("change", x), ee(), Ee.addEventListener("change", x), e.addEventListener("change", x), x(), {
    refreshHudPin: oz51DrawPinBar,
    back(p) {
      if (p === "spot-detail") ke();else if (p === "spot-configure") {
        const y = Ye();
        location.hash = y.screen === "spot-configure" && y.id ? Ds(y.id) : "#spots";
      } else if (p === "spot-draft" && v && P?.id === i()?.id) {
        location.hash = Ds(v);
      } else p === "spot-review" ? ot() : location.hash = "#" + T;
    }
  };
}

const Wo = t => !Vn(t) || t.locale === Ih(),
  $s = (t, e) => t.id === e.id && t.release === e.release && t.descriptor.hash === e.descriptor.hash;

class _x extends HTTPSCatalogController {
  constructor() {
    super({store: () => gs, isGraph: Vn, validateEntry: dv, eligible: Wo,
      prepareGraph: nn, onStoreChange: Ch, storeEvents: Xs, language: Ih});
  }
}

const cs = t => document.getElementById(t),
  od = t => {
    cs("install-status").textContent = t;
  };

function Wt(t, e) {
  const n = document.createElement(t);
  return e !== void 0 && (n.textContent = e), n;
}

function Gx() {
  const t = new _x();
  let e = (window.__ozStartup ?? []).filter(w => w.field === "catalog").at(-1)?.value ?? "",
    n = !1,
    s = 0,
    i = {};
  try {
    i = JSON.parse(Fe.getItem("oz.catalog.view") || "{}");
  } catch {}
  let o = i.tab === "installed" ? "installed" : "discover",
    r = !1,
    a;
  const c = gs,
    l = cs("entries"),
    d = cs("refresh"),
    u = [...document.querySelectorAll("[data-catalog-preparation]")].map(w => {
      const I = Wt("strong"),
        $ = Wt("span"),
        v = Wt("small"),
        P = Wt("progress"),
        L = Wt("button");
      P.max = 1, P.setAttribute("aria-label", "Catalog download"), L.type = "button";
      const N = Wt("div");
      return N.append(I, $, v), N.setAttribute("role", "status"), w.append(N, P, L), L.onclick = () => {
        const A = t.state.action;
        A === "reload" ? location.reload() : A === "network" ? location.hash = "network" : t.refresh();
      }, {
        host: w,
        title: I,
        message: $,
        note: v,
        meter: P,
        action: L
      };
    });
  function h() {
    const w = t.state,
      I = !t.graphReady && /^(Fetching|Verifying) language catalog$/.test(e),
      {
        detail: $,
        progress: v,
        action: P
      } = w,
      L = I ? "receiving" : w.phase,
      N = I ? e + "…" : w.message,
      A = t.graphReady,
      Z = L === "blocked" || L === "waiting-plan",
      M = (J, E) => {
        J.textContent !== E && (J.textContent = E);
      };
    for (const J of u) {
      const E = J.host.dataset.catalogPreparation === "catalog";
      if (J.host.hidden = !E && A, J.host.hidden) continue;
      J.host.dataset.phase = L, M(J.title, Z ? "Catalog needs attention" : L === "ready" ? "Navigator ready" : A ? "Catalog" : "Preparing your OZ"), M(J.message, N);
      const T = $ || (L === "waiting-plan" ? "Refresh to check the website catalog index." : L === "blocked" ? "" : L === "ready" ? t.lastInstall || "Available on this device." : A ? "Your installed Navigator is available." : "OZ prepares Navigator automatically.");
      M(J.note, T), J.note.hidden = !T, J.meter.hidden = !Number.isFinite(v), J.meter.hidden || (J.meter.value = v), J.action.hidden = !P, P && M(J.action, {
        network: "Network details",
        refresh: "Refresh catalog",
        retry: "Retry installation",
        reload: "Reload OZ"
      }[P]);
    }
    d.hidden = o !== "discover" || !t.graphReady || !!P, d.disabled = !t.online || t.busy;
  }
  let m;
  function g() {
    h();
    const w = [t.graphReady, t.online, t.busy, t.state.phase === "ready", t.plan, t.pending];
    m && w.every((I, $) => I === m[$]) || (m = w, n && f());
  }
  t.addEventListener("change", g), window.addEventListener("oz:startup", w => {
    w.detail?.field === "catalog" && (e = w.detail.value, h());
  }), Xs.addEventListener("change", () => {
    n && f();
  }), h();
  async function f() {
    if (!n) return;
    const w = ++s,
      I = o,
      $ = t.plan,
      v = await c.catch(() => null),
      P = await v?.installed().catch(() => {}),
      L = P?.filter(A => A.role !== "bundled-graph" && A.role !== "navigator-graph"),
      N = new Map(await Promise.all((L ?? []).filter(A => A.role === "regional-default").map(async A => [A.id, await v.enabled(A.id)])));
    if (!(!n || w !== s || I !== o || $ !== t.plan)) {
      l.replaceChildren(), h(), cs("discover-tab").setAttribute("aria-pressed", String(o === "discover")), cs("installed-tab").setAttribute("aria-pressed", String(o === "installed")), o === "installed" && !L?.length && l.append(Wt("p", P ? "No catalogs installed on this device." : "Installed catalogs could not be read.")), o === "discover" && !$.length && t.state.phase === "ready" && l.append(Wt("p", "No eligible catalog releases are published."));
      for (const A of o === "discover" ? $ : L ?? []) {
        const Z = Wt("article");
        Z.append(Wt("h2", A.displayName ?? A.id)), Z.append(Wt("p", `${A.release} · ${A.locale} · ${A.region} · ${A.descriptor.size.toLocaleString()} bytes`)), Z.append(Wt("p", Vn(A) ? "Navigator · full Expanded Review taxonomy" : A.role === "bundled-default" ? "Mainstream+ presentation labels" : "Development candidate · regional L1 labels"));
        const M = L?.find(R => R.id === A.id),
          J = (o === "installed" || M && $s(M, A)) && (!Vn(A) || t.graphReady),
          E = !t.graphReady && Vn(A),
          T = t.pending && $s(t.pending, A) && t.busy,
          O = Wt("button", J ? "Open" : E ? "Automatic setup" : T ? "Installing…" : M ? "Install release" : "Install");
        if (O.disabled = !P || !J && (!t.online || t.busy || !t.graphReady), O.onclick = J ? () => void k(A) : () => t.install(A), Z.append(O), o === "installed" && A.role === "regional-default" && v) {
          const R = N.get(A.id),
            D = Wt("button", R ? "Turn off" : "Turn on");
          D.onclick = async () => {
            try {
              await v.setEnabled(A.id, !R), Ch();
            } catch {
              od("Catalog availability could not be saved.");
            }
          }, Z.append(D);
        }
        l.append(Z);
      }
      cs("catalog-preview").hidden = !a || o !== "installed";
    }
  }
  let b = 0;
  async function k(w) {
    const I = ++b,
      $ = o;
    try {
      const v = await (await c).reopen(w);
      if (!n || o !== $ || I !== b) return;
      location.hash = "catalog/installed", o = "installed", a = v.entry, i = {
        tab: o,
        id: w.id
      }, Fe.setItem("oz.catalog.view", JSON.stringify(i));
      const P = Wt("ul");
      P.dir = v.view.direction, P.lang = v.view.locale;
      for (const L of v.view.entries) P.append(Wt("li", L.label));
      cs("catalog-preview").replaceChildren(Wt("h2", v.entry.displayName), P), od("Opened " + (w.displayName ?? w.id) + " · " + w.release + "."), await f();
    } catch (v) {
      od(v.message);
    }
  }
  return cs("discover-tab").onclick = () => {
    location.hash = "catalog/discover";
  }, cs("installed-tab").onclick = () => {
    location.hash = "catalog/installed";
  }, d.onclick = () => t.refresh(), {
    start: () => t.start(),
    connectivity: w => t.connectivity(w),
    route(w, I) {
      if (w && (o = I || i.tab || "discover", i.tab !== o && (i = {
        ...i,
        tab: o
      }, Fe.setItem("oz.catalog.view", JSON.stringify(i))), o === "installed" && i.id && !a && !r && (r = !0, c.then($ => $.installed()).then($ => {
        const v = $.find(P => P.id === i.id);
        if (v && n && o === "installed") return k(v);
      }).catch(() => {}).finally(() => {
        r = !1;
      }))), n = w, !n) {
        b++;
        return;
      }
      f();
    }
  };
}

function enrolPinText(key) {
  const strings = {
    en: {pins:"Pins", audience:"Geographic audience", none:"No geographic publication", unavailable:"unavailable", missing:"Removed Pin", all:"Choose Pins", select:"Select an enabled Pin for this enrolment.", area:"Enable or place a Pin before connecting.", done:"Done", paused:"Paused", levels:["Region","District","Local","Neighborhood"]},
    he: {pins:"נעיצות", audience:"קהל לפי אזור", none:"ללא פרסום גאוגרפי", unavailable:"לא זמינה", missing:"נעיצה שהוסרה", all:"בחירת נעיצות", select:"יש לבחור נעיצה פעילה להרשמה זו.", area:"יש להפעיל או להציב נעיצה לפני ההתחברות.", done:"סיום", paused:"מושהה", levels:["מרחב","מחוז","אזור מקומי","שכונה"]},
    ru: {pins:"Метки", audience:"География публикации", none:"Без географической публикации", unavailable:"недоступна", missing:"Удалённая метка", all:"Выбрать метки", select:"Выберите активную метку для участия.", area:"Включите или установите метку для подключения.", done:"Готово", paused:"Приостановлено", levels:["Регион","Район","Местность","Квартал"]}
  };
  Object.assign(strings, {"es": {"pins": "Pines", "audience": "Audiencia geográfica", "none": "Sin publicación geográfica", "unavailable": "no disponible", "missing": "Pin eliminado", "all": "Elegir pines", "select": "Elige un Pin activo para esta inscripción.", "area": "Activa o coloca un Pin antes de conectar.", "done": "Listo", "paused": "En pausa", "levels": ["Región", "Distrito", "Local", "Barrio"]}, "pt": {"pins": "Pins", "audience": "Público geográfico", "none": "Sem publicação geográfica", "unavailable": "indisponível", "missing": "Pin removido", "all": "Escolher Pins", "select": "Selecione um Pin ativo para esta inscrição.", "area": "Ative ou posicione um Pin antes de conectar.", "done": "Concluído", "paused": "Pausado", "levels": ["Região", "Distrito", "Local", "Bairro"]}, "hi": {"pins": "पिन", "audience": "भौगोलिक दर्शक", "none": "भौगोलिक प्रकाशन नहीं", "unavailable": "उपलब्ध नहीं", "missing": "हटाया गया पिन", "all": "पिन चुनें", "select": "इस नामांकन के लिए एक सक्रिय पिन चुनें।", "area": "कनेक्ट करने से पहले पिन सक्रिय करें या लगाएं।", "done": "पूर्ण", "paused": "रोका गया", "levels": ["क्षेत्र", "जिला", "स्थानीय", "पड़ोस"]}, "ja": {"pins": "ピン", "audience": "地理的な公開範囲", "none": "地理的な公開なし", "unavailable": "利用不可", "missing": "削除されたピン", "all": "ピンを選択", "select": "この参加登録に使用する有効なピンを選択してください。", "area": "接続する前にピンを有効にするか設置してください。", "done": "完了", "paused": "一時停止", "levels": ["地域", "地区", "ローカル", "近隣"]}, "ko": {"pins": "핀", "audience": "지리적 공개 대상", "none": "지리적 공개 없음", "unavailable": "사용 불가", "missing": "삭제된 핀", "all": "핀 선택", "select": "이 참여에 사용할 활성 핀을 선택하세요.", "area": "연결하기 전에 핀을 활성화하거나 배치하세요.", "done": "완료", "paused": "일시 중지", "levels": ["지역", "구역", "로컬", "동네"]}, "zh": {"pins": "图钉", "audience": "地理受众", "none": "不进行地理发布", "unavailable": "不可用", "missing": "已移除的图钉", "all": "选择图钉", "select": "请选择一个已启用的图钉用于此次加入。", "area": "连接前请启用或放置图钉。", "done": "完成", "paused": "已暂停", "levels": ["区域", "地区", "本地", "街区"]}, "de": {"pins": "Pins", "audience": "Geografische Zielgruppe", "none": "Keine geografische Veröffentlichung", "unavailable": "nicht verfügbar", "missing": "Entfernter Pin", "all": "Pins auswählen", "select": "Wähle einen aktiven Pin für diese Teilnahme.", "area": "Aktiviere oder setze einen Pin, bevor du dich verbindest.", "done": "Fertig", "paused": "Pausiert", "levels": ["Region", "Bezirk", "Lokal", "Nachbarschaft"]}, "fr": {"pins": "Pins", "audience": "Audience géographique", "none": "Aucune publication géographique", "unavailable": "indisponible", "missing": "Pin supprimé", "all": "Choisir les Pins", "select": "Choisis un Pin actif pour cette inscription.", "area": "Active ou place un Pin avant de te connecter.", "done": "Terminé", "paused": "En pause", "levels": ["Région", "District", "Local", "Quartier"]}, "it": {"pins": "Pin", "audience": "Pubblico geografico", "none": "Nessuna pubblicazione geografica", "unavailable": "non disponibile", "missing": "Pin rimosso", "all": "Scegli i Pin", "select": "Seleziona un Pin attivo per questa iscrizione.", "area": "Attiva o posiziona un Pin prima di connetterti.", "done": "Fatto", "paused": "In pausa", "levels": ["Regione", "Distretto", "Locale", "Quartiere"]}, "pl": {"pins": "Piny", "audience": "Odbiorcy według obszaru", "none": "Brak publikacji geograficznej", "unavailable": "niedostępny", "missing": "Usunięty Pin", "all": "Wybierz Piny", "select": "Wybierz aktywny Pin dla tego uczestnictwa.", "area": "Włącz lub umieść Pin przed połączeniem.", "done": "Gotowe", "paused": "Wstrzymano", "levels": ["Region", "Dzielnica", "Lokalnie", "Okolica"]}, "uk": {"pins": "Піни", "audience": "Географічна аудиторія", "none": "Без географічної публікації", "unavailable": "недоступний", "missing": "Видалений Пін", "all": "Обрати Піни", "select": "Оберіть активний Пін для цієї реєстрації.", "area": "Увімкніть або розмістіть Пін перед підключенням.", "done": "Готово", "paused": "Призупинено", "levels": ["Регіон", "Район", "Місцевість", "Околиці"]}, "nl": {"pins": "Pins", "audience": "Geografisch publiek", "none": "Geen geografische publicatie", "unavailable": "niet beschikbaar", "missing": "Verwijderde Pin", "all": "Pins kiezen", "select": "Kies een actieve Pin voor deze aanmelding.", "area": "Activeer of plaats een Pin voordat je verbinding maakt.", "done": "Gereed", "paused": "Gepauzeerd", "levels": ["Regio", "District", "Lokaal", "Buurt"]}, "el": {"pins": "Pins", "audience": "Γεωγραφικό κοινό", "none": "Χωρίς γεωγραφική δημοσίευση", "unavailable": "μη διαθέσιμο", "missing": "Pin που αφαιρέθηκε", "all": "Επιλογή Pins", "select": "Επίλεξε ένα ενεργό Pin για αυτή τη συμμετοχή.", "area": "Ενεργοποίησε ή τοποθέτησε ένα Pin πριν συνδεθείς.", "done": "Τέλος", "paused": "Σε παύση", "levels": ["Περιφέρεια", "Περιοχή", "Τοπικά", "Γειτονιά"]}, "cs": {"pins": "Piny", "audience": "Geografické publikum", "none": "Bez geografického zveřejnění", "unavailable": "nedostupný", "missing": "Odebraný Pin", "all": "Vybrat Piny", "select": "Pro tuto účast vyberte aktivní Pin.", "area": "Před připojením aktivujte nebo umístěte Pin.", "done": "Hotovo", "paused": "Pozastaveno", "levels": ["Region", "Okres", "Místní", "Sousedství"]}, "sv": {"pins": "Pinnar", "audience": "Geografisk målgrupp", "none": "Ingen geografisk publicering", "unavailable": "inte tillgänglig", "missing": "Borttagen Pin", "all": "Välj Pinnar", "select": "Välj en aktiv Pin för detta deltagande.", "area": "Aktivera eller placera en Pin innan du ansluter.", "done": "Klart", "paused": "Pausad", "levels": ["Region", "Distrikt", "Lokalt", "Grannskap"]}});
  return (strings[Ih().split("-")[0]] ?? strings.en)[key];
}
// Preserve explicitly reviewed subsets from earlier releases. New JOINs use a
// dynamic all-Pin scope; changing a display Pin never modifies this binding.
function topicPinBinding081(record) {
  const pinWorkspace=pins.workspaceId;
  const pinMode=!record || (record.pinWorkspace===pinWorkspace && record.pinMode==='all' && !record.requiresAuthorization) ? 'all' : 'custom';
  return {pinWorkspace,pinMode,pinIds:pinMode==='all'?pins.enabled().map(pin=>pin.id):Ee.pinSelection(record,true)};
}
function allPinsLabel081() {
  return ({en:'All Pins',he:'כל הנעיצות',ru:'Все метки',es:'Todos los pines',pt:'Todos os pinos',hi:'सभी पिन',ja:'すべてのピン',ko:'모든 핀',zh:'所有图钉',de:"Alle Pins",fr:"Tous les Pins",it:"Tutti i Pin",pl:"Wszystkie Piny",uk:"Усі Піни",nl:"Alle Pins",el:"Όλα τα Pin",cs:"Všechny Piny",sv:"Alla Pins"})[Ih().split('-')[0]]??'All Pins';
}
function enrolPinChoices(draft, all=false) {
  const selected = Ee.pinSelection(draft);
  const ids = [...new Set([...selected,...pins.list().map(pin=>pin.id)])];
  const button = id => {
    const pin = pins.get(id), available=!!pins.resolve(id), on=selected.includes(id);
    const name = pin?.name ?? enrolPinText("missing");
    const label = name + (available?"":" · "+enrolPinText("unavailable"));
    return `<button type="button" class="e-chip${on?" on":""}" data-enrol-pin="${K(id)}" aria-pressed="${on}" title="${K(label)}" ${!on && !available?"disabled":""}><bdi>${K(label)}</bdi></button>`;
  };
  const allOn=draft.pinWorkspace===pins.workspaceId && draft.pinMode==='all';
  const allButton=`<button type="button" class="e-chip${allOn?' on':''}" data-enrol-all-pins aria-pressed="${allOn}">${K(allPinsLabel081())}</button>`;
  if (all) return '<div class="oz46-wrap">'+allButton+ids.map(button).join("")+'</div>';
  return `<div class="oz46-row oz49-enrol-pins oz101-pin-choices" dir="${Ih().startsWith("he")?"rtl":"ltr"}"><span>${K(enrolPinText("pins"))}</span><div class="oz46-wrap">${allButton}${ids.map(button).join("")}</div></div>`;
}
function enrolPinAudience(draft) {
  const selected=Ee.pinSelection(draft);
  return selected.map(id=>{
    const known=pins.get(id), effective=pins.resolve(id);
    return {id, name:known?.name??enrolPinText("missing"), cell:effective?.geohash.slice(0,effective.precision)??""};
  });
}
function enrolAudienceKey(draft) {
  return JSON.stringify(enrolPinAudience(draft).map(({id,cell})=>[id,cell]));
}
function enrolAudienceLabel(draft) {
  const choices=enrolPinAudience(draft);
  const levels=enrolPinText("levels");
  const active=choices.filter(pin=>pin.cell).map(pin=>{
    const range=pin.cell.length===3?levels[0]:levels[0]+" – "+levels[pin.cell.length-3];
    return pin.name+" ("+range+")";
  }).join(" · ");
  const paused=choices.filter(pin=>!pin.cell).map(pin=>pin.name).join(" · ");
  return (active || enrolPinText("none"))+(paused?" ("+enrolPinText("paused")+" · "+paused+")":"");
}

class Zx {
  constructor(e, n) {
    this.enrolButton = Q("topic-enrol-chip");
    this.membershipEye = Q("topic-eye").cloneNode(true);
    this.membershipEye.id = "topic-editor-eye";
    Q("v9-enrol-head").append(this.membershipEye);
    this.ws = e, this.spots = n, this.scope = "", this.busy = !1, this.savingInterest = !1, this.expanded = !1, this.editorInterests = "", this.editor = Q("topic-editor"), e.addEventListener("owner", () => {
      Ye().screen === "enrol" && location.replace("#personas"), this.expanded = !1, this.spot = void 0, this.draft = void 0, this.scope = "", Ye().screen === "review" && location.replace("#personas"), this.paint();
    }), e.addEventListener("topic", () => {
      const i = e.owner,
        o = e.selected;
      this.spot || i && o && this.scope === JSON.stringify([i.id, o.source, o.key]) || (this.expanded = !1, this.spot = void 0, this.draft = void 0, this.scope = "", this.paint());
    }), e.addEventListener("change", () => {
      this.expanded && Ye().screen === "enrol" && this.editorInterests !== JSON.stringify(this.ws.interests.map(i => [i.source, i.key, i.label])) && this.paint(), this.syncPresentation();
    });
    pins.addEventListener("change",()=>{
      if (this.expanded && !this.spot && Ye().screen==="enrol") this.paint();
      this.syncPresentation();
    });
    const s = () => this.syncPresentation();
    document.addEventListener('click',event=>{if(Ye().screen==='enrol'&&!this.editor.contains(event.target)&&event.target.closest?.('[data-oz097-owner="topic-editor"],#topic-disconnect'))void this.click(event);});
    Ee.addEventListener("change", s), n.addEventListener("change", s), Q("topic-tune").onclick = () => this.open(), Q("v9-enrol-action").onclick = () => this.open(), Q("topic-unenrol").onclick = () => this.disconnect(), this.enrolButton.onclick = () => this.initialEnrol(), topicEdits053.addEventListener("change",()=>{s();const owner=this.ws.owner,topic=this.ws.selected;if(owner&&topic&&oz097TopicCurrent(owner,topic))oz47RenderTopicBar(owner,topic,true);window.dispatchEvent(new Event('oz:participation-pending'));}), Q("topic-save").onclick = () => void this.toggleSaved(), this.editor.onclick = i => void this.click(i), Od(this.editor, () => {
      const i = this.ws.owner;
      return i && this.draft && !this.busy ? {
        actor: i,
        draft: this.draft
      } : void 0;
    }, () => this.paint(), () => {this.rememberEditor();this.queueEdit();
    }, i => this.msg(i)), e.addEventListener("profile", () => {
      this.expanded && this.paint();
    });
  }
  queueEdit(){
    if(this.spot||this.busy)return;
    const owner=this.ws.owner,topic=this.ws.selected;
    if(!owner||!topic||!this.draft||!Ee.canUpdate(owner.id,topic))return;
    const grant=Ee.record(owner.id,topic), snapshot=bc(this.draft,owner);
    const disclosure=Jn(ro(snapshot,snapshot.personaName??owner.name),owner.id,topic.source==='semantic'?topic.key:undefined,snapshot.badge);
    if(!Mn(disclosure,true)){this.msg("Check the length and values of the selected fields.");return;}
    oz47QueueTopic(owner,topic,grant,snapshot,disclosure);this.msg("");
  }
  async disconnect(){
    const owner=this.ws.owner, topic=this.ws.selected,grant=owner&&topic&&Ee.record(owner.id,topic);
    if(this.busy||!grant?.intended)return;
    this.busy=true;oz101NetworkFeedback();
    try{
      await topicEdits053.disconnect(grant,current=>Ee.disconnect(owner.id,topic,current.revision));
      this.ws.privateTopics.clearDraft(owner,topic);
      if(this.ws.owner===owner&&this.ws.selected===topic){this.close();this.msg("Disconnected from "+topic.label+".");}
    }catch(error){this.msg(error.message);}finally{this.busy=false;this.syncPresentation();}
  }
  async initialEnrol(){
    const owner=this.ws.owner,topic=this.ws.selected,draft=this.draft,spot=this.spot;
    if(!owner||!draft||this.busy||(!spot&&!topic))return;
    if(!spot&&Ee.canUpdate(owner.id,topic))return;
    const snapshot=bc(draft,owner),fields=Jn(ro(snapshot,snapshot.personaName??owner.name),owner.id,!spot&&topic?.source==="semantic"?topic.key:undefined,snapshot.badge);
    if(!Mn(fields,true)){this.msg("Check the length and values of the selected fields.");return;}
    const current=()=>this.draft===draft&&this.ws.owner===owner&&(spot||this.ws.selected===topic)&&this.spot===spot&&Ye().screen==="enrol";
    this.busy=true;this.syncPresentation();
    try{
      if(spot){
        const revision=this.spots.descriptor(spot.id)?.revision;
        if(!revision)throw Error("Waiting for current Spot details.");
        await this.spots.join(spot.id,owner.id,{snapshot,disclosure:ro(snapshot,snapshot.personaName??owner.name)},()=>current()&&this.spots.descriptor(spot.id)?.revision===revision);
        globalThis.OZGTM?.track("spot_joined",{action:"join"});
        rememberEnrolExpressions(owner.id,snapshot);oz103SpotDrafts.delete(JSON.stringify([owner.id,spot.id]));
        if(current()){this.close();location.hash=Ds(spot.id);}
      }else{
        if(!enrolPinAudience(snapshot).some(pin=>pin.cell))throw Error(enrolPinText("select"));
        const revision=Ee.record(owner.id,topic)?.revision??0, identity=await Ee.prepareIdentity(owner.id,topic);
        await Ee.enrol(owner.id,topic,fields,revision,current,identity,snapshot);
        oz100Prejoin.delete(oz100PrejoinKey(owner,topic));
        globalThis.OZGTM?.track("topic_enrolled",{action:"enrol"});
        rememberEnrolExpressions(owner.id,snapshot);
        this.ws.privateTopics.clearDraft(owner,topic);Fe.removeItem("oz.enrol.editor."+owner.id);
        if(current()){this.msg("");this.close();}
      }
    }catch(error){if(current())this.msg(error.message);}finally{this.busy=false;this.syncPresentation();}
  }
  msg(e) {
    Q("topic-message").textContent = e, Q("enrol-message").textContent = e, e && Ye().screen !== "enrol" && ct(e);
  }
  open(e) {
    const n = this.ws.owner,
      s = this.ws.selected;
    if (!n || !e && !s) return;
    if (e && oz54MemberSpot(this.spots,e,n.id)) {
      location.hash = Bg(e.id);
      return;
    }
    const i = !e && s ? Ee.record(n.id, s) : void 0;
    if (!e && !Ee.available) {
      this.msg(Ee.error || "Participation is unavailable. Try again after OZ opens.");
      return;
    }
    if (!e && s && !i?.intended && !pins.enabled().length) {
      this.msg(this.areaMessage()), location.hash = "#area", history.replaceState({
        ...history.state,
        ozAreaReturn: $n(s)
      }, "");
      return;
    }
    const spotGrant = e && this.spots.relation(e.id, n.id)?.grant;
    this.msg("");
    this.spot = e;
    this.scope = !e && s ? JSON.stringify([n.id, s.source, s.key]) : "";
    if (i?.intended) this.draft = topicEditorSnapshot(i);
    else if (spotGrant) this.draft = On(spotGrant.snapshot);
    else if (e) {this.draft = oo(n, this.ws.interests);this.draft.roles=[...oz103SpotDraft(n,e.id)];}
    else {this.draft = newTopicEditorSnapshot(n, this.ws.interests);
      const prospective=oz100PrejoinDraft(n,s);this.draft.presentation=prospective.presentation;this.draft.roles=[...prospective.roles];
    }
    if (!i?.intended && !spotGrant) { this.draft.relevantsEnabled = true; this.draft.relevants = []; }
    !e && !i?.intended && s?.source === "semantic" && (this.draft.badge = pd(n.id, s.key)?.id), !e && Object.assign(this.draft,topicPinBinding081(i?.intended?oz47PendingSnapshot(i)??i:undefined)), this.expanded = !0, this.rememberEditor(), this.paint(), location.hash = "enrol", history.replaceState({
      ...history.state,
      ozSpotEnrolReturn: e ? Ds(e.id) : void 0
    }, ""), requestAnimationFrame(() => {
      Gt(), Q("v9-enrol-head").querySelector("h2")?.focus();
    }), !e && history.state?.resumeDraft === this.scope && (history.replaceState({
      ...history.state,
      resumeDraft: void 0
    }, ""), this.editor.querySelector("[data-resume]")?.click());
  }
  rememberEditor() {
    const e = this.ws.owner?.id,
      n = this.ws.selected;
    if (!e || !this.draft || !n && !this.spot) return;
    if(!this.spot&&Ee.canUpdate(e,n))return;
    const s = this.spot ? this.spots.descriptor(this.spot.id)?.revision : n ? Ee.record(e, n)?.revision : 0;
    Fe.setItem("oz.enrol.editor." + e, JSON.stringify({
      owner: e,
      draft: this.draft,
      target: n,
      spot: this.spot,
      revision: s ?? 0
    }));
  }
  reopenEditor(e) {
    const n = this.ws.owner;
    if (!n) return !1;
    if(e==="enrol"&&!history.state?.ozSpotEnrolReturn&&this.ws.selected&&Ee.canUpdate(n.id,this.ws.selected)){this.open();return true;}
    try {
      const s = JSON.parse(Fe.getItem("oz.enrol.editor." + n.id) ?? "null");
      if (!s || s.owner !== n.id || !Go(s.draft)) return !1;
      const i = s.target,
        o = s.spot,
        r = o && this.spots.descriptor(o.id);
      return o && (!r || this.spots.relation(o.id, n.id)?.deleted) || !o && (!i || i.key !== this.ws.selected?.key || i.source !== this.ws.selected?.source) || (o ? r.revision : Ee.record(n.id, i)?.revision ?? 0) !== s.revision ? !1 : (this.spot = o, this.scope = o ? "" : JSON.stringify([n.id, i.source, i.key]), this.expanded = !0, this.draft = On(s.draft), !o && Object.assign(this.draft,topicPinBinding081(s.draft)), this.paint(), e === "review" && (history.replaceState(history.state, "", "#enrol"), window.dispatchEvent(new HashChangeEvent("hashchange", {
        oldURL: location.href,
        newURL: location.href
      }))), !0);
    } catch {
      return qt("ENROL editor"), !1;
    }
  }
  close() {
    const e = this.spot;
    const active=this.ws.owner&&this.ws.selected&&Ee.record(this.ws.owner.id,this.ws.selected);
    if(!this.spot&&!active?.intended&&this.ws.owner&&this.ws.selected&&this.draft&&this.scope===oz100PrejoinKey(this.ws.owner,this.ws.selected)){
      oz100Prejoin.set(this.scope,{presentation:this.draft.presentation,roles:[...this.draft.roles]});
    }
    if (this.ws.owner && Fe.removeItem("oz.enrol.editor." + this.ws.owner.id), this.spot = void 0, this.draft = void 0, this.expanded = !1, this.paint(), Ye().screen === "enrol") {
      const n = this.ws.selected;
      location.hash = e ? Ds(e.id) : n ? $n(n) : "#explore";
    }
  }
  paint() {
    const e = this.ws.owner,
      n = this.spot,
      s = this.ws.selected,
      i = this.draft,
      o = !!(i && e && (s || n) && this.expanded),
      a = !!(!n && e && s ? Ee.record(e.id, s) : void 0)?.intended,
      title = n?.title??s?.label,
      c = a ? ui053("update") : ui053("join");
    if (Q("v9-enrol-head").querySelector("h2").textContent = title??c, Q("enrol").setAttribute("aria-label", title ? c+" · "+title : c), this.editor.hidden = !o, Q("topic-tune").setAttribute("aria-expanded", String(o)), Q("v9-enrol-action").setAttribute("aria-expanded", String(o)), !o) {
      this.editor.replaceChildren();
      return;
    }
    this.editorInterests = JSON.stringify(this.ws.interests.map(l => [l.source, l.key, l.label])), this.editor.innerHTML = $d(i, e, n ? {
      spot: !0,
      key: n.id,
      label: n.title
    } : s, this.ws.interests, !!(!n && s && Ee.canUpdate(e.id, s)), n ? "Direct Spot listeners · persistent participation" : Ee.state(e.id, s), !1, !n && s?.source === "semantic" ? pd(e.id, s.key) : void 0, a), !a && !n && s && this.ws.privateTopics.readDraft(e, s) && this.editor.querySelector(".oz46-screen-title")?.insertAdjacentHTML("afterend", '<button class="e-quiet oz46-resume" data-resume>Resume ★</button>');
    (Q('device').hasAttribute('data-oz-hud')?Q('v9-enrol-head'):this.editor.querySelector('.oz061-enrol-action-slot'))?.append(this.enrolButton);
    this.syncPresentation();
  }
  syncPresentation() {
    const e = Ye().screen,
      n = this.ws.owner,
      s = this.ws.selected;
    if(this.expanded&&n){
      const grant=!this.spot&&s&&Ee.record(n.id,s), editable=!!grant&&Ee.canUpdate(n.id,s);
      const chip=this.enrolButton, pending=Q("topic-pending"), star=Q("topic-editor-star");
      chip.hidden=editable;chip.disabled=this.busy;chip.textContent=ui053("acceptJoin");
      const member=this.spot?oz54MemberSpot(this.spots,this.spot,n.id):editable;
      renderMembership061(this.membershipEye,member,this.spot?Rd(this.spots,this.spot.id,n.id):s?Ee.state(n.id,s):"");
      pending.hidden=!editable||!topicEdits053.local(grant);pending.title=ui053("pending");pending.setAttribute("aria-label",pending.title);
      star.hidden=!!this.spot;star.setAttribute("aria-label",editable?ui053("saveTopic"):ui067("savePrivateDraft"));
      star.textContent=editable&&this.ws.interests.some(item=>fn(item)===fn(s))?"★":"☆";
      star.onclick=()=>{if(!s||this.busy)return;if(editable)this.toggleSaved().then(()=>this.syncPresentation());else{this.ws.privateTopics.writeDraft(n,{target:s,revision:grant?.revision??0,draft:this.draft});this.msg(ui067("privateDraftSaved"));this.paint();}};
    }
  }
  areaMessage(){return enrolPinText("area");}
  async click(e) {
    const n = e.target.closest("button"),
      s = this.draft,
      i = this.spot ? void 0 : this.ws.selected,
      o = this.ws.owner;
    if (!(!n || !s || !o || this.busy)) {
      if (i && (n.dataset.enrolPin || n.hasAttribute("data-enrol-all-pins") || n.hasAttribute("data-enrol-pins-more"))) {
        const toggle = (id,selectAll=false) => {
          if (this.draft!==s || this.spot || this.ws.owner?.id!==o.id) return;
          const ids=Ee.pinSelection(s), enabled=pins.enabled().map(pin=>pin.id);
          if (!selectAll && !ids.includes(id) && !pins.resolve(id)) return;
          const next=selectAll?enabled:ids.includes(id)?ids.filter(item=>item!==id):[...ids,id];
          s.pinWorkspace=pins.workspaceId;
          s.pinMode=selectAll || (enabled.length>0 && enabled.every(pin=>next.includes(pin)))?'all':'custom';
          s.pinIds=s.pinMode==='all'?enabled:next;
          this.rememberEditor();this.queueEdit();
        };
        const selector=button=>button.hasAttribute('data-enrol-all-pins')?'[data-enrol-all-pins]':'[data-enrol-pin="'+CSS.escape(button.dataset.enrolPin)+'"]';
        if (n.dataset.enrolPin || n.hasAttribute('data-enrol-all-pins')) {
          toggle(n.dataset.enrolPin,n.hasAttribute('data-enrol-all-pins')); this.paint();
          this.editor.querySelector(selector(n))?.focus({preventScroll:true});
        } else {
          const dialog=oz46Dialog(n,enrolPinText("all"),enrolPinChoices(s,true),(button,layer)=>{
            if (!button.dataset.enrolPin && !button.hasAttribute('data-enrol-all-pins')) return;
            toggle(button.dataset.enrolPin,button.hasAttribute('data-enrol-all-pins'));
            layer.querySelector(".oz46-dialog-body").innerHTML=enrolPinChoices(s,true);
            layer.querySelector(selector(button))?.focus({preventScroll:true});
          });
          dialog.dir=Ih().startsWith("he")?"rtl":"ltr";
          dialog.querySelector("[data-oz46-close]").textContent=enrolPinText("done");
          dialog.addEventListener("close",()=>{if(this.draft===s) this.paint();},{once:true});
        }
        return;
      }
      if(i&&n.id==="topic-disconnect"){await this.disconnect();return;}
      if (n.hasAttribute("data-cancel")) {
        this.close();
        return;
      }
      if (i && n.hasAttribute("data-draft")) {
        this.ws.privateTopics.writeDraft(o, {
          target: i,
          revision: Ee.record(o.id, i)?.revision ?? 0,
          draft: s
        }), this.msg(ui067("privateDraftSaved")), this.paint();
        return;
      }
      if (i && n.hasAttribute("data-resume")) {
        try {
          const r = this.ws.privateTopics.readDraft(o, i);
          if (!r || r.revision !== (Ee.record(o.id, i)?.revision ?? 0)) throw Error();
          this.draft = On(r.draft), Object.assign(this.draft,topicPinBinding081(r.draft)), this.rememberEditor(), this.paint();
        } catch {
          this.msg("The effective grant changed. Start from its current fields.");
        }
        return;
      }
    }
  }
  async toggleSaved() {
    const e = this.ws.owner,
      n = this.ws.selected;
    if (!e || !n || this.ws.interestsOwner !== e.id || this.savingInterest) return;
    const s = Q("topic-save");
    this.savingInterest = !0, s.disabled = !0;
    try {
      const i = !this.ws.interests.some(o => fn(o) === fn(n));
      await this.ws.setSaved(e, n, i), this.ws.owner?.id === e.id && ct(i ? "Interest saved privately." : "Interest removed.");
    } catch (i) {
      ct(i.message);
    } finally {
      this.savingInterest = !1, s.disabled = this.ws.interestsOwner !== this.ws.owner?.id;
    }
  }
  returnFrom(){if(!this.busy)this.close();}
  route(screen) {
    if((screen==="enrol"||screen==="review")&&!this.expanded&&this.reopenEditor(screen))return;
    if(screen==="review"){
      location.replace(this.expanded?"#enrol":history.state?.origin?.startsWith("#topic/")?history.state.origin:"#explore");
      return;
    }
    if(screen==="enrol"&&!this.expanded){
      const previous=history.state?.ozSpotEnrolReturn,topic=this.ws.selected;
      location.replace(typeof previous==="string"&&Ye(previous).screen==="spot-detail"?previous:topic?$n(topic):"#explore");
      return;
    }
    if(screen!=="enrol"&&this.expanded)this.close();
  }
}

function Yx(t, e, n) {
  return e.includes(n) ? e.filter(s => s !== n) : Sh[t].selfMax === 1 ? [n] : [...e, n];
}

function ih(t) {
  return W0.map(e => {
    const n = t[e] ?? [],
      s = kh(e, n),
      i = n.filter(r => !s.some(a => a.id === r)).map(r => ({
        id: r,
        label: ['gender','age','relationship'].includes(e) ? Fc(e, r) : lu(e, r)
      })),
      o = r => {
        const a = n.includes(r.id),
          c = e === "gender" && n.length > 0 && r.id === Ms !== n.includes(Ms),
          l = e === "relationship" && En([...n, r.id]);
        return Ai(r, a, {
          self: e,
          value: r.id
        }, !1, !a && !!(c || l));
      };
    return `<fieldset class="oz-identity-field"><legend>${K(profileFacetName(e))}</legend>${pn([...s.filter(r => r.id !== Ms), ...i].map(o).join(""), !1, !0)}
      ${e === "gender" ? `<span class="oz-pick-kind">${K(profileText("participantKind"))}</span>${pn(o(fixedUiOption("gender", J0("gender", Ms))), !1, !0)}${n.length ? `<small class="pf-empty">${n.includes(Ms) ? K(fixedNotice(Ih(), "clearAI")) : K(fixedNotice(Ih(), "clearGender"))}</small>` : ""}` : ""}
      ${e === "relationship" && En(n) ? `<small role="alert">${K(fixedValidationMessage(Ih(), En(n)))}</small>` : ""}</fieldset>`;
  }).join("");
}

function Qx(t) {
  return {
    gender: t?.gender ? [ud("gender", t.gender)] : [],
    age: t?.age ? [ud("age", t.age)] : [],
    relationship: [...(t?.fields006b?.values.relationship ?? [])]
  };
}

const Ct = (t, e, n, s, i = 0, o) => ({
    family: t,
    owner: e,
    id: n,
    v: 1,
    rev: i,
    value: s,
    ...(o ? {
      parent: o
    } : {})
  }),
  Tn = t => JSON.stringify([t.family, t.owner, t.parent ?? "", t.id]),
  zt = t => !!t && typeof t == "object" && !Array.isArray(t),
  Hs = t => typeof t == "string" && /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(t) && !["__proto__", "constructor", "prototype"].includes(t),
  mn = t => typeof t == "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(t),
  Xt = t => typeof t == "string" && t.length > 0,
  on = t => Array.isArray(t) && t.every(e => typeof e == "string"),
  ht = t => Number.isSafeInteger(t) && t >= 0;

function Xe(t, e = "invalid record") {
  if (!t) throw Error(e);
}

function Lc(t, e = 0) {
  if (Xe(e < 100, "unsupported nesting"), !(t == null || typeof t == "string" || typeof t == "boolean" || typeof t == "number" && Number.isFinite(t))) {
    Xe(typeof t == "object" && (Array.isArray(t) || Object.getPrototypeOf(t) === Object.prototype || Object.getPrototypeOf(t) === null), "non-JSON or protected value");
    for (const [n, s] of Object.entries(t)) Xe(!/^(?:__proto__|prototype|constructor|privateKey|signer|decryptor|password|secret|credentials?|brokerPassword|accessToken|refreshToken|sessionToken|apiKey)$/i.test(n), "protected field"), Lc(s, e + 1);
  }
}

function yr(t) {
  return typeof t == "string" && t.length <= 12e3 && t.startsWith("#") && !/[\r\n\0]/.test(t) && (Ye(t).screen !== "live" || t === "#live" || t === "#");
}

function Ma(t) {
  return Ln(t), !0;
}

function oh(t) {
  return zt(t) && ["interests", "spots"].every(e => Array.isArray(t[e]) && t[e].every(n => Xt(n.id) && typeof n.label == "string"));
}

const Xx = ["private", "block", "retired", "intro", "chat", "message", "signal", "game", "seen", "outbox"];

async function ys(t) {
  Xe(zt(t) && t.v === 1, "unsupported record version"), Xe(Xt(t.family) && Xt(t.id) && t.id.length <= 12e3 && !["__proto__", "constructor", "prototype"].includes(t.id) && (t.owner === "" || Hs(t.owner)) && ht(t.rev), "invalid record identity"), Xe(t.parent === void 0 || mn(t.parent), "invalid parent"), Lc(t.value);
  const e = t.value,
    n = t.id,
    s = t.owner;
  if (t.deleted) {
    Xe(t.family === "browser" && uo(n, s) && e === null, "invalid deletion");
    return;
  }
  switch (t.family) {
    case "pins":
      Xe(!s && n === "workspace" && pins.validPrivate(e), "invalid private Pin configuration");
      return;
    case "persona":
      Xe(Hs(s) && s === n && e?.id === n && Xt(e.name) && e.name.length <= 256 && !/[\p{Cc}\p{Bidi_Control}]/u.test(e.name));
      return;
    case "profile":
      Xe(s === n && zt(e) && (!e.id || e.id === s) && Xt(e.name) && e.name.length <= 256 && Za("gender", e.gender) && Za("age", e.age) && (e.fields006b === void 0 || Gs(e.fields006b)) && ["iam", "want", "emojis"].every(i => e[i] === void 0 || on(e[i])));
      return;
    case "interest":
      Xe(!!s), await Lo(e), Xe(n === e.source + ":" + e.key);
      return;
    case "interest-removed":
      Xe(!!s && /^(text|semantic):./.test(n) && ht(e));
      return;
    case "filters":
      Xe(!!s && n === s), Q0(e);
      return;
    case "selection":
      Xe(!s && n === "foreground" && Hs(e));
      return;
    case "browser":
      {
        const i = uo(n, s);
        Xe(i, "unknown preference or owner"), Xe(i === "text" ? typeof e == "string" : zt(e) || Array.isArray(e));
        const o = s && xh.find(r => r.storage !== "settings" && r.owns(n, s));
        if (o && (Ya({
          id: s
        }, o.name, {
          key: n,
          encoding: o.encoding,
          value: e
        }), o.name === "topicDrafts" && (await Lo(e.target)), ["privateSpotDrafts", "spotComposer"].includes(o.name) && e.persona !== void 0 && Xe(e.persona === s)), n.startsWith("oz.enrol.editor.") && (Xe(e.owner === s && Go(e.draft)), e.target && (await Lo(e.target)), e.spot && Xe(Os(e.spot.id))), n.startsWith("oz.profile.draft.") && Xe(typeof e.name == "string" && typeof e.base == "string" && zt(e.personal) && Object.values(e.personal).every(on) && on(e.emojis) && on(e.iam) && on(e.want)), n.startsWith("oz.profile.new.") && Xe(typeof e.name == "string" && zt(e.creating) && Object.values(e.creating).every(on)), n.startsWith("oz.tabs.") && Xe(Object.values(e).every(yr)), n.startsWith("oz.navigator.trail.")) {
          const r = a => zt(a) && typeof a.id == "string" && typeof a.query == "string" && typeof a.focus == "string" && Number.isFinite(a.scroll);
          Xe(r(e.frame) && Array.isArray(e.stack) && e.stack.every(r) && Array.isArray(e.frames) && e.frames.every(r));
        }
        n.startsWith("oz.view.") && (Xe(e.owner === s && yr(e.hash) && ht(e.top)), e.selected && (await Lo(e.selected))), n === "oz.questions.visit" && Xe(Hs(e.owner) && yr(e.origin)), n === "oz.geo.active-area" && Xe(Y0(e.geohash) && ["manual", "device"].includes(e.source)), n.startsWith("oz.spot.coverage.") && Xe(Array.isArray(e) && e.every(r => [3, 4, 5, 6].includes(r))), n === "oz.spot.activity" && Xe(Array.isArray(e) && e.every(r => Os(r.id) && ht(r.at) && typeof r.text == "string")), n.startsWith("oz.spots.view.") && Xe(["my", "member", "online"].includes(e.mode) && ["list", "radar"].includes(e.view) && [3, 4, 5, 6].includes(e.range));
        return;
      }
    case "grant":
      Xe(!!s && zt(e) && e.persona === s && n === e.id && n === JSON.stringify([s, e.topic?.source, e.topic?.key]), "incorrect grant owner or Topic binding"), Xe(e.authorization === G0 && e.workspace === "local" && e.scope === "public-topic", "unsupported grant version or scope"), Xe(!("identity" in e) && !("requiresAuthorization" in e) && Xt(e.operation) && typeof e.intended == "boolean" && ht(e.approvedAt) && e.approvedAt <= Date.now() && ht(e.expires) && (e.expires === Number.MAX_SAFE_INTEGER || e.expires - e.approvedAt === Z0) && ht(e.revision) && e.revision > 0 && ht(e.sequence) && zt(e.disclosure) && Mn(e.disclosure) && (e.enrolSnapshot === void 0 || Go(e.enrolSnapshot)), "invalid grant authorization or disclosure"), await Lo(e.topic);
      return;
    case "own-spot":
      Xe(!!s && e?.persona === s && Os(n) && e.id === n && !e.identity && typeof e.title == "string" && typeof e.intended == "boolean" && ht(e.revision) && ["IRL", "VIRTUAL"].includes(e.mode) && (!e.creator || Go(e.creator.snapshot) && Mn(e.creator.disclosure, !0)));
      return;
    case "spot":
      Xe(!s && Os(n) && e?.id === n && !e.carrier && ht(e.lastSeen) && zt(e.routes) && (e.carriers === void 0 || zt(e.carriers))), Xe(Object.values(e.routes).every(ht) && Object.values(e.carriers ?? {}).every(i => ht(i.at) && ht(i.seq))), e.descriptor && Xe(e.descriptor.id === n && (await _0(e.descriptor)), "invalid signed Spot descriptor"), e.legacy && Xe(e.legacy.key === n && ht(e.legacy.at) && Xt(e.legacy.token));
      return;
    case "spot-link":
      Xe(!!s && Os(n) && e?.id === n && e.persona === s && e.key === JSON.stringify([s, n]) && !e.author && !e.identity && ["participant", "exited", "observer", "ignore"].includes(e.state) && typeof e.saved == "boolean" && ht(e.rev) && (!e.hiddenRefs || on(e.hiddenRefs)) && (!e.follows || on(e.follows)) && (!e.grant || Go(e.grant.snapshot) && Mn(e.grant.disclosure, !0))), e.imported && (await ys(Ct("own-spot", s, n, e.imported)));
      return;
    case "peer":
      Xe(s && e?.owner === s && e.context === n && e.event && uu(e.event) === n && Xt(e.peerKey) && Xt(e.handle) && ht(e.lastSeen) && ht(e.firstSeen) && ht(e.event.at) && ht(e.event.sequence) && ht(e.event.revision) && on(e.event.roles) && on(e.event.relevants) && ["upsert", "withdraw"].includes(e.event.action) && Array.isArray(e.previous) && e.previous.every(i => Xt(i.label) && typeof i.value == "string" && ht(i.at)));
      return;
    case "replay":
      Xe(!s && ht(e?.sequence) && ht(e.revision) && ht(e.until));
      return;
    case "catalog":
      Xe(!s && e?.entry?.id === n && typeof e.bytes == "string" && typeof e.enabled == "boolean" && /^[a-f0-9]{64}$/.test(e.entry?.descriptor?.hash) && ht(e.entry.descriptor.size));
      return;
    case "catalog-latest":
      Xe(!s && n === "latest" && Xt(e));
      return;
    case "private":
      Xe(s && s === n && e?.v === 1 && ht(e.seq));
      return;
    case "intro-choices":
      {
        if (Xe(/^intro\/[a-f0-9]{64}$/.test(n) && zt(e) && typeof e.raw == "string"), e.name) {
          const i = ["intro.settings.rc10." + s + ".sender", "intro.settings.rc10." + s + ".recipient"].includes(e.name),
            o = e.name.startsWith("intro.draft.rc10.") ? JSON.parse(e.name.slice(17)) : void 0;
          Xe(s && (i || Array.isArray(o) && o.length === 3 && o[0] === s && ["sender", "recipient"].includes(o[1])) && (await Kc(e.name)) === n);
        } else Xe(!s);
        if (e.raw) {
          const i = JSON.parse(e.raw);
          Lc(i), Xe(i.version === 1 && ["anonymous", "persona"].includes(i.presentation) && ["fields", "interests", "spots", "roles", "moods", "intentions", "emojis"].every(o => on(i[o])));
        }
        return;
      }
    case "intro":
      Xe(s && mn(n) && e?.id === n && Xt(e.peerKey) && typeof e.peerName == "string" && Sr(e.local) && Sr(e.remote) && e.local.server === e.remote.server && ["sent", "received"].includes(e.direction) && ["pending", "accepted", "declined", "canceled", "unavailable"].includes(e.status) && ht(e.at) && typeof e.delivery == "string" && (!e.card || Ma(e.card)) && (!e.responseCard || Ma(e.responseCard)));
      return;
    case "chat":
      Xe(s && mn(n) && e?.id === n && mn(e.requestId) && Xt(e.peerKey) && typeof e.peerName == "string" && typeof e.active == "boolean" && Ma(e.ownCard) && Ma(e.peerCard) && go(e.ownHud) && go(e.peerHud) && ht(e.at) && ht(e.ownHudRevision) && ht(e.peerHudRevision) && zt(e.draft) && (!e.draft.text || typeof e.draft.text == "string") && on(e.openedIds) && (!e.pendingIds || on(e.pendingIds)) && (!e.removedIds || zt(e.removedIds) && Object.values(e.removedIds).every(ht)) && (!e.ownContexts || oh(e.ownContexts)) && (!e.peerContexts || oh(e.peerContexts)));
      return;
    case "message":
      Xe(s && mn(t.parent) && mn(n) && e?.id === n && typeof e.mine == "boolean" && ht(e.at) && Xt(e.delivery)), dc({
        text: e.text,
        ...(e.topic !== void 0 ? {
          topic: e.topic
        } : {}),
        ...(e.spot !== void 0 ? {
          spot: e.spot
        } : {}),
        ...(e.url ? {
          url: e.url
        } : {}),
        ...(e.format ? {
          format: e.format
        } : {}),
        ...(e.reply ? {
          reply: e.reply
        } : {})
      });
      return;
    case "signal":
      Xe(s && mn(t.parent) && e?.id === n && mn(n) && ["poke", "ping", "pong"].includes(e.kind) && ht(e.at) && typeof e.mine == "boolean");
      return;
    case "game":
      Xe(s && mn(t.parent) && zt(e) && Array.isArray(e.invites) && e.invites.every(i => mn(i.id) && typeof i.mine == "boolean" && ["pending", "dismissed", "done", "unavailable"].includes(i.state)));
      return;
    case "block":
      Xe(s && Array.isArray(e) && e.every(i => ht(i.from) && on(i.aliases) && (i.through == null || ht(i.through) && i.through >= i.from)));
      return;
    case "seen":
      Xe(s && typeof e == "string");
      return;
    case "retired":
      Xe(s && mn(n) && ht(e));
      return;
    case "outbox":
      Xe(s && e?.event?.id === n && mn(n) && Rh(e.event) && Xt(e.delivery)), e.event.kind === "message" && (e.event.data?.topic !== void 0 || e.event.data?.spot !== void 0) && dc(e.event.data);
      return;
    default:
      throw Error("unsupported record family");
  }
}

function v0(t, e) {
  if (t.family !== "browser" || !t.id.startsWith("oz-v9:deep:") || !zt(t.value) || !Hs(t.owner)) return;
  const n = xh.find(i => i.name === "questionnaires");
  if (!n.owns(t.id, t.owner)) return;
  const s = {
    ...t.value,
    results: {},
    seeds: {},
    draft: null
  };
  for (const [i, o] of Object.entries(t.value.seeds ?? {})) ht(o) ? s.seeds[i] = o : e();
  (!zt(t.value.seeds) || !zt(t.value.results)) && e();
  for (const [i, o] of Object.entries(t.value.results ?? {})) try {
    const r = {
      ...s,
      results: {
        [i]: o
      }
    };
    Lc(r), Ya({
      id: t.owner
    }, n.name, {
      key: t.id,
      encoding: "json",
      value: r
    }), s.results[i] = o;
  } catch {
    e();
  }
  if (t.value.draft != null) try {
    const i = {
      ...s,
      draft: t.value.draft
    };
    Ya({
      id: t.owner
    }, n.name, {
      key: t.id,
      encoding: "json",
      value: i
    }), s.draft = t.value.draft;
  } catch {
    e();
  }
  return {
    ...t,
    value: s
  };
}

class y0 {
  constructor() {
    this.counts = Object.create(null);
  }
  add(e, n) {
    const s = e + " · " + n;
    this.counts[s] = (this.counts[s] ?? 0) + 1;
  }
  get count() {
    return Object.values(this.counts).reduce((e, n) => e + n, 0);
  }
  text() {
    return Object.entries(this.counts).map(([e, n]) => e + " (" + n + ")").join(", ");
  }
}

async function rh(t, e, n, s) {
  const i = await t;
  await new Promise((o, r) => {
    const a = i.transaction(e),
      c = a.objectStore(e),
      l = c.getAllKeys();
    l.onsuccess = () => {
      for (const d of l.result) {
        const u = c.get(d);
        u.onsuccess = () => {
          try {
            n(d, u.result);
          } catch {
            s();
          }
        }, u.onerror = h => {
          h.preventDefault(), h.stopPropagation(), s();
        };
      }
    }, a.oncomplete = () => o(), a.onabort = () => r(a.error);
  });
}

async function ah(t, e, n, s) {
  const i = await t;
  await new Promise((o, r) => {
    const a = i.transaction(e, "readwrite"),
      c = a.objectStore(e);
    s === void 0 ? c.put(n) : c.put(n, s), a.oncomplete = () => o(), a.onabort = () => r(a.error);
  });
}

function e1(t) {
  const e = [];
  for (let n = 0; n < t.length; n += 16384) e.push(String.fromCharCode(...t.subarray(n, n + 16384)));
  return btoa(e.join(""));
}

function Hi(t, ...e) {
  return Object.fromEntries(Object.entries(t).filter(([n]) => !e.includes(n)));
}

function Jo(t) {
  return typeof t == "string" ? JSON.parse(t) : t;
}

async function ch(t, e) {
  const n = new y0(),
    s = [],
    i = new Map();
  (await Eh()) || n.add("browser", "durable write failed");
  const o = m => {
      s.push(m);
    },
    r = async (m, g) => {
      try {
        await g();
      } catch {
        n.add(m, "store unreadable");
      }
    },
    a = (m, g) => {
      try {
        g();
      } catch {
        n.add(m, "unreadable record");
      }
    },
    c = new Map();
  await r("settings", () => rh(kr, "settings", (m, g) => c.set(m, g), () => n.add("settings", "read failed")));
  const l = m => {
    if (!Hs(m?.id) || typeof m.name != "string") throw Error();
    (!e || m.id === e) && i.set(m.id, m.name);
  };
  c.has("defaultPersona") && a("persona", () => l(c.get("defaultPersona"))), c.has("live.personas") && a("persona", () => {
    for (const m of Jo(c.get("live.personas"))) a("persona", () => l(m));
  });
  for (const m of t.owners) i.has(m.id) || a("persona", () => l(m));
  for (const [m, g] of c) {
    if (!m.startsWith("live.persona.profile.")) continue;
    const f = m.slice(21);
    i.has(f) || e && e !== f || a("persona", () => {
      const b = Jo(g);
      l({
        id: f,
        name: b.name
      }), n.add("persona", "recovered from owned profile outside roster");
    });
  }
  const d = c.get("live.foreground");
  if (!e) a("pins", () => o(Ct("pins", "", "workspace", pins.exportPrivate())));
  !e && d && o(Ct("selection", "", "foreground", d));
  for (const [m, g] of i) {
    o(Ct("persona", m, m, {
      id: m,
      name: g
    }));
    const f = "live.persona.profile." + m,
      b = "live.interests." + m,
      k = "live.persona.filters.006b." + m,
      w = I => c.get("oz.memory.clock." + I) ?? 0;
    c.has(f) && a("profile", () => o(Ct("profile", m, m, Jo(c.get(f)), w(f)))), c.has(k) && a("filters", () => o(Ct("filters", m, m, Jo(c.get(k)), w(k)))), c.has(b) && a("interest", () => {
      for (const I of Jo(c.get(b))) a("interest", () => o(Ct("interest", m, I.source + ":" + I.key, I, w(b))));
    });
    for (const [I, $] of c) I.startsWith("oz.removed.interest." + m + ".") && o(Ct("interest-removed", m, I.slice(("oz.removed.interest." + m + ".").length), $, $));
  }
  const u = [];
  for (const [m, g, f] of [[eo, "grants", "grant"], [eo, "spots", "own-spot"], [Qa, "links", "spot-link"], [Qa, "memory", "spot"], [eo, "replay", "replay"]]) e && f === "replay" || u.push(r(f, () => rh(m, g, (b, k) => {
    const w = k.persona ?? "";
    if (w && !i.has(w)) {
      e || n.add(f, "missing Persona");
      return;
    }
    const I = Hi(k, "identity", "author", "carrier", "carriers", "requiresAuthorization", "recoveryState", "recoveryOnly");
    I.imported && (I.imported = Hi(I.imported, "identity", "author", "requiresAuthorization")), f === "spot-link" && k.recoveryState && (I.state = k.recoveryState), o(Ct(f, w, k.id ?? b, I, k.rev ?? k.revision ?? k.lastSeen ?? k.sequence ?? 0));
  }, () => n.add(f, "read failed"))));
  {
    u.push(r("peer", () => vv(m => {
      i.has(m.owner) ? o(Ct("peer", m.owner, m.context, Hi(m, "recoveryOnly"), m.event.sequence)) : e || n.add("peer", "missing Persona");
    }, () => n.add("peer", "unreadable encrypted record"))));
    for (const m of i.keys()) u.push(r("private", async () => {
      const g = await navigator.locks.request("oz-private-txn/" + m, () => js(m));
      if (g) {
        if (g.v !== 1) {
          n.add("private", "unsupported owner vault");
          return;
        }
        o(Ct("private", m, m, {
          v: 1,
          seq: g.seq,
          version11: g.version11 ?? !1
        }));
        for (const [f, b] of [["requests", "intro"], ["blocks", "block"], ["out", "outbox"], ["seen", "seen"], ["retired", "retired"]]) g[f] && a(b, () => {
          for (const [k, w] of Object.entries(g[f])) a(b, () => {
            const I = b === "outbox" ? Hi(w, "held") : b === "intro" ? Hi(w, "recovered") : w,
              $ = b === "intro" ? I.changedAt ?? I.at : b === "outbox" ? I.event.seq : b === "retired" ? I : 0;
            o(Ct(b, m, k, I, $));
          });
        });
        a("chat", () => {
          for (const [f, b] of Object.entries(g.convs)) {
            a("chat", () => o(Ct("chat", m, f, Hi(b, "messages", "signals", "games"), b.changedAt ?? b.at)));
            for (const [k, w] of [["messages", "message"], ["signals", "signal"]]) a(w, () => {
              for (const [I, $] of (b[k] ?? []).entries()) a(w, () => o({
                ...Ct(w, m, $.id, $, $.changedAt ?? $.at, f),
                order: I
              }));
            });
            a("game", () => {
              for (const [k, w] of Object.entries(b.games ?? {})) o(Ct("game", m, k, w, b.changedAt ?? 0, f));
            });
          }
        });
      }
    }));
    u.push(r("intro-choices", async () => {
      const m = new Map();
      for (const g of i.keys()) {
        const f = ["intro.settings.rc10." + g + ".sender", "intro.settings.rc10." + g + ".recipient"],
          b = await js(g).catch(() => {});
        for (const k of Object.values(b?.requests ?? {})) k?.id && f.push("intro.draft.rc10." + JSON.stringify([g, "recipient", k.id]));
        for (const k of f) m.set(await Kc(k), {
          name: k,
          owner: g
        });
      }
      for (const g of await yv()) try {
        const f = await js(g),
          b = await js("binding/" + g),
          k = b?.name ?? m.get(g)?.name,
          w = m.get(g)?.owner ?? (k?.startsWith("intro.draft.rc10.") ? JSON.parse(k.slice(17))[0] : "");
        if (e && w !== e) continue;
        if (w && !i.has(w)) {
          n.add("intro-choices", "missing Persona");
          continue;
        }
        o(Ct("intro-choices", w, g, {
          raw: f,
          ...(k ? {
            name: k
          } : {})
        }, b?.at ?? 0)), k || n.add("intro-choices", "legacy draft retained by original opaque binding");
      } catch {
        n.add("intro-choices", "unreadable sealed draft");
      }
    })), e || u.push(r("catalog", async () => {
      const m = await gs;
      for (const f of await m.installed()) try {
        const {
          bytes: b
        } = await m.reopen(f);
        o(Ct("catalog", "", f.id, {
          entry: f,
          bytes: e1(new Uint8Array(b)),
          enabled: await m.enabled(f.id)
        }));
      } catch {
        n.add("catalog", "installed package unreadable");
      }
      const g = await m.transaction("readonly", f => f.get("latest"));
      g?.id && o(Ct("catalog-latest", "", "latest", g.id));
    }));
  }
  await r("browser", async () => {
    for (const m of X0()) {
      const g = [...i.keys()].find(b => uo(m, b)) ?? "",
        f = uo(m, g);
      !f || e && !g || a("browser", () => {
        const b = ev(m),
          k = zh(m);
        if (b === null && !k?.deleted) return;
        const w = b === null ? null : f === "json" ? JSON.parse(b) : b,
          I = Ct("browser", g, m, w, k?.at ?? 0);
        b === null && (I.deleted = !0), o(I);
      });
    }
  }), await Promise.all(u);
  const h = [];
  for (const m of s) try {
    await ys(m), h.push(m);
  } catch {
    const g = v0(m, () => n.add("questionnaire", "invalid component"));
    if (g) try {
      await ys(g), h.push(g);
    } catch {}
    if (m.family === "profile" && zt(m.value)) {
      const f = Ct("profile", m.owner, m.id, {
        name: m.value.name
      }, m.rev);
      try {
        await ys(f);
        for (const [b, k] of Object.entries(m.value)) try {
          const w = {
            ...f,
            value: {
              ...f.value,
              [b]: k
            }
          };
          await ys(w), f.value = w.value;
        } catch {}
        h.push(f);
      } catch {}
    }
    n.add(m.family, "invalid or unsupported record");
  }
  if (e) {
    const m = new Set(h.filter(g => g.family === "spot-link" && g.value.saved && !g.value.deleted).map(g => g.id));
    for (let g = h.length - 1; g >= 0; g--) h[g].family === "spot" && !m.has(h[g].id) && h.splice(g, 1);
  }
  return h.sort((m, g) => Tn(m).localeCompare(Tn(g), "en")), {
    records: h,
    issues: n
  };
}

async function b0(t, e) {
  let n = await ch(t, e);
  for (let s = 0; s < 2; s++) {
    const i = await ch(t, e);
    if (JSON.stringify(n.records) === JSON.stringify(i.records)) {
      for (const [o, r] of Object.entries(n.issues.counts)) i.issues.counts[o] = Math.max(r, i.issues.counts[o] ?? 0);
      return i;
    }
    n = i;
  }
  return n.issues.add("snapshot", "memory changed while reading"), n;
}

function t1(t, e) {
  return {
    format: "oz-private-memory",
    schemaVersion: 1,
    producer: {
      application: "OZ",
      version: Io
    },
    scope: e ? "persona" : "all",
    exportedAt: new Date().toISOString(),
    status: t.issues.count ? "partial" : "complete",
    diagnostics: t.issues.counts,
    records: t.records
  };
}

class n1 {
  constructor() {
    this.restored = 0, this.unchanged = 0, this.skipped = 0, this.conflict = 0, this.held = 0, this.issues = new y0();
  }
  mark(e, n, s) {
    this[e]++, s && this.issues.add(n, s);
  }
  summary() {
    return uiClosure("restoreSummary",{restored:this.restored,unchanged:this.unchanged,skipped:this.skipped,conflict:this.conflict}) + (this.held ? " · " + uiClosure("deviceAuthorization",{count:this.held}) : "") + (this.issues.count ? ". " + this.issues.text() : "");
  }
}

function Nc(t) {
  return Array.isArray(t) ? t.map(Nc) : zt(t) ? Object.fromEntries(Object.keys(t).filter(e => t[e] !== void 0).sort().map(e => [e, Nc(t[e])])) : t;
}

const It = (t, e) => JSON.stringify(Nc(t)) === JSON.stringify(Nc(e)),
  Fi = (t, ...e) => Object.fromEntries(Object.entries(t).filter(([n]) => !e.includes(n)));

function jc(t, e, n, s) {
  return t === void 0 ? "restored" : It(t, e) ? "unchanged" : !s && !n ? "conflict" : n > s ? "skipped" : n === s ? "conflict" : "restored";
}

const lh = ["private", "block", "retired", "intro", "chat", "seen", "message", "signal", "game", "outbox"];

function s1(t, e) {
  const {
    family: n,
    id: s,
    value: i
  } = e;
  if (n === "private") {
    const r = Math.max(t.seq, i.seq);
    return r === t.seq && t.version11 === !0 ? "unchanged" : (t.seq = r, t.version11 = !0, "restored");
  }
  if (n === "retired") {
    const r = (t.retired ??= {})[s];
    return r >= i && !t.out[s] ? "unchanged" : (t.retired[s] = Math.max(r ?? 0, i), delete t.out[s], "restored");
  }
  if (n === "seen") return t.seen[s] !== void 0 ? t.seen[s] === i ? "unchanged" : "conflict" : (t.seen[s] = i, "restored");
  if (n === "block") {
    const r = (t.blocks ??= {})[s] ?? [],
      a = structuredClone(r);
    for (const c of i) {
      const l = a.find(d => d.from === c.from);
      if (!l) a.push(c);else if (!It(l, c)) {
        if (!It(l.aliases, c.aliases)) return "conflict";
        l.through !== void 0 && c.through !== void 0 && (l.through = Math.max(l.through, c.through));
      }
    }
    return It(r, a) ? "unchanged" : (t.blocks[s] = a.sort((c, l) => c.from - l.from), "restored");
  }
  if (n === "intro") {
    const r = t.requests[s];
    if (!r) return t.requests[s] = {
      ...i,
      recovered: !0
    }, "restored";
    if (r.peerKey !== i.peerKey || r.direction !== i.direction || !It(r.local, i.local) || !It(r.remote, i.remote)) return "conflict";
    if (It(Fi(r, "recovered"), i)) return "unchanged";
    if (!r.recovered && (!It(r.card, i.card) || r.responseCard && !It(r.responseCard, i.responseCard))) return "conflict";
    if (r.status !== "pending" && i.status === "pending" || r.cancelRequested && !i.cancelRequested) return "skipped";
    if (r.status !== "pending" && r.status !== i.status) return "conflict";
    const a = jc(Fi(r, "recovered"), i, r.changedAt ?? r.at, e.rev);
    if (a === "restored") {
      if (!r.recovered && r.status === "pending" && i.status === "accepted") return "conflict";
      t.requests[s] = {
        ...i,
        ...(r.recovered ? {
          recovered: !0
        } : {})
      };
    }
    return a;
  }
  if (n === "chat") {
    const r = t.requests[i.requestId],
      a = t.convs[s];
    if (!r || r.status !== "accepted" || r.peerKey !== i.peerKey || r.conversationId !== s) throw Error("missing accepted Introduction");
    if (a && (a.peerKey !== i.peerKey || a.requestId !== i.requestId)) return "conflict";
    if (!a) return !r.recovered && i.active ? "conflict" : (t.convs[s] = {
      ...i,
      messages: [],
      signals: []
    }, "restored");
    if (!r.recovered && (!It(a.ownCard, i.ownCard) || !It(a.peerCard, i.peerCard))) return "conflict";
    const c = {
      ...a,
      removedIds: {
        ...i.removedIds,
        ...a.removedIds
      },
      clearedBefore: Math.max(a.clearedBefore ?? 0, i.clearedBefore ?? 0)
    };
    Object.keys(c.removedIds).length || delete c.removedIds, c.clearedBefore || delete c.clearedBefore;
    const l = Fi(a, "messages", "signals", "games");
    let d = jc(l, i, a.changedAt ?? a.at, e.rev);
    return !a.active && i.active && d === "restored" && (d = "skipped"), d === "restored" && Object.assign(c, i, {
      messages: a.messages,
      signals: a.signals,
      removedIds: c.removedIds,
      clearedBefore: c.clearedBefore
    }), !i.active && a.active && (i.changedAt ?? i.at) >= (a.changedAt ?? a.at) && (c.active = !1, c.removal = i.removal, d = "restored"), c.messages = c.messages.filter(u => !zt(u) || !Number.isFinite(u.at) || !c.removedIds?.[u.id] && u.at > (c.clearedBefore ?? -1)), It(a, c) ? d : (t.convs[s] = c, "restored");
  }
  if (n === "outbox") {
    const r = i.event,
      a = t.requests[r.requestId],
      c = t.out[s];
    if (!a || !It(r.from, a.local) || !It(r.to, a.remote)) throw Error("missing owned operation binding");
    const l = a.conversationId ? t.convs[a.conversationId] : void 0;
    if (t.retired?.[s] || l?.removedIds?.[s] || l && ["message", "hud", "poke", "ping", "pong", "reveal-request", "confirm", "disclose", "contexts"].includes(r.kind) && !l.active || a.status !== "pending" && r.kind === "intro") return "skipped";
    if (c) return It(Fi(c, "held"), i) ? "unchanged" : "conflict";
    if (r.kind === "message" && !l?.messages.some(d => d?.id === s && d.mine && d.delivery === i.delivery)) throw Error("missing matching pending message");
    return t.out[s] = {
      ...i,
      held: !0
    }, t.seq = Math.max(t.seq, r.seq), "restored";
  }
  const o = t.convs[e.parent];
  if (!o) throw Error("missing conversation");
  if (n === "game") {
    const r = o.games?.[s];
    return r !== void 0 ? It(r, i) ? "unchanged" : "conflict" : ((o.games ??= {})[s] = i, "restored");
  }
  if (n === "message" || n === "signal") {
    if (n === "message" && (o.removedIds?.[s] || i.at <= (o.clearedBefore ?? -1))) return "skipped";
    if (i.request && (!t.requests[i.request] || t.requests[i.request].peerKey !== o.peerKey || t.requests[i.request].conversationId !== o.id)) throw Error("wrong message binding");
    const r = n === "message" ? o.messages : o.signals,
      a = r.findIndex(c => c?.id === s);
    if (a >= 0) {
      const c = r[a];
      if (It(c, i)) return "unchanged";
      if (n !== "message" || !It(Fi(c, "acknowledged", "delivery", "changedAt"), Fi(i, "acknowledged", "delivery", "changedAt"))) return "conflict";
      const l = (i.changedAt ?? 0) > (c.changedAt ?? 0);
      return l || i.acknowledged && !c.acknowledged ? (r[a] = {
        ...(l ? i : c),
        ...(i.acknowledged || c.acknowledged ? {
          acknowledged: !0
        } : {})
      }, "restored") : "skipped";
    }
    return r.push(i), "restored";
  }
  throw Error("unsupported private record");
}

async function i1(t, e, n) {
  e.sort((s, i) => lh.indexOf(s.family) - lh.indexOf(i.family) || s.order - i.order || s.rev - i.rev), await navigator.locks.request("oz-private-txn/" + t, async () => {
    let s;
    try {
      if (s = await js(t), s && (!zt(s) || s.v !== 1)) throw Error();
    } catch {
      for (const r of e) n.mark("skipped", r.family, "existing private vault unreadable");
      return;
    }
    const i = () => ({
      v: 1,
      seq: 0,
      requests: {},
      convs: {},
      seen: {},
      out: {}
    });
    async function o(r, a) {
      const c = structuredClone(s ?? i()),
        l = [];
      for (const u of r) try {
        const h = s1(c, u);
        l.push({
          r: u,
          s: h,
          reason: h === "conflict" ? "incompatible existing record" : h === "skipped" ? "newer local state or deletion" : void 0
        });
      } catch (h) {
        const m = h.message;
        l.push({
          r: u,
          s: "skipped",
          reason: ["missing accepted Introduction", "missing owned operation binding", "missing matching pending message", "missing conversation", "wrong message binding"].includes(m) ? m : "unreadable existing record"
        });
      }
      if ((!s || !It(s, c)) && l.some(u => u.s === "restored" || u.r.family === "private" && u.s === "unchanged")) {
        for (const u of Object.values(zt(c.convs) ? c.convs : {})) if (zt(u)) for (const h of ["messages", "signals"]) {
          const m = u[h];
          Array.isArray(m) && m.every(g => zt(g) && Number.isFinite(g.at)) && m.sort((g, f) => g.at - f.at);
        }
        try {
          await Th(t, c), s = c;
        } catch {
          if (a && r.length > 1) {
            for (const u of r) await o([u], !1);
            return;
          }
          for (const u of l) n.mark("skipped", u.r.family, "commit failed");
          return;
        }
      }
      for (const {
        r: u,
        s: h,
        reason: m
      } of l) n.mark(h, u.family, m), h === "restored" && (u.family === "intro" || u.family === "outbox") && n.held++;
    }
    await o(e, !0);
  });
}

function o1(t) {
  let e = 0,
    n = !1,
    s = !1,
    i = -1;
  for (let a = 0; a < t.length; a++) {
    const c = t[a];
    if (n) {
      s ? s = !1 : c === "\\" ? s = !0 : c === '"' && (n = !1);
      continue;
    }
    if (c === '"') {
      n = !0;
      continue;
    }
    if (c === "[" && e === 1) try {
      const l = JSON.parse(t.slice(0, a) + "[]}");
      if (l.format === "oz-private-memory" && l.schemaVersion === 1 && Array.isArray(l.records)) {
        i = a;
        break;
      }
    } catch {}
    c === "{" || c === "[" ? e++ : (c === "}" || c === "]") && e--;
  }
  if (i < 0) return;
  const o = [];
  let r = i + 1;
  for (; r < t.length;) {
    for (; /\s/.test(t[r] ?? "x");) r++;
    if (t[r] !== "{") break;
    const a = r;
    let c = 0;
    for (n = !1, s = !1; r < t.length; r++) {
      const l = t[r];
      if (n) {
        s ? s = !1 : l === "\\" ? s = !0 : l === '"' && (n = !1);
        continue;
      }
      if (l === '"') {
        n = !0;
        continue;
      }
      if (l === "{") c++;else if (l === "}" && --c === 0) {
        r++;
        break;
      }
    }
    try {
      o.push(JSON.parse(t.slice(a, r)));
    } catch {
      break;
    }
    for (; /\s/.test(t[r] ?? "x");) r++;
    if (t[r++] !== ",") break;
  }
  if (o.length) return {
    ...JSON.parse(t.slice(0, i) + "[]}"),
    records: o
  };
}

function r1(t, e) {
  Xe(t.schemaVersion === 1 && t.producer?.application === "OZ" && ["all", "single"].includes(t.scope) && Array.isArray(t.personas), "Unsupported Persona JSON.");
  const n = [];
  for (const s of t.personas) {
    if (!Hs(s?.id) || s.profile?.id !== s.id || !s.profile?.name) {
      e.mark("skipped", "persona", "legacy identity invalid");
      continue;
    }
    n.push(Ct("persona", s.id, s.id, {
      id: s.id,
      name: s.profile.name
    }), Ct("profile", s.id, s.id, s.profile, Number.isSafeInteger(Date.parse(t.exportedAt)) ? Math.max(0, Date.parse(t.exportedAt)) : 0));
    for (const [i, o] of [["interests", "interest"], ["enrolments", "grant"], ["spots", "own-spot"]]) {
      if (!Array.isArray(s[i])) {
        e.mark("skipped", o, "legacy list invalid");
        continue;
      }
      for (const r of s[i]) o === "own-spot" && r?.lifecycle === 1 && r.persona === s.id ? n.push(Ct("spot-link", s.id, r.id, {
        key: JSON.stringify([s.id, r.id]),
        id: r.id,
        persona: s.id,
        state: r.intended ? "participant" : "exited",
        saved: !0,
        created: !1,
        rev: r.revision ?? 1,
        imported: r
      }, r.revision ?? 1)) : n.push(Ct(o, s.id, o === "interest" ? r?.source + ":" + r?.key : r?.id, r, r?.revision ?? 0));
    }
    for (const [i, o] of Object.entries(s.extensions ?? {})) {
      if (!nv(i) || !Array.isArray(o)) {
        e.mark("skipped", "legacy extension", "unsupported component");
        continue;
      }
      for (const a of o) try {
        Ya(s, i, a), n.push(Ct(i === "personaFilters" ? "filters" : "browser", s.id, i === "personaFilters" ? s.id : a.key, a.value));
      } catch {
        e.mark("skipped", "legacy extension", "invalid component");
      }
    }
  }
  for (const [s, i] of Object.entries(t.workspacePreferences ?? {})) try {
    n.push(Ct("browser", "", s, uo(s, "") === "json" ? JSON.parse(i) : i));
  } catch {
    e.mark("skipped", "browser", "invalid legacy preference");
  }
  return n;
}

async function a1(t, e) {
  let n;
  try {
    n = JSON.parse(t);
  } catch (r) {
    if (n = o1(t), !n) {
      const a = String(r.message).match(/(?:position|column) (\d+)/)?.[1];
      throw Error("Invalid JSON" + (a ? " at position " + a : "") + ". The pasted text is still available.");
    }
    e.mark("skipped", "input", "incomplete JSON; recovered complete records");
  }
  let s;
  n?.format === "oz-persona-bundle" ? s = r1(n, e) : (Xe(n?.format === "oz-private-memory" && n.schemaVersion === 1 && n.producer?.application === "OZ" && ["all", "persona"].includes(n.scope) && Array.isArray(n.records), "Unsupported OZ memory format or schema."), s = n.records, n.status === "partial" && e.issues.add("source", "export reported omissions"));
  const i = new Map(),
    o = new Set();
  for (const r of s) try {
    if (r?.family === "pins") Xe(n.scope === "all", "Pin configuration belongs to the client");
    await ys(r);
    const a = Tn(r),
      c = i.get(a);
    if (o.has(a)) continue;
    c && !It(c, r) ? (i.delete(a), o.add(a), e.mark("conflict", r.family, "duplicate identity in input")) : c ? e.mark("unchanged", r.family) : i.set(a, r);
  } catch (a) {
    const c = typeof r?.family == "string" && /^[a-z-]{1,25}$/.test(r.family) ? r.family : "record";
    if (r?.v === 1 && typeof r.id == "string") try {
      const l = v0(r, () => e.mark("skipped", "questionnaire", "invalid component"));
      l && (await ys(l), !i.has(Tn(l)) && !o.has(Tn(l)) && i.set(Tn(l), l));
    } catch {}
    if (c === "profile" && zt(r?.value) && r.v === 1 && Hs(r.owner) && r.id === r.owner) {
      const l = {
        ...r,
        value: {
          name: r.value.name
        }
      };
      try {
        await ys(l);
        for (const [d, u] of Object.entries(r.value)) try {
          const h = {
            ...l,
            value: {
              ...l.value,
              [d]: u
            }
          };
          await ys(h), l.value = h.value;
        } catch {}
        !i.has(Tn(l)) && !o.has(Tn(l)) && i.set(Tn(l), l);
      } catch {}
    }
    e.mark("skipped", c, r?.v !== 1 ? "unsupported record version" : c === "grant" ? a.message : "invalid record or binding");
  }
  return [...i.values()];
}

async function _r(t) {
  const e = await kr;
  return new Promise((n, s) => {
    const i = e.transaction("settings", "readwrite");
    let o;
    i.oncomplete = () => n(o), i.onabort = () => s(i.error ?? Error("Settings commit failed")), t(i.objectStore("settings"), r => o = r);
  });
}

const c1 = t => _r((e, n) => {
  const s = e.get(t);
  s.onsuccess = () => n(s.result);
});

function l1(t) {
  return _r((e, n) => {
    const s = e.get("defaultPersona"),
      i = e.get("live.personas");
    i.onsuccess = () => {
      try {
        const o = JSON.parse(i.result ?? "[]");
        if (s.result?.id === t.id || o.some(r => r?.id === t.id)) {
          n("unchanged");
          return;
        }
        s.result ? e.put(JSON.stringify([...o, t.value]), "live.personas") : e.put(t.value, "defaultPersona"), n("restored");
      } catch {
        n("conflict");
      }
    };
  });
}

async function d1(t, e, n) {
  return _r((s, i) => {
    const o = s.get(e),
      r = s.get("oz.memory.clock." + e);
    r.onsuccess = () => {
      let a;
      try {
        a = o.result === void 0 ? void 0 : JSON.parse(o.result);
      } catch {
        i("conflict");
        return;
      }
      const c = {
          ...t.value
        },
        l = a && {
          ...a
        };
      t.family === "profile" && (delete c.id, l && delete l.id);
      const d = jc(l, c, r.result ?? 0, t.rev);
      d === "restored" && (s.put(n, e), s.put(t.rev, "oz.memory.clock." + e)), i(d);
    };
  });
}

function u1(t) {
  const e = "live.interests." + t.owner,
    n = "oz.removed.interest." + t.owner + "." + t.id;
  return _r((s, i) => {
    const o = s.get(e),
      r = s.get(n),
      a = s.get("oz.memory.clock." + e);
    a.onsuccess = () => {
      try {
        const c = JSON.parse(o.result ?? "[]"),
          l = c.findIndex(d => d.source + ":" + d.key === t.id);
        if (t.family === "interest-removed") {
          if (l >= 0 && (a.result ?? 0) > t.rev) {
            i("skipped");
            return;
          }
          l >= 0 && (c.splice(l, 1), s.put(JSON.stringify(c), e)), (r.result === void 0 || r.result < t.rev) && s.put(t.rev, n), i(l < 0 && r.result >= t.rev ? "unchanged" : "restored");
          return;
        }
        if (r.result !== void 0 && r.result >= t.rev) {
          i("skipped");
          return;
        }
        if (l >= 0) {
          i(It(c[l], t.value) ? "unchanged" : "conflict");
          return;
        }
        c.push(t.value), s.put(JSON.stringify(c), e), r.result !== void 0 && s.delete(n), i("restored");
      } catch {
        i("conflict");
      }
    };
  });
}

function dh(t) {
  return ["pins", "persona", "profile", "filters", "interest-removed", "interest", "browser", "catalog", "catalog-latest", "spot", "own-spot", "spot-link", "grant", "replay", "peer", "intro-choices", "selection"].indexOf(t);
}

async function f1(t, e, n, s) {
  const i = await b0(t),
    o = new Map(i.records.map(f => [Tn(f), f])),
    r = new Set(t.owners.map(f => f.id)),
    a = new Set(r),
    c = location.hash,
    l = i.records.some(f => !(["pins", "persona", "selection", "private", "catalog", "catalog-latest"].includes(f.family) || f.family === "browser" && (f.id.startsWith("oz.view.") || f.id.startsWith("oz.tabs.") || f.id === "oz.navigator.frame" || f.id === "oz.spot.browse" || f.id.startsWith("oz.spot.coverage.")))),
    d = "oz.restore.in-progress";
  let u;
  try {
    u = await c1(d);
  } catch {
    n.issues.add("session", "recovery checkpoint unreadable");
  }
  const h = u?.id === s ? u.fresh : r.size === 1 && !l && !i.issues.count;
  if (e.length) try {
    await ah(kr, "settings", {
      id: s,
      fresh: h
    }, d);
  } catch {
    n.issues.add("session", "recovery checkpoint unavailable");
  }
  const m = new Map(),
    g = new Set(i.records.filter(f => f.family === "spot").map(f => f.id));
  for (const f of [...e].sort((b, k) => dh(b.family) - dh(k.family))) {
    if (Xx.includes(f.family)) {
      const w = m.get(f.owner) ?? [];
      w.push(f), m.set(f.owner, w);
      continue;
    }
    const b = o.get(Tn(f)),
      k = restorePinBindings(f.family, f.id, f.value, pins.workspaceId);
    try {
      if (f.family !== "persona" && f.owner && !r.has(f.owner)) throw Error("missing Persona");
      let w = jc(b?.value, k, b?.rev ?? 0, f.rev);
      if (f.family === "pins") w = await pins.restorePrivateWithLock(k) ? "restored" : "unchanged";
      else if (f.family === "persona") w = await l1(f), w !== "conflict" && r.add(f.owner);else if (f.family === "profile" || f.family === "filters") w = await d1(f, (f.family === "profile" ? "live.persona.profile." : "live.persona.filters.006b.") + f.owner, JSON.stringify(k));else if (f.family === "interest" || f.family === "interest-removed") w = await u1(f);else if (f.family === "browser") {
        const I = uo(f.id, f.owner),
          $ = Fe.getItem(f.id),
          v = zh(f.id);
        if (f.id === "oz.questions.visit" && !f.deleted && !r.has(k.owner)) throw Error("missing Persona");
        if (f.id === "oz.geo.active-area" && k?.source === "device" && !b) {
          n.mark("skipped", f.family, "device location needs fresh permission");
          continue;
        }
        const P = f.id.startsWith("oz.view.") || f.id.startsWith("oz.tabs.") || f.id.startsWith("oz.navigator.trail.") || ["oz.navigator.frame", "oz.spot.detail", "oz.spot.browse", "oz.questions.visit", "oz.catalog.view"].includes(f.id);
        b && b.deleted === f.deleted && It(b.value, k) ? w = "unchanged" : P && !h && (!f.owner || a.has(f.owner)) && $ !== null || v?.deleted && v.at >= f.rev && !f.deleted ? w = "skipped" : $ !== null && !b ? w = "conflict" : v && v.at > f.rev ? w = "skipped" : f.deleted && (!b || f.rev >= b.rev) && (w = "restored");
        let L = k;
        if (f.id.startsWith("oz-v9:deep:") && b?.value && k && !b.deleted) {
          const N = f.rev > b.rev,
            A = N ? k : b.value,
            Z = N ? b.value : k;
          L = {
            ...A,
            results: {
              ...Z.results,
              ...A.results
            },
            seeds: {
              ...Z.seeds,
              ...A.seeds
            }
          }, It(L, b.value) || (w = "restored");
        }
        w === "restored" && tv(f.id, f.deleted ? null : I === "json" ? JSON.stringify(L) : L, Math.max(f.rev, v?.at ?? 0));
      } else if (f.family === "selection") w = "unchanged";else {
        if (f.family === "spot-link" && !k.deleted && !k.imported && !g.has(f.id)) throw Error("missing Spot descriptor");
        if (f.family === "spot-link" && b) {
          const {
              sequence: I,
              pendingExit: $,
              ...v
            } = b.value,
            {
              sequence: P,
              pendingExit: L,
              ...N
            } = k;
          It(v, N) ? w = "unchanged" : b.value.deleted && !k.deleted ? w = "skipped" : w === "restored" && ["participant", "observer"].includes(b.value.state) && (w = "conflict");
        }
        if (f.family === "peer" && b && b.value.event.revision > k.event.revision && (w = "skipped"), f.family === "spot" && b?.value.descriptor && (!k.descriptor || b.value.descriptor.revision > k.descriptor.revision) && (w = "skipped"), f.family === "grant") {
          const I = await eo;
          w = await new Promise(($, v) => {
            const P = I.transaction("grants", "readwrite"),
              L = P.objectStore("grants"),
              N = L.get(f.id);
            let A = "restored";
            N.onsuccess = () => {
              const Z = N.result;
              if (Z) {
                const {
                    identity: M,
                    requiresAuthorization: J,
                    sequence: E,
                    ...T
                  } = Z,
                  {
                    sequence: O,
                    ...R
                  } = k;
                if (Z.persona !== f.owner) {
                  A = "conflict";
                  return;
                }
                if (It(T, R)) {
                  A = "unchanged";
                  return;
                }
                if (Z.revision > k.revision) {
                  A = "skipped";
                  return;
                }
                if (Z.revision === k.revision || M?.privateKey && !J) {
                  A = "conflict";
                  return;
                }
              }
              L.put({
                ...k,
                requiresAuthorization: !0
              });
            }, P.oncomplete = () => $(A), P.onabort = () => v(P.error);
          }), w === "restored" && k.intended && n.held++;
        }
        if (w === "restored") {
          if (f.family === "own-spot") {
            if (i.records.find(v => v.family === "own-spot" && v.id === f.id && v.owner !== f.owner)) throw Error("conflicting Spot owner");
            const $ = await eo;
            await new Promise((v, P) => {
              const L = "spots",
                N = $.transaction(L, "readwrite"),
                A = N.objectStore(L),
                Z = A.get(f.id);
              Z.onsuccess = () => {
                if (Z.result && (!b || Z.result.persona !== f.owner)) {
                  N.abort();
                  return;
                }
                A.put({
                  ...k,
                  ...(Z.result?.identity ? {
                    identity: Z.result.identity
                  } : {}),
                  requiresAuthorization: !0
                });
              }, N.oncomplete = () => v(), N.onabort = () => P(N.error);
            }), n.held++;
          } else if (f.family === "spot") {
            const I = await Qa;
            await new Promise(($, v) => {
              const P = I.transaction("memory", "readwrite"),
                L = P.objectStore("memory"),
                N = L.get(f.id);
              N.onsuccess = () => {
                if (N.result && !b) {
                  P.abort();
                  return;
                }
                L.put({
                  ...k,
                  recoveryOnly: !0
                });
              }, P.oncomplete = () => $(), P.onabort = () => v(P.error);
            }), g.add(f.id);
          } else if (f.family === "spot-link") {
            const I = k.state === "participant" || k.state === "observer",
              $ = await Qa;
            await new Promise((v, P) => {
              const L = $.transaction("links", "readwrite"),
                N = L.objectStore("links"),
                A = N.get(k.key);
              A.onsuccess = () => {
                const Z = A.result;
                if (Z && !b) {
                  L.abort();
                  return;
                }
                N.put({
                  ...k,
                  state: I ? "exited" : k.state,
                  ...(I ? {
                    recoveryState: k.state
                  } : {}),
                  pendingExit: !1,
                  ...(Z?.author && !k.deleted ? {
                    author: Z.author
                  } : {}),
                  ...(Z?.identity && !k.deleted ? {
                    identity: Z.identity
                  } : {})
                });
              }, L.oncomplete = () => v(), L.onabort = () => P(L.error);
            }), I && n.held++;
          } else if (f.family === "peer") (await bv(k)) || (w = "skipped");else if (f.family === "intro-choices") await $h(f.id, k.raw, k.name, f.rev, !0);else if (f.family === "replay") await ah(eo, "replay", k, f.id);else if (f.family === "catalog") {
            const I = await gs,
              $ = Uint8Array.from(atob(k.bytes), v => v.charCodeAt(0));
            Xe((await Yo($)) === k.entry.descriptor.hash && $.length === k.entry.descriptor.size, "invalid catalog integrity"), await uv(k.entry, $), await I.forCatalog(k.entry).commit($, k.entry.descriptor), await I.setEnabled(f.id, k.enabled);
          } else if (f.family === "catalog-latest") {
            const I = await gs,
              $ = (await I.installed()).find(v => v.id === k);
            Xe($, "missing installed catalog"), await I.transaction("readwrite", v => v.put($, "latest"));
          }
        }
      }
      n.mark(w, f.family, w === "conflict" ? "incompatible existing record" : w === "skipped" ? "newer local state or deletion" : void 0);
    } catch (w) {
      const I = w.message;
      n.mark("skipped", f.family, ["missing Persona", "missing Spot descriptor", "conflicting Spot owner", "invalid catalog integrity", "missing installed catalog", "unreadable existing store"].includes(I) ? I : "record commit failed");
    }
  }
  for (const [f, b] of m) {
    if (!r.has(f)) {
      for (const k of b) n.mark("skipped", k.family, "missing Persona");
      continue;
    }
    try {
      await i1(f, b, n);
    } catch {
      for (const k of b) n.mark("skipped", k.family, "private store unavailable");
    }
  }
  if ((await Eh()) || n.issues.add("browser", "durable write failed"), e.length) try {
    await _r((f, b) => {
      f.delete(d), b();
    });
  } catch {
    n.issues.add("session", "recovery checkpoint retained");
  }
  return c;
}

async function p1(t) {
  try {
    if (!navigator.clipboard) return !1;
    if (typeof ClipboardItem == "function" && navigator.clipboard.write) {
      const e = t.then(n => new Blob([n], {
        type: "text/plain"
      }));
      await navigator.clipboard.write([new ClipboardItem({
        "text/plain": e
      })]);
    } else await navigator.clipboard.writeText(await t);
    return !0;
  } catch {
    return !1;
  }
}

function h1(t) {
  const e = Q("persona-portability-message"),
    n = Q("persona-export-preview"),
    s = Q("persona-export-json"),
    i = Q("persona-import-preview"),
    o = Q("persona-import-json"),
    r = Q("persona-import-error");
  let a = "",
    c = "",
    l = !1,
    d = 0;
  const u = Q("persona-import-confirm"),
    h = Q("persona-import-paste"),
    m = Q("persona-import-cancel");
  function g(w = !1) {
    for (const I of ["persona-export-all", "persona-export", "persona-show-export", "persona-import"]) Q(I).disabled = l;
    u.disabled = l || !o.value.trim(), u.textContent = w ? uiClosure("restoring") : uiShell("restore"), h.disabled = l, m.disabled = l, o.readOnly = l;
  }
  o.addEventListener("input", () => {
    r.textContent = "", g();
  }), i.addEventListener("cancel", w => {
    l && w.preventDefault();
  });
  function f() {
    s.value = a, Q("persona-export-help").textContent = c + ". " + uiShell("copyExport"), n.showModal(), s.setSelectionRange(0, 0);
  }
  async function b(w) {
    const I = await b0(t, w),
      $ = t1(I, w),
      P = (w ? t.owners.find(L => L.id === w)?.name ?? "Persona" : uiClosure("allPersonas")) + " · " + uiClosure("recordCount",{count:I.records.length}) + " · " + uiClosure($.status) + (I.issues.count ? " · " + I.issues.text() : "");
    return {
      text: JSON.stringify($, null, 2),
      description: P
    };
  }
  async function k(w) {
    if (l) return;
    const I = d;
    l = !0, g(), e.textContent = w ? uiClosure("preparingPersona",{name:t.owner?.name ?? "Persona"}) : uiClosure("preparingAll");
    try {
      const $ = b(w),
        v = p1($.then(N => N.text)),
        P = await $,
        L = await v;
      if (I !== d) return;
      a = P.text, c = P.description, e.textContent = c + " · " + uiClosure(L ? "copied" : "clipboardUnavailable");
    } catch {
      I === d && (e.textContent = uiClosure("exportFailed") + (a ? " " + uiClosure("previousExport") : ""));
    } finally {
      l = !1, g();
    }
  }
  Q("persona-export-all").onclick = () => void k(), Q("persona-export").onclick = () => {
    t.owner && k(t.owner.id);
  }, Q("persona-show-export").onclick = async () => {
    if (l) return;
    const w = d;
    l = !0, g();
    try {
      if (!a) {
        e.textContent = uiClosure("preparingAll");
        const I = await b();
        if (w !== d) return;
        a = I.text, c = I.description, e.textContent = c;
      }
      f();
    } catch {
      w === d && (e.textContent = uiClosure("displayFailed"));
    } finally {
      l = !1, g();
    }
  }, Q("persona-export-select").onclick = () => {
    s.focus(), s.select();
  }, Q("persona-export-close").onclick = () => n.close(), t.addEventListener("owner", () => {
    d++, a = "", c = "", s.value = "", e.textContent = "", n.open && n.close();
  }), t.addEventListener("deleted", () => {
    d++, a = "", c = "", s.value = "", o.value = "", n.open && n.close();
  }), Q("persona-import").onclick = () => {
    Q("memory-restore-result").hidden = !0, r.textContent = "", g(), i.showModal(), o.focus();
  }, Q("persona-import-cancel").onclick = () => {
    l || i.close();
  }, Q("persona-import-paste").onclick = async () => {
    if (l) return;
    const w = o.value;
    try {
      const I = await navigator.clipboard.readText();
      if (!i.open || l || o.value !== w) return;
      o.value = I, r.textContent = I.trim() ? "" : uiClosure("clipboardEmpty");
    } catch {
      r.textContent = uiClosure("pasteDirect");
    }
    g(), o.focus();
  }, Q("persona-import-confirm").onclick = async () => {
    if (!l) {
      l = !0, g(!0), r.textContent = uiClosure("readingRecords");
      try {
        const w = o.value,
          I = new n1(),
          $ = await a1(w, I);
        if (!$.length) {
          r.textContent = uiClosure("noRecoverable") + " " + I.summary();
          return;
        }
        r.textContent = uiClosure("restoringRecords",{count:$.length});
        const v = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(w)),
          P = Array.from(new Uint8Array(v), A => A.toString(16).padStart(2, "0")).join(""),
          L = await Ah(async () => {
            Ee.pause(), wt.stop();
            try {
              return await f1(t, $, I, P);
            } catch (A) {
              throw Ee.resume(), wt.start(), A;
            }
          }),
          N = I.summary();
        r.textContent = N;
        try {
          sessionStorage.setItem("oz.restore.result", N);
        } catch {}
        history.replaceState(null, "", L || "#live"), location.reload();
      } catch (w) {
        r.textContent = w.message || uiClosure("restoreInterrupted");
      } finally {
        l = !1, g();
      }
    }
  };
  try {
    const w = sessionStorage.getItem("oz.restore.result");
    if (w) {
      e.textContent = w, sessionStorage.removeItem("oz.restore.result");
      const I = Q("memory-restore-result");
      I.textContent = w, I.hidden = !1, I.onclick = () => I.hidden = !0;
    }
  } catch {}
}

function Dc(t, e) {
  return t.length ? t.map(n => `<span class="pf-chip">${K(e.find(s => s.id === n)?.label ?? n)}</span>`).join("") : `<span class="pf-empty">${K(profileText("notSet"))}</span>`;
}

function w0(t, e, n, s, i, o = 32, r) {
  let a = [...s];
  const c = r === "iam" || r === "want" || r === "emojis",
    l = r ? c ? zn(r) : kh(r, s) : n,
    d = [...l, ...s.filter(w => !l.some(I => I.id === w)).map(w => ({
      id: w,
      label: r && !c ? (['gender','age','relationship'].includes(r) ? Fc(r, w) : lu(r, w)) : w + " " + profileDialog("savedEarlier")
    }))],
    u = document.createElement("dialog");
  u.className = "pf-dialog", u.setAttribute("aria-label", e), u.innerHTML = `<header><strong>${K(e)}</strong><button type="button" data-close aria-label="${K(profileDialog("cancel"))}">✕</button></header>
    <input type="search" placeholder="${K(profileDialog("search", {field:e}))}" aria-label="${K(profileDialog("search", {field:e}))}">
    <div class="pf-selected" aria-label="${K(profileDialog("selected"))}"></div><div class="pf-options"></div>
    <footer><button type="button" data-clear>${K(profileDialog("clear"))}</button><button type="button" data-close>${K(profileDialog("cancel"))}</button><button type="button" class="pf-primary" data-done>${ui067Html("done")}</button></footer>`;
  const h = u.querySelector("input"),
    m = u.querySelector(".pf-selected"),
    g = u.querySelector(".pf-options"),
    f = () => {
      const liveOptions = d.map(option => option.creativeFamily ? {...(localizedExpression(option.creativeFamily, option.id) ?? option), creativeFamily:option.creativeFamily} : option.fixedFamily ? fixedUiOption(option.fixedFamily, option) : option);
      m.innerHTML = a.length ? a.map($ => `<button type="button" data-option="${K($)}" class="pf-selected-chip" aria-label="${K(profileDialog("remove", {name:liveOptions.find(v => v.id === $)?.label ?? $}))}">${K(liveOptions.find(v => v.id === $)?.label ?? $)} ×</button>`).join("") : `<span class="pf-empty">${K(profileDialog("nothingSelected"))}</span>`;
      const w = h.value.toLocaleLowerCase().trim();
      if (r) {
        g.classList.add("oz-picker-options");
        const $ = liveOptions.filter(L => !w || [L.label, L.id, L.description].some(N => N?.toLocaleLowerCase().includes(w))),
          v = L => Ai(L, a.includes(L.id), {
            option: L.id
          }, r === "emojis", !a.includes(L.id) && a.length >= o),
          P = $.filter(L => L.id !== Ms);
        g.innerHTML = (P.length ? pn(P.map(v).join(""), r === "emojis", !c) : "") + ($.some(L => L.id === Ms) ? `<span class="oz-pick-kind">${K(profileText('participantKind'))}</span>` + pn(v(liveOptions.find(L => L.id === Ms)), !1, !0) : "") + ($.length ? "" : `<p class="pf-empty">${K(profileDialog("noMatches"))}</p>`);
        return;
      }
      const I = liveOptions.filter($ => !a.includes($.id) && (!w || $.label.toLocaleLowerCase().includes(w) || $.id.toLocaleLowerCase().includes(w)));
      g.innerHTML = I.length ? I.map($ => `<button type="button" data-option="${K($.id)}">${K($.label)} <span>+</span></button>`).join("") : `<p class="pf-empty">${w ? K(profileDialog("noMatchesFor", {query:h.value.trim()})) : K(profileDialog(liveOptions.length ? "allSelected" : "noneAvailable"))}</p>`;
    };
  h.oninput = f, u.onclick = w => {
    w.stopPropagation();
    const I = w.target.closest("button");
    if (!I) return;
    if (I.hasAttribute("data-close")) {
      u.close();
      return;
    }
    if (I.hasAttribute("data-clear")) {
      a = [], f();
      return;
    }
    if (I.hasAttribute("data-done")) {
      i(a), u.close();
      return;
    }
    const $ = I.dataset.option;
    if ($ !== void 0) {
      a = a.includes($) ? a.filter(N => N !== $) : o === 1 ? [$] : a.length < o ? [...a, $] : a;
      const v = g.scrollTop,
        P = g.contains(I);
      f(), g.scrollTop = v, ((P && r ? g : u).querySelector(`[data-option="${CSS.escape($)}"]`) ?? h).focus({
        preventScroll: !0
      });
    }
  };
  const updateCreativePicker = () => {
    if (!u.open) return;
    const fieldKey = t.dataset?.personalField ?? t.dataset?.pick ?? r;
    const title = fieldKey && Object.hasOwn(Yn, fieldKey) ? profileFacetName(fieldKey) : e;
    u.setAttribute("aria-label", title);
    const heading=u.querySelector("header strong"); if(heading) heading.textContent=title;
    const close=u.querySelector("header [data-close]"); if(close) close.setAttribute("aria-label", profileDialog("cancel"));
    h.placeholder=profileDialog("search",{field:title}); h.setAttribute("aria-label",h.placeholder);
    m.setAttribute("aria-label",profileDialog("selected"));
    const clear=u.querySelector("[data-clear]"), cancel=u.querySelector("footer [data-close]"), done=u.querySelector("[data-done]");
    if(clear) clear.textContent=profileDialog("clear"); if(cancel) cancel.textContent=profileDialog("cancel"); if(done) done.textContent=ui067("done");
    const active = document.activeElement, option = active?.dataset?.option, inputFocus = active === h, scroll = g.scrollTop;
    f(); g.scrollTop = scroll;
    if (option !== undefined) [...u.querySelectorAll('[data-option]')].find(node => node.dataset.option === option)?.focus({preventScroll:true});
    else if (inputFocus) h.focus({preventScroll:true});
  };
  window.addEventListener('oz:language', updateCreativePicker);
  const b = t.closest("dialog"),
    k = () => u.close();
  b?.addEventListener("close", k, {
    once: !0
  }), u.addEventListener("close", () => {
    window.removeEventListener("oz:language", updateCreativePicker);
    b?.removeEventListener("close", k), u.remove();
    const w = t.isConnected ? t : b?.querySelector(`[data-pick="${CSS.escape(t.dataset.pick ?? "")}"]`);
    w?.getClientRects().length && w.focus({
      preventScroll: !0
    });
  }, {
    once: !0
  }), (t.closest("dialog") ?? document.getElementById("client-controls")).append(u), u.showModal(), f(), anchorHud068Dialog(u,t);
}

function g1(t, e) {
  if (!t.length) return `<p class="oz-persona-empty">${K(profileDialog("noEnrolled"))}</p>`;
  const n = t.map((i, o) => {
      const r = e(i.topic),
        a = r === "Discoverable";
      return `<button type="button" class="oz-persona-enrol" data-mine="${o}"><span class="oz-persona-enrol-title">${K(i.topic.label)}<small>${K(profileDialog(i.topic.source === "semantic" ? "navigatorTopic" : "freeTextTopic"))}</small></span><span class="oz-persona-state ${a ? "confirmed" : ""}">${K(r)}</span><span class="oz-persona-arrow" aria-hidden="true">›</span></button>`;
    }),
    s = 4;
  return `<div class="oz-persona-enrol-list">${n.slice(0, s).join("")}${n.length > s ? `<details class="oz-compact-interests"><summary>${K(profileDialog("moreEnrolled", {count:n.length - s}))}</summary>${n.slice(s).join("")}</details>` : ""}</div>`;
}

function m1(t) {
  h1(t);
  const e = Q("persona-profile"),
    n = ["name"],
    s = ["iam", "want"];
  let i = {
      iam: [],
      want: []
    },
    o = [];
  function r() {
    Q("persona-spot-emojis").innerHTML = Or("emojis",o);
  }
  let a = {};
  const c = ["languages", "occupation", "capabilities"];
  let l = t.owner;
  const d = Q("persona-delete-dialog"),
    u = Q("persona-delete-cancel"),
    h = Q("persona-delete-confirm");
  let m = "",
    g = !1;
  Q("persona-delete").onclick = () => {
    l && (m = l.id, Q("persona-delete-text").textContent = ui067("deletePersonaConfirm", {name: l.name}), Q("persona-delete-id").textContent = l.id, Q("persona-delete-status").textContent = "", d.showModal(), u.focus());
  }, d.oncancel = R => {
    g && R.preventDefault();
  }, u.onclick = () => d.close(), h.onclick = async () => {
    if (!(g || !m)) {
      g = u.disabled = h.disabled = !0, Q("persona-delete-status").textContent = ui067("deletingPersona");
      try {
        const R = await t.deletePersona(m);
        t.dispatchEvent(new Event("deleted")), Q("persona-portability-message").textContent = R;
        const D = Q("memory-restore-result");
        D.textContent = R, D.hidden = !1, D.onclick = () => D.hidden = !0, d.close(), m = "";
      } catch (R) {
        Q("persona-delete-status").textContent = R.message;
      } finally {
        g = u.disabled = h.disabled = !1;
      }
    }
  };
  function f() {
    Q("persona-fields").innerHTML = ih(a) + c.map(R => `<section class="pf-profile-row"><div><strong>${K(profileFacetName(R))}</strong><div class="pf-summary">${Dc(a[R] ?? [], Na(R, t.interests))}</div></div><button type="button" data-personal-field="${R}" class="e-quiet" aria-label="${K(profileText('edit'))} ${K(profileFacetName(R))}">${K(profileText('edit'))}</button></section>`).join("");
  }
  let b = "";
  const k = () => ({
      name: e.elements.namedItem("name").value,
      personal: a,
      iam: i.iam,
      want: i.want,
      emojis: o
    }),
    w = e.querySelector('[type="submit"]'),
    I = e.querySelector("[data-profile-reset]");
  let $=false, pendingSave=Promise.resolve();
  function v(){if(w)w.hidden=true;if(I)I.hidden=true;}
  function P(){if(!l||e.inert)return;const owner=l, value=structuredClone(k()), encoded=JSON.stringify(value);if(encoded===b)return;
    const name=value.name.trim(),gender=value.personal.gender?.[0]??'',age=value.personal.age?.[0]??'';if(!name||/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(name+gender+age)||En(value.personal.relationship??[])){Q('persona-message').textContent=ui067("checkPersonaFields");return;}
    b=encoded;const fields={};for(const key of Zs)fields[key]=[...(value.personal[key]??[])];const update={name,gender,age,iam:value.iam,want:value.want,emojis:value.emojis,fields006b:{version:1,values:fields}};
    pendingSave=pendingSave.catch(()=>{}).then(async()=>{$=true;try{await t.savePersona(owner,update);Fe.removeItem('oz.profile.draft.'+owner.id);if(l===owner)Q('persona-message').textContent='';}catch(err){if(l===owner){b='';Q('persona-message').textContent=fixedValidationMessage(Ih(), err.message);}}finally{$=false;}});
  }

  const personaBar=Q("persona-gamebar"), expressions=Q("gamebar-expressions");
  const drawBar=()=>{
    if(personaBar.hidden)return;
    const html=l&&l===t.owner?oz55BarChips(key=>key==='emojis'?o:i[key],'data-expression',!e.inert):"";
    if(expressions.dataset.draw!==html){expressions.dataset.draw=html;expressions.innerHTML=html;}
  };
  const editExpression=(button)=>{
    const owner=l,key=button.dataset.expression;
    Ou(button,key==="emojis"?o:i[key],values=>{
      if(l!==owner||t.owner!==owner)return;
      if(key==="emojis"){o=values;r();}else{i[key]=values;const host=e.querySelector('[data-profile-expression="'+key+'"] div');host.innerHTML=Or(key,values);}
      P();drawBar();
    });
  };
  expressions.onclick=event=>{const button=event.target.closest("button[data-expression]");if(button&&l===t.owner)editExpression(button);};
  personaBar.addEventListener("oz:show",drawBar);
  t.addEventListener("owner",()=>queueMicrotask(drawBar));t.addEventListener("profile",()=>queueMicrotask(drawBar));
  e.addEventListener("input", P);
  function L() {
    l = t.owner;
    const R = !!l && l.fields006b !== void 0 && !Gs(l.fields006b);
    e.inert = !l || R;
    for (const D of n) e.elements.namedItem(D).value = l?.[D] ?? "";
    if (a = Qx(R ? {
      gender: l?.gender,
      age: l?.age
    } : l), !R) for (const D of Zs) a[D] = [...(l?.fields006b?.values[D] ?? [])];
    f(), o = [...(l?.emojis ?? [])], r();
    for (const D of s) i[D] = lo(D, l?.[D] ?? []), e.querySelector(`[data-profile-expression="${D}"] div`).innerHTML = Or(D, i[D]);
    if (b = JSON.stringify(k()), l && !R) try {
      const D = JSON.parse(Fe.getItem("oz.profile.draft." + l.id) ?? "null");
      if (D && D.base === b) {
        e.elements.namedItem("name").value = D.name, a = D.personal, o = D.emojis, f(), r();
        for (const ne of s) i[ne] = D[ne], e.querySelector('[data-profile-expression="' + ne + '"] div').innerHTML = Or(ne, i[ne]);
      }
    } catch {
      qt("Persona editor");
    }
    if(l&&!R&&JSON.stringify(k())!==b)P();
    v(), Q("persona-message").textContent = R ? uiClosure("invalidPersona") : "";
  }
  const N = Q("persona-badges");
  function A() {
    const R = l ? kv(l.id) : [];
    N.innerHTML = R.length ? R.map(D => `
      <div class="oz-earned-badge">
        <div><strong>◆ ${K(D.outcome)}</strong><small>${K(D.title)}</small></div>
        <label class="e-check"><input type="checkbox" class="oz-switch" role="switch" data-public-badge="${K(D.topic)}"
          aria-label="${K(uiClosure("publicBadge",{name:D.title}))}" ${D.public ? "checked" : ""}> ${K(uiClosure("public"))}</label>
      </div>`).join("") : `<p class="oz-personas-note">${K(emptyStateText(Ih(), 'noBadges'))}</p>`;
  }
  N.onchange = R => {
    const D = R.target,
      ne = D.dataset.publicBadge;
    if (!(!l || !ne || l !== t.owner)) try {
      wv(l.id, ne, D.checked), N.querySelector(`[data-public-badge="${CSS.escape(ne)}"]`)?.focus({
        preventScroll: !0
      });
    } catch {
      D.checked = !D.checked, Q("persona-message").textContent = ui067("badgeVisibilityFailed");
    }
  }, fu.addEventListener("change", R => {
    R.detail === l?.id && A();
  });
  function Z(R, D, ne, F) {
    const X = R.target.closest("button[data-self]");
    if (!X || X.disabled) return !1;
    const ie = X.dataset.self,
      ce = X.dataset.value;
    return D[ie] = Yx(ie, D[ie] ?? [], ce), ne(), (F.querySelector(`[data-self="${ie}"][data-value="${CSS.escape(ce)}"]`) ?? F.querySelector(`[data-self="${ie}"]:not(:disabled)`))?.focus({
      preventScroll: !0
    }), !0;
  }
  let M = {};
  const J = Q("new-persona"),
    E = Q("new-persona-fields"),
    T = () => {
      E.innerHTML = ih(M);
    };
  const updateNewPersonaCopy = () => {
    Q("persona-name").placeholder = clientExperienceText(Ih()).callsign;
    const submit = J.querySelector("[type=submit]");
    submit.textContent = ui067(submit.disabled ? "creatingPersona" : "createPersona");
  };
  window.addEventListener("oz:language", updateNewPersonaCopy);
  updateNewPersonaCopy();
  T();
  function O() {
    l && Fe.setItem("oz.profile.new." + l.id, JSON.stringify({
      name: Q("persona-name").value,
      creating: M
    }));
  }
  J.addEventListener("input", O), E.onclick = R => {
    Z(R, M, T, E) && O();
  }, J.onsubmit = async R => {
    R.preventDefault();
    const D = Q("persona-name"),
      ne = D.value.trim();
    const F = J.querySelector("[type=submit]");
    F.disabled = !0, F.textContent = ui067("creatingPersona");
    const X = l?.id;
    try {
      await t.addPersona(ne, {
        gender: M.gender?.[0] ?? "",
        age: M.age?.[0] ?? "",
        fields006b: {
          version: 1,
          values: {
            relationship: [...(M.relationship ?? [])]
          }
        }
      }), globalThis.OZGTM?.track("persona_created",{action:"create"}), X && Fe.removeItem("oz.profile.new." + X), J.reset(), M = {}, T(), J.querySelector("details").open = !1;
    } catch (ie) {
      Q("persona-message").textContent = fixedValidationMessage(Ih(), ie.message);
    } finally {
      F.disabled = !1, F.textContent = ui067("createPersona");
    }
  }, e.onclick = R => {
    const D = R.target.closest("[data-persona-emoji]")?.dataset.personaEmoji;
    if (D) {
      o = o.includes(D) ? o.filter(ce => ce !== D) : [...o, D].slice(0, 5), r(), P(), e.querySelector('[data-persona-emoji="' + CSS.escape(D) + '"]')?.focus();
      return;
    }
    if (Z(R, a, f, e)) {
      P();
      return;
    }
    const ne = R.target.closest("[data-personal-field]");
    if (ne) {
      const ce = ne.dataset.personalField,
        te = l;
      w0(ne, profileFacetName(ce), Na(ce, t.interests), a[ce] ?? [], ae => {
        if (te !== l || l !== t.owner) return;
        a[ce] = ae, P();
        const fe = ne.closest("section")?.querySelector(".pf-summary");
        fe && (fe.innerHTML = Dc(ae, Na(ce, t.interests)));
      }, 32);
      return;
    }
    const F = R.target.closest("[data-expression]");
    if (!F) return;
    editExpression(F);
  }, e.onsubmit = R => { R.preventDefault(); P();
  }, e.querySelector("[data-profile-reset]").onclick = () => {
    l && Fe.removeItem("oz.profile.draft." + l.id), L();
  }, t.addEventListener("change", f), t.addEventListener("profile", () => {if(!$)L();}), t.addEventListener("owner", () => {
    M = {}, T(), J.reset(), L();
    try {
      const R = l && JSON.parse(Fe.getItem("oz.profile.new." + l.id) ?? "null");
      R && (M = R.creating, Q("persona-name").value = R.name, T());
    } catch {
      qt("new Persona draft");
    }
    A();
  }), L(), A();
}

function uh(t, e) {
  return t === "relevants" ? e.interests.map(n => ({
    id: n.source + ":" + n.key,
    label: n.label
  })) : t === "iam" || t === "want" || t === "emojis" ? zn(t) : t === "roles" ? sv.map(n => ({
    id: n,
    label: n.replaceAll("-", " ").toUpperCase()
  })) : t === "mode" ? [{
    id: "VIRTUAL",
    label: "Virtual"
  }, {
    id: "IRL",
    label: "In real life"
  }] : Na(t, e.interests);
}

function v1(t, e) {
  const n = document.createElement("dialog");
  n.className = "pf-sidebar", n.setAttribute("aria-label", profileDialog("peopleFilters")), Q("device").append(n);
  const s = event => {
    n.open || (a(), n.showModal(), anchorHud068Dialog(n,event?.currentTarget??Q("people-filter-open")));
  };
  Q("people-filter-open").onclick = s, Q("profile-open-filters").onclick = s;
  let i = "";
  function o(c, l) {
    return c === "iam" || c === "want" || c === "emojis" ? Fr(zn(c), l, c === "emojis") : pl(c) ? Dc(l, l.map(d => ({
      id: d,
      label: ['gender','age','relationship'].includes(c) ? Fc(c, d) : lu(c, d)
    }))) : Dc(l, uh(c, t));
  }
  function r(c, l) {
    const d = l.length ? o(c, l) : K(profileDialog("any"));
    return `<button type="button" class="pf-group-row" data-pick="${c}" aria-haspopup="dialog">
      <strong>${K(profileFacetName(c))}</strong>
      <span class="pf-value${l.length ? " selected" : ""}">${d}</span>
      <span class="pf-forward" aria-hidden="true">›</span>
    </button>`;
  }
  function a() {
    if (!n.open && !t.owner) return;
    const c = e.state;
    i = t.owner?.id ?? "", Q("people-filter-open").classList.toggle("pf-active", !!c?.enabled), n.innerHTML = `<header><div><h2>${K(profileDialog("peopleFilters"))}</h2><p>${K(profileDialog("privateTo", {name:t.owner?.name ?? profileDialog("thisPersona")}))}</p></div>
      <button type="button" data-close aria-label="${K(profileDialog("closeFilters"))}">✕</button></header>
      ${e.error ? `<p class="pf-error" role="alert">${K(e.error)}</p>` : c ? `<label class="pf-switch"><span><strong>${K(profileDialog(c.enabled ? "filtersOn" : "filtersOff"))}</strong>
            <small>${K(profileDialog(c.enabled ? "applied" : "savedNotApplied"))}</small></span>
            ${vc('data-master aria-label="' + K(profileDialog('applyFilters')) + '"', c.enabled)}</label>
          <p class="pf-note">${K(profileDialog("matchRule"))}</p>
          <div class="pf-groups">${uf.map(l => r(l, c.groups[l] ?? [])).join("")}</div>
          <button type="button" class="pf-clear-all" data-clear-all ${uf.some(l => c.groups[l]?.length) ? "" : "disabled"}>${K(profileDialog("clearAll"))}</button>` : `<p class="pf-empty">${K(profileDialog("loading"))}</p>`}`;
  }
  n.onchange = c => {
    const l = c.target;
    l.hasAttribute("data-master") && e.mutate(d => {
      d.enabled = l.checked;
    });
  }, n.onclick = c => {
    const l = c.target.closest("button");
    if (!l) return;
    if (l.hasAttribute("data-close")) {
      n.close();
      return;
    }
    if (l.hasAttribute("data-clear-all")) {
      e.mutate(u => {
        u.groups = {};
      });
      return;
    }
    const d = l.dataset.pick;
    if (d && e.state) {
      const u = t.owner?.id;
      w0(l, profileFacetName(d), uh(d, t), e.state.groups[d] ?? [], h => {
        u !== t.owner?.id || u !== e.owner || e.mutate(m => {
          h.length ? m.groups[d] = h : delete m.groups[d];
        });
      }, pl(d) ? Sh[d].filterMax : 32, pl(d) || d === "iam" || d === "want" || d === "emojis" ? d : void 0);
    }
  }, e.addEventListener("change", () => {
    if (Q("people-filter-open").classList.toggle("pf-active", !!e.state?.enabled), n.open) {
      const c = document.activeElement?.closest("[data-master],[data-pick],[data-clear-all]"),
        l = n.scrollTop;
      if (a(), n.scrollTop = l, c) {
        const d = Object.keys(c.dataset)[0],
          u = c.dataset[d],
          h = d === "clearAll" ? "clear-all" : d;
        (n.querySelector(`[data-${h}="${CSS.escape(u ?? "")}"]`) ?? n.querySelector(`[data-pick="${CSS.escape(u ?? "")}"]`))?.focus({
          preventScroll: !0
        });
      }
    }
  }), t.addEventListener("owner", () => {
    n.open && i !== t.owner?.id && n.close(), e.load(t.owner?.id);
  }), t.owner && e.load(t.owner.id);
}

const y1 = typeof Intl.Segmenter == "function" ? new Intl.Segmenter() : void 0;

function b1(t, e, n, s, i) {
  const o = new Zx(t, n);
  m1(t), v1(t, s);
  let r = "",
    a = 0;
  const c = Q("topic-message"),
    l = Q("persona-quick"),
    d = Q("personaSwitch"),
    u = b => {
      const k = b.trim();
      return (y1?.segment(k)[Symbol.iterator]().next().value?.segment ?? Array.from(k)[0] ?? "◇").toLocaleUpperCase();
    };
  function h() {
    Q("persona-quick-options").replaceChildren(...t.owners.map(b => {
      const k = document.createElement("button"),
        w = b.id === t.owner?.id;
      k.type = "button", k.dataset.owner = b.id, k.setAttribute("aria-pressed", String(w));
      const I = t.owners.some($ => $.id !== b.id && $.name === b.name);
      return k.innerHTML = '<span class="persona-sigil" aria-hidden="true">' + K(u(b.name)) + "</span><span>" + K(b.name) + (I ? "<small>" + K(b.id) + "</small>" : "") + '</span><span class="persona-check" aria-hidden="true">' + (w ? "✓" : "") + "</span>", k.onclick = () => {
        l.close(), b.id !== t.owner?.id && t.switchPersona(b);
      }, k;
    }));
  }
  d.onclick = () => {
    h();
    const b = Q("device").getBoundingClientRect(),
      k = d.getBoundingClientRect();
    l.style.setProperty("--quick-right", Math.max(8, innerWidth - Math.min(b.right - 10, k.right + 28)) + "px"), l.style.top = k.bottom + 6 + "px", l.showModal(), d.setAttribute("aria-expanded", "true"), l.querySelector('[aria-pressed="true"]')?.focus(), anchorHud068Dialog(l,d);
  }, l.querySelector("header button").addEventListener("click", () => l.close()), l.addEventListener("close", () => {
    d.setAttribute("aria-expanded", "false"), d.focus({
      preventScroll: !0
    });
  }), Q("manage-personas").onclick = () => {
    if (l.close(), Ye().screen === "personas") return;
    const b = location.hash || "#live",
      k = t.owner?.id;
    location.hash = "#personas", history.replaceState({
      ...history.state,
      ozPersonaBack: {
        origin: b,
        owner: k
      }
    }, "");
  };
  function m() {
    const name = t.owner?.name ?? '';
    Q('personaName').textContent = name;
    d.toggleAttribute('data-callsign', personaCallsignPattern.test(name));
    Q("persona-sigil").textContent = t.owner ? u(name) : "", d.setAttribute("aria-label", t.owner ? ui067("switchPersonaTo", {name}) : clientExperienceText(Ih()).shell.switchPersona), l.open && h();
  }
  window.addEventListener("oz:language", m);
  function g() {
    const b = t.selected,
      k = t.owner;
    if (!k) return;
    const w = Ee.records(k.id),
      I = Q("enrol-list"),
      $ = JSON.stringify([k.id, w.map(ie => [ie.topic.source, ie.topic.key, ie.topic.label, ie.revision, Ee.state(k.id, ie.topic)])]);
    if (I.dataset.revision !== $) {
      I.dataset.revision = $;
      const ie = !!I.querySelector("details[open]");
      I.innerHTML = g1(w, te => Ee.state(k.id, te));
      const ce = I.querySelector("details");
      ce && (ce.open = ie), I.onclick = te => {
        const ae = te.target.closest("[data-mine]")?.dataset.mine;
        if (ae !== void 0) {
          const fe = w[+ae].topic;
          t.select(fe.source, fe.key, fe.label);
        }
      };
    }
    if (Q("persona-private-count").textContent = t.interestsOwner === k.id ? String(t.interests.length) : "…", !b) return;
    const v = Ee.state(k.id, b),
      P = Q("topic-eye");
    renderMembership061(P,Ee.canUpdate(k.id,b),v);
    const L = Q("topic-save"),
      N = t.interestsOwner === k.id,
      A = N && t.interests.some(ie => fn(b) === fn(ie));
    L.disabled = !N, L.setAttribute("aria-pressed", String(A));const star=L.querySelector('[data-oz097-star]');if(star)star.textContent=A?'★':'☆';const saveLabel=L.querySelector('[data-oz097-save-label]');if(saveLabel)saveLabel.textContent=ui053('saveTopic');
    const Z = N ? (A ? "Remove private bookmark" : "Save interest privately") + " · " + k.name : "Loading private bookmarks for " + k.name;
    L.title = Z, L.setAttribute("aria-label", Z);
    const M = Ee.canUpdate(k.id,b);
    const E = Q("v9-enrol-action");
    E.textContent = ui053("join"), E.hidden=M, Q("topic-unenrol").hidden=!M, E.title = ui053("join") + " · " + b.label, Q("topic-badge").innerHTML = e.badge(b.key); oz47RenderTopicBar(k,b,M);
    oz48Footer(b,M);
    const qualify=Q("oz50-topic-qualify"),qualifyContext=e.hasQuestionnaire(b.key,true)?gh(b.key,true):"";
    qualify.hidden=!qualifyContext;qualify.dataset.questions=b.key;qualify.dataset.context=qualifyContext;qualify.dataset.topicLabel=b.label;
    const T = oz48DirectPeers(k.id,Ee.people(k.id, b)),
      R = Ee.listening(k.id, b),
      relevant=oz47RelevantPeers(k.id,b,T,s.owner===k.id?s.state:void 0),
      question=e.hasQuestionnaire(b.key,true)?gh(b.key,true):"",
      earned=!!pd(k.id,b.key),
      D = new Map(T.map(ie => [ie, i.recipient(k.id, ie)])),
      ne = JSON.stringify([k.id, b.source, b.key, v, R, T.map(ie => [ie.token, ie.sequence, D.get(ie)?.requestId]),relevant.map(p=>[p.key,p.sample.event.sequence,p.sample.context,p.status.online,p.conversation?.id]),question,earned,M,s.owner, s.state, s.error]);
    if (r === ne) {
      Ye().screen === "topic" && lb(Q("topic-people"));
      return;
    }
    r = ne;
    const F = ++a,
      X = ie => {
        if (F !== a) return;
        if (s.owner !== k.id || !s.state) {
          delete Q("topic-people").dataset.oz45Draw;
          Q("topic-people").innerHTML = `<div class="oz-people-head"><strong>${K(ozDisclosureText("people"))}</strong></div><p class="oz-people-empty">${K(s.error || ozDisclosureText("loadingPeople"))}</p>`;
          return;
        }
        const ce = s.state.enabled ? T.filter(te => bh(te, s.state)) : T;
        const list=Q("topic-people"), html=db(ce, ie, R, T.length, s.state.enabled, v, D,{owner:k.id,topic:b,enrolled:M,question,earned,relevant});
        if (list.dataset.oz45Draw !== html || !list.querySelector(".oz-people-head")) { list.innerHTML=html; list.dataset.oz45Draw=html; }
        oz34RefreshPeerPresence(list);
      };
    T.some(ie => ie.relevants.length) ? nn().then(ie => {
      const ce = new Map();
      for (const te of T) for (const ae of te.relevants) {
        const fe = ie.concepts.get(ae.startsWith("semantic:") ? ae.slice(9) : ae);
        fe && ce.set(ae, fe.reviewLabel);
      }
      X(ce);
    }).catch(() => X(new Map())) : X(new Map());
  }
  Xs.addEventListener("change", () => {
    r = "", g();
  });
  let oz48LastObservation='';
  const oz48ObserveEntry=()=>{
    if(Ye().screen!=='topic'||!t.owner||!t.selected){oz48LastObservation='';return;}
    const key=JSON.stringify([t.owner.id,t.selected.source,t.selected.key]);
    if(key===oz48LastObservation)return;oz48LastObservation=key;Ee.observeTopic(t.owner.id,t.selected);
  };
  const f = () => {
    oz48ObserveEntry();e.checkAvailability(), t.selected && (Q("topic").dataset.context = fn(t.selected));
    const b = t.context;
    Q("topic-description").textContent = b?.description ?? "", c.textContent = "", g();
  };
  Q("oz50-topic-qualify").onclick = event => e.action(event.currentTarget);
  return t.addEventListener("topic", f), Q("topic-badge").onclick = b => {
    const k = b.target.closest("button");
    k && e.action(k);
  }, Q("topic-entry").onsubmit = b => {
    b.preventDefault(), Q("topic-entry-error").textContent = "", t.select("text", Q("topic-search").value).catch(k => Q("topic-entry-error").textContent = k.message);
  }, t.addEventListener("owner", () => {
    r = "", m(), f();
  }), t.addEventListener("profile", m), t.addEventListener("change", () => {
    m(), g();
  }), s.addEventListener("change", g), i.changes.addEventListener("change", () => {
    Ye().screen === "topic" && g();
  }), e.addEventListener("change", g), Ee.addEventListener("change", () => {
    t.dispatchEvent(new Event("activity")), ["topic", "enrol", "personas"].includes(Ye().screen) && g();
  }), {
    backEditor: b => o.returnFrom(b),
    filters: s,
    openSpotEnrol: b => o.open(b),
    route(b) {
      o.route(b);if(b==='topic')oz48ObserveEntry();else oz48LastObservation=''; b === "topic" && t.selected && Q("topic").dataset.context !== fn(t.selected) && f(), ["topic", "enrol", "personas"].includes(b) && g();
    }
  };
}

function rd(t, e, n) {
  const s = t.topicType;
  if (e === "interests") return s !== "A";
  if (s === "I") return e !== "activities";
  if (!n) return !0;
  const i = o => o.toLowerCase().replace(/[\s_-]/g, "");
  return Object.entries(n.values).every(([o, r]) => {
    const a = t.facets?.[o];
    return !r || (a?.length ? a.some(c => i(c) === i(r)) : n.unknown);
  }) || e === "all" && s === "B";
}

const ozFacetLabels = {"en":{"axes":{"Cadence":"Cadence","Channel":"Channel","Commitment":"Commitment","Company":"Company","Delivery":"Delivery","Environment":"Environment","Format":"Format","Handoff":"Handoff","Horizon":"Horizon","Medium":"Medium","Meeting":"Meeting","Pattern":"Pattern","Place":"Place","Reach":"Reach","Scale":"Scale","Scope":"Scope","Setting":"Setting","Stay":"Stay","Style":"Style","Team":"Team","Timing":"Timing","Who for":"Who for"},"values":{"ADULT":"Adult","AIR":"Air","AT HOME":"At home","CASUAL":"Casual","CHILD":"Child","COMPETITIVE":"Competitive","DAY":"Day","DAY TRIP":"Day trip","DIGITAL":"Digital","FAR":"Far","GROUP":"Group","HOME":"Home","IN PERSON":"In person","INDOOR":"Indoor","LAND":"Land","LOCAL":"Local","NEAR":"Near","NOW":"Now","OLDER ADULT":"Older adult","ON-SITE":"On-site","ONE SESSION":"One session","ONE-OFF":"One-off","ONGOING":"Ongoing","ONLINE":"Online","OUT":"Out","OUTDOOR":"Outdoor","OVERNIGHT":"Overnight","PHYSICAL":"Physical","PROJECT":"Project","QUICK":"Quick","REGULAR":"Regular","REMOTE":"Remote","SCHEDULED":"Scheduled","SOLO":"Solo (one-to-one)","TEAM":"Team","VERY FAR":"Very far","WATER":"Water","WIDER":"Wider","WORKSHOP":"Workshop"},"controls":{"any":"Any","untagged":"Include untagged","reset":"Reset"}},"he":{"axes":{"Cadence":"תדירות","Channel":"ערוץ","Commitment":"היקף המחויבות","Company":"הרכב המשתתפים","Delivery":"אופן מתן השירות","Environment":"סביבה","Format":"פורמט","Handoff":"אופן מסירה","Horizon":"מרחק","Medium":"מדיה","Meeting":"מפגש","Pattern":"דפוס","Place":"מקום","Reach":"טווח השפעה","Scale":"היקף","Scope":"סוג המשימה","Setting":"מסגרת","Stay":"שהייה","Style":"סגנון","Team":"צוות","Timing":"מועד","Who for":"למי מיועד"},"values":{"ADULT":"מבוגר","AIR":"אוויר","AT HOME":"בבית","CASUAL":"לא תחרותי","CHILD":"ילד","COMPETITIVE":"תחרותי","DAY":"יום","DAY TRIP":"טיול יום","DIGITAL":"דיגיטלי","FAR":"רחוק","GROUP":"קבוצה","HOME":"בית","IN PERSON":"פנים אל פנים","INDOOR":"בפנים","LAND":"יבשה","LOCAL":"מקומי","NEAR":"קרוב","NOW":"עכשיו","OLDER ADULT":"מבוגר יותר","ON-SITE":"במקום","ONE SESSION":"מפגש אחד","ONE-OFF":"חד־פעמי","ONGOING":"מתמשך","ONLINE":"מקוון","OUT":"בחוץ","OUTDOOR":"באוויר הפתוח","OVERNIGHT":"כולל לינה","PHYSICAL":"פיזי","PROJECT":"פרויקט","QUICK":"מהיר","REGULAR":"קבוע","REMOTE":"מרחוק","SCHEDULED":"מתוכנן","SOLO":"אחד על אחד","TEAM":"צוות","VERY FAR":"רחוק מאוד","WATER":"מים","WIDER":"רחב יותר","WORKSHOP":"סדנה"},"controls":{"any":"הכול","untagged":"כולל ללא תיוג","reset":"איפוס"}},"ru":{"axes":{"Cadence":"Периодичность","Channel":"Канал","Commitment":"Обязательства","Company":"Компания","Delivery":"Формат оказания","Environment":"Среда","Format":"Формат","Handoff":"Передача","Horizon":"Расстояние","Medium":"Среда проведения","Meeting":"Встреча","Pattern":"Регулярность","Place":"Место","Reach":"Охват","Scale":"Масштаб","Scope":"Объём","Setting":"Условия","Stay":"Пребывание","Style":"Стиль","Team":"Команда","Timing":"Время","Who for":"Для кого"},"values":{"ADULT":"ВЗРОСЛЫЙ","AIR":"ВОЗДУХ","AT HOME":"ДОМА","CASUAL":"НЕФОРМАЛЬНО","CHILD":"РЕБЁНОК","COMPETITIVE":"СОРЕВНОВАТЕЛЬНО","DAY":"ДЕНЬ","DAY TRIP":"ОДНОДНЕВНАЯ ПОЕЗДКА","DIGITAL":"ЦИФРОВОЙ","FAR":"ДАЛЕКО","GROUP":"ГРУППА","HOME":"ДОМ","IN PERSON":"ЛИЧНО","INDOOR":"В ПОМЕЩЕНИИ","LAND":"СУША","LOCAL":"МЕСТНО","NEAR":"РЯДОМ","NOW":"СЕЙЧАС","OLDER ADULT":"ПОЖИЛОЙ ВЗРОСЛЫЙ","ON-SITE":"НА МЕСТЕ","ONE SESSION":"ОДИН СЕАНС","ONE-OFF":"РАЗОВО","ONGOING":"ПОСТОЯННО","ONLINE":"ОНЛАЙН","OUT":"ВНЕ ДОМА","OUTDOOR":"НА УЛИЦЕ","OVERNIGHT":"С НОЧЁВКОЙ","PHYSICAL":"ФИЗИЧЕСКИЙ","PROJECT":"ПРОЕКТ","QUICK":"БЫСТРО","REGULAR":"РЕГУЛЯРНО","REMOTE":"УДАЛЁННО","SCHEDULED":"ПО РАСПИСАНИЮ","SOLO":"Один на один","TEAM":"КОМАНДА","VERY FAR":"ОЧЕНЬ ДАЛЕКО","WATER":"ВОДА","WIDER":"ШИРЕ","WORKSHOP":"МАСТЕРСКАЯ"},"controls":{"any":"Любой","untagged":"Включить без меток","reset":"Сбросить"}},"ja":{"axes":{"Cadence":"頻度","Channel":"方法","Commitment":"関わり方","Company":"参加人数","Delivery":"提供方法","Environment":"環境","Format":"形式","Handoff":"受け渡し","Horizon":"距離","Medium":"媒体","Meeting":"会い方","Pattern":"実施パターン","Place":"場所","Reach":"範囲","Scale":"規模","Scope":"作業範囲","Setting":"実施環境","Stay":"滞在","Style":"スタイル","Team":"チーム","Timing":"時期","Who for":"対象者"},"values":{"ADULT":"大人","AIR":"空","AT HOME":"自宅で","CASUAL":"気軽に","CHILD":"子ども","COMPETITIVE":"競技志向","DAY":"日中","DAY TRIP":"日帰り","DIGITAL":"デジタル","FAR":"遠い","GROUP":"グループ","HOME":"自宅","IN PERSON":"対面","INDOOR":"屋内","LAND":"陸","LOCAL":"地域内","NEAR":"近い","NOW":"今","OLDER ADULT":"高齢者","ON-SITE":"現地","ONE SESSION":"1回","ONE-OFF":"単発","ONGOING":"継続","ONLINE":"オンライン","OUT":"外出先","OUTDOOR":"屋外","OVERNIGHT":"宿泊あり","PHYSICAL":"実物","PROJECT":"プロジェクト","QUICK":"短時間","REGULAR":"定期的","REMOTE":"遠隔","SCHEDULED":"予定あり","SOLO":"1対1","TEAM":"チーム","VERY FAR":"とても遠い","WATER":"水辺","WIDER":"広域","WORKSHOP":"作業場"},"controls":{"any":"すべて","untagged":"未分類も含める","reset":"リセット"}},"ko":{"axes":{"Cadence":"주기","Channel":"방식","Commitment":"참여 기간","Company":"함께하는 사람","Delivery":"제공 방식","Environment":"환경","Format":"형식","Handoff":"전달 방식","Horizon":"거리","Medium":"매체","Meeting":"만남","Pattern":"진행 형태","Place":"장소","Reach":"범위","Scale":"규모","Scope":"작업 범위","Setting":"진행 환경","Stay":"체류","Style":"스타일","Team":"팀","Timing":"시기","Who for":"대상"},"values":{"ADULT":"성인","AIR":"공중","AT HOME":"집에서","CASUAL":"가볍게","CHILD":"어린이","COMPETITIVE":"경쟁적","DAY":"낮","DAY TRIP":"당일 여행","DIGITAL":"디지털","FAR":"먼 곳","GROUP":"그룹","HOME":"집","IN PERSON":"대면","INDOOR":"실내","LAND":"육지","LOCAL":"지역","NEAR":"가까운 곳","NOW":"지금","OLDER ADULT":"고령자","ON-SITE":"현장","ONE SESSION":"한 번","ONE-OFF":"일회성","ONGOING":"지속적","ONLINE":"온라인","OUT":"외출","OUTDOOR":"야외","OVERNIGHT":"숙박","PHYSICAL":"실물","PROJECT":"프로젝트","QUICK":"빠르게","REGULAR":"정기적","REMOTE":"원격","SCHEDULED":"예정됨","SOLO":"일대일","TEAM":"팀","VERY FAR":"매우 먼 곳","WATER":"물","WIDER":"더 넓은 범위","WORKSHOP":"작업실"},"controls":{"any":"전체","untagged":"태그 없는 항목 포함","reset":"초기화"}},"zh-hans":{"axes":{"Cadence":"频率","Channel":"渠道","Commitment":"投入方式","Company":"参与人数","Delivery":"服务方式","Environment":"环境","Format":"形式","Handoff":"交付方式","Horizon":"距离","Medium":"媒介","Meeting":"会面方式","Pattern":"模式","Place":"地点","Reach":"覆盖范围","Scale":"规模","Scope":"任务范围","Setting":"场景","Stay":"停留","Style":"风格","Team":"团队","Timing":"时间","Who for":"适用对象"},"values":{"ADULT":"成人","AIR":"空中","AT HOME":"在家","CASUAL":"休闲","CHILD":"儿童","COMPETITIVE":"竞技","DAY":"白天","DAY TRIP":"一日游","DIGITAL":"数字","FAR":"远","GROUP":"团体","HOME":"家","IN PERSON":"面对面","INDOOR":"室内","LAND":"陆地","LOCAL":"本地","NEAR":"近","NOW":"现在","OLDER ADULT":"老年人","ON-SITE":"现场","ONE SESSION":"一次活动","ONE-OFF":"一次性","ONGOING":"持续","ONLINE":"在线","OUT":"外出","OUTDOOR":"户外","OVERNIGHT":"过夜","PHYSICAL":"实体","PROJECT":"项目","QUICK":"快速","REGULAR":"定期","REMOTE":"远程","SCHEDULED":"已安排","SOLO":"一对一","TEAM":"团队","VERY FAR":"很远","WATER":"水上","WIDER":"更广范围","WORKSHOP":"工作坊"},"controls":{"any":"不限","untagged":"包含未标记项","reset":"重置"}},"es":{"axes":{"Cadence":"Frecuencia","Channel":"Canal","Commitment":"Compromiso","Company":"Compañía","Delivery":"Entrega","Environment":"Entorno","Format":"Formato","Handoff":"Entrega a otra persona","Horizon":"Horizonte","Medium":"Medio","Meeting":"Encuentro","Pattern":"Patrón","Place":"Lugar","Reach":"Alcance","Scale":"Escala","Scope":"Ámbito","Setting":"Ambiente","Stay":"Estancia","Style":"Estilo","Team":"Equipo","Timing":"Momento","Who for":"Para quién"},"values":{"ADULT":"Adulto","AIR":"Aire","AT HOME":"En casa","CASUAL":"Informal","CHILD":"Niño","COMPETITIVE":"Competitivo","DAY":"Día","DAY TRIP":"Excursión de un día","DIGITAL":"Digital","FAR":"Lejos","GROUP":"Grupo","HOME":"Hogar","IN PERSON":"Presencial","INDOOR":"Interior","LAND":"Tierra","LOCAL":"Local","NEAR":"Cerca","NOW":"Ahora","OLDER ADULT":"Persona mayor","ON-SITE":"En el lugar","ONE SESSION":"Una sesión","ONE-OFF":"Puntual","ONGOING":"Continuo","ONLINE":"En línea","OUT":"Fuera","OUTDOOR":"Al aire libre","OVERNIGHT":"Con pernocta","PHYSICAL":"Físico","PROJECT":"Proyecto","QUICK":"Rápido","REGULAR":"Regular","REMOTE":"A distancia","SCHEDULED":"Programado","SOLO":"Uno a uno","TEAM":"Equipo","VERY FAR":"Muy lejos","WATER":"Agua","WIDER":"Más amplio","WORKSHOP":"Taller"},"controls":{"any":"Cualquiera","untagged":"Incluir sin etiqueta","reset":"Restablecer"}},"pt-br":{"axes":{"Cadence":"Frequência","Channel":"Canal","Commitment":"Compromisso","Company":"Companhia","Delivery":"Entrega","Environment":"Ambiente","Format":"Formato","Handoff":"Transferência","Horizon":"Horizonte","Medium":"Meio","Meeting":"Encontro","Pattern":"Padrão","Place":"Lugar","Reach":"Alcance","Scale":"Escala","Scope":"Escopo","Setting":"Contexto","Stay":"Estadia","Style":"Estilo","Team":"Equipe","Timing":"Momento","Who for":"Para quem"},"values":{"ADULT":"Adulto","AIR":"Ar","AT HOME":"Em casa","CASUAL":"Casual","CHILD":"Criança","COMPETITIVE":"Competitivo","DAY":"Dia","DAY TRIP":"Passeio de um dia","DIGITAL":"Digital","FAR":"Longe","GROUP":"Grupo","HOME":"Casa","IN PERSON":"Presencial","INDOOR":"Em ambiente fechado","LAND":"Terra","LOCAL":"Local","NEAR":"Perto","NOW":"Agora","OLDER ADULT":"Pessoa idosa","ON-SITE":"No local","ONE SESSION":"Uma sessão","ONE-OFF":"Pontual","ONGOING":"Contínuo","ONLINE":"On-line","OUT":"Fora","OUTDOOR":"Ao ar livre","OVERNIGHT":"Com pernoite","PHYSICAL":"Físico","PROJECT":"Projeto","QUICK":"Rápido","REGULAR":"Regular","REMOTE":"Remoto","SCHEDULED":"Agendado","SOLO":"Um a um","TEAM":"Equipe","VERY FAR":"Muito longe","WATER":"Água","WIDER":"Mais amplo","WORKSHOP":"Oficina"},"controls":{"any":"Qualquer","untagged":"Incluir sem etiqueta","reset":"Redefinir"}},"hi":{"axes":{"Cadence":"आवृत्ति","Channel":"माध्यम","Commitment":"प्रतिबद्धता","Company":"साथ","Delivery":"डिलीवरी","Environment":"परिवेश","Format":"प्रारूप","Handoff":"हस्तांतरण","Horizon":"समय-सीमा","Medium":"माध्यम का प्रकार","Meeting":"मुलाक़ात","Pattern":"पैटर्न","Place":"स्थान","Reach":"पहुँच","Scale":"पैमाना","Scope":"दायरा","Setting":"वातावरण","Stay":"ठहराव","Style":"शैली","Team":"टीम","Timing":"समय","Who for":"किसके लिए"},"values":{"ADULT":"वयस्क","AIR":"हवा","AT HOME":"घर पर","CASUAL":"अनौपचारिक","CHILD":"बच्चा","COMPETITIVE":"प्रतिस्पर्धी","DAY":"दिन","DAY TRIP":"एक दिन की यात्रा","DIGITAL":"डिजिटल","FAR":"दूर","GROUP":"समूह","HOME":"घर","IN PERSON":"आमने-सामने","INDOOR":"भीतर","LAND":"ज़मीन","LOCAL":"स्थानीय","NEAR":"पास","NOW":"अभी","OLDER ADULT":"वरिष्ठ वयस्क","ON-SITE":"मौके पर","ONE SESSION":"एक सत्र","ONE-OFF":"एक बार","ONGOING":"जारी","ONLINE":"ऑनलाइन","OUT":"बाहर","OUTDOOR":"खुले में","OVERNIGHT":"रात भर","PHYSICAL":"भौतिक","PROJECT":"परियोजना","QUICK":"जल्दी","REGULAR":"नियमित","REMOTE":"दूरस्थ","SCHEDULED":"निर्धारित","SOLO":"एक-से-एक","TEAM":"टीम","VERY FAR":"बहुत दूर","WATER":"पानी","WIDER":"अधिक व्यापक","WORKSHOP":"कार्यशाला"},"controls":{"any":"कोई भी","untagged":"बिना टैग वाले शामिल करें","reset":"रीसेट करें"}},"de":{"axes":{"Cadence":"Häufigkeit","Channel":"Kanal","Commitment":"Verbindlichkeit","Company":"Gesellschaft","Delivery":"Bereitstellung","Environment":"Umgebung","Format":"Format","Handoff":"Übergabe","Horizon":"Zeithorizont","Medium":"Medium","Meeting":"Treffen","Pattern":"Muster","Place":"Ort","Reach":"Reichweite","Scale":"Größenordnung","Scope":"Umfang","Setting":"Rahmen","Stay":"Aufenthalt","Style":"Stil","Team":"Team","Timing":"Zeitpunkt","Who for":"Für wen"},"values":{"ADULT":"Erwachsene","AIR":"Luft","AT HOME":"Zu Hause","CASUAL":"Ungezwungen","CHILD":"Kind","COMPETITIVE":"Wettbewerbsorientiert","DAY":"Tag","DAY TRIP":"Tagesausflug","DIGITAL":"Digital","FAR":"Weit entfernt","GROUP":"Gruppe","HOME":"Zuhause","IN PERSON":"Persönlich","INDOOR":"Drinnen","LAND":"Land","LOCAL":"Lokal","NEAR":"In der Nähe","NOW":"Jetzt","OLDER ADULT":"Ältere Erwachsene","ON-SITE":"Vor Ort","ONE SESSION":"Eine Sitzung","ONE-OFF":"Einmalig","ONGOING":"Fortlaufend","ONLINE":"Online","OUT":"Unterwegs","OUTDOOR":"Draußen","OVERNIGHT":"Mit Übernachtung","PHYSICAL":"Physisch","PROJECT":"Projekt","QUICK":"Schnell","REGULAR":"Regelmäßig","REMOTE":"Aus der Ferne","SCHEDULED":"Geplant","SOLO":"Eins zu eins","TEAM":"Team","VERY FAR":"Sehr weit entfernt","WATER":"Wasser","WIDER":"Weiter gefasst","WORKSHOP":"Workshop"},"controls":{"any":"Beliebig","untagged":"Ohne Zuordnung einschließen","reset":"Zurücksetzen"}},"fr":{"axes":{"Cadence":"Fréquence","Channel":"Canal","Commitment":"Engagement","Company":"Compagnie","Delivery":"Livraison","Environment":"Environnement","Format":"Format","Handoff":"Transmission","Horizon":"Horizon","Medium":"Support","Meeting":"Rencontre","Pattern":"Rythme","Place":"Lieu","Reach":"Portée","Scale":"Échelle","Scope":"Périmètre","Setting":"Cadre","Stay":"Séjour","Style":"Style","Team":"Équipe","Timing":"Moment","Who for":"Pour qui"},"values":{"ADULT":"Adulte","AIR":"Air","AT HOME":"À domicile","CASUAL":"Décontracté","CHILD":"Enfant","COMPETITIVE":"Compétitif","DAY":"Jour","DAY TRIP":"Excursion d’une journée","DIGITAL":"Numérique","FAR":"Loin","GROUP":"Groupe","HOME":"Domicile","IN PERSON":"En personne","INDOOR":"À l’intérieur","LAND":"Terre","LOCAL":"Local","NEAR":"À proximité","NOW":"Maintenant","OLDER ADULT":"Personne âgée","ON-SITE":"Sur place","ONE SESSION":"Une séance","ONE-OFF":"Ponctuel","ONGOING":"En cours","ONLINE":"En ligne","OUT":"À l’extérieur","OUTDOOR":"En plein air","OVERNIGHT":"Avec nuitée","PHYSICAL":"Physique","PROJECT":"Projet","QUICK":"Rapide","REGULAR":"Régulier","REMOTE":"À distance","SCHEDULED":"Planifié","SOLO":"En tête-à-tête","TEAM":"Équipe","VERY FAR":"Très loin","WATER":"Eau","WIDER":"Plus large","WORKSHOP":"Atelier"},"controls":{"any":"Indifférent","untagged":"Inclure les éléments sans étiquette","reset":"Réinitialiser"}},"it":{"axes":{"Cadence":"Frequenza","Channel":"Canale","Commitment":"Impegno","Company":"Compagnia","Delivery":"Consegna","Environment":"Ambiente","Format":"Formato","Handoff":"Passaggio di consegne","Horizon":"Orizzonte","Medium":"Mezzo","Meeting":"Incontro","Pattern":"Schema","Place":"Luogo","Reach":"Portata","Scale":"Scala","Scope":"Ambito","Setting":"Contesto","Stay":"Soggiorno","Style":"Stile","Team":"Squadra","Timing":"Momento","Who for":"Per chi"},"values":{"ADULT":"Adulto","AIR":"Aria","AT HOME":"A casa","CASUAL":"Informale","CHILD":"Bambino","COMPETITIVE":"Competitivo","DAY":"Giorno","DAY TRIP":"Gita in giornata","DIGITAL":"Digitale","FAR":"Lontano","GROUP":"Gruppo","HOME":"Casa","IN PERSON":"Di persona","INDOOR":"Al chiuso","LAND":"Terra","LOCAL":"Locale","NEAR":"Vicino","NOW":"Ora","OLDER ADULT":"Persona anziana","ON-SITE":"Sul posto","ONE SESSION":"Una sessione","ONE-OFF":"Occasionale","ONGOING":"Continuativo","ONLINE":"Online","OUT":"Fuori","OUTDOOR":"All’aperto","OVERNIGHT":"Con pernottamento","PHYSICAL":"Fisico","PROJECT":"Progetto","QUICK":"Rapido","REGULAR":"Regolare","REMOTE":"A distanza","SCHEDULED":"Programmato","SOLO":"Uno a uno","TEAM":"Squadra","VERY FAR":"Molto lontano","WATER":"Acqua","WIDER":"Più ampio","WORKSHOP":"Laboratorio"},"controls":{"any":"Qualsiasi","untagged":"Includi senza etichetta","reset":"Reimposta"}},"pl":{"axes":{"Company":"Towarzystwo","Meeting":"Spotkanie","Delivery":"Realizacja","Timing":"Termin","Pattern":"Częstotliwość","Place":"Miejsce","Who for":"Dla kogo","Environment":"Otoczenie","Scope":"Zakres","Commitment":"Zaangażowanie","Setting":"Warunki","Team":"Zespół","Format":"Forma","Handoff":"Przekazanie","Horizon":"Odległość","Stay":"Pobyt","Channel":"Kanał","Medium":"Medium","Style":"Styl","Scale":"Skala","Cadence":"Rytm","Reach":"Zasięg"},"values":{"ADULT":"Dorosły","AIR":"Powietrze","AT HOME":"W domu","CASUAL":"Rekreacyjnie","CHILD":"Dziecko","COMPETITIVE":"Rywalizacja","DAY":"Dzień","DAY TRIP":"Wycieczka jednodniowa","DIGITAL":"Cyfrowy","FAR":"Daleko","GROUP":"Grupa","HOME":"Dom","IN PERSON":"Osobiście","INDOOR":"W pomieszczeniu","LAND":"Ląd","LOCAL":"Lokalnie","NEAR":"Blisko","NOW":"Teraz","OLDER ADULT":"Starsza osoba","ON-SITE":"Na miejscu","ONE SESSION":"Jedna sesja","ONE-OFF":"Jednorazowo","ONGOING":"Ciągle","ONLINE":"Online","OUT":"Poza domem","OUTDOOR":"Na zewnątrz","OVERNIGHT":"Z noclegiem","PHYSICAL":"Fizyczny","PROJECT":"Projekt","QUICK":"Szybko","REGULAR":"Regularnie","REMOTE":"Zdalnie","SCHEDULED":"Zaplanowane","SOLO":"Jeden na jeden","TEAM":"Zespół","VERY FAR":"Bardzo daleko","WATER":"Woda","WIDER":"Szerzej","WORKSHOP":"Warsztat"},"controls":{"any":"Dowolny","untagged":"Uwzględnij bez etykiety","reset":"Resetuj"}},"uk":{"axes":{"Company":"Компанія","Meeting":"Зустріч","Delivery":"Надання","Timing":"Час","Pattern":"Періодичність","Place":"Місце","Who for":"Для кого","Environment":"Середовище","Scope":"Обсяг","Commitment":"Залученість","Setting":"Умови","Team":"Команда","Format":"Формат","Handoff":"Передача","Horizon":"Відстань","Stay":"Перебування","Channel":"Канал","Medium":"Носій","Style":"Стиль","Scale":"Масштаб","Cadence":"Ритм","Reach":"Охоплення"},"values":{"ADULT":"Дорослий","AIR":"Повітря","AT HOME":"Удома","CASUAL":"Невимушено","CHILD":"Дитина","COMPETITIVE":"Змагальний","DAY":"День","DAY TRIP":"Одноденна поїздка","DIGITAL":"Цифровий","FAR":"Далеко","GROUP":"Група","HOME":"Дім","IN PERSON":"Особисто","INDOOR":"У приміщенні","LAND":"Суша","LOCAL":"Локально","NEAR":"Поблизу","NOW":"Зараз","OLDER ADULT":"Людина старшого віку","ON-SITE":"На місці","ONE SESSION":"Одна сесія","ONE-OFF":"Одноразово","ONGOING":"Постійно","ONLINE":"Онлайн","OUT":"Поза домом","OUTDOOR":"Надворі","OVERNIGHT":"З ночівлею","PHYSICAL":"Фізичний","PROJECT":"Проєкт","QUICK":"Швидко","REGULAR":"Регулярно","REMOTE":"Віддалено","SCHEDULED":"Заплановано","SOLO":"Один на один","TEAM":"Команда","VERY FAR":"Дуже далеко","WATER":"Вода","WIDER":"Ширше","WORKSHOP":"Майстерня"},"controls":{"any":"Будь-який","untagged":"Включити без позначки","reset":"Скинути"}},"nl":{"axes":{"Company":"Gezelschap","Meeting":"Ontmoeting","Delivery":"Uitvoering","Timing":"Tijdstip","Pattern":"Patroon","Place":"Plaats","Who for":"Voor wie","Environment":"Omgeving","Scope":"Omvang","Commitment":"Betrokkenheid","Setting":"Setting","Team":"Team","Format":"Vorm","Handoff":"Overdracht","Horizon":"Afstand","Stay":"Verblijf","Channel":"Kanaal","Medium":"Medium","Style":"Stijl","Scale":"Schaal","Cadence":"Frequentie","Reach":"Bereik"},"values":{"ADULT":"Volwassene","AIR":"Lucht","AT HOME":"Thuis","CASUAL":"Ontspannen","CHILD":"Kind","COMPETITIVE":"Competitief","DAY":"Dag","DAY TRIP":"Dagtocht","DIGITAL":"Digitaal","FAR":"Ver","GROUP":"Groep","HOME":"Thuis","IN PERSON":"Persoonlijk","INDOOR":"Binnen","LAND":"Land","LOCAL":"Lokaal","NEAR":"Dichtbij","NOW":"Nu","OLDER ADULT":"Oudere","ON-SITE":"Op locatie","ONE SESSION":"Eén sessie","ONE-OFF":"Eenmalig","ONGOING":"Doorlopend","ONLINE":"Online","OUT":"Buitenshuis","OUTDOOR":"Buiten","OVERNIGHT":"Met overnachting","PHYSICAL":"Fysiek","PROJECT":"Project","QUICK":"Snel","REGULAR":"Regelmatig","REMOTE":"Op afstand","SCHEDULED":"Gepland","SOLO":"Eén op één","TEAM":"Team","VERY FAR":"Heel ver","WATER":"Water","WIDER":"Breder","WORKSHOP":"Werkplaats"},"controls":{"any":"Alles","untagged":"Zonder label opnemen","reset":"Resetten"}},"el":{"axes":{"Company":"Παρέα","Meeting":"Συνάντηση","Delivery":"Παροχή","Timing":"Χρόνος","Pattern":"Συχνότητα","Place":"Τοποθεσία","Who for":"Για ποιον","Environment":"Περιβάλλον","Scope":"Εύρος","Commitment":"Δέσμευση","Setting":"Πλαίσιο","Team":"Ομάδα","Format":"Μορφή","Handoff":"Παράδοση","Horizon":"Απόσταση","Stay":"Διαμονή","Channel":"Κανάλι","Medium":"Μέσο","Style":"Στυλ","Scale":"Κλίμακα","Cadence":"Ρυθμός","Reach":"Εμβέλεια"},"values":{"ADULT":"Ενήλικος","AIR":"Αέρας","AT HOME":"Στο σπίτι","CASUAL":"Χαλαρά","CHILD":"Παιδί","COMPETITIVE":"Ανταγωνιστικά","DAY":"Ημέρα","DAY TRIP":"Ημερήσια εκδρομή","DIGITAL":"Ψηφιακό","FAR":"Μακριά","GROUP":"Ομάδα","HOME":"Σπίτι","IN PERSON":"Διά ζώσης","INDOOR":"Σε εσωτερικό χώρο","LAND":"Ξηρά","LOCAL":"Τοπικά","NEAR":"Κοντά","NOW":"Τώρα","OLDER ADULT":"Ηλικιωμένος","ON-SITE":"Επιτόπου","ONE SESSION":"Μία συνεδρία","ONE-OFF":"Μεμονωμένα","ONGOING":"Σε εξέλιξη","ONLINE":"Διαδικτυακά","OUT":"Εκτός σπιτιού","OUTDOOR":"Σε εξωτερικό χώρο","OVERNIGHT":"Με διανυκτέρευση","PHYSICAL":"Φυσικό","PROJECT":"Έργο","QUICK":"Γρήγορα","REGULAR":"Τακτικά","REMOTE":"Εξ αποστάσεως","SCHEDULED":"Προγραμματισμένα","SOLO":"Ένας προς έναν","TEAM":"Ομάδα","VERY FAR":"Πολύ μακριά","WATER":"Νερό","WIDER":"Ευρύτερα","WORKSHOP":"Εργαστήριο"},"controls":{"any":"Οποιοδήποτε","untagged":"Να συμπεριληφθούν χωρίς ετικέτα","reset":"Επαναφορά"}},"cs":{"axes":{"Company":"Společnost","Meeting":"Setkání","Delivery":"Provedení","Timing":"Čas","Pattern":"Pravidelnost","Place":"Místo","Who for":"Pro koho","Environment":"Prostředí","Scope":"Rozsah","Commitment":"Závazek","Setting":"Prostředí setkání","Team":"Tým","Format":"Forma","Handoff":"Předání","Horizon":"Vzdálenost","Stay":"Pobyt","Channel":"Kanál","Medium":"Médium","Style":"Styl","Scale":"Měřítko","Cadence":"Frekvence","Reach":"Dosah"},"values":{"ADULT":"Dospělý","AIR":"Vzduch","AT HOME":"Doma","CASUAL":"Rekreačně","CHILD":"Dítě","COMPETITIVE":"Soutěžně","DAY":"Den","DAY TRIP":"Jednodenní výlet","DIGITAL":"Digitální","FAR":"Daleko","GROUP":"Skupina","HOME":"Domov","IN PERSON":"Osobně","INDOOR":"Uvnitř","LAND":"Země","LOCAL":"Místní","NEAR":"Blízko","NOW":"Nyní","OLDER ADULT":"Starší dospělý","ON-SITE":"Na místě","ONE SESSION":"Jedno setkání","ONE-OFF":"Jednorázově","ONGOING":"Průběžně","ONLINE":"Online","OUT":"Mimo domov","OUTDOOR":"Venku","OVERNIGHT":"S přenocováním","PHYSICAL":"Fyzický","PROJECT":"Projekt","QUICK":"Rychle","REGULAR":"Pravidelně","REMOTE":"Na dálku","SCHEDULED":"Naplánováno","SOLO":"Jeden na jednoho","TEAM":"Tým","VERY FAR":"Velmi daleko","WATER":"Voda","WIDER":"Širší","WORKSHOP":"Dílna"},"controls":{"any":"Libovolné","untagged":"Zahrnout bez označení","reset":"Resetovat"}},"sv":{"axes":{"Company":"Sällskap","Meeting":"Möte","Delivery":"Utförande","Timing":"Tid","Pattern":"Mönster","Place":"Plats","Who for":"För vem","Environment":"Miljö","Scope":"Omfattning","Commitment":"Engagemang","Setting":"Sammanhang","Team":"Lag","Format":"Format","Handoff":"Överlämning","Horizon":"Avstånd","Stay":"Vistelse","Channel":"Kanal","Medium":"Medium","Style":"Stil","Scale":"Skala","Cadence":"Frekvens","Reach":"Räckvidd"},"values":{"ADULT":"Vuxen","AIR":"Luft","AT HOME":"Hemma","CASUAL":"Avslappnat","CHILD":"Barn","COMPETITIVE":"Tävlingsinriktat","DAY":"Dag","DAY TRIP":"Dagsutflykt","DIGITAL":"Digitalt","FAR":"Långt","GROUP":"Grupp","HOME":"Hem","IN PERSON":"På plats","INDOOR":"Inomhus","LAND":"Land","LOCAL":"Lokalt","NEAR":"Nära","NOW":"Nu","OLDER ADULT":"Äldre vuxen","ON-SITE":"På plats","ONE SESSION":"Ett tillfälle","ONE-OFF":"Engångs","ONGOING":"Pågående","ONLINE":"Online","OUT":"Utanför hemmet","OUTDOOR":"Utomhus","OVERNIGHT":"Med övernattning","PHYSICAL":"Fysiskt","PROJECT":"Projekt","QUICK":"Snabbt","REGULAR":"Regelbundet","REMOTE":"På distans","SCHEDULED":"Planerat","SOLO":"En mot en","TEAM":"Lag","VERY FAR":"Mycket långt","WATER":"Vatten","WIDER":"Bredare","WORKSHOP":"Verkstad"},"controls":{"any":"Alla","untagged":"Inkludera utan etikett","reset":"Återställ"}}}
function w1(t, e) {
  const copy = ozFacetLabels[Ih()] ?? ozFacetLabels.en;
  const axisLabel = name => copy.axes[name] ?? name;
  const valueLabel = value => value ? (copy.values[value] ?? value) : copy.controls.any;
  const s = t.map(axis => {
    const selected = e.values[axis.name] ?? "";
    const options = ["", ...axis.values].map(value => `<option value="${K(value)}"${selected === value ? " selected" : ""}>${K(valueLabel(value))}</option>`);
    return `<label class="nav-facet${selected ? " restricted" : ""}">
      <span aria-hidden="true">${K(axisLabel(axis.name))}: <b>${K(valueLabel(selected))}</b></span>
      <select data-axis="${K(axis.name)}" aria-label="${K(axisLabel(axis.name))}">${options.join("")}</select>
    </label>`;
  });
  if (Object.values(e.values).some(Boolean)) s.push(`<button class="filter-more" data-filter="unknown" role="switch" aria-checked="${e.unknown}"><span class="oz-rail" aria-hidden="true"></span> ${K(copy.controls.untagged)}</button><button class="filter-reset" data-filter="reset">${K(copy.controls.reset)}</button>`);
  return s.join("");
}

const k1 = {
  "users-round": '<circle cx="9" cy="7" r="4"/><path d="M18 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 4a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87"/>',
  handshake: '<path d="m2 12 3-3 4 1 4-3 3 2 6-1v8l-4 2-5 2-3-1-5-4zM7 13l6 5m-3-8 5 4"/>',
  baby: '<circle cx="12" cy="13" r="8"/><path d="M9 12h.01M15 12h.01M9 6c-1.8-3 1-5 3-3 3-2 6 1 3 3"/>',
  house: '<path d="m3 10 9-7 9 7v11H3zM9 21v-7h6v7"/>',
  "briefcase-business": '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  "shopping-bag": '<path d="M5 8h14l1 13H4L5 8ZM9 9V6a3 3 0 0 1 6 0v3"/>',
  plane: '<path d="m22 2-8 20-3-9-9-3 20-8Z"/>',
  utensils: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19M19 3c-3 0-4 4-4 8v3h4v8"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h2a2 2 0 0 0 2-2c0-1-1-2-1-3 0-2 3-1 5-3a5 5 0 0 0 1-4 9 9 0 0 0-9-6Z"/>',
  "gamepad-2": '<path d="M6 12h4m-2-2v4M6 6h12a4 4 0 0 1 3.9 3.2l1 8A3 3 0 0 1 18 20l-3-3H9l-3 3a3 3 0 0 1-4.9-2.8l1-8A4 4 0 0 1 6 6Z"/>',
  dumbbell: '<path d="m6 6 12 12M3 7l4-4M2 11l9-9M17 21l4-4M13 22l9-9"/>',
  trees: '<path d="m4 16 5-12 5 12H4ZM9 16v5M14 18l4-13 4 13h-8ZM18 18v3"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 2v4m6-4v4M9 18v4m6 0v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  wrench: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L2 19l3 3 6.3-6.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"/>',
  "book-open": '<path d="M12 7a8 8 0 0 0-9-2v14a8 8 0 0 1 9 2M12 7a8 8 0 0 1 9-2v14a8 8 0 0 0-9 2V7Z"/>',
  "heart-pulse": '<path d="M20.8 4.6a5 5 0 0 0-7 0L12 6.4l-1.8-1.8a5 5 0 0 0-7 7l8.8 9 8.8-9a5 5 0 0 0 0-7Z"/>',
  "hand-heart": '<path d="M12 19c-4 0-7-2-10-4v-3c2-1 4 0 6 2l4 1 5-2 5 2-9 6-5-1"/>',
  "heart-handshake": '<path d="M20.8 4.6a5 5 0 0 0-7 0L12 6.4l-1.8-1.8a5 5 0 0 0-7 7l8.8 9 8.8-9a5 5 0 0 0 0-7Z"/><path d="m7 14 3 2 4-2 3 2"/>',
  "arrow-left-right": '<path d="M4 7h16m-5-4 5 4-5 4M20 17H4m5-4-5 4 5 4"/>',
  activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M17 4a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="10" cy="7" r="4"/>',
  heart: '<path d="M20.8 4.6a5 5 0 0 0-7 0L12 6.4l-1.8-1.8a5 5 0 0 0-7 7l8.8 9 8.8-9a5 5 0 0 0 0-7Z"/>'
};

function S1(t) {
  return `<span class="l1-glyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${k1[t] || '<circle cx="12" cy="12" r="9"/>'}</svg></span>`;
}

function x1(t, e) {
  if (e) return S1(e);
  const n = t.branch ? "B" : t.concept?.topicType;
  return n === "A" ? '<span class="catmark activity">✳</span>' : n === "I" ? '<span class="catmark">◇</span>' : '<span class="catmark branch">⌁</span>';
}

import {navigatorCopy} from "./navigator-copy.js";
function ozNavText(key, values = {}) {
 const locale=String(Ih() || 'en').toLowerCase().split('-')[0];
 const value=(navigatorCopy[locale] || navigatorCopy.en)[key] ?? navigatorCopy.en[key] ?? '';
 return value.replace(/\{(\w+)\}/g,(token,name)=>Object.hasOwn(values,name)?String(values[name]):token);
}
import {navigatorCounts} from "./navigator-count-copy.js";
function ozNavCountLabel(key) {
 const language=String(Ih() || 'en').toLowerCase().split('-')[0];
 return (navigatorCounts[language] || navigatorCounts.en).labels[key];
}
function ozNavCountText(key, count) {
 const locale=String(Ih() || 'en').toLowerCase();
 const language=locale.split('-')[0];
 const forms=(navigatorCounts[language] || navigatorCounts.en).counts[key];
 const category=new Intl.PluralRules(locale).select(count);
 const number=new Intl.NumberFormat(locale).format(count);
 return (forms[category] || forms.other).replace('{count}', () => number);
}
function E1(t, e, n, s, i, o, r, a = "", peerActivity = "", heatKey = "", membership = "", geoKey = "") {
  const c = 'data-nav-id="' + K(t.id) + '"', l = K(e), d = x1(t,n);
  const questionKey=t.target?.key??t.concept?.conceptId??t.id;
  const q = r ? `<button type="button" class="nav-q" data-questions="${K(questionKey)}" data-context="${K(gh(questionKey,!t.branch))}" data-topic-label="${l}" title="${K(questionnaireText(Ih(), "questions") + " · " + e)}" aria-label="${K(ozNavText("startQuestions", {name:e}))}">Q</button>` : "";
  const arrow = `<button type="button" class="tiny" ${c} aria-label="${ui067Html("openNamed", {name:e})}"><span class="chevron">›</span></button>`;
  const meterKey = geoKey || heatKey;
  const heat = meterKey ? `<span class="oz50-topic-heat" ${geoKey?'data-oz099-geo-heat':'data-oz50-topic-heat'}="${K(meterKey)}" dir="ltr" role="img" aria-label="${K(geoKey?geoTopicReceiptLabel(Ih(),0):ozNavText("topicHeat"))}">${'<span aria-hidden="true"></span>'.repeat(6)}</span>` : "";
  const membershipAttribute = membership ? ` data-topic-membership="${membership}"` : "";
  return `<div class="topic-row oz103-topic-row${meterKey?' oz50-active-topic':''}${membership==='member'?' oz51-joined-topic':''}"${membershipAttribute} data-oz51-row="${K(t.id)}" data-oz51-label="${l}" role="listitem"><button type="button" class="namebutton" aria-label="${l}" ${c}>${d}<span class="name">${l}</span>${i?'<span class="itemmeta">'+K(ozTopicRow('untagged'))+'</span>':''}</button><div class="trailing oz103-trailing"><div class="oz103-row-meta">${a?'<span class="nav-spot '+a+'" aria-label="'+(K(ozTopicRow(a==='direct'?'liveHere':'liveBelow')))+'">[S]</span>':''}${!meterKey&&peerActivity?`<span class="nav-spot ${peerActivity}" title="${K(pinViewText(Ih())[peerActivity==='direct'?'peerHere':'peerBelow'])}" aria-label="${K(pinViewText(Ih())[peerActivity==='direct'?'peerHere':'peerBelow'])}">[P]</span>`:''}${s}${o&&t.leaves!==void 0?`<span class="right-tag">${K(ozTopicCount(t.leaves))}</span>`:''}</div><span class="oz103-row-q">${q}</span>${geoKey?'<span class="oz100-discovery-tags" tabindex="-1"></span>':''}<span class="oz103-row-arrow">${arrow}</span>${heat}</div></div>`;

}

const ad = "saved",
  Ki = () => ({
    id: li,
    query: "",
    scroll: 0,
    focus: ""
  });

function cd(t, e) {
  try {
    return JSON.parse(Fe.getItem(t) ?? "null") ?? e;
  } catch {
    return e;
  }
}

const oz100DiscoveryLabels={"en":["RECENCY","HIDE EMPTY"],"he":["עדכניות","הסתר ריקים"],"ru":["ПО ВРЕМЕНИ","СКРЫТЬ ПУСТЫЕ"],"ja":["新着順","空を非表示"],"zh":["最近活动","隐藏空话题"],"ko":["최근 활동","빈 항목 숨기기"],"es":["RECIENTES","OCULTAR VACÍOS"],"pt":["RECENTES","OCULTAR VAZIOS"],"hi":["हाल की गतिविधि","खाली छिपाएँ"],"de":["AKTUALITÄT","LEERE AUSBLENDEN"],"fr":["RÉCENTS","MASQUER LES VIDES"],"it":["PIÙ RECENTI","NASCONDI VUOTI"],"pl":["OSTATNIE","UKRYJ PUSTE"],"uk":["НЕДАВНІ","ПРИХОВАТИ ПОРОЖНІ"],"nl":["RECENT","LEGE VERBERGEN"],"el":["ΠΡΟΣΦΑΤΑ","ΑΠΟΚΡΥΨΗ ΚΕΝΩΝ"],"cs":["NEJNOVĚJŠÍ","SKRÝT PRÁZDNÉ"],"sv":["SENASTE","DÖLJ TOMMA"]};
function oz100DiscoveryCopy(locale){return oz100DiscoveryLabels[String(locale).toLowerCase().split(/[-_]/)[0]]??oz100DiscoveryLabels.en;}
const oz101Labels={"en":["ONLY NEW","HIDE","UNHIDE"],"he":["חדשים בלבד","הסתר","בטל הסתרה"],"ru":["ТОЛЬКО НОВЫЕ","СКРЫТЬ","ПОКАЗАТЬ"],"ja":["未参加のみ","非表示","再表示"],"zh":["仅未加入","隐藏","取消隐藏"],"ko":["미가입만","숨기기","숨기기 해제"],"es":["SOLO NUEVOS","OCULTAR","MOSTRAR"],"pt":["SÓ NOVOS","OCULTAR","REEXIBIR"],"hi":["केवल नए","छिपाएँ","फिर दिखाएँ"],"de":["NUR NEUE","AUSBLENDEN","EINBLENDEN"],"fr":["NOUVEAUX SEULEMENT","MASQUER","RÉAFFICHER"],"it":["SOLO NUOVI","NASCONDI","MOSTRA"],"pl":["TYLKO NOWE","UKRYJ","ODSŁOŃ"],"uk":["ЛИШЕ НОВІ","ПРИХОВАТИ","ПОКАЗАТИ"],"nl":["ALLEEN NIEUWE","VERBERGEN","TONEN"],"el":["ΜΟΝΟ ΝΕΑ","ΑΠΟΚΡΥΨΗ","ΕΜΦΑΝΙΣΗ"],"cs":["JEN NOVÉ","SKRÝT","ZOBRAZIT"],"sv":["ENDAST NYA","DÖLJ","VISA"]};
function oz101Copy(){return oz101Labels[Ih().split('-')[0]]??oz101Labels.en;}
const oz101HiddenKey=owner=>'oz.navigator.hidden-topics.'+owner;
function oz101Hidden(owner){try{const value=JSON.parse(Fe.getItem(oz101HiddenKey(owner))||'[]');return new Set(Array.isArray(value)?value.filter(id=>typeof id==='string'):[]);}catch{return new Set();}}
function oz101TopicId(topic){return topic.source==='semantic'?topic.key:JSON.stringify([topic.source,topic.key]);}
function oz101Joined(owner,topic){const grant=Ee.record(owner,topic);return !!grant?.intended&&!grant.requiresAuthorization;}
function oz101VisibleTopics(topics,owner,onlyNew){const hidden=oz101Hidden(owner);return topics.filter(topic=>{const joined=oz101Joined(owner,topic);return (!onlyNew||!joined)&&(joined||!hidden.has(oz101TopicId(topic)));});}
function oz101HideControl(owner,topic){
 let button=Q('oz101-topic-hide');if(!button){button=document.createElement('button');button.type='button';button.id='oz101-topic-hide';Q('topic-people').before(button);}
 const valid=()=>Ye().screen==='topic'&&Le.owner?.id===owner.id&&Le.selected?.key===topic.key&&Le.selected?.source===topic.source;
 const update=()=>{const hidden=oz101Hidden(owner.id).has(oz101TopicId(topic));button.hidden=!valid();const label=oz101Copy()[hidden?2:1];if(button.textContent!==label)button.textContent=label;button.setAttribute('aria-pressed',String(hidden));};
 update();button.onclick=()=>{if(!valid())return;try{const values=oz101Hidden(owner.id),id=oz101TopicId(topic);values.has(id)?values.delete(id):values.add(id);Fe.setItem(oz101HiddenKey(owner.id),JSON.stringify([...values]));update();window.dispatchEvent(new Event('oz:topic-discovery-filter'));}catch(error){ct(error.message);}};
}
function oz103FilterRoles(owner){try{const raw=JSON.parse(Fe.getItem('oz.odigo.discovery.roles.'+owner)??'null');return Array.isArray(raw)?new Set(raw.filter(id=>fd.flat().includes(id))):new Set(fd.flat());}catch{return new Set(fd.flat());}}
function oz103RoleMatch(topic,selected,owner,now=Date.now()){
 if(fd.flat().every(id=>selected.has(id)))return true;if(!selected.size||!owner)return false;
 return Ee.people(owner,topic).some(event=>event.kind==='participant'&&event.action==='upsert'&&event.until>now&&!mt.isBlocked(owner,canonical053(owner,'scope:'+uu(event)))&&(event.roles??[]).some(id=>selected.has(id)));
}
function z1(t, e, n) {
  let s,
    i = "",
    o = {
      ...Ki(),
      ...cd("oz.navigator.frame", {})
    };
  const r = new Map(),
    a = [];
  let c = !1,
    l = 0,
    d = "",
    u = "en",
    h = Fe.getItem("oz.navigator.mode") ?? "all",
    oz51Sort = ["abc","recency"].includes(Fe.getItem("oz.navigator.active.sort")) ? Fe.getItem("oz.navigator.active.sort") : "activity",
    browseSort = Fe.getItem("oz.navigator.browse.sort"),
    m = (Fe.getItem("oz.navigator.active") ?? Fe.getItem("oz.navigator.online")) === "true",
    around099 = Fe.getItem("oz.navigator.geoMode") === "around";
  if(around099)m=false;
  function setDiscovery099(mode){
    m=mode==='active';around099=mode==='around';
    Fe.setItem('oz.navigator.active',String(m));
    Fe.setItem('oz.navigator.geoMode',around099?'around':m?'active':'browse');
  }
  ["all", "interests", "activities"].includes(h) || (h = "all");
  const g = new Map(),
    f = Q("nav-rows"),
    b = Q("navControls"),
    k = Q("nav-active"),
    aroundButton099=Q("nav-around-topics"), allButton101=Q("nav-all-topics"),
    w = Q("globalSearch"),
    sort = Q("oz61-sort");
  // Local-only filter state. All enabled Pins selected by default.
  const oz100HiddenPins=new Set();let oz100PinWorkspace=pins.workspaceId,oz100HideEmpty=false,oz101OnlyNew=false;
  const hideGroup=document.createElement('label');hideGroup.id='oz100-hide-empty';hideGroup.className='oz100-toggle';hideGroup.hidden=true;
  const hideLabel=document.createElement('span'),hideInput=document.createElement('input');hideInput.type='checkbox';hideInput.className='oz-switch';hideInput.setAttribute('role','switch');hideGroup.append(hideLabel,hideInput);sort.before(hideGroup);
  const onlyGroup=document.createElement('label');onlyGroup.id='oz101-only-new';onlyGroup.className='oz100-toggle';onlyGroup.hidden=true;
  const onlyLabel=document.createElement('span'),onlyInput=document.createElement('input');onlyInput.type='checkbox';onlyInput.className='oz-switch';onlyInput.setAttribute('role','switch');onlyGroup.append(onlyLabel,onlyInput);sort.before(onlyGroup);
  onlyInput.onchange=()=>{oz101OnlyNew=onlyInput.checked;d='';ee();};
  const recency=document.createElement('button');recency.type='button';recency.dataset.navSort='recency';recency.setAttribute('aria-pressed','false');recency.hidden=true;sort.insertBefore(recency,sort.querySelector('[data-nav-sort=abc]'));
  const pinFilters=document.createElement('div');pinFilters.id='oz100-around-pins';pinFilters.hidden=true;sort.after(pinFilters);
  hideInput.onchange=()=>{oz100HideEmpty=hideInput.checked;d='';ee();};
  function oz100SelectedPins(){
   if(oz100PinWorkspace!==pins.workspaceId){oz100PinWorkspace=pins.workspaceId;oz100HiddenPins.clear();}
   return pins.enabled().filter(pin=>!oz100HiddenPins.has(pin.id));
  }
  function oz100GeoStats(now=Date.now()){
   return geoDiscovery099.snapshot(now,pins.routes(undefined,oz100SelectedPins().map(pin=>pin.id)));
  }
  function oz103DiscoveryWing(active,around){
   let node=Q('oz103-discovery-wing');if(!node){node=document.createElement('details');node.id='oz103-discovery-wing';node.className='oz102-role-wing';Q('explore').append(node);}node.hidden=!active;if(!active){oz103DiscoveryKey='';return;}
   oz103SyncWingRoute();const owner=t.owner?.id??'',key=oz102WingKey(owner,around?'around-filter':'active-filter',location.hash),selected=oz103FilterRoles(owner);if(oz103DiscoveryKey!==key){oz103WingStates.delete(key);oz103DiscoveryKey=key;node.dataset.draw='';}
   oz103RenderWing(node,key,[...selected],(id,action)=>{if(!c||!t.owner||t.owner.id!==owner||node.hidden)return;const values=oz103FilterRoles(owner);if(action==='clear')values.clear();else if(action==='all')fd.flat().forEach(x=>values.add(x));else if(fd.flat().includes(id))values.has(id)?values.delete(id):values.add(id);else return;try{Fe.setItem('oz.odigo.discovery.roles.'+owner,JSON.stringify([...values]));}catch(error){ct(error.message);return;}d='';ee();},{filter:true});
  }
  function oz100RenderFilters(active,around){
   const [,hideText]=oz100DiscoveryCopy(Ih());hideLabel.textContent===hideText||(hideLabel.textContent=hideText);hideInput.setAttribute('aria-label',hideText);
   hideGroup.hidden=!active;recency.hidden=!active;pinFilters.hidden=!around;onlyGroup.hidden=!active;const copy=oz101Copy()[0];if(onlyLabel.textContent!==copy)onlyLabel.textContent=copy;onlyInput.setAttribute('aria-label',copy);
   if(!around)return;
   const enabled=pins.enabled();oz100SelectedPins();
   const html=`<span class="oz100-pin-heading">${K(pinViewText(Ih()).pins)}</span>`+enabled.map(pin=>`<label class="oz100-toggle"><bdi>${K(pin.name)}</bdi><input type="checkbox" class="oz-switch" role="switch" data-oz100-pin="${K(pin.id)}" aria-label="${K(pin.name)}" ${oz100HiddenPins.has(pin.id)?'':'checked'}></label>`).join('');
   if(pinFilters.dataset.draw!==html){const focused=pinFilters.contains(document.activeElement)?document.activeElement?.dataset.oz100Pin:null;pinFilters.innerHTML=html;pinFilters.dataset.draw=html;if(focused)pinFilters.querySelector('[data-oz100-pin="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});}
  }
  pinFilters.onchange=event=>{const input=event.target.closest('input[data-oz100-pin]');if(!input||!pins.resolve(input.dataset.oz100Pin))return;input.checked?oz100HiddenPins.delete(input.dataset.oz100Pin):oz100HiddenPins.add(input.dataset.oz100Pin);d='';ee();};

  function I() {
    Q("explore").dir = b.dir = Q("explore-tabs").dir = ["he", "ar", "fa"].includes(u) ? "rtl" : "ltr";
  }
  I();
  let $ = {
      values: {},
      unknown: !0,
      expanded: !1
    },
    v = "",
    P = new Map(),
    L;
  function N(W) {
    const V = "oz.navigator.filters." + JSON.stringify([t.owner?.id, W?.id]);
    v !== V && (v = V, $ = cd(V, {
      values: {},
      unknown: !0,
      expanded: !1
    }));
  }
  let A = "";
  function Z(W) {
    const V = W?.axes ?? [],
      se = JSON.stringify([V, h, $, Ih()]);
    if (se === A) return;
    A = se;
    const ke = ["all", "activities", "interests"],
      ge = qe => ozNavText(qe);
    Q("modeTabs").innerHTML = ke.map(qe => `<button type="button" data-kind="${qe}" aria-pressed="${qe === h}">${K(ge(qe))}</button>`).join("") + `<label class="nav-facet compact-kind${h === "all" ? "" : " restricted"}">
      <span aria-hidden="true">${K(h === "all" ? ozNavText("allTypes") : ge(h))}</span>
      <select data-kind-select aria-label="${K(ozNavText("topicType"))}">${ke.map(qe => `<option value="${qe}"${qe === h ? " selected" : ""}>${K(ge(qe))}</option>`).join("")}</select>
    </label>`, Q("inlineFilters").hidden = !V.length, Q("inlineFilters").innerHTML = V.length ? w1(V, $) : "";
  }
  function M(topic = false) {
    // Questions is discovery content and belongs to the active Navigator context.
    const parent = Q(topic ? "topic" : "explore"),
      questions = Q("navigator-questions"),
      before = Q(topic ? "topic-people" : "nav-rows");
    questions.parentElement !== parent && parent.insertBefore(questions, before.parentElement===parent?before:null);
  }
  function J() {
    if(Ye().screen==="enrol"&&!history.state?.ozSpotEnrolReturn&&t.selected){location.hash=$n(t.selected);return;}
    if (Ye().screen === "topic") {
      t.backFromTopic();
      return;
    }
    if(Ye().liveAround){location.hash='#live/now';return;}
    if(m||around099){setDiscovery099('browse');d='';ae(li);return;}
    if (o.query) {
      o.query = "", ie(), ee();
      return;
    }
    ae(a.at(-1)?.id ?? s?.page(o.id)?.parent ?? li, !0);
  }
  const E = Q("crumb-trail");
  let T = "";
  function O() {
    E.contains(document.activeElement) || (E.scrollLeft = b.dir === "rtl" ? -E.scrollWidth : E.scrollWidth);
  }
  new ResizeObserver(O).observe(E);
  function R(W, V) {
    const se = W.filter(ge => ge.id !== li && ge.id !== V),
      ke = JSON.stringify([se, V, u]);
    Q("breadcrumbs").hidden = !se.length;
    ke !== T && (T = ke, E.innerHTML = se.map(ge => {
      const qe = K(ge.title);
      return `<span class="crumb-step"><button type="button" data-branch="${K(ge.id)}">${qe}</button></span>`;
    }).join(""), O());
  }
  let D = "";
  function ne(W, V = "", se = !1) {
    const ke = W && !se ? e.entry(W, V, se) : "";
    ke !== D && (Q("navigator-questions").innerHTML = ke, D = ke);
  }
  Q("navigator-questions").onclick = W => {
    const V = W.target.closest("[data-questions]");
    V && e.action(V);
  };
  function F(W) {
    if (L = W, Q("topic-save").hidden = Q("topic-actions").hidden = !W, !W) {
      c || ne();
      return;
    }
    const V = t.selected;
    if (!V) return;
    syncDiscoveryButtons099(!s,false,false);oz100RenderFilters(false,false);
    b.hidden = !1, b.dataset.context = "topic", Q("topic-save").hidden=Ye().screen==="enrol", k.hidden = !s, k.setAttribute("aria-pressed","false"), Q("oz61-sort").hidden = !0, Q("modeLine").hidden = !0, Q("explore-tabs").hidden = !0, Q("savedButton").hidden = Q("nav-catalog").hidden = Q("searchbar").hidden = !0, M(!0), Q("title").hidden = !1, Q("global-back").disabled = !1, Q("global-back").title = t.topicReturn.startsWith("#chats/private/") ? "Back to Private Chat" : "Back to Navigator", Q("title").textContent = V.label, Q("title").title = V.label, ne(W, V.label, !0);
    const se = () => {
      if (L !== W || t.selected !== V) return;
      const ke = t.context?.trail?.length ? t.context.trail : V.source === "semantic" ? s?.topicContext(W, t.context?.placement, fe).trail ?? [] : [];
      R(ke, t.context?.placement ?? s?.forTopic(W) ?? W);
      const ge = s?.source.entrances.find(qe => ke.some(Be => Be.id === qe.id));
      N(ge), Z(ge);
    };
    se(), !s && V.source === "semantic" && nn().then(ke => {
      s = ke, se();
    }).catch(() => {});
  }
  let X = "";
  t.addEventListener("owner", () => {
    const W = t.owner?.id;
    if (!W || W === X) return;
    const V = cd("oz.navigator.trail." + W, null);
    if (r.clear(), a.length = 0, V && Array.isArray(V.frames) && Array.isArray(V.stack)) {
      for (const se of V.frames) r.set(se.id, se);
      a.push(...V.stack), o = V.frame ?? Ki();
    } else X && (o = Ki());
    X = W;
  });
  function ie() {
    r.set(o.id, {
      ...o
    }), Fe.setItem("oz.navigator.frame", JSON.stringify(o)), t.owner && Fe.setItem("oz.navigator.trail." + t.owner.id, JSON.stringify({
      frame: o,
      stack: a,
      frames: [...r.values()]
    }));
  }
  function ce(W = o.focus) {
    o.scroll = bs(), o.focus = W, ie();
  }
  function te() {
    requestAnimationFrame(() => {
      c && (Gt(o.scroll), o.focus && f.querySelector('[data-nav-id="' + CSS.escape(o.focus) + '"]')?.focus({
        preventScroll: !0
      }));
    });
  }
  function ae(W, V = !1) {
    ce(), !V && W !== o.id && a.push({
      ...o
    }), o = V ? {
      ...(a.pop() ?? r.get(W) ?? Ki()),
      id: W
    } : {
      ...Ki(),
      id: W
    }, ie(), d = "", location.hash = ab(W), ee(), te();
  }
  const fe = W => g.get(u)?.get(W.id) ?? W.title;
  function we(W) {
    if (!W.concept || !s) {
      W.target && (ce(W.id), t.select(W.target.source, W.target.key, W.target.label));
      return;
    }
    ce(W.id), t.select("semantic", W.concept.conceptId, fe(W), s.topicContext(W.concept.conceptId, W.id, fe));
  }
  async function Ce(W, V, se) {
    const ke = location.hash,
      ge = t.owner;
    if (ge?.id !== W) return;
    if (V.source === "text") {
      await t.select("text", V.key, se);
      return;
    }
    const qe = await nn().catch(() => {});
    if (t.owner !== ge || location.hash !== ke) return;
    const Be = qe?.concepts.get(V.key);
    if (!qe || !Be || !du(Be) || Be.record?.retiredEditorial) throw Error("This Topic is unavailable in your Navigator catalog.");
    const Ve = qe.topicContext(V.key, V.placement, fe),
      ot = {
        id: Ve.placement ?? V.key,
        title: Be.reviewLabel
      };
    await t.select("semantic", V.key, fe(ot), Ve);
  }
  // Only canonical IDs from the installed source taxonomy are eligible.
  // Do not infer IDs from rendered labels or from synthesized graph nodes.
  let geoCatalog099, geoCanonical099=new Set(), geoCatalogGeneration099=0;
  function acceptGeoCatalog099(graph){
    if(!graph||geoCatalog099===graph.source)return;
    geoCatalog099=graph.source;
    geoCanonical099=new Set(graph.source.concepts.filter(concept=>du(concept)&&!concept.record?.retiredEditorial).map(concept=>concept.conceptId));
    geoDiscovery099.prune();
  }
  async function loadGeoCatalog099(){
    const generation=++geoCatalogGeneration099;
    try{const graph=await nn();if(generation===geoCatalogGeneration099)acceptGeoCatalog099(graph);}
    catch{ /* An uninstalled catalogue cannot authorize any outbound IDs. */ }
  }
  function localGeoTopics099(){
    const owner=t.owner?.id;
    if(!owner||!Ee.running||Ee.duplicate||!geoCanonical099.size)return [];
    const now=Date.now(), result=new Set();
    // observedTopics and people use the existing signed, live, permitted receive scopes.
    // Merely joining, saving or opening a Topic is not sufficient.
    for(const topic of Ee.observedTopics(owner,now)){
      if(topic.source==='semantic'&&geoCanonical099.has(topic.key)&&Ee.people(owner,topic).some(event=>event.action==='upsert'&&event.until>now))result.add(topic.key);
    }
    // A visible Spot qualifies only if there is a current permitted remote participant.
    // Never relay passive Spot definitions, private drafts or received discovery IDs.
    const liveSpotIds=new Set();
    for(const peer of Ft.memory.active(owner))for(const row of peer.contexts){
      if(row.event?.kind==='spot-enrol'&&row.event.action==='upsert'&&!row.historical&&!row.left&&Ft.memory.current(row,now))liveSpotIds.add(row.event.key);
    }
    for(const spot of n.onlineSpots(undefined,owner,now))if(liveSpotIds.has(spot.id))for(const topic of spot.descriptor?.topics??[]){if(geoCanonical099.has(topic.id))result.add(topic.id);}
    return [...result];
  }
  const geoDiscovery099=new GeoTopicDiscovery({transport:wt,paths:()=>pins.routes(),enabled:()=>Ee.running&&!Ee.duplicate,eligible:id=>geoCanonical099.has(id),localTopics:localGeoTopics099});
  function syncDiscoveryButtons099(hidden,active,around){
    const shortcut=!!Ye().liveAround;
    hidden=hidden||shortcut;
    if(aroundButton099.hidden!==hidden)aroundButton099.hidden=hidden;
    allButton101.hidden=hidden;const allLabel=ozNavText('all').toLocaleUpperCase();if(allButton101.textContent!==allLabel)allButton101.textContent=allLabel;
    allButton101.setAttribute('aria-pressed',String(!active&&!around&&Ye().screen==='explore'));
    const label=geoTopicCopy(Ih())[0];
    if(aroundButton099.textContent!==label)aroundButton099.textContent=label;
    if(aroundButton099.getAttribute('aria-pressed')!==String(around))aroundButton099.setAttribute('aria-pressed',String(around));
    if(k.getAttribute('aria-pressed')!==String(active))k.setAttribute('aria-pressed',String(active));
  }
  const oz50Heat=new TopicHeat();
  let oz50HeatUniverse=[], oz50HeatOn=false, oz50HeatPaintKey='', oz50HeatResult, oz51Active=false;
  let enrolledTopics = new Set(), visitedTopics = new Set(), browseActivityKey = "", browseActivity = new Map();
  const oz51Collator=()=>new Intl.Collator(u,{sensitivity:'base',numeric:true}), oz51RowMarkup=new WeakMap();
  function topicKey(row) {
    return row.target ? fn(row.target) : row.concept?.conceptId ? "semantic:" + row.concept.conceptId : "";
  }
  function activityBin(values = []) {
    return Math.min(4, Math.ceil(Math.max(0, ...values) * 4));
  }
  function orderBrowse(rows, context) {
    if (browseSort !== "abc" && browseSort !== "activity") return rows;
    const collator = oz51Collator();
    if (browseSort === "activity" && browseActivityKey !== context) {
      // A browse sort takes a snapshot. Arriving activity never moves a regular catalog row.
      browseActivityKey = context;
      if (t.owner) updateTopicHeat(Date.now());
      browseActivity = oz50HeatResult?.normalized ?? new Map();
    }
    return [...rows].sort((first, second) => {
      if (browseSort === "activity") {
        return activityBin(browseActivity.get(topicKey(second))) - activityBin(browseActivity.get(topicKey(first)));
      }
      return collator.compare(fe(first), fe(second));
    });
  }
  function drawSort(active) {
    const labels = spotText054(Ih());
    for (const button of sort.querySelectorAll("[data-nav-sort]")) {
      button.textContent = button.dataset.navSort==='recency'?oz100DiscoveryCopy(Ih())[0]:labels[button.dataset.navSort];
      button.setAttribute("aria-pressed", String(button.dataset.navSort === (active ? oz51Sort : browseSort)));
    }
  }
  function oz51OrderRows(){
    if(!oz51Active || !c || document.hidden) return;
    const collator=oz51Collator(), rows=[...f.children].filter(row=>row.hasAttribute('data-oz51-row'));
    const bin=row=>{
      const key=row.querySelector('[data-oz50-topic-heat]')?.dataset.oz50TopicHeat;
      return activityBin(oz50HeatResult?.normalized.get(key));
    };
    const last=row=>oz50HeatResult?.lastHeard.get(row.querySelector('[data-oz50-topic-heat]')?.dataset.oz50TopicHeat)??-Infinity;
    for(const row of rows)row.hidden=oz100HideEmpty&&!Number.isFinite(last(row))&&bin(row)===0;
    rows.sort((a,b)=>(oz51Sort==='activity'?bin(b)-bin(a):oz51Sort==='recency'?last(b)-last(a):0)||collator.compare(a.dataset.oz51Label,b.dataset.oz51Label)||oz45StableCompare(a.dataset.oz51Row,b.dataset.oz51Row));
    const focused=f.contains(document.activeElement)?document.activeElement:null;
    rows.forEach((row,i)=>{if(f.children[i]!==row){if(typeof f.moveBefore==='function')f.moveBefore(row,f.children[i]??null);else f.insertBefore(row,f.children[i]??null);}});
    if(focused?.isConnected&&document.activeElement!==focused)focused.focus({preventScroll:true});
  }
  function oz51DrawRows(rows,compact,active,around=false){
    const template=document.createElement('template');template.innerHTML=rows.map(row=>me(row,compact,active,around)).join('');
    const old=new Map([...f.children].filter(row=>row.hasAttribute('data-oz51-row')).map(row=>[row.dataset.oz51Row,row]));
    const focus=f.contains(document.activeElement)?document.activeElement:null;
    const focusRow=focus?.closest('[data-oz51-row]')?.dataset.oz51Row, focusKind=focus?.classList.contains('nav-q')?'.nav-q':focus?.classList.contains('tiny')?'.tiny':'.namebutton';
    const wanted=[...template.content.children].map(fresh=>{
      const row=old.get(fresh.dataset.oz51Row);
      // The meter's live style is not part of the structural row signature.
      const markup=fresh.outerHTML;
      if(row&&oz51RowMarkup.get(row)===markup){if(!active&&!around||!oz100HideEmpty)row.hidden=false;return row;}
      oz51RowMarkup.set(fresh,markup);return fresh;
    });
    const keep=new Set(wanted);for(const row of [...f.children])if(!keep.has(row))row.remove();
    // Existing active rows retain their order until bin sorting runs.
    if(active){for(const row of wanted)if(row.parentElement!==f)f.append(row);}
    else wanted.forEach((row,i)=>{if(f.children[i]!==row)f.insertBefore(row,f.children[i]??null);});
    if(focusRow&&document.activeElement!==focus){const row=[...f.children].find(row=>row.dataset.oz51Row===focusRow);row?.querySelector(focusKind)?.focus({preventScroll:true});}
  }
  Ee.addEventListener('peer-observation', ({detail})=>{
    const event=detail?.event;
    if(detail?.historical||!event||event.action!=='upsert'||!['participant','spot-enrol'].includes(event.kind))return;
    const topics=event.kind==='participant'?[fn(event)]:(n.descriptor(event.key)?.topics??[]).map(topic=>'semantic:'+topic.id);
    const now=Date.now();
    for(const {owner} of detail.owners??[])for(const topic of topics)oz50Heat.record(owner,topic,event.token,event.at,now);oz50HeatPaintKey="";
  });
  function updateTopicHeat(now) {
    const owner=t.owner.id, key=JSON.stringify([owner,Math.floor(now/10000),oz50HeatUniverse]);
    if (key === oz50HeatPaintKey && oz50HeatResult) return false;
    const identities=new Map();
    for(const row of Ft.memory.forOwner(owner))if(!row.recoveryOnly&&row.event?.token&&row.peerKey)identities.set(row.event.token,canonical053(owner,row.peerKey));
    oz50HeatResult=oz50Heat.snapshot(owner,oz50HeatUniverse,token=>{const peer=identities.get(token)||token;return mt.isBlocked(owner,peer)?null:peer;},now);
    oz50HeatPaintKey=key;
    return true;
  }
  function oz099PaintGeoHeat(now){
    if(!c||!around099||o.id===ad||document.hidden)return;
    const bars=[...f.querySelectorAll('[data-oz099-geo-heat]')];if(!bars.length)return;
    const stats=oz100GeoStats(now), collator=oz51Collator();
    const pinRoutes=oz100SelectedPins().map(pin=>[pin,new Set(pins.routes(undefined,[pin.id]))]);
    for(const bar of bars){
      const row=stats.get(bar.dataset.oz099GeoHeat), label=geoTopicReceiptLabel(Ih(),row?.count??0);
      if(bar.getAttribute('aria-label')!==label)bar.setAttribute('aria-label',label);
      if(bar.title!==label)bar.title=label;
      const parent=bar.closest('[data-oz51-row]');if(parent)parent.hidden=oz100HideEmpty&&!(row?.count>0);
      let tags=bar.parentElement.querySelector('.oz100-discovery-tags');if(!tags){tags=document.createElement('span');tags.className='oz100-discovery-tags';bar.before(tags);}
      const heard=new Set(row?.paths??[]),names=pinRoutes.filter(([,paths])=>[...paths].some(path=>heard.has(path))).map(([pin])=>pin.name);
      const signature=JSON.stringify(names);if(tags.dataset.draw!==signature){tags.replaceChildren(...names.map(name=>{const tag=document.createElement('bdi');tag.textContent=name;tag.title=name;return tag;}));tags.title=names.join(' · ');tags.tabIndex=names.length>1?0:-1;tags.dataset.draw=signature;}

      Array.from(bar.children).forEach((cell,i)=>{
        const value=row?.values[i]??0;
        if(value>0){if(cell.dataset.signal!=='rx')cell.dataset.signal='rx';if(cell.style.getPropertyValue('--lamp')!==String(value))cell.style.setProperty('--lamp',String(value));}
        else if(cell.dataset.signal){delete cell.dataset.signal;cell.style.removeProperty('--lamp');}
      });
    }
    if(oz51Sort==='abc')return;
    const rows=bars.map(bar=>bar.closest('[data-oz51-row]')).filter(Boolean);
    const value=row=>stats.get(row.querySelector('[data-oz099-geo-heat]').dataset.oz099GeoHeat);
    rows.sort((a,b)=>(oz51Sort==='activity'?(value(b)?.count??0)-(value(a)?.count??0):0)||(value(b)?.lastHeard??0)-(value(a)?.lastHeard??0)||collator.compare(a.dataset.oz51Label,b.dataset.oz51Label)||oz45StableCompare(a.dataset.oz51Row,b.dataset.oz51Row));
    const focused=f.contains(document.activeElement)?document.activeElement:null;
    rows.forEach((row,i)=>{if(f.children[i]!==row){if(typeof f.moveBefore==='function')f.moveBefore(row,f.children[i]??null);else f.insertBefore(row,f.children[i]??null);}});
    if(focused?.isConnected&&document.activeElement!==focused)focused.focus({preventScroll:true});
  }
  function oz50PaintHeat(force=false){
    const now=Date.now();oz50Heat.prune(now);
    oz099PaintGeoHeat(now);
    if(!c||!oz50HeatOn||document.hidden||!t.owner)return;
    force = updateTopicHeat(now) || force;
    if(!force)return;
    for(const bar of f.querySelectorAll('[data-oz50-topic-heat]')){
      const values=oz50HeatResult.normalized.get(bar.dataset.oz50TopicHeat)??[];
      Array.from(bar.children).forEach((cell,i)=>{const value=values[i]??0;if(value>0){cell.dataset.signal='rx';cell.style.setProperty('--lamp',String(value));}else{delete cell.dataset.signal;cell.style.removeProperty('--lamp');}});
    }
    oz51OrderRows();
    if(oz51Active&&oz100HideEmpty){const rows=[...f.querySelectorAll('[data-oz51-row]')];if(rows.length)Q('nav-status').textContent=rows.every(row=>row.hidden)?ui067('noTopicsFilters'):'';}
  }
  // One shared timer paints heat and moves rows only on a change of activity bin.
  setInterval(()=>{oz50PaintHeat();if(c&&(m||around099)&&o.id!==ad&&oz103FilterRoles(t.owner?.id??'').size<fd.flat().length)ee();},1000);
  document.addEventListener('visibilitychange',()=>oz50PaintHeat(true));
  let re = new Set(), ye = new Set(), peerTopics = new Set(), peerBranches = new Set(), G = "";
  function activeBranches(direct) {
    const branches = new Set();
    for (const entrance of s?.source.entrances ?? []) for (const group of entrance.groups) {
      if (group.items.some(id => direct.has(id)) || group.leaves.some(id => direct.has(id)) || direct.has(group.id)) {
        branches.add(entrance.id); branches.add(group.id);
      }
      for (const branch of group.branches) if (branch.members.some(id => direct.has(id)) || direct.has(branch.topic)) {
        branches.add(group.id + "/" + branch.id); branches.add(group.id); branches.add(entrance.id);
      }
    }
    return branches;
  }
  function pe() {
    const spotIds = [...new Set(n.onlineSpots().flatMap(spot => spot.descriptor?.topics.map(topic => topic.id) ?? []))].sort();
    const participantIds = Ee.observedTopics(t.owner?.id).filter(topic => topic.source === "semantic").map(topic => topic.key).sort();
    const signature = JSON.stringify([spotIds, participantIds]);
    if (G === signature) return;
    G = signature; re = new Set(spotIds); ye = activeBranches(re);
    peerTopics = new Set(participantIds); peerBranches = activeBranches(peerTopics);
  }
  function me(W, V, active = false, around = false) {
    const se = W.concept,
      ke = s?.source.entrances.find(qe => qe.id === W.id),
      ge = !W.branch && se?.topicType === "A" && Object.entries($.values).some(([qe, Be]) => Be && !se.facets?.[qe]?.length);
    const key = topicKey(W);
    const membership = enrolledTopics.has(key) ? "member" : visitedTopics.has(key) ? "visit" : "";
    const questionKey=W.target?.key??se?.conceptId??W.id;
    return E1(W, fe(W), ke?.icon, e.badge(questionKey), ge, V, e.hasQuestionnaire(questionKey, !W.branch), re.has(se?.conceptId ?? W.id) ? "direct" : ye.has(W.id) ? "indirect" : "", peerTopics.has(se?.conceptId ?? W.id) ? "direct" : peerBranches.has(W.id) ? "indirect" : "", !around&&(active || membership) ? key : "", membership, around?W.target?.key??"":"");
  }
  function ee() {
    if (!c) return;
    const W = o.id === li,
      V = o.id === ad,
      aroundView099 = around099 && !V,
      se = (m || around099) && !V;
    syncDiscoveryButtons099(V||!s,se&&!aroundView099,aroundView099);oz100RenderFilters(se&&!!s,aroundView099&&!!s);
    oz51Active=se&&!aroundView099;oz50HeatOn=!V;oz103DiscoveryWing(se&&!!s,aroundView099);
    sort.hidden = V || !s;
    if (M(), Q("explore-tabs").hidden = V, Q("title").hidden = W && !se, b.hidden = !1, Q("modeLine").hidden = V || !s, Q("modeTabs").hidden = !s, k.hidden = V || !s || !!Ye().liveAround, k.setAttribute("aria-pressed", String(se&&!aroundView099)), Q("global-back").disabled = !se && W && !o.query, Q("savedButton").hidden = !W, Q("nav-catalog").hidden = !W && (V || !!s), Q("global-back").title = ui067("back"), Q("searchbar").hidden = V || se || !W, Q("navigator-preparation").hidden = !!s || V, !s && !V) {
      b.dataset.context = "browse", Q("title").textContent = "", R([]), ne(), Q("inlineFilters").hidden = !0, Q("nav-count").replaceChildren(), Q("nav-capability").replaceChildren(), f.replaceChildren(), P.clear(), w.value = o.query, Q("free-entry").hidden = !W || !o.query.trim(), Q("nav-status").textContent = "";
      return;
    }
    const ke = s?.page(o.id),
      ge = s?.trail(o.id) ?? [];
    if (!ke && !V) {
      ae(li);
      return;
    }
    const qe = s?.source.entrances.find(j => ge.some(de => de.id === j.id));
    N(qe);
    const Be = t.owner?.id ?? "",
      allActive = knownActiveTopics(Be, n.onlineSpots()),
      roleFilter103=oz103FilterRoles(Be),
      candidates103 = aroundView099 ? oz101VisibleTopics([...oz100GeoStats().keys()].flatMap(id=>{const concept=s.concepts.get(id);return concept&&geoCanonical099.has(id)?[{source:'semantic',key:id,label:concept.reviewLabel}]:[];}),Be,oz101OnlyNew) : se ? oz101VisibleTopics(allActive,Be,oz101OnlyNew) : void 0,
      Ve=candidates103?.filter(topic=>oz103RoleMatch(topic,roleFilter103,Be)),
      ot = Ee.records(Be);
    enrolledTopics = new Set(ot.filter(record => Ee.canUpdate(Be, record.topic)).map(record => fn(record.topic)));
    visitedTopics = new Set(Ee.visitingTopics(Be).map(fn));
    oz50HeatUniverse = [...new Set([...allActive.map(fn), ...enrolledTopics, ...visitedTopics])].sort();
    pe();
    const be = JSON.stringify([l, G, o.id, o.query, se, aroundView099, aroundView099?geoDiscovery099.revision:null, oz100HideEmpty, oz101OnlyNew, aroundView099?oz100SelectedPins().map(pin=>[pin.id,pin.name]):null, Ve?.map(j => [j.source, j.key]), [Ee.available, Ee.error, ot.map(j => [j.topic.key, Ee.state(Be, j.topic)]), [...enrolledTopics].sort(), [...visitedTopics].sort()], oz51Sort, browseSort, h, $, u, Ih(), t.owner?.id, t.interestsOwner, t.interests.map(j => [j.source, j.key, j.label]), e.revision]);
    if (d === be) return;
    drawSort(se);
    d = be, b.dataset.context = "browse", Q("savedButton").textContent = ui067("saved") + (t.interestsOwner === t.owner?.id && t.interests.length ? " · " + t.interests.length : ""), Q("title").textContent = V ? ui067("mySpace") : aroundView099 ? geoTopicCopy(Ih())[0] : se ? ui067("activeTopics") : fe(ke), Q("title").title = Q("title").textContent, w.value = o.query, Z(qe);
    const ze = V ? [{
      id: ad,
      title: ui067("saved")
    }] : ge.map(j => ({
      id: j.id,
      title: fe(j)
    }));
    R(ze, o.id);
    const Ke = qe?.groups.find(j => ge.some(de => de.id === j.id)),
      U = j => rd(s.concepts.get(j), h, $),
      x = j => j.reduce((de, Se) => de + Number(U(Se)), 0);
    let q = [],
      p = "",
      y = "",
      C = !1;
    V ? (q = t.interests.map(j => ({
      id: j.source === "text" ? "saved/text/" + j.key : s?.forTopic(j.key) ?? j.key,
      title: j.label,
      concept: j.source === "semantic" ? s?.concepts.get(j.key) : void 0
    })), p = ozNavCountLabel("savedTopics"), y = t.interestsOwner === t.owner?.id ? new Intl.NumberFormat(Ih()).format(q.length) : "…") : Ve ? (q = Ve.flatMap(j => {
      if (j.source === "text") return h === "all" ? [{
        id: "active/text/" + j.key,
        title: j.label,
        target: j
      }] : [];
      const de = s.concepts.get(j.key);
      if (!de) return h === "all" ? [{
        id: j.key,
        title: j.label,
        target: j
      }] : [];
      const Ne = {
        id: s.forTopic(j.key) ?? j.key,
        title: de.reviewLabel,
        concept: de,
        target: j
      };
      return rd(de, h, qe ? $ : void 0) ? [Ne] : [];
    }), p = aroundView099 ? geoTopicCopy(Ih())[0] : ui067("activeTopics"), y = ozNavCountText("topics", q.length)) : W && o.query.trim() ? (q = s.search(o.query).filter(j => rd(j.concept, h)), p = ozNavCountLabel("search") + " · " + o.query, y = ozNavCountText("results", q.length)) : W ? (q = ke.children, p = ozNavCountLabel("explore"), y = ozNavCountText("entrances", q.length)) : qe && !Ke ? (q = ke.children.map((j, de) => ({
      ...j,
      leaves: x(qe.groups[de].items)
    })).filter(j => j.leaves), p = ozNavCountLabel("choosePath"), y = ozNavCountText("paths", q.length), C = !0) : Ke && (q = ke.children.flatMap(j => {
      if (!j.branch) return j.concept && U(j.concept.conceptId) ? [j] : [];
      const de = Ke.branches.find(Ne => Ke.id + "/" + Ne.id === j.id),
        Se = de ? x(de.members) : 0;
      return Se ? [{
        ...j,
        leaves: Se
      }] : [];
    }), p = ke.id === Ke.id ? ozNavCountText("direct", q.filter(j => !j.branch).length) : ozNavCountText("topics", q.length), C = !0), P = new Map(q.map(j => [j.id, j])), Q("nav-count").hidden = se, Q("nav-count").innerHTML = se ? "" : `<b>${K(p)}</b>` + (ke?.concept && ke.children.length ? `<button class="topic-choose" data-self>${K(ozNavText(ke.id === Ke?.id ? "selectCategory" : "selectTopic"))}</button>` : `<span>${K(y)}</span>`);
    const _ = ke?.concept?.conceptId ?? ke?.id;
    const geoStats099=aroundView099&&oz51Sort!=='abc'?oz100GeoStats():null;
    const rows = aroundView099 ? [...q].sort((a,b)=>(geoStats099?(oz51Sort==='activity'?(geoStats099.get(b.target.key)?.count??0)-(geoStats099.get(a.target.key)?.count??0):0)||(geoStats099.get(b.target.key)?.lastHeard??0)-(geoStats099.get(a.target.key)?.lastHeard??0):0)||oz51Collator().compare(fe(a),fe(b))||oz45StableCompare(a.id,b.id)) : se || V ? q : orderBrowse(q, JSON.stringify([Be, l, o.id, o.query]));
    if (ne(!V && !se ? _ : void 0, ke ? fe(ke) : ""), Q("nav-capability").innerHTML = _ && !se ? e.badge(_) : "", oz51DrawRows(rows,C,!!Ve&&!aroundView099,aroundView099), oz50PaintHeat(true), V && t.owner) {
      const j = t.privateTopics.drafts(t.owner);
      Q("nav-capability").innerHTML = `<div class="headline-note"><b>${K(ozNavText("localOnly"))}</b><button class="topic-choose" data-export>${K(ozNavText("openPersonas"))}</button></div>`, f.insertAdjacentHTML("beforeend", (q.length ? "" : `<div class="no-records">${ui067Html(t.interestsOwner === t.owner?.id ? "noSavedTopics" : "loadingSaved")}</div>`) + `<div class="headline-note"><b>${K(ozNavText("draftsTitle"))}</b><span>${j.length}</span></div>` + (j.map(de => `<div class="topic-row"><button class="namebutton" data-draft-key="${K(de.target.key)}" data-source="${de.target.source}">${K(de.target.label)}</button><span class="itemmeta">${K(ozNavText("draft"))}</span></div>`).join("") || `<div class="no-records">${K(ozNavText("noDrafts"))}</div>`));
    }
    Q("nav-status").textContent = q.length || V ? "" : aroundView099 ? (Ve.length||geoDiscovery099.topics().length||!oz100SelectedPins().length?ui067("noTopicsFilters"):geoTopicCopy(Ih())[1]) : Ve ? Ee.available ? Ve.length ? ui067("noConnectedTopicsMatch") : ot.length ? [...new Set(ot.map(j => Ee.state(Be, j.topic)))].join(" · ") : ui067("noConnectedTopics") : Ee.error || ui067("openingParticipation") : o.query.trim() ? ui067("noResultsQuery", {query: o.query.trim()}) : h !== "all" || Object.values($.values).some(j => j.length) ? ui067("noTopicsFilters") : ui067("noTopicsBranch"), Q("free-entry").hidden = !!Ve || !W || !o.query.trim();
    if(se&&Ve?.length===0&&candidates103?.length&&roleFilter103.size<fd.flat().length)Q('nav-status').textContent=oz103Copy()[2];
    if(se&&oz100HideEmpty&&f.querySelector('[data-oz51-row]')&&![...f.querySelectorAll('[data-oz51-row]')].some(row=>!row.hidden))Q('nav-status').textContent=ui067('noTopicsFilters');
  }
  async function ue() {
    const W = ++l;
    try {
      const V = await nn(),
        se = await gs,
        ke = new Map();
      for (const ge of await se.installed()) if (ge.role === "regional-default" && (await se.enabled(ge.id))) {
        const qe = await se.reopen(ge).catch(() => {});
        if (!qe) continue;
        const {
          view: Be
        } = qe;
        ke.set(Be.locale, new Map(Be.entries.filter(Ve => Ve.labelLocale === Be.locale).map(Ve => [Ve.entryId, Ve.label])));
      }
      if (W !== l) return;
      s = V, acceptGeoCatalog099(V), u = V.source.locale ?? "en", I(), i = "", G = "", g.clear(), ke.forEach((ge, qe) => g.set(qe, ge)), d = "", ee(), te();
    } catch (V) {
      if (W !== l) return;
      i = V.message, s && c ? Q("nav-status").textContent = i : ee();
    }
  }
  function Te() {
    L && ["topic","enrol"].includes(Ye().screen) ? F(L) : ee();
  }
  b.onchange = W => {
    const V = W.target;
    if (!(V instanceof HTMLSelectElement)) return;
    const se = V.dataset.axis;
    pc(V.closest("#explore-tabs") ?? b, () => {
      if (se) $.values[se] = V.value, Fe.setItem(v, JSON.stringify($));else if (V.hasAttribute("data-kind-select")) h = V.value, Fe.setItem("oz.navigator.mode", h);else return;
      Te();
    });
  };
  Q("explore-tabs").onchange = b.onchange;
  function B(W) {
    const V = W.target.closest("button");
    if (!(!V || V.id === "topic-save" || V.closest("#navigator-questions"))) {
      if (V.id === "find-topic") {
        f.querySelector("button")?.focus();
        return;
      }
      if (V.id === "clearSearch") {
        o.query = "", ie(), Te(), w.focus();
        return;
      }
      if (V.dataset.navSort) {
        const value = V.dataset.navSort;
        if (oz51Active || around099) {
          oz51Sort = value;
          Fe.setItem("oz.navigator.active.sort", value);
        } else if (browseSort === value) {
          browseSort = null;
          Fe.removeItem("oz.navigator.browse.sort");
        } else {
          browseSort = value;
          Fe.setItem("oz.navigator.browse.sort", value);
          browseActivityKey = "";
        }
        d = ""; ee();
        return;
      }
      if (V === k || V === aroundButton099 || V === allButton101) {
        const mode=V===k?'active':V===aroundButton099?'around':'browse';
        setDiscovery099(mode);
        if(['topic','enrol'].includes(Ye().screen)||o.id!==li){ae(li);return;}
        o.scroll=0;ie();d='';ee();Gt();return;
      }
      pc(Q("device"), () => {
        if (V.dataset.kind) h = V.dataset.kind, Fe.setItem("oz.navigator.mode", h);else if (V.dataset.filter) V.dataset.filter === "unknown" ? $.unknown = !$.unknown : ($.values = {}, $.unknown = !0), Fe.setItem(v, JSON.stringify($));else if (V.dataset.branch) {
          if(Ye().liveAround&&V.dataset.branch===li){location.hash="#live/now";return;}
          (m||around099) && setDiscovery099("browse"), ae(V.dataset.branch);
          return;
        } else if (V.id === "savedButton") {
          location.hash = "#saved";
          return;
        } else if (V.id === "nav-catalog") {
          ce();
          const se = location.hash || "#explore";
          location.hash = "catalog", history.replaceState({
            ...history.state,
            ozCatalogBack: se
          }, "");
          return;
        }
        Te();
      });
    }
  }
  b.onclick = event=>{if(!event.target.closest("#oz61-sort,#nav-active,#nav-around-topics,#nav-all-topics"))B(event);}, sort.onclick=B, k.onclick=B, aroundButton099.onclick=B, allButton101.onclick=B, Q("explore-tabs").onclick = B, Q("hud094-explore-actions").onclick=event=>{if(!Q("explore-tabs").contains(event.currentTarget))B(event);}, Q("explore").onclick = W => {
    const V = W.target.closest("button");
    if (!V || e.action(V)) return;
    if (V.hasAttribute("data-export") && t.owner) {
      location.hash = "personas";
      return;
    }
    if (V.dataset.draftKey && t.owner) {
      const ke = t.owner,
        ge = t.privateTopics.readDraft(ke, {
          source: V.dataset.source,
          key: V.dataset.draftKey
        });
      ge && t.select(ge.target.source, ge.target.key, ge.target.label).then(() => {
        t.owner !== ke || t.selected?.key !== ge.target.key || (history.replaceState({
          ...history.state,
          resumeDraft: JSON.stringify([ke.id, ge.target.source, ge.target.key])
        }, ""), Q("topic-tune").click());
      });
      return;
    }
    if (V.hasAttribute("data-self")) {
      const ke = s?.page(o.id);
      ke && we(ke);
      return;
    }
    if (V.id === "free-entry") {
      Q("topic-search").value = o.query, location.hash = "topic-entry-page";
      return;
    }
    const se = P.get(V.dataset.navId ?? "");
    if (se) {
      if (o.id === ad && !se.concept) {
        const ke = t.interests.find(ge => (ge.source === "text" ? "saved/text/" + ge.key : ge.key) === se.id);
        ke && t.select(ke.source, ke.key, ke.label);
        return;
      }
      se.branch ? (ce(se.id), ae(se.branch)) : we(se);
    }
  }, w.oninput = () => {
    o.query = w.value, o.scroll = 0, ie(), ee(), Gt();
    if(o.query.trim())globalThis.OZGTM?.track("catalog_search",{action:"search"});
  }, w.onkeydown = W => {
    W.key === "Escape" && (w.value = "", w.dispatchEvent(new Event("input"))), W.key === "Enter" && (W.preventDefault(), f.querySelector("button")?.focus());
  }, Q("content").addEventListener("scroll", () => {
    c && Ye().screen === "explore" && ce();
  }, {
    passive: !0
  });
  for (const W of ["owner", "change", "activity"]) t.addEventListener(W, ee);
  geoDiscovery099.addEventListener('change',()=>{if(c&&around099)ee();});
  window.addEventListener('oz:topic-discovery-filter',()=>{if(c){d='';ee();}});
  pins.addEventListener('change',()=>{geoDiscovery099.prune();if(c&&around099){d='';ee();}});
  Xs.addEventListener('change',()=>void loadGeoCatalog099());
  window.addEventListener('oz:language',()=>void loadGeoCatalog099());
  void loadGeoCatalog099();geoDiscovery099.start();
  return e.addEventListener("change", () => {
    L && t.selected ? ne(L, t.selected.label, !0) : ee();
  }), n.addEventListener("change", ee), Ee.addEventListener("change", ee), Xs.addEventListener("change", () => void ue()), {
    back: J,
    topicContext: F,
    openSharedTopic: Ce,
    route(W, V, liveAround=false) {
      W && (L = void 0);
      if(W&&liveAround)setDiscovery099('around');
      const se = V ?? li,
        ke = c;
      c = W, b.hidden = !W, !W&&(oz100RenderFilters(false,false),oz103DiscoveryWing(false,false)), W && (e.checkAvailability(), o.id !== se && (o = {
        ...(r.get(se) ?? Ki()),
        id: se
      }, d = ""), s ? (d = "", ee(), ke || te()) : (ke || ue(), ee()));
    }
  };
}

function C1() {
  installPinManager({
    root: document.getElementById("area"), pins, area: Jt, subscriptions: Xa, geoip: geographicBootstrap076,
    acquire: Sv, pause: ff,
    getDefault:()=>Q('live-view-pin').value,
    selectDefault:id=>{const select=Q('live-view-pin');select.value=id;select.dispatchEvent(new Event('change',{bubbles:true}));}
  });
}

const jt = t => String(t ?? "").replace(/[&<>"']/g, e => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[e]);

function ph(t) {
  try {
    return Fe.getItem(t);
  } catch {
    return null;
  }
}

function hh(t, e) {
  try {
    Fe.setItem(t, e);
  } catch {}
}

function su(t) {
  return !!(t && t.outcome !== "Mixed evidence" && t.outcome !== "Insufficient evidence" && t.left !== t.right);
}

const deepText = (key, values) => questionnaireText(Ih(), key, values);
const deepHtml = (key, values) => jt(deepText(key, values));
const deepDestination = destination => {
  const keys = {QUESTIONNAIRES:'destQuestionnaires',CHAT:'destChat',NAVIGATOR:'destNavigator',TOPIC:'destTopic'};
  return Object.hasOwn(keys,destination) ? deepText(keys[destination]) : destination;
};
function I1({
  root: t,
  context: e,
  owner: n,
  ownerLabel: s,
  topicLabel: i,
  returnLabel: o = "TOPIC",
  shared: r = !1,
  onClose: a,
  onComplete: c,
  onFinished: l,
  provider: d,
  manifestHash: u
}) {
  let h = !1,
    m = null,
    g = 0,
    f,
    b = "ready",
    k = null,
    w = ph("oz-v9:deep-sound") !== "off";
  const I = `oz-v9:deep:${u}:${n}`,
    $ = t,
    v = re => {
      if (h) return;
      const ye = re.target.closest("[data-d]");
      if (!ye || !$.contains(ye)) return;
      const G = ye.dataset.d;
      if (G === "exit") return a();
      if (G === "sound") return w = !w, hh("oz-v9:deep-sound", w ? "on" : "off"), L("appear"), ce();
      if (G === "begin") return T(!1);
      if (G === "repeat") return T(!0);
      if (G === "resume") return D("question");
      if (G === "answer") return O("ABCD".indexOf(ye.dataset.val));
      if (G === "prev") return f.draft && (f.draft.i = Math.max(0, f.draft.i - 1), J()), D("question");
      if (G === "next") return !f.draft || f.draft.answers[f.draft.i] === null ? void 0 : f.draft.i === 9 ? D("review") : (f.draft.i++, J(), L("appear"), D("question"));
      if (G === "edit") return f.draft.i = Number(ye.dataset.i), J(), D("question");
      if (G === "review") return D("review");
      if (G === "pause") return F();
      if (G === "rearm") {
        ne(), X(), L("appear");
        return;
      }
      if (G === "finish") return R();
      if (G === "receipt") return D("receipt");
      if (G === "result") return D("result");
    },
    P = re => {
      if (h || !$.isConnected || re.defaultPrevented || re.ctrlKey || re.altKey || re.metaKey) return;
      const ye = re.target;
      if (!(ye instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(ye.tagName))) {
        if (re.key === "Escape") {
          re.preventDefault(), a();
          return;
        }
        if (b === "question" && f?.draft) {
          const G = "abcd".indexOf(re.key.toLowerCase());
          if (G >= 0 && G < 4) {
            re.preventDefault(), O(G);
            return;
          }
          if (re.key.toLowerCase() === "p") {
            re.preventDefault(), F();
            return;
          }
          re.key === "Enter" && f.draft.answers[f.draft.i] !== null && (re.preventDefault(), $.querySelector('[data-d="next"]')?.click());
        }
      }
    };
  $.addEventListener("click", v), document.addEventListener("keydown", P);
  function L(re, ye = 1) {
    w && Td(re, ye);
  }
  function N() {
    return k?.contexts.get(e);
  }
  function A() {
    return f?.draft ? Cd(k, f.draft.context, f.draft.refs) : [];
  }
  function Z(re, ye) {
    return ye && re && ye.context === re.id && ye.owner === n && ye.version === k.version && Array.isArray(ye.trace) && Cd(k, re.id, ye.trace.map(G => [G?.question, G?.revision])).length === 10;
  }
  function M() {
    const re = f?.draft;
    return re ? !Array.isArray(re.answers) || re.answers.length !== 10 || !re.answers.every(ye => ye === null || Number.isInteger(ye) && ye >= 0 && ye < 4) || !Number.isInteger(re.i) || re.i < 0 || re.i >= 10 || !Number.isSafeInteger(re.seed) ? !1 : re.context !== e ? !0 : A().length === 10 : !0;
  }
  function J() {
    hh(I, JSON.stringify(f));
  }
  function E() {
    try {
      f = JSON.parse(ph(I) || "null");
    } catch {
      qt("questionnaire progress"), $.textContent = deepText("savedUnreadable");
      return;
    }
    if (f === null && (f = {
      results: {},
      seeds: {},
      draft: null
    }), typeof f != "object" || Array.isArray(f) || !f.results || typeof f.results != "object" || !f.seeds || typeof f.seeds != "object") {
      qt("questionnaire schema"), $.textContent = deepText("savedRecovery");
      return;
    }
    f.results = f.results && typeof f.results == "object" ? f.results : {}, f.seeds = f.seeds && typeof f.seeds == "object" ? f.seeds : {}, M() || (f.draft = null, J()), b = f.draft?.context === e ? "question" : "ready", ae();
  }
  function T(re) {
    if (!N()) return;
    const G = f.results[e],
      pe = re && Number.isSafeInteger(G?.selection?.seed) ? G.selection.seed + 1 : f.seeds[e] || 0,
      me = mo(k, e, pe);
    me.length === 10 && (f.seeds[e] = pe, f.draft = {
      context: e,
      seed: pe,
      refs: me.map(ee => [ee.id, ee.revision]),
      answers: Array(10).fill(null),
      i: 0,
      timeBudgetMs: 15e3
    }, J(), L("appear"), D("question"));
  }
  function O(re) {
    const ye = f?.draft;
    if (!ye || b !== "question" || re < 0 || re > 3) return;
    ye.answers[ye.i] === null && m?.active && (m.totalMs - m.remaining() > .9 * m.totalMs && (ye.timeBudgetMs = Math.max(2e3, (ye.timeBudgetMs || 15e3) - 100)), (ye.i + 1) % 3 === 0 && (ye.timeBudgetMs = Math.max(2e3, (ye.timeBudgetMs || 15e3) - 100))), ye.answers[ye.i] = re, J(), ne(), L("confirm"), ae();
  }
  function R() {
    const re = f?.draft;
    if (!re || !re.answers.every(Number.isInteger)) return;
    const ye = kg(k, e, re.seed, re.refs, re.answers, n);
    f.results[e] = ye, f.draft = null, J(), L("finish"), l?.(), su(ye) && c(ye), D("result");
  }
  function D(re) {
    ne(), b = re, ae();
    const ye = $.closest(".content");
    ye && (ye.scrollTop = 0);
  }
  function ne() {
    m && (m.close(), m = null);
  }
  function F() {
    if (!m?.active) return;
    m.paused ? m.resume() : m.pause();
    const re = $.querySelector('[data-d="pause"]');
    re && (re.textContent = m.paused ? deepText("resume") : deepText("pause"));
    const ye = $.querySelector("#d-time-status");
    ye && (ye.textContent = m.paused ? deepText("timeHeld") : deepText("choose"));
  }
  function X() {
    const re = f?.draft;
    if (!re || b !== "question") return;
    if (ne(), re.answers[re.i] !== null) {
      const pe = $.querySelector("#d-clock");
      pe && (pe.textContent = deepText("locked"));
      return;
    }
    const ye = ++g,
      G = {
        active: !0,
        paused: !1,
        totalMs: Math.max(2e3, re.timeBudgetMs || 15e3),
        remainingMs: Math.max(2e3, re.timeBudgetMs || 15e3),
        start: performance.now(),
        interval: null,
        lastTick: -1e4,
        remaining() {
          return this.paused ? this.remainingMs : Math.max(0, this.remainingMs - (performance.now() - this.start));
        },
        pause() {
          this.remainingMs = this.remaining(), this.paused = !0, this.paint();
        },
        resume() {
          this.start = performance.now(), this.paused = !1, this.paint();
        },
        paint() {
          if (h || ye !== g || b !== "question") return;
          const pe = this.remaining(),
            me = pe / this.totalMs,
            ee = $.querySelector("#d-clock"),
            ue = $.querySelector("#d-clock-fill");
          if (ee && (ee.textContent = (pe / 1e3).toFixed(1) + "s", ee.className = "d-time" + (me < .1 ? " critical" : me < .2 ? " warning" : "")), ue && (ue.style.width = Math.max(0, me * 100) + "%", ue.className = "d-timer-fill" + (me < .1 ? " critical" : me < .2 ? " warning" : "")), !this.paused && pe > 0 && w && performance.now() - this.lastTick >= Rb(me) && (L("tick", me), this.lastTick = performance.now()), pe <= 0) {
            this.active = !1, this.close(), L("timeout");
            const Te = $.querySelector("#d-time-status");
            Te && (Te.textContent = deepText("timeEnded"));
            const B = $.querySelector('[data-d="rearm"]');
            B && (B.hidden = !1);
          }
        },
        close() {
          this.active = !1, this.interval && (clearInterval(this.interval), this.interval = null);
        }
      };
    m = G, G.paint(), G.interval = setInterval(() => G.paint(), 80);
  }
  function ie() {
    return (w ? deepText("soundOn") : deepText("soundOff")) + (w && !Pb() ? deepText("soundMuted") : "");
  }
  function ce() {
    const re = $.querySelector('[data-d="sound"]');
    re && (re.textContent = ie(), re.setAttribute("aria-pressed", String(w)), re.setAttribute("aria-label", w ? deepText("soundOffAria") : deepText("soundOnAria")));
  }
  window.addEventListener("oz:sound-change", ce);
  function te(re) {
    return `<div class="d-top"><span>DEEP-02 <b>/</b> KONPIRA</span><button class="d-sound" data-d="sound" aria-label="${w ? deepHtml("soundOffAria") : deepHtml("soundOnAria")}" aria-pressed="${w}">${jt(ie())}</button></div><div class="d-subject">${jt(re)}</div>`;
  }
  function ae() {
    if (h) return;
    if (ne(), !k) {
      $.innerHTML = `<div class="deep02-ui"><div class="d-loading">${deepHtml("verifying",{name:i || deepText("questionnaire")})}</div></div>`;
      return;
    }
    const re = N();
    if (!re) {
      $.innerHTML = `<div class="deep02-ui">${te(deepText("unknownContext"))}<p class="d-notice">${deepHtml("noContent")}</p></div>`;
      return;
    }
    const ye = document.createElement("section");
    ye.className = "deep02-ui", ye.dataset.screen = b, ye.innerHTML = te(re.name) + fe(re), $.replaceChildren(ye), b === "question" && X();
  }
  function fe(re) {
    const ye = f.results[e],
      G = Z(re, ye) ? ye : null;
    if (b === "ready") {
      const pe = mo(k, e, f.seeds[e] || 0),
        me = f.draft?.context === e && M();
      return `<div class="d-overline">${deepHtml("reservoir",{level:re.level})}</div><h2 class="d-headline">${deepHtml("readyHeadline")}</h2>
        <p class="d-intro">${r ? deepHtml("privacyShared") : deepHtml("privacyLocal")}</p>
        ${pe.length !== 10 ? `<p class="d-notice">${deepHtml("noSession")}</p>` : ""}
        <div class="d-actionrow">${me ? `<button class="d-primary" data-d="resume">${deepHtml("resumeQuestions")}</button>` : ""}
        <button class="d-primary" data-d="begin" ${pe.length !== 10 ? "disabled" : ""}>${me ? deepHtml("startOver") : G ? deepHtml("playAgain") : deepHtml("startTen")} →</button></div>
        ${G ? `<div class="d-last"><span>${deepHtml("lastResult")}</span><strong>${jt(G.outcome)}</strong><button data-d="result">${deepHtml("viewResult")}</button></div>` : ""}
        <p class="d-small">${deepHtml("pack",{id:k.id,version:k.version})}</p>`;
    }
    if (b === "question") {
      const pe = f.draft,
        me = A(),
        ee = me[pe?.i];
      if (!pe || !ee) return `<p class="d-notice">${deepHtml("sessionUnavailable")}</p>`;
      const ue = ee.choices.map((B, W) => `<button class="d-option" data-d="answer" data-val="${"ABCD"[W]}" aria-pressed="${pe.answers[pe.i] === W}"><span class="d-letter">${"ABCD"[W]}</span><span class="d-opt-text">${jt(B.text)}</span></button>`).join(""),
        Te = pe.answers.map((B, W) => `<span class="d-seg ${B !== null ? "done" : ""} ${W === pe.i ? "now" : ""}"></span>`).join("");
      return `<div class="d-qheader"><div><span>${deepHtml("questionCount",{number:String(pe.i + 1).padStart(2,"0")})}</span><small>${jt(re.spectra.dimension)}</small></div><button class="d-control" data-d="pause" ${pe.answers[pe.i] !== null ? "disabled" : ""}>${deepHtml("pause")}</button></div>
        <div class="d-progress" aria-label="${deepHtml("questionAria",{number:pe.i + 1})}">${Te}</div>
        <div class="d-question"><div class="d-question-top"><span>${jt(re.name)}</span><span id="d-clock" class="d-time">15.0s</span></div><div class="d-timer"><div id="d-clock-fill" class="d-timer-fill"></div></div>
        <h2>${jt(ee.prompt)}</h2><div class="d-options">${ue}</div><div class="d-hint"><span id="d-time-status">${pe.answers[pe.i] !== null ? deepHtml("responseHeld") : deepHtml("choose")}</span><span>${deepHtml("keyboardHint")}</span></div></div>
        <div class="d-nav"><button class="d-control" data-d="prev" ${pe.i === 0 ? "disabled" : ""}>${deepHtml("previous")}</button><button class="d-control" data-d="rearm" hidden>${deepHtml("rearm")}</button><button class="d-primary" data-d="next" ${pe.answers[pe.i] === null ? "disabled" : ""}>${pe.i === 9 ? deepHtml("review") : deepHtml("next")}</button></div>`;
    }
    if (b === "review") {
      const pe = f.draft,
        me = A();
      return pe ? `<div class="d-overline">${deepHtml("lastLook")}</div><h2 class="d-headline">${deepHtml("reviewHeadline")}</h2><p class="d-intro">${deepHtml("reviewIntro")}</p><div class="d-reviews">${me.map((ee, ue) => `<button data-d="edit" data-i="${ue}" class="d-review"><span>${String(ue + 1).padStart(2, "0")}</span><span class="d-review-copy"><strong>${jt(ee.prompt)}</strong><small>${jt(pe.answers[ue] === null ? deepText("unanswered") : ee.choices[pe.answers[ue]].text)}</small></span><b>${pe.answers[ue] === null ? "?" : "ABCD"[pe.answers[ue]]}</b></button>`).join("")}</div><div class="d-actionrow"><button class="d-control" data-d="edit" data-i="9">${deepHtml("edit")}</button><button class="d-primary" data-d="finish" ${pe.answers.every(Number.isInteger) ? "" : "disabled"}>${deepHtml("showResult")}</button></div>` : `<p class="d-notice">${deepHtml("noActive")}</p>`;
    }
    if (b === "result") {
      if (!G) return `<p class="d-notice">${deepHtml("noResult")}</p>`;
      const pe = su(G);
      return `<div class="d-resultflag">${deepHtml("privateResult")}</div><div class="d-overline">${jt(re.spectra.dimension)}</div><h2 class="d-headline d-result">${jt(G.outcome)}</h2>
        <div class="d-stats"><div><strong>${G.left}</strong><small>${jt(re.spectra.poles[0])}</small></div><div><strong>${G.right}</strong><small>${jt(re.spectra.poles[1])}</small></div><div><strong>${G.other}</strong><small>${deepHtml("other")}</small></div></div>
        <p class="d-intro">${r ? deepHtml("resultShared") : pe ? deepHtml("qualifies") : deepHtml("notQualifies")} ${deepHtml("fullEvidence")}</p>
        <div class="d-actionrow"><button class="d-control" data-d="receipt">${deepHtml("receipt")}</button><button class="d-primary" data-d="exit">${deepHtml("returnTo",{destination:deepDestination(o)})}</button></div><button class="d-quiet" data-d="repeat">${deepHtml("repeat")}</button>`;
    }
    return b === "receipt" ? G ? `<div class="d-overline">${deepHtml("verified")}</div><h2 class="d-headline">${deepHtml("privateReceipt")}</h2><pre class="d-receipt">${jt(JSON.stringify(G, null, 2))}</pre><button class="d-primary" data-d="result">${deepHtml("result")}</button>` : `<p class="d-notice">${deepHtml("noEvidence")}</p>` : `<p class="d-notice">${deepHtml("returnTopic")}</p>`;
  }
  function we() {
    h = !0, ne(), $.removeEventListener("click", v), document.removeEventListener("keydown", P), window.removeEventListener("oz:sound-change", ce);
  }
  const Ce = {
    destroy: we,
    get screen() {
      return b;
    },
    get context() {
      return e;
    },
    get current() {
      return f?.draft?.i ?? null;
    }
  };
  return d.then(re => {
    h || (k = re, E());
  }).catch(re => {
    h || ($.innerHTML = `<div class="deep02-ui">${te(deepText("catalogUnavailable"))}<p class="d-notice">${jt(re?.message || deepText("integrityFailed"))}</p></div>`);
  }), Ce;
}

const _a = new Map(Cr.flatMap(t => t.contexts.map(e => [e, t])));

function gh(t, e) {
  return e && _a.has("topic:" + t) ? "topic:" + t : _a.has(t) ? t : _a.has("topic:" + t) ? "topic:" + t : "";
}

class P1 extends EventTarget {
  constructor(e) {
    super(), this.workspace = e, this.revision = 0, this.session = crypto.randomUUID(), this.available = new Set(), this.checking = new Set(), this.checked = new Set(), fu.addEventListener("change", s => {
      s.detail === this.workspace.owner?.id && this.changed();
    });
    const n = () => {
      const s = this.visit;
      !this.player || !s?.pair || location.hash !== "#questions" || window.OZPrivate?.canPlay(s.owner, s.pair.id, s.pair.key) || (this.closePlayer(), location.replace(s.origin));
    };
    window.addEventListener("oz:private-change", n), e.addEventListener("change", n), e.addEventListener("owner", () => {
      this.closePlayer(), this.changed();
    });
  }
  get origin() {
    return this.visit?.origin;
  }
  changed() {
    this.revision++, this.dispatchEvent(new Event("change"));
  }
  checkAvailability() {
    for (const e of Cr) this.checked.has(e.hash) || this.checking.has(e.hash) || (this.checking.add(e.hash), this.load(e).then(n => {
      for (const s of e.contexts) mo(n, s).length === 10 && this.available.add(s);
      this.checked.add(e.hash), this.changed();
    }).catch(() => {}).finally(() => this.checking.delete(e.hash)));
  }
  hasQuestionnaire(e, n = !1) {
    return this.available.has(gh(e, n));
  }
  badge(e) {
    const n = this.workspace.owner,
      s = n && pd(n.id, e);
    return s ? `<span class="v9-badge"><span class="v9-badge-text">◆ ${K(s.outcome)}</span><button type="button" data-clear-badge="${K(e)}" aria-label="Clear badge for ${K(s.outcome)}">×</button></span>` : "";
  }
  entry(e, n, s = !1) {
    const i = gh(e, s);
    return this.available.has(i) ? `<button type="button" class="nav-question" data-questions="${K(e)}" data-context="${K(i)}" data-topic-label="${K(n)}">
          <svg class="question-symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8H8l-4 3v-6a8 8 0 1 1 16-5Z"/><path d="M9.7 8.7a2.4 2.4 0 0 1 4.7.6c0 1.8-2.4 1.9-2.4 3.6m0 2.5v.1"/></svg>
          <strong>${deepHtml("questions")}</strong><span class="question-context">${K(n)}</span>
          <svg class="question-next" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
        </button>` : "";
  }
  action(e) {
    const n = this.workspace.owner;
    if (e.dataset.clearBadge && n) {
      try {
        xv(n.id, e.dataset.clearBadge), ct(ozChatNotice("badgeCleared"));
      } catch {
        ct(ozChatNotice("badgeClearFailed"));
      }
      return !0;
    }
    const s = e.dataset.questions,
      i = e.dataset.context;
    return !s || !i || !n || !this.available.has(i) ? !1 : (this.visit = {
      owner: n.id,
      id: s,
      context: i,
      label: e.dataset.topicLabel,
      origin: location.hash,
      scroll: bs()
    }, Fe.setItem("oz.questions.visit", JSON.stringify(this.visit)), location.hash = "questions", history.replaceState({
      ...history.state,
      ozPlayerVisit: this.session
    }, ""), !0);
  }
  openShared(e, n, s, i) {
    if (this.workspace.owner?.id !== e || !window.OZPrivate.canPlay(e, n, s.key)) throw Error("Questionnaire unavailable in this conversation.");
    const o = "#chats/private/" + encodeURIComponent(e) + "/" + encodeURIComponent(n),
      r = location.hash === o || location.hash.startsWith(o + "/q") ? location.hash : o + "/q/" + encodeURIComponent(s.key);
    this.visit = {
      owner: e,
      id: s.topic,
      label: s.label,
      context: s.context,
      origin: r,
      scroll: bs(),
      pair: {
        id: n,
        key: s.key,
        invitation: i
      }
    }, Fe.setItem("oz.questions.visit", JSON.stringify(this.visit)), location.hash = "questions", history.replaceState({
      ...history.state,
      ozPlayerVisit: this.session
    }, "");
  }
  load(e) {
    return Sg(e);
  }
  back() {
    const e = this.visit;
    !e || e.owner !== this.workspace.owner?.id || (history.state?.ozPlayerVisit === this.session ? history.back() : location.hash = e.origin, requestAnimationFrame(() => Gt(e.scroll)));
  }
  closePlayer() {
    this.player?.destroy(), this.player = void 0;
  }
  route(e) {
    if (!e) {
      this.closePlayer();
      return;
    }
    if (this.player || !this.workspace.owner) return;
    try {
      this.visit ??= JSON.parse(Fe.getItem("oz.questions.visit") ?? "null");
    } catch {}
    const n = this.visit,
      s = this.workspace.owner,
      i = n && (n.pair ? Cr.find(o => JSON.stringify([o.id, o.version, o.hash, n.context]) === n.pair.key) : _a.get(n.context));
    if (!n || !i || n.owner !== s.id) {
      location.replace("#explore");
      return;
    }
    if (n.pair && !window.OZPrivate?.canPlay(n.owner, n.pair.id, n.pair.key)) {
      location.replace(n.origin);
      return;
    }
    Gt(), this.player = I1({
      root: Q("deep02-stage"),
      context: n.context,
      owner: s.id,
      ownerLabel: s.name,
      topicLabel: n.label,
      returnLabel: n.origin.startsWith("#chats/") ? n.origin.includes("/q") ? "QUESTIONNAIRES" : "CHAT" : n.origin.startsWith("#explore") ? "NAVIGATOR" : "TOPIC",
      shared: !!n.pair,
      manifestHash: i.hash,
      provider: this.load(i),
      onClose: () => this.back(),
      onFinished: () => {
        n.pair && this.workspace.owner?.id === n.owner && window.OZPrivate.finishQuestion(n.owner, n.pair.id, n.pair.key, n.pair.invitation).catch(o => ct(o.message));
      },
      onComplete: o => {
        if (!(n.pair || this.workspace.owner?.id !== n.owner || o.owner !== n.owner || o.context !== n.context || !su(o))) try {
          Ev(n.owner, {
            topic: n.id,
            title: n.label ?? n.id,
            outcome: o.outcome,
            package: o.package,
            context: o.context,
            version: o.version,
            savedAt: new Date().toISOString()
          });
        } catch {
          ct(ozChatNotice("badgeSaveFailed"));
        }
      }
    });
  }
}

const R1 = ["origin", "resumeDraft", "ozTopicContext", "ozReturn", "ozLayer", "ozSpotEnrolReturn", "ozSpotRestore", "ozSpotBack", "ozPeerSource", "ozPeerReturn", "ozChatOrigin", "ozChatScroll", "ozChatBack", "ozPersonaBack", "ozCatalogBack", "ozTopicThreadTop"];

function k0(t) {
  if (!ozRuntime.isAppLocation() || !t.owner || document.getElementById("device")?.inert || document.visibilityState === "hidden") return;
  const e = location.hash || "#live";
  if (!yr(e)) return;
  const n = Ye(e).screen;
  if (["chats", "peers", "explore"].includes(n)) try {
    const a = "oz.tabs." + t.owner.id,
      c = JSON.parse(Fe.getItem(a) ?? "{}");
    c[n] = e, Fe.setItem(a, JSON.stringify(c));
  } catch {
    qt("tab selection");
  }
  const s = Object.fromEntries(R1.filter(a => history.state?.[a] !== void 0).map(a => [a, history.state[a]])),
    i = "oz.view." + t.owner.id,
    o = document.querySelector(".ozpc-thread"),
    r = {
      owner: t.owner.id,
      hash: e,
      state: s,
      selected: t.selected,
      context: t.context,
      topicReturn: t.topicReturn,
      top: Math.max(0, Math.round(document.getElementById("content")?.scrollTop ?? 0)),
      ...(o ? {
        threadTop: Math.round(o.scrollTop)
      } : {})
    };
  try {
    Fe.setItem(i, JSON.stringify(r));
  } catch {
    qt("last view");
  }
}

function T1(t, e, n, s) {
  const i = t.owner?.id;
  if (!i) return;
  let o;
  try {
    o = JSON.parse(Fe.getItem("oz.view." + i) ?? "null");
  } catch {
    qt("last view");
  }
  o?.owner !== i && (o = void 0);
  let r = s || o?.hash || "#live";
  yr(r) || (r = "#live");
  const a = r === o?.hash,
    c = Ye(r);
  return a && (t.selected = o.selected, t.context = o.context, t.topicReturn = o.topicReturn ?? "#explore"), (c.screen === "spot-detail" || c.screen === "spot-configure") && c.id && (!e.memory.has(c.id) && !e.relation(c.id, i)?.imported || e.relation(c.id, i)?.deleted) && (r = "#spots"), c.screen === "chats" && c.conversation && (c.owner !== i || !mt.conversation(i, c.conversation)) && (r = "#chats/private"), c.screen === "single-peer" && (c.owner !== i || !n.forPeer(i, c.peer).length && !mt.relationship(i, c.peer).history && !mt.relationship(i, c.peer).pending) && (r = "#peers/my"), history.replaceState(a && r === o.hash ? o.state ?? {} : history.state, "", ozRuntime.basePath + location.search + r), a && r === o.hash ? o : void 0;
}

qy();

const Ga = new URL(location.href),
  S0 = ozRuntime.isAppLocation(Ga.href) && Ga.hash.startsWith("#intro=") ? Ga.hash.slice(6) : void 0,
  x0 = S0 ? "" : location.hash,
  q1 = history.state;

x0 && history.replaceState(q1, "", location.pathname + location.search);

let or,
  Dn = !1,
  iu,
  br;

function refreshClientShell() {
  const locale = Ih(), device = Q("device"), direction = locale.toLowerCase().split(/[-_]/)[0] === "he" ? "rtl" : "ltr";
  // The client shares a document with the website. Scope language and reading
  // direction to its own root; HUD command geometry keeps its explicit LTR CSS.
  const clientRoot = device.closest("#oz-client-root") ?? device;
  clientRoot.lang = locale;
  clientRoot.dir = direction;
  device.lang = locale;
  device.dir = direction;
  localizeClientShell(clientExperienceText(locale).shell);
  Q("oz51-pin-bar")?.setAttribute("aria-label", pinViewText(locale).pins);

  // Update mounted editors in place so language selection leaves their drafts and focus intact.
  const localized = key => key.startsWith("053.") ? ui053(key.slice(4)) : ui067(key);
  for (const node of device.querySelectorAll("[data-oz93-copy]")) node.textContent=ux093(node.dataset.oz93Copy);
  for (const node of device.querySelectorAll("[data-oz-copy]")) node.textContent = localized(node.dataset.ozCopy);
  for (const node of device.querySelectorAll("[data-oz-aria-copy]")) node.setAttribute("aria-label", localized(node.dataset.ozAriaCopy));
  for (const node of device.querySelectorAll("[data-oz-placeholder-copy]")) node.placeholder = localized(node.dataset.ozPlaceholderCopy);
  for (const node of device.querySelectorAll(".oz053-visibility")) node.dir = locale.startsWith("he") ? "rtl" : "ltr";
}

refreshClientShell();
window.addEventListener("oz:language", () => {
  refreshClientShell();
  of();
  if (Dn) void ts();
});

const ef = Q("app-version");

ef.textContent = "v" + Io;

ef.title = "v" + Io;

ef.dataset.short = Io.split("-").at(-1);

const versionBadge061 = versionVisibility(ef, Io, () => Ee.duplicate);

Q("app-update-reload").onclick = () => location.reload();

const Le = new kb(),
  Ri = new P1(Le),
  Bn = new Lb(Le),
  wr = new rv();

function $1() {
  const t = Ee.duplicate,
    e = Q("client-controls"),
    navigation = Q("client-navigation");
  if (t && !e.inert) {
    for (const n of e.querySelectorAll("dialog[open]")) n.close();
    (e.contains(document.activeElement) || navigation.contains(document.activeElement)) && Q("ozHome").focus();
  }
  e.inert = navigation.inert = t, Q("client-copy").hidden = !t, Q("client-copy-overlay").hidden = !t;
  versionBadge061.sync();
}

Ee.addEventListener("change", $1);

const Ft = pb(Le, Bn, wr, {
  openChat: Gr
});

Le.deletePersona = async t => Ah(() => navigator.locks.request("oz-persona-delete-commit", async () => {
  if (!Le.owners.find(n => n.id === t)) throw Error("This Persona is no longer available.");
  await Iv(t);
  try {
    await Le.detachPersona(t);
    const n = await Promise.allSettled([Ee.retirePersona(t), Bn.retirePersona(t)]);
    await Promise.all([sb(t), Ft.memory.forgetOwner(t)]);
    const s = await Pv(t);
    return Bn.forgetPersona(t, s.removed), Le.owners.length || (await Le.start(), location.hash = "#personas"), "Persona deleted locally." + (n.some(o => o.status === "rejected" || o.value > 0) ? " Remote withdrawal could not be confirmed on all routes." : "") + (s.unidentified ? " Some older encrypted records have no recoverable owner binding." : "");
  } catch {
    throw location.reload(), Error("Finishing local deletion on restart.");
  }
}), "deleting a Persona");

const O1 = qb(Le, Ft.memory, Gr),
  tf = b1(Le, Ri, Bn, wr, O1),
  Bc = z1(Le, Ri, Bn),
  sl = Gx();

Gy((t, e, n, s) => Ri.openShared(t, e, n, s));

Ft.memory.relationshipIdentity=relationshipIdentity053;
Tb(Le, (t, e) => canonical053(t,Ft.memory.byContext(t, e)?.peerKey));

Zy((t, e) => {
  const n = e.ownContexts ?? {
    interests: e.ownCard.interests ?? [],
    spots: e.ownCard.spots ?? []
  };
  if (Le.owner?.id !== t || Le.interestsOwner !== t) return n;
  const s = new Set(Le.interests.map(a => a.source + ":" + a.key)),
    i = new Map((e.ownCard.interests ?? []).filter(a => s.has(a.id)).map(a => [a.id, a])),
    o = new Set(Ee.spots().map(a => a.key)),
    r = new Map((e.ownCard.spots ?? []).filter(a => {
      const c = Bn.records.get(a.id);
      return c ? c.persona === t && c.intended && !c.requiresAuthorization && c.expires > Date.now() : o.has(a.id);
    }).map(a => [a.id, a]));
  for (const a of Ft.memory.forPeer(t, e.peerKey)) {
    if (!Ft.memory.permitted(a) || a.event.kind !== "participant") continue;
    const c = a.event.source + ":" + a.event.key;
    i.set(c, {
      id: c,
      label: a.label
    });
  }
  return {
    interests: [...i.values()].sort((a, c) => a.id.localeCompare(c.id)),
    spots: [...r.values()].sort((a, c) => a.id.localeCompare(c.id))
  };
}, (t, e) => {
  const n = Ft.memory.forPeer(t, e);
  return {
    known: !!n.length,
    aliases: n.flatMap(s => [s.event.publicKey, s.context]),
    live: Math.max(0, ...n.filter(s => Ft.memory.current(s)).map(s => s.lastSeen)),
    seen: n[0]?.lastSeen
  };
});

zv(() => Le.owner?.id ?? "", (t, e) => {
  const n = uu(e);
  return [Ft.memory.byContext(t, n)?.peerKey, "scope:" + n, kt.peerId(e)].some(i => i && io(t, i, e.at, e.publicKey)) ? "deny" : e.action === "upsert" && e.expression?.name && Yy(t, e.at) && !kt.address(e) ? "await-proof" : "allow";
});

let ld = 0;

function il() {
  ld || !window.OZPrivate || !Le.owner || (ld = window.setTimeout(() => {
    ld = 0, Le.owner && nb(Le.owner.id).catch(() => {});
  }, 80));
}

for (const t of [Le, Ee, Ft.memory, Bn]) t.addEventListener("change", il);

Le.addEventListener("owner", il);

addEventListener("oz:private-change", il);

Xs.addEventListener("change", xg);

Le.hasLocalPeerActivity = async t => (await Ft.memory.ready, Ft.memory.error || Ft.memory.forOwner(t).length ? !0 : (await js(t)) !== void 0);

function Gr(t, e, n) {
  const s = Le.owners.find(c => c.id === t);
  if (!s || !e || !mt.conversation(t, e)) {
    ct(ui067("conversationUnavailable"));
    return;
  }
  const i = "#chats/private/" + encodeURIComponent(t) + "/" + encodeURIComponent(e);
  if (location.hash === i && Le.owner?.id === t) return;
  const o = location.hash,
    r = bs(),
    a = () => {
      Le.owner?.id === t && (history.replaceState({
        ...history.state,
        ozChatScroll: r,
        ozChatOrigin: o
      }, ""), location.hash = i, history.replaceState({
        ...history.state,
        ozChatBack: o,
        ozChatVisit: E0,
        ...(n ? {
          ozContextReply: n
        } : {})
      }, ""));
    };
  Le.owner?.id === t ? a() : Le.switchPersona(s).then(a).catch(() => ct(ui067("openingWorkspaceFailed")));
}

const E0 = crypto.randomUUID();

let ls;

const z0 = Cb(Le, Bn, {
  openChat: Gr,
  openPeer: yc
});

const geographicBootstrap076 = new GeoIpBootstrap({pins,transport:wt,encode:geoIpEncode,bounds:geoIpBounds,config:ozRuntime.config});
C1();

const M1 = Ub(Le, Bn, tf.openSpotEnrol, Ft.memory);

Ob(Q("networkMeter"), xn);

const A0 = Mb(Q("ambient-field"), Q("device"));

xn.addEventListener("traffic", t => {
  t.detail.startsWith("discovery-") && A0();
});

window.addEventListener("oz:private-notice", t => {
  const {
    owner: e,
    kind: n
  } = t.detail;
  e === Le.owner?.id && ["intro", "message", "poke", "q-invite", "q-done"].includes(n) && A0();
});

Q("device").inert = !0;

async function oz47ReleaseCheck() {
  const service = window.ozShipping;
  const latest = await service.published("client").catch(() => null);
  if (!latest) return true;
  versionBadge061.published(latest.version);
  const newer = Number(latest.version) > Number(Io);
  ef.title = ui067("releasePublished", {current: Io, latest: latest.version});
  ef.classList.toggle("oz47-update-available", newer);
  Q("app-update").hidden = !newer;
  if (newer) {
    Q("app-update-label").textContent = ui067("releaseAvailable", {version: latest.version});
    Q("app-update-reload").onclick = async () => {
      try { await service.update("client"); }
      catch { Q("app-update-label").textContent = ui067("releaseUpdateIncomplete"); }
    };
    ef.onclick = () => Q("app-update-reload").click();
  }
  return true;
}
function oz47PollRelease() {
  const schedule = () => setTimeout(check, 600000 + Math.random()*300000);
  const check = async () => {
    if (document.hidden) {
      document.addEventListener("visibilitychange", visible);
      return;
    }
    await oz47ReleaseCheck();
    schedule();
  };
  const visible = () => {
    if (document.hidden) return;
    document.removeEventListener("visibilitychange", visible);
    void check();
  };
  schedule();
}
const ol = Promise.resolve().then(async () => {
  if(!await oz47ReleaseCheck(true))return new Promise(()=>{});oz47PollRelease();
  // Ring0 admission is independent of geographic configuration, catalog
  // membership, Persona restoration, and the optional Geo-IP operation.
  wt.start();
  Zo("local", ui067("startupOpeningPersona"));
  const t = () => {
    const e = Jt.snapshot.state;
    const count = pins.enabled().length;
    Zo("location", count ? ui067("startupActivePins", {count: new Intl.NumberFormat(Ih()).format(count)}) : ui067(e === "ACQUIRING" ? "startupLocating" : e === "DENIED" ? "startupLocationDenied" : "startupLocationOptional"));
  };
  pins.addEventListener("change", t); Jt.addEventListener("change", t); t();
  await Av();
  void geographicBootstrap076.start().catch(()=>geographicBootstrap076.set('unavailable'));
  return Le.start();
}).then(() => (Zo("local", ui067("startupRestoring")), sl.start(), wt.start(), ib(Le))).then(() => Ee.init()).then(() => Bn.init()).then(async () => {
  oz46RestorePending();oz47RestoreTopics();
  await ob(), xg(), il(), ls = bb(Le, mt, Q("conversation-workspace"), {
    openChat: Gr,
    openPeer: yc,
    openTopic: Bc.openSharedTopic,
    play: (t, e, n, s) => mt.playQuestion(t, e, n.key, s),
    back() {
      const t = history.state?.ozChatBack;
      if (t && history.state?.ozChatVisit === E0) history.back();else {
        const e = typeof t == "string" && t.startsWith("#") ? Ye(t) : void 0;
        location.hash = e && (!("owner" in e) || !e.owner || e.owner === Le.owner?.id) ? t : "#chats/private";
      }
    }
  });
}).then(async () => {
  if (await Ft.memory.ready, Le.owner) for (const n of mt.pendingCleanups(Le.owner.id)) await mt.deletePeer(Le.owner.id, n, (s, i) => Ft.memory.deletePeer(s, i)).catch(() => qt("Peer cleanup"));
  const t = location.href;
  or = T1(Le, Bn, Ft.memory, x0), window.dispatchEvent(new HashChangeEvent("hashchange", {
    oldURL: t,
    newURL: location.href
  })), Dn = !0;
  const e = iu;
  iu = void 0, await nf(e ? new URL(e.url, location.origin) : Ga, e ? e.token : S0, e ? e.offer : window.ozInitialOffer), delete window.ozInitialOffer, dispatchEvent(new Event("oz:client-ready")), Zo("local", ui067("startupReady")), Q("workspace-opening").hidden = !0, Q("device").inert = !1, of(), qo();
});

import {extraEntryText} from "./client-extra-copy.js";
function ozEntryMessage(key) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (extraEntryText[locale] || extraEntryText.en)[key];
}
import {ozChatNotices} from "./chat-notices.js";
function ozChatNotice(key) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (ozChatNotices[locale] || ozChatNotices.en)[key];
}
import {chatPrivacy} from "./chat-privacy.js";
function ozChatPrivacyText(key) {
  const locale = String(Ih() || 'en').toLowerCase().split('-')[0];
  return (chatPrivacy[locale] || chatPrivacy.en)[key];
}
function ozChatPrivacyHtml(key, values = {}, strong = '') {
  return K(ozChatPrivacyText(key)).replace(/\{(\w+)\}/g, (token, name) => {
    if (!Object.hasOwn(values, name)) return token;
    const value = K(values[name]);
    return name === strong ? '<strong>' + value + '</strong>' : value;
  });
}
async function nf(t, e, n) {
  const s = location.href,
    i = Le.owner?.id;
  if (!i) return;
  const o = () => location.href === s && Le.owner?.id === i,
    r = await Nv(i).catch(() => (ct(ozEntryMessage("basketRemains")), !0));
  if (!o()) return;
  const a = t.hash ? null : t.searchParams.get("topic");
  if (a && !yh("semantic", a)) {
    br = void 0, ct(ozEntryMessage("invalidTopic")), r && (location.hash = "#saved");
    return;
  }
  if (a) {
    await (await av(() => import("./web-bootstrap.js"), __vite__mapDeps([0, 1, 2]), import.meta.url)).catalogReady();
    const l = await nn().catch(() => null);
    if (!o()) return;
    const d = l?.concepts.get(a);
    if (!d) {
      ct(ozEntryMessage(l ? "topicUnavailable" : "waitingTopic")), r && (location.hash = "#saved"), br = {
        url: t,
        activeURL: location.href
      };
      return;
    }
    br = void 0, await Le.select("semantic", a, d.reviewLabel, l.topicContext(a, void 0, h => h.reviewLabel ?? h.title ?? h.id));
    const u = new URL(location.href);
    Le.selected?.key === a && u.hash === $n(Le.selected) && u.searchParams.get("topic") === a && (u.searchParams.delete("topic"), history.replaceState(history.state, "", u));
    return;
  }
  if (e || n) {
    try {
      const c = n ?? (await Ry(e));
      if (!o()) return;
      const l = await mt.openExternal(i, c);
      o() && (history.replaceState(null, "", ozRuntime.appURL("#chats/introductions/received")), await z0.review(i, l));
    } catch (c) {
      ct(c instanceof Error ? c.message : ozEntryMessage("introUnavailable"));
    }
    return;
  }
  (r || t.hash === "#saved") && (location.hash = "#saved");
}

Xs.addEventListener("change", () => {
  Dn && br?.activeURL === location.href && nf(br.url);
});

addEventListener("oz:enter-client", t => {
  const e = t.detail;
  if (e.resumeOnly) {
    Dn && (Uc(), ts());
    return;
  }
  if (!Dn) {
    iu = e;
    return;
  }
  nf(new URL(e.url, location.origin), e.token, e.offer).then(() => {
    Uc(), ts();
  });
});

let mh = 0;

Mh.addEventListener("change", async () => {
  if (!Dn || !Le.owner) return;
  const t = ++mh;
  try {
    const e = await mu();
    if (t !== mh || e.state !== "existing") return;
    const n = Le.owners.find(s => s.id === e.owner);
    if (n && Le.owner?.id !== e.owner) {
      await Le.switchPersona(n);
      return;
    }
    Le.owner?.id === e.owner && (Le.interests = e.rows, Le.interestsOwner = e.owner, Le.dispatchEvent(new Event("change")), Ye().screen === "saved" && ts());
  } catch {
    qt("Saved Interests");
  }
});

const C0 = ["saved", "live", "spots", "explore", "catalog", "topic", "enrol", "review", "questions", "area", "personas", "spot-draft", "spot-review", "spot-detail", "spot-configure", "network", "topic-entry-page", "peers", "single-peer", "chats"];

let La = "",
  Ps = 0;

function I0(t) {
  return t === "review" ? Ye(history.state?.origin ?? "#explore").screen : t === "enrol" ? history.state?.ozSpotEnrolReturn ? "spot-detail" : "topic" : t === "questions" ? Ye(Ri.origin ?? "#explore").screen : t;
}

const P0 = ["explore", "topic", "catalog", "topic-entry-page"];

function ou(t, e) {
  e ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
}

function L1(t, e) {
  Q(t).querySelectorAll("[data-go]").forEach(n => ou(n, n.dataset.go === e || n.dataset.go?.startsWith(e + "/") === !0));
}

function sf() {
  const t = Le.owner && Le.interestsOwner === Le.owner.id ? Le.interests.length : 0,
    e = Q("saved-shortcut");
  e.textContent = t ? "★" : "☆", e.classList.toggle("has-saved", !!t), e.setAttribute("aria-label", ui067("savedInterests") + " · " + t);
}

Le.addEventListener("change", sf);

Le.addEventListener("owner", sf);

function R0() {
  const t = Le.owner?.id;
  for (const e of Q("saved-items").querySelectorAll(".oz-saved-row")) {
    const {
        topicSource: n,
        topicKey: s
      } = e.dataset,
      i = !!(t && s && (n === "semantic" || n === "text") && Ee.canUpdate(t, {
        source: n,
        key: s
      }));
    e.classList.toggle("is-enrolled", i);
  }
}

Ee.addEventListener("change", R0);

Xs.addEventListener("change", () => {
  Ye().screen === "saved" && ts();
});

const Gi = Q("private-envelope");

Gi.onclick = () => {
  const t = Le.owner?.id;
  if (!t) return;
  const e = mt.unreadConversations(t);
  e.length === 1 ? Gr(t, e[0]) : location.hash = "#chats/private";
};

function of() {
  sf();
  const t = Le.owner?.id,
    count = Dn && t ? mt.unreadSummary(t).total : 0;
  Gi.hidden = count === 0;
  Gi.ariaLabel = ui067('unreadMessageCount084', {count});
  Gi.title = Gi.ariaLabel;
  Gi.querySelector('.unread-count').textContent = String(count);
}

addEventListener("oz:private-change", t => {
  t.detail?.owner === Le.owner?.id && of();
});

Le.addEventListener("owner", of);

Q("global-back").onclick = () => {
  const t = Ye(),
    e = t.screen;
  if (e === "explore" || e === "topic") Bc.back();else if (e === "single-peer") Ft.back();else if (e === "questions") Ri.back();else if (e === "chats" && t.conversation) ls?.back();else if (e === "review" || e === "enrol") tf.backEditor(e);else if (e.startsWith("spot-")) M1.back(e);else if (e === "personas") {
    const n = history.state?.ozPersonaBack;
    n?.owner === Le.owner?.id && n.origin && history.length > 1 ? history.back() : location.hash = "#live";
  } else e === "catalog" || e === "topic-entry-page" ? location.hash = history.state?.ozCatalogBack || "#explore" : e === "saved" ? location.hash = history.state?.ozSavedBack ?? "#explore" : e === "area" ? location.hash = history.state?.ozAreaReturn ?? "#live" : e === "network" && (location.hash = "#live");
};

async function ts() {
  if (!Dn || !ozRuntime.isAppLocation()) return;
  const t = ++Ps,
    e = Ye(),
    n = e.screen;
  if (n === "topic" && (Le.selected?.key !== e.key || Le.selected?.source !== e.source || !Le.selected)) {
    if (!e.key || !e.source) {
      location.replace("#explore");
      return;
    }
    await ol;
    const a = e.source === "semantic" ? await nn().catch(() => {}) : void 0;
    if (t !== Ps) return;
    if (e.source === "semantic" && !a) {
      location.replace("#explore");
      return;
    }
    const c = a?.concepts.get(e.key);
    if (a && !c) {
      location.replace("#explore");
      return;
    }
    const l = a?.trail(a.forTopic(e.key) ?? "").slice(0, -1) ?? [];
    await Le.select(e.source, e.key, c?.reviewLabel ?? Le.interests.find(d => d.source === e.source && d.key === e.key)?.label ?? Ee.records(Le.owner?.id ?? "").find(d => d.topic.source === e.source && d.topic.key === e.key)?.topic.label ?? e.key, history.state?.ozTopicContext ?? {
      description: c?.description,
      trail: l.map(d => ({
        id: d.id,
        title: d.title
      })),
      parent: l.at(-1)?.id ?? "navigator"
    });
  } else if (n === "topic" && La !== location.hash) {
    const a = Ye(La).screen;
    !history.state?.ozReturn && ["review", "enrol", "questions"].includes(a) && history.replaceState({
      ...history.state,
      ozReturn: Le.topicReturn,
      ozTopicContext: Le.context
    }, ""), Le.restoreTopicEntry();
  }
  if (t !== Ps) return;
  if (n === "saved") {
    const a = Ih(),
      [c, l, d] = await Promise.all([mu(), nn().catch(() => {}), Nh("en").catch(() => ({}))]);
    if (t !== Ps || Ye().screen !== "saved") return;
    Q("saved-owner").textContent = c.owners.find(g => g.id === c.owner)?.name ?? "";
    const u = Object.fromEntries(c.rows.flatMap(g => {
        const f = g.source === "semantic" ? l?.concepts.get(g.key) : void 0;
        return f ? [[g.key, [f.reviewLabel]]] : [];
      })),
      h = new Set(c.rows.filter(g => g.source === "semantic" && Object.hasOwn(d, g.key)).map(g => g.key)),
      m = document.createElement("div");
    if (await Dv(m, c, a, g => Le.select(g.source, g.key, g.label), ct, {
      labels: u,
      linkable: h
    }), t !== Ps || Ye().screen !== "saved") return;
    Q("saved-items").replaceChildren(...m.childNodes), R0();
  }
  for (const a of C0) Q(a).hidden = a !== n;
  Q("device").dataset.screen = n, syncHud068Route(e, Le.owner?.id), Ri.route(n === "questions");
  const s = I0(n),
    i = e.liveAround ? "live" : P0.includes(s) ? "explore" : ["peers", "single-peer"].includes(s) ? "peers" : s === "chats" ? "chats" : s === "personas" ? "" : "live";
  for (const a of ["live", "explore", "peers", "chats"]) {
    const c = Q(a + "Mode");
    c.classList.toggle("selected", a === i), ou(c, a === i);
  }
  Q("live-tabs").hidden = !e.liveAround && n !== "live" && n !== "spots", Q("live-actions").hidden = !e.liveAround && n !== "live" && n !== "spots", ou(Q("live-now"), n === "live"), n === "live" && Q("live-tabs").querySelectorAll("[data-spot-mode]").forEach(a => a.setAttribute("aria-pressed", "false")), Q("explore-tabs").hidden = !0;
  Q("oz54-list-controls").hidden=!(n==="live"||n==="spots"&&Q("spots").dataset.view!=="radar");
  if(n!=="spots")Q("spot-radar-range").hidden=true;
  Q('spot-actions').hidden=Q('spot-gamebar').hidden=n!=='spot-detail';
  Q("context-dock").hidden=false;
  const personaBar=Q("persona-gamebar");
  personaBar.hidden=!Le.owner;
  if(!personaBar.hidden)personaBar.dispatchEvent(new Event("oz:show"));
  if(n!=="topic")Q("oz47-topic-gamebar").hidden=true;
  const o = Q("global-back");
  o.disabled = ["live", "spots", "peers"].includes(n) || e.screen === "chats" && !e.conversation, o.title = o.ariaLabel = ui067("back");
  const r = La !== location.hash;
  if (r && (La = location.hash, Gt()), sl.route(n === "catalog", e.screen === "catalog" ? e.tab : void 0), Bc.route(n === "explore", e.screen === "explore" ? e.placement : void 0,!!e.liveAround), Bc.topicContext(n === "topic" || n === "enrol"&&!history.state?.ozSpotEnrolReturn ? Le.selected?.key : void 0), tf.route(n), Ft.route(n), e.screen !== "chats") ls?.hide();else {
    const a = !e.conversation && e.tab !== "spot";
    if (Q("intro-workspace").hidden = !a, Q("conversation-workspace").hidden = a, a) ls?.hide(), Le.owner && z0.renderInbox(Q("intro-workspace"), e.box ?? "received");else if (e.owner && e.owner !== Le.owner?.id) {
      ls?.hide();
      const c = Q("conversation-workspace");
      c.textContent = "";
      const l = Le.owners.find(d => d.id === e.owner);
      if (!l) c.textContent = ui067("openingWorkspaceFailed");else {
        const d = document.createElement("button");
        d.className = "e-quiet", d.textContent = ui067("openIn", {name: l.name}), d.onclick = () => void Le.switchPersona(l).then(ts), c.append(d);
      }
    } else if (Le.owner && ls) if (e.tab === "private") {
      ls.showPrivate(Le.owner.id, e.conversation, e.question);
      const {
        ozContextReply: c,
        ...l
      } = history.state ?? {};
      c && e.conversation && e.question === void 0 && (history.replaceState(l, ""), ls.replyToContext(Le.owner.id, e.conversation, c));
    } else ls.showSpot(Le.owner.id);
  }
  if (or && or.hash === location.hash) {
    const a = or;
    or = void 0, requestAnimationFrame(() => {
      if (t === Ps) {
        Gt(a.top);
        const c = document.querySelector(".ozpc-thread");
        c && a.threadTop !== void 0 && (c.scrollTop = a.threadTop);
      }
    });
  } else if (r && history.state?.ozChatOrigin === location.hash) {
    const a = history.state.ozChatScroll;
    requestAnimationFrame(() => {
      t === Ps && Gt(a);
    });
  }
  if (r && e.screen === "chats" && e.conversation && Number.isFinite(history.state?.ozTopicThreadTop)) {
    const {
      ozTopicThreadTop: a,
      ...c
    } = history.state;
    history.replaceState(c, "");
    const l = document.querySelector("[data-thread]");
    l && (l.scrollTop = a);
  }
  if(r)Q("gamebar-context").scrollLeft=0;
  of();
  try{if(t===Ps&&!Q("device").inert)globalThis.OZGTM?.client(e,Ih());}catch{}
  r && requestAnimationFrame(() => {
    t === Ps && k0(Le);
  });
}

document.addEventListener("click", t => {
  const e = t.target.closest("[data-go],[data-action]");
  if (!e || !ozRuntime.isAppLocation() || e.closest("#oz-web-root")) return;
  const n = e.dataset.action;
  if (n === "oz-home") {
    location.hash = P0.includes(I0(Ye().screen)) ? "#explore" : "#live";
    return;
  }
  const s = (e.id === "liveMode" ? "#live/now" : e.id === "chatsMode" ? "#chats" : e.id === "peersMode" ? "#peers" : void 0) ?? e.dataset.go ?? (n === "persona" ? "#personas" : n === "explore" ? "#explore" : n === "spots" ? "#spots" : n === "live" ? "#live/now" : "");
  s && (location.hash = s);
});

let vh = !1;

function qo({presentationOnly = false} = {}) {
  const t = wt.status(),
    e = t.find(o => o.id === qh),
    n = ec ? "CONFIGURATION_ERROR" : e?.state ?? "STOPPED";
  !vh && Dn && n === "READY" && (vh = !0, Q("startup-slogan").hidden = !0);
  const s = {
      READY: "networkConnected",
      CONNECTED: "networkConnected",
      RESTORING: "networkRestoring",
      CONNECTING: "networkConnecting",
      RECONNECTING: "networkReconnecting",
      AUTH_FAILED: "networkRefused",
      UPDATE_REQUIRED: "networkUpdateRequired",
      UNAVAILABLE: "networkUnavailable",
      CONFIGURATION_ERROR: "networkConfigurationUnavailable",
      STOPPED: "networkOffline"
    },
    i = e?.id.toUpperCase() ?? ui067("networkName"),
    status = s[n] ? ui067(s[n]) : n.toLowerCase();
  Zo("network", status), Q("live-connection").textContent = `${i}: ${status}`, Ye().screen === "network" && (Q("diagnostics").textContent = JSON.stringify({
    version: Io,
    networkConfigError: ec,
    brokers: t,
    packets: xn.packets,
    trystero: xn.peer,
    geographicBootstrap: geographicBootstrap076.snapshot
  }, null, 2), Q("state").textContent = i + " · " + status);
  if (!presentationOnly) sl.connectivity(e);
}

wt.addEventListener("status", qo);
geographicBootstrap076.addEventListener('change', () => qo({presentationOnly:true}));
window.addEventListener("oz:language", () => qo({presentationOnly: true}));

xn.addEventListener("traffic", () => {
  Ye().screen === "network" && qo();
});

Q("network").addEventListener("toggle", qo);

addEventListener("hashchange", () => {
  ts(), qo();
});

Le.addEventListener("owner", () => {
  if (!Dn) return;
  const t = Ye();
  t.screen === "chats" && t.owner && t.owner !== Le.owner?.id ? location.replace("#chats/private") : t.screen === "single-peer" && t.owner !== Le.owner?.id ? location.replace("#peers/my") : ts();
});

Le.addEventListener("change", () => {
  Dn && Ye().screen === "chats" && ts();
});

let dd = !1;

Q("content").addEventListener("scroll", () => {
  Dn && !dd && (dd = !0, requestAnimationFrame(() => {
    dd = !1, k0(Le);
  }));
}, !0);

addEventListener("pagehide", event => {
  Ee.pause(), sl.route(!1), Ri.closePlayer();
  // BFCache is suspension, not an explicit network shutdown. Keep the owner
  // and its geographic leases; the normal pageshow path validates/reconnects.
  if (!event.persisted) wt.stop();
});

addEventListener("pageshow", () => {
  ol.then(() => {
    Ee.resume(), wt.start(), wt.resume(), ts();
  }).catch(() => {});
});

function Uc() {
  wt.resume();
}

addEventListener("online", Uc);

document.addEventListener("freeze", () => Ee.pause());

document.addEventListener("resume", () => Ee.resume());

document.addEventListener("visibilitychange", () => {
  document.hidden || Uc();
});

ol.then(() => wt.start()).catch(() => {});

qo();

function oz098Labels(){return {en:['EDIT','DONE','SAVING'],he:['עריכה','סיום','שומר'],ru:['ИЗМЕНИТЬ','ГОТОВО','СОХРАНЕНИЕ'],es:['EDITAR','LISTO','GUARDANDO'],pt:['EDITAR','CONCLUÍDO','SALVANDO'],hi:['संपादित करें','पूर्ण','सहेज रहा है'],ja:['編集','完了','保存中'],ko:['편집','완료','저장 중'],zh:['编辑','完成','保存中'],de:['BEARBEITEN','FERTIG','SPEICHERT'],fr:['MODIFIER','TERMINÉ','ENREGISTREMENT'],it:['MODIFICA','FATTO','SALVATAGGIO'],pl:['EDYTUJ','GOTOWE','ZAPISYWANIE'],uk:['РЕДАГУВАТИ','ГОТОВО','ЗБЕРЕЖЕННЯ'],nl:['BEWERKEN','GEREED','OPSLAAN'],el:['ΕΠΕΞΕΡΓΑΣΙΑ','ΤΕΛΟΣ','ΑΠΟΘΗΚΕΥΣΗ'],cs:['UPRAVIT','HOTOVO','UKLÁDÁNÍ'],sv:['REDIGERA','KLART','SPARAR']};}
function oz098Text(key){const labels=oz098Labels();return (labels[Ih().split('-')[0]]??labels.en)[['edit','done','saving'].indexOf(key)];}
let oz101DirectSaving=null,oz101DirectTimer;
function oz101NetworkFeedback(){const owner=Le.owner?.id;if(!owner)return;oz101DirectSaving={owner,hash:location.hash,until:Date.now()+1000};clearTimeout(oz101DirectTimer);window.dispatchEvent(new Event('oz:participation-pending'));oz101DirectTimer=setTimeout(()=>{oz101DirectSaving=null;window.dispatchEvent(new Event('oz:participation-pending'));},1000);}
function oz098Saving(){
 const route=Ye(),owner=Le.owner?.id;if(!owner)return false;
 if(oz101DirectSaving?.owner===owner&&oz101DirectSaving.hash===location.hash&&Date.now()<oz101DirectSaving.until)return true;
 if(['spot-detail','spot-configure'].includes(route.screen)&&route.id)return !!Bn.pendingEdit(route.id,owner);
 if(route.screen==='spot-draft')return !Q('spot-edit-pending')?.hidden;
 if(['topic','enrol'].includes(route.screen)&&Le.selected&&!history.state?.ozSpotEnrolReturn){const grant=Ee.record(owner,Le.selected);return !!grant&&!!topicEdits053.local(grant);}
 return false;
}
function oz094ContextPins(){
 const route=Ye(),owner=Le.owner?.id;if(!owner)return null;
 let rows=[],editable=false,single=false,fence='';
 if(route.screen==='single-peer'&&route.owner===owner){const seen=Ft.memory.forPeer(owner,route.peer).filter(row=>Ft.memory.retained(row)&&xr(row.event,owner));rows=oz094ObservedPins(Ft.memory,seen);}
 else if(['spot-detail','spot-configure'].includes(route.screen)){
  const record=Bn.memory.get(route.id),link=Bn.relation(route.id,owner),descriptor=Bn.descriptor(route.id);
  if(record&&Bn.viewable(record,owner))rows=spotOrigins(record,Bn.info(record).cell,pins.enabled(),undefined,record.definitionKnown?0:Date.now()-Es);
  const pending=Bn.localEdit(route.id,owner)?.publication,ownId=pending?.pinId??link?.pinId,ownWorkspace=pending?.pinWorkspace??link?.pinWorkspace;
  if(link?.author&&ownWorkspace===pins.workspaceId&&pins.get(ownId)&&!rows.some(pin=>pin.id===ownId))rows.push({...pins.get(ownId),active:!!pins.resolve(ownId)});
  editable=!!(link?.author&&link.grant&&link.saved&&!link.deleted&&['participant','observer'].includes(link.state)&&descriptor);
  if(editable){single=true;fence=link.author.token;rows=pins.list().map(pin=>({...pin,active:ownWorkspace===pins.workspaceId&&ownId===pin.id,disabled:!spotPinForReview({cell:descriptor.cell,pinId:pin.id,pinWorkspace:pins.workspaceId},link,descriptor.cell)}));}
 }else if(route.screen==='topic'&&Le.selected){
  const grant=Ee.record(owner,Le.selected);
  if(grant?.intended&&!grant.requiresAuthorization){const snapshot=topicEditorSnapshot(grant),selected=Ee.pinSelection(snapshot,true);editable=Ee.canUpdate(owner,Le.selected);fence=grant.operation;
   rows=editable?[...new Set([...selected,...pins.list().map(pin=>pin.id)])].map(id=>({id,name:pins.get(id)?.name??enrolPinText('missing'),active:selected.includes(id),disabled:!selected.includes(id)&&!pins.resolve(id)})):selected.map(id=>pins.get(id)).filter(Boolean).map(pin=>({...pin,active:!!pins.resolve(pin.id)}));}
 }
 return rows.length||editable?{label:pinViewText(Ih()).pins,rows:rows.map(pin=>({id:pin.id,name:pin.name,active:pin.active!==false,disabled:!!pin.disabled})),editable,single,scope:JSON.stringify([owner,location.hash,pins.workspaceId,fence])}:null;
}
function oz101ToggleContextPin(pinId,scope){
 const model=oz094ContextPins(),route=Ye(),owner=Le.owner;
 if(!owner||!model?.editable||model.scope!==scope)return false;
 const item=model.rows.find(row=>row.id===pinId);if(!item||item.disabled||model.single&&item.active)return false;
 if(route.screen==='topic'&&Le.selected){const topic=Le.selected,grant=oz097TopicCurrent(owner,topic);if(!grant)return false;
  return oz097TopicChange(owner,topic,draft=>{
   const selected=Ee.pinSelection(draft),enabled=pins.enabled().map(pin=>pin.id);
   if(!selected.includes(pinId)&&!pins.resolve(pinId))throw Error(enrolPinText('unavailable'));
   const next=selected.includes(pinId)?selected.filter(id=>id!==pinId):[...selected,pinId];
   draft.pinWorkspace=pins.workspaceId;draft.pinMode=enabled.length>0&&enabled.every(id=>next.includes(id))?'all':'custom';draft.pinIds=draft.pinMode==='all'?enabled:next;
  },grant.operation);
 }
 if(!['spot-detail','spot-configure'].includes(route.screen))return false;
 const id=route.id,link=Bn.relation(id,owner.id),descriptor=Bn.descriptor(id),pending=Bn.localEdit(id,owner.id),source=pending?.publication??descriptor;
 if(!link?.author||!descriptor||!source)return false;
 const publication={persona:owner.id,mode:source.mode,pinId,pinWorkspace:pins.workspaceId,cell:descriptor.cell,title:source.title,description:source.description,topics:structuredClone(source.topics??[]),expression:source.expression};
 if(!spotPinForReview(publication,link,descriptor.cell))return false;
 try{return Bn.edit(id,owner.id,{creator:pending?.creator??link.grant,publication});}catch(error){ct(error.message);return false;}
}
let oz102PinWaitStart=0,oz102PinWaitTimer;
function oz102PinHealth(){
 const enabled=pins.enabled(),state=geographicBootstrap076.snapshot.state,locale=Ih();
 const acquiring=['idle','locating','querying','awaiting-connection','rate-limited'].includes(state);
 if(!enabled.length&&acquiring&&!oz102PinWaitStart){oz102PinWaitStart=Date.now();clearTimeout(oz102PinWaitTimer);oz102PinWaitTimer=setTimeout(()=>window.dispatchEvent(new Event('oz:pin-health')),30000);}
 if(enabled.length||!acquiring){oz102PinWaitStart=0;clearTimeout(oz102PinWaitTimer);}
 const pending=!enabled.length&&acquiring&&Date.now()-oz102PinWaitStart<30000;
 const ready=new Set(Xa.status().filter(row=>row.brokers.some(b=>b.state==='subscribed')).map(row=>row.topic));
 const rows=enabled.map(pin=>{const paths=pins.routes(undefined,[pin.id]);return {id:pin.id,name:pin.name,ready:paths.length>0&&paths.every(path=>ready.has(path))};});
 return {label:pinViewText(locale).pins,add:pinHudCopy102('Add Pin'),acquiring:pinHudCopy102('Acquiring Pin'),waiting:pinViewText(locale).connecting,none:pinViewText(locale).none,ready:ui067('networkConnected'),pending,rows};
}
for(const source of [pins,Xa,geographicBootstrap076])source.addEventListener('change',()=>window.dispatchEvent(new Event('oz:pin-health')));
wt.addEventListener('status',()=>window.dispatchEvent(new Event('oz:pin-health')));
installHud068({route: () => Ye(), owner: () => Le.owner?.id, refresh: () => {Ft.refreshHud();M1.refreshHudPin();}, locale: () => Ih(),saving:oz098Saving,copy:oz098Text,contextPins:oz094ContextPins,toggleContextPin:oz101ToggleContextPin,pinHealth:oz102PinHealth,doneEditing:()=>{const r=Ye();if(r.screen==='spot-configure'&&r.id)location.hash=Ds(r.id);else if(r.screen==='enrol')tf.backEditor(r.screen);else if(r.screen==='spot-draft')M1.back(r.screen);}});

ol.then(ts).catch(t => {
  globalThis.OZGTM?.failure("client","startup");
  Q("workspace-opening").hidden = !0, qt("workspace startup"), history.replaceState(null, "", "#personas"), Q("device").inert = !1, Q("device").dataset.screen = "personas", Q("modebar").hidden = !0;
  for (const e of C0) Q(e).hidden = e !== "personas";
  for (const e of Q("personas").querySelectorAll("section,form")) e.querySelector("#persona-export-all") || (e.inert = !0);
  Q("persona-portability-message").textContent = ui067("startupLocalPartial");
});

if ("serviceWorker" in navigator) {
  let t = !!navigator.serviceWorker.controller;
  const e = () => oz47ReleaseCheck(false);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    t && e(), t = !0;
  });
  let n = 0;
  wt.addEventListener("status", () => {
    Date.now() < n || !wt.status().some(s => ["AUTH_FAILED", "UPDATE_REQUIRED"].includes(s.state)) || (n = Date.now() + 6e4, e(), navigator.serviceWorker.getRegistration().then(s => s?.update()).catch(() => {}));
  });
}

/* OZ resource 077 */

/* OZ resource 103 */
