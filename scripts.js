'use strict';

// ─── HERO ENTRANCE ────────────────────────────────────────────
function initHero() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.hero__content .ha').forEach(el => el.classList.add('ready'));
  });
}

// ─── SHOWCASE SECTION ENTRANCE ────────────────────────────────
function initShowcases() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('entered'); });
  }, { threshold: 0.12 });

  document.querySelectorAll('.showcase').forEach(el => io.observe(el));
}

// ─── SCROLL NAV + HEADER THEMING ─────────────────────────────
function initScrollNav() {
  const nav = document.getElementById('scrollNav');
  const header = document.getElementById('siteHeader');
  if (!nav) return;

  const dots = nav.querySelectorAll('.scroll-nav__item');

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Show scroll nav when first showcase enters, hide on contact
  const showIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.target.id === 'fashion' && e.isIntersecting) nav.classList.add('visible');
      if (e.target.id === 'contact' && e.isIntersecting) nav.classList.remove('visible');
    });
  }, { threshold: 0.1 });

  // Track active section for dots + header/nav theming
  const activeIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      const theme = e.target.dataset.theme || 'dark';

      dots.forEach(d => d.classList.toggle('active', d.dataset.target === id));
      nav.dataset.theme = theme;
      header.dataset.theme = theme;
    });
  }, { threshold: 0.5 });

  // Also update header when scrolling within sections (for header coverage)
  const headerIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const theme = e.target.dataset.theme || 'dark';
      header.dataset.theme = theme;
    });
  }, {
    rootMargin: `-${64}px 0px -${window.innerHeight - 65}px 0px`,
    threshold: 0
  });

  ['fashion', 'app', 'shop', 'contact'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    showIO.observe(el);
    activeIO.observe(el);
    headerIO.observe(el);
  });

  // Reset header to dark on hero
  const heroIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        header.removeAttribute('data-theme');
        nav.classList.remove('visible');
      }
    });
  }, { threshold: 0.3 });
  const hero = document.getElementById('hero');
  if (hero) heroIO.observe(hero);
}

// ─── CONTACT SECTION ANIMATE-IN ──────────────────────────────
function initContactAnimateIn() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.ci').forEach(el => io.observe(el));
}

// ─── CONTACT FORM ─────────────────────────────────────────────
function initForm() {
  const form = document.getElementById('contactForm');
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  const errEl = document.getElementById('formError');
  if (!form) return;

  const validate = () => {
    let ok = true;
    form.querySelectorAll('.contact-s__input[required]').forEach(f => {
      const invalid = !f.value.trim() ||
        (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle('err', invalid);
      if (invalid) ok = false;
    });
    if (errEl) errEl.textContent = ok ? '' : 'Please fill in all required fields correctly.';
    return ok;
  };

  form.querySelectorAll('.contact-s__input').forEach(f => {
    f.addEventListener('input', () => { f.classList.remove('err'); if (errEl) errEl.textContent = ''; });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validate()) return;
    btn.classList.add('loading');
    btn.disabled = true;
    await new Promise(r => setTimeout(r, 1500)); // replace with real endpoint
    form.hidden = true;
    success.removeAttribute('hidden');
  });
}

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initShowcases();
  initScrollNav();
  initContactAnimateIn();
  initForm();
});
