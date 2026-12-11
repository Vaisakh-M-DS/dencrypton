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
if(stageArea){
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stages=[...stageArea.querySelectorAll('[data-choice]')];
  let cycle;
  let visible=false;
  let manual=false;
  function schedule(){
    clearInterval(cycle);
    if(visible && !manual && !document.hidden && !reduced.matches){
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
  reduced.addEventListener('change',schedule);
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

const schematic = document.querySelector('.detailintro .schematic');
if (schematic) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function replay() {
    if (reducedMotion.matches) return;
    for (const stroke of schematic.querySelectorAll('.ink')) {
      stroke.getAnimations().forEach(animation => animation.cancel());
      stroke.animate([{strokeDasharray:'1',strokeDashoffset:1}, {strokeDasharray:'1',strokeDashoffset:0}],
        {duration:900, easing:'ease-out'});
    }
  }
  schematic.removeAttribute('aria-hidden');
  schematic.setAttribute('role', 'button');
  schematic.setAttribute('tabindex', '0');
  schematic.setAttribute('aria-label', 'Replay ' + document.querySelector('h1').textContent + ' diagram');
  schematic.addEventListener('click', replay);
  schematic.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      replay();
    }
  });
}
