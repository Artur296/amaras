/**
 * Amaras Tour — Stage 4+ Lodging Catalog Controller (armenia-hotels.html & armenia-apartments.html)
 * Features:
 * 1) 5 Inclusion Icons Strip + Share Bar (Copy / WhatsApp / Telegram)
 * 2) Amenity filters + Price sort (default / low-to-high / high-to-low)
 * 3) Split Guest Counters (Adults / Children 3-8 / Infants 0-3) + Apartment Check-in/Check-out times
 * 4) Interactive Leaflet OpenStreetMap (zero API key, Esri fallback) with price popups
 * 5) Quick View Modal with room category selector (Standard / Junior Suite / Suite for hotels)
 * 6) Airport Transfer Cross-link CTA + 5-question Lodging FAQ Accordion
 * Strict rules: Ratings ALWAYS 5.0, ZERO reviews or review counts, 100% online prepayment
 */
(function (global) {
  'use strict';

  var HOTELS = [
    { id: 'htl_1', city: 'yerevan', stars: 5, pricePerNightAmd: 78000, lat: 40.1811, lng: 44.5162, amenities: ['breakfast', 'spa', 'parking'], image: 'assets/lodging/hotel-1.jpg', titleKey: 'htl_1_title', descKey: 'htl_1_desc', locKey: 'htl_1_loc', featKey: 'htl_1_feat' },
    { id: 'htl_2', city: 'yerevan', stars: 4, pricePerNightAmd: 46000, lat: 40.1778, lng: 44.5125, amenities: ['breakfast', 'ararat', 'parking'], image: 'assets/lodging/hotel-2.jpg', titleKey: 'htl_2_title', descKey: 'htl_2_desc', locKey: 'htl_2_loc', featKey: 'htl_2_feat' },
    { id: 'htl_3', city: 'dilijan', stars: 5, pricePerNightAmd: 68000, lat: 40.7418, lng: 44.8632, amenities: ['breakfast', 'spa', 'ararat', 'parking'], image: 'assets/lodging/hotel-3.jpg', titleKey: 'htl_3_title', descKey: 'htl_3_desc', locKey: 'htl_3_loc', featKey: 'htl_3_feat' },
    { id: 'htl_4', city: 'tsaghkadzor', stars: 4, pricePerNightAmd: 44000, lat: 40.5327, lng: 44.7254, amenities: ['breakfast', 'spa', 'ararat', 'parking'], image: 'assets/lodging/hotel-4.jpg', titleKey: 'htl_4_title', descKey: 'htl_4_desc', locKey: 'htl_4_loc', featKey: 'htl_4_feat' },
    { id: 'htl_5', city: 'sevan', stars: 4, pricePerNightAmd: 42000, lat: 40.5625, lng: 45.0102, amenities: ['breakfast', 'ararat', 'parking'], image: 'assets/lodging/hotel-5.jpg', titleKey: 'htl_5_title', descKey: 'htl_5_desc', locKey: 'htl_5_loc', featKey: 'htl_5_feat' },
    { id: 'htl_6', city: 'jermuk', stars: 4, pricePerNightAmd: 54000, lat: 39.8417, lng: 45.6725, amenities: ['breakfast', 'spa', 'ararat'], image: 'assets/lodging/hotel-6.jpg', titleKey: 'htl_6_title', descKey: 'htl_6_desc', locKey: 'htl_6_loc', featKey: 'htl_6_feat' }
  ];

  var APARTMENTS = [
    { id: 'apt_1', district: 'cascade', rooms: 2, pricePerNightAmd: 42000, lat: 40.1912, lng: 44.5155, amenities: ['kitchen', 'balcony', 'self'], image: 'assets/lodging/apt-1.jpg', titleKey: 'apt_1_title', descKey: 'apt_1_desc', locKey: 'apt_1_loc', featKey: 'apt_1_feat' },
    { id: 'apt_2', district: 'republic', rooms: 1, pricePerNightAmd: 29000, lat: 40.1782, lng: 44.5138, amenities: ['kitchen', 'self'], image: 'assets/lodging/apt-2.jpg', titleKey: 'apt_2_title', descKey: 'apt_2_desc', locKey: 'apt_2_loc', featKey: 'apt_2_feat' },
    { id: 'apt_3', district: 'center', rooms: 3, pricePerNightAmd: 56000, lat: 40.1822, lng: 44.5149, amenities: ['kitchen', 'balcony', 'concierge'], image: 'assets/lodging/apt-3.jpg', titleKey: 'apt_3_title', descKey: 'apt_3_desc', locKey: 'apt_3_loc', featKey: 'apt_3_feat' },
    { id: 'apt_4', district: 'saryan', rooms: 1, pricePerNightAmd: 32000, lat: 40.1846, lng: 44.5082, amenities: ['kitchen', 'self', 'balcony'], image: 'assets/lodging/apt-4.jpg', titleKey: 'apt_4_title', descKey: 'apt_4_desc', locKey: 'apt_4_loc', featKey: 'apt_4_feat' },
    { id: 'apt_5', district: 'center', rooms: 3, pricePerNightAmd: 72000, lat: 40.1829, lng: 44.5152, amenities: ['kitchen', 'balcony', 'concierge'], image: 'assets/lodging/apt-5.jpg', titleKey: 'apt_5_title', descKey: 'apt_5_desc', locKey: 'apt_5_loc', featKey: 'apt_5_feat' },
    { id: 'apt_6', district: 'cascade', rooms: 2, pricePerNightAmd: 39000, lat: 40.1838, lng: 44.5191, amenities: ['kitchen', 'balcony', 'self'], image: 'assets/lodging/apt-6.jpg', titleKey: 'apt_6_title', descKey: 'apt_6_desc', locKey: 'apt_6_loc', featKey: 'apt_6_feat' }
  ];

  var ROOM_TIERS = [
    { id: 'std', mult: 1.0, key: 'ldg_room_std' },
    { id: 'jsuite', mult: 1.3, key: 'ldg_room_jsuite' },
    { id: 'suite', mult: 1.7, key: 'ldg_room_suite' }
  ];

  var LODGING_TEXT = {
    RU: {
      nightsWord: function (n) {
        if (n % 10 === 1 && n % 100 !== 11) return n + ' ночь';
        if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return n + ' ночи';
        return n + ' ночей';
      },
      perNight: '/ ночь',
      totalFor: 'Итого за',
      guestsShort: 'гост.',
      adultsShort: 'взр.',
      childrenShort: 'дет.',
      infantsShort: 'мл.',
      addCart: 'В корзину',
      addedCart: 'Добавлено в корзину!',
      waBook: 'WhatsApp',
      waMsg: 'Здравствуйте! Хочу забронировать проживание в Amaras Tour:'
    },
    ENG: {
      nightsWord: function (n) { return n + (n === 1 ? ' night' : ' nights'); },
      perNight: '/ night',
      totalFor: 'Total for',
      guestsShort: 'guests',
      adultsShort: 'ad.',
      childrenShort: 'ch.',
      infantsShort: 'inf.',
      addCart: 'Add to cart',
      addedCart: 'Added to cart!',
      waBook: 'WhatsApp',
      waMsg: 'Hello! I would like to book accommodation with Amaras Tour:'
    },
    HY: {
      nightsWord: function (n) { return n + ' գիշեր'; },
      perNight: '/ գիշեր',
      totalFor: 'Ընդամենը՝',
      guestsShort: 'հյուր',
      adultsShort: 'մեծ.',
      childrenShort: 'եր.',
      infantsShort: 'ման.',
      addCart: 'Զամբյուղ',
      addedCart: 'Ավելացվեց զամբյուղում:',
      waBook: 'WhatsApp',
      waMsg: 'Բարև Ձեզ: Ցանկանում եմ ամրագրել կացություն Amaras Tour-ում՝'
    }
  };

  var state = {
    type: 'hotel',
    checkIn: '',
    checkOut: '',
    checkInTime: '14:00',
    checkOutTime: '12:00',
    adults: 2,
    children: 0,
    infants: 0,
    guests: 2,
    cityFilter: 'all',
    starsFilter: 'all',
    districtFilter: 'all',
    roomsFilter: 'all',
    amenityFilter: 'all',
    sortBy: 'default',
    mapOpen: false,
    qvItemId: null,
    qvTier: 'std'
  };

  var leafletMap = null;
  var leafletMarkers = [];
  var leafletLoading = false;

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    return (l === 'ENG' || l === 'HY' || l === 'FR' || l === 'DE' || l === 'IT' || l === 'ES') ? l : 'RU';
  }

  function getDict(lang) {
    return (global.AMARAS_I18N && global.AMARAS_I18N[lang || getLang()]) || {};
  }

  function t(key, fallback) {
    var d = getDict();
    return (d && d[key]) ? d[key] : (fallback || key);
  }

  function getTxt(lang) {
    var l = lang || getLang();
    return LODGING_TEXT[l] || LODGING_TEXT.ENG;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatMoney(amountAmd) {
    if (typeof global.formatCurrencyPrice === 'function') {
      return global.formatCurrencyPrice(amountAmd);
    }
    return Math.round(amountAmd || 0).toLocaleString('ru-RU') + ' ֏';
  }

  function isoOffset(daysFromToday) {
    var d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function calcNights(checkInStr, checkOutStr) {
    if (!checkInStr || !checkOutStr) return 1;
    var t1 = Date.parse(checkInStr);
    var t2 = Date.parse(checkOutStr);
    if (isNaN(t1) || isNaN(t2)) return 1;
    var diff = Math.round((t2 - t1) / 86400000);
    return diff >= 1 ? diff : 1;
  }

  function calcLodgingTotal(pricePerNightAmd, nights) {
    var p = Number(pricePerNightAmd) || 0;
    var n = Math.max(1, Number(nights) || 1);
    return Math.round(p * n);
  }

  function getTierMult(tierId) {
    for (var i = 0; i < ROOM_TIERS.length; i++) {
      if (ROOM_TIERS[i].id === tierId) return ROOM_TIERS[i].mult;
    }
    return 1.0;
  }

  function getGuestSummary(txt) {
    var parts = [state.adults + ' ' + txt.adultsShort];
    if (state.children > 0) parts.push(state.children + ' ' + txt.childrenShort);
    if (state.infants > 0) parts.push(state.infants + ' ' + txt.infantsShort);
    return parts.join(', ');
  }

  function filterLodgingItems(items, opts) {
    var list = Array.isArray(items) ? items : [];
    var f = opts || {};
    var out = list.filter(function (item) {
      if (f.city && f.city !== 'all' && item.city !== f.city) return false;
      if (f.stars && f.stars !== 'all' && String(item.stars) !== String(f.stars)) return false;
      if (f.district && f.district !== 'all' && item.district !== f.district) return false;
      if (f.rooms && f.rooms !== 'all') {
        if (f.rooms === '3+' ? item.rooms < 3 : String(item.rooms) !== String(f.rooms)) return false;
      }
      if (f.amenity && f.amenity !== 'all') {
        if (!item.amenities || item.amenities.indexOf(f.amenity) === -1) return false;
      }
      return true;
    });
    if (f.sortBy === 'price_asc') {
      out = out.slice().sort(function (a, b) { return a.pricePerNightAmd - b.pricePerNightAmd; });
    } else if (f.sortBy === 'price_desc') {
      out = out.slice().sort(function (a, b) { return b.pricePerNightAmd - a.pricePerNightAmd; });
    }
    return out;
  }

  function renderCards() {
    if (typeof document === 'undefined') return;
    var grid = document.getElementById('lodgingGrid');
    if (!grid) return;

    state.guests = state.adults + state.children + state.infants;
    var lang = getLang();
    var dict = getDict(lang);
    var txt = getTxt(lang);
    var nights = calcNights(state.checkIn, state.checkOut);
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var filtered = filterLodgingItems(source, {
      city: state.cityFilter,
      stars: state.starsFilter,
      district: state.districtFilter,
      rooms: state.roomsFilter,
      amenity: state.amenityFilter,
      sortBy: state.sortBy
    });

    var countBadge = document.getElementById('lodgingCountBadge');
    if (countBadge) {
      countBadge.textContent = txt.nightsWord(nights) + ' • ' + getGuestSummary(txt) + ' • ' + filtered.length;
    }

    // Reorder DOM nodes according to sort order
    var cardMap = {};
    grid.querySelectorAll('.amaras-ldg-card').forEach(function (card) {
      cardMap[card.getAttribute('data-ldg-id')] = card;
    });

    var orderedIds = filtered.map(function (x) { return x.id; });
    source.forEach(function (x) {
      if (orderedIds.indexOf(x.id) === -1) orderedIds.push(x.id);
    });
    orderedIds.forEach(function (id) {
      if (cardMap[id]) grid.appendChild(cardMap[id]);
    });

    source.forEach(function (item) {
      var card = cardMap[item.id];
      if (!card) return;
      var visible = filtered.some(function (x) { return x.id === item.id; });
      card.style.display = visible ? '' : 'none';

      var totalAmd = calcLodgingTotal(item.pricePerNightAmd, nights);
      var nightEl = card.querySelector('.amaras-ldg-night-price');
      var totalEl = card.querySelector('.amaras-ldg-total-price');
      var nightSuffixEl = card.querySelector('.amaras-ldg-per-night');
      var nightsLblEl = card.querySelector('.amaras-ldg-nights-label');

      if (nightEl) {
        nightEl.setAttribute('data-base-price', String(item.pricePerNightAmd));
        nightEl.textContent = formatMoney(item.pricePerNightAmd);
      }
      if (nightSuffixEl) nightSuffixEl.textContent = txt.perNight;
      if (nightsLblEl) nightsLblEl.textContent = txt.totalFor + ' ' + txt.nightsWord(nights) + ':';
      if (totalEl) {
        totalEl.setAttribute('data-base-price', String(totalAmd));
        totalEl.textContent = formatMoney(totalAmd);
      }

      // Ensure "Подробнее" button exists on card
      var actions = card.querySelector('.amaras-ldg-card-actions');
      if (actions && !actions.querySelector('.amaras-ldg-details-btn')) {
        var detBtn = document.createElement('button');
        detBtn.type = 'button';
        detBtn.className = 'amaras-ldg-details-btn';
        detBtn.setAttribute('data-i18n', 'ldg_btn_details');
        detBtn.textContent = t('ldg_btn_details', 'Подробнее');
        detBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          openLodgingQuickView(item.id);
        });
        actions.insertBefore(detBtn, actions.firstChild);
      } else if (actions) {
        var existingDet = actions.querySelector('.amaras-ldg-details-btn');
        if (existingDet) existingDet.textContent = t('ldg_btn_details', 'Подробнее');
      }

      var title = dict[item.titleKey] || (card.querySelector('.amaras-cat-card-title') ? card.querySelector('.amaras-cat-card-title').textContent : item.id);
      var loc = dict[item.locKey] || (card.querySelector('.amaras-cat-card-route span') ? card.querySelector('.amaras-cat-card-route span').textContent : '');
      var timeNote = (state.type === 'apartment') ? (' (' + state.checkInTime + ' → ' + state.checkOutTime + ')') : '';
      var waBtn = card.querySelector('.amaras-ldg-wa-btn');
      if (waBtn) {
        var waText = [
          txt.waMsg,
          title + (loc ? (' (' + loc + ')') : ''),
          state.checkIn + ' → ' + state.checkOut + timeNote + ' (' + txt.nightsWord(nights) + ')',
          getGuestSummary(txt),
          txt.totalFor + ' ' + txt.nightsWord(nights) + ': ' + formatMoney(totalAmd)
        ].join('\n');
        waBtn.href = 'https://wa.me/37499250525?text=' + encodeURIComponent(waText);
      }
    });

    if (state.mapOpen && leafletMap) {
      renderMapMarkers(filtered);
    }

    if (state.qvItemId) {
      updateQuickViewPricing();
    }

    if (typeof global.updatePageCurrencyDisplay === 'function') {
      global.updatePageCurrencyDisplay();
    }
  }

  function addLodgingToCart(id, tierOverride) {
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var item = source.find(function (x) { return x.id === id; });
    if (!item) return;

    var lang = getLang();
    var dict = getDict(lang);
    var txt = getTxt(lang);
    var nights = calcNights(state.checkIn, state.checkOut);
    var tier = (state.type === 'hotel' && tierOverride) ? tierOverride : 'std';
    var nightRate = Math.round(item.pricePerNightAmd * getTierMult(tier));
    var totalAmd = calcLodgingTotal(nightRate, nights);
    var title = dict[item.titleKey] || id;
    if (state.type === 'hotel' && tier !== 'std') {
      var tierObj = ROOM_TIERS.find(function (r) { return r.id === tier; });
      if (tierObj) title += ' (' + t(tierObj.key, tier) + ')';
    }
    var loc = dict[item.locKey] || '';
    var timeStr = (state.type === 'apartment') ? (', ' + state.checkInTime + '–' + state.checkOutTime) : '';
    var metaNote = state.checkIn + ' → ' + state.checkOut + ' (' + txt.nightsWord(nights) + ', ' + getGuestSummary(txt) + timeStr + ')';

    if (typeof global.addToCart === 'function') {
      global.addToCart({
        id: item.id + (tier !== 'std' ? '_' + tier : ''),
        tourId: item.id,
        title: title,
        price: totalAmd,
        image: item.image,
        route: loc,
        date: state.checkIn,
        metaNote: metaNote,
        quantity: 1
      });
    } else if (typeof localStorage !== 'undefined') {
      var list = [];
      try { list = JSON.parse(localStorage.getItem('amaras_cart_items') || '[]'); } catch (e) { }
      list.push({ id: item.id, title: title, price: totalAmd, image: item.image, route: loc, date: state.checkIn, metaNote: metaNote, quantity: 1 });
      localStorage.setItem('amaras_cart_items', JSON.stringify(list));
    }
    if (global.AmarasToast && typeof global.AmarasToast.show === 'function') {
      global.AmarasToast.show(txt.addedCart, 'success');
    }
  }

  function setLodgingFilter(kind, value, btnEl) {
    if (kind === 'city') state.cityFilter = value || 'all';
    if (kind === 'stars') state.starsFilter = value || 'all';
    if (kind === 'district') state.districtFilter = value || 'all';
    if (kind === 'rooms') state.roomsFilter = value || 'all';
    if (kind === 'amenity') state.amenityFilter = value || 'all';

    if (btnEl && btnEl.parentElement) {
      btnEl.parentElement.querySelectorAll('.amaras-ldg-pill').forEach(function (p) {
        p.classList.toggle('is-active', p === btnEl);
      });
    }
    renderCards();
  }

  function stepLodgingGuest(field, delta) {
    if (field === 'adults') {
      state.adults = Math.max(1, Math.min(10, state.adults + delta));
    } else if (field === 'children') {
      state.children = Math.max(0, Math.min(8, state.children + delta));
    } else if (field === 'infants') {
      state.infants = Math.max(0, Math.min(5, state.infants + delta));
    }
    state.guests = state.adults + state.children + state.infants;
    var aEl = document.getElementById('ldgAdultsVal');
    var cEl = document.getElementById('ldgChildrenVal');
    var iEl = document.getElementById('ldgInfantsVal');
    if (aEl) aEl.textContent = String(state.adults);
    if (cEl) cEl.textContent = String(state.children);
    if (iEl) iEl.textContent = String(state.infants);
    renderCards();
  }

  function shareLodgingPage(channel, btnEl) {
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
    var copiedLabel = t('share_copied', 'Скопировано!');
    var origLabel = t('share_copy', 'Копировать ссылку');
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

  // ==================== INTERACTIVE MAP (LEAFLET OSM + ESRI FALLBACK) ====================
  function ensureLeafletLoaded(cb) {
    if (global.L) { cb(); return; }
    if (leafletLoading) {
      setTimeout(function () { ensureLeafletLoaded(cb); }, 150);
      return;
    }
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

  function toggleLodgingMap() {
    var panel = document.getElementById('lodgingMapPanel');
    var btn = document.getElementById('lodgingMapToggleBtn');
    if (!panel) return;
    state.mapOpen = !state.mapOpen;
    panel.style.display = state.mapOpen ? 'block' : 'none';
    if (btn) {
      var sp = btn.querySelector('span');
      var key = state.mapOpen ? 'ldg_map_hide' : 'ldg_map_show';
      if (sp) {
        sp.setAttribute('data-i18n', key);
        sp.textContent = t(key, state.mapOpen ? 'Скрыть карту' : 'Показать на карте');
      }
      btn.classList.toggle('is-active', state.mapOpen);
    }
    if (state.mapOpen) {
      ensureLeafletLoaded(function () {
        initOrRefreshMap();
      });
    }
  }

  function initOrRefreshMap() {
    var canvas = document.getElementById('lodgingLeafletMap');
    if (!canvas || !global.L) return;
    if (!leafletMap) {
      var center = (state.type === 'apartment') ? [40.1835, 44.5145] : [40.25, 44.85];
      var zoom = (state.type === 'apartment') ? 14 : 8;
      leafletMap = global.L.map(canvas, { scrollWheelZoom: false }).setView(center, zoom);
      var osm = global.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap'
      }).addTo(leafletMap);
      var switched = false;
      osm.on('tileerror', function () {
        if (switched) return;
        switched = true;
        global.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18,
          attribution: '&copy; Esri'
        }).addTo(leafletMap);
      });
    }
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var filtered = filterLodgingItems(source, {
      city: state.cityFilter,
      stars: state.starsFilter,
      district: state.districtFilter,
      rooms: state.roomsFilter,
      amenity: state.amenityFilter,
      sortBy: state.sortBy
    });
    renderMapMarkers(filtered);
    setTimeout(function () { if (leafletMap) leafletMap.invalidateSize(); }, 180);
  }

  function renderMapMarkers(items) {
    if (!leafletMap || !global.L) return;
    leafletMarkers.forEach(function (m) { leafletMap.removeLayer(m); });
    leafletMarkers = [];
    var dict = getDict();
    var txt = getTxt();
    var bounds = [];

    items.forEach(function (item) {
      if (!item.lat || !item.lng) return;
      var title = dict[item.titleKey] || item.id;
      var priceTxt = formatMoney(item.pricePerNightAmd);
      var icon = global.L.divIcon({
        className: 'amaras-ldg-map-pin',
        html: '<div class="amaras-ldg-map-bubble">' + esc(priceTxt) + '</div>',
        iconSize: [96, 30],
        iconAnchor: [48, 15]
      });
      var popupHtml =
        '<div class="amaras-ldg-map-popup">' +
          '<img src="' + esc(item.image) + '" alt="' + esc(title) + '" />' +
          '<strong>' + esc(title) + '</strong>' +
          '<div class="amaras-ldg-map-popup-price">' + esc(priceTxt) + ' ' + esc(txt.perNight) + ' • ★ 5.0</div>' +
          '<button type="button" class="amaras-ldg-map-popup-btn" onclick="openLodgingQuickView(\'' + item.id + '\')">' + esc(t('ldg_btn_details', 'Подробнее')) + '</button>' +
        '</div>';
      var marker = global.L.marker([item.lat, item.lng], { icon: icon }).addTo(leafletMap).bindPopup(popupHtml);
      leafletMarkers.push(marker);
      bounds.push([item.lat, item.lng]);
    });

    if (bounds.length > 1) {
      leafletMap.fitBounds(bounds, { padding: [36, 36], maxZoom: state.type === 'apartment' ? 15 : 10 });
    } else if (bounds.length === 1) {
      leafletMap.setView(bounds[0], 14);
    }
  }

  // ==================== QUICK VIEW MODAL ====================
  function ensureQuickViewModal() {
    if (document.getElementById('lodgingQuickViewModal')) return;
    var modal = document.createElement('div');
    modal.id = 'lodgingQuickViewModal';
    modal.className = 'amaras-ldg-qv-overlay';
    modal.style.display = 'none';
    modal.innerHTML =
      '<div class="amaras-ldg-qv-dialog" role="dialog" aria-modal="true">' +
        '<button type="button" class="amaras-ldg-qv-close" onclick="closeLodgingQuickView()" aria-label="Закрыть">✕</button>' +
        '<div class="amaras-ldg-qv-media">' +
          '<img id="ldgQvImg" src="" alt="" />' +
          '<span class="amaras-ldg-qv-rating">★ 5.0</span>' +
        '</div>' +
        '<div class="amaras-ldg-qv-body">' +
          '<h3 id="ldgQvTitle" class="amaras-ldg-qv-title"></h3>' +
          '<div id="ldgQvLoc" class="amaras-ldg-qv-loc"></div>' +
          '<div class="amaras-ldg-qv-checkin" data-i18n="ldg_qv_checkin_info">' + esc(t('ldg_qv_checkin_info', 'Заезд с 14:00 • Выезд до 12:00')) + '</div>' +
          '<p id="ldgQvDesc" class="amaras-ldg-qv-desc"></p>' +
          '<div class="amaras-ldg-qv-am-wrap">' +
            '<div class="amaras-ldg-qv-lbl" data-i18n="ldg_qv_amenities">' + esc(t('ldg_qv_amenities', 'Удобства и сервис')) + '</div>' +
            '<div id="ldgQvAmenities" class="amaras-ldg-qv-am-list"></div>' +
          '</div>' +
          '<div id="ldgQvTierWrap" class="amaras-ldg-qv-tier-wrap" style="display:none;">' +
            '<div class="amaras-ldg-qv-lbl" data-i18n="ldg_qv_room_type">' + esc(t('ldg_qv_room_type', 'Категория номера')) + '</div>' +
            '<div id="ldgQvTierBtns" class="amaras-ldg-qv-tiers"></div>' +
          '</div>' +
          '<div class="amaras-ldg-qv-price-bar">' +
            '<div>' +
              '<div id="ldgQvNightRate" class="amaras-ldg-qv-night"></div>' +
              '<div id="ldgQvTotalLabel" class="amaras-ldg-qv-sub"></div>' +
            '</div>' +
            '<div id="ldgQvTotalPrice" class="amaras-ldg-qv-total"></div>' +
          '</div>' +
          '<div class="amaras-ldg-qv-actions">' +
            '<button type="button" id="ldgQvCartBtn" class="amaras-ldg-btn-cart">' + esc(t('ldg_btn_cart', 'В корзину')) + '</button>' +
            '<a id="ldgQvWaBtn" href="https://wa.me/37499250525" target="_blank" rel="noopener" class="amaras-ldg-wa-btn">WhatsApp</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLodgingQuickView();
    });
    document.body.appendChild(modal);
  }

  function openLodgingQuickView(id) {
    ensureQuickViewModal();
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var item = source.find(function (x) { return x.id === id; });
    if (!item) return;

    state.qvItemId = id;
    state.qvTier = 'std';

    var dict = getDict();
    var title = dict[item.titleKey] || id;
    var desc = dict[item.descKey] || '';
    var loc = dict[item.locKey] || '';
    var feat = dict[item.featKey] || '';

    document.getElementById('ldgQvImg').src = item.image;
    document.getElementById('ldgQvImg').alt = title;
    document.getElementById('ldgQvTitle').textContent = title;
    document.getElementById('ldgQvLoc').textContent = loc;
    document.getElementById('ldgQvDesc').textContent = desc;

    var amList = document.getElementById('ldgQvAmenities');
    if (amList) {
      var parts = feat.split('•').map(function (s) { return s.trim(); }).filter(Boolean);
      amList.innerHTML = parts.map(function (p) {
        return '<span class="amaras-ldg-qv-am-chip">✓ ' + esc(p) + '</span>';
      }).join('');
    }

    var tierWrap = document.getElementById('ldgQvTierWrap');
    var tierBtns = document.getElementById('ldgQvTierBtns');
    if (tierWrap && tierBtns) {
      if (state.type === 'hotel') {
        tierWrap.style.display = 'block';
        tierBtns.innerHTML = ROOM_TIERS.map(function (r) {
          var active = (r.id === state.qvTier) ? ' is-active' : '';
          return '<button type="button" class="amaras-ldg-qv-tier-btn' + active + '" data-tier="' + r.id + '">' + esc(t(r.key, r.id)) + '</button>';
        }).join('');
        tierBtns.querySelectorAll('[data-tier]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.qvTier = b.getAttribute('data-tier');
            tierBtns.querySelectorAll('[data-tier]').forEach(function (x) {
              x.classList.toggle('is-active', x === b);
            });
            updateQuickViewPricing();
          });
        });
      } else {
        tierWrap.style.display = 'none';
      }
    }

    var cartBtn = document.getElementById('ldgQvCartBtn');
    if (cartBtn) {
      cartBtn.textContent = t('ldg_btn_cart', 'В корзину');
      cartBtn.onclick = function () {
        addLodgingToCart(state.qvItemId, state.qvTier);
        closeLodgingQuickView();
      };
    }

    updateQuickViewPricing();

    var modal = document.getElementById('lodgingQuickViewModal');
    if (modal) {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function updateQuickViewPricing() {
    if (!state.qvItemId) return;
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var item = source.find(function (x) { return x.id === state.qvItemId; });
    if (!item) return;

    var txt = getTxt();
    var dict = getDict();
    var nights = calcNights(state.checkIn, state.checkOut);
    var rate = Math.round(item.pricePerNightAmd * (state.type === 'hotel' ? getTierMult(state.qvTier) : 1));
    var total = calcLodgingTotal(rate, nights);

    var nEl = document.getElementById('ldgQvNightRate');
    var subEl = document.getElementById('ldgQvTotalLabel');
    var totEl = document.getElementById('ldgQvTotalPrice');
    if (nEl) nEl.textContent = formatMoney(rate) + ' ' + txt.perNight;
    if (subEl) subEl.textContent = txt.totalFor + ' ' + txt.nightsWord(nights) + ' • ' + getGuestSummary(txt);
    if (totEl) totEl.textContent = formatMoney(total);

    var waBtn = document.getElementById('ldgQvWaBtn');
    if (waBtn) {
      var title = dict[item.titleKey] || item.id;
      var tierLabel = '';
      if (state.type === 'hotel') {
        var tierObj = ROOM_TIERS.find(function (r) { return r.id === state.qvTier; });
        if (tierObj) tierLabel = ' (' + t(tierObj.key, tierObj.id) + ')';
      }
      var waMsg = [
        txt.waMsg,
        title + tierLabel,
        state.checkIn + ' → ' + state.checkOut + ' (' + txt.nightsWord(nights) + ')',
        getGuestSummary(txt),
        txt.totalFor + ' ' + txt.nightsWord(nights) + ': ' + formatMoney(total)
      ].join('\n');
      waBtn.href = 'https://wa.me/37499250525?text=' + encodeURIComponent(waMsg);
    }
  }

  function closeLodgingQuickView() {
    state.qvItemId = null;
    var modal = document.getElementById('lodgingQuickViewModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  // ==================== BUILD ENHANCED UI (ITEMS 1–7) ====================
  function mountEnhancements() {
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    var filterCard = document.querySelector('.amaras-ldg-filter-card');
    var grid = document.getElementById('lodgingGrid');
    if (!container || !filterCard || !grid) return;

    var isApt = (state.type === 'apartment');

    // 1) 5 Inclusion Icons Strip + Share Bar above filter card
    if (!document.getElementById('lodgingInclusionsStrip')) {
      var incKeys = isApt
        ? ['ldg_inc_apt_1', 'ldg_inc_apt_2', 'ldg_inc_apt_3', 'ldg_inc_apt_4', 'ldg_inc_apt_5']
        : ['ldg_inc_htl_1', 'ldg_inc_htl_2', 'ldg_inc_htl_3', 'ldg_inc_htl_4', 'ldg_inc_htl_5'];
      var incIcons = [
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>'
      ];

      var topBar = document.createElement('div');
      topBar.className = 'amaras-ldg-top-meta';
      topBar.innerHTML =
        '<div class="amaras-tr-inclusions-strip" id="lodgingInclusionsStrip">' +
          incKeys.map(function (k, idx) {
            return '<div class="amaras-tr-inc-item"><span class="amaras-tr-inc-icon" aria-hidden="true">' + incIcons[idx] + '</span><span class="amaras-tr-inc-text" data-i18n="' + k + '">' + esc(t(k, '')) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="amaras-ldg-action-toolbar">' +
          '<button type="button" id="lodgingMapToggleBtn" class="amaras-ldg-map-btn" onclick="toggleLodgingMap()">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>' +
            '<span data-i18n="ldg_map_show">' + esc(t('ldg_map_show', 'Показать на карте')) + '</span>' +
          '</button>' +
          '<div class="amaras-share-bar" aria-label="Поделиться">' +
            '<span class="amaras-share-label" data-i18n="share_label">' + esc(t('share_label', 'Поделиться:')) + '</span>' +
            '<button type="button" class="amaras-share-btn" onclick="shareLodgingPage(\'copy\', this)">' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>' +
              '<span data-i18n="share_copy">' + esc(t('share_copy', 'Копировать ссылку')) + '</span>' +
            '</button>' +
            '<button type="button" class="amaras-share-btn is-wa" onclick="shareLodgingPage(\'whatsapp\', this)">WhatsApp</button>' +
            '<button type="button" class="amaras-share-btn is-tg" onclick="shareLodgingPage(\'telegram\', this)">Telegram</button>' +
          '</div>' +
        '</div>';
      container.insertBefore(topBar, filterCard);
    }

    // 2) Replace single Guests <select> with Split Guest Counters (Adults / Children / Infants) + Apartment check-in/out times
    var datesRow = filterCard.querySelector('.amaras-ldg-dates-row');
    var oldGuests = document.getElementById('ldgGuests');
    if (datesRow && oldGuests && !document.getElementById('ldgAdultsVal')) {
      var oldField = oldGuests.closest('.amaras-ldg-field');
      if (oldField) oldField.remove();

      if (isApt) {
        var inTimeWrap = document.createElement('div');
        inTimeWrap.className = 'amaras-ldg-field';
        inTimeWrap.innerHTML =
          '<label class="amaras-ldg-lbl" for="ldgCheckInTime" data-i18n="ldg_checkin_time">' + esc(t('ldg_checkin_time', 'Время заезда')) + '</label>' +
          '<input type="time" id="ldgCheckInTime" class="amaras-ldg-input" value="14:00" />';
        var outTimeWrap = document.createElement('div');
        outTimeWrap.className = 'amaras-ldg-field';
        outTimeWrap.innerHTML =
          '<label class="amaras-ldg-lbl" for="ldgCheckOutTime" data-i18n="ldg_checkout_time">' + esc(t('ldg_checkout_time', 'Время выезда')) + '</label>' +
          '<input type="time" id="ldgCheckOutTime" class="amaras-ldg-input" value="12:00" />';
        datesRow.appendChild(inTimeWrap);
        datesRow.appendChild(outTimeWrap);
        document.getElementById('ldgCheckInTime').addEventListener('change', function (e) {
          state.checkInTime = e.target.value || '14:00';
          renderCards();
        });
        document.getElementById('ldgCheckOutTime').addEventListener('change', function (e) {
          state.checkOutTime = e.target.value || '12:00';
          renderCards();
        });
      }

      var paxRow = document.createElement('div');
      paxRow.className = 'amaras-ldg-pax-split';
      paxRow.innerHTML =
        '<div class="amaras-ldg-pax-box">' +
          '<span class="amaras-ldg-pax-lbl" data-i18n="ldg_adults">' + esc(t('ldg_adults', 'Взрослые')) + '</span>' +
          '<div class="amaras-ldg-stepper">' +
            '<button type="button" onclick="stepLodgingGuest(\'adults\',-1)" aria-label="−">−</button>' +
            '<strong id="ldgAdultsVal">2</strong>' +
            '<button type="button" onclick="stepLodgingGuest(\'adults\',1)" aria-label="+">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="amaras-ldg-pax-box">' +
          '<span class="amaras-ldg-pax-lbl" data-i18n="ldg_children">' + esc(t('ldg_children', 'Дети (3–8)')) + '</span>' +
          '<div class="amaras-ldg-stepper">' +
            '<button type="button" onclick="stepLodgingGuest(\'children\',-1)" aria-label="−">−</button>' +
            '<strong id="ldgChildrenVal">0</strong>' +
            '<button type="button" onclick="stepLodgingGuest(\'children\',1)" aria-label="+">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="amaras-ldg-pax-box">' +
          '<span class="amaras-ldg-pax-lbl" data-i18n="ldg_infants">' + esc(t('ldg_infants', 'Младенцы (0–3)')) + '</span>' +
          '<div class="amaras-ldg-stepper">' +
            '<button type="button" onclick="stepLodgingGuest(\'infants\',-1)" aria-label="−">−</button>' +
            '<strong id="ldgInfantsVal">0</strong>' +
            '<button type="button" onclick="stepLodgingGuest(\'infants\',1)" aria-label="+">+</button>' +
          '</div>' +
        '</div>';
      datesRow.insertAdjacentElement('afterend', paxRow);
    }

    // 3) Amenity filter chips + Price sort bar
    var countRow = filterCard.querySelector('.amaras-ldg-count-row');
    if (countRow && !document.getElementById('lodgingAmenitiesBar')) {
      var amDefs = isApt
        ? [
            { id: 'all', key: 'ldg_am_all' },
            { id: 'kitchen', key: 'ldg_am_kitchen' },
            { id: 'balcony', key: 'ldg_am_balcony' },
            { id: 'self', key: 'ldg_am_self' },
            { id: 'concierge', key: 'ldg_am_concierge' }
          ]
        : [
            { id: 'all', key: 'ldg_am_all' },
            { id: 'breakfast', key: 'ldg_am_breakfast' },
            { id: 'spa', key: 'ldg_am_spa' },
            { id: 'ararat', key: 'ldg_am_ararat' },
            { id: 'parking', key: 'ldg_am_parking' }
          ];

      var amBar = document.createElement('div');
      amBar.id = 'lodgingAmenitiesBar';
      amBar.className = 'amaras-ldg-am-sort-row';
      amBar.innerHTML =
        '<div class="amaras-ldg-pills" role="group">' +
          amDefs.map(function (a, i) {
            return '<button type="button" class="amaras-ldg-pill' + (i === 0 ? ' is-active' : '') + '" onclick="setLodgingFilter(\'amenity\',\'' + a.id + '\',this)" data-i18n="' + a.key + '">' + esc(t(a.key, a.id)) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="amaras-ldg-sort-wrap">' +
          '<label for="ldgSortSelect" class="amaras-ldg-sort-lbl" data-i18n="ldg_sort_lbl">' + esc(t('ldg_sort_lbl', 'Сортировка:')) + '</label>' +
          '<select id="ldgSortSelect" class="amaras-ldg-sort-select">' +
            '<option value="default" data-i18n="ldg_sort_default">' + esc(t('ldg_sort_default', 'Рекомендуемые')) + '</option>' +
            '<option value="price_asc" data-i18n="ldg_sort_asc">' + esc(t('ldg_sort_asc', 'Сначала дешевле')) + '</option>' +
            '<option value="price_desc" data-i18n="ldg_sort_desc">' + esc(t('ldg_sort_desc', 'Сначала дороже')) + '</option>' +
          '</select>' +
        '</div>';
      filterCard.insertBefore(amBar, countRow);

      document.getElementById('ldgSortSelect').addEventListener('change', function (e) {
        state.sortBy = e.target.value || 'default';
        renderCards();
      });
    }

    // 4) Collapsible Map Panel right above grid
    if (!document.getElementById('lodgingMapPanel')) {
      var mapPanel = document.createElement('div');
      mapPanel.id = 'lodgingMapPanel';
      mapPanel.className = 'amaras-ldg-map-panel';
      mapPanel.style.display = 'none';
      mapPanel.innerHTML = '<div id="lodgingLeafletMap" class="amaras-ldg-leaflet-canvas"></div>';
      container.insertBefore(mapPanel, grid);
    }

    // 5) Card click -> Quick View (ignoring button/link clicks)
    grid.addEventListener('click', function (e) {
      if (e.target.closest('button, a, input, select')) return;
      var card = e.target.closest('.amaras-ldg-card');
      if (!card) return;
      var id = card.getAttribute('data-ldg-id');
      if (id) openLodgingQuickView(id);
    });

    // 6) Airport Transfer Cross-link CTA + Lodging FAQ below grid
    if (!document.getElementById('lodgingTransferCta')) {
      var cta = document.createElement('div');
      cta.id = 'lodgingTransferCta';
      cta.className = 'amaras-ldg-transfer-cta';
      cta.innerHTML =
        '<div class="amaras-ldg-transfer-cta-text">' +
          '<h3 data-i18n="ldg_cta_tr_title">' + esc(t('ldg_cta_tr_title', 'Нужен трансфер из аэропорта Звартноц прямо до дверей?')) + '</h3>' +
          '<p data-i18n="ldg_cta_tr_sub">' + esc(t('ldg_cta_tr_sub', 'Встретим с табличкой в зале прилёта, поможем с багажом и доставим прямо к вашему отелю или квартире в любое время суток.')) + '</p>' +
        '</div>' +
        '<a href="transfers.html" class="amaras-ldg-transfer-cta-btn" data-i18n="ldg_cta_tr_btn">' + esc(t('ldg_cta_tr_btn', 'Рассчитать трансфер')) + '</a>';
      grid.insertAdjacentElement('afterend', cta);

      var faqPrefix = isApt ? 'ldg_faq_a_' : 'ldg_faq_h_';
      var faqHtml = '';
      for (var q = 1; q <= 5; q++) {
        var openCls = q === 1 ? ' is-open' : '';
        var exp = q === 1 ? 'true' : 'false';
        faqHtml +=
          '<div class="amaras-tr-faq-item' + openCls + '">' +
            '<button type="button" class="amaras-tr-faq-q" aria-expanded="' + exp + '" onclick="toggleLodgingFaq(this)">' +
              '<span data-i18n="' + faqPrefix + 'q' + q + '">' + esc(t(faqPrefix + 'q' + q, '')) + '</span>' +
              '<svg class="amaras-tr-faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
            '</button>' +
            '<div class="amaras-tr-faq-a" data-i18n="' + faqPrefix + 'a' + q + '">' + esc(t(faqPrefix + 'a' + q, '')) + '</div>' +
          '</div>';
      }
      var faqSec = document.createElement('div');
      faqSec.id = 'lodgingFaqSection';
      faqSec.className = 'amaras-tr-faq-section amaras-ldg-faq-wrap';
      faqSec.innerHTML =
        '<div class="amaras-transfer-calc-head">' +
          '<h2 class="amaras-transfer-calc-title" data-i18n="ldg_faq_title">' + esc(t('ldg_faq_title', 'Частые вопросы о проживании')) + '</h2>' +
          '<div class="amaras-transfer-accent-bar"></div>' +
        '</div>' +
        '<div class="amaras-tr-faq-list">' + faqHtml + '</div>';
      cta.insertAdjacentElement('afterend', faqSec);
    }
  }

  function toggleLodgingFaq(btn) {
    if (!btn) return;
    var item = btn.closest('.amaras-tr-faq-item');
    if (!item) return;
    var wasOpen = item.classList.contains('is-open');
    var list = item.parentElement;
    if (list) {
      list.querySelectorAll('.amaras-tr-faq-item.is-open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('is-open');
          var ob = other.querySelector('.amaras-tr-faq-q');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
    }
    item.classList.toggle('is-open', !wasOpen);
    btn.setAttribute('aria-expanded', (!wasOpen) ? 'true' : 'false');
  }

  function applyCmsLodgingOverrides() {
    if (typeof localStorage === 'undefined' || typeof document === 'undefined') return;
    try {
      var cms = JSON.parse(localStorage.getItem('amaras_cms_overrides_v1') || 'null');
      if (!cms || !cms.lodging) return;
      var kind = state.type === 'apartment' ? 'apartments' : 'hotels';
      var customList = cms.lodging[kind];
      if (!Array.isArray(customList)) return;

      var targetArr = state.type === 'apartment' ? APARTMENTS : HOTELS;
      targetArr.length = 0;
      customList.forEach(function (it) { targetArr.push(it); });

      var grid = document.getElementById('lodgingGrid');
      if (!grid) return;
      grid.innerHTML = targetArr.map(function (item) {
        var badge = state.type === 'apartment' ? (item.rooms + '-комн.') : (item.stars + ' ★');
        var title = item.title || item.id;
        var desc = item.desc || '';
        var loc = item.loc || '';
        var feat = item.feat || '';
        return (
          '<div class="amaras-cat-tour-card amaras-ldg-card" data-ldg-id="' + esc(item.id) + '">' +
            '<div class="amaras-cat-card-thumb">' +
              '<img src="' + esc(item.image) + '" alt="' + esc(title) + '" class="amaras-cat-card-img" loading="lazy" width="600" height="400" />' +
              '<span class="amaras-cat-card-badge">' + esc(badge) + '</span>' +
              '<span class="amaras-ldg-score">★ 5.0</span>' +
            '</div>' +
            '<div class="amaras-cat-card-body">' +
              '<h3 class="amaras-cat-card-title">' + esc(title) + '</h3>' +
              '<p class="amaras-cat-card-desc">' + esc(desc) + '</p>' +
              '<div class="amaras-cat-card-route"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>' + esc(loc) + '</span></div>' +
              '<ul class="amaras-cat-card-features"><li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#586EFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + esc(feat) + '</span></li></ul>' +
              '<div class="amaras-ldg-card-pricing">' +
                '<div class="amaras-ldg-night-row"><strong class="amaras-ldg-night-price" data-base-price="' + item.pricePerNightAmd + '">' + formatMoney(item.pricePerNightAmd) + '</strong><span class="amaras-ldg-per-night">/ ночь</span></div>' +
                '<div class="amaras-ldg-total-row"><span class="amaras-ldg-nights-label"></span><strong class="amaras-ldg-total-price"></strong></div>' +
              '</div>' +
              '<div class="amaras-ldg-card-actions">' +
                '<button type="button" class="amaras-ldg-btn-cart" onclick="addLodgingToCart(\'' + esc(item.id) + '\')" data-i18n="ldg_btn_cart">В корзину</button>' +
                '<a href="https://wa.me/37499250525" target="_blank" rel="noopener" class="amaras-ldg-wa-btn" data-i18n="ldg_btn_wa">WhatsApp</a>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    } catch (e) { }
  }

  function applyStaffLodgingSync() {
    if (typeof localStorage === 'undefined' || typeof document === 'undefined') return;
    try {
      var grid = document.getElementById('lodgingGrid');
      if (!grid) return;
      var targetArr = state.type === 'apartment' ? APARTMENTS : HOTELS;
      var custom = JSON.parse(localStorage.getItem('amaras_lodging_custom_v1') || '{}');
      var ops = JSON.parse(localStorage.getItem('amaras_lodging_ops_v1') || '{}');
      var deletedSet = {};
      (Array.isArray(custom.deletedIds) ? custom.deletedIds : []).forEach(function (id) { deletedSet[id] = true; });

      // Remove deleted or hidden items from array & DOM
      for (var i = targetArr.length - 1; i >= 0; i--) {
        var cur = targetArr[i];
        var st = (ops[cur.id] && ops[cur.id].status) || 'available';
        if (deletedSet[cur.id] || st === 'hidden') {
          var rmCard = grid.querySelector('[data-ldg-id="' + cur.id + '"]');
          if (rmCard) rmCard.remove();
          targetArr.splice(i, 1);
        }
      }

      // Append custom staff-added items of matching type
      var addedList = Array.isArray(custom.added) ? custom.added : [];
      addedList.forEach(function (it) {
        if (!it || it.type !== state.type) return;
        var st = (ops[it.id] && ops[it.id].status) || 'available';
        if (st === 'hidden') return;
        if (!targetArr.some(function (x) { return x.id === it.id; })) {
          targetArr.unshift(it);
        }
        if (!grid.querySelector('[data-ldg-id="' + it.id + '"]')) {
          var badge = state.type === 'apartment' ? ((it.rooms || 2) + '-комн.') : ((it.stars || 4) + ' ★');
          var card = document.createElement('div');
          card.className = 'amaras-cat-tour-card amaras-ldg-card';
          card.setAttribute('data-ldg-id', it.id);
          card.innerHTML =
            '<div class="amaras-cat-card-thumb">' +
              '<img src="' + esc(it.image || 'assets/lodging/hotel-1.jpg') + '" alt="' + esc(it.title) + '" class="amaras-cat-card-img" loading="lazy" width="600" height="400" />' +
              '<span class="amaras-cat-card-badge">' + esc(badge) + '</span>' +
              '<span class="amaras-ldg-score">★ 5.0</span>' +
            '</div>' +
            '<div class="amaras-cat-card-body">' +
              '<h3 class="amaras-cat-card-title">' + esc(it.title) + '</h3>' +
              '<p class="amaras-cat-card-desc">' + esc(it.desc || '') + '</p>' +
              '<div class="amaras-cat-card-route"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>' + esc(it.loc || '') + '</span></div>' +
              '<ul class="amaras-cat-card-features"><li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#586EFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + esc(it.feat || '') + '</span></li></ul>' +
              '<div class="amaras-ldg-card-pricing">' +
                '<div class="amaras-ldg-night-row"><strong class="amaras-ldg-night-price" data-base-price="' + (it.pricePerNightAmd || 35000) + '">' + formatMoney(it.pricePerNightAmd || 35000) + '</strong><span class="amaras-ldg-per-night">/ ночь</span></div>' +
                '<div class="amaras-ldg-total-row"><span class="amaras-ldg-nights-label"></span><strong class="amaras-ldg-total-price"></strong></div>' +
              '</div>' +
              '<div class="amaras-ldg-card-actions">' +
                '<button type="button" class="amaras-ldg-btn-cart" onclick="addLodgingToCart(\'' + esc(it.id) + '\')" data-i18n="ldg_btn_cart">В корзину</button>' +
                '<a href="https://wa.me/37499250525" target="_blank" rel="noopener" class="amaras-ldg-wa-btn" data-i18n="ldg_btn_wa">WhatsApp</a>' +
              '</div>' +
            '</div>';
          grid.insertBefore(card, grid.firstChild);
        }
      });

      // Mark busy items
      targetArr.forEach(function (it) {
        var st = (ops[it.id] && ops[it.id].status) || 'available';
        var card = grid.querySelector('[data-ldg-id="' + it.id + '"]');
        if (!card) return;
        var thumb = card.querySelector('.amaras-cat-card-thumb');
        var oldBadge = card.querySelector('.amaras-ops-busy-badge');
        var cartBtn = card.querySelector('.amaras-ldg-btn-cart');
        if (st === 'busy') {
          if (thumb && !oldBadge) {
            var b = document.createElement('span');
            b.className = 'amaras-ops-busy-badge';
            b.textContent = 'Нет мест / Занято';
            b.style.cssText = 'position:absolute;top:12px;left:12px;z-index:4;background:#DC2626;color:#fff;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;';
            thumb.appendChild(b);
          }
          if (cartBtn) { cartBtn.disabled = true; cartBtn.style.opacity = '0.45'; cartBtn.style.pointerEvents = 'none'; }
        } else {
          if (oldBadge) oldBadge.remove();
          if (cartBtn) { cartBtn.disabled = false; cartBtn.style.opacity = ''; cartBtn.style.pointerEvents = ''; }
        }
      });
    } catch (e) {}
  }

  function init() {
    if (typeof document === 'undefined') return;
    var grid = document.getElementById('lodgingGrid');
    if (!grid) return;

    state.type = grid.getAttribute('data-lodging-type') || 'hotel';
    applyCmsLodgingOverrides();
    applyStaffLodgingSync();
    state.checkIn = isoOffset(1);
    state.checkOut = isoOffset(4);
    state.adults = 2;
    state.children = 0;
    state.infants = 0;
    state.guests = 2;

    var inEl = document.getElementById('ldgCheckIn');
    var outEl = document.getElementById('ldgCheckOut');

    if (inEl) {
      inEl.value = state.checkIn;
      inEl.min = isoOffset(0);
      inEl.addEventListener('change', function () {
        state.checkIn = inEl.value || isoOffset(1);
        if (outEl && outEl.value <= state.checkIn) {
          var next = new Date(state.checkIn);
          next.setDate(next.getDate() + 1);
          outEl.value = next.getFullYear() + '-' + String(next.getMonth() + 1).padStart(2, '0') + '-' + String(next.getDate()).padStart(2, '0');
          state.checkOut = outEl.value;
        }
        renderCards();
      });
    }
    if (outEl) {
      outEl.value = state.checkOut;
      outEl.min = isoOffset(1);
      outEl.addEventListener('change', function () {
        state.checkOut = outEl.value || isoOffset(4);
        renderCards();
      });
    }

    mountEnhancements();
    global.addEventListener('amarasCurrencyChanged', renderCards);
    global.addEventListener('amarasLangChanged', renderCards);
    renderCards();
  }

  global.AmarasLodgingStage4 = {
    HOTELS: HOTELS,
    APARTMENTS: APARTMENTS,
    calcNights: calcNights,
    calcLodgingTotal: calcLodgingTotal,
    filterLodgingItems: filterLodgingItems,
    setLodgingFilter: setLodgingFilter,
    addLodgingToCart: addLodgingToCart,
    openLodgingQuickView: openLodgingQuickView,
    closeLodgingQuickView: closeLodgingQuickView,
    toggleLodgingMap: toggleLodgingMap,
    stepLodgingGuest: stepLodgingGuest,
    shareLodgingPage: shareLodgingPage,
    onLangChange: renderCards,
    state: state
  };

  global.setLodgingFilter = setLodgingFilter;
  global.addLodgingToCart = addLodgingToCart;
  global.openLodgingQuickView = openLodgingQuickView;
  global.closeLodgingQuickView = closeLodgingQuickView;
  global.toggleLodgingMap = toggleLodgingMap;
  global.stepLodgingGuest = stepLodgingGuest;
  global.shareLodgingPage = shareLodgingPage;
  global.toggleLodgingFaq = toggleLodgingFaq;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
