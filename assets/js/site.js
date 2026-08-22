/* The Social Shepherd — progressive enhancement only.
   Every page works with JS disabled; this file adds the polish. */
(function () {
  'use strict';

  /* ── Mobile drawer ─────────────────────────────────────────────────────── */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');

  if (burger && drawer) {
    var setDrawer = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      var nav = document.getElementById('siteNav');
      if (nav) nav.classList.toggle('is-open', open);
    };
    burger.addEventListener('click', function () {
      setDrawer(burger.getAttribute('aria-expanded') !== 'true');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); burger.focus(); }
    });
  }

  /* ── FAQ accordion ─────────────────────────────────────────────────────
     Kept as buttons + aria-expanded rather than <details> so the answer text
     stays in the DOM for crawlers and matches the FAQPage schema on the page. */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.style.maxHeight = open ? '' : panel.scrollHeight + 'px';
    });
  });

  /* ── Scroll reveal ─────────────────────────────────────────────────────── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── Form validation + submit ──────────────────────────────────────────
     Netlify Forms handles delivery (data-netlify="true" on the <form>).
     This only stops obviously-broken submissions and preserves the user's
     answers, which measurably lifts completion on multi-field agency forms. */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    var fields = form.querySelectorAll('[required]');

    var validate = function (el) {
      var wrap = el.closest('.field');
      var ok = el.checkValidity() && String(el.value).trim() !== '';
      if (wrap) wrap.classList.toggle('is-invalid', !ok);
      return ok;
    };

    fields.forEach(function (el) {
      el.addEventListener('blur', function () { validate(el); });
      el.addEventListener('input', function () {
        var wrap = el.closest('.field');
        if (wrap && wrap.classList.contains('is-invalid')) validate(el);
      });
    });

    form.addEventListener('submit', function (e) {
      var firstBad = null;
      fields.forEach(function (el) { if (!validate(el) && !firstBad) firstBad = el; });
      if (firstBad) {
        e.preventDefault();
        firstBad.focus();
        firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = btn.dataset.sending || 'Sending…'; }
    });
  });

  /* ── Multi-step form (used on /book/) ──────────────────────────────────
     Splitting the booking form into three short steps lifts completion versus
     one intimidating column of eleven fields. Step 1 asks only for cheap,
     non-threatening information; contact details come last, once the visitor
     has already invested effort. */
  document.querySelectorAll('[data-steps]').forEach(function (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll('[data-step]'));
    var bar = form.querySelector('[data-progress]');
    var label = form.querySelector('[data-progress-label]');
    var index = 0;

    var show = function (i) {
      index = Math.max(0, Math.min(i, steps.length - 1));
      steps.forEach(function (s, n) { s.hidden = n !== index; });
      if (bar) bar.style.width = ((index + 1) / steps.length * 100) + '%';
      if (label) label.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
      var focusable = steps[index].querySelector('input,select,textarea');
      if (focusable && index > 0) focusable.focus();
    };

    var stepValid = function () {
      var ok = true;
      steps[index].querySelectorAll('[required]').forEach(function (el) {
        var wrap = el.closest('.field');
        var good = el.checkValidity() && String(el.value).trim() !== '';
        if (wrap) wrap.classList.toggle('is-invalid', !good);
        if (!good) ok = false;
      });
      return ok;
    };

    form.querySelectorAll('[data-next]').forEach(function (btn) {
      btn.addEventListener('click', function () { if (stepValid()) show(index + 1); });
    });
    form.querySelectorAll('[data-prev]').forEach(function (btn) {
      btn.addEventListener('click', function () { show(index - 1); });
    });

    show(0);
  });

  /* ── Lightweight click tracking hook ───────────────────────────────────
     Every CTA carries data-track. Wire this to GA4 / GTM / Plausible in one
     place instead of hunting for buttons later. */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    var name = el.getAttribute('data-track');
    if (window.dataLayer) window.dataLayer.push({ event: 'cta_click', cta: name });
    if (typeof window.plausible === 'function') window.plausible('CTA: ' + name);
  });

  /* ── Header shadow on scroll ───────────────────────────────────────────── */
  var nav = document.getElementById('siteNav');
  if (nav) {
    var onScroll = function () {
      nav.style.boxShadow = window.scrollY > 8 ? '0 6px 24px rgba(21,26,22,.07)' : '';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
