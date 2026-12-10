/**
 * Amaras Tour — Stage 4 Lodging Catalog Controller (armenia-hotels.html & armenia-apartments.html)
 * - N-night stay calculator + city/stars (hotels) and district/rooms (apartments) filters
 * - Unified Cart integration (100% online checkout via Apple Pay / Google Pay / Cards)
 * - Strict rules: Ratings ALWAYS 5.0, ZERO reviews or review counts, ZERO guides list
 */
(function (global) {
  'use strict';

  var HOTELS = [
    { id: 'htl_1', city: 'yerevan', stars: 5, pricePerNightAmd: 78000, image: 'assets/lodging/hotel-1.jpg', titleKey: 'htl_1_title', descKey: 'htl_1_desc', locKey: 'htl_1_loc', featKey: 'htl_1_feat' },
    { id: 'htl_2', city: 'yerevan', stars: 4, pricePerNightAmd: 46000, image: 'assets/lodging/hotel-2.jpg', titleKey: 'htl_2_title', descKey: 'htl_2_desc', locKey: 'htl_2_loc', featKey: 'htl_2_feat' },
    { id: 'htl_3', city: 'dilijan', stars: 5, pricePerNightAmd: 68000, image: 'assets/lodging/hotel-3.jpg', titleKey: 'htl_3_title', descKey: 'htl_3_desc', locKey: 'htl_3_loc', featKey: 'htl_3_feat' },
    { id: 'htl_4', city: 'tsaghkadzor', stars: 4, pricePerNightAmd: 44000, image: 'assets/lodging/hotel-4.jpg', titleKey: 'htl_4_title', descKey: 'htl_4_desc', locKey: 'htl_4_loc', featKey: 'htl_4_feat' },
    { id: 'htl_5', city: 'sevan', stars: 4, pricePerNightAmd: 42000, image: 'assets/lodging/hotel-5.jpg', titleKey: 'htl_5_title', descKey: 'htl_5_desc', locKey: 'htl_5_loc', featKey: 'htl_5_feat' },
    { id: 'htl_6', city: 'jermuk', stars: 4, pricePerNightAmd: 54000, image: 'assets/lodging/hotel-6.jpg', titleKey: 'htl_6_title', descKey: 'htl_6_desc', locKey: 'htl_6_loc', featKey: 'htl_6_feat' }
  ];

  var APARTMENTS = [
    { id: 'apt_1', district: 'cascade', rooms: 2, pricePerNightAmd: 42000, image: 'assets/lodging/apt-1.jpg', titleKey: 'apt_1_title', descKey: 'apt_1_desc', locKey: 'apt_1_loc', featKey: 'apt_1_feat' },
    { id: 'apt_2', district: 'republic', rooms: 1, pricePerNightAmd: 29000, image: 'assets/lodging/apt-2.jpg', titleKey: 'apt_2_title', descKey: 'apt_2_desc', locKey: 'apt_2_loc', featKey: 'apt_2_feat' },
    { id: 'apt_3', district: 'center', rooms: 3, pricePerNightAmd: 56000, image: 'assets/lodging/apt-3.jpg', titleKey: 'apt_3_title', descKey: 'apt_3_desc', locKey: 'apt_3_loc', featKey: 'apt_3_feat' },
    { id: 'apt_4', district: 'saryan', rooms: 1, pricePerNightAmd: 32000, image: 'assets/lodging/apt-4.jpg', titleKey: 'apt_4_title', descKey: 'apt_4_desc', locKey: 'apt_4_loc', featKey: 'apt_4_feat' },
    { id: 'apt_5', district: 'center', rooms: 3, pricePerNightAmd: 72000, image: 'assets/lodging/apt-5.jpg', titleKey: 'apt_5_title', descKey: 'apt_5_desc', locKey: 'apt_5_loc', featKey: 'apt_5_feat' },
    { id: 'apt_6', district: 'cascade', rooms: 2, pricePerNightAmd: 39000, image: 'assets/lodging/apt-6.jpg', titleKey: 'apt_6_title', descKey: 'apt_6_desc', locKey: 'apt_6_loc', featKey: 'apt_6_feat' }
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
      addCart: 'Զամբյուղ',
      addedCart: 'Ավելացվեց զամբյուղում:',
      waBook: 'WhatsApp',
      waMsg: 'Բարև Ձեզ: Ցանկանում եմ ամրագրել կացություն Amaras Tour-ում՝'
    }
  };

  var state = {
    type: 'hotel', // 'hotel' | 'apartment'
    checkIn: '',
    checkOut: '',
    guests: 2,
    cityFilter: 'all',
    starsFilter: 'all',
    districtFilter: 'all',
    roomsFilter: 'all'
  };

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    return (l === 'ENG' || l === 'HY') ? l : 'RU';
  }

  function getDict(lang) {
    return (global.AMARAS_I18N && global.AMARAS_I18N[lang || getLang()]) || {};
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

  function filterLodgingItems(items, opts) {
    var list = Array.isArray(items) ? items : [];
    var f = opts || {};
    return list.filter(function (item) {
      if (f.city && f.city !== 'all' && item.city !== f.city) return false;
      if (f.stars && f.stars !== 'all' && String(item.stars) !== String(f.stars)) return false;
      if (f.district && f.district !== 'all' && item.district !== f.district) return false;
      if (f.rooms && f.rooms !== 'all') {
        if (f.rooms === '3+' ? item.rooms < 3 : String(item.rooms) !== String(f.rooms)) return false;
      }
      return true;
    });
  }

  function renderCards() {
    if (typeof document === 'undefined') return;
    var grid = document.getElementById('lodgingGrid');
    if (!grid) return;

    var lang = getLang();
    var dict = getDict(lang);
    var txt = LODGING_TEXT[lang] || LODGING_TEXT.RU;
    var nights = calcNights(state.checkIn, state.checkOut);
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var filtered = filterLodgingItems(source, {
      city: state.cityFilter,
      stars: state.starsFilter,
      district: state.districtFilter,
      rooms: state.roomsFilter
    });

    var countBadge = document.getElementById('lodgingCountBadge');
    if (countBadge) {
      countBadge.textContent = txt.nightsWord(nights) + ' • ' + state.guests + ' ' + txt.guestsShort + ' • ' + filtered.length;
    }

    var cards = grid.querySelectorAll('.amaras-ldg-card');
    cards.forEach(function (card) {
      var id = card.getAttribute('data-ldg-id');
      var item = source.find(function (x) { return x.id === id; });
      if (!item) return;

      var visible = filtered.some(function (x) { return x.id === id; });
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

      var title = dict[item.titleKey] || card.querySelector('.amaras-cat-card-title')?.textContent || id;
      var loc = dict[item.locKey] || card.querySelector('.amaras-cat-card-route span')?.textContent || '';
      var waBtn = card.querySelector('.amaras-ldg-wa-btn');
      if (waBtn) {
        var waText = [
          txt.waMsg,
          title + (loc ? (' (' + loc + ')') : ''),
          state.checkIn + ' → ' + state.checkOut + ' (' + txt.nightsWord(nights) + ')',
          state.guests + ' ' + txt.guestsShort,
          txt.totalFor + ' ' + txt.nightsWord(nights) + ': ' + formatMoney(totalAmd)
        ].join('\n');
        waBtn.href = 'https://wa.me/37499250525?text=' + encodeURIComponent(waText);
      }
    });

    if (typeof global.updatePageCurrencyDisplay === 'function') {
      global.updatePageCurrencyDisplay();
    }
  }

  function addLodgingToCart(id) {
    var source = (state.type === 'apartment') ? APARTMENTS : HOTELS;
    var item = source.find(function (x) { return x.id === id; });
    if (!item) return;

    var lang = getLang();
    var dict = getDict(lang);
    var txt = LODGING_TEXT[lang] || LODGING_TEXT.RU;
    var nights = calcNights(state.checkIn, state.checkOut);
    var totalAmd = calcLodgingTotal(item.pricePerNightAmd, nights);
    var title = dict[item.titleKey] || id;
    var loc = dict[item.locKey] || '';
    var metaNote = state.checkIn + ' → ' + state.checkOut + ' (' + txt.nightsWord(nights) + ', ' + state.guests + ' ' + txt.guestsShort + ')';

    if (typeof global.addToCart === 'function') {
      global.addToCart({
        id: item.id,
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

    if (btnEl && btnEl.parentElement) {
      btnEl.parentElement.querySelectorAll('.amaras-ldg-pill').forEach(function (p) {
        p.classList.toggle('is-active', p === btnEl);
      });
    }
    renderCards();
  }

  function init() {
    if (typeof document === 'undefined') return;
    var grid = document.getElementById('lodgingGrid');
    if (!grid) return;

    state.type = grid.getAttribute('data-lodging-type') || 'hotel';
    state.checkIn = isoOffset(1);
    state.checkOut = isoOffset(4);
    state.guests = 2;

    var inEl = document.getElementById('ldgCheckIn');
    var outEl = document.getElementById('ldgCheckOut');
    var guestEl = document.getElementById('ldgGuests');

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
    if (guestEl) {
      guestEl.addEventListener('change', function () {
        state.guests = Math.max(1, parseInt(guestEl.value, 10) || 2);
        renderCards();
      });
    }

    global.addEventListener('amarasCurrencyChanged', renderCards);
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
    onLangChange: renderCards,
    state: state
  };

  global.setLodgingFilter = setLodgingFilter;
  global.addLodgingToCart = addLodgingToCart;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
