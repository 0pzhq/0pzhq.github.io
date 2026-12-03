import {allocateTerritories,measureVariants} from '../discovery106/spatial.mjs';
import {stageFor} from '../../oz-031/oz-pnb-stage.mjs';

/* Native discovery composition. The existing renderer owns every piece of copy,
   clock, link and handler. This module owns the space between those pieces. */
export function composeDiscovery(home, {signal, master, page, pinned}) {
  const doc=home.ownerDocument, view=doc.defaultView;
  const spread=home.querySelector('[data-home="spread"]');
  const find=name=>home.querySelector(`[data-home="${name}"]`);
  const left=spread.querySelector('.ohm-stage'), right=spread.querySelector('.ohm-scene');
  const expression=find('expression'), word=find('word'), title=find('scene-title'), strap=find('strap');
  const doors=find('scene-menu'), cases=find('scene-cases'), combination=find('scene-combination');
  const invitation=find('role-bridge'), more=left.querySelector('.ohm-more');
  const eyebrow=right.querySelector('.ohm-eyebrow'), body=find('scenario-body');
  const proposition=doc.createElement('div');proposition.className='oz106-proposition';
  for(const element of [eyebrow,title,body])if(element)proposition.append(element);
  left.prepend(proposition);
  const definition=doc.createElement('p');definition.className='oz106-role-definition';
  const story=home.querySelector('#role-story h2');
  if(pinned&&story?.textContent.trim()){definition.textContent=story.textContent.trim();expression.after(definition);}
  if(doors)left.append(doors);
  if(more)left.append(more);
  if(combination)right.prepend(combination);
  spread.dataset.discovery106='regular';
  const continuousFold=spread.closest('[data-oz-fold-easy]');
  if(continuousFold)continuousFold.dataset.discovery106Flow='true';
  let current=null, frame=0, observedWidth=0;
  const measured=new Map();
  const metrics=()=>{
    const mast=doc.querySelector('body > [data-oz-pnb]')||home.querySelector('[data-oz-pnb]');
    const header=Math.ceil(mast?.getBoundingClientRect().height||parseFloat(view.getComputedStyle(doc.documentElement).getPropertyValue('--pnb-height'))||95);
    const origin=spread.getBoundingClientRect().top+view.scrollY;
    const top=Math.max(0,header-(origin<180?origin:0));
    const height=Math.max(300,view.innerHeight-(origin<180?origin:0));
    spread.style.setProperty('--oz106-header',`${top}px`);
    spread.style.setProperty('--oz106-height',`${height}px`);
    return {header:top,height};
  };
  function textHeight(element,strings,width) {
    if(!element||!strings.length)return 0;
    if(!(width>0)){
      const parent=element.parentElement,style=view.getComputedStyle(parent);
      width=element.clientWidth||parent.clientWidth-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0);
    }
    if(!(width>0))return 0;
    const probe=element.cloneNode(false);
    probe.removeAttribute('id');probe.removeAttribute('data-home');
    probe.setAttribute('aria-hidden','true');
    probe.style.cssText=`position:absolute!important;inset:0 auto auto 0!important;visibility:hidden!important;pointer-events:none!important;transform:none!important;translate:none!important;max-width:none!important;width:${Math.max(1,width)}px!important;min-height:0!important;height:auto!important;margin:0!important;contain:layout style!important;`;
    element.parentElement.append(probe);
    let height=0;
    for(const value of new Set(strings.filter(Boolean))){
      if(typeof value==='string')probe.textContent=value;
      else {
        const heading=doc.createElement('strong');heading.textContent=value.title;probe.replaceChildren(heading);
        if(value.body&&value.body!==value.title){const paragraph=doc.createElement('span');paragraph.textContent=value.body;probe.append(paragraph);}
      }
      // Layout height excludes the authored rotation inherited from an ancestor.
      // The expression's geometric overhang is handled separately below.
      height=Math.max(height,probe.offsetHeight);
    }
    probe.remove();return Math.ceil(height);
  }
  function envelopes() {
    // Preserve the authored name while keeping its generated punctuation with
    // the final letter when a long localized label almost fills the line.
    word.style.removeProperty('font-size');
    const nameText=word.querySelector('.oz088-identity-link')?.lastChild;
    if(nameText?.nodeType===3&&/[.。।]$/.test(nameText.data)&&nameText.length>1){
      const size=parseFloat(view.getComputedStyle(word).fontSize),range=doc.createRange();
      const orphaned=()=>{
        range.setStart(nameText,nameText.length-1);range.setEnd(nameText,nameText.length);
        const punctuation=range.getBoundingClientRect();
        range.setStart(nameText,nameText.length-2);range.setEnd(nameText,nameText.length-1);
        return Math.abs(punctuation.y-range.getBoundingClientRect().y)>size*.6;
      };
      if(orphaned())for(const factor of [.98,.96,.94,.92]){
        word.style.setProperty('font-size',size*factor+'px','important');
        if(!orphaned())break;
      }
    }
    const scene=current, variants=[scene.right,...scene.right.variants||[]];
    const contextual=page?.expressions[scene.id]?.map(entry=>page.units[entry.scenario]);
    const heading=contextual?contextual.map(entry=>entry.title):variants.map(entry=>entry.headline||scene.right.headline);
    const bodyCopies=contextual?.map(entry=>entry.body)||[];
    const titleHeight=textHeight(title,heading,title.clientWidth);
    const strapHeight=textHeight(strap,scene.left.slogans,Math.max(1,expression.clientWidth*.92));
    title.style.setProperty('--oz106-envelope',titleHeight+'px');
    strap.style.setProperty('--oz106-envelope',strapHeight+'px');
    // A tilted identity owns its transformed bounds, including a longest-copy
    // slogan envelope. Reserve its overhang rather than letting it cross the next item.
    expression.style.setProperty('--oz106-rotation-space',Math.ceil(Math.max(0,(expression.getBoundingClientRect().height-expression.offsetHeight)/2))+'px');
    if(body)body.style.setProperty('--oz106-envelope',textHeight(body,bodyCopies,body.clientWidth)+'px');
    const children=[...cases.children];
    const authored=contextual?page.expressions[scene.id].map(entry=>entry.editorial.map(id=>page.units[id])):variants.map(entry=>entry.useCases||scene.right.useCases);
    // Reserve the largest authored set, not the sum of unrelated alternatives.
    let casesHeight=0;
    const gap=parseFloat(view.getComputedStyle(cases).rowGap)||0;
    if(children.length){
      for(const set of authored){
        let height=0;
        for(const item of set){
          const sample=children[0].matches('a')?children[0]:children[0].querySelector('.ohm-case');
          height+=textHeight(sample,[item.text||item],sample.clientWidth);
        }
        casesHeight=Math.max(casesHeight,height+Math.max(0,set.length-1)*gap);
      }
    }
    cases.style.setProperty('--oz106-envelope',Math.ceil(casesHeight)+'px');
    const combined=variants.map(entry=>entry.combination||scene.right.combination).filter(Boolean);
    const comboStrong=combination?.querySelector('strong');
    if(comboStrong){const comboLabel=combination.querySelector('.ohm-combination-label');const maxStrong=textHeight(comboStrong,combined.map(entry=>entry.text),comboStrong.clientWidth);const maxLabel=textHeight(comboLabel,combined.map(entry=>entry.label),comboLabel?.clientWidth||comboStrong.clientWidth);combination.style.setProperty('--oz106-envelope',(maxStrong+maxLabel+10)+'px');}
    const demand=column=>[...column.children].filter(element=>!element.hidden&&view.getComputedStyle(element).display!=='none').reduce((sum,element)=>sum+element.getBoundingClientRect().height,0)*column.clientWidth;
    return {left:demand(left),right:demand(right)};
  }
  function fit() {
    // A prepared PNB route is connected but still lives in an invisible shadow
    // surface. Its measurements must never become the committed fold's cache.
    if(signal.aborted||!spread.isConnected||!current||stageFor(home)||home.closest('[hidden]')||!spread.clientWidth||view.getComputedStyle(spread).visibility==='hidden')return;
    // The committed route can precede its new document stylesheet. Wait for
    // the imported discovery rules and block metrics before reserving text.
    const style=view.getComputedStyle(spread),sample=cases.querySelector('.ohm-case');
    if(!style.getPropertyValue('--oz106-gap').trim()||style.display!=='grid'||view.getComputedStyle(cases).display!=='grid'||sample&&!sample.clientWidth)return;
    const {height,header}=metrics();
    if(view.innerWidth<=760){spread.style.setProperty('--oz106-scale','1');spread.style.setProperty('--oz106-left','1fr');spread.style.setProperty('--oz106-right','1fr');envelopes();return;}
    const base=view.getComputedStyle(spread),padding=parseFloat(base.paddingTop)+parseFloat(base.paddingBottom);
    const available=height-padding;
    const key=[current.id,Math.round(spread.clientWidth),height,header].join(':');
    if(measured.has(key)){
      const values=measured.get(key);for(const [name,value]of Object.entries(values))spread.style.setProperty(name,value);
      envelopes();
      // A font/style or authored variant may change the real envelope without
      // changing the viewport key. Reuse only a composition that still fits.
      if(Math.max(left.scrollHeight,right.scrollHeight)<=available+1)return;
      measured.delete(key);
    }
    spread.style.setProperty('--oz106-scale','1');
    spread.style.setProperty('--oz106-left','1.04fr');spread.style.setProperty('--oz106-right','1fr');
    const demand=envelopes();
    const partition=allocateTerritories({width:spread.clientWidth,height:height-header,leftDemand:Math.max(1,demand.left),rightDemand:Math.max(1,demand.right),family:current.family});
    const split=Math.max(.43,Math.min(.58,partition.split));
    spread.style.setProperty('--oz106-left',`${split}fr`);spread.style.setProperty('--oz106-right',`${1-split}fr`);
    spread.dataset.spatialAllocation='weighted';
    spread.style.setProperty('--oz106-seam-top',`${partition.top*100}%`);spread.style.setProperty('--oz106-seam-bottom',`${partition.bottom*100}%`);
    for(const scale of [1,.94,.88,.82,.76,.70,.64,.58]){
      spread.style.setProperty('--oz106-scale',String(scale));
      envelopes();
      if(Math.max(left.scrollHeight,right.scrollHeight)<=available+1)break;
    }
    measured.set(key,Object.fromEntries(['--oz106-scale','--oz106-left','--oz106-right'].map(name=>[name,spread.style.getPropertyValue(name)])));
    if(measured.size>150)measured.delete(measured.keys().next().value);
  }
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(fit);};
  const resize=new ResizeObserver(()=>{if(Math.abs(spread.clientWidth-observedWidth)>1){observedWidth=spread.clientWidth;queue();}});resize.observe(spread);
  view.addEventListener('resize',queue,{signal});
  view.addEventListener('oz:website-position',()=>{measured.clear();queue();},{signal});
  doc.addEventListener('load',event=>{if(event.target?.matches?.('link[rel~="stylesheet"]')){measured.clear();queue();}},{capture:true,signal});
  doc.fonts.ready.then(()=>{if(!signal.aborted){measured.clear();queue();}});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);resize.disconnect();},{once:true});
  return {
    update(scene){
      current=scene;
      if(invitation){if(scene.family==='moods')left.insertBefore(invitation,doors||more);else right.prepend(invitation);}
      if(eyebrow){eyebrow.hidden=scene.family!=='intentions';if(scene.family==='intentions')eyebrow.textContent=master.ui.pnbPrefixes?.intentions||eyebrow.textContent;}
      queue();
    },
    fit:queue
  };
}

export function composeIntro(root,{signal,data}) {
  const doc=root.ownerDocument, view=doc.defaultView, fold=root.querySelector('.oi-fold');
  const introduction=root.querySelector('.oi-intro'), map=root.querySelector('.oi-map');
  const self=doc.createElement('div');self.className='oi-self';introduction.before(self);self.append(introduction);
  const identities=doc.createElement('div');identities.className='oi-identities';
  for(const name of ['role','intention','mood'])identities.append(root.querySelector('.oi-marker.oi-'+name));
  self.append(identities);
  const places=doc.createElement('div');places.className='oi-places';
  for(const name of ['topic','geo'])places.append(map.querySelector('.oi-marker.oi-'+name));
  map.append(places);
  const actions=doc.createElement('div');actions.className='oi-discovery-actions';
  actions.append(introduction.querySelector('.oi-cta'),root.querySelector('.oi-skin-controls'));
  map.append(actions);
  const network=map.querySelector('.oi-network');fold.prepend(network);
  const progress=introduction.querySelector('.oi-benefit-progress');self.append(progress);
  root.dataset.discovery106='intro';
  const point=root.querySelector('.oi-point'), paths=[...network.querySelectorAll('[data-edge]')],dots=[...network.querySelectorAll('[data-node]')];
  let frame=0;const arrangements=new Map();
  function reserve(){
    const scene=data.benefits.find(item=>item.id===root.dataset.benefit);if(!scene)return;
    for(const field of ['role','intention','mood']){
      const description=root.querySelector('.oi-marker.oi-'+field+' .oi-desc');
      measureVariants(description,scene.examples.map(example=>data.descriptions[field][example[field]]),{reserve:true});
    }
    measureVariants(root.querySelector('.oi-meeting p'),scene.examples.map(example=>example.scenario),{reserve:true});
    const lines=Math.max(...scene.examples.map(example=>example.headline.length));
    root.querySelector('.oi-meeting h2').style.minHeight=(lines*1.08)+'em';
  }
  function arrange() {
    if(signal.aborted||!root.isConnected||stageFor(root)||root.closest('[hidden]')||!fold.clientWidth||view.getComputedStyle(root).visibility==='hidden')return;
    const mast=doc.querySelector('body > [data-oz-pnb]')||root.closest('.oz32-page')?.querySelector('[data-oz-pnb]');
    root.style.setProperty('--oi106-header',Math.ceil(mast?.getBoundingClientRect().height||95)+'px');
    const key=[root.dataset.benefit,view.innerWidth,view.innerHeight].join(':');
    if(view.innerWidth>860&&!arrangements.has(key)){
      root.style.setProperty('--oi106-scale','1');root.style.setProperty('--oi106-self','.47fr');root.style.setProperty('--oi106-discovery','.53fr');reserve();
      const naturalHeight=column=>{const children=[...column.children].filter(el=>{const style=view.getComputedStyle(el);return style.display!=='none'&&!['absolute','fixed'].includes(style.position);});return children.reduce((sum,el)=>sum+el.getBoundingClientRect().height,0)+Math.max(0,children.length-1)*(parseFloat(view.getComputedStyle(column).rowGap)||0);};
      const demand=column=>naturalHeight(column)*column.clientWidth;
      const partition=allocateTerritories({width:fold.clientWidth,height:fold.clientHeight,leftDemand:demand(self),rightDemand:demand(map),family:'intentions'});
      root.style.setProperty('--oi106-self',Math.max(.42,Math.min(.54,partition.split))+'fr');
      root.style.setProperty('--oi106-discovery',(1-Math.max(.42,Math.min(.54,partition.split)))+'fr');
      const available=view.innerHeight-parseFloat(view.getComputedStyle(fold).paddingTop)-parseFloat(view.getComputedStyle(fold).paddingBottom);
      for(const scale of [1,.94,.88,.82,.76]){
        root.style.setProperty('--oi106-scale',String(scale));reserve();
        if(Math.max(naturalHeight(self),naturalHeight(map))<=available+2)break;
      }
      arrangements.set(key,Object.fromEntries(['--oi106-scale','--oi106-self','--oi106-discovery'].map(name=>[name,root.style.getPropertyValue(name)])));
    }else if(view.innerWidth>860){for(const [name,value]of Object.entries(arrangements.get(key)))root.style.setProperty(name,value);reserve();}
    else {root.style.setProperty('--oi106-scale','1');reserve();}
    const bounds=fold.getBoundingClientRect(), target=point.getBoundingClientRect();
    network.setAttribute('viewBox',`0 0 ${bounds.width} ${bounds.height}`);
    const tx=target.left+target.width/2-bounds.left,ty=target.top+target.height/2-bounds.top;
    const sources=['mood','intention','role','topic','geo'].map(name=>root.querySelector('.oi-marker.oi-'+name));
    sources.forEach((source,i)=>{
      const box=source.getBoundingClientRect(),rtl=getComputedStyle(root).direction==='rtl';
      const x=(rtl?box.left:box.right)-bounds.left+(rtl?-12:12),y=box.top+box.height/2-bounds.top;
      paths[i]?.setAttribute('d',`M ${x} ${y} C ${x+(tx-x)*.5} ${y}, ${tx-(tx-x)*.15} ${ty}, ${tx} ${ty}`);
      dots[i]?.setAttribute('cx',x);dots[i]?.setAttribute('cy',y);
    });
    for(const ellipse of network.querySelectorAll('ellipse')){ellipse.setAttribute('cx',tx);ellipse.setAttribute('cy',ty);}
  }
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(arrange);};
  view.addEventListener('resize',queue,{signal});
  view.addEventListener('oz:website-position',()=>{arrangements.clear();queue();},{signal});
  doc.fonts.ready.then(()=>{arrangements.clear();queue();});
  signal.addEventListener('abort',()=>cancelAnimationFrame(frame),{once:true});
  return {update:queue};
}

/* OZ resource 106 */
