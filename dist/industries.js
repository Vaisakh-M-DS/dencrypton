function initIndustryPanels(gallery) {
  const viewport = gallery.querySelector('.industry-viewport');
  const grid = gallery.querySelector('.wallgrid');
  const counter = gallery.querySelector('.panel-counter');
  const progress = gallery.querySelector('.panel-progress span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = industryProfiles.map((industry, index) => {
    const panel = document.createElement('article');
    panel.className = 'industry-panel';
    panel.style.setProperty('--label-size', Math.min(100, Math.round(1080 / industry.name.length)) + 'px');
    panel.style.setProperty('--mobile-label-size', Math.min(68, Math.round(600 / industry.name.length)) + 'px');
    const select = document.createElement('button');
    select.type = 'button';
    select.className = 'panel-select';
    select.setAttribute('aria-label', 'Select ' + industry.name);
    select.setAttribute('aria-pressed', String(index === 0));
    const photo = new Image();
    photo.src = industry.photo;
    photo.alt = '';
    photo.loading = 'lazy';
    photo.draggable = false;
    const label = document.createElement('span');
    label.className = 'panel-label';
    label.textContent = industry.name;
    select.append(photo, label);
    const details = document.createElement('div');
    details.className = 'panel-details';
    const title = document.createElement('h3');
    title.textContent = industry.name;
    const link = document.createElement('a');
    link.href = 'industries.html#' + industry.slug;
    link.textContent = 'Explore Industry ↗';
    details.append(title, link);
    panel.append(select, details);
    grid.append(panel);
    select.addEventListener('click', () => activate(index));
    return panel;
  });
  let active = 0;
  // A panel expanding or scrolling underneath a stationary pointer isn't a new hover.
  let lastX, lastY, lastTouch = -Infinity;
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') lastTouch = performance.now();
  });
  viewport.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || performance.now() - lastTouch < 900) return;
    if (event.clientX === lastX && event.clientY === lastY) return;
    lastX = event.clientX;
    lastY = event.clientY;
    const index = panels.indexOf(event.target.closest('.industry-panel'));
    if (index >= 0 && index !== active) activate(index);
  });
  function revealPanel() {
    const panel = panels[active];
    const rect = panel.getBoundingClientRect();
    const frame = viewport.getBoundingClientRect();
    const shift = Math.min(0,rect.left-frame.left) || Math.max(0,rect.right-frame.right);
    if (Math.abs(shift) > 1) viewport.scrollBy({left:shift,behavior:reduced.matches?'instant':'smooth'});
  }
  grid.addEventListener('transitionend', event => {
    if (event.propertyName === 'flex-basis' && event.target === panels[active]) revealPanel();
  });
  new ResizeObserver(revealPanel).observe(viewport);
  function activate(index, move = true) {
    active = (index + panels.length) % panels.length;
    panels.forEach((panel, position) => {
      const selected = position === active;
      panel.classList.toggle('is-active', selected);
      panel.querySelector('button').setAttribute('aria-pressed', String(selected));
      panel.querySelector('.panel-details').inert = !selected;
    });
    counter.textContent = String(active + 1).padStart(2, '0') + ' / ' + panels.length;
    progress.style.width = ((active + 1) / panels.length * 100) + '%';
    if (move) requestAnimationFrame(revealPanel);
  }
  activate(0, false);
  gallery.querySelector('.panel-prev').addEventListener('click', () => activate(active - 1));
  gallery.querySelector('.panel-next').addEventListener('click', () => activate(active + 1));
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport && !event.target.matches('.panel-select')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      activate(active + (event.key === 'ArrowRight' ? 1 : -1));
      if (event.target !== viewport) panels[active].querySelector('button').focus({preventScroll:true});
    }
  });
  let startX = null;
  let startY = 0;
  viewport.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { startX = null; return; }
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, {passive: true});
  viewport.addEventListener('touchend', event => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      activate(active + (dx < 0 ? 1 : -1));
    }
  }, {passive: true});
  new IntersectionObserver(([entry]) => gallery.classList.toggle('panels-visible', entry.isIntersecting), {threshold: .12}).observe(viewport);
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
    if (saved !== selected) history.replaceState({...history.state, industry: selected}, '');
  }
  page.addEventListener('click', event => {
    const link = event.target.closest('.industry-tabs a, [data-offset]');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const index = industryProfiles.findIndex(industry => '#' + industry.slug === link.hash);
    if (index < 0) return;
    if (link.hash !== location.hash) history.pushState({industry:index}, '', link.hash);
    select(index,true);
  });
  window.addEventListener('hashchange', () => restore(true));
  restore(false);
  measure();
  [header, nav, rail].forEach(element => observer.observe(element));
}

const industryCanvas = document.querySelector('#industries.industrywall');
if (industryCanvas) initIndustryPanels(industryCanvas);
if (document.querySelector('.industry-page')) initIndustryDetails();

// A browser can skip its cross-document animation when a navigation is interrupted.
function handleRouteTransition(event) {
  event.viewTransition?.ready.catch(error => {
    if (error.name !== 'AbortError' && error.name !== 'InvalidStateError') throw error;
  });
}
window.addEventListener('pageswap', handleRouteTransition);
window.addEventListener('pagereveal', handleRouteTransition);
