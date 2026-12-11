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
function paintServices() {
  if (motion.matches || compactLayout.matches) return;
  const bounds = document.getElementById('services').getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  const positions = serviceMarkers.map(marker => marker.getBoundingClientRect().top);
  serviceCards.forEach((card,index) => {
    const pin = parseFloat(getComputedStyle(card).top) || 0;
    const distance = Math.max(180,innerHeight * .55);
    const arrival = Math.min(1,Math.max(0,(positions[index]-pin)/distance));
    const covered = Math.min(1,Math.max(0,1-((positions[index+1] ?? Infinity)-pin)/distance));
    const tilt = index % 2 ? 1 : -1;
    card.style.transform = 'rotate('+tilt*(.8+arrival*4)+'deg) scale('+(1-.035*arrival-.045*covered)+')';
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
  if (!motion.matches && (!compactLayout.matches || innerHeight >= 500)) {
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

// Drop the wordmark discs onto the hero's baseline and let pointer movement scatter them.
{
  const hero = document.querySelector('.poster');
  const discs = [...hero.querySelectorAll('.tokens i')];
  const layer = hero.querySelector('.tokens');
  let bodies = [], radius, layerWidth, floor, frame, last = 0, visible = true;
  function resetDiscs() {
    cancelAnimationFrame(frame);
    if (motion.matches) {
      layer.classList.remove('live'); bodies = [];
      discs.forEach(disc => disc.style.removeProperty('transform'));
      return;
    }
    layer.classList.add('live');
    radius = discs[0].offsetWidth / 2;
    layerWidth = layer.clientWidth;
    floor = (compactLayout.matches ? layer.clientHeight - 4 : hero.querySelector('.poster-foot').offsetTop) - radius;
    bodies = discs.map((el,i) => ({
      el, x:layerWidth*(compactLayout.matches ? .17 + i*.13 : .42 + i*.045), y:-radius*(i*1.7+2),
      vx:(i%3-1)*35, vy:0, angle:i*33, spin:(i%2?1:-1)*80
    }));
    last = 0;
    wake();
  }
  function wake() {
    cancelAnimationFrame(frame);
    if (visible && !motion.matches) frame = requestAnimationFrame(tick);
  }
  function tick(time) {
    const dt = Math.min(.024,(time-last)/1000 || .016);
    last = time;
    let moving = false;
    for (const b of bodies) {
      b.vy += 1450*dt;
      b.x += b.vx*dt; b.y += b.vy*dt;
      if (b.y >= floor) {
        b.y = floor;
        b.vy = Math.abs(b.vy)>65 ? -b.vy*.43 : 0;
        b.vx *= .975; b.spin *= .95;
      }
      if (b.x<radius || b.x>layerWidth-radius) {
        b.vx *= -.62;
        b.x = Math.max(radius,Math.min(layerWidth-radius,b.x));
      }
      b.angle += (b.spin+b.vx*.4)*dt;
    }
    for (let i=0;i<bodies.length;i++) {
      const a=bodies[i];
      for (let j=i+1;j<bodies.length;j++) {
        const b=bodies[j];
        const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
        const overlap=2*radius-d;
        if (overlap<=0) continue;
        const nx=dx/d,ny=dy/d;
        a.x-=nx*overlap*.5; b.x+=nx*overlap*.5;
        a.y=Math.min(floor,a.y-ny*overlap*.5); b.y=Math.min(floor,b.y+ny*overlap*.5);
        const impact=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
        if (impact>0) {a.vx-=impact*.65*nx;b.vx+=impact*.65*nx;a.vy-=impact*.65*ny;b.vy+=impact*.65*ny;}
      }
    }
    for (const b of bodies) {
      b.el.style.transform='translate('+ (b.x-radius)+'px,'+(b.y-radius)+'px) rotate('+b.angle+'deg)';
      moving ||= Math.abs(b.vx)+Math.abs(b.vy)>2 || b.y<floor-2;
    }
    if (moving && visible) frame=requestAnimationFrame(tick);
  }
  function scatter(event) {
    const rect=layer.getBoundingClientRect();
    let touched=false;
    for (const b of bodies) {
      const dx=b.x-(event.clientX-rect.left),dy=b.y-(event.clientY-rect.top);
      if (Math.hypot(dx,dy)<radius*1.65) {
        b.vx=dx*7; b.vy=-Math.max(180,radius*8); b.spin=b.vx; touched=true;
      }
    }
    if(touched) wake();
  }
  hero.addEventListener('pointerdown', scatter, {passive:true});
  hero.addEventListener('pointermove', scatter, {passive:true});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake();}).observe(hero);
  new ResizeObserver(resetDiscs).observe(hero);
  motion.addEventListener('change',resetDiscs);
  compactLayout.addEventListener('change',resetDiscs);
}
