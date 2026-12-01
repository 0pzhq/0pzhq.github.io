// OZ-CLIENT-079. IP echo and optional same-origin country evidence; MQTT geographic lookup belongs to OZ-SERVER.
// No identity, persona, credential, or application payload is accepted here.
export const PUBLIC_IP_DEFAULTS = Object.freeze({
  url: 'https://api64.ipify.org?format=json',
  provider: 'ipify',
  responseFormat: 'json',
  ipField: 'ip',
  timeoutMs: 4000
});

function ipv4(value) {
  if (!/^(?:0|[1-9]\d{0,2})(?:\.(?:0|[1-9]\d{0,2})){3}$/.test(value)) return null;
  const bytes = value.split('.').map(Number);
  return bytes.every(x => x <= 255) ? bytes : null;
}

function publicV4(b) {
  const [a, c, d, e] = b;
  return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && c >= 64 && c <= 127) ||
    (a === 169 && c === 254) || (a === 172 && c >= 16 && c <= 31) ||
    (a === 192 && c === 168) || (a === 192 && c === 0 && d === 2) ||
    (a === 192 && c === 0 && d === 0 && e !== 9 && e !== 10) ||
    (a === 198 && (c === 18 || c === 19)) ||
    (a === 198 && c === 51 && d === 100) || (a === 203 && c === 0 && d === 113));
}

function ipv6(value) {
  if (!value.includes(':') || !/^[0-9a-f:.]+$/i.test(value)) return null;
  let input = value.toLowerCase();
  if (input.includes('.')) {
    const colon = input.lastIndexOf(':');
    const b = ipv4(input.slice(colon + 1));
    if (!b) return null;
    input = input.slice(0, colon + 1) + ((b[0] << 8) | b[1]).toString(16) + ':' + ((b[2] << 8) | b[3]).toString(16);
  }
  const split = input.split('::');
  if (split.length > 2) return null;
  const left = split[0] ? split[0].split(':') : [];
  const right = split.length === 2 && split[1] ? split[1].split(':') : [];
  if (![...left, ...right].every(x => /^[0-9a-f]{1,4}$/.test(x))) return null;
  const count = left.length + right.length;
  if (split.length === 1 ? count !== 8 : count >= 8) return null;
  return [...left.map(x => parseInt(x, 16)), ...Array(split.length === 2 ? 8 - count : 0).fill(0), ...right.map(x => parseInt(x, 16))];
}

function canonicalV6(words) {
  let bestStart = -1, bestLength = 1;
  for (let i = 0; i < words.length;) {
    if (words[i] !== 0) { i++; continue; }
    const start = i;
    while (i < words.length && words[i] === 0) i++;
    if (i - start > bestLength) { bestStart = start; bestLength = i - start; }
  }
  const strings = words.map(x => x.toString(16));
  if (bestStart < 0) return strings.join(':');
  return strings.slice(0, bestStart).join(':') + '::' + strings.slice(bestStart + bestLength).join(':');
}

// Accept literals only. Reject private, loopback, link-local, multicast and
// documentation addresses; never report a LAN address as public geography.
export function validatePublicIp(value) {
  if (typeof value !== 'string' || value.length > 64) return null;
  const input = value.trim();
  const v4 = ipv4(input);
  if (v4) return publicV4(v4) ? {ip: v4.join('.'), family: 4} : null;
  const w = ipv6(input);
  if (!w) return null;
  if (w.slice(0, 5).every(x => x === 0) && w[5] === 0xffff) {
    const b = [w[6] >> 8, w[6] & 255, w[7] >> 8, w[7] & 255];
    return publicV4(b) ? {ip: b.join('.'), family: 4} : null;
  }
  // Public global-unicast space, excluding documentation and benchmarking.
  if ((w[0] & 0xe000) !== 0x2000 ||
    (w[0] === 0x2001 && (w[1] === 0xdb8 || w[1] === 2)) ||
    (w[0] === 0x3fff && (w[1] & 0xf000) === 0)) return null;
  return {ip: canonicalV6(w), family: 6};
}

async function smallResponse(response, limit = 512) {
  const declared = Number(response.headers?.get?.('content-length'));
  if (declared > limit) throw new Error('response-too-large');
  if (!response.body?.getReader) {
    const text = await response.text();
    if (text.length > limit) throw new Error('response-too-large');
    return text;
  }
  const reader = response.body.getReader();
  const chunks = []; let size = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) throw new Error('response-too-large');
      chunks.push(value);
    }
    const joined = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) { joined.set(chunk, offset); offset += chunk.byteLength; }
    return new TextDecoder('utf-8', {fatal: true}).decode(joined);
  } finally {
    try { await reader.cancel(); } catch (_) {}
    reader.releaseLock();
  }
}

// One attempt per facility lifetime, including failures and forget().
// Call once per application startup; do not recreate for MQTT reconnects.
export function createPublicIpDiscovery(configuration = {}, dependencies = {}) {
  const config = {...PUBLIC_IP_DEFAULTS, ...configuration};
  const fetcher = dependencies.fetch || globalThis.fetch?.bind(globalThis);
  const clock = dependencies.clock || Date.now;
  let inFlight = null, finished = false, forgotten = false, saved = null, discard = null;
  const failure = reason => ({ok: false, provider: String(config.provider || 'configured'), reason});
  async function request() {
    if (config.enabled === false) return failure('disabled');
    let url;
    try {
      url = new URL(config.url);
      if (url.protocol !== 'https:' || url.username || url.password || url.hash) return failure('invalid-provider');
      if (!['json', 'text'].includes(config.responseFormat) || !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(config.ipField)) return failure('invalid-provider');
    } catch (_) { return failure('invalid-provider'); }
    if (typeof fetcher !== 'function' || typeof AbortController !== 'function') return failure('unavailable');
    const configuredTimeout = Number(config.timeoutMs);
    const timeoutMs = Number.isFinite(configuredTimeout) ? Math.min(15000, Math.max(500, configuredTimeout)) : PUBLIC_IP_DEFAULTS.timeoutMs;
    const controller = new AbortController(); let timer, timedOut = false;
    // Discard settles even if a fetch/body implementation ignores abort.
    const cancelled = new Promise(resolve => { discard = () => { controller.abort(); resolve(failure('discarded')); }; });
    const timeout = new Promise(resolve => { timer = setTimeout(() => { timedOut = true; controller.abort(); resolve(failure('timeout')); }, timeoutMs); });
    const operation = (async () => {
      try {
        const response = await fetcher(url.href, {
          method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-store',
          redirect: 'error', referrer: '', referrerPolicy: 'no-referrer', signal: controller.signal
        });
        if (!response.ok) return failure('http-error');
        const text = await smallResponse(response);
        let raw;
        try { raw = config.responseFormat === 'text' ? text : JSON.parse(text)?.[config.ipField]; }
        catch (_) { return failure('invalid-response'); }
        const address = validatePublicIp(raw);
        return address ? {ok: true, ...address, provider: String(config.provider || 'configured'), obtainedAt: clock()} : failure('invalid-address');
      } catch (_) { return failure(timedOut ? 'timeout' : 'unavailable'); }
    })();
    try { return await Promise.race([operation, timeout, cancelled]); }
    finally { clearTimeout(timer); controller.abort(); discard = null; }
  }
  return Object.freeze({
    discover() {
      if (forgotten) return Promise.resolve(failure('discarded'));
      if (finished) return Promise.resolve(saved);
      if (!inFlight) inFlight = request().then(result => {
        finished = true;
        saved = forgotten ? failure('discarded') : result;
        inFlight = null;
        return saved;
      });
      return inFlight;
    },
    // Release the internal result after the Geo-IP exchange. This does not
    // reset the once-only guard and never issues a replacement request.
    forget() { forgotten = true; saved = null; discard?.(); }
  });
}

// 079: same-origin edge country and IP, when the hosting service exposes a
// Cloudflare trace. Do not send OZ credentials or identity; no cross-origin
// trace requests, no raw trace/IP persistence. Other hosts fall back to ipify.
export function parseHostTrace(raw, hostname) {
  if (typeof raw !== 'string' || raw.length > 4096) return null;
  const fields = new Map();
  for (const line of raw.split(/\r?\n/)) {
    const i=line.indexOf('='); if(i<1) continue;
    const key=line.slice(0,i); if(!['h','ip','loc'].includes(key))continue;
    if(fields.has(key))return null; fields.set(key,line.slice(i+1).trim());
  }
  if(fields.get('h')?.toLowerCase()!==hostname.toLowerCase())return null;
  const address=validatePublicIp(fields.get('ip')), countryCode=fields.get('loc');
  if(!address||!/^[A-Z]{2}$/.test(countryCode??'')||['XX','T1'].includes(countryCode))return null;
  return {ok:true,...address,countryCode,provider:'host-trace'};
}
export function createBootstrapIpDiscovery(configuration={}, dependencies={}) {
  const fallback=createPublicIpDiscovery(configuration,dependencies);
  const fetcher=dependencies.fetch || globalThis.fetch?.bind(globalThis);
  let active, forgotten=false, controller;
  async function discover(){
    if(configuration.enabled!==false&&configuration.hostCountry!==false&&fetcher){
      let url;try{url=new URL('/cdn-cgi/trace',dependencies.origin??globalThis.location?.origin);}catch{}
      if(url?.protocol==='https:'){
        controller=new AbortController();let timer;
        const timeout=Number(configuration.hostCountryTimeoutMs)||2500;
        const bounded=new Promise(resolve=>{timer=setTimeout(()=>{controller.abort();resolve(null);},Math.min(5000,Math.max(500,timeout)));});
        const read=(async()=>{try{
          const response=await fetcher(url.href,{method:'GET',mode:'same-origin',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
          if(!response.ok||!/^text\/plain(?:;|$)/i.test(response.headers?.get('content-type')??''))return null;
          return parseHostTrace(await smallResponse(response,4096),url.hostname);
        }catch{return null;}})();
        let trace;try{trace=await Promise.race([read,bounded]);}finally{clearTimeout(timer);controller.abort();}
        if(forgotten)return {ok:false,reason:'discarded'};
        if(trace)return trace;
      }
    }
    return forgotten?{ok:false,reason:'discarded'}:fallback.discover();
  }
  return Object.freeze({discover(){if(forgotten)return Promise.resolve({ok:false,reason:'discarded'});return active??=discover().then(value=>forgotten?{ok:false,reason:'discarded'}:value);},forget(){forgotten=true;controller?.abort();fallback.forget();active=null;}});
}

/* OZ resource 079 */
