const services = [
  ['Website Development','Business and corporate websites, e-commerce stores and campaign landing pages. We redesign existing sites, maintain hosting and pair new builds with SEO from the start.'],
  ['SEO','On-page, off-page and technical SEO for local businesses and e-commerce stores. We improve Google Business Profiles and plan content around the keywords customers actually search.'],
  ['Performance Marketing','Meta and Google Ads for lead generation and sales. We connect retargeting campaigns to relevant landing pages and track conversions through the enquiry or checkout.'],
  ['SMM','Social media strategy and day-to-day management, from graphic design and reels to community conversations and replies.'],
  ['Creative & Video Production','Commercial ads, AI videos, product photography and corporate films, with editing, motion graphics and reels tailored to each channel.'],
  ['Business Technology & Automation','Custom software, CRM systems, WhatsApp automation and AI chatbots that route enquiries, follow up with customers and automate repetitive processes.']
];
const industries = [
  [
    "Restaurants",
    "Guests discover a dish on social media but struggle to find the menu or reserve a table. Weekday tables sit empty while weekend dishes get all the attention. Staff answer the same questions about prices, opening hours and allergens.",
    [
      "Build an editable menu with hours and allergen information your kitchen confirms.",
      "Shoot the dishes you want to sell on quieter days and link each reel to the relevant menu or reservation page.",
      "Track booking clicks by campaign so the next shoot starts with the dishes guests respond to."
    ]
  ],
  [
    "Salons",
    "Potential clients need to see the stylist’s work, and returning clients forget to rebook. A transformation photo rarely tells a new client which service to choose, how long it takes or who did the work.",
    [
      "Create stylist and treatment pages with durations, starting prices and booking links.",
      "Produce hair and skin transformation reels with client permission and identify the service shown.",
      "Set up opt-in rebooking messages timed to the client’s treatment cycle."
    ]
  ],
  [
    "Clinics",
    "Patients searching nearby have questions before they feel ready to book. Patients call reception for directions, preparation instructions and appointment availability.",
    [
      "Build location and practitioner pages with accurate hours, accessibility details and booking options.",
      "Film clinician-reviewed answers to common pre-visit questions. Use recovery content only with documented consent and clinical and compliance review.",
      "Send appointment confirmations and practical reminders through an approved clinic channel."
    ]
  ],
  [
    "Real estate",
    "Agents spend time chasing enquiries that do not match a property’s location or budget. Buyers book viewings before seeing the floor plan or understanding the commute. Sales teams lose track of which units a buyer saw.",
    [
      "Publish location pages with floor plans, availability and narrated property tours.",
      "Ask for budget, preferred area and buying timeline before offering a viewing.",
      "Assign each enquiry to an agent and log the viewing outcome and next follow-up in the CRM."
    ]
  ],
  [
    "Jewellery",
    "Buyers cannot see fine details or judge how a piece looks when worn. A close-up can show the setting but leave buyers unsure of scale, finish or whether a piece can be tried locally.",
    [
      "Photograph settings in detail and film pieces on a model to show scale and movement.",
      "Create collection pages with material, sizing and care details.",
      "Let visitors request a private viewing with the piece and preferred store already selected."
    ]
  ],
  [
    "Fashion",
    "Customers hesitate at checkout when sizing, fit and fabric are unclear. Model shots alone leave shoppers guessing about fabric weight and fit across sizes.",
    [
      "Shoot movement clips and pair each product with garment measurements and model sizing.",
      "Build mobile collection pages with clear variants, stock and returns information.",
      "Track drop-off from size selection to checkout and test retargeting creative for the affected collection."
    ]
  ],
  [
    "Hospitality",
    "Guests discover rooms elsewhere and struggle to book directly. Guests switch between listings to compare beds, amenities and cancellation terms. Booking staff then repeat the same information by phone.",
    [
      "Create room-by-room tours and a comparison of beds, amenities and policies.",
      "Connect each room page to the corresponding availability search.",
      "Measure the path from a local search or seasonal campaign through to the booking handoff."
    ]
  ],
  [
    "Education",
    "Prospective students ask the same course questions and lose touch before admissions open. Students cannot compare eligibility, fees or intakes, while counsellors repeatedly answer questions that could be settled before a call.",
    [
      "Build course pages with entry requirements, fees, intake dates and faculty explainers.",
      "Offer counselling slots from the course page and pass the course choice to admissions.",
      "Group leads by intake and send opt-in application reminders with the relevant next step."
    ]
  ],
  [
    "Fitness",
    "Trial enquiries arrive in messages but few prospects schedule their first class. Prospects worry that a class is too advanced or that the timetable will not fit their routine.",
    [
      "Film beginner walkthroughs with coaches and show class intensity and equipment needs.",
      "Link each class to its live timetable and a trial booking.",
      "Track trial attendance and follow up with a membership option that fits the classes attended."
    ]
  ],
  [
    "Retail",
    "Nearby shoppers cannot tell what is available before making the trip. Shoppers message several branches to ask about a product, then arrive at a store that does not carry it.",
    [
      "Maintain branch-specific maps listings, hours and product landing pages.",
      "Route stock questions to the selected store with the item details attached.",
      "Offer pickup requests and send confirmation once staff have checked availability."
    ]
  ],
  [
    "Automobile",
    "Test-drive requests and service enquiries get mixed together and follow-ups are missed. A buyer comparing variants needs different information from an owner booking routine maintenance, but both often reach the same inbox.",
    [
      "Build model pages with variant comparisons, walkaround videos and test-drive requests.",
      "Collect vehicle and service details in a separate workshop booking flow.",
      "Assign requests by branch and team, then track attended test drives and completed service bookings."
    ]
  ],
  [
    "Manufacturing",
    "Purchasing teams need specifications before they can request a useful quote. Incomplete drawings, quantities and tolerances lead to repeated emails before an estimator can price a job.",
    [
      "Publish searchable capability pages with materials, tolerances and downloadable technical sheets.",
      "Build quote forms that capture quantities, drawings and delivery requirements.",
      "Route each request to the right estimator and record quote revisions and follow-up dates."
    ]
  ]
];
const el = id => document.getElementById(id);
const serviceNotes = [
  ['We map the journey from a first visit to a purchase or enquiry, then build the pages around the decisions customers need to make.', 'A responsive site, tested forms or checkout, search-friendly page structure and a walkthrough of how to update your content.'],
  ['We check crawlability, local listings and search intent to find where customers lose track of your business.', 'A prioritised technical fix list, keyword-to-page map and content plan, with reporting on search visits and enquiries.'],
  ['We connect each audience and ad message to a specific landing page and define the conversion before campaigns launch.', 'Campaign setup, creative tests and a reporting view that connects spend to qualified leads or sales.'],
  ['We plan recurring stories around your products, customers and team, then choose formats suited to each channel.', 'A publishing calendar, designed posts and reels, community reply guidance and a review of audience response.'],
  ['We agree the audience and intended use before scripting, storyboarding and planning the shoot or AI production.', 'Edited master assets, channel-specific cuts, captions and product images prepared for your website and campaigns.'],
  ['We trace a real enquiry through your team, identify repeated manual steps and design the handoffs before automating them.', 'A configured workflow with CRM fields, message triggers, exception handling and a handover for the people operating it.']
];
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
  row.append(number,heading,description,more);
  const marker = document.createElement('div');
  marker.className = 'service-marker';
  marker.setAttribute('aria-hidden','true');
  el('serviceRows').append(marker,row);

});
const sector = el('sector');
const indexButtons = industries.map(([title], index) => {
  sector.add(new Option(title,index));
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = title;
  button.addEventListener('click', () => {
    if (sector.selectedIndex === index) return;
    sector.selectedIndex = index;
    showIndustry();
  });
  document.querySelector('.atlas-index').append(button);
  return button;
});
function showIndustry() {
  const [title, problem, solution] = industries[sector.value];
  indexButtons.forEach((button,index) => button.setAttribute('aria-pressed',String(index === sector.selectedIndex)));
  el('sectorCount').textContent = String(sector.selectedIndex+1).padStart(2,'0') + ' / ' + industries.length;
  el('sectorName').textContent = title;
  el('problem').textContent = problem;
  el('solution').replaceChildren(...solution.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const sheet = document.querySelector('.atlas-sheet');
    sheet.getAnimations({subtree:true}).forEach(animation => animation.cancel());
    [el('sectorName'),el('problem'),...el('solution').children].forEach((item,index) => {
      item.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(9px)'},{clipPath:'inset(0)',transform:'none'}],
        {duration:350,delay:24*index,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});
    });
  }
}
sector.addEventListener('change', showIndustry);
showIndustry();
const dialog = el('navigation');
el('menu').onclick = () => {
  dialog.showModal();
  el('menu').setAttribute('aria-expanded','true');
  el('close').focus();
};
function dismissMenu() {
  if (motion.matches) return dialog.close();
  dialog.classList.add('leaving');
}
dialog.addEventListener('animationend', event => {
  if (event.target === dialog && event.animationName === 'retreat') dialog.close();
});
dialog.addEventListener('close', () => dialog.classList.remove('leaving'));
el('close').onclick = dismissMenu;
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  dismissMenu();
});
dialog.querySelectorAll('nav a').forEach((link, index) => {
  const label = document.createElement('span');
  label.textContent = link.textContent;
  link.replaceChildren(label);
  link.style.setProperty('--order',index);
});
dialog.addEventListener('close', () => el('menu').setAttribute('aria-expanded','false'));
dialog.querySelectorAll('a').forEach(link => link.onclick = () => {
  dialog.close();
  if (!link.hash) return;
  const target = document.querySelector(link.hash);
  target.tabIndex = -1;
  target.focus({preventScroll:true});
});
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
const story = document.querySelector('.story');
const screen = story.querySelector('.story-screen');
const header = document.querySelector('header');
const storyLines = [...screen.querySelectorAll('.story-lines span')];
const serviceCards = [...document.querySelectorAll('.service-card')];
const serviceMarkers = [...document.querySelectorAll('.service-marker')];
function paintServices() {
  if (motion.matches) return;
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
  if (!motion.matches) {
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
      Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.target.closest('input,select,textarea,[contenteditable]')) return;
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
motion.addEventListener('change', () => {
  stopGlide();
  if (dialog.classList.contains('leaving')) dialog.close();
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  document.querySelectorAll('.atlas-head,.stack h2,.enquire h2,.chooser,footer nav').forEach(node => observer.observe(node));
}

// Drop the wordmark discs onto the hero's baseline and let pointer movement scatter them.
{
  const hero = document.querySelector('.poster');
  const discs = [...hero.querySelectorAll('.tokens i')];
  const layer = hero.querySelector('.tokens');
  let bodies = [], radius, floor, frame, last = 0, visible = true;
  function resetDiscs() {
    cancelAnimationFrame(frame);
    if (motion.matches) { layer.classList.remove('live'); return; }
    layer.classList.add('live');
    radius = discs[0].offsetWidth / 2;
    floor = hero.querySelector('.poster-foot').offsetTop - radius;
    bodies = discs.map((el,i) => ({
      el, x:hero.clientWidth*(.42 + i*.045), y:-radius*(i*1.7+2),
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
      if (b.x<radius || b.x>hero.clientWidth-radius) {
        b.vx *= -.62;
        b.x = Math.max(radius,Math.min(hero.clientWidth-radius,b.x));
      }
      b.angle += (b.spin+b.vx*.4)*dt;
    }
    for (let i=0;i<bodies.length;i++) {
      const a=bodies[i];
      for (const b of bodies.slice(i+1)) {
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
  hero.addEventListener('pointermove',event=>{
    const rect=hero.getBoundingClientRect();
    let touched=false;
    for (const b of bodies) {
      const dx=b.x-(event.clientX-rect.left),dy=b.y-(event.clientY-rect.top);
      if (Math.hypot(dx,dy)<radius*1.65) {
        b.vx=dx*7; b.vy=-Math.max(180,radius*8); b.spin=b.vx; touched=true;
      }
    }
    if(touched) wake();
  });
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake();}).observe(hero);
  new ResizeObserver(resetDiscs).observe(hero);
  motion.addEventListener('change',resetDiscs);
}
