// Pending Spot intent is independent of whichever editor is mounted.
// The Spot service supplies authorization, atomic commit and publication evidence.
export class SpotEdits054 extends EventTarget {
  constructor({storage, relation, descriptor, apply, published, ready, clock=Date.now}) {
    super();
    Object.assign(this,{storage,relation,descriptor,apply,published,ready,clock});
    this.entries=new Map();this.timers=new Map();this.jobs=new Map();this.checkpoints=new Map();
    try {
      for(const key of JSON.parse(storage.getItem('oz.054.spot-edits.index')??'[]')) {
        const entry=JSON.parse(storage.getItem(key)??'null');
        if(entry&&typeof entry.owner==='string'&&typeof entry.id==='string'&&entry.value?.creator&&Number.isFinite(entry.due))this.entries.set(key,entry);
      }
    }catch(error){console.warn('OZ Spot pending intent restore',error);}
    const checkpoint=()=>{for(const key of this.entries.keys())this.persist(key);};
    globalThis.addEventListener?.('pagehide',checkpoint);
    globalThis.document?.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint();});
  }
  key(id,owner){return 'oz.054.spot-edit.'+JSON.stringify([owner,id]);}
  fence(link){return link?.identity?.token??link?.author?.token??'';}
  permitted(entry){
    const link=this.relation(entry.id,entry.owner);
    return !!link&&!link.deleted&&!!link.grant&&!!link.saved&&this.fence(link)===entry.fence&&
      (link.state==='participant'||link.state==='observer')&&(!entry.value.publication||!!link.author);
  }
  changed(){this.dispatchEvent(new Event('change'));}
  persist(key){
    clearTimeout(this.checkpoints.get(key));this.checkpoints.delete(key);
    const entry=this.entries.get(key);
    try {
      if(entry)this.storage.setItem(key,JSON.stringify(entry));
      else this.storage.removeItem(key);
      this.storage.setItem('oz.054.spot-edits.index',JSON.stringify([...this.entries.keys()]));
    }catch(error){console.warn('OZ Spot pending intent checkpoint',error);}
  }
  save(key,entry){
    const first=!this.entries.has(key);this.entries.set(key,entry);
    if(first||entry.committed)this.persist(key);
    else if(!this.checkpoints.has(key))this.checkpoints.set(key,setTimeout(()=>this.persist(key),250));
    this.changed();
  }
  local(id,owner){return this.entries.get(this.key(id,owner))?.value;}
  pending(id,owner){return this.entries.has(this.key(id,owner));}
  status(id,owner){return this.entries.get(this.key(id,owner));}
  edit(id,owner,value){
    const key=this.key(id,owner),link=this.relation(id,owner),old=this.entries.get(key);
    if(!link?.grant||link.deleted||!link.saved||!['participant','observer'].includes(link.state))return false;
    const next={...old?.value,...structuredClone(value)};
    if(next.publication&&!link.author)return false;
    // One expression control edits both the authored description and its creator grant.
    if(next.publication&&value.creator){
      const expression=value.creator.disclosure?.expression??{};
      const outward=Object.fromEntries(['iam','want','emojis'].filter(field=>expression[field]?.length).map(field=>[field,[...expression[field]]]));
      next.publication={...next.publication,creator:value.creator,expression:Object.keys(outward).length?outward:undefined};
    }
    if(JSON.stringify(old?.value)===JSON.stringify(next))return false;
    if(!old&&JSON.stringify(link.grant)===JSON.stringify(next.creator)){
      const publication=next.publication,descriptor=this.descriptor(id);
      if(!publication||descriptor&&['title','description','mode','cell','topics','expression'].every(field=>JSON.stringify(publication[field]??null)===JSON.stringify(descriptor[field]??null))&&publication.pinId===link.pinId&&publication.pinWorkspace===link.pinWorkspace)return false;
    }
    const entry={id,owner,fence:this.fence(link),value:next,token:crypto.randomUUID(),
      due:old&&!old.committed&&!this.jobs.has(key)?old.due:this.clock()+10000};
    this.save(key,entry);this.schedule(key);return true;
  }
  schedule(key){
    const entry=this.entries.get(key);
    if(!entry||entry.committed||this.timers.has(key)||this.jobs.has(key)||!this.ready())return;
    this.timers.set(key,setTimeout(()=>{this.timers.delete(key);void this.flush(key);},Math.max(0,entry.due-this.clock())));
  }
  async flush(key){
    const entry=this.entries.get(key);
    if(!entry||entry.committed||this.jobs.has(key)||!this.ready())return;
    if(!this.permitted(entry)){this.cancel(entry.id,entry.owner);return;}
    const valid=()=>this.entries.get(key)?.token===entry.token&&this.permitted(entry);
    this.persist(key);
    const job=Promise.resolve().then(async()=>{
      const receipt=await this.apply(entry.id,entry.owner,entry.value,valid);
      if(valid()&&receipt!==false){this.save(key,{...entry,committed:receipt??true});this.check(key);}
    }).catch(error=>{
      if(valid()){entry.error=error?.message??String(error);entry.due=this.clock()+10000;this.save(key,entry);}
      console.warn('OZ Spot edit still pending',error);
    }).finally(()=>{
      this.jobs.delete(key);this.check(key);this.schedule(key);
    });
    this.jobs.set(key,job);await job;
  }
  check(key){
    const entry=this.entries.get(key);if(!entry||!this.ready())return;
    if(!this.permitted(entry)){this.cancel(entry.id,entry.owner);return;}
    if(entry.committed&&this.published(entry.id,entry.owner,entry.value,entry.committed))this.cancel(entry.id,entry.owner);
  }
  resume(){
    for(const key of [...this.entries.keys()]){this.check(key);this.schedule(key);}
  }
  cancel(id,owner){
    const key=this.key(id,owner);
    clearTimeout(this.timers.get(key));this.timers.delete(key);
    clearTimeout(this.checkpoints.get(key));this.checkpoints.delete(key);
    const removed=this.entries.delete(key);this.persist(key);if(removed)this.changed();
  }
  async settle(id,owner){await this.jobs.get(this.key(id,owner));}
}

/* OZ resource 060 */
