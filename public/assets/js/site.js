/* The Social Shepherd — site behaviour. Vanilla, no dependencies. */
(function () {
  'use strict';

  /* --- Sticky header shadow ------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Mobile navigation ----------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }
    });
  }

  /* --- Reveal on scroll ------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* --- Attribution capture ---------------------------------------------
     First-touch source is stashed locally and written into every form so
     the sales team knows which channel produced the booking. Purely
     first-party; nothing leaves the visitor's browser until they submit.  */
  var ATTR_KEY = 'tss_attr';
  function readAttr() {
    try { return JSON.parse(localStorage.getItem(ATTR_KEY) || 'null'); }
    catch (e) { return null; }
  }
  function captureAttr() {
    var existing = readAttr();
    if (existing) return existing;
    var params = new URLSearchParams(location.search);
    var data = {
      source: params.get('utm_source') || (document.referrer ? 'referral' : 'direct'),
      medium: params.get('utm_medium') || '',
      campaign: params.get('utm_campaign') || '',
      term: params.get('utm_term') || '',
      referrer: document.referrer.slice(0, 200),
      landing: location.pathname
    };
    try { localStorage.setItem(ATTR_KEY, JSON.stringify(data)); } catch (e) {}
    return data;
  }
  var attribution = captureAttr();
  document.querySelectorAll('form[data-attribution]').forEach(function (form) {
    Object.keys(attribution).forEach(function (key) {
      if (form.querySelector('[name="attr_' + key + '"]')) return;
      var input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'attr_' + key;
      input.value = attribution[key] || '';
      form.appendChild(input);
    });
  });

  /* --- Current year ----------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
