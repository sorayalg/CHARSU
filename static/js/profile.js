(() => {
  const form = document.querySelector('[data-profile-form]');
  if (!form) return;
  const input = form.querySelector('input[name="avatar"]');
  const remove = form.querySelector('input[name="remove_avatar"]');
  const image = form.querySelector('[data-avatar-image]');
  const initial = form.querySelector('[data-avatar-initial]');
  const savedUrl = image.getAttribute('src');
  let previewUrl;
  const update = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;
    const photo = input.files[0];
    const visible = !remove?.checked && Boolean(photo || savedUrl);
    if (photo && visible) previewUrl = URL.createObjectURL(photo);
    image.hidden = !visible;
    initial.hidden = visible;
    image.src = visible ? previewUrl || savedUrl : '';
  };
  input.addEventListener('change', () => {
    if (input.files.length && remove) remove.checked = false;
    update();
  });
  remove?.addEventListener('change', () => {
    if (remove.checked) input.value = '';
    update();
  });
  window.addEventListener('pagehide', () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  });
})();
