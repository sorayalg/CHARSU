(() => {
  const progress = document.querySelector('.purchase-flow');
  if (!progress) return;
  if (progress.closest('.site-content')) {
    const measure = () => document.body.style.setProperty(
      '--purchase-flow-height', `${progress.getBoundingClientRect().height}px`,
    );
    measure();
    window.addEventListener('resize', measure);
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(progress);
    return;
  }
  const slot = document.createElement('div');
  slot.className = 'purchase-flow-slot';
  progress.before(slot);
  slot.append(progress);
  let marginTop = 0;
  let frame = 0;
  const updatePosition = () => {
    frame = 0;
    progress.classList.toggle('is-pinned', slot.getBoundingClientRect().top + marginTop <= 0);
  };
  const updateHeight = () => {
    progress.classList.remove('is-pinned');
    const style = getComputedStyle(progress);
    marginTop = parseFloat(style.marginTop) || 0;
    const height = progress.getBoundingClientRect().height;
    slot.style.height = `${height + marginTop + (parseFloat(style.marginBottom) || 0)}px`;
    document.body.style.setProperty('--purchase-flow-height', `${height}px`);
    updatePosition();
  };
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(updatePosition);
  }, { passive: true });
  window.addEventListener('resize', updateHeight);
  updateHeight();
  if ('ResizeObserver' in window) new ResizeObserver(updateHeight).observe(progress);
})();
