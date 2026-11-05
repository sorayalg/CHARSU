(() => {
  function activateToast(toast) {
    const close = toast.querySelector('[data-toast-close]');
    const timed = ['success', 'info', 'debug'].includes(toast.dataset.level);
    let timer;
    let removed = false;
    const stop = () => window.clearTimeout(timer);
    const onVisibility = () => start();
    const dismiss = () => {
      if (removed) return;
      removed = true;
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      toast.classList.add('is-dismissing');
      window.setTimeout(() => toast.remove(), 180);
    };
    const start = () => {
      stop();
      if (timed && !removed && !document.hidden && !toast.matches(':hover') && !toast.contains(document.activeElement)) {
        timer = window.setTimeout(dismiss, 6500);
      }
    };
    close.hidden = false;
    close.addEventListener('click', dismiss);
    toast.addEventListener('mouseenter', stop);
    toast.addEventListener('mouseleave', start);
    toast.addEventListener('focusin', stop);
    toast.addEventListener('focusout', () => window.setTimeout(start, 0));
    document.addEventListener('visibilitychange', onVisibility);
    start();
  }
  document.querySelectorAll('[data-toast]').forEach(activateToast);
  document.addEventListener('site:notify', event => {
    const container = document.querySelector('.site-notifications');
    if (!container || !event.detail?.message) return;
    const persian = document.documentElement.lang === 'fa';
    const level = event.detail.level === 'error' ? 'error' : 'success';
    const toast = document.createElement('div');
    toast.className = `site-toast site-toast--${level}`;
    toast.dataset.toast = '';
    toast.dataset.level = level;
    toast.setAttribute('role', level === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-atomic', 'true');
    const icon = document.createElement('span');
    icon.className = 'site-toast-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = level === 'error' ? '!' : '✓';
    const copy = document.createElement('div');
    copy.className = 'site-toast-copy';
    const title = document.createElement('span');
    title.className = 'site-toast-title';
    title.textContent = event.detail.title || (level === 'error' ? (persian ? 'لطفاً بررسی کنید' : 'Please check') : (persian ? 'به سبد اضافه شد' : 'Added to your cart'));
    const message = document.createElement('p');
    message.textContent = event.detail.message;
    copy.append(title, message);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'site-toast-close';
    close.dataset.toastClose = '';
    close.setAttribute('aria-label', persian ? 'بستن اعلان' : 'Dismiss notification');
    close.textContent = '×';
    toast.append(icon, copy, close);
    container.append(toast);
    activateToast(toast);
  });
})();
