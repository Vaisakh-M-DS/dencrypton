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
