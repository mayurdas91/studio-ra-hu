// Progressive enhancement for Web3Forms forms. Without JS the form posts normally
// and Web3Forms redirects to /thanks/. With JS we validate, submit with fetch and
// show the result inline. Opt in with the data-enquiry attribute.

// Astro's client router replaces page elements without re-running this module.
// Bind each new form node once, including after client-side navigation.
const initialized = new WeakSet<HTMLFormElement>();

function initializeEnquiryForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry]').forEach(initializeForm);
}

function initializeForm(form: HTMLFormElement) {
  if (initialized.has(form)) return;
  const status = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!status || !button) return; // keep native validation and submission as fallback
  initialized.add(form);
  let submitting = false;
  const label = button.textContent || 'Send';

  const fields = () =>
    Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[data-field]'));

  const setError = (el: HTMLElement, msg: string) => {
    const note = form.querySelector<HTMLElement>(`#${el.id}-err`);
    if (note) note.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const validate = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    const v = el.value.trim();
    let msg = '';
    if (el.required && !v) msg = 'This field is required.';
    else if (v && el instanceof HTMLInputElement && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
      msg = 'Please enter a valid email address.';
    else if (v && el.name === 'phone' && !/^[+()\-.\s\d]{7,20}$/.test(v)) msg = 'Please enter a valid phone number.';
    setError(el, msg);
    return !msg;
  };

  fields().forEach((el) => {
    el.addEventListener('blur', () => el.value && validate(el));
    el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && validate(el));
  });

  const show = (kind: 'ok' | 'error', text: string) => {
    status.dataset.state = kind;
    status.textContent = text;
    status.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitting) return;
    status.dataset.state = '';
    status.textContent = '';
    const bad = fields().filter((el) => !validate(el));
    if (bad.length) {
      bad[0].focus();
      return;
    }
    // Honeypot: a bot filled it in. Pretend it worked.
    const trap = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
    if (trap?.checked) {
      show('ok', 'Thank you. We will be in touch.');
      return;
    }

    submitting = true;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      data.delete('redirect'); // that field is only for the no-JS fallback
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.success !== true) throw new Error('Request failed');
      form.reset();
      fields().forEach((el) => setError(el, ''));
      show('ok', 'Thank you. Your message is on its way and we will reply soon.');
    } catch {
      show('error', 'Sorry, that did not send. Please check your connection and try again.');
    } finally {
      submitting = false;
      button.disabled = false;
      form.removeAttribute('aria-busy');
      button.textContent = label;
    }
  });
  form.noValidate = true; // we show our own messages once the handler is ready
}

initializeEnquiryForms();
document.addEventListener('astro:page-load', initializeEnquiryForms);
