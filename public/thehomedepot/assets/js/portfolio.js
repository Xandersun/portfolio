// Mobile header menu. Closes on Escape, outside click, link choice, focus leaving, or widening the window.
(() => {
  const button = document.querySelector('.pf-menu-button');
  const menu = document.getElementById('pf-menu');
  if (!button || !menu) return;
  document.documentElement.classList.add('pf-js');
  const header = button.closest('.pf-header');
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  function set(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('pf-open', open);
  }
  button.addEventListener('click', () => set(!isOpen()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (isOpen() && !header.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { set(false); button.focus(); } });
  header.addEventListener('focusout', (e) => { if (isOpen() && e.relatedTarget && !header.contains(e.relatedTarget)) set(false); });
  matchMedia('(min-width: 701px)').addEventListener('change', (e) => { if (e.matches) set(false); });
})();
