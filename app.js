(() => {
  'use strict';

  const PHRASE_AUDIO = [
    'assets/audio/zdravo.mp3',
    'assets/audio/tok_moze_jedna_kafa_sa_mlekom_molim_vas.mp3',
    'assets/audio/tok_dobar_dan_moze_burek_sa_mesom.mp3',
    'assets/audio/koliko_kosta.mp3',
    'assets/audio/tok_beograd_je_glavni_grad_srbije.mp3',
  ];
  const QUIZ_OK_AUDIO = 'assets/audio/hvala_lepo.mp3';

  const I18N = {
    hu: {
      metaTitle: 'Serbio: Tanulj szerbül offline',
      metaDesc: '1 140 szerb lecke A1-től B2-ig, 1 289 szó, 9 000+ stúdióhang, 10 AI helyszín és azonnali latin-cirill váltó internet és reklámok nélkül.',
      skipLink: 'Ugrás a tartalomhoz',
      navRegions: 'Régiók',
      navFeatures: 'App',
      navVenues: 'Helyszínek',
      navPricing: 'Árak',
      navFaq: 'GYIK',
      navDownload: 'Letöltés',
      heroTitle: ['BESZÉLJ', 'SZERBÜL'],
      heroLead: '1 140 lecke A1-től B2-ig, 1 289 szótári szó, 9 000+ stúdióhang és 10 AI helyszín, internet és reklámok nélkül.',
      ctaPrimary: 'Letöltés Google Play-en',
      heroSecondary: 'Nézd meg belülről',
      mUnits: 'egység',
      mNodes: 'csomópont',
      mLessons: 'lecke',
      mWords: 'szó',
      mVoices: 'hang',
      studioTitle: 'Élő hangstúdió',
      studioSub: 'Kattints és hallgasd meg Brankót',
      p0Tr: 'Szia!',
      p1Tr: 'Kaphatok egy tejeskávét, kérem?',
      p2Tr: 'Jó napot, kérhetek egy húsos burekot?',
      p3Tr: 'Mennyibe kerül?',
      p4Tr: 'Belgrád Szerbia fővárosa.',
      quizMiniPrompt: 'Mit jelent: „burek sa mesom”?',
      quizChip1: 'Hideg víz',
      quizChip2: 'Húsos burek',
      quizChip3: 'Fekete kávé',
      quizOk: 'Hvala lepo!',
      quizNo: 'Próbáld újra!',
      audioHint: 'Kattints bármelyik sorra a valódi Branko hanghoz.',
      audioPlaying: 'Lejátszás:',
      audioBlocked: 'Koppints újra a hang elindításához.',
      regionsHeading: 'NEGYVEN EGYSÉG SZERBIÁN ÁT',
      regionsSub: 'Minden negyedik egység új szerb tájegységbe visz el Belgrádtól Niš erődjéig. Görgess végig rajtuk!',
      r0Desc: 'Köszönések, kávézó, számok',
      r1Desc: 'Család, időpontok, étterem',
      r2Desc: 'Közlekedés, múlt idő (Perfekat)',
      r3Desc: 'Piacozás, árak, melléknevek',
      r4Desc: 'Utazás, szállás, jövő idő (Futur)',
      r5Desc: 'Vélemény, egészség, történetek',
      r6Desc: 'Munka, ügyintézés, mind a 7 eset',
      r7Desc: 'Feltételes mód és igepárok',
      r8Desc: 'Viták, sajtóhírek, idiómák',
      r9Desc: 'Beszélt szleng és klitikum-szórend',
      featuresHeading: 'VALÓDI BESZÉDRE',
      pane0Tag: '100% repülőgép mód',
      pane0Title: 'Zsebre vágott stúdió',
      pane0Foot: 'Nincs szükség roamingra a határon: minden lecke, teszt és kiejtési fájl helyben fut.',
      pane1Tag: '30 cirill betű · 5 modul',
      pane1Title: 'Azbuka hamis barátok',
      pane1Foot: 'Egyetlen érintéssel válthatsz latin és cirill írásmód között bármelyik leckében.',
      pane2Tag: '7 eset · 56 gyakorlat',
      pane2Title: 'Padeži és 1 289 szó',
      pane2Foot: '1 289 szótári szó, 667 ragozott főnév, 1 288 példamondat és 2 520 beszélt szó-súgó.',
      pane3Tag: '10 belgrádi AI helyszín · 25 Branko',
      pane3Title: 'Élő párbeszédek',
      pane3Foot: 'Gemini AI nyelvtani elemzés és 25 választható Branko póz a teljesítményeidért.',
      ch0Title: 'Repülőgép üzemmód, nulla roaming',
      ch0Desc: 'Mind az 1 140 lecke, az 1 289 szótári szó, az 1 288 példamondat és a 9 000+ MP3 hang a telefonodon fut, így offline és internet nélkül is tanulhatsz.',
      ch1Title: 'Két egyenrangú írásmód és Azbuka',
      ch1Desc: 'Tanulj latin betűkkel vagy cirillül: egy kattintással válthatsz, az 5 modulos Azbuka gyorstréner pedig a hamis barát betűkre is felkészít.',
      ch2Title: 'A 7 szerb eset és élő szó-súgók',
      ch2Desc: '56 célzott Padeži esetragozási gyakorlat, ragozott főnevek, 0.7× lassított hang és 2 520 beszélt nyelvi szó-súgó közvetlenül a mondatokban.',
      ch3Title: '10 belgrádi AI helyszín és 64 kérdéses felmérő',
      ch3Desc: 'Beszélgess pincérrel, pékkel, taxissal vagy gyógyszerésszel napi 5 ingyenes AI üzenettel, plusz offline döntési fával.',
      venuesHeading: 'TÍZ BELGRÁDI HELYSZÍN',
      venuesSub: 'Kattints bármelyik szerepjátékra a szerb nyitómondat és a küldetések megtekintéséhez.',
      v0Name: 'Skadarlija Kávézó',
      v1Name: 'Dorćol Pékség (Pekara)',
      v2Name: 'Kalenić Piac',
      v3Name: 'Hotel Moskva Recepció',
      v4Name: 'Belgrádi Taxi',
      v5Name: 'Dorćol Gyógyszertár',
      v6Name: 'Skadarlija Étterem',
      v7Name: 'BAS Buszpályaudvar',
      v8Name: 'Knez Mihailova Butik',
      v9Name: 'Kalemegdan Turistainfó',
      pricingHeading: 'INGYEN VÉGIGJÁTSZHATÓ',
      pricingSub: 'Minden tananyag és hanganyag ingyenes, hirdetések nélkül. A PRO csak az extrákat nyitja.',
      planFreeName: 'Ingyenes',
      planFreePrice: '0 Ft',
      planFreePeriod: 'örökre',
      planFreeDesc: 'Teljes A1-B2 tananyag: mind a 40 egység, 1 140 lecke, 1 289 szó, 1 288 példamondat, 9 000+ offline hang, Azbuka és Padeži trénerek, napi 5 AI üzenet és nulla reklám.',
      planFreeCta: 'Letöltés ingyen',
      planProName: 'Serbio PRO',
      planProPrice: '18 990 Ft',
      planProPeriod: '/ év (~1 580 Ft/hó)',
      planProDesc: '7 napos ingyenes próba: korlátlan Gemini AI szerepjáték mind a 10 belgrádi helyszínen, mélyreható AI nyelvtani elemzés, végtelen szív, mind a 25 Branko kinézet és arany PRO jelvény. Havi 3 190 Ft és örökös 31 990 Ft csomag is elérhető.',
      planProCta: 'Indulás PRO-val',
      faqTitle: 'GYAKORI KÉRDÉSEK',
      faq1Q: 'Tényleg működik internet és mobilnet nélkül?',
      faq1A: 'Igen. Mind az 1 140 lecke, az 1 289 szótári szó, az 1 288 példamondat, a 9 000+ előre felvett szerb MP3 hang, az Azbuka és Padeži trénerek, valamint a szabályalapú nyelvtani magyarázatok is a készülékeden futnak repülőgép üzemmódban.',
      faq2Q: 'Meg kell tanulnom a cirill betűket az induláshoz?',
      faq2A: 'Nem kötelező, mert az alkalmazásban bármikor egyetlen koppintással válthatsz latin és cirill írásmód között. Ha viszont meg szeretnéd tanulni, az 5 modulos Azbuka gyorstréner pár nap alatt magabiztossá tesz.',
      faq3Q: 'Mi van, ha már tudok egy kicsit szerbül?',
      faq3A: 'A 64 kérdéses, 4 ágú diagnosztikai szintfelmérő teszttel pontosan felmérjük a tudásodat A1-től B2-ig, és rögtön a neked megfelelő egységnél kapcsolódhatsz be.',
      faq4Q: 'Valóban végigjátszható a tananyag fizetés nélkül?',
      faq4A: 'Igen. Mind a 40 egység és az 1 140 lecke ingyenes, napi 5 AI chat-üzenettel és nulla hirdetéssel. A Serbio PRO csak a korlátlan AI beszélgetéshez mind a 10 helyszínen, a mélyreható AI elemzéshez, a végtelen szívhez és az exkluzív Branko kinézetekhez kell.',
      faq5Q: 'Milyen telefonokra érhető el a Serbio?',
      faq5A: 'Androidra közvetlenül a Google Play Áruházból tölthető le, és magyar, angol vagy orosz felülettel is használható.',
      manifestoText: 'Negyven egység, kilencezer stúdióhang és tíz belgrádi helyszín a zsebedben, akkor is, ha éppen nincs térerő.',
      ctaHeading: 'KEZDD EL MA INGYEN',
      ctaMegaWord: 'LETÖLTÖM',
      footerTag: 'Serbio mobilalkalmazás',
      footerNote: 'Tanulj szerbül magabiztosan, reklámok nélkül.',
      footerPlay: 'Google Play Áruház',
      footerPrivacy: 'Adatvédelmi Tájékoztató',
      footerTerms: 'Felhasználási Feltételek',
      footerCopy: '© 2026 Serbio. Minden jog fenntartva.',
      footerLangNote: 'Magyar · English · Русский',
    },
    en: {
      metaTitle: 'Serbio: Learn Serbian Offline',
      metaDesc: '1,140 Serbian lessons from A1 to B2, 1,289 words, 9,000+ studio voices, 10 AI venues, and instant Latin-Cyrillic switching with zero ads.',
      skipLink: 'Skip to content',
      navRegions: 'Regions',
      navFeatures: 'App',
      navVenues: 'Venues',
      navPricing: 'Pricing',
      navFaq: 'FAQ',
      navDownload: 'Download',
      heroTitle: ['SPEAK', 'SERBIAN'],
      heroLead: '1,140 lessons from A1 to B2, 1,289 lexicon words, 9,000+ studio voices, and 10 AI venues offline with zero ads.',
      ctaPrimary: 'Get it on Google Play',
      heroSecondary: 'Look inside',
      mUnits: 'units',
      mNodes: 'nodes',
      mLessons: 'lessons',
      mWords: 'words',
      mVoices: 'voices',
      studioTitle: 'Live Audio Studio',
      studioSub: 'Tap any line to hear Branko speak',
      p0Tr: 'Hello!',
      p1Tr: 'Can I have a coffee with milk, please?',
      p2Tr: 'Good day, may I have a meat burek?',
      p3Tr: 'How much does it cost?',
      p4Tr: 'Belgrade is the capital of Serbia.',
      quizMiniPrompt: 'Meaning of “burek sa mesom”?',
      quizChip1: 'Cold water',
      quizChip2: 'Meat burek',
      quizChip3: 'Black coffee',
      quizOk: 'Hvala lepo!',
      quizNo: 'Try again!',
      audioHint: 'Click any phrase to hear Branko speak.',
      audioPlaying: 'Playing:',
      audioBlocked: 'Tap again to start playback.',
      regionsHeading: 'FORTY UNITS ACROSS SERBIA',
      regionsSub: 'Every four units introduce a new Serbian region from Belgrade to Niš Fortress. Scroll sideways through all ten.',
      r0Desc: 'Greetings, café orders, numbers',
      r1Desc: 'Family, telling time, dining',
      r2Desc: 'Transit, past tense (Perfekat)',
      r3Desc: 'Market prices, adjectives',
      r4Desc: 'Travel, stays, future tense',
      r5Desc: 'Opinions, health, storytelling',
      r6Desc: 'Work, errands, all 7 cases',
      r7Desc: 'Conditionals & verb aspects',
      r8Desc: 'Debates, news, idioms',
      r9Desc: 'Spoken slang & clitic order',
      featuresHeading: 'BUILT TO SPEAK',
      pane0Tag: '100% airplane mode',
      pane0Title: 'Pocket audio studio',
      pane0Foot: 'Zero border roaming required: every lesson, quiz, and audio file runs locally.',
      pane1Tag: '30 Cyrillic letters · 5 modules',
      pane1Title: 'Azbuka false friends',
      pane1Foot: 'Flip between Latin and Cyrillic with a single tap inside any exercise.',
      pane2Tag: '7 cases · 56 drills',
      pane2Title: 'Padeži & 1,289 words',
      pane2Foot: '1,289 dictionary entries, 667 inflected nouns, 1,288 sentences, and 2,520 word hints.',
      pane3Tag: '10 Belgrade AI venues · 25 Branko',
      pane3Title: 'Live conversations',
      pane3Foot: 'Gemini AI grammar breakdowns plus 25 selectable Branko outfits earned by milestones.',
      ch0Title: 'Airplane mode, zero roaming',
      ch0Desc: 'All 1,140 lessons, 1,289 dictionary entries, 1,288 example sentences, and 9,000+ MP3 voices run on your device completely offline.',
      ch1Title: 'Two equal scripts & Azbuka',
      ch1Desc: 'Read Latin or Cyrillic side by side with one tap, and master look-alike false friends in the 5-module Azbuka trainer.',
      ch2Title: 'All 7 Serbian cases & live word hints',
      ch2Desc: '56 targeted Padeži drills, inflected nouns, 0.7× slow playback, and 2,520 spoken word hints inside exercises.',
      ch3Title: '10 Belgrade AI venues & 64-question test',
      ch3Desc: 'Practice with a waiter, baker, taxi driver, or pharmacist with 5 daily AI messages and offline decision trees.',
      venuesHeading: 'TEN BELGRADE VENUES',
      venuesSub: 'Select any roleplay venue to inspect its Serbian opening line and tasks.',
      v0Name: 'Skadarlija Café',
      v1Name: 'Dorćol Bakery (Pekara)',
      v2Name: 'Kalenić Market',
      v3Name: 'Hotel Moskva Reception',
      v4Name: 'Belgrade Taxi',
      v5Name: 'Dorćol Pharmacy',
      v6Name: 'Skadarlija Restaurant',
      v7Name: 'BAS Bus Station',
      v8Name: 'Knez Mihailova Boutique',
      v9Name: 'Kalemegdan Tourist Info',
      pricingHeading: 'FREE TO FINISH',
      pricingSub: 'Every lesson and voice clip is free with zero ads. PRO expands AI chat and extras.',
      planFreeName: 'Free',
      planFreePrice: '€0',
      planFreePeriod: 'forever',
      planFreeDesc: 'Complete A1-B2 curriculum: all 40 units, 1,140 lessons, 1,289 words, 1,288 sentences, 9,000+ offline voices, Azbuka & Padeži trainers, 5 AI messages/day, and zero ads.',
      planFreeCta: 'Download free',
      planProName: 'Serbio PRO',
      planProPrice: '€47.99',
      planProPeriod: '/ year (~€3.99/mo)',
      planProDesc: '7-day free trial: unlimited Gemini AI roleplay across all 10 Belgrade venues, personalized AI grammar breakdowns, infinite hearts, all 25 Branko outfits, and golden PRO badge. Monthly (€7.99) and Lifetime (€79.99) also available.',
      planProCta: 'Start with PRO',
      faqTitle: 'COMMON QUESTIONS',
      faq1Q: 'Does everything really work without internet?',
      faq1A: 'Yes. All 1,140 lessons, 1,289 lexicon words, 1,288 sentences, 9,000+ Serbian MP3 clips, Azbuka & Padeži trainers, and rule-based grammar hints run locally in airplane mode.',
      faq2Q: 'Do I have to learn Cyrillic before starting?',
      faq2A: 'No. You can flip between Latin and Cyrillic anytime with one tap. Whenever you are ready, our 5-module Azbuka trainer teaches all 30 letters quickly.',
      faq3Q: 'What if I already know some Serbian?',
      faq3A: 'Our 64-question, 4-branch diagnostic placement test measures your level across A1-B2 so you can skip ahead to the right unit immediately.',
      faq4Q: 'Can I really finish the full course without paying?',
      faq4A: 'Yes. All 40 units and 1,140 lessons are free with 5 AI chat messages per day and zero ads. Serbio PRO provides unlimited AI chat across all 10 venues, deep grammar breakdowns, infinite hearts, and extra Branko skins.',
      faq5Q: 'Which phones support Serbio?',
      faq5A: 'Available on Android via Google Play with English, Hungarian, and Russian interface languages.',
      manifestoText: 'Forty units, nine thousand studio voices, and ten Belgrade venues in your pocket even with no signal.',
      ctaHeading: 'START FREE TODAY',
      ctaMegaWord: 'DOWNLOAD',
      footerTag: 'Serbio Mobile App',
      footerNote: 'Speak Serbian with confidence and zero ads.',
      footerPlay: 'Google Play Store',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerCopy: '© 2026 Serbio. All rights reserved.',
      footerLangNote: 'Magyar · English · Русский',
    },
    ru: {
      metaTitle: 'Serbio: Учи сербский офлайн',
      metaDesc: '1 140 уроков сербского от A1 до B2, 1 289 слов, 9 000+ студийных аудио, 10 ИИ-локаций и переключатель латиница-кириллица без рекламы.',
      skipLink: 'Перейти к содержанию',
      navRegions: 'Регионы',
      navFeatures: 'Обзор',
      navVenues: 'Локации',
      navPricing: 'Тарифы',
      navFaq: 'Вопросы',
      navDownload: 'Скачать',
      heroTitle: ['ГОВОРИ', 'СЕРБСКИ'],
      heroLead: '1 140 уроков от A1 до B2, 1 289 слов, 9 000+ студийных записей и 10 ИИ-локаций без рекламы и сети.',
      ctaPrimary: 'Скачать в Google Play',
      heroSecondary: 'Что внутри',
      mUnits: 'модулей',
      mNodes: 'станций',
      mLessons: 'уроков',
      mWords: 'слов',
      mVoices: 'аудио',
      studioTitle: 'Живая аудиостудия',
      studioSub: 'Нажми на строку, чтобы услышать Бранко',
      p0Tr: 'Привет!',
      p1Tr: 'Можно один кофе с молоком, пожалуйста?',
      p2Tr: 'Добрый день, можно бурек с мясом?',
      p3Tr: 'Сколько стоит?',
      p4Tr: 'Белград — столица Сербии.',
      quizMiniPrompt: 'Что значит «burek sa mesom»?',
      quizChip1: 'Холодная вода',
      quizChip2: 'Бурек с мясом',
      quizChip3: 'Чёрный кофе',
      quizOk: 'Hvala lepo!',
      quizNo: 'Попробуй ещё!',
      audioHint: 'Нажми на любую фразу для живой озвучки Бранко.',
      audioPlaying: 'Воспроизведение:',
      audioBlocked: 'Нажми ещё раз для запуска звука.',
      regionsHeading: 'СОРОК МОДУЛЕЙ ПО СЕРБИИ',
      regionsSub: 'Каждые четыре модуля открывают новый регион от Белграда до крепости Ниш. Прокрути вбок все десять.',
      r0Desc: 'Приветствия, кафе, числа',
      r1Desc: 'Семья, время, ресторан',
      r2Desc: 'Транспорт, прошедшее время',
      r3Desc: 'Рынок, цены, прилагательные',
      r4Desc: 'Поездки, жильё, будущее время',
      r5Desc: 'Мнение, здоровье, рассказы',
      r6Desc: 'Работа, дела, все 7 падежей',
      r7Desc: 'Условное наклонение, виды глаголов',
      r8Desc: 'Дискуссии, новости, идиомы',
      r9Desc: 'Разговорный сленг и клитики',
      featuresHeading: 'ЖИВАЯ РЕЧЬ',
      pane0Tag: '100% авиарежим',
      pane0Title: 'Студия в кармане',
      pane0Foot: 'Роуминг не нужен: каждый урок, тест и аудиозапись работают локально.',
      pane1Tag: '30 букв кириллицы · 5 модулей',
      pane1Title: 'Ложные друзья азбуки',
      pane1Foot: 'Переключайся между латиницей и кириллицей одним касанием в любом упражнении.',
      pane2Tag: '7 падежей · 56 заданий',
      pane2Title: 'Падежи и 1 289 слов',
      pane2Foot: '1 289 слов, 667 существительных, 1 288 примеров и 2 520 речевых подсказок.',
      pane3Tag: '10 ИИ-локаций Белграда · 25 образов',
      pane3Title: 'Живые диалоги',
      pane3Foot: 'Разбор ошибок от Gemini ИИ и 25 костюмов Бранко за достижения.',
      ch0Title: 'Авиарежим и ноль роуминга',
      ch0Desc: 'Все 1 140 уроков, словарь на 1 289 слов, 1 288 фраз и 9 000+ MP3-записей хранятся на телефоне и работают офлайн.',
      ch1Title: 'Два равноправных алфавита и Азбука',
      ch1Desc: 'Читай латиницей или кириллицей, переключаясь одним тапом, и тренируй все 30 букв в быстром тренажёре Азбуки.',
      ch2Title: 'Все 7 падежей и подсказки в словах',
      ch2Desc: '56 упражнений Padeži, склоняемые формы, замедление 0.7× и 2 520 подсказок прямо внутри предложений.',
      ch3Title: '10 локаций Белграда и тест из 64 вопросов',
      ch3Desc: 'Тренируйся с официантом, пекарем, таксистом или фармацевтом с 5 ИИ-сообщениями в день и офлайн-деревом.',
      venuesHeading: 'ДЕСЯТЬ ЛОКАЦИЙ БЕЛГРАДА',
      venuesSub: 'Нажми на любую сцену, чтобы увидеть сербскую фразу и задачи диалога.',
      v0Name: 'Кафана Скадарлия',
      v1Name: 'Пекарня Дорчол',
      v2Name: 'Рынок Каленич',
      v3Name: 'Отель Москва',
      v4Name: 'Белградское такси',
      v5Name: 'Аптека Дорчол',
      v6Name: 'Ресторан Скадарлия',
      v7Name: 'Автовокзал BAS',
      v8Name: 'Бутик Кнез Михаилова',
      v9Name: 'Инфоцентр Калемегдан',
      pricingHeading: 'ВСЁ ПРОХОДИТСЯ БЕСПЛАТНО',
      pricingSub: 'Весь курс и озвучка бесплатны без рекламы. PRO расширяет ИИ-чаты и опции.',
      planFreeName: 'Бесплатно',
      planFreePrice: '€0',
      planFreePeriod: 'навсегда',
      planFreeDesc: 'Полный курс A1-B2: все 40 модулей, 1 140 уроков, 1 289 слов, 1 288 фраз, 9 000+ офлайн-аудио, тренажёры Азбуки и Падежей, 5 ИИ-сообщений в день и никакой рекламы.',
      planFreeCta: 'Скачать бесплатно',
      planProName: 'Serbio PRO',
      planProPrice: '4 790 ₽',
      planProPeriod: '/ год (~399 ₽/мес)',
      planProDesc: '7 дней бесплатно: безлимитные ИИ-диалоги во всех 10 локациях Белграда, глубокий ИИ-разбор грамматики, бесконечные жизни, все 25 образов Бранко и золотой значок PRO. Доступны месяц (790 ₽) и навсегда (7 990 ₽).',
      planProCta: 'Начать с PRO',
      faqTitle: 'ЧАСТЫЕ ВОПРОСЫ',
      faq1Q: 'Приложение правда работает без интернета?',
      faq1A: 'Да. Все 1 140 уроков, словарь на 1 289 слов, 1 288 примеров, 9 000+ сербских MP3-записей, тренажёры Азбуки и Падежей и базовые правила грамматики работают в авиарежиме.',
      faq2Q: 'Нужно ли знать кириллицу перед началом?',
      faq2A: 'Не обязательно: в приложении можно в любой момент переключаться между латиницей и кириллицей одним касанием. А выучить все 30 букв поможет быстрый тренажёр из 5 модулей.',
      faq3Q: 'Что делать, если я уже немного говорю по-сербски?',
      faq3A: 'Диагностический тест из 64 вопросов в 4 ветках определит ваш уровень от A1 до B2 и сразу откроет нужный этап пути.',
      faq4Q: 'Весь курс действительно можно пройти бесплатно?',
      faq4A: 'Да. Все 40 модулей и 1 140 уроков бесплатны, с 5 ИИ-сообщениями в день и без рекламы. Serbio PRO нужен для безлимитного ИИ-чата во всех 10 локациях, разбора ошибок, бесконечных жизней и скинов Бранко.',
      faq5Q: 'На каких телефонах работает Serbio?',
      faq5A: 'Приложение доступно для Android в Google Play и поддерживает русский, английский и венгерский языки интерфейса.',
      manifestoText: 'Сорок модулей, девять тысяч студийных записей и десять локаций Белграда в кармане даже без сети.',
      ctaHeading: 'НАЧНИ БЕСПЛАТНО СЕГОДНЯ',
      ctaMegaWord: 'СКАЧАТЬ',
      footerTag: 'Приложение Serbio',
      footerNote: 'Говори по-сербски уверенно и без рекламы.',
      footerPlay: 'Google Play Маркет',
      footerPrivacy: 'Политика конфиденциальности',
      footerTerms: 'Условия использования',
      footerCopy: '© 2026 Serbio. Все права защищены.',
      footerLangNote: 'Magyar · English · Русский',
    },
  };

  let lang = 'hu';
  let scriptMode = 'lat';
  let playbackRate = 1.0;
  let activeAudio = null;
  let activePhraseIdx = 0;

  function setStatus(text) {
    const el = document.getElementById('audio-status');
    if (el) el.textContent = text;
  }

  function playClip(src, btnRow) {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    document.querySelectorAll('.phrase-row').forEach((r) => r.classList.remove('is-audio-active'));

    const audio = new Audio(src);
    audio.playbackRate = playbackRate;
    activeAudio = audio;
    if (btnRow) btnRow.classList.add('is-audio-active');

    audio.addEventListener('ended', () => {
      if (btnRow) btnRow.classList.remove('is-audio-active');
    });

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (btnRow) btnRow.classList.remove('is-audio-active');
        setStatus(I18N[lang].audioBlocked);
      });
    }
  }

  function applyScript() {
    document.querySelectorAll('[data-lat][data-cyr]').forEach((el) => {
      el.textContent = scriptMode === 'cyr' ? el.getAttribute('data-cyr') : el.getAttribute('data-lat');
    });

    const btn = document.getElementById('script-toggle');
    const lbl = document.getElementById('script-toggle-label');
    if (btn && lbl) {
      btn.setAttribute('aria-pressed', scriptMode === 'cyr' ? 'true' : 'false');
      btn.classList.toggle('is-active', scriptMode === 'cyr');
      lbl.textContent = scriptMode === 'cyr' ? 'Ћирилица ⇄ Latinica' : 'Latinica ⇄ Ћирилица';
    }

    const navWm = document.getElementById('nav-wordmark');
    const footMon = document.getElementById('footer-monument');
    if (navWm) navWm.textContent = scriptMode === 'cyr' ? 'СЕРБИО' : 'SERBIO';
    if (footMon) footMon.textContent = scriptMode === 'cyr' ? 'СЕРБИО' : 'SERBIO';
  }

  function applyLang(nextLang) {
    if (!I18N[nextLang]) return;
    lang = nextLang;
    document.documentElement.lang = nextLang;
    const dict = I18N[nextLang];

    const titleEl = document.getElementById('meta-title');
    const descEl = document.getElementById('meta-desc');
    if (titleEl) titleEl.textContent = dict.metaTitle;
    if (descEl) descEl.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-lines]').forEach((el) => {
      const key = el.getAttribute('data-i18n-lines');
      const lines = dict[key];
      if (!Array.isArray(lines)) return;
      el.innerHTML = lines
        .map((line, i) => `<span class="line"><span data-line style="--i:${i}">${line}</span></span>`)
        .join('');
    });

    document.querySelectorAll('.lang-btn').forEach((b) => {
      const active = b.getAttribute('data-lang') === nextLang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    initInkFill();
  }

  function initHeroStudio() {
    const scriptBtn = document.getElementById('script-toggle');
    if (scriptBtn) {
      scriptBtn.addEventListener('click', () => {
        scriptMode = scriptMode === 'lat' ? 'cyr' : 'lat';
        applyScript();
      });
    }

    const speedBtn = document.getElementById('speed-toggle');
    const speedLbl = document.getElementById('speed-toggle-label');
    if (speedBtn && speedLbl) {
      speedBtn.addEventListener('click', () => {
        playbackRate = playbackRate === 1.0 ? 0.7 : 1.0;
        speedBtn.classList.toggle('is-active', playbackRate === 0.7);
        speedBtn.setAttribute('aria-pressed', playbackRate === 0.7 ? 'true' : 'false');
        speedLbl.textContent = playbackRate === 0.7 ? '0.7×' : '1.0×';
      });
    }

    const rows = document.querySelectorAll('.phrase-row');
    rows.forEach((row) => {
      row.addEventListener('click', () => {
        activePhraseIdx = Number(row.getAttribute('data-phrase'));
        rows.forEach((r) => r.classList.remove('is-playing'));
        row.classList.add('is-playing');
        const srText = row.querySelector('.phrase-sr')?.textContent || '';
        setStatus(`${I18N[lang].audioPlaying} ${srText}`);
        if (PHRASE_AUDIO[activePhraseIdx]) playClip(PHRASE_AUDIO[activePhraseIdx], row);
      });
    });

    const quizBox = document.querySelector('.hero-quiz');
    const quizBranko = document.getElementById('quiz-branko');
    const quizFeedback = document.getElementById('quiz-feedback');
    document.querySelectorAll('.quiz-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const ok = chip.getAttribute('data-correct') === 'true';
        document.querySelectorAll('.quiz-chip').forEach((c) => c.classList.remove('is-correct', 'is-wrong'));
        if (ok) {
          chip.classList.add('is-correct');
          if (quizBox) quizBox.classList.add('is-celebrating');
          if (quizBranko) quizBranko.setAttribute('src', 'assets/img/branko_celebrating.png');
          if (quizFeedback) {
            quizFeedback.textContent = I18N[lang].quizOk;
            quizFeedback.style.color = '#6EE7B7';
          }
          playClip(QUIZ_OK_AUDIO, null);
        } else {
          chip.classList.add('is-wrong');
          if (quizFeedback) {
            quizFeedback.textContent = I18N[lang].quizNo;
            quizFeedback.style.color = '#FDA4AF';
          }
        }
      });
    });
  }

  /* Smooth Count-Up Figures for Hero */
  function initRollingFigures() {
    const els = [...document.querySelectorAll('[data-count]')];
    if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fmt = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const start = performance.now();
    const duration = 950;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      for (const el of els) {
        const target = Number(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        el.textContent = fmt(Math.round(target * eased)) + suffix;
      }
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Sideways Pinned Gallery on Desktop (10 Serbian Landscapes, capped <= 2.3 screens) */
  function initSidewaysGallery() {
    const root = document.getElementById('regions');
    const track = document.getElementById('gallery-track');
    if (!root || !track) return;

    const wide = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
    let dx = 0;
    let run = 0;
    let queued = false;

    const place = () => {
      queued = false;
      if (!root.classList.contains('is-pinned') || run <= 0) return;
      const p = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / run));
      track.style.transform = `translate3d(${(-p * dx).toFixed(1)}px, 0, 0)`;
    };

    const measure = () => {
      if (!wide.matches) {
        root.classList.remove('is-pinned');
        root.style.height = '';
        track.style.transform = '';
        return;
      }
      root.classList.add('is-pinned');
      track.style.transform = '';
      dx = track.scrollWidth - track.clientWidth;
      run = Math.min(dx, Math.round(innerHeight * 1.3));
      const pin = dx > 0;
      root.classList.toggle('is-pinned', pin);
      root.style.height = pin ? `${innerHeight + run}px` : '';
      place();
    };

    addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(place);
      }
    }, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    wide.addEventListener('change', measure);
    measure();
  }

  /* Sticky Feature Showcase (Fixed Output Left + Scrolling Chapters Right) */
  function initStickyShowcase() {
    const stage = document.getElementById('showcase-stage');
    const chapters = [...document.querySelectorAll('.chapter-item')];
    const panes = [...document.querySelectorAll('.stage-pane')];
    if (!stage || !chapters.length || !panes.length) return;

    const showPane = (idx) => {
      chapters.forEach((c, i) => c.classList.toggle('is-active', i === idx));
      panes.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      stage.setAttribute('data-mode', String(idx));
    };

    chapters.forEach((ch, idx) => {
      ch.addEventListener('click', () => showPane(idx));
      ch.addEventListener('pointerenter', () => showPane(idx));
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              const idx = chapters.indexOf(e.target);
              if (idx >= 0) showPane(idx);
            }
          }
        },
        { rootMargin: '-40% 0px -40% 0px' }
      );
      chapters.forEach((ch) => io.observe(ch));
    }
  }

  /* 10 Belgrade AI Venues Interactive Board */
  function initVenuesBoard() {
    const rows = document.querySelectorAll('#venues-board .board-row');
    rows.forEach((row) => {
      row.addEventListener('click', () => {
        rows.forEach((r) => r.classList.toggle('is-open', r === row));
      });
    });
  }

  /* Ink-Fill Manifesto Words */
  function initInkFill() {
    if (!CSS.supports('animation-timeline: view()') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('[data-fill]').forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((word, i) => {
        const s = document.createElement('span');
        s.textContent = word;
        el.append(s, i < words.length - 1 ? ' ' : '');
      });
      el.classList.add('is-filling');
    });
  }

  /* Scroll Reveals & Masked Lines */
  function initReveals() {
    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const lineEls = [...document.querySelectorAll('[data-lines]')];
    const restore = (el) => {
      el.textContent = el.dataset.text || el.textContent;
      el.classList.remove('is-split', 'is-in');
    };
    const split = (el) => {
      const text = el.textContent.trim().replace(/\s+/g, ' ');
      el.dataset.text = text;
      el.textContent = '';
      const words = text.split(' ').map((word) => {
        const s = document.createElement('span');
        s.style.display = 'inline-block';
        s.textContent = word;
        el.append(s, ' ');
        return s;
      });
      const lines = [];
      for (const w of words) {
        const last = lines.at(-1);
        if (last && Math.abs(last.top - w.offsetTop) < 4) last.words.push(w.textContent);
        else lines.push({ top: w.offsetTop, words: [w.textContent] });
      }
      el.textContent = '';
      lines.forEach((line, i) => {
        const mask = document.createElement('span');
        const inner = document.createElement('span');
        mask.className = 'line';
        inner.style.setProperty('--i', String(i));
        inner.textContent = line.words.join(' ');
        mask.append(inner);
        el.append(mask, ' ');
      });
      el.classList.add('is-split');
    };

    const lineObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          lineObserver.unobserve(e.target);
          e.target.classList.add('is-in');
          const lastSpan = e.target.querySelector('.line:last-of-type > span');
          if (lastSpan) {
            lastSpan.addEventListener('transitionend', () => restore(e.target), { once: true });
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        lineEls.forEach((el) => {
          split(el);
          lineObserver.observe(el);
        });
      });
    }

    const reveals = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            revealObserver.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  function initLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lang');
        if (next) applyLang(next);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangSwitcher();
    initHeroStudio();
    initRollingFigures();
    initSidewaysGallery();
    initStickyShowcase();
    initVenuesBoard();
    initInkFill();
    initReveals();
  });
})();
