/* Serbio — Clean Interactive Showcase Engine (v2.0.2 verified data) */
(() => {
  'use strict';

  const I18N = {
    hu: {
      metaTitle: 'Serbio: Tanulj szerbül offline | 1 140 lecke, 9 000+ hang, 10 szerepjáték',
      metaDesc: 'Tanulj szerbül offline reklámok nélkül: 40 egység A1-től B2-ig, 1 140 lecke, 1 289 szó, 9 000+ stúdióhang, Cirill Azbuka és Padeži trénerek, 10 belgrádi szerepjáték.',
      skipLink: 'Ugrás a tartalomhoz',
      navScreens: 'Képernyők',
      navRegions: 'Régiók',
      navVenues: 'Helyszínek',
      navPricing: 'Árak',
      navFaq: 'GYIK',
      navDownload: 'Letöltés',
      heroTitle: ['Tanulj szerbül,', 'offline bárhol.'],
      heroLead: 'Teljes A1–B2 offline tananyag: 40 egység, 1 140 lecke, 1 289 szó és 9 000+ anyanyelvi hang, cirill és latin írásmóddal, reklámok nélkül.',
      ctaPrimary: 'Letöltés Google Play-en',
      heroAudioLat: 'Hangminta: „Zdravo!”',
      heroAudioCyr: 'Звук: „Здраво!”',
      mUnits: 'egység',
      mLessons: 'lecke',
      mWords: 'szó',
      mVoices: 'stúdióhang',
      screensHeading: 'Nézz bele az appba',
      screensSub: 'Valódi alkalmazás-képernyők a belgrádi tanösvénytől a kiejtésgyakorlóig. Kattints bármelyik modulra.',
      sc0Title: 'Kanyargós tanösvény',
      sc0Desc: '40 egység, 260 csomópont, 80 Branko állomás és azonnali Cirill/Latin váltó.',
      sc0Badge: '01 · Belgrád, Kalemegdan',
      sc0Fact: 'Egyetlen koppintással válthatsz latin és cirill betűk között lecke közben is.',
      sc1Title: 'Szókártyák és 9 000+ hang',
      sc1Desc: '1 289 szó ragozva, 0.7× teknős lassítással és 1 288 élő példamondattal.',
      sc1Badge: '02 · Teljes szótár és stúdióhang',
      sc1Fact: 'Minden szó és mondat előre felvett anyanyelvi MP3-ként szól internet nélkül.',
      sc2Title: 'Párosító és életszerű kvízek',
      sc2Desc: 'Dinamikus szó- és mondatfeladatok, 2 520 beszélt szó-súgó és széria-bónusz.',
      sc2Badge: '03 · Interaktív szókincs- és mondatkvíz',
      sc2Fact: 'Érinthető szó-súgók a mondatokban és azonnali offline nyelvtani magyarázat.',
      sc3Title: 'Cirill Azbuka betűtábla',
      sc3Desc: 'Mind a 30 szerb cirill betű, hamis barát figyelmeztetés és stúdiókiejtés.',
      sc3Badge: '04 · 30 betűs Azbuka és hamis barátok',
      sc3Fact: 'A hamis barát betűk (В, Н, Р, С, У, Х) külön jelölést és hangmintát kapnak.',
      sc4Title: 'Padeži: 7 szerb eset',
      sc4Desc: 'Alanyeset, birtokos, részes és mind a 7 eset célzott gyakorlattal és puskázóval.',
      sc4Badge: '05 · Mind a 7 szerb eset',
      sc4Fact: 'Kérdezőszavak, elöljárók és 56 célzott ekavica mondatgyakorlat egy helyen.',
      sc5Title: 'Szótáram: 1 289 szó',
      sc5Desc: 'Kereshető offline szótár 16 témával, ragozással és mindkét írásmóddal.',
      sc5Badge: '06 · 1 289 kereshető szó',
      sc5Fact: 'Minden főnév és melléknév latin + cirill alakban, példamondattal és hanggal.',
      sc6Title: 'Gyakorló Központ',
      sc6Desc: 'Villámkvíz, hibajavítás, élő mondatépítő és hallásgyakorlás egy helyen.',
      sc6Badge: '07 · Villámkvíz és beszédgyakorlás',
      sc6Fact: 'Kötetlen gyors edzésformák: villámkvíz, mondatkirakó és hibajavító.',
      sc7Title: 'Napi széria, trófeák és Branko',
      sc7Desc: 'Heti és havi széria-naptár fagyasztással, 3 napi küldetés és 25 Branko kinézet.',
      sc7Badge: '08 · Profil, barátok és ruhatár',
      sc7Fact: 'Öltöztesd Brankót a 25 elérhető kinézetbe és mentsd a szériád fagyasztással.',
      regionsHeading: 'Negyven egység Szerbián át',
      regionsSub: 'Minden negyedik egység új szerbiai tájegységre visz Belgrádtól Niš erődjéig, cirill csillagképekkel kísérve.',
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
      cap0Title: '100% repülőgép mód',
      cap0Desc: 'Minden lecke, 1 288 példamondat és a 9 000+ MP3 hang fájlként a telefonodon fut, mobilnet nélkül.',
      cap1Title: '30 Azbuka + Cirill ⇄ Latin',
      cap1Desc: '5 modulos cirill gyorstréner hamis barát betűkkel, egy kattintásos írásmódváltással minden gyakorlatnál.',
      cap2Title: '7 Padeži eset + szó-súgók',
      cap2Desc: '56 célzott esetragozási feladat, 667 főnév ragozása és 2 520 beszélt nyelvi szó-súgó közvetlenül a mondatokban.',
      cap3Title: '64 kérdéses szintfelmérő',
      cap3Desc: '4 ágú diagnosztikai teszt kezdőtől B2-ig, plusz napi 5 ingyenes szerepjáték üzenet.',
      venuesHeading: '10 belgrádi szerepjáték',
      venuesSub: 'Gyakorolj pincérrel, pékkel, taxissal vagy gyógyszerésszel 3 küldetésen át interaktív szerepjátékkal és offline döntési fával.',
      v0Name: 'Skadarlija Kávézó',
      v1Name: 'Dorćol Pékség',
      v2Name: 'Kalenić Piac',
      v3Name: 'Hotel Moskva',
      v4Name: 'Belgrádi Taxi',
      v5Name: 'Dorćol Gyógyszertár',
      v6Name: 'Skadarlija Étterem',
      v7Name: 'BAS Buszpályaudvar',
      v8Name: 'Knez Mihailova Butik',
      v9Name: 'Kalemegdan Turistainfó',
      pricingHeading: 'Ingyen végigjátszható',
      pricingSub: 'Mind a 40 egység, 1 140 lecke és a 9 000+ hang ingyenes, nulla reklámmal. A PRO csak az extrákat nyitja.',
      freeLabel: 'Ingyenes',
      freePrice: '0 Ft',
      freePeriod: 'örökre',
      freeLi1: 'Mind a 40 egység (A1–B2), 260 csomópont és 1 140 lecke',
      freeLi2: 'Teljes 1 289 szótári szó, 9 000+ hang és offline mód',
      freeLi3: '30 betűs Azbuka és 7 esetű Padeži gyorstrénerek',
      freeLi4: 'Napi 5 ingyenes szerepjáték üzenet + offline döntési fa',
      freeLi5: '14 Branko kinézet (8 ingyenes + 6 mérföldkő) és nulla reklám',
      freeCta: 'Letöltés ingyen',
      proLabel: 'Serbio PRO',
      proPrice: '18 990 Ft',
      proPeriod: '/ év (~1 580 Ft/hó · 7 nap ingyen)',
      proLi1: 'Korlátlan szerepjáték mind a 10 belgrádi helyszínen',
      proLi2: 'Részletes nyelvtani hibaelemzés lecke közben',
      proLi3: 'Végtelen szív megszakítás nélküli gyakorláshoz',
      proLi4: 'Mind a 25 Branko ruhatár kinézet (+11 PRO) és arany jelvény',
      proLi5: 'Havi (3 190 Ft) vagy örökös (31 990 Ft) csomag is elérhető',
      proCta: 'Indulás 7 nap ingyen',
      faqHeading: 'Gyakori kérdések',
      faqSub: 'Minden, amit az indulás előtt érdemes tudni a Serbióról.',
      faq1Q: 'Tényleg működik internet és mobilnet nélkül?',
      faq1A: 'Igen. Mind az 1 140 lecke, az 1 289 szótári szó, az 1 288 példamondat, a 9 000+ előre felvett szerb MP3 hang, az Azbuka és Padeži trénerek, valamint a szabályalapú nyelvtani magyarázatok is helyben, repülőgép üzemmódban futnak.',
      faq2Q: 'Meg kell tanulnom a cirill betűket az induláshoz?',
      faq2A: 'Nem kötelező. A felső sávban egyetlen koppintással válthatsz latin és cirill írásmód között bármikor, amikor pedig kedved van hozzá, az 5 modulos Azbuka gyorstréner megtanítja mind a 30 betűt.',
      faq3Q: 'Mi van, ha már tudok egy kicsit szerbül?',
      faq3A: 'Indításkor elvégezheted a 4 ágú, 64 kérdéses diagnosztikai szintfelmérőt, amely automatikusan feloldja a megfelelő kezdőegységet A1 és B2 között.',
      faq4Q: 'Valóban végigjátszható a tananyag fizetés nélkül?',
      faq4A: 'Igen. Mind a 40 egység és az 1 140 lecke teljesen ingyenes, napi 5 szerepjáték-üzenettel és hirdetések nélkül. A Serbio PRO csak a korlátlan szerepjátékhoz, a részletes nyelvtani elemzéshez, a végtelen szívhez és az exkluzív Branko kinézetekhez kell.',
      faq5Q: 'Milyen telefonokra érhető el a Serbio?',
      faq5A: 'Androidra közvetlenül a Google Play Áruházból tölthető le, és magyar, angol vagy orosz felülettel is használható.',
      ctaHeading: 'Kezdj el ma szerbül beszélni',
      ctaDesc: 'Töltsd le ingyen a Google Play Áruházból: 40 egység, 9 000+ hang és 10 belgrádi szerepjáték vár, hirdetések nélkül.',
      footerTag: 'Serbio',
      footerNote: 'Offline szerb nyelvtanuló mobilapp',
      footerPlay: 'Google Play Áruház',
      footerPrivacy: 'Adatvédelmi Tájékoztató',
      footerTerms: 'Felhasználási Feltételek',
      footerCopy: '© 2026 Serbio. Minden jog fenntartva.',
      footerLangNote: 'Magyar · English · Русский'
    },
    en: {
      metaTitle: 'Serbio: Learn Serbian Offline | 1,140 Lessons, 9,000+ Voices, 10 Roleplays',
      metaDesc: 'Learn Serbian completely offline with zero ads: 40 A1–B2 units, 1,140 lessons, 1,289 words, 9,000+ native MP3s, Azbuka & Padeži trainers, and 10 Belgrade roleplay scenarios.',
      skipLink: 'Skip to content',
      navScreens: 'Screenshots',
      navRegions: 'Regions',
      navVenues: 'Venues',
      navPricing: 'Pricing',
      navFaq: 'FAQ',
      navDownload: 'Download',
      heroTitle: ['Learn Serbian,', 'even offline.'],
      heroLead: 'Full A1–B2 offline course: 40 units, 1,140 lessons, 1,289 words, and 9,000+ native recordings, Cyrillic and Latin side by side, zero ads.',
      ctaPrimary: 'Download on Google Play',
      heroAudioLat: 'Sample: „Zdravo!”',
      heroAudioCyr: 'Audio: „Здраво!”',
      mUnits: 'units',
      mLessons: 'lessons',
      mWords: 'words',
      mVoices: 'voices',
      screensHeading: 'Look inside the app',
      screensSub: 'Real Serbio screens from the Kalemegdan learning path to live speaking practice. Tap any module.',
      sc0Title: 'Winding Learning Path',
      sc0Desc: '40 units, 260 nodes, 80 Branko stations, and instant Cyrillic/Latin switching.',
      sc0Badge: '01 · Belgrade, Kalemegdan',
      sc0Fact: 'Switch between Latin and Cyrillic anytime right from the top bar.',
      sc1Title: 'Word Cards & 9,000+ Voices',
      sc1Desc: '1,289 declined words, 0.7× slow playback, and 1,288 real Serbian sentences.',
      sc1Badge: '02 · Lexicon & Studio Audio',
      sc1Fact: 'Every word and sentence plays offline from locally bundled MP3 audio.',
      sc2Title: 'Matching & Dynamic Quizzes',
      sc2Desc: 'Word matching, fill-in-the-blank drills, 2,520 spoken word hints, and combo streaks.',
      sc2Badge: '03 · Context Quizzes',
      sc2Fact: 'Tap any word inside an exercise for instant spoken hints and offline grammar help.',
      sc3Title: 'Cyrillic Azbuka Chart',
      sc3Desc: 'All 30 Serbian Cyrillic letters with false-friend alerts and native audio.',
      sc3Badge: '04 · 30-Letter Azbuka Table',
      sc3Fact: 'False friends like В, Н, Р, С, У, Х are highlighted with real examples and audio.',
      sc4Title: 'Padeži: 7 Serbian Cases',
      sc4Desc: 'Nominative, Genitive, Dative, and all 7 cases with drills and cheat sheet.',
      sc4Badge: '05 · All 7 Grammatical Cases',
      sc4Fact: 'Question words, endings, and 56 targeted ekavica case drills in one hub.',
      sc5Title: 'My Dictionary: 1,289 Words',
      sc5Desc: 'Searchable offline lexicon across 16 topics with Cyrillic, Latin, and audio.',
      sc5Badge: '06 · 1,289 Offline Entries',
      sc5Fact: 'Every word includes Latin & Cyrillic spellings, declensions, and native speech.',
      sc6Title: 'Practice Hub',
      sc6Desc: 'Lightning quiz, mistake review, live speaking, and sentence builder in one place.',
      sc6Badge: '07 · Blitz & Speaking Drills',
      sc6Fact: 'Quick practice drills for speaking, sentence structure, and mistake cleanup.',
      sc7Title: 'Streaks, Quests & Branko',
      sc7Desc: 'Monthly streak calendar with freezes, 3 daily quests, and 25 Branko outfits.',
      sc7Badge: '08 · Profile & Wardrobe',
      sc7Fact: 'Collect milestone Branko looks for trophies and sync streaks with friends.',
      regionsHeading: 'Forty units across Serbia',
      regionsSub: 'Every four units take you to a new landscape from Belgrade to Niš Fortress with floating Cyrillic stars.',
      r0Desc: 'Greetings, coffee, numbers',
      r1Desc: 'Family, telling time, dining',
      r2Desc: 'Transit, past tense (Perfekat)',
      r3Desc: 'Markets, prices, adjectives',
      r4Desc: 'Travel, stays, future tense',
      r5Desc: 'Opinions, health, stories',
      r6Desc: 'Work, errands, all 7 cases',
      r7Desc: 'Conditionals and verb pairs',
      r8Desc: 'Debates, news, local idioms',
      r9Desc: 'Everyday slang and clitics',
      cap0Title: '100% airplane mode',
      cap0Desc: 'Every lesson, 1,288 example sentences, and all 9,000+ MP3 voices run locally with zero roaming.',
      cap1Title: '30 Azbuka + Cyrillic ⇄ Latin',
      cap1Desc: '5-module Cyrillic trainer with false-friend drills and one-tap script toggling across every task.',
      cap2Title: '7 Padeži cases + word hints',
      cap2Desc: '56 case-declension drills, 667 declined nouns, and 2,520 in-sentence spoken word hints.',
      cap3Title: '64-question placement test',
      cap3Desc: '4-branch CEFR diagnostic test from beginner to B2, plus 5 free roleplay messages daily.',
      venuesHeading: '10 Belgrade roleplay scenarios',
      venuesSub: 'Chat with a waiter, baker, taxi driver, or pharmacist through 3 real-world missions, with offline tree fallback.',
      v0Name: 'Skadarlija Café',
      v1Name: 'Dorćol Bakery',
      v2Name: 'Kalenić Market',
      v3Name: 'Hotel Moskva',
      v4Name: 'Belgrade Taxi',
      v5Name: 'Dorćol Pharmacy',
      v6Name: 'Skadarlija Restaurant',
      v7Name: 'BAS Bus Station',
      v8Name: 'Knez Mihailova Boutique',
      v9Name: 'Kalemegdan Info',
      pricingHeading: 'Free from start to finish',
      pricingSub: 'All 40 units, 1,140 lessons, and 9,000+ studio voices stay free with zero ads. PRO unlocks extra perks.',
      freeLabel: 'Free',
      freePrice: '€0',
      freePeriod: 'forever',
      freeLi1: 'All 40 units (A1–B2), 260 nodes, and 1,140 lessons',
      freeLi2: 'Full 1,289-word dictionary, 9,000+ voices, and offline mode',
      freeLi3: '30-letter Azbuka & 7-case Padeži rapid trainers',
      freeLi4: '5 daily roleplay messages + full offline dialogue trees',
      freeLi5: '14 Branko outfits (8 free + 6 milestone) and zero ads',
      freeCta: 'Download Free',
      proLabel: 'Serbio PRO',
      proPrice: '€47.99',
      proPeriod: '/ year (~€3.99/mo · 7 days free)',
      proLi1: 'Unlimited roleplay across all 10 Belgrade venues',
      proLi2: 'Detailed grammar breakdown on exercise answers',
      proLi3: 'Unlimited hearts for non-stop practice sessions',
      proLi4: 'All 25 Branko outfits (+11 PRO) and gold profile badge',
      proLi5: 'Monthly (€7.99) or Lifetime (€79.99) plans also available',
      proCta: 'Start 7-day Free Trial',
      faqHeading: 'Frequently asked questions',
      faqSub: 'Everything worth knowing before downloading Serbio.',
      faq1Q: 'Does Serbio really work without internet or mobile data?',
      faq1A: 'Yes. All 1,140 lessons, 1,289 dictionary words, 1,288 sentences, 9,000+ Serbian studio MP3 clips, Azbuka & Padeži trainers, and rule-based grammar notes run completely offline.',
      faq2Q: 'Do I have to learn Cyrillic before starting?',
      faq2A: 'No. Toggle Latin and Cyrillic at any time with one tap, and master the 30-letter Azbuka whenever you are ready.',
      faq3Q: 'What if I already speak a little Serbian?',
      faq3A: 'Take the 4-branch, 64-question placement test right after install to jump straight to your CEFR starting unit between A1 and B2.',
      faq4Q: 'Can I complete the whole A1–B2 course without paying?',
      faq4A: 'Yes. All 40 units and 1,140 lessons are free with 5 roleplay messages per day and zero ads. Serbio PRO only unlocks unlimited roleplay, detailed grammar analysis, infinite hearts, and PRO outfits.',
      faq5Q: 'Which phones run Serbio?',
      faq5A: 'Available on Android via Google Play Store with English, Hungarian, and Russian app interfaces.',
      ctaHeading: 'Start speaking Serbian today',
      ctaDesc: 'Download free on Google Play: 40 units, 9,000+ voices, and 10 Belgrade roleplay scenarios waiting without ads.',
      footerTag: 'Serbio',
      footerNote: 'Offline Serbian language app',
      footerPlay: 'Google Play Store',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerCopy: '© 2026 Serbio. All rights reserved.',
      footerLangNote: 'Magyar · English · Русский'
    },
    ru: {
      metaTitle: 'Serbio: Учи сербский офлайн | 1 140 уроков, 9 000+ аудио и 10 сцен',
      metaDesc: 'Учи сербский без сети и рекламы: 40 модулей A1–B2, 1 140 уроков, 1 289 слов, 9 000+ студийных MP3, тренажёры Азбуки и падежей Padeži, 10 ролевых сцен Белграда.',
      skipLink: 'Перейти к содержанию',
      navScreens: 'Экраны',
      navRegions: 'Регионы',
      navVenues: 'Локации',
      navPricing: 'Тарифы',
      navFaq: 'Вопросы',
      navDownload: 'Скачать',
      heroTitle: ['Говори по-сербски,', 'даже без сети.'],
      heroLead: 'Полный офлайн-курс A1–B2: 40 модулей, 1 140 уроков, 1 289 слов и 9 000+ студийных записей, кириллица и латиница наравне, без рекламы.',
      ctaPrimary: 'Скачать в Google Play',
      heroAudioLat: 'Пример: „Zdravo!”',
      heroAudioCyr: 'Аудио: „Здраво!”',
      mUnits: 'модулей',
      mLessons: 'уроков',
      mWords: 'слов',
      mVoices: 'аудиозаписей',
      screensHeading: 'Загляни внутрь приложения',
      screensSub: 'Реальные экраны Serbio от тропы по Калемегдану до тренировки произношения. Нажми на любой раздел.',
      sc0Title: 'Интерактивная карта уроков',
      sc0Desc: '40 модулей, 260 станций, 80 точек Бранко и мгновенное переключение алфавитов.',
      sc0Badge: '01 · Белград, Калемегдан',
      sc0Fact: 'Переключайся между латиницей и кириллицей одним касанием прямо во время урока.',
      sc1Title: 'Карточки слов и 9 000+ аудио',
      sc1Desc: '1 289 слов со склонениями, замедлением 0.7× и 1 288 живыми примерами.',
      sc1Badge: '02 · Словарь и студийная озвучка',
      sc1Fact: 'Каждое слово и фраза звучат локально из встроенных MP3-файлов без роуминга.',
      sc2Title: 'Подбор пар и живые квизы',
      sc2Desc: 'Динамические упражнения, 2 520 речевых подсказок и бонусы за серию ответов.',
      sc2Badge: '03 · Интерактивные квизы',
      sc2Fact: 'Нажми на любое слово в задании для мгновенной подсказки и разбора грамматики.',
      sc3Title: 'Таблица Азбуки (30 букв)',
      sc3Desc: 'Все 30 сербских букв, подсказки по ложным друзьям и озвучка каждой буквы.',
      sc3Badge: '04 · Азбука и ложные друзья',
      sc3Fact: 'Ложные друзья (В, Н, Р, С, У, Х) выделены отдельно с примерами и звуком.',
      sc4Title: 'Padeži: 7 сербских падежей',
      sc4Desc: 'Именительный, родительный, дательный и остальные падежи с подсказками.',
      sc4Badge: '05 · Все 7 сербских падежей',
      sc4Fact: 'Вопросы падежей, окончания и 56 упражнений на экавице со шпаргалкой.',
      sc5Title: 'Мой словарь: 1 289 слов',
      sc5Desc: 'Офлайн-словарь по 16 темам со склонениями, кириллицей, латиницей и звуком.',
      sc5Badge: '06 · 1 289 слов в словаре',
      sc5Fact: 'Каждая карточка содержит латиницу, кириллицу, примеры и студийную озвучку.',
      sc6Title: 'Центр практики',
      sc6Desc: 'Блиц-квиз, работа над ошибками, конструктор фраз и разговорная практика.',
      sc6Badge: '07 · Блиц-квиз и разговорная практика',
      sc6Fact: 'Быстрые тренировки произношения, порядка слов и повторения ошибок.',
      sc7Title: 'Ударный режим и Бранко',
      sc7Desc: 'Календарь ударных серий с заморозками, 3 ежедневных задания и 25 образов Бранко.',
      sc7Badge: '08 · Профиль и гардероб',
      sc7Fact: 'Открывай награды, наряжай Бранко в 25 костюмов и соревнуйся с друзьями.',
      regionsHeading: 'Сорок модулей по Сербии',
      regionsSub: 'Каждые четыре модуля открывают новый регион от Белграда до крепости Ниш со звёздной кириллицей.',
      r0Desc: 'Приветствия, кафе, числа',
      r1Desc: 'Семья, время, ресторан',
      r2Desc: 'Транспорт, прошедшее время',
      r3Desc: 'Рынок, цены, прилагательные',
      r4Desc: 'Поездки, жильё, будущее время',
      r5Desc: 'Мнение, здоровье, рассказы',
      r6Desc: 'Работа, дела, все 7 падежей',
      r7Desc: 'Условное наклонение и виды глаголов',
      r8Desc: 'Дискуссии, новости, идиомы',
      r9Desc: 'Разговорный сленг и клитики',
      cap0Title: '100% авиарежим',
      cap0Desc: 'Все уроки, 1 288 примеров и 9 000+ MP3-записей хранятся на телефоне и работают без интернета.',
      cap1Title: '30 букв + Кириллица ⇄ Латиница',
      cap1Desc: '5-модульный тренажёр сербской Азбуки и мгновенная смена письменности в каждом задании.',
      cap2Title: '7 падежей + 2 520 подсказок',
      cap2Desc: '56 упражнений на падежи Padeži, 667 существительных со склонениями и живые подсказки.',
      cap3Title: 'Входной тест из 64 вопросов',
      cap3Desc: '4-ветвистая диагностика от A1 до B2 и по 5 бесплатных ролевых сообщений каждый день.',
      venuesHeading: '10 ролевых сцен Белграда',
      venuesSub: 'Тренируйся с официантом, пекарем, таксистом или фармацевтом через 3 миссии в ролевой игре и офлайн-сценарии.',
      v0Name: 'Кафе Скадарлия',
      v1Name: 'Пекарня Дорчол',
      v2Name: 'Рынок Каленич',
      v3Name: 'Отель Москва',
      v4Name: 'Такси Белграда',
      v5Name: 'Аптека Дорчол',
      v6Name: 'Ресторан Скадарлия',
      v7Name: 'Автовокзал BAS',
      v8Name: 'Бутик Кнез Михайлова',
      v9Name: 'Инфоцентр Калемегдан',
      pricingHeading: 'Весь курс бесплатен',
      pricingSub: 'Все 40 модулей, 1 140 уроков и 9 000+ студийных записей открыты бесплатно и без рекламы.',
      freeLabel: 'Бесплатно',
      freePrice: '0 ₽',
      freePeriod: 'навсегда',
      freeLi1: 'Все 40 модулей (A1–B2), 260 станций и 1 140 уроков',
      freeLi2: 'Полный словарь (1 289 слов), 9 000+ аудио и офлайн',
      freeLi3: 'Тренажёры Азбуки (30 букв) и Padeži (7 падежей)',
      freeLi4: '5 бесплатных ролевых сообщений в день + офлайн-сценарии',
      freeLi5: '14 образов Бранко (8 базовых + 6 за трофеи) без рекламы',
      freeCta: 'Скачать бесплатно',
      proLabel: 'Serbio PRO',
      proPrice: '4 790 ₽',
      proPeriod: '/ год (~399 ₽/мес · 7 дней бесплатно)',
      proLi1: 'Безлимитные ролевые игры во всех 10 локациях Белграда',
      proLi2: 'Подробный разбор ошибок грамматики прямо в уроках',
      proLi3: 'Бесконечные сердца для занятий без пауз',
      proLi4: 'Все 25 образов Бранко (+11 PRO) и золотой значок',
      proLi5: 'Также доступны месяц (790 ₽) и навсегда (7 990 ₽)',
      proCta: 'Начать 7 дней бесплатно',
      faqHeading: 'Частые вопросы',
      faqSub: 'Главное, что стоит знать перед установкой Serbio.',
      faq1Q: 'Приложение правда работает без мобильного интернета?',
      faq1A: 'Да. Все 1 140 уроков, словарь, 1 288 предложений, 9 000+ MP3-записей и тренажёры Азбуки и Padeži запускаются полностью локально в авиарежиме.',
      faq2Q: 'Нужно ли учить кириллицу до начала занятий?',
      faq2A: 'Нет. В любой момент можно переключиться между латиницей и кириллицей одним тапом, а тренажёр Азбуки научит всем 30 буквам.',
      faq3Q: 'А если я уже немного знаю сербский?',
      faq3A: 'Пройди 4-ветвистый тест из 64 вопросов: приложение сразу откроет твой точный уровень от A1 до B2.',
      faq4Q: 'Можно ли пройти весь курс без подписки?',
      faq4A: 'Да, все 40 модулей A1–B2, аудиозаписи и ежедневные 5 ролевых сообщений полностью бесплатны. PRO открывает только безлимитные ролевые игры, подробный разбор грамматики, бесконечные сердца и PRO-образы.',
      faq5Q: 'На каких устройствах работает Serbio?',
      faq5A: 'Доступно для Android в Google Play на русском, венгерском и английском языках.',
      ctaHeading: 'Заговори по-сербски уже сегодня',
      ctaDesc: 'Скачай бесплатно в Google Play: 40 модулей, 9 000+ аудио и 10 ролевых сцен Белграда без рекламы.',
      footerTag: 'Serbio',
      footerNote: 'Офлайн-приложение для сербского языка',
      footerPlay: 'Google Play',
      footerPrivacy: 'Политика конфиденциальности',
      footerTerms: 'Условия использования',
      footerCopy: '© 2026 Serbio. Все права защищены.',
      footerLangNote: 'Magyar · English · Русский'
    }
  };

  const SCREENS = [
    {
      disc: 'disc-blue',
      src: 'assets/img/screens/path.webp',
      enSrc: 'assets/img/screens/path-en.webp',
      ruSrc: 'assets/img/screens/path-ru.webp',
      badgeKey: 'sc0Badge',
      factKey: 'sc0Fact'
    },
    {
      disc: 'disc-sky',
      src: 'assets/img/screens/word.webp',
      enSrc: 'assets/img/screens/word-en.webp',
      ruSrc: 'assets/img/screens/word-ru.webp',
      badgeKey: 'sc1Badge',
      factKey: 'sc1Fact'
    },
    {
      disc: 'disc-teal',
      src: 'assets/img/screens/quiz.webp',
      enSrc: 'assets/img/screens/quiz-en.webp',
      ruSrc: 'assets/img/screens/quiz-ru.webp',
      badgeKey: 'sc2Badge',
      factKey: 'sc2Fact'
    },
    {
      disc: 'disc-violet',
      src: 'assets/img/screens/azbuka.webp',
      enSrc: 'assets/img/screens/azbuka-en.webp',
      ruSrc: 'assets/img/screens/azbuka-ru.webp',
      badgeKey: 'sc3Badge',
      factKey: 'sc3Fact'
    },
    {
      disc: 'disc-teal',
      src: 'assets/img/screens/padezi.webp',
      enSrc: 'assets/img/screens/padezi-en.webp',
      ruSrc: 'assets/img/screens/padezi-ru.webp',
      badgeKey: 'sc4Badge',
      factKey: 'sc4Fact'
    },
    {
      disc: 'disc-blue',
      src: 'assets/img/screens/words.webp',
      enSrc: 'assets/img/screens/words-en.webp',
      ruSrc: 'assets/img/screens/words-ru.webp',
      badgeKey: 'sc5Badge',
      factKey: 'sc5Fact'
    },
    {
      disc: 'disc-amber',
      src: 'assets/img/screens/practice.webp',
      enSrc: 'assets/img/screens/practice-en.webp',
      ruSrc: 'assets/img/screens/practice-ru.webp',
      badgeKey: 'sc6Badge',
      factKey: 'sc6Fact'
    },
    {
      disc: 'disc-slate',
      src: 'assets/img/screens/profile.webp',
      enSrc: 'assets/img/screens/profile-en.webp',
      ruSrc: 'assets/img/screens/profile-ru.webp',
      badgeKey: 'sc7Badge',
      factKey: 'sc7Fact'
    }
  ];

  const VENUES = [
    {
      nameKey: 'v0Name', meta: 'Marko · A1',
      npcLat: 'Dobar dan! Izvolite, šta želite da popijete?',
      npcCyr: 'Добар дан! Изволите, шта желите да попијете?',
      userLat: 'Molim vas jednu kafu sa mlekom i kiselu vodu!',
      userCyr: 'Молим вас једну кафу са млеком и киселу воду!',
      missions: {
        hu: ['Tejeskávé rendelése', 'Ásványvíz kérése', 'Számla kérése'],
        en: ['Order coffee with milk', 'Ask for sparkling water', 'Request the bill'],
        ru: ['Заказать кофе с молоком', 'Попросить минералку', 'Попросить счёт']
      }
    },
    {
      nameKey: 'v1Name', meta: 'Vesna · A1',
      npcLat: 'Dobro jutro! Šta ćemo danas iz rerne?',
      npcCyr: 'Добро јутро! Шта ћемо данас из рерне?',
      userLat: 'Jedan topao burek sa mesom i jogurt, molim.',
      userCyr: 'Један топао бурек са месом и јогурт, молим.',
      missions: {
        hu: ['Húsos burek rendelése', 'Ivójoghurt választása', 'Készpénzes fizetés'],
        en: ['Order meat burek', 'Pick drinking yogurt', 'Pay at the counter'],
        ru: ['Заказать бурек с мясом', 'Выбрать йогурт', 'Оплатить заказ']
      }
    },
    {
      nameKey: 'v2Name', meta: 'Dragan · A2',
      npcLat: 'Izvolite komšija, sveže jagode i sir sa sela!',
      npcCyr: 'Изволите комшија, свеже јагоде и сир са села!',
      userLat: 'Koliko košta kilo paradajza? Dajte mi pola kila.',
      userCyr: 'Колико кошта кило парадајза? Дајте ми пола кила.',
      missions: {
        hu: ['Kilós ár kérdezése', 'Súly kérése (pola kila)', 'Alkudozás piacon'],
        en: ['Ask price per kilo', 'Order by weight', 'Friendly market haggle'],
        ru: ['Узнать цену за кило', 'Взять полкило', 'Поторговаться на рынке']
      }
    },
    {
      nameKey: 'v3Name', meta: 'Stefan · A2',
      npcLat: 'Dobro došli u Hotel Moskva! Imate li rezervaciju?',
      npcCyr: 'Добро дошли у Хотел Москва! Имате ли резервацију?',
      userLat: 'Da, rezervisao sam sobu za tri noći.',
      userCyr: 'Да, резервисао сам собу за три ноћи.',
      missions: {
        hu: ['Szobafoglalás egyeztetés', 'Wi-Fi és reggeli kérdés', 'Késői kijelentkezés'],
        en: ['Confirm hotel booking', 'Ask Wi-Fi & breakfast', 'Request late checkout'],
        ru: ['Подтвердить бронь', 'Спросить о Wi-Fi и завтраке', 'Поздний выезд']
      }
    },
    {
      nameKey: 'v4Name', meta: 'Nemanja · A1',
      npcLat: 'Gde idemo danas? Do Kalemegdana ili Slavije?',
      npcCyr: 'Где идемо данас? До Калемегдана или Славије?',
      userLat: 'Do Kalemegdana, molim vas. Koliko traje vožnja?',
      userCyr: 'До Калемегдана, молим вас. Колико траје вожња?',
      missions: {
        hu: ['Cím megadása', 'Menetidő és tarifa', 'Kártyás fizetés kérdése'],
        en: ['Give destination', 'Ask duration & fare', 'Check card payment'],
        ru: ['Назвать адрес', 'Время и цена поездки', 'Оплата картой']
      }
    },
    {
      nameKey: 'v5Name', meta: 'Jelena · A1',
      npcLat: 'Dobar dan, kako mogu da vam pomognem?',
      npcCyr: 'Добар дан, како могу да вам помогнем?',
      userLat: 'Boli me glava, treba mi nešto za bolove.',
      userCyr: 'Боли ме глава, треба ми нешто за болове.',
      missions: {
        hu: ['Fejfájás jelzése', 'Adagolás kérdezése', 'Allergia egyeztetés'],
        en: ['Describe headache', 'Ask dosage advice', 'Mention allergies'],
        ru: ['Описать симптомы', 'Уточнить дозировку', 'Сказать об аллергии']
      }
    },
    {
      nameKey: 'v6Name', meta: 'Goran · A2',
      npcLat: 'Dobro veče! Sto za dvoje pored muzike?',
      npcCyr: 'Добро вече! Сто за двоје поред музике?',
      userLat: 'Da, hvala! Šta preporučujete za večeru?',
      userCyr: 'Да, хвала! Шта препоручујете за вечеру?',
      missions: {
        hu: ['Asztalfoglalás', 'Séfajánlat kérése', 'Allergén egyeztetés'],
        en: ['Book a table for two', 'Ask house specialty', 'Check ingredients'],
        ru: ['Занять столик на двоих', 'Рекомендация шефа', 'Проверить состав']
      }
    },
    {
      nameKey: 'v7Name', meta: 'Milica · A1',
      npcLat: 'Koji grad vam treba i u koliko sati?',
      npcCyr: 'Који град вам треба и у koliko сати?',
      userLat: 'Jednu povratnu kartu za Novi Sad, kada kreće?',
      userCyr: 'Једну повратну карту за Нови Сад, када креће?',
      missions: {
        hu: ['Menetjegy Újvidékre', 'Peron szám kérdezése', 'Indulási idő'],
        en: ['Buy Novi Sad ticket', 'Ask platform number', 'Check departure time'],
        ru: ['Билет до Нови-Сада', 'Узнать платформу', 'Время отправления']
      }
    },
    {
      nameKey: 'v8Name', meta: 'Ana · A2',
      npcLat: 'Izvolite, tražite li određenu veličinu ili boju?',
      npcCyr: 'Изволите, тражите ли одређену величину или боју?',
      userLat: 'Mogu li da probam ovu jaknu u plavoj boji?',
      userCyr: 'Могу ли да пробам ову јакну у плавој боји?',
      missions: {
        hu: ['Méret és szín kérése', 'Próbafülke használata', 'Fizetés és csere'],
        en: ['Ask size and color', 'Try it on', 'Exchange / payment'],
        ru: ['Выбрать размер и цвет', 'Попросить примерить', 'Оплата и возврат']
      }
    },
    {
      nameKey: 'v9Name', meta: 'Luka · A1',
      npcLat: 'Zdravo! Koje znamenitosti želite da vidite?',
      npcCyr: 'Здраво! Које знаменитости желите да видите?',
      userLat: 'Kako da stignem do Hrama Svetog Save odavde?',
      userCyr: 'Како да стигнем до Храма Светог Саве одавде?',
      missions: {
        hu: ['Útvonal kérdezése', 'Nyitvatartás', 'Helyi tipp kérése'],
        en: ['Ask directions', 'Check opening hours', 'Get local tip'],
        ru: ['Спросить дорогу', 'Часы работы', 'Совет от местного']
      }
    }
  ];

  let lang = 'hu';
  let scriptMode = 'lat';
  let activeScreenIdx = 0;
  let activeVenueIdx = 0;
  let reelIndex = 0;
  let activeAudio = null;

  const badgeText = () => ({ hu: 'küldetés', en: 'missions', ru: 'миссии' }[lang] || 'küldetés');

  function playSample(src, btnEl) {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    document.querySelectorAll('.audio-hero-btn.is-playing').forEach((n) => n.classList.remove('is-playing'));

    const audio = new Audio(src);
    activeAudio = audio;
    if (btnEl) btnEl.classList.add('is-playing');

    audio.addEventListener('ended', () => {
      if (btnEl) btnEl.classList.remove('is-playing');
    });

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (btnEl) btnEl.classList.remove('is-playing');
      });
    }
  }

  function renderScreen(idx, animate) {
    activeScreenIdx = idx;
    const item = SCREENS[idx];
    if (!item) return;

    document.querySelectorAll('.screen-tab').forEach((tab, i) => {
      const on = i === idx;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });

    const disc = document.getElementById('screen-disc');
    if (disc) {
      disc.className = `screen-disc ${item.disc}`;
    }

    const img = document.getElementById('active-screen-img');
    if (img) {
      const nextSrc = lang === 'ru' ? item.ruSrc : (lang === 'en' ? item.enSrc : item.src);
      if (animate) {
        img.classList.remove('is-swapping');
        void img.offsetWidth;
        img.classList.add('is-swapping');
      }
      img.src = nextSrc;
    }

    const badge = document.getElementById('active-screen-badge');
    const fact = document.getElementById('active-screen-fact');
    const dict = I18N[lang];
    if (badge) badge.textContent = dict[item.badgeKey];
    if (fact) fact.textContent = dict[item.factKey];
  }

  function renderVenue(idx) {
    activeVenueIdx = idx;
    const v = VENUES[idx];
    if (!v) return;
    const dict = I18N[lang];

    document.querySelectorAll('.venue-chip').forEach((chip, i) => {
      const on = i === idx;
      chip.classList.toggle('is-open', on);
      chip.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    const titleEl = document.getElementById('vp-title');
    const badgeEl = document.getElementById('vp-badge');
    const npcEl = document.getElementById('vp-npc');
    const userEl = document.getElementById('vp-user');
    const m1 = document.getElementById('vp-m1');
    const m2 = document.getElementById('vp-m2');
    const m3 = document.getElementById('vp-m3');

    const levelOnly = v.meta.split('·').pop().trim();
    if (titleEl) titleEl.textContent = `${dict[v.nameKey]} · ${v.meta.split('·')[0].trim()}`;
    if (badgeEl) badgeEl.textContent = `${levelOnly} · 3 ${badgeText()}`;
    if (npcEl) {
      npcEl.textContent = scriptMode === 'cyr' ? v.npcCyr : v.npcLat;
      npcEl.style.animation = 'none';
      void npcEl.offsetWidth;
      npcEl.style.animation = 'chatPop 280ms var(--ease-expo)';
    }
    if (userEl) {
      userEl.textContent = scriptMode === 'cyr' ? v.userCyr : v.userLat;
      userEl.style.animation = 'none';
      void userEl.offsetWidth;
      userEl.style.animation = 'chatPop 360ms var(--ease-expo)';
    }
    const ms = v.missions[lang] || v.missions.hu;
    if (m1) m1.textContent = ms[0];
    if (m2) m2.textContent = ms[1];
    if (m3) m3.textContent = ms[2];
  }

  function applyScript() {
    document.querySelectorAll('[data-lat][data-cyr]').forEach((el) => {
      el.textContent = scriptMode === 'cyr' ? el.getAttribute('data-cyr') : el.getAttribute('data-lat');
    });
    const heroLbl = document.getElementById('hero-audio-label');
    if (heroLbl) {
      heroLbl.textContent = scriptMode === 'cyr' ? I18N[lang].heroAudioCyr : I18N[lang].heroAudioLat;
    }
    renderVenue(activeVenueIdx);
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
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll('[data-i18n-lines]').forEach((el) => {
      const k = el.getAttribute('data-i18n-lines');
      const lines = dict[k];
      if (!Array.isArray(lines)) return;
      el.innerHTML = lines.map((line) => `<span class="line"><span>${line}</span></span>`).join('');
    });

    document.querySelectorAll('.localize-screen').forEach((img) => {
      const nextSrc = img.getAttribute(`data-${nextLang}`) || img.getAttribute('data-hu');
      if (nextSrc && img.getAttribute('src') !== nextSrc) img.src = nextSrc;
    });

    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.getAttribute('data-lang') === nextLang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    renderScreen(activeScreenIdx, false);
    applyScript();
  }

  function initCarousel() {
    const track = document.getElementById('regions-track');
    const viewport = document.getElementById('regions-viewport');
    const prev = document.getElementById('reel-prev');
    const next = document.getElementById('reel-next');
    if (!track || !viewport) return;

    function updateOffset() {
      const cards = track.querySelectorAll('.region-card');
      if (!cards.length) return;
      const cardW = cards[0].getBoundingClientRect().width + 20;
      const visible = Math.max(1, Math.floor(viewport.getBoundingClientRect().width / cardW));
      const maxIdx = Math.max(0, cards.length - visible);
      reelIndex = Math.max(0, Math.min(maxIdx, reelIndex));
      track.style.transform = `translate3d(${-Math.round(reelIndex * cardW)}px, 0, 0)`;
    }

    if (prev) prev.addEventListener('click', () => { reelIndex -= 1; updateOffset(); });
    if (next) next.addEventListener('click', () => { reelIndex += 1; updateOffset(); });
    window.addEventListener('resize', updateOffset);

    let startX = 0;
    viewport.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        reelIndex += dx < 0 ? 1 : -1;
        updateOffset();
      }
    }, { passive: true });
  }

  function initHeroParallax() {
    const stage = document.getElementById('hero-phones');
    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll('.phone-card[data-slot]'));
    const dots = Array.from(stage.querySelectorAll('.hero-dot[data-dot]'));
    const N = cards.length;
    if (!N) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = cards.findIndex((c) => c.getAttribute('data-slot') === 'center');
    if (activeIdx < 0) activeIdx = 0;
    let timer = null;

    if (!reduced) {
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty('--px', `${Math.round(nx * 14)}px`);
        stage.style.setProperty('--py', `${Math.round(ny * 10)}px`);
      });

      stage.addEventListener('pointerleave', () => {
        stage.style.setProperty('--px', '0px');
        stage.style.setProperty('--py', '0px');
      });
    }

    function syncSlots() {
      const leftIdx = (activeIdx - 1 + N) % N;
      const rightIdx = (activeIdx + 1) % N;

      cards.forEach((card, i) => {
        let slot = 'back';
        if (i === activeIdx) slot = 'center';
        else if (i === leftIdx) slot = 'left';
        else if (i === rightIdx) slot = 'right';

        card.setAttribute('data-slot', slot);
        const hidden = slot === 'back';
        card.setAttribute('aria-hidden', hidden ? 'true' : 'false');
        card.tabIndex = hidden ? -1 : 0;
      });

      dots.forEach((dot, i) => {
        const on = i === activeIdx;
        dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function goTo(nextIdx) {
      activeIdx = ((nextIdx % N) + N) % N;
      syncSlots();
    }

    function startTimer() {
      if (reduced) return;
      clearInterval(timer);
      timer = setInterval(() => goTo(activeIdx + 1), 3800);
    }

    function stopTimer() {
      clearInterval(timer);
      timer = null;
    }

    stage.addEventListener('pointerenter', stopTimer);
    stage.addEventListener('pointerleave', startTimer);
    stage.addEventListener('focusin', stopTimer);
    stage.addEventListener('focusout', startTimer);

    cards.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-slot');
        if (slot === 'right' || slot === 'left') {
          goTo(i);
          startTimer();
          return;
        }
        const key = btn.getAttribute('data-hero-swap');
        if (key === 'scenario') {
          const ven = document.getElementById('venues');
          if (ven) ven.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        const map = { path: 0, word: 1, quiz: 2, azbuka: 3, padezi: 4, words: 5, practice: 6, profile: 7 };
        if (key in map) {
          renderScreen(map[key], true);
          const sec = document.getElementById('screens');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        startTimer();
      });
    });

    syncSlots();
    startTimer();
  }

  function initCounters() {
    const nums = document.querySelectorAll('.count-num[data-target]');
    if (!nums.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    nums.forEach((el) => {
      const target = Number(el.getAttribute('data-target') || 0);
      const suffix = el.getAttribute('data-suffix') || '';
      const dur = 1100;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(target * eased);
        el.textContent = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function initReveals() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    els.forEach((e) => io.observe(e));
  }

  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const header = document.getElementById('site-header');
    if (!toggle || !drawer) return;

    function setOpen(nextOpen) {
      toggle.classList.toggle('is-open', nextOpen);
      toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      if (nextOpen) {
        drawer.removeAttribute('hidden');
      } else {
        drawer.setAttribute('hidden', '');
      }
    }

    toggle.addEventListener('click', () => {
      const isOpen = !drawer.hasAttribute('hidden');
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) setOpen(false);
    });

    document.addEventListener('click', (e) => {
      if (!drawer.hasAttribute('hidden') && header && !header.contains(e.target)) {
        setOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 767 && !drawer.hasAttribute('hidden')) setOpen(false);
    });
  }

  function init() {
    initMobileMenu();
    initReveals();
    initHeroParallax();
    initCarousel();
    initCounters();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
    });

    const heroAudioBtn = document.getElementById('hero-audio-btn');
    if (heroAudioBtn) {
      heroAudioBtn.addEventListener('click', () => {
        playSample('assets/audio/zdravo.mp3', heroAudioBtn);
      });
    }

    document.querySelectorAll('#screen-tabs .screen-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-screen') || 0);
        renderScreen(idx, true);
      });
    });

    const scrPrev = document.getElementById('screen-prev');
    const scrNext = document.getElementById('screen-next');
    if (scrPrev) scrPrev.addEventListener('click', () => renderScreen((activeScreenIdx + SCREENS.length - 1) % SCREENS.length, true));
    if (scrNext) scrNext.addEventListener('click', () => renderScreen((activeScreenIdx + 1) % SCREENS.length, true));

    document.querySelectorAll('#venues-board .venue-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const idx = Number(chip.getAttribute('data-venue') || 0);
        renderVenue(idx);
      });
    });

    applyLang('hu');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
