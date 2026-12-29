/* Responsive navigation: progressive enhancement and active section. */
(() => {
  'use strict';
  const nav = document.querySelector('#site-nav');
  const toggle = document.querySelector('.nav-toggle');
  if (!nav || !toggle) return;

  const mobile = window.matchMedia('(max-width: 760px)');
  const links = [...nav.querySelectorAll('a[href^="#"]')];

  function setOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
    nav.hidden = mobile.matches && !isOpen;
    nav.classList.toggle('mobile-enter', mobile.matches && isOpen);
  }

  function syncLayout() {
    toggle.hidden = !mobile.matches;
    setOpen(false);
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  links.forEach((link) => link.addEventListener('click', () => {
    if (mobile.matches) setOpen(false);
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', syncLayout);
  syncLayout();

  // On scroll, use the section nearest the sticky header.
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  let scheduled = false;
  function updateCurrentSection() {
    const threshold = document.querySelector('.site-header').offsetHeight + 90;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) active = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = sections.at(-1);
    }
    links.forEach((link) => {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateCurrentSection);
    }
  }, { passive: true });
  updateCurrentSection();
})();
