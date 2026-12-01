import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
import {controllers052} from './protocol-controllers.js';

// Private cleanup is part of consolidation. A queue entry exists only after the
// private consumer has committed the local result and its required receipt.
// The injected store encrypts entries with the existing device memory key.
export class CustodyCleanupController052 {
  constructor({store, endpoint, policy, connected, send, maxEntries = 4096, maxBytes = 4 * 1024 * 1024, debounceMs = 500, maxDelayMs = 2000}) {
    Object.assign(this, {store, endpoint, policy, connected, send, maxEntries, maxBytes, debounceMs, maxDelayMs});
    this.pending = new Map();
    this.timers = new Map();
    this.firstQueued = new Map();
    this.active = new Map();
    this.cooldowns = new Map();
    this.failures = new Map();
    this.serial = Promise.resolve();
    this.bytes = 0;
    this.stats = {admitted: 0, deduplicated: 0, batches: 0, requested: 0, removed: 0, absent: 0, retried: 0, errors: 0, expired: 0, cancelled: 0};
    this.ready = this.restore();
    this.ready.catch(error => { this.lastError = error.message; });
    controllers052.register('custody-cleanup', 'Encrypted durable cleanup queue; debounced authenticated batches after local processing', () => this.snapshot());
  }

  serialize(work) {
    const next = this.serial.then(work);
    this.serial = next.catch(() => {});
    return next;
  }

  // Reserve the largest retry metadata representation at admission so retries
  // cannot increase the bounded allocation estimate beyond its original cost.
  size(row) { return JSON.stringify({...row, nextAt: Number.MAX_SAFE_INTEGER, attempts: 1000000}).length * 2 + 96; }

  valid(row) {
    return row && typeof row.queueKey === 'string' && /^[a-f0-9]{64}$/.test(row.queueKey) &&
      typeof row.server === 'string' && row.server.length <= 64 && typeof row.owner === 'string' && row.owner.length <= 192 &&
      typeof row.key === 'string' && /^04[a-f0-9]{128}$/i.test(row.key) &&
      typeof row.id === 'string' && row.id.length > 0 && row.id.length <= 512 &&
      Number.isSafeInteger(row.expires) && Number.isSafeInteger(row.queuedAt) && Number.isSafeInteger(row.nextAt) && row.nextAt >= 0 &&
      Number.isSafeInteger(row.attempts) && row.attempts >= 0 && row.attempts <= 1000000;
  }

  async restore() {
    const rows=await this.store.load(this.maxEntries+1), discard=[], next=new Map();
    let bytes=0, deferred=rows.length>this.maxEntries;
    for(const row of rows){
      if(!this.valid(row))throw Error('Private cleanup queue could not be validated; custody is preserved.');
      if(row.expires<=Date.now()){discard.push(row.queueKey);this.stats.expired++;continue;}
      const size=this.size(row);
      if(next.size>=this.maxEntries||bytes+size>this.maxBytes){deferred=true;continue;}
      const old=this.pending.get(row.queueKey);
      next.set(row.queueKey,old?.attempts===row.attempts && old.nextAt===row.nextAt ? old : row);
      bytes+=size;
    }
    if(discard.length){
      await this.store.write([],discard);
      if(!next.size && deferred)return this.restore();
    }
    this.pending=next;this.bytes=bytes;this.deferred=deferred;
  }
  async reload(server) {
    await this.ready;
    await this.serialize(()=>this.restore());
    this.wake(server);
  }
  async keyFor(server, endpoint, id) {
    const tuple = JSON.stringify([server, endpoint.owner, endpoint.route.sign, id]);
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tuple));
    return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('');
  }

  async enqueue(server, endpoint, record, knownKey) {
    await this.ready;
    const queueKey = knownKey ?? await this.keyFor(server, endpoint, record.id);
    await this.serialize(async () => {
      if (this.endpoint(endpoint.owner, endpoint.route.sign) !== endpoint) throw Error('Private cleanup ownership changed.');
      if (this.pending.has(queueKey)) { this.stats.deduplicated++; return; }
      const row = {queueKey, server, owner: endpoint.owner, key: endpoint.route.sign, id: record.id, expires: record.expires, queuedAt: Date.now(), nextAt: 0, attempts: 0};
      if (!this.valid(row) || row.expires <= Date.now()) throw Error('Private cleanup eligibility expired.');
      const bytes = this.size(row);
      if (this.pending.size >= this.maxEntries || this.bytes + bytes > this.maxBytes) throw Error('Private cleanup queue is full; relay custody is preserved for the next consolidation.');
      await this.store.write([row], [], {admit:true,maxEntries:this.maxEntries,maxBytes:this.maxBytes});
      this.pending.set(queueKey, row); this.bytes += bytes; this.stats.admitted++;
    });
    this.schedule(server);
  }

  schedule(server, retryAt) {
    clearTimeout(this.timers.get(server)); this.timers.delete(server);
    if (!this.connected(server) || !this.policy(server)?.capabilities?.includes('cleanup-batch') || this.active.has(server)) return;
    const rows = [...this.pending.values()].filter(row => row.server === server);
    if (!rows.length) { this.firstQueued.delete(server); return; }
    const now = Date.now();
    if (!this.firstQueued.has(server)) this.firstQueued.set(server, now);
    const due = Math.min(...rows.map(row => this.endpoint(row.owner,row.key) ? row.nextAt : row.expires));
    const debounce = Math.min(now + this.debounceMs, this.firstQueued.get(server) + this.maxDelayMs);
    const when = retryAt ?? Math.max(due, debounce, this.cooldowns.get(server) ?? 0);
    this.timers.set(server, setTimeout(() => { this.timers.delete(server); void this.flush(server).catch(() => {}); }, Math.min(2147000000, Math.max(0, when - now))));
  }

  wake(server) {
    this.ready.then(() => this.schedule(server)).catch(() => {});
  }

  suspend(server) {
    clearTimeout(this.timers.get(server)); this.timers.delete(server); this.firstQueued.delete(server);
  }

  async discardOwner(owner, keys) {
    await this.ready;
    await this.serialize(async () => {
      const rows = [...this.pending.values()].filter(row => row.owner === owner && (!keys || keys.includes(row.key)));
      if (!rows.length) return;
      await this.store.write([], rows.map(row => row.queueKey));
      for (const row of rows) { this.pending.delete(row.queueKey); this.bytes -= this.size(row); this.stats.cancelled++; }
    });
  }

  async prune() {
    await this.serialize(async () => {
      const rows = [...this.pending.values()].filter(row => row.expires <= Date.now());
      if (!rows.length) return;
      await this.store.write([], rows.map(row => row.queueKey));
      for (const row of rows) {
        this.pending.delete(row.queueKey); this.bytes -= this.size(row);
        this.stats[row.expires <= Date.now() ? 'expired' : 'cancelled']++;
      }
    });
  }

  flush(server) {
    if (this.active.has(server)) return this.active.get(server);
    const work = navigator.locks.request('oz-private-cleanup-052/'+server,async()=>{
      await this.flushBatch(server);
      if(this.deferred){
        await this.reload(server);
        for(const id of new Set([...this.pending.values()].map(row=>row.server)))this.wake(id);
      }
    }).then(value => {
      this.failures.delete(server); this.cooldowns.delete(server); return value;
    }, error => {
      const failures = Math.min(6, (this.failures.get(server) ?? 0) + 1);
      this.failures.set(server, failures); this.lastError = error.message; this.stats.errors++;
      this.cooldowns.set(server, Date.now() + Math.min(60000, 2000 * 2 ** (failures - 1)) * (.9 + Math.random() * .2));
      throw error;
    }).finally(() => {
      this.active.delete(server); this.firstQueued.delete(server); this.schedule(server);
    });
    this.active.set(server, work);
    return work;
  }

  async flushBatch(server) {
    await this.ready; await this.serial;
    const policy = this.policy(server);
    if (!this.connected(server) || !policy?.capabilities?.includes('cleanup-batch')) return;
    await this.prune();
    const maxKeys = Math.max(1, Math.min(256, policy.dropBatchEndpoints ?? 32));
    const maxIDs = Math.max(1, Math.min(1024, policy.dropBatchIDs ?? 128));
    const selected = [], groups = new Map();
    for (const row of [...this.pending.values()].filter(row => row.server === server && row.nextAt <= Date.now()).sort((a, b) => a.key.localeCompare(b.key) || a.id.localeCompare(b.id))) {
      if (selected.length >= maxIDs) break;
      if (!groups.has(row.key) && groups.size >= maxKeys) continue;
      const endpoint = this.endpoint(row.owner, row.key);
      if (!endpoint) continue;
      if (groups.has(row.key) && groups.get(row.key).endpoint !== endpoint) continue;
      if (!groups.has(row.key)) groups.set(row.key, {endpoint, ids: []});
      groups.get(row.key).ids.push(row.id); selected.push(row);
    }
    if (!selected.length) return;
    // Other windows may have settled the same durable entries since startup.
    // Check only key existence, leaving ciphertext unopened.
    if(this.store.exists) {
      const present=await this.store.exists(selected.map(row=>row.queueKey));
      if(present.some(found=>!found)){
        await this.serialize(async()=>{
          selected.forEach((row,i)=>{
            if(!present[i]&&this.pending.get(row.queueKey)===row){this.pending.delete(row.queueKey);this.bytes-=this.size(row);}
          });
        });
        // Rebuild groups from remaining entries on the next bounded flush.
        return;
      }
    }
    const authorized = () => this.connected(server) && selected.every(row => this.pending.get(row.queueKey) === row && this.endpoint(row.owner, row.key) === groups.get(row.key).endpoint);
    const accepted = new Map();
    let failure;
    try {
      if (!authorized()) throw Error('Private cleanup ownership changed.');
      this.stats.batches++; this.stats.requested += selected.length;
      const response = await this.send(server, [...groups.values()], authorized);
      if (!Array.isArray(response.results) || response.results.length > maxIDs) throw Error('Invalid private cleanup batch response.');
      const expected = new Map(selected.map(row => [JSON.stringify([row.key, row.id]), row]));
      for (const result of response.results) {
        const id = JSON.stringify([result?.key, result?.id]);
        if (!expected.has(id) || accepted.has(id) || !['removed', 'absent'].includes(result.status)) throw Error('Invalid private cleanup outcome.');
        accepted.set(id, result.status);
      }
      if (accepted.size !== selected.length) failure = Error('Private cleanup response is incomplete; unresolved IDs remain queued.');
    } catch (error) { failure = error; }
    await this.serialize(async () => {
      const removed = [], updates = [];
      const batchAttempts = Math.max(...selected.map(row => row.attempts)) + 1;
      const retryBase = batchAttempts <= 3 ? Math.min(60000, 2000 * 2 ** (batchAttempts - 1)) : policy.intervalMs ?? 300000;
      const retryAt = Date.now() + Math.round(retryBase * (.9 + Math.random() * .2));
      for (const row of selected) {
        if (this.pending.get(row.queueKey) !== row) continue;
        const outcome = accepted.get(JSON.stringify([row.key, row.id]));
        if (outcome) { removed.push(row); continue; }
        const attempts = Math.min(1000000, row.attempts + 1);
        updates.push({...row, attempts, nextAt: retryAt});
      }
      // A lost response or local write failure leaves the original encrypted
      // entries eligible. The next signed batch safely reconciles absent IDs.
      await this.store.write(updates, removed.map(row => row.queueKey));
      for (const row of removed) {
        this.pending.delete(row.queueKey); this.bytes -= this.size(row);
        this.stats[accepted.get(JSON.stringify([row.key, row.id]))]++;
      }
      for (const row of updates) {
        const old = this.pending.get(row.queueKey);
        this.bytes += this.size(row) - this.size(old); this.pending.set(row.queueKey, row); this.stats.retried++;
      }
    });
    if (failure) { this.lastError = failure.message; throw failure; }
    this.lastError = '';
  }

  snapshot() {
    return {state: this.active.size ? 'flushing' : this.lastError ? 'pending-retry' : this.pending.size ? 'queued' : 'idle', pending: this.pending.size, active: this.active.size, estimatedBytes: this.bytes, maxEntries: this.maxEntries, maxBytes: this.maxBytes, debounceMs: this.debounceMs, ...this.stats, lastError: this.lastError ?? ''};
  }
}

/* OZ resource 076 */
