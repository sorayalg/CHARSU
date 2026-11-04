(() => {
  document.querySelectorAll('[data-toast]').forEach(toast => {
    const close = toast.querySelector('[data-toast-close]');
    const timed = ['success', 'info', 'debug'].includes(toast.dataset.level);
    let timer;
    let removed = false;
    const stop = () => window.clearTimeout(timer);
    const dismiss = () => {
      if (removed) return;
      removed = true;
      stop();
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
    document.addEventListener('visibilitychange', start);
    start();
  });
})();
