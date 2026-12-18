/* ==========================================================================
   Amaras Tour — Tour Catalog Enhancements (All 7 Tour Catalog Pages)
   - 5 Inclusion Advantage Icons strip (Group / Individual / Packages / Jeep / Gastro)
   - Landmark Search & Quick Filter Chips (Group / Jeep / Gastro)
   - Inline Quick-Book Drawer on Group cards (Adults 8+, Children 3-8 -50%, Infants 0-3 free, 10 Guide Languages, Live Total, Cart)
   - Tour Packages Interactive Bar (Arrival Date, Guests, Duration Chips, Dynamic Price, Included/Excluded ✓/✕ Checklist)
   Supports all 7 UI languages (RU / ENG / HY / FR / DE / IT / ES) + currency sync.
   ========================================================================== */
(function (global) {
  'use strict';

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

  var ICONS = {
    hotel: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h.01M9 13h.01M9 17h.01"/></svg>',
    cancel: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    guide: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    wifi: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>',
    car: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><path d="M9 12l2 2 4-4"/></svg>',
    camera: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    snow: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07L19.07 4.93"/></svg>',
    water: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7l5.5 6.8a7 7 0 1 1-11 0L12 2.7z"/></svg>',
    coffee: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/><line x1="14" y1="2" x2="14" y2="5"/></svg>',
    wine: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 15v7"/><path d="M17 2H7l-1 7a6 6 0 0 0 12 0l-1-7z"/></svg>'
  };

  var INCLUSIONS = {
    group: [
      { icon: 'hotel', RU: 'Сбор из отелей в центре Еревана', ENG: 'Central Yerevan hotel pickup', HY: 'Տեղափոխում Երևանի կենտրոնից', FR: 'Prise en charge centre d’Erevan', DE: 'Abholung im Zentrum Jerewans', IT: 'Pick-up dal centro di Erevan', ES: 'Recogida en el centro de Ereván' },
      { icon: 'cancel', RU: 'Бесплатная отмена за 24 часа', ENG: 'Free cancellation up to 24h', HY: 'Անվճար չեղարկում 24 ժամ առաջ', FR: 'Annulation gratuite 24h avant', DE: 'Kostenlose Stornierung bis 24h', IT: 'Cancellazione gratuita 24h prima', ES: 'Cancelación gratis hasta 24h' },
      { icon: 'guide', RU: 'Услуга экскурсовода', ENG: 'Licensed tour guide', HY: 'Պրոֆեսիոնալ զբոսավար', FR: 'Guide touristique agréé', DE: 'Zertifizierter Reiseleiter', IT: 'Guida turistica certificata', ES: 'Guía turístico oficial' },
      { icon: 'check', RU: 'Гарантированный выезд', ENG: 'Guaranteed departure', HY: 'Երաշխավորված մեկնում', FR: 'Départ garanti', DE: 'Garantierte Abfahrt', IT: 'Partenza garantita', ES: 'Salida garantizada' },
      { icon: 'wifi', RU: 'Wi-Fi в транспорте', ENG: 'Free Wi-Fi on board', HY: 'Անվճար Wi-Fi մեքենայում', FR: 'Wi-Fi gratuit à bord', DE: 'WLAN im Fahrzeug', IT: 'Wi-Fi gratuito a bordo', ES: 'Wi-Fi gratis a bordo' }
    ],
    individual: [
      { icon: 'car', RU: 'Профессиональные водители', ENG: 'Professional drivers', HY: 'Պրոֆեսիոնալ վարորդներ', FR: 'Chauffeurs professionnels', DE: 'Professionelle Fahrer', IT: 'Autisti professionisti', ES: 'Conductores profesionales' },
      { icon: 'shield', RU: 'Страховка в транспорте', ENG: 'Passenger insurance', HY: 'Ուղևորների ապահովագրություն', FR: 'Assurance passagers', DE: 'Fahrgastversicherung', IT: 'Assicurazione passeggeri', ES: 'Seguro de pasajeros' },
      { icon: 'camera', RU: 'Остановки для фото', ENG: 'Flexible photo stops', HY: 'Լուսանկարչական կանգառներ', FR: 'Arrêts photo flexibles', DE: 'Flexible Fotostopps', IT: 'Soste fotografiche libere', ES: 'Paradas de fotos flexibles' },
      { icon: 'snow', RU: 'Машины с кондиционером', ENG: 'Air-conditioned vehicles', HY: 'Օդորակիչով մեքենաներ', FR: 'Véhicules climatisés', DE: 'Klimatisierte Fahrzeuge', IT: 'Veicoli climatizzati', ES: 'Vehículos con aire acondicionado' },
      { icon: 'water', RU: 'Бутилированная вода и зонтики', ENG: 'Bottled water & umbrellas', HY: 'Շշալցված ջուր և հովանոցներ', FR: 'Eau minérale et parapluies', DE: 'Trinkwasser & Regenschirme', IT: 'Acqua e ombrelli a bordo', ES: 'Agua embotellada y paraguas' }
    ],
    packages: [
      { icon: 'car', RU: 'Трансферы из/в аэропорт', ENG: 'Airport transfers', HY: 'Տրանսֆեր օդանավակայանից', FR: 'Transferts aéroport', DE: 'Flughafentransfers', IT: 'Transfer aeroporto', ES: 'Traslados aeropuerto' },
      { icon: 'hotel', RU: 'Проживание в отеле', ENG: 'Hotel accommodation', HY: 'Կացություն հյուրանոցում', FR: 'Hébergement en hôtel', DE: 'Hotelunterkunft', IT: 'Soggiorno in hotel', ES: 'Alojamiento en hotel' },
      { icon: 'cancel', RU: 'Бесплатная отмена за 48 часов', ENG: 'Free cancellation up to 48h', HY: 'Անվճար չեղարկում 48 ժամ առաջ', FR: 'Annulation gratuite 48h avant', DE: 'Kostenlose Stornierung bis 48h', IT: 'Cancellazione gratuita 48h prima', ES: 'Cancelación gratis hasta 48h' },
      { icon: 'guide', RU: 'Экскурсии с гидом', ENG: 'Guided excursions', HY: 'Էքսկուրսիաներ գիդի հետ', FR: 'Excursions guidées', DE: 'Geführte Ausflüge', IT: 'Escursioni guidate', ES: 'Excursiones con guía' },
      { icon: 'coffee', RU: 'Завтраки в отеле', ENG: 'Daily hotel breakfast', HY: 'Նախաճաշ հյուրանոցում', FR: 'Petits-déjeuners inclus', DE: 'Frühstück im Hotel', IT: 'Colazione in hotel', ES: 'Desayuno en el hotel' }
    ],
    jeep: [
      { icon: 'car', RU: 'Подготовленные 4×4', ENG: 'Equipped 4×4 vehicles', HY: 'Պատրաստված 4×4 մեքենաներ', FR: 'Véhicules 4×4 équipés', DE: 'Ausgestattete 4×4-Geländewagen', IT: 'Fuoristrada 4×4 attrezzati', ES: 'Todoterrenos 4×4 equipados' },
      { icon: 'guide', RU: 'Опытный джип-водитель', ENG: 'Expert off-road driver', HY: 'Փորձառու վարորդ', FR: 'Chauffeur 4×4 expérimenté', DE: 'Erfahrener Offroad-Fahrer', IT: 'Autista 4×4 esperto', ES: 'Conductor 4×4 experto' },
      { icon: 'shield', RU: 'Страховка в транспорте', ENG: 'Passenger insurance', HY: 'Ապահովագրություն', FR: 'Assurance passagers', DE: 'Versicherung inklusive', IT: 'Assicurazione inclusa', ES: 'Seguro incluido' },
      { icon: 'camera', RU: 'Панорамные фото-остановки', ENG: 'Scenic photo stops', HY: 'Լուսանկարչական կանգառներ', FR: 'Arrêts panoramiques', DE: 'Panorama-Fotostopps', IT: 'Soste panoramiche', ES: 'Paradas panorámicas' },
      { icon: 'water', RU: 'Бутилированная вода', ENG: 'Bottled water included', HY: 'Շշալցված ջուր', FR: 'Eau minérale incluse', DE: 'Trinkwasser inklusive', IT: 'Acqua inclusa', ES: 'Agua incluida' }
    ],
    gastro: [
      { icon: 'wine', RU: 'Дегустации автохтонных вин', ENG: 'Local wine tastings', HY: 'Տեղական գինիների համտես', FR: 'Dégustations de vins locaux', DE: 'Weinverkostungen', IT: 'Degustazioni di vini locali', ES: 'Catas de vinos locales' },
      { icon: 'coffee', RU: 'Мастер-класс лаваша и блюд', ENG: 'Lavash & cooking workshops', HY: 'Լավաշի վարպետաց դաս', FR: 'Ateliers lavash et cuisine', DE: 'Lawasch- & Koch-Workshops', IT: 'Workshop lavash e cucina', ES: 'Talleres de lavash y cocina' },
      { icon: 'hotel', RU: 'Трансфер от отеля', ENG: 'Hotel pickup & drop-off', HY: 'Տեղափոխում հյուրանոցից', FR: 'Transfert depuis l’hôtel', DE: 'Hoteltransfer', IT: 'Transfer dall’hotel', ES: 'Traslado desde el hotel' },
      { icon: 'guide', RU: 'Гид по гастрономии', ENG: 'Culinary & wine guide', HY: 'Գաստրո գիդ', FR: 'Guide gastronomique', DE: 'Genuss-Guide', IT: 'Guida gastronomica', ES: 'Guía gastronómico' },
      { icon: 'water', RU: 'Вода и угощения в пути', ENG: 'Water & snacks on route', HY: 'Ջուր և հյուրասիրություն', FR: 'Eau et collations', DE: 'Wasser & Snacks', IT: 'Acqua e spuntini', ES: 'Agua y aperitivos' }
    ]
  };

  var UI_COPY = {
    RU: {
      searchPlace: 'Поиск по достопримечательности (Гарни, Севан, Татев...)',
      searchJeep: 'Поиск по маршруту (Аждаак, Арагац, Димац...)',
      searchGastro: 'Поиск по вину или блюду (Арени, лаваш, коньяк...)',
      all: 'Все',
      chipShort: 'Короткие (4–6 ч)',
      chipTatev: 'Татев',
      chipSevan: 'Севан',
      chipGarni: 'Гарни и Гегард',
      chipDilijan: 'Дилижан',
      chipGyumri: 'Гюмри',
      chipTsaghkadzor: 'Цахкадзор',
      chipEchmiadzin: 'Эчмиадзин',
      chipJeepVolcano: 'Вулканы и горы',
      chipJeepLakes: 'Озёра и водопады',
      chipGastroWine: 'Винодельни',
      chipGastroWorkshop: 'Мастер-классы',
      qbBtn: 'Быстрый заказ',
      qbClose: 'Свернуть',
      qbAdults: 'Взрослые (8+)',
      qbChildren: 'Дети (3–8) −50%',
      qbInfants: 'Младенцы (0–3) бесплатно',
      qbGuide: 'Язык гида',
      qbTotal: 'Итого',
      qbAddCart: 'Добавить в корзину',
      qbAdded: 'Добавлено ✓',
      pkgArrival: 'Дата прибытия',
      pkgGuests: 'Гости',
      pkgAll: 'Все',
      pkg3d: '3–4 дня',
      pkg5d: '5 дней',
      pkg7d: '6–7 дней',
      pkgWeekend: 'Выходные',
      pkgBudget: 'Бюджетные',
      pkgForGuests: function (a, c, i) {
        var parts = [a + ' взр.'];
        if (c > 0) parts.push(c + ' дет.');
        if (i > 0) parts.push(i + ' мл.');
        return 'за ' + parts.join(', ');
      },
      pkgInc: ['Проживание в отеле', 'Завтраки в отеле', 'Экскурсии с гидом', 'Трансферы', 'Мастер-класс / дегустация'],
      pkgExc: ['Авиабилеты', 'Обеды и ужины']
    },
    ENG: {
      searchPlace: 'Search by landmark (Garni, Sevan, Tatev...)',
      searchJeep: 'Search by route (Azhdahak, Aragats, Dimats...)',
      searchGastro: 'Search by wine or dish (Areni, lavash, brandy...)',
      all: 'All',
      chipShort: 'Short (4–6h)',
      chipTatev: 'Tatev',
      chipSevan: 'Sevan',
      chipGarni: 'Garni & Geghard',
      chipDilijan: 'Dilijan',
      chipGyumri: 'Gyumri',
      chipTsaghkadzor: 'Tsaghkadzor',
      chipEchmiadzin: 'Etchmiadzin',
      chipJeepVolcano: 'Volcanoes & Peaks',
      chipJeepLakes: 'Lakes & Waterfalls',
      chipGastroWine: 'Wineries',
      chipGastroWorkshop: 'Workshops',
      qbBtn: 'Quick Book',
      qbClose: 'Hide',
      qbAdults: 'Adults (8+)',
      qbChildren: 'Children (3–8) −50%',
      qbInfants: 'Infants (0–3) free',
      qbGuide: 'Guide language',
      qbTotal: 'Total',
      qbAddCart: 'Add to cart',
      qbAdded: 'Added ✓',
      pkgArrival: 'Arrival date',
      pkgGuests: 'Guests',
      pkgAll: 'All',
      pkg3d: '3–4 days',
      pkg5d: '5 days',
      pkg7d: '6–7 days',
      pkgWeekend: 'Weekend',
      pkgBudget: 'Budget',
      pkgForGuests: function (a, c, i) {
        var parts = [a + ' ad.'];
        if (c > 0) parts.push(c + ' ch.');
        if (i > 0) parts.push(i + ' inf.');
        return 'for ' + parts.join(', ');
      },
      pkgInc: ['Hotel stay', 'Hotel breakfast', 'Guided excursions', 'Airport transfers', 'Workshop / tasting'],
      pkgExc: ['Flight tickets', 'Lunches & dinners']
    },
    HY: {
      searchPlace: 'Որոնել ըստ վայրի (Գառնի, Սևան, Տաթև...)',
      searchJeep: 'Որոնել ըստ երթուղու (Աժդահակ, Արագած...)',
      searchGastro: 'Որոնել ըստ գինու կամ ուտեստի (Արենի, լավաշ...)',
      all: 'Բոլորը',
      chipShort: 'Կարճ (4–6 ժ)',
      chipTatev: 'Տաթև',
      chipSevan: 'Սևան',
      chipGarni: 'Գառնի և Գեղարդ',
      chipDilijan: 'Դիլիջան',
      chipGyumri: 'Գյումրի',
      chipTsaghkadzor: 'Ծաղկաձոր',
      chipEchmiadzin: 'Էջմիածին',
      chipJeepVolcano: 'Հրաբուխներ և լեռներ',
      chipJeepLakes: 'Լճեր և ջրվեժներ',
      chipGastroWine: 'Գինեգործարաններ',
      chipGastroWorkshop: 'Վարպետաց դասեր',
      qbBtn: 'Արագ ամրագրում',
      qbClose: 'Փակել',
      qbAdults: 'Մեծահասակ (8+)',
      qbChildren: 'Երեխա (3–8) −50%',
      qbInfants: 'Մանուկ (0–3) անվճար',
      qbGuide: 'Գիդի լեզուն',
      qbTotal: 'Ընդամենը',
      qbAddCart: 'Ավելացնել զամբյուղ',
      qbAdded: 'Ավելացված է ✓',
      pkgArrival: 'Ժամանման ամսաթիվ',
      pkgGuests: 'Հյուրեր',
      pkgAll: 'Բոլորը',
      pkg3d: '3–4 օր',
      pkg5d: '5 օր',
      pkg7d: '6–7 օր',
      pkgWeekend: 'Հանգստյան օրեր',
      pkgBudget: 'Բյուջետային',
      pkgForGuests: function (a, c, i) {
        var parts = [a + ' մեծ.'];
        if (c > 0) parts.push(c + ' եր.');
        if (i > 0) parts.push(i + ' ման.');
        return parts.join(', ') + ' համար';
      },
      pkgInc: ['Կացություն հյուրանոցում', 'Նախաճաշ հյուրանոցում', 'Էքսկուրսիաներ գիդով', 'Տրանսֆերներ', 'Վարպետաց դաս / համտես'],
      pkgExc: ['Ավիատոմսեր', 'Ճաշ և ընթրիք']
    },
    FR: {
      searchPlace: 'Rechercher un site (Garni, Sevan, Tatev...)',
      searchJeep: 'Rechercher (Azhdahak, Aragats, Dimats...)',
      searchGastro: 'Rechercher (Areni, lavash, vin...)',
      all: 'Tous',
      chipShort: 'Courts (4–6h)',
      chipTatev: 'Tatev',
      chipSevan: 'Sevan',
      chipGarni: 'Garni & Geghard',
      chipDilijan: 'Dilidjan',
      chipGyumri: 'Gyumri',
      chipTsaghkadzor: 'Tsaghkadzor',
      chipEchmiadzin: 'Etchmiadzine',
      chipJeepVolcano: 'Volcans & sommets',
      chipJeepLakes: 'Lacs & cascades',
      chipGastroWine: 'Caves viticoles',
      chipGastroWorkshop: 'Ateliers',
      qbBtn: 'Réservation rapide',
      qbClose: 'Fermer',
      qbAdults: 'Adultes (8+)',
      qbChildren: 'Enfants (3–8) −50%',
      qbInfants: 'Bébés (0–3) gratuit',
      qbGuide: 'Langue du guide',
      qbTotal: 'Total',
      qbAddCart: 'Ajouter au panier',
      qbAdded: 'Ajouté ✓',
      pkgArrival: 'Date d’arrivée',
      pkgGuests: 'Voyageurs',
      pkgAll: 'Tous',
      pkg3d: '3–4 jours',
      pkg5d: '5 jours',
      pkg7d: '6–7 jours',
      pkgWeekend: 'Week-end',
      pkgBudget: 'Économique',
      pkgForGuests: function (a, c, i) { return 'pour ' + a + ' ad.' + (c ? ', ' + c + ' enf.' : '') + (i ? ', ' + i + ' bb' : ''); },
      pkgInc: ['Hôtel inclus', 'Petit-déjeuner', 'Excursions guidées', 'Transferts aéroport', 'Atelier / dégustation'],
      pkgExc: ['Billets d’avion', 'Déjeuners et dîners']
    },
    DE: {
      searchPlace: 'Nach Sehenswürdigkeit suchen (Garni, Sewan...)',
      searchJeep: 'Route suchen (Aschdahak, Aragaz...)',
      searchGastro: 'Wein oder Gericht suchen (Areni, Lawasch...)',
      all: 'Alle',
      chipShort: 'Kurz (4–6 Std.)',
      chipTatev: 'Tatew',
      chipSevan: 'Sewan',
      chipGarni: 'Garni & Geghard',
      chipDilijan: 'Dilidschan',
      chipGyumri: 'Gjumri',
      chipTsaghkadzor: 'Zaghkadsor',
      chipEchmiadzin: 'Etschmiadsin',
      chipJeepVolcano: 'Vulkane & Gipfel',
      chipJeepLakes: 'Seen & Wasserfälle',
      chipGastroWine: 'Weingüter',
      chipGastroWorkshop: 'Workshops',
      qbBtn: 'Schnellbuchung',
      qbClose: 'Schließen',
      qbAdults: 'Erwachsene (8+)',
      qbChildren: 'Kinder (3–8) −50%',
      qbInfants: 'Kleinkinder (0–3) gratis',
      qbGuide: 'Sprache des Guides',
      qbTotal: 'Gesamt',
      qbAddCart: 'In den Warenkorb',
      qbAdded: 'Hinzugefügt ✓',
      pkgArrival: 'Anreisedatum',
      pkgGuests: 'Gäste',
      pkgAll: 'Alle',
      pkg3d: '3–4 Tage',
      pkg5d: '5 Tage',
      pkg7d: '6–7 Tage',
      pkgWeekend: 'Wochenende',
      pkgBudget: 'Günstig',
      pkgForGuests: function (a, c, i) { return 'für ' + a + ' Erw.' + (c ? ', ' + c + ' Ki.' : '') + (i ? ', ' + i + ' Klk.' : ''); },
      pkgInc: ['Hotelübernachtung', 'Frühstück', 'Geführte Touren', 'Transfers', 'Workshop / Verkostung'],
      pkgExc: ['Flugtickets', 'Mittag- & Abendessen']
    },
    IT: {
      searchPlace: 'Cerca per località (Garni, Sevan, Tatev...)',
      searchJeep: 'Cerca itinerario (Azhdahak, Aragats...)',
      searchGastro: 'Cerca vino o piatto (Areni, lavash...)',
      all: 'Tutti',
      chipShort: 'Brevi (4–6h)',
      chipTatev: 'Tatev',
      chipSevan: 'Sevan',
      chipGarni: 'Garni & Geghard',
      chipDilijan: 'Dilijan',
      chipGyumri: 'Gyumri',
      chipTsaghkadzor: 'Tsaghkadzor',
      chipEchmiadzin: 'Etchmiadzin',
      chipJeepVolcano: 'Vulcani e vette',
      chipJeepLakes: 'Laghi e cascate',
      chipGastroWine: 'Cantine',
      chipGastroWorkshop: 'Workshop',
      qbBtn: 'Prenotazione rapida',
      qbClose: 'Chiudi',
      qbAdults: 'Adulti (8+)',
      qbChildren: 'Bambini (3–8) −50%',
      qbInfants: 'Neonati (0–3) gratis',
      qbGuide: 'Lingua guida',
      qbTotal: 'Totale',
      qbAddCart: 'Aggiungi al carrello',
      qbAdded: 'Aggiunto ✓',
      pkgArrival: 'Data di arrivo',
      pkgGuests: 'Ospiti',
      pkgAll: 'Tutti',
      pkg3d: '3–4 giorni',
      pkg5d: '5 giorni',
      pkg7d: '6–7 giorni',
      pkgWeekend: 'Weekend',
      pkgBudget: 'Convenienti',
      pkgForGuests: function (a, c, i) { return 'per ' + a + ' ad.' + (c ? ', ' + c + ' bam.' : '') + (i ? ', ' + i + ' neo.' : ''); },
      pkgInc: ['Soggiorno in hotel', 'Colazione', 'Escursioni guidate', 'Transfer', 'Workshop / degustazione'],
      pkgExc: ['Voli aerei', 'Pranzi e cene']
    },
    ES: {
      searchPlace: 'Buscar lugar (Garni, Sevan, Tatev...)',
      searchJeep: 'Buscar ruta (Azhdahak, Aragats...)',
      searchGastro: 'Buscar vino o plato (Areni, lavash...)',
      all: 'Todos',
      chipShort: 'Cortos (4–6h)',
      chipTatev: 'Tatev',
      chipSevan: 'Sevan',
      chipGarni: 'Garni y Geghard',
      chipDilijan: 'Dilijan',
      chipGyumri: 'Gyumri',
      chipTsaghkadzor: 'Tsaghkadzor',
      chipEchmiadzin: 'Echmiadzin',
      chipJeepVolcano: 'Volcanes y picos',
      chipJeepLakes: 'Lagos y cascadas',
      chipGastroWine: 'Bodegas',
      chipGastroWorkshop: 'Talleres',
      qbBtn: 'Reserva rápida',
      qbClose: 'Cerrar',
      qbAdults: 'Adultos (8+)',
      qbChildren: 'Niños (3–8) −50%',
      qbInfants: 'Bebés (0–3) gratis',
      qbGuide: 'Idioma del guía',
      qbTotal: 'Total',
      qbAddCart: 'Añadir al carrito',
      qbAdded: 'Añadido ✓',
      pkgArrival: 'Fecha de llegada',
      pkgGuests: 'Viajeros',
      pkgAll: 'Todos',
      pkg3d: '3–4 días',
      pkg5d: '5 días',
      pkg7d: '6–7 días',
      pkgWeekend: 'Fin de semana',
      pkgBudget: 'Económicos',
      pkgForGuests: function (a, c, i) { return 'para ' + a + ' ad.' + (c ? ', ' + c + ' niñ.' : '') + (i ? ', ' + i + ' beb.' : ''); },
      pkgInc: ['Alojamiento en hotel', 'Desayunos', 'Excursiones guiadas', 'Traslados', 'Taller / cata'],
      pkgExc: ['Vuelos', 'Almuerzos y cenas']
    }
  };

  function getLang() {
    var raw = 'RU';
    try {
      raw = (global.currentLang || localStorage.getItem('amaras_preferred_lang') || 'RU').toUpperCase();
    } catch (e) {
      raw = (global.currentLang || 'RU').toUpperCase();
    }
    return UI_COPY[raw] ? raw : 'ENG';
  }

  function getPageType() {
    var p = (global.location && global.location.pathname) ? global.location.pathname.toLowerCase() : '';
    var file = p.split('/').pop() || '';
    if (file === 'tours-group.html' || file === 'tours-group-mini.html' || file === 'tours-group-standard.html') return 'group';
    if (file === 'tours-individual.html') return 'individual';
    if (file === 'tours-packages.html') return 'packages';
    if (file === 'tours-jeep.html') return 'jeep';
    if (file === 'tours-gastro.html') return 'gastro';
    return '';
  }

  function formatPrice(amd) {
    if (typeof global.formatCurrencyPrice === 'function') {
      return global.formatCurrencyPrice(amd);
    }
    return Math.round(amd).toLocaleString('ru-RU') + ' ֏';
  }

  // 1. 5 Inclusion Advantage Icons Strip
  function renderInclusionsStrip(type) {
    var items = INCLUSIONS[type];
    if (!items) return;
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!container || !grid) return;

    var strip = document.getElementById('amarasCatInclusionsStrip');
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'amarasCatInclusionsStrip';
      strip.className = 'amaras-cat-inc-strip';
      var anchor = document.getElementById('amarasStage2FilterBar') || document.getElementById('amarasIndCalcBar') || document.querySelector('.amaras-cat-grid-header');
      if (anchor && anchor.parentNode === container) {
        container.insertBefore(strip, anchor.nextSibling);
      } else {
        container.insertBefore(strip, grid);
      }
    }

    var lang = getLang();
    strip.innerHTML = items.map(function (item) {
      var label = item[lang] || item.ENG || item.RU;
      return '<div class="amaras-cat-inc-item">' +
        '<span class="amaras-cat-inc-icon" aria-hidden="true">' + (ICONS[item.icon] || ICONS.check) + '</span>' +
        '<span class="amaras-cat-inc-text">' + label + '</span>' +
      '</div>';
    }).join('');
  }

  // 2. Landmark Search & Quick Chips (Group / Jeep / Gastro)
  function initLandmarkSearchAndChips(type) {
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!container || !grid) return;

    var bar = document.getElementById('amarasCatalogQuickFilter');
    var state = { query: '', chip: 'all' };

    var CHIP_DEFS = {
      group: [
        { id: 'all', key: 'all', match: '' },
        { id: 'short', key: 'chipShort', match: '4–5|5–6|5-6|4-5|полдня|half' },
        { id: 'tatev', key: 'chipTatev', match: 'татев|tatev|տաթև' },
        { id: 'sevan', key: 'chipSevan', match: 'севан|sevan|սևան' },
        { id: 'garni', key: 'chipGarni', match: 'гарни|гегард|garni|geghard|գառնի|գեղարդ' },
        { id: 'dilijan', key: 'chipDilijan', match: 'дилижан|агарцин|гошаванк|dilijan|դիլիջան' },
        { id: 'gyumri', key: 'chipGyumri', match: 'гюмри|gyumri|գյումրի' },
        { id: 'tsaghkadzor', key: 'chipTsaghkadzor', match: 'цахкадзор|кечарис|tsaghkadzor|ծաղկաձոր' },
        { id: 'echmiadzin', key: 'chipEchmiadzin', match: 'эчмиадзин|звартноц|etchmiadzin|zvartnots|էջմիածին|զվարթնոց' }
      ],
      jeep: [
        { id: 'all', key: 'all', match: '' },
        { id: 'volcano', key: 'chipJeepVolcano', match: 'аждаак|арагац|димац|гора|вулкан|peak|volcano|աժդահակ|արագած' },
        { id: 'lakes', key: 'chipJeepLakes', match: 'озеро|водопад|кари|гехарот|каньон|lake|waterfall|լիճ|ջրվեժ' }
      ],
      gastro: [
        { id: 'all', key: 'all', match: '' },
        { id: 'wine', key: 'chipGastroWine', match: 'вин|арени|коньяк|wine|areni|brandy|գին' },
        { id: 'workshop', key: 'chipGastroWorkshop', match: 'лаваш|мастер-класс|сыр|lavash|workshop|cheese|լավաշ' }
      ]
    };

    var chips = CHIP_DEFS[type];
    if (!chips) return;

    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'amarasCatalogQuickFilter';
      bar.className = 'amaras-cat-quick-filter';
      bar.innerHTML =
        '<div class="amaras-cat-qf-search-wrap">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
          '<input type="search" id="amarasCatalogSearchInput" class="amaras-cat-qf-input" />' +
        '</div>' +
        '<div class="amaras-cat-qf-chips" id="amarasCatalogQuickChips"></div>';

      var incStrip = document.getElementById('amarasCatInclusionsStrip');
      if (incStrip && incStrip.parentNode === container) {
        container.insertBefore(bar, incStrip.nextSibling);
      } else {
        container.insertBefore(bar, grid);
      }
    }

    var inputEl = document.getElementById('amarasCatalogSearchInput');
    var chipsWrap = document.getElementById('amarasCatalogQuickChips');

    function applyQuickFilter() {
      var q = state.query.trim().toLowerCase();
      var activeChip = chips.find(function (c) { return c.id === state.chip; }) || chips[0];
      var chipRe = activeChip && activeChip.match ? new RegExp(activeChip.match, 'i') : null;

      var cards = grid.querySelectorAll('.amaras-cat-tour-card');
      cards.forEach(function (card) {
        var text = (card.textContent || '').toLowerCase();
        var matchQ = !q || text.indexOf(q) !== -1;
        var matchC = !chipRe || chipRe.test(text);
        card.classList.toggle('is-qf-hidden', !(matchQ && matchC));
      });
    }

    function renderBarLabels() {
      var t = UI_COPY[getLang()];
      if (inputEl) {
        inputEl.placeholder = type === 'jeep' ? t.searchJeep : (type === 'gastro' ? t.searchGastro : t.searchPlace);
      }
      if (chipsWrap) {
        chipsWrap.innerHTML = chips.map(function (c) {
          var cls = 'amaras-cat-qf-chip' + (c.id === state.chip ? ' is-active' : '');
          return '<button type="button" class="' + cls + '" data-chip="' + c.id + '">' + (t[c.key] || c.id) + '</button>';
        }).join('');
      }
    }

    if (inputEl && !inputEl.__qfBound) {
      inputEl.__qfBound = true;
      inputEl.addEventListener('input', function () {
        state.query = inputEl.value || '';
        applyQuickFilter();
      });
    }

    if (chipsWrap && !chipsWrap.__qfBound) {
      chipsWrap.__qfBound = true;
      chipsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.amaras-cat-qf-chip[data-chip]');
        if (!btn) return;
        state.chip = btn.getAttribute('data-chip') || 'all';
        renderBarLabels();
        applyQuickFilter();
      });
    }

    renderBarLabels();
    bar.__refreshLabels = renderBarLabels;
  }

  // 3. Inline Quick-Book Drawer on Group Tour Cards (Adults 8+, Children 3-8 -50%, Infants 0-3 free, 10 Guide Languages)
  function initGroupQuickBook() {
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!grid) return;

    var cards = grid.querySelectorAll('.amaras-cat-tour-card');
    cards.forEach(function (card, idx) {
      var footer = card.querySelector('.amaras-cat-card-footer');
      if (!footer || card.querySelector('.amaras-qb-drawer')) return;

      var priceEl = card.querySelector('.amaras-cat-card-price-val');
      var basePrice = parseInt((priceEl && priceEl.getAttribute('data-base-price')) || '', 10) || 12000;
      var titleEl = card.querySelector('.amaras-cat-card-title');
      var imgEl = card.querySelector('.amaras-cat-card-img');

      var qbState = { adults: 1, children: 0, infants: 0, guide: 'RU', open: false };

      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'amaras-qb-toggle-btn';

      var drawer = document.createElement('div');
      drawer.className = 'amaras-qb-drawer';
      drawer.style.display = 'none';

      var body = card.querySelector('.amaras-cat-card-body');
      var qbRow = document.createElement('div');
      qbRow.className = 'amaras-qb-toggle-row';
      qbRow.appendChild(toggleBtn);
      body.appendChild(qbRow);
      body.appendChild(drawer);

      function calcTotal() {
        return Math.round(basePrice * qbState.adults + basePrice * 0.5 * qbState.children);
      }

      function renderDrawer() {
        var lang = getLang();
        var t = UI_COPY[lang];
        toggleBtn.textContent = qbState.open ? t.qbClose : t.qbBtn;
        toggleBtn.classList.toggle('is-open', qbState.open);
        drawer.style.display = qbState.open ? 'block' : 'none';
        if (!qbState.open) return;

        var guideOpts = GUIDE_LANGUAGES.map(function (g) {
          var lbl = g.names[lang] || g.names.ENG || g.names.RU;
          var sel = g.code === qbState.guide ? ' selected' : '';
          return '<option value="' + g.code + '"' + sel + '>' + lbl + '</option>';
        }).join('');

        drawer.innerHTML =
          '<div class="amaras-qb-row">' +
            '<span class="amaras-qb-lbl">' + t.qbAdults + '</span>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-act="ad-minus" ' + (qbState.adults <= 1 ? 'disabled' : '') + '>−</button>' +
              '<span>' + qbState.adults + '</span>' +
              '<button type="button" data-act="ad-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-qb-row">' +
            '<span class="amaras-qb-lbl">' + t.qbChildren + '</span>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-act="ch-minus" ' + (qbState.children <= 0 ? 'disabled' : '') + '>−</button>' +
              '<span>' + qbState.children + '</span>' +
              '<button type="button" data-act="ch-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-qb-row">' +
            '<span class="amaras-qb-lbl">' + t.qbInfants + '</span>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-act="inf-minus" ' + (qbState.infants <= 0 ? 'disabled' : '') + '>−</button>' +
              '<span>' + qbState.infants + '</span>' +
              '<button type="button" data-act="inf-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-qb-row is-select">' +
            '<label class="amaras-qb-lbl">' + t.qbGuide + '</label>' +
            '<select class="amaras-qb-select">' + guideOpts + '</select>' +
          '</div>' +
          '<div class="amaras-qb-footer">' +
            '<div class="amaras-qb-total-wrap"><span>' + t.qbTotal + ':</span><strong>' + formatPrice(calcTotal()) + '</strong></div>' +
            '<button type="button" class="amaras-qb-add-btn" data-act="add-cart">' + t.qbAddCart + '</button>' +
          '</div>';
      }

      toggleBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        qbState.open = !qbState.open;
        renderDrawer();
      });

      drawer.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-act]');
        if (!btn) return;
        e.preventDefault();
        var act = btn.getAttribute('data-act');
        if (act === 'ad-minus' && qbState.adults > 1) qbState.adults--;
        else if (act === 'ad-plus' && qbState.adults < 19) qbState.adults++;
        else if (act === 'ch-minus' && qbState.children > 0) qbState.children--;
        else if (act === 'ch-plus' && qbState.children < 10) qbState.children++;
        else if (act === 'inf-minus' && qbState.infants > 0) qbState.infants--;
        else if (act === 'inf-plus' && qbState.infants < 5) qbState.infants++;
        else if (act === 'add-cart') {
          var t = UI_COPY[getLang()];
          var totalAmd = calcTotal();
          var gObj = GUIDE_LANGUAGES.find(function (x) { return x.code === qbState.guide; });
          var gName = gObj ? gObj.names.RU : qbState.guide;
          var tourName = titleEl ? titleEl.textContent.trim() : ('Group Tour #' + (idx + 1));
          if (typeof global.addToCart === 'function') {
            global.addToCart({
              id: 'grp_qb_' + idx + '_' + qbState.adults + '_' + qbState.children + '_' + qbState.guide,
              title: tourName + ' (' + qbState.adults + ' взр.' + (qbState.children ? ', ' + qbState.children + ' дет.' : '') + (qbState.infants ? ', ' + qbState.infants + ' мл.' : '') + ', гид: ' + gName + ')',
              priceAmd: totalAmd,
              price: totalAmd,
              image: imgEl ? imgEl.getAttribute('src') : 'assets/hero/tour-1-khorvirap.webp',
              guests: qbState.adults + qbState.children + qbState.infants,
              guideLang: qbState.guide
            });
          }
          btn.textContent = t.qbAdded;
          btn.classList.add('is-added');
          setTimeout(function () {
            btn.textContent = UI_COPY[getLang()].qbAddCart;
            btn.classList.remove('is-added');
          }, 1800);
          return;
        }
        renderDrawer();
      });

      drawer.addEventListener('change', function (e) {
        if (e.target.classList.contains('amaras-qb-select')) {
          qbState.guide = e.target.value || 'RU';
        }
      });

      renderDrawer();
      card.__qbRefresh = renderDrawer;
    });
  }

  // 4. Tour Packages Interactive Bar (Arrival Date, Guests, Duration Chips, Dynamic Price, ✓/✕ Checklist)
  function initPackagesEnhancements() {
    var container = document.querySelector('.amaras-cat-content-section .amaras-cat-container');
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!container || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.amaras-cat-tour-card'));
    var state = { arrival: '', adults: 2, children: 0, infants: 0, filter: 'all' };

    // Record per-adult base price once
    cards.forEach(function (card) {
      var priceEl = card.querySelector('.amaras-cat-card-price-val');
      if (priceEl && !priceEl.getAttribute('data-pkg-per-adult')) {
        var rawPrice = parseInt(priceEl.getAttribute('data-base-price') || '', 10) || 145000;
        priceEl.setAttribute('data-pkg-per-adult', String(rawPrice));
      }
      // Inject ✓ / ✕ checklist once
      var body = card.querySelector('.amaras-cat-card-body');
      var footer = card.querySelector('.amaras-cat-card-footer');
      if (body && footer && !card.querySelector('.amaras-pkg-checklist')) {
        var cl = document.createElement('div');
        cl.className = 'amaras-pkg-checklist';
        body.insertBefore(cl, footer);
      }
    });

    var bar = document.getElementById('amarasPkgFilterBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'amarasPkgFilterBar';
      bar.className = 'amaras-pkg-bar';
      var incStrip = document.getElementById('amarasCatInclusionsStrip');
      if (incStrip && incStrip.parentNode === container) {
        container.insertBefore(bar, incStrip.nextSibling);
      } else {
        container.insertBefore(bar, grid);
      }
    }

    var CHIPS = [
      { id: 'all', key: 'pkgAll' },
      { id: '3d', key: 'pkg3d' },
      { id: '5d', key: 'pkg5d' },
      { id: '7d', key: 'pkg7d' },
      { id: 'weekend', key: 'pkgWeekend' },
      { id: 'budget', key: 'pkgBudget' }
    ];

    function renderAll() {
      var t = UI_COPY[getLang()];
      bar.innerHTML =
        '<div class="amaras-pkg-controls">' +
          '<div class="amaras-pkg-field">' +
            '<label for="pkgArrivalDate">' + t.pkgArrival + '</label>' +
            '<input type="date" id="pkgArrivalDate" class="amaras-pkg-input" value="' + state.arrival + '" />' +
          '</div>' +
          '<div class="amaras-pkg-field">' +
            '<label>' + t.qbAdults + '</label>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-pkg="ad-minus" ' + (state.adults <= 1 ? 'disabled' : '') + '>−</button>' +
              '<span>' + state.adults + '</span>' +
              '<button type="button" data-pkg="ad-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-pkg-field">' +
            '<label>' + t.qbChildren + '</label>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-pkg="ch-minus" ' + (state.children <= 0 ? 'disabled' : '') + '>−</button>' +
              '<span>' + state.children + '</span>' +
              '<button type="button" data-pkg="ch-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="amaras-pkg-field">' +
            '<label>' + t.qbInfants + '</label>' +
            '<div class="amaras-qb-stepper">' +
              '<button type="button" data-pkg="inf-minus" ' + (state.infants <= 0 ? 'disabled' : '') + '>−</button>' +
              '<span>' + state.infants + '</span>' +
              '<button type="button" data-pkg="inf-plus">+</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="amaras-cat-qf-chips">' +
          CHIPS.map(function (c) {
            return '<button type="button" class="amaras-cat-qf-chip' + (c.id === state.filter ? ' is-active' : '') + '" data-pkg-chip="' + c.id + '">' + t[c.key] + '</button>';
          }).join('') +
        '</div>';

      // Update cards: checklist + dynamic price + filter visibility
      cards.forEach(function (card) {
        var priceEl = card.querySelector('.amaras-cat-card-price-val');
        var unitEl = card.querySelector('.amaras-cat-card-price-unit');
        var perAdult = priceEl ? (parseInt(priceEl.getAttribute('data-pkg-per-adult') || '', 10) || 145000) : 145000;
        var totalAmd = Math.round(perAdult * state.adults + perAdult * 0.5 * state.children);

        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(totalAmd));
          priceEl.textContent = formatPrice(totalAmd);
        }
        if (unitEl) {
          unitEl.textContent = t.pkgForGuests(state.adults, state.children, state.infants);
        }

        var cl = card.querySelector('.amaras-pkg-checklist');
        if (cl) {
          cl.innerHTML =
            t.pkgInc.map(function (x) { return '<span class="amaras-pkg-cl-item is-inc">✓ ' + x + '</span>'; }).join('') +
            t.pkgExc.map(function (x) { return '<span class="amaras-pkg-cl-item is-exc">✕ ' + x + '</span>'; }).join('');
        }

        var text = (card.textContent || '').toLowerCase();
        var show = true;
        if (state.filter === '3d') show = /3\s*дн|4\s*дн|3\s*day|4\s*day|3\s*օր|4\s*օր/.test(text);
        else if (state.filter === '5d') show = /5\s*дн|5\s*day|5\s*օր/.test(text);
        else if (state.filter === '7d') show = /6\s*дн|7\s*дн|6\s*day|7\s*day|6\s*օր|7\s*օր/.test(text);
        else if (state.filter === 'weekend') show = /3\s*дн|4\s*дн|выходн|weekend|3\s*day/.test(text);
        else if (state.filter === 'budget') show = perAdult <= 180000;
        card.classList.toggle('is-qf-hidden', !show);
      });
    }

    if (!bar.__pkgBound) {
      bar.__pkgBound = true;
      bar.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-pkg-chip]');
        if (chip) {
          state.filter = chip.getAttribute('data-pkg-chip') || 'all';
          renderAll();
          return;
        }
        var btn = e.target.closest('button[data-pkg]');
        if (!btn) return;
        var act = btn.getAttribute('data-pkg');
        if (act === 'ad-minus' && state.adults > 1) state.adults--;
        else if (act === 'ad-plus' && state.adults < 12) state.adults++;
        else if (act === 'ch-minus' && state.children > 0) state.children--;
        else if (act === 'ch-plus' && state.children < 8) state.children++;
        else if (act === 'inf-minus' && state.infants > 0) state.infants--;
        else if (act === 'inf-plus' && state.infants < 4) state.infants++;
        renderAll();
      });
      bar.addEventListener('change', function (e) {
        if (e.target.id === 'pkgArrivalDate') {
          state.arrival = e.target.value || '';
        }
      });
    }

    renderAll();
    bar.__refreshAll = renderAll;
  }

  // 5. Dual-Handle Price Range Filter (Hyur Service style, Amaras design, 7 languages, 4 currencies)
  var PRICE_FILTER_COPY = {
    RU: { title: 'Цена', reset: 'Сбросить', shown: 'Найдено туров' },
    ENG: { title: 'Price', reset: 'Reset', shown: 'Tours found' },
    HY: { title: 'Գինը', reset: 'Վերականգնել', shown: 'Գտնված տուրեր' },
    FR: { title: 'Prix', reset: 'Réinitialiser', shown: 'Excursions trouvées' },
    DE: { title: 'Preis', reset: 'Zurücksetzen', shown: 'Touren gefunden' },
    IT: { title: 'Prezzo', reset: 'Ripristina', shown: 'Tour trovati' },
    ES: { title: 'Precio', reset: 'Restablecer', shown: 'Tours encontrados' }
  };

  function initPriceRangeFilter() {
    var grid = document.querySelector('.amaras-cat-tours-grid');
    if (!grid || document.getElementById('amarasPriceFilterWrap')) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.amaras-cat-tour-card'));
    if (cards.length < 2) return;

    function getCardPrice(card) {
      var el = card.querySelector('.amaras-cat-card-price-val');
      if (!el) return 0;
      var raw = el.getAttribute('data-pkg-per-adult') || el.getAttribute('data-base-price') || '';
      var n = parseInt(raw, 10);
      if (isFinite(n) && n > 0) return n;
      var digits = (el.textContent || '').replace(/[^\d]/g, '');
      return parseInt(digits, 10) || 0;
    }

    var prices = cards.map(getCardPrice).filter(function (n) { return n > 0; });
    if (!prices.length) return;

    var minLimit = Math.floor(Math.min.apply(null, prices) / 500) * 500;
    var maxLimit = Math.ceil(Math.max.apply(null, prices) / 500) * 500;
    if (maxLimit <= minLimit) maxLimit = minLimit + 5000;
    var step = (maxLimit - minLimit) >= 50000 ? 1000 : 500;

    var pfState = { min: minLimit, max: maxLimit };

    var wrap = document.createElement('div');
    wrap.id = 'amarasPriceFilterWrap';
    wrap.className = 'amaras-price-filter-bar';
    wrap.innerHTML =
      '<div class="amaras-pf-head">' +
        '<span class="amaras-pf-title" id="amarasPfTitle">Цена (AMD)</span>' +
        '<div class="amaras-pf-meta">' +
          '<span class="amaras-pf-count" id="amarasPfCount"></span>' +
          '<button type="button" class="amaras-pf-reset" id="amarasPfReset" style="display:none;">Сбросить</button>' +
        '</div>' +
      '</div>' +
      '<div class="amaras-pf-values">' +
        '<span class="amaras-pf-val" id="amarasPfMinVal"></span>' +
        '<span class="amaras-pf-val" id="amarasPfMaxVal"></span>' +
      '</div>' +
      '<div class="amaras-pf-slider-wrap">' +
        '<div class="amaras-pf-track"></div>' +
        '<div class="amaras-pf-fill" id="amarasPfFill"></div>' +
        '<input type="range" class="amaras-pf-range" id="amarasPfMin" min="' + minLimit + '" max="' + maxLimit + '" step="' + step + '" value="' + minLimit + '" aria-label="Min price" />' +
        '<input type="range" class="amaras-pf-range" id="amarasPfMax" min="' + minLimit + '" max="' + maxLimit + '" step="' + step + '" value="' + maxLimit + '" aria-label="Max price" />' +
      '</div>';

    var qfBar = document.getElementById('amarasCatalogQuickFilter') || document.getElementById('amarasPkgFilterBar');
    if (qfBar && qfBar.parentNode) {
      qfBar.parentNode.insertBefore(wrap, qfBar.nextSibling);
    } else if (grid.parentNode) {
      grid.parentNode.insertBefore(wrap, grid);
    }

    var minInp = document.getElementById('amarasPfMin');
    var maxInp = document.getElementById('amarasPfMax');
    var minValEl = document.getElementById('amarasPfMinVal');
    var maxValEl = document.getElementById('amarasPfMaxVal');
    var fillEl = document.getElementById('amarasPfFill');
    var titleEl = document.getElementById('amarasPfTitle');
    var countEl = document.getElementById('amarasPfCount');
    var resetBtn = document.getElementById('amarasPfReset');

    function updatePriceFilter() {
      var lang = getLang();
      var copy = PRICE_FILTER_COPY[lang] || PRICE_FILTER_COPY.RU;
      var cur = (typeof localStorage !== 'undefined' && localStorage.getItem('amaras_currency')) || 'AMD';

      if (titleEl) titleEl.textContent = copy.title + ' (' + cur + ')';
      if (resetBtn) resetBtn.textContent = copy.reset;
      if (minValEl) minValEl.textContent = formatPrice(pfState.min);
      if (maxValEl) maxValEl.textContent = formatPrice(pfState.max);

      var pctMin = ((pfState.min - minLimit) / (maxLimit - minLimit)) * 100;
      var pctMax = ((pfState.max - minLimit) / (maxLimit - minLimit)) * 100;
      if (fillEl) {
        fillEl.style.left = pctMin + '%';
        fillEl.style.width = Math.max(0, pctMax - pctMin) + '%';
      }

      var isFiltered = pfState.min > minLimit || pfState.max < maxLimit;
      if (resetBtn) resetBtn.style.display = isFiltered ? 'inline-flex' : 'none';

      var visible = 0;
      cards.forEach(function (card) {
        var p = getCardPrice(card);
        var ok = p <= 0 || (p >= pfState.min && p <= pfState.max);
        card.classList.toggle('is-price-hidden', !ok);
        if (ok && !card.classList.contains('is-qf-hidden') && card.style.display !== 'none') visible++;
      });

      if (countEl) countEl.textContent = copy.shown + ': ' + visible;
    }

    minInp.addEventListener('input', function () {
      var v = parseInt(minInp.value, 10);
      if (v > pfState.max - step) {
        v = pfState.max - step;
        minInp.value = String(v);
      }
      pfState.min = v;
      updatePriceFilter();
    });

    maxInp.addEventListener('input', function () {
      var v = parseInt(maxInp.value, 10);
      if (v < pfState.min + step) {
        v = pfState.min + step;
        maxInp.value = String(v);
      }
      pfState.max = v;
      updatePriceFilter();
    });

    resetBtn.addEventListener('click', function () {
      pfState.min = minLimit;
      pfState.max = maxLimit;
      minInp.value = String(minLimit);
      maxInp.value = String(maxLimit);
      updatePriceFilter();
    });

    wrap.__refreshPrice = updatePriceFilter;
    updatePriceFilter();
  }

  function refreshAll() {
    var type = getPageType();
    if (!type) return;
    renderInclusionsStrip(type);
    var qf = document.getElementById('amarasCatalogQuickFilter');
    if (qf && qf.__refreshLabels) qf.__refreshLabels();
    var pkg = document.getElementById('amarasPkgFilterBar');
    if (pkg && pkg.__refreshAll) pkg.__refreshAll();
    var pf = document.getElementById('amarasPriceFilterWrap');
    if (pf && pf.__refreshPrice) pf.__refreshPrice();
    document.querySelectorAll('.amaras-cat-tour-card').forEach(function (card) {
      if (card.__qbRefresh) card.__qbRefresh();
    });
  }


  function initJeepSubTabFromUrl() {
    if (getPageType() !== 'jeep') return;
    var params = new URLSearchParams(window.location.search || '');
    var sub = (params.get('sub') || '').toLowerCase();
    if (sub !== 'passes' && sub !== 'waterfalls') return;

    // Highlight matching tab link
    document.querySelectorAll('.amaras-cat-nav-tabs .amaras-cat-tab-link').forEach(function (a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      a.classList.toggle('is-active', href.indexOf('sub=' + sub) !== -1);
    });

    // Filter matching jeep tour cards
    var re = sub === 'passes'
      ? /(ущель|каньон|перевал|спитакавор|веди|аждаак|canyon|gorge|pass|spitakavor|azhdahak)/i
      : /(водопад|вершин|арагац|кари|аждаак|3597|waterfall|peak|aragats|kari|azhdahak)/i;
    document.querySelectorAll('.amaras-cat-tours-grid .amaras-cat-tour-card').forEach(function (card) {
      var ok = re.test(card.textContent || '');
      card.classList.toggle('is-qf-hidden', !ok);
    });
  }

  function init() {
    if (typeof document === 'undefined') return;
    var type = getPageType();
    if (!type) return;

    renderInclusionsStrip(type);
    if (type === 'group') {
      initLandmarkSearchAndChips('group');
      initGroupQuickBook();
    } else if (type === 'packages') {
      initPackagesEnhancements();
    } else if (type === 'jeep' || type === 'gastro') {
      initLandmarkSearchAndChips(type);
    }
    initJeepSubTabFromUrl();
    initPriceRangeFilter();

    global.addEventListener('amarasLangChanged', refreshAll);
    global.addEventListener('amarasCurrencyChanged', refreshAll);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  global.AmarasCatalogEnhancements = {
    GUIDE_LANGUAGES: GUIDE_LANGUAGES,
    INCLUSIONS: INCLUSIONS,
    UI_COPY: UI_COPY,
    refresh: refreshAll
  };
})(typeof window !== 'undefined' ? window : globalThis);
