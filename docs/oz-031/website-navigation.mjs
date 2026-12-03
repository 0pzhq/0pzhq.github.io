const prefix = {en: "", he: "/he", ru: "/ru", ja: "/ja", "zh-hans": "/zh", ko: "/ko", es: "/es", "pt-br": "/pt", hi: "/hi", de: "/de", fr: "/fr", it: "/it", pl: "/pl", uk: "/uk", nl: "/nl", el: "/el", cs: "/cs", sv: "/sv"};

export function websiteAnchor(root, hash) {
  if (!hash) return null;
  try {
    return root.querySelector("#" + CSS.escape(decodeURIComponent(hash.slice(1))));
  } catch {
    return null;
  }
}

export function anchorTopic(anchor) {
  const tagged = anchor?.closest("[data-oz32-topic]")?.dataset.oz32Topic;
  if (tagged) return tagged;
  // The preserved editions identify floating cards on the headline itself.
  return anchor?.closest(".oz32-bridge")?.querySelector("a.oz32-dream[data-topic-id]")?.dataset.topicId;
}

export function editionDestination(current, route, language, root) {
  const path = route.equivalents[language];
  if (!path || !Object.hasOwn(prefix, language)) return null;
  const url = new URL(path, current.origin);
  if (url.origin !== current.origin) return null;
  const englishPath = route.equivalents.en;
  if (path !== prefix[language] + englishPath) return {url};

  url.search = current.search;
  const anchor = websiteAnchor(root, current.hash);
  if (!anchor) return {url};
  const topic = anchorTopic(anchor);
  // All nine editions now contain the same qualified scene anchor. Keep the
  // equivalent page and position; the host validates its canonical Topic.
  url.hash = current.hash;
  return {url, topic};
}

export function entryOrigin(current, entry) {
  const url = new URL(current);
  const scene = entry?.closest("[id][data-oz32-topic]");
  if (scene?.id) url.hash = "#" + encodeURIComponent(scene.id);
  return url;
}

export function websiteReturn(value, origin) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return null;
  try {
    const url = new URL(value, origin);
    if (url.origin !== origin || url.pathname === "/app/" || url.pathname === "/app" || url.pathname === "/i/" || url.pathname === "/i") return null;
    return url;
  } catch {
    return null;
  }
}

export function updateWebsiteSocial(document, tags = {}) {
  for (const meta of document.head.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')) {
    const key = meta.getAttribute("property") ?? meta.name;
    if (!Object.hasOwn(tags, key)) meta.remove();
  }
  for (const [key, value] of Object.entries(tags)) {
    const attribute = key.startsWith("og:") ? "property" : "name";
    let meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attribute, key);
      document.head.append(meta);
    }
    meta.content = value;
  }
}
// Match title-adjacent metadata to the current public route after an OZ navigation.
// Exceptional historical canonical URLs and robots policies come from static HTML.
const publicLanguages = {en:"en",he:"he-IL",ru:"ru",ja:"ja-JP","zh-hans":"zh-Hans",ko:"ko-KR",es:"es","pt-br":"pt-BR",hi:"hi-IN",de:"de",fr:"fr",it:"it",pl:"pl",uk:"uk",nl:"nl",el:"el",cs:"cs",sv:"sv"};
export function updateWebsiteHead(document, route) {
  const tags = route?.social || {};
  const canonical = tags["og:url"];
  const head = route?.pageHead ? { description: tags["og:description"], ...route.pageHead } : {
    canonical,
    description: tags["og:description"],
    robots: null,
    alternates: canonical ? Object.fromEntries([
      ...Object.entries(route.equivalents).map(([key, href]) => [publicLanguages[key], new URL(href, canonical).href]),
      ["x-default", new URL(route.equivalents.en, canonical).href],
    ]) : {},
  };
  updateWebsiteSocial(document, tags);
  for (const [name, value] of [["description", head.description], ["robots", head.robots]]) {
    let node = document.head.querySelector('meta[name="'+name+'"]');
    if (!value) {node?.remove(); continue;}
    if (!node) {node=document.createElement("meta");node.name=name;document.head.append(node);}
    node.content=value;
  }
  let link=document.head.querySelector('link[rel="canonical"]');
  if (!head.canonical) link?.remove();
  else {
    if (!link) {link=document.createElement("link");link.rel="canonical";document.head.append(link);}
    link.href=head.canonical;
  }
  const existing = new Map([...document.head.querySelectorAll('link[rel="alternate"][hreflang]')]
    .map(node => [node.hreflang,node]));
  for (const [language,href] of Object.entries(head.alternates)) {
    const node=existing.get(language) || document.createElement("link");
    node.rel="alternate";node.hreflang=language;node.href=href;
    if (!node.isConnected) document.head.append(node);
    existing.delete(language);
  }
  for (const node of existing.values()) node.remove();
}

/* OZ resource 102 */
