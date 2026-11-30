import {topicFields} from './peer-order.js';

export function sameDisclosureScope(previous,event){
  if(!previous||previous.event.action!=='upsert'||event.action!=='upsert')return false;
  const before=previous.event;
  // An identity redaction or a change of signing principal closes the old scope.
  return before.publicKey===event.publicKey && before.token===event.token &&
    Boolean(before.expression?.name)===Boolean(event.expression?.name) &&
    (!before.intro?.group || before.intro.group===event.intro?.group);
}
export function rememberFields(previous, observed, current, expires, now=Date.now()){
  const currentFields=topicFields(current), prior=previous??[], byKey=new Map();
  function add(field,id,value,until){
    if(until&&until<=now || currentFields.get(field)?.has(id))return;
    const key=JSON.stringify([field,id]),old=byKey.get(key);
    if(!old || old.until&&(!until||old.until<until))byKey.set(key,{field,id,value,until:until??0});
  }
  for(const v of prior)add(v.field,v.id,v.value,v.until);
  for(const [field,values] of topicFields(observed))for(const [id,value] of values)add(field,id,value,expires);
  // A bounded recent working set per authorized source, never a transcript.
  return [...byKey.values()].slice(-192);
}
function disclosure(event){
  const {mode,roles,relevants,expression}=event;
  return {action:"upsert",mode,roles,relevants,expression};
}
export function sourceObservations(row){
  if(row.sources053)return row.sources053;
  if(row.event.action!=="upsert"||row.left||!row.path)return {};
  return {[row.path]:{sequence:row.event.sequence,revision:row.event.revision,until:row.event.until,
    expiry:row.historical?row.recap?.expiry:0,publication:disclosure(row.event),previous:row.retained053??[]}};
}
export function observeSource(row,event,path,expiry,older,now=Date.now()){
  const continuing=sameDisclosureScope(row,event);
  if(older&&(!continuing||event.at<(row.privacySince053??0)))return row.sources053;
  const all=continuing?sourceObservations(row):{},old=all[path],next=disclosure(event);
  if(old&&(event.revision<old.revision||event.sequence<old.sequence)){
    if(!expiry||expiry<=now)return row.sources053;
    const previous=rememberFields(old.previous,next,old.publication,expiry,now);
    if(JSON.stringify(previous)===JSON.stringify(old.previous))return row.sources053;
    return {...all,[path]:{...old,previous}};
  }
  if(old&&event.sequence===old.sequence&&(!old.expiry||old.expiry===expiry))return row?.sources053;
  const previous=old?rememberFields(old.previous,old.publication,next,old.expiry,now):[];
  const sources={...all,[path]:{sequence:event.sequence,revision:event.revision,until:event.until,expiry,publication:next,previous}};
  // Keep original expirations. Retired geographic paths are bounded by the same
  // working-set principle as the per-field history.
  for(const [key,s] of Object.entries(sources))if(s.expiry&&s.expiry<=now)delete sources[key];
  const ordered=Object.entries(sources).sort((a,b)=>b[1].sequence-a[1].sequence);
  return ordered.length>128?Object.fromEntries(ordered.slice(0,128)):sources;
}

export function publicationFields(rows,published,now=Date.now()){
  const current=new Map(),known=new Map();
  function add(target,key,id,value){if(!target.has(key))target.set(key,new Map());target.get(key).set(id,value);}
  for(const row of rows){
    if(row.event.action!=='upsert'||row.left||row.recoveryOnly)continue;
    for(const [path,source] of Object.entries(sourceObservations(row))){
      if(source.expiry&&source.expiry<=now)continue;
      const active=!source.expiry&&source.until>now&&published(row,path);
      for(const [field,values] of topicFields(source.publication))for(const [id,value] of values){
        add(known,field,id,value);if(active)add(current,field,id,value);
      }
      for(const item of source.previous??[])if(!item.until||item.until>now)add(known,item.field,item.id,item.value);
    }
  }
  return {current,known};
}
export function conversationGroups(conversations){
  const groups=new Map();
  for(const conv of conversations){
    if(!groups.has(conv.peerKey))groups.set(conv.peerKey,[]);
    groups.get(conv.peerKey).push(conv);
  }
  return [...groups.values()].map(rows=>{
    rows.sort((a,b)=>Number(b.canSend)-Number(a.canSend)||Number(b.active)-Number(a.active)||
      (b.lastMessageAt||b.at)-(a.lastMessageAt||a.at)||a.id.localeCompare(b.id));
    return {primary:rows[0],others:rows.slice(1)};
  });
}

/* OZ resource 060 */
