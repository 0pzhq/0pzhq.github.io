// OZ-SERVER-053 / OZ-SERVER-GEOIP-001, authoritative oz-geoip-1 contract.
// Replies are connection-directed. Listen on Ring0's general incoming channel;
// the exact reply subscription additionally satisfies the client bootstrap gate.
export const OZ_GEOIP_053_CONTRACT=Object.freeze({id:'OZ-SERVER-GEOIP-001/053',verified:true,version:'oz-geoip-1',requestTopic:'/oz/geoip/v1/request',responseTopic:'/oz/geoip/v1/reply',qos:0});
const connected=row=>['CONNECTED','RESTORING','READY'].includes(row?.state);
const idPattern=/^[A-Za-z0-9_-]{1,64}$/;
const errors=new Set(['invalid_request','unsupported_version','retain_not_allowed','qos_not_allowed','rate_limited','invalid_address','non_public_address','database_unavailable','address_not_found','lookup_failed','location_unavailable']);
const strings=['country_code','country_name','region_code','region','city','continent_code','continent_name','time_zone','database_version','provider','attribution','attribution_url','license_url'];
const numbers=['accuracy_radius_km','grid_radius_km'];
const own=(object,key)=>Object.hasOwn(object,key);
const nullableString=value=>value===null||typeof value==='string'&&value.length>0&&value.length<=2048;
const stamp=value=>typeof value==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(value)?Date.parse(value):NaN;
export class GeoIpError extends Error {
  constructor(code,retryAfterMs=0){super('Geo-IP '+code);this.name='GeoIpError';this.code=code;this.retryAfterMs=retryAfterMs;}
}
export function geoIpContractReady(contract=OZ_GEOIP_053_CONTRACT){
  return !!contract&&contract.verified===true&&contract.id===OZ_GEOIP_053_CONTRACT.id&&
    contract.version==='oz-geoip-1'&&contract.requestTopic==='/oz/geoip/v1/request'&&
    contract.responseTopic==='/oz/geoip/v1/reply'&&contract.qos===0&&
    (contract.server===undefined||typeof contract.server==='string'&&!!contract.server);
}
export function validGeoIpResult(body,{requestId}={}){
  if(!body||Array.isArray(body)||typeof body!=='object'||body.v!=='oz-geoip-1'||body.kind!=='OZ_GEOIP_RESULT'||body.id!==requestId||
      !idPattern.test(body.id)||typeof body.ok!=='boolean'||body.source!=='GEO-IP'||typeof body.pin_usable!=='boolean')return false;
  const resolved=stamp(body.resolved_at);
  // Server timestamps are provenance, not assertions about the browser clock.
  // Current request ID and connection ownership reject stale replies.
  if(!Number.isFinite(resolved)||resolved<=0)return false;
  if(body.error!==null&&!errors.has(body.error)||body.ok!==(body.error===null))return false;
  if(![null,'connection','client'].includes(body.ip_source))return false;
  if(body.retry_after_seconds!==null&&(!Number.isInteger(body.retry_after_seconds)||body.retry_after_seconds<10))return false;
  if(body.error==='rate_limited'&&!(body.retry_after_seconds>=10))return false;
  if(strings.some(key=>!own(body,key)||!nullableString(body[key])))return false;
  if(numbers.some(key=>!own(body,key)||body[key]!==null&&(!Number.isFinite(body[key])||body[key]<0)))return false;
  if(![null,'DB-IP','MaxMind'].includes(body.provider))return false;
  if(body.database_built_at!==null&&!Number.isFinite(stamp(body.database_built_at)))return false;
  if(body.regions!==null&&(!Array.isArray(body.regions)||body.regions.length>32||body.regions.some(region=>!region||Array.isArray(region)||typeof region!=='object'||!own(region,'code')||!own(region,'name')||!nullableString(region.code)||!nullableString(region.name))))return false;
  const hasCoordinates=Number.isFinite(body.latitude)&&Number.isFinite(body.longitude)&&Math.abs(body.latitude)<=90&&Math.abs(body.longitude)<=180;
  if(body.pin_usable){
    if(!body.ok||!hasCoordinates||typeof body.geohash!=='string'||!/^[0-9bcdefghjkmnpqrstuvwxyz]{5}$/.test(body.geohash)||body.coordinate_representation!=='geohash_cell_center')return false;
  }else if(body.latitude!==null||body.longitude!==null||body.geohash!==null||body.coordinate_representation!==null||body.grid_radius_km!==null)return false;
  return true;
}
function mapLocation(body){
  return {source:'geoip',resolutionSource:body.source,pinUsable:body.pin_usable,ipSource:body.ip_source,
    country:body.country_name,countryCode:body.country_code,region:body.region,regionCode:body.region_code,regions:body.regions,
    city:body.city,continent:body.continent_name,continentCode:body.continent_code,timeZone:body.time_zone,
    latitude:body.latitude,longitude:body.longitude,geohash:body.geohash,accuracyKm:body.accuracy_radius_km,
    gridRadiusKm:body.grid_radius_km,coordinateRepresentation:body.coordinate_representation,resolvedAt:body.resolved_at,
    databaseVersion:body.database_version,databaseBuiltAt:body.database_built_at,provider:body.provider,
    attribution:body.attribution,attributionUrl:body.attribution_url,licenseUrl:body.license_url};
}
function waitFor(transport,predicate,signal){
  return new Promise((resolve,reject)=>{
    const finish=(error,value)=>{transport.removeEventListener('status',check);signal.removeEventListener('abort',abort);error?reject(error):resolve(value);};
    const abort=()=>finish(signal.reason??new GeoIpError('cancelled'));
    const check=()=>{try{const value=predicate(transport.status());if(value)finish(null,value);}catch(error){finish(error);}};
    transport.addEventListener('status',check);signal.addEventListener('abort',abort,{once:true});
    if(signal.aborted)abort();else check();
  });
}
export function createGeoIpService(transport,contract=OZ_GEOIP_053_CONTRACT){
  if(!geoIpContractReady(contract))return null;
  return Object.freeze({
    contractId:contract.id,serverId:contract.server,
    async lookup({ip,signal,timeoutMs=2000,requestId=crypto.randomUUID(),serverId=contract.server,connection,startedAt=Date.now()}={}){
      if(!idPattern.test(requestId))throw new GeoIpError('invalid_request');
      const request={v:'oz-geoip-1',id:requestId};
      if(ip!==undefined)request.ip=ip;
      const payload=JSON.stringify(request);
      if(new TextEncoder().encode(payload).length>1024)throw new GeoIpError('invalid_request');
      const deadline=new AbortController(),abort=()=>deadline.abort(signal?.reason??new GeoIpError('cancelled'));
      signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();
      let timer=setTimeout(()=>deadline.abort(new GeoIpError('timeout')),timeoutMs);
      let release=()=>{},onMessage,onStatus;
      try{
        const server=await waitFor(transport,rows=>rows.find(row=>connected(row)&&(!serverId||row.id===serverId)),deadline.signal);
        const epoch=connection??server.lastConnection;
        if(epoch!==undefined&&server.lastConnection!==undefined&&epoch!==server.lastConnection)throw new GeoIpError('connection_changed');
        const live=()=>transport.status().some(row=>row.id===server.id&&connected(row)&&(epoch===undefined||row.lastConnection===undefined||row.lastConnection===epoch));
        onStatus=()=>{if(!live())deadline.abort(new GeoIpError('connection_changed'));};
        transport.addEventListener('status',onStatus);
        const owner='geoip:'+requestId,reply=contract.responseTopic;
        const response=new Promise((resolve,reject)=>{
          const cancel=()=>reject(deadline.signal.reason??new GeoIpError('cancelled'));
          deadline.signal.addEventListener('abort',cancel,{once:true});
          onMessage=event=>{
            const packet=event.detail;
            if(!packet||packet.server!==server.id||packet.topic!==reply||packet.retain||!live()||
                epoch!==undefined&&packet.connection!==undefined&&packet.connection!==epoch)return;
            try{
              const value=packet.payload;
              if((value?.byteLength??value?.length??Infinity)>16384)return;
              const body=JSON.parse(typeof value==='string'?value:new TextDecoder('utf-8',{fatal:true}).decode(value));
              if(!validGeoIpResult(body,{requestId,startedAt}))return;
              if(!body.ok){reject(new GeoIpError(body.error,body.retry_after_seconds===null?0:body.retry_after_seconds*1000));return;}
              resolve(mapLocation(body));
            }catch{/* Invalid, stale and unrelated replies cannot complete the operation. */}
          };
          // Ring0's general incoming handler receives connection-directed replies.
          transport.addEventListener('message',onMessage);
          if(deadline.signal.aborted)cancel();
        });
        response.catch(()=>{});
        // SUBACK and response have separate bounded windows. Keep the lease
        // for both; the abort/finally path releases it immediately on completion.
        release=transport.subscribe({owner,servers:[server.id],topic:reply,qos:0,signal:deadline.signal,expires:Date.now()+2*timeoutMs});
        await waitFor(transport,rows=>rows.find(row=>row.id===server.id&&connected(row)&&row.subscriptions?.some(sub=>sub.topic===reply&&sub.status==='acknowledged'&&sub.owners?.includes(owner))),deadline.signal);
        if(!live())throw new GeoIpError('connection_changed');
        clearTimeout(timer);timer=setTimeout(()=>deadline.abort(new GeoIpError('timeout')),timeoutMs);
        const sent=await transport.publish({server:server.id,topic:contract.requestTopic,payload,qos:0,retain:false,timeout:timeoutMs,signal:deadline.signal});
        if(sent!==undefined&&sent!==true&&sent!=='sent')throw new GeoIpError('transport_error');
        return await response;
      }finally{
        clearTimeout(timer);deadline.abort();release();signal?.removeEventListener('abort',abort);
        if(onMessage)transport.removeEventListener('message',onMessage);
        if(onStatus)transport.removeEventListener('status',onStatus);
      }
    }
  });
}

/* OZ resource 078 */
