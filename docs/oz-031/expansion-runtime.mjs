// Website private-save controls share the authoritative workspace snapshot used by the Basket.
const owner = state => state?.state === "first" ? "" : state?.state === "existing" ? state.owner : null;
const has = (state, id) => !!state?.rows.some(row => row.source === "semantic" && row.key === id);
const collectSelector = "[data-oz-collect-id]";

export function installExpansion({lang = "en", translate = text => text, root, bar, readWorkspace, basketChange, setInterest, catalogLabels, topic, notify, paint, signal}) {
  let state = null, labels = null, scheduled = false, latestAction = 0;
  const pending = new Set();

  function text(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function cleanup() {
    observer.disconnect();
    root.removeEventListener("click", click, true);
  }

  function active() {
    if (bar.isConnected && !signal?.aborted) return true;
    cleanup();
    return false;
  }

  function sync() {
    if (!active()) return;
    for (const link of root.querySelectorAll("a[data-canonical],a[data-topic-id]")) {
      const id = link.dataset.canonical ?? link.dataset.topicId;
      if (!id || link.closest("button") || link.hasAttribute("data-oz-no-star")) continue;
      if (labels?.[id]) {
        // Training, kiosk and fold links without an authored website destination keep their Topic path.
        const href = link.getAttribute("href");
        if (!link.dataset.ozEnter && (!href || href.startsWith("/app/"))) link.href = window.OZTopicHref(id);
        link.removeAttribute("data-scenario-select");
      }
      if (link.closest(".oz-topic-pair") || labels && !labels[id]) continue;
      const pair = document.createElement("span");
      pair.className = "oz-topic-pair";
      const mark = document.createElement("button");
      mark.type = "button";
      mark.className = "oz-bookmark";
      mark.dataset.ozCollectId = id;
      mark.dataset.ozCollectMode = "toggle";
      mark.dataset.ozDynamicStar = "";
      link.before(pair);
      pair.append(link, mark);
    }

    for (const element of root.querySelectorAll(collectSelector)) {
      const {ozCollectId: id, ozCollectMode: mode} = element.dataset;
      const busy = pending.has(id);
      const disabled = owner(state) === null || !!labels && !labels[id];
      if (mode === "toggle") {
        const selected = has(state, id);
        const star = element.hasAttribute("data-oz-dynamic-star");
        // A busy toggle keeps its focus and its last confirmed pressed state.
        element.disabled = disabled && !busy;
        element.setAttribute("aria-pressed", String(selected));
        text(element, star ? (selected ? "★" : "☆") : translate(selected ? "★ Kept in mind" : "☆ Keep in mind"));
        if (star) {
          const link = element.closest(".oz-topic-pair")?.querySelector(":scope > a");
          const label = (link?.dataset.ozCollectLabel || link?.textContent || "").replace(/\s+/g, " ").trim();
          const name = label
            ? translate(selected ? "Remove from saved interests: {label}" : "Save interest: {label}", {label})
            : translate(selected ? "Remove saved Topic" : "Save Topic privately");
          if (element.getAttribute("aria-label") !== name) element.setAttribute("aria-label", name);
        }
      }
      if (busy) {
        element.setAttribute("aria-busy", "true");
        element.setAttribute("aria-disabled", "true");
      } else {
        element.removeAttribute("aria-busy");
        element.removeAttribute("aria-disabled");
      }
    }
    for (const element of root.querySelectorAll("[data-oz-saved-note]")) {
      text(element, translate(has(state, element.dataset.ozSavedNote)
        ? "Saved privately in your collection. The people below are examples."
        : "You can start simply by keeping an interest private."));
    }
  }

  function schedule() {
    if (scheduled || !active()) return;
    scheduled = true;
    queueMicrotask(() => { scheduled = false; sync(); });
  }

  const observer = new MutationObserver(schedule);
  observer.observe(root, {childList: true, subtree: true});

  async function save(id, expected, desired, action) {
    const report = (message, phase) => {
      if (active() && action === latestAction) notify(message, phase);
    };
    let failure = "Could not save interest";
    try {
      const [now, dictionary] = await Promise.all([readWorkspace(), catalogLabels(lang)]);
      if (owner(now) !== expected) {
        failure = "Persona changed or workspace unavailable. Review the current selection.";
        throw Error(failure);
      }
      if (!dictionary[id]) {
        failure = "Topic is unavailable";
        throw Error(failure);
      }
      const record = await topic("semantic", id, dictionary[id][0]);
      if (now.state === "first") await basketChange(record, desired);
      else await setInterest(expected, record, desired);

      const confirmed = await paint();
      if (owner(confirmed) !== expected) {
        failure = "Persona changed or workspace unavailable. Review the current selection.";
        throw Error(failure);
      }
      if (has(confirmed, id) !== desired) throw Error(failure);
      report(desired ? "Saved to your interests." : "Removed from your interests.", "success");
    } catch {
      report(failure, "failure");
      if (active()) void paint();
    } finally {
      pending.delete(id);
      sync();
    }
  }

  function click(event) {
    if (event.button !== 0 || root.hidden || !active()) return;
    const element = event.target.closest(collectSelector);
    if (!element || !root.contains(element)) return;
    const {ozCollectId: id, ozCollectMode: mode} = element.dataset;
    const toggle = mode === "toggle";
    if (toggle) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    if (!id || pending.has(id)) return;
    if (labels && !labels[id]) return;
    const expected = owner(state);
    if (expected === null) {
      notify("Local workspace unavailable", "failure");
      return;
    }
    const desired = !toggle || !has(state, id);
    const action = ++latestAction;
    pending.add(id);
    sync();
    const waiting = desired ? "Saving privately…" : "Removing saved interest…";
    notify(waiting, "pending");
    void save(id, expected, desired, action);
  }

  root.addEventListener("click", click, true);
  signal?.addEventListener("abort", cleanup, {once: true});
  void catalogLabels(lang).then(value => { labels = value; sync(); }, () => {});
  sync();
  return next => { state = next; sync(); };
}

/* OZ resource 065 */
