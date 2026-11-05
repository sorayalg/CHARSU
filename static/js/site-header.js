(() => {
  const header = document.querySelector('.shared-site-header');
  if (!header) return;
  const search = header.querySelector('#catalog-search');
  if (search) {
    const shortcut = header.querySelector('.catalog-search-shortcut');
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    if (shortcut) shortcut.textContent = apple ? '⌘ F' : 'Ctrl F';
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'f' && document.activeElement !== search) {
        event.preventDefault();
        search.focus();
        search.select();
      }
    });
  }
  const menus = [...document.querySelectorAll('.shared-account, .shared-header-menu')];
  menus.forEach(menu => {
    menu.addEventListener('toggle', () => {
      if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const menu = menus.find(item => item.open);
      if (menu) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    }
  });
  document.addEventListener('pointerdown', event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
  header.querySelectorAll('.shared-nav a').forEach(link => {
    if (link.pathname === window.location.pathname && !link.hash) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();
