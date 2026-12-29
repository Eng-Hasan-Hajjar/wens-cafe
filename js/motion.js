/* Scroll reveal, progress, and a subtle hero parallax, without dependencies. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  let observer = null;

  function configureReveals() {
    observer?.disconnect();
    root.classList.remove('motion-ready');
    if (reduced.matches || !('IntersectionObserver' in window)) {
      revealItems.forEach(item => item.classList.add('in-view'));
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });
    revealItems.forEach(item => {
      if (item.getBoundingClientRect().top < window.innerHeight) item.classList.add('in-view');
      else if (!item.classList.contains('in-view')) observer.observe(item);
    });
    root.classList.add('motion-ready');
  }

  const progress = document.querySelector('.scroll-progress');
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  let scheduled = false;
  function paint() {
    const top = window.scrollY;
    const total = root.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (total > 0 ? Math.min(1, Math.max(0, top / total)) : 0) + ')';
    header?.classList.toggle('is-scrolled', top > 12);
    if (hero) {
      const offset = reduced.matches || window.innerWidth <= 760 ? 0 : Math.min(14, top * .035);
      hero.style.setProperty('--parallax-y', offset + 'px');
    }
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }

  configureReveals();
  reduced.addEventListener('change', () => { configureReveals(); schedule(); });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  // Keyboard navigation remains visible even if a section has not intersected yet.
  document.addEventListener('focusin', event => {
    event.target.closest?.('[data-reveal]')?.classList.add('in-view');
  });
  paint();
})();
