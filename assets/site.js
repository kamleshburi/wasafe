/*
 * WASafe website — the only script: language toggle (English / हिन्दी) and
 * links from assets/config.js. No trackers, no cookies, no third parties.
 * The choice of language is remembered in this browser only (localStorage).
 */
(function site() {
  'use strict';
  var KEY = 'wapro-site-lang';
  var html = document.documentElement;
  var cfg = window.WAPRO_SITE || {};

  function saved() {
    try {
      return window.localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }
  function remember(lang) {
    try {
      window.localStorage.setItem(KEY, lang);
    } catch (e) {
      /* private mode: the choice lasts for this page only */
    }
  }
  function setLang(lang) {
    html.setAttribute('data-lang', lang);
    html.setAttribute('lang', lang === 'hi' ? 'hi' : 'en');
    var btn = document.getElementById('lang');
    if (btn) {
      btn.textContent = lang === 'hi' ? 'English' : 'हिन्दी';
      btn.setAttribute('aria-label', lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें');
    }
  }
  var fromUrl = new URLSearchParams(window.location.search).get('lang');
  var start = fromUrl === 'hi' || fromUrl === 'en' ? fromUrl : saved() || ((navigator.language || '').toLowerCase().indexOf('hi') === 0 ? 'hi' : 'en');
  setLang(start);
  var toggle = document.getElementById('lang');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = html.getAttribute('data-lang') === 'hi' ? 'en' : 'hi';
      setLang(next);
      remember(next);
    });
  }

  // Links that the creator fills in later (assets/config.js): placeholders stay visibly "coming soon".
  var filled = function (v) {
    return typeof v === 'string' && /^(https:\/\/|mailto:)/.test(v);
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-link]'), function (a) {
    var v = cfg[a.getAttribute('data-link')];
    if (filled(v)) {
      a.setAttribute('href', v);
      a.removeAttribute('aria-disabled');
    } else {
      a.setAttribute('aria-disabled', 'true');
      a.removeAttribute('href');
      var soon = a.querySelector('.soon');
      if (soon) soon.hidden = false;
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-text]'), function (el) {
    var v = cfg[el.getAttribute('data-text')];
    if (typeof v === 'string' && v && !/^\[.*\]$/.test(v)) el.textContent = v;
  });
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
