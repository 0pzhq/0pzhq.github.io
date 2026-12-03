// OZ-GEO-TOPIC-DISCOVERY-001: ephemeral ID-only discovery over existing geographic leases.
// Received announcements are never input to localTopics or to participation.
export const ANNOUNCE_MS = 60000, SUPPRESS_MS = 90000, EXPIRE_MS = 600000;
const MAX_BYTES = 8192, ECHO_MS = 15000;
const channel = /^\/oz\/geohash\/[0123456789bcdefghjkmnpqrstuvwxyz]{3,6}$/;
const encoder = new TextEncoder(), decoder = new TextDecoder('utf-8', {fatal:true});
const key = (server,path) => JSON.stringify([server,path]);
function validID(id){return typeof id==='string'&&id.length>0&&id.length<=128;}
export function topicBatches(ids){
  const batches=[]; let entries=[], size=2;
  for(const id of [...new Set(ids)].filter(validID).sort()){
    const bytes=encoder.encode(JSON.stringify(id)).length;
    if(entries.length&&size+1+bytes>MAX_BYTES){batches.push(JSON.stringify(entries));entries=[];size=2;}
    size+=bytes+(entries.length?1:0);entries.push(id);
  }
  if(entries.length)batches.push(JSON.stringify(entries));return batches;
}
export function decodeTopicIDs(payload, eligible){
  if(!(payload instanceof Uint8Array)||payload.byteLength>MAX_BYTES||payload[0]!==91)return null;
  try{
    const text=decoder.decode(payload), list=JSON.parse(text);
    if(!Array.isArray(list)||!list.length||!list.every(validID))return null;
    return {text,ids:[...new Set(list.filter(eligible))]};
  }catch{return null;}
}
export class GeoTopicDiscovery extends EventTarget {
  constructor({transport,paths,enabled=()=>true,eligible,localTopics,clock=Date.now,random=Math.random}){
    super();Object.assign(this,{transport,paths,enabled,eligible,localTopics,clock,random});
    this.received=new Map();this.pulses=new Map();this.echoes=new Map();this.due=Infinity;this.busy=false;this.revision=0;
    this.onMessage=event=>this.receive(event.detail);
    this.onStatus=()=>this.prune();
  }
  start(){
    if(this.timer)return;
    this.transport.addEventListener('message',this.onMessage);
    this.transport.addEventListener('status',this.onStatus);
    this.due=this.clock()+Math.floor(this.random()*ANNOUNCE_MS);
    this.timer=setInterval(()=>{void this.tick().catch(()=>{});},1000);
  }
  stop(){clearInterval(this.timer);this.timer=null;this.transport.removeEventListener('message',this.onMessage);this.transport.removeEventListener('status',this.onStatus);this.due=Infinity;this.received.clear();this.pulses.clear();this.echoes.clear();this.changed();}
  changed(){this.revision++;this.dispatchEvent(new Event('change'));}
  authorized(){return new Set([...this.paths()].filter(path=>channel.test(path)));}
  routes(){
    if(!this.enabled())return [];
    const paths=this.authorized(), result=[];
    for(const server of this.transport.status()){
      if(!['CONNECTED','RESTORING','READY'].includes(server.state)||!server.lastConnection)continue;
      for(const sub of server.subscriptions??[])if(paths.has(sub.topic)&&sub.status==='acknowledged'&&sub.owners?.includes('geo-area'))result.push({server:server.id,path:sub.topic,connection:server.lastConnection});
    }
    return [...new Map(result.map(route=>[key(route.server,route.path),route])).values()];
  }
  prune(now=this.clock()){
    const allowed=this.authorized();let changed=false;
    const oldest=Math.floor(now/1000)-599;
    for(const [path,ids] of this.received){
      const pulseIds=this.pulses.get(path);
      if(!allowed.has(path)){this.received.delete(path);this.pulses.delete(path);changed=true;continue;}
      for(const [id,at] of ids){
        if(now-at>=EXPIRE_MS||!this.eligible(id)){ids.delete(id);pulseIds?.delete(id);changed=true;continue;}
        // Sparse one-second buckets bound memory to ten minutes per key.
        // Exact last-heard milliseconds above, not the bucket, govern eviction.
        const history=pulseIds?.get(id);
        for(const second of history?.keys()??[])if(second<oldest)history.delete(second);
      }
      if(!ids.size){this.received.delete(path);this.pulses.delete(path);}
    }
    for(const [k,tickets] of this.echoes){const active=tickets.filter(ticket=>ticket.until>now&&allowed.has(ticket.path));if(active.length)this.echoes.set(k,active);else this.echoes.delete(k);}
    if(changed)this.changed();
  }
  receive(message){
    if(!message||message.retain||message.memoryRecord||message.signal?.aborted||message.payload?.[0]!==91||message.payload.byteLength>MAX_BYTES||!channel.test(message.topic??''))return false;
    const route=this.routes().find(r=>r.server===message.server&&r.path===message.topic&&(message.connection==null||r.connection===message.connection));
    if(!route)return false;
    const packet=decodeTopicIDs(message.payload,this.eligible);if(!packet?.ids.length)return false;
    const now=this.clock(), k=key(route.server,route.path), tickets=this.echoes.get(k)??[];
    // MQTT 3.1.1 has no sender information on receive. Consume the expected
    // byte-identical local echo once on the same connection; never add a wire ID.
    const echo=tickets.findIndex(t=>t.until>now&&t.connection===route.connection&&t.payload===packet.text);
    if(echo>=0){tickets.splice(echo,1);if(!tickets.length)this.echoes.delete(k);return false;}
    // Receipt/suppression key is exactly GeoHash channel × canonical taxonomy ID.
    // Server/connection identity is used only for echo detection and lease validation.
    let ids;
    // Prune an expired record before renewing it, including after sleep.
    this.prune(now);
    ids=this.received.get(route.path);if(!ids){ids=new Map();this.received.set(route.path,ids);}
    let pulseIds=this.pulses.get(route.path);if(!pulseIds){pulseIds=new Map();this.pulses.set(route.path,pulseIds);}
    const second=Math.floor(now/1000);
    for(const id of packet.ids){
      ids.set(id,now);
      let history=pulseIds.get(id);if(!history){history=new Map();pulseIds.set(id,history);}
      history.set(second,(history.get(second)??0)+1);
    }
    this.changed();return true;
  }
  lastHeard(id,now=this.clock()){
    const paths=this.authorized();let latest=-Infinity;
    for(const [path,ids] of this.received)if(paths.has(path)){const at=ids.get(id);if(at!==undefined&&now-at<EXPIRE_MS)latest=Math.max(latest,at);}
    return latest;
  }
  topics(now=this.clock()){
    const paths=this.authorized(), result=new Map();
    for(const [path,ids] of this.received)if(paths.has(path))for(const [id,at] of ids)if(now-at<EXPIRE_MS&&this.eligible(id))result.set(id,Math.max(result.get(id)??-Infinity,at));
    return [...result.keys()].sort();
  }
  // Counts are receptions, never peers, participants or inferred membership.
  // All authorized GeoHashes contribute; each received packet counts once per ID.
  // Six network-meter cells cover 10 minutes, with finer resolution at the live edge:
  // 180s, 180s, 180s, 20s, 20s, 20s (oldest to newest).
  snapshot(now=this.clock(), scope=null){
    const paths=this.authorized();
    if(scope!==null){const selected=new Set(scope);for(const path of paths)if(!selected.has(path))paths.delete(path);}
    const second=Math.floor(now/1000), result=new Map();
    let peakBin=0,peakTotal=0;
    for(const [path,ids] of this.received){
      if(!paths.has(path))continue;
      for(const [id,at] of ids){
        if(now-at>=EXPIRE_MS||!this.eligible(id))continue;
        let row=result.get(id);if(!row){row={lastHeard:at,count:0,bins:[0,0,0,0,0,0],paths:[]};result.set(id,row);}
        row.lastHeard=Math.max(row.lastHeard,at);row.paths.push(path);
        for(const [slot,count] of this.pulses.get(path)?.get(id)??[]){
          const age=second-slot;if(age<0||age>=600)continue;
          const cell=age>=420?0:age>=240?1:age>=60?2:age>=40?3:age>=20?4:5;
          row.bins[cell]+=count;row.count+=count;
        }
      }
    }
    for(const row of result.values()){peakTotal=Math.max(peakTotal,row.count);peakBin=Math.max(peakBin,...row.bins);}
    for(const row of result.values()){
      const strength=peakTotal?Math.sqrt(row.count/peakTotal):0;
      row.values=row.bins.map(count=>count>0?(.25+.75*Math.pow(count/peakBin,.65))*(.35+.65*strength):0);
    }
    return result;
  }
  async tick(now=this.clock()){
    this.prune(now);
    if(this.busy||now<this.due)return;
    const routes=this.routes();if(!routes.length)return;
    this.due=now+ANNOUNCE_MS;this.busy=true;
    try{
      // This callback is independent of received or previously broadcast IDs.
      const ids=[...new Set(this.localTopics())].filter(this.eligible);
      if(!ids.length)return;
      for(const route of routes){
        const k=key(route.server,route.path);
        const candidates=ids.filter(id=>this.clock()-(this.received.get(route.path)?.get(id)??-Infinity)>=SUPPRESS_MS);
        for(const batch of topicBatches(candidates)){
          const pending=JSON.parse(batch).filter(id=>this.clock()-(this.received.get(route.path)?.get(id)??-Infinity)>=SUPPRESS_MS);
          if(!pending.length)continue;
          const payload=JSON.stringify(pending);
          // Revalidate acknowledged geographic ownership immediately before TX.
          if(!this.routes().some(r=>r.server===route.server&&r.path===route.path&&r.connection===route.connection))break;
          const ticket={...route,payload,until:this.clock()+ECHO_MS};
          const tickets=this.echoes.get(k)??[];tickets.push(ticket);this.echoes.set(k,tickets);
          try{await this.transport.publish({server:route.server,topic:route.path,payload,qos:0,timeout:4000});}
          catch{const current=this.echoes.get(k)??[];const index=current.indexOf(ticket);if(index>=0)current.splice(index,1);if(!current.length)this.echoes.delete(k);}
        }
      }
    }finally{this.busy=false;}
  }
}
// The localized view never exposes raw unknown identifiers or invents counts.
const words={
 en:['AROUND YOU','No active Topics heard in your enabled Pin areas yet.'],he:['סביבך','עדיין לא התקבלו נושאים פעילים באזורי הנעיצות הפעילות שלך.'],ru:['ВОКРУГ ВАС','Пока нет активных тем в областях ваших включённых меток.'],ja:['周辺','有効なピンのエリアで活動中のトピックはまだ見つかっていません。'],zh:['你周围','尚未在已启用的地点范围内发现活跃话题。'],ko:['내 주변','활성화된 핀 영역에서 아직 활동 중인 주제를 발견하지 못했습니다.'],es:['A TU ALREDEDOR','Todavía no se han recibido temas activos en las zonas de tus pines habilitados.'],pt:['AO SEU REDOR','Ainda não foram recebidos tópicos ativos nas áreas dos seus pins habilitados.'],hi:['आपके आसपास','आपके सक्रिय पिन क्षेत्रों में अभी कोई सक्रिय विषय नहीं मिला है।'],de:['IN DEINER NÄHE','In den Bereichen deiner aktiven Pins wurden noch keine aktiven Themen empfangen.'],fr:['AUTOUR DE VOUS','Aucun sujet actif reçu pour le moment dans les zones de vos Pins activés.'],it:['INTORNO A TE','Non sono ancora stati ricevuti argomenti attivi nelle aree dei tuoi Pin abilitati.'],pl:['WOKÓŁ CIEBIE','Nie odebrano jeszcze aktywnych tematów w obszarach włączonych Pinów.'],uk:['НАВКОЛО ВАС','Поки не отримано активних тем у зонах увімкнених пінів.'],nl:['OM JE HEEN','Nog geen actieve onderwerpen ontvangen in de gebieden van je ingeschakelde pins.'],el:['ΓΥΡΩ ΣΟΥ','Δεν έχουν ληφθεί ακόμη ενεργά θέματα στις περιοχές των ενεργών Pin σου.'],cs:['KOLEM VÁS','V oblastech vašich aktivních pinů zatím nebyla přijata žádná aktivní témata.'],sv:['NÄRA DIG','Inga aktiva ämnen har ännu tagits emot i dina aktiverade pins områden.']
};
const receiptLabels={en:'Announcements received (last 10 min): {count}',he:'הודעות שהתקבלו (10 הדקות האחרונות): {count}',ru:'Получено объявлений (за 10 мин): {count}',ja:'受信した通知（過去10分）: {count}',zh:'收到的通告（过去10分钟）：{count}',ko:'수신한 알림(최근 10분): {count}',es:'Anuncios recibidos (últimos 10 min): {count}',pt:'Anúncios recebidos (últimos 10 min): {count}',hi:'प्राप्त घोषणाएँ (पिछले 10 मिनट): {count}',de:'Empfangene Meldungen (letzte 10 Min.): {count}',fr:'Annonces reçues (10 dernières min) : {count}',it:'Annunci ricevuti (ultimi 10 min): {count}',pl:'Odebrane ogłoszenia (ostatnie 10 min): {count}',uk:'Отримано оголошень (за 10 хв): {count}',nl:'Ontvangen meldingen (laatste 10 min): {count}',el:'Ληφθείσες ανακοινώσεις (τελευταία 10 λεπτά): {count}',cs:'Přijatá oznámení (posledních 10 min): {count}',sv:'Mottagna meddelanden (senaste 10 min): {count}'};
export function geoTopicReceiptLabel(locale,count){
  const lang=String(locale).toLowerCase().split(/[-_]/)[0];
  return (receiptLabels[lang]??receiptLabels.en).replace('{count}',()=>new Intl.NumberFormat(locale||'en').format(count));
}
export function geoTopicCopy(locale){return words[String(locale).toLowerCase().split(/[-_]/)[0]]??words.en;}

/* OZ resource 100 */
