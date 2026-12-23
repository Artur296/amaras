/**
 * Amaras Tour — Stage 2 Interactive Modules
 * 1) Group Tours Schedule & Date Range Filter (tours-group.html, tours-group-mini.html, tours-group-standard.html)
 * 2) Individual Tours Dynamic Price Calculator (tours-individual.html)
 */
(function (global) {
  'use strict';

  var GUIDE_FEE_AMD = 25000;

  var VEHICLE_CLASSES = [
    {
      id: 'standard',
      mult: 1.0,
      names: { RU: 'Стандарт', ENG: 'Standard', HY: 'Ստանդարտ' }
    },
    {
      id: 'comfort',
      mult: 1.25,
      names: { RU: 'Комфорт', ENG: 'Comfort', HY: 'Կոմֆորտ' }
    },
    {
      id: 'premium',
      mult: 1.7,
      names: { RU: 'Премиум', ENG: 'Premium', HY: 'Պրեմիում' }
    }
  ];

  var VEHICLE_TIERS = [
    {
      id: 'sedan',
      min: 1,
      max: 3,
      mult: 1.0,
      names: { RU: '1–3 чел.', ENG: '1–3 pax', HY: '1–3 անձ' },
      typeNames: { RU: 'Седан', ENG: 'Sedan', HY: 'Սեդան', FR: 'Berline', DE: 'Limousine', IT: 'Berlina', ES: 'Sedán' }
    },
    {
      id: 'minivan',
      min: 4,
      max: 6,
      mult: 1.35,
      names: { RU: '4–6 чел.', ENG: '4–6 pax', HY: '4–6 անձ' },
      typeNames: { RU: 'Минивэн', ENG: 'Minivan', HY: 'Մինիվեն', FR: 'Minivan', DE: 'Minivan', IT: 'Minivan', ES: 'Minivan' }
    },
    {
      id: 'minibus',
      min: 7,
      max: 14,
      mult: 1.85,
      names: { RU: '7–14 чел.', ENG: '7–14 pax', HY: '7–14 անձ' },
      typeNames: { RU: 'Микроавтобус', ENG: 'Minibus', HY: 'Միկրոավտոբուս', FR: 'Minibus', DE: 'Minibus', IT: 'Minibus', ES: 'Minibús' }
    },
    {
      id: 'bus',
      min: 15,
      max: 18,
      mult: 2.35,
      names: { RU: '15–18 чел.', ENG: '15–18 pax', HY: '15–18 անձ' },
      typeNames: { RU: 'Автобус', ENG: 'Coach Bus', HY: 'Ավտոբուս', FR: 'Autocar', DE: 'Reisebus', IT: 'Autobus', ES: 'Autobús' }
    }
  ];

  var GUIDE_LANGUAGES = [
    { code: 'HY', names: { RU: 'Армянский', ENG: 'Armenian', HY: 'Հայերեն', FR: 'Arménien', DE: 'Armenisch', IT: 'Armeno', ES: 'Armenio' } },
    { code: 'ENG', names: { RU: 'Английский', ENG: 'English', HY: 'Անգլերեն', FR: 'Anglais', DE: 'Englisch', IT: 'Inglese', ES: 'Inglés' } },
    { code: 'RU', names: { RU: 'Русский', ENG: 'Russian', HY: 'Ռուսերեն', FR: 'Russe', DE: 'Russisch', IT: 'Russo', ES: 'Ruso' } },
    { code: 'FR', names: { RU: 'Французский', ENG: 'French', HY: 'Ֆրանսերեն', FR: 'Français', DE: 'Französisch', IT: 'Francese', ES: 'Francés' } },
    { code: 'DE', names: { RU: 'Немецкий', ENG: 'German', HY: 'Գերմաներեն', FR: 'Allemand', DE: 'Deutsch', IT: 'Tedesco', ES: 'Alemán' } },
    { code: 'NL', names: { RU: 'Голландский', ENG: 'Dutch', HY: 'Հոլանդերեն', FR: 'Néerlandais', DE: 'Niederländisch', IT: 'Olandese', ES: 'Neerlandés' } },
    { code: 'ZH', names: { RU: 'Китайский', ENG: 'Chinese', HY: 'Չինարեն', FR: 'Chinois', DE: 'Chinesisch', IT: 'Cinese', ES: 'Chino' } },
    { code: 'FA', names: { RU: 'Персидский', ENG: 'Persian', HY: 'Պարսկերեն', FR: 'Persan', DE: 'Persisch', IT: 'Persiano', ES: 'Persa' } },
    { code: 'IT', names: { RU: 'Итальянский', ENG: 'Italian', HY: 'Իտալերեն', FR: 'Italien', DE: 'Italienisch', IT: 'Italiano', ES: 'Italiano' } },
    { code: 'AR', names: { RU: 'Арабский', ENG: 'Arabic', HY: 'Արաբերեն', FR: 'Arabe', DE: 'Arabisch', IT: 'Arabo', ES: 'Árabe' } }
  ];

  var STAGE2_I18N = {
    RU: {
      dateFrom: 'С даты',
      dateTo: 'По дату',
      clearDates: 'Сбросить',
      durAll: 'Все',
      durHalf: 'Полдня (4–6 ч.)',
      durFull: 'Полный день (7–14 ч.)',
      viewCards: 'Карточки',
      viewSchedule: 'Недельный график',
      dayShortMonFirst: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      dayFull: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
      daily: 'Ежедневно',
      departure: 'Выезд',
      allWeek: 'Вся неделя',
      openTour: 'Открыть тур',
      noDepartures: 'На выбранные даты и фильтры выездов не найдено',
      resetFilters: 'Сбросить фильтры',
      foundCount: function (n) {
        var w = n === 1 ? 'предложение' : (n >= 2 && n <= 4 ? 'предложения' : 'предложений');
        return 'Найдено ' + n + ' ' + w;
      },
      paxTitle: 'Количество человек',
      paxHint: 'Учитывайте также детей и младенцев',
      vehicleTitle: 'Класс автомобиля',
      guideTitle: 'Услуги гида',
      guideNone: 'Без гида',
      guideRu: 'Русский',
      guideEng: 'English',
      guideHy: 'Հայերեն',
      guideNoneNote: 'Водитель без гида',
      guideIncludedPrefix: 'Профессиональный гид: +',
      paxShort: 'чел.',
      perTour: 'за тур',
      perPerson: '/ чел.',
      guideLabelShort: 'Гид',
      addCart: 'В корзину',
      addedCart: 'Добавлено',
      bookBtn: 'Забронировать'
    },
    ENG: {
      dateFrom: 'From date',
      dateTo: 'To date',
      clearDates: 'Clear',
      durAll: 'All',
      durHalf: 'Half day (4–6h)',
      durFull: 'Full day (7–14h)',
      viewCards: 'Cards',
      viewSchedule: 'Weekly schedule',
      dayShortMonFirst: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      dayFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daily: 'Daily',
      departure: 'Departure',
      allWeek: 'All week',
      openTour: 'View tour',
      noDepartures: 'No departures match the selected dates or filters',
      resetFilters: 'Reset filters',
      foundCount: function (n) {
        return 'Found ' + n + ' tour' + (n === 1 ? '' : 's');
      },
      paxTitle: 'Number of travelers',
      paxHint: 'Include children and infants',
      vehicleTitle: 'Vehicle class',
      guideTitle: 'Guide service',
      guideNone: 'No guide',
      guideRu: 'Russian',
      guideEng: 'English',
      guideHy: 'Armenian',
      guideNoneNote: 'Driver only (no guide)',
      guideIncludedPrefix: 'Licensed guide: +',
      paxShort: 'pax',
      perTour: 'per tour',
      perPerson: '/ person',
      guideLabelShort: 'Guide',
      addCart: 'Add to cart',
      addedCart: 'Added',
      bookBtn: 'Book now'
    },
    HY: {
      dateFrom: 'Սկսած',
      dateTo: 'Մինչև',
      clearDates: 'Մաքրել',
      durAll: 'Բոլորը',
      durHalf: 'Կես օր (4–6 ժ.)',
      durFull: 'Ամբողջ օր (7–14 ժ.)',
      viewCards: 'Քարտեր',
      viewSchedule: 'Շաբաթական գրաֆիկ',
      dayShortMonFirst: ['Կիր', 'Երկ', 'Երք', 'Չոր', 'Հնգ', 'Ուրբ', 'Շաբ'],
      dayFull: ['Կիրակի', 'Երկուշաբթի', 'Երեքշաբթի', 'Չորեքշաբթի', 'Հինգշաբթի', 'Ուրբաթ', 'Շաբաթ'],
      daily: 'Ամեն օր',
      departure: 'Մեկնում',
      allWeek: 'Ամբողջ շաբաթը',
      openTour: 'Բացել տուրը',
      noDepartures: 'Ընտրված օրերով և զտիչներով մեկնումներ չեն գտնվել',
      resetFilters: 'Վերականգնել զտիչները',
      foundCount: function (n) {
        return 'Գտնվել է ' + n + ' առաջարկ';
      },
      paxTitle: 'Մասնակիցների քանակը',
      paxHint: 'Ներառեք նաև երեխաներին և մանուկներին',
      vehicleTitle: 'Մեքենայի դասը',
      guideTitle: 'Գիդի ծառայություն',
      guideNone: 'Առանց գիդի',
      guideRu: 'Ռուսերեն',
      guideEng: 'Անգլերեն',
      guideHy: 'Հայերեն',
      guideNoneNote: 'Միայն վարորդ (առանց գիդի)',
      guideIncludedPrefix: 'Մասնագետ գիդ՝ +',
      paxShort: 'անձ',
      perTour: 'տուրի համար',
      perPerson: '/ անձ',
      guideLabelShort: 'Գիդ',
      addCart: 'Զամբյուղ',
      addedCart: 'Ավելացված է',
      bookBtn: 'Ամրագրել'
    }
  };

  function getLang() {
    var l = (global.currentLang || (typeof localStorage !== 'undefined' && localStorage.getItem('amaras_preferred_lang')) || 'RU').toUpperCase();
    return STAGE2_I18N[l] ? l : 'RU';
  }

  function getStrings(lang) {
    return STAGE2_I18N[lang || getLang()] || STAGE2_I18N.RU;
  }

  function formatMoney(amd) {
    var val = Math.round(Number(amd) || 0);
    if (typeof global.formatPrice === 'function') {
      return global.formatPrice(val);
    }
    return String(val).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ֏';
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatLocalIso(dt) {
    return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
  }

  function parseLocalIso(str) {
    if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
    var parts = str.split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    var dt = new Date(y, m, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m || dt.getDate() !== d) return null;
    return dt;
  }

  function parseDaysAttr(str) {
    if (!str) return [0, 1, 2, 3, 4, 5, 6];
    var seen = {};
    var out = [];
    String(str).split(',').forEach(function (part) {
      var n = parseInt(part.trim(), 10);
      if (!isNaN(n) && n >= 0 && n <= 6 && !seen[n]) {
        seen[n] = true;
        out.push(n);
      }
    });
    return out.length ? out : [0, 1, 2, 3, 4, 5, 6];
  }

  function getWeekdaysInRange(fromStr, toStr) {
    var a = parseLocalIso(fromStr);
    var b = parseLocalIso(toStr);
    if (!a && !b) return null;
    if (a && !b) b = new Date(a.getFullYear(), a.getMonth(), a.getDate());
    if (!a && b) a = new Date(b.getFullYear(), b.getMonth(), b.getDate());
    if (b.getTime() < a.getTime()) {
      var tmp = a;
      a = b;
      b = tmp;
    }
    var diffDays = Math.round((b.getTime() - a.getTime()) / 86400000);
    if (diffDays >= 6) {
      return [0, 1, 2, 3, 4, 5, 6];
    }
    var days = [];
    var seen = {};
    for (var i = 0; i <= diffDays; i++) {
      var cur = new Date(a.getFullYear(), a.getMonth(), a.getDate() + i);
      var w = cur.getDay();
      if (!seen[w]) {
        seen[w] = true;
        days.push(w);
      }
    }
    return days;
  }

  function getNextMatchingDate(daysArr, fromStr) {
    var allowed = Array.isArray(daysArr) && daysArr.length ? daysArr : [0, 1, 2, 3, 4, 5, 6];
    var start = parseLocalIso(fromStr);
    if (!start) {
      var now = new Date();
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    }
    for (var i = 0; i < 7; i++) {
      var candidate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      if (allowed.indexOf(candidate.getDay()) !== -1) {
        return formatLocalIso(candidate);
      }
    }
    return formatLocalIso(start);
  }

  function filterGroupTourItem(cardData, filters) {
    var f = filters || {};
    var slug = (f.attractionSlug || 'all').toLowerCase();
    var attrs = (cardData.attractions || '').toLowerCase();
    var txt = (cardData.text || '').toLowerCase();
    var attrOk = slug === 'all' || attrs.indexOf(slug) !== -1 || txt.indexOf(slug.replace(/-/g, ' ')) !== -1;
    if (!attrOk) return false;

    var fDur = f.durationType || 'all';
    if (fDur !== 'all' && (cardData.durationType || 'full') !== fDur) {
      return false;
    }

    var weekdays = getWeekdaysInRange(f.dateFrom || '', f.dateTo || '');
    if (weekdays !== null) {
      var cardDays = Array.isArray(cardData.days) && cardData.days.length ? cardData.days : [0, 1, 2, 3, 4, 5, 6];
      var dayHit = cardDays.some(function (d) {
        return weekdays.indexOf(d) !== -1;
      });
      if (!dayHit) return false;
    }
    return true;
  }

  function formatDaysLabel(daysArr, departureTime, lang) {
    var s = getStrings(lang);
    var dep = departureTime || '09:00';
    if (daysArr.length === 7) {
      return s.daily + ' • ' + dep;
    }
    var monOrder = [1, 2, 3, 4, 5, 6, 0];
    var names = monOrder
      .filter(function (d) { return daysArr.indexOf(d) !== -1; })
      .map(function (d) { return s.dayShortMonFirst[d]; });
    return names.join(', ') + ' • ' + dep;
  }

  function getVehicleTier(pax) {
    var count = Math.max(1, Math.min(18, parseInt(pax, 10) || 1));
    for (var i = 0; i < VEHICLE_TIERS.length; i++) {
      var tier = VEHICLE_TIERS[i];
      if (count >= tier.min && count <= tier.max) return tier;
    }
    return VEHICLE_TIERS[VEHICLE_TIERS.length - 1];
  }

  function getVehicleClassObj(clsId) {
    var target = (clsId || 'standard').toLowerCase();
    for (var i = 0; i < VEHICLE_CLASSES.length; i++) {
      if (VEHICLE_CLASSES[i].id === target) return VEHICLE_CLASSES[i];
    }
    return VEHICLE_CLASSES[0];
  }

  function calcPrivateTourPrice(baseSedanAmd, pax, guideOption, vehicleClass) {
    var count = Math.max(1, Math.min(18, parseInt(pax, 10) || 1));
    var base = Math.max(0, Number(baseSedanAmd) || 0);
    var tier = getVehicleTier(count);
    var vClass = getVehicleClassObj(vehicleClass);
    var vehicleAmd = Math.round((base * tier.mult * vClass.mult) / 500) * 500;
    var gOpt = guideOption || 'none';
    var guideAmd = gOpt !== 'none' ? GUIDE_FEE_AMD : 0;
    var totalAmd = vehicleAmd + guideAmd;
    var perPersonAmd = Math.round(totalAmd / count);
    return {
      pax: count,
      tier: tier,
      vehicleClass: vClass,
      vehicleAmd: vehicleAmd,
      guideAmd: guideAmd,
      totalAmd: totalAmd,
      perPersonAmd: perPersonAmd,
      guideOption: gOpt
    };
  }

  function escHtml(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function extractCardSnapshot(card, preferredDate) {
    var titleEl = card.querySelector('.amaras-cat-card-title, h3');
    var descEl = card.querySelector('.amaras-cat-card-desc');
    var priceEl = card.querySelector('.amaras-cat-card-price-val');
    var imgEl = card.querySelector('img');
    var durEl = card.querySelector('.amaras-cat-card-duration');
    var routeEl = card.querySelector('.amaras-cat-card-feature-item span');

    var title = titleEl ? titleEl.textContent.trim() : 'Экскурсионный тур';
    var priceAmd = priceEl ? (parseInt(priceEl.getAttribute('data-base-price') || '', 10) || 12000) : 12000;
    var tourId = card.getAttribute('data-tour-id') ||
      card.id ||
      title.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, '-').replace(/^-|-$/g, '');
    var currentFile = (global.location && global.location.pathname ? global.location.pathname.split('/').pop() : '') || 'tours-group.html';

    return {
      id: tourId,
      title: title,
      shortDescription: descEl ? descEl.textContent.trim() : '',
      priceAmd: priceAmd,
      images: [imgEl ? (imgEl.getAttribute('src') || 'assets/hero/tour-1-khorvirap.webp') : 'assets/hero/tour-1-khorvirap.webp'],
      duration: durEl ? durEl.textContent.trim() : '8–9 ч.',
      route: routeEl ? routeEl.textContent.trim() : 'Ереван',
      departureTime: card.getAttribute('data-departure') || '09:00',
      preferredDate: preferredDate || card.getAttribute('data-preferred-date') || '',
      preferredGuideLang: card.getAttribute('data-preferred-guide') || '',
      rating: '5.0',
      reviews: '',
      sourceUrl: currentFile
    };
  }

  function initGroupSchedule() {
    var bar = document.getElementById('amarasGroupScheduleBar');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    var weeklyBox = document.getElementById('amarasWeeklySchedule');
    if (!bar || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.amaras-cat-tour-card'));
    var dateFromInp = document.getElementById('groupDateFrom');
    var dateToInp = document.getElementById('groupDateTo');
    var clearDatesBtn = document.getElementById('groupClearDates');
    var durationChips = Array.prototype.slice.call(bar.querySelectorAll('.amaras-sched-chip[data-duration]'));
    var viewButtons = Array.prototype.slice.call(bar.querySelectorAll('.amaras-view-btn[data-view]'));

    var todayIso = formatLocalIso(new Date());
    if (dateFromInp) dateFromInp.min = todayIso;
    if (dateToInp) dateToInp.min = todayIso;

    var state = {
      dateFrom: '',
      dateTo: '',
      durationType: 'all',
      viewMode: 'cards',
      activeScheduleDay: 'all'
    };

    cards.forEach(function (card) {
      var body = card.querySelector('.amaras-cat-card-body');
      var features = body ? body.querySelector('.amaras-cat-card-features') : null;
      if (body && features && !card.querySelector('.amaras-card-schedule-pill')) {
        var pill = document.createElement('div');
        pill.className = 'amaras-card-schedule-pill';
        body.insertBefore(pill, features);
      }
    });

    function updateStaticLabels() {
      var lang = getLang();
      var s = getStrings(lang);

      var lblFrom = document.getElementById('groupDateFromLabel');
      var lblTo = document.getElementById('groupDateToLabel');
      if (lblFrom) lblFrom.textContent = s.dateFrom;
      if (lblTo) lblTo.textContent = s.dateTo;
      if (clearDatesBtn) clearDatesBtn.textContent = s.clearDates;

      durationChips.forEach(function (btn) {
        var dt = btn.getAttribute('data-duration');
        if (dt === 'all') btn.textContent = s.durAll;
        else if (dt === 'half') btn.textContent = s.durHalf;
        else if (dt === 'full') btn.textContent = s.durFull;
      });

      viewButtons.forEach(function (btn) {
        var vm = btn.getAttribute('data-view');
        var span = btn.querySelector('.amaras-view-btn-label');
        if (span) span.textContent = vm === 'schedule' ? s.viewSchedule : s.viewCards;
      });

      cards.forEach(function (card) {
        var pill = card.querySelector('.amaras-card-schedule-pill');
        if (pill) {
          var days = parseDaysAttr(card.getAttribute('data-days'));
          var dep = card.getAttribute('data-departure') || '09:00';
          pill.textContent = formatDaysLabel(days, dep, lang);
        }
      });
    }

    function getScheduleWeekDates() {
      var base = parseLocalIso(state.dateFrom);
      if (!base) {
        var now = new Date();
        var mondayOffset = (now.getDay() + 6) % 7;
        base = new Date(now.getFullYear(), now.getMonth(), now.getDate() - mondayOffset);
      }
      var list = [];
      for (var i = 0; i < 7; i++) {
        var dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
        list.push({
          date: dt,
          iso: formatLocalIso(dt),
          weekday: dt.getDay(),
          ddmm: pad2(dt.getDate()) + '.' + pad2(dt.getMonth() + 1)
        });
      }
      return list;
    }

    function renderWeeklySchedule(matchingCards) {
      if (!weeklyBox) return;
      var lang = getLang();
      var s = getStrings(lang);
      var weekDates = getScheduleWeekDates();
      var filterRangeDays = getWeekdaysInRange(state.dateFrom, state.dateTo);

      var dayGroups = weekDates.map(function (wd) {
        var inRange = filterRangeDays === null || filterRangeDays.indexOf(wd.weekday) !== -1;
        var items = [];
        if (inRange) {
          matchingCards.forEach(function (card) {
            var cardDays = parseDaysAttr(card.getAttribute('data-days'));
            if (cardDays.indexOf(wd.weekday) !== -1) {
              var snap = extractCardSnapshot(card, wd.iso);
              items.push({ card: card, snap: snap });
            }
          });
          items.sort(function (a, b) {
            return (a.snap.departureTime || '09:00').localeCompare(b.snap.departureTime || '09:00');
          });
        }
        return {
          iso: wd.iso,
          weekday: wd.weekday,
          ddmm: wd.ddmm,
          inRange: inRange,
          items: items
        };
      });

      var totalDepartures = dayGroups.reduce(function (sum, g) { return sum + g.items.length; }, 0);
      if (totalDepartures === 0) {
        weeklyBox.innerHTML =
          '<div class="amaras-attr-empty-card">' +
          '<p class="amaras-attr-empty-p">' + escHtml(s.noDepartures) + '</p>' +
          '<button type="button" class="amaras-attr-reset-btn" id="schedResetAllBtn">' + escHtml(s.resetFilters) + '</button>' +
          '</div>';
        var resetEmptyBtn = document.getElementById('schedResetAllBtn');
        if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetAllFilters);
        return;
      }

      var tabsHtml = '<div class="amaras-sched-day-tabs" role="tablist">' +
        '<button type="button" class="amaras-sched-day-tab' + (state.activeScheduleDay === 'all' ? ' is-active' : '') + '" data-sched-day="all">' +
        '<span>' + escHtml(s.allWeek) + '</span>' +
        '<span class="amaras-sched-tab-count">' + totalDepartures + '</span>' +
        '</button>';

      dayGroups.forEach(function (g) {
        var dayKey = String(g.weekday);
        tabsHtml +=
          '<button type="button" class="amaras-sched-day-tab' + (state.activeScheduleDay === dayKey ? ' is-active' : '') + (g.items.length === 0 ? ' is-empty' : '') + '" data-sched-day="' + dayKey + '">' +
          '<span>' + escHtml(s.dayShortMonFirst[g.weekday]) + ' ' + escHtml(g.ddmm) + '</span>' +
          '<span class="amaras-sched-tab-count">' + g.items.length + '</span>' +
          '</button>';
      });
      tabsHtml += '</div>';

      var sectionsHtml = '';
      var cardRefMap = {};
      var idxCounter = 0;

      dayGroups.forEach(function (g) {
        if (state.activeScheduleDay !== 'all' && state.activeScheduleDay !== String(g.weekday)) return;
        if (g.items.length === 0) return;

        sectionsHtml += '<div class="amaras-sched-day-section">';
        sectionsHtml += '<div class="amaras-sched-day-header">' +
          '<h3>' + escHtml(s.dayFull[g.weekday]) + '</h3>' +
          '<span class="amaras-sched-day-date">' + escHtml(g.ddmm) + '</span>' +
          '</div>';

        sectionsHtml += '<div class="amaras-sched-day-list">';
        g.items.forEach(function (entry) {
          var rowKey = 'row_' + (++idxCounter);
          cardRefMap[rowKey] = { card: entry.card, dateIso: g.iso, snap: entry.snap };

          sectionsHtml +=
            '<div class="amaras-sched-item" data-row-key="' + rowKey + '">' +
              '<div class="amaras-sched-time-badge">' + escHtml(entry.snap.departureTime) + '</div>' +
              '<img class="amaras-sched-thumb" src="' + escHtml(entry.snap.images[0]) + '" alt="' + escHtml(entry.snap.title) + '" loading="lazy" />' +
              '<div class="amaras-sched-info">' +
                '<div class="amaras-sched-title">' + escHtml(entry.snap.title) + '</div>' +
                '<div class="amaras-sched-meta">' + escHtml(entry.snap.route) + ' • ' + escHtml(entry.snap.duration) + '</div>' +
              '</div>' +
              '<div class="amaras-sched-price-col">' +
                '<strong class="amaras-sched-price">' + escHtml(formatMoney(entry.snap.priceAmd)) + '</strong>' +
                '<span class="amaras-sched-unit">' + escHtml(s.perPerson) + '</span>' +
              '</div>' +
              '<div class="amaras-sched-actions">' +
                '<button type="button" class="amaras-sched-cart-btn" data-sched-cart="' + rowKey + '" aria-label="' + escHtml(s.addCart) + '">' + escHtml(s.addCart) + '</button>' +
                '<a href="tour.html?id=' + encodeURIComponent(entry.snap.id) + '" class="amaras-sched-open-btn" data-sched-open="' + rowKey + '">' + escHtml(s.openTour) + '</a>' +
              '</div>' +
            '</div>';
        });
        sectionsHtml += '</div></div>';
      });

      weeklyBox.innerHTML = tabsHtml + sectionsHtml;

      weeklyBox.querySelectorAll('.amaras-sched-day-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          state.activeScheduleDay = tab.getAttribute('data-sched-day') || 'all';
          renderWeeklySchedule(matchingCards);
        });
      });

      weeklyBox.querySelectorAll('[data-sched-open]').forEach(function (link) {
        link.addEventListener('click', function () {
          var key = link.getAttribute('data-sched-open');
          var ref = cardRefMap[key];
          if (ref) {
            try {
              sessionStorage.setItem('amaras_selected_tour', JSON.stringify(ref.snap));
            } catch (err) {}
          }
        });
      });

      weeklyBox.querySelectorAll('[data-sched-cart]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-sched-cart');
          var ref = cardRefMap[key];
          if (!ref) return;
          if (typeof global.addToCart === 'function') {
            global.addToCart({
              id: ref.snap.id,
              tourId: ref.snap.id,
              title: ref.snap.title,
              price: ref.snap.priceAmd,
              image: ref.snap.images[0],
              route: ref.snap.route,
              date: ref.dateIso,
              quantity: 1
            });
          }
          btn.textContent = s.addedCart;
          btn.classList.add('is-added');
          setTimeout(function () {
            btn.textContent = s.addCart;
            btn.classList.remove('is-added');
          }, 1500);
        });
      });
    }

    function resetAllFilters() {
      state.dateFrom = '';
      state.dateTo = '';
      state.durationType = 'all';
      state.activeScheduleDay = 'all';
      if (dateFromInp) dateFromInp.value = '';
      if (dateToInp) dateToInp.value = '';
      durationChips.forEach(function (c) {
        c.classList.toggle('is-active', c.getAttribute('data-duration') === 'all');
      });
      if (typeof global.selectAttractionFilter === 'function') {
        global.selectAttractionFilter('all');
      } else {
        applyFilters();
      }
    }

    function applyFilters() {
      var lang = getLang();
      var s = getStrings(lang);
      var attractionSlug = global.currentAttractionFilter || 'all';
      var matchingCards = [];

      if (clearDatesBtn) {
        clearDatesBtn.style.display = (state.dateFrom || state.dateTo) ? 'inline-flex' : 'none';
      }

      cards.forEach(function (card) {
        var cardDays = parseDaysAttr(card.getAttribute('data-days'));
        var matches = filterGroupTourItem({
          attractions: card.getAttribute('data-attractions') || '',
          text: card.textContent || '',
          days: cardDays,
          durationType: card.getAttribute('data-duration-type') || 'full'
        }, {
          attractionSlug: attractionSlug,
          dateFrom: state.dateFrom,
          dateTo: state.dateTo,
          durationType: state.durationType
        });

        card.style.display = matches ? '' : 'none';
        var nextDate = getNextMatchingDate(cardDays, state.dateFrom);
        card.setAttribute('data-preferred-date', nextDate);
        if (matches) matchingCards.push(card);
      });

      var counter = document.querySelector('.amaras-cat-grid-count');
      if (counter) {
        counter.textContent = s.foundCount(matchingCards.length);
      }

      var emptyState = grid.querySelector('.amaras-attr-empty-state');
      if (matchingCards.length === 0) {
        if (!emptyState) {
          emptyState = document.createElement('div');
          emptyState.className = 'amaras-attr-empty-state';
          grid.appendChild(emptyState);
        }
        emptyState.innerHTML =
          '<div class="amaras-attr-empty-card">' +
          '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 12px auto; display: block;">' +
          '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<p class="amaras-attr-empty-p">' + escHtml(s.noDepartures) + '</p>' +
          '<button type="button" class="amaras-attr-reset-btn" id="groupGridResetBtn">' + escHtml(s.resetFilters) + '</button>' +
          '</div>';
        emptyState.style.display = 'block';
        var btnReset = document.getElementById('groupGridResetBtn');
        if (btnReset) btnReset.addEventListener('click', resetAllFilters);
      } else if (emptyState) {
        emptyState.style.display = 'none';
      }

      updateStaticLabels();
      renderWeeklySchedule(matchingCards);

      if (weeklyBox) {
        if (state.viewMode === 'schedule') {
          grid.style.display = 'none';
          weeklyBox.style.display = 'block';
        } else {
          grid.style.display = '';
          weeklyBox.style.display = 'none';
        }
      }
    }

    if (dateFromInp) {
      dateFromInp.addEventListener('change', function () {
        state.dateFrom = dateFromInp.value || '';
        if (dateToInp && state.dateFrom && state.dateTo && state.dateTo < state.dateFrom) {
          state.dateTo = state.dateFrom;
          dateToInp.value = state.dateTo;
        }
        applyFilters();
      });
    }

    if (dateToInp) {
      dateToInp.addEventListener('change', function () {
        state.dateTo = dateToInp.value || '';
        if (dateFromInp && state.dateFrom && state.dateTo && state.dateTo < state.dateFrom) {
          state.dateFrom = state.dateTo;
          dateFromInp.value = state.dateFrom;
        }
        applyFilters();
      });
    }

    if (clearDatesBtn) {
      clearDatesBtn.addEventListener('click', function () {
        state.dateFrom = '';
        state.dateTo = '';
        if (dateFromInp) dateFromInp.value = '';
        if (dateToInp) dateToInp.value = '';
        applyFilters();
      });
    }

    durationChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.durationType = chip.getAttribute('data-duration') || 'all';
        durationChips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        applyFilters();
      });
    });

    viewButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.viewMode = btn.getAttribute('data-view') || 'cards';
        viewButtons.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFilters();
      });
    });

    global.applyAmarasGroupFilters = applyFilters;

    global.addEventListener('amarasCurrencyChanged', function () {
      applyFilters();
    });
    global.addEventListener('amarasLanguageChanged', function () {
      setTimeout(applyFilters, 30);
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('.amaras-lang-btn, .amaras-mobile-lang-item, .amaras-drawer-lang-tab')) {
        setTimeout(applyFilters, 50);
      }
    });

    applyFilters();
  }

  function initIndividualCalculator() {
    var calcBar = document.getElementById('amarasIndCalcBar');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!calcBar || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.amaras-cat-tour-card'));
    var paxMinus = document.getElementById('indCalcPaxMinus');
    var paxPlus = document.getElementById('indCalcPaxPlus');
    var paxValEl = document.getElementById('indCalcPaxVal');
    var guideNoteEl = document.getElementById('indCalcGuideNote');
    var classPills = Array.prototype.slice.call(calcBar.querySelectorAll('.amaras-ind-class-pill[data-vclass]'));
    var guidePills = Array.prototype.slice.call(calcBar.querySelectorAll('.amaras-ind-guide-pill[data-guide]'));

    var state = {
      pax: 2,
      vclass: 'standard',
      guide: 'none'
    };

    cards.forEach(function (card) {
      var priceEl = card.querySelector('.amaras-cat-card-price-val');
      if (priceEl && !priceEl.getAttribute('data-private-base')) {
        var initPrice = parseInt(priceEl.getAttribute('data-base-price') || '', 10) || 35000;
        priceEl.setAttribute('data-private-base', String(initPrice));
      }
      var body = card.querySelector('.amaras-cat-card-body');
      var features = body ? body.querySelector('.amaras-cat-card-features') : null;
      if (body && features && !card.querySelector('.amaras-ind-card-config-pill')) {
        var cfgPill = document.createElement('div');
        cfgPill.className = 'amaras-ind-card-config-pill';
        body.insertBefore(cfgPill, features);
      }
      var priceBlock = card.querySelector('.amaras-cat-card-price-block');
      if (priceBlock && !priceBlock.querySelector('.amaras-ind-per-person')) {
        var pp = document.createElement('div');
        pp.className = 'amaras-ind-per-person';
        priceBlock.appendChild(pp);
      }
    });

    function getGuideDisplay(guideCode, lang) {
      var s = getStrings(lang);
      if (!guideCode || guideCode === 'none') return s.guideNone;
      for (var i = 0; i < GUIDE_LANGUAGES.length; i++) {
        if (GUIDE_LANGUAGES[i].code === guideCode) {
          return GUIDE_LANGUAGES[i].names[lang] || GUIDE_LANGUAGES[i].names.ENG || GUIDE_LANGUAGES[i].names.RU;
        }
      }
      return s.guideNone;
    }

    // Create auto-vehicle type badge inside pax block + 10-language guide selector
    var autoVehBadge = document.getElementById('indAutoVehicleBadge');
    if (!autoVehBadge) {
      var paxField = paxValEl ? paxValEl.closest('.amaras-ind-calc-group') : null;
      if (paxField) {
        autoVehBadge = document.createElement('div');
        autoVehBadge.id = 'indAutoVehicleBadge';
        autoVehBadge.className = 'amaras-ind-auto-veh-badge';
        paxField.appendChild(autoVehBadge);
      }
    }

    var guideSelect = document.getElementById('indCalcGuideSelect');
    if (!guideSelect) {
      var guidePillsWrap = guidePills.length ? guidePills[0].parentElement : null;
      if (guidePillsWrap) {
        guideSelect = document.createElement('select');
        guideSelect.id = 'indCalcGuideSelect';
        guideSelect.className = 'amaras-ind-guide-select';
        guideSelect.setAttribute('aria-label', 'Язык гида');
        guidePillsWrap.innerHTML = '';
        guidePillsWrap.appendChild(guideSelect);
        guideSelect.addEventListener('change', function () {
          state.guide = guideSelect.value || 'none';
          updateCalculatorUI();
        });
      }
    }

    function populateGuideSelect(lang, s) {
      if (!guideSelect) return;
      var html = '<option value="none">' + s.guideNone + '</option>';
      GUIDE_LANGUAGES.forEach(function (g) {
        var label = g.names[lang] || g.names.ENG || g.names.RU;
        html += '<option value="' + g.code + '">' + label + '</option>';
      });
      guideSelect.innerHTML = html;
      guideSelect.value = state.guide;
    }

    function updateCalculatorUI() {
      var lang = getLang();
      var s = getStrings(lang);

      var paxLbl = document.getElementById('indCalcPaxLabel');
      var paxHint = document.getElementById('indCalcPaxHint');
      var vehLbl = document.getElementById('indCalcVehicleLabel');
      var guideLbl = document.getElementById('indCalcGuideLabel');

      if (paxLbl) paxLbl.textContent = s.paxTitle;
      if (paxHint) paxHint.textContent = s.paxHint;
      if (vehLbl) vehLbl.textContent = s.vehicleTitle;
      if (guideLbl) guideLbl.textContent = s.guideTitle;

      if (paxValEl) paxValEl.textContent = String(state.pax);
      if (paxMinus) paxMinus.disabled = state.pax <= 1;
      if (paxPlus) paxPlus.disabled = state.pax >= 18;

      var curTier = getVehicleTier(state.pax);
      var curVehType = (curTier.typeNames && (curTier.typeNames[lang] || curTier.typeNames.ENG)) || 'Sedan';
      var curTierRange = (curTier.names && (curTier.names[lang] || curTier.names.ENG)) || (state.pax + ' ' + s.paxShort);
      if (autoVehBadge) {
        autoVehBadge.textContent = curVehType + ' (' + curTierRange + ')';
      }

      classPills.forEach(function (pill) {
        var cId = pill.getAttribute('data-vclass') || 'standard';
        var cObj = getVehicleClassObj(cId);
        pill.classList.toggle('is-active', cId === state.vclass);
        pill.textContent = cObj.names[lang] || cObj.names.ENG || cObj.names.RU;
      });

      populateGuideSelect(lang, s);

      if (guideNoteEl) {
        guideNoteEl.textContent = state.guide === 'none'
          ? s.guideNoneNote
          : (s.guideIncludedPrefix + formatMoney(GUIDE_FEE_AMD));
        guideNoteEl.classList.toggle('is-active', state.guide !== 'none');
      }

      cards.forEach(function (card) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        var unitEl = card.querySelector('.amaras-cat-card-price-unit');
        var perPersonEl = card.querySelector('.amaras-ind-per-person');
        var cfgPill = card.querySelector('.amaras-ind-card-config-pill');
        var titleEl = card.querySelector('.amaras-cat-card-title');
        var waBtn = card.querySelector('.amaras-cat-card-btn');

        var baseSedan = priceEl ? (parseInt(priceEl.getAttribute('data-private-base') || '', 10) || 35000) : 35000;
        var res = calcPrivateTourPrice(baseSedan, state.pax, state.guide, state.vclass);

        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(res.totalAmd));
          priceEl.textContent = formatMoney(res.totalAmd);
        }
        if (unitEl) {
          unitEl.textContent = s.perTour + ' (' + res.pax + ' ' + s.paxShort + ')';
        }
        if (perPersonEl) {
          perPersonEl.textContent = '≈ ' + formatMoney(res.perPersonAmd) + ' ' + s.perPerson;
        }

        var gDisplay = getGuideDisplay(state.guide, lang);
        var clsDisplay = res.vehicleClass.names[lang] || res.vehicleClass.names.ENG || res.vehicleClass.names.RU;
        var vTypeDisplay = (res.tier && res.tier.typeNames && (res.tier.typeNames[lang] || res.tier.typeNames.ENG)) || curVehType;
        var metaText = vTypeDisplay + ' • ' + clsDisplay + ' (' + res.pax + ' ' + s.paxShort + ') • ' +
          (state.guide === 'none' ? s.guideNone : (s.guideLabelShort + ': ' + gDisplay));
        if (cfgPill) cfgPill.textContent = metaText;

        card.setAttribute('data-stage2-meta', metaText);
        card.setAttribute('data-preferred-guide', state.guide === 'none' ? '' : state.guide);

        if (waBtn) {
          var tourTitle = titleEl ? titleEl.textContent.trim() : 'Индивидуальный тур';
          var waText = 'Здравствуйте! Хочу забронировать индивидуальный тур: «' + tourTitle + '».' +
            '\n• Участников: ' + res.pax + ' чел.' +
            '\n• Тип авто: ' + ((res.tier && res.tier.typeNames && res.tier.typeNames.RU) || 'Седан') +
            '\n• Класс авто: ' + res.vehicleClass.names.RU +
            '\n• Гид: ' + (state.guide === 'none' ? 'Без гида' : getGuideDisplay(state.guide, 'RU')) +
            '\n• Стоимость за тур: ' + formatMoney(res.totalAmd) + ' (≈ ' + formatMoney(res.perPersonAmd) + ' / чел.)';
          waBtn.href = 'https://wa.me/37499250525?text=' + encodeURIComponent(waText);
        }
      });
    }

    if (paxMinus) {
      paxMinus.addEventListener('click', function () {
        if (state.pax > 1) {
          state.pax--;
          updateCalculatorUI();
        }
      });
    }
    if (paxPlus) {
      paxPlus.addEventListener('click', function () {
        if (state.pax < 18) {
          state.pax++;
          updateCalculatorUI();
        }
      });
    }

    classPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.vclass = pill.getAttribute('data-vclass') || 'standard';
        updateCalculatorUI();
      });
    });

    guidePills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.guide = pill.getAttribute('data-guide') || 'none';
        updateCalculatorUI();
      });
    });

    global.recalcIndividualCards = updateCalculatorUI;

    global.addEventListener('amarasCurrencyChanged', updateCalculatorUI);
    global.addEventListener('amarasLanguageChanged', function () {
      setTimeout(updateCalculatorUI, 30);
    });
    global.addEventListener('amarasLangChanged', function () {
      setTimeout(updateCalculatorUI, 30);
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('.amaras-lang-btn, .amaras-mobile-lang-item, .amaras-drawer-lang-tab')) {
        setTimeout(updateCalculatorUI, 50);
      }
    });

    updateCalculatorUI();
  }

  global.AmarasStage2 = {
    VEHICLE_CLASSES: VEHICLE_CLASSES,
    VEHICLE_TIERS: VEHICLE_TIERS,
    GUIDE_FEE_AMD: GUIDE_FEE_AMD,
    parseDaysAttr: parseDaysAttr,
    getWeekdaysInRange: getWeekdaysInRange,
    getNextMatchingDate: getNextMatchingDate,
    filterGroupTourItem: filterGroupTourItem,
    getVehicleClassObj: getVehicleClassObj,
    getVehicleTier: getVehicleTier,
    calcPrivateTourPrice: calcPrivateTourPrice,
    formatDaysLabel: formatDaysLabel
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      initGroupSchedule();
      initIndividualCalculator();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
