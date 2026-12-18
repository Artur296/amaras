/* ==========================================================================
   Stage 5+: Armenia Guide Parity Module
   - Bidirectional Guide <-> Tours linking + Tourist Memo banner
   - Live search + auto tag-chip filters on all 5 catalog guide pages
   - Interactive Leaflet OSM map (+ Esri fallback) on armenia-attractions.html
   - Quick View modal on card click across all 5 catalog guide pages
   - Share Bar (Copy / WhatsApp / Telegram) on all 6 Armenia Guide pages
   - Supports all 7 UI languages (RU, ENG, HY, FR, DE, IT, ES)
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

  var ATTRACTION_LINKS = [
    'tour.html?id=tour-m2',
    'tour.html?id=tour-m1',
    'tour.html?id=tour-m1',
    'tour.html?id=tour-m3',
    'tours-group-standard.html',
    'tour.html?id=tour-m1'
  ];

  var ATTRACTION_COORDS = [
    { lat: 39.8784, lng: 44.5761, dist: '45 km' },  // Khor Virap
    { lat: 40.1124, lng: 44.7303, dist: '28 km' },  // Garni
    { lat: 40.1404, lng: 44.8185, dist: '38 km' },  // Geghard
    { lat: 40.5637, lng: 45.0108, dist: '65 km' },  // Sevan
    { lat: 39.3794, lng: 46.2500, dist: '255 km' }, // Tatev
    { lat: 40.1149, lng: 44.7336, dist: '30 km' }   // Symphony of Stones
  ];

  var guideState = {
    query: '',
    activeTag: 'all',
    mapOpen: false
  };

  var guideMap = null;
  var guideMarkers = [];
  var leafletLoading = false;

  function getLang() {
    var raw = '';
    try {
      raw = (global.currentLang || localStorage.getItem('amaras_preferred_lang') || 'RU').toUpperCase();
    } catch (e) {
      raw = (global.currentLang || 'RU').toUpperCase();
    }
    return COPY[raw] ? raw : 'RU';
  }

  function i18n(key, fallback) {
    var lang = getLang();
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    return dict[key] || fallback || key;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getPageName() {
    var path = (global.location && global.location.pathname) ? global.location.pathname : '';
    var parts = path.split('/');
    return (parts[parts.length - 1] || '').toLowerCase();
  }

  function getCardLinkAndLabel(page, idx, card, t) {
    if (page === 'armenia-attractions.html') {
      return { href: ATTRACTION_LINKS[idx] || 'tours-group.html', label: t.ctaTour };
    }
    if (page === 'armenia-dishes.html') {
      return null;
    }
    if (page === 'armenia-cafes.html') {
      return { href: 'tours-gastro.html', label: t.ctaCafe };
    }
    if (page === 'armenia-festivals.html') {
      var titleEl = card.querySelector('.amaras-cat-card-title');
      var key = titleEl ? (titleEl.getAttribute('data-i18n') || '') : '';
      var isFoodFest = /fest_c(1|2|3|6)_/.test(key);
      return { href: isFoodFest ? 'tours-gastro.html' : 'tours-group.html', label: t.ctaFest };
    }
    if (page === 'armenia-traditions.html') {
      return { href: idx % 2 === 0 ? 'tours-group.html' : 'tours-individual.html', label: t.ctaTrad };
    }
    return null;
  }

  function shareGuidePage(channel, btnEl) {
    var url = global.location ? global.location.href : '';
    var title = (typeof document !== 'undefined' && document.title) ? document.title : 'Amaras Tour';
    if (channel === 'whatsapp') {
      global.open('https://wa.me/?text=' + encodeURIComponent(title + ' — ' + url), '_blank', 'noopener');
      return;
    }
    if (channel === 'telegram') {
      global.open('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title), '_blank', 'noopener');
      return;
    }
    var copiedLabel = i18n('share_copied', 'Скопировано!');
    var origLabel = i18n('share_copy', 'Копировать ссылку');
    var done = function () {
      if (btnEl) {
        var sp = btnEl.querySelector('span');
        if (sp) sp.textContent = copiedLabel;
        btnEl.classList.add('is-copied');
        setTimeout(function () {
          if (sp) sp.textContent = origLabel;
          btnEl.classList.remove('is-copied');
        }, 2000);
      }
      if (global.AmarasToast && typeof global.AmarasToast.show === 'function') {
        global.AmarasToast.show(copiedLabel, 'success');
      }
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else if (typeof document !== 'undefined') {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { }
      document.body.removeChild(ta);
      done();
    }
  }

  function renderShareBarMarkup() {
    return (
      '<div class="amaras-share-bar" aria-label="Поделиться">' +
        '<span class="amaras-share-label" data-i18n="share_label">' + esc(i18n('share_label', 'Поделиться:')) + '</span>' +
        '<button type="button" class="amaras-share-btn" onclick="amarasGuideShare(\'copy\', this)">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>' +
          '<span data-i18n="share_copy">' + esc(i18n('share_copy', 'Копировать ссылку')) + '</span>' +
        '</button>' +
        '<button type="button" class="amaras-share-btn is-wa" onclick="amarasGuideShare(\'whatsapp\', this)">WhatsApp</button>' +
        '<button type="button" class="amaras-share-btn is-tg" onclick="amarasGuideShare(\'telegram\', this)">Telegram</button>' +
      '</div>'
    );
  }

  function enhanceGuideCards(page) {
    var t = COPY[getLang()];
    var cards = document.querySelectorAll('.amaras-cat-tours-grid .amaras-cat-tour-card');
    cards.forEach(function (card, idx) {
      card.setAttribute('data-guide-idx', String(idx));
      card.style.cursor = 'pointer';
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

  function applyGuideFilters() {
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.amaras-cat-tour-card');
    var q = (guideState.query || '').trim().toLowerCase();
    var tag = guideState.activeTag || 'all';
    var visible = 0;

    cards.forEach(function (card) {
      var badge = card.querySelector('.amaras-cat-card-badge');
      var badgeTxt = badge ? badge.textContent.trim() : '';
      var hay = card.textContent.toLowerCase();
      var matchTag = (tag === 'all' || badgeTxt === tag);
      var matchQuery = (!q || hay.indexOf(q) !== -1);
      var show = matchTag && matchQuery;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    var emptyEl = document.getElementById('guideEmptyState');
    if (emptyEl) {
      emptyEl.style.display = visible === 0 ? 'block' : 'none';
      emptyEl.textContent = i18n('guide_no_results', 'Ничего не найдено по вашему запросу.');
    }
  }

  function renderGuideToolbar(page) {
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!container || !grid) return;

    var bar = document.getElementById('guideFilterToolbar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'guideFilterToolbar';
      bar.className = 'amaras-guide-toolbar';
      bar.innerHTML =
        '<div class="amaras-guide-toolbar-top">' +
          '<div class="amaras-guide-search-box">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
            '<input type="search" id="guideSearchInput" class="amaras-guide-search-input" autocomplete="off" />' +
          '</div>' +
          '<div class="amaras-guide-toolbar-actions">' +
            (page === 'armenia-attractions.html'
              ? '<button type="button" id="guideMapToggleBtn" class="amaras-ldg-map-btn" onclick="amarasToggleGuideMap()">' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>' +
                  '<span data-i18n="ldg_map_show">' + esc(i18n('ldg_map_show', 'Показать на карте')) + '</span>' +
                '</button>'
              : '') +
            renderShareBarMarkup() +
          '</div>' +
        '</div>' +
        '<div class="amaras-guide-chips" id="guideTagChips"></div>';
      container.insertBefore(bar, grid);

      var searchEl = document.getElementById('guideSearchInput');
      if (searchEl) {
        searchEl.addEventListener('input', function () {
          guideState.query = searchEl.value;
          applyGuideFilters();
        });
      }

      if (page === 'armenia-attractions.html' && !document.getElementById('guideMapPanel')) {
        var mapPanel = document.createElement('div');
        mapPanel.id = 'guideMapPanel';
        mapPanel.className = 'amaras-ldg-map-panel';
        mapPanel.style.display = 'none';
        mapPanel.innerHTML = '<div id="guideLeafletMap" class="amaras-ldg-leaflet-canvas"></div>';
        container.insertBefore(mapPanel, grid);
      }

      if (!document.getElementById('guideEmptyState')) {
        var empty = document.createElement('div');
        empty.id = 'guideEmptyState';
        empty.className = 'amaras-guide-empty';
        empty.style.display = 'none';
        grid.insertAdjacentElement('afterend', empty);
      }

      // Bind card click -> Quick View
      grid.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return;
        var card = e.target.closest('.amaras-cat-tour-card');
        if (card) openGuideQuickView(card);
      });
    }

    var searchInp = document.getElementById('guideSearchInput');
    if (searchInp) searchInp.placeholder = i18n('guide_search_ph', 'Поиск по названию, месту или описанию...');

    // Build unique tag chips from current cards' badges (skip on armenia-dishes.html which has #amarasDishesCatPills)
    var chipsWrap = document.getElementById('guideTagChips');
    if (chipsWrap) {
      if (page === 'armenia-dishes.html') {
        chipsWrap.style.display = 'none';
        chipsWrap.innerHTML = '';
        guideState.activeTag = 'all';
      } else {
        var seen = {};
        var tags = [];
        grid.querySelectorAll('.amaras-cat-card-badge').forEach(function (b) {
          var txt = b.textContent.trim();
          if (txt && !seen[txt]) {
            seen[txt] = true;
            tags.push(txt);
          }
        });
        if (guideState.activeTag !== 'all' && !seen[guideState.activeTag]) {
          guideState.activeTag = 'all';
        }
        var allLbl = i18n('guide_all', 'Все');
        var html = '<button type="button" class="amaras-ldg-pill' + (guideState.activeTag === 'all' ? ' is-active' : '') + '" data-gtag="all">' + esc(allLbl) + '</button>';
        tags.forEach(function (tg) {
          html += '<button type="button" class="amaras-ldg-pill' + (guideState.activeTag === tg ? ' is-active' : '') + '" data-gtag="' + esc(tg) + '">' + esc(tg) + '</button>';
        });
        chipsWrap.innerHTML = html;
        chipsWrap.querySelectorAll('[data-gtag]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            guideState.activeTag = btn.getAttribute('data-gtag') || 'all';
            chipsWrap.querySelectorAll('[data-gtag]').forEach(function (x) {
              x.classList.toggle('is-active', x === btn);
            });
            applyGuideFilters();
          });
        });
      }
    }

    applyGuideFilters();
  }

  // ==================== ATTRACTIONS INTERACTIVE MAP ====================
  function ensureLeaflet(cb) {
    if (global.L) { cb(); return; }
    if (leafletLoading) { setTimeout(function () { ensureLeaflet(cb); }, 150); return; }
    leafletLoading = true;
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    var sc = document.createElement('script');
    sc.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    sc.onload = function () { leafletLoading = false; cb(); };
    sc.onerror = function () { leafletLoading = false; };
    document.head.appendChild(sc);
  }

  function toggleGuideMap() {
    var panel = document.getElementById('guideMapPanel');
    var btn = document.getElementById('guideMapToggleBtn');
    if (!panel) return;
    guideState.mapOpen = !guideState.mapOpen;
    panel.style.display = guideState.mapOpen ? 'block' : 'none';
    if (btn) {
      var sp = btn.querySelector('span');
      var key = guideState.mapOpen ? 'ldg_map_hide' : 'ldg_map_show';
      if (sp) {
        sp.setAttribute('data-i18n', key);
        sp.textContent = i18n(key, guideState.mapOpen ? 'Скрыть карту' : 'Показать на карте');
      }
      btn.classList.toggle('is-active', guideState.mapOpen);
    }
    if (guideState.mapOpen) {
      ensureLeaflet(initGuideMap);
    }
  }

  function initGuideMap() {
    var canvas = document.getElementById('guideLeafletMap');
    if (!canvas || !global.L) return;
    if (!guideMap) {
      guideMap = global.L.map(canvas, { scrollWheelZoom: false }).setView([40.08, 44.95], 8);
      var osm = global.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap'
      }).addTo(guideMap);
      var switched = false;
      osm.on('tileerror', function () {
        if (switched) return;
        switched = true;
        global.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18,
          attribution: '&copy; Esri'
        }).addTo(guideMap);
      });
    }
    guideMarkers.forEach(function (m) { guideMap.removeLayer(m); });
    guideMarkers = [];

    var cards = document.querySelectorAll('.amaras-cat-tours-grid .amaras-cat-tour-card');
    var bounds = [];
    var t = COPY[getLang()];

    cards.forEach(function (card, idx) {
      var coord = ATTRACTION_COORDS[idx];
      if (!coord) return;
      var titleEl = card.querySelector('.amaras-cat-card-title');
      var imgEl = card.querySelector('.amaras-cat-card-img');
      var title = titleEl ? titleEl.textContent.trim() : ('Attraction #' + (idx + 1));
      var img = imgEl ? imgEl.getAttribute('src') : '';
      var href = ATTRACTION_LINKS[idx] || 'tours-group.html';

      var icon = global.L.divIcon({
        className: 'amaras-ldg-map-pin',
        html: '<div class="amaras-ldg-map-bubble">' + esc(title.split('—')[0].split('(')[0].trim().slice(0, 18)) + '</div>',
        iconSize: [120, 30],
        iconAnchor: [60, 15]
      });
      var popup =
        '<div class="amaras-ldg-map-popup">' +
          (img ? '<img src="' + esc(img) + '" alt="' + esc(title) + '" />' : '') +
          '<strong>' + esc(title) + '</strong>' +
          '<div class="amaras-ldg-map-popup-price">' + esc(coord.dist) + '</div>' +
          '<a href="' + esc(href) + '" class="amaras-ldg-map-popup-btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none;">' + esc(t.ctaTour) + '</a>' +
        '</div>';
      var m = global.L.marker([coord.lat, coord.lng], { icon: icon }).addTo(guideMap).bindPopup(popup);
      guideMarkers.push(m);
      bounds.push([coord.lat, coord.lng]);
    });

    if (bounds.length > 1) {
      guideMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 });
    }
    setTimeout(function () { if (guideMap) guideMap.invalidateSize(); }, 180);
  }

  // ==================== QUICK VIEW MODAL ====================
  function openGuideQuickView(card) {
    var modal = document.getElementById('guideQuickViewModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'guideQuickViewModal';
      modal.className = 'amaras-ldg-qv-overlay';
      modal.style.display = 'none';
      modal.innerHTML =
        '<div class="amaras-ldg-qv-dialog" role="dialog" aria-modal="true">' +
          '<button type="button" class="amaras-ldg-qv-close" onclick="amarasCloseGuideQuickView()" aria-label="Закрыть">✕</button>' +
          '<div class="amaras-ldg-qv-media">' +
            '<img id="guideQvImg" src="" alt="" />' +
            '<span id="guideQvTag" class="amaras-ldg-qv-rating"></span>' +
          '</div>' +
          '<div class="amaras-ldg-qv-body">' +
            '<h3 id="guideQvTitle" class="amaras-ldg-qv-title"></h3>' +
            '<div id="guideQvLoc" class="amaras-ldg-qv-loc"></div>' +
            '<p id="guideQvDesc" class="amaras-ldg-qv-desc"></p>' +
            '<div id="guideQvFeat" class="amaras-ldg-qv-am-list"></div>' +
            '<div style="margin-top:16px;">' +
              '<a id="guideQvCta" href="tours-group.html" class="amaras-ldg-transfer-cta-btn" style="width:100%;"></a>' +
            '</div>' +
          '</div>' +
        '</div>';
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeGuideQuickView();
      });
      document.body.appendChild(modal);
    }

    var img = card.querySelector('.amaras-cat-card-img');
    var tag = card.querySelector('.amaras-cat-card-badge');
    var title = card.querySelector('.amaras-cat-card-title');
    var desc = card.querySelector('.amaras-cat-card-desc');
    var loc = card.querySelector('.amaras-cat-card-route span');
    var feat = card.querySelector('.amaras-cat-card-features span');
    var cta = card.querySelector('.amaras-guide-cta');

    document.getElementById('guideQvImg').src = img ? img.getAttribute('src') : '';
    document.getElementById('guideQvImg').alt = title ? title.textContent.trim() : '';
    document.getElementById('guideQvTag').textContent = tag ? tag.textContent.trim() : '';
    document.getElementById('guideQvTitle').textContent = title ? title.textContent.trim() : '';
    document.getElementById('guideQvLoc').textContent = loc ? loc.textContent.trim() : '';
    document.getElementById('guideQvDesc').textContent = desc ? desc.textContent.trim() : '';
    document.getElementById('guideQvFeat').innerHTML = feat
      ? '<span class="amaras-ldg-qv-am-chip">✓ ' + esc(feat.textContent.trim()) + '</span>'
      : '';
    var qvCta = document.getElementById('guideQvCta');
    if (qvCta && cta) {
      qvCta.href = cta.getAttribute('href') || 'tours-group.html';
      qvCta.textContent = cta.textContent.trim();
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeGuideQuickView() {
    var modal = document.getElementById('guideQuickViewModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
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

  function renderMemoShareBar() {
    var header = document.querySelector('.amaras-cat-content-section .amaras-cat-grid-header');
    if (!header || header.querySelector('.amaras-share-bar')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = renderShareBarMarkup();
    if (wrap.firstChild) header.appendChild(wrap.firstChild);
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
    if (page === 'armenia-memo.html') {
      renderMemoShareBar();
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
      renderGuideToolbar(page);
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
        renderGuideToolbar('armenia-dishes.html');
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
      setTimeout(runEnhancements, 30);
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

  global.amarasGuideShare = shareGuidePage;
  global.amarasToggleGuideMap = toggleGuideMap;
  global.amarasCloseGuideQuickView = closeGuideQuickView;

  global.AmarasGuideStage5 = {
    COPY: COPY,
    ATTRACTION_LINKS: ATTRACTION_LINKS,
    ATTRACTION_COORDS: ATTRACTION_COORDS,
    refresh: runEnhancements
  };
})(typeof window !== 'undefined' ? window : globalThis);
