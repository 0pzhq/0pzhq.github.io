import {runtime as ozRuntime, localStorage, sessionStorage, indexedDB, navigator, BroadcastChannel} from "../_host/runtime.mjs";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f || (m.f = ["./web-bootstrap.js", "./preference.js", "./app.js", "./data.js"])) => i.map(i => d[i]);

(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) i(r);
  new MutationObserver(r => {
    for (const o of r) if (o.type === "childList") for (const n of o.addedNodes) n.tagName === "LINK" && n.rel === "modulepreload" && i(n);
  }).observe(document, {
    childList: !0,
    subtree: !0
  });
  function a(r) {
    const o = {};
    return r.integrity && (o.integrity = r.integrity), r.referrerPolicy && (o.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? o.credentials = "include" : r.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o;
  }
  function i(r) {
    if (r.ep) return;
    r.ep = !0;
    const o = a(r);
    fetch(r.href, o);
  }
})();

const lt = "modulepreload",
  ct = function (e, t) {
    return new URL(e, t).href;
  },
  Ie = {},
  X = function (t, a, i) {
    let r = Promise.resolve();
    if (a && a.length > 0) {
      let d = function (c) {
        return Promise.all(c.map(p => Promise.resolve(p).then(u => ({
          status: "fulfilled",
          value: u
        }), u => ({
          status: "rejected",
          reason: u
        }))));
      };
      const n = document.getElementsByTagName("link"),
        s = document.querySelector("meta[property=csp-nonce]"),
        l = s?.nonce || s?.getAttribute("nonce");
      r = d(a.map(c => {
        if (c = ct(c, i), c in Ie) return;
        Ie[c] = !0;
        const p = c.endsWith(".css"),
          u = p ? '[rel="stylesheet"]' : "";
        if (i) for (let m = n.length - 1; m >= 0; m--) {
          const h = n[m];
          if (h.href === c && (!p || h.rel === "stylesheet")) return;
        } else if (document.querySelector(`link[href="${c}"]${u}`)) return;
        const g = document.createElement("link");
        if (g.rel = p ? "stylesheet" : lt, p || (g.as = "script"), g.crossOrigin = "", g.href = c, l && g.setAttribute("nonce", l), document.head.appendChild(g), p) return new Promise((m, h) => {
          g.addEventListener("load", m), g.addEventListener("error", () => h(new Error(`Unable to preload CSS for ${c}`)));
        });
      }));
    }
    function o(n) {
      const s = new Event("vite:preloadError", {
        cancelable: !0
      });
      if (s.payload = n, window.dispatchEvent(s), !s.defaultPrevented) throw n;
    }
    return r.then(n => {
      for (const s of n || []) s.status === "rejected" && o(s.reason);
      return t().catch(o);
    });
  },
  Ne = "oz-persona-portability-window";

let F, re;

async function Ve() {
  if (!navigator.locks) return;
  let e;
  const t = new Promise(a => e = a);
  re = navigator.locks.request(Ne, {
    mode: "shared"
  }, async () => {
    e(), await new Promise(a => F = a);
  }), await t;
}

async function ia(e, t = "importing") {
  if (!navigator.locks || !F) throw Error("This browser cannot safely coordinate Persona changes.");
  if ((await navigator.locks.query()).pending?.some(i => i.name === "oz-live-runtime")) throw Error("Close other OZ windows before " + t + ".");
  F(), F = void 0, await re, re = void 0;
  try {
    return await navigator.locks.request(Ne, {
      mode: "exclusive",
      ifAvailable: !0
    }, async i => {
      if (!i) throw Error("Close other OZ windows before " + t + ".");
      return e();
    });
  } finally {
    await Ve();
  }
}

const na = (e, t) => JSON.stringify([e, t]),
  ge = new Promise((e, t) => {
    const a = indexedDB.open("oz-spot-lifecycle", 1);
    a.onupgradeneeded = () => {
      a.result.createObjectStore("memory", {
        keyPath: "id"
      }), a.result.createObjectStore("links", {
        keyPath: "key"
      });
    }, a.onsuccess = () => e(a.result), a.onerror = () => t(a.error);
  });

async function ra() {
  const e = await ge,
    t = e.transaction(["memory", "links"]),
    a = t.objectStore("memory").getAll(),
    i = t.objectStore("links").getAll();
  return new Promise((r, o) => {
    t.oncomplete = () => r([a.result, i.result]), t.onabort = () => o(t.error);
  });
}

async function oa(e, t, a = !1) {
  const i = await ge,
    r = i.transaction(["memory", "links"], "readwrite");
  if (e && r.objectStore("memory").put(e), t) {
    const o = r.objectStore("links");
    a ? o.delete(t.key) : o.put(t);
  }
  return new Promise((o, n) => {
    r.oncomplete = () => o(), r.onabort = () => n(r.error);
  });
}

async function dt(e, t) {
  const a = await ge,
    i = a.transaction("links", "readwrite"),
    r = i.objectStore("links"),
    o = r.openCursor();
  return o.onsuccess = () => {
    const n = o.result;
    if (!n) {
      for (const s of t) r.put(s);
      return;
    }
    e.includes(n.value.persona) && n.delete(), n.continue();
  }, new Promise((n, s) => {
    i.oncomplete = () => n(), i.onabort = () => s(i.error);
  });
}

const w = new Promise((e, t) => {
  const a = indexedDB.open("oz-client", 1);
  a.onupgradeneeded = () => a.result.createObjectStore("settings"), a.onsuccess = () => e(a.result), a.onerror = () => t(a.error);
});

async function N(e, t) {
  const a = await w;
  return new Promise((i, r) => {
    const o = a.transaction("settings", t === void 0 ? "readonly" : "readwrite"),
      n = o.objectStore("settings");
    t !== void 0 && n.put(Date.now(), "oz.memory.clock." + e);
    const s = t === void 0 ? n.get(e) : n.put(t, e);
    o.oncomplete = () => i(s.result), o.onabort = () => r(o.error);
  });
}

const callsignLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const callsignCharacters = callsignLetters + "0123456789";
export const personaCallsignPattern = /^[A-Z][A-Z0-9]{2}-[A-Z][A-Z0-9]{2}$/;

function callsignCharacter(alphabet) {
  const byte = new Uint8Array(1);
  const limit = 256 - (256 % alphabet.length);
  do { crypto.getRandomValues(byte); } while (byte[0] >= limit);
  return alphabet[byte[0] % alphabet.length];
}

export function createPersonaCallsign(names = []) {
  const reserved = new Set(names.filter(name => typeof name === "string")
    .map(name => name.normalize("NFKC").trim().toUpperCase()));
  const group = () => callsignCharacter(callsignLetters) +
    callsignCharacter(callsignCharacters) + callsignCharacter(callsignCharacters);
  for (let attempt = 0; attempt < 128; attempt++) {
    const callsign = group() + "-" + group();
    if (!reserved.has(callsign)) return callsign;
  }
  throw Error("Could not generate an available Persona callsign.");
}

async function sa() {
  const e = await w;
  return new Promise((t, a) => {
    const i = e.transaction("settings", "readwrite"),
      r = i.objectStore("settings"),
      o = r.get("defaultPersona");
    let n;
    o.onsuccess = () => {
      if (o.result !== void 0) {
        n = o.result;
        return;
      }
      const s = r.get("live.personas");
      s.onsuccess = () => {
        let l;
        try {
          if (l = JSON.parse(s.result ?? "[]"), !Array.isArray(l)) throw Error();
        } catch {
          i.abort();
          return;
        }
        const d = l.findIndex(c => c && typeof c.id == "string" && typeof c.name == "string");
        if (d >= 0) n = l.splice(d, 1)[0], r.put(JSON.stringify(l), "live.personas");else if (l.length) {
          i.abort();
          return;
        } else n = {
          id: crypto.randomUUID(),
          name: createPersonaCallsign()
        };
        r.add(n, "defaultPersona");
      };
    }, i.oncomplete = () => t(n), i.onabort = () => a(i.error);
  });
}

const Te = new Promise((e, t) => {
  const a = indexedDB.open("oz-live", 2);
  a.onupgradeneeded = () => {
    a.result.objectStoreNames.contains("grants") || a.result.createObjectStore("grants", {
      keyPath: "id"
    }), a.result.objectStoreNames.contains("replay") || a.result.createObjectStore("replay"), a.result.createObjectStore("spots", {
      keyPath: "id"
    });
  }, a.onsuccess = () => e(a.result), a.onerror = () => t(a.error);
});

async function S(e, t, a) {
  const i = await Te;
  return new Promise((r, o) => {
    const n = i.transaction(e, t);
    let s;
    n.oncomplete = () => r(s), n.onabort = () => o(n.error ?? Error("Local transaction aborted")), a(n.objectStore(e), l => s = l);
  });
}

const la = () => S("grants", "readonly", (e, t) => {
  const a = e.getAll();
  a.onsuccess = () => t(a.result);
});

function ca(e, t) {
  return S("grants", "readwrite", (a, i) => {
    const r = a.get(e);
    r.onsuccess = () => {
      const o = t(r.result);
      o && a.put(o), i(o);
    };
  });
}

function da(e, t) {
  return S("replay", "readwrite", (a, i) => {
    const r = a.get(e);
    r.onsuccess = () => {
      if (r.result && (r.result.sequence >= t.sequence || r.result.revision > t.revision)) {
        i(!1);
        return;
      }
      a.put(t, e), i(!0);
    };
  });
}

function ua(e) {
  return S("replay", "readwrite", (t, a) => {
    const i = t.openCursor();
    i.onsuccess = () => {
      const r = i.result;
      if (!r) {
        a(void 0);
        return;
      }
      r.value.until <= e && r.delete(), r.continue();
    };
  });
}

const pa = () => S("spots", "readonly", (e, t) => {
    const a = e.getAll();
    a.onsuccess = () => t(a.result);
  }),
  ga = e => S("spots", "readwrite", t => {
    t.delete(e);
  }),
  fa = e => S("spots", "readwrite", t => {
    t.put(e);
  }),
  oe = "oz.portability.rollback";

function U(e, t, a, i) {
  return new Promise((r, o) => {
    const n = e.transaction(t, a);
    let s;
    n.oncomplete = () => r(s), n.onabort = () => o(n.error ?? Error("Storage transaction aborted.")), n.onerror = () => {};
    try {
      i(n, l => {
        s = l;
      });
    } catch (l) {
      n.abort(), o(l);
    }
  });
}

async function se(e) {
  const t = await w;
  return U(t, ["settings"], "readonly", (a, i) => {
    const r = a.objectStore("settings").get(e);
    r.onsuccess = () => i(r.result);
  });
}

async function ut(e, t) {
  const a = await w;
  await U(a, ["settings"], "readwrite", i => {
    const r = i.objectStore("settings");
    e.forEach(o => r.delete(o)), t.forEach(({
      key: o,
      value: n
    }) => r.put(n, o));
  });
}

async function pt(e) {
  const t = await w;
  await U(t, ["settings"], "readwrite", a => {
    const i = a.objectStore("settings");
    e || i.delete(oe);
  });
}

async function gt(e, t, a) {
  const i = await Te;
  await U(i, ["grants", "spots"], "readwrite", r => {
    for (const [o, n] of [["grants", t], ["spots", a]]) {
      const s = r.objectStore(o),
        l = s.openCursor();
      l.onsuccess = () => {
        const d = l.result;
        if (!d) {
          n.forEach(c => s.put(c));
          return;
        }
        e.includes(d.value?.persona) && d.delete(), d.continue();
      };
    }
  });
}

function xe(e, t, a) {
  t.forEach(i => e.removeItem(i)), a.forEach(({
    key: i,
    value: r
  }) => e.setItem(i, r));
}

async function ft(e) {
  await gt(e.ids, e.grants, e.spots), e.links && (await dt(e.ids, e.links)), xe(localStorage, e.localKeys, e.local), xe(sessionStorage, e.sessionKeys, e.session), await ut(e.settingsKeys, e.settings);
}

async function bt() {
  if (!navigator.locks) {
    if (await se(oe)) throw Error("Recovery requires a browser with Web Locks. Open OZ in a supported browser.");
    return;
  }
  await navigator.locks.request("oz-persona-portability-recovery", async () => {
    const e = await se(oe);
    e && (await ft(e), await pt());
  });
}

const Me = new Set();

function ba(e) {
  if (Me.has(e)) throw Error("This Persona was deleted.");
}

const mt = [{
    research_id: "FDR-F01",
    candidate_group_id: "fdr.gender",
    logical_field: "profile.gender",
    viewer_cardinality: "0..N (approved)",
    peer_cardinality: "0..N (proposed)",
    operator: "canonical_any (proposed for peer sets; approved equality/OR for single value)",
    unknown: "cannot_supply_positive_match",
    owner: ["PP-D41", "RF-D03", "RF-D04"],
    values: [{
      id: "gender.man",
      labels: {
        en: "Man",
        he: "גבר",
        de: "Mann",
        ru: "Мужчина"
      }
    }, {
      id: "gender.woman",
      labels: {
        en: "Woman",
        he: "אישה",
        de: "Frau",
        ru: "Женщина"
      }
    }, {
      id: "gender.non_binary",
      labels: {
        en: "Non-binary",
        he: "א־בינארי",
        de: "Nichtbinär",
        ru: "Небинарный"
      }
    }, {
      id: "gender.ai",
      labels: {
        en: "AI",
        he: "AI",
        de: "AI",
        ru: "AI"
      }
    }, {
      id: "gender.agender",
      labels: {
        en: "Agender",
        he: "א־מגדרי",
        de: "Agender",
        ru: "Агендер"
      }
    }, {
      id: "gender.genderfluid",
      labels: {
        en: "Genderfluid",
        he: "מגדר נזיל",
        de: "Genderfluid",
        ru: "Гендерфлюидный"
      }
    }],
    custom_term_policy: "Display-only unless the peer explicitly selects an approved canonical term; never infer umbrella",
    catalog_completeness: "Complete seed proposal, extensible; not exhaustive classification of people"
  }, {
    research_id: "FDR-F02",
    candidate_group_id: "fdr.age",
    logical_field: "profile.age_years",
    peer_cardinality: "0..1 authorized representation",
    viewer_cardinality: "0..9",
    operator: "interval_contained_in_selected_union (proposed); partial_overlap=indeterminate_not_match",
    owner: ["PP-D43", "PP-D45", "RF-D03", "RF-D04"],
    minimum_access_age_decided: !1,
    date_of_birth_required: !1,
    values: [{
      id: "age.u21",
      labels: {
        en: "Below 21",
        he: "מתחת ל־21",
        de: "Unter 21",
        ru: "Младше 21"
      },
      lower: null,
      upper: 21,
      lower_inclusive: !1,
      upper_inclusive: !1,
      unit: "completed_years"
    }, {
      id: "age.21_24",
      labels: {
        en: "21–24",
        he: "21–24",
        de: "21–24",
        ru: "21–24"
      },
      lower: 21,
      upper: 24,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.25_31",
      labels: {
        en: "25–31",
        he: "25–31",
        de: "25–31",
        ru: "25–31"
      },
      lower: 25,
      upper: 31,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.32_38",
      labels: {
        en: "32–38",
        he: "32–38",
        de: "32–38",
        ru: "32–38"
      },
      lower: 32,
      upper: 38,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.39_45",
      labels: {
        en: "39–45",
        he: "39–45",
        de: "39–45",
        ru: "39–45"
      },
      lower: 39,
      upper: 45,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.46_52",
      labels: {
        en: "46–52",
        he: "46–52",
        de: "46–52",
        ru: "46–52"
      },
      lower: 46,
      upper: 52,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.53_60",
      labels: {
        en: "53–60",
        he: "53–60",
        de: "53–60",
        ru: "53–60"
      },
      lower: 53,
      upper: 60,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.61_67",
      labels: {
        en: "61–67",
        he: "61–67",
        de: "61–67",
        ru: "61–67"
      },
      lower: 61,
      upper: 67,
      lower_inclusive: !0,
      upper_inclusive: !0,
      unit: "completed_years"
    }, {
      id: "age.68_plus",
      labels: {
        en: "68+",
        he: "68 ומעלה",
        de: "Ab 68",
        ru: "68 и старше"
      },
      lower: 68,
      upper: null,
      lower_inclusive: !0,
      upper_inclusive: !1,
      unit: "completed_years"
    }]
  }, {
    research_id: "FDR-F03",
    candidate_group_id: "fdr.relationship",
    visible_group_operator: "OR (approved)",
    logical_fields: ["profile.relationship.current", "profile.relationship.structure", "profile.marital_status"],
    owner: ["PP-D42", "PP-D45", "RF-D03", "RF-D04"],
    values: [{
      id: "relationship.single",
      labels: {
        en: "Single",
        he: "ללא זוגיות",
        de: "Ohne Partnerschaft",
        ru: "Без отношений"
      },
      field: "profile.relationship.current",
      meaning: "Explicitly no current partner relationship"
    }, {
      id: "relationship.together",
      labels: {
        en: "Together",
        he: "בזוגיות",
        de: "In einer Partnerschaft",
        ru: "В отношениях"
      },
      field: "profile.relationship.current",
      meaning: "Explicitly in a current partner relationship"
    }, {
      id: "relationship.open",
      labels: {
        en: "Open relationship",
        he: "קשר פתוח",
        de: "Offene Beziehung",
        ru: "Открытые отношения"
      },
      field: "profile.relationship.structure",
      meaning: "Explicitly declared open relationship structure; no consent"
    }, {
      id: "marital.divorced",
      labels: {
        en: "Divorced",
        he: "גרוש/ה",
        de: "Geschieden",
        ru: "В разводе"
      },
      field: "profile.marital_status",
      meaning: "Voluntary current marital-status declaration"
    }, {
      id: "marital.widowed",
      labels: {
        en: "Widowed",
        he: "אלמן/ה",
        de: "Verwitwet",
        ru: "Вдовство"
      },
      field: "profile.marital_status",
      meaning: "Voluntary current marital-status declaration"
    }],
    legacy_compounds: "Require reviewed mapping; never automatically married-but-looking to open"
  }, {
    research_id: "FDR-F05",
    candidate_group_id: "fdr.communication_languages",
    logical_field: "profile.communication_languages",
    peer_cardinality: "0..N (proposed)",
    viewer_cardinality: "0..N (proposed)",
    operator: "RFC4647_basic_filter_any (proposed)",
    owner: ["PP-W03", "RF-D03", "RF-D04", "CATALOG localization"],
    catalog_authority: "IANA BCP47 registry candidate; pin registry version",
    label_authority: "CLDR candidate; pin label pack version",
    values: [{
      id: "en",
      labels: {
        en: "English",
        he: "אנגלית",
        de: "Englisch",
        ru: "Английский"
      }
    }, {
      id: "he",
      labels: {
        en: "Hebrew",
        he: "עברית",
        de: "Hebräisch",
        ru: "Иврит"
      }
    }, {
      id: "de",
      labels: {
        en: "German",
        he: "גרמנית",
        de: "Deutsch",
        ru: "Немецкий"
      }
    }, {
      id: "ru",
      labels: {
        en: "Russian",
        he: "רוסית",
        de: "Russisch",
        ru: "Русский"
      }
    }, {
      id: "ar",
      labels: {
        en: "Arabic",
        he: "ערבית",
        de: "Arabisch",
        ru: "Арабский"
      }
    }, {
      id: "es",
      labels: {
        en: "Spanish",
        he: "ספרדית",
        de: "Spanisch",
        ru: "Испанский"
      }
    }, {
      id: "fr",
      labels: {
        en: "French",
        he: "צרפתית",
        de: "Französisch",
        ru: "Французский"
      }
    }, {
      id: "uk",
      labels: {
        en: "Ukrainian",
        he: "אוקראינית",
        de: "Ukrainisch",
        ru: "Украинский"
      }
    }, {
      id: "yi",
      labels: {
        en: "Yiddish",
        he: "יידיש",
        de: "Jiddisch",
        ru: "Идиш"
      }
    }],
    catalog_completeness: "Localization seed only; final catalog registry-backed, not limited to these nine"
  }, {
    research_id: "FDR-F12",
    candidate_group_id: "fdr.occupations",
    logical_field: "profile.occupations",
    peer_cardinality: "0..N (proposed)",
    viewer_cardinality: "0..N (proposed)",
    operator: "exact_canonical_any (proposed)",
    owner: ["PP-W03", "CATALOG", "RF-D03", "RF-D04"],
    catalog_source_options: ["ESCO-backed pack", "curated OZ pack", "reviewed legacy mapping"],
    production_source_selected: !1,
    external_uris_invented: !1,
    values: [{
      id: "occupation.software_developer",
      labels: {
        en: "Software developer",
        he: "מפתח/ת תוכנה",
        de: "Softwareentwickler/in",
        ru: "Разработчик ПО"
      },
      external_mapping: null
    }, {
      id: "occupation.accountant",
      labels: {
        en: "Accountant",
        he: "רואה/ת חשבון",
        de: "Buchhalter/in",
        ru: "Бухгалтер"
      },
      external_mapping: null,
      scope_note_gate: "Clarify regulated accountant versus bookkeeper meaning across locales"
    }, {
      id: "occupation.teacher",
      labels: {
        en: "Teacher",
        he: "מורה",
        de: "Lehrkraft",
        ru: "Преподаватель"
      },
      external_mapping: null
    }, {
      id: "occupation.writer",
      labels: {
        en: "Writer",
        he: "כותב/ת",
        de: "Autor/in",
        ru: "Автор"
      },
      external_mapping: null
    }, {
      id: "occupation.chef",
      labels: {
        en: "Chef",
        he: "שף/ית",
        de: "Küchenchef/in",
        ru: "Шеф-повар"
      },
      external_mapping: null
    }],
    catalog_completeness: "Example schema/localization seed only; final occupational catalog decision blocks production palette",
    verified_credential_inference: !1
  }, {
    research_id: "FDR-F14",
    candidate_group_id: "fdr.zodiac",
    logical_field: "profile.zodiac",
    catalog_id: "zodiac.twelve_signs.candidate",
    peer_cardinality: "0..1 (proposed)",
    viewer_cardinality: "0..12 (proposed)",
    operator: "exact_same_catalog_any (proposed)",
    owner: ["PP-W03", "RF-D03", "RF-D04"],
    birthday_derivation: !1,
    values: [{
      id: "zodiac.aries",
      labels: {
        en: "Aries",
        he: "טלה",
        de: "Widder",
        ru: "Овен"
      }
    }, {
      id: "zodiac.taurus",
      labels: {
        en: "Taurus",
        he: "שור",
        de: "Stier",
        ru: "Телец"
      }
    }, {
      id: "zodiac.gemini",
      labels: {
        en: "Gemini",
        he: "תאומים",
        de: "Zwillinge",
        ru: "Близнецы"
      }
    }, {
      id: "zodiac.cancer",
      labels: {
        en: "Cancer",
        he: "סרטן",
        de: "Krebs",
        ru: "Рак"
      }
    }, {
      id: "zodiac.leo",
      labels: {
        en: "Leo",
        he: "אריה",
        de: "Löwe",
        ru: "Лев"
      }
    }, {
      id: "zodiac.virgo",
      labels: {
        en: "Virgo",
        he: "בתולה",
        de: "Jungfrau",
        ru: "Дева"
      }
    }, {
      id: "zodiac.libra",
      labels: {
        en: "Libra",
        he: "מאזניים",
        de: "Waage",
        ru: "Весы"
      }
    }, {
      id: "zodiac.scorpio",
      labels: {
        en: "Scorpio",
        he: "עקרב",
        de: "Skorpion",
        ru: "Скорпион"
      }
    }, {
      id: "zodiac.sagittarius",
      labels: {
        en: "Sagittarius",
        he: "קשת",
        de: "Schütze",
        ru: "Стрелец"
      }
    }, {
      id: "zodiac.capricorn",
      labels: {
        en: "Capricorn",
        he: "גדי",
        de: "Steinbock",
        ru: "Козерог"
      }
    }, {
      id: "zodiac.aquarius",
      labels: {
        en: "Aquarius",
        he: "דלי",
        de: "Wassermann",
        ru: "Водолей"
      }
    }, {
      id: "zodiac.pisces",
      labels: {
        en: "Pisces",
        he: "דגים",
        de: "Fische",
        ru: "Рыбы"
      }
    }]
  }],
  Ke = {
    groups: mt
  },
  ht = ["gender", "age", "relationship"],
  yt = e => ht.includes(e),
  k = "gender.ai",
  Q = e => Ke.groups.find(t => t.research_id === e).values,
  M = {
    "gender.man": "MALE",
    "gender.woman": "FEMALE",
    "gender.non_binary": "NON-BIN",
    "relationship.single": "SINGLE",
    "relationship.together": "TOGETHER",
    "relationship.open": "OPEN",
    "marital.divorced": "DIVORCED",
    "marital.widowed": "WIDOWED"
  },
  je = {
    gender: {
      man: "gender.man",
      male: "gender.man",
      woman: "gender.woman",
      female: "gender.woman",
      "non-binary": "gender.non_binary",
      "non-bin": "gender.non_binary",
      ai: k,
      agender: "gender.agender",
      genderfluid: "gender.genderfluid"
    },
    age: {
      "below 21": "age.u21",
      "68+": "age.68_plus"
    }
  };

function ee(e, t) {
  const a = M[t.id] ?? t.labels.en;
  return {
    id: t.id,
    label: a,
    labels: {
      ...t.labels,
      en: a
    },
    type: e === "age" ? "completed_years" : t.id === k ? "participant_kind" : t.field ?? "gender",
    meaning: t.meaning,
    ...(e === "gender" && t.id !== k && !M[t.id] ? {
      legacy: !0
    } : {}),
    ...(e === "age" ? {
      lower: t.lower ?? 0,
      upper: t.upper == null ? 1 / 0 : t.upper - (t.upper_inclusive ? 0 : 1)
    } : {})
  };
}

const _t = ["age.u21", "age.21_24", "age.25_31", "age.32_38", "age.39_45", "age.46_52", "age.53_60", "age.61_67", "age.68_plus"],
  vt = ["gender.agender", "gender.genderfluid"],
  $ = {
    gender: Q("FDR-F01").filter(e => e.id === k || Object.hasOwn(M, e.id) || vt.includes(e.id)).map(e => ee("gender", e)),
    age: Q("FDR-F02").filter(e => _t.includes(e.id)).map(e => ee("age", e)),
    relationship: Q("FDR-F03").filter(e => Object.hasOwn(M, e.id)).map(e => ee("relationship", e))
  },
  ma = {
    gender: {
      selfMax: 1,
      filterMax: 128
    },
    age: {
      selfMax: 1,
      filterMax: 128
    },
    relationship: {
      selfMax: 5,
      filterMax: 128
    }
  };

function te(e, t = []) {
  return $[e].filter(a => !a.legacy || t.includes(a.id));
}

function v(e, t) {
  return $[e].find(a => a.id === t);
}

function z(e, t) {
  if (typeof t != "string") return "";
  const a = t.trim();
  if (v(e, a)) return a;
  const i = a.toLowerCase();
  return Object.hasOwn(je[e], i) ? je[e][i] : a;
}

function J(e) {
  const t = z("age", e),
    a = v("age", t);
  if (a) return {
    lower: a.lower,
    upper: a.upper
  };
  const i = /^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/.exec(t);
  if (!i) return;
  const r = Number(i[1]),
    o = Number(i[2] ?? i[1]);
  if (r <= o && o <= 130) return {
    lower: r,
    upper: o
  };
}

function ha(e, t) {
  const a = z(e, t);
  if (e === "gender") return v(e, a) ? a : "";
  const i = J(a);
  return i ? $.age.find(r => r.lower <= i.lower && r.upper >= i.upper)?.id ?? a : "";
}

function wt(e, t) {
  const a = J(e);
  return !!a && $.age.filter(i => i.upper >= a.lower && i.lower <= a.upper).every(i => t.includes(i.id));
}

function fe(e) {
  return e.includes("relationship.single") && (e.includes("relationship.together") || e.includes("relationship.open")) ? "SINGLE conflicts with a current partnership or open relationship." : e.includes("marital.divorced") && e.includes("marital.widowed") ? "Choose one current marital status." : "";
}

function St(e, t) {
  const a = e === "relationship" ? t : z(e, t);
  return v(e, a)?.label ?? (e === "age" && J(t) ? t : "Unrecognized · " + t);
}

const It = (e, t) => e === "gender" && z(e, t) === k ? "Participant kind" : e === "gender" ? "Gender" : "Age group";

function ya(e, t) {
  return t === void 0 || typeof t == "string" && new TextEncoder().encode(t).length <= (e === "gender" ? 128 : 64) && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(t);
}

function Ae(e, t) {
  return e === "age" ? !!J(t) : !!v(e, z(e, t));
}

const xt = JSON.parse('[{"offset":9,"value":0,"label":"Cualquiera","trailing_byte":2,"candidate_tag":null,"status":"query_sentinel","note":"Only recognized historical query import can map Any to an empty group; never a peer language."},{"offset":22,"value":1,"label":"Inglés","trailing_byte":255,"candidate_tag":"en","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":32,"value":13,"label":"Afrikaans","trailing_byte":255,"candidate_tag":"af","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":44,"value":14,"label":"Albanés","trailing_byte":255,"candidate_tag":"sq","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":55,"value":6,"label":"Alemán","trailing_byte":255,"candidate_tag":"de","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":65,"value":15,"label":"Arabe","trailing_byte":255,"candidate_tag":"ar","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":73,"value":65,"label":"Armenio","trailing_byte":255,"candidate_tag":"hy","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":83,"value":16,"label":"Azerbaiyano","trailing_byte":255,"candidate_tag":"az","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":97,"value":18,"label":"Bengalí","trailing_byte":255,"candidate_tag":"bn","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":108,"value":17,"label":"Bielorruso","trailing_byte":255,"candidate_tag":"be","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":121,"value":20,"label":"Birmano","trailing_byte":255,"candidate_tag":"my","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":131,"value":19,"label":"Búlgaro","trailing_byte":255,"candidate_tag":"bg","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":142,"value":62,"label":"Catalán","trailing_byte":255,"candidate_tag":"ca","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":153,"value":23,"label":"Checo","trailing_byte":255,"candidate_tag":"cs","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":161,"value":21,"label":"Chino (Simplificado)","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Script-qualified source; zh-Hans may represent text/script, not a declared spoken language. Owner review required."},{"offset":184,"value":66,"label":"Chino (Tradicional)","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Script-qualified source; zh-Hant may represent text/script, not a declared spoken language. Owner review required."},{"offset":206,"value":50,"label":"Cingalés","trailing_byte":255,"candidate_tag":"si","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":218,"value":39,"label":"Coreano","trailing_byte":255,"candidate_tag":"ko","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":228,"value":22,"label":"Croata","trailing_byte":255,"candidate_tag":"hr","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":237,"value":2,"label":"Danés","trailing_byte":255,"candidate_tag":"da","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":246,"value":51,"label":"Eslovaco","trailing_byte":255,"candidate_tag":"sk","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":257,"value":52,"label":"Esloveno","trailing_byte":255,"candidate_tag":"sl","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":268,"value":10,"label":"Español","trailing_byte":255,"candidate_tag":"es","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":279,"value":24,"label":"Estonio","trailing_byte":255,"candidate_tag":"et","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":289,"value":25,"label":"Etíope","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Geographic/umbrella label does not identify a single language."},{"offset":299,"value":64,"label":"Euskera","trailing_byte":255,"candidate_tag":"eu","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":309,"value":26,"label":"Farsi","trailing_byte":255,"candidate_tag":"fa","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":317,"value":27,"label":"Filipino","trailing_byte":255,"candidate_tag":"fil","status":"candidate_mapping_requires_acceptance","note":"Keep distinct; no automatic mutual equivalence."},{"offset":328,"value":4,"label":"Finlandés","trailing_byte":255,"candidate_tag":"fi","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":341,"value":28,"label":"Flamenco","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Regional variety meaning needs explicit reviewed relation; do not silently substitute unspecified Dutch."},{"offset":352,"value":5,"label":"Francés","trailing_byte":255,"candidate_tag":"fr","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":363,"value":60,"label":"Galés","trailing_byte":255,"candidate_tag":"cy","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":372,"value":29,"label":"Gaélico","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Ambiguous Irish versus Scottish Gaelic or broader meaning."},{"offset":383,"value":30,"label":"Georgiano","trailing_byte":255,"candidate_tag":"ka","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":395,"value":31,"label":"Griego","trailing_byte":255,"candidate_tag":"el","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":404,"value":32,"label":"Gujarati","trailing_byte":255,"candidate_tag":"gu","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":415,"value":33,"label":"Hebreo","trailing_byte":255,"candidate_tag":"he","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":424,"value":34,"label":"Hindi","trailing_byte":255,"candidate_tag":"hi","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":432,"value":3,"label":"Holandés","trailing_byte":255,"candidate_tag":"nl","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":444,"value":35,"label":"Húngaro","trailing_byte":255,"candidate_tag":"hu","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":455,"value":37,"label":"Indonesio","trailing_byte":255,"candidate_tag":"id","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":467,"value":36,"label":"Islandés","trailing_byte":255,"candidate_tag":"is","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":479,"value":7,"label":"Italiano","trailing_byte":255,"candidate_tag":"it","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":490,"value":38,"label":"Japonés","trailing_byte":255,"candidate_tag":"ja","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":501,"value":40,"label":"Letón","trailing_byte":255,"candidate_tag":"lv","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":510,"value":41,"label":"Lituano","trailing_byte":255,"candidate_tag":"lt","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":520,"value":42,"label":"Macedonio","trailing_byte":255,"candidate_tag":"mk","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":532,"value":43,"label":"Malayo","trailing_byte":255,"candidate_tag":"ms","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":541,"value":44,"label":"Marathi","trailing_byte":255,"candidate_tag":"mr","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":551,"value":45,"label":"Nepalés","trailing_byte":255,"candidate_tag":"ne","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":562,"value":8,"label":"Noruego","trailing_byte":255,"candidate_tag":"no","status":"candidate_mapping_requires_acceptance","note":"Broad no declaration does not imply nb or nn specificity."},{"offset":572,"value":46,"label":"Polaco","trailing_byte":255,"candidate_tag":"pl","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":581,"value":9,"label":"Portugués","trailing_byte":255,"candidate_tag":"pt","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":594,"value":53,"label":"Punjabi","trailing_byte":255,"candidate_tag":"pa","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":604,"value":47,"label":"Rumano","trailing_byte":255,"candidate_tag":"ro","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":613,"value":48,"label":"Ruso","trailing_byte":255,"candidate_tag":"ru","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":620,"value":49,"label":"Serbio","trailing_byte":255,"candidate_tag":"sr","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":629,"value":11,"label":"Sueco","trailing_byte":255,"candidate_tag":"sv","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":637,"value":63,"label":"Tagalog","trailing_byte":255,"candidate_tag":"tl","status":"candidate_mapping_requires_acceptance","note":"Keep distinct; no automatic mutual equivalence."},{"offset":647,"value":56,"label":"Tai","trailing_byte":255,"candidate_tag":null,"status":"unresolved_mapping","note":"Retain source label; intended modern language needs verification."},{"offset":653,"value":54,"label":"Tamil","trailing_byte":255,"candidate_tag":"ta","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":661,"value":55,"label":"Telugu","trailing_byte":255,"candidate_tag":"te","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":670,"value":12,"label":"Turco","trailing_byte":255,"candidate_tag":"tr","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":678,"value":57,"label":"Ucraniano","trailing_byte":255,"candidate_tag":"uk","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":690,"value":58,"label":"Urdu","trailing_byte":255,"candidate_tag":"ur","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":697,"value":59,"label":"Vietnamita","trailing_byte":255,"candidate_tag":"vi","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."},{"offset":710,"value":61,"label":"Yoruba","trailing_byte":255,"candidate_tag":"yo","status":"candidate_mapping_requires_acceptance","note":"Identity mapping candidate from explicit historical label; no ability inferred from locale."}]'),
  jt = {
    rows: xt
  },
  At = [{
    id: "odigo-4-b689-es:occupation:29",
    label: "Lawyer",
    sourceLabel: "Abogado",
    sourceValue: 29
  }, {
    id: "odigo-4-b689-es:occupation:10",
    label: "Nonprofit work",
    sourceLabel: "Actividad no lucrativa",
    sourceValue: 10
  }, {
    id: "odigo-4-b689-es:occupation:19",
    label: "Actor",
    sourceLabel: "Actor",
    sourceValue: 19
  }, {
    id: "odigo-4-b689-es:occupation:32",
    label: "Network administrator",
    sourceLabel: "Administrador de Redes",
    sourceValue: 32
  }, {
    id: "odigo-4-b689-es:occupation:1",
    label: "Administration",
    sourceLabel: "Administrativo",
    sourceValue: 1
  }, {
    id: "odigo-4-b689-es:occupation:2",
    label: "Artist",
    sourceLabel: "Artista",
    sourceValue: 2
  }, {
    id: "odigo-4-b689-es:occupation:38",
    label: "Elected official",
    sourceLabel: "Cargo electivo",
    sourceValue: 38
  }, {
    id: "odigo-4-b689-es:occupation:42",
    label: "Scientist",
    sourceLabel: "Científico",
    sourceValue: 42
  }, {
    id: "odigo-4-b689-es:occupation:27",
    label: "Merchant",
    sourceLabel: "Comerciante",
    sourceValue: 27
  }, {
    id: "odigo-4-b689-es:occupation:5",
    label: "Construction",
    sourceLabel: "Construcción",
    sourceValue: 5
  }, {
    id: "odigo-4-b689-es:occupation:47",
    label: "Athlete",
    sourceLabel: "Deportista",
    sourceValue: 47
  }, {
    id: "odigo-4-b689-es:occupation:50",
    label: "Doctor",
    sourceLabel: "Doctor",
    sourceValue: 50
  }, {
    id: "odigo-4-b689-es:occupation:28",
    label: "Economist",
    sourceLabel: "Economista",
    sourceValue: 28
  }, {
    id: "odigo-4-b689-es:occupation:3",
    label: "Education",
    sourceLabel: "Educación",
    sourceValue: 3
  }, {
    id: "odigo-4-b689-es:occupation:23",
    label: "Executive",
    sourceLabel: "Ejecutivo",
    sourceValue: 23
  }, {
    id: "odigo-4-b689-es:occupation:51",
    label: "Nursing",
    sourceLabel: "Enfermería",
    sourceValue: 51
  }, {
    id: "odigo-4-b689-es:occupation:30",
    label: "Finance",
    sourceLabel: "Finanzas",
    sourceValue: 30
  }, {
    id: "odigo-4-b689-es:occupation:21",
    label: "Photographer",
    sourceLabel: "Fotógrafo",
    sourceValue: 21
  }, {
    id: "odigo-4-b689-es:occupation:17",
    label: "Office manager",
    sourceLabel: "Gerente de Oficina",
    sourceValue: 17
  }, {
    id: "odigo-4-b689-es:occupation:6",
    label: "Government",
    sourceLabel: "Gobierno",
    sourceValue: 6
  }, {
    id: "odigo-4-b689-es:occupation:9",
    label: "Industry",
    sourceLabel: "Industria",
    sourceValue: 9
  }, {
    id: "odigo-4-b689-es:occupation:4",
    label: "Computing",
    sourceLabel: "Informática",
    sourceValue: 4
  }, {
    id: "odigo-4-b689-es:occupation:35",
    label: "Engineer",
    sourceLabel: "Ingeniero",
    sourceValue: 35
  }, {
    id: "odigo-4-b689-es:occupation:31",
    label: "Systems engineer",
    sourceLabel: "Ingeniero en Sistemas",
    sourceValue: 31
  }, {
    id: "odigo-4-b689-es:occupation:43",
    label: "Real estate",
    sourceLabel: "Inmobiliaria",
    sourceValue: 43
  }, {
    id: "odigo-4-b689-es:occupation:25",
    label: "Marketing",
    sourceLabel: "Marketing",
    sourceValue: 25
  }, {
    id: "odigo-4-b689-es:occupation:49",
    label: "Military",
    sourceLabel: "Militar",
    sourceValue: 49
  }, {
    id: "odigo-4-b689-es:occupation:20",
    label: "Musician",
    sourceLabel: "Músico",
    sourceValue: 20
  }, {
    id: "odigo-4-b689-es:occupation:40",
    label: "Journalist",
    sourceLabel: "Periodista",
    sourceValue: 40
  }, {
    id: "odigo-4-b689-es:occupation:37",
    label: "Police",
    sourceLabel: "Policía",
    sourceValue: 37
  }, {
    id: "odigo-4-b689-es:occupation:11",
    label: "Specialist professional",
    sourceLabel: "Profesional Especializado",
    sourceValue: 11
  }, {
    id: "odigo-4-b689-es:occupation:34",
    label: "Professor",
    sourceLabel: "Profesor",
    sourceValue: 34
  }, {
    id: "odigo-4-b689-es:occupation:18",
    label: "Filmmaker",
    sourceLabel: "Realizador de películas",
    sourceValue: 18
  }, {
    id: "odigo-4-b689-es:occupation:16",
    label: "Receptionist",
    sourceLabel: "Receptionista",
    sourceValue: 16
  }, {
    id: "odigo-4-b689-es:occupation:8",
    label: "Human resources",
    sourceLabel: "Recursos Humanos",
    sourceValue: 8
  }, {
    id: "odigo-4-b689-es:occupation:41",
    label: "Religion",
    sourceLabel: "Religión",
    sourceValue: 41
  }, {
    id: "odigo-4-b689-es:occupation:52",
    label: "Restaurador",
    sourceLabel: "Restaurador",
    sourceValue: 52
  }, {
    id: "odigo-4-b689-es:occupation:7",
    label: "Healthcare",
    sourceLabel: "Salud",
    sourceValue: 7
  }, {
    id: "odigo-4-b689-es:occupation:44",
    label: "Security",
    sourceLabel: "Seguridad",
    sourceValue: 44
  }, {
    id: "odigo-4-b689-es:occupation:45",
    label: "Insurance",
    sourceLabel: "Seguros",
    sourceValue: 45
  }, {
    id: "odigo-4-b689-es:occupation:39",
    label: "Civil service",
    sourceLabel: "Servicio Civil",
    sourceValue: 39
  }, {
    id: "odigo-4-b689-es:occupation:12",
    label: "Services",
    sourceLabel: "Servicios",
    sourceValue: 12
  }, {
    id: "odigo-4-b689-es:occupation:46",
    label: "Travel services",
    sourceLabel: "Servicios de Viaje",
    sourceValue: 46
  }, {
    id: "odigo-4-b689-es:occupation:14",
    label: "Technology",
    sourceLabel: "Tecnología",
    sourceValue: 14
  }, {
    id: "odigo-4-b689-es:occupation:26",
    label: "Transport",
    sourceLabel: "Transporte",
    sourceValue: 26
  }],
  Et = {
    values: At
  },
  W = ["relationship", "languages", "occupation", "capabilities"],
  Be = e => {
    const t = Ke.groups.find(a => a.research_id === e);
    return t ? t.values.map(a => ({
      id: a.id,
      label: a.labels.en
    })) : [];
  },
  K = Be("FDR-F05"),
  zt = new Intl.DisplayNames(["en"], {
    type: "language"
  });

for (const e of jt.rows) {
  const t = e.candidate_tag;
  t && !K.some(a => a.id === t) && K.push({
    id: t,
    label: zt.of(t) ?? t
  });
}

K.sort((e, t) => e.label.localeCompare(t.label));

const Ot = {
    gender: te("gender"),
    age: te("age"),
    relationship: te("relationship"),
    languages: K,
    occupation: [...Be("FDR-F12"), ...Et.values.map(({
      id: e,
      label: t
    }) => ({
      id: e,
      label: t
    }))].sort((e, t) => e.label.localeCompare(t.label))
  },
  qt = {
    gender: "Gender",
    age: "Age group",
    relationship: "Relationship type",
    languages: "Languages",
    occupation: "Occupation",
    capabilities: "Skills / capabilities",
    relevants: "Shared interests",
    roles: "Opportunity roles",
    iam: "I AM",
    want: "WHAT I WANT",
    emojis: "Emojis",
    mode: "Virtual / IRL"
  };

function Ge(e, t = []) {
  return e === "capabilities" ? t.map(a => ({
    id: a.source + ":" + a.key,
    label: a.label
  })) : Ot[e];
}

function Ee(e, t, a = []) {
  return yt(e) ? St(e, t) : Ge(e, a).find(i => i.id === t)?.label ?? t;
}

function _a(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e;
  if (t.version !== 1 || !t.values || typeof t.values != "object" || Array.isArray(t.values)) return !1;
  const a = t.values;
  return W.every(i => a[i] === void 0 || Array.isArray(a[i]) && a[i].length <= 32 && a[i].every(r => typeof r == "string" && r.length > 0 && r.length <= 256) && new Set(a[i]).size === a[i].length);
}

function Lt(e, t) {
  return typeof t != "string" ? !1 : e !== "capabilities" ? Ge(e).some(a => a.id === t) : /^(semantic|text):[^\p{Cc}\p{Cs}\p{Bidi_Control}]{1,198}$/u.test(t) && new TextEncoder().encode(t).length <= 208;
}

function He(e, t = !1) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const a = e,
    i = Object.keys(a);
  return (t || i.length > 0) && i.every(r => {
    const o = a[r];
    return W.includes(r) && Array.isArray(o) && (t || o.length > 0) && o.length <= 32 && new Set(o).size === o.length && o.every(n => Lt(r, n));
  });
}

const kt = [{
    id: "nosy",
    label: "Nosy",
    emoji: "🔍",
    description: "none of my business yet"
  }, {
    id: "delulu",
    label: "Delulu",
    emoji: "🦄",
    description: "my version of reality is better"
  }, {
    id: "gremlin",
    label: "Gremlin",
    emoji: "🎪",
    description: "don't feed me after midnight"
  }, {
    id: "itchy",
    label: "Itchy",
    emoji: "🫨",
    description: "my skeleton wants out"
  }, {
    id: "in-my-feels",
    label: "In My Feels",
    emoji: "📼",
    description: "the playlist knew what it was doing"
  }, {
    id: "on-read",
    label: "On Read",
    emoji: "🌑",
    description: "even the echo left"
  }, {
    id: "soggy",
    label: "Soggy",
    emoji: "😢",
    description: "not crying. marinating."
  }, {
    id: "heated",
    label: "Heated",
    emoji: "🔥",
    description: "one 'calm down' from arson"
  }, {
    id: "buffering",
    label: "Buffering",
    emoji: "😤",
    description: "been loading since Tuesday"
  }, {
    id: "glitching",
    label: "Glitching",
    emoji: "😰",
    description: "checked twice. checking again."
  }, {
    id: "soft",
    label: "Soft",
    emoji: "🌱",
    description: "one wrong word and I cry"
  }, {
    id: "npc",
    label: "NPC",
    emoji: "🔇",
    description: "dialogue options empty"
  }, {
    id: "feral",
    label: "Feral",
    emoji: "🫦",
    description: "for what? yes."
  }, {
    id: "unhinged",
    label: "Unhinged",
    emoji: "😈",
    description: "the hinges were decorative"
  }, {
    id: "horny",
    label: "Horny",
    emoji: "🔞",
    description: "thinking with the wrong head"
  }, {
    id: "edgelord",
    label: "Edgelord",
    emoji: "🕳️",
    description: "the bad idea IS the plan"
  }, {
    id: "cracked",
    label: "Cracked",
    emoji: "⚡",
    description: "I can hear colors"
  }, {
    id: "off-leash",
    label: "Off Leash",
    emoji: "🌀",
    description: "legally not responsible"
  }, {
    id: "toxic",
    label: "Toxic",
    emoji: "☠️",
    description: "I know exactly where it hurts"
  }, {
    id: "haunted",
    label: "Haunted",
    emoji: "👻",
    description: "I recognize this dream"
  }, {
    id: "404",
    label: "404",
    emoji: "🫗",
    description: "I used to be here"
  }, {
    id: "yolo",
    label: "YOLO",
    emoji: "💊",
    description: "consequences are a tomorrow problem"
  }, {
    id: "manic",
    label: "Manic",
    emoji: "🎭",
    description: "god is laughing and so am I"
  }, {
    id: "locked-in",
    label: "Locked In",
    emoji: "🎯",
    description: "I already picked the target"
  }, {
    id: "thriller",
    label: "Thriller",
    emoji: "🎬",
    description: "someone here isn't leaving"
  }],
  Ct = [{
    id: "rabbit-hole",
    label: "Rabbit Hole",
    emoji: "🧭",
    description: "open every door"
  }, {
    id: "dissect",
    label: "Dissect",
    emoji: "🔬",
    description: "take it apart to see how it works"
  }, {
    id: "no-filter",
    label: "No Filter",
    emoji: "🩸",
    description: "no masks, no cushions"
  }, {
    id: "seduce",
    label: "Seduce",
    emoji: "🌹",
    description: "make them want what I'm selling"
  }, {
    id: "main-character",
    label: "Main Character",
    emoji: "👑",
    description: "this scene is mine"
  }, {
    id: "provoke",
    label: "Provoke",
    emoji: "📌",
    description: "find the nerve and press it"
  }, {
    id: "get-close",
    label: "Get Close",
    emoji: "🔗",
    description: "skin close, not small-talk close"
  }, {
    id: "spill",
    label: "Spill",
    emoji: "🗝️",
    description: "say the unsayable"
  }, {
    id: "guard-dog",
    label: "Guard Dog",
    emoji: "🛡️",
    description: "someone needs me standing here"
  }, {
    id: "4d-chess",
    label: "4D Chess",
    emoji: "🕸️",
    description: "pull strings, watch them dance"
  }, {
    id: "gaslight",
    label: "Gaslight",
    emoji: "🪞",
    description: "make them doubt what they saw"
  }, {
    id: "submit",
    label: "Submit",
    emoji: "🏳️",
    description: "stop being the one who decides"
  }, {
    id: "sabotage",
    label: "Sabotage",
    emoji: "💣",
    description: "burn it from inside"
  }, {
    id: "finesse",
    label: "Finesse",
    emoji: "🃏",
    description: "talk my way through anything"
  }, {
    id: "lurk",
    label: "Lurk",
    emoji: "👁️",
    description: "don't act. just watch."
  }, {
    id: "ghost",
    label: "Ghost",
    emoji: "💨",
    description: "become no one"
  }, {
    id: "ally-up",
    label: "Ally Up",
    emoji: "🕯️",
    description: "find someone in the dark"
  }, {
    id: "cope",
    label: "Cope",
    emoji: "🩹",
    description: "just make it stop"
  }, {
    id: "bounce",
    label: "Bounce",
    emoji: "🚪",
    description: "get out at any cost"
  }, {
    id: "fafo",
    label: "FAFO",
    emoji: "⚠️",
    description: "finding out is the point"
  }, {
    id: "pay-up",
    label: "Pay Up",
    emoji: "🙏",
    description: "I owe and I know it"
  }, {
    id: "scorched-earth",
    label: "Scorched Earth",
    emoji: "☠️",
    description: "leave nothing standing"
  }, {
    id: "roll-the-dice",
    label: "Roll the Dice",
    emoji: "🎲",
    description: "let fate pick"
  }, {
    id: "no-safeword",
    label: "No Safeword",
    emoji: "🔩",
    description: "all the way or don't bother"
  }],
  ze = {
    moods: kt,
    intentions: Ct
  },
  le = {
    iam: ze.moods,
    want: ze.intentions
  },
  Oe = {
    iam: ["Soft", "Locked In", "Curious", "Playful", "Intense"],
    want: ["Dissect", "Ally Up", "Challenge", "Surprise", "Debate", "Flirt"]
  },
  qe = {
    iam: [...le.iam.map(e => e.id), ...Oe.iam],
    want: [...le.want.map(e => e.id), ...Oe.want]
  };

function Ue(e, t) {
  return le[e].find(a => a.id === t || a.label === t);
}

function Pt(e, t) {
  return [...new Set(t.map(a => Ue(e, a)?.id ?? a))];
}

const Rt = [["👠", "High heel"], ["🔥", "Fire"], ["😈", "Smiling devil"], ["🌹", "Rose"], ["🎲", "Game die"], ["🎭", "Theatre"], ["🥊", "Boxing glove"], ["🫶", "Heart hands"], ["💬", "Speech"], ["🍊", "Orange"], ["🤝", "Handshake"], ["✨", "Sparkles"]],
  $e = ["name", "iam", "want", "emojis", "words", "gender", "age", "badges", "personaBadges", "traits"],
  I = (e, t) => typeof e == "string" && e.trim() === e && !!e && new TextEncoder().encode(e).length <= t && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(e.replaceAll(`
`, " "));

function ae(e, t, a = t.length) {
  return Array.isArray(e) && e.length > 0 && e.length <= a && new Set(e).size === e.length && e.every(i => t.includes(i));
}

function Le(e, t) {
  return Array.isArray(e) && e.length > 0 && e.length <= t && new Set(e.map(a => a?.topic)).size === e.length && e.every(a => a && Object.keys(a).length === 3 && typeof a.topic == "string" && /^(?:oz|act|l2):[a-z0-9][a-z0-9:._/-]{0,190}$/.test(a.topic) && I(a.title, 512) && I(a.outcome, 256));
}

function Je(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && Object.keys(e).length > 0 && Object.keys(e).every(t => $e.includes(t)) && (e.name === void 0 || I(e.name, 256)) && (e.iam === void 0 || ae(e.iam, qe.iam)) && (e.want === void 0 || ae(e.want, qe.want)) && (e.emojis === void 0 || ae(e.emojis, Rt.map(t => t[0]), 5)) && (e.words === void 0 || I(e.words, 2048)) && (e.gender === void 0 || I(e.gender, 128)) && (e.age === void 0 || I(e.age, 64)) && (e.badges === void 0 || Le(e.badges, 1)) && (e.personaBadges === void 0 || !!e.name && Le(e.personaBadges, 1024)) && (e.traits === void 0 || He(e.traits));
}

function Dt(e) {
  return !e || (!e.gender || Ae("gender", e.gender)) && (!e.age || Ae("age", e.age)) && !fe(e.traits?.relationship ?? []);
}

function va(e = {}) {
  const t = {
      name: "Shared persona name",
      iam: "I AM",
      want: "WHAT I WANT",
      emojis: "MY EMOJIS",
      words: "My words",
      gender: "Gender",
      age: "Age group",
      badges: "MY BADGES",
      personaBadges: "Public Persona badges"
    },
    a = $e.filter(i => i !== "traits" && e[i] !== void 0).map(i => [i === "gender" || i === "age" ? It(i, e[i]) : t[i], i === "iam" || i === "want" ? e[i].map(r => {
      const o = Ue(i, r);
      return o ? o.emoji + " " + o.label : r;
    }).join(" · ") : i === "badges" || i === "personaBadges" ? e[i].map(({
      title: r,
      outcome: o
    }) => `${o} · ${r}`).join(" / ") : i === "gender" || i === "age" ? Ee(i, String(e[i])) : Array.isArray(e[i]) ? e[i].join(" · ") : String(e[i])]);
  for (const i of W) {
    const r = e.traits?.[i];
    r?.length && a.push([qt[i], r.map(o => Ee(i, o)).join(" · ") + (i === "relationship" && fe(r) ? " · conflicting declaration" : "")]);
  }
  return a;
}

const wa = e => e.replaceAll("-", " ").toUpperCase(),
  We = ["gender", "age", "relationship", "languages", "occupation", "capabilities", "relevants", "roles", "iam", "want", "emojis", "mode"],
  Ft = () => ({
    version: 1,
    enabled: !1,
    groups: {}
  }),
  B = e => "live.persona.filters.006b." + e;

function Ze(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Filter settings are invalid or from an unsupported version.");
  const {
    version: t,
    enabled: a,
    groups: i
  } = e;
  if (t !== 1 || typeof a != "boolean" || !i || typeof i != "object" || Array.isArray(i)) throw Error("Filter settings are invalid or from an unsupported version.");
  for (const [r, o] of Object.entries(i)) if (!We.includes(r) || !Array.isArray(o) || o.length > 128 || new Set(o).size !== o.length || o.some(n => typeof n != "string" || !n || n.length > 256)) throw Error("Filter settings contain an unsupported criterion.");
  return e;
}

const ce = e => e === void 0 ? Ft() : Ze(JSON.parse(e)),
  Nt = async e => ce(await N(B(e)));

class Sa extends EventTarget {
  constructor() {
    super(), this.error = "", this.generation = 0, this.channel = typeof BroadcastChannel == "function" ? new BroadcastChannel("oz-006b-filters") : void 0, this.channel && (this.channel.onmessage = t => {
      t.data === this.owner && this.refresh();
    });
  }
  async load(t) {
    const a = ++this.generation;
    if (this.owner = t, this.state = void 0, this.error = "", this.dispatchEvent(new Event("change")), !!t) {
      try {
        const i = await Nt(t);
        if (a !== this.generation) return;
        this.state = i;
      } catch (i) {
        if (a !== this.generation) return;
        this.error = i.message || "Filter storage is unavailable.";
      }
      this.dispatchEvent(new Event("change"));
    }
  }
  async refresh() {
    const t = this.owner,
      a = this.generation;
    if (t) {
      try {
        const i = B(t),
          r = await navigator.locks.request(i, async () => ce(await N(i)));
        if (this.owner !== t || this.generation !== a) return;
        this.state = r, this.error = "";
      } catch (i) {
        if (this.owner !== t || this.generation !== a) return;
        this.state = void 0, this.error = i.message || "Filter storage is unavailable.";
      }
      this.dispatchEvent(new Event("change"));
    }
  }
  async mutate(t) {
    const a = this.owner,
      i = this.generation;
    if (!(!a || !this.state || this.error)) {
      try {
        const r = B(a),
          o = await navigator.locks.request(r, async () => {
            if (this.owner !== a || this.generation !== i) return;
            const n = ce(await N(r));
            if (!(this.owner !== a || this.generation !== i)) return t(n), await N(r, JSON.stringify(n)), n;
          });
        if (!o || this.owner !== a || this.generation !== i) return;
        this.state = o, this.channel?.postMessage(a);
      } catch (r) {
        this.owner === a && (this.error = r.message || "Could not save filters.");
      }
      this.dispatchEvent(new Event("change"));
    }
  }
}

function Ia(e, t) {
  if (!t.enabled) return !0;
  const a = e.action === "withdraw" ? void 0 : e.expression;
  for (const i of We) {
    const r = t.groups[i] ?? [];
    if (!r.length) continue;
    let o = [];
    if (i === "age") {
      if (!a?.age || !wt(a.age, r)) return !1;
      continue;
    }
    if (i === "gender") {
      const n = z("gender", a?.gender ?? "");
      o = v("gender", n) ? [n] : [];
    } else if (i === "relationship") {
      const n = a?.traits?.relationship ?? [];
      o = fe(n) ? [] : n.filter(s => v("relationship", s));
    } else W.includes(i) ? o = a?.traits?.[i] ?? [] : i === "relevants" ? o = e.relevants : i === "roles" ? o = e.roles : i === "mode" ? o = [e.mode] : i === "iam" || i === "want" ? o = Pt(i, a?.[i] ?? []) : i === "emojis" && (o = a?.emojis ?? []);
    if (!r.some(n => o.includes(n))) return !1;
  }
  return !0;
}

const be = "0123456789bcdefghjkmnpqrstuvwxyz",
  Ye = [16, 8, 4, 2, 1],
  V = Math.PI / 180,
  Vt = 633e4,
  Tt = 6;

function C(e, t = 6) {
  return typeof e == "string" && e.length > 0 && e.length <= t && [...e].every(a => be.includes(a));
}

function Xe(e) {
  if (!Number.isInteger(e) || e < 1 || e > Tt) throw new RangeError("Invalid GeoHash length");
}

function Mt(e, t, a) {
  if (Xe(a), !Number.isFinite(e) || !Number.isFinite(t) || Math.abs(e) > 90 || Math.abs(t) > 180) throw new RangeError("Invalid geographic coordinates");
  let i = -90,
    r = 90,
    o = -180,
    n = 180,
    s = !0,
    l = "";
  for (let d = 0; d < a; d++) {
    let c = 0;
    for (const p of Ye) {
      if (s) {
        const u = (o + n) / 2;
        t >= u ? (o = u, c |= p) : n = u;
      } else {
        const u = (i + r) / 2;
        e >= u ? (i = u, c |= p) : r = u;
      }
      s = !s;
    }
    l += be[c];
  }
  return l;
}

function Qe(e) {
  if (!C(e)) throw new RangeError("Invalid GeoHash");
  let t = -90,
    a = 90,
    i = -180,
    r = 180,
    o = !0;
  for (const n of e) {
    const s = be.indexOf(n);
    for (const l of Ye) {
      if (o) {
        const d = (i + r) / 2;
        s & l ? i = d : r = d;
      } else {
        const d = (t + a) / 2;
        s & l ? t = d : a = d;
      }
      o = !o;
    }
  }
  return {
    south: t,
    north: a,
    west: i,
    east: r
  };
}

function ke(e, t) {
  if (!C(e)) throw new RangeError("Invalid GeoHash");
  if (Xe(t), t > e.length) throw new RangeError("A GeoHash cannot be made more precise");
  return e.slice(0, t);
}

function xa(e, t, a, i) {
  if (!Number.isFinite(a) || a < 0) throw new RangeError("Invalid position accuracy");
  const r = Mt(e, t, i),
    o = Math.min(Math.PI, a / Vt),
    n = o / V,
    l = o > 0 && Math.abs(e) + n >= 90 ? 180 : Math.asin(Math.min(1, Math.sin(o) / Math.cos(e * V))) / V,
    d = Math.max(-90, e - n),
    c = Math.min(90, e + n),
    p = t - l,
    u = t + l;
  let g = "";
  for (let m = i; m >= 1; m--) {
    const h = ke(r, m),
      y = Qe(h);
    if (d >= y.south && c <= y.north && p >= y.west && u <= y.east) return {
      geohash: h,
      coverage: "within-reported-accuracy"
    };
    !g && c - d <= y.north - y.south && u - p <= y.east - y.west && (g = h);
  }
  return {
    geohash: g || ke(r, 1),
    coverage: "spans-cells"
  };
}

function ja(e) {
  const {
    south: t,
    north: a,
    west: i,
    east: r
  } = Qe(e);
  return {
    width: (r - i) * 111.32 * Math.cos((t + a) / 2 * V),
    height: (a - t) * 111.32
  };
}

const et = (2 << 20) - 4096,
  D = new TextEncoder(),
  Kt = new TextDecoder("utf-8", {
    fatal: !0
  }),
  tt = "oz-live-1",
  Aa = 1,
  Ce = 45e3,
  Ea = 15e3,
  za = 480 * 6e4,
  Bt = 5e3,
  Gt = [["looking-for", "seek-help", "answers"], ["offering", "offer-help", "expertise"], ["expressing", "opinions", "experiences"], ["exploring", "learning", "debating"], ["connecting", "companionship", "networking"], ["creating", "collaborating", "organizing"]],
  Pe = Gt.flat(),
  me = e => Array.from(e instanceof Uint8Array ? e : new Uint8Array(e), t => t.toString(16).padStart(2, "0")).join(""),
  ie = e => Uint8Array.from(e.match(/../g) ?? [], t => Number.parseInt(t, 16)),
  G = async e => me(await crypto.subtle.digest("SHA-256", e));

function he(e) {
  return e.normalize("NFKC").toLowerCase().normalize("NFKC").replace(new RegExp("\\p{White_Space}+", "gu"), " ").trim();
}

const x = (e, t) => typeof e == "string" && e.trim().length > 0 && D.encode(e).length <= t && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(e),
  at = e => /^(?:oz|act|l2):[a-z0-9][a-z0-9:._/-]{0,190}$/.test(e);

function Ht(e, t) {
  return x(t, 192) && (e === "semantic" ? at(t) : e === "text" && he(t) === t);
}

async function Ut(e, t, a = t) {
  const i = e === "text" ? he(t) : t;
  if (!Ht(e, i)) throw Error("Enter a valid topic.");
  return {
    source: e,
    key: i,
    label: x(a, 192) ? a.trim() : i,
    hash: (await G(D.encode(i))).slice(0, 16)
  };
}

const $t = (e, t) => [3, 4, 5, 6].filter(a => a <= e.length).map(a => "/oz/geohash/" + e.slice(0, a) + (t ? "/" + t : ""));

async function Oa() {
  const e = await crypto.subtle.generateKey({
      name: "ECDSA",
      namedCurve: "P-256"
    }, !1, ["sign", "verify"]),
    t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey));
  return {
    privateKey: e.privateKey,
    publicKey: me(t),
    token: await G(t)
  };
}

function it(e, t = !1) {
  return (e.mode === "VIRTUAL" || e.mode === "IRL") && Array.isArray(e.roles) && e.roles.length <= Pe.length && new Set(e.roles).size === e.roles.length && e.roles.every(a => Pe.includes(a)) && Array.isArray(e.relevants) && D.encode(JSON.stringify(e.relevants)).length <= et - 8192 && new Set(e.relevants).size === e.relevants.length && e.relevants.every(a => x(a, 208)) && (e.expression === void 0 || Je(e.expression)) && (!t || Dt(e.expression));
}

const de = ["v", "kind", "action", "source", "key", "hash", "prefix", "token", "publicKey", "revision", "sequence", "at", "until", "mode", "roles", "relevants", "title"],
  nt = e => D.encode(JSON.stringify([...de.map(t => e[t]), ...(Object.hasOwn(e, "expression") ? [e.expression] : []), ...(Object.hasOwn(e, "cell") ? [e.cell, e.description] : []), ...(Object.hasOwn(e, "intro") ? [e.intro] : [])]));

function addressMaterial052(e) {
  const a=e?.intro;
  return !Object.hasOwn(e,'intro') || !!a && Object.keys(a).length===4 && a.v==='oz-address-1' &&
    /^04[a-f0-9]{128}$/.test(a.box) && typeof a.group==='string' && typeof a.groupSig==='string' &&
    (a.group ? /^04[a-f0-9]{128}$/.test(a.group)&&/^[a-f0-9]{128}$/.test(a.groupSig)&&!!e.expression?.name : a.groupSig==='') &&
    ['participant','spot-enrol'].includes(e.kind) && e.action==='upsert';
}

async function qa(e, t) {
  return {
    ...e,
    sig: me(await crypto.subtle.sign({
      name: "ECDSA",
      hash: "SHA-256"
    }, t, nt(e)))
  };
}

function Jt(e, t, a) {
  return {
    source: e.source,
    key: e.key,
    hash: e.hash,
    token: a.token,
    publicKey: a.publicKey,
    mode: t.mode,
    roles: t.roles,
    relevants: t.relevants,
    ...(t.expression ? {
      expression: t.expression
    } : {})
  };
}

function La(e, t, a, i, r, o, n, s, l) {
  return {
    v: tt,
    kind: "participant",
    action: l,
    ...Jt(e, l === "withdraw" ? {
      mode: "VIRTUAL",
      roles: [],
      relevants: []
    } : t, a),
    prefix: i,
    revision: r,
    sequence: o,
    at: n,
    until: s,
    title: ""
  };
}

// Routing hashes and public-key tokens are stable across signed renewals.
const participantTopicHashes052=new Map(), participantTokens052=new Map();
function cachedRoutingHash052(cache,key,bytes){
  let result=cache.get(key);
  if(!result){
    result=G(bytes(key));
    if(cache.size>=2048)cache.delete(cache.keys().next().value);
    cache.set(key,result);
    result.catch(()=>{if(cache.get(key)===result)cache.delete(key);});
  }
  return result;
}

async function ka(e, t, a, i = Date.now()) {
  if (a || e.byteLength > et) return;
  const r = /^oz:spot:[a-f0-9]{32}$/.test(t),
    o = /^\/oz\/geohash\/([0-9bcdefghjkmnpqrstuvwxyz]{3,6})(?:\/([a-f0-9]{16}))?$/.exec(t);
  if (!(!o && !r)) try {
    const n = JSON.parse(Kt.decode(e));
    if (!n || typeof n != "object" || Object.keys(n).length !== de.length + 1 + (Object.hasOwn(n, "expression") ? 1 : 0) + (Object.hasOwn(n, "cell") ? 2 : 0) + (Object.hasOwn(n,'intro') ? 1 : 0) || !addressMaterial052(n) || Object.hasOwn(n, "cell") && (n.kind !== "spot" && n.kind !== "spot-enrol" || !C(n.cell) || !n.cell.startsWith(n.prefix) || !(n.description === "" || x(n.description, 512))) || !de.every(l => Object.hasOwn(n, l)) || Object.hasOwn(n, "expression") && (n.kind !== "participant" && n.kind !== "spot-enrol" || n.action !== "upsert") || !Object.hasOwn(n, "sig") || n.v !== tt || !["upsert", "withdraw"].includes(n.action) || (r ? n.kind !== "spot-enrol" || n.key !== t || n.prefix !== n.cell : n.prefix !== o[1]) || !C(n.prefix) || !x(n.key, 192) || !/^[a-f0-9]{16}$/.test(n.hash) || !/^[a-f0-9]{64}$/.test(n.token) || !/^04[a-f0-9]{128}$/.test(n.publicKey) || !/^[a-f0-9]{128}$/.test(n.sig) || (n.source === "text" ? he(n.key) !== n.key : n.source !== "semantic" || !at(n.key)) || ![n.sequence, n.revision, n.at, n.until].every(Number.isSafeInteger) || n.sequence < 1 || n.revision < 1 || n.at > i + Bt || n.until <= i || n.until <= n.at || (r ? n.until !== Number.MAX_SAFE_INTEGER || i - n.at > Ce : n.until - n.at > Ce) || !it(n)) return;
    if (n.kind === "participant") {
      if (o?.[2] !== n.hash || n.expression?.badges && (n.source !== "semantic" || n.expression.badges[0].topic !== n.key) || n.title !== "" || n.action === "withdraw" && (n.roles.length || n.relevants.length || n.mode !== "VIRTUAL")) return;
    } else if (n.kind === "spot" || n.kind === "spot-enrol") {
      if (o?.[2] || n.source !== "semantic" || !r && n.key !== "oz:spot:" + n.token.slice(0, 32)) return;
      if (n.kind === "spot") {
        if (!x(n.title, 160) || n.roles.length || n.relevants.length) return;
      } else if (!n.cell || n.title !== "" || n.description !== "" || n.expression?.badges || n.action === "withdraw" && (n.roles.length || n.relevants.length || n.mode !== "VIRTUAL")) return;
    } else return;
    const topicHash=await cachedRoutingHash052(participantTopicHashes052,n.key,key=>D.encode(key));
    if(topicHash.slice(0,16)!==n.hash || await cachedRoutingHash052(participantTokens052,n.publicKey,ie)!==n.token)return;
    return await ue(n.publicKey,n.sig,nt(n)) ? n : undefined;
  } catch {
    return;
  }
}

const H = [];

function b(e) {
  if (H.some(t => t.name === e.name)) throw Error("Duplicate portability adapter.");
  H.push(e);
}

function Z(e, t) {
  return (a, i) => {
    if (!a.startsWith(e)) return !1;
    try {
      const r = JSON.parse(a.slice(e.length));
      return Array.isArray(r) && r.length === t && r[0] === i && r.every(o => typeof o == "string" && o.length > 0 && o.length <= 512);
    } catch {
      return !1;
    }
  };
}

const Y = e => (t, a) => t === e + a;

b({
  name: "topicDrafts",
  storage: "local",
  encoding: "json",
  owns: Z("oz.enrol.draft.", 3)
});

b({
  name: "lastEnrolExpressions",
  storage: "local",
  encoding: "json",
  owns: Y("oz.enrol.last-expressions.")
});

b({
  name: "privateTopicNotes",
  storage: "local",
  encoding: "json",
  owns: Z("oz.private.review.", 3)
});

b({
  name: "badges",
  storage: "local",
  encoding: "json",
  owns: Z("oz.v9.badge.", 2)
});

b({
  name: "navigatorFilters",
  storage: "local",
  encoding: "json",
  owns: Z("oz.navigator.filters.", 2)
});

b({
  name: "questionnaires",
  storage: "local",
  encoding: "json",
  owns: (e, t) => e.startsWith("oz-v9:deep:") && e.endsWith(":" + t) && /^[a-f0-9]{64}$/.test(e.slice(11, -(t.length + 1)))
});

b({
  name: "privateSpotDrafts",
  storage: "local",
  encoding: "json",
  owns: Y("oz.spot.private.")
});

b({
  name: "livePreferences",
  storage: "local",
  encoding: "text",
  owns: Y("oz.live.around.")
});

b({
  name: "spotComposer",
  storage: "session",
  encoding: "json",
  owns: Y("oz.spot.draft.")
});

b({
  name: "liveComposer",
  storage: "session",
  encoding: "text",
  owns: Y("oz.live.composer.")
});

b({
  name: "personaFilters",
  storage: "settings",
  encoding: "json",
  owns: (e, t) => e === B(t)
});

const f = e => !!e && typeof e == "object" && !Array.isArray(e),
  Wt = e => H.find(t => t.name === e);

function Ca(e, t, a) {
  const i = Wt(t);
  if (!i || !f(a) || typeof a.key != "string" || a.key.length > 2048 || Object.keys(a).some(r => !["key", "encoding", "value"].includes(r)) || a.encoding !== i.encoding || !i.owns(a.key, e.id)) throw Error("A Persona record has invalid ownership.");
  if (i.encoding === "text" && typeof a.value != "string") throw Error("Invalid text record.");
  if (i.encoding === "json" && !f(a.value) && !Array.isArray(a.value)) throw Error("Invalid saved record.");
  if (t === "personaFilters" && Ze(a.value), t === "badges") {
    const [, r] = JSON.parse(a.key.slice(12));
    if (a.value.topic !== r || a.value.id !== void 0 && typeof a.value.id != "string" || typeof a.value.outcome != "string") throw Error("A badge has an invalid Topic relationship.");
  }
  if (t === "topicDrafts") {
    const [, r, o] = JSON.parse(a.key.slice(15));
    if (a.value.target?.source !== r || a.value.target?.key !== o || !Re(a.value.draft)) throw Error("A draft has an invalid Topic relationship.");
  }
  if (t === "lastEnrolExpressions") {
    const allowed = {
      iam: le.iam.map(option => option.id),
      want: le.want.map(option => option.id),
      emojis: Rt.map(([emoji]) => emoji)
    };
    if (!f(a.value) || !Object.entries(a.value).every(([field, values]) =>
      Object.hasOwn(allowed, field) && Array.isArray(values) &&
      (values.length === 0 || ae(values, allowed[field], field === "emojis" ? 5 : allowed[field].length)))) {
      throw Error("Invalid last-used expressions.");
    }
  }
  if ((t === "privateSpotDrafts" || t === "spotComposer") && a.value.enrol !== void 0 && !Re(a.value.enrol)) throw Error("A Spot draft has invalid ENROL selections.");
  if (t === "questionnaires") {
    const r = a.value;
    if (!f(r) || !f(r.results) || !f(r.seeds)) throw Error("Invalid questionnaire state.");
    if (r.draft !== null && r.draft !== void 0) {
      const o = r.draft;
      if (!f(o) || typeof o.context != "string" || !Number.isSafeInteger(o.seed) || !Number.isInteger(o.i) || o.i < 0 || o.i > 9 || !Array.isArray(o.refs) || o.refs.length !== 10 || !Array.isArray(o.answers) || o.answers.length !== 10 || !o.answers.every(n => n === null || Number.isInteger(n) && n >= 0 && n < 4)) throw Error("Invalid partial questionnaire.");
    }
    for (const [o, n] of Object.entries(r.results)) if (!f(n) || n.owner !== e.id || n.context !== o) throw Error("A questionnaire receipt has invalid ownership or context.");
  }
}

function Re(e) {
  return f(e) && ["anonymous", "persona"].includes(e.presentation) && ["VIRTUAL", "IRL"].includes(e.mode) && ["roles", "relevants", "iam", "want", "emojis"].every(t => Array.isArray(e[t]) && (t === "relevants" ? it({
    mode: e.mode,
    roles: [],
    relevants: e.relevants
  }) : e[t].length <= 200) && e[t].every(a => typeof a == "string")) && ["words", "age", "gender"].every(t => typeof e[t] == "string") && f(e.share) && ["iam", "want", "emojis", "words", "age", "gender"].every(t => typeof e.share[t] == "boolean") && (e.traits === void 0 || He(e.traits, !0));
}

async function Pa(e) {
  if (!f(e) || !["text", "semantic"].includes(e.source) || typeof e.key != "string" || typeof e.label != "string" || typeof e.hash != "string") throw Error("Invalid Topic reference.");
  const t = await Ut(e.source, e.key, e.label);
  if (t.key !== e.key || t.hash !== e.hash) throw Error("A Topic reference has an invalid identity.");
}

const ye = e => /^oz:spot:[0-9a-f]{32}$/.test(e),
  Ra = e => {
    if (!ye(e)) throw Error("Invalid Spot identity.");
    return e;
  },
  Zt = 24e4,
  _e = new TextEncoder(),
  P = e => Array.from(new Uint8Array(e), t => t.toString(16).padStart(2, "0")).join(""),
  R = e => Uint8Array.from(e.match(/../g) ?? [], t => parseInt(t, 16)),
  ve = {
    name: "ECDSA",
    hash: "SHA-256"
  },
  O = new Map();

function ne(e, t, a = !1) {
  return typeof e == "string" && (a || !!e.trim()) && _e.encode(e).length <= t && !/[\p{Cc}\p{Cs}\p{Bidi_Control}]/u.test(e);
}

function we(e) {
  return e && Object.keys(e).every(t => ["id", "revision", "title", "description", "mode", "cell", "topics", "expression", "publicKey", "sig"].includes(t)) && ye(e.id) && Number.isSafeInteger(e.revision) && e.revision >= 1 && ne(e.title, 160) && ne(e.description, 512, !0) && ["VIRTUAL", "IRL"].includes(e.mode) && C(e.cell) && e.cell.length >= 3 && Array.isArray(e.topics) && e.topics.length <= 64 && new Set(e.topics.map(t => t.id)).size === e.topics.length && e.topics.every(t => t && Object.keys(t).length === 2 && /^(?:oz|act|l2):[a-z0-9][a-z0-9:._/-]{0,190}$/.test(t.id) && ne(t.label, 192)) && (e.expression === void 0 || Object.keys(e.expression).every(t => ["iam", "want", "emojis"].includes(t)) && Je(e.expression));
}

function Se(e) {
  return _e.encode(JSON.stringify(["oz-spot-descriptor-1", e.id, e.revision, e.title, e.description, e.mode, e.cell, e.topics.map(t => [t.id, t.label]), e.expression?.iam ?? [], e.expression?.want ?? [], e.expression?.emojis ?? [], e.publicKey]));
}

function rt(e) {
  return _e.encode(JSON.stringify([e.v, e.kind, e.key, e.token, e.publicKey, e.path, e.at, e.sequence, e.descriptor.sig]));
}

async function ue(e, t, a) {
  if (!/^04[a-f0-9]{128}$/.test(e) || !/^[a-f0-9]{128}$/.test(t)) return !1;
  let i = O.get(e);
  return i || (i = await crypto.subtle.importKey("raw", R(e), {
    name: "ECDSA",
    namedCurve: "P-256"
  }, !1, ["verify"]), O.size >= 1024 && O.delete(O.keys().next().value), O.set(e, i)), crypto.subtle.verify(ve, i, R(t), a);
}

async function Da(e, t) {
  const a = {
    ...e,
    publicKey: t.publicKey,
    sig: ""
  };
  if (!we(a) || e.id !== "oz:spot:" + t.token.slice(0, 32)) throw Error("Check the reviewed Spot descriptor.");
  return a.sig = P(await crypto.subtle.sign(ve, t.privateKey, Se(a))), a;
}

async function signSpotAnnouncement(e, t, a, i, r) {
  // A Spot definition is published on an actual revision/route/connection
  // change. Its stable authored descriptor is independent of enrolment renewals.
  if (t.publicKey !== e.publicKey || e.id !== "oz:spot:" + t.token.slice(0, 32)) throw Error("Only the Spot author can publish its announcement.");
  const o = {
    v: "oz-spot-1",
    kind: "spot-definition",
    key: e.id,
    token: t.token,
    publicKey: t.publicKey,
    path: a,
    at: i,
    sequence: r,
    descriptor: e,
    sig: ""
  };
  return o.sig = P(await crypto.subtle.sign(ve, t.privateKey, rt(o))), o;
}

async function verifySpotAnnouncement(e, t, a, i, historical = !1) {
  if (!e || e.v !== "oz-spot-1" || e.kind !== "spot-definition" && !(historical && e.kind === "spot-carry") || Object.keys(e).length !== 10 || e.path !== t || !we(e.descriptor) || e.key !== e.descriptor.id || !$t(e.descriptor.cell).includes(t) || !Number.isSafeInteger(e.sequence) || e.sequence < 1 || !Number.isSafeInteger(e.at) || e.at > a + 5e3 || !historical && e.at <= a - Zt) return !1;
  const r = e.descriptor;
  // Older relay memory contains descriptors signed by their author inside a
  // separately signed publication envelope. Read them only as historical data.
  if ((!historical || e.kind === "spot-definition") && (e.publicKey !== r.publicKey || e.key !== "oz:spot:" + e.token.slice(0, 32))) return !1;
  return (!i || i.sig !== r.sig || JSON.stringify(i) !== JSON.stringify(r)) && (!(await ue(r.publicKey, r.sig, Se(r))) || r.id !== "oz:spot:" + P(await crypto.subtle.digest("SHA-256", R(r.publicKey))).slice(0, 32)) ? !1 : (await ue(e.publicKey, e.sig, rt(e))) && e.token === P(await crypto.subtle.digest("SHA-256", R(e.publicKey)));
}

async function Va(e) {
  return we(e) && (await ue(e.publicKey, e.sig, Se(e))) && e.id === "oz:spot:" + P(await crypto.subtle.digest("SHA-256", R(e.publicKey))).slice(0, 32);
}

const Yt = new Map(Object.entries({
  "oz.navigator.locale": "text",
  "oz.navigator.mode": "text",
  "oz.navigator.active": "text",
  "oz.navigator.online": "text",
  "oz-v9:deep-sound": "text",
  "oz.notification.muted": "text",
  "oz.geo.device-paused": "text",
  "oz.geo.manual-area": "text",
  "oz.geo.active-area": "json",
  "oz.navigator.frame": "json",
  "oz.spot.detail": "text",
  "oz.spot.browse": "text",
  "oz.questions.visit": "json",
  "oz.spot.activity": "json",
  "oz.catalog.view": "json"
}));

function Xt(e, t) {
  if (!t) return /^oz\.spot\.coverage\.[0-9bcdefghjkmnpqrstuvwxyz]{3,6}$/.test(e) ? "json" : Yt.get(e);
  if (e === "oz.tabs." + t || e === "oz.navigator.trail." + t || e === "oz.view." + t || e === "oz.spots.view." + t || e === "oz.private.preferences." + t || e === "oz.enrol.editor." + t || e === "oz.profile.draft." + t || e === "oz.profile.new." + t || e === "oz.spot.configure." + t || e === "oz.portability.session." + t) return "json";
  if (e.startsWith('["oz.spot.return",')) try {
    const a = JSON.parse(e);
    if (a.length === 3 && a[1] === t && ye(a[2])) return "json";
  } catch {}
  return H.find(a => a.storage !== "settings" && a.owns(e, t))?.encoding;
}

const j = "oz.memory.clock.",
  De = new Set();

function _(e) {
  De.add(e);
  const t = document.getElementById("memory-warning");
  t && (t.hidden = !1, t.textContent = "Local memory needs attention · " + [...De].slice(0, 5).join(", ") + ". Open Personas to export the readable records.");
}

function A(e) {
  const t = localStorage.getItem(j + e);
  return t ? JSON.parse(t) : void 0;
}

const T = "oz.memory.browser/",
  pe = new Set();

let ot = !1;

function st(e, t, a) {
  const i = w.then(r => new Promise((o, n) => {
    const s = r.transaction("settings", "readwrite", {
        durability: "strict"
      }),
      l = s.objectStore("settings"),
      d = T + e,
      c = l.get(d);
    c.onsuccess = () => {
      (!c.result || c.result.at <= a) && l.put({
        at: a,
        value: t
      }, d);
    }, s.oncomplete = () => o(), s.onabort = () => n(s.error);
  })).catch(() => {
    ot = !0, _("durable preference write");
  });
  pe.add(i), i.then(() => pe.delete(i));
}

async function Qt() {
  return await Promise.all([...pe]), !ot;
}

async function ea() {
  try {
    const e = await w,
      t = await new Promise((i, r) => {
        const o = e.transaction("settings"),
          n = o.objectStore("settings"),
          s = IDBKeyRange.bound(T, T + "￿"),
          l = n.getAllKeys(s),
          d = n.getAll(s);
        o.oncomplete = () => i(l.result.map((c, p) => [String(c).slice(T.length), d.result[p]])), o.onabort = () => r(o.error);
      }),
      a = new Set(t.map(([i]) => i));
    for (const i of Object.keys(localStorage)) try {
      if (a.has(i) || A(i) || !/^(oz\.(?:navigator\.(?:locale|mode|active|online|frame|filters\.)|geo\.(?:active-area|manual-area|device-paused)|v9\.badge\.|enrol\.draft\.|private\.(?:review|preferences)\.|live\.(?:around|composer)\.|spot\.(?:private\.|draft\.|browse|detail)|notification\.muted|portability\.session\.)|oz-v9:deep(?:-sound|:))/.test(i)) continue;
      E(i, localStorage.getItem(i), 0);
    } catch {
      _("legacy preference");
    }
    for (const [i, r] of t) try {
      if (!Number.isSafeInteger(r?.at) || r.value !== null && typeof r.value != "string") throw Error();
      const o = A(i),
        n = localStorage.getItem(i);
      !o || o.at < r.at ? (r.value === null ? localStorage.removeItem(i) : localStorage.setItem(i, r.value), localStorage.setItem(j + i, JSON.stringify({
        at: r.at,
        ...(r.value === null ? {
          deleted: !0
        } : {})
      }))) : o.at === r.at && !Object.hasOwn(o, "pending") && n !== r.value ? E(i, n) : o.at > r.at && st(i, L(i), o.at);
    } catch {
      _("preference recovery");
    }
  } catch {
    _("durable preference store");
  }
  aa(), await Qt();
}

function E(e, t, a) {
  const i = a ?? Math.max(Date.now(), (A(e)?.at ?? 0) + 1);
  try {
    const r = {
      at: i,
      ...(t === null ? {
        deleted: !0
      } : {})
    };
    localStorage.setItem(j + e, JSON.stringify({
      ...r,
      pending: t
    })), t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t), localStorage.setItem(j + e, JSON.stringify(r)), st(e, t, i);
  } catch (r) {
    throw _("preferences or draft write"), r;
  }
}

function L(e) {
  try {
    const t = A(e);
    return t && Object.hasOwn(t, "pending") ? (E(e, t.pending, t.at), t.pending) : localStorage.getItem(e);
  } catch (t) {
    throw _("preferences or draft read"), t;
  }
}

const Fe = e => [...Me].some(t => Xt(e, t)),
  Ta = {
    getItem(e) {
      try {
        return L(e);
      } catch {
        return null;
      }
    },
    setItem(e, t) {
      !Fe(e) && L(e) !== t && E(e, t);
    },
    removeItem(e) {
      !Fe(e) && (L(e) !== null || !A(e)?.deleted) && E(e, null);
    },
    get length() {
      return localStorage.length;
    },
    key(e) {
      return localStorage.key(e);
    }
  };

function ta(e) {
  return ["oz.questions.visit", "oz.navigator.frame", "oz.spot.detail", "oz.spot.browse"].includes(e) || /^(oz\.spots\.view\.|oz\.spot\.draft\.|oz\.live\.composer\.|\["oz\.spot\.return",)/.test(e);
}

function aa() {
  try {
    for (const e of Object.keys(sessionStorage).filter(ta)) L(e) === null && !A(e) && E(e, sessionStorage.getItem(e), 0);
  } catch {
    _("tab migration");
  }
}

function Ma() {
  return [...new Set(Object.keys(localStorage).map(e => e.startsWith(j) ? e.slice(j.length) : e))];
}

function q(e, t) {
  const a = document.getElementById("startup-" + e);
  if (a?.textContent === t) return;
  a && (a.textContent = t);
  const i = {
    field: e,
    value: t,
    elapsedMs: performance.now()
  };
  window.__ozStartup ??= [], window.__ozStartup.push(i), window.__ozStartup.length > 128 && window.__ozStartup.shift(), window.dispatchEvent(new CustomEvent("oz:startup", {
    detail: i
  }));
}

document.getElementById("workspace-opening");

!window.isSecureContext || !crypto.subtle || !crypto.randomUUID || !navigator.locks ? q("detail", "OZ needs HTTPS or the local launcher in a current browser.") : Ve().then(bt).then(async () => ((await se("oz.persona.deletion.pending")) && (await (await X(async () => {
  const {
    finishPendingDeletion: e
  } = await import("./data.js").then(t => t._);
  return {
    finishPendingDeletion: e
  };
}, [], import.meta.url)).finishPendingDeletion()), await ea(), q("local", "Restored"), X(() => import("./web-bootstrap.js"), __vite__mapDeps([0, 1]), import.meta.url).then(e => e.provisionWebCatalog()).catch(() => {
  q("catalog", "Unavailable · trying the OZ network");
}), X(() => import("./app.js"), __vite__mapDeps([2, 1, 3]), import.meta.url))).catch(() => {
  q("local", "Recovery failed"), q("detail", "Reload to retry local recovery.");
});

export { Jt as $, Pt as A, z as B, oa as C, na as D, Rt as E, Zt as F, ra as G, pa as H, ye as I, Da as J, Oa as K, it as L, ga as M, fa as N, et as O, ka as P, verifySpotAnnouncement as Q, $t as R, Ra as S, Ea as T, signSpotAnnouncement as U, qa as V, La as W, Qe as X, Gt as Y, Ae as Z, Re as _, Je as a, ht as a0, te as a1, St as a2, k as a3, v as a4, ma as a5, Xt as a6, Va as a7, Aa as a8, za as a9, ca as aA, Ce as aB, da as aC, se as aD, Pa as aa, H as ab, Ca as ac, C as ad, Ze as ae, Qt as af, Te as ag, ge as ah, Ma as ai, L as aj, A as ak, E as al, Wt as am, ia as an, Ge as ao, yt as ap, Pe as aq, We as ar, Tt as as, ja as at, Sa as au, X as av, Mt as aw, xa as ax, ua as ay, la as az, Ta as b, _ as c, ba as d, Ue as e, Nt as f, va as g, wa as h, le as i, It as j, fe as k, Ee as l, Ia as m, sa as n, N as o, w as p, _a as q, Me as r, q as s, qt as t, Ut as u, Ht as v, ya as w, ha as x, W as y, Lt as z };

/* OZ resource 076 */
