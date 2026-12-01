export default function({document,window,addEventListener,requestAnimationFrame,ResizeObserver,setTimeout}){
(() => {
  const normalize = text => String(text ?? '').trim().replace(/\s+/g,' ');
  const config = () => window.OZEditionData;
  const text = (source, values = {}) => {
    const key = normalize(source);
    const messages = window.OZLanguageMessages;
    const pattern = Object.hasOwn(messages ?? {},key) ? messages[key] : source;
    return String(pattern ?? '').replace(/\{([a-zA-Z][\w]*)\}/g,(match,name) =>
      Object.hasOwn(values,name) ? String(values[name]) : match);
  };
  const href = source => {
    if (!config() || !source?.startsWith('/') || source.startsWith('//')
      || /^\/(?:app|assets|lenses)(?:\/|$)|^\/(?:favicon\.ico|network\.json)(?:$|[?#])/.test(source)) return source;
    const u = new URL(source,location.origin);
    const resolved = Object.hasOwn(config().routes,u.pathname) ? config().routes[u.pathname] : null;
    return resolved ? resolved+u.search+(config().substitutions.includes(u.pathname)?'':u.hash) : null;
  };
  const topic = name => Object.hasOwn(window.OZTopicIds ?? {},name) ? window.OZTopicIds[name] : undefined;
  const labels = ['aria-label','aria-description','placeholder','title','alt'];
  const markup = value => {
    if (!config()) return value;
    const template = document.createElement('template');
    template.innerHTML = value;
    const root = template.content;
    for (const el of root.querySelectorAll('a[href]')) {
      const target = href(el.getAttribute('href'));
      if (target === null) {
        el.removeAttribute('href');
        el.removeAttribute('data-scenario-select');
        el.setAttribute('aria-disabled','true');
      } else el.setAttribute('href',target);
    }
    for (const el of root.querySelectorAll(labels.map(key=>'['+key+']').join(','))) {
      if (el.closest('[translate="no"]')) continue;
      for (const name of labels) {
        if (el.hasAttribute(name)) el.setAttribute(name,text(el.getAttribute(name)));
      }
    }
    const walk = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode;
      if (!node.parentElement?.closest('[translate="no"],textarea,script,style')) {
        const source = node.nodeValue, key = normalize(source);
        const translated = text(key);
        if (key !== translated) node.nodeValue = source.match(/^\s*/)[0]+translated+source.match(/\s*$/)[0];
      }
    }
    return template.innerHTML;
  };
  window.OZSite = Object.freeze({text,href,markup,topic});
})();
document.addEventListener('click',event=>{
  const choice=event.target.closest('.oz-edition-picker [data-edition]');
  if(choice) { /* The shared language control commits explicit selections. */ }
  else if(!event.target.closest('.oz-edition-picker')) document.querySelector('.oz-edition-picker')?.removeAttribute('open');
});
document.addEventListener('keydown',event=>{
  const picker=document.querySelector('.oz-edition-picker[open]');
  if(picker && event.key==='Escape'){picker.open=false;picker.querySelector('summary').focus();}
});

}

/* OZ resource 060 */
