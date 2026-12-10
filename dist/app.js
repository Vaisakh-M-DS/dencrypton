const services = [
  ['Website Development','Business and corporate websites, e-commerce stores and campaign landing pages. We redesign existing sites, maintain hosting and pair new builds with SEO from the start.'],
  ['SEO','On-page, off-page and technical SEO for local businesses and e-commerce stores. We improve Google Business Profiles and plan content around the keywords customers actually search.'],
  ['Performance Marketing','Meta and Google Ads for lead generation and sales. We connect retargeting campaigns to relevant landing pages and track conversions through the enquiry or checkout.'],
  ['SMM','Social media strategy and day-to-day management, from graphic design and reels to community conversations and replies.'],
  ['Creative & Video Production','Commercial ads, AI videos, product photography and corporate films, with editing, motion graphics and reels tailored to each channel.'],
  ['Business Technology & Automation','Custom software, CRM systems, WhatsApp automation and AI chatbots that route enquiries, follow up with customers and automate repetitive processes.']
];
const industries = [
  {
    name: 'Restaurants',
    headline: 'Turn menu discovery into a table booking.',
    intro: 'Give diners a clear path from the dish that caught their eye to a confirmed reservation.',
    photo: ['restaurants.jpg', 'A tabletop spread of restaurant dishes'],
    challenge: 'Guests find dishes on social media but struggle to see the menu or reserve. Weekday tables sit empty, and staff field the same questions about hours, prices and allergens.',
    solutions: [
      ['Online menus & reservations', 'Publish editable menus, kitchen-confirmed allergen information and booking links that are easy to use on a phone.'],
      ['Food photography & reels', 'Showcase dishes worth visiting for, with each post linking to the relevant menu or reservation page.'],
      ['Local search & weekday campaigns', 'Keep maps listings accurate and promote specific weekday offers to nearby diners.'],
      ['Reservation tracking', 'Measure booking clicks by channel to see which dishes and campaigns bring guests in.']
    ]
  },
  {
    name: 'Salons',
    headline: 'Turn great work into repeat bookings.',
    intro: 'Help clients choose the right stylist and treatment, then make it easy to book again.',
    photo: ['salons.jpg', 'Styling chairs and mirrors in a salon'],
    challenge: 'Transformation photos draw interest, but new clients often cannot tell which service they need, what it costs or who did the work. Returning clients forget when to rebook.',
    solutions: [
      ['Stylist & treatment pages', 'Show portfolios, service duration, starting prices and a booking link for the right stylist.'],
      ['Transformation reels', 'With client permission, show the result and explain what was done and who it suits.'],
      ['Local salon discovery', 'Keep hours, service categories and directions accurate wherever nearby clients search.'],
      ['Rebooking reminders', 'Send opt-in reminders timed to the treatment cycle so clients can book their next visit.']
    ]
  },
  {
    name: 'Clinics',
    headline: 'Help patients find the right appointment.',
    intro: 'Make it easier to compare locations, see who provides care and understand what happens before a visit.',
    photo: ['clinics.webp', 'A clinician speaking with a patient in a consultation room'],
    challenge: 'Patients call reception to check practitioner availability, directions and what to bring. Unclear next steps can delay bookings and generate repeat calls.',
    solutions: [
      ['Location & practitioner pages', 'Publish accurate hours, accessibility details and appointment options by location and practitioner.'],
      ['Clinician-reviewed explainers', 'Answer common pre-visit questions in short, plain-language articles or videos.'],
      ['Appointment routing', 'Guide patients to the appropriate appointment type or reception team through the clinic’s approved channels.'],
      ['Confirmations & reminders', 'Share practical visit details through an approved channel to reduce avoidable missed appointments.']
    ]
  },
  {
    name: 'Real estate',
    headline: 'Turn property browsing into better viewings.',
    intro: 'Give serious buyers the information they need to shortlist a property and request a viewing.',
    photo: ['real-estate.webp', 'A contemporary residential development with a landscaped entrance'],
    challenge: 'Agents chase leads outside the right budget or area. Buyers arrive without seeing the floor plan or understanding the commute, and viewing outcomes get lost across inboxes.',
    solutions: [
      ['Property & neighbourhood pages', 'Put floor plans, unit availability and information about the area in one place.'],
      ['Property walkthroughs', 'Use narrated tours and room-by-room photography to help buyers shortlist before they visit.'],
      ['Viewing qualification', 'Capture budget, location and timeline before offering an appointment.'],
      ['Lead assignment & follow-up', 'Assign enquiries to an agent and log viewings, outcomes and the next follow-up in the CRM.']
    ]
  },
  {
    name: 'Jewellery',
    headline: 'Make fine details easier to shop.',
    intro: 'Give buyers the confidence to choose a piece online or request a private viewing.',
    photo: ['jewellery.jpg', 'Layered gold necklaces worn with a white top'],
    challenge: 'A close-up can show the setting but leave buyers unsure about scale, finish or local availability. Vague sizing and care details add friction to the purchase.',
    solutions: [
      ['Macro & on-model photography', 'Show the setting up close and the piece in motion so buyers can judge its scale and finish.'],
      ['Collection & product pages', 'Surface materials, measurements, fit and care where shoppers compare pieces.'],
      ['Private viewing requests', 'Pass the chosen piece and preferred store to the team before an appointment.'],
      ['Collection campaigns', 'Link launch creative to specific pieces and measure product views and appointments by collection.']
    ]
  },
  {
    name: 'Fashion',
    headline: 'Give shoppers the confidence to choose a fit.',
    intro: 'Make fabric, fit and availability clear from the collection page through checkout.',
    photo: ['fashion.webp', 'A designer adjusting a garment on a dress form'],
    challenge: 'Customers hesitate at checkout when they cannot judge sizing, fabric weight or fit from a model shot. Stock and return details can be hard to find on mobile.',
    solutions: [
      ['Fit & fabric content', 'Pair movement clips and texture close-ups with garment measurements and model sizing.'],
      ['Mobile collection pages', 'Make variants, stock, fit guidance and returns easy to compare before checkout.'],
      ['Collection launch campaigns', 'Send each ad to the relevant look or product so shoppers can find what they saw.'],
      ['Checkout analysis', 'Measure drop-off after size selection and test follow-up campaigns for the affected collection.']
    ]
  },
  {
    name: 'Hospitality',
    headline: 'Turn online discovery into direct bookings.',
    intro: 'Help guests compare rooms and book directly with your hotel, resort or homestay.',
    photo: ['hospitality.jpg', 'A pool and sun loungers beside a waterside resort lodge'],
    challenge: 'Guests switch between booking platforms to compare rooms, amenities and cancellation terms. Commissions can cut into revenue while staff answer repetitive pre-booking questions.',
    solutions: [
      ['Website & direct booking', 'Connect each room page to its availability search and explain beds, amenities and booking terms.'],
      ['Photography & property tours', 'Show rooms and shared spaces with room-by-room imagery and short walkthroughs.'],
      ['Local search & seasonal campaigns', 'Promote relevant stays and measure which searches and offers lead to the booking step.'],
      ['Guest enquiry automation', 'Route common questions and prepare opt-in follow-ups so staff can focus on requests that need attention.']
    ]
  },
  {
    name: 'Education',
    headline: 'Keep interested students moving toward enrolment.',
    intro: 'Help prospective students compare courses, speak to admissions and keep track of deadlines.',
    photo: ['education.webp', 'Students collaborating around a table in a campus library'],
    challenge: 'Prospective students struggle to compare eligibility, fees and intake dates. Counsellors answer the same questions, and interested students can lose touch before applications open.',
    solutions: [
      ['Course & admissions pages', 'Publish entry requirements, fees, intake dates and next steps side by side.'],
      ['Faculty & campus explainers', 'Show what students can expect from classes, facilities and the application process.'],
      ['Counselling bookings', 'Offer appointment slots from course pages and pass the course choice to admissions.'],
      ['Intake reminders', 'Group opted-in leads by course and intake so reminders point to the right deadline or application step.']
    ]
  },
  {
    name: 'Fitness',
    headline: 'Turn trial interest into a first class.',
    intro: 'Help beginners understand the sessions, choose a time and get through the door.',
    photo: ['fitness.webp', 'A trainer guiding clients in a strength training studio'],
    challenge: 'Trial enquiries stall in messages. Prospects worry a class will be too advanced, cannot tell what to bring or discover too late that the timetable does not fit.',
    solutions: [
      ['Class guides & coach videos', 'Show class intensity, equipment and what a beginner can expect in the first session.'],
      ['Live timetables & trial booking', 'Link each session to an available trial slot and explain what to bring.'],
      ['Local trial campaigns', 'Send nearby prospects to the session and location promoted in the campaign.'],
      ['Trial-to-membership follow-up', 'Record attendance and follow up with membership options that fit the classes people tried.']
    ]
  },
  {
    name: 'Retail',
    headline: 'Give local shoppers a reason to visit.',
    intro: 'Help shoppers find the right branch, check stock and plan a visit or pickup.',
    photo: ['retail.webp', 'A shopper browsing shelves in a lifestyle store'],
    challenge: 'Shoppers message several branches about the same item or arrive at one that does not carry it. Inconsistent opening hours and store details make the trip harder to plan.',
    solutions: [
      ['Branch pages & local listings', 'Keep hours, directions and product ranges accurate for each location.'],
      ['Product discovery pages', 'Show what each store carries and tell shoppers how to confirm availability.'],
      ['Stock enquiries by location', 'Send the item details to the selected branch so the right team can reply.'],
      ['Pickup requests', 'Confirm pickup after staff check stock and tell the shopper which branch will hold the item.']
    ]
  },
  {
    name: 'Automobile',
    headline: 'Bring the right requests to the right team.',
    intro: 'Help buyers compare vehicles and keep workshop enquiries moving through a separate booking flow.',
    photo: ['automobile.webp', 'A silver vehicle on display in a contemporary dealership'],
    challenge: 'Sales and workshop enquiries land in the same inbox, delaying follow-ups. Buyers comparing variants need different information from owners arranging routine maintenance.',
    solutions: [
      ['Model pages & walkarounds', 'Make variants and features easy to compare before customers request a test drive.'],
      ['Test drive booking', 'Capture the preferred model, branch and appointment time before handing the lead to sales.'],
      ['Workshop booking', 'Collect vehicle and service details separately so workshop staff can prepare.'],
      ['Branch routing & tracking', 'Assign each request to the right team and track attended test drives and completed bookings.']
    ]
  },
  {
    name: 'Manufacturing',
    headline: 'Bring estimators quote requests they can act on.',
    intro: 'Give purchasing teams the technical information they need to submit a qualified request.',
    photo: ['manufacturing.webp', 'A technician inspecting a component in a machine shop'],
    challenge: 'Missing drawings, quantities and tolerances force estimators into repeated emails. Buyers cannot tell whether a supplier can meet the specification before asking for a quote.',
    solutions: [
      ['Capability & specification pages', 'Publish materials, tolerances and downloadable technical sheets by process.'],
      ['Process photography', 'Show production equipment and inspection steps so buyers can assess fit early.'],
      ['Structured quote requests', 'Capture drawings, quantities and delivery requirements when a buyer submits the request.'],
      ['Estimator routing & quote tracking', 'Send each request to the right estimator and record quote revisions and follow-up dates.']
    ]
  }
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
const industryPanel = el('industry-showcase');
const industryPills = el('industry-pills');
const industryPhoto = el('sectorPhoto');
const industryStatus = el('industry-status');
const industryLink = el('sectorLink');
const industryMotion = matchMedia('(prefers-reduced-motion: reduce)');
let selectedIndustry = -1;
let industryTransitions = [];

const industrySelect = el('industry-select');
industrySelect.addEventListener('change', () => showIndustry(industrySelect.selectedIndex));
const industryButtons = industries.map(({name}, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  industrySelect.add(new Option(name, index));
  button.setAttribute('aria-controls', industryPanel.id);
  button.addEventListener('click', () => showIndustry(index));
  industryPills.append(button);
  return button;
});

function showIndustry(index) {
  if (index === selectedIndustry) return;
  const {name, headline, photo, challenge, solutions} = industries[index];
  const initial = selectedIndustry === -1;
  selectedIndustry = index;
  industryButtons.forEach((button, position) => {
    button.setAttribute('aria-pressed', String(position === index));
  });

  el('sectorCount').textContent = String(index + 1).padStart(2, '0') + ' / ' + industries.length;
  el('sectorName').textContent = name;
  el('sectorHeadline').textContent = headline;
  industrySelect.selectedIndex = index;
  el('sectorChallenge').textContent = challenge;
  industryPhoto.alt = photo[1];
  industryPhoto.src = 'media/' + photo[0];
  industryLink.href = 'industries.html#' + name.toLowerCase().replaceAll(' ', '-');
  industryLink.setAttribute('aria-label', 'Explore industry: ' + name);
  el('sectorSolutions').replaceChildren(...solutions.map(([label, text]) => {
    const item = document.createElement('li');
    const heading = document.createElement('h5');
    const description = document.createElement('p');
    heading.textContent = label;
    description.textContent = text;
    item.append(heading, description);
    return item;
  }));

  if (initial) return;
  industryStatus.textContent = 'Showing ' + name + ', ' + (index + 1) + ' of ' + industries.length + '.';
  industryTransitions.forEach(animation => animation.cancel());
  if (!industryMotion.matches) {
    industryTransitions = [industryPanel.animate(
      [{opacity:.62, transform:'translateY(6px)'}, {opacity:1, transform:'none'}],
      {duration:300, easing:'cubic-bezier(.2,.8,.2,1)'}
    ), industryPhoto.animate([{opacity:.3,clipPath:'inset(0 0 5% 0)'},{opacity:1,clipPath:'inset(0)'}], {duration:380})];
  }
}
showIndustry(0);
const dialog = el('navigation');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const opening = document.querySelector('.opening');
if ((!location.hash || location.hash === '#home') && !motion.matches && matchMedia('(min-width:721px)').matches && scrollY === 0) {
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
const screen = story.querySelector('.story-screen');
const header = document.querySelector('header');
const storyLines = [...screen.querySelectorAll('.story-lines span')];
const serviceCards = [...document.querySelectorAll('.service-card')];
const serviceMarkers = [...document.querySelectorAll('.service-marker')];
function paintServices() {
  if (motion.matches || compactLayout.matches) return;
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
  if (!motion.matches && !compactLayout.matches) {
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
motion.addEventListener('change', stopGlide);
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
    if (motion.matches || compactLayout.matches) { layer.classList.remove('live'); return; }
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
