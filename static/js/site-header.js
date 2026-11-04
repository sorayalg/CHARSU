(() => {
  const header = document.querySelector('.shared-site-header');
  if (!header) return;
  const account = header.querySelector('.shared-account');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && account.open) {
      account.open = false;
      account.querySelector('summary').focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!account.contains(event.target)) account.open = false;
  });
  header.querySelectorAll('.shared-nav a').forEach(link => {
    if (link.pathname === window.location.pathname && !link.hash) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();
