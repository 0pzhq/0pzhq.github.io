import {webVisible} from "../home-master-001/creative088.mjs";
import {hardcoreLanguage, hardcoreUI} from "./ui.mjs";

const svgNamespace = "http://www.w3.org/2000/svg";
const viewWidth = 1000;
const viewHeight = 660;
const identityHold = 30000;
const scenarioSpeed = 2; // Repeat the visual sequence within the original proposition window.
const mapDeck = [1, 2, 3, 4].map(index => "/assets/oz-intro/map/map-" + index + ".svg");

function asset(href) {
  if (!href) return "";
  try { return globalThis.ozShipping?.url("web", href) || href; }
  catch { return href; }
}

function localHref(value) {
  return typeof value === "string" && /^(?:#|\/(?!\/))/.test(value) ? value : "";
}

function luminance(color) {
  if (!/^#[\da-f]{6}$/i.test(color)) return 0;
  const rgb = color.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255);
  return rgb.map(channel => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4)
    .reduce((sum, channel, i) => sum + channel * [.2126, .7152, .0722][i], 0);
}

const duration = (value, fallback) => Number.isFinite(value) && value > 0 ? value : fallback;
const modulo = (index, length) => ((index % length) + length) % length;

function phases(scenario, interval) {
  const stages = scenario.stages?.length ? scenario.stages : [null];
  const shared = duration(scenario.durationMs, interval * stages.length) / stages.length;
  return stages.map(stage => ({
    ...scenario, ...stage, stage,
    ms: duration(stage?.durationMs, Math.max(800, shared)),
  }));
}

function validate(data) {
  const ids = new Set();
  if (!data?.propositions?.length) throw Error("Hardcore has no published propositions");
  for (const proposition of data.propositions) {
    if (!proposition.id || ids.has(proposition.id) || !proposition.scenarios?.length ||
        !Array.isArray(proposition.headline) || !proposition.headline.length) {
      throw Error("Invalid Hardcore proposition");
    }
    ids.add(proposition.id);
  }
}

function svgElement(doc, tag, attributes) {
  const element = doc.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

export function mountHardcore(root, {signal, master, data, restore: opening, onChange = () => {}}) {
  validate(data);
  signal.throwIfAborted();
  const doc = root.ownerDocument;
  const view = doc.defaultView;
  const media = view.matchMedia("(prefers-reduced-motion: reduce)");
  const language = hardcoreLanguage(root.dataset.hardcoreLanguage || master.locale?.language || "en");
  const rtl = master.locale?.direction === "rtl" || language === "he";
  const native = /^(he|ru|uk|el|ja|zh-hans|ko|hi)$/.test(language);
  const uiDefaults = hardcoreUI(language);
  const ui = {...uiDefaults, ...data.ui};
  ui.kind = {...uiDefaults.kind, ...data.ui?.kind};
  ui.scope = {...uiDefaults.scope, ...data.ui?.scope};
  ui.state = {...uiDefaults.state, ...data.ui?.state};

  root.lang = language;
  root.dir = rtl ? "rtl" : "ltr";
  root.toggleAttribute("data-hardcore-native", native);
  if (language !== "en") root.setAttribute("aria-label", ui.region);

  function scriptFont(font = "") {
    if (!native) return font;
    const serif = /(?:^|[ ,])serif\s*$/u.test(font) && !/sans-serif\s*$/u.test(font);
    return serif ? "var(--oi-serif)" : "var(--oi-sans)";
  }
  const byIdentity = new Map(master.scenes.map(scene => [scene.id, scene]));
  const sceneMs = duration(data.timing?.scenarioMs, 2000);
  const propositionMs = duration(data.timing?.propositionMs, 6000);
  const propositions = data.propositions.map(prop => {
    const scenarios = prop.scenarios.map(scenario => ({...scenario, phases: phases(scenario, sceneMs)}));
    const total = scenarios.reduce((sum, scenario) => sum + scenario.phases.reduce((sub, phase) => sub + phase.ms, 0), 0);
    if (total < propositionMs) scenarios.at(-1).phases.at(-1).ms += propositionMs - total;
    // Keep the original authored proposition dwell (including its minimum
    // duration). Only accelerate its visual scenarios/stages, never the headline.
    const passes = scenarios.reduce((sum, scenario) => sum + scenario.phases.length, 0) > 1 ? scenarioSpeed : 1;
    for (const scenario of scenarios) for (const phase of scenario.phases) phase.ms /= passes;
    return {...prop, scenarios, passes};
  });

  const el = (tag, cls, text) => {
    const element = doc.createElement(tag);
    if (cls) element.className = cls;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const listen = (element, event, handler) => element.addEventListener(event, handler, {signal});
  const button = (label, glyph, fn, cls) => {
    const item = el("button", cls, glyph);
    item.type = "button";
    item.setAttribute("aria-label", label);
    if (fn) listen(item, "click", fn);
    return item;
  };
  const link = (cls, label, href) => {
    const item = el("a", cls, label);
    item.href = href;
    return item;
  };
  const group = (element, label) => {
    element.setAttribute("role", "group");
    element.setAttribute("aria-label", label);
    return element;
  };

  root.classList.add("oz-intro", "oz-hardcore", "oz-hardcore-master");
  const fold = el("div", "oi-fold");
  const wash = el("div", "oi-skin-wash");
  const art = el("div", "oi-skin-art");
  art.setAttribute("aria-hidden", "true");
  const motif = el("img", "active");
  motif.alt = "";
  art.append(motif);
  const intro = el("div", "oi-intro");
  const eyebrow = el("p", "oi-eyebrow oh-proposition-label");
  const title = el("h1", "oh-title");
  const description = el("p", "oh-description");
  const supporting = el("p", "oi-small oh-supporting");
  const actions = el("div", "oi-cta");
  const explore = link("oi-explore ohm-discover", ui.explore, localHref(data.route) || "/");
  explore.setAttribute("data-oz-intro-explore", "");
  explore.setAttribute("data-oz-intro-placement", "content");
  const enter = link("oi-enter", ui.enter, "/app/");
  const propControls = group(el("div", "oh-controls"), ui.propositionNavigation);
  const previousProp = button(ui.previous, rtl ? "→" : "←", event => manualProposition(-1, event));
  previousProp.dataset.hardcorePrevious = "";
  const nextProp = button(ui.next, rtl ? "←" : "→", event => manualProposition(1, event));
  nextProp.dataset.hardcoreNext = "";
  const play = button(ui.pause, "", flipPause, "oh-pause");
  play.dataset.ozIntroPause = "";
  play.dataset.hardcorePause = "";
  const progress = el("span", "oh-progress");
  propControls.append(previousProp, play, nextProp, progress);
  const propSelect = el("select", "oh-proposition-select");
  propSelect.setAttribute("aria-label", ui.propositionNavigation);
  propSelect.dataset.hardcorePropositions = "";
  propSelect.append(...propositions.map(prop => {
    const option = el("option", "", prop.label);
    option.value = prop.id;
    return option;
  }));
  if (propositions.length < 2) {
    previousProp.hidden = true;
    nextProp.hidden = true;
    propSelect.hidden = true;
  }
  propControls.append(propSelect);
  actions.append(explore, enter);
  intro.append(eyebrow, title, description, actions, supporting, propControls);

  const map = el("div", "oh-map");
  const maps = el("div", "oh-maps");
  maps.setAttribute("aria-hidden", "true");
  const graphic = el("div", "oh-map-image");
  const separateGraphic = el("div", "oh-map-image oh-map-image-separate");
  maps.append(graphic, separateGraphic);
  const kicker = el("p", "oh-map-kicker oi-eyebrow");
  const plot = el("div", "oh-plot");
  const graph = svgElement(doc, "svg", {
    class: "oh-graph", viewBox: "0 0 " + viewWidth + " " + viewHeight,
    preserveAspectRatio: "none", "aria-hidden": "true",
  });
  const pins = el("div", "oh-pins");
  plot.append(graph, pins);
  const outcome = el("div", "oh-outcome");
  const outcomeType = el("p", "oh-outcome-kind oi-eyebrow", ui.outcome);
  const outcomeTitle = el("h2", "oh-outcome-title");
  const outcomeDetail = el("p", "oh-outcome-detail");
  outcome.append(outcomeType, outcomeTitle, outcomeDetail);
  const scenarioControls = group(el("div", "oh-stage-controls"), ui.scenario);
  const previousScenario = button(ui.previousScenario, rtl ? "›" : "‹", event => manualScenario(-1, event));
  previousScenario.dataset.hardcoreScenarioPrevious = "";
  const nextScenario = button(ui.nextScenario, rtl ? "‹" : "›", event => manualScenario(1, event));
  nextScenario.dataset.hardcoreScenarioNext = "";
  const scenarioSelect = el("select", "oh-scenario-select");
  scenarioSelect.setAttribute("aria-label", ui.scenario);
  scenarioSelect.dataset.hardcoreScenarios = "";
  const stageButtons = group(el("div", "oh-stage-buttons"), ui.stage);
  stageButtons.dataset.hardcoreStageControls = "";
  scenarioControls.append(previousScenario, scenarioSelect, nextScenario, stageButtons);
  const details = el("details", "oh-details");
  details.append(el("summary", "", ui.details));
  const detailsBody = el("div", "oh-details-body");
  detailsBody.dataset.hardcoreDetails = "";
  details.append(detailsBody);
  const status = el("div", "oh-status");
  status.setAttribute("role", "status");
  map.append(maps, kicker, plot, outcome, scenarioControls, details);
  fold.append(wash, art, intro, map);
  const tickerHost = el("div", "oh-tickers");
  tickerHost.dataset.hardcoreTickers = "";
  tickerHost.setAttribute("aria-label", ui.ticks);
  root.replaceChildren(fold, tickerHost, status);

  let propositionIndex = 0, scenarioIndex = 0, stageIndex = 0;
  let scenarioPass = 0, repeatScenario = 0, repeatStage = 0;
  function resetScenarioCycle(scenario = 0, stage = 0) {
    scenarioPass = 0;
    repeatScenario = scenario;
    repeatStage = stage;
  }
  let paused = media.matches, pauseChoice = null, active = false, timer = 0;
  let timerEnds = 0, remaining = 0, frame = 0;
  let identity = "", lockUntil = 0, inspected = "", openDetail = false;
  let shownProposition, shownScenario, shownSkin, shownMap;
  const measure = doc.createElement("canvas").getContext("2d");
  let pointed = false, controlsFocused = false;

  const propNow = () => propositions[propositionIndex];
  const scenarioNow = () => propNow().scenarios[scenarioIndex];
  const phaseNow = () => scenarioNow().phases[stageIndex];
  const phaseTag = phase => phase.stage?.id || phase.id;
  const pad = value => String(value).padStart(2, "0");

  function syncPlay() {
    play.setAttribute("aria-label", paused ? ui.resume : ui.pause);
    play.setAttribute("aria-pressed", String(paused));
    root.dataset.hardcoreRotation = paused ? "paused" : active ? "playing" : "suspended";
  }

  function quietClock(freeze) {
    if (timer && freeze) remaining = Math.max(1, timerEnds - view.performance.now());
    view.clearTimeout(timer);
    timer = 0;
    timerEnds = 0;
  }

  function canPlay() {
    return active && !paused && !pointed && !controlsFocused && !openDetail &&
      !signal.aborted && webVisible(root);
  }

  function schedule() {
    syncPlay();
    if (!canPlay()) {
      quietClock(true);
      return;
    }
    if (timer) return;
    const delay = remaining || phaseNow().ms;
    timerEnds = view.performance.now() + delay;
    timer = view.setTimeout(() => {
      timer = 0;
      timerEnds = 0;
      remaining = 0;
      if (canPlay()) advance();
      schedule();
    }, delay);
  }

  function applySkin(prop) {
    const scene = byIdentity.get(prop.skin);
    const vars = scene?.left.style.variables;
    if (!vars || shownSkin === prop.skin) return;
    shownSkin = prop.skin;
    const paper = vars["--ex-paper"], ink = vars["--ex-ink"], accent = vars["--ex-accent"];
    const light = luminance(paper) > .35;
    const properties = {
      "--paper": paper, "--intro-ink": ink, "--accent": accent, "--intro-muted": vars["--ex-muted"],
      "--title-font": scriptFont(vars["--ex-type"]), "--title-weight": vars["--ex-weight"], "--title-slant": vars["--ex-slant"],
      "--title-em-slant": vars["--ex-slant"], "--map-mid": "color-mix(in srgb, var(--paper) 82%, var(--accent))",
      "--map-near": "color-mix(in srgb, var(--paper) 94%, var(--accent))",
      "--cta-ink": luminance(accent) > .36 ? "#11151c" : "#fff",
      "--line": "color-mix(in srgb, var(--intro-ink) 32%, transparent)",
      "--motif-opacity": light ? ".11" : ".19",
      "--map-opacity": light ? ".34" : ".62",
      "--map-filter": light ? "invert(1) grayscale(.6)" : "grayscale(.35) saturate(.78)",
    };
    for (const [key, value] of Object.entries(properties)) if (value) root.style.setProperty(key, value);
    root.dataset.skin = prop.skin;
    root.dataset.ozIntroLight = String(light);
    if (scene.left.artwork) motif.src = asset(scene.left.artwork);
  }

  function fitComposition() {
    view.cancelAnimationFrame(frame);
    frame = view.requestAnimationFrame(() => {
      const limit = title.clientWidth;
      if (!limit || signal.aborted) return;
      const lines = [...title.querySelectorAll(".oi-fixed-line")];
      for (const line of lines) line.style.transform = "";
      const widths = lines.map(line => line.offsetWidth);
      widths.forEach((width, index) => {
        if (width > limit) lines[index].style.transform = "scaleX(" + (limit / width) + ")";
      });
      const labels = [...pins.querySelectorAll(".oh-pin-name")];
      for (const label of labels) label.style.fontSize = "";
      // Set long single words on whole lines at a readable size, even in narrow plots.
      const sizes = labels.map(label => {
        const style = view.getComputedStyle(label);
        const available = label.parentElement.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const size = parseFloat(style.fontSize);
        if (!measure || !(available > 0) || /^(ja|zh-hans)$/u.test(language)) return size;
        measure.font = [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(" ");
        const longest = Math.max(0, ...label.textContent.split(/\s+/u).map(word => measure.measureText(word).width));
        return longest > available ? Math.max(13, Math.floor(size * available / longest)) : size;
      });
      labels.forEach((label, index) => { label.style.fontSize = sizes[index] + "px"; });
    });
  }

  function renderProposition(prop) {
    applySkin(prop);
    root.dataset.hardcoreProposition = prop.id;
    eyebrow.textContent = prop.label;
    title.replaceChildren(...prop.headline.map((text, index) => {
      const line = el("span", "oi-fixed-line");
      if (index === prop.headline.length - 1 && index > 0) line.append(el("em", "", text));
      else line.textContent = text;
      return line;
    }));
    description.textContent = prop.description;
    supporting.textContent = prop.supporting || "";
    supporting.hidden = !prop.supporting;
    explore.href = localHref(prop.explore?.href) || localHref(data.route) || "/";
    explore.textContent = prop.explore?.label || ui.explore;
    propSelect.value = prop.id;
    progress.textContent = pad(propositionIndex + 1) + " / " + pad(propositions.length);
    scenarioSelect.replaceChildren(...prop.scenarios.map(scenario => {
      const option = el("option", "", scenario.label);
      option.value = scenario.id;
      return option;
    }));
    const multiple = prop.scenarios.length > 1;
    previousScenario.hidden = !multiple;
    nextScenario.hidden = !multiple;
  }

  function renderScenario(scenario) {
    scenarioSelect.value = scenario.id;
    stageButtons.hidden = scenario.phases.length < 2;
    stageButtons.replaceChildren(...(scenario.phases.length > 1 ? scenario.phases.map((phase, index) => {
      const step = button(ui.stage + " " + (index + 1) + " · " + phase.stage.label, phase.stage.label);
      step.dataset.hardcoreStageStep = phase.stage.id;
      return step;
    }) : []));
  }

  function nodeStyle(node, element) {
    const creative = byIdentity.get(node.identity)?.left.style.variables;
    if (creative) {
      for (const [field, variable] of [["fg", "--ex-c-fg"], ["bg", "--ex-c-bg"], ["font", "--ex-c-type"],
        ["weight", "--ex-c-weight"], ["slant", "--ex-c-slant"]]) {
        if (creative[variable]) {
          element.style.setProperty("--pin-" + field, field === "font" ? scriptFont(creative[variable]) : creative[variable]);
        }
      }
    }
    if (node.color && /^#[\da-f]{6}$/i.test(node.color)) element.style.setProperty("--pin-color", node.color);
  }

  function position(node) {
    const x = Math.max(12, Math.min(88, node.x ?? 50));
    return [rtl ? 100 - x : x, Math.max(12, Math.min(88, node.y ?? 50))];
  }

  function inspectNode(node) {
    inspected = node.id;
    details.open = true;
    openDetail = true;
    for (const pin of pins.children) pin.setAttribute("aria-pressed", String(pin.dataset.node === inspected));
    renderDetails(phaseNow());
    announce(node.label + (node.detail ? " · " + node.detail : ""));
    schedule();
    onChange();
  }

  function renderPins(phase) {
    const mapNodes = phase.nodes || [];
    const locations = new Map(mapNodes.map(node => [node.id, position(node)]));
    graph.replaceChildren();
    const toSvg = ([x, y]) => [x * viewWidth / 100, y * viewHeight / 100];
    for (const node of mapNodes) {
      if (!node.range) continue;
      const [cx, cy] = toSvg(locations.get(node.id));
      const x = typeof node.range === "number" ? node.range : node.range.x;
      const y = typeof node.range === "number" ? node.range * .66 : node.range.y;
      const factor = value => value > 1 ? value / 100 : value;
      graph.append(svgElement(doc, "ellipse", {
        class: "oh-range", cx, cy, rx: viewWidth * factor(x || .12), ry: viewHeight * factor(y || .08),
      }));
    }
    for (const edge of phase.edges || []) {
      if (!locations.has(edge.from) || !locations.has(edge.to)) continue;
      const [startX, startY] = toSvg(locations.get(edge.from)), [endX, endY] = toSvg(locations.get(edge.to));
      const midpointX = (startX + endX) / 2;
      const midpointY = (startY + endY) / 2;
      const direction = ((endX - startX || endY - startY) > 0 ? 1 : -1);
      const bend = Math.min(65, Math.hypot(endX - startX, endY - startY) * .09);
      graph.append(svgElement(doc, "path", {
        class: "oh-edge", d: "M " + startX + " " + startY + " Q " +
          (midpointX + (Math.abs(startX - endX) < 30 ? bend * direction : 0)) + " " +
          (midpointY - bend) + " " + endX + " " + endY,
        "data-state": edge.state || "possible", "vector-effect": "non-scaling-stroke",
      }));
    }
    for (const node of mapNodes) {
      const [cx, cy] = toSvg(locations.get(node.id));
      graph.append(svgElement(doc, "circle", {class: "oh-anchor", cx, cy, r: 4, "vector-effect": "non-scaling-stroke"}));
    }
    pins.replaceChildren(...mapNodes.map(node => {
      const [x, y] = locations.get(node.id);
      const item = el("button", "oh-pin");
      item.type = "button";
      item.dataset.node = node.id;
      item.dataset.kind = node.kind;
      item.dataset.hot = String(phase.node === node.id || node.active === true);
      item.setAttribute("aria-pressed", String(inspected === node.id));
      item.style.setProperty("--x", x + "%");
      item.style.setProperty("--y", y + "%");
      nodeStyle(node, item);
      item.append(el("span", "oh-pin-kind", node.kindLabel || ui.kind[node.kind] || ""),
        el("span", "oh-pin-name", node.label));
      if (node.detail) item.append(el("span", "oh-pin-detail", node.detail));
      item.title = node.label + (node.detail ? " · " + node.detail : "");
      return item;
    }));
  }

  function renderDetails(phase) {
    const mapNodes = phase.nodes || [];
    const nodeLabels = new Map(mapNodes.map(node => [node.id, node.label]));
    const list = el("ul", "oh-node-details");
    const ordered = [...mapNodes];
    if (inspected) {
      const index = ordered.findIndex(node => node.id === inspected);
      if (index > 0) ordered.unshift(...ordered.splice(index, 1));
    }
    const explicit = [];
    for (const node of ordered) {
      const record = el("li", "");
      const href = localHref(node.href) || byIdentity.get(node.identity)?.canonical?.href;
      if (href) explicit.push(href);
      const name = href ? link("ohm-combination-link", node.label, href) : el("strong", "", node.label);
      if (href) name.dataset.ozIntroContent = "";
      record.append(name);
      if (node.detail) record.append(doc.createTextNode(" · " + node.detail));
      list.append(record);
    }
    const topicHref = localHref(phase.topic?.href);
    if (topicHref && !explicit.includes(topicHref)) {
      const item = el("li", "");
      const anchor = link("ohm-combination-link", phase.topic.label, topicHref);
      anchor.dataset.ozIntroContent = "";
      item.append(anchor);
      list.append(item);
    }
    const connections = el("ul", "oh-connection-details");
    for (const edge of phase.edges || []) {
      if (!edge.label && !edge.state) continue;
      connections.append(el("li", "", [nodeLabels.get(edge.from), nodeLabels.get(edge.to)].filter(Boolean).join(rtl ? " ← " : " → ") +
        " · " + (edge.label || ui.state[edge.state] || "")));
    }
    const notes = (phase.notes || []).map(note => el("p", "oh-note", note));
    detailsBody.replaceChildren(...(list.children.length ? [list] : []),
      ...(connections.children.length ? [connections] : []), ...notes);
    details.hidden = !detailsBody.children.length;
  }

  function render() {
    const prop = propNow(), scenario = scenarioNow(), phase = phaseNow();
    if (shownProposition !== prop) {
      shownProposition = prop;
      renderProposition(prop);
    }
    if (shownScenario !== scenario) {
      shownScenario = scenario;
      renderScenario(scenario);
    }
    const mapIndex = Number.isInteger(phase.map) && phase.map >= 0 && phase.map < mapDeck.length ? phase.map : 0;
    if (shownMap !== mapIndex) {
      shownMap = mapIndex;
      graphic.style.backgroundImage = 'url("' + asset(mapDeck[mapIndex]) + '")';
      separateGraphic.style.backgroundImage = 'url("' + asset(mapDeck[(mapIndex + 2) % mapDeck.length]) + '")';
    }
    map.dataset.scope = phase.scope || "concept";
    map.toggleAttribute("data-single-map", phase.splitMap === false);
    map.dataset.map = String(mapIndex);
    root.dataset.hardcoreScenario = scenario.id;
    root.dataset.hardcoreStage = phaseTag(phase);
    const topicId = phase.topicId || phase.topic?.id || (typeof phase.topic === "string" ? phase.topic : "");
    if (topicId) root.dataset.hardcoreTopic = topicId;
    else delete root.dataset.hardcoreTopic;
    kicker.textContent = [ui.scope[map.dataset.scope], phase.context].filter(Boolean).join(" · ");
    enter.href = localHref(phase.enter?.href || prop.enter?.href) || "/app/";
    enter.textContent = phase.enter?.label || prop.enter?.label || ui.enter;
    const result = phase.outcome || {};
    const heading = result.title || scenario.label;
    const href = localHref(result.href);
    if (href) {
      const anchor = link("ohm-combination-link", heading, href);
      anchor.dataset.ozIntroContent = "";
      outcomeTitle.replaceChildren(anchor);
    } else outcomeTitle.textContent = heading;
    outcomeType.textContent = phase.stage?.label || ui.outcome;
    outcomeDetail.textContent = result.detail || "";
    outcomeDetail.hidden = !result.detail;
    renderPins(phase);
    renderDetails(phase);
    fitComposition();
    for (const step of stageButtons.children) {
      step.setAttribute("aria-pressed", String(step.dataset.hardcoreStageStep === phase.stage?.id));
    }
    syncPlay();
  }

  function announce(message = [propNow().label, scenarioNow().label, phaseNow().stage?.label].filter(Boolean).join(" · ")) {
    status.textContent = message;
  }

  function setPosition(prop, scenario, stage, event) {
    quietClock(false);
    remaining = 0;
    inspected = "";
    // Manual selections restart the visual cycle from the selected position,
    // retaining the original remaining proposition duration from that point.
    if (event || prop !== propositionIndex) resetScenarioCycle(scenario, stage);
    propositionIndex = prop;
    scenarioIndex = scenario;
    stageIndex = stage;
    render();
    if (event) announce();
    schedule();
    onChange();
  }

  function userSelection(event) {
    identity = "";
    lockUntil = 0;
    if (event?.isTrusted) globalThis.OZGTM?.track("scenario_select", {placement: "control"});
  }

  function manualProposition(delta, event) {
    userSelection(event);
    setPosition(modulo(propositionIndex + delta, propositions.length), 0, 0, event);
  }

  function manualScenario(delta, event) {
    userSelection(event);
    setPosition(propositionIndex, modulo(scenarioIndex + delta, propNow().scenarios.length), 0, event);
  }

  function manualStage(index, event) {
    userSelection(event);
    setPosition(propositionIndex, scenarioIndex, index, event);
  }

  function advance() {
    if (stageIndex + 1 < scenarioNow().phases.length) setPosition(propositionIndex, scenarioIndex, stageIndex + 1);
    else if (scenarioIndex + 1 < propNow().scenarios.length) setPosition(propositionIndex, scenarioIndex + 1, 0);
    else if (scenarioPass + 1 < propNow().passes) {
      scenarioPass++;
      setPosition(propositionIndex, repeatScenario, repeatStage);
    } else {
      resetScenarioCycle();
      if (Date.now() < lockUntil) setPosition(propositionIndex, 0, 0);
      else {
        identity = "";
        lockUntil = 0;
        setPosition((propositionIndex + 1) % propositions.length, 0, 0);
      }
    }
  }

  function flipPause() {
    paused = !paused;
    pauseChoice = paused;
    schedule();
    onChange();
  }

  function activeIdentity() {
    if (lockUntil > Date.now() && identity) return identity;
    const phase = phaseNow();
    return phase.identities?.find(id => byIdentity.has(id)) ||
      phase.nodes?.find(node => byIdentity.has(node.identity))?.identity || propNow().skin || "";
  }

  function canSelectIdentity(id) {
    return byIdentity.has(id) && propositions.some(prop=>prop.scenarios.some(entry=>entry.phases.some(phase=>phase.identities?.includes(id) || phase.nodes?.some(node=>node.identity===id))));
  }

  function selectIdentity(id) {
    if (!byIdentity.has(id)) return false;
    const sequence = [propositionIndex, ...propositions.map((_, i) => i).filter(i => i !== propositionIndex)];
    for (const at of sequence) {
      const prop = propositions[at];
      for (const [scenario, entry] of prop.scenarios.entries()) {
        const stage = entry.phases.findIndex(phase => phase.identities?.includes(id) ||
          phase.nodes?.some(node => node.identity === id));
        if (stage < 0) continue;
        identity = id;
        lockUntil = Date.now() + identityHold;
        setPosition(at, scenario, stage, true);
        return true;
      }
    }
    return false;
  }

  function read() {
    return {
      kind: "hardcore", id: propNow().id, scenario: scenarioNow().id, stage: phaseTag(phaseNow()), paused,
      pin: inspected, identity, lockUntil: lockUntil > Date.now() ? lockUntil : 0, details: details.open,
      scenarioPass, repeatScenario, repeatStage,
      remainingMs: timer ? Math.max(0, timerEnds - view.performance.now()) : remaining || phaseNow().ms,
    };
  }

  function restore(snapshot) {
    if (snapshot?.kind !== "hardcore") return false;
    const prop = propositions.findIndex(prop => prop.id === snapshot.id);
    if (prop < 0) return false;
    const scenario = propositions[prop].scenarios.findIndex(scenario => scenario.id === snapshot.scenario);
    if (scenario < 0) return false;
    const stage = propositions[prop].scenarios[scenario].phases.findIndex(phase => phaseTag(phase) === snapshot.stage);
    if (stage < 0) return false;
    quietClock(false);
    propositionIndex = prop;
    scenarioIndex = scenario;
    stageIndex = stage;
    // Backward-compatible with BASELINE-100 snapshots. Retain the exact pass
    // and repeat origin on new snapshots, and reject invalid saved positions.
    const savedScenario = snapshot.repeatScenario;
    const savedStage = snapshot.repeatStage;
    const validOrigin = Number.isInteger(savedScenario) && Number.isInteger(savedStage) &&
      savedScenario >= 0 && savedScenario <= scenario && savedStage >= 0 &&
      savedStage < (propNow().scenarios[savedScenario]?.phases.length || 0) &&
      (savedScenario !== scenario || savedStage <= stage);
    resetScenarioCycle(validOrigin ? savedScenario : scenario, validOrigin ? savedStage : stage);
    if (validOrigin && Number.isInteger(snapshot.scenarioPass) && snapshot.scenarioPass >= 0 && snapshot.scenarioPass < propNow().passes) {
      scenarioPass = snapshot.scenarioPass;
    }
    paused = media.matches || Boolean(snapshot.paused);
    pauseChoice = paused;
    inspected = (phaseNow().nodes || []).some(node => node.id === snapshot.pin) ? snapshot.pin : "";
    details.open = openDetail = Boolean(snapshot.details);
    identity = byIdentity.has(snapshot.identity) ? snapshot.identity : "";
    lockUntil = Math.min(Date.now() + identityHold, Math.max(0, Number(snapshot.lockUntil) || 0));
    remaining = Math.min(phaseNow().ms, duration(snapshot.remainingMs, phaseNow().ms));
    render();
    schedule();
    return true;
  }

  function fresh() {
    paused = media.matches;
    pauseChoice = null;
    identity = "";
    lockUntil = 0;
    details.open = openDetail = false;
    resetScenarioCycle();
    setPosition(0, 0, 0);
  }

  function setActive(value) {
    active = Boolean(value);
    if (!active) pointed = controlsFocused = false;
    else {
      // Scrolling out suspends the fold without moving keyboard focus. Restore
      // the existing interaction hold before restarting its independent clock.
      const focused = doc.activeElement;
      controlsFocused = root.contains(focused) &&
        (Boolean(focused?.matches?.("select")) || Boolean(focused?.closest?.(".oh-details")));
      fitComposition();
    }
    schedule();
  }

  listen(propSelect, "change", event => {
    const index = propositions.findIndex(prop => prop.id === propSelect.value);
    if (index < 0) return;
    userSelection(event);
    setPosition(index, 0, 0, event);
  });
  listen(scenarioSelect, "change", event => {
    const index = propNow().scenarios.findIndex(scenario => scenario.id === scenarioSelect.value);
    if (index < 0) return;
    userSelection(event);
    setPosition(propositionIndex, index, 0, event);
  });
  listen(stageButtons, "click", event => {
    const id = event.target.closest("[data-hardcore-stage-step]")?.dataset.hardcoreStageStep;
    const index = scenarioNow().phases.findIndex(phase => phase.stage?.id === id);
    if (id && index >= 0) manualStage(index, event);
  });
  listen(pins, "click", event => {
    const id = event.target.closest("[data-node]")?.dataset.node;
    const node = phaseNow().nodes?.find(node => node.id === id);
    if (node) inspectNode(node);
  });
  listen(details, "toggle", () => {
    openDetail = details.open;
    schedule();
    onChange();
  });
  listen(map, "pointerenter", event => {
    if (event.pointerType === "mouse" && event.target.closest?.(".oh-map")) {
      pointed = true;
      schedule();
    }
  });
  listen(map, "pointerleave", () => { pointed = false; schedule(); });
  listen(root, "focusin", event => {
    controlsFocused = event.target.matches("select") || Boolean(event.target.closest(".oh-details"));
    schedule();
  });
  listen(root, "focusout", event => {
    controlsFocused = event.relatedTarget?.matches?.("select") || Boolean(event.relatedTarget?.closest?.(".oh-details"));
    schedule();
  });
  listen(view, "resize", fitComposition);
  listen(doc, "visibilitychange", schedule);
  listen(media, "change", event => {
    paused = event.matches || pauseChoice === true;
    schedule();
    onChange();
  });
  doc.fonts.ready.then(() => { if (!signal.aborted) fitComposition(); });
  signal.addEventListener("abort", () => {
    quietClock(false);
    view.cancelAnimationFrame(frame);
    delete root.dataset.hardcoreReady;
  }, {once: true});
  if (!restore(opening)) render();
  root.dataset.hardcoreReady = "1";
  return {read, restore, fresh, setActive, canSelectIdentity, selectIdentity, activeIdentity, tickerHost};
}

/* OZ resource 104 */
