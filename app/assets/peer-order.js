// BASELINE-045: presentation-only peer ordering and Topic aggregation.
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
export const stableCompare = (a,b) => String(a ?? '').localeCompare(String(b ?? ''), 'en', {sensitivity:'variant'});
export function peerBin(online, at, now = Date.now()) {
  if (online) return 0;
  if (!Number.isFinite(at) || at <= 0) return 4;
  const age = Math.max(0, now - at);
  if (age < 300000) return 1;
  if (age < 3600000) return 2;
  const day = new Date(now); day.setHours(0,0,0,0);
  return at >= +day ? 3 : 4;
}
export function peerOrder(left, right, now = Date.now()) {
  return peerBin(left.online,left.at,now)-peerBin(right.online,right.at,now)
    || collator.compare(String(left.name || 'Anonymous participant'),String(right.name || 'Anonymous participant'))
    || stableCompare(left.key,right.key);
}
export function topicRef(id) {
  if (typeof id !== 'string') return null;
  if (id.startsWith('text:') && id.length > 5) return {source:'text', key:id.slice(5)};
  const key=id.replace(/^semantic:/,'');
  return /^(?:oz|act|l2):[a-z0-9][a-z0-9:._/-]{0,190}$/.test(key) && !key.startsWith('oz:spot:') ? {source:'semantic',key} : null;
}
const valkey = v => typeof v === 'object' ? JSON.stringify(v,Object.keys(v).sort()) : String(v);
export function topicFields(event) {
  const fields = new Map();
  if (event.action !== 'upsert') return fields;
  const put=(key,values,canonical=valkey)=>{
    const list=Array.isArray(values)?values:values===undefined||values===null||values===''?[]:[values];
    if (!list.length) return;
    fields.set(key,new Map(list.map(value=>[canonical(value),value])));
  };
  put('mode',event.mode); put('roles',event.roles);
  put('relevants',event.relevants,v=>{const r=topicRef(v);return r?r.source+':'+r.key:String(v)});
  const expression=event.expression??{};
  for(const key of ['name','gender','age','iam','want','emojis','words','badges','personaBadges']) put(key,expression[key]);
  for(const [key,values] of Object.entries(expression.traits??{})) put('trait:'+key,values);
  return fields;
}
export function aggregateTopics(rows,isCurrent) {
  const byTopic=new Map();
  for(const row of rows){
    const key=row.event.source+':'+row.event.key;
    if(!byTopic.has(key))byTopic.set(key,[]);
    byTopic.get(key).push(row);
  }
  const groups=[...byTopic].map(([id,records])=>{
    records.sort((a,b)=>Number(isCurrent(b))-Number(isCurrent(a))||(isCurrent(a)&&isCurrent(b)?0:b.lastSeen-a.lastSeen)||stableCompare(a.context,b.context));
    const primary=records[0];
    return {id,primary,records,fields:topicFields(primary.event),status:isCurrent(primary)?'Current':primary.event.action==='withdraw'?'Withdrawn':'Remembered'};
  });
  const counts=new Map();
  for(const group of groups)for(const [field,values] of group.fields)for(const [id,value] of values){
    const key=JSON.stringify([field,id]);
    if(!counts.has(key))counts.set(key,{field,id,value,topics:[]});
    counts.get(key).topics.push(group.id);
  }
  const common=new Map(), commonTopics=new Map();
  for(const {field,id,value,topics} of counts.values()) if(topics.length>1){
    if(!common.has(field))common.set(field,new Map());
    common.get(field).set(id,value); commonTopics.set(JSON.stringify([field,id]),topics);
  }
  for(const group of groups){
    group.unique=new Map();
    for(const [field,values] of group.fields){
      const diff=new Map([...values].filter(([id])=>!common.get(field)?.has(id)));
      if(diff.size)group.unique.set(field,diff);
    }
  }
  return {groups,common,commonTopics};
}
export function differenceFields(fields,base) {
  const result=new Map();
  for(const [field,values] of fields){
    const diff=new Map([...values].filter(([id])=>!base.get(field)?.has(id)));
    if(diff.size) result.set(field,diff);
  }
  return result;
}

/* OZ resource 060 */
