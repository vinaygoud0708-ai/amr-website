// Press coverage, newest first. Link to the report; write your own short headline, do not copy theirs.
// topic: a key from `topics` in leader.mjs, or 'leader' (his role) or 'nirmal' (the constituency).

const n = (date, source, url, topic, en, te) => ({ date, source, url, topic, title: [en, te] });

export const news = [
  n('2026-12-19', 'The Hans India', 'https://www.thehansindia.com/news/cities/hyderabad/bjp-leader-demands-white-paper-on-investments-1153116', 'money',
    'Demands a white paper on the Future City and Davos investment claims', 'ఫ్యూచర్ సిటీ, దావోస్ పెట్టుబడులపై శ్వేతపత్రం ఇవ్వాలని డిమాండ్'),
  n('2026-12-19', 'ANI', 'https://www.aninews.in/news/national/politics/telangana-bjp-leader-questions-rs-97-lakh-crore-investment-claim-at-global-summit-seeks-white-paper-on-mous-and-jobs20261219045448/', 'money',
    'Questions the ₹9.7 lakh crore Global Summit claim: how many jobs?', 'గ్లోబల్ సమ్మిట్ ₹9.7 లక్షల కోట్ల ప్రకటనపై ప్రశ్న: ఎన్ని ఉద్యోగాలు వచ్చాయి?'),
  n('2026-12-04', 'HMTV', 'https://www.hmtvlive.com/telugu-news/adilabad/nirmal-mla-maheshwar-reddy-lays-stone-for-temple-works-220760', 'nirmal',
    'Foundation stone for works at Sri Shiva Markandeya Temple, Nirmal', 'నిర్మల్ శ్రీ శివ మార్కండేయ దేవాలయ పనులకు శంకుస్థాపన'),
  n('2026-12-03', 'HMTV', 'https://www.hmtvlive.com/telugu-news/adilabad/aleti-maheshwar-reddy-opens-mission-bhagiratha-block-in-soan-nirmal-220106', 'nirmal',
    'Opens the Mission Bhagiratha monitoring building in Soan', 'సోన్‌లో మిషన్ భగీరథ పర్యవేక్షణ భవనం ప్రారంభం'),
  n('2026-11-04', 'The Hans India', 'https://www.thehansindia.com/telangana/people-of-italian-origin-are-dreaming-of-becoming-pm-bandi-1139136', 'house',
    'Leads a two-kilometre padayatra through Nirmal in the rain', 'నిర్మల్‌లో వర్షంలోనూ రెండు కిలోమీటర్ల పాదయాత్రకు నాయకత్వం'),
  n('2026-11-03', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-holds-padayatra-in-nirmal-to-counter-congress-campaign-against-sir-2001474', 'house',
    'Padayatra in Nirmal backs the voter-list revision', 'ఓటర్ల జాబితా సవరణకు మద్దతుగా నిర్మల్‌లో పాదయాత్ర'),
  n('2026-11-03', 'E6 TV', 'https://e6tv.in/huge-response-to-bjps-maha-padayatra-in-nirmal/', 'house',
    'Huge turnout for the BJP Maha Padayatra in Nirmal', 'నిర్మల్‌లో బీజేపీ మహా పాదయాత్రకు భారీ స్పందన'),
  n('2026-10-15', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-seeks-probe-into-dharani-bhu-bharati-and-22-a-land-issues-1996216', 'land',
    'Seeks a CBI probe into Dharani, Bhu Bharati and the 22-A land list', 'ధరణి, భూభారతి, 22-A భూ జాబితాపై సీబీఐ విచారణకు డిమాండ్'),
  n('2026-09-14', 'ANI', 'https://www.aninews.in/news/national/general-news/telangana-8220bigwigs-have-one-justice-system-while-poor-have-another8221-bjp-mla-alleti-maheshwar-reddy-on-hydraa-demolitions20260914103542/', 'land',
    'On HYDRAA demolitions: one law for the powerful, another for the poor', 'హైడ్రా కూల్చివేతలపై: పెద్దలకు ఒక న్యాయం, పేదలకు మరో న్యాయం'),
  n('2026-09-13', 'AP7AM', 'https://www.ap7am.com/en/135571/bjp-terms-telangana-assemblys-monsoon-session-a-drama-by-congress-brs', 'house',
    'Calls the monsoon session a drama staged by Congress and BRS', 'వర్షాకాల సమావేశాలు కాంగ్రెస్, బీఆర్ఎస్ ఆడిన నాటకమని విమర్శ'),
  n('2026-09-09', 'ETV Bharat', 'https://www.etvbharat.com/te/state/mla-yeleti-maheshwar-reddy-comments-create-ruckus-in-the-assembly-tgs26090903959', 'house',
    'Questions suspensions of members and village power supply in the House', 'సభ్యుల సస్పెన్షన్, గ్రామాల విద్యుత్ సరఫరాపై సభలో ప్రశ్నలు'),
  n('2026-09-03', 'Telangana Today', 'https://telanganatoday.com/fee-reimbursement-protests-rock-hyderabad-bjp-leaders-detained', 'youth',
    'Detained in Hyderabad while protesting for pending fee reimbursement', 'పెండింగ్ ఫీజు రీయింబర్స్‌మెంట్ కోసం నిరసనలో హైదరాబాద్‌లో నిర్బంధం'),
  n('2026-08-24', 'The Hans India', 'https://www.thehansindia.com/news/cities/hyderabad/rise-above-caste-divisions-stand-united-alleti-1113157', 'leader',
    'At Guru Ravidas Jayanti: rise above caste divisions and stand united', 'గురు రవిదాస్ జయంతిలో: కుల విభేదాలు పక్కనపెట్టి ఐక్యంగా నిలవాలి'),
  n('2026-08-11', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/of-the-rich-for-the-rich-government-landed-in-deep-rooted-corruption-charges-bjp-floor-leader-a-maheshwar-reddy-1978411', 'money',
    'Asks for an account of more than ₹4 lakh crore in state borrowing', '₹4 లక్షల కోట్లకు పైగా అప్పుల లెక్క చెప్పాలని డిమాండ్'),
  n('2026-08-07', 'The Hans India', 'https://www.thehansindia.com/news/cities/hyderabad/bjp-alleges-massive-scams-in-musi-education-projects-1106284', 'money',
    'Seeks probes into Musi, Young India school and power contracts', 'మూసీ, యంగ్ ఇండియా స్కూళ్లు, విద్యుత్ కాంట్రాక్టులపై విచారణకు డిమాండ్'),
  n('2026-07-31', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/maheshwar-reddy-hails-new-rail-line-for-north-telangana-connectivity-1975398', 'nirmal',
    'Meets the Railway Minister on the Adilabad–Nirmal–Armoor line', 'ఆదిలాబాద్–నిర్మల్–ఆర్మూర్ రైల్వే లైన్‌పై రైల్వే మంత్రితో భేటీ'),
  n('2026-05-29', 'The Hans India', 'https://www.thehansindia.com/telangana/perform-or-quit-bjp-to-revanth-1080539', 'farmers',
    'Rythu Gosa yatra ends in Nirmal: “Perform or quit”', 'నిర్మల్‌లో రైతు గోస యాత్ర ముగింపు: “పని చేయండి, లేదా తప్పుకోండి”'),
  n('2026-05-29', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-challenges-cm-to-visit-procurement-centres-1959793', 'farmers',
    'Challenges the CM to visit paddy procurement centres', 'ధాన్యం కొనుగోలు కేంద్రాలను సందర్శించాలని సీఎంకు సవాల్'),
  n('2026-05-27', 'The Hans India', 'https://www.thehansindia.com/telangana/farmers-betrayed-with-false-claims-bjp-lp-leader-slams-the-state-government-1079873', 'farmers',
    'In Yadadri Bhongir: farmers betrayed with false claims', 'యాదాద్రి భువనగిరిలో: తప్పుడు హామీలతో రైతులకు మోసం'),
  n('2026-05-25', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/telangana-bjp-launches-rythu-gosa-bjp-bharosa-yatra-1958973', 'farmers',
    'BJP launches the Rythu Gosa – BJP Bharosa yatra', 'రైతు గోస – బీజేపీ భరోసా యాత్ర ప్రారంభం'),
  n('2026-03-16', 'HMTV', 'https://www.hmtvlive.com/telugu-news/telangana/bjlp-leader-aleti-maheshwar-reddy-fires-on-congress-govt-over-short-assembly-sessions-and-governors-speech-142336', 'house',
    'Asks for at least 30 days of budget session', 'బడ్జెట్ సమావేశాలు కనీసం 30 రోజులు జరపాలని డిమాండ్'),
  n('2026-03-16', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-gears-up-to-expose-congress-failures-in-assembly-budget-session-1944114', 'money',
    'Sets out the BJP’s case for the budget session: jobs, allocations, the job calendar', 'బడ్జెట్ సమావేశాలకు బీజేపీ అజెండా: ఉద్యోగాలు, కేటాయింపులు, జాబ్ క్యాలెండర్'),
  n('2025-12-03', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-accuses-telangana-of-rs-629-l-cr-land-scam-1921224', 'land',
    'Alleges a ₹6.29 lakh crore land scam and demands a full Assembly debate', '₹6.29 లక్షల కోట్ల భూ కుంభకోణం ఆరోపణ, సభలో పూర్తి చర్చకు డిమాండ్'),
  n('2025-06-27', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-leader-people-aspiring-for-double-engine-govt-in-telangana-1887935', 'leader',
    '“People of Telangana want a double-engine government”', '“తెలంగాణ ప్రజలు డబుల్ ఇంజన్ ప్రభుత్వం కోరుకుంటున్నారు”'),
  n('2025-03-18', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/protests-erupt-at-telangana-assembly-over-gachibowli-land-auction-1867582', 'land',
    'Arrested at the Assembly while backing the protest over the Gachibowli land auction', 'గచ్చిబౌలి భూముల వేలంపై నిరసనకు మద్దతుగా అసెంబ్లీ వద్ద అరెస్ట్'),
  n('2025-03-13', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/telangana-bjp-accuses-cong-for-making-false-statements-in-house-1866766', 'money',
    'Holds the government to its Six Guarantees on the floor of the House', 'ఆరు గ్యారంటీల అమలుపై సభలో ప్రభుత్వాన్ని నిలదీత'),
  n('2025-01-02', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/decide-on-releasing-rythu-bharosa-amount-in-next-cabinet-meeting-bjp-1851527', 'farmers',
    'Demands the pending Rythu Bharosa instalments be cleared', 'పెండింగ్ రైతు భరోసా విడతలు విడుదల చేయాలని డిమాండ్'),
  n('2024-09-30', 'Deccan Chronicle', 'https://www.deccanchronicle.com/southern-states/telangana/bjps-rythu-deeksha-demands-full-farm-loan-waiver-1827129', 'farmers',
    'Rythu Deeksha in Hyderabad demands a full farm loan waiver', 'పూర్తి రుణమాఫీ కోసం హైదరాబాద్‌లో రైతు దీక్ష'),
  n('2024-03-31', 'Deccan Herald', 'https://www.deccanherald.com/india/telangana/congress-mlas-ministers-in-touch-with-us-telangana-bjp-leader-alleti-maheshwar-reddy-2959089', 'leader',
    '“Congress MLAs and ministers are in touch with us”', '“కాంగ్రెస్ ఎమ్మెల్యేలు, మంత్రులు మాతో టచ్‌లో ఉన్నారు”'),
  n('2024-02-14', 'Siasat', 'https://www.siasat.com/alleti-maheshwar-reddy-chosen-as-telangana-bjp-floor-leader-2977847', 'leader',
    'Chosen as the BJP’s floor leader in the Telangana Assembly', 'తెలంగాణ అసెంబ్లీలో బీజేపీ పక్ష నేతగా ఎంపిక'),
];

// Constituency tour photos. Put the files in src/assets/img/tours/ and add entries like:
// { file: 'soan-2027-01.jpg', caption: ['Visit to Soan, January 2027', 'సోన్ పర్యటన, జనవరి 2027'] }
export const tourPhotos = [];

// Press releases from the office. Put PDFs in src/assets/press/ and add entries like:
// { date: '2027-01-10', title: ['...', '...'], file: 'press/2027-01-10.pdf' }
export const pressReleases = [];

export const portraits = [
  { file: 'portrait-kanduva', caption: ['Standing, with kanduva', 'నిలబడి, కండువాతో'] },
  { file: 'portrait-namaste', caption: ['Greeting, white kurta', 'నమస్కారం, తెల్ల కుర్తా'] },
  { file: 'portrait-standing', caption: ['Standing, white kurta', 'నిలబడి, తెల్ల కుర్తా'] },
  { file: 'portrait-seated-kanduva', caption: ['Seated, with kanduva', 'కూర్చొని, కండువాతో'] },
  { file: 'portrait-seated', caption: ['Seated, white kurta', 'కూర్చొని, తెల్ల కుర్తా'] },
];
