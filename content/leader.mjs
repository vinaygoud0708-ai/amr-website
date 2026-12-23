// His statewide role and record. Text is [English, Telugu].
// Every claim here comes from a published report or his own channel; keep it that way.

export const role = ['BJP Floor Leader, Telangana Legislative Assembly', 'తెలంగాణ శాసనసభలో బీజేపీ పక్ష నేత'];

// The poster at the top of the home page: his name, this caption, then the text.
export const hero = {
  caption: ['The Assembly floor belongs to the public', 'శాసనసభ వేదిక ప్రజలదే'],
  text: [
    'He leads the BJP Legislature Party in the Telangana Assembly and represents the people of Nirmal. He takes up the concerns of farmers, youth, women and working families, and presses the government for answers.',
    'తెలంగాణ శాసనసభలో బీజేపీ శాసనసభాపక్షానికి నాయకత్వం వహిస్తూ, నిర్మల్ ప్రజలకు ప్రాతినిధ్యం వహిస్తున్నారు. రైతులు, యువత, మహిళలు, శ్రామిక కుటుంబాల సమస్యలను లేవనెత్తి, సమాధానాల కోసం ప్రభుత్వాన్ని నిలదీస్తున్నారు.',
  ],
};

// "They stopped him": three confrontations, oldest first. The Maha Padayatra section follows on from the last one.
// photo: a file from photos.mjs. play: a YouTube id, or reel: a file in src/assets/video/ with its Instagram address.
export const fight = {
  title: ['They stopped him. He did not stop.', 'ఆపారు.. ఆయన ఆగలేదు'],
  items: [
    { photo: 'house-arrest', when: ['1 April 2025', '1 ఏప్రిల్ 2025'], name: ['House arrest', 'గృహ నిర్బంధం'],
      text: ['Police kept him at home as BJP legislators set out for the Gachibowli land. Two weeks earlier he had been arrested at the Assembly over the same auction.', 'గచ్చిబౌలి భూముల వద్దకు బయలుదేరిన బీజేపీ ప్రజాప్రతినిధులను అడ్డుకుని, ఆయనను ఇంట్లోనే నిర్బంధించారు. రెండు వారాల ముందు అదే వేలంపై అసెంబ్లీ వద్ద అరెస్ట్ అయ్యారు.'],
      play: '3jK-FyMoyeo', source: { name: 'AP7AM', url: 'https://www.ap7am.com/en/97947/bjp-legislators-on-way-to-hyderabad-varsity-detained' } },
    { photo: 'custody', when: ['3 September 2026', '3 సెప్టెంబర్ 2026'], name: ['Taken into custody', 'పోలీసుల అదుపులోకి'],
      text: ['He stood with students at the Secretariat over unpaid fee reimbursement. Police took him away.', 'పెండింగ్ ఫీజు రీయింబర్స్‌మెంట్ కోసం విద్యార్థుల పక్షాన సచివాలయం వద్ద నిలబడ్డారు. పోలీసులు అదుపులోకి తీసుకున్నారు.'],
      reel: 'Dc0yVqFP5on', source: { name: 'Telangana Today', url: 'https://telanganatoday.com/fee-reimbursement-protests-rock-hyderabad-bjp-leaders-detained' } },
    { photo: 'deeksha', when: ['5 September 2026', '5 సెప్టెంబర్ 2026'], name: ['Back in two days', 'రెండు రోజుల్లోనే మళ్లీ'],
      text: ['At Indira Park for the Maha Deeksha, with families whose land was put on the 22-A list.', '22-A జాబితాలో భూములు చేర్చిన కుటుంబాల కోసం ఇందిరా పార్క్ మహా దీక్షలో.'],
      reel: 'Dc6MRypSGOJ', source: null },
  ],
};

// Public service: what he did for people, newest first.
export const service = {
  title: ['Public service', 'ప్రజాసేవ'],
  lead: ['The other half of the fight: a hospital that needs its machines, a harvest that needs sacks, a school that needs rooms.', 'పోరాటంలో మరో సగం: పరికరాలు రావాల్సిన ఆసుపత్రి, గోనె సంచులు కావాల్సిన పంట, గదులు కావాల్సిన పాఠశాల.'],
  main: { photo: 'farmers', name: ['With maize farmers at the Sarangapur market yard', 'సారంగాపూర్ మార్కెట్ యార్డ్‌లో మొక్కజొన్న రైతులతో'],
    text: ['Maize lay in heaps, unsold. He walked the yard, heard the farmers out and told officials to arrange sacks and transport.', 'అమ్ముడుపోక కుప్పలుగా పడి ఉన్న మొక్కజొన్న. యార్డ్ అంతా తిరిగి రైతుల మాట విని, గోనె సంచులు, రవాణా ఏర్పాటు చేయాలని అధికారులను ఆదేశించారు.'] },
  items: [
    { photo: 'zero-hour', name: ['₹10 crore of equipment for Nirmal’s critical care hospital', 'నిర్మల్ క్రిటికల్ కేర్ ఆసుపత్రికి ₹10 కోట్ల పరికరాలు'],
      text: ['Raised in Zero Hour, with a 30-bed hospital for Laxmanchanda.', 'లక్ష్మణచాందకు 30 పడకల ఆసుపత్రితో పాటు జీరో అవర్‌లో కోరారు.'] },
    { photo: 'kgbv', name: ['More rooms for the girls’ school in Jam', 'జాం బాలికల విద్యాలయానికి అదనపు గదులు'],
      text: ['Laid the foundation stone at the KGBV residential school.', 'కేజీబీవీలో అదనపు గదులకు శంకుస్థాపన చేశారు.'] },
    { photo: 'disha', name: ['Central schemes, checked line by line', 'కేంద్ర పథకాల అమలుపై సమీక్ష'],
      text: ['At the DISHA district review with MP Godam Nagesh.', 'ఎంపీ గోడం నగేష్‌తో కలిసి దిశా సమావేశంలో.'] },
  ],
};

// The causes he has taken up across the state. Keys are used by videos.mjs and news.mjs.
export const topics = {
  farmers: {
    photo: 'rythu-dharna',
    name: ['For farmers', 'రైతుల పక్షాన'],
    line: ['A full loan waiver, Rythu Bharosa on time, and every grain of paddy bought.', 'పూర్తి రుణమాఫీ, సకాలంలో రైతు భరోసా, ప్రతి గింజ ధాన్యం కొనుగోలు.'],
  },
  land: {
    photo: 'musi',
    name: ['Land and homes', 'భూమి, ఇళ్లు'],
    line: ['A probe into Dharani, Bhu Bharati and the 22-A list, and a stand with families facing demolition.', 'ధరణి, భూభారతి, 22-A జాబితాపై విచారణ; కూల్చివేతలు ఎదుర్కొంటున్న కుటుంబాలకు అండ.'],
  },
  money: {
    photo: 'press-meet',
    name: ['Public money', 'ప్రజాధనం'],
    line: ['Where did the loans go, where are the summit investments, who got the big contracts?', 'అప్పులు ఎక్కడికి వెళ్లాయి, సమ్మిట్ పెట్టుబడులు ఎక్కడ, భారీ కాంట్రాక్టులు ఎవరికి?'],
  },
  youth: {
    photo: 'nirudyoga',
    name: ['Students and youth', 'విద్యార్థులు, యువత'],
    line: ['Pending fee reimbursement, jobs for the unemployed, and a drug-free Telangana.', 'పెండింగ్ ఫీజు రీయింబర్స్‌మెంట్, నిరుద్యోగులకు ఉద్యోగాలు, డ్రగ్స్ రహిత తెలంగాణ.'],
  },
  women: {
    photo: 'namo-nari',
    name: ['Women', 'మహిళలు'],
    line: ['Taking the women’s reservation message to the people with the Namo Nari yatra.', 'నమో నారీ యాత్రతో మహిళా రిజర్వేషన్ సందేశాన్ని ప్రజల్లోకి.'],
  },
  house: {
    photo: 'assembly',
    name: ['Rights of the House', 'సభా హక్కులు'],
    line: ['Full sessions, a clear agenda, and answers given on the floor of the House.', 'పూర్తి సమావేశాలు, స్పష్టమైన ఎజెండా, సభలోనే సమాధానాలు.'],
  },
};

// Major campaigns, newest first. video: a YouTube id from videos.mjs. news: a URL from news.mjs.
export const campaigns = [
  { date: '2026-12-02', topic: 'women', video: 't4Xofl7lC6U', news: null,
    name: ['Namo Nari Ashirvada Yatra', 'నమో నారీ ఆశీర్వాద యాత్ర'],
    text: ['A yatra in Nirmal for women’s reservation in the legislatures.', 'చట్టసభల్లో మహిళా రిజర్వేషన్ కోసం నిర్మల్‌లో యాత్ర.'] },
  { date: '2026-11-03', topic: 'house', video: 'cZLMrpXiyGc', news: 'https://e6tv.in/huge-response-to-bjps-maha-padayatra-in-nirmal/',
    name: ['Maha Padayatra', 'మహా పాదయాత్ర'],
    text: ['Led a mass padayatra through Nirmal in support of the voter-list revision, joined by Union Minister Bandi Sanjay and state president N. Ramchander Rao.', 'ఓటర్ల జాబితా ప్రత్యేక సవరణకు మద్దతుగా నిర్మల్‌లో మహా పాదయాత్రకు నాయకత్వం. కేంద్ర మంత్రి బండి సంజయ్, రాష్ట్ర అధ్యక్షులు ఎన్. రామచందర్ రావు పాల్గొన్నారు.'] },
  { date: '2026-09-03', topic: 'youth', video: 'EYsZPPzgI9I', news: 'https://telanganatoday.com/fee-reimbursement-protests-rock-hyderabad-bjp-leaders-detained',
    name: ['Fee reimbursement protest', 'ఫీజు రీయింబర్స్‌మెంట్ నిరసన'],
    text: ['Detained in Hyderabad with the state BJP president while demanding the release of pending fee dues for students.', 'విద్యార్థుల పెండింగ్ ఫీజు బకాయిల విడుదల కోసం నిరసనలో రాష్ట్ర బీజేపీ అధ్యక్షులతో కలిసి హైదరాబాద్‌లో నిర్బంధం.'] },
  { date: '2026-05-25', topic: 'farmers', video: 'QAcMB9Ab_HM', news: 'https://www.thehansindia.com/telangana/perform-or-quit-bjp-to-revanth-1080539',
    name: ['Rythu Gosa – BJP Bharosa yatra', 'రైతు గోస – బీజేపీ భరోసా యాత్ర'],
    text: ['From Vikarabad through Yadadri Bhongir to Nirmal, visiting paddy centres. By his account the leaders covered about 1,000 km in four days.', 'వికారాబాద్ నుంచి యాదాద్రి భువనగిరి మీదుగా నిర్మల్ వరకు ధాన్యం కొనుగోలు కేంద్రాల సందర్శన. నాలుగు రోజుల్లో సుమారు 1,000 కిలోమీటర్లు ప్రయాణించినట్లు ఆయన తెలిపారు.'] },
  { date: '2025-03-18', topic: 'land', video: 'rtOn_Tj3DBM', news: 'https://www.deccanchronicle.com/southern-states/telangana/protests-erupt-at-telangana-assembly-over-gachibowli-land-auction-1867582',
    name: ['Gachibowli land protest', 'గచ్చిబౌలి భూముల నిరసన'],
    text: ['Arrested at the Assembly while standing with BJYM activists against the land auction.', 'భూముల వేలానికి వ్యతిరేకంగా బీజేవైఎం కార్యకర్తలకు మద్దతుగా నిలిచినందుకు అసెంబ్లీ వద్ద అరెస్ట్.'] },
  { date: '2024-10-25', topic: 'land', video: 'Wnci0sk_y0c', news: null,
    name: ['Maha Dharna for Musi families', 'మూసీ బాధితుల కోసం మహా ధర్నా'],
    text: ['Stood with families whose homes were marked for demolition under the Musi project.', 'మూసీ ప్రాజెక్టులో ఇళ్లు కూల్చివేతకు గుర్తించిన కుటుంబాలకు అండగా నిలిచారు.'] },
  { date: '2024-09-30', topic: 'farmers', video: 'hunvOe0T-Kc', news: 'https://www.deccanchronicle.com/southern-states/telangana/bjps-rythu-deeksha-demands-full-farm-loan-waiver-1827129',
    name: ['Rythu Deeksha at Indira Park', 'ఇందిరా పార్క్ వద్ద రైతు దీక్ష'],
    text: ['Organised the two-day deeksha in Hyderabad demanding a full farm loan waiver, with thousands of farmers.', 'పూర్తి రుణమాఫీ కోసం వేలాది రైతులతో హైదరాబాద్‌లో రెండు రోజుల దీక్ష నిర్వహించారు.'] },
  { date: '2024-07-20', topic: 'youth', video: 'vdSxfE0Ases', news: null,
    name: ['Maha Dharna for the unemployed', 'నిరుద్యోగ మహా ధర్నా'],
    text: ['Joined the BJP Yuva Morcha’s protest for jobs and recruitment.', 'ఉద్యోగాలు, నియామకాల కోసం బీజేపీ యువ మోర్చా ధర్నాలో పాల్గొన్నారు.'] },
];

// Assembly sessions, newest first.
export const sessions = [
  { name: ['Winter session', 'శీతాకాల సమావేశాలు'], when: ['December 2026', 'డిసెంబర్ 2026'],
    text: ['Spoke in the short discussion on a drug-free Telangana. In Zero Hour he asked for ₹10 crore of pending equipment for Nirmal’s critical care hospital, a 30-bed hospital for Laxmanchanda, and the filling of vacant veterinary posts across the state.', 'డ్రగ్స్ రహిత తెలంగాణపై స్వల్పకాలిక చర్చలో మాట్లాడారు. జీరో అవర్‌లో నిర్మల్ క్రిటికల్ కేర్ ఆసుపత్రికి ₹10 కోట్ల వైద్య పరికరాలు, లక్ష్మణచాందకు 30 పడకల ఆసుపత్రి, రాష్ట్రవ్యాప్తంగా వెటర్నరీ అసిస్టెంట్ల ఖాళీల భర్తీ కోరారు.'],
    videos: ['aJWjnnRz7jA', 'vDcR9AeoClM', 'HBJYZP-P3Fc', 'FVrGXMzC3WM', 'c6uAAr_MyNM'], news: [] },
  { name: ['Monsoon session', 'వర్షాకాల సమావేశాలు'], when: ['September 2026', 'సెప్టెంబర్ 2026'],
    text: ['Challenged an agenda released at 11 pm, the suspension of members, power cuts in villages and the underfunding of IIIT Basara.', 'రాత్రి 11కు విడుదలైన ఎజెండా, సభ్యుల సస్పెన్షన్, గ్రామాల్లో కరెంటు కోతలు, ఐఐఐటీ బాసరకు నిధుల కొరతపై ప్రభుత్వాన్ని నిలదీశారు.'],
    videos: ['fLxSqULKA4M', '3axvzDEn4uo', 'WbgVdjG72r4'],
    news: ['https://www.etvbharat.com/te/state/mla-yeleti-maheshwar-reddy-comments-create-ruckus-in-the-assembly-tgs26090903959', 'https://www.ap7am.com/en/135571/bjp-terms-telangana-assemblys-monsoon-session-a-drama-by-congress-brs'] },
  { name: ['Budget session', 'బడ్జెట్ సమావేశాలు'], when: ['March–April 2026', 'మార్చి–ఏప్రిల్ 2026'],
    text: ['Asked for 30 days of debate, took apart the budget figures, and opposed the Hate Speech Bill’s immunity for officers.', '30 రోజుల చర్చకు డిమాండ్ చేశారు. బడ్జెట్ లెక్కలను ఎండగట్టారు. హేట్ స్పీచ్ బిల్లులో అధికారులకు రక్షణను వ్యతిరేకించారు.'],
    videos: ['pCd4lVFPzwg', 'cZnPLeV_lCc', 'P5geGB1pel4', 'sb-qWXLVhIc', 'iXhI01sNBLk', 'zsKxsECtvtE'],
    news: ['https://www.hmtvlive.com/telugu-news/telangana/bjlp-leader-aleti-maheshwar-reddy-fires-on-congress-govt-over-short-assembly-sessions-and-governors-speech-142336', 'https://www.deccanchronicle.com/southern-states/telangana/bjp-gears-up-to-expose-congress-failures-in-assembly-budget-session-1944114'] },
  { name: ['Winter session', 'శీతాకాల సమావేశాలు'], when: ['December 2025 – January 2026', 'డిసెంబర్ 2025 – జనవరి 2026'],
    text: ['Pressed for a full debate on what he called a ₹6.29 lakh crore land scam.', '₹6.29 లక్షల కోట్ల భూ కుంభకోణంగా ఆయన పేర్కొన్న అంశంపై పూర్తి చర్చకు పట్టుబట్టారు.'],
    videos: ['KWBdS2sPmoo', '-Mi1GzDe2Rk', 'dy7Mr84AHBA'],
    news: ['https://www.deccanchronicle.com/southern-states/telangana/bjp-accuses-telangana-of-rs-629-l-cr-land-scam-1921224'] },
  { name: ['Monsoon session', 'వర్షాకాల సమావేశాలు'], when: ['August 2025', 'ఆగస్టు 2025'],
    text: ['A 35-minute speech on 31 August, the day the House took up the Ghose Commission report on Kaleshwaram.', 'కాళేశ్వరంపై ఘోష్ కమిషన్ నివేదిక సభ ముందుకు వచ్చిన ఆగస్టు 31న 35 నిమిషాల ప్రసంగం.'],
    videos: ['tc7IxR1zQ4o', 'tU2eDmdwUrM'], news: [] },
  { name: ['Budget session', 'బడ్జెట్ సమావేశాలు'], when: ['March 2025', 'మార్చి 2025'],
    text: ['Held the government to its Six Guarantees and raised the ethanol factory issue.', 'ఆరు గ్యారంటీల అమలుపై ప్రభుత్వాన్ని నిలదీశారు. ఇథనాల్ ఫ్యాక్టరీ సమస్యను లేవనెత్తారు.'],
    videos: ['dYcVcyPUkwM'],
    news: ['https://www.deccanchronicle.com/southern-states/telangana/telangana-bjp-accuses-cong-for-making-false-statements-in-house-1866766'] },
  { name: ['Budget session', 'బడ్జెట్ సమావేశాలు'], when: ['July 2024', 'జూలై 2024'],
    text: ['His first budget session as floor leader.', 'పక్ష నేతగా ఆయన తొలి బడ్జెట్ సమావేశాలు.'],
    videos: ['wsYPQ2pyH6k'], news: [] },
  { name: ['First session', 'తొలి సమావేశాలు'], when: ['December 2023', 'డిసెంబర్ 2023'],
    text: ['His first speeches in the new Assembly.', 'కొత్త శాసనసభలో ఆయన తొలి ప్రసంగాలు.'],
    videos: ['xu6WDEJ5JYE'], news: [] },
];

// Milestones for the journey timeline.
export const journey = [
  { year: '2006', text: ['Founds the Maheshwara Trust for students in the Nirmal region.', 'నిర్మల్ ప్రాంత విద్యార్థుల కోసం మహేశ్వర ట్రస్ట్ స్థాపన.'] },
  { year: '2009', text: ['First elected MLA for Nirmal.', 'తొలిసారి నిర్మల్ ఎమ్మెల్యేగా ఎన్నిక.'] },
  { year: '2023', text: ['Joins the BJP in April. Wins Nirmal in December with 1,06,400 votes.', 'ఏప్రిల్‌లో బీజేపీలో చేరిక. డిసెంబర్‌లో 1,06,400 ఓట్లతో నిర్మల్‌లో విజయం.'] },
  { year: '2024', text: ['Named the BJP’s floor leader in the Telangana Assembly. Leads the Rythu Deeksha at Indira Park.', 'తెలంగాణ అసెంబ్లీలో బీజేపీ పక్ష నేతగా నియామకం. ఇందిరా పార్క్ వద్ద రైతు దీక్షకు నాయకత్వం.'] },
  { year: '2025', text: ['Arrested at the Assembly over the Gachibowli land auction.', 'గచ్చిబౌలి భూముల వేలంపై అసెంబ్లీ వద్ద అరెస్ట్.'] },
  { year: '2026', text: ['Rythu Gosa yatra across the state, the Maha Padayatra in Nirmal, and a demand for a white paper on summit investments.', 'రాష్ట్రవ్యాప్తంగా రైతు గోస యాత్ర, నిర్మల్‌లో మహా పాదయాత్ర, సమ్మిట్ పెట్టుబడులపై శ్వేతపత్రం డిమాండ్.'] },
];
