// Load the authored Hardcore page as part of the selected website snapshot.
import {hardcoreUI} from "./ui.mjs";
const asset = path => globalThis.ozShipping?.url('web', path) || path;
const rendererPath = '/assets/hardcore-master-001/hardcore.mjs';
const masterPath = '/assets/home-master-001/en.json';

async function read(path, signal) {
  const response = await fetch(asset(path), {signal, credentials: 'same-origin'});
  if (!response.ok) throw new Error('Hardcore resources are unavailable');
  return response.json();
}

export function attachHardcore(root, {signal, master, onReady, onChange}) {
  let current, pending, remembered, lastFailure;
  let active = false;
  const ui = hardcoreUI(root.dataset.hardcoreLanguage || master?.locale?.language || 'en');

  function load() {
    if(current || signal.aborted)return Promise.resolve();
    if(pending)return pending;
    lastFailure=undefined;
    root.setAttribute('aria-busy', 'true');
    pending = Promise.all([
      import(asset(rendererPath)),
      master ?? read(root.dataset.hardcoreMaster || masterPath, signal),
      read(root.dataset.hardcoreSource, signal),
    ]).then(([module, creativeMaster, record]) => {
      if (signal.aborted) return;
      current = module.mountHardcore(root, {
        signal,
        master: creativeMaster,
        data: record,
        restore: remembered,
        onChange: () => { if (current) onChange?.(); },
      });
      current.setActive(active);
      root.removeAttribute('aria-busy');
      onReady?.(creativeMaster, root.querySelector('[data-hardcore-tickers]'));
      onChange?.();
    }).catch(error => {
      lastFailure=error;
      if (signal.aborted) return;
      console.warn('OZ Hardcore unavailable', error);
      root.removeAttribute('aria-busy');
      const message = root.ownerDocument.createElement('p');
      message.className = 'oz-hardcore-loading';
      message.setAttribute('role', 'status');
      message.textContent = ui.unavailable + ' ';
      const retry = root.ownerDocument.createElement('button');
      retry.type = 'button';
      retry.textContent = ui.retry;
      retry.addEventListener('click', () => {
        message.remove();
        load();
      }, {once:true, signal});
      message.append(retry);
      root.querySelector('.oz-hardcore-loading')?.remove();
      root.append(message);
    }).finally(() => {
      pending = null;
    });
    return pending;
  }

  return {
    async prewarm() {
      await load();
      if(signal.aborted)throw signal.reason || new DOMException('Aborted','AbortError');
      if(!current)throw lastFailure || Error('Hardcore resources are unavailable');
    },
    setActive(value) {
      active = value;
      if (current) current.setActive(value);
      else if (value) load();
    },
    read: () => current?.read() ?? remembered,
    restore(snapshot) {
      if (!snapshot) return;
      remembered = snapshot;
      current?.restore(snapshot);
    },
    canSelectIdentity: id => current?.canSelectIdentity(id) || false,
    selectIdentity: id => current?.selectIdentity(id) || false,
    activeIdentity: () => current?.activeIdentity(),
  };
}

/* OZ resource 102 */
