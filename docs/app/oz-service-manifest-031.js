(() => {
  // contract/services.js
  var logical = /^[a-z][a-z0-9-]{0,31}$/;
  function endpoint(raw, protocol) {
    if (typeof raw !== "string" || raw.length > 420 || !raw.startsWith(protocol + "//")) return;
    try {
      const u = new URL(raw);
      const loopback = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
      const localFixture = loopback.has(globalThis.location?.hostname) && loopback.has(u.hostname);
      if (u.protocol !== protocol || u.username || u.password || u.search || u.hash || !/^\/(?:[A-Za-z0-9._~-]+\/)*[A-Za-z0-9._~-]+$/.test(u.pathname) || u.pathname.split("/").some((s) => s === "." || s === "..") || u.href !== raw || !localFixture && !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(u.hostname) || /\.(local|internal|localhost)$/.test(u.hostname))
        return;
      return u.href;
    } catch {
    }
  }
  function services(doc) {
    if (doc?.version !== 2 || !Array.isArray(doc.servers) || doc.servers.length > 32)
      throw Error("Incompatible network manifest");
    const result = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set();
    for (const server of doc.servers) {
      if (!logical.test(server?.id) || typeof server.id !== "string") continue;
      if (seen.has(server.id)) {
        result.delete(server.id);
        continue;
      }
      seen.add(server.id);
      const record = {};
      for (const kind of ["mqtt", "nostr"]) {
        const s = server.services?.[kind];
        const url = endpoint(s?.url, "wss:"), admission = endpoint(s?.admission, "https:");
        if (!url || !admission || !Array.isArray(s.capabilities) || !s.capabilities.includes(kind === "mqtt" ? "admission-v1" : "external-introduction-v1"))
          continue;
        record[kind] = { url, admission, health: endpoint(s.health, "https:"), capabilities: s.capabilities };
      }
      result.set(server.id, record);
    }
    return result;
  }
  async function loadManifest(signal, manifestURL = new URL("/network.json", location.origin)) {
    const url = new URL(manifestURL);
    const response = await fetch(url, {
      signal,
      cache: "no-cache",
      redirect: "error",
      credentials: "omit",
      referrerPolicy: "no-referrer"
    });
    if (!response.ok || response.url !== url.href || response.headers.get("content-type")?.split(";")[0].trim() !== "application/json" || !response.body)
      throw Error("Network manifest unavailable");
    const reader = response.body.getReader(), out = new Uint8Array(32768);
    let len = 0;
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) break;
        if (len + value.length > out.length) {
          await reader.cancel();
          throw Error("Network manifest too large");
        }
        out.set(value, len);
        len += value.length;
      }
    } finally {
      reader.releaseLock();
    }
    return services(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(out.subarray(0, len))));
  }

  // <stdin>
  self.ozLoadManifest = loadManifest;
})();

/* OZ resource 937986500236525509 */
