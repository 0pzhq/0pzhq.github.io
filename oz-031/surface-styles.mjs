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

export function attachStyle(href, marker) {
  const url = new URL(href, location.origin);
  const surface = marker === "ozClientStyle" ? "client" : "web";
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
  const surface = web ? "web" : "client";
  const wanted = new Set(urls.map(url => new URL(url, location.origin).href));
  for (const link of links()) {
    setEnabled(link, owner(link) === surface && (!web || wanted.has(link.href)));
  }
  for (const url of urls) attachStyle(url, web ? "ozSiteStyle" : "ozClientStyle");
}

/* OZ resource 060 */
