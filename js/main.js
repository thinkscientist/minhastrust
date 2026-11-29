(function () {
  'use strict';

  var config = window.SITE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Footer details ---------- */
  $('#year').textContent = new Date().getFullYear();
  if (config.charityNumber) {
    $('#charity-line').textContent = 'Registered charity in the UK, no. ' + config.charityNumber;
    $('#charity-hero').textContent = 'UK registered charity · No. ' + config.charityNumber;
  }

  /* ---------- Illustrations ---------- */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.MinhasScene) {
    window.MinhasScene.hero($('#arch'));
    $$('[data-mini]').forEach(function (el) { window.MinhasScene.mini(el, el.getAttribute('data-mini')); });
  }

  /* ---------- Night turns to dawn as the page scrolls ---------- */
  var setDawn = function () {
    var p = calm ? 0 : Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.62)));
    document.documentElement.style.setProperty('--p', p.toFixed(4));
  };
  setDawn();
  window.addEventListener('scroll', setDawn, { passive: true });
  window.addEventListener('resize', setDawn);

  /* ---------- Header: shadow on scroll ---------- */
  var header = $('.site-header');
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  var setMenu = function (open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', function () { setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !calm) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = $$(':scope > .reveal', el.parentElement);
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 5) * 70 + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Active nav link ---------- */
  var links = $$('.site-nav ul a');
  var sections = links.map(function (a) { return $(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  /* ---------- Enquiry form ---------- */
  var form = $('#enquiry-form');
  var status = $('#form-status');
  var donationFields = $('#donation-fields');
  var message = $('#f-message');
  var submitBtn = $('button[type="submit"]', form);
  var submitLabel = $('.btn-label', submitBtn);

  var isDonation = function () {
    return $('input[name="Enquiry type"]:checked', form).value === 'Donation';
  };

  var syncType = function () {
    var donating = isDonation();
    donationFields.hidden = !donating;
    $$('select, input', donationFields).forEach(function (el) { el.disabled = !donating; });
    $('#f-message-opt').hidden = !donating;
    message.required = !donating;
    message.placeholder = donating ? 'Anything else you would like us to know' : 'How can we help?';
  };
  $$('input[name="Enquiry type"]', form).forEach(function (r) { r.addEventListener('change', syncType); });
  syncType();

  var setError = function (input, show) {
    var err = $('#' + input.id + '-err');
    input.setAttribute('aria-invalid', String(show));
    if (show) input.setAttribute('aria-describedby', err.id);
    else input.removeAttribute('aria-describedby');
    err.hidden = !show;
  };

  var validate = function () {
    var firstBad = null;
    [$('#f-name'), $('#f-email'), message].forEach(function (input) {
      var bad = !input.checkValidity() || (input.required && !input.value.trim());
      setError(input, bad);
      if (bad && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  };

  $$('#f-name, #f-email, #f-message').forEach(function (input) {
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') setError(input, false);
    });
  });

  var showStatus = function (kind, html) {
    status.className = 'form-status is-' + kind;
    status.innerHTML = html;
    status.focus();
  };

  var phoneLink = '<a href="tel:+447734396253">07734 396253</a>';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';
    if (!validate()) return;

    if (!config.formAccessKey) {
      showStatus('error', '<strong>Our online form is not connected yet.</strong> Please call us on ' + phoneLink + ' and we will be glad to help.');
      return;
    }

    var data = new FormData(form);
    data.set('access_key', config.formAccessKey);
    data.set('subject', (isDonation() ? 'Donation enquiry' : 'General enquiry') + ' from ' + data.get('Name'));

    submitBtn.disabled = true;
    submitLabel.textContent = 'Sending…';

    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) { return res.json().then(function (json) { return { ok: res.ok, json: json }; }); })
      .then(function (result) {
        if (!result.ok || !result.json.success) throw new Error('send failed');
        form.reset();
        syncType();
        showStatus('success', '<strong>Thank you. Your message has been sent.</strong> One of our trustees will be in touch with you soon.');
      })
      .catch(function () {
        showStatus('error', '<strong>Sorry, your message could not be sent.</strong> Please try again, or call us on ' + phoneLink + '.');
      })
      .then(function () {
        submitBtn.disabled = false;
        submitLabel.textContent = 'Send to the trustees';
      });
  });
})();
