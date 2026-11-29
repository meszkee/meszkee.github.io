(() => {
  'use strict';

  const PHRASE_AUDIO = [
    'assets/audio/zdravo.mp3',
    'assets/audio/tok_moze_jedna_kafa_sa_mlekom_molim_vas.mp3',
    'assets/audio/tok_dobar_dan_moze_burek_sa_mesom.mp3',
    'assets/audio/koliko_kosta.mp3',
    'assets/audio/tok_beograd_je_glavni_grad_srbije.mp3',
  ];

  const QUIZ_AUDIO = 'assets/audio/tok_dobar_dan_moze_burek_sa_mesom.mp3';
  const QUIZ_OK_AUDIO = 'assets/audio/hvala_lepo.mp3';

  const REGIONS = [
    {
      img: 'assets/img/regions/belgrade-kalemegdan.webp',
      srLat: 'Beograd: Kalemegdan i Most na Adi',
      srCyr: 'Београд: Калемегдан и Мост на Ади',
      hu: { meta: 'A1 · Egység 1–4', name: 'Belgrád I: Kalemegdan & Ada-híd', desc: 'Köszönések, bemutatkozás, kávézás, számok és a tárgyeset alapjai az első élő párbeszédekkel.' },
      en: { meta: 'A1 · Units 1–4', name: 'Belgrade I: Kalemegdan & Ada Bridge', desc: 'Greetings, introductions, café orders, numbers, and accusative basics through real dialogues.' },
      ru: { meta: 'A1 · Модули 1–4', name: 'Белград I: Калемегдан и Мост на Аде', desc: 'Приветствия, знакомство, заказ кофе, числа и основы винительного падежа в живых диалогах.' },
    },
    {
      img: 'assets/img/regions/belgrade-saint-sava.webp',
      srLat: 'Beograd: Hram Svetog Save',
      srCyr: 'Београд: Храм Светог Саве',
      hu: { meta: 'A1 · Egység 5–8', name: 'Belgrád II: Szent Száva Templom', desc: 'Mindennapi igék, család, időpontok, éttermi rendelés és magabiztos kérdezés.' },
      en: { meta: 'A1 · Units 5–8', name: 'Belgrade II: Saint Sava Temple', desc: 'Everyday verbs, family, telling time, restaurant orders, and asking natural questions.' },
      ru: { meta: 'A1 · Модули 5–8', name: 'Белград II: Храм Святого Саввы', desc: 'Повседневные глаголы, семья, время, заказ в ресторане и уверенные вопросы.' },
    },
    {
      img: 'assets/img/regions/novi-sad-sunset.webp',
      srLat: 'Novi Sad: Petrovaradinska tvrđava',
      srCyr: 'Нови Сад: Петроварадинска тврђава',
      hu: { meta: 'A1–A2 · Egység 9–12', name: 'Vajdaság I: Újvidék & Pétervárad', desc: 'Belvárosi tájékozódás, közlekedés, a létige múlt ideje és határozott kifejezések.' },
      en: { meta: 'A1–A2 · Units 9–12', name: 'Vojvodina I: Novi Sad & Petrovaradin', desc: 'City navigation, transit, past tense essentials, and confident everyday expressions.' },
      ru: { meta: 'A1–A2 · Модули 9–12', name: 'Воеводина I: Нови-Сад и Петроварадин', desc: 'Ориентация в городе, транспорт, прошедшее время и уверенная бытовая речь.' },
    },
    {
      img: 'assets/img/regions/subotica-palic.webp',
      srLat: 'Subotica: Gradska kuća i Palić',
      srCyr: 'Суботица: Градска кућа и Палић',
      hu: { meta: 'A2 · Egység 13–16', name: 'Vajdaság II: Szabadka & Palics', desc: 'Piacozás, árak, melléknevek egyeztetése és vajdasági hétköznapi szituációk.' },
      en: { meta: 'A2 · Units 13–16', name: 'Vojvodina II: Subotica & Palić', desc: 'Market shopping, prices, adjective agreement, and everyday northern Serbian scenes.' },
      ru: { meta: 'A2 · Модули 13–16', name: 'Воеводина II: Суботица и Палич', desc: 'Покупки на рынке, цены, согласование прилагательных и повседневные сцены.' },
    },
    {
      img: 'assets/img/regions/drina-tara.webp',
      srLat: 'Drina i Nacionalni park Tara',
      srCyr: 'Дрина и Национални парк Тара',
      hu: { meta: 'A2 · Egység 17–20', name: 'Nyugat-Szerbia I: Drina & Tara', desc: 'Utazás, szállásfoglalás, jövő idő (Futur I) és természeti kifejezések.' },
      en: { meta: 'A2 · Units 17–20', name: 'Western Serbia I: Drina & Tara', desc: 'Travel logistics, booking stays, future tense (Futur I), and outdoor vocabulary.' },
      ru: { meta: 'A2 · Модули 17–20', name: 'Западная Сербия I: Дрина и Тара', desc: 'Путешествия, бронирование жилья, будущее время и лексика о природе.' },
    },
    {
      img: 'assets/img/regions/zlatibor-night.webp',
      srLat: 'Zlatibor: Borove šume i visovi',
      srCyr: 'Златибор: Борове шуме и висови',
      hu: { meta: 'B1 · Egység 21–24', name: 'Nyugat-Szerbia II: Zlatibor', desc: 'Véleményalkotás, időjárás, egészség, orvosi helyzetek és hosszabb történetmesélés.' },
      en: { meta: 'B1 · Units 21–24', name: 'Western Serbia II: Zlatibor', desc: 'Sharing opinions, weather, health visits, and connected storytelling.' },
      ru: { meta: 'B1 · Модули 21–24', name: 'Западная Сербия II: Златибор', desc: 'Выражение мнения, погода, визит к врачу и связный рассказ.' },
    },
    {
      img: 'assets/img/regions/uvac-canyon.webp',
      srLat: 'Kanjon Uvca i beloglavi sup',
      srCyr: 'Кањон Увца и белоглави суп',
      hu: { meta: 'B1 · Egység 25–28', name: 'Nyugat-Szerbia III: Uvac-kanyon', desc: 'Munkahelyi és hivatalos ügyintézés, kötőszavak és a 7 eset magabiztos váltása.' },
      en: { meta: 'B1 · Units 25–28', name: 'Western Serbia III: Uvac Canyon', desc: 'Work and official errands, connectors, and fluent switching across all 7 cases.' },
      ru: { meta: 'B1 · Модули 25–28', name: 'Западная Сербия III: Каньон Увац', desc: 'Работа, официальные дела, союзы и уверенное владение всеми 7 падежами.' },
    },
    {
      img: 'assets/img/regions/golubac-fortress.webp',
      srLat: 'Golubačka tvrđava i Đerdap',
      srCyr: 'Голубачка тврђава и Ђердап',
      hu: { meta: 'B1–B2 · Egység 29–32', name: 'Kelet-Szerbia: Galambóc & Vaskapu', desc: 'Feltételes mód, tanácsadás, történelem és árnyalt igepárok (svršeni / nesvršeni).' },
      en: { meta: 'B1–B2 · Units 29–32', name: 'Eastern Serbia: Golubac & Iron Gate', desc: 'Conditionals, giving advice, history, and verbal aspect pairs.' },
      ru: { meta: 'B1–B2 · Модули 29–32', name: 'Восточная Сербия: Голубац и Джердап', desc: 'Сослагательное наклонение, советы, история и видовые пары глаголов.' },
    },
    {
      img: 'assets/img/regions/djavolja-varos.webp',
      srLat: 'Đavolja Varoš na Radanu',
      srCyr: 'Ђавоља Варош на Радану',
      hu: { meta: 'B2 · Egység 33–36', name: 'Dél-Szerbia I: Đavolja Varoš', desc: 'Vitakultúra, sajtóhírek, összetett mondatok és helyi balkáni fordulatok.' },
      en: { meta: 'B2 · Units 33–36', name: 'Southern Serbia I: Devil’s Town', desc: 'Debates, news reading, complex clauses, and local Balkan idioms.' },
      ru: { meta: 'B2 · Модули 33–36', name: 'Южная Сербия I: Город Дьявола', desc: 'Дискуссии, новости, сложные предложения и балканские идиомы.' },
    },
    {
      img: 'assets/img/regions/nis-fortress.webp',
      srLat: 'Niš: Niška tvrđava i Medijana',
      srCyr: 'Ниш: Нишка тврђава и Медијана',
      hu: { meta: 'B2 · Egység 37–40', name: 'Dél-Szerbia II: Niš erődje', desc: 'Természetes beszélt szleng, Wackernagel klitikum-szórend és mesterfokú lezárás.' },
      en: { meta: 'B2 · Units 37–40', name: 'Southern Serbia II: Niš Fortress', desc: 'Natural spoken slang, Wackernagel clitic word order, and B2 mastery.' },
      ru: { meta: 'B2 · Модули 37–40', name: 'Южная Сербия II: Нишская крепость', desc: 'Живой разговорный сленг, порядок клитик и уверенный уровень B2.' },
    },
  ];

  const I18N = {
    hu: {
      metaTitle: 'Serbio: Tanulj szerbül offline',
      metaDesc: '1 140 szerb lecke A1-től B2-ig, 9 890 stúdióhang és azonnali latin-cirill váltó internet és reklámok nélkül.',
      skipLink: 'Ugrás a tartalomhoz',
      navStudio: 'Stúdió',
      navRegions: 'Régiók',
      navPricing: 'Árak',
      navFaq: 'GYIK',
      navDownload: 'Letöltés',
      heroTitle: 'BESZÉLJ<br>SZERBÜL',
      heroLead: '1 140 lecke A1-től B2-ig, 9 890 stúdióhang és azonnali latin-cirill váltó, hirdetések és internet nélkül.',
      ctaPrimary: 'Letöltés Google Play-en',
      heroSecondary: 'Hallgasd meg itt',
      studioTitle: 'HALLGASD<br>ÉLŐBEN',
      studioIntro: 'Válts latin és cirill betűk között egy kattintással, indítsd el a valós szerb stúdióhangokat, és próbáld ki a gyors burek-rendelést.',
      studioPanelTitle: 'Belgrádi hangstúdió',
      p0Tr: 'Szia!',
      p0Tag: 'Köszönés',
      p1Tr: 'Kaphatok egy tejeskávét, kérem?',
      p1Tag: 'Kávézó',
      p2Tr: 'Jó napot, kérhetek egy húsos burekot?',
      p2Tag: 'Pekara',
      p3Tr: 'Mennyibe kerül?',
      p3Tag: 'Piac',
      p4Tr: 'Belgrád Szerbia fővárosa.',
      p4Tag: 'Ország',
      audioHint: 'Kattints bármelyik sorra a valódi Branko hanghoz.',
      audioPlaying: 'Lejátszás:',
      audioBlocked: 'Koppints újra a hang elindításához.',
      quizTitle: 'Gyors próba a pékségben',
      quizListen: 'Hallgasd meg',
      quizOpt1: 'Kérek két hideg ásványvizet.',
      quizOpt2: 'Jó napot, kérhetek egy húsos burekot?',
      quizOpt3: 'Hol van a legközelebbi vasútállomás?',
      quizHint: 'Válaszd ki a pontos magyar jelentést!',
      quizOk: 'Hvala lepo! Ezt pont így mondják Belgrádban.',
      quizNo: 'Majdnem! A „burek sa mesom” húsos burekot jelent.',
      quizContinue: 'Folytasd az 1 140 leckét',
      azbukaPanelTitle: 'Azbuka hamis barátok',
      azbukaBadge: '30 betű',
      azbukaPanelDesc: 'Ezek a szerb cirill betűk úgy néznek ki, mint a latin társaik, de máshogy hangzanak:',
      azbukaFooterTitle: '5 modulos gyorstréner',
      azbukaFooterSub: 'Állandó kiejtési gyakorló internet nélkül',
      galleryTitle: 'NEGYVEN<br>EGYSÉG',
      galleryCaption: 'Minden negyedik tanegység új szerb tájegységbe visz el, a belgrádi Kalemegdantól Niš erődjéig.',
      featuresTitle: 'VALÓDI<br>BESZÉDRE',
      note1Title: '100% repülőgép mód',
      note1Desc: 'Mind az 1 140 lecke, a 989 szótári szó és a 9 890 MP3 hang a telefonodon fut.',
      note2Title: 'Két egyenrangú írásmód',
      note2Desc: 'Azonnali latin-cirill kapcsoló minden szónál és 30 betűs Azbuka tréner.',
      note3Title: 'A 7 szerb eset (Padeži)',
      note3Desc: '56 célzott ragozási gyakorlat és letisztult puskázó Nominativtól Lokativig.',
      note4Title: 'Szituációs AI dialógusok',
      note4Desc: 'Rendelj a belgrádi pincértől vagy alkudozz a piacon, offline döntési fával is.',
      note5Title: 'Kiejtés és beszédellenőrzés',
      note5Desc: '9 890 előre felvett stúdióhang, 0.7× lassító gomb és kiejtési kártyák.',
      note6Title: 'Szintfelmérő és napi láng',
      note6Desc: 'Kezdd elölről vagy ugorj A2/B1 szintre, és versenyezz a barátaiddal.',
      panelOfflineTitle: 'Offline csomag aktív',
      panelOfflineSub: '40 egység · 260 csomópont · 0 MB mobilnet',
      panelAzbukaTitle: 'Cirill ⇄ Latin élő váltó',
      panelAzbukaSub: 'Párhuzamos átírás és 30 betűs felismerés',
      panelPadeziTitle: 'Padeži gyorstréner',
      panelPadeziSub: 'Koga? Čega? Kome? S kim? Gde?',
      panelRoleplayTitle: 'AI Szerepjáték 5 helyszínen',
      panelRoleplaySub: 'Kafana · Pekara · Pijaca · Hotel · Taxi',
      panelLexiconTitle: '989 szavas élő szótár',
      panelLexiconSub: '511 főnév · ragozott alakok · 0.7× lassítás',
      panelBalkanTitle: 'Magyarul, angolul, oroszul',
      panelBalkanSub: 'Ekavica beszélt nyelv · Nincs reklám',
      pricingHeading: 'INGYEN VÉGIGJÁTSZHATÓ',
      planFreeName: 'Ingyenes',
      planFreeDesc: 'Teljes A1-B2 tananyag örökre ingyen: mind a 40 egység, 1 140 lecke, offline mód, 989 szótári szó, 9 890 hang, Azbuka és Padeži tréner, 5 AI próbaüzenet és nulla hirdetés.',
      planFreePrice: '0 Ft',
      planFreePeriod: 'örökre',
      planFreeCta: 'Letöltés ingyen',
      planProName: 'Serbio PRO',
      planProDesc: 'Privát nyelvtanár a zsebedben: korlátlan Gemini AI szerepjáték öt helyszínen, AI nyelvtani hibaelemzés, végtelen szív, dupla hétvégi XP és mind a 25 Branko kinézet. Havi 3 190 Ft (€7.99) vagy örökös 31 990 Ft (€79.99) csomag is választható.',
      planProPrice: '18 990 Ft',
      planProPeriod: '/ év (€47.99)',
      planProCta: 'Indulás PRO-val',
      faqTitle: 'GYAKORI KÉRDÉSEK',
      faq1Tab: 'Offline',
      faq1Q: 'Tényleg működik internet és mobilnet nélkül?',
      faq1A: 'Igen. Mind az 1 140 lecke, a teljes 989 szavas szótár, a 9 890 előre felvett szerb MP3 hang, az Azbuka és Padeži trénerek, valamint a szabályalapú nyelvtani magyarázatok is a készülékeden futnak repülőgép üzemmódban.',
      faq2Tab: 'Ábécé',
      faq2Q: 'Meg kell tanulnom a cirill betűket az induláshoz?',
      faq2A: 'Nem kötelező, mert az alkalmazásban bármikor egyetlen koppintással válthatsz latin és cirill írásmód között. Ha viszont meg szeretnéd tanulni, az 5 modulos Azbuka gyorstréner pár nap alatt magabiztossá tesz.',
      faq3Tab: 'Szintek',
      faq3Q: 'Mi van, ha már tudok egy kicsit szerbül?',
      faq3A: 'A 4 ágú diagnosztikai szintfelmérő teszttel pontosan felmérjük a tudásodat A1-től B2-ig, és rögtön a neked megfelelő egységnél kapcsolódhatsz be.',
      faq4Tab: 'Ár',
      faq4Q: 'Valóban végigjátszható a tananyag fizetés nélkül?',
      faq4A: 'Igen. Mind a 40 egység és az 1 140 lecke ingyenes, hirdetések egyáltalán nincsenek. A Serbio PRO csak az opcionális korlátlan AI csevegéshez, végtelen szívhez és exkluzív Branko kinézetekhez kell.',
      faq5Tab: 'Eszközök',
      faq5Q: 'Milyen telefonokra érhető el a Serbio?',
      faq5A: 'Androidra közvetlenül a Google Play Áruházból tölthető le, és magyar, angol vagy orosz felülettel is használható.',
      ctaHiddenHeading: 'Töltsd le a Serbio alkalmazást',
      ctaBandNote: 'Töltsd le ingyen a Google Play Áruházból, és szólalj meg szerbül napi öt perc alatt.',
      ctaMegaWord: 'LETÖLTÖM',
      footerInvite: 'KEZDD EL<br>ÖT PERC ALATT',
      footerPlay: 'Google Play Áruház',
      footerPrivacy: 'Adatvédelmi Tájékoztató',
      footerTerms: 'Felhasználási Feltételek',
      footerCopy: '© 2026 Serbio. Minden jog fenntartva.',
      footerLangNote: 'Magyar · English · Русский',
    },
    en: {
      metaTitle: 'Serbio: Learn Serbian Offline',
      metaDesc: '1,140 Serbian lessons from A1 to B2, 9,890 studio voices, and instant Latin-Cyrillic switching with zero ads.',
      skipLink: 'Skip to content',
      navStudio: 'Studio',
      navRegions: 'Regions',
      navPricing: 'Pricing',
      navFaq: 'FAQ',
      navDownload: 'Download',
      heroTitle: 'SPEAK<br>SERBIAN',
      heroLead: '1,140 lessons from A1 to B2, 9,890 studio recordings, and instant Latin-Cyrillic switching with zero ads.',
      ctaPrimary: 'Get it on Google Play',
      heroSecondary: 'Try live audio',
      studioTitle: 'HEAR IT<br>LIVE',
      studioIntro: 'Switch between Latin and Cyrillic in one click, play real studio Serbian phrases, and order a burek in Belgrade.',
      studioPanelTitle: 'Belgrade Audio Studio',
      p0Tr: 'Hello!',
      p0Tag: 'Greeting',
      p1Tr: 'Can I have a coffee with milk, please?',
      p1Tag: 'Café',
      p2Tr: 'Good day, may I have a meat burek?',
      p2Tag: 'Bakery',
      p3Tr: 'How much does it cost?',
      p3Tag: 'Market',
      p4Tr: 'Belgrade is the capital of Serbia.',
      p4Tag: 'Country',
      audioHint: 'Click any phrase to hear Branko speak.',
      audioPlaying: 'Playing:',
      audioBlocked: 'Tap again to start playback.',
      quizTitle: 'Quick bakery check',
      quizListen: 'Play phrase',
      quizOpt1: 'Two cold sparkling waters, please.',
      quizOpt2: 'Good day, may I have a meat burek?',
      quizOpt3: 'Where is the nearest train station?',
      quizHint: 'Pick the exact English translation.',
      quizOk: 'Hvala lepo! That is how Belgrade orders breakfast.',
      quizNo: 'Almost! “Burek sa mesom” means burek with meat.',
      quizContinue: 'Continue all 1,140 lessons',
      azbukaPanelTitle: 'Azbuka false friends',
      azbukaBadge: '30 letters',
      azbukaPanelDesc: 'These Serbian Cyrillic letters look like Latin letters but sound completely different:',
      azbukaFooterTitle: '5-module fast trainer',
      azbukaFooterSub: 'Always-available audio drills offline',
      galleryTitle: 'FORTY<br>UNITS',
      galleryCaption: 'Every four units open a new Serbian region, from Belgrade’s Kalemegdan to Niš Fortress.',
      featuresTitle: 'BUILT TO<br>SPEAK',
      note1Title: '100% airplane mode',
      note1Desc: 'All 1,140 lessons, 989 dictionary entries, and 9,890 MP3 voices live on your phone.',
      note2Title: 'Two equal scripts',
      note2Desc: 'Instant Latin-Cyrillic toggle on every card plus a 30-letter Azbuka trainer.',
      note3Title: 'All 7 Serbian cases',
      note3Desc: '56 targeted Padeži drills and a crisp case cheat sheet from Nominative to Locative.',
      note4Title: 'AI roleplay in 5 places',
      note4Desc: 'Order from a waiter or bargain at a market, with full offline fallback.',
      note5Title: 'Studio voice & 0.7× speed',
      note5Desc: '9,890 pre-recorded Serbian MP3 clips plus live pronunciation checks.',
      note6Title: 'Placement & daily streak',
      note6Desc: 'Start at zero or jump to A2/B1 and compete on weekly friend boards.',
      panelOfflineTitle: 'Offline bundle ready',
      panelOfflineSub: '40 units · 260 nodes · 0 MB data',
      panelAzbukaTitle: 'Cyrillic ⇄ Latin live switch',
      panelAzbukaSub: 'Parallel transliteration & 30-letter drills',
      panelPadeziTitle: 'Padeži case trainer',
      panelPadeziSub: 'Koga? Čega? Kome? S kim? Gde?',
      panelRoleplayTitle: 'AI Roleplay in 5 venues',
      panelRoleplaySub: 'Kafana · Pekara · Pijaca · Hotel · Taxi',
      panelLexiconTitle: '989-word living lexicon',
      panelLexiconSub: '511 nouns · inflections · 0.7× slow mode',
      panelBalkanTitle: 'Hungarian, English & Russian',
      panelBalkanSub: 'Ekavica spoken Serbian · Zero ads',
      pricingHeading: 'FREE TO FINISH',
      planFreeName: 'Free',
      planFreeDesc: 'Complete A1-B2 curriculum free forever: all 40 units, 1,140 lessons, offline mode, 989 dictionary words, 9,890 voices, Azbuka & Padeži trainers, 5 AI starter chats, and zero ads.',
      planFreePrice: '€0',
      planFreePeriod: 'forever',
      planFreeCta: 'Download free',
      planProName: 'Serbio PRO',
      planProDesc: 'A private Serbian tutor in your pocket: unlimited Gemini AI roleplay across five venues, AI grammar breakdowns, infinite hearts, 2× weekend XP, and all 25 Branko outfits. Monthly (€7.99) and Lifetime (€79.99) also available.',
      planProPrice: '€47.99',
      planProPeriod: '/ year',
      planProCta: 'Start with PRO',
      faqTitle: 'COMMON QUESTIONS',
      faq1Tab: 'Offline',
      faq1Q: 'Does everything really work without internet?',
      faq1A: 'Yes. All 1,140 lessons, the 989-word dictionary, all 9,890 Serbian MP3 clips, Azbuka and Padeži trainers, and rule-based grammar hints run locally in airplane mode.',
      faq2Tab: 'Script',
      faq2Q: 'Do I have to learn Cyrillic before starting?',
      faq2A: 'No. You can flip between Latin and Cyrillic anytime with one tap. Whenever you are ready, our 5-module Azbuka trainer teaches all 30 letters quickly.',
      faq3Tab: 'Levels',
      faq3Q: 'What if I already know some Serbian?',
      faq3A: 'Our 4-branch diagnostic placement test measures your level across A1-B2 so you can skip ahead to the right unit immediately.',
      faq4Tab: 'Pricing',
      faq4Q: 'Can I really finish the full course without paying?',
      faq4A: 'Yes. All 40 units and 1,140 lessons are free with zero ads. Serbio PRO provides unlimited AI chat, infinite hearts, and extra Branko skins.',
      faq5Tab: 'Devices',
      faq5Q: 'Which phones support Serbio?',
      faq5A: 'Available on Android via Google Play with English, Hungarian, and Russian interface languages.',
      ctaHiddenHeading: 'Download the Serbio app',
      ctaBandNote: 'Download free on Google Play and start speaking Serbian in five minutes a day.',
      ctaMegaWord: 'DOWNLOAD',
      footerInvite: 'START IN FIVE<br>MINUTES',
      footerPlay: 'Google Play Store',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerCopy: '© 2026 Serbio. All rights reserved.',
      footerLangNote: 'Magyar · English · Русский',
    },
    ru: {
      metaTitle: 'Serbio: Учи сербский офлайн',
      metaDesc: '1 140 уроков сербского от A1 до B2, 9 890 студийных аудио и мгновенное переключение латиница-кириллица без рекламы.',
      skipLink: 'Перейти к содержанию',
      navStudio: 'Студия',
      navRegions: 'Регионы',
      navPricing: 'Тарифы',
      navFaq: 'Вопросы',
      navDownload: 'Скачать',
      heroTitle: 'ГОВОРИ<br>СЕРБСКИ',
      heroLead: '1 140 уроков от A1 до B2, 9 890 студийных записей и мгновенное переключение латиница-кириллица без рекламы и интернета.',
      ctaPrimary: 'Скачать в Google Play',
      heroSecondary: 'Послушать здесь',
      studioTitle: 'ПОСЛУШАЙ<br>ВЖИВУЮ',
      studioIntro: 'Переключай латиницу и кириллицу в один клик, слушай реальную сербскую речь и попробуй заказать бурек в Белграде.',
      studioPanelTitle: 'Белградская аудиостудия',
      p0Tr: 'Привет!',
      p0Tag: 'Приветствие',
      p1Tr: 'Можно один кофе с молоком, пожалуйста?',
      p1Tag: 'Кафе',
      p2Tr: 'Добрый день, можно бурек с мясом?',
      p2Tag: 'Пекарня',
      p3Tr: 'Сколько стоит?',
      p3Tag: 'Рынок',
      p4Tr: 'Белград — столица Сербии.',
      p4Tag: 'Страна',
      audioHint: 'Нажми на любую фразу, чтобы услышать Бранко.',
      audioPlaying: 'Воспроизведение:',
      audioBlocked: 'Нажми ещё раз для запуска звука.',
      quizTitle: 'Быстрый тест в пекарне',
      quizListen: 'Прослушать',
      quizOpt1: 'Две холодные минеральные воды, пожалуйста.',
      quizOpt2: 'Добрый день, можно бурек с мясом?',
      quizOpt3: 'Где ближайший железнодорожный вокзал?',
      quizHint: 'Выбери точный перевод фразы.',
      quizOk: 'Hvala lepo! Именно так заказывают завтрак в Белграде.',
      quizNo: 'Почти! «Burek sa mesom» означает бурек с мясом.',
      quizContinue: 'Открыть все 1 140 уроков',
      azbukaPanelTitle: 'Ложные друзья азбуки',
      azbukaBadge: '30 букв',
      azbukaPanelDesc: 'Эти сербские буквы кириллицы выглядят как латиница, но читаются иначе:',
      azbukaFooterTitle: 'Тренажёр из 5 модулей',
      azbukaFooterSub: 'Аудиотренировка всегда доступна без сети',
      galleryTitle: 'СОРОК<br>МОДУЛЕЙ',
      galleryCaption: 'Каждые четыре модуля открывают новый регион Сербии: от Калемегдана в Белграде до крепости Ниш.',
      featuresTitle: 'ЖИВАЯ<br>РЕЧЬ',
      note1Title: '100% авиарежим',
      note1Desc: 'Все 1 140 уроков, 989 слов словаря и 9 890 MP3-записей хранятся прямо на телефоне.',
      note2Title: 'Два равноправных алфавита',
      note2Desc: 'Мгновенный переключатель латиница-кириллица и тренажёр сербской азбуки из 30 букв.',
      note3Title: 'Все 7 падежей (Padeži)',
      note3Desc: '56 целевых упражнений и наглядная шпаргалка от именительного до местного падежа.',
      note4Title: 'ИИ-ролевые игры в 5 местах',
      note4Desc: 'Заказывай в кафане и торгуйся на рынке, с полным офлайн-сценарием в запасе.',
      note5Title: 'Студийная озвучка и 0.7×',
      note5Desc: '9 890 студийных сербских аудиозаписей, замедление и проверка произношения.',
      note6Title: 'Тест уровня и серия дней',
      note6Desc: 'Начни с нуля или перейди сразу к A2/B1 и соревнуйся с друзьями.',
      panelOfflineTitle: 'Офлайн-пакет активен',
      panelOfflineSub: '40 модулей · 260 станций · 0 МБ трафика',
      panelAzbukaTitle: 'Кириллица ⇄ Латиница',
      panelAzbukaSub: 'Параллельная транслитерация и 30 букв',
      panelPadeziTitle: 'Тренажёр падежей Padeži',
      panelPadeziSub: 'Koga? Čega? Kome? S kim? Gde?',
      panelRoleplayTitle: 'ИИ-диалоги в 5 локациях',
      panelRoleplaySub: 'Kafana · Pekara · Pijaca · Hotel · Taxi',
      panelLexiconTitle: 'Словарь на 989 слов',
      panelLexiconSub: '511 существительных · формы · 0.7× темп',
      panelBalkanTitle: 'На русском, английском и венгерском',
      panelBalkanSub: 'Живая экавица · Без рекламы',
      pricingHeading: 'ВСЁ ПРОХОДИТСЯ БЕСПЛАТНО',
      planFreeName: 'Бесплатно',
      planFreeDesc: 'Полный курс A1-B2 навсегда бесплатно: все 40 модулей, 1 140 уроков, офлайн-режим, 989 слов, 9 890 аудио, тренажёры Азбуки и Падежей, 5 пробных ИИ-сообщений и никакой рекламы.',
      planFreePrice: '€0',
      planFreePeriod: 'навсегда',
      planFreeCta: 'Скачать бесплатно',
      planProName: 'Serbio PRO',
      planProDesc: 'Личный репетитор в кармане: безлимитные ИИ-ролевые игры в пяти локациях, ИИ-разбор грамматических ошибок, бесконечные жизни, 2× XP по выходным и все 25 образов Бранко. Также доступны месяц (€7.99) и навсегда (€79.99).',
      planProPrice: '€47.99',
      planProPeriod: '/ год',
      planProCta: 'Начать с PRO',
      faqTitle: 'ЧАСТЫЕ ВОПРОСЫ',
      faq1Tab: 'Офлайн',
      faq1Q: 'Приложение правда работает без интернета?',
      faq1A: 'Да. Все 1 140 уроков, словарь на 989 слов, 9 890 сербских MP3-записей, тренажёры Азбуки и Падежей и базовые правила грамматики работают в авиарежиме.',
      faq2Tab: 'Азбука',
      faq2Q: 'Нужно ли знать кириллицу перед началом?',
      faq2A: 'Не обязательно: в приложении можно в любой момент переключаться между латиницей и кириллицей одним касанием. А выучить все 30 букв поможет быстрый тренажёр из 5 модулей.',
      faq3Tab: 'Уровни',
      faq3Q: 'Что делать, если я уже немного говорю по-сербски?',
      faq3A: 'Диагностический тест из 4 веток определит ваш уровень от A1 до B2 и сразу откроет нужный этап пути.',
      faq4Tab: 'Оплата',
      faq4Q: 'Весь курс действительно можно пройти бесплатно?',
      faq4A: 'Да. Все 40 модулей и 1 140 уроков бесплатны и без рекламы. Serbio PRO нужен только для безлимитного ИИ-чата, бесконечных жизней и эксклюзивных скинов Бранко.',
      faq5Tab: 'Устройства',
      faq5Q: 'На каких телефонах работает Serbio?',
      faq5A: 'Приложение доступно для Android в Google Play и поддерживает русский, английский и венгерский языки интерфейса.',
      ctaHiddenHeading: 'Скачать приложение Serbio',
      ctaBandNote: 'Скачай бесплатно в Google Play и начни говорить по-сербски за пять минут в день.',
      ctaMegaWord: 'СКАЧАТЬ',
      footerInvite: 'НАЧНИ ЗА<br>ПЯТЬ МИНУТ',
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
  let activeRegionIdx = 0;
  let activeAudio = null;

  function playClip(src, onStart, onEnd) {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    const audio = new Audio(src);
    audio.playbackRate = playbackRate;
    activeAudio = audio;
    if (onStart) onStart();
    audio.addEventListener('ended', () => {
      if (onEnd) onEnd();
    });
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        const statusEl = document.getElementById('audio-status');
        if (statusEl) statusEl.textContent = I18N[lang].audioBlocked;
      });
    }
  }

  function applyScript() {
    document.querySelectorAll('[data-lat][data-cyr]').forEach((el) => {
      el.textContent = scriptMode === 'cyr' ? el.getAttribute('data-cyr') : el.getAttribute('data-lat');
    });

    const scriptBtn = document.getElementById('script-toggle');
    const scriptLabel = document.getElementById('script-toggle-label');
    if (scriptBtn && scriptLabel) {
      scriptBtn.setAttribute('aria-pressed', scriptMode === 'cyr' ? 'true' : 'false');
      scriptBtn.classList.toggle('is-active', scriptMode === 'cyr');
      scriptLabel.textContent = scriptMode === 'cyr' ? 'Ћирилица ⇄ Latinica' : 'Latinica ⇄ Ћирилица';
    }

    const monument = document.getElementById('footer-monument');
    const wordmark = document.getElementById('nav-wordmark');
    if (monument) monument.textContent = scriptMode === 'cyr' ? 'СЕРБИО' : 'SERBIO';
    if (wordmark) wordmark.textContent = scriptMode === 'cyr' ? 'СЕРБИО' : 'SERBIO';

    renderRegion(activeRegionIdx);
  }

  function renderRegion(idx) {
    activeRegionIdx = idx;
    const region = REGIONS[idx] || REGIONS[0];
    const copy = region[lang] || region.hu;

    const photo = document.getElementById('atlas-photo');
    const meta = document.getElementById('atlas-meta');
    const name = document.getElementById('atlas-name');
    const sr = document.getElementById('atlas-sr');
    const desc = document.getElementById('atlas-desc');

    if (photo && photo.getAttribute('src') !== region.img) {
      photo.style.opacity = '0.35';
      photo.setAttribute('src', region.img);
      photo.setAttribute('alt', copy.name);
      requestAnimationFrame(() => {
        photo.style.opacity = '1';
      });
    }
    if (meta) meta.textContent = copy.meta;
    if (name) name.textContent = copy.name;
    if (sr) sr.textContent = scriptMode === 'cyr' ? region.srCyr : region.srLat;
    if (desc) desc.textContent = copy.desc;

    document.querySelectorAll('.atlas-thumb').forEach((btn, i) => {
      const selected = i === idx;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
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

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === nextLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    renderRegion(activeRegionIdx);
  }

  function initStudio() {
    const scriptBtn = document.getElementById('script-toggle');
    if (scriptBtn) {
      scriptBtn.addEventListener('click', () => {
        scriptMode = scriptMode === 'lat' ? 'cyr' : 'lat';
        applyScript();
      });
    }

    const speedBtn = document.getElementById('speed-toggle');
    const speedLabel = document.getElementById('speed-toggle-label');
    if (speedBtn && speedLabel) {
      speedBtn.addEventListener('click', () => {
        playbackRate = playbackRate === 1.0 ? 0.7 : 1.0;
        speedBtn.classList.toggle('is-active', playbackRate === 0.7);
        speedBtn.setAttribute('aria-pressed', playbackRate === 0.7 ? 'true' : 'false');
        speedLabel.textContent = playbackRate === 0.7 ? '0.7×' : '1.0×';
      });
    }

    const phraseButtons = document.querySelectorAll('.phrase-item');
    phraseButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-phrase'));
        phraseButtons.forEach((b) => b.classList.remove('is-playing'));
        btn.classList.add('is-playing');
        const srText = btn.querySelector('.phrase-sr')?.textContent || '';
        const statusEl = document.getElementById('audio-status');
        if (statusEl) statusEl.textContent = `${I18N[lang].audioPlaying} ${srText}`;
        if (PHRASE_AUDIO[idx]) playClip(PHRASE_AUDIO[idx]);
      });
    });

    const quizPlayBtn = document.getElementById('quiz-play-btn');
    if (quizPlayBtn) {
      quizPlayBtn.addEventListener('click', () => playClip(QUIZ_AUDIO));
    }

    const quizOpts = document.querySelectorAll('.quiz-opt');
    const quizBranko = document.getElementById('quiz-branko');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizCta = document.getElementById('quiz-cta');

    quizOpts.forEach((opt) => {
      opt.addEventListener('click', () => {
        const ok = opt.getAttribute('data-correct') === 'true';
        quizOpts.forEach((o) => o.classList.remove('is-correct', 'is-wrong'));
        if (ok) {
          opt.classList.add('is-correct');
          if (quizBranko) quizBranko.setAttribute('src', 'assets/img/branko_celebrating.png');
          if (quizFeedback) {
            quizFeedback.textContent = I18N[lang].quizOk;
            quizFeedback.style.color = '#6EE7B7';
          }
          if (quizCta) quizCta.classList.add('btn-ink');
          playClip(QUIZ_OK_AUDIO);
        } else {
          opt.classList.add('is-wrong');
          if (quizFeedback) {
            quizFeedback.textContent = I18N[lang].quizNo;
            quizFeedback.style.color = '#FDA4AF';
          }
        }
      });
    });
  }

  function initRegions() {
    document.querySelectorAll('.atlas-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-region'));
        renderRegion(idx);
      });
    });
  }

  function initManualNotes() {
    const notes = document.querySelectorAll('.margin-note');
    const panel = document.getElementById('manual-panel');
    if (!panel) return;

    const activate = (noteBtn) => {
      const target = noteBtn.getAttribute('data-note');
      notes.forEach((n) => n.classList.toggle('is-active', n === noteBtn));
      if (target) panel.setAttribute('data-focus', target);
    };

    notes.forEach((noteBtn) => {
      noteBtn.addEventListener('mouseenter', () => activate(noteBtn));
      noteBtn.addEventListener('focus', () => activate(noteBtn));
      noteBtn.addEventListener('click', () => activate(noteBtn));
    });
  }

  function initFaq() {
    const cards = document.querySelectorAll('.faq-card');
    cards.forEach((card) => {
      const trigger = card.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        cards.forEach((c) => {
          const open = c === card;
          c.classList.toggle('is-open', open);
          const btn = c.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      });
    });
  }

  function initReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay');
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        el.setAttribute('data-delay', String((index % 4) * 70));
        observer.observe(el);
      }
    });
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
    initStudio();
    initRegions();
    initManualNotes();
    initFaq();
    initReveals();
    renderRegion(0);
  });
})();
