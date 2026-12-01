// OZ-WEB 033: one contained concept. Entirely local illustration, no client state.
export default function({document,window}) {
  const mounted=new WeakSet();
  function mount(root=document) {
    const list=root.querySelectorAll('[data-oz33-micro]');
    for(const el of list) {
      if(mounted.has(el))continue;
      mounted.add(el);
      const buttons=[...el.querySelectorAll('[data-oz33-option]')];
      const output=el.querySelector('[data-oz33-explanation]');
      if(!buttons.length||!output)continue;
      function choose(button) {
        for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
        output.textContent=button.dataset.explanation;
      }
      buttons.forEach((b,i)=>{
        b.addEventListener('click',e=>{e.stopPropagation();choose(b)});
        b.addEventListener('keydown',e=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
          e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length;
          buttons[n].focus();choose(buttons[n]);
        });
      });
    }
  }
  window.OZTraining={mount};
  mount(document);
}

/* OZ resource 060 */
