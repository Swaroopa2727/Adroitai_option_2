(() => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const submit = form.querySelector('[type="submit"]');
  const validators = {
    fullName: value => value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Enter a valid email address.',
    phone: value => !value.trim() || /^[+\d().\s-]{7,20}$/.test(value.trim()) ? '' : 'Enter a valid phone number.',
    subject: value => value ? '' : 'Please choose a subject.',
    message: value => value.trim().length >= 10 ? '' : 'Please add a little more detail (at least 10 characters).'
  };
  const validate = field => {
    const error = validators[field.name]?.(field.value) || '';
    const errorNode = document.getElementById(`${field.name}Error`);
    field.setAttribute('aria-invalid', String(Boolean(error)));
    if (errorNode) errorNode.textContent = error;
    return !error;
  };
  Object.keys(validators).forEach(name => {
    const field = form.elements[name];
    field?.addEventListener('blur', () => validate(field));
    field?.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') validate(field); });
    field?.addEventListener('change', () => { if (field.getAttribute('aria-invalid') === 'true') validate(field); });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = Object.keys(validators).map(name => form.elements[name]).filter(Boolean);
    const valid = fields.map(validate).every(Boolean);
    status.className = 'form-status'; status.textContent = '';
    if (!valid) { fields.find(field => field.getAttribute('aria-invalid') === 'true')?.focus(); return; }
    submit.disabled = true; submit.classList.add('is-loading');
    window.setTimeout(() => {
      submit.disabled = false; submit.classList.remove('is-loading');
      status.textContent = 'Your details are valid, but this site has no message delivery endpoint configured. Please add a verified company email or connect a backend to receive enquiries.';
      status.classList.add('success');
    }, 550);
  });
})();
