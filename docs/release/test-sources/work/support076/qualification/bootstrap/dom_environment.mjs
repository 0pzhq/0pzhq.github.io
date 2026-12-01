// A deliberately limited, dependency-free DOM for ownership and state contract tests.
// Geometry is a controlled fixture. This is NOT a browser renderer or visual proof.
const splitTop=(s,separator=',')=>{let a=[],buf='',level=0;for(const c of s){if(c==='['||c==='(')level++;if(c===']'||c===')')level--;if(c===separator&&!level){a.push(buf.trim());buf='';}else buf+=c;}if(buf.trim())a.push(buf.trim());return a;};
class Events {
 constructor(){this.listeners=new Map();}
 addEventListener(type,handler,options={}){const list=this.listeners.get(type)||[];list.push({handler,options});this.listeners.set(type,list);}
 removeEventListener(type,handler){this.listeners.set(type,(this.listeners.get(type)||[]).filter(x=>x.handler!==handler));}
 dispatchEvent(e){
  if(!e.target)Object.defineProperty(e,'target',{configurable:true,value:this});
  const path=[];for(let n=this;n;n=n.parentNode)path.push(n);
  Object.defineProperty(e,'composedPath',{configurable:true,value:()=>path});
  const fire=(node,capture)=>{Object.defineProperty(e,'currentTarget',{configurable:true,value:node});for(const item of [...node.listeners.get(e.type)||[]]){if(!!(item.options===true||item.options?.capture)!==capture)continue;item.handler.call(node,e);if(item.options?.once)node.removeEventListener(e.type,item.handler);}};
  for(const node of path.slice(1).reverse()){fire(node,true);if(e.cancelBubble)break;}
  if(!e.cancelBubble){fire(this,true);fire(this,false);this['on'+e.type]?.(e);}
  if(e.bubbles&&!e.cancelBubble)for(const node of path.slice(1)){fire(node,false);if(e.cancelBubble)break;}
  return !e.defaultPrevented;
 }
}
class Style {
 constructor(){this.values=new Map();}
 get length(){return this.values.size;}
 [Symbol.iterator](){return this.values.keys();}
 setProperty(k,v){this.values.set(k,String(v));}
 getPropertyValue(k){return this.values.get(k)||'';}
 removeProperty(k){const old=this.getPropertyValue(k);this.values.delete(k);return old;}
}
function simple(el,selector){
 selector=selector.trim();if(selector==='*')return true;if(selector===':scope')return true;
 let okay=true;
 selector=selector.replace(/:(not|is|where)\(([^()]*)\)/g,(_,kind,inner)=>{const result=splitTop(inner).some(s=>matches(el,s));if(kind==='not'?result:!result)okay=false;return '';});
 selector=selector.replace(/\[([^\]]+)\]/g,(_,raw)=>{const m=/^([^\s=~|^$*]+)\s*(?:(\^=|\$=|\*=|~=|=)\s*["']?(.*?)["']?)?$/.exec(raw);if(!m){okay=false;return '';}const [,k,op,value]=m,actual=el.getAttribute(k);if(actual===null)okay=false;else if(op==='='&&actual!==value)okay=false;else if(op==='^='&&!actual.startsWith(value))okay=false;else if(op==='$='&&!actual.endsWith(value))okay=false;else if(op==='*='&&!actual.includes(value))okay=false;else if(op==='~='&&!actual.split(/\s+/).includes(value))okay=false;return '';});
 selector=selector.replace(/:empty/g,()=>{if(el.children.length||el.textContent.trim())okay=false;return '';});
 selector=selector.replace(/:first-child/g,()=>{if(el.parentElement?.children[0]!==el)okay=false;return '';});
 selector=selector.replace(/:last-child/g,()=>{if(el.parentElement?.children.at(-1)!==el)okay=false;return '';});
 selector=selector.replace(/:nth-child\((\d+)\)/g,(_,n)=>{if(el.parentElement?.children[Number(n)-1]!==el)okay=false;return '';});
 selector=selector.replace(/:focus/g,()=>{if(el.ownerDocument?.activeElement!==el)okay=false;return '';});
 selector=selector.replace(/:modal/g,()=>{if(!el.open)okay=false;return '';});
 selector=selector.replace(/#([\w-]+)/g,(_,id)=>{if(el.id!==id)okay=false;return '';});
 selector=selector.replace(/\.([\w-]+)/g,(_,cls)=>{if(!el.classList.contains(cls))okay=false;return '';});
 return okay&&(!selector.trim()||selector.trim().toLowerCase()===el.tagName.toLowerCase());
}
function tokens(s){let out=[],buf='',level=0;for(const c of s){if(c==='['||c==='(')level++;if(c===']'||c===')')level--;if(!level&&(c==='>'||/\s/.test(c))){if(buf){out.push(buf);buf='';}if(c==='>')out.push('>');}else buf+=c;}if(buf)out.push(buf);return out;}
function matches(el,s){return splitTop(s).some(group=>{const parts=tokens(group);let i=parts.length-1,node=el;if(!simple(node,parts[i--]||'*'))return false;while(i>=0){if(parts[i]==='>'){i--;node=node.parentElement;if(!node||!simple(node,parts[i--]))return false;}else{const want=parts[i--];node=node.parentElement;while(node&&!simple(node,want))node=node.parentElement;if(!node)return false;}}return true;});}
class Element extends Events {
 constructor(tag,attrs={},doc){super();this.nodeType=1;this.tagName=tag.toUpperCase();this.attrs=new Map(Object.entries(attrs));this.childNodes=[];this.parentElement=null;this.parentNode=null;this.ownerDocument=doc;this.style=new Style();this._text='';this.scrollTop=0;this.scrollLeft=0;this.disabled=this.hasAttribute('disabled');this.inert=this.hasAttribute('inert');this.value='';this._box=null;
 this.dataset=new Proxy({}, {get:(_,k)=>this.getAttribute('data-'+String(k).replace(/[A-Z]/g,c=>'-'+c.toLowerCase()))??undefined,set:(_,k,v)=>{this.setAttribute('data-'+String(k).replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),String(v));return true;},deleteProperty:(_,k)=>{this.removeAttribute('data-'+String(k).replace(/[A-Z]/g,c=>'-'+c.toLowerCase()));return true;}});
 this.classList={contains:c=>(this.getAttribute('class')||'').split(/\s+/).includes(c),add:(...cs)=>this.setAttribute('class',[...new Set((this.getAttribute('class')||'').split(/\s+/).filter(Boolean).concat(cs))].join(' ')),remove:(...cs)=>this.setAttribute('class',(this.getAttribute('class')||'').split(/\s+/).filter(c=>!cs.includes(c)).join(' ')),toggle:(c,force)=>{const yes=force??!this.classList.contains(c);if(yes)this.classList.add(c);else this.classList.remove(c);return yes;}};
 }
 get id(){return this.getAttribute('id')||'';}set id(v){this.setAttribute('id',v);}
 get className(){return this.getAttribute('class')||'';}set className(v){this.setAttribute('class',v);}
 get attributes(){return [...this.attrs].map(([name,value])=>({name,value}));}
 get hidden(){return this.hasAttribute('hidden');}set hidden(v){this.toggleAttribute('hidden',!!v);}
 get open(){return this.hasAttribute('open');}set open(v){this.toggleAttribute('open',!!v);}
 get children(){return this.childNodes.filter(n=>n instanceof Element&&n.nodeType===1);}
 get childElementCount(){return this.children.length;}
 get firstElementChild(){return this.children[0]||null;}
 get firstChild(){return this.childNodes[0]||null;}
 get nextSibling(){return this.parentNode?.childNodes[this.parentNode.childNodes.indexOf(this)+1]||null;}
 get nextElementSibling(){const siblings=this.parentElement?.children||[];return siblings[siblings.indexOf(this)+1]||null;}
 get isConnected(){return !!this.ownerDocument?.documentElement?.contains(this);}
 get textContent(){return this._text+this.childNodes.map(n=>typeof n==='string'?n:n.textContent).join('');}
 set textContent(v){this.childNodes=[];this._text=String(v);}
 get innerText(){return this.textContent;}
 get offsetWidth(){return this.getBoundingClientRect().width;}
 get offsetHeight(){return this.getBoundingClientRect().height;}
 get clientWidth(){return this.offsetWidth;}
 get clientHeight(){return this.offsetHeight;}
 get scrollWidth(){return this.offsetWidth;}
 get scrollHeight(){return this.offsetHeight;}
 setAttribute(k,v){this.attrs.set(k,String(v));}
 getAttribute(k){return this.attrs.has(k)?this.attrs.get(k):null;}
 hasAttribute(k){return this.attrs.has(k);}
 removeAttribute(k){this.attrs.delete(k);}
 toggleAttribute(k,force){const yes=force??!this.hasAttribute(k);if(yes)this.setAttribute(k,'');else this.removeAttribute(k);return yes;}
 append(...nodes){for(const n of nodes){if(typeof n==='string'){this.childNodes.push(n);continue;}n.remove();this.childNodes.push(n);n.parentElement=this;n.parentNode=this;n.ownerDocument=this.ownerDocument;}}
 appendChild(node){this.append(node);return node;}
 prepend(...nodes){for(const n of [...nodes].reverse()){n.remove();this.childNodes.unshift(n);n.parentElement=this;n.parentNode=this;n.ownerDocument=this.ownerDocument;}}
 insertBefore(node,before){if(before==null){this.append(node);return node;}if(typeof before==='string'?!this.childNodes.includes(before):before.parentNode!==this)throw Error('NotFoundError: reference is not a child');node.remove();this.childNodes.splice(this.childNodes.indexOf(before),0,node);node.parentElement=this;node.parentNode=this;node.ownerDocument=this.ownerDocument;return node;}
 replaceChildren(...nodes){for(const n of this.children)n.parentNode=n.parentElement=null;this.childNodes=[];this.append(...nodes);}
 remove(){if(this.parentNode){const idx=this.parentNode.childNodes.indexOf(this);if(idx>=0)this.parentNode.childNodes.splice(idx,1);}this.parentElement=this.parentNode=null;}
 replaceWith(node){const parent=this.parentNode;if(!parent)return;node.remove();const idx=parent.childNodes.indexOf(this);parent.childNodes.splice(idx,1,node);node.parentNode=parent;node.parentElement=parent.nodeType===1?parent:null;this.parentNode=this.parentElement=null;}
 contains(node){return this===node||this.childNodes.some(c=>typeof c!=='string'&&(c===node||c.contains?.(node)));}
 matches(s){return matches(this,s);}
 closest(s){let n=this;while(n){if(n.matches(s))return n;n=n.parentElement;}return null;}
 querySelectorAll(s){let out=[];for(const c of this.children){if(c.matches(s))out.push(c);out.push(...c.querySelectorAll(s));}return out;}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
 focus(){this.ownerDocument.activeElement=this;}
 blur(){if(this.ownerDocument.activeElement===this)this.ownerDocument.activeElement=this.ownerDocument.body;}
 click(){if(this.disabled)return;this.focus();const ev=new Event('click',{bubbles:true,cancelable:true});this.dispatchEvent(ev);}
 showModal(){this.open=true;this.ownerDocument.activeElement=this.querySelector('button,input,select,textarea')||this;}
 show(){this.showModal();}
 close(){this.open=false;this.dispatchEvent(new Event('close'));}
 getClientRects(){return this.closest('[hidden]')||this.closest('dialog:not([open])')?[]:[this.getBoundingClientRect()];}
 getBoundingClientRect(){return boxFor(this);}
}
let W=1440,H=900, doc;
const rectangle=(left,top,width,height)=>({left,top,right:left+width,bottom:top+height,x:left,y:top,width,height,toJSON(){return{left,top,width,height};}});
function boxFor(e){
 if(e._box)return rectangle(...e._box);
 const mapping={device:[0,0,W,H],chrome:[16,16,W-32,40],'personaSwitch':[W-390,16,145,36],'catalog-language':[W-235,16,85,36],'saved-shortcut':[W-138,16,32,36],'people-filter-open':[W-102,16,32,36],'oz-mute':[W-66,16,32,36],'client-navigation':[220,16,360,38],modebar:[220,16,360,38],'main-submenus':[600,16,480,38],'oz-hud-pin-anchor':[W-112,H-52,96,36],'oz51-pin-bar':[W-112,H-52,96,36],'oz-hud-gamebar-slot':[16,H-52,265,36],'gamebar-context':[W/2-170,H-100,340,36],'content':[80,120,W-160,H-260],'persona-gamebar':[16,H-52,W-32,36],'spot-radar-range':[W/2-180,H-110,360,36]};
 if(e.id in mapping)return rectangle(...mapping[e.id]);
 if(e.matches('.identity'))return rectangle(16,16,180,40);
 if(e.matches('.catalog-language'))return rectangle(W-235,16,85,36);
 if(e.matches('.oz-network-row'))return rectangle(W-292,H-50,164,32);
 if(e.tagName==='DIALOG')return rectangle(Math.max(16,W/2-180),Math.max(16,H/2-180),Math.min(360,W-32),Math.min(360,H-32));
 return rectangle(20,20,Math.max(30,Math.min(240,e.textContent.trim().length*6+20)),32);
}
export function makeEnvironment(tree){
 doc=new Events();doc.nodeType=9;doc.createElement=tag=>new Element(tag,{},doc);doc.createComment=text=>{const n=new Element('comment',{},doc);n.nodeType=8;n.textContent=text;return n;};
 function build(n){if(n.text!==undefined)return n.text;const el=new Element(n.tag,n.attrs,doc);for(const c of n.children||[])el.append(build(c));return el;}
 doc.documentElement=build(tree);doc.documentElement.parentNode=doc;doc.body=doc.documentElement.querySelector('body');doc.activeElement=doc.body;doc.hidden=false;doc.visibilityState='visible';doc.querySelectorAll=s=>[...(doc.documentElement.matches(s)?[doc.documentElement]:[]),...doc.documentElement.querySelectorAll(s)];doc.querySelector=s=>doc.querySelectorAll(s)[0]||null;doc.getElementById=id=>doc.querySelector('#'+id);
 const win=new Events();win.document=doc;win.innerWidth=W;win.innerHeight=H;win.visualViewport=new Events();win.visualViewport.width=W;win.visualViewport.height=H;win.visualViewport.offsetLeft=0;win.visualViewport.offsetTop=0;
 const values=new Map();const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
 const frames=new Map();let seq=0;const raf=fn=>{frames.set(++seq,fn);return seq;};
 const computed=el=>({visibility:el.style.getPropertyValue('visibility')||'visible',display:el.hidden?'none':'block',direction:el.closest('[dir]')?.getAttribute('dir')||'ltr',columnGap:el.id==='chrome'&&!doc.getElementById('device').hasAttribute('data-oz-hud-measuring')&&doc.getElementById('device').hasAttribute('data-oz-hud-header-compact')?'4px':'8px',getPropertyValue:k=>el.style.getPropertyValue(k)||({'--hud-edge':'16','--hud-bottom':'16','--hud-gap':'8','--hud-safe-top':'0','--hud-safe-bottom':'0'}[k]||''),maxWidth:'none',width:el.offsetWidth+'px',height:el.offsetHeight+'px',paddingLeft:'0px',paddingRight:'0px'});
 const globals={document:doc,window:win,Element,HTMLElement:Element,HTMLDialogElement:Element,localStorage:storage,sessionStorage:{...storage},location:{hash:'#live/now'},history:{state:null},innerWidth:W,innerHeight:H,requestAnimationFrame:raf,cancelAnimationFrame:n=>frames.delete(n),getComputedStyle:computed,ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},MutationObserver:class{observe(){}disconnect(){}},addEventListener:win.addEventListener.bind(win),removeEventListener:win.removeEventListener.bind(win),dispatchEvent:win.dispatchEvent.bind(win),CSS:{escape:s=>s}};
 Object.assign(globalThis,globals);Object.assign(win,globals);win.visualViewport=Object.assign(new Events(),{width:W,height:H,offsetLeft:0,offsetTop:0});
 return{document:doc,window:win,storage,flush:()=>{let loops=0;while(frames.size&&loops++<20){const tasks=[...frames.values()];frames.clear();for(const fn of tasks)fn(0);}if(frames.size)throw Error('requestAnimationFrame did not settle');},resize:(width,height)=>{W=width;H=height;globalThis.innerWidth=win.innerWidth=W;globalThis.innerHeight=win.innerHeight=H;win.visualViewport.width=W;win.visualViewport.height=H;win.dispatchEvent(new Event('resize'));},Event,Element};
}
