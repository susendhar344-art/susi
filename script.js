const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);

  if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
    let current = '';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });

    navItems.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
});

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
const skillsObserver = new IntersectionObserver((entries, observer) => {
  if (!entries[0].isIntersecting) return;

  document.querySelectorAll('.skill').forEach((skill) => {
    skill.querySelector('.progress span').style.width = `${skill.dataset.progress}%`;
  });
  observer.disconnect();
}, { threshold: 0.25 });

skillsObserver.observe(skillsSection);
}

const form = document.querySelector('.contact-form');
if (form) {
const status = document.querySelector('.form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field) {
  const wrapper = field.closest('.field');
  const error = wrapper.querySelector('.error');
  let message = '';

  if (!field.value.trim()) {
    message = 'This field is required.';
  } else if (field.type === 'email' && !emailPattern.test(field.value.trim())) {
    message = 'Enter a valid email address.';
  }

  wrapper.classList.toggle('invalid', Boolean(message));
  error.textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

form.querySelectorAll('input, textarea').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.closest('.field').classList.contains('invalid')) validateField(field);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, textarea')];
  const isValid = fields.map(validateField).every(Boolean);

  if (!isValid) {
    status.textContent = '';
    fields.find((field) => field.getAttribute('aria-invalid') === 'true')?.focus();
    return;
  }

  status.textContent = 'Thanks! Your message has been prepared.';
  form.reset();
});

}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
avItems.forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});
