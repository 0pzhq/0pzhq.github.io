import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
import {b as settings, s as status} from "./index.js";
import {
  l as languages, a as localeKey, c as storeEvents, i as currentGraph,
  s as language, b as catalogStore, d as pinnedEntry, e as storeChanged,
  f as validBootstrapEntry
} from "./preference.js";
import {bootstrapResource, downloadCatalog, catalogStatus} from "./catalog-https.js";
import {catalogBootstrapText, catalogBootstrapError} from "./catalog-bootstrap-copy.js";

const selector = document.getElementById("catalog-language");
const pending = document.getElementById("catalog-pending");
const transfer = document.getElementById("catalog-transfer");
let installedLocale, active, failed = false, started = false, ready;

function render() {
  selector.value = language();
  pending.hidden = selector.value === installedLocale;
  pending.setAttribute("role", "status");
  const copy = catalogStatus(selector.value);
  pending.textContent = installedLocale
    ? copy.catalog + ": " + installedLocale + " · " + copy.requested + ": " + selector.value
    : copy.notYet + ": " + selector.value;
  transfer.textContent = active?.receiving ? copy.downloading : "";
}

function provision() {
  const locale = language();
  if (active?.locale === locale) return active.promise;
  active?.controller.abort();
  const controller = new AbortController();
  const {signal} = controller;
  const job = active = {controller, locale, receiving: false};
  const current = () => active === job && !signal.aborted && language() === locale;
  failed = false;
  selector.title = catalogBootstrapText(locale,"title");
  render();
  ready = job.promise = (async () => {
    try {
      const store = await catalogStore, entry = pinnedEntry(locale);
      if (!entry) throw Error(catalogStatus(locale).notYet + ": " + locale);
      await navigator.locks.request(store.name + ":acquire", {signal}, async () => {
        if (!current()) return;
        const local = await currentGraph().catch(() => null);
        if (!current()) return;
        installedLocale = local?.entry.locale;
        render();
        if (installedLocale === locale && local.entry.descriptor.hash === entry.descriptor.hash) {
          status("catalog", catalogBootstrapText(locale,"available"));
          return;
        }
        const target = store.forCatalog(entry, {canActivate: current, afterActivate: async () => {
          const graph = await currentGraph();
          if (!current() || graph?.entry.descriptor.hash !== entry.descriptor.hash)
            throw new DOMException("Catalog selection changed", "AbortError");
        }});
        let bytes = (await target.getActive())?.bytes;
        if (!current()) return;
        if (!bytes) {
          job.receiving = true;
          render();
          status("catalog", catalogBootstrapText(locale,"fetching"));
          const resource = await bootstrapResource(entry, validBootstrapEntry, signal);
          bytes = await downloadCatalog(entry, resource, signal);
          job.receiving = false; render();
        }
        if (!current()) return;
        status("catalog", catalogBootstrapText(locale,"verifying"));
        await target.commit(bytes, entry.descriptor, signal);
        storeChanged();
        dispatchEvent(new Event("oz:catalog-ready"));
        if (current()) {
          installedLocale = locale;
          status("catalog", catalogBootstrapText(locale,"ready"));
        }
      });
    } catch (error) {
      if (current()) {
        failed = true;
        const message = catalogBootstrapError(locale,error.message);
        selector.title = message + " · " + catalogBootstrapText(locale,"retry");
        status("catalog", message);
      }
    } finally {
      if (active === job) { active = undefined; render(); }
    }
  })();
  return ready;
}

export function catalogReady() { return ready ?? Promise.resolve(); }

export function provisionWebCatalog() {
  if (started) return catalogReady();
  started = true;
  for (const [id, item] of Object.entries(languages)) selector.add(new Option(item.name, id));
  selector.onchange = () => {
    globalThis.ozWebsiteEntryLanguage = undefined;
    settings.setItem(localeKey, selector.value);
    window.dispatchEvent(new CustomEvent("oz:language", {detail: selector.value}));
  };
  selector.addEventListener("pointerdown", () => { if (failed) void provision(); });
  selector.addEventListener("keydown", event => {
    if (failed && ["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) void provision();
  });
  window.addEventListener("oz:scoped-storage", event => {
    if (event.key === localeKey || event.key === null)
      window.dispatchEvent(new CustomEvent("oz:language", {detail: language()}));
  });
  let generation = 0;
  storeEvents.addEventListener("change", async () => {
    const token = ++generation, graph = await currentGraph().catch(() => null);
    if (token === generation) { installedLocale = graph?.entry.locale; render(); }
  });
  window.addEventListener("oz:language", () => { void provision(); });
  return provision();
}

/* OZ resource 091 */
