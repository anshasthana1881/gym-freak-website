// public/script.js

// Toggle mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
  });
}

// Helper to POST JSON and return parsed response
async function postJSON(url, data) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error('Network error:', err);
    return { success: false, message: 'Network error' };
  }
}

/* REGISTER FORM HANDLER */
const registerForm = document.querySelector('.register-form');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = (document.getElementById('name') || {}).value || '';
    const phone = (document.getElementById('phone') || {}).value || '';
    const email = (document.getElementById('email') || {}).value || '';
    const plan = (document.getElementById('plan') || {}).value || '';

    // simple client-side validation
    if (!name.trim() || !phone.trim() || !email.trim() || !plan.trim()) {
      alert('Please fill all registration fields.');
      return;
    }

    const payload = { name: name.trim(), phone: phone.trim(), email: email.trim(), plan: plan.trim() };
    const res = await postJSON('/api/register', payload);

    alert(res.message || (res.success ? 'Registered successfully' : 'Something went wrong'));
    if (res.success) registerForm.reset();
  });
}

/* CONTACT FORM HANDLER */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = (document.getElementById('cname') || {}).value || '';
    const message = (document.getElementById('cmsg') || {}).value || '';

    if (!name.trim() || !message.trim()) {
      alert('Please enter your name and message.');
      return;
    }

    const payload = { name: name.trim(), message: message.trim() };
    const res = await postJSON('/api/contact', payload);

    alert(res.message || (res.success ? 'Message sent' : 'Something went wrong'));
    if (res.success) contactForm.reset();
  });
}