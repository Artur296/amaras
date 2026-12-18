/**
 * Amaras Tour — Operational Staff & Tour Sync Engine (js/staff-sync.js)
 * Connects /staff and /admin directly to all 6 tour catalog pages and lodging availability.
 * Stores business-friendly operational data: tour dates, schedule days, departure times,
 * status (active / sold_out / paused), remaining seats, prices, and staff accounts.
 */
(function (global) {
  'use strict';

  var OPS_KEY = 'amaras_tour_ops_v1';
  var LODGING_OPS_KEY = 'amaras_lodging_ops_v1';
  var STAFF_ACCOUNTS_KEY = 'amaras_staff_accounts_v1';
  var STAFF_SESSION_KEY = 'amaras_staff_session_v1';

  var DEFAULT_CATALOG_TOURS = [
    { key: 'tg_t1_title', page: 'tours-group.html', cat: 'Групповые', title: 'Хор Вирап, Нораванк и винный завод', days: '1,2,4,6,0', dep: '09:00', price: 13000 },
    { key: 'tg_t2_title', page: 'tours-group.html', cat: 'Групповые', title: 'Озеро Севан, Севанаванк и курортный Дилижан', days: '1,3,5,6,0', dep: '09:30', price: 12000 },
    { key: 'tg_t3_title', page: 'tours-group.html', cat: 'Групповые', title: 'Храм Гарни, монастырь Гегард и Симфония камней', days: '1,2,3,4,5,6,0', dep: '10:00', price: 10000 },
    { key: 'tg_t4_title', page: 'tours-group.html', cat: 'Групповые', title: 'Крылья Татева, монастырь Татев и водопад Шаки', days: '2,4,6,0', dep: '08:00', price: 21000 },
    { key: 'tg_t5_title', page: 'tours-group.html', cat: 'Групповые', title: 'Эчмиадзин, храм Звартноц и музей святых реликвий', days: '1,3,5,0', dep: '10:00', price: 9000 },

    { key: 'tgm_t1_title', page: 'tours-group-mini.html', cat: 'Мини-группа', title: '[Мини] Гарни, Гегард, Симфония камней + обед', days: '1,2,3,4,5,6,0', dep: '10:00', price: 14000 },
    { key: 'tgm_t2_title', page: 'tours-group-mini.html', cat: 'Мини-группа', title: '[Мини] Хор Вирап, Нораванк и дегустация вин', days: '1,3,5,6,0', dep: '09:00', price: 17000 },
    { key: 'tgm_t3_title', page: 'tours-group-mini.html', cat: 'Мини-группа', title: '[Мини] Озеро Севан, Дилижан и монастырь Агарцин', days: '2,4,6,0', dep: '09:30', price: 16000 },

    { key: 'tgs_t1_title', page: 'tours-group-standard.html', cat: 'Большая группа', title: '[Стандарт] Хор Вирап, Нораванк и винный завод', days: '1,3,5,6,0', dep: '09:00', price: 11000 },
    { key: 'tgs_t2_title', page: 'tours-group-standard.html', cat: 'Большая группа', title: '[Стандарт] Озеро Севан и курортный Дилижан', days: '1,2,4,6,0', dep: '09:30', price: 10000 },
    { key: 'tgs_t3_title', page: 'tours-group-standard.html', cat: 'Большая группа', title: '[Стандарт] Храм Гарни и монастырь Гегард', days: '1,2,3,4,5,6,0', dep: '10:00', price: 8500 },

    { key: 'tp_t1_title', page: 'tours-packages.html', cat: 'Турпакеты', title: 'Турпакет «Знакомство с Арменией» (3 дня / 2 ночи)', days: '1,2,3,4,5,6,0', dep: '09:00', price: 75000 },
    { key: 'tp_t2_title', page: 'tours-packages.html', cat: 'Турпакеты', title: 'Классический тур «Вся Армения за неделю» (7 дней / 6 ночей)', days: '1,2,3,4,5,6,0', dep: '09:00', price: 185000 },
    { key: 'tp_t3_title', page: 'tours-packages.html', cat: 'Турпакеты', title: 'Винно-гастрономический турпакет «Вкус Армении» (5 дней)', days: '1,2,3,4,5,6,0', dep: '09:30', price: 135000 },
    { key: 'tp_t4_title', page: 'tours-packages.html', cat: 'Турпакеты', title: 'Романтический уикенд для двоих в горах Армении (4 дня)', days: '1,2,3,4,5,6,0', dep: '10:00', price: 110000 },

    { key: 'tj_t1_title', page: 'tours-jeep.html', cat: 'Джип-туры', title: 'Джип-экспедиция на вулкан Аждаак и озеро (3597 м)', days: '2,4,6,0', dep: '08:00', price: 28000 },
    { key: 'tj_t2_title', page: 'tours-jeep.html', cat: 'Джип-туры', title: 'Гора Арагац, озеро Кари и водопад Гехарот', days: '1,3,5,6,0', dep: '08:30', price: 22000 },
    { key: 'tj_t3_title', page: 'tours-jeep.html', cat: 'Джип-туры', title: 'Джип-сафари в ущелье Ангелов и каньоны Веди', days: '1,2,4,6,0', dep: '09:00', price: 18000 },
    { key: 'tj_t4_title', page: 'tours-jeep.html', cat: 'Джип-туры', title: 'Экстрим-маршрут к монастырю Спитакавор', days: '3,5,6,0', dep: '08:30', price: 24000 },

    { key: 'tgast_t1_title', page: 'tours-gastro.html', cat: 'Гастро-туры', title: 'Винный тур: древняя пещера и винодельни', days: '2,4,6,0', dep: '10:00', price: 16000 },
    { key: 'tgast_t2_title', page: 'tours-gastro.html', cat: 'Гастро-туры', title: 'Мастер-класс лаваша в тонире и сыроварня в Гарни', days: '1,3,5,6,0', dep: '10:00', price: 14000 },
    { key: 'tgast_t3_title', page: 'tours-gastro.html', cat: 'Гастро-туры', title: 'Рыбный гастро-тур на озеро Севан', days: '2,4,6,0', dep: '09:30', price: 15000 },
    { key: 'tgast_t4_title', page: 'tours-gastro.html', cat: 'Гастро-туры', title: 'Легендарный коньячный тур в Ереване: Арарат и Ной', days: '1,2,3,4,5,6,0', dep: '11:00', price: 12000 }
  ];

  var DEFAULT_STAFF_ACCOUNTS = [
    { id: 'stf_1', login: 'staff', pass: 'amaras-big-secret26, name: 'Оператор Amaras', role: 'Расписание и заявки', active: true }
  ];

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getTourOpsMap() {
    return readJson(OPS_KEY, {});
  }

  function getMergedTours() {
    var map = getTourOpsMap();
    return DEFAULT_CATALOG_TOURS.map(function (base) {
      var ov = map[base.key] || {};
      return {
        key: base.key,
        page: base.page,
        cat: base.cat,
        title: ov.title || base.title,
        days: typeof ov.days === 'string' ? ov.days : base.days,
        dep: typeof ov.dep === 'string' ? ov.dep : base.dep,
        price: typeof ov.price === 'number' && ov.price > 0 ? ov.price : base.price,
        status: ov.status || 'active', // 'active' | 'sold_out' | 'paused'
        nextDate: ov.nextDate || '',
        seatsLeft: ov.seatsLeft !== undefined && ov.seatsLeft !== '' ? ov.seatsLeft : '',
        note: ov.note || '',
        updatedAt: ov.updatedAt || '',
        updatedBy: ov.updatedBy || ''
      };
    });
  }

  function updateTourOp(key, patch, actor) {
    var map = getTourOpsMap();
    var cur = map[key] || {};
    var next = Object.assign({}, cur, patch, {
      updatedAt: new Date().toISOString(),
      updatedBy: actor || 'staff'
    });
    map[key] = next;
    writeJson(OPS_KEY, map);
    return next;
  }

  function resetTourOps() {
    localStorage.removeItem(OPS_KEY);
  }

  function getLodgingOps() {
    return readJson(LODGING_OPS_KEY, {});
  }

  function setLodgingStatus(id, status, actor) {
    var map = getLodgingOps();
    map[id] = { status: status, updatedAt: new Date().toISOString(), updatedBy: actor || 'staff' };
    writeJson(LODGING_OPS_KEY, map);
    return map[id];
  }

  function getStaffAccounts() {
    var list = readJson(STAFF_ACCOUNTS_KEY, null);
    if (!Array.isArray(list) || !list.length) {
      return JSON.parse(JSON.stringify(DEFAULT_STAFF_ACCOUNTS));
    }
    list.forEach(function (acc) {
      if (acc && acc.id === 'stf_1' && acc.pass === 'amaras-staff2026') {
        acc.pass = 'amaras-big-secret26

  function saveStaffAccounts(list) {
    writeJson(STAFF_ACCOUNTS_KEY, list);
  }

  function formatDateRu(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function formatDaysShort(daysStr) {
    if (!daysStr) return '';
    var arr = daysStr.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (arr.length === 7) return 'Ежедневно';
    var labels = { '1': 'Пн', '2': 'Вт', '3': 'Ср', '4': 'Чт', '5': 'Пт', '6': 'Сб', '0': 'Вс' };
    return arr.map(function (d) { return labels[d] || d; }).join(', ');
  }

  function getSoldOutLabel() {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Мест нет',
      ENG: 'Sold out',
      HY: 'Տեղեր չկան',
      FR: 'Complet',
      DE: 'Ausgebucht',
      IT: 'Esaurito',
      ES: 'Agotado'
    };
    return dict[lang] || dict.RU;
  }

  function getSeatsLabel(n) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Осталось мест: ' + n,
      ENG: 'Seats left: ' + n,
      HY: 'Մնացել է տեղ՝ ' + n,
      FR: 'Places restantes : ' + n,
      DE: 'Freie Plätze: ' + n,
      IT: 'Posti rimasti: ' + n,
      ES: 'Plazas libres: ' + n
    };
    return dict[lang] || dict.RU;
  }

  function getNextDateLabel(d) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var f = formatDateRu(d);
    var dict = {
      RU: 'Ближайшая дата: ' + f,
      ENG: 'Next date: ' + f,
      HY: 'Մոտակա ամսաթիվ՝ ' + f,
      FR: 'Prochaine date : ' + f,
      DE: 'Nächster Termin: ' + f,
      IT: 'Prossima data: ' + f,
      ES: 'Próxima fecha: ' + f
    };
    return dict[lang] || dict.RU;
  }

  // ==================== APPLY LIVE OPS TO CATALOG PAGES ====================
  function applyToCatalogDOM() {
    var map = getTourOpsMap();
    if (!map || !Object.keys(map).length) return;

    var cards = document.querySelectorAll('.amaras-cat-tour-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      var titleEl = card.querySelector('.amaras-cat-card-title[data-i18n]');
      if (!titleEl) return;
      var key = titleEl.getAttribute('data-i18n');
      var ov = map[key];
      if (!ov) return;

      // 1. Paused -> hide card cleanly
      if (ov.status === 'paused') {
        card.style.display = 'none';
        card.setAttribute('data-ops-status', 'paused');
        return;
      }

      card.setAttribute('data-ops-status', ov.status || 'active');

      // 2. Schedule days & departure
      if (typeof ov.days === 'string' && ov.days) {
        card.setAttribute('data-days', ov.days);
      }
      if (typeof ov.dep === 'string' && ov.dep) {
        card.setAttribute('data-departure', ov.dep);
      }
      var schedPill = card.querySelector('.amaras-card-schedule-pill');
      if (schedPill && (ov.days || ov.dep)) {
        var dTxt = formatDaysShort(ov.days || card.getAttribute('data-days') || '');
        var tTxt = ov.dep || card.getAttribute('data-departure') || '';
        if (dTxt || tTxt) {
          schedPill.textContent = dTxt + (dTxt && tTxt ? ' • ' : '') + tTxt;
        }
      }

      // 3. Price update (from admin)
      if (typeof ov.price === 'number' && ov.price > 0) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(ov.price));
          priceEl.textContent = ov.price.toLocaleString('ru-RU') + ' ֏';
        }
      }

      // 4. Sold out badge & disable actions
      var thumb = card.querySelector('.amaras-cat-card-thumb');
      var existingBadge = card.querySelector('.amaras-ops-soldout-badge');
      if (ov.status === 'sold_out') {
        if (thumb && !existingBadge) {
          var badge = document.createElement('span');
          badge.className = 'amaras-ops-soldout-badge';
          badge.textContent = getSoldOutLabel();
          badge.style.cssText = 'position:absolute;top:12px;left:12px;z-index:4;background:#DC2626;color:#FFFFFF;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;letter-spacing:0.02em;box-shadow:0 4px 12px rgba(220,38,38,0.35);';
          thumb.appendChild(badge);
        }
        card.querySelectorAll('.amaras-btn-cart, .amaras-cat-card-btn, .amaras-cat-quickbook-btn').forEach(function (btn) {
          btn.setAttribute('aria-disabled', 'true');
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.45';
          if (btn.tagName === 'BUTTON') btn.disabled = true;
        });
      }

      // 5. Next date / Seats left / Operational note strip
      var infoParts = [];
      if (ov.nextDate) infoParts.push(getNextDateLabel(ov.nextDate));
      if (ov.seatsLeft !== undefined && ov.seatsLeft !== '' && Number(ov.seatsLeft) > 0 && ov.status !== 'sold_out') {
        infoParts.push(getSeatsLabel(ov.seatsLeft));
      }
      if (ov.note) infoParts.push(ov.note);

      var body = card.querySelector('.amaras-cat-card-body');
      var footer = card.querySelector('.amaras-cat-card-footer');
      var existingStrip = card.querySelector('.amaras-ops-live-strip');
      if (infoParts.length && body) {
        if (!existingStrip) {
          existingStrip = document.createElement('div');
          existingStrip.className = 'amaras-ops-live-strip';
          existingStrip.style.cssText = 'margin:8px 0 10px;padding:7px 11px;border-radius:10px;background:#F3F5FF;border:1px solid rgba(88,110,255,0.22);color:#312F2F;font-size:12px;font-weight:600;line-height:1.4;';
          if (footer) body.insertBefore(existingStrip, footer);
          else body.appendChild(existingStrip);
        }
        existingStrip.textContent = infoParts.join(' • ');
      }
    });
  }

  global.AmarasStaffSync = {
    OPS_KEY: OPS_KEY,
    LODGING_OPS_KEY: LODGING_OPS_KEY,
    STAFF_ACCOUNTS_KEY: STAFF_ACCOUNTS_KEY,
    STAFF_SESSION_KEY: STAFF_SESSION_KEY,
    DEFAULT_CATALOG_TOURS: DEFAULT_CATALOG_TOURS,
    DEFAULT_STAFF_ACCOUNTS: DEFAULT_STAFF_ACCOUNTS,
    getTourOpsMap: getTourOpsMap,
    getMergedTours: getMergedTours,
    updateTourOp: updateTourOp,
    resetTourOps: resetTourOps,
    getLodgingOps: getLodgingOps,
    setLodgingStatus: setLodgingStatus,
    getStaffAccounts: getStaffAccounts,
    saveStaffAccounts: saveStaffAccounts,
    formatDateRu: formatDateRu,
    formatDaysShort: formatDaysShort,
    applyToCatalogDOM: applyToCatalogDOM
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(applyToCatalogDOM, 120);
    });
  } else {
    setTimeout(applyToCatalogDOM, 120);
  }
})(window);
, name: 'Оператор Amaras', role: 'Расписание и заявки', active: true }
  ];

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getTourOpsMap() {
    return readJson(OPS_KEY, {});
  }

  function getMergedTours() {
    var map = getTourOpsMap();
    return DEFAULT_CATALOG_TOURS.map(function (base) {
      var ov = map[base.key] || {};
      return {
        key: base.key,
        page: base.page,
        cat: base.cat,
        title: ov.title || base.title,
        days: typeof ov.days === 'string' ? ov.days : base.days,
        dep: typeof ov.dep === 'string' ? ov.dep : base.dep,
        price: typeof ov.price === 'number' && ov.price > 0 ? ov.price : base.price,
        status: ov.status || 'active', // 'active' | 'sold_out' | 'paused'
        nextDate: ov.nextDate || '',
        seatsLeft: ov.seatsLeft !== undefined && ov.seatsLeft !== '' ? ov.seatsLeft : '',
        note: ov.note || '',
        updatedAt: ov.updatedAt || '',
        updatedBy: ov.updatedBy || ''
      };
    });
  }

  function updateTourOp(key, patch, actor) {
    var map = getTourOpsMap();
    var cur = map[key] || {};
    var next = Object.assign({}, cur, patch, {
      updatedAt: new Date().toISOString(),
      updatedBy: actor || 'staff'
    });
    map[key] = next;
    writeJson(OPS_KEY, map);
    return next;
  }

  function resetTourOps() {
    localStorage.removeItem(OPS_KEY);
  }

  function getLodgingOps() {
    return readJson(LODGING_OPS_KEY, {});
  }

  function setLodgingStatus(id, status, actor) {
    var map = getLodgingOps();
    map[id] = { status: status, updatedAt: new Date().toISOString(), updatedBy: actor || 'staff' };
    writeJson(LODGING_OPS_KEY, map);
    return map[id];
  }

  function getStaffAccounts() {
    var list = readJson(STAFF_ACCOUNTS_KEY, null);
    if (!Array.isArray(list) || !list.length) {
      return JSON.parse(JSON.stringify(DEFAULT_STAFF_ACCOUNTS));
    }
    return list;
  }

  function saveStaffAccounts(list) {
    writeJson(STAFF_ACCOUNTS_KEY, list);
  }

  function formatDateRu(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function formatDaysShort(daysStr) {
    if (!daysStr) return '';
    var arr = daysStr.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (arr.length === 7) return 'Ежедневно';
    var labels = { '1': 'Пн', '2': 'Вт', '3': 'Ср', '4': 'Чт', '5': 'Пт', '6': 'Сб', '0': 'Вс' };
    return arr.map(function (d) { return labels[d] || d; }).join(', ');
  }

  function getSoldOutLabel() {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Мест нет',
      ENG: 'Sold out',
      HY: 'Տեղեր չկան',
      FR: 'Complet',
      DE: 'Ausgebucht',
      IT: 'Esaurito',
      ES: 'Agotado'
    };
    return dict[lang] || dict.RU;
  }

  function getSeatsLabel(n) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Осталось мест: ' + n,
      ENG: 'Seats left: ' + n,
      HY: 'Մնացել է տեղ՝ ' + n,
      FR: 'Places restantes : ' + n,
      DE: 'Freie Plätze: ' + n,
      IT: 'Posti rimasti: ' + n,
      ES: 'Plazas libres: ' + n
    };
    return dict[lang] || dict.RU;
  }

  function getNextDateLabel(d) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var f = formatDateRu(d);
    var dict = {
      RU: 'Ближайшая дата: ' + f,
      ENG: 'Next date: ' + f,
      HY: 'Մոտակա ամսաթիվ՝ ' + f,
      FR: 'Prochaine date : ' + f,
      DE: 'Nächster Termin: ' + f,
      IT: 'Prossima data: ' + f,
      ES: 'Próxima fecha: ' + f
    };
    return dict[lang] || dict.RU;
  }

  // ==================== APPLY LIVE OPS TO CATALOG PAGES ====================
  function applyToCatalogDOM() {
    var map = getTourOpsMap();
    if (!map || !Object.keys(map).length) return;

    var cards = document.querySelectorAll('.amaras-cat-tour-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      var titleEl = card.querySelector('.amaras-cat-card-title[data-i18n]');
      if (!titleEl) return;
      var key = titleEl.getAttribute('data-i18n');
      var ov = map[key];
      if (!ov) return;

      // 1. Paused -> hide card cleanly
      if (ov.status === 'paused') {
        card.style.display = 'none';
        card.setAttribute('data-ops-status', 'paused');
        return;
      }

      card.setAttribute('data-ops-status', ov.status || 'active');

      // 2. Schedule days & departure
      if (typeof ov.days === 'string' && ov.days) {
        card.setAttribute('data-days', ov.days);
      }
      if (typeof ov.dep === 'string' && ov.dep) {
        card.setAttribute('data-departure', ov.dep);
      }
      var schedPill = card.querySelector('.amaras-card-schedule-pill');
      if (schedPill && (ov.days || ov.dep)) {
        var dTxt = formatDaysShort(ov.days || card.getAttribute('data-days') || '');
        var tTxt = ov.dep || card.getAttribute('data-departure') || '';
        if (dTxt || tTxt) {
          schedPill.textContent = dTxt + (dTxt && tTxt ? ' • ' : '') + tTxt;
        }
      }

      // 3. Price update (from admin)
      if (typeof ov.price === 'number' && ov.price > 0) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(ov.price));
          priceEl.textContent = ov.price.toLocaleString('ru-RU') + ' ֏';
        }
      }

      // 4. Sold out badge & disable actions
      var thumb = card.querySelector('.amaras-cat-card-thumb');
      var existingBadge = card.querySelector('.amaras-ops-soldout-badge');
      if (ov.status === 'sold_out') {
        if (thumb && !existingBadge) {
          var badge = document.createElement('span');
          badge.className = 'amaras-ops-soldout-badge';
          badge.textContent = getSoldOutLabel();
          badge.style.cssText = 'position:absolute;top:12px;left:12px;z-index:4;background:#DC2626;color:#FFFFFF;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;letter-spacing:0.02em;box-shadow:0 4px 12px rgba(220,38,38,0.35);';
          thumb.appendChild(badge);
        }
        card.querySelectorAll('.amaras-btn-cart, .amaras-cat-card-btn, .amaras-cat-quickbook-btn').forEach(function (btn) {
          btn.setAttribute('aria-disabled', 'true');
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.45';
          if (btn.tagName === 'BUTTON') btn.disabled = true;
        });
      }

      // 5. Next date / Seats left / Operational note strip
      var infoParts = [];
      if (ov.nextDate) infoParts.push(getNextDateLabel(ov.nextDate));
      if (ov.seatsLeft !== undefined && ov.seatsLeft !== '' && Number(ov.seatsLeft) > 0 && ov.status !== 'sold_out') {
        infoParts.push(getSeatsLabel(ov.seatsLeft));
      }
      if (ov.note) infoParts.push(ov.note);

      var body = card.querySelector('.amaras-cat-card-body');
      var footer = card.querySelector('.amaras-cat-card-footer');
      var existingStrip = card.querySelector('.amaras-ops-live-strip');
      if (infoParts.length && body) {
        if (!existingStrip) {
          existingStrip = document.createElement('div');
          existingStrip.className = 'amaras-ops-live-strip';
          existingStrip.style.cssText = 'margin:8px 0 10px;padding:7px 11px;border-radius:10px;background:#F3F5FF;border:1px solid rgba(88,110,255,0.22);color:#312F2F;font-size:12px;font-weight:600;line-height:1.4;';
          if (footer) body.insertBefore(existingStrip, footer);
          else body.appendChild(existingStrip);
        }
        existingStrip.textContent = infoParts.join(' • ');
      }
    });
  }

  global.AmarasStaffSync = {
    OPS_KEY: OPS_KEY,
    LODGING_OPS_KEY: LODGING_OPS_KEY,
    STAFF_ACCOUNTS_KEY: STAFF_ACCOUNTS_KEY,
    STAFF_SESSION_KEY: STAFF_SESSION_KEY,
    DEFAULT_CATALOG_TOURS: DEFAULT_CATALOG_TOURS,
    DEFAULT_STAFF_ACCOUNTS: DEFAULT_STAFF_ACCOUNTS,
    getTourOpsMap: getTourOpsMap,
    getMergedTours: getMergedTours,
    updateTourOp: updateTourOp,
    resetTourOps: resetTourOps,
    getLodgingOps: getLodgingOps,
    setLodgingStatus: setLodgingStatus,
    getStaffAccounts: getStaffAccounts,
    saveStaffAccounts: saveStaffAccounts,
    formatDateRu: formatDateRu,
    formatDaysShort: formatDaysShort,
    applyToCatalogDOM: applyToCatalogDOM
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(applyToCatalogDOM, 120);
    });
  } else {
    setTimeout(applyToCatalogDOM, 120);
  }
})(window);
;
      }
    });
    return list;
  }

  function saveStaffAccounts(list) {
    writeJson(STAFF_ACCOUNTS_KEY, list);
  }

  function formatDateRu(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function formatDaysShort(daysStr) {
    if (!daysStr) return '';
    var arr = daysStr.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (arr.length === 7) return 'Ежедневно';
    var labels = { '1': 'Пн', '2': 'Вт', '3': 'Ср', '4': 'Чт', '5': 'Пт', '6': 'Сб', '0': 'Вс' };
    return arr.map(function (d) { return labels[d] || d; }).join(', ');
  }

  function getSoldOutLabel() {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Мест нет',
      ENG: 'Sold out',
      HY: 'Տեղեր չկան',
      FR: 'Complet',
      DE: 'Ausgebucht',
      IT: 'Esaurito',
      ES: 'Agotado'
    };
    return dict[lang] || dict.RU;
  }

  function getSeatsLabel(n) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Осталось мест: ' + n,
      ENG: 'Seats left: ' + n,
      HY: 'Մնացել է տեղ՝ ' + n,
      FR: 'Places restantes : ' + n,
      DE: 'Freie Plätze: ' + n,
      IT: 'Posti rimasti: ' + n,
      ES: 'Plazas libres: ' + n
    };
    return dict[lang] || dict.RU;
  }

  function getNextDateLabel(d) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var f = formatDateRu(d);
    var dict = {
      RU: 'Ближайшая дата: ' + f,
      ENG: 'Next date: ' + f,
      HY: 'Մոտակա ամսաթիվ՝ ' + f,
      FR: 'Prochaine date : ' + f,
      DE: 'Nächster Termin: ' + f,
      IT: 'Prossima data: ' + f,
      ES: 'Próxima fecha: ' + f
    };
    return dict[lang] || dict.RU;
  }

  // ==================== APPLY LIVE OPS TO CATALOG PAGES ====================
  function applyToCatalogDOM() {
    var map = getTourOpsMap();
    if (!map || !Object.keys(map).length) return;

    var cards = document.querySelectorAll('.amaras-cat-tour-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      var titleEl = card.querySelector('.amaras-cat-card-title[data-i18n]');
      if (!titleEl) return;
      var key = titleEl.getAttribute('data-i18n');
      var ov = map[key];
      if (!ov) return;

      // 1. Paused -> hide card cleanly
      if (ov.status === 'paused') {
        card.style.display = 'none';
        card.setAttribute('data-ops-status', 'paused');
        return;
      }

      card.setAttribute('data-ops-status', ov.status || 'active');

      // 2. Schedule days & departure
      if (typeof ov.days === 'string' && ov.days) {
        card.setAttribute('data-days', ov.days);
      }
      if (typeof ov.dep === 'string' && ov.dep) {
        card.setAttribute('data-departure', ov.dep);
      }
      var schedPill = card.querySelector('.amaras-card-schedule-pill');
      if (schedPill && (ov.days || ov.dep)) {
        var dTxt = formatDaysShort(ov.days || card.getAttribute('data-days') || '');
        var tTxt = ov.dep || card.getAttribute('data-departure') || '';
        if (dTxt || tTxt) {
          schedPill.textContent = dTxt + (dTxt && tTxt ? ' • ' : '') + tTxt;
        }
      }

      // 3. Price update (from admin)
      if (typeof ov.price === 'number' && ov.price > 0) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(ov.price));
          priceEl.textContent = ov.price.toLocaleString('ru-RU') + ' ֏';
        }
      }

      // 4. Sold out badge & disable actions
      var thumb = card.querySelector('.amaras-cat-card-thumb');
      var existingBadge = card.querySelector('.amaras-ops-soldout-badge');
      if (ov.status === 'sold_out') {
        if (thumb && !existingBadge) {
          var badge = document.createElement('span');
          badge.className = 'amaras-ops-soldout-badge';
          badge.textContent = getSoldOutLabel();
          badge.style.cssText = 'position:absolute;top:12px;left:12px;z-index:4;background:#DC2626;color:#FFFFFF;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;letter-spacing:0.02em;box-shadow:0 4px 12px rgba(220,38,38,0.35);';
          thumb.appendChild(badge);
        }
        card.querySelectorAll('.amaras-btn-cart, .amaras-cat-card-btn, .amaras-cat-quickbook-btn').forEach(function (btn) {
          btn.setAttribute('aria-disabled', 'true');
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.45';
          if (btn.tagName === 'BUTTON') btn.disabled = true;
        });
      }

      // 5. Next date / Seats left / Operational note strip
      var infoParts = [];
      if (ov.nextDate) infoParts.push(getNextDateLabel(ov.nextDate));
      if (ov.seatsLeft !== undefined && ov.seatsLeft !== '' && Number(ov.seatsLeft) > 0 && ov.status !== 'sold_out') {
        infoParts.push(getSeatsLabel(ov.seatsLeft));
      }
      if (ov.note) infoParts.push(ov.note);

      var body = card.querySelector('.amaras-cat-card-body');
      var footer = card.querySelector('.amaras-cat-card-footer');
      var existingStrip = card.querySelector('.amaras-ops-live-strip');
      if (infoParts.length && body) {
        if (!existingStrip) {
          existingStrip = document.createElement('div');
          existingStrip.className = 'amaras-ops-live-strip';
          existingStrip.style.cssText = 'margin:8px 0 10px;padding:7px 11px;border-radius:10px;background:#F3F5FF;border:1px solid rgba(88,110,255,0.22);color:#312F2F;font-size:12px;font-weight:600;line-height:1.4;';
          if (footer) body.insertBefore(existingStrip, footer);
          else body.appendChild(existingStrip);
        }
        existingStrip.textContent = infoParts.join(' • ');
      }
    });
  }

  global.AmarasStaffSync = {
    OPS_KEY: OPS_KEY,
    LODGING_OPS_KEY: LODGING_OPS_KEY,
    STAFF_ACCOUNTS_KEY: STAFF_ACCOUNTS_KEY,
    STAFF_SESSION_KEY: STAFF_SESSION_KEY,
    DEFAULT_CATALOG_TOURS: DEFAULT_CATALOG_TOURS,
    DEFAULT_STAFF_ACCOUNTS: DEFAULT_STAFF_ACCOUNTS,
    getTourOpsMap: getTourOpsMap,
    getMergedTours: getMergedTours,
    updateTourOp: updateTourOp,
    resetTourOps: resetTourOps,
    getLodgingOps: getLodgingOps,
    setLodgingStatus: setLodgingStatus,
    getStaffAccounts: getStaffAccounts,
    saveStaffAccounts: saveStaffAccounts,
    formatDateRu: formatDateRu,
    formatDaysShort: formatDaysShort,
    applyToCatalogDOM: applyToCatalogDOM
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(applyToCatalogDOM, 120);
    });
  } else {
    setTimeout(applyToCatalogDOM, 120);
  }
})(window);
, name: 'Оператор Amaras', role: 'Расписание и заявки', active: true }
  ];

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getTourOpsMap() {
    return readJson(OPS_KEY, {});
  }

  function getMergedTours() {
    var map = getTourOpsMap();
    return DEFAULT_CATALOG_TOURS.map(function (base) {
      var ov = map[base.key] || {};
      return {
        key: base.key,
        page: base.page,
        cat: base.cat,
        title: ov.title || base.title,
        days: typeof ov.days === 'string' ? ov.days : base.days,
        dep: typeof ov.dep === 'string' ? ov.dep : base.dep,
        price: typeof ov.price === 'number' && ov.price > 0 ? ov.price : base.price,
        status: ov.status || 'active', // 'active' | 'sold_out' | 'paused'
        nextDate: ov.nextDate || '',
        seatsLeft: ov.seatsLeft !== undefined && ov.seatsLeft !== '' ? ov.seatsLeft : '',
        note: ov.note || '',
        updatedAt: ov.updatedAt || '',
        updatedBy: ov.updatedBy || ''
      };
    });
  }

  function updateTourOp(key, patch, actor) {
    var map = getTourOpsMap();
    var cur = map[key] || {};
    var next = Object.assign({}, cur, patch, {
      updatedAt: new Date().toISOString(),
      updatedBy: actor || 'staff'
    });
    map[key] = next;
    writeJson(OPS_KEY, map);
    return next;
  }

  function resetTourOps() {
    localStorage.removeItem(OPS_KEY);
  }

  function getLodgingOps() {
    return readJson(LODGING_OPS_KEY, {});
  }

  function setLodgingStatus(id, status, actor) {
    var map = getLodgingOps();
    map[id] = { status: status, updatedAt: new Date().toISOString(), updatedBy: actor || 'staff' };
    writeJson(LODGING_OPS_KEY, map);
    return map[id];
  }

  function getStaffAccounts() {
    var list = readJson(STAFF_ACCOUNTS_KEY, null);
    if (!Array.isArray(list) || !list.length) {
      return JSON.parse(JSON.stringify(DEFAULT_STAFF_ACCOUNTS));
    }
    return list;
  }

  function saveStaffAccounts(list) {
    writeJson(STAFF_ACCOUNTS_KEY, list);
  }

  function formatDateRu(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function formatDaysShort(daysStr) {
    if (!daysStr) return '';
    var arr = daysStr.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (arr.length === 7) return 'Ежедневно';
    var labels = { '1': 'Пн', '2': 'Вт', '3': 'Ср', '4': 'Чт', '5': 'Пт', '6': 'Сб', '0': 'Вс' };
    return arr.map(function (d) { return labels[d] || d; }).join(', ');
  }

  function getSoldOutLabel() {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Мест нет',
      ENG: 'Sold out',
      HY: 'Տեղեր չկան',
      FR: 'Complet',
      DE: 'Ausgebucht',
      IT: 'Esaurito',
      ES: 'Agotado'
    };
    return dict[lang] || dict.RU;
  }

  function getSeatsLabel(n) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var dict = {
      RU: 'Осталось мест: ' + n,
      ENG: 'Seats left: ' + n,
      HY: 'Մնացել է տեղ՝ ' + n,
      FR: 'Places restantes : ' + n,
      DE: 'Freie Plätze: ' + n,
      IT: 'Posti rimasti: ' + n,
      ES: 'Plazas libres: ' + n
    };
    return dict[lang] || dict.RU;
  }

  function getNextDateLabel(d) {
    var lang = (localStorage.getItem('amaras_lang') || 'RU').toUpperCase();
    var f = formatDateRu(d);
    var dict = {
      RU: 'Ближайшая дата: ' + f,
      ENG: 'Next date: ' + f,
      HY: 'Մոտակա ամսաթիվ՝ ' + f,
      FR: 'Prochaine date : ' + f,
      DE: 'Nächster Termin: ' + f,
      IT: 'Prossima data: ' + f,
      ES: 'Próxima fecha: ' + f
    };
    return dict[lang] || dict.RU;
  }

  // ==================== APPLY LIVE OPS TO CATALOG PAGES ====================
  function applyToCatalogDOM() {
    var map = getTourOpsMap();
    if (!map || !Object.keys(map).length) return;

    var cards = document.querySelectorAll('.amaras-cat-tour-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      var titleEl = card.querySelector('.amaras-cat-card-title[data-i18n]');
      if (!titleEl) return;
      var key = titleEl.getAttribute('data-i18n');
      var ov = map[key];
      if (!ov) return;

      // 1. Paused -> hide card cleanly
      if (ov.status === 'paused') {
        card.style.display = 'none';
        card.setAttribute('data-ops-status', 'paused');
        return;
      }

      card.setAttribute('data-ops-status', ov.status || 'active');

      // 2. Schedule days & departure
      if (typeof ov.days === 'string' && ov.days) {
        card.setAttribute('data-days', ov.days);
      }
      if (typeof ov.dep === 'string' && ov.dep) {
        card.setAttribute('data-departure', ov.dep);
      }
      var schedPill = card.querySelector('.amaras-card-schedule-pill');
      if (schedPill && (ov.days || ov.dep)) {
        var dTxt = formatDaysShort(ov.days || card.getAttribute('data-days') || '');
        var tTxt = ov.dep || card.getAttribute('data-departure') || '';
        if (dTxt || tTxt) {
          schedPill.textContent = dTxt + (dTxt && tTxt ? ' • ' : '') + tTxt;
        }
      }

      // 3. Price update (from admin)
      if (typeof ov.price === 'number' && ov.price > 0) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(ov.price));
          priceEl.textContent = ov.price.toLocaleString('ru-RU') + ' ֏';
        }
      }

      // 4. Sold out badge & disable actions
      var thumb = card.querySelector('.amaras-cat-card-thumb');
      var existingBadge = card.querySelector('.amaras-ops-soldout-badge');
      if (ov.status === 'sold_out') {
        if (thumb && !existingBadge) {
          var badge = document.createElement('span');
          badge.className = 'amaras-ops-soldout-badge';
          badge.textContent = getSoldOutLabel();
          badge.style.cssText = 'position:absolute;top:12px;left:12px;z-index:4;background:#DC2626;color:#FFFFFF;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;letter-spacing:0.02em;box-shadow:0 4px 12px rgba(220,38,38,0.35);';
          thumb.appendChild(badge);
        }
        card.querySelectorAll('.amaras-btn-cart, .amaras-cat-card-btn, .amaras-cat-quickbook-btn').forEach(function (btn) {
          btn.setAttribute('aria-disabled', 'true');
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.45';
          if (btn.tagName === 'BUTTON') btn.disabled = true;
        });
      }

      // 5. Next date / Seats left / Operational note strip
      var infoParts = [];
      if (ov.nextDate) infoParts.push(getNextDateLabel(ov.nextDate));
      if (ov.seatsLeft !== undefined && ov.seatsLeft !== '' && Number(ov.seatsLeft) > 0 && ov.status !== 'sold_out') {
        infoParts.push(getSeatsLabel(ov.seatsLeft));
      }
      if (ov.note) infoParts.push(ov.note);

      var body = card.querySelector('.amaras-cat-card-body');
      var footer = card.querySelector('.amaras-cat-card-footer');
      var existingStrip = card.querySelector('.amaras-ops-live-strip');
      if (infoParts.length && body) {
        if (!existingStrip) {
          existingStrip = document.createElement('div');
          existingStrip.className = 'amaras-ops-live-strip';
          existingStrip.style.cssText = 'margin:8px 0 10px;padding:7px 11px;border-radius:10px;background:#F3F5FF;border:1px solid rgba(88,110,255,0.22);color:#312F2F;font-size:12px;font-weight:600;line-height:1.4;';
          if (footer) body.insertBefore(existingStrip, footer);
          else body.appendChild(existingStrip);
        }
        existingStrip.textContent = infoParts.join(' • ');
      }
    });
  }

  global.AmarasStaffSync = {
    OPS_KEY: OPS_KEY,
    LODGING_OPS_KEY: LODGING_OPS_KEY,
    STAFF_ACCOUNTS_KEY: STAFF_ACCOUNTS_KEY,
    STAFF_SESSION_KEY: STAFF_SESSION_KEY,
    DEFAULT_CATALOG_TOURS: DEFAULT_CATALOG_TOURS,
    DEFAULT_STAFF_ACCOUNTS: DEFAULT_STAFF_ACCOUNTS,
    getTourOpsMap: getTourOpsMap,
    getMergedTours: getMergedTours,
    updateTourOp: updateTourOp,
    resetTourOps: resetTourOps,
    getLodgingOps: getLodgingOps,
    setLodgingStatus: setLodgingStatus,
    getStaffAccounts: getStaffAccounts,
    saveStaffAccounts: saveStaffAccounts,
    formatDateRu: formatDateRu,
    formatDaysShort: formatDaysShort,
    applyToCatalogDOM: applyToCatalogDOM
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(applyToCatalogDOM, 120);
    });
  } else {
    setTimeout(applyToCatalogDOM, 120);
  }
})(window);
