// Local intent and submitted grants remain pending until their publisher completes.
export class TopicEdits extends EventTarget {
  constructor({storage, grantFor, eligible, apply, published, clock=Date.now}) {
    super();
    Object.assign(this,{storage,grantFor,eligible,apply,published,clock});
    this.entries=new Map(); this.timers=new Map(); this.writes=new Map();
    this.flushing=new Map(); this.checkpoints=new Map();
    const checkpoint=()=>{for(const id of this.checkpoints.keys())this.persist(id);};
    globalThis.addEventListener?.("pagehide",checkpoint);
    globalThis.document?.addEventListener("visibilitychange",()=>{if(document.hidden)checkpoint();});
  }
  key(id){return 'oz.047.topic.pending.'+id;}
  changed(){this.dispatchEvent(new Event('change'));}
  persist(id){
    clearTimeout(this.checkpoints.get(id));this.checkpoints.delete(id);
    const row=this.entries.get(id);if(row)this.storage.setItem(this.key(id),JSON.stringify(row));
  }
  save(id,entry){
    const first=!this.entries.has(id);this.entries.set(id,entry);
    if(first||entry.committed)this.persist(id);
    else if(!this.checkpoints.has(id))this.checkpoints.set(id,setTimeout(()=>this.persist(id),350));
    this.changed();
  }
  cancel(id){
    clearTimeout(this.timers.get(id));this.timers.delete(id);
    clearTimeout(this.checkpoints.get(id));this.checkpoints.delete(id);
    this.storage.removeItem(this.key(id));if(this.entries.delete(id))this.changed();
  }
  local(grant){const entry=grant&&this.entries.get(grant.id);return entry?.operation===grant?.operation ? entry?.snapshot : undefined;}
  edit(owner,topic,grant,snapshot,disclosure){
    if(!this.eligible(owner,topic))return;
    const previous=this.entries.get(grant.id);
    if(JSON.stringify(previous?.snapshot??grant.enrolSnapshot)===JSON.stringify(snapshot))return;
    const due=previous&&!previous.committed&&previous.token!==this.flushing.get(grant.id)?previous.due:this.clock()+10000;
    this.save(grant.id,{owner,topic,operation:grant.operation,revision:grant.revision,snapshot,disclosure,due,token:crypto.randomUUID()});
    this.schedule(grant.id);
  }
  schedule(id){
    if(this.writes.has(id)||this.timers.has(id))return;
    const row=this.entries.get(id);if(!row||row.committed)return;
    this.timers.set(id,setTimeout(()=>{this.timers.delete(id);this.flush(id);},Math.max(0,row.due-this.clock())));
  }
  flush(id){
    const row=this.entries.get(id);if(!row||row.committed||this.writes.has(id))return;
    const valid=()=>this.entries.get(id)?.token===row.token&&this.grantFor(row.owner,row.topic)?.operation===row.operation&&this.eligible(row.owner,row.topic);
    if(!valid()){this.cancel(id);return;}
    this.flushing.set(id,row.token);this.persist(id);
    const work=Promise.resolve().then(async()=>{
      const grant=this.grantFor(row.owner,row.topic);
      if(JSON.stringify(grant.enrolSnapshot)!==JSON.stringify(row.snapshot))await this.apply(row,grant,valid);
      if(!valid())return;
      const current=this.grantFor(row.owner,row.topic);
      this.save(id,{...row,committed:current.revision});
    }).catch(error=>{
      if(valid()){console.warn('OZ topic edit still pending',error);row.due=this.clock()+10000;}
    }).finally(()=>{
      this.writes.delete(id);this.flushing.delete(id);this.check(id);this.schedule(id);
    });
    this.writes.set(id,work);
  }
  check(id){
    const entry=this.entries.get(id);if(!entry)return;
    const grant=this.grantFor(entry.owner,entry.topic);
    if(!grant?.intended||grant.operation!==entry.operation){this.cancel(id);return;}
    if(entry.committed&&grant.revision>=entry.committed&&this.published(grant))this.cancel(id);
  }
  restore(grant,valid){
    try{
      const row=JSON.parse(this.storage.getItem(this.key(grant.id))??'null');
      if(!row)return;
      if(!grant.intended||row.owner!==grant.persona||row.operation!==grant.operation||!row.token&&row.revision!==grant.revision||!valid(row)){this.cancel(grant.id);return;}
      row.token??=crypto.randomUUID();
      this.entries.set(grant.id,row);this.check(grant.id);this.schedule(grant.id);
    }catch(error){console.warn('OZ pending topic restore',error);}
  }
  async disconnect(grant,remove){
    this.cancel(grant.id);await this.writes.get(grant.id);
    const current=this.grantFor(grant.persona,grant.topic);
    if(current?.intended&&current.operation===grant.operation)await remove(current);
  }
}

/* OZ resource 060 */
