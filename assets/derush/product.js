(() => {
  const byId = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  function translate() {
    const language = ["fr", "en", "ja"].indexOf(document.documentElement.lang);
    const text = key => derushCopy[key][Math.max(0, language)];
    all("[data-t]").forEach(el => el.textContent = text(el.dataset.t));
    all("[data-alt]").forEach(el => el.alt = text(el.dataset.alt));
    all("[data-label]").forEach(el => {
      const label = text(el.dataset.label);
      el.title = label;
      el.setAttribute("aria-label", label);
    });
  }
  document.addEventListener("languageChanged", translate);
  translate();

  const clock = frame => "00:" + (frame / 24).toFixed(1).padStart(4, "0");
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const chapters=all('.chapter');
  byId("lit-stars").innerHTML = '<svg><use href="#star"/></svg>'.repeat(5);
  const lit=all('#lit-stars svg');
  const unit=x=>Math.max(0,Math.min(1,x));
  let pending=false;
  function scrollEffects(){
    pending=false;
    const h=innerHeight;
    chapters.forEach((chapter,i)=>{
      const box=chapter.getBoundingClientRect();
      const v=reduce.matches?1:unit((h*.94-box.top-box.height*.12)/(h*.54));
      chapter.style.setProperty('--progress',v);
      if(i===0) document.querySelector('.scene-clock').textContent=clock(101+Math.round(v*182));
      if(i===1) lit.forEach((el,index)=>el.classList.toggle('unlit',index>v*5));
    });
  }
  function schedule(){if(!pending) requestAnimationFrame(scrollEffects);pending=true;}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  reduce.addEventListener('change',schedule);
  scrollEffects();
})();
