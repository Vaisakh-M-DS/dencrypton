const menuButton=document.getElementById('menu'),overlay=document.getElementById('navigation');
menuButton.onclick=()=>{overlay.showModal();menuButton.setAttribute('aria-expanded','true');document.getElementById('close').focus();};
document.getElementById('close').onclick=()=>overlay.close();
overlay.onclose=()=>menuButton.setAttribute('aria-expanded','false');
