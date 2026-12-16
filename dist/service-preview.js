document.querySelectorAll('.service-gallery .service-preview-host').forEach(servicePreview => {
  const items = [
    {tab: 'Websites', title: 'Website Development', description: 'Business and corporate websites, e-commerce stores and campaign landing pages. We redesign existing sites, maintain hosting and pair new builds with SEO from the start.', image: 'websites.jpg', alt: 'A laptop showing a home interiors website', href: 'website-development.html'},
    {tab: 'SEO', title: 'SEO', description: 'On-page, off-page and technical SEO for local businesses and e-commerce stores. We improve Google Business Profiles and plan content around the keywords customers actually search.', image: 'seo.jpg', alt: 'An analyst reviewing search traffic charts', href: 'seo.html'},
    {tab: 'Paid Ads', title: 'Performance Marketing', description: 'Meta and Google Ads for lead generation and sales. We connect retargeting campaigns to relevant landing pages and track conversions through the enquiry or checkout.', image: 'paid-ads.jpg', alt: 'Campaign results and ad creative on a laptop', href: 'performance-marketing.html'},
    {tab: 'Social Media', title: 'SMM', description: 'Social media strategy and day-to-day management, from graphic design and reels to community conversations and replies.', image: 'social-media.jpg', alt: 'A creator filming a product demonstration', href: 'smm.html'},
    {tab: 'Production', title: 'Creative & Video Production', description: 'Commercial ads, AI videos, product photography and corporate films, with editing, motion graphics and reels tailored to each channel.', image: 'production.jpg', alt: 'A camera and lighting on a production set', href: 'creative-video-production.html'},
    {tab: 'Automation', title: 'Business Technology & Automation', description: 'Custom software, CRM systems, WhatsApp automation and AI chatbots that route enquiries, follow up with customers and automate repetitive processes.', image: 'automation.jpg', alt: 'An automated workflow diagram on a laptop', href: 'business-technology-automation.html'}
  ];
  servicePreview.innerHTML = '<div class="service-preview"><div class="preview-heading"><h1>Dencrypton / Services</h1><span class="preview-counter" aria-live="polite">01 / 06</span></div><div class="preview-main"><div class="preview-photo"><img src="media/service-preview/websites.jpg" alt="Website development workspace"></div><div class="preview-copy"><span class="preview-number">01 / 06</span><div class="preview-text"></div><a class="service-more">More information ↗</a></div></div><div class="preview-tabs" role="group" aria-label="Choose a service"></div></div>';
  const preview = servicePreview.firstElementChild;
  const section = servicePreview.closest('.service-gallery');
  const photo = preview.querySelector('.preview-photo img');
  const copy = preview.querySelector('.preview-copy');
  const counter = preview.querySelector('.preview-counter');
  const number = preview.querySelector('.preview-number');
  // Size the narrow layout to its longest description so tabs stay in place.
  const text = items.map(item => {
    const panel = document.createElement('div');
    const title = document.createElement('h2');
    const description = document.createElement('p');
    title.textContent = item.title;
    description.textContent = item.description;
    panel.append(title, description);
    copy.querySelector('.preview-text').append(panel);
    return panel;
  });
  const more = copy.querySelector('a');
  const tabs = items.map((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.tab;
    button.addEventListener('click', () => select(index, true));
    preview.querySelector('.preview-tabs').append(button);
    return button;
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let timer;
  let transition;
  let cleanup;
  let visible = false;
  let hovering = false;
  let focused = false;
  let touching = false;
  let changeToken = 0;
  function schedule() {
    clearTimeout(timer);
    if (visible && !hovering && !focused && !touching && !document.hidden && !reduced.matches) {
      timer = setTimeout(() => select((active + 1) % items.length, false), 5000);
    }
  }
  function render(index) {
    const item = items[index];
    const position = String(index + 1).padStart(2, '0') + ' / 06';
    photo.src = 'media/service-preview/' + item.image;
    photo.alt = item.alt;
    text.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== index)));
    more.href = item.href;
    more.setAttribute('aria-label', 'More information about ' + item.title);
    counter.textContent = position;
    number.textContent = position;
    tabs.forEach((tab, position) => tab.setAttribute('aria-pressed', String(position === index)));
    // Give the next photograph time to load without competing with the first.
    const next = new Image();
    next.fetchPriority = 'low';
    next.src = 'media/service-preview/' + items[(index + 1) % items.length].image;
  }
  function select(index, manual) {
    clearTimeout(timer);
    clearTimeout(transition);
    clearTimeout(cleanup);
    photo.classList.remove('arriving');
    copy.classList.remove('arriving');
    const token = ++changeToken;
    if (index === active && !manual) { schedule(); return; }
    active = index;
    if (reduced.matches) {
      render(index);
      schedule();
      return;
    }
    photo.classList.add('leaving');
    copy.classList.add('leaving');
    transition = setTimeout(() => {
      if (token !== changeToken) return;
      render(index);
      photo.classList.remove('leaving');
      copy.classList.remove('leaving');
      photo.classList.add('arriving');
      copy.classList.add('arriving');
      cleanup = setTimeout(() => {
        if (token !== changeToken) return;
        photo.classList.remove('arriving');
        copy.classList.remove('arriving');
      }, 400);
    }, 300);
    schedule();
  }
  render(0);
  section.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') {hovering = true; schedule();} });
  section.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') {hovering = false; schedule();} });
  section.addEventListener('pointerdown', event => { if (event.pointerType !== 'mouse') {touching = true; schedule();} });
  for (const type of ['pointerup', 'pointercancel']) section.addEventListener(type, () => {touching = false; schedule();});
  section.addEventListener('focusin', event => {focused = event.target.matches(':focus-visible'); schedule();});
  section.addEventListener('focusout', event => {if (!section.contains(event.relatedTarget)) {focused = false; schedule();}});
  new IntersectionObserver(([entry]) => {visible = entry.intersectionRatio >= .25; schedule();}, {threshold: .25}).observe(preview);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {if (reduced.matches) {clearTimeout(transition); photo.classList.remove('leaving', 'arriving'); copy.classList.remove('leaving', 'arriving'); render(active);} schedule();});
});
