(() => {
  if (!window.fetch || !window.FormData) return;
  if (document.documentElement.dataset.cartLive === 'ready') return;
  const persian = document.documentElement.lang === 'fa';
  const numbers = new Intl.NumberFormat(persian ? 'fa-IR' : 'en-US');
  const money = new Intl.NumberFormat(persian ? 'fa-IR' : 'en-US', { style:'currency', currency:'USD' });
  const text = persian ? {
    bag:'سبد خرید', items:'کالا', toman:'تومان', updated:'سبد خرید به‌روز شد',
    failed:'تأیید تغییر سبد ممکن نشد. پیش از تلاش دوباره، سبد خرید را بررسی کنید.',
    session:'نشست شما منقضی شده است. صفحه را تازه کنید و دوباره تلاش کنید.',
  } : {
    bag:'Shopping bag', items:'items', toman:'toman', updated:'Cart updated',
    failed:'Could not confirm the update. Check your cart before trying again.',
    session:'Your session has expired. Refresh the page and try again.',
  };
  class CartError extends Error {}

  function updateCartRows(cart) {
    if (!Array.isArray(cart?.items)) return;
    const items = new Map(cart.items.map(item => [String(item.id), item]));
    document.querySelectorAll('[data-cart-item]').forEach(row => {
      const item = items.get(row.dataset.cartItem);
      if (!item) { row.remove(); return; }
      row.querySelector('[data-cart-item-quantity]').textContent = numbers.format(item.quantity);
      row.querySelector('[data-cart-unit-price]').textContent = money.format(Number(item.price));
      const original = row.querySelector('[data-cart-original-price]');
      if (original) {
        original.hidden = item.original_price == null;
        original.textContent = item.original_price == null ? '' : money.format(Number(item.original_price));
      }
      row.querySelector('[data-cart-line-total]').textContent = money.format(Number(item.total));
      const busy = row.getAttribute('aria-busy') === 'true';
      row.querySelector('[data-cart-action="increase"] button').disabled = busy || !item.available || item.quantity >= item.limit;
      row.querySelector('[data-cart-action="decrease"] button').disabled = busy || item.quantity <= 1;
      row.querySelector('[data-cart-action="remove"] button').disabled = busy;
    });
    if (!cart.items.length) {
      const content = document.querySelector('[data-cart-content]');
      const template = document.getElementById('cart-empty-template');
      if (content && template && !content.querySelector('.cart-empty')) {
        content.replaceChildren(template.content.cloneNode(true));
        const title = content.querySelector('h2');
        title?.setAttribute('tabindex', '-1');
        title?.focus({preventScroll:true});
      }
    }
  }

  function updateCart(cart) {
    if (!cart || !Number.isInteger(cart.quantity) || cart.quantity < 0 || !Number.isFinite(Number(cart.subtotal))) return;
    document.querySelectorAll('[data-cart-count]').forEach(node => {
      node.textContent = numbers.format(cart.quantity);
      node.hidden = cart.quantity === 0;
    });
    document.querySelectorAll('[data-cart-subtotal]').forEach(node => {
      node.textContent = money.format(Number(cart.subtotal));
      node.dataset.amount = cart.subtotal;
    });
    document.querySelectorAll('[data-cart-summary]').forEach(node => {
      node.dataset.quantity = String(cart.quantity);
      node.setAttribute('aria-label', `${text.bag}: ${numbers.format(cart.quantity)} ${text.items}, ${money.format(Number(cart.subtotal))}`);
    });
    document.querySelectorAll('[data-cart-page-count], [data-cart-page-quantity]').forEach(node => {
      node.textContent = numbers.format(cart.quantity);
      node.hidden = cart.quantity === 0;
    });
    document.querySelectorAll('[data-cart-page-subtotal]').forEach(node => { node.textContent = money.format(Number(cart.subtotal)); });
    if (cart.total != null) document.querySelectorAll('[data-cart-grand-total]').forEach(node => { node.textContent = money.format(Number(cart.total)); });
    if (cart.shipping_fee_toman != null) document.querySelectorAll('[data-cart-shipping]').forEach(node => { node.textContent = `${numbers.format(cart.shipping_fee_toman)} ${text.toman}`; });
    updateCartRows(cart);
    document.dispatchEvent(new CustomEvent('cart:updated', { detail:cart }));
  }

  // Session writes run in order, even when different product cards are clicked quickly.
  let requests = Promise.resolve();
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const action = new URL(form.action, document.baseURI);
    if (action.origin !== window.location.origin) return;
    // Route recognition also supports forms from older cached pages.
    const route = /\/cart\/(add|increase|decrease|remove)\/[^/]+\/$/.exec(action.pathname);
    if (!form.matches('[data-cart-add]') && !route) return;
    const operation = route?.[1] || 'add';
    event.preventDefault();
    if (operation === 'add') form.setAttribute('data-cart-add', '');
    const busyTarget = form.closest('[data-cart-item]') || form;
    if (busyTarget.getAttribute('aria-busy') === 'true') return;
    const payload = new FormData(form);
    const buttons = [...busyTarget.querySelectorAll('button[type="submit"], button:not([type]), input[type="submit"]')];
    const states = buttons.map(button => button.disabled);
    busyTarget.setAttribute('aria-busy', 'true');
    buttons.forEach(button => { button.disabled = true; });

    requests = requests.then(async () => {
      let snapshot;
      try {
        const response = await fetch(form.action, {
          method:'POST', body:payload, credentials:'same-origin',
          headers:{ Accept:'application/json', 'X-Requested-With':'XMLHttpRequest', 'Accept-Language':document.documentElement.lang },
        });
        if (response.status === 403) throw new CartError(text.session);
        if (!(response.headers.get('Content-Type') || '').includes('application/json')) throw new CartError(text.failed);
        const result = await response.json();
        snapshot = result.cart;
        updateCart(result.cart);
        if (!response.ok || !result.ok) throw new CartError(result.message || text.failed);
        document.dispatchEvent(new CustomEvent('site:notify', { detail:{ level:'success', message:result.message, ...(operation === 'add' ? {} : {title:text.updated}) } }));
      } catch (error) {
        document.dispatchEvent(new CustomEvent('site:notify', { detail:{ level:'error', message:error instanceof CartError ? error.message : text.failed } }));
      } finally {
        busyTarget.removeAttribute('aria-busy');
        buttons.forEach((button,index) => { button.disabled = states[index]; });
        updateCartRows(snapshot);
      }
    });
  }, true);
  document.documentElement.dataset.cartLive = 'ready';
  const summary = document.querySelector('[data-cart-summary]');
  const subtotal = document.querySelector('[data-cart-subtotal]');
  if (summary && subtotal) updateCart({ quantity:Number(summary.dataset.quantity), subtotal:subtotal.dataset.amount });
})();
