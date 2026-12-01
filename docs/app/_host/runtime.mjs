// OZ-CLIENT-076 deployment boundary. Browser globals remain untouched.
// /app/ retains the established production identity and persistence names.
const native = globalThis;
function createRuntime() {
  const moduleURL = new URL(import.meta.url);
  const virtualAt = moduleURL.pathname.indexOf('/_oz/');
  const workerBase = native.window !== native ? new URL(native.location?.href || moduleURL).searchParams.get('oz-base') : null;
  const basePath = virtualAt === 0 ? (workerBase === '/' ? '/' : '/app/') : virtualAt > 0 ? moduleURL.pathname.slice(0, virtualAt + 1)
    : new URL('../', moduleURL).pathname;
  const baseURL = new URL(basePath, moduleURL.origin);
  const prefix = basePath === '/app/' ? '' : 'oz.deployment::' + encodeURIComponent(basePath) + '::';
  const scoped = name => prefix + String(name);
  const owns = name => prefix ? String(name).startsWith(prefix) : !String(name).startsWith('oz.deployment::');
  const unscoped = name => prefix ? String(name).slice(prefix.length) : String(name);
  const config = {
    websiteBaseURL: '../', networkURL: './network.json',
    publicIp: {url:'https://api64.ipify.org?format=json', timeoutMs:4000},
    geoip: {contract:{id:'OZ-SERVER-GEOIP-001/053',verified:true,version:'oz-geoip-1',requestTopic:'/oz/geoip/v1/request',responseTopic:'/oz/geoip/v1/reply',qos:0},maxAttempts:3}
  };
  let configuration;
  const runtime = {
    baseURL:baseURL.href, basePath, origin:baseURL.origin, prefix, config,
    appURL(path='') { return new URL(String(path).replace(/^\/app\//, '').replace(/^\//, ''), baseURL).href; },
    websiteURL(path='') { return new URL(String(path).replace(/^\//, ''), new URL(config.websiteBaseURL || '../',baseURL)).href; },
    resourceURL(path='') { return String(path).startsWith('/app/') ? this.appURL(path) : this.websiteURL(path); },
    get networkURL() { return new URL(config.networkURL || './network.json',baseURL).href; },
    storageKey:scoped, dbName:scoped, channelName:scoped, workerName:scoped,
    workerURL(path,revision) {
      if(!/^\d{3,}$/.test(String(revision)) || !/^[a-zA-Z0-9._-]+\.js$/.test(path))throw Error('Invalid worker resource');
      const url=new URL('_oz/workers/'+revision+'/app/assets/'+path,baseURL);url.searchParams.set('oz-base',basePath);return url;
    },
    isAppLocation(url=native.location?.href) {
      const actual=new URL(url,baseURL); return actual.origin===baseURL.origin &&
        [basePath,basePath+'index.html',basePath.slice(0,-1)].includes(actual.pathname);
    },
    configure() {
      if(!configuration) configuration=(async()=>{
        try {
          const response=await fetch(new URL('runtime-config.json',baseURL),{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4000)});
          if(!response.ok)return;
          const value=await response.json();
          if(!value||typeof value!=='object'||Array.isArray(value))return;
          if(typeof value.websiteBaseURL==='string')config.websiteBaseURL=value.websiteBaseURL;
          if(typeof value.networkURL==='string')config.networkURL=value.networkURL;
          for(const key of ['publicIp','geoip'])if(value[key]&&typeof value[key]==='object'&&!Array.isArray(value[key]))config[key]={...config[key],...value[key]};
        } catch { /* Local defaults keep transport startup independent of config fetch. */ }
      })();
      return configuration;
    }
  };
  function storage(name) {
    let source;
    try { source=native[name]; } catch { return undefined; }
    if(!source)return undefined;
    const keys=()=>Object.keys(source).filter(owns).map(unscoped);
    const api={
      getItem(key){return source.getItem(scoped(key));},
      setItem(key,value){source.setItem(scoped(key),String(value));},
      removeItem(key){source.removeItem(scoped(key));},
      clear(){for(const key of keys())source.removeItem(scoped(key));},
      key(index){return keys()[Number(index)]??null;},
      get length(){return keys().length;}
    };
    return new Proxy(api,{
      get(target,key){if(key===Symbol.toStringTag)return 'Storage';if(key in target)return Reflect.get(target,key);return typeof key==='string'?source.getItem(scoped(key)):undefined;},
      set(target,key,value){if(typeof key==='string'){source.setItem(scoped(key),String(value));return true;}return false;},
      deleteProperty(target,key){source.removeItem(scoped(key));return true;},
      ownKeys(){return keys();},
      getOwnPropertyDescriptor(target,key){return typeof key==='string'&&source.getItem(scoped(key))!==null?{enumerable:true,configurable:true,value:source.getItem(scoped(key)),writable:true}:undefined;},
      has(target,key){return key in target||typeof key==='string'&&source.getItem(scoped(key))!==null;}
    });
  }
  const localStorage=storage('localStorage'), sessionStorage=storage('sessionStorage');
  const indexedDB=native.indexedDB&&new Proxy(native.indexedDB,{
    get(target,key){
      if(key==='open'||key==='deleteDatabase')return (name,...args)=>target[key](scoped(name),...args);
      if(key==='databases')return async()=> (await target.databases()).filter(row=>owns(row.name)).map(row=>({...row,name:unscoped(row.name)}));
      const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;
    }
  });
  const locks=native.navigator?.locks&&{
    request(name,...args){return native.navigator.locks.request(scoped(name),...args);},
    async query(){const result=await native.navigator.locks.query();return Object.fromEntries(Object.entries(result).map(([key,rows])=>[key,rows.filter(row=>owns(row.name)).map(row=>({...row,name:unscoped(row.name)}))]));}
  };
  const navigator=native.navigator&&new Proxy(native.navigator,{
    get(target,key){if(key==='locks')return locks;const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}
  });
  const BroadcastChannel=typeof native.BroadcastChannel==='function'?class extends native.BroadcastChannel{constructor(name){super(scoped(name));}}:undefined;
  if(native.window===native) {
    native.ozRuntime=runtime;
    native.addEventListener('storage',event=>{
      if(event.key!==null&&!owns(event.key))return;
      const translated=new Event('oz:scoped-storage');
      Object.defineProperties(translated,{
        key:{value:event.key===null?null:unscoped(event.key)},oldValue:{value:event.oldValue},newValue:{value:event.newValue},
        url:{value:event.url},storageArea:{value:event.storageArea===native.sessionStorage?sessionStorage:localStorage}
      });
      native.dispatchEvent(translated);
    });
  }
  return {runtime,localStorage,sessionStorage,indexedDB,navigator,BroadcastChannel};
}
const state=native.__ozDeployment076??=createRuntime();
export const {runtime,localStorage,sessionStorage,indexedDB,navigator,BroadcastChannel}=state;
await runtime.configure();

/* OZ resource 076 */
