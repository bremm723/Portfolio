/**
 * main.js – Brama Portfolio
 * Vanilla JS, zero external dependencies.
 * Modul: ThemeToggle | Nav | TypingAnimation | ScrollReveal | ProjectFilter | Accordion | ContactForm | Footer
 */

'use strict';

/* ─────────────────────────────────────────────────────────────────
   THEME TOGGLE (Dark / Light)
───────────────────────────────────────────────────────────────── */
const ThemeToggle = (() => {
  const STORAGE_KEY = 'portfolio-theme';
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const icons = { dark: '☀', light: '☾' };

  function getPreferred() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    btn.querySelector('.theme-toggle__icon').textContent = icons[theme];
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function init() {
    apply(getPreferred());
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
    });
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   NAVIGATION (Sticky scroll + Hamburger + Active link)
───────────────────────────────────────────────────────────────── */
const Nav = (() => {
  const header   = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const allLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
    highlightActive();
  }

  function highlightActive() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    allLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  }

  function init() {
    window.addEventListener('scroll', onScroll, { passive: true });
    hamburger.addEventListener('click', toggleMenu);
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   TYPING ANIMATION (Hero Tagline)
───────────────────────────────────────────────────────────────── */
const TypingAnimation = (() => {
  const target = document.getElementById('typing-target');
  const phrases = [
    'Web Developer & Designer.',
    'Linux & DevOps Enthusiast.',
    'Creative Tech Builder.',
    'Open Source Contributor.',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  const SPEED_TYPE   = 70;
  const SPEED_DELETE = 40;
  const PAUSE_END    = 1800;
  const PAUSE_START  = 400;

  function tick() {
    const phrase = phrases[phraseIndex];

    if (!isDeleting) {
      target.textContent = phrase.slice(0, ++charIndex);
      if (charIndex === phrase.length) {
        isDeleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
    } else {
      target.textContent = phrase.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
    }

    setTimeout(tick, isDeleting ? SPEED_DELETE : SPEED_TYPE);
  }

  function init() {
    if (!target) return;
    // Small delay so CSS fade-in settles first
    setTimeout(tick, 800);
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   SCROLL REVEAL (Intersection Observer)
───────────────────────────────────────────────────────────────── */
const ScrollReveal = (() => {
  const SKILL_DELAY_STEP = 60; // ms stagger per badge

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  function init() {
    // Generic reveal elements
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Skill badges with staggered entrance
    const badges = document.querySelectorAll('.skill-badge');
    const badgeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        badges.forEach((badge, i) => {
          setTimeout(() => badge.classList.add('is-visible'), i * SKILL_DELAY_STEP);
        });
        badgeObserver.disconnect();
      });
    }, { threshold: 0.2 });

    const skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) badgeObserver.observe(skillsGrid);

    // Section title underline animation
    document.querySelectorAll('.section__title').forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   PROJECT FILTER (Dynamic, no reload)
───────────────────────────────────────────────────────────────── */
const ProjectFilter = (() => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');

  function filter(category) {
    cards.forEach(card => {
      const match = category === 'all' || card.dataset.category === category;
      // Animate out then toggle display
      if (match) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        card.classList.remove('hidden');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 300ms ease, transform 300ms ease';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0) scale(1)';
          });
        });
      } else {
        card.style.opacity    = '0';
        card.style.transform  = 'scale(0.95)';
        setTimeout(() => card.classList.add('hidden'), 300);
      }
    });
  }

  function init() {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        filter(btn.dataset.filter);
      });
    });
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   CREDENTIALS ACCORDION
───────────────────────────────────────────────────────────────── */
const Accordion = (() => {
  const items = document.querySelectorAll('.credential-item');

  function toggleItem(trigger, detail) {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    // Close all
    items.forEach(item => {
      const t = item.querySelector('.credential-item__trigger');
      const d = item.querySelector('.credential-item__detail');
      t.setAttribute('aria-expanded', 'false');
      d.hidden = true;
    });

    // Open clicked (unless it was already open)
    if (!isOpen) {
      trigger.setAttribute('aria-expanded', 'true');
      detail.hidden = false;
    }
  }

  function init() {
    items.forEach(item => {
      const trigger = item.querySelector('.credential-item__trigger');
      const detail  = item.querySelector('.credential-item__detail');
      trigger.addEventListener('click', () => toggleItem(trigger, detail));
    });
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   CONTACT FORM (Client-side Validation + WhatsApp Dynamic Link)
───────────────────────────────────────────────────────────────── */
const ContactForm = (() => {
  const form       = document.getElementById('contact-form');
  const submitBtn  = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success');

  // Validators
  const rules = {
    name:    { el: null, error: null, validate: v => v.trim().length >= 2 || 'Nama minimal 2 karakter.' },
    email:   { el: null, error: null, validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Format email tidak valid.' },
    message: { el: null, error: null, validate: v => v.trim().length >= 10 || 'Pesan minimal 10 karakter.' },
  };

  function showError(field, msg) {
    rules[field].el.classList.toggle('error', !!msg);
    rules[field].error.textContent = msg || '';
  }

  function validateField(field) {
    const val    = rules[field].el.value;
    const result = rules[field].validate(val);
    const msg    = result === true ? '' : result;
    showError(field, msg);
    return msg === '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const valid = Object.keys(rules).map(validateField).every(Boolean);
    if (!valid) return;

    // Simulate send (replace with fetch/FormSubmit/EmailJS as needed)
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Mengirim…';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Kirim Pesan';
      successMsg.hidden = false;
      setTimeout(() => { successMsg.hidden = true; }, 5000);
    }, 1200);
  }

  function init() {
    if (!form) return;

    // Cache elements
    Object.keys(rules).forEach(f => {
      rules[f].el    = document.getElementById(f);
      rules[f].error = document.getElementById(`${f}-error`);
      // Live validation on blur
      rules[f].el.addEventListener('blur', () => validateField(f));
      rules[f].el.addEventListener('input', () => {
        if (rules[f].el.classList.contains('error')) validateField(f);
      });
    });

    form.addEventListener('submit', handleSubmit);

    // Dynamic WhatsApp link: update text with name field value
    const waLink = document.querySelector('a[href*="wa.me"]');
    if (waLink && rules.name.el) {
      rules.name.el.addEventListener('input', () => {
        const name = rules.name.el.value.trim() || '';
        const text = name
          ? `Halo Brama, saya ${encodeURIComponent(name)} dan tertarik untuk berkolaborasi!`
          : 'Halo Brama, saya tertarik untuk berkolaborasi!';
        const base = waLink.href.split('?')[0];
        waLink.href = `${base}?text=${text}`;
      });
    }
  }

  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   FOOTER – Dynamic year
───────────────────────────────────────────────────────────────── */
const Footer = (() => {
  function init() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }
  return { init };
})();

/* ─────────────────────────────────────────────────────────────────
   INIT ALL
───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  ThemeToggle.init();
  Nav.init();
  TypingAnimation.init();
  ScrollReveal.init();
  ProjectFilter.init();
  Accordion.init();
  ContactForm.init();
  Footer.init();
});
