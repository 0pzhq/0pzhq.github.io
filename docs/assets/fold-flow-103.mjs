/* One continuous page: Easy, the original Expert engine, then the original content. */
export function attachFoldFlow({root, easy, expert, signal, onChange, onApproach}) {
  if (!root || !easy || !expert || signal?.aborted) return {isExpertActive: () => false, refresh() {}};
  const doc = root.ownerDocument, view = doc.defaultView;
  const arrow = easy.querySelector('[data-oz-fold-more]');
  const media = view.matchMedia('(prefers-reduced-motion: reduce)');
  let active = false, approached = false, frame = 0, finishScroll;
  root.dataset.ozFoldActive = 'easy';

  const listen = (node, type, fn, options = {}) => node?.addEventListener(type, fn, {...options, signal});
  const available = () => root.isConnected && !signal?.aborted && !doc.hidden &&
    !root.closest('[hidden], [data-oz-pnb-staging]') && doc.documentElement.dataset.ozSurface !== 'client';
  function headerOffset() {
    const mast = doc.querySelector('body > [data-oz-pnb]') || root.querySelector('[data-oz-pnb]');
    if (!mast) return 0;
    const position = view.getComputedStyle(mast).position;
    if (position !== 'fixed' && position !== 'sticky') return 0;
    return Math.max(0, Math.min(mast.getBoundingClientRect().bottom, view.innerHeight / 3));
  }
  function approach() {
    if (approached || !available()) return;
    approached = true;
    onApproach?.();
  }
  function measure() {
    if (!available()) return false;
    const bounds = expert.getBoundingClientRect(), easyBounds = easy.getBoundingClientRect();
    const top = headerOffset(), bottom = view.innerHeight;
    if (bounds.top < bottom + 360 && bounds.bottom > top - 360) approach();
    if (bounds.bottom <= top || bounds.top >= bottom || !bounds.height) return false;
    const focused = doc.activeElement;
    if (focused !== expert && expert.contains(focused)) return true;
    // The section at the reading line owns the PNB. A sliver of the next fold
    // does not take over while the visitor is still reading Easy.
    const readingLine = top + (bottom - top) * .4;
    return bounds.top <= readingLine || easyBounds.bottom <= top;
  }
  function refresh() {
    if (frame) view.cancelAnimationFrame(frame);
    frame = 0;
    const next = measure();
    if (next === active) return;
    active = next;
    root.dataset.ozFoldActive = active ? 'expert' : 'easy';
    onChange?.();
  }
  function queue() {
    if (!frame && !signal?.aborted) frame = view.requestAnimationFrame(refresh);
  }
  listen(view, 'scroll', queue, {passive: true});
  listen(view, 'resize', queue, {passive: true});
  listen(doc, 'visibilitychange', queue);
  listen(root, 'focusin', queue);
  listen(root, 'focusout', queue);

  const observer = typeof view.IntersectionObserver === 'function'
    ? new view.IntersectionObserver(queue, {rootMargin: '360px 0px', threshold: [0, .1, .5, 1]}) : null;
  observer?.observe(expert);
  observer?.observe(easy);
  // A PNB destination is prepared offscreen before its atomic canvas commit.
  // Recheck when staging ends, without taking ownership of the route lifecycle.
  const stageObserver = new view.MutationObserver(queue);
  stageObserver.observe(root, {attributes: true, attributeFilter: ['hidden', 'data-oz-pnb-staging']});
  stageObserver.observe(doc.documentElement, {attributes: true, attributeFilter: ['data-oz-surface']});

  // Keep the transition object in the current Easy palette. The text remains
  // readable inside the striped shaft while each existing scene changes skin.
  const palette = easy.querySelector('[data-home="spread"]') || easy;
  function tint() {
    if (!arrow || signal?.aborted) return;
    const style = view.getComputedStyle(palette);
    for (const [name, source, fallback] of [
      ['--oz-flow-paper', '--ex-paper', '#19282f'],
      ['--oz-flow-ink', '--ex-ink', '#f1eedb'],
      ['--oz-flow-accent', '--ex-accent', '#d8c17e'],
    ]) {
      const value = style.getPropertyValue(source).trim() || fallback;
      arrow.style.setProperty(name, value);
      easy.style.setProperty(name, value);
    }
  }
  const paletteObserver = new view.MutationObserver(() => {
    // easy can itself be the palette; only the arrow inherits values in that case.
    if (palette !== easy) tint();
  });
  paletteObserver.observe(palette, {attributes: true, attributeFilter: ['style', 'data-art']});
  tint();

  function stopPendingScroll() {
    finishScroll?.();
    finishScroll = undefined;
  }
  listen(arrow, 'click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !available()) return;
    event.preventDefault();
    stopPendingScroll();
    approach();
    expert.style.setProperty('--oz-flow-scroll-offset', `${headerOffset() + 12}px`);
    if (!expert.hasAttribute('tabindex')) expert.tabIndex = -1;
    const focus = () => {
      if (available() && expert.isConnected) {
        expert.focus({preventScroll: true});
        refresh();
      }
    };
    if (media.matches) {
      expert.scrollIntoView({behavior: 'instant', block: 'start'});
      focus();
      return;
    }
    let timeout;
    const cleanup = () => {
      view.clearTimeout(timeout);
      doc.removeEventListener('scrollend', done);
      view.removeEventListener('wheel', cancel);
      view.removeEventListener('touchstart', cancel);
      view.removeEventListener('keydown', cancel);
      if (finishScroll === cleanup) finishScroll = undefined;
    };
    const done = () => { cleanup(); focus(); };
    const cancel = () => cleanup();
    finishScroll = cleanup;
    doc.addEventListener('scrollend', done, {once: true, signal});
    view.addEventListener('wheel', cancel, {once: true, passive: true, signal});
    view.addEventListener('touchstart', cancel, {once: true, passive: true, signal});
    view.addEventListener('keydown', cancel, {once: true, signal});
    timeout = view.setTimeout(done, 1000);
    expert.scrollIntoView({behavior: 'smooth', block: 'start'});
  });

  signal?.addEventListener('abort', () => {
    view.cancelAnimationFrame(frame);
    stopPendingScroll();
    observer?.disconnect();
    stageObserver.disconnect();
    paletteObserver.disconnect();
  }, {once: true});
  queue();
  return {
    // Fresh geometry also supports synchronous staged-route finalization.
    isExpertActive() { return measure(); },
    refresh,
  };
}

/* OZ resource 103 */
