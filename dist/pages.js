const menuButton=document.getElementById('menu'),overlay=document.getElementById('navigation');
menuButton.onclick=()=>{overlay.showModal();menuButton.setAttribute('aria-expanded','true');document.getElementById('close').focus();};
document.getElementById('close').onclick=()=>overlay.close();
overlay.onclose=()=>menuButton.setAttribute('aria-expanded','false');
document.querySelectorAll('[data-switch]').forEach(group=>{
 const controls=[...group.querySelectorAll('[data-choice]')];
 controls.forEach((control,index)=>control.onclick=()=>{
   controls.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===index)));
   group.querySelectorAll('[data-panel]').forEach((panel,n)=>panel.hidden=n!==index);
   if(group.classList.contains('industrywall'))group.querySelector('[data-panel]:not([hidden])').scrollIntoView({block:'center'});
 });
});

const stageArea=document.querySelector('.stageboard');
if(stageArea && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const stages=[...stageArea.querySelectorAll('[data-choice]')];
  let cycle;
  let visible=false;
  let manual=false;
  function schedule(){
    clearInterval(cycle);
    if(visible && !manual && !document.hidden){
      cycle=setInterval(()=>{
        const active=stages.findIndex(button=>button.getAttribute('aria-pressed')==='true');
        stages[(active+1)%stages.length].click();
      },6500);
    }
  }
  function takeControl(){manual=true;schedule();}
  stageArea.addEventListener('pointerdown',takeControl);
  stageArea.addEventListener('keydown',takeControl);
  stageArea.addEventListener('focusin',takeControl);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.35}).observe(stageArea);
  document.addEventListener('visibilitychange',schedule);
}
let lastHeaderScroll=scrollY;
addEventListener('scroll',()=>{
  const delta=scrollY-lastHeaderScroll;
  if(Math.abs(delta)<6)return;
  document.querySelector('header').classList.toggle('slide-away',delta>0 && scrollY>90);
  lastHeaderScroll=scrollY;
},{passive:true});
