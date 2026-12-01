/* OZ-042. Translate presentation only. Canonical topic IDs and control values stay unchanged. */
export default function({document,window}) {
  const cfg=window.OZEditionData;
  const messages=window.OZLanguageMessages||{};
  const normalized=Object.create(null);
  const norm=s=>String(s??'').replace(/\s+/g,' ').trim();
  for(const [key,value] of Object.entries(messages)) normalized[norm(key).toLocaleLowerCase('en')]=value;
  const text=(source,values={})=>{
    const key=norm(source);
    const value=Object.hasOwn(messages,key)?messages[key]:normalized[key.toLocaleLowerCase('en')]??source;
    return String(value??'').replace(/\{([a-zA-Z][\w]*)\}/g,(match,name)=>Object.hasOwn(values,name)?String(values[name]):match);
  };
  const href=source=>{
    if(!source?.startsWith('/')||source.startsWith('//')||/^\/(?:app|assets|lenses|oz-031)(?:\/|$)|^\/(?:favicon\.ico|network\.json)(?:$|[?#])/.test(source))return source;
    const url=new URL(source,location.origin);
    const resolved=cfg?.routes?.[url.pathname];
    return resolved?resolved+url.search+url.hash:source;
  };
  const attributes=['aria-label','aria-description','placeholder','title','alt','data-question','data-title','data-oz-collect-label','data-explanation','data-invitation'];
  const ignored=el=>el?.closest?.('[translate="no"],[data-private-ui],script,style');
  function translateNode(node){
    if(!node?.parentElement||ignored(node.parentElement)||node.parentElement.closest('textarea'))return;
    const old=node.nodeValue,key=norm(old);if(!key)return;
    const value=text(key);
    if(value!==key)node.nodeValue=old.match(/^\s*/)[0]+value+old.match(/\s*$/)[0];
  }
  function translateElement(el){
    if(ignored(el))return;
    for(const key of attributes)if(el.hasAttribute(key)){
      const before=el.getAttribute(key),after=text(before);
      if(before!==after)el.setAttribute(key,after);
    }
    for(const key of ['href','data-href'])if(!el.closest('.oz-edition-picker')&&el.hasAttribute(key)){
      const before=el.getAttribute(key),after=href(before);
      if(before!==after)el.setAttribute(key,after);
    }
  }
  function translateTree(root){
    if(root.nodeType===3){translateNode(root);return;}
    if(root.nodeType===1){if(ignored(root))return;translateElement(root);}
    for(const el of root.querySelectorAll?.('*')||[])translateElement(el);
    const walker=globalThis.document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())translateNode(walker.currentNode);
    for(const template of root.querySelectorAll?.('template')||[])translateTree(template.content);
  }
  const markup=value=>{
    const template=globalThis.document.createElement('template');template.innerHTML=value;
    translateTree(template.content);return template.innerHTML;
  };
  const topic=name=>Object.hasOwn(window.OZTopicIds??{},name)?window.OZTopicIds[name]:undefined;
  window.OZSite=Object.freeze({text,href,markup,topic});
  document.addEventListener('click',event=>{
    if(!event.target.closest?.('.oz-edition-picker'))document.querySelector('.oz-edition-picker')?.removeAttribute('open');
  });
  document.addEventListener('keydown',event=>{
    const picker=document.querySelector('.oz-edition-picker[open]');
    if(picker&&event.key==='Escape'){picker.open=false;picker.querySelector('summary')?.focus();}
  });
  // The page anchor must be replaced on navigation, including the standalone 404.
  const page=document.querySelector('.oz32-page')||document.querySelector('main')||document.body.firstElementChild;
  translateTree(document.body);
  if(cfg?.language==='en')return;
  const observer=new MutationObserver(records=>{
    if(!page?.isConnected){observer.disconnect();return;}
    for(const record of records){
      if(record.type==='characterData')translateNode(record.target);
      else if(record.type==='attributes')translateElement(record.target);
      else for(const node of record.addedNodes)if(page.contains(node))translateTree(node);
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
}

/* OZ resource 060 */
