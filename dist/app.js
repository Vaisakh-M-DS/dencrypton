const services = [
  ['Website Development','Business and corporate websites, e-commerce stores and campaign landing pages. We redesign existing sites, maintain hosting and pair new builds with SEO from the start.'],
  ['SEO','On-page, off-page and technical SEO for local businesses and e-commerce stores. We improve Google Business Profiles and plan content around the keywords customers actually search.'],
  ['Performance Marketing','Meta and Google Ads for lead generation and sales. We connect retargeting campaigns to relevant landing pages and track conversions through the enquiry or checkout.'],
  ['SMM','Social media strategy and day-to-day management, from graphic design and reels to community conversations and replies.'],
  ['Creative & Video Production','Commercial ads, AI videos, product photography and corporate films, with editing, motion graphics and reels tailored to each channel.'],
  ['Business Technology & Automation','Custom software, CRM systems, WhatsApp automation and AI chatbots that route enquiries, follow up with customers and automate repetitive processes.']
];
const el = id => document.getElementById(id);
services.forEach(([title, body], index) => {
  const row = document.createElement('article');
  row.className = 'service-card';
  row.style.setProperty('--index',index);
  const number = document.createElement('small');
  number.textContent = String(index+1).padStart(2,'0');
  const heading = document.createElement('h3');
  heading.textContent = title;
  const description = document.createElement('p');
  description.textContent = body;
  const more = document.createElement('a');
  more.className = 'service-more';
  more.textContent = 'More information';
  more.setAttribute('aria-label','More information about '+title);
  more.href = ["website-development.html", "seo.html", "performance-marketing.html", "smm.html", "creative-video-production.html", "business-technology-automation.html"][index];
  const diagram = document.createElement('img');
  diagram.className = 'service-diagram';
  diagram.alt = '';
  diagram.src = 'media/service-diagrams/' + more.getAttribute('href').replace('.html', '.svg');
  row.append(number,heading,description,more,diagram);
  const marker = document.createElement('div');
  marker.className = 'service-marker';
  marker.setAttribute('aria-hidden','true');
  el('serviceRows').append(marker,row);

});
const dialog = el('navigation');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const opening = document.querySelector('.opening');
if ((!location.hash || location.hash === '#home') && !motion.matches && scrollY === 0) {
  document.documentElement.classList.add('introducing','opening-hero');
  const finishOpening = () => document.documentElement.classList.remove('introducing');
  opening.addEventListener('animationend', event => {
    if (event.target === opening) finishOpening();
  });
  for (const input of ['wheel','touchstart','pointerdown','keydown']) {
    window.addEventListener(input, finishOpening, {once:true,passive:true});
  }
  setTimeout(finishOpening,1600);
}
const compactLayout = matchMedia('(max-width:720px)');
const story = document.querySelector('.story');
story.classList.add('motion-ready');
const screen = story.querySelector('.story-screen');
const header = document.querySelector('header');
const storyLines = [...screen.querySelectorAll('.story-lines span')];
const serviceCards = [...document.querySelectorAll('.service-card')];
const serviceMarkers = [...document.querySelectorAll('.service-marker')];
const shortScreen = matchMedia('(max-height:500px) and (pointer:coarse)');
const compactCards = matchMedia('(max-width:720px), (max-height:620px)');
const stack = el('services');
const stackHeading = stack.querySelector('h2');
function measureStack() {
  const navBottom = parseFloat(getComputedStyle(header).top) + header.offsetHeight;
  const headingTop = Math.ceil(navBottom) + 12;
  const belowHeading = headingTop + stackHeading.offsetHeight + 20;
  const step = compactCards.matches ? 4 : 6;
  const tallest = Math.max(...serviceCards.map(card => card.offsetHeight));
  const lastPin = innerHeight - tallest - 24 - step * (serviceCards.length - 1);
  // If both won't fit, let the heading scroll out before the stack pins.
  const keepHeading = !compactCards.matches && belowHeading <= lastPin;
  const top = keepHeading ? belowHeading : Math.min(headingTop + 6, lastPin);
  stack.style.setProperty('--heading-position', keepHeading ? 'sticky' : 'static');
  stack.style.setProperty('--heading-top', keepHeading ? headingTop + 'px' : 'auto');
  stack.style.setProperty('--stack-top', top + 'px');
  stack.style.setProperty('--stack-step', step + 'px');
  scheduleStory();
}
const cardObserver = new ResizeObserver(measureStack);
cardObserver.observe(header, {box:'border-box'});
cardObserver.observe(stackHeading);
window.addEventListener('resize', measureStack);
serviceCards.forEach((card, i) => {
  cardObserver.observe(card);
  // A sticky card can have keyboard focus underneath a later card.
  card.querySelector('a').addEventListener('focus', event => {
    if (!event.target.matches(':focus-visible') || motion.matches) return;
    const top = parseFloat(getComputedStyle(card).top);
    const marker = serviceMarkers[i].getBoundingClientRect().top;
    if (marker < top || card.getBoundingClientRect().bottom > innerHeight) {
      window.scrollBy({top:marker - top,behavior:'instant'});
    }
  });
});
function paintServices() {
  if (motion.matches) return;
  const bounds = stack.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  const positions = serviceMarkers.map(marker => marker.getBoundingClientRect().top);
  const pins = serviceCards.map(card => parseFloat(getComputedStyle(card).top) || 0);
  const sizes = serviceCards.map(card => [card.offsetWidth, card.offsetHeight]);
  const distance = Math.max(180,innerHeight * .55);
  const rotation = compactCards.matches ? .5 : 1;
  serviceCards.forEach((card,index) => {
    const pin = pins[index];
    const arrival = Math.min(1,Math.max(0,(positions[index]-pin)/distance));
    const covered = Math.min(1,Math.max(0,1-((positions[index+1] ?? Infinity)-pin)/distance));
    const tilt = index % 2 ? rotation : -rotation;
    const angle = tilt * (.8 + arrival * 4);
    const scale = 1 - .035 * arrival - .045 * covered;
    // Rotate about the center, then align the bounding box's top to the marker.
    const [width, height] = sizes[index];
    const radians = Math.abs(angle) * Math.PI / 180;
    const visualHeight = scale * (height * Math.cos(radians) + width * Math.sin(radians));
    const offset = (visualHeight - height) / 2;
    card.style.transform = `translateY(${offset}px) rotate(${angle}deg) scale(${scale})`;
  });
}
let storyFrame = 0;
function paintStory() {
  const rect = story.getBoundingClientRect();
  const travel = story.offsetHeight - screen.offsetHeight;
  const progress = Math.min(1,Math.max(0,-rect.top / (travel || 1)));
  const drawn = Math.min(1,Math.max(0,(innerHeight - rect.top) / (innerHeight * 1.24)));
  screen.style.setProperty('--drawn',drawn);
  screen.style.setProperty('--undrawn',1 - drawn);
  header.classList.toggle('over-story',!motion.matches && rect.top < 36 && rect.bottom > innerHeight * .9);
  screen.style.setProperty('--progress',progress);
  screen.style.setProperty('--blend',Math.min(1,Math.max(0,(progress-.38)/.25)));
  if (!motion.matches && !shortScreen.matches && (!compactLayout.matches || innerHeight >= 500)) {
    for (const [index,line] of storyLines.entries()) {
      const incoming = index >= storyLines.length / 2;
      const order = index % (storyLines.length / 2);
      const phase = Math.min(1,Math.max(0,(progress - .31 - order * .039) / .15));
      const eased = phase * phase * (3 - 2 * phase);
      const turn = incoming ? 1 - eased : -eased;
      line.style.setProperty('--turn',turn);
      line.style.visibility = Math.abs(turn) === 1 ? 'hidden' : 'visible';
    }
  }
  header.classList.toggle('past',scrollY > document.querySelector('.poster').offsetHeight - 70);
  paintServices();
  storyFrame = 0;
}
function scheduleStory() {
  if (!storyFrame) storyFrame = requestAnimationFrame(paintStory);
}
addEventListener('scroll',scheduleStory,{passive:true});
addEventListener('resize',scheduleStory);
addEventListener('pageshow',scheduleStory);
motion.addEventListener('change',scheduleStory);
paintStory();
// Ease discrete wheel input. Touch, keyboard, zoom and nested controls stay native.
let wheelFrame = 0;
let destination = 0;
let previousTime = 0;
let position = 0;
function stopGlide() {
  cancelAnimationFrame(wheelFrame);
  wheelFrame = 0;
}
function glide(time) {
  const elapsed = Math.min(64, time - previousTime);
  previousTime = time;
  // Integrate in fractional pixels so rounding in scrollY cannot stall the tail.
  const limit = document.documentElement.scrollHeight - innerHeight;
  destination = Math.max(0, Math.min(limit, destination));
  position += (destination - position) * (1 - Math.exp(-elapsed / 156));
  if (Math.abs(destination - position) < 1) position = destination;
  window.scrollTo({top: position, behavior:'instant'});
  wheelFrame = position === destination ? 0 : requestAnimationFrame(glide);
}
window.addEventListener('wheel', event => {
  if (!event.cancelable || event.ctrlKey || event.shiftKey || motion.matches || dialog.open ||
      Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.target.closest('.industry-viewport,input,select,textarea,[contenteditable]')) return;
  event.preventDefault();
  const unit = [1,16,innerHeight][event.deltaMode] || 1;
  const continuing = wheelFrame && Math.sign(destination - position) === Math.sign(event.deltaY);
  const origin = continuing ? destination : scrollY;
  destination = Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,origin + event.deltaY*unit));
  if (!wheelFrame) {
    position = scrollY;
    previousTime = performance.now();
    wheelFrame = requestAnimationFrame(glide);
  }
},{passive:false});
for (const type of ['pointerdown','touchstart','keydown','hashchange']) window.addEventListener(type,stopGlide,{passive:true});
motion.addEventListener('change', stopGlide);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  document.querySelectorAll('.atlas-head,.stack h2,.enquire h2,.chooser').forEach(node => observer.observe(node));
  if (!compactLayout.matches) document.querySelectorAll('footer nav').forEach(node => observer.observe(node));
}
