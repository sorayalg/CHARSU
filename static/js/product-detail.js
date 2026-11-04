(() => {
  const reviewMessage = document.getElementById('review');
  const reviewCount = document.querySelector('[data-review-count]');
  if (reviewMessage && reviewCount) {
    const persian = document.documentElement.lang === 'fa';
    const formatter = new Intl.NumberFormat(persian ? 'fa' : 'en');
    const updateCount = () => {
      const count = [...reviewMessage.value].length;
      reviewCount.textContent = formatter.format(count) + (persian ? ' \u06a9\u0627\u0631\u0627\u06a9\u062a\u0631' : count === 1 ? ' character' : ' characters');
    };
    reviewCount.hidden = false;
    reviewMessage.addEventListener('input', updateCount);
    updateCount();
  }
  const quantity = document.getElementById('pd-quantity');
  const quantitySteps = [...document.querySelectorAll('[data-quantity-step]')];
  if (quantity && quantitySteps.length) {
    const min = Number(quantity.min) || 1;
    const max = Number(quantity.max) || 20;
    const syncQuantity = () => {
      const value = quantity.valueAsNumber;
      quantitySteps.forEach(button => {
        const decrease = Number(button.dataset.quantityStep) < 0;
        button.disabled = quantity.disabled || (Number.isFinite(value) && (decrease ? value <= min : value >= max));
      });
    };
    const persian = document.documentElement.lang === 'fa';
    quantitySteps.forEach(button => {
      button.hidden = false;
      const step = Number(button.dataset.quantityStep);
      if (persian) button.setAttribute('aria-label', step < 0 ? '\u06a9\u0627\u0647\u0634 \u062a\u0639\u062f\u0627\u062f' : '\u0627\u0641\u0632\u0627\u06cc\u0634 \u062a\u0639\u062f\u0627\u062f');
      button.addEventListener('click', () => {
        const current = Number.isFinite(quantity.valueAsNumber) ? quantity.valueAsNumber : min;
        quantity.value = Math.min(max, Math.max(min, Math.round(current + step)));
        quantity.dispatchEvent(new Event('input', { bubbles: true }));
        quantity.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
    quantity.addEventListener('input', syncQuantity);
    quantity.addEventListener('change', syncQuantity);
    quantity.closest('.pd-quantity-control').classList.add('is-enhanced');
    syncQuantity();
  }
  const tablist = document.querySelector('.pd-section-nav');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('a[href^="#"]')];
    const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
    const activate = index => {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position].hidden = !selected;
      });
    };
    tablist.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.id = `pd-tab-${panels[index].id}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        activate(index);
        if (window.location.hash !== tab.hash) history.pushState(null, '', tab.hash);
      });
      tab.addEventListener('keydown', event => {
        let target = index;
        const rtl = document.documentElement.dir === 'rtl';
        if (event.key === 'ArrowRight') target += rtl ? -1 : 1;
        else if (event.key === 'ArrowLeft') target += rtl ? 1 : -1;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[(target + tabs.length) % tabs.length].focus();
        tabs[(target + tabs.length) % tabs.length].click();
      });
    });
    const syncHash = () => {
      const index = tabs.findIndex(tab => tab.hash === window.location.hash);
      activate(index === -1 ? 0 : index);
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    tablist.classList.add('pd-tabs-ready');
    syncHash();
  }
  const mainImage = document.getElementById('pd-main-image');
  const imageLink = document.getElementById('pd-image-link');

  const thumbnails = document.querySelectorAll('.pd-thumbnail');
  if (mainImage && imageLink) thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      mainImage.src = thumbnail.href;
      imageLink.href = thumbnail.href;
      mainImage.alt = thumbnail.querySelector('img').alt;
      thumbnails.forEach(item => {
        item.classList.remove('is-selected');
        item.removeAttribute('aria-current');
      });
      thumbnail.classList.add('is-selected');
      thumbnail.setAttribute('aria-current', 'true');
    });
  });
})();
