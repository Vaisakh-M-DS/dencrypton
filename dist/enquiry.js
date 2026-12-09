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
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLabel = document.createElement('label');
  mobileLabel.className = 'mobile-service';
  mobileLabel.textContent = 'Choose a service';
  const mobileSelect = document.createElement('select');
  services.forEach((service, index) => mobileSelect.add(new Option(service[2], index)));
  mobileLabel.append(mobileSelect);
  chooser.querySelector('.pillrows').before(mobileLabel);
  mobileSelect.onchange = () => selectService(mobileSelect.selectedIndex, false);
  function selectService(index, animate) {
    selected = index;
    mobileSelect.selectedIndex = index;
    for (const row of rows) {
      const buttons = Array.from(row.children);
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.index) === index));
      }
      const target = buttons.filter(button => Number(button.dataset.index) === index)
        .sort((a,b) => Math.abs(a.offsetLeft-row.scrollLeft)-Math.abs(b.offsetLeft-row.scrollLeft))[0];
      row.scrollTo({left:target.offsetLeft, behavior:animate && !reduced.matches ? 'smooth' : 'instant'});
    }
  }
  for (const direction of [1,-1]) {
    const row = document.createElement('div');
    row.className = 'pillrow';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Choose a service');
    rows.push(row);
    for (let slot = 0; slot < services.length * 3; slot++) {
      const index = (selected + direction * slot + services.length * 3) % services.length;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.index = index;
      button.textContent = services[index][1];
      button.setAttribute('aria-label', services[index][2]);
      button.tabIndex = direction === 1 && slot >= services.length && slot < services.length*2 ? 0 : -1;
      button.addEventListener('click', () => selectService(index, true));
      row.append(button);
    }
    chooser.querySelector('.pillrows').append(row);
    row.scrollLeft = row.children[services.length].offsetLeft;
  }
  selectService(selected, false);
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
    else rows[0].querySelector('[aria-pressed=true][tabindex="0"]').focus({preventScroll:true});
    selectService(selected, false);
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
