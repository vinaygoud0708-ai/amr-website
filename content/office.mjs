// Office details. Edit here, then run:  node src/build.mjs
// Anything set to null is not shown; the page asks people to call the helpline instead.
// Text is written as [English, Telugu].

export default {
  siteUrl: 'https://vinaygoud0708-ai.github.io/amr-website', // change this if the site moves to its own domain

  helpline: { display: '+91 86869 39305', tel: '+918686939305' },
  whatsapp: '918686939305', // CONFIRM this number is on WhatsApp. Set to null if it is not.
  landline: null, // e.g. { display: '08734 000000', tel: '+918734000000' }
  email: null,

  // CONFIRM with the office, e.g. ['Monday to Saturday, 10 am to 1 pm', 'సోమవారం నుండి శనివారం వరకు, ఉదయం 10 నుండి 1 వరకు']
  visitingHours: null,

  offices: {
    nirmal: {
      name: ['MLA Camp Office, Nirmal', 'ఎమ్మెల్యే క్యాంపు కార్యాలయం, నిర్మల్'],
      address: ['Gajulpet, Nirmal, Nirmal district, Telangana 504106', 'గాజులపేట, నిర్మల్, నిర్మల్ జిల్లా, తెలంగాణ 504106'],
      mapQuery: 'Gajulpet, Nirmal, Telangana 504106', // replace with the office's exact Google Maps pin
    },
    hyderabad: {
      name: ['Hyderabad office', 'హైదరాబాద్ కార్యాలయం'],
      address: ['Legislative Assembly or residence office, Hyderabad. The office confirms the place when it fixes your meeting.', 'శాసనసభ లేదా నివాస కార్యాలయం, హైదరాబాద్. సమావేశం ఖరారైనప్పుడు స్థలాన్ని కార్యాలయం తెలియజేస్తుంది.'],
    },
  },

  // Add name and phone when the office confirms them, e.g. person: ['Name', 'పేరు'], phone: { display, tel }
  desks: [
    { desk: ['Appointments and visits', 'అపాయింట్‌మెంట్లు, సందర్శనలు'], handles: ['Meetings with the MLA, invitations, delegations', 'ఎమ్మెల్యేతో సమావేశాలు, ఆహ్వానాలు, ప్రతినిధి బృందాలు'], person: null, phone: null },
    { desk: ['Praja Darbar and grievances', 'ప్రజా దర్బార్, ఫిర్యాదులు'], handles: ['New complaints and follow-up on ticket numbers', 'కొత్త ఫిర్యాదులు, టికెట్ల పురోగతి'], person: null, phone: null },
    { desk: ['CMRF and medical help', 'సీఎంఆర్‌ఎఫ్, వైద్య సహాయం'], handles: ['Relief fund letters, hospital bills, Aarogyasri', 'సహాయ నిధి సిఫార్సు లేఖలు, ఆసుపత్రి బిల్లులు, ఆరోగ్యశ్రీ'], person: null, phone: null },
    { desk: ['Roads, water and electricity', 'రోడ్లు, తాగునీరు, విద్యుత్'], handles: ['R&B, Panchayat Raj, Mission Bhagiratha, power supply', 'ఆర్&బీ, పంచాయతీరాజ్, మిషన్ భగీరథ, విద్యుత్ సరఫరా'], person: null, phone: null },
    { desk: ['Revenue, pensions and agriculture', 'రెవెన్యూ, పింఛన్లు, వ్యవసాయం'], handles: ['Land records, Aasara pensions, irrigation, crop issues', 'భూ రికార్డులు, ఆసరా పింఛన్లు, సాగునీరు, పంట సమస్యలు'], person: null, phone: null },
    { desk: ['Press and media', 'పత్రికలు, మీడియా'], handles: ['Statements, interviews, photographs', 'ప్రకటనలు, ఇంటర్వ్యూలు, ఫొటోలు'], person: null, phone: null },
  ],

  social: [
    { name: 'Facebook', handle: 'MaheshwarReddyOfficial', url: 'https://www.facebook.com/MaheshwarReddyOfficial/', count: '93K' },
    { name: 'X', handle: '@maheshreddy_bjp', url: 'https://x.com/maheshreddy_bjp', count: null },
    { name: 'Instagram', handle: '@alletimaheshwarreddy', url: 'https://www.instagram.com/alletimaheshwarreddy/', count: '62.6K' },
    { name: 'YouTube', handle: 'AlletiMaheshwarReddy', url: 'https://www.youtube.com/@AlletiMaheshwarReddy', count: '12.9K' },
  ],
};
