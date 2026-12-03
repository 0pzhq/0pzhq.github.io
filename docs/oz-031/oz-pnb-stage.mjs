// Reversible activation for a prepared, connected route candidate.
// The shared website host owns the atomic canvas, history and analytics commit.
const key=Symbol.for('oz.pnb.staged-route.v1');
export function stageFor(node){return node?.closest?.('[data-oz-pnb-staging]')?.[key]??null;}
export function createPnbStage(root,{signal,transition=null,destination=null}={}) {
  if(signal?.aborted) throw Error('Route stage unavailable');
  if(root[key]) throw Error('Route stage already exists');
  let phase='staging',pending=[],undo=[],finalizers=[];
  const reverse=()=>{for(const fn of undo.reverse())try{fn();}catch{} undo=[];finalizers=[];};
  const stage={transition,destination,get phase(){return phase;},get reversible(){return pending.every(item=>item.reversible);},defer(fn,{reversible=false}={}){
    if(phase!=='staging')throw Error('Route stage is no longer writable');
    if(typeof fn!=='function')throw TypeError('Expected activation function');
    pending.push({fn,reversible});
  },activate(){
    if(phase!=='staging'||signal?.aborted)throw Error('Route stage unavailable');
    if(!root.isConnected)throw Error('Route stage must remain connected');
    phase='activating';root.removeAttribute('data-oz-pnb-staging');delete root[key];
    try{for(const {fn} of pending){const action=fn();if(typeof action==='function')undo.push(action);else if(action){if(typeof action.rollback==='function')undo.push(action.rollback);if(typeof action.finalize==='function')finalizers.push(action.finalize);}}phase='active';pending=[];}
    catch(error){reverse();phase='failed';pending=[];throw error;}
  },rollback(){if(phase==='active'){reverse();phase='rolledback';}},finalize(){if(phase==='active'){undo=[];phase='committed';for(const fn of finalizers)try{fn();}catch{}finalizers=[];}},dispose(){if(phase==='staging'){phase='disposed';pending=[];root.removeAttribute('data-oz-pnb-staging');delete root[key];}}};
  root[key]=stage;root.setAttribute('data-oz-pnb-staging','');
  signal?.addEventListener('abort',stage.dispose,{once:true});
  return stage;
}
// Wait for a staging resource without letting a cancelled candidate hang forever.
export function waitForStage(promise,signal){
 if(signal?.aborted)return Promise.reject(signal.reason || new DOMException('Aborted','AbortError'));
 return new Promise((resolve,reject)=>{
  const abort=()=>{cleanup();reject(signal.reason || new DOMException('Aborted','AbortError'));};
  const cleanup=()=>signal?.removeEventListener('abort',abort);
  signal?.addEventListener('abort',abort,{once:true});
  Promise.resolve(promise).then(value=>{cleanup();resolve(value)},error=>{cleanup();reject(error)});
 });
}

/* OZ resource 102 */
