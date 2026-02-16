// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

toggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// Scroll-triggered fade-in animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in to sections and cards
document.querySelectorAll('.step, .event-card, .contact-form, .section h2, .section .section-tag').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Contact form handling
const form = document.getElementById('contact-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // In production, replace this with an actual form submission (e.g., Formspree, Netlify Forms)
  form.style.display = 'none';
  success.classList.add('show');
});

// Fetch visitor count from GoatCounter
fetch('https://mixtapesnyc.goatcounter.com/counter/.json')
  .then(res => res.json())
  .then(data => {
    const el = document.getElementById('visitor-count');
    if (data && data.count) {
      el.textContent = data.count;
    }
  })
  .catch(() => {});
