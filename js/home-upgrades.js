/* ==========================================================================
   Amaras Tour — Homepage Upgrades (Blog Reader Modal + Yerevan Office Map)
   Zero API key Leaflet OpenStreetMap + Esri fallback.
   Supports RU / ENG / HY (+ FR / DE / IT / ES fallback to ENG).
   ========================================================================== */
(function (global) {
  'use strict';

  var BLOG_ARTICLES = {
    'ararat-viewpoints': {
      img: 'assets/hero/tour-1-khorvirap.webp',
      ctaHref: 'tour.html?id=tour-m2',
      RU: {
        cat: 'Природа и маршруты',
        time: '4–5 мин.',
        title: 'Арарат — символ Армении: лучшие смотровые точки и время для фото',
        cta: 'Смотреть тур в Хор Вирап →',
        body: [
          'Гора Арарат (5165 м над уровнем моря) — первое, что ищут глазами путешественники в Армении. Лучше всего вершины Большого и Малого Арарата видны ранним утром с 07:00 до 10:30, когда воздух над Араратской долиной максимально прозрачен.',
          'Точка №1 — монастырь Хор Вирап. Он расположен всего в ~30 км от подножия горы. Именно здесь получаются культовые кадры древнего монастыря на фоне заснеженного пика.',
          'Точка №2 — вершина Каскада в центре Еревана и парк Победы. В ясный день весь город лежит перед вами, а Арарат замыкает горизонт.',
          'Точка №3 — Арка Чаренца по дороге в Гарни и Гегард. Каменная арка обрамляет гору как живую картину — особенно красиво на закате и весной.'
        ]
      },
      ENG: {
        cat: 'Nature & Routes',
        time: '4–5 min',
        title: 'Mount Ararat: Best Viewpoints & Golden Hour Photo Tips',
        cta: 'View Khor Virap Tour →',
        body: [
          'Mount Ararat (5,165 m above sea level) is the iconic silhouette of Armenia. The clearest views of both peaks appear in the early morning between 07:00 and 10:30 before valley haze builds up.',
          'Spot #1 is Khor Virap Monastery, sitting closest to the mountain in the Ararat Valley — the classic postcard view of Armenia.',
          'Spot #2 is the top of the Yerevan Cascade and Victory Park, offering a sweeping panorama of pink-tuff Yerevan framed by Ararat.',
          'Spot #3 is Charents Arch on the road to Garni Temple, where the stone arch frames the mountain like a natural canvas.'
        ]
      },
      HY: {
        cat: 'Բնություն և երթուղիներ',
        time: '4–5 րոպե',
        title: 'Արարատ՝ Հայաստանի խորհրդանիշը. լավագույն դիտակետերը',
        cta: 'Դիտել Խոր Վիրապի տուրը →',
        body: [
          'Արարատ լեռը (ծովի մակարդակից 5165 մ) ամենամաքուրը երևում է վաղ առավոտյան՝ 07:00–10:30-ը, երբ Արարատյան դաշտի օդը թափանցիկ է։',
          'Թիվ 1 դիտակետը Խոր Վիրապի վանքն է՝ Արարատին ամենամոտ պատմական կետը, որտեղից բացվում է լեգենդար տեսարանը։',
          'Թիվ 2-ը Երևանի Կասկադի վերին հարթակն է, իսկ թիվ 3-ը՝ Չարենցի կամարը Գառնիի ճանապարհին։'
        ]
      }
    },
    'wine-routes': {
      img: 'assets/armenia/fest-winedays.jpg',
      ctaHref: 'tours-gastro.html',
      RU: {
        cat: 'Гастрономия и вино',
        time: '6–7 мин.',
        title: 'Винные маршруты Армении: пещера Арени, винодельни и дегустации',
        cta: 'Смотреть гастротуры →',
        body: [
          'Армения — одна из старейших винодельческих стран мира: в пещере Арени-1 археологи обнаружили винодельню возрастом более 6100 лет.',
          'Главный регион для однодневной поездки — Вайоц Дзор. Здесь растут автохтонные сорта Арени Нуар и Воскеат, а семейные винодельни проводят дегустации с видом на красные скалы.',
          'Идеальный маршрут на день: выезд из Еревана → Хор Вирап → пещера Птиц и дегустация на винодельне Арени → монастырь Нораванк в ущелье Амагу.'
        ]
      },
      ENG: {
        cat: 'Food & Wine',
        time: '6–7 min',
        title: 'Wine Routes of Armenia: Areni Cave, Wineries & Tastings',
        cta: 'Explore Gastro Tours →',
        body: [
          'Armenia is home to the world’s oldest known winery — discovered inside Areni-1 Cave and dated to over 6,100 years ago.',
          'Vayots Dzor is the flagship region for a day wine trip, famous for indigenous Areni Noir and Voskehat grapes paired with local cheeses and views of red cliffs.',
          'Classic one-day itinerary: Yerevan → Khor Virap → Areni Cave & winery tasting → Noravank Monastery.'
        ]
      },
      HY: {
        cat: 'Գաստրոնոմիա և գինի',
        time: '6–7 րոպե',
        title: 'Հայաստանի գինու երթուղիները՝ Արենի քարանձավ և համտես',
        cta: 'Դիտել գաստրոտուրերը →',
        body: [
          'Արենի-1 քարանձավում հայտնաբերվել է աշխարհի ամենահին գինեգործարանը՝ ավելի քան 6100 տարվա պատմությամբ։',
          'Վայոց ձորը գինու զբոսաշրջության սիրտն է, որտեղ կարելի է համտեսել Արենի և Ոսկեհատ տեղական սորտերի գինիներ։',
          'Լավագույն մեկօրյա երթուղին՝ Երևան → Խոր Վիրապ → Արենի քարանձավ և գինեգործարան → Նորավանք։'
        ]
      }
    },
    'group-vs-private': {
      img: 'assets/hero/tour-3-jeep.webp',
      ctaHref: 'tours-group.html',
      RU: {
        cat: 'Полезные советы',
        time: '4 мин.',
        title: 'Групповой или индивидуальный тур по Армении: что выбрать?',
        cta: 'Сравнить групповые туры →',
        body: [
          'Групповые экскурсии (мини-группа или большая группа) — оптимальный выбор для 1–2 путешественников: доступная цена, гарантированный выезд по расписанию, профессиональный гид и новые знакомства.',
          'Индивидуальный тур идеален для семьи или компании от 3 человек: стоимость делится на машину, вы сами выбираете время выезда, остановки на фото и ресторан на обед.',
          'Совет Amaras Tour: начните с 1–2 классических групповых маршрутов (Гарни–Гегард, Хор Вирап–Нораванк), а на дальние или авторские направления возьмите индивидуальный автомобиль.'
        ]
      },
      ENG: {
        cat: 'Travel Tips',
        time: '4 min',
        title: 'Group vs Private Tour in Armenia: Which Fits You Best?',
        cta: 'Browse Group Tours →',
        body: [
          'Group tours (Mini Group or Large Group) are ideal for solo travelers and couples: great value, guaranteed departures, certified guides, and friendly company.',
          'Private tours shine for families or groups of 3+: you control departure time, photo stops, and lunch spots with your dedicated vehicle and driver.',
          'Amaras Tour tip: combine a classic group excursion (Garni & Geghard) with a private day trip for deeper flexibility.'
        ]
      },
      HY: {
        cat: 'Օգտակար խորհուրդներ',
        time: '4 րոպե',
        title: 'Խմբային, թե անհատական տուր Հայաստանում. ո՞րն ընտրել',
        cta: 'Դիտել խմբային տուրերը →',
        body: [
          'Խմբային տուրերը (մինի կամ մեծ խումբ) հարմար են 1–2 հոգու համար՝ մատչելի գին, երաշխավորված մեկնում և պրոֆեսիոնալ գիդ։',
          'Անհատական տուրը լավագույնն է ընտանիքների կամ 3+ հոգանոց ընկերությունների համար՝ ազատ գրաֆիկով և անձնական մեքենայով։'
        ]
      }
    },
    'armenian-cuisine': {
      img: 'assets/armenia/dish-khorovats.jpg',
      ctaHref: 'armenia-dishes.html',
      RU: {
        cat: 'Гастрономия и вино',
        time: '5–6 мин.',
        title: 'Армянская кухня: 10 блюд, которые обязательно стоит попробовать',
        cta: 'Открыть гид по блюдам →',
        body: [
          'Армянская кухня — это свежие горные травы, медленное томление и жар углей. Начните знакомство с классического хороваца (шашлык на углях с запечёнными овощами) и ароматной толмы в виноградных листьях.',
          'Обязательно попробуйте горячий лаваш прямо из подземного тонира с сыром лори и зеленью, нежную эчмиадзинскую кюфту, севанского ишхана (форель) и сладкую гату с орехами.',
          'В прохладное время года согреют густой суп спас на мацуне и традиционная хариса.'
        ]
      },
      ENG: {
        cat: 'Food & Wine',
        time: '5–6 min',
        title: 'Armenian Cuisine: 10 Traditional Dishes You Must Try',
        cta: 'Open Dishes Guide →',
        body: [
          'Armenian cuisine celebrates mountain herbs, wood-fired aromas, and slow-cooked flavors. Start with charcoal khorovats and fragrant grape-leaf tolma.',
          'Don’t miss hot clay-oven lavash with local cheese and herbs, tender Etchmiadzin kufta, Sevan ishkhan trout, and flaky sweet gata.',
          'In cooler seasons, warm up with comforting spas yogurt soup and hearty harissa.'
        ]
      },
      HY: {
        cat: 'Գաստրոնոմիա և գինի',
        time: '5–6 րոպե',
        title: 'Հայկական խոհանոց՝ 10 ուտեստ, որոնք պետք է փորձել',
        cta: 'Բացել ուտեստների ուղեցույցը →',
        body: [
          'Հայկական խոհանոցը հայտնի է թարմ կանաչիներով, կրակի բույրով և ավանդական բաղադրատոմսերով։ Փորձեք խորոված, տոլմա, թոնրի տաք լավաշ, սևանա իշխան, ղափամա և գաթա։'
        ]
      }
    },
    'lake-sevan': {
      img: 'assets/hero/tour-2-sevan.webp',
      ctaHref: 'tour.html?id=tour-m3',
      RU: {
        cat: 'Природа и маршруты',
        time: '4–5 мин.',
        title: 'Озеро Севан: чем заняться на высоте 1900 метров в любой сезон',
        cta: 'Смотреть тур Севан + Дилижан →',
        body: [
          'Севан — одно из крупнейших высокогорных пресноводных озёр мира, расположенное всего в часе езды от Еревана. Даже жарким летом здесь свежий горный бриз.',
          'Поднимитесь на полуостров к монастырю Севанаванк IX века ради панорамы бирюзовой воды, попробуйте свежую рыбу ишхан или сига на берегу, а затем продолжите маршрут через тоннель в зелёный Дилижан.'
        ]
      },
      ENG: {
        cat: 'Nature & Routes',
        time: '4–5 min',
        title: 'Lake Sevan: Best Things to Do at 1,900m in Any Season',
        cta: 'View Sevan & Dilijan Tour →',
        body: [
          'Located just an hour from Yerevan at 1,900 meters, Lake Sevan offers crisp mountain air even in mid-summer.',
          'Climb the peninsula stairs to 9th-century Sevanavank Monastery for sweeping turquoise views, enjoy fresh lakeside trout, and pair the day with forested Dilijan.'
        ]
      },
      HY: {
        cat: 'Բնություն և երթուղիներ',
        time: '4–5 րոպե',
        title: 'Սևանա լիճ՝ ինչ անել 1900 մ բարձրության վրա ցանկացած սեզոնին',
        cta: 'Դիտել Սևան + Դիլիջան տուրը →',
        body: [
          'Երևանից ընդամենը մեկ ժամ հեռավորության վրա գտնվող Սևանա լիճը հիասքանչ է տարվա բոլոր եղանակներին։ Բարձրացեք Սևանավանք, համտեսեք թարմ իշխան և շարունակեք ճանապարհը դեպի Դիլիջան։'
        ]
      }
    },
    'tsaghkadzor-dilijan': {
      img: 'assets/armenia/cafe-panoramic.jpg',
      ctaHref: 'tours-packages.html',
      RU: {
        cat: 'Культура и праздники',
        time: '5 мин.',
        title: 'Когда лучше ехать в Цахкадзор и Дилижан: гид по сезонам',
        cta: 'Смотреть турпакеты →',
        body: [
          'Зимой (декабрь – март) Цахкадзор превращается в главный горнолыжный курорт Армении с кресельной канатной дорогой и монастырём Кечарис в снегу.',
          'Летом оба курорта спасают от ереванской жары: в Дилижанском национальном парке +22…+25°C, тенистые тропы к монастырям Агарцин и Гошаванк и озеро Парз.',
          'Осенью (октябрь) леса Тавуша окрашиваются в золото и багрянец — это лучший сезон для неспешных прогулок и фото.'
        ]
      },
      ENG: {
        cat: 'Culture & Heritage',
        time: '5 min',
        title: 'Best Time to Visit Tsaghkadzor & Dilijan: Seasonal Guide',
        cta: 'View Tour Packages →',
        body: [
          'In winter (December–March), Tsaghkadzor is Armenia’s premier ski resort with scenic chairlifts and snow-dusted Kecharis Monastery.',
          'In summer, both mountain towns offer cool forest breezes (+22–25°C) and peaceful trails to Haghartsin Monastery and Parz Lake.',
          'October brings golden foliage across Tavush — one of the most photogenic times of the year.'
        ]
      },
      HY: {
        cat: 'Մշակույթ և ժառանգություն',
        time: '5 րոպե',
        title: 'Երբ այցելել Ծաղկաձոր և Դիլիջան. ուղեցույց ըստ սեզոնների',
        cta: 'Դիտել տուրփաթեթները →',
        body: [
          'Ձմռանը Ծաղկաձորը Հայաստանի գլխավոր լեռնադահուկային կենտրոնն է, ամռանը՝ զով լեռնային հանգստի լավագույն վայրը, իսկ աշնանը Դիլիջանի անտառները վերածվում են ոսկեգույն հեքիաթի։'
        ]
      }
    }
  };

  function getLang() {
    var raw = 'RU';
    try {
      raw = (global.currentLang || localStorage.getItem('amaras_preferred_lang') || 'RU').toUpperCase();
    } catch (e) {
      raw = (global.currentLang || 'RU').toUpperCase();
    }
    return (raw === 'RU' || raw === 'HY' || raw === 'ENG') ? raw : 'ENG';
  }

  function openBlogModal(slug) {
    var article = BLOG_ARTICLES[slug];
    var modal = document.getElementById('amarasBlogModal');
    if (!article || !modal) return;
    var lang = getLang();
    var data = article[lang] || article.ENG;

    var imgEl = document.getElementById('blogModalImg');
    var catEl = document.getElementById('blogModalCat');
    var timeEl = document.getElementById('blogModalTime');
    var titleEl = document.getElementById('blogModalTitle');
    var bodyEl = document.getElementById('blogModalBody');
    var ctaEl = document.getElementById('blogModalCta');

    if (imgEl) { imgEl.src = article.img; imgEl.alt = data.title; }
    if (catEl) catEl.textContent = data.cat;
    if (timeEl) timeEl.textContent = data.time;
    if (titleEl) titleEl.textContent = data.title;
    if (bodyEl) {
      bodyEl.innerHTML = data.body.map(function (p) {
        return '<p>' + p + '</p>';
      }).join('');
    }
    if (ctaEl) {
      ctaEl.href = article.ctaHref;
      ctaEl.textContent = data.cta;
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeBlogModal() {
    var modal = document.getElementById('amarasBlogModal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  function initOfficeMap() {
    var mapEl = document.getElementById('amarasOfficeMap');
    if (!mapEl || typeof global.L === 'undefined' || mapEl.__amarasMapInit) return;
    mapEl.__amarasMapInit = true;

    var coords = [40.19488, 44.514074]; // Verin Antarayin 144/3, Yerevan
    var map = global.L.map(mapEl, {
      scrollWheelZoom: false,
      dragging: true,
      tap: true
    }).setView(coords, 16);

    var primaryTiles = global.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);

    var fallbackAdded = false;
    var errCount = 0;
    primaryTiles.on('tileerror', function () {
      errCount += 1;
      if (!fallbackAdded && errCount >= 2) {
        fallbackAdded = true;
        map.removeLayer(primaryTiles);
        global.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{x}/{y}', {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 18
        }).addTo(map);
      }
    });

    var pin = global.L.divIcon({
      className: 'amaras-office-pin-wrap',
      html: '<div class="amaras-office-pin">A</div>',
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    global.L.marker(coords, { icon: pin })
      .addTo(map)
      .bindPopup('<strong>Amaras Tour</strong><br/>Verin Antarayin 144/3, Yerevan')
      .openPopup();
  }

  function init() {
    if (typeof document === 'undefined') return;
    initOfficeMap();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeBlogModal();
    });
  }

  global.openAmarasBlogArticle = openBlogModal;
  global.closeAmarasBlogModal = closeBlogModal;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  global.AmarasHomeUpgrades = {
    BLOG_ARTICLES: BLOG_ARTICLES,
    openBlog: openBlogModal,
    closeBlog: closeBlogModal
  };
})(typeof window !== 'undefined' ? window : globalThis);
