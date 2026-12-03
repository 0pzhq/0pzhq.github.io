// INTRO route selection shares the public website's established locale paths.
import {PATHS} from "./language-entry.mjs";

const homePaths = new Set(Object.values(PATHS));
const introPaths = new Set([...homePaths].map(path => path + "intro/"));
export const INTRO_SEEN_KEY = "oz_intro_seen";
let seenInDocument = false;

export function explicitHome(url) {
  return homePaths.has(url.pathname) && url.searchParams.get("oz_home") === "1";
}

export function isIntro(path) {
  return introPaths.has(path);
}

export function shouldIntroduce(url) {
  if (seenInDocument || !homePaths.has(url.pathname) || url.hash || explicitHome(url)) return false;
  try { return localStorage.getItem(INTRO_SEEN_KEY) !== "1"; }
  catch { return true; }
}

export function introDestination(home) {
  const target = new URL(home);
  target.pathname += "intro/";
  return target;
}

export function rememberIntro(shell) {
  if (!shell.querySelector('[data-oz-intro][data-oz-intro-ready="1"]')) return false;
  seenInDocument = true;
  try {
    if (localStorage.getItem(INTRO_SEEN_KEY) !== "1") localStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {}
  return true;
}
/* OZ resource 091 */
