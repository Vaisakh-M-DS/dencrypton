const services = [
  ['Website Development','Business and corporate websites, e-commerce stores and campaign landing pages. We redesign existing sites, maintain hosting and pair new builds with SEO from the start.'],
  ['SEO','On-page, off-page and technical SEO for local businesses and e-commerce stores. We improve Google Business Profiles and plan content around the keywords customers actually search.'],
  ['Performance Marketing','Meta and Google Ads for lead generation and sales. We connect retargeting campaigns to relevant landing pages and track conversions through the enquiry or checkout.'],
  ['SMM','Social media strategy and day-to-day management, from graphic design and reels to community conversations and replies.'],
  ['Creative & Video Production','Commercial ads, AI videos, product photography and corporate films, with editing, motion graphics and reels tailored to each channel.'],
  ['Business Technology & Automation','Custom software, CRM systems, WhatsApp automation and AI chatbots that route enquiries, follow up with customers and automate repetitive processes.']
];
const industries = [
  ['Restaurants','Guests discover a dish on social media but struggle to find the menu or reserve a table.','Connect food photography and short reels to a mobile digital menu with a direct booking flow.'],
  ['Salons','Potential clients need to see the stylist’s work, and returning clients forget to rebook.','Show hair and skin transformations with explicit client consent. Offer online booking and opt-in reminders for the next visit.'],
  ['Clinics','Patients searching nearby have questions before they feel ready to book.','Improve local search visibility, simplify appointment booking and film clinician-led explainers. Publish recovery stories only with documented consent and a review against applicable privacy and advertising rules.'],
  ['Real estate','Agents spend time chasing enquiries that do not match a property’s location or budget.','Pair property walkthroughs with location-specific landing pages and route qualified enquiries to the right agent in a CRM.'],
  ['Jewellery','Buyers cannot see fine details or judge how a piece looks when worn.','Combine macro product photography, try-on films and collection pages with private viewing appointments.'],
  ['Fashion','Customers hesitate at checkout when sizing, fit and fabric are unclear.','Build size guides and film garments in motion. Use collection-level ads and retarget visitors who explored those pieces.'],
  ['Hospitality','Guests discover rooms elsewhere and struggle to book directly.','Create room tours, local search pages and a mobile booking path that makes dates and room choices easy to compare.'],
  ['Education','Prospective students ask the same course questions and lose touch before admissions open.','Build course pages and faculty explainers, then use a CRM to schedule counselling and opt-in admission reminders.'],
  ['Fitness','Trial enquiries arrive in messages but few prospects schedule their first class.','Connect coach introductions and class reels to a trial booking calendar and follow up after the first visit.'],
  ['Retail','Nearby shoppers cannot tell what is available before making the trip.','Maintain local listings, photograph seasonal stock and add product enquiry and store pickup options.'],
  ['Automobile','Test-drive requests and service enquiries get mixed together and follow-ups are missed.','Give each model a booking page and route sales and workshop enquiries into separate CRM queues.'],
  ['Manufacturing','Purchasing teams need specifications before they can request a useful quote.','Publish searchable technical catalogues and factory walkthroughs, then capture quantities and requirements in a structured quote request.']
];
const el = id => document.getElementById(id);
for (const [title, body] of services) {
  const row = document.createElement('details');
  const summary = document.createElement('summary');
  const description = document.createElement('p');
  summary.textContent = title;
  description.textContent = body;
  row.append(summary, description);
  el('serviceRows').append(row);
}
const sector = el('sector');
industries.forEach(([title], index) => sector.add(new Option(title, index)));
function showIndustry() {
  const [title, problem, solution] = industries[sector.value];
  el('sectorName').textContent = title;
  el('problem').textContent = problem;
  el('solution').textContent = solution;
}
sector.addEventListener('change', showIndustry);
showIndustry();
const dialog = el('navigation');
el('menu').onclick = () => {
  dialog.showModal();
  el('menu').setAttribute('aria-expanded','true');
  el('close').focus();
};
el('close').onclick = () => dialog.close();
dialog.addEventListener('close', () => el('menu').setAttribute('aria-expanded','false'));
dialog.querySelectorAll('a').forEach(link => link.onclick = () => {
  dialog.close();
  const target = document.querySelector(link.hash);
  target.tabIndex = -1;
  target.focus({preventScroll:true});
});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const art = document.querySelector('.heroart');
let frame = 0;
function scrollArt() {
  if (frame || motion.matches) return;
  frame = requestAnimationFrame(() => {
    art.style.setProperty('--shift', Math.min(scrollY,800)*0.09+'px');
    frame = 0;
  });
}
addEventListener('scroll',scrollArt,{passive:true});
document.querySelector('form').onsubmit = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const brief = ['Dencrypton enquiry',data.get('name'),data.get('email'),'',data.get('brief')].join('\n');
  const url = URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'dencrypton-enquiry.txt';
  download.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
  form.querySelector('[role=status]').textContent = 'Your brief is ready to save. No enquiry has been sent.';
};
