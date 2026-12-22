/* Small independent site utilities. */
(() => {
  'use strict';
  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.querySelector('#back-to-top');
  if (!backToTop) return;

  function updateButton() {
    backToTop.hidden = window.scrollY < 450;
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });
  window.addEventListener('scroll', updateButton, { passive: true });
  updateButton();
})();
