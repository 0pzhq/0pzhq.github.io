import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const moduleUrl = pathToFileURL(process.cwd() + '/work/client078/app/assets/public-ip.js');
const {validatePublicIp, createPublicIpDiscovery, PUBLIC_IP_DEFAULTS} = await import(moduleUrl);
const checks = [];
function check(name, action) { action(); checks.push({name, result:'PASS'}); }
check('strict IPv4 and IPv6 canonicalization', () => {
  assert.deepEqual(validatePublicIp('8.8.8.8'), {ip:'8.8.8.8',family:4});
  assert.deepEqual(validatePublicIp('2001:4860:4860:0:0:0:0:8888'), {ip:'2001:4860:4860::8888',family:6});
  assert.deepEqual(validatePublicIp('2606:4700:4700::1111'), {ip:'2606:4700:4700::1111',family:6});
  assert.deepEqual(validatePublicIp('::ffff:8.8.8.8'), {ip:'8.8.8.8',family:4});
});
check('reject LAN, special-use, malformed and injection-shaped addresses', () => {
  for (const ip of [null, {}, '127.0.0.1', '10.0.0.1', '172.31.255.255','192.168.1.1','169.254.0.1','100.64.0.1','0.0.0.0','255.255.255.255','224.0.0.1','192.0.2.3','198.51.100.1','203.0.113.1','198.18.1.1','01.2.3.4','1.2.3','1.2.3.256','1.2.3.4:443','https://1.2.3.4','::','::1','fe80::1','fc00::1','ff02::1','2001:db8::1','3fff::1','[2606:4700:4700::1111]','2606:4700::1111%eth0','2606::4700::1111','2606:4700::1/64','2606:4700:4700:0:0:0:0:0:1','2001:4860:4860::gggg','::ffff:192.168.1.1']) assert.equal(validatePublicIp(ip),null, String(ip));
});
let requests=[];
const once=createPublicIpDiscovery({}, {fetch:async (url,options)=>{requests.push({url,options});return new Response('{"ip":"8.8.8.8"}',{status:200});},clock:()=>42});
const [a,b]=await Promise.all([once.discover(),once.discover()]);
check('concurrent callers and later discovery share exactly one request',()=>{assert.equal(requests.length,1);assert.deepEqual(a,b);assert.equal(a.ip,'8.8.8.8');assert.equal(a.obtainedAt,42);});
await once.discover();
check('privacy request options exclude credentials, referrer, redirects and body',()=>{
  assert.equal(requests.length,1);const r=requests[0];assert.equal(r.url,new URL(PUBLIC_IP_DEFAULTS.url).href);
  assert.equal(r.options.credentials,'omit');assert.equal(r.options.referrerPolicy,'no-referrer');
  assert.equal(r.options.referrer,'');assert.equal(r.options.cache,'no-store');assert.equal(r.options.redirect,'error');
  assert.equal(r.options.body,undefined);assert.equal(r.options.headers,undefined);
});
once.forget(); const forgotten=await once.discover();
check('forget releases retained address without permitting another request',()=>{assert.equal(forgotten.reason,'discarded');assert.equal(forgotten.ip,undefined);assert.equal(requests.length,1);});
let failures=0;
const failing=createPublicIpDiscovery({}, {fetch:async()=>{failures++;throw new TypeError('blocked');}});
await failing.discover();await failing.discover();
check('provider failure is bounded to one attempt',()=>assert.equal(failures,1));
const hung=createPublicIpDiscovery({timeoutMs:500}, {fetch:()=>new Promise(()=>{})});
const started=Date.now();const timeout=await hung.discover();
check('even a fetch implementation ignoring abort cannot deadlock startup',()=>{assert.equal(timeout.reason,'timeout');assert.ok(Date.now()-started<1500);});
for (const [name,options,body,expected] of [
  ['IPv6 JSON response',{},'{"ip":"2606:4700:4700::1111"}',true],
  ['configurable text provider',{url:'https://ip.example.test/',responseFormat:'text'},'8.8.4.4\n',true],
  ['malformed JSON',{},'{not json}',false],
  ['missing address',{},'{}',false],
  ['private address',{},'{"ip":"10.0.0.1"}',false],
  ['oversized response',{},' '.repeat(1024),false]
]) {
  const r=await createPublicIpDiscovery(options,{fetch:async()=>new Response(body)}).discover();
  check(name,()=>assert.equal(r.ok,expected));
}
for (const url of ['http://api.example.test/','https://user:password@ip.example.test/','https://ip.example.test/#fragment','not a URL']) {
  let calls=0;const r=await createPublicIpDiscovery({url},{fetch:()=>{calls++;}}).discover();
  check('invalid provider rejected before request: '+url.replace('user:password@','[redacted]@'),()=>{assert.equal(r.reason,'invalid-provider');assert.equal(calls,0);});
}

let cancelledSignal;
const abandoned=createPublicIpDiscovery({timeoutMs:15000},{fetch:(_url,options)=>{cancelledSignal=options.signal;return new Promise(()=>{});}});
const abandonedAt=Date.now(),pending=abandoned.discover();
abandoned.forget();
const stopped=await pending;
check('forget immediately aborts and settles an in-flight provider that ignores abort',()=>{assert.equal(stopped.reason,'discarded');assert.equal(stopped.ip,undefined);assert.ok(cancelledSignal.aborted);assert.ok(Date.now()-abandonedAt<200);});
let resolveLate;
const late=createPublicIpDiscovery({},{fetch:()=>new Promise(resolve=>resolveLate=resolve)}),lateRequest=late.discover();late.forget();await lateRequest;
resolveLate(new Response('{"ip":"8.8.4.4"}'));await new Promise(resolve=>setTimeout(resolve,1));
const lateResult=await late.discover();check('a provider response arriving after discard cannot restore an address',()=>{assert.equal(lateResult.reason,'discarded');assert.equal(lateResult.ip,undefined);});
let disabledCalls=0;const disabled=await createPublicIpDiscovery({enabled:false},{fetch:()=>{disabledCalls++;}}).discover();
check('disabled public-IP echo never starts a network request',()=>{assert.equal(disabled.reason,'disabled');assert.equal(disabledCalls,0);});
const result={suite:'OZ-CLIENT-078 bounded public IP discovery and cancellation',result:'PASS',checks,actualPublicIpRecorded:false};
await fs.writeFile('evidence/geoip/public-ip-tests.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({result:result.result,checks:checks.length,actualPublicIpRecorded:false}));
