// Runs only on direct homepage documents, before the website commits a route.
import {resolveHomepageLanguage} from "./language-entry.mjs";
import {introDestination, shouldIntroduce} from "./intro-route.mjs";

const root = document.documentElement;
const arrival = new URL(location.href);
const backForward = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
try {
  if (!backForward && shouldIntroduce(arrival)) {
    const {url} = await resolveHomepageLanguage(arrival);
    location.replace(introDestination(url));
  } else {
    root.removeAttribute("data-oz-intro-pending");
    await import("/_oz/boot.mjs");
  }
} catch (error) {
  root.removeAttribute("data-oz-intro-pending");
  console.warn("OZ homepage entry", error);
  await import("/_oz/boot.mjs");
}
/* OZ resource 091 */
