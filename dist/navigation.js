(() => {
  const trigger = document.getElementById('menu');
  const dialog = document.getElementById('navigation');
  const closeButton = document.getElementById('close');
  const nativeDialog = typeof dialog.showModal === 'function';

  let closing;
  function finishClose() {
    closing?.cancel();
    closing = null;
    trigger.setAttribute('aria-expanded', 'false');
    if (nativeDialog) dialog.close();
    else {
      dialog.removeAttribute('open');
      trigger.focus();
    }
  }

  function close() {
    if (closing) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !dialog.animate) {
      finishClose();
      return;
    }
    closing = dialog.animate([{opacity:1}, {opacity:0, transform:'translateY(-6px)'}], {duration:160});
    closing.onfinish = finishClose;
  }
  window.addEventListener('pageshow', event => { if (event.persisted && dialog.open) finishClose(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  trigger.addEventListener('click', () => {
    if (dialog.hasAttribute('open')) return;
    if (nativeDialog) dialog.showModal();
    else dialog.setAttribute('open', '');
    trigger.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  });
  closeButton.addEventListener('click', close);
  dialog.addEventListener('close', () => trigger.setAttribute('aria-expanded', 'false'));
  dialog.addEventListener('keydown', event => {
    if (!nativeDialog && event.key === 'Escape') close();
  });
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', finishClose));
  dialog.querySelectorAll('nav a').forEach((link, index) => {
    const label = document.createElement('span');
    label.textContent = link.textContent;
    link.replaceChildren(label);
    link.style.setProperty('--order', index);
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width:720px), (pointer:coarse)');
  if ('IntersectionObserver' in window) {
    const arrival = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target;
        if (compact.matches && !reduced.matches) {
          const card = node.matches('.service-card,.workcards article');
          const tilt = node.matches(':nth-of-type(even)') ? 3 : -3;
          const start = card
            ? {opacity:.55, translate:'0 26px', rotate:tilt+'deg', scale:.97}
            : {opacity:.65, translate:'0 12px'};
          node.animate([start, {opacity:1, translate:'0 0', rotate:'0deg', scale:1}],
            {duration:card ? 620 : 380, easing:'cubic-bezier(.22,.68,.2,1)'});
        }
        arrival.unobserve(node);
      }
    }, {threshold:.08});
    document.querySelectorAll('footer nav,.workcards article,.schematic,.service-chapter h2,.profile-figure img').forEach(node => arrival.observe(node));
    // Homepage service cards are created by the next deferred script.
    document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.service-card').forEach(node => arrival.observe(node)), {once:true});
  }
})();
