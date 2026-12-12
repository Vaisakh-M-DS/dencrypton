function initIndustryCanvas(gallery) {
  const viewport = gallery.querySelector('.industry-viewport');
  const grid = gallery.querySelector('.wallgrid');
  for (const industry of industryProfiles) {
    const link = document.createElement('a');
    link.href = 'industries.html#' + industry.slug;
    link.draggable = false;
    const photo = new Image();
    photo.src = industry.photo;
    photo.alt = '';
    photo.loading = 'lazy';
    const title = document.createElement('span');
    title.textContent = industry.name;
    link.append(photo, title);
    grid.append(link);
  }
  gallery.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{
    const index = button.dataset.view === 'index';
    gallery.classList.toggle('as-index',index);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      grid.animate([{opacity:.45, translate:'0 8px'}, {opacity:1, translate:'0 0'}],
        {duration:260, easing:'ease-out'});
    }
    gallery.querySelectorAll('[data-view]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    viewport.scrollTo({left:0,top:0,behavior:'instant'});
  });
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) * .28;
  viewport.scrollTop = matchMedia('(max-width:720px)').matches ? 0 : (viewport.scrollHeight - viewport.clientHeight) * .30;
  new IntersectionObserver(([entry]) => gallery.classList.toggle('canvas-visible', entry.isIntersecting))
    .observe(viewport);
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
}

function initIndustryDetails() {
  const page = document.querySelector('.industry-page');
  const header = page.querySelector('header');
  const nav = page.querySelector('.industry-nav');
  const rail = nav.querySelector('.industry-tabs');
  const wall = page.querySelector('.industrywall');
  const profiles = Array.from(wall.querySelectorAll('.sector-profile'));
  let profile, intro, heading;
  const observer = new ResizeObserver(measure);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = industryProfiles.map(industry => {
    const link = document.createElement('a');
    link.href = '#' + industry.slug;
    link.textContent = industry.name;
    rail.append(link);
    return link;
  });
  let selected = -1;

  function centerTab() {
    const tab = tabs[selected];
    if (!tab) return;
    rail.scrollTo({
      left: rail.scrollLeft + tab.getBoundingClientRect().left - rail.getBoundingClientRect().left
        - (rail.clientWidth - tab.offsetWidth) / 2,
      behavior: 'instant'
    });
  }
  function measure() {
    page.style.setProperty('--header-height', header.offsetHeight + 'px');
    page.style.setProperty('--nav-height', nav.offsetHeight + 'px');
    intro.style.setProperty('--intro-height', intro.offsetHeight + 'px');
    centerTab();
  }
  function select(index, navigate) {
    const industry = industryProfiles[index];
    const changed = selected !== index;
    selected = index;
    if (changed) {
      page.style.setProperty('--industry-accent', industry.accent);
      if (intro) observer.unobserve(intro);
      profile = profiles[index];
      intro = profile.querySelector('.profile-intro');
      heading = intro.querySelector('h1');
      document.title = industry.name + ' · Industries · Dencrypton';
      wall.replaceChildren(profile);
      observer.observe(intro);
      const photo = intro.querySelector('img');
      photo.loading = 'eager';
      tabs.forEach((tab, position) => {
        if (position === index) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
      nav.querySelector('.industry-counter').textContent = String(index + 1).padStart(2, '0') + ' / ' + tabs.length;
      page.querySelectorAll('[data-offset]').forEach(link => {
        const offset = Number(link.dataset.offset);
        const target = industryProfiles[(index + offset + tabs.length) % tabs.length];
        link.href = '#' + target.slug;
        link.setAttribute('aria-label', (offset < 0 ? 'Previous' : 'Next') + ' industry, ' + target.name);
      });
      if (!reduced.matches) {
        profile.getAnimations({subtree: true}).forEach(animation => animation.cancel());
        profile.animate([{opacity: .55}, {opacity: 1}], {duration: 280, easing: 'ease-out'});
        photo.animate([{clipPath: 'inset(0 0 3% 0)'}, {clipPath: 'inset(0)'}],
          {duration: 420, easing: 'ease-out'});
      }
    }
    centerTab();
    if (navigate) {
      profile.scrollIntoView({block: 'start', behavior: 'instant'});
      if (!nav.contains(document.activeElement)) heading.focus({preventScroll: true});
    }
  }
  function restore(navigate) {
    const hash = location.hash.slice(1).toLowerCase().replace(/%20/g, '-');
    const index = industryProfiles.findIndex(industry => industry.slug === hash);
    const saved = history.state?.industry;
    select(index >= 0 ? index : saved ?? Math.max(selected, 0), navigate && index >= 0);
    history.replaceState({...history.state, industry: selected}, '');
  }
  page.addEventListener('click', event => {
    const link = event.target.closest('.industry-tabs a, [data-offset]');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    restore(true);
  });
  window.addEventListener('hashchange', () => restore(true));
  restore(false);
  measure();
  [header, nav, rail].forEach(element => observer.observe(element));
}

const industryCanvas = document.querySelector('#industries.industrywall');
if (industryCanvas) initIndustryCanvas(industryCanvas);
if (document.querySelector('.industry-page')) initIndustryDetails();

// A browser can skip its cross-document animation when a navigation is interrupted.
function handleRouteTransition(event) {
  event.viewTransition?.ready.catch(error => {
    if (error.name !== 'AbortError' && error.name !== 'InvalidStateError') throw error;
  });
}
window.addEventListener('pageswap', handleRouteTransition);
window.addEventListener('pagereveal', handleRouteTransition);
