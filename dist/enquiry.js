for (const chooser of document.querySelectorAll('.enquire .chooser')) {
  const section = chooser.closest('.enquire');
  const pillrows = chooser.querySelector('.pillrows');
  if (!pillrows || pillrows.hasAttribute('data-initialized')) continue;
  pillrows.setAttribute('data-initialized', '');
  pillrows.setAttribute('data-draggable', '');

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
  const form = section.querySelector('form');
  const rows = [];
  const mobileLabel = document.createElement('label');
  mobileLabel.className = 'mobile-service';
  mobileLabel.textContent = 'Choose a service';
  const mobileSelect = document.createElement('select');
  services.forEach((service, index) => mobileSelect.add(new Option(service[2], index)));
  mobileLabel.append(mobileSelect);
  pillrows.before(mobileLabel);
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
    const count = services.length * 3;
    for (let slot = 0; slot < count; slot++) {
      const index = (selected + direction * slot + count) % services.length;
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
    pillrows.append(row);
  }
  selectService(selected);
  enableDragging();
  chooser.querySelector('#next').onclick = () => {
    chooser.hidden = true;
    form.hidden = false;
    form.querySelector('#chosen').textContent = services[selected][2];
    form.elements.name.focus({preventScroll:true});
    form.scrollIntoView({block:'nearest'});
  };
  form.querySelector('#back').onclick = () => {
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

  function enableDragging() {
    const cycleMs = 75000;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const lifetime = new AbortController();
    const {signal} = lifetime;
    const advance = rows.map((row, index) => {
      const track = row.firstElementChild;
      const buttons = [...track.children];
      const direction = index === 0 ? -1 : 1;
      const first = buttons[services.length];
      let offset = 0, cycle = 0;
      let gesture = null, keyboardFocus = null;
      let resumeAt = 0, suppressClick = false;

      function move(position) {
        if (!cycle) return;
        // Keep the middle copy at the origin with a full group on either side.
        // Each group spans at least 6 × 36.7vw, plus the gaps.
        offset = position % cycle;
        if (offset > 0) offset -= cycle;
        track.style.transform = `translate3d(${offset - cycle}px,0,0)`;
      }

      function reveal(button) {
        const bounds = row.getBoundingClientRect();
        const pill = button.getBoundingClientRect();
        if (pill.left < bounds.left || pill.right > bounds.right) {
          move(first.getBoundingClientRect().left - pill.left);
        }
      }

      function measure() {
        const width = first.getBoundingClientRect().left - buttons[0].getBoundingClientRect().left;
        if (width <= 0) return;
        const progress = cycle ? offset / cycle : 0;
        cycle = width;
        move(progress * cycle);
        if (keyboardFocus) reveal(keyboardFocus);
      }
      const resize = new ResizeObserver(measure);
      resize.observe(row);
      resize.observe(track);
      document.fonts.addEventListener('loadingdone', measure, {signal});
      signal.addEventListener('abort', () => resize.disconnect());
      measure();

      row.addEventListener('pointerdown', event => {
        if (gesture || event.button !== 0) return;
        keyboardFocus = null;
        suppressClick = false;
        gesture = {id:event.pointerId, x:event.clientX, y:event.clientY, axis:null};
        if (event.pointerType === 'mouse') event.preventDefault();
      }, {signal});
      function drag(event) {
        if (gesture?.id !== event.pointerId || gesture.axis === 'y') return;
        const dx = event.clientX - gesture.x;
        if (!gesture.axis) {
          const dy = event.clientY - gesture.y;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
          suppressClick = true;
          if (event.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) {
            gesture.axis = 'y';
            return;
          }
          gesture.axis = 'x';
          if (row.isConnected && event.buttons) row.setPointerCapture(event.pointerId);
          row.setAttribute('data-dragging', '');
        }
        move(offset + dx);
        gesture.x = event.clientX;
      }
      // Keep following the pointer across gaps and outside the row.
      window.addEventListener('pointermove', drag, {capture:true, signal});
      function release(event) {
        if (gesture?.id !== event.pointerId) return;
        if (event.type === 'pointerup') drag(event);
        const dragged = gesture.axis === 'x';
        gesture = null;
        row.removeAttribute('data-dragging');
        if (dragged) resumeAt = performance.now() + 1000;
      }
      for (const type of ['pointerup', 'pointercancel']) {
        window.addEventListener(type, release, {capture:true, signal});
      }
      window.addEventListener('blur', () => {
        if (gesture) release({pointerId:gesture.id});
      }, {signal});

      // Trackpads send horizontal wheel events without a pointerdown.
      row.addEventListener('wheel', event => {
        if (gesture || event.ctrlKey) return;
        const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0);
        if (!dx || (!event.shiftKey && Math.abs(dx) <= Math.abs(event.deltaY))) return;
        event.preventDefault();
        keyboardFocus = null;
        const unit = [1, 16, row.clientWidth][event.deltaMode] || 1;
        move(offset - dx * unit);
        resumeAt = performance.now() + 1000;
      }, {passive:false, signal});
      row.addEventListener('click', event => {
        if (!suppressClick || !event.detail) return;
        event.preventDefault();
        event.stopPropagation();
      }, {capture:true, signal});
      function focusPill(event) {
        if (gesture || !event.target.matches('button:focus-visible')) return;
        keyboardFocus = event.target;
        reveal(keyboardFocus);
      }
      row.addEventListener('focusin', focusPill, {signal});
      row.addEventListener('keydown', focusPill, {signal});
      row.addEventListener('focusout', () => { keyboardFocus = null; }, {signal});

      return (time, elapsed) => {
        if (!reducedMotion.matches && !gesture && !keyboardFocus && time >= resumeAt) {
          move(offset + direction * cycle * elapsed / cycleMs);
        }
      };
    });

    let visible = false, frame = 0, previous = 0;
    function tick(time) {
      const elapsed = previous ? Math.min(time - previous, 64) : 0;
      previous = time;
      for (const step of advance) step(time, elapsed);
      frame = requestAnimationFrame(tick);
    }
    function updateMotion() {
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = previous = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    visibility.observe(pillrows);
    document.addEventListener('visibilitychange', updateMotion, {signal});
    window.addEventListener('pagehide', event => {
      if (event.persisted) return;
      lifetime.abort();
      visibility.disconnect();
      cancelAnimationFrame(frame);
    }, {signal});
  }
}
