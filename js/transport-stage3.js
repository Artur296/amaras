/**
 * Amaras Tour — Stage 3 Transport Module
 * 1) Upgraded Transfer Calculator (28 searchable destinations + custom route,
 *    One-way / Round-trip (-10%), Free Child Seat, Free Airport Meet & Greet)
 * 2) Hourly Car Rental with Driver (Strictly 3 classes: Standard / Comfort / Premium,
 *    1h–8h & Full Day 12h, Yerevan-only vs All Armenia, interactive tariff table)
 * 3) Transfer & Hourly FAQ Accordion + Fleet cross-link support (#hourly)
 */
(function (global) {
  'use strict';

  var LOCATIONS = [
    // Armenia (32)
    { id: 'yerevan', group: 'armenia', labels: { RU: 'Ереван', ENG: 'Yerevan', HY: 'Երևան' }, keywords: 'yerevan erevan evn ереван երևան' },
    { id: 'airport', group: 'armenia', labels: { RU: 'Аэропорт Звартноц (EVN)', ENG: 'Yerevan Airport (EVN)', HY: 'Զվարթնոց օդանավակայան (EVN)' }, keywords: 'zvartnots airport evn аэропорт звартноц օդանավակայան զվարթնոց' },
    { id: 'gyumri_airport', group: 'armenia', labels: { RU: 'Аэропорт Гюмри Ширак (LWN)', ENG: 'Gyumri Shirak Airport (LWN)', HY: 'Գյումրի Շիրակ օդանավակայան (LWN)' }, keywords: 'gyumri shirak airport lwn гюмри аэропорт ширак գյումրի օդանավակայան շիրակ' },
    { id: 'aghveran', group: 'armenia', labels: { RU: 'Агверан', ENG: 'Aghveran', HY: 'Աղվերան' }, keywords: 'aghveran агверан աղվերան' },
    { id: 'tsaghkadzor', group: 'armenia', labels: { RU: 'Цахкадзор', ENG: 'Tsaghkadzor', HY: 'Ծաղկաձոր' }, keywords: 'tsaghkadzor cahkadzor цахкадзор ծաղկաձոր' },
    { id: 'sevan', group: 'armenia', labels: { RU: 'Озеро Севан', ENG: 'Lake Sevan', HY: 'Սևանա լիճ' }, keywords: 'sevan lake севан озеро սևան լիճ' },
    { id: 'sevanavank', group: 'armenia', labels: { RU: 'Севанаванк / Полуостров', ENG: 'Sevanavank Peninsula', HY: 'Սևանավանք' }, keywords: 'sevanavank peninsula севанаванк полуостров սևանավանք' },
    { id: 'dilijan', group: 'armenia', labels: { RU: 'Дилижан', ENG: 'Dilijan', HY: 'Դիլիջան' }, keywords: 'dilijan дилижан դիլիջան' },
    { id: 'parz_lich', group: 'armenia', labels: { RU: 'Озеро Парз (Дилижан)', ENG: 'Parz Lake (Dilijan)', HY: 'Պարզ լիճ' }, keywords: 'parz lake lich парз озеро պարզ լիճ' },
    { id: 'gyumri', group: 'armenia', labels: { RU: 'Гюмри', ENG: 'Gyumri', HY: 'Գյումրի' }, keywords: 'gyumri kumayri гюмри գյումրի' },
    { id: 'jermuk', group: 'armenia', labels: { RU: 'Джермук', ENG: 'Jermuk', HY: 'Ջերմուկ' }, keywords: 'jermuk джермук ջերմուկ' },
    { id: 'goris', group: 'armenia', labels: { RU: 'Горис / Татев', ENG: 'Goris / Tatev', HY: 'Գորիս / Տաթև' }, keywords: 'goris tatev горис татев գորիս տաթև' },
    { id: 'tatev', group: 'armenia', labels: { RU: 'Татев / Крылья Татева', ENG: 'Tatev Monastery / Wings', HY: 'Տաթևի վանք' }, keywords: 'tatev wings monastery татев крылья տաթև' },
    { id: 'garni', group: 'armenia', labels: { RU: 'Гарни / Гегард', ENG: 'Garni / Geghard', HY: 'Գառնի / Գեղարդ' }, keywords: 'garni geghard гарни гегард գառնի գեղարդ' },
    { id: 'khorvirap', group: 'armenia', labels: { RU: 'Хор Вирап', ENG: 'Khor Virap', HY: 'Խոր Վիրապ' }, keywords: 'khor virap khorvirap хор вирап խոր վիրապ' },
    { id: 'echmiadzin', group: 'armenia', labels: { RU: 'Эчмиадзин (Вагаршапат)', ENG: 'Echmiadzin (Vagharshapat)', HY: 'Էջմիածին' }, keywords: 'echmiadzin vagharshapat zvartnots эчмиадзин вагаршапат էջմիածին' },
    { id: 'ashtarak', group: 'armenia', labels: { RU: 'Аштарак', ENG: 'Ashtarak', HY: 'Աշտարակ' }, keywords: 'ashtarak аштарак աշտարակ' },
    { id: 'amberd', group: 'armenia', labels: { RU: 'Крепость Амберд / Арагац', ENG: 'Amberd Fortress / Aragats', HY: 'Ամբերդ / Արագած' }, keywords: 'amberd aragats амберд арагац ամբերդ արագած' },
    { id: 'abovyan', group: 'armenia', labels: { RU: 'Абовян', ENG: 'Abovyan', HY: 'Աբովյան' }, keywords: 'abovyan абовян աբովյան' },
    { id: 'bjni', group: 'armenia', labels: { RU: 'Бжни', ENG: 'Bjni', HY: 'Բջնի' }, keywords: 'bjni бжни բջնի' },
    { id: 'hankavan', group: 'armenia', labels: { RU: 'Анкаван', ENG: 'Hankavan', HY: 'Հանքավան' }, keywords: 'hankavan ankavan анкаван հանքավան' },
    { id: 'aparan', group: 'armenia', labels: { RU: 'Апаран', ENG: 'Aparan', HY: 'Ապարան' }, keywords: 'aparan апаран ապարան' },
    { id: 'vanadzor', group: 'armenia', labels: { RU: 'Ванадзор', ENG: 'Vanadzor', HY: 'Վանաձոր' }, keywords: 'vanadzor ванадзор վանաձոր' },
    { id: 'stepanavan', group: 'armenia', labels: { RU: 'Степанаван', ENG: 'Stepanavan', HY: 'Ստեփանավան' }, keywords: 'stepanavan dendropark степанаван ստեփանավան' },
    { id: 'lori_berd', group: 'armenia', labels: { RU: 'Лори Берд', ENG: 'Lori Berd', HY: 'Լոռի Բերդ' }, keywords: 'lori berd лори берд լոռի բերդ' },
    { id: 'alaverdi', group: 'armenia', labels: { RU: 'Алаверди / Ахпат', ENG: 'Alaverdi / Haghpat', HY: 'Ալավերդի / Հաղպատ' }, keywords: 'alaverdi haghpat sanahin алаверди ахпат санаин ալավերդի հաղպատ' },
    { id: 'ijewan', group: 'armenia', labels: { RU: 'Иджеван', ENG: 'Ijevan', HY: 'Իջևան' }, keywords: 'ijewan ijevan иджеван իջևան' },
    { id: 'areni', group: 'armenia', labels: { RU: 'Арени / Нораванк', ENG: 'Areni / Noravank', HY: 'Արենի / Նորավանք' }, keywords: 'areni noravank арени нораванк արենի նորավանք' },
    { id: 'yeghegnadzor', group: 'armenia', labels: { RU: 'Ехегнадзор', ENG: 'Yeghegnadzor', HY: 'Եղեգնաձոր' }, keywords: 'yeghegnadzor ехегнадзор եղեգնաձոր' },
    { id: 'sisian', group: 'armenia', labels: { RU: 'Сисиан / Водопад Шаки', ENG: 'Sisian / Shaki Waterfall', HY: 'Սիսիան / Շաքի' }, keywords: 'sisian shaki zorats karer сисиан шаки սիսիան շաքի' },
    { id: 'kapan', group: 'armenia', labels: { RU: 'Капан', ENG: 'Kapan', HY: 'Կապան' }, keywords: 'kapan капан կապան' },
    { id: 'meghri', group: 'armenia', labels: { RU: 'Мегри (граница с Ираном)', ENG: 'Meghri (Iran Border)', HY: 'Մեղրի' }, keywords: 'meghri iran border мегри иран граница մեղրի' },

    // Georgia (21)
    { id: 'tbilisi', group: 'georgia', labels: { RU: 'Тбилиси (Грузия)', ENG: 'Tbilisi (Georgia)', HY: 'Թբիլիսի (Վրաստան)' }, keywords: 'tbilisi georgia тбилиси грузия թբիլիսի վրաստան' },
    { id: 'tbilisi_airport', group: 'georgia', labels: { RU: 'Аэропорт Тбилиси (TBS)', ENG: 'Tbilisi Airport (TBS)', HY: 'Թբիլիսիի օդանավակայան (TBS)' }, keywords: 'tbilisi airport tbs аэропорт тбилиси թբիլիսի օդանավակայան' },
    { id: 'mtskheta', group: 'georgia', labels: { RU: 'Мцхета (Грузия)', ENG: 'Mtskheta (Georgia)', HY: 'Մցխեթա (Վրաստան)' }, keywords: 'mtskheta jvari мцхета джвари մցխեթա' },
    { id: 'signagi', group: 'georgia', labels: { RU: 'Сигнахи / Кахетия (Грузия)', ENG: 'Sighnaghi / Kakheti (Georgia)', HY: 'Սիղնաղի / Կախեթի' }, keywords: 'sighnaghi signagi kakheti сигнахи кахетия սիղնաղի' },
    { id: 'telavi', group: 'georgia', labels: { RU: 'Телави (Грузия)', ENG: 'Telavi (Georgia)', HY: 'Թելավի (Վրաստան)' }, keywords: 'telavi kakheti телави թելավի' },
    { id: 'batumi', group: 'georgia', labels: { RU: 'Батуми (Грузия)', ENG: 'Batumi (Georgia)', HY: 'Բաթումի (Վրաստան)' }, keywords: 'batumi батуми грузия բաթումի' },
    { id: 'batumi_airport', group: 'georgia', labels: { RU: 'Аэропорт Батуми (BUS)', ENG: 'Batumi Airport (BUS)', HY: 'Բաթումիի օդանավակայան (BUS)' }, keywords: 'batumi airport bus аэропорт батуми բաթումի օդանավակայան' },
    { id: 'kutaisi', group: 'georgia', labels: { RU: 'Кутаиси (Грузия)', ENG: 'Kutaisi (Georgia)', HY: 'Քութայիսի (Վրաստան)' }, keywords: 'kutaisi кутаиси քութայիսի' },
    { id: 'kutaisi_airport', group: 'georgia', labels: { RU: 'Аэропорт Кутаиси (KUT)', ENG: 'Kutaisi Airport (KUT)', HY: 'Քութայիսիի օդանավակայան (KUT)' }, keywords: 'kutaisi airport kut аэропорт кутаиси քութայիսի օդանավակայան' },
    { id: 'gudauri', group: 'georgia', labels: { RU: 'Гудаури (Грузия)', ENG: 'Gudauri (Georgia)', HY: 'Գուդաուրի (Վրաստան)' }, keywords: 'gudauri гудаури лыжи գուդաուրի' },
    { id: 'kazbegi', group: 'georgia', labels: { RU: 'Степанцминда / Казбеги', ENG: 'Stepantsminda / Kazbegi', HY: 'Ստեփանծմինդա / Ղազբեգի' }, keywords: 'kazbegi stepantsminda казбеги степанцминда ղազբեգի' },
    { id: 'borjomi', group: 'georgia', labels: { RU: 'Боржоми (Грузия)', ENG: 'Borjomi (Georgia)', HY: 'Բորժոմի (Վրաստան)' }, keywords: 'borjomi боржоми բորժոմի' },
    { id: 'bakuriani', group: 'georgia', labels: { RU: 'Бакуриани (Грузия)', ENG: 'Bakuriani (Georgia)', HY: 'Բակուրիանի (Վրաստան)' }, keywords: 'bakuriani бакуриани лыжи բակուրիանի' },
    { id: 'akhaltsikhe', group: 'georgia', labels: { RU: 'Ахалцихе / Рабат (Грузия)', ENG: 'Akhaltsikhe / Rabati (Georgia)', HY: 'Ախալցխա / Ռաբաթ' }, keywords: 'akhaltsikhe rabati ахалцихе рабат ախալցխա' },
    { id: 'vardzia', group: 'georgia', labels: { RU: 'Вардзия (Грузия)', ENG: 'Vardzia (Georgia)', HY: 'Վարձիա (Վրաստան)' }, keywords: 'vardzia вардзия վարձիա' },
    { id: 'gori', group: 'georgia', labels: { RU: 'Гори (Грузия)', ENG: 'Gori (Georgia)', HY: 'Գորի (Վրաստան)' }, keywords: 'gori гори գորի' },
    { id: 'kobuleti', group: 'georgia', labels: { RU: 'Кобулети (Грузия)', ENG: 'Kobuleti (Georgia)', HY: 'Քոբուլեթի (Վրաստան)' }, keywords: 'kobuleti кобулети քոբուլեթի' },
    { id: 'zugdidi', group: 'georgia', labels: { RU: 'Зугдиди (Грузия)', ENG: 'Zugdidi (Georgia)', HY: 'Զուգդիդի (Վրաստան)' }, keywords: 'zugdidi зугдиди զուգդիդի' },
    { id: 'mestia', group: 'georgia', labels: { RU: 'Местия / Сванетия (Грузия)', ENG: 'Mestia / Svaneti (Georgia)', HY: 'Մեստիա / Սվանեթի' }, keywords: 'mestia svaneti местия сванетия մեստիա' },
    { id: 'sadakhlo', group: 'georgia', labels: { RU: 'Граница Садахло (КПП)', ENG: 'Sadakhlo Border (Georgia)', HY: 'Սադախլո սահման' }, keywords: 'sadakhlo bagratashen border садахло баграташен граница կպպ սադախլո' },
    { id: 'bavra', group: 'georgia', labels: { RU: 'Граница Бавра (КПП)', ENG: 'Bavra Border (Georgia)', HY: 'Բավրա սահման' }, keywords: 'bavra border бавра граница կպպ բավրա' },

    // Custom (1)
    { id: 'custom', group: 'other', labels: { RU: 'Другое направление (индивидуальный расчёт)', ENG: 'Other destination (custom quote)', HY: 'Այլ ուղղություն (անհատական հաշվարկ)' }, keywords: 'other custom другое направление индивидуальный այլ' }
  ];

  var ROUTES = {
    'yerevan_aghveran': { dist: '50 km', dur: '54 min', comfort: 20500, elegant: 25500, premium: 74500, suv: 28500, minivan: 30500, minibus: 48500, bus: 96500, coach_bus: 125500 },
    'yerevan_airport': { dist: '14 km', dur: '20 min', comfort: 7000, elegant: 9000, premium: 24500, suv: 10500, minivan: 12500, minibus: 17500, bus: 35000, coach_bus: 48000 },
    'yerevan_tsaghkadzor': { dist: '58 km', dur: '1 hour', comfort: 22500, elegant: 27000, premium: 79000, suv: 30500, minivan: 33500, minibus: 52500, bus: 105000, coach_bus: 135500 },
    'yerevan_sevan': { dist: '65 km', dur: '1 hour', comfort: 23000, elegant: 29000, premium: 83000, suv: 32500, minivan: 35000, minibus: 57000, bus: 114000, coach_bus: 144500 },
    'yerevan_dilijan': { dist: '98 km', dur: '1 h 35 min', comfort: 28000, elegant: 34000, premium: 100500, suv: 38500, minivan: 42000, minibus: 68500, bus: 135500, coach_bus: 173500 },
    'yerevan_gyumri': { dist: '122 km', dur: '2 hours', comfort: 30500, elegant: 37500, premium: 109500, suv: 42000, minivan: 47500, minibus: 74500, bus: 149000, coach_bus: 192500 },
    'yerevan_gyumri_airport': { dist: '128 km', dur: '2 h 10 min', comfort: 33500, elegant: 40500, premium: 115500, suv: 45500, minivan: 51000, minibus: 79000, bus: 157500, coach_bus: 201500 },
    'gyumri_gyumri_airport': { dist: '8 km', dur: '15 min', comfort: 5500, elegant: 7000, premium: 17500, suv: 8500, minivan: 10000, minibus: 14000, bus: 28000, coach_bus: 38500 },
    'yerevan_jermuk': { dist: '170 km', dur: '2 h 45 min', comfort: 39500, elegant: 47500, premium: 131500, suv: 52500, minivan: 59500, minibus: 96500, bus: 184000, coach_bus: 236500 },
    'yerevan_goris': { dist: '240 km', dur: '4 hours', comfort: 59500, elegant: 70000, premium: 184000, suv: 77000, minivan: 86000, minibus: 135500, bus: 254000, coach_bus: 332500 },
    'yerevan_garni': { dist: '38 km', dur: '45 min', comfort: 16000, elegant: 19500, premium: 57000, suv: 22000, minivan: 24500, minibus: 39500, bus: 79000, coach_bus: 105000 },
    'yerevan_khorvirap': { dist: '45 km', dur: '50 min', comfort: 17500, elegant: 21000, premium: 61500, suv: 23500, minivan: 26500, minibus: 44000, bus: 87500, coach_bus: 114000 },
    'yerevan_vanadzor': { dist: '115 km', dur: '1 h 55 min', comfort: 30000, elegant: 36000, premium: 105000, suv: 40500, minivan: 45500, minibus: 72000, bus: 144500, coach_bus: 184000 },
    'yerevan_stepanavan': { dist: '145 km', dur: '2 h 25 min', comfort: 35000, elegant: 42000, premium: 121000, suv: 47500, minivan: 52500, minibus: 84000, bus: 166500, coach_bus: 214500 },
    'yerevan_ijewan': { dist: '135 km', dur: '2 h 10 min', comfort: 33500, elegant: 40500, premium: 115500, suv: 45500, minivan: 51000, minibus: 80500, bus: 159500, coach_bus: 205500 },
    'yerevan_kapan': { dist: '305 km', dur: '5 h 10 min', comfort: 77000, elegant: 92000, premium: 232000, suv: 103500, minivan: 115500, minibus: 179500, bus: 332500, coach_bus: 424500 },
    'yerevan_areni': { dist: '115 km', dur: '1 h 50 min', comfort: 30000, elegant: 36000, premium: 103500, suv: 40500, minivan: 45500, minibus: 70000, bus: 140000, coach_bus: 179500 },
    'airport_sevan': { dist: '78 km', dur: '1 h 15 min', comfort: 26500, elegant: 32500, premium: 92000, suv: 37000, minivan: 40500, minibus: 63000, bus: 127000, coach_bus: 162000 },
    'airport_tsaghkadzor': { dist: '70 km', dur: '1 h 10 min', comfort: 25500, elegant: 30500, premium: 87500, suv: 35000, minivan: 38500, minibus: 59500, bus: 118000, coach_bus: 150500 },
    'airport_dilijan': { dist: '110 km', dur: '1 h 45 min', comfort: 31500, elegant: 38500, premium: 109500, suv: 43000, minivan: 47500, minibus: 75500, bus: 149000, coach_bus: 191000 },
    'airport_gyumri': { dist: '130 km', dur: '2 h 10 min', comfort: 34000, elegant: 41000, premium: 118000, suv: 46500, minivan: 51500, minibus: 82500, bus: 162000, coach_bus: 208500 },
    'airport_jermuk': { dist: '180 km', dur: '2 h 55 min', comfort: 43000, elegant: 51000, premium: 142000, suv: 57000, minivan: 65000, minibus: 103500, bus: 199500, coach_bus: 255500 },
    'airport_goris': { dist: '250 km', dur: '4 h 15 min', comfort: 63000, elegant: 74500, premium: 196000, suv: 82500, minivan: 92000, minibus: 145500, bus: 271500, coach_bus: 354500 },
    'yerevan_tbilisi': { dist: '280 km', dur: '5 hours', comfort: 74500, elegant: 92000, premium: 227500, suv: 100500, minivan: 114000, minibus: 170500, bus: 315000, coach_bus: 411500 },
    'airport_tbilisi': { dist: '295 km', dur: '5 h 15 min', comfort: 79000, elegant: 96500, premium: 240500, suv: 105000, minivan: 121000, minibus: 179500, bus: 332500, coach_bus: 429000 },
    'yerevan_tbilisi_airport': { dist: '295 km', dur: '5 h 15 min', comfort: 80500, elegant: 98000, premium: 245000, suv: 107000, minivan: 122500, minibus: 184000, bus: 339500, coach_bus: 436000 },
    'airport_tbilisi_airport': { dist: '310 km', dur: '5 h 30 min', comfort: 84000, elegant: 103500, premium: 255500, suv: 112000, minivan: 128000, minibus: 192500, bus: 354500, coach_bus: 455000 },
    'yerevan_batumi': { dist: '480 km', dur: '7 h 30 min', comfort: 135500, elegant: 162000, premium: 367500, suv: 170500, minivan: 192500, minibus: 271500, bus: 507500, coach_bus: 630000 },
    'airport_batumi': { dist: '495 km', dur: '7 h 45 min', comfort: 140000, elegant: 166500, premium: 380500, suv: 175000, minivan: 199500, minibus: 280000, bus: 525000, coach_bus: 647500 },
    'yerevan_kutaisi': { dist: '390 km', dur: '6 h 30 min', comfort: 109500, elegant: 131500, premium: 297500, suv: 140000, minivan: 157500, minibus: 227500, bus: 420000, coach_bus: 534000 },
    'airport_kutaisi': { dist: '405 km', dur: '6 h 45 min', comfort: 114000, elegant: 135500, premium: 310500, suv: 144500, minivan: 164500, minibus: 236500, bus: 437500, coach_bus: 551500 },
    'yerevan_gudauri': { dist: '350 km', dur: '6 hours', comfort: 100500, elegant: 122500, premium: 271500, suv: 127000, minivan: 144500, minibus: 210000, bus: 385000, coach_bus: 490000 },
    'yerevan_kazbegi': { dist: '380 km', dur: '6 h 30 min', comfort: 109500, elegant: 131500, premium: 297500, suv: 140000, minivan: 157500, minibus: 227500, bus: 420000, coach_bus: 534000 },
    'yerevan_borjomi': { dist: '340 km', dur: '5 h 45 min', comfort: 96500, elegant: 118000, premium: 262500, suv: 122500, minivan: 140000, minibus: 205500, bus: 376500, coach_bus: 481500 },
    'yerevan_kobuleti': { dist: '450 km', dur: '7 hours', comfort: 127000, elegant: 153000, premium: 345500, suv: 162000, minivan: 184000, minibus: 258000, bus: 481500, coach_bus: 604000 },
    'yerevan_sadakhlo': { dist: '190 km', dur: '3 hours', comfort: 48000, elegant: 59500, premium: 149000, suv: 65500, minivan: 74500, minibus: 114000, bus: 210000, coach_bus: 280000 },
    'yerevan_bavra': { dist: '175 km', dur: '2 h 45 min', comfort: 44000, elegant: 54500, premium: 135500, suv: 59500, minivan: 68500, minibus: 105000, bus: 192500, coach_bus: 258000 },
    'gyumri_tbilisi': { dist: '200 km', dur: '3 h 30 min', comfort: 52500, elegant: 65500, premium: 162000, suv: 72000, minivan: 80500, minibus: 122500, bus: 227500, coach_bus: 297500 },
    'gyumri_batumi': { dist: '370 km', dur: '6 hours', comfort: 105000, elegant: 127000, premium: 289000, suv: 135500, minivan: 153000, minibus: 219000, bus: 402500, coach_bus: 507500 },
    // Extended Armenia routes
    'yerevan_echmiadzin': { dist: '22 km', dur: '30 min', comfort: 10500, elegant: 13000, premium: 37000 },
    'yerevan_ashtarak': { dist: '25 km', dur: '35 min', comfort: 12500, elegant: 15500, premium: 42000 },
    'yerevan_amberd': { dist: '55 km', dur: '1 h 10 min', comfort: 23000, elegant: 28000, premium: 80500 },
    'yerevan_abovyan': { dist: '18 km', dur: '25 min', comfort: 9000, elegant: 11500, premium: 31500 },
    'yerevan_bjni': { dist: '45 km', dur: '50 min', comfort: 18500, elegant: 23000, premium: 66500 },
    'yerevan_hankavan': { dist: '82 km', dur: '1 h 25 min', comfort: 26500, elegant: 32500, premium: 94500 },
    'yerevan_aparan': { dist: '60 km', dur: '1 hour', comfort: 22000, elegant: 27000, premium: 77000 },
    'yerevan_sevanavank': { dist: '68 km', dur: '1 h 05 min', comfort: 24000, elegant: 30000, premium: 86000 },
    'yerevan_parz_lich': { dist: '110 km', dur: '1 h 50 min', comfort: 30500, elegant: 37500, premium: 107000 },
    'yerevan_lori_berd': { dist: '150 km', dur: '2 h 30 min', comfort: 37000, elegant: 44500, premium: 127000 },
    'yerevan_alaverdi': { dist: '175 km', dur: '3 hours', comfort: 42000, elegant: 51000, premium: 142000 },
    'yerevan_yeghegnadzor': { dist: '125 km', dur: '2 hours', comfort: 31500, elegant: 38500, premium: 109500 },
    'yerevan_sisian': { dist: '215 km', dur: '3 h 30 min', comfort: 52500, elegant: 63000, premium: 168000 },
    'yerevan_tatev': { dist: '255 km', dur: '4 h 15 min', comfort: 63000, elegant: 75500, premium: 197000 },
    'yerevan_meghri': { dist: '375 km', dur: '6 h 30 min', comfort: 98000, elegant: 118000, premium: 280000 },
    'airport_echmiadzin': { dist: '12 km', dur: '18 min', comfort: 7000, elegant: 9000, premium: 24500 },
    'airport_tatev': { dist: '265 km', dur: '4 h 30 min', comfort: 66500, elegant: 79000, premium: 205500 },
    // Extended Georgia routes
    'yerevan_mtskheta': { dist: '300 km', dur: '5 h 20 min', comfort: 80500, elegant: 98000, premium: 243500 },
    'yerevan_signagi': { dist: '350 km', dur: '6 hours', comfort: 98000, elegant: 119000, premium: 267000 },
    'yerevan_telavi': { dist: '360 km', dur: '6 h 10 min', comfort: 101500, elegant: 122500, premium: 275500 },
    'yerevan_bakuriani': { dist: '320 km', dur: '5 h 30 min', comfort: 92000, elegant: 112000, premium: 255500 },
    'yerevan_akhaltsikhe': { dist: '265 km', dur: '4 h 45 min', comfort: 72000, elegant: 87500, premium: 214500 },
    'yerevan_vardzia': { dist: '245 km', dur: '4 h 30 min', comfort: 68500, elegant: 83000, premium: 203000 },
    'yerevan_gori': { dist: '355 km', dur: '6 hours', comfort: 100000, elegant: 121000, premium: 271500 },
    'yerevan_zugdidi': { dist: '470 km', dur: '7 h 30 min', comfort: 131500, elegant: 157500, premium: 354500 },
    'yerevan_mestia': { dist: '560 km', dur: '9 hours', comfort: 162000, elegant: 192500, premium: 420000 },
    'yerevan_kutaisi_airport': { dist: '405 km', dur: '6 h 45 min', comfort: 114000, elegant: 136500, premium: 308000 },
    'yerevan_batumi_airport': { dist: '485 km', dur: '7 h 35 min', comfort: 138500, elegant: 164500, premium: 372000 }
  };

  var VEHICLES = [
    { key: 'comfort_sedan', routeField: 'comfort', cls: 'standard', fallbackName: 'Standard', pax: 3, bags: 3 },
    { key: 'elegant_sedan', routeField: 'elegant', cls: 'comfort', fallbackName: 'Comfort', pax: 4, bags: 3 },
    { key: 'premium_sedan', routeField: 'premium', cls: 'premium', fallbackName: 'Premium', pax: 3, bags: 3 },
    { key: 'suv', routeField: 'suv', cls: 'comfort', fallbackName: 'SUV 4x4', pax: 4, bags: 4 },
    { key: 'minivan', routeField: 'minivan', cls: 'comfort', fallbackName: 'Minivan (7 pax)', pax: 7, bags: 7 },
    { key: 'minibus', routeField: 'minibus', cls: 'standard', fallbackName: 'Minibus (20 pax)', pax: 20, bags: 12 },
    { key: 'bus', routeField: 'bus', cls: 'standard', fallbackName: 'Bus (36 pax)', pax: 36, bags: 36 },
    { key: 'coach_bus', routeField: 'coach_bus', cls: 'premium', fallbackName: 'Coach Bus (50 pax)', pax: 50, bags: 50 }
  ];

  var HOURLY_DURATIONS = [1, 2, 3, 4, 5, 6, 7, 8, 12];

  // Strictly 3 vehicle classes: Стандарт / Комфорт / Премиум
  var HOURLY_CLASSES = [
    {
      id: 'standard',
      pax: '1–3',
      bags: '3',
      i18nClass: 'fleet_tab_standard',
      i18nModels: 'hr_std_models',
      i18nCap: 'hr_std_cap',
      labels: { RU: 'Стандарт', ENG: 'Standard', HY: 'Ստանդարտ' },
      models: { RU: 'Toyota Camry, Nissan Sentra, BYD', ENG: 'Toyota Camry, Nissan Sentra, BYD', HY: 'Toyota Camry, Nissan Sentra, BYD' },
      yerevanPrices: { 1: 12000, 2: 18000, 3: 24000, 4: 30000, 5: 36000, 6: 42000, 7: 47000, 8: 52000, 12: 68000 },
      armeniaPrices: { 1: 15000, 2: 22500, 3: 30000, 4: 37500, 5: 45000, 6: 52500, 7: 59000, 8: 65000, 12: 85000 }
    },
    {
      id: 'comfort',
      pax: '4–7',
      bags: '4–6',
      i18nClass: 'fleet_tab_comfort',
      i18nModels: 'hr_cmf_models',
      i18nCap: 'hr_cmf_cap',
      labels: { RU: 'Комфорт', ENG: 'Comfort', HY: 'Կոմֆորտ' },
      models: { RU: 'Toyota Camry, Mercedes V-Class, Mitsubishi Pajero', ENG: 'Toyota Camry, Mercedes V-Class, Mitsubishi Pajero', HY: 'Toyota Camry, Mercedes V-Class, Mitsubishi Pajero' },
      yerevanPrices: { 1: 18000, 2: 28000, 3: 37000, 4: 46000, 5: 54000, 6: 62000, 7: 70000, 8: 78000, 12: 98000 },
      armeniaPrices: { 1: 22500, 2: 35000, 3: 46500, 4: 57500, 5: 67500, 6: 77500, 7: 87500, 8: 97500, 12: 122500 }
    },
    {
      id: 'premium',
      pax: '3–6',
      bags: '3–5',
      i18nClass: 'fleet_tab_premium',
      i18nModels: 'hr_prm_models',
      i18nCap: 'hr_prm_cap',
      labels: { RU: 'Премиум', ENG: 'Premium', HY: 'Պրեմիում' },
      models: { RU: 'Mercedes S-Class / G-Class, Lexus LX, Maybach', ENG: 'Mercedes S-Class / G-Class, Lexus LX, Maybach', HY: 'Mercedes S-Class / G-Class, Lexus LX, Maybach' },
      yerevanPrices: { 1: 30000, 2: 48000, 3: 64000, 4: 80000, 5: 95000, 6: 110000, 7: 124000, 8: 138000, 12: 175000 },
      armeniaPrices: { 1: 37500, 2: 60000, 3: 80000, 4: 100000, 5: 119000, 6: 137500, 7: 155000, 8: 172500, 12: 218000 }
    }
  ];

  // Apply Admin CMS hourly tariff overrides if configured
  try {
    if (typeof localStorage !== 'undefined') {
      var _cmsTr = JSON.parse(localStorage.getItem('amaras_cms_overrides_v1') || 'null');
      if (_cmsTr && _cmsTr.hourly) {
        HOURLY_CLASSES.forEach(function (cls) {
          var ov = _cmsTr.hourly[cls.id];
          if (!ov) return;
          if (ov.yerevan) Object.assign(cls.yerevanPrices, ov.yerevan);
          if (ov.armenia) Object.assign(cls.armeniaPrices, ov.armenia);
        });
      }
    }
  } catch (e) { }

  var LOCAL_TEXT = {
    RU: {
      customQuote: 'Индивидуальный расчёт',
      customDist: 'По запросу',
      customRoutePlaceholder: 'Другое направление',
      fromBtn: 'Откуда',
      toBtn: 'Куда',
      roundtripBadge: 'Туда и обратно (−10%)',
      onewayBadge: 'В одну сторону',
      childSeatBadge: 'Детское кресло (бесплатно)',
      meetGreetBadge: 'Встреча с табличкой (бесплатно)',
      zoneYerevan: 'Только по Еревану',
      zoneArmenia: 'По всей Армении',
      hourShort: 'ч',
      fullDay: 'Весь день (12 ч)',
      includedDriver: 'Водитель и топливо включены',
      bookHourly: 'Забронировать',
      addToCart: 'В корзину',
      addedToCart: 'Добавлено в корзину!',
      hourlySummaryPrefix: 'Почасовая аренда',
      transferSummaryPrefix: 'Трансфер',
      paxShort: 'пасс.',
      bagsShort: 'багаж',
      yes: 'Да',
      no: 'Нет',
      waGreetingTransfer: 'Здравствуйте! Хочу заказать трансфер в Amaras Tour:',
      waGreetingHourly: 'Здравствуйте! Хочу заказать почасовую аренду авто с водителем в Amaras Tour:',
      waRoute: 'Маршрут',
      waTripType: 'Тип поездки',
      waReturnDate: 'Обратная дата/время',
      waVehicle: 'Автомобиль',
      waClass: 'Класс авто',
      waZone: 'Зона',
      waDuration: 'Длительность',
      waChildSeat: 'Детское кресло',
      waMeetGreet: 'Встреча с табличкой',
      waDistDur: 'Дистанция / время',
      waPrice: 'Стоимость',
      waDateTime: 'Дата и время подачи',
      waAddress: 'Адрес подачи / рейс',
      waName: 'Имя',
      waPhone: 'Телефон',
      waNotes: 'Пожелания'
    },
    ENG: {
      customQuote: 'Custom quote',
      customDist: 'On request',
      customRoutePlaceholder: 'Custom destination',
      fromBtn: 'From',
      toBtn: 'To',
      roundtripBadge: 'Round-trip (−10%)',
      onewayBadge: 'One way',
      childSeatBadge: 'Child seat (Free)',
      meetGreetBadge: 'Meet & greet sign (Free)',
      zoneYerevan: 'Yerevan only',
      zoneArmenia: 'All Armenia',
      hourShort: 'h',
      fullDay: 'Full day (12 h)',
      includedDriver: 'Driver & fuel included',
      bookHourly: 'Book now',
      addToCart: 'To cart',
      addedToCart: 'Added to cart!',
      hourlySummaryPrefix: 'Hourly rental',
      transferSummaryPrefix: 'Transfer',
      paxShort: 'pax',
      bagsShort: 'bags',
      yes: 'Yes',
      no: 'No',
      waGreetingTransfer: 'Hello! I would like to book a transfer with Amaras Tour:',
      waGreetingHourly: 'Hello! I would like to book an hourly car rental with driver with Amaras Tour:',
      waRoute: 'Route',
      waTripType: 'Trip type',
      waReturnDate: 'Return date/time',
      waVehicle: 'Vehicle',
      waClass: 'Vehicle class',
      waZone: 'Zone',
      waDuration: 'Duration',
      waChildSeat: 'Child seat',
      waMeetGreet: 'Airport meet & greet',
      waDistDur: 'Distance / duration',
      waPrice: 'Price',
      waDateTime: 'Pickup date & time',
      waAddress: 'Pickup address / flight',
      waName: 'Name',
      waPhone: 'Phone',
      waNotes: 'Notes'
    },
    HY: {
      customQuote: 'Անհատական հաշվարկ',
      customDist: 'Հարցումով',
      customRoutePlaceholder: 'Այլ ուղղություն',
      fromBtn: 'Որտեղից',
      toBtn: 'Ուր',
      roundtripBadge: 'Երկկողմանի (−10%)',
      onewayBadge: 'Մեկ ուղղությամբ',
      childSeatBadge: 'Մանկական նստատեղ (Անվճար)',
      meetGreetBadge: 'Դիմավորում ցուցանակով (Անվճար)',
      zoneYerevan: 'Միայն Երևանում',
      zoneArmenia: 'Ամբողջ Հայաստանով',
      hourShort: 'ժ',
      fullDay: 'Ամբողջ օրը (12 ժ)',
      includedDriver: 'Վարորդը և վառելիքը ներառված են',
      bookHourly: 'Ամրագրել',
      addToCart: 'Զամբյուղ',
      addedToCart: 'Ավելացվեց զամբյուղում:',
      hourlySummaryPrefix: 'Ժամավարձույթ',
      transferSummaryPrefix: 'Տրանսֆեր',
      paxShort: 'ուղևոր',
      bagsShort: 'ուղեբեռ',
      yes: 'Այո',
      no: 'Ոչ',
      waGreetingTransfer: 'Բարև Ձեզ: Ցանկանում եմ պատվիրել տրանսֆեր Amaras Tour-ում:',
      waGreetingHourly: 'Բարև Ձեզ: Ցանկանում եմ պատվիրել մեքենայի ժամավարձույթ վարորդով Amaras Tour-ում:',
      waRoute: 'Երթուղի',
      waTripType: 'Տեսակ',
      waReturnDate: 'Վերադարձի ամսաթիվ',
      waVehicle: 'Մեքենա',
      waClass: 'Մեքենայի դաս',
      waZone: 'Գոտի',
      waDuration: 'Տևողություն',
      waChildSeat: 'Մանկական նստատեղ',
      waMeetGreet: 'Դիմավորում ցուցանակով',
      waDistDur: 'Հեռավորություն / տևողություն',
      waPrice: 'Արժեք',
      waDateTime: 'Մատուցման ամսաթիվ և ժամ',
      waAddress: 'Հասցե / չվերթի համար',
      waName: 'Անուն',
      waPhone: 'Հեռախոս',
      waNotes: 'Նշումներ'
    }
  };

  var state = {
    mode: 'transfer', // 'transfer' | 'hourly'
    tripType: 'oneway', // 'oneway' | 'roundtrip'
    childSeat: false,
    meetGreet: true,
    activeClass: 'all',
    popClass: 'standard',
    customRouteText: '',
    hourlyDate: '',
    hourlyTime: '10:00',
    hourlyPickupCity: 'yerevan',
    hourlyYerevanOnly: true,
    hourlyHours: 4,
    hourlyChildSeat: false,
    activeBooking: null
  };

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    return (l === 'ENG' || l === 'HY' || l === 'FR' || l === 'DE' || l === 'IT' || l === 'ES') ? l : 'RU';
  }

  function getTxt(lang) {
    var l = lang || getLang();
    if (LOCAL_TEXT[l]) return LOCAL_TEXT[l];
    return LOCAL_TEXT.ENG;
  }

  function formatAmdFallback(amount) {
    return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' AMD';
  }

  function formatMoney(amountAmd) {
    if (typeof global.formatCurrencyPrice === 'function') {
      return global.formatCurrencyPrice(amountAmd);
    }
    return formatAmdFallback(amountAmd);
  }

  function formatNumber(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function localizeDistLocal(dist, lang) {
    if (!dist) return '';
    if (typeof global.localizeDist === 'function') return global.localizeDist(dist, lang);
    if (lang === 'RU') return dist.replace(/km/g, 'км');
    if (lang === 'HY') return dist.replace(/km/g, 'կմ');
    return dist;
  }

  function localizeDurLocal(dur, lang) {
    if (!dur) return '';
    if (typeof global.localizeDur === 'function') return global.localizeDur(dur, lang);
    if (lang === 'RU') return dur.replace(/hours?/g, 'ч.').replace(/h\b/g, 'ч.').replace(/min/g, 'мин');
    if (lang === 'HY') return dur.replace(/hours?/g, 'ժամ').replace(/h\b/g, 'ժ.').replace(/min/g, 'րոպե');
    return dur;
  }

  function getLocationById(id) {
    for (var i = 0; i < LOCATIONS.length; i++) {
      if (LOCATIONS[i].id === id) return LOCATIONS[i];
    }
    return null;
  }

  function getLocationLabel(id, lang) {
    var l = lang || getLang();
    var loc = getLocationById(id);
    if (loc && loc.labels) return loc.labels[l] || loc.labels.ENG || loc.labels.RU;
    return id;
  }

  function populateTransferSelects() {
    if (typeof document === 'undefined') return;
    var lang = getLang();
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    var groupLabels = {
      armenia: dict.grp_armenia || (lang === 'RU' ? 'Армения' : (lang === 'HY' ? 'Հայաստան' : 'Armenia')),
      georgia: dict.grp_georgia || (lang === 'RU' ? 'Грузия' : (lang === 'HY' ? 'Վրաստան' : 'Georgia')),
      other: dict.grp_other || (lang === 'RU' ? 'Другие направления' : (lang === 'HY' ? 'Այլ ուղղություններ' : 'Other destinations'))
    };
    var configs = [
      { id: 'transferFrom', def: 'yerevan' },
      { id: 'transferTo', def: 'aghveran' }
    ];
    for (var c = 0; c < configs.length; c++) {
      var sel = document.getElementById(configs[c].id);
      if (!sel) continue;
      var curVal = sel.value || configs[c].def;
      var html = '';
      var groups = ['armenia', 'georgia', 'other'];
      for (var g = 0; g < groups.length; g++) {
        var gKey = groups[g];
        html += '<optgroup label="' + escapeHtml(groupLabels[gKey]) + '">';
        for (var i = 0; i < LOCATIONS.length; i++) {
          var loc = LOCATIONS[i];
          if (loc.group !== gKey) continue;
          html += '<option value="' + escapeHtml(loc.id) + '">' + escapeHtml(getLocationLabel(loc.id, lang)) + '</option>';
        }
        html += '</optgroup>';
      }
      sel.innerHTML = html;
      if (getLocationById(curVal)) {
        sel.value = curVal;
      } else {
        sel.value = configs[c].def;
      }
    }

    // Also localize hourly pickup city dropdown
    var hrCitySel = document.getElementById('hourlyPickupCity');
    if (hrCitySel) {
      var hrVal = hrCitySel.value || state.hourlyPickupCity || 'yerevan';
      var hrIds = ['yerevan', 'airport', 'tsaghkadzor', 'sevan', 'dilijan', 'gyumri', 'aghveran', 'jermuk'];
      hrCitySel.innerHTML = hrIds.map(function (id) {
        return '<option value="' + id + '">' + escapeHtml(getLocationLabel(id, lang)) + '</option>';
      }).join('');
      hrCitySel.value = hrVal;
    }
  }

  function computeHourlyEndLabel(dateIso, timeStr, hours, lang) {
    var parts = String(timeStr || '10:00').split(':');
    var startH = parseInt(parts[0], 10);
    var startM = parseInt(parts[1], 10);
    if (isNaN(startH)) startH = 10;
    if (isNaN(startM)) startM = 0;
    var totalMins = startH * 60 + startM + (Number(hours) || 4) * 60;
    var extraDays = Math.floor(totalMins / (24 * 60));
    var endMins = totalMins % (24 * 60);
    var endH = String(Math.floor(endMins / 60)).padStart(2, '0');
    var endM = String(endMins % 60).padStart(2, '0');
    var label = endH + ':' + endM;
    if (extraDays > 0) {
      var dayWord = lang === 'RU' ? '+1 день' : (lang === 'HY' ? '+1 օր' : '+1 day');
      label += ' (' + dayWord + ')';
    }
    return label;
  }

  function getRouteData(from, to) {
    if (from === 'custom' || to === 'custom') {
      return {
        isCustom: true,
        dist: '—',
        dur: '—',
        comfort: 0,
        elegant: 0,
        premium: 0,
        suv: 0,
        minivan: 0,
        minibus: 0,
        bus: 0,
        coach_bus: 0
      };
    }
    if (from === to) {
      return {
        isCustom: false,
        dist: '10 km',
        dur: '20 min',
        comfort: 6000,
        elegant: 8000,
        premium: 22000,
        suv: 10000,
        minivan: 12000,
        minibus: 18000,
        bus: 35000,
        coach_bus: 48000
      };
    }
    var k1 = from + '_' + to;
    var k2 = to + '_' + from;
    if (ROUTES[k1]) return Object.assign({ isCustom: false }, ROUTES[k1]);
    if (ROUTES[k2]) return Object.assign({ isCustom: false }, ROUTES[k2]);

    // Dynamic fallback for unmapped pairs
    var fromLoc = getLocationById(from);
    var toLoc = getLocationById(to);
    var crossBorder = (fromLoc && toLoc && fromLoc.group !== toLoc.group);
    if (crossBorder) {
      return {
        isCustom: false,
        dist: '310 km',
        dur: '5 h 30 min',
        comfort: 95000,
        elegant: 115000,
        premium: 285000,
        suv: 125000,
        minivan: 145000,
        minibus: 215000,
        bus: 395000,
        coach_bus: 510000
      };
    }
    return {
      isCustom: false,
      dist: '85 km',
      dur: '1 h 25 min',
      comfort: 29000,
      elegant: 36000,
      premium: 102000,
      suv: 41000,
      minivan: 45000,
      minibus: 72000,
      bus: 142000,
      coach_bus: 185000
    };
  }

  function computeTransferPrice(baseAmd, tripType) {
    var base = Number(baseAmd) || 0;
    if (base <= 0) return 0;
    if (tripType === 'roundtrip') {
      return Math.round((base * 1.9) / 100) * 100;
    }
    return base;
  }

  function getHourlyClassById(classId) {
    for (var i = 0; i < HOURLY_CLASSES.length; i++) {
      if (HOURLY_CLASSES[i].id === classId) return HOURLY_CLASSES[i];
    }
    return HOURLY_CLASSES[0];
  }

  function computeHourlyPrice(classKey, hours, yerevanOnly) {
    var cls = getHourlyClassById(classKey);
    var h = Number(hours) || 4;
    var table = yerevanOnly ? cls.yerevanPrices : cls.armeniaPrices;
    if (table[h]) return table[h];
    // Fallback proportional calculation
    var perHour = table[1] || 12000;
    return Math.round((perHour * h * 0.8) / 100) * 100;
  }

  function searchLocations(query) {
    var q = (query || '').trim().toLowerCase();
    if (!q) return [];
    var out = [];
    for (var i = 0; i < LOCATIONS.length; i++) {
      var loc = LOCATIONS[i];
      var hay = (loc.labels.RU + ' ' + loc.labels.ENG + ' ' + loc.labels.HY + ' ' + loc.keywords).toLowerCase();
      if (hay.indexOf(q) !== -1) {
        out.push(loc);
      }
      if (out.length >= 8) break;
    }
    return out;
  }

  function getDefaultTomorrowIso() {
    var d = new Date();
    d.setDate(d.getDate() + 1);
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  function syncSelectLabels() {
    if (typeof document === 'undefined') return;
    populateTransferSelects();
    var lang = getLang();
    // Update popular route box titles using LOCATIONS
    document.querySelectorAll('.amaras-pop-route-box[data-route-from][data-route-to]').forEach(function (box) {
      var f = box.getAttribute('data-route-from');
      var t = box.getAttribute('data-route-to');
      var nameEl = box.querySelector('.amaras-pop-route-name');
      if (nameEl && f && t) {
        nameEl.textContent = getLocationLabel(f, lang) + ' \u2192 ' + getLocationLabel(t, lang);
      }
    });
  }

  function updateCustomRouteVisibility() {
    if (typeof document === 'undefined') return;
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    var wrap = document.getElementById('transferCustomRouteWrap');
    if (!fromSel || !toSel || !wrap) return;
    var isCustom = (fromSel.value === 'custom' || toSel.value === 'custom');
    wrap.style.display = isCustom ? 'block' : 'none';
  }

  function setTripType(type) {
    state.tripType = (type === 'roundtrip') ? 'roundtrip' : 'oneway';
    if (typeof document !== 'undefined') {
      document.querySelectorAll('#transferTripType [data-trip]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-trip') === state.tripType);
      });
    }
    runTransferCalc();
  }

  function runTransferCalc() {
    if (typeof document === 'undefined') return;
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    if (!fromSel || !toSel) return;

    updateCustomRouteVisibility();

    var from = fromSel.value;
    var to = toSel.value;
    var data = getRouteData(from, to);
    var grid = document.getElementById('transferCardsGrid');
    if (!grid) return;

    var lang = getLang();
    var txt = getTxt(lang);
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};

    for (var i = 0; i < VEHICLES.length; i++) {
      var veh = VEHICLES[i];
      var card = grid.querySelector('[data-vehicle-key="' + veh.key + '"]');
      if (!card) continue;

      var distEl = card.querySelector('.val-dist');
      var durEl = card.querySelector('.val-dur');
      var priceEl = card.querySelector('.val-price');
      var btn = card.querySelector('.amaras-transfer-select-btn');
      var titleEl = card.querySelector('.amaras-transfer-veh-title');
      var rtBadge = card.querySelector('.amaras-tr-rt-note');

      var displayName = dict['veh_' + veh.key] || veh.fallbackName;
      if (titleEl && dict['veh_' + veh.key]) {
        titleEl.textContent = dict['veh_' + veh.key];
      }

      if (data.isCustom) {
        if (distEl) distEl.textContent = txt.customDist;
        if (durEl) durEl.textContent = txt.customDist;
        if (priceEl) {
          priceEl.removeAttribute('data-base-price');
          priceEl.textContent = txt.customQuote;
        }
        if (rtBadge) rtBadge.style.display = 'none';
        if (btn) {
          btn.textContent = dict.btn_select || 'Select';
          btn.setAttribute('onclick', "openTransferBookingModal('" + veh.key + "', '" + veh.fallbackName.replace(/'/g, "\\'") + "', 0)");
        }
      } else {
        var oneWay = data[veh.routeField] || 0;
        var finalAmd = computeTransferPrice(oneWay, state.tripType);
        if (distEl) distEl.textContent = localizeDistLocal(data.dist, lang);
        if (durEl) durEl.textContent = localizeDurLocal(data.dur, lang);
        if (priceEl) {
          priceEl.setAttribute('data-base-price', String(finalAmd));
          priceEl.textContent = formatMoney(finalAmd);
        }
        if (rtBadge) {
          rtBadge.style.display = (state.tripType === 'roundtrip') ? 'inline-block' : 'none';
          rtBadge.textContent = txt.roundtripBadge;
        }
        if (btn) {
          btn.textContent = dict.btn_select || 'Select';
          btn.setAttribute('onclick', "openTransferBookingModal('" + veh.key + "', '" + displayName.replace(/'/g, "\\'") + "', " + finalAmd + ")");
        }
      }
    }

    if (typeof global.updatePageCurrencyDisplay === 'function') {
      global.updatePageCurrencyDisplay();
    }
  }

  function filterTransferClass(cls, btnEl) {
    state.activeClass = cls || 'all';
    if (typeof document === 'undefined') return;
    document.querySelectorAll('#transferClassPills .amaras-transfer-class-pill').forEach(function (p) {
      p.classList.toggle('is-active', cls ? p.getAttribute('data-tclass') === cls : p === btnEl);
    });
    var cards = document.querySelectorAll('#transferCardsGrid .amaras-transfer-card');
    var visible = 0;
    cards.forEach(function (card) {
      var c = card.getAttribute('data-transfer-class') || 'standard';
      var match = !cls || cls === 'all' || c === cls;
      card.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    var numEl = document.getElementById('transferCountNum');
    if (numEl) numEl.textContent = String(visible);
  }

  function swapTransferPoints() {
    if (typeof document === 'undefined') return;
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    if (!fromSel || !toSel) return;
    var tmp = fromSel.value;
    fromSel.value = toSel.value;
    toSel.value = tmp;
    runTransferCalc();
  }

  function handleCalculateSubmit(e) {
    if (e) e.preventDefault();
    runTransferCalc();
    var res = document.getElementById('resultsBlock');
    if (res) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function switchTransportMode(mode, updateHash) {
    state.mode = (mode === 'hourly') ? 'hourly' : 'transfer';
    if (typeof document === 'undefined') return;

    var transferPane = document.getElementById('transferModePane');
    var hourlyPane = document.getElementById('hourlyModePane');
    if (transferPane) transferPane.style.display = (state.mode === 'transfer') ? '' : 'none';
    if (hourlyPane) hourlyPane.style.display = (state.mode === 'hourly') ? '' : 'none';

    document.querySelectorAll('#transportModeSwitch [data-mode]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mode') === state.mode);
    });

    document.querySelectorAll('.amaras-dropdown-item[data-i18n="nav_transfers"], .amaras-mobile-sublink[data-i18n="nav_transfers"]').forEach(function (el) {
      el.classList.toggle('is-active', state.mode !== 'hourly');
    });
    document.querySelectorAll('.amaras-dropdown-item[data-i18n="nav_hourly"], .amaras-mobile-sublink[data-i18n="nav_hourly"]').forEach(function (el) {
      el.classList.toggle('is-active', state.mode === 'hourly');
    });

    if (updateHash !== false && typeof history !== 'undefined' && history.replaceState) {
      try {
        var nextHash = (state.mode === 'hourly') ? '#hourly' : '';
        if (nextHash) {
          history.replaceState(null, '', '#hourly');
        } else if (global.location && global.location.hash === '#hourly') {
          history.replaceState(null, '', global.location.pathname + global.location.search);
        }
      } catch (err) { }
    }

    if (state.mode === 'hourly') {
      renderHourlyUI();
    } else {
      runTransferCalc();
    }

    // Update 3rd inclusion badge dynamically (Photo stops vs Unlimited mileage)
    var inc3Text = document.getElementById('trIncModeText');
    if (inc3Text) {
      var iKey = (state.mode === 'hourly') ? 'tr_inc_mileage' : 'tr_inc_photo';
      inc3Text.setAttribute('data-i18n', iKey);
      var langNow = getLang();
      var dictNow = (global.AMARAS_I18N && global.AMARAS_I18N[langNow]) ? global.AMARAS_I18N[langNow] : {};
      if (dictNow[iKey]) inc3Text.textContent = dictNow[iKey];
    }
  }

  function filterTransferTab(mode, tabEl) {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('.amaras-cat-tab-link').forEach(function (t) { t.classList.remove('is-active'); });
    if (tabEl) tabEl.classList.add('is-active');
    if (mode === 'hourly') {
      switchTransportMode('hourly');
      var secH = document.getElementById('transferSection');
      if (secH) secH.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (mode === 'all') {
      switchTransportMode('transfer');
      var sec = document.getElementById('transferSection');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function quickSelectRoute(from, to, tabEl) {
    if (typeof document === 'undefined') return;
    switchTransportMode('transfer');
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    if (fromSel && toSel) {
      fromSel.value = from;
      toSel.value = to;
      runTransferCalc();
    }
    document.querySelectorAll('.amaras-cat-tab-link').forEach(function (t) { t.classList.remove('is-active'); });
    if (tabEl) tabEl.classList.add('is-active');
    var res = document.getElementById('resultsBlock');
    if (res) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function applyPopularRoute(from, to) {
    if (typeof document === 'undefined') return;
    switchTransportMode('transfer');
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    if (fromSel && toSel) {
      fromSel.value = from;
      toSel.value = to;
      runTransferCalc();
    }
    var res = document.getElementById('resultsBlock');
    if (res) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderSearchSuggestions(query) {
    if (typeof document === 'undefined') return;
    var box = document.getElementById('transferSearchResults');
    if (!box) return;
    var matches = searchLocations(query);
    if (!matches.length) {
      box.innerHTML = '';
      box.style.display = 'none';
      return;
    }
    var lang = getLang();
    var txt = getTxt(lang);
    box.style.display = 'flex';
    box.innerHTML = matches.map(function (loc) {
      var label = loc.labels[lang] || loc.labels.RU;
      return (
        '<div class="amaras-tr-search-chip">' +
          '<span class="amaras-tr-search-chip-name">' + escapeHtml(label) + '</span>' +
          '<button type="button" class="amaras-tr-search-chip-btn" data-set-from="' + loc.id + '">' + escapeHtml(txt.fromBtn) + '</button>' +
          '<button type="button" class="amaras-tr-search-chip-btn is-to" data-set-to="' + loc.id + '">' + escapeHtml(txt.toBtn) + '</button>' +
        '</div>'
      );
    }).join('');
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHourlyUI() {
    if (typeof document === 'undefined') return;
    var lang = getLang();
    var txt = getTxt(lang);

    // Sync zone hint
    var zoneHint = document.getElementById('hourlyZoneHint');
    if (zoneHint) {
      zoneHint.textContent = state.hourlyYerevanOnly ? txt.zoneYerevan : txt.zoneArmenia;
    }

    // Sync calculated end time readout
    var endDisplay = document.getElementById('hourlyEndTimeDisplay');
    if (endDisplay) {
      var tVal = (document.getElementById('hourlyTime') && document.getElementById('hourlyTime').value) || state.hourlyTime || '10:00';
      var dVal = (document.getElementById('hourlyDate') && document.getElementById('hourlyDate').value) || state.hourlyDate || '';
      endDisplay.textContent = computeHourlyEndLabel(dVal, tVal, state.hourlyHours, lang);
    }

    // Sync duration pills active state
    document.querySelectorAll('#hourlyDurationPills [data-hours]').forEach(function (btn) {
      var h = parseInt(btn.getAttribute('data-hours'), 10);
      btn.classList.toggle('is-active', h === state.hourlyHours);
    });

    // Update 3 class cards
    var cardsGrid = document.getElementById('hourlyClassCards');
    if (cardsGrid) {
      cardsGrid.innerHTML = HOURLY_CLASSES.map(function (cls) {
        var priceAmd = computeHourlyPrice(cls.id, state.hourlyHours, state.hourlyYerevanOnly);
        var clsTitle = cls.labels[lang] || cls.labels.RU;
        var models = cls.models[lang] || cls.models.RU;
        var durLabel = state.hourlyHours === 12 ? txt.fullDay : (state.hourlyHours + ' ' + txt.hourShort);
        var zoneLabel = state.hourlyYerevanOnly ? txt.zoneYerevan : txt.zoneArmenia;
        return (
          '<div class="amaras-hr-class-card is-' + cls.id + '" data-hourly-class="' + cls.id + '">' +
            '<div class="amaras-hr-card-top">' +
              '<span class="amaras-tr-class-tag is-' + cls.id + '">' + escapeHtml(clsTitle) + '</span>' +
              '<span class="amaras-hr-dur-pill">' + escapeHtml(durLabel) + '</span>' +
            '</div>' +
            '<h3 class="amaras-hr-card-title">' + escapeHtml(clsTitle) + '</h3>' +
            '<p class="amaras-hr-card-models">' + escapeHtml(models) + '</p>' +
            '<div class="amaras-hr-card-specs">' +
              '<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ' + escapeHtml(cls.pax) + ' ' + escapeHtml(txt.paxShort) + '</span>' +
              '<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="7" width="18" height="14" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg> ' + escapeHtml(cls.bags) + ' ' + escapeHtml(txt.bagsShort) + '</span>' +
            '</div>' +
            '<div class="amaras-hr-card-meta">' + escapeHtml(zoneLabel) + ' • ' + escapeHtml(txt.includedDriver) + '</div>' +
            '<div class="amaras-hr-card-price" data-base-price="' + priceAmd + '">' + escapeHtml(formatMoney(priceAmd)) + '</div>' +
            '<div class="amaras-hr-card-actions">' +
              '<button type="button" class="amaras-hr-btn-book" onclick="openHourlyBookingModal(\'' + cls.id + '\')">' + escapeHtml(txt.bookHourly) + '</button>' +
              '<button type="button" class="amaras-hr-btn-cart" onclick="addHourlyQuickToCart(\'' + cls.id + '\')">' + escapeHtml(txt.addToCart) + '</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    // Update tariff table
    var tableWrap = document.getElementById('hourlyPriceTable');
    if (tableWrap) {
      var headCells = HOURLY_DURATIONS.map(function (h) {
        var activeCls = (h === state.hourlyHours) ? ' is-col-active' : '';
        var lbl = (h === 12) ? ('12 ' + txt.hourShort) : (h + ' ' + txt.hourShort);
        return '<th class="' + activeCls.trim() + '">' + escapeHtml(lbl) + '</th>';
      }).join('');

      var rowsHtml = HOURLY_CLASSES.map(function (cls) {
        var clsTitle = cls.labels[lang] || cls.labels.RU;
        var cells = HOURLY_DURATIONS.map(function (h) {
          var p = computeHourlyPrice(cls.id, h, state.hourlyYerevanOnly);
          var activeCls = (h === state.hourlyHours) ? ' is-cell-active' : '';
          return (
            '<td class="' + activeCls.trim() + '">' +
              '<button type="button" class="amaras-hr-table-cell-btn" data-hr-pick-class="' + cls.id + '" data-hr-pick-hours="' + h + '">' +
                '<span data-base-price="' + p + '">' + escapeHtml(formatMoney(p)) + '</span>' +
              '</button>' +
            '</td>'
          );
        }).join('');
        return '<tr><th scope="row" class="amaras-hr-sticky-col"><span class="amaras-tr-class-tag is-' + cls.id + '">' + escapeHtml(clsTitle) + '</span></th>' + cells + '</tr>';
      }).join('');

      tableWrap.innerHTML =
        '<table class="amaras-hr-tariff-table">' +
          '<thead><tr><th class="amaras-hr-sticky-col" data-i18n="hr_col_class">' + escapeHtml((global.AMARAS_I18N && global.AMARAS_I18N[lang] && global.AMARAS_I18N[lang].hr_col_class) || 'Класс') + '</th>' + headCells + '</tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>';
    }

    if (typeof global.updatePageCurrencyDisplay === 'function') {
      global.updatePageCurrencyDisplay();
    }
  }

  function populateModalBadges(options) {
    var optWrap = document.getElementById('modalOptionBadges');
    if (!optWrap) return;
    var badges = options || [];
    if (!badges.length) {
      optWrap.innerHTML = '';
      optWrap.style.display = 'none';
      return;
    }
    optWrap.style.display = 'flex';
    optWrap.innerHTML = badges.map(function (b) {
      return '<span class="amaras-modal-badge is-opt">' + escapeHtml(b) + '</span>';
    }).join('');
  }

  function openTransferBookingModal(key, name, price) {
    var lang = getLang();
    var txt = getTxt(lang);
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    var fromSel = document.getElementById('transferFrom');
    var toSel = document.getElementById('transferTo');
    var fromKey = fromSel ? fromSel.value : 'yerevan';
    var toKey = toSel ? toSel.value : 'aghveran';

    var customTxt = (document.getElementById('transferCustomRouteText') && document.getElementById('transferCustomRouteText').value.trim()) || '';
    var fromName = (fromKey === 'custom' && customTxt) ? customTxt : getLocationLabel(fromKey, lang);
    var toName = (toKey === 'custom' && customTxt) ? customTxt : getLocationLabel(toKey, lang);
    var vehName = dict['veh_' + key] || name;

    var routeData = getRouteData(fromKey, toKey);
    var isCustom = Boolean(routeData.isCustom);
    var finalAmd = isCustom ? 0 : (Number(price) || computeTransferPrice(routeData[(VEHICLES.find(function (v) { return v.key === key; }) || {}).routeField || 'comfort'], state.tripType));

    var booking = {
      mode: 'transfer',
      key: key,
      name: vehName,
      from: fromName,
      to: toName,
      dist: isCustom ? txt.customDist : localizeDistLocal(routeData.dist, lang),
      dur: isCustom ? txt.customDist : localizeDurLocal(routeData.dur, lang),
      price: finalAmd,
      isCustom: isCustom,
      tripType: state.tripType,
      childSeat: state.childSeat,
      meetGreet: state.meetGreet
    };
    state.activeBooking = booking;
    global.activeBookingTransfer = booking;

    var modal = document.getElementById('transferBookingModal');
    var titleEl = modal ? modal.querySelector('.amaras-modal-title') : null;
    var sumEl = document.getElementById('modalTransferSummary');
    var bDist = document.getElementById('modalBadgeDist');
    var bDur = document.getElementById('modalBadgeDur');
    var bPrice = document.getElementById('modalBadgePrice');
    var retGroup = document.getElementById('transferReturnDateTimeGroup');
    var retInput = document.getElementById('transferReturnDateTime');

    if (titleEl) titleEl.textContent = dict.modal_booking_title || 'Бронирование трансфера';
    if (sumEl) sumEl.textContent = fromName + ' \u2192 ' + toName + ' • ' + vehName;
    if (bDist) bDist.textContent = booking.dist;
    if (bDur) bDur.textContent = booking.dur;
    if (bPrice) {
      if (isCustom) {
        bPrice.textContent = txt.customQuote;
      } else {
        bPrice.textContent = formatMoney(finalAmd);
      }
    }

    var optBadges = [booking.tripType === 'roundtrip' ? txt.roundtripBadge : txt.onewayBadge];
    if (booking.childSeat) optBadges.push(txt.childSeatBadge);
    if (booking.meetGreet) optBadges.push(txt.meetGreetBadge);
    populateModalBadges(optBadges);

    if (retGroup && retInput) {
      var showRet = (booking.tripType === 'roundtrip');
      retGroup.style.display = showRet ? 'block' : 'none';
      retInput.required = showRet;
    }

    if (modal) {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function openHourlyBookingModal(classKey) {
    var lang = getLang();
    var txt = getTxt(lang);
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    var cls = getHourlyClassById(classKey);
    var clsTitle = cls.labels[lang] || cls.labels.RU;
    var durLabel = state.hourlyHours === 12 ? txt.fullDay : (state.hourlyHours + ' ' + txt.hourShort);
    var zoneLabel = state.hourlyYerevanOnly ? txt.zoneYerevan : txt.zoneArmenia;
    var priceAmd = computeHourlyPrice(cls.id, state.hourlyHours, state.hourlyYerevanOnly);

    var dateVal = (document.getElementById('hourlyDate') && document.getElementById('hourlyDate').value) || state.hourlyDate || getDefaultTomorrowIso();
    var timeVal = (document.getElementById('hourlyTime') && document.getElementById('hourlyTime').value) || state.hourlyTime || '10:00';
    var pickupId = (document.getElementById('hourlyPickupCity') && document.getElementById('hourlyPickupCity').value) || state.hourlyPickupCity || 'yerevan';
    var pickupLabel = getLocationLabel(pickupId, lang);
    var endLabel = computeHourlyEndLabel(dateVal, timeVal, state.hourlyHours, lang);

    var booking = {
      mode: 'hourly',
      classKey: cls.id,
      classTitle: clsTitle,
      models: cls.models[lang] || cls.models.RU,
      hours: state.hourlyHours,
      durLabel: durLabel,
      yerevanOnly: state.hourlyYerevanOnly,
      zoneLabel: zoneLabel,
      pickupCity: pickupLabel,
      endLabel: endLabel,
      childSeat: state.hourlyChildSeat,
      date: dateVal,
      time: timeVal,
      price: priceAmd
    };
    state.activeBooking = booking;
    global.activeBookingTransfer = booking;

    var modal = document.getElementById('transferBookingModal');
    var titleEl = modal ? modal.querySelector('.amaras-modal-title') : null;
    var sumEl = document.getElementById('modalTransferSummary');
    var bDist = document.getElementById('modalBadgeDist');
    var bDur = document.getElementById('modalBadgeDur');
    var bPrice = document.getElementById('modalBadgePrice');
    var retGroup = document.getElementById('transferReturnDateTimeGroup');
    var retInput = document.getElementById('transferReturnDateTime');
    var dtInput = document.getElementById('transferDateTime');

    if (titleEl) titleEl.textContent = dict.hr_modal_title || 'Почасовая аренда авто с водителем';
    if (sumEl) sumEl.textContent = txt.hourlySummaryPrefix + ': ' + clsTitle + ' • ' + durLabel;
    if (bDist) bDist.textContent = zoneLabel;
    if (bDur) bDur.textContent = durLabel;
    if (bPrice) bPrice.textContent = formatMoney(priceAmd);
    if (dtInput && dateVal) {
      dtInput.value = dateVal + 'T' + (timeVal || '10:00');
    }

    var optBadges = [txt.includedDriver];
    if (booking.childSeat) optBadges.push(txt.childSeatBadge);
    populateModalBadges(optBadges);

    if (retGroup && retInput) {
      retGroup.style.display = 'none';
      retInput.required = false;
    }

    if (modal) {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeTransferBookingModal() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('transferBookingModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  function submitTransferBooking(e) {
    if (e) e.preventDefault();
    var b = state.activeBooking || global.activeBookingTransfer;
    if (!b) return;

    var lang = getLang();
    var txt = getTxt(lang);
    var dt = (document.getElementById('transferDateTime') && document.getElementById('transferDateTime').value) || '';
    var retDt = (document.getElementById('transferReturnDateTime') && document.getElementById('transferReturnDateTime').value) || '';
    var addr = (document.getElementById('transferAddress') && document.getElementById('transferAddress').value) || '';
    var name = (document.getElementById('transferClientName') && document.getElementById('transferClientName').value) || '';
    var phone = (document.getElementById('transferClientPhone') && document.getElementById('transferClientPhone').value) || '';
    var notes = (document.getElementById('transferNotes') && document.getElementById('transferNotes').value) || '';

    var lines;
    if (b.mode === 'hourly') {
      lines = [
        txt.waGreetingHourly,
        txt.waClass + ': ' + b.classTitle + ' (' + b.models + ')',
        txt.waZone + ': ' + (b.pickupCity ? (b.pickupCity + ' • ') : '') + b.zoneLabel,
        txt.waDuration + ': ' + b.durLabel + (b.endLabel ? (' (→ ' + b.endLabel + ')') : ''),
        txt.waChildSeat + ': ' + (b.childSeat ? txt.yes : txt.no),
        txt.waPrice + ': ' + formatNumber(b.price) + ' AMD',
        txt.waDateTime + ': ' + (dt || (b.date + ' ' + b.time)),
        txt.waAddress + ': ' + addr,
        txt.waName + ': ' + name,
        txt.waPhone + ': ' + phone
      ];
    } else {
      lines = [
        txt.waGreetingTransfer,
        txt.waRoute + ': ' + b.from + ' \u2192 ' + b.to,
        txt.waTripType + ': ' + (b.tripType === 'roundtrip' ? txt.roundtripBadge : txt.onewayBadge),
        txt.waVehicle + ': ' + b.name,
        txt.waDistDur + ': ' + b.dist + ' (' + b.dur + ')',
        txt.waChildSeat + ': ' + (b.childSeat ? txt.yes : txt.no),
        txt.waMeetGreet + ': ' + (b.meetGreet ? txt.yes : txt.no),
        txt.waPrice + ': ' + (b.isCustom ? txt.customQuote : (formatNumber(b.price) + ' AMD')),
        txt.waDateTime + ': ' + dt
      ];
      if (b.tripType === 'roundtrip' && retDt) {
        lines.push(txt.waReturnDate + ': ' + retDt);
      }
      lines.push(txt.waAddress + ': ' + addr);
      lines.push(txt.waName + ': ' + name);
      lines.push(txt.waPhone + ': ' + phone);
    }
    if (notes) lines.push(txt.waNotes + ': ' + notes);

    if (!b.isCustom && Number(b.price) > 0) {
      var cartTitle = b.mode === 'hourly'
        ? (b.classTitle + ' (' + b.durLabel + ')')
        : (b.from + ' → ' + b.to + ' (' + b.name + ')');
      var metaParts = [];
      if (b.mode === 'transfer' && b.tripType === 'roundtrip') metaParts.push('Туда-обратно');
      if (b.childSeat) metaParts.push('Детское кресло');
      if (b.meetGreet) metaParts.push('Встреча с табличкой');
      if (addr) metaParts.push(addr);
      pushItemToUnifiedCart({
        id: (b.mode === 'hourly' ? 'hourly_' : 'transfer_') + Date.now(),
        title: cartTitle,
        price: Math.round(b.price),
        image: 'assets/fleet/mercedes_benz_s_class_w223.jpg',
        date: dt || ((b.date || '') + (b.time ? (' ' + b.time) : '')).trim(),
        metaNote: metaParts.join(' • '),
        quantity: 1
      });
      closeTransferBookingModal();
      global.location.href = 'cart.html';
      return;
    }

    var waUrl = 'https://wa.me/37499250525?text=' + encodeURIComponent(lines.join('\n'));
    global.open(waUrl, '_blank');
    closeTransferBookingModal();
  }

  function pushItemToUnifiedCart(cartItem) {
    if (typeof global.addToCart === 'function') {
      global.addToCart(cartItem);
    } else if (typeof localStorage !== 'undefined') {
      var list = [];
      try { list = JSON.parse(localStorage.getItem('amaras_cart_items') || '[]'); } catch (e) { list = []; }
      list.push(cartItem);
      localStorage.setItem('amaras_cart_items', JSON.stringify(list));
      if (typeof global.updateCartBadges === 'function') global.updateCartBadges();
    }
    var txt = getTxt();
    if (global.AmarasToast && typeof global.AmarasToast.show === 'function') {
      global.AmarasToast.show(txt.addedToCart, 'success');
    } else if (typeof global.alert === 'function') {
      global.alert(txt.addedToCart);
    }
  }

  function addTransferToCart() {
    var b = state.activeBooking || global.activeBookingTransfer;
    if (!b) return;
    var lang = getLang();
    var txt = getTxt(lang);
    var dt = (document.getElementById('transferDateTime') && document.getElementById('transferDateTime').value) || '';
    var retDt = (document.getElementById('transferReturnDateTime') && document.getElementById('transferReturnDateTime').value) || '';

    if (b.mode === 'hourly') {
      var hrNotes = [b.zoneLabel, b.durLabel];
      if (b.childSeat) hrNotes.push(txt.childSeatBadge);
      pushItemToUnifiedCart({
        id: 'hourly_' + b.classKey + '_' + b.hours + 'h_' + (b.yerevanOnly ? 'evn' : 'arm'),
        tourId: 'hourly_' + b.classKey,
        title: txt.hourlySummaryPrefix + ': ' + b.classTitle + ' (' + b.durLabel + ')',
        price: b.price || 12000,
        image: 'assets/fleet/mercedes_benz_v_class.jpg',
        route: b.zoneLabel,
        date: dt ? dt.split('T')[0] : (b.date || ''),
        metaNote: hrNotes.join(' • '),
        quantity: 1
      });
      closeTransferBookingModal();
      return;
    }

    var metaParts = [b.tripType === 'roundtrip' ? txt.roundtripBadge : txt.onewayBadge];
    if (b.childSeat) metaParts.push(txt.childSeatBadge);
    if (b.meetGreet) metaParts.push(txt.meetGreetBadge);
    if (b.tripType === 'roundtrip' && retDt) metaParts.push(txt.waReturnDate + ': ' + retDt.replace('T', ' '));

    pushItemToUnifiedCart({
      id: 'transfer_' + (b.key || 'sedan') + '_' + b.tripType,
      tourId: 'transfer_' + (b.key || 'sedan'),
      title: txt.transferSummaryPrefix + ': ' + b.from + ' \u2192 ' + b.to + ' (' + b.name + ')',
      price: b.isCustom ? 0 : (b.price || 8000),
      image: 'assets/fleet/mercedes_benz_e_class.jpg',
      route: b.from + ' \u2192 ' + b.to,
      date: dt ? dt.split('T')[0] : '',
      metaNote: metaParts.join(' • '),
      quantity: 1
    });
    closeTransferBookingModal();
  }

  function addHourlyQuickToCart(classKey) {
    var lang = getLang();
    var txt = getTxt(lang);
    var cls = getHourlyClassById(classKey);
    var clsTitle = cls.labels[lang] || cls.labels.RU;
    var durLabel = state.hourlyHours === 12 ? txt.fullDay : (state.hourlyHours + ' ' + txt.hourShort);
    var zoneLabel = state.hourlyYerevanOnly ? txt.zoneYerevan : txt.zoneArmenia;
    var priceAmd = computeHourlyPrice(cls.id, state.hourlyHours, state.hourlyYerevanOnly);
    var dateVal = (document.getElementById('hourlyDate') && document.getElementById('hourlyDate').value) || state.hourlyDate || getDefaultTomorrowIso();

    var hrNotes = [zoneLabel, durLabel];
    if (state.hourlyChildSeat) hrNotes.push(txt.childSeatBadge);

    pushItemToUnifiedCart({
      id: 'hourly_' + cls.id + '_' + state.hourlyHours + 'h_' + (state.hourlyYerevanOnly ? 'evn' : 'arm'),
      tourId: 'hourly_' + cls.id,
      title: txt.hourlySummaryPrefix + ': ' + clsTitle + ' (' + durLabel + ')',
      price: priceAmd,
      image: 'assets/fleet/mercedes_benz_v_class.jpg',
      route: zoneLabel,
      date: dateVal,
      metaNote: hrNotes.join(' • '),
      quantity: 1
    });
  }

  function toggleTransferFaq(btn) {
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

  function switchPopularTransferClass(clsKey, btnEl) {
    var map = {
      standard: { field: 'comfort', i18nKey: 'fleet_tab_standard', fallback: 'Стандарт', pax: 3, bags: 3 },
      comfort: { field: 'elegant', i18nKey: 'fleet_tab_comfort', fallback: 'Комфорт', pax: 4, bags: 3 },
      premium: { field: 'premium', i18nKey: 'fleet_tab_premium', fallback: 'Премиум', pax: 3, bags: 3 }
    };
    var key = map[clsKey] ? clsKey : 'standard';
    state.popClass = key;
    var cfg = map[key];
    if (typeof document === 'undefined') return;

    document.querySelectorAll('#popTransferClassTabs [data-pop-cls]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-pop-cls') === key);
    });

    var lang = getLang();
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    var nameEl = document.getElementById('popVehName');
    if (nameEl) {
      nameEl.setAttribute('data-i18n', cfg.i18nKey);
      nameEl.textContent = dict[cfg.i18nKey] || cfg.fallback;
    }

    var capEl = document.getElementById('popVehCap');
    if (capEl) {
      var spans = capEl.querySelectorAll('span');
      if (spans[0]) spans[0].lastChild.textContent = 'x ' + cfg.pax;
      if (spans[1]) spans[1].lastChild.textContent = 'x ' + cfg.bags;
    }

    document.querySelectorAll('.amaras-pop-route-box[data-route-from][data-route-to]').forEach(function (box) {
      var f = box.getAttribute('data-route-from');
      var t = box.getAttribute('data-route-to');
      var data = getRouteData(f, t);
      var priceAmd = data[cfg.field] || data.comfort || 0;
      var priceEl = box.querySelector('.amaras-pop-route-price');
      if (priceEl && priceAmd > 0) {
        priceEl.setAttribute('data-base-price', String(priceAmd));
        priceEl.textContent = formatMoney(priceAmd);
      }
    });

    if (typeof global.updatePageCurrencyDisplay === 'function') {
      global.updatePageCurrencyDisplay();
    }
  }

  function onLangChange() {
    syncSelectLabels();
    runTransferCalc();
    renderHourlyUI();
    switchPopularTransferClass(state.popClass || 'standard');
    var searchInp = document.getElementById('transferSearchInput');
    if (searchInp && searchInp.value.trim()) {
      renderSearchSuggestions(searchInp.value);
    }
  }

  function bindEvents() {
    if (typeof document === 'undefined') return;

    // Quick search input
    var searchInput = document.getElementById('transferSearchInput');
    var searchResults = document.getElementById('transferSearchResults');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearchSuggestions(searchInput.value);
      });
    }
    if (searchResults) {
      searchResults.addEventListener('click', function (e) {
        var fromBtn = e.target.closest('[data-set-from]');
        var toBtn = e.target.closest('[data-set-to]');
        var fromSel = document.getElementById('transferFrom');
        var toSel = document.getElementById('transferTo');
        if (fromBtn && fromSel) {
          fromSel.value = fromBtn.getAttribute('data-set-from');
          runTransferCalc();
        } else if (toBtn && toSel) {
          toSel.value = toBtn.getAttribute('data-set-to');
          runTransferCalc();
        }
      });
    }

    // Checkboxes: child seat, meet & greet, custom text
    var childCb = document.getElementById('transferChildSeat');
    if (childCb) {
      childCb.addEventListener('change', function () { state.childSeat = Boolean(childCb.checked); });
    }
    var meetCb = document.getElementById('transferMeetGreet');
    if (meetCb) {
      meetCb.checked = true;
      state.meetGreet = true;
      meetCb.addEventListener('change', function () { state.meetGreet = Boolean(meetCb.checked); });
    }
    var customInput = document.getElementById('transferCustomRouteText');
    if (customInput) {
      customInput.addEventListener('input', function () { state.customRouteText = customInput.value.trim(); });
    }

    // Hourly controls
    var hrDate = document.getElementById('hourlyDate');
    if (hrDate) {
      var minDate = getDefaultTomorrowIso();
      if (!hrDate.value) hrDate.value = minDate;
      state.hourlyDate = hrDate.value;
      hrDate.addEventListener('change', function () {
        state.hourlyDate = hrDate.value;
        renderHourlyUI();
      });
    }
    var hrTime = document.getElementById('hourlyTime');
    if (hrTime) {
      if (!hrTime.value) hrTime.value = '10:00';
      state.hourlyTime = hrTime.value;
      hrTime.addEventListener('change', function () {
        state.hourlyTime = hrTime.value;
        renderHourlyUI();
      });
    }
    var hrCity = document.getElementById('hourlyPickupCity');
    if (hrCity) {
      state.hourlyPickupCity = hrCity.value || 'yerevan';
      hrCity.addEventListener('change', function () {
        state.hourlyPickupCity = hrCity.value || 'yerevan';
        if (state.hourlyPickupCity !== 'yerevan' && state.hourlyPickupCity !== 'airport') {
          var yCb = document.getElementById('hourlyYerevanOnly');
          if (yCb && yCb.checked) {
            yCb.checked = false;
            state.hourlyYerevanOnly = false;
          }
        }
        renderHourlyUI();
      });
    }
    var hrYerevan = document.getElementById('hourlyYerevanOnly');
    if (hrYerevan) {
      state.hourlyYerevanOnly = Boolean(hrYerevan.checked);
      hrYerevan.addEventListener('change', function () {
        state.hourlyYerevanOnly = Boolean(hrYerevan.checked);
        renderHourlyUI();
      });
    }
    var hrChild = document.getElementById('hourlyChildSeat');
    if (hrChild) {
      state.hourlyChildSeat = Boolean(hrChild.checked);
      hrChild.addEventListener('change', function () {
        state.hourlyChildSeat = Boolean(hrChild.checked);
      });
    }

    var hrPills = document.getElementById('hourlyDurationPills');
    if (hrPills) {
      hrPills.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-hours]');
        if (!btn) return;
        state.hourlyHours = parseInt(btn.getAttribute('data-hours'), 10) || 4;
        renderHourlyUI();
      });
    }

    var hrTable = document.getElementById('hourlyPriceTable');
    if (hrTable) {
      hrTable.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-hr-pick-hours]');
        if (!btn) return;
        var h = parseInt(btn.getAttribute('data-hr-pick-hours'), 10);
        if (h) {
          state.hourlyHours = h;
          renderHourlyUI();
          var cardsEl = document.getElementById('hourlyClassCards');
          if (cardsEl) cardsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    // Language change sync (all 7 languages)
    global.addEventListener('amarasLangChanged', function () {
      onLangChange();
    });

    // Currency change sync
    global.addEventListener('amarasCurrencyChanged', function () {
      runTransferCalc();
      renderHourlyUI();
      switchPopularTransferClass(state.popClass || 'standard');
      var b = state.activeBooking;
      var modal = document.getElementById('transferBookingModal');
      var bPrice = document.getElementById('modalBadgePrice');
      if (b && modal && modal.style.display === 'flex' && bPrice && !b.isCustom) {
        bPrice.textContent = formatMoney(b.price);
      }
    });

    // Sync mode when clicking Почасовая аренда (#hourly) while already on transfers.html
    global.addEventListener('hashchange', function () {
      var hashHourly = (global.location && (global.location.hash === '#hourly' || String(global.location.search).indexOf('mode=hourly') !== -1));
      switchTransportMode(hashHourly ? 'hourly' : 'transfer', false);
      if (hashHourly) {
        var sw = document.getElementById('transportModeSwitch');
        if (sw && typeof sw.scrollIntoView === 'function') {
          sw.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  function init() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('transferSection')) return;
    bindEvents();
    syncSelectLabels();

    var hashHourly = (global.location && (global.location.hash === '#hourly' || String(global.location.search).indexOf('mode=hourly') !== -1));
    switchTransportMode(hashHourly ? 'hourly' : 'transfer', false);
    renderHourlyUI();
  }

  function sharePage(channel, btnEl) {
    var url = (global.location && global.location.href) ? global.location.href : '';
    var title = (typeof document !== 'undefined' && document.title) ? document.title : 'Amaras Tour';
    var lang = getLang();
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[lang]) ? global.AMARAS_I18N[lang] : {};
    if (channel === 'whatsapp') {
      global.open('https://wa.me/?text=' + encodeURIComponent(title + ' — ' + url), '_blank', 'noopener');
      return;
    }
    if (channel === 'telegram') {
      global.open('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title), '_blank', 'noopener');
      return;
    }
    // Copy link
    var copiedLabel = dict.share_copied || 'Скопировано!';
    var origLabel = dict.share_copy || 'Копировать ссылку';
    var done = function () {
      if (btnEl) {
        var span = btnEl.querySelector('span');
        if (span) span.textContent = copiedLabel;
        btnEl.classList.add('is-copied');
        setTimeout(function () {
          if (span) span.textContent = origLabel;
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

  // Expose Stage 3 API + override legacy transfer globals cleanly
  global.AmarasStage3 = {
    LOCATIONS: LOCATIONS,
    ROUTES: ROUTES,
    VEHICLES: VEHICLES,
    HOURLY_CLASSES: HOURLY_CLASSES,
    HOURLY_DURATIONS: HOURLY_DURATIONS,
    getRouteData: getRouteData,
    computeTransferPrice: computeTransferPrice,
    computeHourlyPrice: computeHourlyPrice,
    searchLocations: searchLocations,
    setTripType: setTripType,
    switchTransportMode: switchTransportMode,
    toggleTransferFaq: toggleTransferFaq,
    onLangChange: onLangChange,
    state: state
  };

  global.runTransferCalc = runTransferCalc;
  global.filterTransferClass = filterTransferClass;
  global.swapTransferPoints = swapTransferPoints;
  global.handleCalculateSubmit = handleCalculateSubmit;
  global.filterTransferTab = filterTransferTab;
  global.quickSelectRoute = quickSelectRoute;
  global.applyPopularRoute = applyPopularRoute;
  global.openTransferBookingModal = openTransferBookingModal;
  global.openHourlyBookingModal = openHourlyBookingModal;
  global.addHourlyQuickToCart = addHourlyQuickToCart;
  global.closeTransferBookingModal = closeTransferBookingModal;
  global.submitTransferBooking = submitTransferBooking;
  global.addTransferToCart = addTransferToCart;
  global.switchTransportMode = switchTransportMode;
  global.setTransferTripType = setTripType;
  global.toggleTransferFaq = toggleTransferFaq;
  global.amarasSharePage = sharePage;
  global.switchPopularTransferClass = switchPopularTransferClass;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
