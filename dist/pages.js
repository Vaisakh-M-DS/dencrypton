const menuButton=document.getElementById('menu'),overlay=document.getElementById('navigation');
menuButton.onclick=()=>{overlay.showModal();menuButton.setAttribute('aria-expanded','true');document.getElementById('close').focus();};
document.getElementById('close').onclick=()=>overlay.close();
overlay.onclose=()=>menuButton.setAttribute('aria-expanded','false');
document.querySelectorAll('[data-switch]').forEach(group=>{
 const controls=[...group.querySelectorAll('[data-choice]')];
 controls.forEach((control,index)=>control.onclick=()=>{
   controls.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===index)));
   if (group.classList.contains('stageboard') && matchMedia('(max-width:720px)').matches) {
     const rail=control.parentElement;
     rail.scrollTo({left:control.offsetLeft-rail.offsetLeft-(rail.clientWidth-control.offsetWidth)/2,behavior:'instant'});
   }
   group.querySelectorAll('[data-panel]').forEach((panel,n)=>panel.hidden=n!==index);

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

const deck = document.querySelector('.workdeck');
if (deck) {
  const cards = [...deck.querySelectorAll('.workcards article')];
  const pinLayout = matchMedia('(min-width: 721px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  function paintDeck() {
    frame = 0;
    if (!pinLayout.matches) return;
    const rect = deck.getBoundingClientRect();
    const pinned = deck.firstElementChild;
    const travel = rect.height - pinned.offsetHeight;
    const progress = (parseFloat(getComputedStyle(pinned).top) - rect.top) / travel;
    cards.forEach((card, i) => {
      const phase = Math.min(1, Math.max(0, (progress - i * .195) / .36));
      const ease = phase * phase * (3 - 2 * phase);
      card.style.setProperty('--deal', ease.toFixed(4));
      card.style.opacity = Math.min(1,phase * 4);
    });
  }
  function updateDeck() { if (!frame) frame = requestAnimationFrame(paintDeck); }
  addEventListener('scroll', updateDeck, {passive:true});
  addEventListener('resize', updateDeck);
  pinLayout.addEventListener('change', () => { cards.forEach(card=>card.style.removeProperty('opacity')); updateDeck(); });
  paintDeck();
}

const showcase = document.querySelector('.switchstage');
if (showcase) {
  const controls = [...showcase.querySelectorAll('[data-choice]')];
  const photos = ['restaurants','hospitality','jewellery','salons'];
  const pairs = [[0,2],[1,0],[2,1],[3,0],[2,3],[1,3]];
  controls.forEach((button, i) => button.addEventListener('click', () => {
    showcase.style.setProperty('--turn', (i % 2 ? -1 : 1) + 'deg');
    [...showcase.querySelectorAll('.sidefolio')].forEach((link, n) => {
      const name = photos[pairs[i][n]];
      link.href = 'industries.html#' + name;
      link.querySelector('img').src = 'media/' + name + '.jpg';
      link.querySelector('span').textContent = 'Industries / ' + name[0].toUpperCase() + name.slice(1);
    });
  }));
}

const gallery = document.querySelector('.industrywall');
if (gallery) {
  const viewport = gallery.querySelector('.industry-viewport');
  const tiles = [...gallery.querySelectorAll('[data-choice]')];
  const slug = tile => tile.textContent.trim().toLowerCase().replaceAll(' ', '-');
  function openSector(i) {
    const panel = gallery.querySelector('[data-panel="'+i+'"]');
    panel.querySelector('h2').focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  tiles.forEach((tile,i) => tile.addEventListener('click', () => {
    history.replaceState(null,'','#' + slug(tile));
    openSector(i);
  }));
  function applyHash() {
    const tile = tiles.find(tile=>slug(tile)===location.hash.slice(1));
    if (tile) tile.click();
  }
  addEventListener('hashchange',applyHash);
  gallery.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{
    const index = button.dataset.view === 'index';
    gallery.classList.toggle('as-index',index);
    gallery.querySelectorAll('[data-view]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    viewport.scrollTo({left:0,top:0,behavior:'instant'});
  });
  viewport.scrollLeft = (viewport.scrollWidth-viewport.clientWidth)*.28;
  viewport.scrollTop = (viewport.scrollHeight-viewport.clientHeight)*.30;
  let drag, moved = false;
  viewport.addEventListener('pointerdown',e=>{
    moved = false;
    if (e.pointerType!=='mouse' || e.button!==0 || gallery.classList.contains('as-index')) return;
    drag = {x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
  });
  viewport.addEventListener('pointermove',e=>{
    if (!drag || !e.buttons) {drag=null; return;}
    if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5 && !moved) return;
    moved=true;
    viewport.setPointerCapture(e.pointerId);
    viewport.scrollLeft=drag.left+drag.x-e.clientX;
    viewport.scrollTop=drag.top+drag.y-e.clientY;
  });
  viewport.addEventListener('pointerup',()=>{drag=null;});
  viewport.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
  applyHash();
}

if (stageArea) {
  const strokes = [
    'M-15 80C18 10 123 -25 104 28S8 28 16 81 90 124 138 56',
    'M-12 22C38 -35 115 60 68 79S9 62 42 43 91 47 125 100',
    'M5 -6C113 10 98 58 50 62S-9 14 24 38 88 102 125 96',
    'M-16 64Q48 -27 80 19T39 72Q3 47 39 44T123 70',
    'M10 -16Q128 46 58 56T29 100Q85 143 120 60'
  ];
  stageArea.querySelectorAll('[data-choice]').forEach((button, i) => {
    const ns = 'http://www.w3.org/2000/svg';
    const drawing = document.createElementNS(ns,'svg');
    drawing.setAttribute('class','stage-scribble');
    drawing.setAttribute('viewBox','0 0 110 100');
    drawing.setAttribute('aria-hidden','true');
    const path = document.createElementNS(ns,'path');
    path.setAttribute('pathLength','1');
    path.setAttribute('d',strokes[i]);
    drawing.append(path);
    button.prepend(drawing);
  });
}
addEventListener('scroll',()=>document.querySelector('header').classList.toggle('raised',scrollY>90),{passive:true});
