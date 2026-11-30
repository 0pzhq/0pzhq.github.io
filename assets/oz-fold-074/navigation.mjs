// The site router scrolls to in-page fragments. For this reading link, also put
// keyboard and assistive-technology focus at the start of the editorial section.
export default function mountFoldReadingLink({ document, signal }) {
  const link = document.querySelector('[data-oz074-read]');
  const section = document.getElementById('editorial-content');
  if (!link || !section) return;
  link.addEventListener('click', event => {
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      section.focus({ preventScroll: true });
    }
  }, { signal });
}
/* OZ resource 074 */
