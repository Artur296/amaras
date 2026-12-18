/**
 * Amaras Tour — Stage 4 Global Live Search
 * Powers the magnifying glass search overlay and mobile drawer search across all 19 public HTML pages.
 */
(function (global) {
  'use strict';

  var SEARCH_INDEX = [
    { id: 'tours-group', url: 'tours-group.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Групповые экскурсии по Армении', ENG: 'Group Tours in Armenia', HY: 'Խմբային էքսկուրսիաներ Հայաստանում' }, keywords: 'групповые туры экскурсии расписание севан гарни татев group tours schedule խմբային տուր սևան գառնի տաթև' },
    { id: 'tours-group-mini', url: 'tours-group-mini.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Групповые мини-туры (4–6 ч)', ENG: 'Group Mini Tours (4–6h)', HY: 'Խմբային մինի տուրեր (4–6 ժ)' }, keywords: 'мини туры полдня эчмиадзин гарни гегард mini half day մինի տուր էջմիածին' },
    { id: 'tours-group-standard', url: 'tours-group-standard.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Стандартные групповые туры', ENG: 'Standard Group Tours', HY: 'Ստանդարտ խմբային տուրեր' }, keywords: 'стандарт групповые весь день дилижан татев нораванк хор вирап ստանդարտ խմբային դիլիջան նորավանք' },
    { id: 'tours-individual', url: 'tours-individual.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Индивидуальные туры и конструктор', ENG: 'Private Tours & Builder', HY: 'Անհատական տուրեր և կոնստրուկտոր' }, keywords: 'индивидуальные приватные конструктор цена гид авто private custom builder անհատական տուր' },
    { id: 'tours-jeep', url: 'tours-jeep.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Джип-туры 4x4 в горы', ENG: '4x4 Jeep Expeditions', HY: 'Ջիպ-տուրեր 4x4 լեռներում' }, keywords: 'джип экстрим аждаак ластивер ухтасар 4x4 внедорожник jeep mountain ջիպ աժդահակ' },
    { id: 'tours-gastro', url: 'tours-gastro.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Гастрономические и винные туры', ENG: 'Gastro & Wine Tours', HY: 'Գաստրո և գինու տուրեր' }, keywords: 'гастро вино арени коньяк лаваш дегустация еда wine gastro գինի արենի գաստրո' },
    { id: 'tours-packages', url: 'tours-packages.html', cat: { RU: 'Туры', ENG: 'Tours', HY: 'Տուրեր' }, titles: { RU: 'Многодневные турпакеты под ключ', ENG: 'All-Inclusive Tour Packages', HY: 'Բազմօրյա տուր փաթեթներ' }, keywords: 'пакеты 3 дня 5 дней 7 дней отдых армения packages multi day փաթեթ բազմօրյա' },
    { id: 'transfers', url: 'transfers.html', cat: { RU: 'Транспорт', ENG: 'Transport', HY: 'Տրանսֆեր' }, titles: { RU: 'Трансферы из аэропорта и в Грузию', ENG: 'Airport & Georgia Transfers', HY: 'Տրանսֆեր օդանավակայանից և Վրաստան' }, keywords: 'трансфер звартноц тбилиси батуми гюмри кутаиси аэропорт transfer airport զվարթնոց թբիլիսի գյումրի օդանավակայան' },
    { id: 'fleet', url: 'fleet.html', cat: { RU: 'Автопарк', ENG: 'Fleet', HY: 'Ավտոպարկ' }, titles: { RU: 'Автопарк: Стандарт, Комфорт, Премиум', ENG: 'Fleet: Standard, Comfort, Premium', HY: 'Ավտոպարկ՝ Ստանդարտ, Կոմֆորտ, Պրեմիում' }, keywords: 'автопарк машины мерседес спринтер седан минивэн премиум комфорт стандарт fleet cars մեքենա ավտոպարկ' },
  { id: 'memo', url: 'armenia-memo.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Памятка туриста', ENG: 'Tourist Memo', HY: 'Զբոսաշրջիկի հուշաթերթ' }, keywords: 'памятка туриста документы виза деньги погода связь безопасность tourist memo visa money weather safety հուշաթերթ վիզա' },
  { id: 'faq', url: 'faq.html', cat: { RU: 'Помощь', ENG: 'Help', HY: 'Օգնություն' }, titles: { RU: 'Вопросы и ответы', ENG: 'FAQ', HY: 'Հաճախ տրվող հարցեր' }, keywords: 'вопросы ответы faq оплата отмена помощь payment cancel help հարցեր օգնություն' },
  { id: 'terms', url: 'terms.html', cat: { RU: 'Помощь', ENG: 'Help', HY: 'Օգնություն' }, titles: { RU: 'Условия бронирования и отмены', ENG: 'Booking & Cancellation Terms', HY: 'Ամրագրման և չեղարկման պայմաններ' }, keywords: 'условия отмена возврат бронирование terms refund cancellation booking պայմաններ' },
  { id: 'privacy', url: 'privacy.html', cat: { RU: 'Помощь', ENG: 'Help', HY: 'Օգնություն' }, titles: { RU: 'Политика конфиденциальности', ENG: 'Privacy Policy', HY: 'Գաղտնիության քաղաքականություն' }, keywords: 'конфиденциальность данные privacy policy data գաղտնիություն' },
    { id: 'hotels', url: 'armenia-hotels.html', cat: { RU: 'Проживание', ENG: 'Stays', HY: 'Կացություն' }, titles: { RU: 'Отели в Ереване и курортах Армении', ENG: 'Hotels in Yerevan & Resorts', HY: 'Հյուրանոցներ Երևանում և Հայաստանում' }, keywords: 'отели гостиницы ереван дилижан цахкадзор севан джермук спа hotels resort spa հյուրանոց երևան դիլիջան ծաղկաձոր' },
    { id: 'apartments', url: 'armenia-apartments.html', cat: { RU: 'Проживание', ENG: 'Stays', HY: 'Կացություն' }, titles: { RU: 'Квартиры и апартаменты в Ереване', ENG: 'Apartments in Yerevan', HY: 'Բնակարաններ Երևանում' }, keywords: 'квартиры апартаменты аренда посуточно центр каскад сарян пентхаус apartments yerevan բնակարան կասկադ սարյան' },
    { id: 'attractions', url: 'armenia-attractions.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Достопримечательности Армении', ENG: 'Top Attractions in Armenia', HY: 'Հայաստանի տեսարժան վայրերը' }, keywords: 'достопримечательности гарни гегард севан татев хор вирап нораванк санаин attractions' },
    { id: 'cafes', url: 'armenia-cafes.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Кофейни и рестораны Еревана', ENG: 'Cafes & Restaurants in Yerevan', HY: 'Սրճարաններ և ռեստորաններ' }, keywords: 'кафе рестораны кофе джаз ереван севан кухня cafes restaurants' },
    { id: 'dishes', url: 'armenia-dishes.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Национальные армянские блюда', ENG: 'Traditional Armenian Dishes', HY: 'Հայկական ազգային ուտեստներ' }, keywords: 'блюда хоровац толма хаш гата лаваш спас кюфта ариса cuisine food' },
    { id: 'festivals', url: 'armenia-festivals.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Праздники и фестивали Армении', ENG: 'Festivals & Events in Armenia', HY: 'Տոներ և փառատոներ Հայաստանում' }, keywords: 'праздники фестивали вардavar тнрдез вино хоровац фестиваль festivals' },
    { id: 'traditions', url: 'armenia-traditions.html', cat: { RU: 'Армения', ENG: 'Armenia', HY: 'Հայաստան' }, titles: { RU: 'Культура, дудук и традиции Армении', ENG: 'Armenian Culture & Traditions', HY: 'Հայկական մշակույթ և ավանդույթներ' }, keywords: 'традиции хачкар ковры дудук гостеприимство культура traditions culture' },
    { id: 'cart', url: 'cart.html', cat: { RU: 'Оплата', ENG: 'Checkout', HY: 'Վճարում' }, titles: { RU: 'Корзина и оплата 100% (Apple Pay / Google Pay)', ENG: 'Cart & 100% Online Checkout', HY: 'Զամբյուղ և 100% առցանց վճարում' }, keywords: 'корзина оплата apple pay google pay карта заказ бронь cart checkout pay' }
  ];

  var QUICK_IDS = ['tours-group', 'transfers', 'fleet', 'hotels', 'apartments', 'cart'];

  var TEXT = {
    RU: { popular: 'Популярные разделы', empty: 'Ничего не найдено. Попробуйте: Севан, трансфер, отели, джип' },
    ENG: { popular: 'Popular sections', empty: 'No matches found. Try: Sevan, transfer, hotels, jeep' },
    HY: { popular: 'Հանրաճանաչ բաժիններ', empty: 'Ոչինչ չի գտնվել: Փորձեք՝ Սևան, տրանսֆեր, հյուրանոց, ջիպ' },
    FR: { popular: 'Sections populaires', empty: 'Aucun résultat. Essayez : Sevan, transfert, hôtels, jeep' },
    DE: { popular: 'Beliebte Bereiche', empty: 'Nichts gefunden. Versuchen Sie: Sevan, Transfer, Hotels, Jeep' },
    IT: { popular: 'Sezioni popolari', empty: 'Nessun risultato. Prova: Sevan, transfer, hotel, jeep' },
    ES: { popular: 'Secciones populares', empty: 'Sin resultados. Prueba: Sevan, traslado, hoteles, jeep' }
  };

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    l = String(l || 'RU').toUpperCase();
    if (l === 'RU' || l === 'HY' || l === 'ENG' || l === 'FR' || l === 'DE' || l === 'IT' || l === 'ES') return l;
    return 'RU';
  }

  function querySearchIndex(query, lang) {
    var l = lang || getLang();
    var q = (query || '').trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.filter(function (item) {
        return QUICK_IDS.indexOf(item.id) !== -1;
      });
    }
    var out = [];
    for (var i = 0; i < SEARCH_INDEX.length; i++) {
      var it = SEARCH_INDEX[i];
      var titleAll = (it.titles.RU + ' ' + it.titles.ENG + ' ' + it.titles.HY + ' ' + it.cat.RU + ' ' + it.cat.ENG + ' ' + it.cat.HY + ' ' + it.keywords).toLowerCase();
      if (titleAll.indexOf(q) !== -1) {
        out.push(it);
      }
      if (out.length >= 8) break;
    }
    return out;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderDropdown(input, dropdown) {
    if (!input || !dropdown) return;
    var lang = getLang();
    var t = TEXT[lang] || TEXT.RU;
    var q = input.value || '';
    var matches = querySearchIndex(q, lang);

    if (!matches.length) {
      dropdown.innerHTML = '<div class="amaras-gs-empty">' + esc(t.empty) + '</div>';
      dropdown.classList.add('is-open');
      return;
    }

    var heading = !q.trim() ? ('<div class="amaras-gs-label">' + esc(t.popular) + '</div>') : '';
    var entryLang = (lang === 'RU' || lang === 'HY') ? lang : 'ENG';
    var rows = matches.map(function (it) {
      var title = it.titles[lang] || it.titles[entryLang] || it.titles.RU;
      var cat = it.cat[lang] || it.cat[entryLang] || it.cat.RU;
      return (
        '<a class="amaras-gs-item" href="' + esc(it.url) + '">' +
          '<span class="amaras-gs-cat">' + esc(cat) + '</span>' +
          '<span class="amaras-gs-title">' + esc(title) + '</span>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>' +
        '</a>'
      );
    }).join('');

    dropdown.innerHTML = heading + rows;
    dropdown.classList.add('is-open');
  }

  function wireSearchBox(box) {
    if (!box || box.getAttribute('data-gs-wired') === 'true') return;
    var input = box.querySelector('.amaras-search-input');
    if (!input) return;

    box.setAttribute('data-gs-wired', 'true');
    box.style.position = 'relative';

    var dropdown = document.createElement('div');
    dropdown.className = 'amaras-search-dropdown';
    box.appendChild(dropdown);

    input.addEventListener('focus', function () {
      renderDropdown(input, dropdown);
    });
    input.addEventListener('input', function () {
      renderDropdown(input, dropdown);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = dropdown.querySelector('.amaras-gs-item');
        if (first) {
          e.preventDefault();
          global.location.href = first.getAttribute('href');
        }
      } else if (e.key === 'Escape') {
        dropdown.classList.remove('is-open');
        var overlay = document.querySelector('.amaras-search-bar-overlay');
        if (overlay) overlay.classList.remove('is-open');
      }
    });
  }

  function init() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('.amaras-search-box').forEach(wireSearchBox);

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.amaras-search-box')) {
        document.querySelectorAll('.amaras-search-dropdown.is-open').forEach(function (d) {
          d.classList.remove('is-open');
        });
      }
    });

    initNavActiveSync();
  }

  function initNavActiveSync() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.amaras-nav-capsule .amaras-nav-link'));
    var mobLinks = Array.prototype.slice.call(document.querySelectorAll('.amaras-mobile-link'));
    if (!navLinks.length && !mobLinks.length) return;

    function getLinkKey(el) {
      var direct = el.getAttribute('data-i18n');
      if (direct) return direct;
      var inner = el.querySelector('[data-i18n]');
      if (inner) return inner.getAttribute('data-i18n');
      var href = (el.getAttribute('href') || '').toLowerCase();
      if (href.indexOf('#contacts') !== -1) return 'nav_contact';
      if (href.indexOf('#about') !== -1) return 'nav_about';
      if (href.indexOf('#reviews') !== -1) return 'nav_guests';
      if (href.indexOf('tours') !== -1 || href === '#tours') return 'nav_tours';
      if (href.indexOf('armenia') !== -1 || href === '#armenia') return 'nav_armenia';
      if (href.indexOf('transfer') !== -1 || href.indexOf('fleet') !== -1 || href === '#transports') return 'nav_transports';
      return 'nav_home';
    }

    function setActiveKey(targetKey) {
      navLinks.forEach(function (el) {
        el.classList.toggle('is-active', !!targetKey && getLinkKey(el) === targetKey);
      });
      mobLinks.forEach(function (el) {
        el.classList.toggle('is-active', !!targetKey && getLinkKey(el) === targetKey);
      });
    }

    function resolveByUrl() {
      var file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
      var hash = (window.location.hash || '').toLowerCase();
      if (file === '' || file === 'index.html') {
        if (hash === '#contacts') return 'nav_contact';
        if (hash === '#about') return 'nav_about';
        if (hash === '#reviews') return 'nav_guests';
        return 'nav_home';
      }
      if (file.indexOf('tours') === 0 || file === 'tour.html') return 'nav_tours';
      if (file.indexOf('armenia-') === 0) return 'nav_armenia';
      if (file === 'transfers.html' || file === 'fleet.html') return 'nav_transports';
      return null;
    }

    // Initial highlight based on actual page + hash
    setActiveKey(resolveByUrl());

    // Immediate highlight on click + guaranteed scroll-to-top / navigate home for Главная
    var scrollLockUntil = 0;
    var isHomePage = (function () {
      var f = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
      return f === '' || f === 'index.html';
    })();

    navLinks.concat(mobLinks).forEach(function (el) {
      el.addEventListener('click', function (e) {
        var key = getLinkKey(el);
        setActiveKey(key);
        scrollLockUntil = Date.now() + 900;

        if (key === 'nav_home') {
          if (isHomePage) {
            e.preventDefault();
            if (window.location.hash && window.history && window.history.replaceState) {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            document.documentElement.scrollTop = 0;
            if (typeof window.closeAmarasMobileMenu === 'function') {
              try { window.closeAmarasMobileMenu(); } catch (err) {}
            }
          } else {
            var href = (el.getAttribute('href') || '').trim();
            if (!href || href === '#') {
              e.preventDefault();
              window.location.href = 'index.html';
            }
          }
        }
      });
    });

    // Update on hash changes (#contacts, #about, #reviews)
    window.addEventListener('hashchange', function () {
      setActiveKey(resolveByUrl());
    });

    // Lightweight scroll spy on index.html
    var curFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (curFile === '' || curFile === 'index.html') {
      var sections = [
        { id: 'reviews', key: 'nav_guests' },
        { id: 'about', key: 'nav_about' },
        { id: 'contacts', key: 'nav_contact' }
      ].map(function (s) {
        return { el: document.getElementById(s.id), key: s.key };
      }).filter(function (s) { return !!s.el; });

      if (sections.length) {
        var ticking = false;
        window.addEventListener('scroll', function () {
          if (Date.now() < scrollLockUntil || ticking) return;
          ticking = true;
          window.requestAnimationFrame(function () {
            ticking = false;
            var y = window.scrollY + 180;
            var activeKey = 'nav_home';
            for (var i = 0; i < sections.length; i++) {
              var rect = sections[i].el.getBoundingClientRect();
              var top = rect.top + window.scrollY;
              if (y >= top) activeKey = sections[i].key;
            }
            // If scrolled near very bottom, highlight Contacts
            if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 80)) {
              activeKey = 'nav_contact';
            }
            setActiveKey(activeKey);
          });
        }, { passive: true });
      }
    }
  }

  function onLangChange() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('.amaras-search-box').forEach(function (box) {
      var input = box.querySelector('.amaras-search-input');
      var dropdown = box.querySelector('.amaras-search-dropdown');
      if (input && dropdown && dropdown.classList.contains('is-open')) {
        renderDropdown(input, dropdown);
      }
    });
  }

  global.AmarasGlobalSearch = {
    SEARCH_INDEX: SEARCH_INDEX,
    querySearchIndex: querySearchIndex,
    onLangChange: onLangChange,
    init: init
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
