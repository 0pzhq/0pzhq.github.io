// The live owner holds native MQTT receive times for all of its brokers.
// A service-worker wake only asks that owner to validate its own connections.
let checkedAt = 0;
async function supervise(force) {
  const now = Date.now();
  if (!force && now - checkedAt < 30000) return;
  checkedAt = now;
  const windows = await clients.matchAll({type:'window'});
  for (const client of windows) client.postMessage({type:'oz-031-validate'});
}
self.addEventListener('activate', event => event.waitUntil(supervise(true)));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') event.waitUntil(supervise(false));
});
self.addEventListener('sync', event => {
  if (event.tag === 'oz-031-network') event.waitUntil(supervise(true));
});

/* OZ resource 076 */
