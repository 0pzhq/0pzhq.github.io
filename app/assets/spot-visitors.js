import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
// Anonymous, short-lived visits. Transport is the existing nonretained Spot
// context; only the signed Spot owner can open a visitor lease. No identities,
// peer records, history, geographic announcements or persistent recaps are made.
const VERSION='oz-spot-visit-1',TTL=45000,CAP_TTL=90000,MAX_VISITORS=2048;
const enc=new TextEncoder(),dec=new TextDecoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
const unhex=value=>Uint8Array.from(value.match(/../g)??[],v=>parseInt(v,16));
const b64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
const unb64=value=>Uint8Array.from(atob(value),v=>v.charCodeAt(0));
const publicKey=value=>typeof value==='string'&&/^04[a-f0-9]{128}$/.test(value);
const capData=p=>enc.encode(JSON.stringify([VERSION,'owner',p.key,p.box,p.at,p.until]));
const aad=p=>enc.encode(JSON.stringify([VERSION,'lease',p.key,p.target,p.box,p.at]));
const keyOf=(id,owner)=>JSON.stringify([owner,id]);
async function aes(privateKey,raw){const publicKey=await crypto.subtle.importKey('raw',unhex(raw),{name:'ECDH',namedCurve:'P-256'},false,[]);return crypto.subtle.deriveKey({name:'ECDH',public:publicKey},privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function pair(){const keys=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);return {...keys,box:hex(await crypto.subtle.exportKey('raw',keys.publicKey))};}

export class SpotVisitors054 {
  constructor(options){
    Object.assign(this,options);this.interval=Math.max(10000,Math.min(20000,options.interval||15000));
    this.ownerSlots=new Map();this.caps=new Map();this.jobs=new Set();this.incoming=0;
    this.tab=crypto.randomUUID();this.desired=null;this.active=null;this.sequence=0;
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.stop();else if(this.desired)this.view(this.desired.id,this.desired.owner,true);});
    globalThis.addEventListener('pagehide',()=>this.stop());
  }
  async token(id,owner){
    const key='oz.054.visitor-session.'+keyOf(id,owner);
    const read=()=>{let row;try{row=JSON.parse(this.storage.getItem(key)||'null');}catch{}if(!row||row.until<Date.now()||!/^[a-f0-9]{32}$/.test(row.token??''))row={token:hex(crypto.getRandomValues(new Uint8Array(16)))};row.until=Date.now()+TTL;this.storage.setItem(key,JSON.stringify(row));return row.token;};
    return navigator.locks? navigator.locks.request(key,read):read();
  }
  view(id,owner,force=false){
    const desired=id&&owner?{id,owner}:null;
    if(!force&&this.desired?.id===id&&this.desired?.owner===owner)return;
    this.stop();this.desired=desired;
    if(!desired||document.hidden||!this.running())return;
    const link=this.relation(id,owner);if(link?.state==='participant'||link?.author||link?.deleted)return;
    const active={id,owner,token:null,keys:null,sent:new Map(),generation:crypto.randomUUID()};this.active=active;
    Promise.all([this.token(id,owner),pair()]).then(([token,keys])=>{if(this.active!==active)return;active.token=token;active.keys=keys;this.tick();}).catch(error=>console.warn('OZ visitor lease unavailable',error));
  }
  stop(){const old=this.active;this.active=null;if(old?.token&&old?.keys)for(const cap of this.caps.values())if(cap.key===old.id&&cap.until>Date.now())void this.sendLease(old,cap,true);}
  leave(id,owner){if(this.desired?.id===id&&this.desired?.owner===owner){this.stop();this.desired=null;}}
  count(id,owner){
    const link=this.relation(id,owner),slot=this.ownerSlots.get(keyOf(id,owner));
    if(!link?.author||link.deleted||!slot?.readyAt||Date.now()<slot.readyAt||!this.running()||!this.servers().some(s=>this.ack(s.id,id)))return undefined;
    this.prune(slot);return slot.visitors.size;
  }
  prune(slot){const now=Date.now();for(const [token,tabs] of slot.visitors){for(const [tab,lease] of tabs)if(lease.until<=now)tabs.delete(tab);if(!tabs.size)slot.visitors.delete(token);}for(const [key,row] of slot.sequences)if(row.until<=now)slot.sequences.delete(key);}
  tick(){
    const now=Date.now(),owners=this.running()?this.owners():[],alive=new Set(owners.map(link=>keyOf(link.id,link.persona)));
    for(const [key,slot] of this.ownerSlots)if(!alive.has(key)){this.ownerSlots.delete(key);}else{const before=slot.visitors.size;this.prune(slot);if(before!==slot.visitors.size)this.changed();}
    for(const [key,cap] of this.caps)if(cap.until<=now)this.caps.delete(key);
    if(!this.running())return;
    for(const link of owners){
      const key=keyOf(link.id,link.persona);let slot=this.ownerSlots.get(key);
      if(!slot){slot={id:link.id,owner:link.persona,visitors:new Map(),sequences:new Map(),next:0,keys:null,readyAt:0};this.ownerSlots.set(key,slot);pair().then(keys=>{if(this.ownerSlots.get(key)!==slot)return;slot.keys=keys;this.tick();}).catch(error=>console.warn('OZ visitor counter unavailable',error));}
      if(slot.keys&&slot.next<=now&&!this.jobs.has(key)&&this.servers().some(server=>this.ack(server.id,link.id))){slot.next=now+this.interval;this.jobs.add(key);this.advertise(slot,link).catch(error=>console.warn('OZ visitor counter announcement',error)).finally(()=>this.jobs.delete(key));}
    }
    const active=this.active;
    if(active){const link=this.relation(active.id,active.owner);if(document.hidden||link?.state==='participant'||link?.author||link?.deleted){this.stop();return;}
      if(active.token&&active.keys)for(const cap of this.caps.values())if(cap.key===active.id&&(active.sent.get(cap.box)??0)<=now){active.sent.set(cap.box,now+this.interval);void this.sendLease(active,cap,false);}
    }else if(this.desired&&!document.hidden){const link=this.relation(this.desired.id,this.desired.owner);if(!link?.author&&link?.state!=='participant'&&!link?.deleted)this.view(this.desired.id,this.desired.owner,true);}
  }
  async send(packet){
    const servers=this.servers().filter(server=>this.ack(server.id,packet.key));if(!servers.length)return false;
    const results=await Promise.allSettled(servers.map(server=>this.publish({server:server.id,topic:packet.key,payload:JSON.stringify(packet),qos:0,timeout:4000})));
    return results.some(result=>result.status==='fulfilled'&&result.value==='sent');
  }
  async advertise(slot,link){
    const at=Date.now(),packet={v:VERSION,kind:'owner',key:link.id,box:slot.keys.box,at,until:at+CAP_TTL};
    packet.sig=hex(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},link.author.privateKey,capData(packet)));
    if(this.relation(link.id,link.persona)?.author?.publicKey!==link.author.publicKey)return;
    if(await this.send(packet)){if(!slot.readyAt)slot.readyAt=Date.now()+this.interval;this.changed();}
  }
  async sendLease(active,cap,leaving){
    if(!leaving&&this.active!==active)return;
    try{
      if(!leaving){active.token=await this.token(active.id,active.owner);if(this.active!==active)return;}
      const at=Date.now(),packet={v:VERSION,kind:'lease',key:active.id,target:cap.box,box:active.keys.box,at};
      const body={token:active.token,tab:this.tab,at,until:leaving?at:at+TTL,sequence:this.sequence=Math.max(at,this.sequence+1)};
      const iv=crypto.getRandomValues(new Uint8Array(12)),key=await aes(active.keys.privateKey,cap.box);
      packet.iv=b64(iv);packet.body=b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(packet)},key,enc.encode(JSON.stringify(body))));
      if(leaving||this.active===active)await this.send(packet);
    }catch(error){console.warn('OZ visitor lease pending',error);}
  }
  async receive(packet){
    if(this.incoming>=16||packet?.v!==VERSION||!/^oz:spot:[a-f0-9]{32}$/.test(packet.key??'')||!Number.isSafeInteger(packet.at)||packet.at>Date.now()+5000||packet.at<Date.now()-TTL)return;
    this.incoming++;
    try{
      if(packet.kind==='owner'){
        const descriptor=this.descriptor(packet.key);
        if(!descriptor||!publicKey(packet.box)||!Number.isSafeInteger(packet.until)||packet.until<=Date.now()||packet.until-packet.at!==CAP_TTL||!/^[a-f0-9]{128}$/.test(packet.sig??''))return;
        if(!this.active||this.active.id!==packet.key)return;
        const verifyKey=await crypto.subtle.importKey('raw',unhex(descriptor.publicKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
        if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},verifyKey,unhex(packet.sig),capData(packet)))return;
        const id=packet.key+'|'+packet.box,old=this.caps.get(id);if(old&&old.at>=packet.at)return;
        if(!old&&[...this.caps.values()].filter(cap=>cap.key===packet.key).length>=8)return;
        this.caps.set(id,packet);this.tick();return;
      }
      if(packet.kind!=='lease'||!publicKey(packet.box)||!publicKey(packet.target)||typeof packet.iv!=='string'||typeof packet.body!=='string'||packet.body.length>2048)return;
      const slot=[...this.ownerSlots.values()].find(row=>row.id===packet.key&&row.keys?.box===packet.target);if(!slot)return;
      const key=await aes(slot.keys.privateKey,packet.box),iv=unb64(packet.iv);if(iv.length!==12)return;
      const body=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad(packet)},key,unb64(packet.body))));
      if(!/^[a-f0-9]{32}$/.test(body.token??'')||typeof body.tab!=='string'||body.tab.length>64||body.at!==packet.at||!Number.isSafeInteger(body.sequence)||!Number.isSafeInteger(body.until)||body.until<body.at||body.until>body.at+TTL)return;
      this.prune(slot);let tabs=slot.visitors.get(body.token);const sequenceKey=body.token+'|'+body.tab,old=slot.sequences.get(sequenceKey);
      if(old&&old.sequence>=body.sequence||!old&&slot.sequences.size>=MAX_VISITORS*8)return;
      slot.sequences.set(sequenceKey,{sequence:body.sequence,until:Date.now()+TTL+5000});
      if(body.until<=Date.now()){if(tabs){tabs.delete(body.tab);if(!tabs.size)slot.visitors.delete(body.token);}}
      else{if(!tabs){if(slot.visitors.size>=MAX_VISITORS)return;slot.visitors.set(body.token,tabs=new Map());}if(!tabs.has(body.tab)&&tabs.size>=8)return;tabs.set(body.tab,{sequence:body.sequence,until:body.until});}
      slot.readyAt=Date.now();this.changed();
    }catch{}finally{this.incoming--;}
  }
}

/* OZ resource 076 */
