(() => {
  const printButton = document.querySelector('[data-receipt-print]');
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', () => window.print());
  }
  const copyButton = document.querySelector('[data-copy-reference]');
  const reference = document.getElementById('receipt-reference');
  const feedback = document.querySelector('[data-copy-feedback]');
  if (copyButton && reference && feedback && navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      const persian = document.documentElement.lang === 'fa';
      try {
        await navigator.clipboard.writeText(reference.textContent.trim());
        feedback.textContent = persian ? '\u06a9\u062f \u067e\u06cc\u06af\u06cc\u0631\u06cc \u06a9\u067e\u06cc \u0634\u062f.' : 'Reference copied.';
      } catch {
        feedback.textContent = persian ? '\u06a9\u062f \u067e\u06cc\u06af\u06cc\u0631\u06cc \u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u0648 \u06a9\u067e\u06cc \u06a9\u0646\u06cc\u062f.' : 'Select and copy the reference above.';
      }
    });
  }
})();
