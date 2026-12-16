{
  const services = [
    ['website-development', 'Websites', 'Website Development'],
    ['seo', 'SEO', 'SEO'],
    ['performance-marketing', 'Paid ads', 'Performance Marketing'],
    ['smm', 'Social media', 'SMM'],
    ['creative-video-production', 'Film & photography', 'Creative & Video Production'],
    ['business-technology-automation', 'Automation', 'Business Technology & Automation']
  ];
  const route = location.pathname.split('/').pop().replace(/\.html$/, '');
  let selected = Math.max(0, services.findIndex(([slug]) => slug === route));
  const chooser = document.querySelector('.chooser');
  const form = document.querySelector('.enquire form');
  const rows = [];
  const mobileLabel = document.createElement('label');
  mobileLabel.className = 'mobile-service';
  mobileLabel.textContent = 'Choose a service';
  const mobileSelect = document.createElement('select');
  services.forEach((service, index) => mobileSelect.add(new Option(service[2], index)));
  mobileLabel.append(mobileSelect);
  chooser.querySelector('.pillrows').before(mobileLabel);
  mobileSelect.onchange = () => selectService(mobileSelect.selectedIndex);
  function selectService(index) {
    selected = index;
    mobileSelect.selectedIndex = index;
    for (const row of rows) {
      row.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.index) === index));
      });
    }
  }
  for (const direction of [1, -1]) {
    const row = document.createElement('div');
    row.className = 'pillrow';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Choose a service');
    const track = document.createElement('div');
    track.className = 'pilltrack';
    row.append(track);
    rows.push(row);
    for (let slot = 0; slot < services.length * 3; slot++) {
      const index = (selected + direction * slot + services.length * 3) % services.length;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.index = index;
      button.textContent = services[index][1];
      button.setAttribute('aria-label', services[index][2]);
      if (slot < services.length || slot >= services.length * 2) {
        button.setAttribute('aria-hidden', 'true');
        button.tabIndex = -1;
      }
      button.addEventListener('click', () => selectService(index));
      track.append(button);
    }
    chooser.querySelector('.pillrows').append(row);
    const measure = () => {
      const cycleWidth = track.children[services.length].getBoundingClientRect().left
        - track.children[0].getBoundingClientRect().left;
      if (!track.children[0].offsetWidth || cycleWidth <= 0) return;
      track.style.setProperty('--cycle-width', cycleWidth + 'px');
      track.style.setProperty('--cycle-duration', Math.min(75, Math.max(50, cycleWidth / 30)) + 's');
    };
    new ResizeObserver(measure).observe(track);
    row.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible')) {
        event.target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      }
    });
    row.addEventListener('focusout', event => {
      if (!row.contains(event.relatedTarget)) row.scrollLeft = 0;
    });
    measure();
    row.classList.add(direction === 1 ? 'marquee-left' : 'marquee-right');
  }
  selectService(selected);
  new IntersectionObserver(([entry]) => {
    for (const row of rows) row.firstElementChild.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
  }).observe(chooser);
  document.getElementById('next').onclick = () => {
    chooser.hidden = true;
    form.hidden = false;
    document.getElementById('chosen').textContent = services[selected][2];
    form.elements.name.focus({preventScroll:true});
    form.scrollIntoView({block:'nearest'});
  };
  document.getElementById('back').onclick = () => {
    form.hidden = true;
    chooser.hidden = false;
    if (mobileSelect.offsetWidth) mobileSelect.focus({preventScroll:true});
    else rows[0].querySelector('.pilltrack button:not([aria-hidden])[aria-pressed=true]').focus({preventScroll:true});
    selectService(selected);
  };
  form.onsubmit = event => {
    event.preventDefault();
    const a = document.createElement('a');
    const brief = [services[selected][2], form.elements.name.value, form.elements.email.value, form.elements.brief.value].join('\n');
    a.href = URL.createObjectURL(new Blob([brief], {type:'text/plain'}));
    a.download = 'dencrypton-enquiry.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    form.querySelector('[role=status]').textContent = 'Your brief is ready to save. No enquiry has been sent.';
  };
}
