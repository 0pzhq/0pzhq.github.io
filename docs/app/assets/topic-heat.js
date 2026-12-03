// OZ 050: local, owner-scoped rolling topic activity. No wire or persistence changes.
export const SLOT_MS = 10000;
const slotOf = at => Math.floor(at / SLOT_MS);
export function heatWindows(now) {
  const end = slotOf(now)-1;
  return [[end-20,end-15],[end-14,end-9],[end-8,end-3],[end-2,end-2],[end-1,end-1],[end,end]];
}
export class TopicHeat {
  constructor(){ this.owners=new Map(); this.scales=new Map(); this.receipts=new Map(); }
  record(owner,topic,token,at,now=Date.now()){
    if(!owner||!topic||!token||!Number.isFinite(at)||at>now+5000)return;
    const slot=slotOf(at),current=slotOf(now);
    if(slot<current-21)return;
    let topics=this.owners.get(owner);if(!topics)this.owners.set(owner,topics=new Map());
    let slots=topics.get(topic);if(!slots)topics.set(topic,slots=new Map());
    let tokens=slots.get(slot);if(!tokens)slots.set(slot,tokens=new Set());
    tokens.add(token);
    let byTopic=this.receipts.get(owner);if(!byTopic)this.receipts.set(owner,byTopic=new Map());
    let byToken=byTopic.get(topic);if(!byToken)byTopic.set(topic,byToken=new Map());
    byToken.set(token,Math.max(byToken.get(token)??0,now));
  }
  prune(now=Date.now()){
    const cutoff=slotOf(now)-21;
    for(const [owner,topics] of this.owners){
      for(const [topic,slots] of topics){
        for(const slot of slots.keys())if(slot<cutoff)slots.delete(slot);
        if(!slots.size)topics.delete(topic);
      }
      if(!topics.size)this.owners.delete(owner);
    }
    for(const [owner,topics] of this.receipts){
      for(const [topic,tokens] of topics){for(const [token,at] of tokens)if(slotOf(at)<cutoff)tokens.delete(token);if(!tokens.size)topics.delete(topic);}
      if(!topics.size)this.receipts.delete(owner);
    }
    for(const [owner,scale] of this.scales)if(scale.slot<cutoff)this.scales.delete(owner);
  }
  snapshot(owner,topicIds,resolve=token=>token,now=Date.now()){
    this.prune(now);
    const windows=heatWindows(now),topics=this.owners.get(owner),raw=new Map();let peak=0;
    for(const topic of new Set(topicIds)){
      const slots=topics?.get(topic);
      const values=windows.map(([start,end])=>{
        const users=new Set();let activity=0;
        for(let slot=start;slot<=end;slot++){
          const distinct=new Set();
          for(const token of slots?.get(slot)??[]){const peer=resolve(token);if(peer)distinct.add(peer);}
          for(const peer of distinct)users.add(peer);
          activity+=distinct.size;
        }
        return users.size*activity/(end-start+1);
      });
      raw.set(topic,values);peak=Math.max(peak,...values);
    }
    const slot=slotOf(now),old=this.scales.get(owner),elapsed=old?Math.max(0,slot-old.slot):0;
    // Shared peak; fast attack, gentle 15% decay per ten-second tick.
    const scale=Math.max(peak,old?old.value*Math.pow(.85,elapsed):0);
    this.scales.set(owner,{slot,value:scale});
    const normalized=new Map([...raw].map(([topic,values])=>[topic,values.map(value=>value>0&&scale>0?.028+.972*Math.pow(value/scale,.91):0)]));
    const lastHeard=new Map();
    for(const topic of new Set(topicIds)){
      let latest=-Infinity;for(const [token,at] of this.receipts.get(owner)?.get(topic)??[])if(resolve(token))latest=Math.max(latest,at);
      if(Number.isFinite(latest))lastHeard.set(topic,latest);
    }
    return {raw,normalized,scale,lastHeard};
  }
}

/* OZ resource 100 */
