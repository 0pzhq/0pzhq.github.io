importScripts("./oz-service-manifest-031.js","./oz-supervision-031.js");
const scope = self.registration.scope;
const prefix = 'oz-shell::' + scope + '::';
const cacheName = prefix + "169-10d80d0251087f64";
const files = [["./_host/index.bin","sha256-QsQAGDOWdtBiTBdCUTDe4JDEbJ9kZuIyXg7GEIbVUaE="],["./art/activity.svg","sha256-l4lbbfthtXA9SaF1qwM5QCzg4Q73Kka/NCAlpwjjcYs="],["./art/arrow-left-right.svg","sha256-rfdjOss0EVlDqHogwgY/cW3dl17kGMuty0kR8X1YAAY="],["./art/book-open.svg","sha256-fdDu+vz8VQ48gnanhLF6/pFCCuJnpVnuVK4Bv75y7iM="],["./art/briefcase-business.svg","sha256-jfAWeo1L3yNdVZaeLwU/JyhR8YjIhdCzfJ9/oimVKpo="],["./art/cpu.svg","sha256-bn2alYd08ZGSPaSLufwOu1ASvPbZZ/fxKwTa03NEkYc="],["./art/gamepad-2.svg","sha256-QXCb/f+cMqIQVjoCCTOJvzEyJUwUpouS7JzlfWwJueI="],["./art/handshake.svg","sha256-UkGQtDpW8YhSTFLUud1/8yq3u1jUtCHHEMsR77ZkzqY="],["./art/heart-handshake.svg","sha256-gnOEQFu7PXi+FrvK//aFwBHX6jqY+JrSw/rnR+DO7Ak="],["./art/heart-pulse.svg","sha256-Ro3Or3cKGNudhfdKc5uzqqqPhpx3/FZZ8cDPuiVyfHE="],["./art/house.svg","sha256-usX163lP3UbGNaI15EJL3eRVAZb8veS4evxp22Bg0Q8="],["./art/palette.svg","sha256-kzW8isaZXy2+IORKUI7zEFHZ1BQhfQjGMtN7YhsC0pc="],["./art/plane.svg","sha256-3ZjQ/+2qMDNesvSXusnkXeXh1cp596kvwRVNGl7ukCw="],["./art/trees.svg","sha256-6Om9pB3lSkbR/QwAUBtTIGWgJZG4FPUn7mqWjF62zfI="],["./art/users-round.svg","sha256-1+8QjJHsQt0hOSHauNer+bjrRsmHuOyqOuPXzxO0+BY="],["./art/users.svg","sha256-MMr8o4Z3P344T/x4P4U7tGFbllcbL21sBw0Emr6ePdE="],["./art/utensils.svg","sha256-HLSy8HLaCsGHp6sZ+fA63uWEGu+6MlTn6H/ijsEicLA="],["./art/wrench.svg","sha256-2glitlkwwXN3A9L8guXIszZ5oiwJdYfqNdhRtABwM28="],["./assets/__vite-browser-external-CzJ9y9Vz.js","sha256-a3+ixMkx2G0RuEzTtXTc0w/IkMj2IN+AQ/HZujZgT9k="],["./assets/app-CkFTJydo.js","sha256-GYeTBW1EvT/vGC61aXAJL+8l7yswEKyXKPwCD1bUjiw="],["./assets/chat-ui-C799LYrD.js","sha256-Wc4T6LQC0Pow0rR4YGIfqT4MreR5dkDEbMflXQtaygM="],["./assets/delete-CTSo4aRj.js","sha256-j9TiMcKJ/ghsSMC/osCWAHy2Amx0lj28i9mED/huwcU="],["./assets/index-BEXgwkpN.js","sha256-eqzJzbfj58KSg0rFqNR7o30f4NOJWEasuquZLeAjBIM="],["./assets/local-CCG98cz3.js","sha256-PGi4QGJuyqRv6WqQgUY3hHtVChYUqs1s8/k82/ch1NA="],["./assets/mitzi-CM1_ySin.webp","sha256-tuXXeqHwoD3jdGfVKa0Pyn0mK1ozjb3hyh2SpClM9u4="],["./assets/oz-network-960011d6bd563107b225.js","sha256-JsJ2Hg9eUlHqimPniRq9AVhVJGlQhiXf/dIBUkqu/Ao="],["./assets/search-worker-CACl5OuB.js","sha256-bVMg23qUUCqnmZSlDkEWOLXLLAveiqP6j1+D044PLxg="],["./assets/shared-CuMMf_Kx.js","sha256-IVyXN2X0z4qZM3M18IJyNssfb/wfjtOwZPztG/ITJKI="],["./assets/status-copy-ClrnfEZl.js","sha256-yTzaU5V6i+a9q9LVfv5gRw+syNMJBbJov4t+PxdpO3Q="],["./assets/style-BoXGAuhk.css","sha256-Dnatf7mVdK81E2N7WZF0SyVNTq259hdTbjStPZMxepo="],["./assets/web-bootstrap-CHNjcmlO.js","sha256-E8idLcYR1gkx5lLGrc/CS8pelsYf71UlD8LicE7nxhw="],["./assets/worker-v_RDo9Se.js","sha256-JrBnFZ6TS/1fU2bVjs1hX0/9kb4s3KsoChm7BDK4AM4="],["./favicon.ico","sha256-wRBLV52RLfOSmeENJCizqiOHOB259UYhxdSP55rT0MQ="],["./icon192.png","sha256-OAu6LRhW1uLK1Avl1zI0oey+9bEJ8ij/5AkvigcWefg="],["./icon512.png","sha256-mOILLX91vN6Z0tzBzhT/eMC/d17Bi2sfw5GllIsETQc="],["./index.html","sha256-QsQAGDOWdtBiTBdCUTDe4JDEbJ9kZuIyXg7GEIbVUaE="],["./manifest.webmanifest","sha256-V5pDex7ykxlJGOfAfRQeuD1sM2OyWNcETf/jlGChgso="],["./network.json","sha256-mn0zwUlU6deXp6X4N2rwMoGv4jeS6swIb2oRFd+vQjQ="],["./oz-client-analytics.js","sha256-iwFHWz51kQxaJiB0bTWQsecuSrenEyKkTsbnY3GCyso="],["./oz-service-manifest-031.js","sha256-XeVBq/f0IAsdhMwH/Rhjm6ptqrKCzsxCkOtXHIqdj3Q="],["./oz-supervision-031.js","sha256-XXyzngk5R674/cXuNtnMwH3Sp4DUCTQ3aQUEXx8kI/w="],["./shared/secp256k1-5cbbcb8adc7acc3b78a3.wasm","sha256-XLvLitx6zDt4o/0xx21XMwJwX/X9cU0D9aJgJZEZfLU="],["./shared/secp256k1-LICENSE.txt","sha256-rm8rdVBiRE0hjI3kZqDHO2hviShYVTU6Lq4K3lkz1mE="],["./shared/verify-schnorr.mjs","sha256-1YXxoDpzKEpdleNYvgewGG+7ejrFE5ZZ6bOSWQRp/Rk="],["./shell.json","sha256-9GZ1E3CE+/kgzqdQCXNFuEhvAlKluCXnhvkBBYEqxgg="]];
const indexURL = new URL('./index.html', scope).href;
const infoURL = new URL('./build-info.json', scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => {
    const requests = files.filter(([file])=>file!=='./index.html').map(([file, integrity]) => new Request(new URL(file, scope), {
      cache: 'reload',
      integrity,
    }));
    const indexIntegrity=files.find(([file])=>file==='./index.html')?.[1];
    const loadIndex=async()=>{
      const rawURL=new URL("./_host/index.bin",scope);
      const response=await fetch(new Request(rawURL,{cache:'reload',integrity:indexIntegrity}));
      if(!response.ok)throw Error('Application shell unavailable');
      const headers=new Headers(response.headers);headers.set('content-type','text/html; charset=utf-8');
      headers.delete('content-length');headers.delete('content-encoding');
      await cache.put(scope,new Response(await response.arrayBuffer(),{headers}));
    };
    return cache.addAll(requests).then(loadIndex).then(() => cache.add(new Request(infoURL, { cache: 'reload', integrity: "sha256-luWWn/GZs+PQESc0YJ/FeOy45rD6LaTOiHGJIp3rn/s=" })));
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name === cacheName) continue;
      if (name.startsWith(prefix)) {
        await caches.delete(name);
      } else if (name.startsWith('oz-shell-') && await (await caches.open(name)).match(indexURL)) {
        await caches.delete(name);
      }
    }
    await self.clients.claim();
  })());
});

async function fetchBuildInfo(request) {
  try {
    return await fetch(request, { cache: 'no-store' });
  } catch (error) {
    const saved = await (await caches.open(cacheName)).match(infoURL);
    if (saved) return saved;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  const pathURL = url.origin + url.pathname;
  if (pathURL === infoURL) {
    event.respondWith(fetchBuildInfo(request));
    return;
  }
  if (request.mode === 'navigate' && (pathURL === scope || pathURL === indexURL)) {
    event.respondWith((async () => (await (await caches.open(cacheName)).match(scope)) || fetch(request))());
    return;
  }
  event.respondWith((async () => (await (await caches.open(cacheName)).match(request)) || fetch(request))());
});

/* OZ resource 169 */
