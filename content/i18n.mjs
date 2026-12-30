/* ==========================================================================
   Bilingual copy (English + Hindi) for the Awadh Hospital Pharmacy record.
   One string, one place. Official identifiers — pharmacy name, address,
   licence numbers, pharmacist names and registrations, medicine/manufacturer/
   brand names, URLs, email and phone — are NOT translated; they come from
   assets/js/data.js and are inserted as printed.

   Hindi copy should be reviewed by a fluent Hindi speaker before a real
   pharmacy goes live (see README).
   ========================================================================== */

export const en = {
  locale: 'en_IN',
  ogLocale: 'en_IN',
  htmlLang: 'en-IN',
  dateLocale: 'en-IN',

  brand: {
    sub: 'Public record',
    demo: 'Demo record',
    demoSample: 'Demonstration record / sample data'
  },

  meta: {
    recordTitle: 'Awadh Hospital Pharmacy — Public Record | Lucknow',
    recordDesc:
      'Public, login-free record for Awadh Hospital Pharmacy, Gomti Nagar, Lucknow: licence details, appointed pharmacists, weekly stock and the hospital price list with PTR and PTC. A fictional demonstration record.',
    posterTitle: 'Counter poster — A4 print view | Awadh Hospital Pharmacy',
    posterDesc:
      'Print-ready A4 counter poster for the Awadh Hospital Pharmacy public record: URL, QR code, licence numbers, corrections phone, in English-first and Hindi-first bilingual versions.',
    orderTitle: 'UP FDA order dated 01 October 2026 — reference transcript',
    orderDesc:
      'A convenience transcript of the Uttar Pradesh Food Safety and Drug Administration order dated 01 October 2026 asking pharmacies to publish a public record, with a map of where each direction lives on this website.'
  },

  a11y: {
    skip: 'Skip to main content',
    primaryNav: 'Primary',
    mobileNav: 'Site menu',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Awadh Hospital Pharmacy — public record home',
    external: 'opens in a new tab'
  },

  lang: {
    enShort: 'EN',
    hiShort: 'हिं',
    enName: 'English',
    enSwitch: 'Read this page in English',
    hiName: 'हिंदी',
    hiSwitch: 'यह पृष्ठ हिंदी में पढ़ें'
  },

  nav: {
    licence: 'Licence',
    pharmacists: 'Pharmacists',
    stock: 'Stock',
    prices: 'Prices',
    poster: 'Poster',
    order: 'Order',
    call: 'Call corrections',
    publicRecord: 'Public record'
  },

  marquee: [
    'Public pharmacy record',
    'No login required',
    'Updated every Monday',
    'English + हिंदी',
    'Demo record · sample data'
  ],

  hero: {
    eyebrow: 'Public pharmacy record · Gomti Nagar, Lucknow',
    titleA: 'Your pharmacy,',
    titleMark: 'openly',
    titleB: 'on the record.',
    lede:
      "Licences, pharmacists, this week's stock and hospital medicine prices — published for everyone. No login, no app, no tracking.",
    ctaStock: 'See weekly stock',
    ctaPrices: 'Hospital price list',
    meta: ['No login required', 'No app needed', 'Updated every Monday'],
    promo: 'Read this record in हिंदी'
  },

  identity: {
    eyebrow: 'Licence, as on record',
    demoTag: 'Demo record',
    nameLabel: 'Name as on licence',
    holderLabel: 'Licence holder',
    licencesLabel: 'Licence numbers',
    addressLabel: 'Licensed premises',
    qrText: 'Same record at the counter. Scan the poster QR.',
    qrLink: 'Open the counter poster'
  },

  explore: {
    eyebrow: 'Start here',
    title: 'Four things you can check right now.',
    lede:
      'Everything on this page is public and readable without an account. Jump straight to what you need.',
    jump: 'Jump to section',
    cards: [
      {
        href: '#licence',
        chip: 'lime',
        num: '01',
        kicker: 'Licence',
        title: 'Who is licensed, and where.',
        text: 'Name as on the licence, the holder, Forms 20, 21 and 20F, and the full premises address.',
        cta: 'See licence details'
      },
      {
        href: '#pharmacists',
        chip: 'cream',
        num: '02',
        kicker: 'Pharmacists',
        title: 'The people behind the counter.',
        text: 'Every appointed pharmacist, with role, State Pharmacy Council registration number and photograph.',
        cta: 'Meet the pharmacists'
      },
      {
        href: '#stock',
        chip: 'pink',
        num: '03',
        kicker: 'Weekly stock',
        title: 'What is on the shelf this week.',
        text: '{stockCount} medicines and devices, dated and counted, with an indicative call-first notice.',
        cta: 'Check weekly stock'
      },
      {
        href: '#price-list',
        chip: 'lilac',
        num: '04',
        kicker: 'Hospital price list',
        title: 'What hospital medicines cost.',
        text: '{priceCount} rows with PTR, PTC and the two definitions the order prescribes.',
        cta: 'Open the price list'
      }
    ]
  },

  pharm: {
    eyebrow: '02 — Pharmacists',
    title: 'Every pharmacist, named and registered.',
    lede:
      'The order asks the pharmacy to publish the details of every pharmacist it appoints — not only the pharmacist-in-charge.',
    regLabel: 'State Pharmacy Council registration no.',
    consentLabel: 'Consent recorded',
    photoNote: 'Photos are licensed stock images, used for illustration in this demo.',
    altTemplate: '{name}, {role} — illustrative stock photograph',
    roles: {
      pic: 'Pharmacist-in-charge',
      hospital: 'Hospital Pharmacist'
    }
  },

  stock: {
    eyebrow: '03 — Weekly stock',
    title: "This week's stock, dated and counted.",
    lede:
      'A plain-language list of medicines and devices on the shelf. It is refreshed every Monday, and every row carries a text status.',
    lastUpdated: 'Last updated',
    nextRefresh: 'Next refresh',
    cadence: 'Refreshed every Monday',
    noticeTitle: 'Check before you travel.',
    noticeBefore: 'This list is indicative — please call to confirm stock on',
    noticeAfter: 'before travelling.',
    searchLabel: 'Search the stock list',
    searchPlaceholder: 'Search medicine, form or category',
    filterLabel: 'Filter by stock status',
    all: 'All',
    status: {
      in: 'In stock',
      low: 'Low stock',
      out: 'Out of stock'
    },
    col: {
      medicine: 'Medicine',
      category: 'Category',
      status: 'Status'
    },
    categories: {
      pain: 'Pain & fever',
      gastro: 'Gastro',
      antibiotics: 'Antibiotics',
      diabetes: 'Diabetes',
      cardiac: 'Cardiac',
      respiratory: 'Respiratory',
      hormonal: 'Hormonal',
      nutraceuticals: 'Nutraceuticals',
      devices: 'Medical devices'
    },
    caption: 'Weekly stock list for Awadh Hospital Pharmacy, last updated {date}. {count} items.',
    count: '{shown} of {total} items shown',
    allCount: '{total} items',
    emptyTitle: 'No medicines match that search.',
    emptyText: 'Try a shorter name, or clear the search and filters to see all {total} items.',
    clear: 'Clear search and filters',
    note:
      'Stock levels are sample data for this demonstration and can change during the day. Call to confirm before travelling.',
    searchAria: 'Search results for the weekly stock list'
  },

  price: {
    eyebrow: '04 — Hospital price list',
    title: 'Every price, in the format the order prescribes.',
    lede:
      "Awadh Hospital Pharmacy operates inside a hospital, so the order's price-list format applies. Each row shows the manufacturer, brand and generic name, with PTR and PTC.",
    effective: 'Effective date',
    demoTitle: 'Fictional sample data.',
    demoText:
      'These {count} rows are illustrative, not an offer. Confirm the price by phone before purchase.',
    ptrAbbr: 'PTR',
    ptrLabel: 'PTR: Price to Retail (Hospital)',
    ptrDef:
      'The rate at which the hospital pharmacy purchases medicines from the manufacturer/marketer.',
    ptcAbbr: 'PTC',
    ptcLabel: 'PTC: Price to Consumer',
    ptcDef: 'The price fixed by the hospital pharmacy for sale to the patient.',
    col: {
      manufacturer: 'Manufacturer name',
      brand: 'Brand name',
      generic: 'Generic drug name',
      ptr: 'PTR: Price to Retail (Hospital)',
      ptc: 'PTC: Price to Consumer'
    },
    searchLabel: 'Search the price list',
    searchPlaceholder: 'Search manufacturer, brand or generic name',
    caption:
      'Hospital price list, effective {date}. Prices in Indian Rupees per pack. Sample data — not an offer.',
    count: '{shown} of {total} price rows shown',
    allCount: '{total} price rows',
    emptyTitle: 'No price rows match that search.',
    emptyText: 'Try a shorter name, or clear the search to see all {total} rows.',
    clear: 'Clear search',
    note:
      'All prices are in Indian Rupees (INR), per pack, and shown with 2 decimal places. Sample data — not an offer.',
    confirmBefore: 'Prices can change. Call',
    confirmAfter: 'to confirm before you buy.',
    searchAria: 'Search results for the hospital price list'
  },

  promo: {
    eyebrow: '05 — Counter poster',
    title: 'Put the record where people can see it.',
    lede:
      'The order asks every pharmacy to display its website at the counter. This A4 poster carries the URL, a QR code, licence numbers and the corrections phone. Print it at 100% on one page.',
    ticks: [
      'A4 portrait, one page, printed at 100%',
      'Large URL and a QR code tested against the live record',
      'English-first and Hindi-first bilingual versions',
      'Licence numbers, full address and corrections phone'
    ],
    pdf: 'Download A4 poster (PDF)',
    print: 'Open print view',
    previewAlt:
      'Preview of the A4 counter poster for Awadh Hospital Pharmacy, showing the public record URL, QR code, licence numbers and corrections phone.',
    qrCaption: 'Scan to open the record'
  },

  corrections: {
    eyebrow: '06 — Corrections & confirmation',
    title: 'Something looks wrong? Tell us.',
    body:
      'Call to report a wrong licence number, pharmacist detail, stock status or price — or to confirm stock before you travel.',
    placeholder:
      "Demo placeholder number: replace with the pharmacy's own corrections line before going live.",
    cardLabel: 'Corrections & stock confirmation',
    hours: 'Monday–Saturday · 9:00 am – 6:00 pm',
    call: 'Call corrections',
    emailLabel: 'Email',
    whatsapp: 'WhatsApp'
  },

  footer: {
    tagline:
      'A public, login-free record for one pharmacy in Lucknow — published in English and Hindi.',
    col: {
      record: 'Record',
      resources: 'Resources',
      contact: 'Contact',
      language: 'Language'
    },
    links: {
      order: 'Order transcript',
      posterPdfEn: 'Poster PDF · English-first',
      posterPdfHi: 'Poster PDF · Hindi-first',
      qr: 'QR code (PNG)',
      printPoster: 'Poster print view',
      printOrder: 'Order print view',
      corrections: 'Corrections & confirmation'
    },
    disclosureTitle: 'Demonstration record / sample data',
    disclosure:
      'Awadh Hospital Pharmacy is a fictional demonstration pharmacy. Licence numbers, pharmacists, stock, manufacturers, brands and prices are sample data — not a real pharmacy record and not an offer. Photos are licensed stock images. No patient data is collected, and this site sets no cookies and runs no trackers.',
    orderNote:
      'The order transcript is a convenience copy. Verify against the signed original.',
    rights: 'Record v1.0 · No tracking, no cookies',
    built: 'Public by design. Login-free.'
  },

  order: {
    eyebrow: 'Reference transcript',
    title: 'The order that asks pharmacies to publish.',
    lede:
      'Office of the Commissioner, Food Safety and Drug Administration, Uttar Pradesh · Order dated 01 October 2026.',
    back: 'Back to the public record',
    print: 'Print the transcript',
    disclaimerTitle: 'A convenience transcript — not a facsimile.',
    disclaimer:
      'The wording below is reproduced as supplied for this project. Formatting and headings are adapted; the order itself is not changed. Verify against the signed original; where anything differs, the signed original prevails. This is not an official Government of Uttar Pradesh publication, and this demonstration record is not affiliated with the Government of Uttar Pradesh.',
    transcriptLabel: 'Order text — verbatim English',
    transcriptNote:
      'The order is reproduced in English exactly as supplied. The page around it is available in Hindi; the text below is not an official Hindi translation.',
    summaryTitle: 'Hindi summary — informal, not an official translation',
    mappingEyebrow: 'From order to page',
    mappingTitle: 'Where each direction lives on this record.',
    mappingLede:
      "A quick map from the order's directions to the sections of this website.",
    mapCol: {
      direction: 'Direction in the order',
      req: 'Requirement',
      where: 'Where it lives'
    },
    map: [
      {
        direction: 'Direction 1 · licence details on a public website',
        req: 'R1, R2',
        where: 'Licence identity block, in the first screen',
        href: '#licence'
      },
      {
        direction: 'Direction 1 · appointed pharmacist details',
        req: 'R3',
        where: 'Pharmacists section',
        href: '#pharmacists'
      },
      {
        direction: 'Direction 1 & 2 · weekly stock, updated regularly',
        req: 'R4, R5',
        where: 'Weekly stock section',
        href: '#stock'
      },
      {
        direction: 'Direction 3 · hospital price list in the prescribed format',
        req: 'R6',
        where: 'Hospital price list section',
        href: '#price-list'
      },
      {
        direction: 'Direction 4 · website URL at the counter, QR code',
        req: 'R7',
        where: 'Counter poster and QR code',
        href: '#poster'
      },
      {
        direction: 'Project requirement · public record in English and Hindi',
        req: 'R10',
        where: 'Language switcher in the header of every page',
        href: '#top',
        languageLink: true
      }
    ],
    printHeader: 'Awadh Hospital Pharmacy · Public record · Order transcript (reference copy)',
    printFooter: 'Convenience transcript — verify against the signed original. Not a Government of Uttar Pradesh publication.',
    meta: {
      letterNo: 'Letter No.',
      date: 'Date',
      source: 'Source',
      sourceValue: 'Copy supplied by the project owner',
      transcriptNote: 'Reference transcript'
    }
  },

  posterPage: {
    title: 'Counter poster — A4 print view | Awadh Hospital Pharmacy',
    eyebrow: 'Counter poster · A4 portrait',
    heading: 'Print the public record for your counter.',
    lede:
      'This page is the print view. Choose A4, portrait, 100% scale and enable background graphics. The toolbar and site header do not print.',
    print: 'Print poster',
    pdfEn: 'Download PDF · English-first',
    pdfHi: 'Download PDF · Hindi-first',
    back: 'Back to the public record',
    note:
      'Both poster versions are bilingual. The QR code, URL, licence numbers and phone number are identical.',
    sheetLabel: 'A4 counter poster'
  },

  /* Copy that appears ON the poster itself. Both languages are printed on
     each poster; the page language decides which one is read first. */
  poster: {
    eyebrow: 'Public pharmacy record',
    place: 'Gomti Nagar, Lucknow · Demo record',
    headlineA: 'Check your medicines.',
    headlineB: 'See the record.',
    urlPrompt: 'Scan the QR code or type this address:',
    scanCaption: 'Scan with your phone camera',
    noLogin: 'No login · No app · Free to view',
    checksTitle: 'What you can check',
    checks: [
      {
        en: 'Licence holder, premises and Forms 20, 21, 20F',
        hi: 'लाइसेंस धारक, परिसर और फॉर्म 20, 21, 20F'
      },
      {
        en: 'Appointed pharmacists and their registration numbers',
        hi: 'नियुक्त फार्मासिस्ट और उनके पंजीकरण नंबर'
      },
      {
        en: 'Weekly stock — in stock, low stock, out of stock',
        hi: 'साप्ताहिक स्टॉक — उपलब्ध, सीमित, अनुपलब्ध'
      },
      {
        en: 'Hospital price list — PTR and PTC for every medicine',
        hi: 'अस्पताल मूल्य सूची — हर दवा का PTR और PTC'
      }
    ],
    licenceLabel: 'Licence numbers',
    addressLabel: 'Licensed premises',
    correctionsLabel: 'Corrections & stock confirmation',
    correctionsText: 'Wrong detail, or need to confirm stock? Call before you travel.',
    hours: 'Mon–Sat · 9:00 am – 6:00 pm',
    legal:
      'Demonstration record — fictional pharmacy, sample data. Not affiliated with the Government of Uttar Pradesh.',
    legalHi: 'प्रदर्शन रिकॉर्ड — काल्पनिक फार्मेसी, नमूना डेटा। उत्तर प्रदेश सरकार से संबद्ध नहीं।',
    version: 'Record v1.0 · Poster 12/2026',
    qrAlt: 'QR code linking to the public record at {url}'
  }
};

export const hi = {
  locale: 'hi_IN',
  ogLocale: 'hi_IN',
  htmlLang: 'hi',
  dateLocale: 'hi-IN',

  brand: {
    sub: 'सार्वजनिक रिकॉर्ड',
    demo: 'प्रदर्शन रिकॉर्ड',
    demoSample: 'प्रदर्शन रिकॉर्ड / नमूना डेटा'
  },

  meta: {
    recordTitle: 'Awadh Hospital Pharmacy — सार्वजनिक रिकॉर्ड | लखनऊ',
    recordDesc:
      'Awadh Hospital Pharmacy, गोमती नगर, लखनऊ का सार्वजनिक, बिना लॉगिन वाला रिकॉर्ड: लाइसेंस विवरण, नियुक्त फार्मासिस्ट, साप्ताहिक स्टॉक और PTR व PTC के साथ अस्पताल मूल्य सूची। यह एक काल्पनिक प्रदर्शन रिकॉर्ड है।',
    posterTitle: 'काउंटर पोस्टर — A4 प्रिंट व्यू | Awadh Hospital Pharmacy',
    posterDesc:
      'Awadh Hospital Pharmacy के सार्वजनिक रिकॉर्ड के लिए प्रिंट-योग्य A4 काउंटर पोस्टर: URL, QR कोड, लाइसेंस नंबर, सुधार हेतु फोन, अंग्रेज़ी-पहले और हिंदी-पहले द्विभाषी संस्करणों में।',
    orderTitle: 'उत्तर प्रदेश FDA आदेश, 01 अक्टूबर 2026 — संदर्भ प्रतिलिपि',
    orderDesc:
      'उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन के 1 अक्टूबर 2026 के उस आदेश की सुविधा-प्रतिलिपि, जिसमें फार्मेसियों को सार्वजनिक रिकॉर्ड प्रकाशित करने को कहा गया है, और इस वेबसाइट पर हर निर्देश कहाँ है इसका नक्शा।'
  },

  a11y: {
    skip: 'मुख्य सामग्री पर जाएँ',
    primaryNav: 'मुख्य मेन्यू',
    mobileNav: 'साइट मेन्यू',
    language: 'भाषा',
    openMenu: 'मेन्यू खोलें',
    closeMenu: 'मेन्यू बंद करें',
    home: 'Awadh Hospital Pharmacy — सार्वजनिक रिकॉर्ड का मुख्य पृष्ठ',
    external: 'नए टैब में खुलता है'
  },

  lang: {
    enShort: 'EN',
    hiShort: 'हिं',
    enName: 'English',
    enSwitch: 'Read this page in English',
    hiName: 'हिंदी',
    hiSwitch: 'यह पृष्ठ हिंदी में पढ़ें'
  },

  nav: {
    licence: 'लाइसेंस',
    pharmacists: 'फार्मासिस्ट',
    stock: 'स्टॉक',
    prices: 'मूल्य सूची',
    poster: 'पोस्टर',
    order: 'आदेश',
    call: 'सुधार हेतु कॉल करें',
    publicRecord: 'सार्वजनिक रिकॉर्ड'
  },

  marquee: [
    'सार्वजनिक फार्मेसी रिकॉर्ड',
    'लॉगिन की आवश्यकता नहीं',
    'हर सोमवार अपडेट',
    'English + हिंदी',
    'प्रदर्शन रिकॉर्ड · नमूना डेटा'
  ],

  hero: {
    eyebrow: 'सार्वजनिक फार्मेसी रिकॉर्ड · गोमती नगर, लखनऊ',
    titleA: 'आपकी फार्मेसी,',
    titleMark: 'सबके सामने',
    titleB: 'रिकॉर्ड पर।',
    lede:
      'लाइसेंस, फार्मासिस्ट, इस सप्ताह का स्टॉक और अस्पताल की दवाओं के दाम — सबके लिए सार्वजनिक। न लॉगिन, न ऐप, न ट्रैकिंग।',
    ctaStock: 'साप्ताहिक स्टॉक देखें',
    ctaPrices: 'अस्पताल मूल्य सूची',
    meta: ['लॉगिन की आवश्यकता नहीं', 'ऐप की ज़रूरत नहीं', 'हर सोमवार अपडेट'],
    promo: 'Read this record in English'
  },

  identity: {
    eyebrow: 'लाइसेंस, रिकॉर्ड के अनुसार',
    demoTag: 'प्रदर्शन रिकॉर्ड',
    nameLabel: 'लाइसेंस पर अंकित नाम',
    holderLabel: 'लाइसेंस धारक',
    licencesLabel: 'लाइसेंस नंबर',
    addressLabel: 'लाइसेंस प्राप्त परिसर',
    qrText: 'काउंटर पर वही रिकॉर्ड। पोस्टर का QR स्कैन करें।',
    qrLink: 'काउंटर पोस्टर खोलें'
  },

  explore: {
    eyebrow: 'यहाँ से शुरू करें',
    title: 'चार चीज़ें, जो आप अभी देख सकते हैं।',
    lede:
      'इस पृष्ठ की हर जानकारी सार्वजनिक है और बिना किसी खाते के पढ़ी जा सकती है। सीधे उसी हिस्से पर जाइए जो आपको चाहिए।',
    jump: 'अनुभाग पर जाएँ',
    cards: [
      {
        href: '#licence',
        chip: 'lime',
        num: '01',
        kicker: 'लाइसेंस',
        title: 'लाइसेंस किसके नाम पर है, और कहाँ।',
        text: 'लाइसेंस पर अंकित नाम, धारक, फॉर्म 20, 21 और 20F तथा परिसर का पूरा पता।',
        cta: 'लाइसेंस विवरण देखें'
      },
      {
        href: '#pharmacists',
        chip: 'cream',
        num: '02',
        kicker: 'फार्मासिस्ट',
        title: 'काउंटर के पीछे के लोग।',
        text: 'हर नियुक्त फार्मासिस्ट — भूमिका, राज्य फार्मेसी परिषद पंजीकरण संख्या और तस्वीर के साथ।',
        cta: 'फार्मासिस्ट से मिलिए'
      },
      {
        href: '#stock',
        chip: 'pink',
        num: '03',
        kicker: 'साप्ताहिक स्टॉक',
        title: 'इस सप्ताह शेल्फ पर क्या है।',
        text: '{stockCount} दवाइयाँ और उपकरण — तारीख़ और गिनती के साथ, और फोन करके पुष्टि करने का संकेत।',
        cta: 'साप्ताहिक स्टॉक देखें'
      },
      {
        href: '#price-list',
        chip: 'lilac',
        num: '04',
        kicker: 'अस्पताल मूल्य सूची',
        title: 'अस्पताल की दवाओं की कीमत।',
        text: '{priceCount} पंक्तियाँ — PTR, PTC और आदेश में दी गई दोनों परिभाषाओं के साथ।',
        cta: 'मूल्य सूची खोलें'
      }
    ]
  },

  pharm: {
    eyebrow: '02 — फार्मासिस्ट',
    title: 'हर फार्मासिस्ट — नाम और पंजीकरण के साथ।',
    lede:
      'आदेश के अनुसार फार्मेसी को हर नियुक्त फार्मासिस्ट का विवरण प्रकाशित करना होगा — केवल प्रभारी फार्मासिस्ट का नहीं।',
    regLabel: 'राज्य फार्मेसी परिषद पंजीकरण संख्या',
    consentLabel: 'सहमति दर्ज',
    photoNote: 'तस्वीरें लाइसेंस प्राप्त स्टॉक छवियाँ हैं, इस प्रदर्शन में केवल उदाहरण के लिए।',
    altTemplate: '{name}, {role} — उदाहरण हेतु स्टॉक तस्वीर',
    roles: {
      pic: 'प्रभारी फार्मासिस्ट',
      hospital: 'अस्पताल फार्मासिस्ट'
    }
  },

  stock: {
    eyebrow: '03 — साप्ताहिक स्टॉक',
    title: 'इस सप्ताह का स्टॉक, तारीख़ और गिनती के साथ।',
    lede:
      'शेल्फ पर रखी दवाइयों और उपकरणों की सरल सूची। यह हर सोमवार अपडेट होती है, और हर पंक्ति के साथ स्थिति शब्दों में लिखी है।',
    lastUpdated: 'अंतिम बार अपडेट',
    nextRefresh: 'अगला अपडेट',
    cadence: 'हर सोमवार अपडेट होता है',
    noticeTitle: 'यात्रा से पहले पुष्टि करें।',
    noticeBefore: 'यह जानकारी सांकेतिक है — पुष्टि के लिए कृपया फोन करें:',
    noticeAfter: '। यात्रा से पहले स्टॉक की उपलब्धता अवश्य जाँच लें।',
    searchLabel: 'स्टॉक सूची में खोजें',
    searchPlaceholder: 'दवा, रूप या श्रेणी खोजें',
    filterLabel: 'स्टॉक स्थिति के अनुसार छाँटें',
    all: 'सभी',
    status: {
      in: 'स्टॉक में उपलब्ध',
      low: 'सीमित स्टॉक',
      out: 'स्टॉक में नहीं'
    },
    col: {
      medicine: 'दवा',
      category: 'श्रेणी',
      status: 'स्थिति'
    },
    categories: {
      pain: 'दर्द और बुखार',
      gastro: 'गैस्ट्रो',
      antibiotics: 'एंटीबायोटिक',
      diabetes: 'मधुमेह',
      cardiac: 'हृदय',
      respiratory: 'श्वसन',
      hormonal: 'हार्मोन',
      nutraceuticals: 'पोषण',
      devices: 'चिकित्सा उपकरण'
    },
    caption: 'Awadh Hospital Pharmacy की साप्ताहिक स्टॉक सूची, अंतिम अपडेट {date}। कुल {count} आइटम।',
    count: '{total} में से {shown} आइटम दिख रहे हैं',
    allCount: 'कुल {total} आइटम',
    emptyTitle: 'इस खोज से कोई दवा नहीं मिली।',
    emptyText: 'छोटा नाम आज़माएँ, या सभी {total} आइटम देखने के लिए खोज और फ़िल्टर हटाएँ।',
    clear: 'खोज और फ़िल्टर हटाएँ',
    note:
      'स्टॉक की मात्रा इस प्रदर्शन का नमूना डेटा है और दिन में बदल सकती है। यात्रा से पहले फोन करके पुष्टि करें।',
    searchAria: 'साप्ताहिक स्टॉक सूची के खोज परिणाम'
  },

  price: {
    eyebrow: '04 — अस्पताल मूल्य सूची',
    title: 'हर कीमत, आदेश में तय प्रारूप में।',
    lede:
      'Awadh Hospital Pharmacy अस्पताल परिसर में संचालित होती है, इसलिए आदेश का मूल्य-सूची प्रारूप लागू होता है। हर पंक्ति में निर्माता, ब्रांड और जेनेरिक नाम, तथा PTR और PTC दिए हैं।',
    effective: 'प्रभावी तिथि',
    demoTitle: 'काल्पनिक नमूना डेटा।',
    demoText:
      'ये {count} पंक्तियाँ केवल उदाहरण हैं, कोई प्रस्ताव नहीं। खरीद से पहले फोन करके कीमत की पुष्टि करें।',
    ptrAbbr: 'PTR',
    ptrLabel: 'PTR: खुदरा विक्रेता मूल्य (अस्पताल)',
    ptrDef: 'वह दर जिस पर अस्पताल फार्मेसी निर्माता/विपणक से दवाइयाँ खरीदती है।',
    ptcAbbr: 'PTC',
    ptcLabel: 'PTC: उपभोक्ता मूल्य',
    ptcDef: 'वह मूल्य जो अस्पताल फार्मेसी रोगी को बिक्री के लिए तय करती है।',
    col: {
      manufacturer: 'निर्माता का नाम',
      brand: 'ब्रांड का नाम',
      generic: 'जेनेरिक दवा का नाम',
      ptr: 'PTR: खुदरा विक्रेता मूल्य (अस्पताल)',
      ptc: 'PTC: उपभोक्ता मूल्य'
    },
    searchLabel: 'मूल्य सूची में खोजें',
    searchPlaceholder: 'निर्माता, ब्रांड या जेनेरिक नाम खोजें',
    caption:
      'अस्पताल मूल्य सूची, प्रभावी तिथि {date}। कीमतें भारतीय रुपये में, प्रति पैक। नमूना डेटा — कोई प्रस्ताव नहीं।',
    count: '{total} में से {shown} मूल्य पंक्तियाँ दिख रही हैं',
    allCount: 'कुल {total} मूल्य पंक्तियाँ',
    emptyTitle: 'इस खोज से कोई मूल्य पंक्ति नहीं मिली।',
    emptyText: 'छोटा नाम आज़माएँ, या सभी {total} पंक्तियाँ देखने के लिए खोज हटाएँ।',
    clear: 'खोज हटाएँ',
    note:
      'सभी कीमतें भारतीय रुपये (INR) में, प्रति पैक हैं और दशमलव के बाद 2 अंकों के साथ दिखाई गई हैं। नमूना डेटा — कोई प्रस्ताव नहीं।',
    confirmBefore: 'कीमतें बदल सकती हैं। खरीद से पहले पुष्टि के लिए कॉल करें:',
    confirmAfter: '।',
    searchAria: 'अस्पताल मूल्य सूची के खोज परिणाम'
  },

  promo: {
    eyebrow: '05 — काउंटर पोस्टर',
    title: 'रिकॉर्ड को वहाँ लगाइए जहाँ लोग देख सकें।',
    lede:
      'आदेश के अनुसार हर फार्मेसी को अपनी वेबसाइट का पता काउंटर पर प्रमुखता से दिखाना होगा। इस A4 पोस्टर पर URL, QR कोड, लाइसेंस नंबर और सुधार हेतु फोन है। इसे 100% पर एक ही पृष्ठ में प्रिंट करें।',
    ticks: [
      'A4 लंबवत, एक पृष्ठ, 100% पर प्रिंट',
      'बड़ा URL और लाइव रिकॉर्ड पर जाँचा गया QR कोड',
      'अंग्रेज़ी-पहले और हिंदी-पहले द्विभाषी संस्करण',
      'लाइसेंस नंबर, पूरा पता और सुधार हेतु फोन'
    ],
    pdf: 'A4 पोस्टर डाउनलोड करें (PDF)',
    print: 'प्रिंट व्यू खोलें',
    previewAlt:
      'Awadh Hospital Pharmacy के A4 काउंटर पोस्टर की झलक — सार्वजनिक रिकॉर्ड का URL, QR कोड, लाइसेंस नंबर और सुधार हेतु फोन।',
    qrCaption: 'रिकॉर्ड खोलने के लिए स्कैन करें'
  },

  corrections: {
    eyebrow: '06 — सुधार और पुष्टि',
    title: 'कुछ गलत दिख रहा है? हमें बताइए।',
    body:
      'गलत लाइसेंस नंबर, फार्मासिस्ट का विवरण, स्टॉक की स्थिति या कीमत बताने के लिए कॉल करें — या यात्रा से पहले स्टॉक की पुष्टि करने के लिए।',
    placeholder:
      'यह प्रदर्शन के लिए रखा गया प्लेसहोल्डर नंबर है। लाइव करने से पहले फार्मेसी की अपनी सुधार हेतु लाइन डालें।',
    cardLabel: 'सुधार और स्टॉक की पुष्टि',
    hours: 'सोमवार–शनिवार · सुबह 9:00 – शाम 6:00',
    call: 'सुधार के लिए कॉल करें',
    emailLabel: 'ईमेल',
    whatsapp: 'व्हाट्सऐप'
  },

  footer: {
    tagline:
      'लखनऊ की एक फार्मेसी का सार्वजनिक, बिना लॉगिन वाला रिकॉर्ड — अंग्रेज़ी और हिंदी में।',
    col: {
      record: 'रिकॉर्ड',
      resources: 'संसाधन',
      contact: 'संपर्क',
      language: 'भाषा'
    },
    links: {
      order: 'आदेश की प्रतिलिपि',
      posterPdfEn: 'पोस्टर PDF · अंग्रेज़ी पहले',
      posterPdfHi: 'पोस्टर PDF · हिंदी पहले',
      qr: 'QR कोड (PNG)',
      printPoster: 'पोस्टर प्रिंट व्यू',
      printOrder: 'आदेश प्रिंट व्यू',
      corrections: 'सुधार और पुष्टि'
    },
    disclosureTitle: 'प्रदर्शन रिकॉर्ड / नमूना डेटा',
    disclosure:
      'Awadh Hospital Pharmacy एक काल्पनिक प्रदर्शन फार्मेसी है। लाइसेंस नंबर, फार्मासिस्ट, स्टॉक, निर्माता, ब्रांड और कीमतें नमूना डेटा हैं — यह वास्तविक फार्मेसी रिकॉर्ड नहीं है और कोई प्रस्ताव नहीं है। तस्वीरें लाइसेंस प्राप्त स्टॉक छवियाँ हैं। कोई भी रोगी डेटा एकत्र नहीं किया जाता, यह साइट कोई कुकी नहीं रखती और कोई ट्रैकर नहीं चलाती।',
    orderNote:
      'आदेश की प्रतिलिपि केवल सुविधा के लिए है। कृपया हस्ताक्षरित मूल दस्तावेज़ से मिलान करें।',
    rights: 'रिकॉर्ड v1.0 · कोई ट्रैकिंग नहीं, कोई कुकी नहीं',
    built: 'सार्वजनिक रूप से खुला। बिना लॉगिन।'
  },

  order: {
    eyebrow: 'संदर्भ प्रतिलिपि',
    title: 'वह आदेश जो फार्मेसियों से सार्वजनिक करने को कहता है।',
    lede:
      'आयुक्त का कार्यालय, खाद्य सुरक्षा एवं औषधि प्रशासन, उत्तर प्रदेश · आदेश दिनांक 01 अक्टूबर 2026।',
    back: 'सार्वजनिक रिकॉर्ड पर वापस जाएँ',
    print: 'प्रतिलिपि प्रिंट करें',
    disclaimerTitle: 'सुविधा के लिए प्रतिलिपि — मूल दस्तावेज़ की प्रति नहीं।',
    disclaimer:
      'नीचे दिया गया पाठ इस परियोजना के लिए उपलब्ध कराए गए रूप में ही है। केवल स्वरूपण और शीर्षक अनुकूलित हैं; आदेश का पाठ नहीं बदला गया है। कृपया हस्ताक्षरित मूल दस्तावेज़ से मिलान करें; किसी भी अंतर की स्थिति में हस्ताक्षरित मूल ही मान्य होगा। यह उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं है, और यह प्रदर्शन रिकॉर्ड उत्तर प्रदेश सरकार से संबद्ध नहीं है।',
    transcriptLabel: 'आदेश का पाठ — मूल अंग्रेज़ी में',
    transcriptNote:
      'आदेश मूल रूप से अंग्रेज़ी में, जैसा उपलब्ध कराया गया था, वैसा ही दिया गया है। इसके आसपास का पृष्ठ हिंदी में उपलब्ध है; नीचे दिया पाठ आदेश का आधिकारिक हिंदी अनुवाद नहीं है।',
    summaryTitle: 'हिंदी सारांश — अनौपचारिक, आधिकारिक अनुवाद नहीं',
    mappingEyebrow: 'आदेश से पृष्ठ तक',
    mappingTitle: 'हर निर्देश इस रिकॉर्ड में कहाँ है।',
    mappingLede:
      'आदेश के निर्देशों से इस वेबसाइट के अनुभागों तक की एक त्वरित तालिका।',
    mapCol: {
      direction: 'आदेश में निर्देश',
      req: 'आवश्यकता',
      where: 'यह कहाँ है'
    },
    map: [
      {
        direction: 'निर्देश 1 · सार्वजनिक वेबसाइट पर लाइसेंस विवरण',
        req: 'R1, R2',
        where: 'पहली स्क्रीन में लाइसेंस पहचान ब्लॉक',
        href: '#licence'
      },
      {
        direction: 'निर्देश 1 · नियुक्त फार्मासिस्टों का विवरण',
        req: 'R3',
        where: 'फार्मासिस्ट अनुभाग',
        href: '#pharmacists'
      },
      {
        direction: 'निर्देश 1 और 2 · साप्ताहिक स्टॉक, नियमित अपडेट',
        req: 'R4, R5',
        where: 'साप्ताहिक स्टॉक अनुभाग',
        href: '#stock'
      },
      {
        direction: 'निर्देश 3 · तय प्रारूप में अस्पताल मूल्य सूची',
        req: 'R6',
        where: 'अस्पताल मूल्य सूची अनुभाग',
        href: '#price-list'
      },
      {
        direction: 'निर्देश 4 · काउंटर पर वेबसाइट URL, QR कोड',
        req: 'R7',
        where: 'काउंटर पोस्टर और QR कोड',
        href: '#poster'
      },
      {
        direction: 'परियोजना आवश्यकता · अंग्रेज़ी और हिंदी में सार्वजनिक रिकॉर्ड',
        req: 'R10',
        where: 'हर पृष्ठ के हेडर में भाषा स्विच',
        href: '#top',
        languageLink: true
      }
    ],
    printHeader: 'Awadh Hospital Pharmacy · सार्वजनिक रिकॉर्ड · आदेश की संदर्भ प्रतिलिपि',
    printFooter: 'सुविधा हेतु प्रतिलिपि — हस्ताक्षरित मूल से मिलान करें। उत्तर प्रदेश सरकार का प्रकाशन नहीं।',
    meta: {
      letterNo: 'पत्र संख्या',
      date: 'दिनांक',
      source: 'स्रोत',
      sourceValue: 'परियोजना स्वामी द्वारा उपलब्ध प्रति',
      transcriptNote: 'संदर्भ प्रतिलिपि'
    }
  },

  posterPage: {
    title: 'काउंटर पोस्टर — A4 प्रिंट व्यू | Awadh Hospital Pharmacy',
    eyebrow: 'काउंटर पोस्टर · A4 लंबवत',
    heading: 'अपने काउंटर के लिए सार्वजनिक रिकॉर्ड प्रिंट करें।',
    lede:
      'यह पृष्ठ प्रिंट व्यू है। A4, लंबवत, 100% स्केल चुनें और बैकग्राउंड ग्राफ़िक्स चालू रखें। टूलबार और साइट हेडर प्रिंट नहीं होते।',
    print: 'पोस्टर प्रिंट करें',
    pdfEn: 'PDF डाउनलोड करें · अंग्रेज़ी पहले',
    pdfHi: 'PDF डाउनलोड करें · हिंदी पहले',
    back: 'सार्वजनिक रिकॉर्ड पर वापस जाएँ',
    note:
      'दोनों पोस्टर संस्करण द्विभाषी हैं। QR कोड, URL, लाइसेंस नंबर और फोन नंबर एक जैसे हैं।',
    sheetLabel: 'A4 काउंटर पोस्टर'
  },

  poster: {
    eyebrow: 'सार्वजनिक फार्मेसी रिकॉर्ड',
    place: 'गोमती नगर, लखनऊ · प्रदर्शन रिकॉर्ड',
    headlineA: 'अपनी दवाइयाँ जाँचें।',
    headlineB: 'रिकॉर्ड देखें।',
    urlPrompt: 'QR कोड स्कैन करें या यह पता टाइप करें:',
    scanCaption: 'फोन के कैमरे से स्कैन करें',
    noLogin: 'लॉगिन नहीं · ऐप नहीं · देखना मुफ़्त',
    checksTitle: 'आप क्या देख सकते हैं',
    checks: [
      {
        en: 'Licence holder, premises and Forms 20, 21, 20F',
        hi: 'लाइसेंस धारक, परिसर और फॉर्म 20, 21, 20F'
      },
      {
        en: 'Appointed pharmacists and their registration numbers',
        hi: 'नियुक्त फार्मासिस्ट और उनके पंजीकरण नंबर'
      },
      {
        en: 'Weekly stock — in stock, low stock, out of stock',
        hi: 'साप्ताहिक स्टॉक — उपलब्ध, सीमित, अनुपलब्ध'
      },
      {
        en: 'Hospital price list — PTR and PTC for every medicine',
        hi: 'अस्पताल मूल्य सूची — हर दवा का PTR और PTC'
      }
    ],
    licenceLabel: 'लाइसेंस नंबर',
    addressLabel: 'लाइसेंस प्राप्त परिसर',
    correctionsLabel: 'सुधार और स्टॉक की पुष्टि',
    correctionsText: 'कोई विवरण गलत है, या स्टॉक की पुष्टि करनी है? यात्रा से पहले फोन करें।',
    hours: 'सोम–शनि · सुबह 9:00 – शाम 6:00',
    legal:
      'Demonstration record — fictional pharmacy, sample data. Not affiliated with the Government of Uttar Pradesh.',
    legalHi: 'प्रदर्शन रिकॉर्ड — काल्पनिक फार्मेसी, नमूना डेटा। उत्तर प्रदेश सरकार से संबद्ध नहीं।',
    version: 'रिकॉर्ड v1.0 · पोस्टर 12/2026',
    qrAlt: '{url} पर सार्वजनिक रिकॉर्ड खोलने वाला QR कोड'
  }
};

/* The Hindi summary shown on /hi/order/ — clearly labelled as informal. */
export const hiOrderSummary =
  'उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन आयुक्त के 1 अक्टूबर 2026 के आदेश के अनुसार हर खुदरा फार्मेसी को सार्वजनिक वेबसाइट बनाकर लाइसेंस का विवरण (फार्मेसी का नाम, लाइसेंस नंबर, लाइसेंस धारक का नाम और लाइसेंस प्राप्त परिसर का पता), नियुक्त फार्मासिस्टों का नाम, पंजीकरण संख्या व फोटो, और साप्ताहिक स्टॉक प्रकाशित करना होगा। यह जानकारी नियमित रूप से अपडेट करनी होगी। अस्पताल परिसर में चलने वाली या अस्पताल के भर्ती रोगियों के लिए संचालित फार्मेसियों को निर्माता का नाम, ब्रांड का नाम, जेनेरिक दवा का नाम, PTR (खुदरा विक्रेता मूल्य — अस्पताल) और PTC (उपभोक्ता मूल्य) के साथ मूल्य सूची वेबसाइट पर देनी होगी। सभी फार्मेसियों को वेबसाइट का पता काउंटर पर प्रमुखता से दिखाना होगा और उसे ऐप, QR कोड आदि से उपलब्ध कराना होगा। आदेश की मूल अंग्रेज़ी शब्दावली ही अधिकारिक है; यह सारांश केवल समझने के लिए है और आधिकारिक अनुवाद नहीं है।';

export const dictionaries = { en, hi };

/** Fill {placeholders} in a copy string. */
export function fmt(str, vars) {
  return String(str).replace(/\{(\w+)\}/g, (m, k) =>
    Object.prototype.hasOwnProperty.call(vars || {}, k) ? String(vars[k]) : m
  );
}
