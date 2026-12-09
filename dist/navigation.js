(() => {
  const trigger = document.getElementById('menu');
  const dialog = document.getElementById('navigation');
  const closeButton = document.getElementById('close');
  const nativeDialog = typeof dialog.showModal === 'function';

  function close() {
    trigger.setAttribute('aria-expanded', 'false');
    if (nativeDialog) dialog.close();
    else {
      dialog.removeAttribute('open');
      trigger.focus();
    }
  }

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
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  dialog.querySelectorAll('nav a').forEach((link, index) => {
    const label = document.createElement('span');
    label.textContent = link.textContent;
    link.replaceChildren(label);
    link.style.setProperty('--order', index);
  });
})();
