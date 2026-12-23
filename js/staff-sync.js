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
  var LODGING_CUSTOM_KEY = 'amaras_lodging_custom_v1';
  var CAFES_OPS_KEY = 'amaras_cafes_ops_v1';
  var DISHES_KEY = 'amaras_admin_dishes';
  var DISHES_VER_KEY = 'amaras_admin_dishes_ver';
  var DISHES_VER_VAL = 'v6_132_unique';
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
    { id: 'stf_1', login: 'admin', pass: 'amaras-big-secret2026$', name: 'Главный оператор Amaras', role: 'Расписание, заявки и каталог', active: true }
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
    var migrated = false;
    list.forEach(function (acc) {
      if (acc && acc.id === 'stf_1' && acc.login === 'staff' && acc.pass === 'amaras-big-secret26$') {
        acc.login = 'admin';
        acc.pass = 'amaras-big-secret2026$';
        acc.name = 'Главный оператор Amaras';
        acc.role = 'Расписание, заявки и каталог';
        migrated = true;
      }
    });
    if (migrated) saveStaffAccounts(list);
    return list;
  }

  function saveStaffAccounts(list) {
    writeJson(STAFF_ACCOUNTS_KEY, list);
  }

  var DEFAULT_LODGING_ITEMS = [
    { id: 'htl_1', type: 'hotel', kind: 'Отель', city: 'yerevan', stars: 5, pricePerNightAmd: 68000, image: 'assets/lodging/hotel-1.jpg', title: 'Grand Tuff Palace Yerevan 5★', loc: 'Ереван, Центр', desc: 'Бутик-отель в историческом здании из розового туфа.' },
    { id: 'htl_2', type: 'hotel', kind: 'Отель', city: 'yerevan', stars: 4, pricePerNightAmd: 49000, image: 'assets/lodging/hotel-2.jpg', title: 'Ararat View Boutique Hotel 4★', loc: 'Ереван, Каскад', desc: 'Панорамный вид на Арарат и пешая доступность до Каскада.' },
    { id: 'htl_3', type: 'hotel', kind: 'Отель', city: 'dilijan', stars: 5, pricePerNightAmd: 78000, image: 'assets/lodging/hotel-3.jpg', title: 'Dilijan Pine Forest Spa Resort 5★', loc: 'Дилижан, Нацпарк', desc: 'Спа-курорт среди соснового леса и горных троп.' },
    { id: 'htl_4', type: 'hotel', kind: 'Отель', city: 'tsaghkadzor', stars: 4, pricePerNightAmd: 64000, image: 'assets/lodging/hotel-4.jpg', title: 'Tsaghkadzor Alpine Ski & Spa 4★', loc: 'Цахкадзор', desc: 'Горнолыжный отель рядом с канатной дорогой и спа-зоной.' },
    { id: 'htl_5', type: 'hotel', kind: 'Отель', city: 'sevan', stars: 4, pricePerNightAmd: 42000, image: 'assets/lodging/hotel-5.jpg', title: 'Sevan Azure Beach Resort 4★', loc: 'Озеро Севан', desc: 'Курортный отель на берегу Севана с террасой.' },
    { id: 'htl_6', type: 'hotel', kind: 'Отель', city: 'jermuk', stars: 4, pricePerNightAmd: 54000, image: 'assets/lodging/hotel-6.jpg', title: 'Jermuk Thermal Mineral Wellness 4★', loc: 'Джермук', desc: 'Оздоровительный курорт с термальными источниками.' },
    { id: 'apt_1', type: 'apartment', kind: 'Квартира', district: 'cascade', rooms: 2, pricePerNightAmd: 42000, image: 'assets/lodging/apt-1.jpg', title: 'Cascade Designer Residence (2-комн.)', loc: 'Ереван, Каскад', desc: 'Дизайнерские 2-комнатные апартаменты у Каскада.' },
    { id: 'apt_2', type: 'apartment', kind: 'Квартира', district: 'republic', rooms: 1, pricePerNightAmd: 29000, image: 'assets/lodging/apt-2.jpg', title: 'Republic Square Boutique Studio', loc: 'Ереван, Площадь Республики', desc: 'Уютная студия в двух шагах от Площади Республики.' },
    { id: 'apt_3', type: 'apartment', kind: 'Квартира', district: 'center', rooms: 3, pricePerNightAmd: 56000, image: 'assets/lodging/apt-3.jpg', title: 'Northern Avenue Family Suite (3-комн.)', loc: 'Ереван, Северный проспект', desc: 'Просторная семейная квартира в самом центре.' },
    { id: 'apt_4', type: 'apartment', kind: 'Квартира', district: 'saryan', rooms: 1, pricePerNightAmd: 32000, image: 'assets/lodging/apt-4.jpg', title: 'Saryan Wine Street Loft', loc: 'Ереван, ул. Сарьяна', desc: 'Стильный лофт на главной винной улице города.' },
    { id: 'apt_5', type: 'apartment', kind: 'Квартира', district: 'center', rooms: 3, pricePerNightAmd: 72000, image: 'assets/lodging/apt-5.jpg', title: 'Panoramic Ararat Penthouse (3-комн.)', loc: 'Ереван, Центр', desc: 'Пентхаус с террасой и видом на Арарат.' },
    { id: 'apt_6', type: 'apartment', kind: 'Квартира', district: 'cascade', rooms: 2, pricePerNightAmd: 39000, image: 'assets/lodging/apt-6.jpg', title: 'Abovyan Heritage Balcony (2-комн.)', loc: 'Ереван, ул. Абовяна', desc: 'Историческая квартира с балконом на улице Абовяна.' }
  ];

  function getLodgingCustom() {
    var d = readJson(LODGING_CUSTOM_KEY, null);
    if (!d || typeof d !== 'object') return { added: [], deletedIds: [] };
    return {
      added: Array.isArray(d.added) ? d.added : [],
      deletedIds: Array.isArray(d.deletedIds) ? d.deletedIds : []
    };
  }

  function saveLodgingCustom(d) {
    writeJson(LODGING_CUSTOM_KEY, d);
  }

  function getLodgingCatalog() {
    var custom = getLodgingCustom();
    var ops = getLodgingOps();
    var deletedSet = {};
    custom.deletedIds.forEach(function (id) { deletedSet[id] = true; });
    var base = DEFAULT_LODGING_ITEMS.slice();
    try {
      var cms = readJson('amaras_cms_overrides_v1', null);
      if (cms && cms.lodging && (cms.lodging.hotels || cms.lodging.apartments)) {
        base = []
          .concat((cms.lodging.hotels || []).map(function (x) { return Object.assign({ type: 'hotel', kind: 'Отель' }, x); }))
          .concat((cms.lodging.apartments || []).map(function (x) { return Object.assign({ type: 'apartment', kind: 'Квартира' }, x); }));
      }
    } catch (e) {}
    return base.concat(custom.added).filter(function (it) {
      return !deletedSet[it.id];
    }).map(function (it) {
      var st = (ops[it.id] && ops[it.id].status) || 'available';
      return Object.assign({}, it, { status: st });
    });
  }

  function addCustomLodging(item) {
    var custom = getLodgingCustom();
    var id = (item.type === 'apartment' ? 'apt_stf_' : 'htl_stf_') + Date.now();
    var record = {
      id: id,
      type: item.type === 'apartment' ? 'apartment' : 'hotel',
      kind: item.type === 'apartment' ? 'Квартира' : 'Отель',
      city: item.city || 'yerevan',
      district: item.district || 'center',
      stars: Number(item.stars) || 4,
      rooms: Number(item.rooms) || 2,
      pricePerNightAmd: Number(item.pricePerNightAmd) || 35000,
      image: item.image || (item.type === 'apartment' ? 'assets/lodging/apt-1.jpg' : 'assets/lodging/hotel-1.jpg'),
      title: String(item.title || 'Новый объект').trim(),
      loc: String(item.loc || 'Ереван').trim(),
      desc: String(item.desc || '').trim(),
      feat: String(item.feat || 'Wi-Fi, завтрак/кухня, кондиционер').trim()
    };
    custom.added.unshift(record);
    saveLodgingCustom(custom);
    return record;
  }

  function deleteLodgingItem(id) {
    var custom = getLodgingCustom();
    var idx = custom.added.findIndex(function (x) { return x.id === id; });
    if (idx >= 0) {
      custom.added.splice(idx, 1);
    } else if (custom.deletedIds.indexOf(id) === -1) {
      custom.deletedIds.push(id);
    }
    saveLodgingCustom(custom);
  }

  var DEFAULT_CAFE_ITEMS = [
    { id: 'cafe_c1', title: 'Кофе на песке у Каскада', tag: 'Кофейня', loc: 'Ереван, Каскад', feat: 'Восточный кофе на горячем песке', desc: 'Аутентичная кофейная традиция с видом на Арарат.', image: 'assets/armenia/cafe-sandcoffee.jpg' },
    { id: 'cafe_c2', title: 'Джаз-клуб и коктейль-бар', tag: 'Джаз & Бар', loc: 'Ереван, Центр', feat: 'Живой джаз каждый вечер', desc: 'Атмосферные вечера с живым джазом и авторской кухней.', image: 'assets/armenia/cafe-jazz.jpg' },
    { id: 'cafe_c3', title: 'Винные бары улицы Сарьяна', tag: 'Винный бар', loc: 'Ереван, ул. Сарьяна', feat: 'Армянские автохтонные вина', desc: 'Дегустации Арени, Воскеата и фермерских сыров.', image: 'assets/armenia/cafe-saryan.jpg' },
    { id: 'cafe_c4', title: 'Панорамная веранда на крыше', tag: 'Панорама', loc: 'Ереван, Центр', feat: 'Вид на город и гору Арарат', desc: 'Авторская кухня и ужины на закате.', image: 'assets/armenia/cafe-panoramic.jpg' },
    { id: 'cafe_c5', title: 'Традиционная таверна с тониром', tag: 'Таверна', loc: 'Ереван', feat: 'Хоровац, толма и горячий лаваш', desc: 'Классическое армянское застолье с национальными блюдами.', image: 'assets/armenia/cafe-tavern.jpg' },
    { id: 'cafe_c6', title: 'Рыбный ресторан у озера Севан', tag: 'Ресторан', loc: 'Озеро Севан', feat: 'Свежий севанский ишхан и сиг', desc: 'Блюда из свежей рыбы на открытой террасе у воды.', image: 'assets/armenia/cafe-sevan.jpg' }
  ];

  function getCafesOps() {
    var d = readJson(CAFES_OPS_KEY, null);
    if (!d || typeof d !== 'object') return { added: [], deletedIds: [], hiddenIds: [] };
    return {
      added: Array.isArray(d.added) ? d.added : [],
      deletedIds: Array.isArray(d.deletedIds) ? d.deletedIds : [],
      hiddenIds: Array.isArray(d.hiddenIds) ? d.hiddenIds : []
    };
  }

  function saveCafesOps(d) {
    writeJson(CAFES_OPS_KEY, d);
  }

  function getCafesCatalog() {
    var ops = getCafesOps();
    var delSet = {};
    var hidSet = {};
    ops.deletedIds.forEach(function (id) { delSet[id] = true; });
    ops.hiddenIds.forEach(function (id) { hidSet[id] = true; });
    return DEFAULT_CAFE_ITEMS.concat(ops.added).filter(function (c) {
      return !delSet[c.id];
    }).map(function (c) {
      return Object.assign({}, c, { active: !hidSet[c.id] });
    });
  }

  function addCafeItem(item) {
    var ops = getCafesOps();
    var rec = {
      id: 'cafe_stf_' + Date.now(),
      title: String(item.title || 'Новое заведение').trim(),
      tag: String(item.tag || 'Ресторан').trim(),
      loc: String(item.loc || 'Ереван').trim(),
      feat: String(item.feat || 'Армянская и авторская кухня').trim(),
      desc: String(item.desc || '').trim(),
      image: item.image || 'assets/armenia/cafe-tavern.jpg'
    };
    ops.added.unshift(rec);
    saveCafesOps(ops);
    return rec;
  }

  function deleteCafeItem(id) {
    var ops = getCafesOps();
    var idx = ops.added.findIndex(function (x) { return x.id === id; });
    if (idx >= 0) {
      ops.added.splice(idx, 1);
    } else if (ops.deletedIds.indexOf(id) === -1) {
      ops.deletedIds.push(id);
    }
    saveCafesOps(ops);
  }

  function toggleCafeVisibility(id) {
    var ops = getCafesOps();
    var idx = ops.hiddenIds.indexOf(id);
    if (idx >= 0) ops.hiddenIds.splice(idx, 1);
    else ops.hiddenIds.push(id);
    saveCafesOps(ops);
    return idx < 0 ? false : true;
  }

  function getDishesCatalog() {
    var base = Array.isArray(global.AMARAS_DISHES_132) ? global.AMARAS_DISHES_132 : [];
    try {
      var ver = localStorage.getItem(DISHES_VER_KEY);
      var raw = localStorage.getItem(DISHES_KEY);
      if (ver === DISHES_VER_VAL && raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      if (base.length) {
        localStorage.setItem(DISHES_KEY, JSON.stringify(base));
        localStorage.setItem(DISHES_VER_KEY, DISHES_VER_VAL);
      }
    } catch (e) {}
    return base.slice();
  }

  function saveDishesCatalog(list) {
    writeJson(DISHES_KEY, list);
    try { localStorage.setItem(DISHES_VER_KEY, DISHES_VER_VAL); } catch (e) {}
  }

  function addDishItem(item) {
    var list = getDishesCatalog();
    var cats = Array.isArray(global.AMARAS_DISH_CATEGORIES) ? global.AMARAS_DISH_CATEGORIES : [];
    var catObj = cats.find(function (c) { return c.id === item.category; }) || cats[0] || { id: 'meat', RU: 'Мясные блюда', ENG: 'Meat', HY: 'Մսային' };
    var rec = {
      id: 'dish_stf_' + Date.now(),
      category: item.category || catObj.id,
      name: String(item.name || 'Новое блюдо').trim(),
      nameRu: String(item.name || 'Новое блюдо').trim(),
      nameHy: String(item.nameHy || item.name || '').trim(),
      description: String(item.description || '').trim(),
      tag: catObj.RU || 'Блюдо',
      tagEn: catObj.ENG || 'Dish',
      tagHy: catObj.HY || '',
      images: [item.image || 'assets/armenia/card-dishes.jpg'],
      active: true
    };
    list.unshift(rec);
    saveDishesCatalog(list);
    return rec;
  }

  function deleteDishItem(id) {
    var list = getDishesCatalog().filter(function (d) { return d.id !== id; });
    saveDishesCatalog(list);
  }

  function toggleDishActive(id) {
    var list = getDishesCatalog();
    var nextActive = true;
    list.forEach(function (d) {
      if (d.id === id) {
        d.active = d.active === false ? true : false;
        nextActive = d.active;
      }
    });
    saveDishesCatalog(list);
    return nextActive;
  }

  function applyToCafesDOM() {
    if (typeof document === 'undefined' || !global.location) return;
    if (global.location.pathname.indexOf('armenia-cafes') === -1) return;
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!grid) return;

    var ops = getCafesOps();
    var delSet = {};
    var hidSet = {};
    ops.deletedIds.forEach(function (id) { delSet[id] = true; });
    ops.hiddenIds.forEach(function (id) { hidSet[id] = true; });

    grid.querySelectorAll('.amaras-staff-added-cafe').forEach(function (n) { n.remove(); });
    grid.querySelectorAll('.amaras-cat-tour-card').forEach(function (card) {
      var titleEl = card.querySelector('[data-i18n^="cafe_c"]');
      var key = titleEl ? titleEl.getAttribute('data-i18n') : '';
      var m = key ? key.match(/^(cafe_c\d+)_/) : null;
      var cid = m ? m[1] : '';
      if (cid && (delSet[cid] || hidSet[cid])) {
        card.style.display = 'none';
        card.setAttribute('data-staff-hidden', '1');
      } else {
        card.style.display = '';
        card.removeAttribute('data-staff-hidden');
      }
    });

    function escHtml(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    ops.added.forEach(function (c) {
      if (hidSet[c.id]) return;
      var div = document.createElement('div');
      div.className = 'amaras-cat-tour-card amaras-staff-added-cafe';
      div.innerHTML =
        '<div class="amaras-cat-card-thumb">' +
          '<img src="' + escHtml(c.image || 'assets/armenia/cafe-tavern.jpg') + '" alt="' + escHtml(c.title) + '" class="amaras-cat-card-img" loading="lazy" width="600" height="400" decoding="async" />' +
          '<span class="amaras-cat-card-badge">' + escHtml(c.tag || 'Ресторан') + '</span>' +
        '</div>' +
        '<div class="amaras-cat-card-body">' +
          '<h3 class="amaras-cat-card-title">' + escHtml(c.title) + '</h3>' +
          '<p class="amaras-cat-card-desc">' + escHtml(c.desc) + '</p>' +
          '<div class="amaras-cat-card-route"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>' + escHtml(c.loc) + '</span></div>' +
          (c.feat ? '<ul class="amaras-cat-card-features"><li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#586EFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + escHtml(c.feat) + '</span></li></ul>' : '') +
        '</div>';
      grid.insertBefore(div, grid.firstChild);
    });

    var visibleCount = Array.prototype.filter.call(grid.querySelectorAll('.amaras-cat-tour-card'), function (el) {
      return el.style.display !== 'none';
    }).length;
    var cntEl = document.querySelector('.amaras-cat-grid-count');
    if (cntEl) cntEl.textContent = String(visibleCount);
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
    LODGING_CUSTOM_KEY: LODGING_CUSTOM_KEY,
    CAFES_OPS_KEY: CAFES_OPS_KEY,
    DISHES_KEY: DISHES_KEY,
    STAFF_ACCOUNTS_KEY: STAFF_ACCOUNTS_KEY,
    STAFF_SESSION_KEY: STAFF_SESSION_KEY,
    DEFAULT_CATALOG_TOURS: DEFAULT_CATALOG_TOURS,
    DEFAULT_STAFF_ACCOUNTS: DEFAULT_STAFF_ACCOUNTS,
    DEFAULT_LODGING_ITEMS: DEFAULT_LODGING_ITEMS,
    DEFAULT_CAFE_ITEMS: DEFAULT_CAFE_ITEMS,
    getTourOpsMap: getTourOpsMap,
    getMergedTours: getMergedTours,
    updateTourOp: updateTourOp,
    resetTourOps: resetTourOps,
    getLodgingOps: getLodgingOps,
    setLodgingStatus: setLodgingStatus,
    getLodgingCustom: getLodgingCustom,
    getLodgingCatalog: getLodgingCatalog,
    addCustomLodging: addCustomLodging,
    deleteLodgingItem: deleteLodgingItem,
    getCafesOps: getCafesOps,
    getCafesCatalog: getCafesCatalog,
    addCafeItem: addCafeItem,
    deleteCafeItem: deleteCafeItem,
    toggleCafeVisibility: toggleCafeVisibility,
    getDishesCatalog: getDishesCatalog,
    saveDishesCatalog: saveDishesCatalog,
    addDishItem: addDishItem,
    deleteDishItem: deleteDishItem,
    toggleDishActive: toggleDishActive,
    getStaffAccounts: getStaffAccounts,
    saveStaffAccounts: saveStaffAccounts,
    formatDateRu: formatDateRu,
    formatDaysShort: formatDaysShort,
    applyToCatalogDOM: applyToCatalogDOM,
    applyToCafesDOM: applyToCafesDOM
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(function () {
        applyToCatalogDOM();
        applyToCafesDOM();
      }, 120);
    });
  } else {
    setTimeout(function () {
      applyToCatalogDOM();
      applyToCafesDOM();
    }, 120);
  }
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('storage', function (e) {
      if (e.key === CAFES_OPS_KEY) applyToCafesDOM();
      if (e.key === OPS_KEY) applyToCatalogDOM();
    });
  }
})(window);
