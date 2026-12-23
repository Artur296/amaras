/* ==========================================================================
   Amaras Tour — First-Visit Cookie Consent Banner (All 7 Languages)
   Stores preference in localStorage under 'amaras_cookie_consent'.
   Exposes window.openCookieSettings() for the footer link.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'amaras_cookie_consent';

  var COPY = {
    RU: {
      title: 'Мы используем файлы cookie',
      text: 'Файлы cookie помогают сохранять ваш язык, валюту, корзину и настройки звука, а также улучшать работу сайта.',
      policy: 'Политика конфиденциальности',
      accept: 'Принять все',
      essential: 'Только необходимые'
    },
    ENG: {
      title: 'We use cookies',
      text: 'Cookies help save your language, currency, cart, and audio preferences, and improve site performance.',
      policy: 'Privacy Policy',
      accept: 'Accept all',
      essential: 'Essential only'
    },
    HY: {
      title: 'Մենք օգտագործում ենք cookie ֆայլեր',
      text: 'Cookie-ները պահպանում են ձեր լեզուն, արժույթը, զամբյուղը և ձայնի կարգավորումները՝ բարելավելով կայքի աշխատանքը։',
      policy: 'Գաղտնիության քաղաքականություն',
      accept: 'Ընդունել բոլորը',
      essential: 'Միայն անհրաժեշտները'
    },
    FR: {
      title: 'Nous utilisons des cookies',
      text: 'Les cookies enregistrent votre langue, devise, panier et préférences audio pour améliorer votre expérience.',
      policy: 'Confidentialité',
      accept: 'Tout accepter',
      essential: 'Essentiels uniquement'
    },
    DE: {
      title: 'Wir verwenden Cookies',
      text: 'Cookies speichern Sprache, Währung, Warenkorb und Audioeinstellungen, um die Website optimal zu betreiben.',
      policy: 'Datenschutz',
      accept: 'Alle akzeptieren',
      essential: 'Nur notwendige'
    },
    IT: {
      title: 'Utilizziamo i cookie',
      text: 'I cookie salvano lingua, valuta, carrello e preferenze audio per migliorare l’esperienza sul sito.',
      policy: 'Privacy',
      accept: 'Accetta tutti',
      essential: 'Solo essenziali'
    },
    ES: {
      title: 'Usamos cookies',
      text: 'Las cookies guardan tu idioma, moneda, carrito y preferencias de audio para mejorar el sitio.',
      policy: 'Privacidad',
      accept: 'Aceptar todas',
      essential: 'Solo esenciales'
    }
  };

  function getLang() {
    var raw = 'RU';
    try {
      raw = (global.currentLang || localStorage.getItem('amaras_preferred_lang') || 'RU').toUpperCase();
    } catch (e) {
      raw = (global.currentLang || 'RU').toUpperCase();
    }
    return COPY[raw] ? raw : 'ENG';
  }

  function getConsent() {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { }
    hideBanner();
  }

  function hideBanner() {
    var el = document.getElementById('amarasCookieBanner');
    if (el) {
      el.classList.remove('is-visible');
      setTimeout(function () {
        if (el && !el.classList.contains('is-visible')) {
          el.style.display = 'none';
        }
      }, 250);
    }
  }

  function renderBannerText(el) {
    var t = COPY[getLang()];
    var titleEl = el.querySelector('.amaras-cookie-title');
    var textEl = el.querySelector('.amaras-cookie-text');
    var linkEl = el.querySelector('.amaras-cookie-policy');
    var acceptBtn = el.querySelector('.amaras-cookie-accept');
    var essentialBtn = el.querySelector('.amaras-cookie-essential');
    if (titleEl) titleEl.textContent = t.title;
    if (textEl) textEl.textContent = t.text;
    if (linkEl) linkEl.textContent = t.policy;
    if (acceptBtn) acceptBtn.textContent = t.accept;
    if (essentialBtn) essentialBtn.textContent = t.essential;
  }

  function ensureBanner() {
    var el = document.getElementById('amarasCookieBanner');
    if (el) {
      renderBannerText(el);
      return el;
    }
    el = document.createElement('div');
    el.id = 'amarasCookieBanner';
    el.className = 'amaras-cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Уведомление о cookie');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML =
      '<div class="amaras-cookie-body">' +
        '<div class="amaras-cookie-head">' +
          '<span class="amaras-cookie-icon" aria-hidden="true">🍪</span>' +
          '<strong class="amaras-cookie-title"></strong>' +
        '</div>' +
        '<p class="amaras-cookie-text"></p>' +
        '<a class="amaras-cookie-policy" href="privacy.html"></a>' +
      '</div>' +
      '<div class="amaras-cookie-actions">' +
        '<button type="button" class="amaras-cookie-btn amaras-cookie-essential"></button>' +
        '<button type="button" class="amaras-cookie-btn amaras-cookie-accept"></button>' +
      '</div>';

    document.body.appendChild(el);
    renderBannerText(el);

    el.querySelector('.amaras-cookie-accept').addEventListener('click', function () {
      setConsent('accepted_all');
    });
    el.querySelector('.amaras-cookie-essential').addEventListener('click', function () {
      setConsent('essential_only');
    });

    return el;
  }

  function showBanner() {
    var el = ensureBanner();
    el.style.display = 'flex';
    requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });
  }

  function init() {
    if (typeof document === 'undefined' || !document.body) return;
    if (!getConsent()) {
      setTimeout(showBanner, 900);
    }
    global.addEventListener('amarasLangChanged', function () {
      var el = document.getElementById('amarasCookieBanner');
      if (el) renderBannerText(el);
    });
  }

  global.openCookieSettings = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    showBanner();
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  global.AmarasCookieConsent = {
    COPY: COPY,
    open: showBanner,
    getConsent: getConsent
  };
})(typeof window !== 'undefined' ? window : globalThis);
