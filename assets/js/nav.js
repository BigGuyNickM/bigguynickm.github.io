const SCROLL_THRESHOLD = 80;

let nav;
let burger;
let overlay;

const updateNav = () =>
  nav.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);

const handleNavClick = (event) => {
  const button = event.currentTarget;
  const dropdown = button.closest('.nav-dropdown');
  const is_touch = window.matchMedia('(hover: none)').matches;

  if (dropdown && is_touch) {
    event.preventDefault();
    dropdown.classList.toggle('open');
    return;
  }

  const target = document.getElementById(button.dataset.scroll);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth' });
};

const handleOutsideClick = (event) => {
  if (event.target.closest('.nav-dropdown')) return;
  document.querySelectorAll('.nav-dropdown.open').forEach((dropdown) => dropdown.classList.remove('open'));
};

const openOverlay = () => {
  overlay.classList.remove('is-sub');
  overlay.classList.add('is-open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.classList.add('nav-open');
};

const closeOverlay = () => {
  overlay.classList.remove('is-open', 'is-sub');
  burger.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
};

const handleBack = () => {
  if (overlay.classList.contains('is-sub')) {
    overlay.classList.remove('is-sub');
    return;
  }
  closeOverlay();
};

const handleOverlayLink = (event) => {
  closeOverlay();

  const target = document.getElementById(event.currentTarget.dataset.scroll);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth' });
};

const handleKey = (event) => {
  if (event.key !== 'Escape') return;
  if (!overlay.classList.contains('is-open')) return;
  handleBack();
};

document.addEventListener('DOMContentLoaded', () => {
  nav = document.getElementById('site-nav');
  if (!nav) return;

  burger = document.getElementById('nav-burger');
  overlay = document.getElementById('nav-overlay');

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  document.querySelectorAll('.nav-btn[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', handleNavClick);
  });
  document.addEventListener('click', handleOutsideClick);

  burger.addEventListener('click', openOverlay);
  document.querySelectorAll('[data-nav-back]').forEach((btn) => {
    btn.addEventListener('click', handleBack);
  });
  overlay.querySelector('[data-nav-open]').addEventListener('click', () => {
    overlay.classList.add('is-sub');
  });
  overlay.querySelectorAll('.nav-panel-link[data-scroll]').forEach((link) => {
    link.addEventListener('click', handleOverlayLink);
  });
  document.addEventListener('keydown', handleKey);
});