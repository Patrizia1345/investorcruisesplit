/* ══════════════════════════════════════════
   CruiseSplit Investor Landing (EN) — main.js
   ══════════════════════════════════════════ */

// ── Nav scroll effect ──────────────────────
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Reveal on scroll ───────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => revealObs.observe(el));

// ── Form validation & submission ───────────
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const success   = document.getElementById('formSuccess');

function validateField(input) {
  const isEmpty = !input.value.trim();
  const isEmailInvalid =
    input.type === 'email' && input.value.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  const invalid = (input.required && isEmpty) || isEmailInvalid;
  input.classList.toggle('error', invalid);
  return !invalid;
}

form.querySelectorAll('input, textarea, select').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.classList.contains('error')) validateField(field);
  });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fields = [...form.querySelectorAll('input[required], textarea[required]')];
  const allValid = fields.map(validateField).every(Boolean);
  if (!allValid) {
    form.querySelector('.error')?.focus();
    return;
  }

  const data = {
    name:    form.name.value.trim(),
    email:   form.email.value.trim(),
    company: form.company.value.trim(),
    ticket:  form.ticket.value,
    message: form.message.value.trim(),
    ts:      new Date().toISOString(),
    source:  'investor-landing-en',
  };

  submitBtn.disabled = true;
  submitBtn.classList.add('loading');
  submitBtn.querySelector('.btn-label').textContent = 'Sending…';
  submitBtn.querySelector('.btn-arrow').textContent = '';

  try {
    // Replace YOUR_FORM_ID with your Formspree form ID
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error('Network error');

    form.classList.add('hidden');
    success.classList.add('visible');

    if (typeof gtag !== 'undefined') {
      gtag('event', 'form_submit', { event_category: 'investor', event_label: data.email });
    }

  } catch (err) {
    console.error('Form error:', err);

    // Fallback: open mailto
    const subject = encodeURIComponent('CruiseSplit – Investor Inquiry');
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nFirm: ${data.company}\nTicket size: ${data.ticket}\n\n${data.message}`
    );
    window.location.href = `mailto:patrizia.kroeger@gmx.com?subject=${subject}&body=${body}`;

    submitBtn.disabled = false;
    submitBtn.classList.remove('loading');
    submitBtn.querySelector('.btn-label').textContent = 'Schedule a call & request pitch deck';
    submitBtn.querySelector('.btn-arrow').textContent = '→';
  }
});
