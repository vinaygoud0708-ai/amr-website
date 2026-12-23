// Hand-picked videos from the official YouTube channel, with titles in both languages.
// The daily refresh adds newer uploads automatically (content/latest-videos.json).
//
// cat:   'assembly' | 'press' | 'ground' (yatras, deekshas, protests) | 'nirmal'
// topic: a key from `topics` in leader.mjs, or null
// short: true for vertical YouTube Shorts
// To add one: copy a line, change the id (from the YouTube link), date, length in seconds and titles.

const v = (id, date, secs, short, cat, topic, en, te) => ({ id, date, secs, short, cat, topic, title: [en, te] });

export default [
  // In the Assembly
  v('HBJYZP-P3Fc', '2026-12-21', 117, true, 'assembly', 'youth', '“Narco-terrorism” is targeting our youth', 'మన యువతను లక్ష్యంగా చేసుకున్న ‘నార్కో టెర్రరిజం’'),
  v('aJWjnnRz7jA', '2026-12-21', 1178, false, 'assembly', 'youth', 'Nasha Mukt Bharat: his full speech on a drug-free Telangana', 'నశా ముక్త భారత్: డ్రగ్స్ రహిత తెలంగాణపై పూర్తి ప్రసంగం'),
  v('vDcR9AeoClM', '2026-12-23', 103, false, 'assembly', null, 'Zero Hour: equipment for Nirmal’s critical care hospital', 'జీరో అవర్: నిర్మల్ క్రిటికల్ కేర్ ఆసుపత్రికి వైద్య పరికరాలు'),
  v('FVrGXMzC3WM', '2026-12-22', 102, true, 'assembly', null, '₹10 crore of equipment still pending for Nirmal’s critical care hospital', 'నిర్మల్ క్రిటికల్ కేర్ ఆసుపత్రికి ఇంకా రాని ₹10 కోట్ల పరికరాలు'),
  v('c6uAAr_MyNM', '2026-12-22', 60, true, 'assembly', 'youth', 'Drug cases: 81.9% convicted nationally, 48.1% in Telangana', 'డ్రగ్స్ కేసుల్లో శిక్షలు: దేశంలో 81.9%, తెలంగాణలో 48.1%'),
  v('7g7p9ZDw81U', '2026-12-22', 74, false, 'assembly', 'youth', 'Drugs mean darkness, destruction, devastation', 'డ్రగ్స్ అంటే చీకటి, విధ్వంసం, వినాశనం'),
  v('L2mNouJAwGA', '2026-12-21', 117, false, 'assembly', 'youth', 'The drug menace is spreading in Telangana', 'తెలంగాణలో విజృంభిస్తున్న డ్రగ్స్ మహమ్మారి'),
  v('h4yoSobFAUY', '2026-12-21', 91, false, 'assembly', 'youth', 'Steps towards a drug-free India', 'నశా ముక్త భారత్ వైపు అడుగులు'),
  v('fLxSqULKA4M', '2026-09-09', 68, true, 'assembly', 'house', 'Agenda released at 11 pm, saying only “other business, if any”', 'రాత్రి 11కు ఎజెండా.. అందులో “ఇతర వ్యవహారాలు, ఏవైనా ఉంటే” అని మాత్రమే'),
  v('3axvzDEn4uo', '2026-09-11', 100, true, 'assembly', 'youth', 'IIIT Basara needs ₹250 crore a year but gets ₹40 crore', 'ఏటా ₹250 కోట్లు అవసరం.. ₹40 కోట్లతో ఐఐఐటీ బాసర'),
  v('zsKxsECtvtE', '2026-03-31', 19, true, 'assembly', 'land', '“The bulldozer will come here too”', '“ఇక్కడికి కూడా బుల్డోజర్ వస్తది”'),
  v('cZnPLeV_lCc', '2026-03-25', 122, true, 'assembly', 'money', 'What happened to the promises made to RTC employees?', 'ఆర్టీసీ ఉద్యోగులకు ఇచ్చిన హామీలు ఏమయ్యాయి?'),
  v('sb-qWXLVhIc', '2026-04-02', 66, true, 'assembly', 'money', '“Which budget figure is the correct one, sir?”', '“ఏది సార్ కరెక్ట్ బడ్జెట్?”'),
  v('P5geGB1pel4', '2026-03-26', 39, true, 'assembly', 'money', 'Guarantees that come without a warranty', 'వారంటీ లేని గ్యారంటీలు'),
  v('pCd4lVFPzwg', '2026-03-24', 68, true, 'assembly', 'money', 'A government breaking the backs of the poor', 'ఇది పేదల నడ్డి విరుస్తున్న ప్రభుత్వం'),
  v('iXhI01sNBLk', '2026-03-30', 94, true, 'assembly', 'house', 'Hate Speech Bill: immunity for officers, injustice for citizens', 'హేట్ స్పీచ్ బిల్లు: అధికారులకు రక్షణ, సామాన్యులకు అన్యాయం'),
  v('-Mi1GzDe2Rk', '2026-01-05', 158, false, 'assembly', null, 'Speech in the House, 5 January 2026', 'సభలో ప్రసంగం, 5 జనవరి 2026'),
  v('KWBdS2sPmoo', '2026-01-02', 2138, false, 'assembly', null, 'Full speech in the winter session, 2 January 2026', 'శీతాకాల సమావేశాల్లో పూర్తి ప్రసంగం, 2 జనవరి 2026'),
  v('dy7Mr84AHBA', '2025-12-29', 167, false, 'assembly', null, 'Speech in the House, 29 December 2025', 'సభలో ప్రసంగం, 29 డిసెంబర్ 2025'),
  v('tc7IxR1zQ4o', '2025-08-31', 2137, false, 'assembly', null, 'Full speech, 31 August 2025', 'పూర్తి ప్రసంగం, 31 ఆగస్టు 2025'),
  v('tU2eDmdwUrM', '2025-08-31', 227, false, 'assembly', null, 'Aleti roars in the Assembly', 'అసెంబ్లీలో ఏలేటి గర్జన'),
  v('dYcVcyPUkwM', '2025-03-24', 58, true, 'assembly', 'farmers', 'Raising the ethanol factory in the Assembly', 'ఇథనాల్ ఫ్యాక్టరీపై అసెంబ్లీలో ఏలేటి'),
  v('wsYPQ2pyH6k', '2024-07-26', 36, true, 'assembly', 'farmers', 'No money for Rythu Bandhu, but ₹5,000 crore for Kodangal', 'రైతుబంధుకు పైసల్ లేవంట.. కానీ కొడంగల్‌కు 5 వేల కోట్లు'),
  v('xu6WDEJ5JYE', '2023-12-20', 2917, false, 'assembly', null, 'Full speech, 20 December 2023', 'పూర్తి ప్రసంగం, 20 డిసెంబర్ 2023'),

  // Across Telangana: yatras, deekshas and protests
  v('cZLMrpXiyGc', '2026-11-03', 10042, false, 'ground', 'house', 'Maha Padayatra in Nirmal', 'నిర్మల్‌లో మహా పాదయాత్ర'),
  v('u380clZY3Ws', '2026-11-06', 52, true, 'ground', 'youth', '“Gen-Z and Gen-Bharat stand with Modi”', '“Gen-Z, Gen-Bharat మోదీ గారి వెంట ఉన్నారు”'),
  v('t4Xofl7lC6U', '2026-12-02', 230, false, 'ground', 'women', 'Namo Nari Ashirvada Yatra for women’s reservation', 'మహిళా రిజర్వేషన్ కోసం నమో నారీ ఆశీర్వాద యాత్ర'),
  v('hOOfwFpDHLg', '2026-10-29', 377, false, 'ground', 'land', 'No rest until the Jawaharnagar dump yard is fixed for good', 'జవహర్‌నగర్ డంప్‌యార్డ్‌కు శాశ్వత పరిష్కారం వచ్చే వరకు పోరాటం'),
  v('EYsZPPzgI9I', '2026-09-01', 30, true, 'ground', 'youth', '“Illegal arrests cannot stop the BJP’s fight”', '“అక్రమ అరెస్టులతో బీజేపీ ప్రజా పోరాటాన్ని ఆపలేరు”'),
  v('_7vz5SsEg-A', '2026-08-25', 97, true, 'ground', 'youth', 'Release every pending fee reimbursement rupee now', 'పెండింగ్ ఫీజు రీయింబర్స్‌మెంట్ బకాయిలు వెంటనే విడుదల చేయాలి'),
  v('QAcMB9Ab_HM', '2026-05-27', 109, true, 'ground', 'farmers', 'Rythu Gosa, BJP Bharosa: on the road with farmers', 'రైతు గోస – బీజేపీ భరోసా: రైతుల మధ్య'),
  v('ngudS4FJQpM', '2026-05-26', 1230, false, 'ground', 'farmers', 'Rythu Gosa, BJP Bharosa yatra, day 2', 'రైతు గోస – బీజేపీ భరోసా యాత్ర, రెండో రోజు'),
  v('eZ0GESjBAiU', '2026-05-27', 97, true, 'ground', 'farmers', 'Rythu Gosa, BJP Bharosa yatra', 'రైతు గోస – బీజేపీ భరోసా యాత్ర'),
  v('3jK-FyMoyeo', '2025-03-31', 208, false, 'ground', null, 'Placed under house arrest', 'బీజేఎల్పీ నేత ఏలేటి హౌస్ అరెస్ట్'),
  v('rtOn_Tj3DBM', '2025-04-01', 60, true, 'ground', 'land', '“Who are you handing this land to, CM?”', '“భూమిని ఏ గుంట నక్కకు కట్టబెడుతున్నారు సీఎం గారు?”'),
  v('Wnci0sk_y0c', '2024-10-25', 4829, false, 'ground', 'land', 'BJP Maha Dharna for families hit by the Musi project', 'మూసీ బాధితులకు అండగా బీజేపీ మహా ధర్నా'),
  v('hunvOe0T-Kc', '2024-09-30', 26340, false, 'ground', 'farmers', 'Rythu Deeksha at Indira Park, Hyderabad', 'ఇందిరా పార్క్ వద్ద రైతు హామీల సాధన దీక్ష'),
  v('aVkpckmWY_k', '2024-10-05', 53, true, 'ground', 'farmers', 'Rythu Deeksha: the highlights', 'రైతు హామీల సాధన దీక్ష హైలైట్స్'),
  v('xVCuFcyi-ZU', '2024-09-29', 34, true, 'ground', 'farmers', 'Deeksha for farmers’ promises at Indira Park', 'ఇందిరా పార్క్ వద్ద రైతు హామీల సాధన దీక్ష'),
  v('iVBdAclQMkQ', '2024-08-23', 456, false, 'ground', 'farmers', 'Rythu Maha Dharna with Adilabad MP Godam Nagesh', 'ఆదిలాబాద్ ఎంపీ గోడం నగేష్‌తో రైతు మహా ధర్నా'),
  v('vdSxfE0Ases', '2024-07-20', 342, false, 'ground', 'youth', 'At the BJYM Maha Dharna for unemployed youth', 'బీజేవైఎం నిరుద్యోగ మహా ధర్నాలో'),

  // Press meets and statements
  v('8E2n7aSXWfk', '2026-12-18', 1020, false, 'press', 'money', 'Press meet: Global Summit, women’s reservation, 22-A and Dharani', 'ప్రెస్ మీట్: గ్లోబల్ సమ్మిట్, మహిళా రిజర్వేషన్, 22-A, ధరణి'),
  v('6elBceQ2EP8', '2026-12-18', 107, false, 'press', 'women', 'On the parties that blocked women’s reservation', 'మహిళా రిజర్వేషన్లను అడ్డుకున్న కాంగ్రెస్‌పై'),
  v('ZeyXhIPETNc', '2026-12-18', 90, false, 'press', 'money', 'A global summit, or a summit of dance shows?', 'తెలంగాణ గ్లోబల్ సమ్మిట్‌నా? రికార్డింగ్ డ్యాన్స్‌ల సమ్మిట్‌నా?'),
  v('XHMhyO0XRY8', '2026-12-18', 102, true, 'press', 'land', '“Not Revanth Reddy. Leaks Reddy.”', '“రేవంత్ రెడ్డి కాదు.. లీకుల రెడ్డి”'),
  v('rdiVoLijP5I', '2026-10-16', 66, true, 'press', 'land', 'The Dharani forensic audit happened because the BJLP demanded it', 'బీజేఎల్పీ డిమాండ్‌తోనే ధరణిపై ఫోరెన్సిక్ ఆడిట్'),
  v('yTGGh-LdB-E', '2026-09-19', 75, false, 'press', 'land', 'Why won’t the government take back 23 lakh acres from Dharani?', 'ధరణి అక్రమ 23 లక్షల ఎకరాలను ప్రభుత్వం ఎందుకు వెనక్కి తీసుకోవడం లేదు?'),
  v('WbgVdjG72r4', '2026-09-12', 45, true, 'press', 'money', '“The BJP will expose every act of corruption”', '“మీరు చేసే ప్రతి అవినీతిని బీజేపీ బయటపెడుతుంది”'),
  v('SzMfm5LzdB0', '2026-08-11', 96, true, 'press', 'money', '₹4 lakh crore of debt, and thousands of crores for Musi contractors', '4 లక్షల కోట్ల అప్పు.. గుత్తేదారులకు వేల కోట్ల మూసీ ప్రాజెక్ట్'),
  v('Mt617S3uuOY', '2026-04-11', 67, true, 'press', 'money', 'Congress failed Telangana', 'తెలంగాణను మోసం చేసిన కాంగ్రెస్'),
  v('31uogcPkH48', '2026-02-14', 490, false, 'press', null, 'Press meet, 14 February 2026', 'ప్రెస్ మీట్, 14 ఫిబ్రవరి 2026'),
  v('CCw_unf-xog', '2024-07-25', 120, false, 'press', 'land', 'Musi development: a ₹1 lakh crore scam', 'మూసీ అభివృద్ధి: లక్ష కోట్ల కుంభకోణం'),
  v('jSo-qsrpMbg', '2024-05-17', 29, true, 'press', null, '“Only once, fasak!” on the BRS', '“ఓన్లీ వన్స్ ఫసక్!”'),
  v('mIlBAzzBC3o', '2024-05-17', 59, true, 'press', 'farmers', 'KCR then, Revanth now: the same story for farmers', 'అప్పుడు కేసీఆర్ – ఇప్పుడు రేవంత్.. దొందూ దొందే'),

  // Nirmal
  v('hVFDooMtzuY', '2026-11-12', 1029, false, 'nirmal', null, 'Press meet: only the BJP brought funds to Nirmal', 'ప్రెస్ మీట్: నిర్మల్‌కు నిధులు తెచ్చింది బీజేపీ మాత్రమే'),
  v('8iOd9XLV-i4', '2026-04-08', 51, true, 'nirmal', 'youth', 'Bringing world-class education to Nirmal', 'నిర్మల్‌కు ప్రపంచ స్థాయి విద్య'),
  v('unkBJYB28FQ', '2026-04-02', 35, true, 'nirmal', null, 'Sri Hanuman Janmotsav celebrations in Nirmal', 'నిర్మల్‌లో శ్రీ హనుమాన్ జన్మోత్సవ వేడుకలు'),
  v('vu5cxptDIX0', '2023-11-26', 947, false, 'nirmal', null, 'PM Modi’s Vijaya Sankalpa Sabha in Nirmal', 'నిర్మల్‌లో ప్రధాని మోదీ విజయ సంకల్ప సభ'),
  v('Yd502zQA0DM', '2023-11-27', 28, true, 'nirmal', null, 'On stage with PM Modi in Nirmal', 'నిర్మల్‌లో ప్రధాని మోదీతో వేదికపై'),
];

// The same clip uploaded a second time in another shape. Left out so nothing appears twice.
export const duplicates = ['1yhLSNbZRvE', 'wQe_pyDLO60', 'TP1V8-py450', 'DylrAUvk5s8', '7OMUzdTH45w', 'amgncYW2fpY', 'ZJXdwrCPzSA', 'NAMuqZL8i7A'];

export const channel = {
  url: 'https://www.youtube.com/@AlletiMaheshwarReddy',
  subscribers: '12.9K',
  videos: '1,200+',
};
