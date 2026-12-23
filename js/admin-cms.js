/**
 * Amaras Tour — Universal Admin CMS Module (js/admin-cms.js)
 * Makes EVERYTHING on the website editable from admin.html:
 * 1) Hotels & Apartments full CRUD (titles, prices, photos, descriptions, amenities, add/delete)
 * 2) Promo Codes CRUD + Hourly Car Rental Tariff Editor (Standard / Comfort / Premium)
 * 3) Global Contacts & Office Editor + Universal All-Site Text Editor (all 1545+ keys x 7 languages)
 * 4) Full JSON Backup Export / Import for all admin data
 */
(function (global) {
  'use strict';

  var CMS_KEY = 'amaras_cms_overrides_v1';

  var DEFAULT_CONTACTS = {
    phone: '+374 99 250 525',
    whatsapp: '37499250525',
    telegram: 'amarastour',
    instagram: 'amarastourarmenia',
    email: 'info@amarastour.com',
    address: 'ул. Верин Антараин 144/3, Ереван',
    hours: 'Офис: Пн–Пт 10:00–19:00, Сб–Вс 11:00–16:00 • Онлайн 24/7'
  };

  var DEFAULT_HOTELS = [
    { id: 'htl_1', city: 'yerevan', stars: 5, pricePerNightAmd: 78000, image: 'assets/lodging/hotel-1.jpg', title: 'Grand Tuff Palace Yerevan 5★', desc: 'Флагманский пятизвёздочный отель в здании из розового туфа: спа-центр, ресторан высокой армянской кухни и консьерж 24/7.', loc: 'Ереван • ул. Абовяна', feat: 'Завтрак включён • SPA и бассейн • Центр города', lat: 40.1811, lng: 44.5162, amenities: ['breakfast', 'spa', 'parking'] },
    { id: 'htl_2', city: 'yerevan', stars: 4, pricePerNightAmd: 46000, image: 'assets/lodging/hotel-2.jpg', title: 'Ararat View Boutique Hotel 4★', desc: 'Элегантный бутик-отель с панорамным видом на гору Арарат и тихой террасой на крыше.', loc: 'Ереван • Малый Центр', feat: 'Вид на Арарат • Завтрак • Трансфер из EVN', lat: 40.1778, lng: 44.5125, amenities: ['breakfast', 'ararat', 'parking'] },
    { id: 'htl_3', city: 'dilijan', stars: 5, pricePerNightAmd: 68000, image: 'assets/lodging/hotel-3.jpg', title: 'Dilijan Pine Forest Spa Resort 5★', desc: 'Загородный альпийский курорт среди сосновых гор Дилижана с тёплым панорамным бассейном и банным комплексом.', loc: 'Дилижан • Тавуш', feat: 'Панорамный бассейн • Лес • Полный пансион', lat: 40.7418, lng: 44.8632, amenities: ['breakfast', 'spa', 'ararat', 'parking'] },
    { id: 'htl_4', city: 'tsaghkadzor', stars: 4, pricePerNightAmd: 44000, image: 'assets/lodging/hotel-4.jpg', title: 'Tsaghkadzor Alpine Ski & Spa 4★', desc: 'Современный горный отель рядом с канатной дорогой Цахкадзора: тёплый бассейн, сауна и прокат снаряжения.', loc: 'Цахкадзор • Котайк', feat: 'У канатной дороги • SPA • Завтрак', lat: 40.5327, lng: 44.7254, amenities: ['breakfast', 'spa', 'ararat', 'parking'] },
    { id: 'htl_5', city: 'sevan', stars: 4, pricePerNightAmd: 42000, image: 'assets/lodging/hotel-5.jpg', title: 'Sevan Azure Beach Resort 4★', desc: 'Курортный отель на берегу озера Севан с собственным пляжем, террасой и рестораном свежей рыбы.', loc: 'Озеро Севан • Гегаркуник', feat: 'Первая линия • Вид на озеро • Парковка', lat: 40.5625, lng: 45.0102, amenities: ['breakfast', 'ararat', 'parking'] },
    { id: 'htl_6', city: 'jermuk', stars: 4, pricePerNightAmd: 54000, image: 'assets/lodging/hotel-6.jpg', title: 'Jermuk Thermal Mineral Wellness 4★', desc: 'Оздоровительный спа-отель в каньоне Джермука с термальным бассейном и лечебными минеральными программами.', loc: 'Джермук • Вайоц Дзор', feat: 'Термальный бассейн • Вид на каньон • SPA', lat: 39.8417, lng: 45.6725, amenities: ['breakfast', 'spa', 'ararat'] }
  ];

  var DEFAULT_APARTMENTS = [
    { id: 'apt_1', district: 'cascade', rooms: 2, pricePerNightAmd: 42000, image: 'assets/lodging/apt-1.jpg', title: 'Cascade Designer Residence (2-комн.)', desc: 'Светлые дизайнерские апартаменты в двух шагах от Большого Каскада, кофеен и галерей.', loc: 'Ереван • Каскад', feat: '2 комнаты • Кухня • Wi-Fi 200 Мбит/с', lat: 40.1912, lng: 44.5155, amenities: ['kitchen', 'balcony', 'self'] },
    { id: 'apt_2', district: 'republic', rooms: 1, pricePerNightAmd: 29000, image: 'assets/lodging/apt-2.jpg', title: 'Republic Square Boutique Studio', desc: 'Уютная минималистичная студия прямо у Площади Республики и поющих фонтанов.', loc: 'Ереван • Площадь Республики', feat: 'Студия • Самостоятельное заселение 24/7', lat: 40.1782, lng: 44.5138, amenities: ['kitchen', 'self'] },
    { id: 'apt_3', district: 'center', rooms: 3, pricePerNightAmd: 56000, image: 'assets/lodging/apt-3.jpg', title: 'Northern Avenue Family Suite (3-комн.)', desc: 'Просторная семейная квартира с двумя спальнями и гостиной на пешеходном Северном проспекте.', loc: 'Ереван • Северный проспект', feat: 'До 6 гостей • 2 спальни • Консьерж', lat: 40.1822, lng: 44.5149, amenities: ['kitchen', 'balcony', 'concierge'] },
    { id: 'apt_4', district: 'saryan', rooms: 1, pricePerNightAmd: 32000, image: 'assets/lodging/apt-4.jpg', title: 'Saryan Wine Street Loft', desc: 'Стильный лофт на гастрономической улице Саряна среди винных баров и авторских ресторанов.', loc: 'Ереван • ул. Саряна', feat: 'Лофт • Кофемашина • Тихий двор', lat: 40.1846, lng: 44.5082, amenities: ['kitchen', 'self', 'balcony'] },
    { id: 'apt_5', district: 'center', rooms: 3, pricePerNightAmd: 72000, image: 'assets/lodging/apt-5.jpg', title: 'Panoramic Ararat Penthouse (3-комн.)', desc: 'Премиальный пентхаус с большой террасой и прямым видом на Арарат в самом центре Еревана.', loc: 'Ереван • Северный проспект', feat: 'Терраса • Вид на Арарат • Консьерж 24/7', lat: 40.1829, lng: 44.5152, amenities: ['kitchen', 'balcony', 'concierge'] },
    { id: 'apt_6', district: 'cascade', rooms: 2, pricePerNightAmd: 39000, image: 'assets/lodging/apt-6.jpg', title: 'Abovyan Heritage Balcony (2-комн.)', desc: 'Тёплые апартаменты с зелёным балконом на исторической улице Абовяна в 5 минутах от Оперы.', loc: 'Ереван • ул. Абовяна', feat: 'Балкон • Посудомоечная машина • Кондиционер', lat: 40.1838, lng: 44.5191, amenities: ['kitchen', 'balcony', 'self'] }
  ];

  var DEFAULT_PROMOS = { AMARAS5: 5, WELCOME10: 10, AMARAS10: 10 };

  var DEFAULT_HOURLY = {
    standard: { yerevan: { 1: 12000, 4: 30000, 8: 52000, 12: 68000 }, armenia: { 1: 15000, 4: 37500, 8: 65000, 12: 85000 } },
    comfort: { yerevan: { 1: 18000, 4: 46000, 8: 78000, 12: 98000 }, armenia: { 1: 22500, 4: 57500, 8: 97500, 12: 122500 } },
    premium: { yerevan: { 1: 30000, 4: 80000, 8: 138000, 12: 175000 }, armenia: { 1: 37500, 4: 100000, 8: 172500, 12: 218000 } }
  };

  var cmsState = {
    lodgingTab: 'hotels',
    textLang: 'RU',
    textGroup: 'all',
    textQuery: '',
    onlyModified: false,
    textPage: 1,
    editingLodging: null
  };

  function readStore() {
    try {
      var raw = localStorage.getItem(CMS_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeStore(obj) {
    try {
      localStorage.setItem(CMS_KEY, JSON.stringify(obj));
    } catch (e) {
      alert('Ошибка сохранения в localStorage (возможно, слишком большое фото).');
    }
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof global.showAdminToast === 'function') {
      global.showAdminToast(msg);
    } else if (global.AmarasToast && typeof global.AmarasToast.show === 'function') {
      global.AmarasToast.show(msg, 'success');
    } else {
      alert(msg);
    }
  }

  function getLodgingList(kind) {
    var store = readStore();
    if (store.lodging && Array.isArray(store.lodging[kind])) {
      return store.lodging[kind];
    }
    return JSON.parse(JSON.stringify(kind === 'apartments' ? DEFAULT_APARTMENTS : DEFAULT_HOTELS));
  }

  function saveLodgingList(kind, list) {
    var store = readStore();
    store.lodging = store.lodging || {};
    store.lodging[kind] = list;
    writeStore(store);
  }

  // ==================== MOUNT TABS & PANES INTO ADMIN.HTML ====================
  function mountAdminTabs() {
    var sidebar = document.querySelector('.amaras-admin-sidebar');
    var sidebarBottom = sidebar ? sidebar.querySelector('.amaras-admin-sidebar-bottom') : null;
    var mobileTabs = document.querySelector('.amaras-admin-mobile-tabs');
    var main = document.querySelector('.amaras-admin-main');
    if (!sidebar || !main || document.getElementById('tab-cms')) return;

    var newNavItems = [
      {
        id: 'staffops',
        label: 'Расписание и /staff',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
      },
      {
        id: 'lodging',
        label: 'Отели и квартиры',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>'
      },
      {
        id: 'promos',
        label: 'Промокоды',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>'
      },
      {
        id: 'cms',
        label: 'Контакты и инфо',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>'
      }
    ];

    newNavItems.forEach(function (n) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'amaras-admin-nav-item';
      btn.setAttribute('data-tab', n.id);
      btn.innerHTML = n.icon + '<span>' + n.label + '</span>';
      btn.addEventListener('click', function () {
        if (typeof global.switchAdminTab === 'function') global.switchAdminTab(n.id);
        renderTabContent(n.id);
      });
      if (sidebarBottom) sidebar.insertBefore(btn, sidebarBottom);
      else sidebar.appendChild(btn);

      if (mobileTabs) {
        var mBtn = document.createElement('button');
        mBtn.type = 'button';
        mBtn.className = 'amaras-admin-mobile-tab';
        mBtn.setAttribute('data-tab', n.id);
        mBtn.innerHTML = n.icon + '<span>' + n.label + '</span>';
        mBtn.addEventListener('click', function () {
          if (typeof global.switchAdminTab === 'function') global.switchAdminTab(n.id);
          renderTabContent(n.id);
        });
        mobileTabs.appendChild(mBtn);
      }
    });

    // TAB: LODGING
    var secLodging = document.createElement('section');
    secLodging.id = 'tab-lodging';
    secLodging.className = 'amaras-admin-tab-pane';
    secLodging.innerHTML =
      '<div class="amaras-admin-pane-header">' +
        '<div>' +
          '<h2 class="amaras-admin-pane-title">Отели и квартиры</h2>' +
          '<p class="amaras-admin-pane-subtitle">Редактируйте названия, цены за ночь, описания, удобства и фото — изменения сразу видны на сайте</p>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="amaras-admin-btn-outline" onclick="AmarasAdminCMS.resetLodging()">Сбросить к стандарту</button>' +
          '<button type="button" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.openLodgingModal(null)">+ Добавить объект</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:18px;">' +
        '<button type="button" id="cmsLdgBtnHotels" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.setLodgingKind(\'hotels\')">Отели в Армении</button>' +
        '<button type="button" id="cmsLdgBtnApts" class="amaras-admin-btn-outline" onclick="AmarasAdminCMS.setLodgingKind(\'apartments\')">Квартиры в Ереване</button>' +
      '</div>' +
      '<div id="cmsLodgingGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px;"></div>';
    main.appendChild(secLodging);

    // TAB: PROMOS & HOURLY TARIFFS
    var secPromos = document.createElement('section');
    secPromos.id = 'tab-promos';
    secPromos.className = 'amaras-admin-tab-pane';
    secPromos.innerHTML =
      '<div class="amaras-admin-pane-header">' +
        '<div>' +
          '<h2 class="amaras-admin-pane-title">Промокоды и почасовые тарифы</h2>' +
          '<p class="amaras-admin-pane-subtitle">Управление скидочными кодами для корзины и тарифами почасовой аренды авто с водителем</p>' +
        '</div>' +
      '</div>' +
      '<div class="amaras-admin-card" style="margin-bottom:20px;padding:20px;">' +
        '<h3 style="margin:0 0 12px;color:#FFF;font-size:16px;">Промокоды корзины</h3>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<input type="text" id="cmsNewPromoCode" class="amaras-admin-form-input" placeholder="Код (например SUMMER15)" style="max-width:240px;text-transform:uppercase;" />' +
          '<input type="number" id="cmsNewPromoPct" class="amaras-admin-form-input" placeholder="Скидка %" min="1" max="80" value="10" style="max-width:130px;" />' +
          '<button type="button" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.addPromo()">+ Добавить промокод</button>' +
        '</div>' +
        '<div id="cmsPromosList" style="display:flex;flex-wrap:wrap;gap:10px;"></div>' +
      '</div>' +
      '<div class="amaras-admin-card" style="padding:20px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<h3 style="margin:0;color:#FFF;font-size:16px;display:none;">Тарифы почасовой аренды (AMD)</h3>' +
          '<button type="button" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.saveHourlyTariffs()">Сохранить тарифы</button>' +
        '</div>' +
        '<div id="cmsHourlyEditor" style="overflow-x:auto;"></div>' +
      '</div>';
    main.appendChild(secPromos);

    // TAB: UNIVERSAL ALL-SITE CMS
    var secCms = document.createElement('section');
    secCms.id = 'tab-cms';
    secCms.className = 'amaras-admin-tab-pane';
    secCms.innerHTML =
      '<div class="amaras-admin-pane-header">' +
        '<div>' +
          '<h2 class="amaras-admin-pane-title">Редактор всего сайта (CMS)</h2>' +
          '<p class="amaras-admin-pane-subtitle">Контакты, офис, соцсети и редактирование абсолютно любого текста на всех 23 страницах и 7 языках</p>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="amaras-admin-btn-outline" onclick="AmarasAdminCMS.exportBackup()">Экспорт JSON</button>' +
          '<label class="amaras-admin-btn-outline" style="cursor:pointer;margin:0;display:inline-flex;align-items:center;">Импорт JSON<input type="file" accept=".json" style="display:none;" onchange="AmarasAdminCMS.importBackup(event)" /></label>' +
          '<button type="button" class="amaras-admin-btn-outline" style="color:#FF5C5C;border-color:rgba(255,92,92,0.4);" onclick="AmarasAdminCMS.resetAllCms()">Сбросить CMS</button>' +
        '</div>' +
      '</div>' +

      // Contacts & Office Quick Card
      '<div class="amaras-admin-card" style="padding:20px;margin-bottom:20px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<h3 style="margin:0;color:#FFF;font-size:16px;">Контакты, офис и соцсети</h3>' +
          '<button type="button" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.saveContacts()">Сохранить контакты</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">' +
          '<div><label class="amaras-admin-form-label">Телефон (отображение)</label><input id="cmsPhone" class="amaras-admin-form-input" /></div>' +
          '<div><label class="amaras-admin-form-label">WhatsApp (цифры без +)</label><input id="cmsWa" class="amaras-admin-form-input" /></div>' +
          '<div><label class="amaras-admin-form-label">Telegram (без @)</label><input id="cmsTg" class="amaras-admin-form-input" /></div>' +
          '<div><label class="amaras-admin-form-label">Instagram (без @)</label><input id="cmsIg" class="amaras-admin-form-input" /></div>' +
          '<div><label class="amaras-admin-form-label">Email</label><input id="cmsEmail" class="amaras-admin-form-input" /></div>' +
          '<div><label class="amaras-admin-form-label">Режим работы</label><input id="cmsHours" class="amaras-admin-form-input" /></div>' +
          '<div style="grid-column:1/-1;"><label class="amaras-admin-form-label">Адрес офиса</label><input id="cmsAddress" class="amaras-admin-form-input" /></div>' +
        '</div>' +
      '</div>' +

      // Universal Text Editor (collapsed by default so owner sees only business info)
      '<details class="amaras-admin-card" style="padding:18px 20px;">' +
        '<summary style="cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-weight:700;color:#E5E7EB;font-size:15px;">' +
          '<span>Расширенный редактор переводов сайта (<span id="cmsKeysCount">0</span>) — для точечных правок текста</span>' +
          '<span id="cmsModifiedBadge" style="font-size:12.5px;color:#C7FF32;font-weight:700;"></span>' +
        '</summary>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0;">' +
          '<select id="cmsLangSel" class="amaras-admin-form-select" style="max-width:120px;" onchange="AmarasAdminCMS.onTextFilterChange()">' +
            '<option value="RU">RU</option><option value="ENG">ENG</option><option value="HY">HY</option><option value="FR">FR</option><option value="DE">DE</option><option value="IT">IT</option><option value="ES">ES</option>' +
          '</select>' +
          '<select id="cmsGroupSel" class="amaras-admin-form-select" style="max-width:230px;" onchange="AmarasAdminCMS.onTextFilterChange()">' +
            '<option value="all">Все разделы сайта</option>' +
            '<option value="home">Главная страница и блог</option>' +
            '<option value="tours">Туры и карточка тура</option>' +
            '<option value="transport">Трансферы, аренда и автопарк</option>' +
            '<option value="lodging">Отели и квартиры</option>' +
            '<option value="guide">Гид по Армении и Памятка</option>' +
            '<option value="cart">Корзина и оплата</option>' +
            '<option value="trust">FAQ, Условия, Политика</option>' +
            '<option value="nav">Меню и футер</option>' +
          '</select>' +
          '<input type="search" id="cmsSearchInp" class="amaras-admin-form-input" placeholder="Поиск по тексту..." style="flex:1;min-width:220px;" oninput="AmarasAdminCMS.onTextFilterChange()" />' +
          '<label style="display:inline-flex;align-items:center;gap:6px;color:#E5E7EB;font-size:13px;cursor:pointer;">' +
            '<input type="checkbox" id="cmsOnlyModCb" onchange="AmarasAdminCMS.onTextFilterChange()" /> Только изменённые' +
          '</label>' +
        '</div>' +
        '<div id="cmsTextsList" style="display:flex;flex-direction:column;gap:10px;"></div>' +
        '<div id="cmsTextsPager" style="display:flex;justify-content:center;gap:8px;margin-top:16px;flex-wrap:wrap;"></div>' +
      '</details>';
    main.appendChild(secCms);

    // PANE 4: STAFF ACCOUNTS & ALL-SITE TOUR SCHEDULE/PRICES
    var secStaffOps = document.createElement('section');
    secStaffOps.className = 'amaras-admin-section';
    secStaffOps.id = 'tab-staffops';
    secStaffOps.innerHTML =
      '<div class="amaras-admin-section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
        '<div>' +
          '<h1 class="amaras-admin-page-title">Расписание туров и доступ /staff</h1>' +
          '<p class="amaras-admin-page-subtitle">Управление ценами, датами и актуальностью всех 23 туров + доступы для сотрудников в отдельную панель /staff</p>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<a href="staff.html" target="_blank" class="amaras-admin-btn-lime" style="text-decoration:none;display:inline-flex;align-items:center;">Открыть /staff →</a>' +
        '</div>' +
      '</div>' +

      // Staff Accounts Card
      '<div class="amaras-admin-card" style="padding:20px;margin-bottom:20px;">' +
        '<h3 style="margin:0 0 12px;color:#FFF;font-size:16px;">Сотрудники с доступом в /staff</h3>' +
        '<p style="margin:0 0 14px;font-size:13px;color:rgba(255,255,255,0.65);">Сотрудники могут менять только даты, наличие мест, актуальность туров и статусы заявок — без доступа к контактам, промокодам и настройкам сайта.</p>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:10px;margin-bottom:14px;">' +
          '<input id="cmsStaffName" class="amaras-admin-form-input" placeholder="Имя (напр. Анна)" />' +
          '<input id="cmsStaffLogin" class="amaras-admin-form-input" placeholder="Логин (напр. anna)" />' +
          '<input id="cmsStaffPass" class="amaras-admin-form-input" placeholder="Пароль" />' +
          '<input id="cmsStaffRole" class="amaras-admin-form-input" placeholder="Роль (Оператор туров)" />' +
          '<button type="button" class="amaras-admin-btn-lime" onclick="AmarasAdminCMS.addStaffAccount()">+ Добавить сотрудника</button>' +
        '</div>' +
        '<div id="cmsStaffAccountsList" style="display:flex;flex-direction:column;gap:8px;"></div>' +
      '</div>' +

      // Quick All-23-Tours Business Controls
      '<div class="amaras-admin-card" style="padding:20px;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">' +
          '<h3 style="margin:0;color:#FFF;font-size:16px;">Все туры на сайте (цены, даты и актуальность)</h3>' +
          '<input type="search" id="cmsOpsSearch" class="amaras-admin-form-input" placeholder="Поиск тура..." style="max-width:260px;" oninput="AmarasAdminCMS.renderStaffOpsTab()" />' +
        '</div>' +
        '<div id="cmsTourOpsList" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:14px;"></div>' +
      '</div>';
    main.appendChild(secStaffOps);

    // MODAL: ADD/EDIT LODGING
    var modal = document.createElement('div');
    modal.id = 'modalCmsLodging';
    modal.className = 'amaras-admin-modal-overlay';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cmsLdgModalTitle');
    modal.innerHTML =
      '<div class="amaras-admin-modal" style="max-width:620px;max-height:92vh;max-height:92dvh;overflow-y:auto;">' +
        '<div class="amaras-admin-modal-header">' +
          '<h3 class="amaras-admin-modal-title" id="cmsLdgModalTitle">Редактировать объект</h3>' +
          '<button type="button" class="amaras-admin-modal-close" aria-label="Закрыть" onclick="closeModal(\'modalCmsLodging\')">✕</button>' +
        '</div>' +
        '<form onsubmit="AmarasAdminCMS.submitLodgingModal(event)">' +
          '<div class="amaras-admin-modal-body" style="display:flex;flex-direction:column;gap:12px;">' +
            '<div><label class="amaras-admin-form-label">Название *</label><input id="cmsLdgTitle" class="amaras-admin-form-input" required /></div>' +
            '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;">' +
              '<div><label class="amaras-admin-form-label">Цена за ночь (AMD) *</label><input type="number" id="cmsLdgPrice" class="amaras-admin-form-input" required min="5000" /></div>' +
              '<div><label class="amaras-admin-form-label" id="cmsLdgSubLbl">Город / Район</label><input id="cmsLdgRegion" class="amaras-admin-form-input" placeholder="yerevan / dilijan / cascade..." /></div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;">' +
              '<div><label class="amaras-admin-form-label" id="cmsLdgNumLbl">Звёзды / Комнаты</label><input type="number" id="cmsLdgNum" class="amaras-admin-form-input" min="1" max="5" value="4" /></div>' +
              '<div><label class="amaras-admin-form-label">Адрес / Локация</label><input id="cmsLdgLoc" class="amaras-admin-form-input" placeholder="Ереван • Центр" /></div>' +
            '</div>' +
            '<div><label class="amaras-admin-form-label">Описание *</label><textarea id="cmsLdgDesc" class="amaras-admin-form-input" rows="3" required></textarea></div>' +
            '<div><label class="amaras-admin-form-label">Удобства (через •)</label><input id="cmsLdgFeat" class="amaras-admin-form-input" placeholder="Завтрак включён • SPA • Wi-Fi" /></div>' +
            '<div>' +
              '<label class="amaras-admin-form-label">Фото (URL или загрузить)</label>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<input id="cmsLdgImg" class="amaras-admin-form-input" style="flex:1;min-width:180px;" placeholder="assets/lodging/hotel-1.jpg" />' +
                '<label class="amaras-admin-btn-outline" style="cursor:pointer;margin:0;display:inline-flex;align-items:center;">Загрузить<input type="file" accept="image/*" style="display:none;" onchange="AmarasAdminCMS.uploadLodgingPhoto(event)" /></label>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-admin-modal-footer" style="display:flex;justify-content:flex-end;gap:8px;">' +
            '<button type="button" class="amaras-admin-btn-outline" onclick="closeModal(\'modalCmsLodging\')">Отмена</button>' +
            '<button type="submit" class="amaras-admin-btn-lime">Сохранить</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(modal);
  }

  function renderTabContent(tabId) {
    if (tabId === 'staffops') renderStaffOpsTab();
    if (tabId === 'lodging') renderLodgingTab();
    if (tabId === 'promos') renderPromosTab();
    if (tabId === 'cms') renderCmsTab();
  }

  // ==================== 0. STAFF ACCOUNTS & TOUR OPS ====================
  function renderStaffOpsTab() {
    var sync = global.AmarasStaffSync;
    if (!sync) return;

    // Staff accounts
    var accWrap = document.getElementById('cmsStaffAccountsList');
    if (accWrap) {
      var accs = sync.getStaffAccounts();
      accWrap.innerHTML = accs.map(function (a) {
        var isActive = a.active !== false;
        return (
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#2C2A2A;border:1px solid rgba(255,255,255,0.08);opacity:' + (isActive ? '1' : '0.65') + ';">' +
            '<div style="font-size:13.5px;color:#FFF;">' +
              '<strong>' + esc(a.name) + '</strong> <span style="color:#C7FF32;">(' + esc(a.role || 'Оператор') + ')</span> ' +
              (isActive ? '<span style="font-size:11px;color:#86EFAC;margin-left:6px;">● Активен</span>' : '<span style="font-size:11px;color:#FCA5A5;margin-left:6px;">● Отключён</span>') + '<br/>' +
              '<span style="color:rgba(255,255,255,0.68);font-size:12.5px;">Логин: <code>' + esc(a.login) + '</code> • Пароль: <code data-masked-pass="' + esc(a.pass) + '" style="cursor:pointer;" title="Нажмите, чтобы показать/скрыть" onclick="this.textContent=this.textContent===\'••••••••\'?this.getAttribute(\'data-masked-pass\'):\'••••••••\'">••••••••</code></span>' +
            '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" class="amaras-admin-btn-outline" onclick="AmarasAdminCMS.toggleStaffAccount(\'' + esc(a.id) + '\')">' + (isActive ? 'Отключить' : 'Включить') + '</button>' +
              '<button type="button" class="amaras-admin-btn-outline" onclick="AmarasAdminCMS.changeStaffPassword(\'' + esc(a.id) + '\')">Сменить пароль</button>' +
              '<button type="button" class="amaras-admin-btn-outline" style="color:#FCA5A5;border-color:rgba(239,68,68,0.4);" onclick="AmarasAdminCMS.deleteStaffAccount(\'' + esc(a.id) + '\')">Удалить</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    // All 23 tours quick controls
    var opsWrap = document.getElementById('cmsTourOpsList');
    if (opsWrap) {
      var q = ((document.getElementById('cmsOpsSearch') || {}).value || '').trim().toLowerCase();
      var tours = sync.getMergedTours().filter(function (t) {
        return !q || t.title.toLowerCase().indexOf(q) !== -1 || t.cat.toLowerCase().indexOf(q) !== -1;
      });
      opsWrap.innerHTML = tours.map(function (t) {
        return (
          '<div style="background:#2C2A2A;border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;" data-ops-key="' + esc(t.key) + '">' +
            '<div><span style="font-size:11px;font-weight:700;color:#93A5FF;">' + esc(t.cat) + '</span>' +
            '<div style="font-size:14px;font-weight:700;color:#FFF;margin-top:3px;">' + esc(t.title) + '</div></div>' +
            '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;">' +
              '<div><label class="amaras-admin-form-label">Цена (AMD)</label><input type="number" class="amaras-admin-form-input ops-price" value="' + esc(t.price) + '" /></div>' +
              '<div><label class="amaras-admin-form-label">Актуальность</label>' +
                '<select class="amaras-admin-form-select ops-status">' +
                  '<option value="active"' + (t.status === 'active' ? ' selected' : '') + '>Активен</option>' +
                  '<option value="sold_out"' + (t.status === 'sold_out' ? ' selected' : '') + '>Мест нет</option>' +
                  '<option value="paused"' + (t.status === 'paused' ? ' selected' : '') + '>Скрыт</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;">' +
              '<div><label class="amaras-admin-form-label">Ближайшая дата</label><input type="date" class="amaras-admin-form-input ops-date" value="' + esc(t.nextDate) + '" /></div>' +
              '<div><label class="amaras-admin-form-label">Выезд / Мест</label><input type="text" class="amaras-admin-form-input ops-dep" placeholder="09:00" value="' + esc(t.dep) + '" /></div>' +
            '</div>' +
            '<button type="button" class="amaras-admin-btn-lime" style="margin-top:auto;" onclick="AmarasAdminCMS.saveTourOpFromAdmin(this)">Сохранить тур</button>' +
          '</div>'
        );
      }).join('');
    }
  }

  function addStaffAccount() {
    var sync = global.AmarasStaffSync;
    if (!sync) return;
    var name = (document.getElementById('cmsStaffName').value || '').trim();
    var login = (document.getElementById('cmsStaffLogin').value || '').trim();
    var pass = (document.getElementById('cmsStaffPass').value || '').trim();
    var role = (document.getElementById('cmsStaffRole').value || '').trim() || 'Оператор туров';
    if (!name || !login || !pass) {
      alert('Укажите имя, логин и пароль сотрудника.');
      return;
    }
    var list = sync.getStaffAccounts();
    if (list.some(function (a) { return String(a.login || '').toLowerCase() === login.toLowerCase(); })) {
      alert('Сотрудник с таким логином уже существует. Выберите другой логин.');
      return;
    }
    list.push({ id: 'stf_' + Date.now(), name: name, login: login, pass: pass, role: role, active: true });
    sync.saveStaffAccounts(list);
    document.getElementById('cmsStaffName').value = '';
    document.getElementById('cmsStaffLogin').value = '';
    document.getElementById('cmsStaffPass').value = '';
    document.getElementById('cmsStaffRole').value = '';
    renderStaffOpsTab();
    notify('Сотрудник добавлен! Теперь он может войти в /staff.');
  }

  function toggleStaffAccount(id) {
    var sync = global.AmarasStaffSync;
    if (!sync) return;
    var list = sync.getStaffAccounts();
    var target = list.find(function (a) { return a.id === id; });
    if (!target) return;
    var activeCount = list.filter(function (a) { return a.active !== false; }).length;
    if (target.active !== false && activeCount <= 1) {
      alert('Должен остаться хотя бы один активный сотрудник.');
      return;
    }
    target.active = target.active === false;
    sync.saveStaffAccounts(list);
    renderStaffOpsTab();
    notify(target.active ? 'Аккаунт сотрудника включён.' : 'Аккаунт сотрудника отключён.');
  }

  function changeStaffPassword(id) {
    var sync = global.AmarasStaffSync;
    if (!sync) return;
    var list = sync.getStaffAccounts();
    var target = list.find(function (a) { return a.id === id; });
    if (!target) return;
    var nextPass = prompt('Введите новый пароль для ' + target.name + ' (' + target.login + '):');
    if (!nextPass || !nextPass.trim()) return;
    target.pass = nextPass.trim();
    sync.saveStaffAccounts(list);
    renderStaffOpsTab();
    notify('Пароль сотрудника обновлён.');
  }

  function deleteStaffAccount(id) {
    var sync = global.AmarasStaffSync;
    if (!sync) return;
    var list = sync.getStaffAccounts();
    if (list.length <= 1) {
      alert('Должен остаться хотя бы один сотрудник.');
      return;
    }
    if (!confirm('Удалить доступ этому сотруднику?')) return;
    sync.saveStaffAccounts(list.filter(function (a) { return a.id !== id; }));
    renderStaffOpsTab();
    notify('Доступ сотрудника удалён.');
  }

  function saveTourOpFromAdmin(btn) {
    var sync = global.AmarasStaffSync;
    if (!sync) return;
    var card = btn.closest('[data-ops-key]');
    var key = card.getAttribute('data-ops-key');
    var price = parseInt(card.querySelector('.ops-price').value, 10) || 0;
    var status = card.querySelector('.ops-status').value;
    var nextDate = card.querySelector('.ops-date').value;
    var dep = card.querySelector('.ops-dep').value.trim();
    sync.updateTourOp(key, { price: price, status: status, nextDate: nextDate, dep: dep }, 'admin');
    notify('Тур обновлён на сайте!');
  }

  // ==================== 1. LODGING CRUD ====================
  function renderLodgingTab() {
    var bH = document.getElementById('cmsLdgBtnHotels');
    var bA = document.getElementById('cmsLdgBtnApts');
    if (bH && bA) {
      bH.className = cmsState.lodgingTab === 'hotels' ? 'amaras-admin-btn-lime' : 'amaras-admin-btn-outline';
      bA.className = cmsState.lodgingTab === 'apartments' ? 'amaras-admin-btn-lime' : 'amaras-admin-btn-outline';
    }
    var list = getLodgingList(cmsState.lodgingTab);
    var grid = document.getElementById('cmsLodgingGrid');
    if (!grid) return;

    grid.innerHTML = list.map(function (item) {
      var badge = cmsState.lodgingTab === 'hotels' ? (item.stars + ' ★') : (item.rooms + '-комн.');
      return (
        '<div class="amaras-admin-card" style="padding:14px;display:flex;flex-direction:column;gap:10px;">' +
          '<div style="position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#262424;">' +
            '<img src="' + esc(item.image) + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
            '<span style="position:absolute;top:8px;left:8px;background:#312F2F;color:#C7FF32;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:800;">' + esc(badge) + '</span>' +
          '</div>' +
          '<div style="font-weight:800;color:#FFF;font-size:15px;">' + esc(item.title) + '</div>' +
          '<div style="font-size:12.5px;color:#A39F9F;">' + esc(item.loc) + '</div>' +
          '<div style="font-size:12.5px;color:#D1D5DB;line-height:1.45;">' + esc(item.desc) + '</div>' +
          '<div style="font-size:16px;font-weight:900;color:#C7FF32;margin-top:auto;">' + Number(item.pricePerNightAmd || 0).toLocaleString('ru-RU') + ' AMD / ночь</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="amaras-admin-btn-outline" style="flex:1;" onclick="AmarasAdminCMS.openLodgingModal(\'' + esc(item.id) + '\')">Редактировать</button>' +
            '<button type="button" class="amaras-admin-btn-outline" style="color:#FF5C5C;border-color:rgba(255,92,92,0.4);" onclick="AmarasAdminCMS.deleteLodging(\'' + esc(item.id) + '\')">Удалить</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function openLodgingModal(id) {
    var list = getLodgingList(cmsState.lodgingTab);
    var item = id ? list.find(function (x) { return x.id === id; }) : null;
    cmsState.editingLodging = item ? item.id : null;
    var isApt = cmsState.lodgingTab === 'apartments';

    document.getElementById('cmsLdgModalTitle').textContent = item ? 'Редактировать объект' : (isApt ? 'Добавить квартиру' : 'Добавить отель');
    document.getElementById('cmsLdgSubLbl').textContent = isApt ? 'Район (center/cascade/republic/saryan)' : 'Город (yerevan/dilijan/tsaghkadzor/sevan/jermuk)';
    document.getElementById('cmsLdgNumLbl').textContent = isApt ? 'Комнат (1–4)' : 'Звёздность (3–5)';

    document.getElementById('cmsLdgTitle').value = item ? item.title : '';
    document.getElementById('cmsLdgPrice').value = item ? item.pricePerNightAmd : 45000;
    document.getElementById('cmsLdgRegion').value = item ? (isApt ? item.district : item.city) : (isApt ? 'center' : 'yerevan');
    document.getElementById('cmsLdgNum').value = item ? (isApt ? item.rooms : item.stars) : (isApt ? 2 : 4);
    document.getElementById('cmsLdgLoc').value = item ? item.loc : 'Ереван • Центр';
    document.getElementById('cmsLdgDesc').value = item ? item.desc : '';
    document.getElementById('cmsLdgFeat').value = item ? item.feat : '';
    document.getElementById('cmsLdgImg').value = item ? item.image : (isApt ? 'assets/lodging/apt-1.jpg' : 'assets/lodging/hotel-1.jpg');

    document.getElementById('modalCmsLodging').classList.add('is-open');
  }

  function submitLodgingModal(e) {
    if (e) e.preventDefault();
    var kind = cmsState.lodgingTab;
    var isApt = kind === 'apartments';
    var list = getLodgingList(kind);
    var obj = {
      id: cmsState.editingLodging || ((isApt ? 'apt_' : 'htl_') + Date.now()),
      title: document.getElementById('cmsLdgTitle').value.trim(),
      pricePerNightAmd: Math.max(1000, parseInt(document.getElementById('cmsLdgPrice').value, 10) || 40000),
      loc: document.getElementById('cmsLdgLoc').value.trim(),
      desc: document.getElementById('cmsLdgDesc').value.trim(),
      feat: document.getElementById('cmsLdgFeat').value.trim(),
      image: document.getElementById('cmsLdgImg').value.trim() || (isApt ? 'assets/lodging/apt-1.jpg' : 'assets/lodging/hotel-1.jpg'),
      lat: 40.1811,
      lng: 44.5150,
      amenities: isApt ? ['kitchen', 'balcony', 'self'] : ['breakfast', 'spa', 'parking']
    };
    if (isApt) {
      obj.district = document.getElementById('cmsLdgRegion').value.trim() || 'center';
      obj.rooms = parseInt(document.getElementById('cmsLdgNum').value, 10) || 2;
    } else {
      obj.city = document.getElementById('cmsLdgRegion').value.trim() || 'yerevan';
      obj.stars = parseInt(document.getElementById('cmsLdgNum').value, 10) || 4;
    }

    var idx = list.findIndex(function (x) { return x.id === obj.id; });
    if (idx !== -1) {
      obj.lat = list[idx].lat || obj.lat;
      obj.lng = list[idx].lng || obj.lng;
      obj.amenities = list[idx].amenities || obj.amenities;
      list[idx] = obj;
    } else {
      list.push(obj);
    }
    saveLodgingList(kind, list);
    document.getElementById('modalCmsLodging').classList.remove('is-open');
    renderLodgingTab();
    notify('Сохранено и обновлено на сайте!');
  }

  function deleteLodging(id) {
    if (!confirm('Удалить этот объект?')) return;
    var list = getLodgingList(cmsState.lodgingTab).filter(function (x) { return x.id !== id; });
    saveLodgingList(cmsState.lodgingTab, list);
    renderLodgingTab();
    notify('Объект удалён');
  }

  function resetLodging() {
    if (!confirm('Вернуть стандартный список отелей и квартир?')) return;
    var store = readStore();
    delete store.lodging;
    writeStore(store);
    renderLodgingTab();
    notify('Сброшено к стандартному списку');
  }

  function uploadLodgingPhoto(ev) {
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      document.getElementById('cmsLdgImg').value = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // ==================== 2. PROMOS & HOURLY TARIFFS ====================
  function renderPromosTab() {
    var store = readStore();
    var promos = Object.assign({}, DEFAULT_PROMOS, store.promos || {});
    var listEl = document.getElementById('cmsPromosList');
    if (listEl) {
      listEl.innerHTML = Object.keys(promos).map(function (code) {
        return (
          '<div style="display:inline-flex;align-items:center;gap:10px;padding:8px 14px;border-radius:10px;background:rgba(199,255,50,0.08);border:1px solid rgba(199,255,50,0.3);color:#FFF;">' +
            '<strong style="color:#C7FF32;">' + esc(code) + '</strong>' +
            '<span>−' + promos[code] + '%</span>' +
            '<button type="button" onclick="AmarasAdminCMS.deletePromo(\'' + esc(code) + '\')" style="background:none;border:none;color:#FF5C5C;cursor:pointer;font-weight:800;">✕</button>' +
          '</div>'
        );
      }).join('');
    }

    var hourly = store.hourly || DEFAULT_HOURLY;
    var hrs = [1, 4, 8, 12];
    var classes = [
      { id: 'standard', name: 'Стандарт' },
      { id: 'comfort', name: 'Комфорт' },
      { id: 'premium', name: 'Премиум' }
    ];
    var ed = document.getElementById('cmsHourlyEditor');
    if (ed) {
      var html = '<table style="width:100%;border-collapse:collapse;font-size:13px;color:#E5E7EB;"><thead><tr>' +
        '<th style="text-align:left;padding:8px;">Класс / Зона</th>' +
        hrs.map(function (h) { return '<th style="padding:8px;">' + h + ' ч</th>'; }).join('') +
        '</tr></thead><tbody>';
      classes.forEach(function (c) {
        ['yerevan', 'armenia'].forEach(function (zone) {
          var zLabel = zone === 'yerevan' ? 'Ереван' : 'Вся Армения';
          html += '<tr><td style="padding:8px;font-weight:700;">' + c.name + ' — ' + zLabel + '</td>';
          hrs.forEach(function (h) {
            var val = (hourly[c.id] && hourly[c.id][zone] && hourly[c.id][zone][h]) || DEFAULT_HOURLY[c.id][zone][h];
            html += '<td style="padding:6px;"><input type="number" class="amaras-admin-form-input" data-hr-c="' + c.id + '" data-hr-z="' + zone + '" data-hr-h="' + h + '" value="' + val + '" style="min-width:95px;padding:6px 8px;" /></td>';
          });
          html += '</tr>';
        });
      });
      html += '</tbody></table>';
      ed.innerHTML = html;
    }
  }

  function addPromo() {
    var code = (document.getElementById('cmsNewPromoCode').value || '').trim().toUpperCase();
    var pct = parseInt(document.getElementById('cmsNewPromoPct').value, 10) || 0;
    if (!code || pct < 1 || pct > 80) { alert('Введите код и скидку от 1% до 80%'); return; }
    var store = readStore();
    store.promos = Object.assign({}, DEFAULT_PROMOS, store.promos || {});
    store.promos[code] = pct;
    writeStore(store);
    document.getElementById('cmsNewPromoCode').value = '';
    renderPromosTab();
    notify('Промокод ' + code + ' добавлен!');
  }

  function deletePromo(code) {
    var store = readStore();
    store.promos = Object.assign({}, DEFAULT_PROMOS, store.promos || {});
    delete store.promos[code];
    writeStore(store);
    renderPromosTab();
    notify('Промокод удалён');
  }

  function saveHourlyTariffs() {
    var store = readStore();
    var out = JSON.parse(JSON.stringify(DEFAULT_HOURLY));
    document.querySelectorAll('#cmsHourlyEditor [data-hr-c]').forEach(function (inp) {
      var c = inp.getAttribute('data-hr-c');
      var z = inp.getAttribute('data-hr-z');
      var h = parseInt(inp.getAttribute('data-hr-h'), 10);
      var v = parseInt(inp.value, 10);
      if (v > 0 && out[c] && out[c][z]) out[c][z][h] = v;
    });
    store.hourly = out;
    writeStore(store);
    notify('Почасовые тарифы сохранены!');
  }

  // ==================== 3. UNIVERSAL ALL-SITE CMS ====================
  function matchKeyGroup(k, grp) {
    if (grp === 'all') return true;
    if (grp === 'home') return /^(hero_|home_|blog_|dest_|rev_|contacts_|acc_|about_|stat_)/.test(k);
    if (grp === 'tours') return /^(tour_|cat_|builder_|tb_)/.test(k);
    if (grp === 'transport') return /^(tr_|hr_|fleet_|calc_|loc_|veh_|geo_|tab_)/.test(k);
    if (grp === 'lodging') return /^(ldg_|htl_|apt_)/.test(k);
    if (grp === 'guide') return /^(arm_|attr_|cafe_|dish_|fest_|trad_|memo_|guide_)/.test(k);
    if (grp === 'cart') return /^(cart_|pay_|checkout_|order_)/.test(k);
    if (grp === 'trust') return /^(help_|faq_|terms_|priv_|trust_|legal_|cookie_)/.test(k);
    if (grp === 'nav') return /^(nav_|footer_|btn_|breadcrumb_|search_)/.test(k);
    return true;
  }

  function renderCmsTab() {
    var store = readStore();
    var c = Object.assign({}, DEFAULT_CONTACTS, store.contacts || {});
    var setV = function (id, v) { var el = document.getElementById(id); if (el) el.value = v || ''; };
    setV('cmsPhone', c.phone);
    setV('cmsWa', c.whatsapp);
    setV('cmsTg', c.telegram);
    setV('cmsIg', c.instagram);
    setV('cmsEmail', c.email);
    setV('cmsHours', c.hours);
    setV('cmsAddress', c.address);

    renderTextsList();
  }

  function saveContacts() {
    var store = readStore();
    store.contacts = {
      phone: document.getElementById('cmsPhone').value.trim(),
      whatsapp: document.getElementById('cmsWa').value.replace(/[^\d]/g, ''),
      telegram: document.getElementById('cmsTg').value.replace(/^@/, '').trim(),
      instagram: document.getElementById('cmsIg').value.replace(/^@/, '').trim(),
      email: document.getElementById('cmsEmail').value.trim(),
      hours: document.getElementById('cmsHours').value.trim(),
      address: document.getElementById('cmsAddress').value.trim()
    };
    writeStore(store);
    notify('Контакты и адрес офиса обновлены на всём сайте!');
  }

  function onTextFilterChange() {
    cmsState.textLang = document.getElementById('cmsLangSel').value || 'RU';
    cmsState.textGroup = document.getElementById('cmsGroupSel').value || 'all';
    cmsState.textQuery = (document.getElementById('cmsSearchInp').value || '').trim().toLowerCase();
    cmsState.onlyModified = Boolean(document.getElementById('cmsOnlyModCb').checked);
    cmsState.textPage = 1;
    renderTextsList();
  }

  function renderTextsList() {
    var i18n = global.AMARAS_I18N || {};
    var dict = i18n[cmsState.textLang] || i18n.RU || {};
    var store = readStore();
    var langOv = (store.i18n && store.i18n[cmsState.textLang]) ? store.i18n[cmsState.textLang] : {};
    var modCount = Object.keys(langOv).length;
    var modBadge = document.getElementById('cmsModifiedBadge');
    if (modBadge) modBadge.textContent = 'Изменено в ' + cmsState.textLang + ': ' + modCount;

    var allKeys = Object.keys(dict).filter(function (k) {
      if (!matchKeyGroup(k, cmsState.textGroup)) return false;
      if (cmsState.onlyModified && !Object.prototype.hasOwnProperty.call(langOv, k)) return false;
      if (cmsState.textQuery) {
        var val = String(langOv[k] !== undefined ? langOv[k] : dict[k] || '').toLowerCase();
        if (k.toLowerCase().indexOf(cmsState.textQuery) === -1 && val.indexOf(cmsState.textQuery) === -1) return false;
      }
      return true;
    });

    var cntEl = document.getElementById('cmsKeysCount');
    if (cntEl) cntEl.textContent = String(allKeys.length);

    var perPage = 35;
    var totalPages = Math.max(1, Math.ceil(allKeys.length / perPage));
    if (cmsState.textPage > totalPages) cmsState.textPage = totalPages;
    var start = (cmsState.textPage - 1) * perPage;
    var slice = allKeys.slice(start, start + perPage);

    var listEl = document.getElementById('cmsTextsList');
    if (listEl) {
      listEl.innerHTML = slice.map(function (k) {
        var curVal = langOv[k] !== undefined ? langOv[k] : dict[k];
        var isMod = Object.prototype.hasOwnProperty.call(langOv, k);
        return (
          '<div style="background:rgba(255,255,255,0.03);border:1px solid ' + (isMod ? 'rgba(199,255,50,0.45)' : 'rgba(255,255,255,0.08)') + ';border-radius:10px;padding:12px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
              '<code style="font-size:12px;color:#C7FF32;">' + esc(k) + '</code>' +
              '<div style="display:flex;gap:6px;">' +
                '<button type="button" class="amaras-admin-btn-lime" style="padding:4px 12px;font-size:12px;" onclick="AmarasAdminCMS.saveTextKey(\'' + esc(k) + '\', this)">Сохранить</button>' +
                (isMod ? '<button type="button" class="amaras-admin-btn-outline" style="padding:4px 10px;font-size:12px;" onclick="AmarasAdminCMS.resetTextKey(\'' + esc(k) + '\')">Сброс</button>' : '') +
              '</div>' +
            '</div>' +
            '<textarea data-cms-key="' + esc(k) + '" class="amaras-admin-form-input" rows="' + (String(curVal || '').length > 90 ? 3 : 2) + '" style="width:100%;resize:vertical;">' + esc(curVal) + '</textarea>' +
          '</div>'
        );
      }).join('');
    }

    var pager = document.getElementById('cmsTextsPager');
    if (pager) {
      if (totalPages <= 1) { pager.innerHTML = ''; return; }
      var html = '';
      for (var p = 1; p <= Math.min(totalPages, 15); p++) {
        html += '<button type="button" class="' + (p === cmsState.textPage ? 'amaras-admin-btn-lime' : 'amaras-admin-btn-outline') + '" style="padding:5px 11px;font-size:12px;" onclick="AmarasAdminCMS.goTextPage(' + p + ')">' + p + '</button>';
      }
      pager.innerHTML = html;
    }
  }

  function saveTextKey(key, btn) {
    var box = btn.closest('div').parentElement.parentElement;
    var ta = box ? box.querySelector('textarea') : null;
    if (!ta) return;
    var store = readStore();
    store.i18n = store.i18n || {};
    store.i18n[cmsState.textLang] = store.i18n[cmsState.textLang] || {};
    store.i18n[cmsState.textLang][key] = ta.value;
    writeStore(store);
    if (global.AMARAS_I18N && global.AMARAS_I18N[cmsState.textLang]) {
      global.AMARAS_I18N[cmsState.textLang][key] = ta.value;
    }
    notify('Текст "' + key + '" сохранён!');
    renderTextsList();
  }

  function resetTextKey(key) {
    var store = readStore();
    if (store.i18n && store.i18n[cmsState.textLang]) {
      delete store.i18n[cmsState.textLang][key];
      writeStore(store);
    }
    notify('Ключ "' + key + '" сброшен (обновите страницу для исходного значения)');
    renderTextsList();
  }

  function exportBackup() {
    var backup = {
      exportedAt: new Date().toISOString(),
      cms: readStore(),
      tours: JSON.parse(localStorage.getItem('amaras_admin_tours') || '[]'),
      fleet: JSON.parse(localStorage.getItem('amaras_admin_fleet') || '[]'),
      dishes: JSON.parse(localStorage.getItem('amaras_admin_dishes') || '[]'),
      locations: JSON.parse(localStorage.getItem('amaras_admin_locations') || '[]')
    };
    var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'amaras-site-backup.json';
    a.click();
    notify('Резервная копия скачана!');
  }

  function importBackup(ev) {
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (data.cms) writeStore(data.cms);
        if (Array.isArray(data.tours)) localStorage.setItem('amaras_admin_tours', JSON.stringify(data.tours));
        if (Array.isArray(data.fleet)) localStorage.setItem('amaras_admin_fleet', JSON.stringify(data.fleet));
        if (Array.isArray(data.dishes)) localStorage.setItem('amaras_admin_dishes', JSON.stringify(data.dishes));
        if (Array.isArray(data.locations)) localStorage.setItem('amaras_admin_locations', JSON.stringify(data.locations));
        notify('Все данные успешно импортированы! Страница обновится.');
        setTimeout(function () { global.location.reload(); }, 900);
      } catch (e) {
        alert('Некорректный JSON-файл резервной копии.');
      }
    };
    reader.readAsText(file);
  }

  function resetAllCms() {
    if (!confirm('Сбросить все правки текстов, контактов, промокодов и отелей к исходным?')) return;
    localStorage.removeItem(CMS_KEY);
    notify('CMS-правки сброшены.');
    setTimeout(function () { global.location.reload(); }, 600);
  }

  function init() {
    if (typeof document === 'undefined') return;
    mountAdminTabs();
  }

  global.AmarasAdminCMS = {
    renderStaffOpsTab: renderStaffOpsTab,
    addStaffAccount: addStaffAccount,
    toggleStaffAccount: toggleStaffAccount,
    changeStaffPassword: changeStaffPassword,
    deleteStaffAccount: deleteStaffAccount,
    saveTourOpFromAdmin: saveTourOpFromAdmin,
    setLodgingKind: function (k) { cmsState.lodgingTab = k; renderLodgingTab(); },
    openLodgingModal: openLodgingModal,
    submitLodgingModal: submitLodgingModal,
    deleteLodging: deleteLodging,
    resetLodging: resetLodging,
    uploadLodgingPhoto: uploadLodgingPhoto,
    addPromo: addPromo,
    deletePromo: deletePromo,
    saveHourlyTariffs: saveHourlyTariffs,
    saveContacts: saveContacts,
    onTextFilterChange: onTextFilterChange,
    goTextPage: function (p) { cmsState.textPage = p; renderTextsList(); },
    saveTextKey: saveTextKey,
    resetTextKey: resetTextKey,
    exportBackup: exportBackup,
    importBackup: importBackup,
    resetAllCms: resetAllCms
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
