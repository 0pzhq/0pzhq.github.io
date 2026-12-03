import {composeIntro} from './home-master-001/discovery106.mjs';
import {createLanes, initialSnapshot, registerSnapshot, webVisible} from "./home-master-001/creative088.mjs";
import {stageFor} from '../oz-031/oz-pnb-stage.mjs';

const identityFields = ["mood", "intention", "role"];
const edgeColors = ["#e1e962", "#c3e5d3", "#ffdd7e", "#a8d7ea", "#badc9e"];
const mapPositions = ["42% 43%", "66% 40%", "52% 63%", "35% 50%"];
const identityLockMs = 30000;
const mounted = new WeakMap();

const rgb = color => color.match(/[a-f\d]{2}/gi).map(value => parseInt(value, 16));
const hex = values => "#" + values.map(value => Math.round(value).toString(16).padStart(2, "0")).join("");
const blend = (a, b, ratio) => hex(rgb(a).map((value, i) => value * (1 - ratio) + rgb(b)[i] * ratio));
const luminance = color => rgb(color).map(value => {
  const normalized = value / 255;
  return normalized <= .04045 ? normalized / 12.92 : ((normalized + .055) / 1.055) ** 2.4;
}).reduce((total, value, i) => total + value * [.2126, .7152, .0722][i], 0);
const contrast = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);

function readable(color, paper) {
  const target = luminance(paper) > .35 ? "#101b20" : "#ffffff";
  for (let i = 0; i < 20 && contrast(color, paper) < 4.5; i++) {
    color = blend(color, target, .15);
  }
  return color;
}

function setLines(element, lines, accentLast = false) {
  element.replaceChildren(...lines.map((text, i) => {
    const line = document.createElement("span");
    line.className = "oi-fixed-line";
    if (accentLast && i === lines.length - 1) {
      const emphasis = document.createElement("em");
      emphasis.textContent = text;
      line.append(emphasis);
    } else {
      line.textContent = text;
    }
    return line;
  }));
}

const asset = path => globalThis.ozShipping?.url("web", path) || path;
async function read(path, signal) {
  const response = await fetch(asset(path), {signal, credentials: "same-origin"});
  if (!response.ok) throw Error("INTRO resources unavailable");
  return response.json();
}

export default function mountIntro({document: scoped, signal}) {
  const root = scoped.querySelector("[data-oz-intro]");
  if (!root || signal.aborted) return;
  const existing = mounted.get(root);
  if (existing && !existing.signal.aborted) return existing.task;
  const task = initialize(root, signal);
  mounted.set(root, {signal, task});
  const remove = () => {
    if (mounted.get(root)?.task === task) mounted.delete(root);
  };
  task.catch(remove);
  signal.addEventListener("abort", remove, {once: true});
  return task;
}

async function initialize(root, signal) {
  const tickerSource = "/assets/home-master-001/" + root.dataset.ozIntro + ".json";
  const [data, tickerData] = await Promise.all([read(root.dataset.ozIntroSource, signal), read(tickerSource, signal)]);
  if (signal.aborted || !root.isConnected) return;
  const {benefits, descriptions, identities, maps, skins, ui, rotation} = data;
  if (data.schemaVersion !== 1 || benefits?.length !== 9 ||
      benefits.some(scene => scene.examples.length !== 3) || maps?.length !== 4 ||
      rotation.propositionMs !== 3 * rotation.combinationMs) {
    throw Error("Invalid INTRO inventory");
  }

  const page = root.closest("[data-oz32-page]");
  const doc = root.ownerDocument;
  const view = doc.defaultView;
  const motion = view.matchMedia("(prefers-reduced-motion: reduce)");
  const q = selector => root.querySelector(selector);
  const text = (selector, value) => { q(selector).textContent = value; };
  const listen = (element, event, fn) => element.addEventListener(event, fn, {signal});
  const art = [...root.querySelectorAll(".oi-skin-art img")];
  const map = q(".oi-map");
  const play = q("#skin-play");
  const tickerHost = q("[data-oz-intro-tickers]");
  const progress = [...root.querySelectorAll("[data-oz-intro-proposition]")];
  const skinsById = new Map(skins.map(skin => [skin.id, skin]));
  const prefix = root.dataset.ozIntro === "en" ? "" : "/" + root.dataset.ozIntro;
  const native = /^(he|ru|ja|zh|ko|hi)$/.test(root.dataset.ozIntro);
  const pad = value => String(value).padStart(2, "0");
  const compact = view.matchMedia("(max-width: 430px)");
  const markers = Object.fromEntries(identityFields.map(field => [field, q(".oi-marker.oi-" + field)]));
  let activeArt = 0;
  let sceneIndex = 0;
  let exampleIndex = 0;
  let setSkin = root.dataset.skin;
  let suspended = false;
  let paused = motion.matches;
  let pauseChoice = null;
  let selectedIdentity = "";
  let lockUntil = 0;
  let timer = 0;
  let fitFrame = 0;
  let laneController;
  let saveSnapshot = () => {};
  const discovery=composeIntro(root,{signal,data});

  // Preload the small, byte-identical map deck and motifs through the pinned release.
  const preloaded = [...maps, ...skins.map(skin => skin.art)].map(path => {
    const image = new Image();
    image.src = asset(path);
    return image;
  });

  function fontFor(font) {
    if (!native) return font;
    if (/monospace\s*$/.test(font)) return "var(--oi-sans)";
    return /(?:^|[ ,])serif\s*$/.test(font) && !/sans-serif\s*$/.test(font) ? "var(--oi-serif)" : "var(--oi-sans)";
  }

  function applySkin(skin) {
    const paper = skin.paper;
    const light = luminance(paper) > .35;
    const ink = readable(skin.ink, paper);
    const accent = readable(skin.accent, paper);
    const muted = readable(skin.muted, paper);
    const accents = edgeColors.map(color => readable(blend(color, accent, .3), paper));
    const variables = {
      "--paper": paper,
      "--intro-ink": ink,
      "--accent": accent,
      "--intro-muted": muted,
      "--title-font": skin.font,
      "--title-weight": skin.weight,
      "--title-slant": skin.slant,
      "--title-em-slant": skin.slant,
      "--map-mid": blend(paper, accent, light ? .13 : .17),
      "--map-near": blend(paper, accent, .07),
      "--map-opacity": light ? ".38" : ".72",
      "--map-filter": light ? "invert(1) grayscale(.62) saturate(.6)" : "grayscale(.30) saturate(.72)",
      "--chip-shadow": paper,
      "--line": blend(paper, ink, .20),
      "--cta-ink": contrast("#101b20", accent) > contrast("#ffffff", accent) ? "#101b20" : "#ffffff",
      "--motif-opacity": light ? ".15" : ".24"
    };
    for (const [index, key] of [...identityFields, "topic", "geo"].entries()) {
      variables["--" + key + "-accent"] = accents[index];
    }
    if (native) variables["--oi-native-title"] = fontFor(skin.font);
    for (const [key, value] of Object.entries(variables)) root.style.setProperty(key, value);
    root.dataset.skin = skin.id;
    root.dataset.ozIntroLight = String(light);
    root.querySelectorAll("[data-edge]").forEach((element, i) => element.setAttribute("stroke", accents[i]));
    root.querySelectorAll("[data-node]").forEach((element, i) => element.setAttribute("fill", accents[i]));
    if (setSkin === skin.id) return;
    const next = 1 - activeArt;
    art[next].src = asset(skin.art);
    art[next].classList.add("active");
    art[activeArt].classList.remove("active");
    activeArt = next;
    setSkin = skin.id;
  }

  function fit() {
    if(signal.aborted||!root.isConnected||stageFor(root)||root.closest('[hidden]')||!root.clientWidth||view.getComputedStyle(root).visibility==='hidden')return;
    const elements = [...root.querySelectorAll("h1 .oi-fixed-line, h2 .oi-fixed-line, .oi-marker .oi-example")];
    const originals = elements.map(element => element.dataset.angle || "");
    elements.forEach((element, i) => {
      element.style.transform = originals[i];
      element.style.fontSize = "";
    });
    const sizes = elements.map(element => {
      const parent = element.closest("h1,h2,.oi-marker");
      const limit = parent.clientWidth;
      const width = element.offsetWidth;
      const size = parseFloat(view.getComputedStyle(element).fontSize);
      return {limit, width, size};
    });
    elements.forEach((element, i) => {
      const {limit, width, size} = sizes[i];
      if (limit <= 0 || width <= limit) return;
      const ratio = limit / width;
      if (native || ratio < .72 || compact.matches && element.closest(".oi-marker")) {
        const fontSize = Math.max(element.closest(".oi-marker") ? 13 : 14, size * ratio);
        element.style.fontSize = fontSize + "px";
        if (fontSize > size * ratio) element.style.transform = originals[i] + " scaleX(" + (size * ratio / fontSize) + ")";
      } else {
        element.style.transform = originals[i] + " scaleX(" + ratio + ")";
      }
    });
    discovery.update();
  }

  function queueFit() {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fit);
  }

  function renderIdentity(field, id) {
    const marker = markers[field];
    const identity = identities[id];
    const example = marker.querySelector(".oi-example");
    marker.href = identity.href;
    marker.dataset.ozIntroIdentity = id;
    example.textContent = [identity.emoji, identity.name].filter(Boolean).join(" ");
    Object.assign(example.style, {
      backgroundColor: identity.bg,
      color: identity.fg,
      fontFamily: fontFor(identity.font),
      fontWeight: identity.weight,
      fontStyle: identity.slant,
      padding: "4px 7px",
      textShadow: "none"
    });
    example.dataset.angle = "rotate(" + identity.angle + ")";
    marker.querySelector(".oi-desc").textContent = descriptions[field][id];
  }

  function renderExample() {
    const scene = benefits[sceneIndex];
    const example = scene.examples[exampleIndex];
    for (const field of identityFields) renderIdentity(field, example[field]);
    const topic = q(".oi-marker.oi-topic");
    topic.href = example.href;
    topic.title = example.topicName;
    topic.dataset.topicId = example.topicId;
    text(".oi-topic .oi-example", example.topic);
    const geography = q(".oi-geo .oi-example");
    geography.textContent = example.geo;
    geography.href = prefix + (example.kind === "virtual" ? "/local-virtual/" : "/geo/");
    text(".oi-geo .oi-sub", ui.geoDescription[example.kind]);
    const scenario = q(".oi-meeting-text > a");
    scenario.href = example.href;
    scenario.dataset.topicId = example.topicId;
    setLines(scenario.querySelector("h2"), example.headline);
    text(".oi-meeting p", example.scenario);
    const {kind, map: mapIndex} = example;
    map.dataset.kind = kind;
    map.dataset.map = String(mapIndex);
    map.dataset.example = scene.id + "-" + (exampleIndex + 1);
    map.style.setProperty("--map-position", mapPositions[mapIndex]);
    q(".oi-map-image:not(.oi-second-map)").style.backgroundImage = 'url("' + preloaded[mapIndex].src + '")';
    q(".oi-second-map").style.backgroundImage = 'url("' + preloaded[(mapIndex + 2) % maps.length].src + '")';
    text("#map-context", ui.mapContext[kind]);

    const [wide, near] = root.querySelectorAll(".oi-network ellipse");
    wide.setAttribute("rx", kind === "reach" ? 465 : kind === "virtual" ? 445 : 340 + 30 * mapIndex);
    wide.setAttribute("ry", kind === "reach" ? 270 : 200 + 10 * mapIndex);
    near.setAttribute("rx", kind === "virtual" ? 330 : 230 + 20 * mapIndex);
    near.setAttribute("ry", kind === "reach" ? 200 : 125 + 10 * mapIndex);
    q("#reach-link").setAttribute("d", kind === "virtual" ? "M 70 400 C 230 25 750 25 930 290" : "M 70 400 Q 460 65 930 290");
    text("#example-count", pad(exampleIndex + 1) + " / " + pad(scene.examples.length));
    root.dataset.example = example.topicId;
    laneController?.highlight(selectedIdentity || example.mood);
    fit();
    queueFit();
  }

  function renderScene(index, atExample = 0) {
    sceneIndex = (index + benefits.length) % benefits.length;
    exampleIndex = atExample;
    const scene = benefits[sceneIndex];
    applySkin(skinsById.get(scene.skin));
    root.dataset.benefit = root.dataset.ozIntroScene = scene.id;
    text("#benefit-label", ui.intro + " / " + scene.label);
    setLines(q("#benefit-title"), scene.title, true);
    text("#benefit-desc", scene.desc);
    text("#benefit-small", scene.small);
    q("#benefit-link").href = scene.destination;
    text("#skin-count", pad(sceneIndex + 1) + " / " + pad(benefits.length));
    progress.forEach((button, i) => button.setAttribute("aria-current", String(i === sceneIndex)));
    renderExample();
  }

  function canRotate() {
    return !signal.aborted && !paused && !suspended && webVisible(root);
  }

  function step() {
    if (lockUntil && Date.now() >= lockUntil) {
      lockUntil = 0;
      selectedIdentity = "";
      renderScene(sceneIndex + 1);
    } else if (exampleIndex + 1 < benefits[sceneIndex].examples.length || lockUntil) {
      exampleIndex = (exampleIndex + 1) % benefits[sceneIndex].examples.length;
      renderExample();
    } else {
      renderScene(sceneIndex + 1);
    }
    saveSnapshot();
  }

  function schedule() {
    clearTimeout(timer);
    root.dataset.ozIntroRotation = paused ? "paused" : canRotate() ? "playing" : "suspended";
    if (!canRotate()) return;
    timer = setTimeout(() => {
      if (canRotate()) step();
      schedule();
    }, rotation.combinationMs);
  }

  function syncPlay() {
    play.textContent = paused ? "" : "Ⅱ";
    play.setAttribute("aria-label", paused ? ui.play : ui.pause);
    play.setAttribute("aria-pressed", String(paused));
  }

  function manualScene(index) {
    lockUntil = 0;
    selectedIdentity = "";
    renderScene(index);
    schedule();
    saveSnapshot();
  }

  function canSelectIdentity(id) {
    return benefits.some(benefit=>benefit.examples.some(example=>identityFields.some(field=>example[field]===id)));
  }

  function selectIdentity(id) {
    // Keep the five approved parts together. Identities without an authored
    // INTRO combination follow their ordinary canonical links.
    const order = [sceneIndex, ...benefits.map((_, i) => i).filter(i => i !== sceneIndex)];
    for (const index of order) {
      const exampleAt = benefits[index].examples.findIndex(example => identityFields.some(field => example[field] === id));
      if (exampleAt < 0) continue;
      selectedIdentity = id;
      lockUntil = Date.now() + identityLockMs;
      renderScene(index, exampleAt);
      schedule();
      saveSnapshot();
      return true;
    }
    return false;
  }

  function snapshot() {
    return {
      kind: "intro", id: benefits[sceneIndex].id, exampleIndex, paused,
      lockUntil: lockUntil > Date.now() ? lockUntil : 0, selectedIdentity
    };
  }

  function restore(value) {
    if (value?.kind !== "intro") return false;
    const index = benefits.findIndex(scene => scene.id === value.id);
    if (index < 0 || !benefits[index].examples[value.exampleIndex]) return false;
    lockUntil = Math.min(Date.now() + identityLockMs, Math.max(0, Number(value.lockUntil) || 0));
    selectedIdentity = lockUntil > Date.now() && Object.hasOwn(identities, value.selectedIdentity) ? value.selectedIdentity : "";
    paused = motion.matches || Boolean(value.paused);
    pauseChoice = paused;
    renderScene(index, value.exampleIndex);
    syncPlay();
    schedule();
    saveSnapshot();
    return true;
  }

  function fresh() {
    paused = motion.matches;
    pauseChoice = null;
    laneController.reset();
    manualScene(0);
    syncPlay();
  }

  function surface(isWeb) {
    suspended = !isWeb;
    if (isWeb) queueFit();
    schedule();
  }

  laneController = createLanes(tickerHost, tickerData, {
    signal, enabled: () => !suspended,
    active: () => selectedIdentity || benefits[sceneIndex].examples[exampleIndex].mood,
    canSelect: canSelectIdentity, select: selectIdentity
  });

  progress.forEach((button, i) => listen(button, "click", () => manualScene(i)));
  listen(q("#skin-prev"), "click", () => manualScene(sceneIndex - 1));
  listen(q("#skin-next"), "click", () => manualScene(sceneIndex + 1));
  listen(q("#example-next"), "click", () => {
    exampleIndex = (exampleIndex + 1) % benefits[sceneIndex].examples.length;
    renderExample();
    schedule();
    saveSnapshot();
  });
  listen(play, "click", () => {
    paused = !paused;
    pauseChoice = paused;
    syncPlay();
    schedule();
    saveSnapshot();
  });
  listen(doc, "visibilitychange", schedule);
  listen(view, "resize", queueFit);
  listen(view, "oz:website-position", queueFit);
  listen(motion, "change", event => {
    paused = event.matches || pauseChoice === true;
    syncPlay();
    schedule();
    saveSnapshot();
  });
  doc.fonts.ready.then(() => { if (!signal.aborted) queueFit(); });
  signal.addEventListener("abort", () => {
    clearTimeout(timer);
    cancelAnimationFrame(fitFrame);
    delete root.dataset.ozIntroReady;
  }, {once: true});

  if (page) saveSnapshot = registerSnapshot(page, signal, snapshot, restore, fresh, surface);
  if (!restore(page && initialSnapshot(page))) renderScene(0);
  syncPlay();
  schedule();
  saveSnapshot();
  root.dataset.ozIntroReady = "1";
  root.dispatchEvent(new CustomEvent("oz:intro-ready", {bubbles: true}));
}

/* OZ resource 106 */
