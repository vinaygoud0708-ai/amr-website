// Development works. Every entry needs a published source and the month it was reported.
// status: 'completed' (inaugurated or finished)
//         'ongoing'   (foundation stone laid or work started)
//         'proposed'  (sanctioned or planned, work not yet reported as started)
// mandals: ids from lists.mjs, or 'all' for the whole constituency.
// funding: 'state' | 'central' | 'mgnregs' | null when the report does not say.

export default [
  {
    title: ['Mission Bhagiratha monitoring building', 'మిషన్ భగీరథ పర్యవేక్షణ భవనం'],
    place: ['Soan mandal centre', 'సోన్ మండల కేంద్రం'],
    mandals: ['soan'], type: 'water', status: 'completed', amount: '₹2.74 crore', amountTe: '₹2.74 కోట్లు', funding: null,
    note: ['Inaugurated in December 2026.', '2026 డిసెంబర్‌లో ప్రారంభోత్సవం జరిగింది.'],
    date: '2026-12', source: { name: 'HMTV', url: 'https://www.hmtvlive.com/telugu-news/adilabad/aleti-maheshwar-reddy-opens-mission-bhagiratha-block-in-soan-nirmal-220106' },
  },
  {
    title: ['Compound wall and shed, Sri Shiva Markandeya Temple', 'శ్రీ శివ మార్కండేయ దేవాలయం ప్రహరీ గోడ, షెడ్'],
    place: ['Shanthinagar, Nirmal town', 'శాంతినగర్, నిర్మల్ పట్టణం'],
    mandals: ['nirmal-urban'], type: 'temple', status: 'ongoing', amount: '₹20 lakh', amountTe: '₹20 లక్షలు', funding: null,
    note: ['Foundation stone laid.', 'శంకుస్థాపన జరిగింది.'],
    date: '2026-12', source: { name: 'HMTV', url: 'https://www.hmtvlive.com/telugu-news/adilabad/nirmal-mla-maheshwar-reddy-lays-stone-for-temple-works-220760' },
  },
  {
    title: ['Renuka Yellamma Temple construction', 'రేణుక ఎల్లమ్మ ఆలయ నిర్మాణం'],
    place: ['Gajulpet, Nirmal town', 'గాజులపేట, నిర్మల్ పట్టణం'],
    mandals: ['nirmal-urban'], type: 'temple', status: 'ongoing', amount: '₹12 lakh', amountTe: '₹12 లక్షలు', funding: null,
    note: ['Bhoomi puja performed.', 'భూమిపూజ జరిగింది.'],
    date: '2026-10', source: { name: 'HMTV', url: 'https://www.hmtvlive.com/telugu-news/adilabad/mla-maheshwar-reddy-lays-foundation-for-yellamma-temple-200414' },
  },
  {
    title: ['KGBV school: extra classrooms, toilets and compound wall', 'కేజీబీవీ పాఠశాల: అదనపు తరగతి గదులు, మరుగుదొడ్లు, ప్రహరీ గోడ'],
    place: ['Jam village', 'జాం గ్రామం'],
    mandals: ['sarangapur'], type: 'school', status: 'ongoing', amount: '₹38 lakh', amountTe: '₹38 లక్షలు', funding: null,
    note: ['Work launched with bhoomi puja.', 'భూమిపూజతో పనులు ప్రారంభమయ్యాయి.'],
    date: '2026-07', source: { name: 'V6 Velugu', url: 'https://www.v6velugu.com/mla-eleti-maheshwar-reddy-launches-%E2%82%B990-lakh-development-works-in-sarangapur' },
  },
  {
    title: ['Gram panchayat building, Anganwadi centre and women’s group building', 'గ్రామ పంచాయతీ భవనం, అంగన్‌వాడీ కేంద్రం, మహిళా సంఘం భవనం'],
    place: ['Nagpur village', 'నాగపూర్ గ్రామం'],
    mandals: ['sarangapur'], type: 'community', status: 'ongoing', amount: '₹52 lakh', amountTe: '₹52 లక్షలు', funding: 'mgnregs',
    note: ['Foundation stone laid.', 'శంకుస్థాపన జరిగింది.'],
    date: '2026-07', source: { name: 'V6 Velugu', url: 'https://www.v6velugu.com/mla-eleti-maheshwar-reddy-launches-%E2%82%B990-lakh-development-works-in-sarangapur' },
  },
  {
    title: ['Women’s self-help group buildings, CC roads and drains', 'మహిళా సంఘాల భవనాలు, సీసీ రోడ్లు, డ్రైనేజీలు'],
    place: ['Kautala (B) village', 'కౌట్ల (బి) గ్రామం'],
    mandals: ['sarangapur'], type: 'community', status: 'ongoing', amount: '₹1.06 crore', amountTe: '₹1.06 కోట్లు', funding: null,
    note: ['Foundation stone laid.', 'శంకుస్థాపన జరిగింది.'],
    date: '2026-04', source: { name: 'Lokal', url: 'https://telugu.getlokalapp.com/telangana-news/nirmal/nirmal/mla-lays-foundation-stone-for-several-development-projects-0204-1113-1-16543233' },
  },
  {
    title: ['CC roads and drainage in the SC colony', 'ఎస్సీ కాలనీలో సీసీ రోడ్లు, డ్రైనేజీ'],
    place: ['Parpelli village', 'పార్పెల్లి గ్రామం'],
    mandals: ['laxmanchanda'], type: 'road', status: 'ongoing', amount: null, funding: null,
    note: ['Bhoomi puja performed.', 'భూమిపూజ జరిగింది.'],
    date: '2025-10', source: { name: 'V6 Velugu', url: 'https://www.v6velugu.com/-bjp-mla-yeleti-maheshwar-reddy-lays-foundation-for-development-works-in-nirmal-constituency' },
  },
  {
    title: ['CC roads and drainage in SC colonies', 'ఎస్సీ కాలనీల్లో సీసీ రోడ్లు, డ్రైనేజీ'],
    place: ['Bandala Khanapur and Kamal Kot villages', 'బండల ఖానాపూర్, కమల్ కోట్ గ్రామాలు'],
    mandals: ['mamda'], type: 'road', status: 'ongoing', amount: null, funding: null,
    note: ['Bhoomi puja performed.', 'భూమిపూజ జరిగింది.'],
    date: '2025-10', source: { name: 'V6 Velugu', url: 'https://www.v6velugu.com/-bjp-mla-yeleti-maheshwar-reddy-lays-foundation-for-development-works-in-nirmal-constituency' },
  },
  {
    title: ['28 Panchayat Raj roads, 84 km', '28 పంచాయతీరాజ్ రోడ్లు, 84 కి.మీ.'],
    place: ['Across the constituency', 'నియోజకవర్గం అంతటా'],
    mandals: ['all'], type: 'road', status: 'proposed', amount: '₹69 crore', amountTe: '₹69 కోట్లు', funding: 'state',
    note: ['Sanctioned as part of ₹144.51 crore for roads under the Hybrid Annuity Mode.', 'హైబ్రిడ్ యాన్యుటీ విధానంలో రోడ్లకు మంజూరైన ₹144.51 కోట్లలో భాగం.'],
    date: '2025-10', source: { name: 'The Hans India', url: 'https://www.thehansindia.com/amp/telangana/rs-14451-crore-sanctioned-for-development-works-in-nirmal-1018280' },
  },
  {
    title: ['Town CC roads and drainage', 'పట్టణ సీసీ రోడ్లు, డ్రైనేజీ'],
    place: ['Nirmal town', 'నిర్మల్ పట్టణం'],
    mandals: ['nirmal-urban'], type: 'road', status: 'proposed', amount: '₹18.70 crore', amountTe: '₹18.70 కోట్లు', funding: null,
    note: ['Sanctioned: ₹15 crore, then a further ₹3.70 crore.', 'మంజూరు: తొలుత ₹15 కోట్లు, తర్వాత మరో ₹3.70 కోట్లు.'],
    date: '2025-10', source: { name: 'The Hans India', url: 'https://www.thehansindia.com/amp/telangana/rs-14451-crore-sanctioned-for-development-works-in-nirmal-1018280' },
  },
  {
    title: ['Beeravelli Lift Irrigation restoration', 'బీరవెల్లి ఎత్తిపోతల పథకం పునరుద్ధరణ'],
    place: ['Beeravelli', 'బీరవెల్లి'],
    mandals: ['sarangapur'], type: 'irrigation', status: 'proposed', amount: '₹69.10 lakh', amountTe: '₹69.10 లక్షలు', funding: null,
    note: ['Sanctioned for repair and upgrade.', 'మరమ్మతులు, ఆధునికీకరణకు మంజూరు.'],
    date: '2025-10', source: { name: 'The Hans India', url: 'https://www.thehansindia.com/amp/telangana/rs-14451-crore-sanctioned-for-development-works-in-nirmal-1018280' },
  },
  {
    title: ['Adilabad–Nirmal–Armoor railway line', 'ఆదిలాబాద్–నిర్మల్–ఆర్మూర్ రైల్వే లైన్'],
    place: ['Through Nirmal', 'నిర్మల్ మీదుగా'],
    mandals: ['all'], type: 'rail', status: 'proposed', amount: null, funding: 'central',
    note: ['Survey completed in 2025. Raised again with the Railway Minister in July 2026.', '2025లో సర్వే పూర్తయింది. 2026 జూలైలో రైల్వే మంత్రి దృష్టికి మళ్లీ తీసుకెళ్లారు.'],
    date: '2026-07', source: { name: 'Deccan Chronicle', url: 'https://www.deccanchronicle.com/southern-states/telangana/maheshwar-reddy-hails-new-rail-line-for-north-telangana-connectivity-1975398' },
  },
];

export const statuses = {
  completed: ['Completed', 'పూర్తయింది'],
  ongoing: ['Ongoing', 'కొనసాగుతోంది'],
  proposed: ['Proposed', 'ప్రతిపాదిత'],
};

export const types = {
  road: ['Roads and drains', 'రోడ్లు, డ్రైనేజీ'],
  temple: ['Temples', 'దేవాలయాలు'],
  school: ['Schools', 'పాఠశాలలు'],
  water: ['Drinking water', 'తాగునీరు'],
  irrigation: ['Irrigation', 'సాగునీరు'],
  community: ['Community buildings', 'సామాజిక భవనాలు'],
  rail: ['Railways', 'రైల్వే'],
};

export const fundings = {
  state: ['State funds', 'రాష్ట్ర నిధులు'],
  central: ['Central project', 'కేంద్ర ప్రాజెక్టు'],
  mgnregs: ['Employment guarantee funds', 'ఉపాధి హామీ నిధులు'],
};
