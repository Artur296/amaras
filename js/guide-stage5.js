/* ==========================================================================
   Stage 5: Armenia Guide <-> Tours Bidirectional Linking & Tourist Memo Banner
   Zero-dependency enhancement for:
     - armenia-attractions.html
     - armenia-cafes.html
     - armenia-dishes.html
     - armenia-festivals.html
     - armenia-traditions.html
     - tour.html
   Supports RU / ENG / HY dynamically.
   ========================================================================== */
(function (global) {
  'use strict';

  var COPY = {
    RU: {
      ctaTour: 'Смотреть тур →',
      ctaGastro: 'Попробовать в гастротуре →',
      ctaCafe: 'Гастротуры и дегустации →',
      ctaFest: 'Подобрать тур →',
      ctaTrad: 'Увидеть в туре →',
      memoTitle: 'Планируете поездку в Армению?',
      memoSub: 'Визы, валюта, погода по сезонам, связь и что взять с собой — в нашей памятке туриста.',
      memoBtn: 'Открыть памятку туриста',
      relatedTitle: 'Полезное к этому туру',
      chipAttractions: 'Достопримечательности',
      chipDishes: 'Армянская кухня',
      chipCafes: 'Кофейни и рестораны',
      chipTraditions: 'Традиции',
      chipMemo: 'Памятка туриста',
      chipHotels: 'Отели в Армении',
      chipTransfers: 'Трансферы',
      chipFaq: 'Вопросы и ответы'
    },
    ENG: {
      ctaTour: 'View Tour →',
      ctaGastro: 'Taste on a Gastro Tour →',
      ctaCafe: 'Gastro Tours & Tastings →',
      ctaFest: 'Find a Tour →',
      ctaTrad: 'Experience on a Tour →',
      memoTitle: 'Planning a trip to Armenia?',
      memoSub: 'Visas, currency, seasonal weather, SIM cards, and packing checklist in our tourist memo.',
      memoBtn: 'Open Tourist Memo',
      relatedTitle: 'Helpful for this tour',
      chipAttractions: 'Attractions',
      chipDishes: 'Armenian Cuisine',
      chipCafes: 'Cafes & Restaurants',
      chipTraditions: 'Traditions',
      chipMemo: 'Tourist Memo',
      chipHotels: 'Hotels in Armenia',
      chipTransfers: 'Transfers',
      chipFaq: 'FAQ'
    },
    HY: {
      ctaTour: 'Դիտել տուրը →',
      ctaGastro: 'Փորձել գաստրոտուրում →',
      ctaCafe: 'Գաստրոտուրեր և համտես →',
      ctaFest: 'Ընտրել տուր →',
      ctaTrad: 'Տեսնել տուրի ընթացքում →',
      memoTitle: 'Պլանավորո՞ւմ եք ուղևորություն Հայաստան',
      memoSub: 'Վիզաներ, արժույթ, եղանակն ըստ սեզոնների, կապ և անհրաժեշտ իրերի ցանկ՝ մեր հուշաթերթում։',
      memoBtn: 'Բացել հուշաթերթը',
      relatedTitle: 'Օգտակար այս տուրի համար',
      chipAttractions: 'Տեսարժան վայրեր',
      chipDishes: 'Հայկական խոհանոց',
      chipCafes: 'Սրճարաններ և ռեստորաններ',
      chipTraditions: 'Ավանդույթներ',
      chipMemo: 'Զբոսաշրջիկի հուշաթերթ',
      chipHotels: 'Հյուրանոցներ Հայաստանում',
      chipTransfers: 'Տրանսֆերներ',
      chipFaq: 'Հաճախ տրվող հարցեր'
    },
    FR: {
      ctaTour: 'Voir le circuit →',
      ctaGastro: 'Déguster en tour gastro →',
      ctaCafe: 'Tours gastro & dégustations →',
      ctaFest: 'Choisir un circuit →',
      ctaTrad: 'Découvrir en excursion →',
      memoTitle: 'Vous préparez un voyage en Arménie ?',
      memoSub: 'Visas, change, météo par saison, cartes SIM et conseils pratiques dans notre mémo voyageur.',
      memoBtn: 'Ouvrir le mémo voyageur',
      relatedTitle: 'Utile pour ce circuit',
      chipAttractions: 'Incontournables',
      chipDishes: 'Cuisine arménienne',
      chipCafes: 'Cafés & restaurants',
      chipTraditions: 'Traditions',
      chipMemo: 'Mémo voyageur',
      chipHotels: 'Hôtels en Arménie',
      chipTransfers: 'Transferts',
      chipFaq: 'FAQ'
    },
    DE: {
      ctaTour: 'Tour ansehen →',
      ctaGastro: 'Auf Genusstour probieren →',
      ctaCafe: 'Genuss- & Weintouren →',
      ctaFest: 'Tour finden →',
      ctaTrad: 'Auf Tour erleben →',
      memoTitle: 'Planen Sie eine Reise nach Armenien?',
      memoSub: 'Visum, Währung, Wetter nach Jahreszeit, SIM-Karten und Packliste in unseren Reise-Tipps.',
      memoBtn: 'Reise-Tipps öffnen',
      relatedTitle: 'Hilfreich für diese Tour',
      chipAttractions: 'Sehenswürdigkeiten',
      chipDishes: 'Armenische Küche',
      chipCafes: 'Cafés & Restaurants',
      chipTraditions: 'Traditionen',
      chipMemo: 'Reise-Tipps',
      chipHotels: 'Hotels in Armenien',
      chipTransfers: 'Transfers',
      chipFaq: 'FAQ'
    },
    IT: {
      ctaTour: 'Vedi il tour →',
      ctaGastro: 'Assaggia in tour gastro →',
      ctaCafe: 'Tour gastro e degustazioni →',
      ctaFest: 'Trova un tour →',
      ctaTrad: 'Scopri in escursione →',
      memoTitle: 'Stai organizzando un viaggio in Armenia?',
      memoSub: 'Visti, valuta, meteo per stagione, SIM e consigli utili nella nostra guida pratica.',
      memoBtn: 'Apri la guida pratica',
      relatedTitle: 'Utile per questo tour',
      chipAttractions: 'Attrazioni',
      chipDishes: 'Cucina armena',
      chipCafes: 'Caffè e ristoranti',
      chipTraditions: 'Tradizioni',
      chipMemo: 'Guida pratica',
      chipHotels: 'Hotel in Armenia',
      chipTransfers: 'Transfer',
      chipFaq: 'FAQ'
    },
    ES: {
      ctaTour: 'Ver tour →',
      ctaGastro: 'Probar en tour gastro →',
      ctaCafe: 'Tours gastro y catas →',
      ctaFest: 'Buscar un tour →',
      ctaTrad: 'Vivir en una excursión →',
      memoTitle: '¿Planeas un viaje a Armenia?',
      memoSub: 'Visados, divisa, clima por temporada, tarjetas SIM y consejos en nuestra guía del viajero.',
      memoBtn: 'Abrir guía del viajero',
      relatedTitle: 'Útil para este tour',
      chipAttractions: 'Lugares de interés',
      chipDishes: 'Cocina armenia',
      chipCafes: 'Cafés y restaurantes',
      chipTraditions: 'Tradiciones',
      chipMemo: 'Guía del viajero',
      chipHotels: 'Hoteles en Armenia',
      chipTransfers: 'Traslados',
      chipFaq: 'FAQ'
    }
  };

  // Direct tour mapping for the 6 cards on armenia-attractions.html
  var ATTRACTION_LINKS = [
    'tour.html?id=tour-m2',          // 1. Khor Virap
    'tour.html?id=tour-m1',          // 2. Garni Temple
    'tour.html?id=tour-m1',          // 3. Geghard Monastery
    'tour.html?id=tour-m3',          // 4. Lake Sevan & Sevanavank
    'tours-group-standard.html',     // 5. Wings of Tatev & Tatev
    'tour.html?id=tour-m1'           // 6. Symphony of Stones
  ];

  function getLang() {
    var raw = '';
    try {
      raw = (global.currentLang || localStorage.getItem('amaras_preferred_lang') || 'RU').toUpperCase();
    } catch (e) {
      raw = (global.currentLang || 'RU').toUpperCase();
    }
    return COPY[raw] ? raw : 'RU';
  }

  function getPageName() {
    var path = (global.location && global.location.pathname) ? global.location.pathname : '';
    var parts = path.split('/');
    return (parts[parts.length - 1] || '').toLowerCase();
  }

  function getCardLinkAndLabel(page, idx, card, t) {
    if (page === 'armenia-attractions.html') {
      return {
        href: ATTRACTION_LINKS[idx] || 'tours-group.html',
        label: t.ctaTour
      };
    }
    if (page === 'armenia-dishes.html') {
      return {
        href: 'tours-gastro.html',
        label: t.ctaGastro
      };
    }
    if (page === 'armenia-cafes.html') {
      return {
        href: 'tours-gastro.html',
        label: t.ctaCafe
      };
    }
    if (page === 'armenia-festivals.html') {
      var titleEl = card.querySelector('.amaras-cat-card-title');
      var key = titleEl ? (titleEl.getAttribute('data-i18n') || '') : '';
      var isFoodFest = /fest_c(1|2|3|6)_/.test(key);
      return {
        href: isFoodFest ? 'tours-gastro.html' : 'tours-group.html',
        label: t.ctaFest
      };
    }
    if (page === 'armenia-traditions.html') {
      return {
        href: idx % 2 === 0 ? 'tours-group.html' : 'tours-individual.html',
        label: t.ctaTrad
      };
    }
    return null;
  }

  function enhanceGuideCards(page) {
    var t = COPY[getLang()];
    var cards = document.querySelectorAll('.amaras-cat-tours-grid .amaras-cat-tour-card');
    cards.forEach(function (card, idx) {
      var body = card.querySelector('.amaras-cat-card-body');
      if (!body) return;
      var info = getCardLinkAndLabel(page, idx, card, t);
      if (!info) return;

      var cta = body.querySelector('.amaras-guide-cta');
      if (!cta) {
        cta = document.createElement('a');
        cta.className = 'amaras-guide-cta';
        body.appendChild(cta);
      }
      cta.setAttribute('href', info.href);
      cta.textContent = info.label;
    });
  }

  function renderMemoBanner() {
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    if (!container) return;
    var t = COPY[getLang()];

    var banner = container.querySelector('.amaras-guide-memo-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'amaras-guide-memo-banner';
      banner.innerHTML =
        '<div>' +
          '<strong class="amaras-guide-memo-title"></strong>' +
          '<span class="amaras-guide-memo-sub"></span>' +
        '</div>' +
        '<a class="amaras-guide-memo-btn" href="armenia-memo.html"></a>';
      container.appendChild(banner);
    }

    var titleEl = banner.querySelector('.amaras-guide-memo-title');
    var subEl = banner.querySelector('.amaras-guide-memo-sub');
    var btnEl = banner.querySelector('.amaras-guide-memo-btn');
    if (titleEl) titleEl.textContent = t.memoTitle;
    if (subEl) subEl.textContent = t.memoSub;
    if (btnEl) btnEl.textContent = t.memoBtn;
  }

  function renderTourRelatedLinks() {
    var leftCol = document.querySelector('.amaras-tour-detail-left');
    if (!leftCol) return;
    var t = COPY[getLang()];

    var sec = document.getElementById('tourRelatedGuideSection');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'tourRelatedGuideSection';
      sec.className = 'amaras-tour-section';
      sec.innerHTML =
        '<h2 class="amaras-tour-section-title" id="tourRelatedGuideTitle"></h2>' +
        '<div class="amaras-tour-related-chips" id="tourRelatedGuideChips"></div>';
      leftCol.appendChild(sec);
    }

    var titleEl = document.getElementById('tourRelatedGuideTitle');
    var chipsEl = document.getElementById('tourRelatedGuideChips');
    if (titleEl) titleEl.textContent = t.relatedTitle;
    if (!chipsEl) return;

    var chips = [
      { href: 'armenia-attractions.html', text: t.chipAttractions },
      { href: 'armenia-dishes.html', text: t.chipDishes },
      { href: 'armenia-cafes.html', text: t.chipCafes },
      { href: 'armenia-traditions.html', text: t.chipTraditions },
      { href: 'armenia-memo.html', text: t.chipMemo },
      { href: 'armenia-hotels.html', text: t.chipHotels },
      { href: 'transfers.html', text: t.chipTransfers },
      { href: 'faq.html', text: t.chipFaq }
    ];

    chipsEl.innerHTML = chips.map(function (c) {
      return '<a href="' + c.href + '">' + c.text + '</a>';
    }).join('');
  }

  function runEnhancements() {
    var page = getPageName();
    if (page === 'tour.html' || document.querySelector('.amaras-tour-detail-left')) {
      renderTourRelatedLinks();
      return;
    }
    if (
      page === 'armenia-attractions.html' ||
      page === 'armenia-cafes.html' ||
      page === 'armenia-dishes.html' ||
      page === 'armenia-festivals.html' ||
      page === 'armenia-traditions.html'
    ) {
      enhanceGuideCards(page);
      renderMemoBanner();
    }
  }

  function observeDynamicDishes() {
    var grid = document.getElementById('amarasDishesGrid');
    if (!grid || typeof MutationObserver === 'undefined') return;
    var scheduled = false;
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      setTimeout(function () {
        scheduled = false;
        enhanceGuideCards('armenia-dishes.html');
      }, 30);
    });
    observer.observe(grid, { childList: true });
  }

  function hookLanguageChanges() {
    if (typeof global.setLanguage === 'function' && !global.setLanguage.__stage5Wrapped) {
      var origSetLang = global.setLanguage;
      var wrapped = function () {
        var res = origSetLang.apply(this, arguments);
        setTimeout(runEnhancements, 40);
        return res;
      };
      wrapped.__stage5Wrapped = true;
      global.setLanguage = wrapped;
    }
    global.addEventListener('amarasLangChanged', function () {
      runEnhancements();
    });
  }

  function init() {
    if (typeof document === 'undefined') return;
    runEnhancements();
    observeDynamicDishes();
    hookLanguageChanges();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  global.AmarasGuideStage5 = {
    COPY: COPY,
    ATTRACTION_LINKS: ATTRACTION_LINKS,
    refresh: runEnhancements
  };
})(typeof window !== 'undefined' ? window : globalThis);
