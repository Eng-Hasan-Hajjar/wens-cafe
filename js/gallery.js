/* Image gallery: native modal dialog with keyboard and button navigation. */
(() => {
  'use strict';
  const dialog = document.querySelector('#gallery-dialog');
  const image = document.querySelector('#gallery-image');
  const caption = document.querySelector('#gallery-caption');
  const close = dialog?.querySelector('.dialog-close');
  const links = [...document.querySelectorAll('[data-gallery]')];
  if (!dialog?.showModal || !image || !caption || !close || !links.length) return;

  let activeIndex = 0;
  let openingLink = null;

  function show(index) {
    activeIndex = (index + links.length) % links.length;
    const link = links[activeIndex];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = `${link.dataset.caption} — ${activeIndex + 1} / ${links.length}`;
  }

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openingLink = link;
      show(index);
      dialog.showModal();
      close.focus();
    });
  });
  dialog.querySelectorAll('[data-gallery-step]').forEach((button) => {
    button.addEventListener('click', () => show(activeIndex + Number(button.dataset.galleryStep)));
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(activeIndex + (event.key === 'ArrowLeft' ? 1 : -1));
    }
  });
  dialog.addEventListener('close', () => openingLink?.focus());
})();
