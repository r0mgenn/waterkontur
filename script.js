/**
 * ВодаКонтур landing — small interactions
 * - mobile nav
 * - sticky header shadow
 * - smooth anchor offset
 * - phone formatting + basic validation
 * - fake form submit (demo) with success message
 * - privacy modal
 */
(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const form = document.getElementById('calc-form');
  const phoneInput = document.getElementById('phone');
  const phoneError = document.getElementById('phone-error');
  const successBox = document.getElementById('form-success');

  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header scroll state
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const closeNav = () => {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
    document.body.classList.remove('nav-open');
  };

  const openNav = () => {
    if (!mainNav || !navToggle) return;
    mainNav.classList.add('is-open');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Закрыть меню');
    document.body.classList.add('nav-open');
  };

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('is-open');
      if (isOpen) closeNav(); else openNav();
    });

    // Close when clicking a nav link
    mainNav.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) closeNav();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.classList.contains('is-open')) return;
      const within = e.target.closest('#main-nav') || e.target.closest('#nav-toggle');
      if (!within) closeNav();
    });

    // Reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 860) {
          closeNav();
          document.body.classList.remove('nav-open');
        }
      }, 100);
    });
  }

  // Smooth anchor scrolling with header offset
  const getHeaderOffset = () => (header ? header.offsetHeight + 20 : 90);

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    // Let privacy links be handled by modal logic
    if (href === '#privacy') return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });

    // Update hash without jump
    history.pushState(null, '', href);
  });

  // Phone formatting (RU-friendly, simple)
  function formatPhone(value) {
    const digits = value.replace(/\D/g, '');
    if (!digits) return '';

    let d = digits;
    // Normalize leading 8 / 7
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7')) d = '7' + d;
    d = d.slice(0, 11);

    const parts = {
      p1: d.slice(1, 4),
      p2: d.slice(4, 7),
      p3: d.slice(7, 9),
      p4: d.slice(9, 11)
    };

    let out = '+7';
    if (parts.p1.length) out += ' (' + parts.p1;
    if (parts.p1.length === 3) out += ')';
    if (parts.p2.length) out += ' ' + parts.p2;
    if (parts.p3.length) out += '-' + parts.p3;
    if (parts.p4.length) out += '-' + parts.p4;
    return out;
  }

  function countDigits(value) {
    return (value.match(/\d/g) || []).length;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      const formatted = formatPhone(e.target.value);
      e.target.value = formatted;
      if (phoneError) phoneError.textContent = '';
      phoneInput.classList.remove('has-error');
    });

    phoneInput.addEventListener('focus', () => {
      if (!phoneInput.value.trim()) {
        phoneInput.value = '+7 (';
      }
    });

    phoneInput.addEventListener('blur', () => {
      // Clean up if user left only the prefix
      if (phoneInput.value.replace(/\D/g, '').length <= 1) {
        phoneInput.value = '';
      }
    });
  }

  // Form submit (demo)
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const digitsCount = countDigits(phoneVal);

      let valid = true;

      // Name
      if (nameInput) {
        if (!nameVal) {
          nameInput.classList.add('has-error');
          nameInput.focus();
          valid = false;
        } else {
          nameInput.classList.remove('has-error');
        }
      }

      // Phone
      if (phoneInput) {
        if (digitsCount < 11) {
          if (phoneError) phoneError.textContent = 'Укажите номер телефона полностью, чтобы мы могли связаться с вами.';
          phoneInput.classList.add('has-error');
          if (valid) phoneInput.focus();
          valid = false;
        } else {
          if (phoneError) phoneError.textContent = '';
          phoneInput.classList.remove('has-error');
        }
      }

      if (!valid) return;

      // Simulate successful submission
      if (successBox) {
        successBox.classList.add('is-visible');
        successBox.setAttribute('aria-hidden', 'false');
      }

      // Disable button briefly to prevent double submit feel
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.75';
        submitBtn.style.cursor = 'default';
      }

      // In a real project, send data via fetch() here.
      // For demo we keep the entered data visible and show the success message.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzWsCOFriZNQgZLJ3ypCMBcTlmAoEFAlWvO4lv1BvEGraIZ0ZD2tDZCNsr7_wbvm3g7/exec';

// Человекочитаемые значения (чтобы в таблице было понятно)
const groundwaterMap = { yes: 'Да', no: 'Нет', unknown: 'Не знаю' };
const modelMap = {
  help: 'Помогите подобрать',
  'catalog-1': 'Модель для 3–5 человек (из каталога)',
  'catalog-2': 'Модель для 6–8 человек (из каталога)',
  'catalog-3': 'Модель для 9–12 человек (из каталога)',
  other: 'Другая модель / уже есть вариант'
};

const payload = {
//  name: nameVal,
//  phone: phoneVal,
  people: (document.getElementById('people')?.value || '').trim(),
  groundwater: groundwaterMap[form.querySelector('input[name="groundwater"]:checked')?.value] || '',
  model: modelMap[document.getElementById('model')?.value] || document.getElementById('model')?.value || '',
  page: window.location.href,
  submittedAt: new Date().toISOString()
};

fetch(GOOGLE_SCRIPT_URL, {
  method: 'POST',
  mode: 'no-cors', // важно для Google Apps Script с обычной статической страницы
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify(payload)
}).catch((err) => {
  console.error('Ошибка отправки в Google Sheets:', err);
});
      form.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    // Clear error on name input
    const nameInput = document.getElementById('name');
    if (nameInput) {
      nameInput.addEventListener('input', () => nameInput.classList.remove('has-error'));
    }
  }

  // Privacy modal
  const privacyModal = document.getElementById('privacy-modal');
  const privacyBackdrop = document.getElementById('privacy-backdrop');
  const privacyClose = document.getElementById('privacy-close');
  const privacyTriggers = [
    document.getElementById('privacy-link'),
    document.getElementById('privacy-link-footer')
  ].filter(Boolean);

  const openPrivacy = (e) => {
    if (e) e.preventDefault();
    if (!privacyModal) return;
    privacyModal.classList.add('is-open');
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (privacyClose) privacyClose.focus();
  };

  const closePrivacy = () => {
    if (!privacyModal) return;
    privacyModal.classList.remove('is-open');
    privacyModal.setAttribute('aria-hidden', 'true');
    // restore scroll only if nav is not open
    if (!mainNav || !mainNav.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  };

  privacyTriggers.forEach((el) => el.addEventListener('click', openPrivacy));
  if (privacyBackdrop) privacyBackdrop.addEventListener('click', closePrivacy);
  if (privacyClose) privacyClose.addEventListener('click', closePrivacy);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal && privacyModal.classList.contains('is-open')) {
      closePrivacy();
    }
  });
})();
