/* ==========================================================================
   Awadh Hospital Pharmacy — demo record data (single source of truth)
   --------------------------------------------------------------------------
   Everything in this file is FICTIONAL sample data for a demonstration
   record. It is not a real pharmacy, licence, pharmacist, stock list or
   price list, and it is not an offer.

   To use real data:
     1. Replace the identity, pharmacists, contacts, stock and prices below.
     2. Run `node tools/build.mjs` to regenerate every page from this file.
     3. Regenerate the QR, poster PDFs and previews (see README).
   ========================================================================== */
(function (root) {
  'use strict';

  root.PHARMACY_DATA = {
    meta: {
      version: '1.0.0',
      /* Canonical deployment root. Every absolute URL is derived from this. */
      siteUrl: 'https://subham460.github.io/design-8/',
      recordPath: 'pharmacy/',
      /* ISO dates are the only date source; labels are derived at build time. */
      stockLastUpdated: '2026-12-28',
      stockNextRefresh: '2027-01-04',
      priceEffective: '2026-12-28',
      stockCadence: 'weekly'
    },

    identity: {
      name: 'Awadh Hospital Pharmacy',
      shortName: 'Awadh Pharmacy',
      shortLocation: 'Gomti Nagar, Lucknow 226010',
      licenceHolder: 'Smt. Meera Srivastava',
      address:
        'Shop No. G-04, Ground Floor, Awadh Multispeciality Hospital, Sector 14, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
      licences: [
        { form: 'Form 20', number: 'LKO/20/2026/01847' },
        { form: 'Form 21', number: 'LKO/21/2026/01848' },
        { form: 'Form 20F', number: 'LKO/20F/2026/01849' }
      ]
    },

    contacts: {
      phoneDisplay: '+91 90000 00000',
      phoneHref: 'tel:+919000000000',
      whatsapp: 'https://wa.me/919000000000',
      email: 'records@awadhpharmacy.in',
      hoursKey: 'hours'
    },

    pharmacists: [
      {
        id: 'ananya',
        name: 'Dr. Ananya Tripathi',
        roleKey: 'pic',
        registration: 'UP/SPC/2014/04821',
        consentDate: '2026-08-14',
        photo: 'assets/img/pharmacist-ananya.webp',
        photoWidth: 640,
        photoHeight: 800
      },
      {
        id: 'rohan',
        name: 'Rohan Srivastava',
        roleKey: 'hospital',
        registration: 'UP/SPC/2018/11276',
        consentDate: '2026-09-02',
        photo: 'assets/img/pharmacist-rohan.webp',
        photoWidth: 640,
        photoHeight: 800
      }
    ],

    /* 28 items: 20 in stock, 6 low stock, 2 out of stock.
       `name` is the medicine name as printed; `nameHi` is only supplied for
       devices and other generic items that are not drug brand names. */
    stock: [
      { name: 'Paracetamol 650 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'pain', status: 'in' },
      { name: 'Aceclofenac 100 mg + Paracetamol 325 mg', form: 'Tablet · strip of 10', formHi: 'टैबलेट · 10 की पट्टी', categoryKey: 'pain', status: 'in' },
      { name: 'Pantoprazole 40 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'gastro', status: 'in' },
      { name: 'Ondansetron 4 mg', form: 'Tablet · strip of 10', formHi: 'टैबलेट · 10 की पट्टी', categoryKey: 'gastro', status: 'low' },
      { name: 'Amoxicillin 500 mg', form: 'Capsule · strip of 10', formHi: 'कैप्सूल · 10 की पट्टी', categoryKey: 'antibiotics', status: 'in' },
      { name: 'Azithromycin 500 mg', form: 'Tablet · strip of 5', formHi: 'टैबलेट · 5 की पट्टी', categoryKey: 'antibiotics', status: 'low' },
      { name: 'Ceftriaxone 1 g', form: 'Injection · vial with diluent', formHi: 'इंजेक्शन · डाइल्यूएंट के साथ शीशी', categoryKey: 'antibiotics', status: 'in' },
      { name: 'Metronidazole 400 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'antibiotics', status: 'in' },
      { name: 'Metformin 500 mg', form: 'Tablet · strip of 20', formHi: 'टैबलेट · 20 की पट्टी', categoryKey: 'diabetes', status: 'in' },
      { name: 'Glimepiride 2 mg', form: 'Tablet · strip of 10', formHi: 'टैबलेट · 10 की पट्टी', categoryKey: 'diabetes', status: 'in' },
      { name: 'Insulin glargine 100 IU/mL', form: 'Pre-filled pen · 3 mL', formHi: 'प्री-फिल्ड पेन · 3 mL', categoryKey: 'diabetes', status: 'low' },
      { name: 'Atorvastatin 10 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'cardiac', status: 'in' },
      { name: 'Telmisartan 40 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'cardiac', status: 'in' },
      { name: 'Amlodipine 5 mg', form: 'Tablet · strip of 15', formHi: 'टैबलेट · 15 की पट्टी', categoryKey: 'cardiac', status: 'in' },
      { name: 'Aspirin 75 mg', form: 'Tablet · strip of 14', formHi: 'टैबलेट · 14 की पट्टी', categoryKey: 'cardiac', status: 'low' },
      { name: 'Salbutamol 100 mcg', form: 'Inhaler · 200 metered doses', formHi: 'इनहेलर · 200 मीटर्ड खुराक', categoryKey: 'respiratory', status: 'in' },
      { name: 'Budesonide 200 mcg', form: 'Rotacaps · pack of 30', formHi: 'रोटाकैप · 30 का पैक', categoryKey: 'respiratory', status: 'low' },
      { name: 'Montelukast 10 mg + Levocetirizine 5 mg', form: 'Tablet · strip of 10', formHi: 'टैबलेट · 10 की पट्टी', categoryKey: 'respiratory', status: 'in' },
      { name: 'Levothyroxine 50 mcg', form: 'Tablet · strip of 30', formHi: 'टैबलेट · 30 की पट्टी', categoryKey: 'hormonal', status: 'in' },
      { name: 'Vitamin D3 60,000 IU', form: 'Sachet · pack of 4', formHi: 'सैशे · 4 का पैक', categoryKey: 'nutraceuticals', status: 'in' },
      { name: 'Oral rehydration salts 21.8 g', form: 'Sachet · pack of 5', formHi: 'सैशे · 5 का पैक', categoryKey: 'nutraceuticals', status: 'in' },
      { name: 'Iron + Folic Acid', form: 'Tablet · strip of 30', formHi: 'टैबलेट · 30 की पट्टी', categoryKey: 'nutraceuticals', status: 'out' },
      { name: 'Digital thermometer', nameHi: 'डिजिटल थर्मामीटर', form: 'Flexible tip · 1 unit', formHi: 'फ्लेक्सिबल टिप · 1 यूनिट', categoryKey: 'devices', status: 'in' },
      { name: 'Glucometer test strips', nameHi: 'ग्लूकोमीटर टेस्ट स्ट्रिप', form: 'Pack of 25 strips', formHi: '25 स्ट्रिप का पैक', categoryKey: 'devices', status: 'low' },
      { name: 'Pulse oximeter', nameHi: 'पल्स ऑक्सीमीटर', form: 'Fingertip · 1 unit', formHi: 'फिंगरटिप · 1 यूनिट', categoryKey: 'devices', status: 'out' },
      { name: 'N95 respirator masks', nameHi: 'N95 रेस्पिरेटर मास्क', form: 'Pack of 5', formHi: '5 का पैक', categoryKey: 'devices', status: 'in' },
      { name: 'Sterile gauze dressing 10 × 10 cm', nameHi: 'स्टेराइल गॉज़ ड्रेसिंग 10 × 10 सेमी', form: 'Pack of 5', formHi: '5 का पैक', categoryKey: 'devices', status: 'in' },
      { name: 'Hand sanitizer 500 mL', nameHi: 'हैंड सैनिटाइज़र 500 mL', form: '70% alcohol · pump bottle', formHi: '70% अल्कोहल · पंप बोतल', categoryKey: 'devices', status: 'in' }
    ],

    /* 20 fictional price rows. PTR and PTC are in Indian Rupees per pack. */
    prices: [
      { manufacturer: 'Arogya Labs Pvt. Ltd.', brand: 'Arogya-P 650', generic: 'Paracetamol 650 mg tablet', ptr: 22.4, ptc: 26.0 },
      { manufacturer: 'Arogya Labs Pvt. Ltd.', brand: 'Arogya-Ace SP', generic: 'Aceclofenac 100 mg + Paracetamol 325 mg tablet', ptr: 74.0, ptc: 86.0 },
      { manufacturer: 'Ganga Therapeutics', brand: 'Ganga-Pant 40', generic: 'Pantoprazole 40 mg tablet', ptr: 68.5, ptc: 79.0 },
      { manufacturer: 'Ganga Therapeutics', brand: 'Ganga-On 4', generic: 'Ondansetron 4 mg tablet', ptr: 31.2, ptc: 36.0 },
      { manufacturer: 'Kashi Life Sciences', brand: 'Kashi-Mox 500', generic: 'Amoxicillin 500 mg capsule', ptr: 86.0, ptc: 99.0 },
      { manufacturer: 'Kashi Life Sciences', brand: 'Kashi-Zith 500', generic: 'Azithromycin 500 mg tablet', ptr: 112.0, ptc: 129.0 },
      { manufacturer: 'Saryu Pharma', brand: 'Saryu-Cef 1g', generic: 'Ceftriaxone 1 g injection', ptr: 348.0, ptc: 399.0 },
      { manufacturer: 'Saryu Pharma', brand: 'Saryu-Met 400', generic: 'Metronidazole 400 mg tablet', ptr: 24.0, ptc: 28.0 },
      { manufacturer: 'Awadh Biotech', brand: 'Awadh-Met 500', generic: 'Metformin 500 mg tablet', ptr: 34.5, ptc: 40.0 },
      { manufacturer: 'Awadh Biotech', brand: 'Awadh-Gli 2', generic: 'Glimepiride 2 mg tablet', ptr: 79.0, ptc: 92.0 },
      { manufacturer: 'Awadh Biotech', brand: 'Awadh-Glar 100', generic: 'Insulin glargine 100 IU/mL pen', ptr: 690.0, ptc: 780.0 },
      { manufacturer: 'Tulsipur Healthcare', brand: 'Tulsi-Stat 10', generic: 'Atorvastatin 10 mg tablet', ptr: 92.0, ptc: 105.0 },
      { manufacturer: 'Tulsipur Healthcare', brand: 'Tulsi-Tel 40', generic: 'Telmisartan 40 mg tablet', ptr: 64.0, ptc: 74.0 },
      { manufacturer: 'Tulsipur Healthcare', brand: 'Tulsi-Aml 5', generic: 'Amlodipine 5 mg tablet', ptr: 26.0, ptc: 30.0 },
      { manufacturer: 'Gomti Formulations', brand: 'Gomti-Asp 75', generic: 'Aspirin 75 mg tablet', ptr: 18.0, ptc: 21.0 },
      { manufacturer: 'Gomti Formulations', brand: 'Gomti-Sal 100', generic: 'Salbutamol 100 mcg inhaler', ptr: 138.0, ptc: 159.0 },
      { manufacturer: 'Bundelkhand Labs', brand: 'Bundel-Bud 200', generic: 'Budesonide 200 mcg rotacap', ptr: 196.0, ptc: 225.0 },
      { manufacturer: 'Bundelkhand Labs', brand: 'Bundel-Mont LC', generic: 'Montelukast 10 mg + Levocetirizine 5 mg tablet', ptr: 142.0, ptc: 164.0 },
      { manufacturer: 'Kashi Life Sciences', brand: 'Kashi-Thy 50', generic: 'Levothyroxine 50 mcg tablet', ptr: 118.0, ptc: 136.0 },
      { manufacturer: 'Arogya Labs Pvt. Ltd.', brand: 'Arogya-D3 60K', generic: 'Cholecalciferol 60,000 IU sachet', ptr: 39.0, ptc: 45.0 }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
