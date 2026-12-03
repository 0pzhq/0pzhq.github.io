const links = () => [...document.querySelectorAll('link[rel="stylesheet"]')];

function owner(link) {
  if (link.hasAttribute("data-oz-client-style")) return "client";
  if (link.hasAttribute("data-oz-site-style")) return "web";
  return new URL(link.href).pathname.startsWith("/app/") ? "client" : "web";
}

function setEnabled(link, enabled) {
  link.dataset.ozOriginalMedia ??= link.media;
  link.media = enabled ? link.dataset.ozOriginalMedia : "not all";
}

// A warm page can load its raw CSS while the service worker still pins the
// preceding website release. Use the prepared snapshot for all active styles
// so an already-loaded raw link cannot retain the previous design after boot.
function websiteStyleURL(href) {
  const url = new URL(href, location.origin);
  const shipping = globalThis.ozShipping;
  if (url.origin !== location.origin || !shipping?.selected?.web ||
      /^\/_oz\/run\/web\/\d{3,}\//.test(url.pathname)) return url.href;
  return new URL(shipping.url("web", url.pathname + url.search + url.hash), location.origin).href;
}

export function attachStyle(href, marker) {
  const surface = marker === "ozClientStyle" ? "client" : "web";
  const url = new URL(surface === "web" ? websiteStyleURL(href) : href, location.origin);
  let link = links().find(candidate => candidate.href === url.href);
  const created = !link;
  if (!link) {
    link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url.href;
  }
  link.dataset[marker] = "";
  setEnabled(link, (document.documentElement.dataset.ozSurface || "web") === surface);
  if (created) document.head.append(link);
}

export function selectStyles(web, urls = []) {
  if(web)urls=[...urls,"/oz-031/oz-pnb-moment.css"].map(websiteStyleURL);
  const surface = web ? "web" : "client";
  const wanted = new Set(urls.map(url => new URL(url, location.origin).href));
  for (const link of links()) {
    setEnabled(link, owner(link) === surface && (!web || wanted.has(link.href)));
  }
  for (const url of urls) attachStyle(url, web ? "ozSiteStyle" : "ozClientStyle");
}

/* OZ resource 106 */
