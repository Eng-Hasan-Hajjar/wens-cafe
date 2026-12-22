/* Client-side menu search and category filtering. */
(() => {
  'use strict';
  const controls = document.querySelector('#menu-controls');
  const search = document.querySelector('#menu-search');
  const status = document.querySelector('#menu-status');
  const empty = document.querySelector('#menu-empty');
  const reset = document.querySelector('#reset-menu');
  if (!controls || !search || !status || !empty || !reset) return;

  const filters = [...controls.querySelectorAll('[data-filter]')];
  const items = [...document.querySelectorAll('#menu-grid [data-category]')];
  let selectedCategory = 'all';

  // Make Arabic search tolerant of common spelling and diacritic variations.
  function normalize(text) {
    return text.toLowerCase().normalize('NFKC')
      .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .trim();
  }

  function render() {
    const query = normalize(search.value);
    let count = 0;
    for (const item of items) {
      const matchesCategory = selectedCategory === 'all' || item.dataset.category === selectedCategory;
      const matchesSearch = normalize(item.dataset.name).includes(query);
      const visible = matchesCategory && matchesSearch;
      item.hidden = !visible;
      if (visible) count++;
    }
    filters.forEach((button) => {
      const active = button.dataset.filter === selectedCategory;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    empty.hidden = count !== 0;
    status.textContent = `عرض ${count} من ${items.length} صنفاً`;
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    selectedCategory = button.dataset.filter;
    render();
  }));
  search.addEventListener('input', render);
  reset.addEventListener('click', () => {
    selectedCategory = 'all';
    search.value = '';
    render();
    search.focus();
  });

  controls.hidden = false;
  status.hidden = false;
  render();
})();
