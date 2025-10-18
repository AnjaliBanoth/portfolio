// Basic interactions: menu toggle, contact form -> mailto, current year, small reveal delay
document.addEventListener('DOMContentLoaded', function () {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn && menuBtn.addEventListener('click', () => {
    if (!navLinks) return;
    navLinks.style.display = (navLinks.style.display === 'flex' ? 'none' : 'flex');
    navLinks.style.flexDirection = 'column';
    navLinks.style.gap = '8px';
    navLinks.style.marginTop = '10px';
  });

  // Contact form: open user's email client with prefilled subject and body
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value || '';
      const email = form.email.value || '';
      const message = form.message.value || '';
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`);
      // opens default mail client
      window.location.href = `mailto:anjaliachyuth09@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Stagger reveal for elements with class 'reveal-card'
  const reveals = document.querySelectorAll('.reveal-card');
  reveals.forEach((el, i) => {
    el.style.animationDelay = `${0.12 * i + 0.12}s`;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });
});
