function setupSupportComposer() {
  const panel = document.getElementById('new-ticket');
  if (!panel) return;
  const triggers = document.querySelectorAll('[data-open-ticket]');
  function openComposer() {
    panel.open = true;
    panel.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    panel.querySelector('input:not([type="hidden"])')?.focus({preventScroll: true});
  }
  triggers.forEach(button => button.addEventListener('click', openComposer));
  panel.addEventListener('toggle', () => {
    triggers.forEach(button => button.setAttribute('aria-expanded', String(panel.open)));
  });
  function followHash() {
    if (window.location.hash === '#new-ticket') openComposer();
  }
  window.addEventListener('hashchange', followHash);
  followHash();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupSupportComposer, {once: true});
} else {
  setupSupportComposer();
}
