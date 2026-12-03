const mounted = new WeakMap();

export default function mountPNBNavigation({document,signal}){
  const mast = document.querySelector("[data-oz-pnb]");
  if(!mast||signal?.aborted||mounted.get(mast)===signal)return;
  mounted.set(mast,signal);
  signal?.addEventListener("abort",()=>mounted.delete(mast),{once:true});
  const panels = [...mast.querySelectorAll(".oz-pnb-menu, .oz-edition-picker")];
  const listen=(target,type,handler)=>target.addEventListener(type,handler,{signal});
  function close(panel,restoreFocus=false){
    if(!panel.open)return;
    panel.open=false;
    if(restoreFocus)panel.querySelector("summary")?.focus();
  }
  for(const panel of panels){
    listen(panel,"toggle",()=>{
      if(panel.open)for(const other of panels)if(other!==panel)close(other);
    });
    listen(panel,"click",event=>{
      if(event.target.closest("a[href]"))close(panel);
    });
    listen(panel,"keydown",event=>{
      if(event.key!=="Escape"||!panel.open)return;
      event.preventDefault();
      close(panel,true);
    });
  }
  listen(globalThis.document,"pointerdown",event=>{
    for(const panel of panels)if(!panel.contains(event.target))close(panel);
  });
}
/* OZ resource 094 */
