// The client owns this presentation interval; version discovery stays with ozShipping.
export function versionVisibility(element, runningVersion, isSuppressed = () => false) {
  const lifetime = 45_000;
  const seen = new Set([String(runningVersion)]);
  let deadline = Date.now() + lifetime;
  let timer = 0;

  function sync() {
    const visible = Date.now() < deadline && !isSuppressed();
    element.hidden = !visible;
    element.parentElement?.setAttribute("data-version-visible", String(visible));
    clearTimeout(timer);
    timer = Date.now() < deadline ? setTimeout(sync, deadline - Date.now()) : 0;
  }

  function published(version) {
    const value = String(version);
    if (seen.has(value) || Number(value) <= Number(runningVersion)) return;
    seen.add(value);
    deadline = Date.now() + lifetime;
    sync();
  }

  // A restored document resumes the original interval, rather than treating every
  // route change or visibility change as another startup.
  addEventListener("pagehide", () => clearTimeout(timer));
  addEventListener("pageshow", sync);
  sync();
  return { sync, published };
}

/* OZ resource 061 */
