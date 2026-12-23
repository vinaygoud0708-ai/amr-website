// Scheme guides. Text is [English, Telugu]. Checked December 2026.
// checks: conditions a person ticks. All of them must be true.

export default [
  {
    id: 'pmay',
    name: ['PM Awas Yojana', 'పీఎం ఆవాస్ యోజన'],
    summary: ['Help to build a first pucca house.', 'మొదటి పక్కా ఇల్లు కట్టుకోవడానికి సహాయం.'],
    gives: [
      ['Villages (Gramin): ₹1.20 lakh, paid in stages as the house is built.', 'గ్రామాల్లో (గ్రామీణ్): ₹1.20 లక్షలు, ఇంటి నిర్మాణ దశలను బట్టి చెల్లిస్తారు.'],
      ['Nirmal town (Urban 2.0): ₹1.50 lakh central assistance to build on your own land, or a subsidy on home loan interest.', 'నిర్మల్ పట్టణంలో (అర్బన్ 2.0): సొంత స్థలంలో కట్టుకుంటే ₹1.50 లక్షల కేంద్ర సహాయం, లేదా గృహ రుణ వడ్డీపై రాయితీ.'],
    ],
    checks: [
      ['No one in my family owns a pucca house anywhere in India', 'మా కుటుంబంలో ఎవరికీ దేశంలో ఎక్కడా పక్కా ఇల్లు లేదు'],
      ['We have not already received a government house', 'మేము ఇప్పటికే ప్రభుత్వ ఇల్లు పొందలేదు'],
      ['In a village: our name is in the Awaas+ survey list. In town: family income is up to ₹9 lakh a year', 'గ్రామంలో: మా పేరు ఆవాస్+ సర్వే జాబితాలో ఉంది. పట్టణంలో: కుటుంబ వార్షిక ఆదాయం ₹9 లక్షల లోపు'],
    ],
    not: null,
    bring: ['Aadhaar of all family members, bank passbook, land papers, income certificate', 'కుటుంబ సభ్యులందరి ఆధార్, బ్యాంకు పాసుపుస్తకం, స్థలం పత్రాలు, ఆదాయ ధ్రువపత్రం'],
    apply: ['In villages, ask at the gram panchayat or MPDO office. In town, apply online or at the municipal office.', 'గ్రామాల్లో పంచాయతీ లేదా ఎంపీడీవో కార్యాలయంలో అడగండి. పట్టణంలో ఆన్‌లైన్‌లో లేదా మున్సిపల్ కార్యాలయంలో దరఖాస్తు చేయండి.'],
    links: [{ label: ['PMAY Gramin portal', 'పీఎంఏవై గ్రామీణ్ పోర్టల్'], url: 'https://pmayg.dord.gov.in/' }, { label: ['PMAY Urban portal', 'పీఎంఏవై అర్బన్ పోర్టల్'], url: 'https://pmay-urban.gov.in/' }],
    helpline: '1800-11-6446',
  },
  {
    id: 'pmkisan',
    name: ['PM Kisan', 'పీఎం కిసాన్'],
    summary: ['Yearly income support for farmers who own land.', 'సొంత భూమి ఉన్న రైతులకు ఏటా ఆదాయ సహాయం.'],
    gives: [['₹6,000 a year, sent to your bank account in three parts of ₹2,000.', 'ఏడాదికి ₹6,000, మూడు విడతల్లో ₹2,000 చొప్పున బ్యాంకు ఖాతాలో జమ అవుతుంది.']],
    checks: [
      ['Farm land is recorded in my family’s name', 'సాగు భూమి మా కుటుంబం పేరున రికార్డుల్లో ఉంది'],
      ['My bank account is linked to Aadhaar', 'నా బ్యాంకు ఖాతా ఆధార్‌తో అనుసంధానమై ఉంది'],
      ['No one in the family paid income tax last year', 'కుటుంబంలో ఎవరూ గత ఏడాది ఆదాయపు పన్ను చెల్లించలేదు'],
    ],
    not: ['Government employees (except Group D), pensioners getting ₹10,000 or more a month, and practising doctors, engineers, lawyers, chartered accountants and architects cannot apply.', 'ప్రభుత్వ ఉద్యోగులు (గ్రూప్ డి మినహా), నెలకు ₹10,000 లేదా అంతకంటే ఎక్కువ పింఛను పొందేవారు, వృత్తిలో ఉన్న వైద్యులు, ఇంజనీర్లు, న్యాయవాదులు, చార్టర్డ్ అకౌంటెంట్లు, ఆర్కిటెక్టులు అర్హులు కారు.'],
    bring: ['Aadhaar, pattadar passbook, bank passbook, mobile number linked to Aadhaar', 'ఆధార్, పట్టాదారు పాసుపుస్తకం, బ్యాంకు పాసుపుస్తకం, ఆధార్‌కు అనుసంధానమైన మొబైల్ నంబర్'],
    apply: ['Use “New Farmer Registration” on the portal, or go to a MeeSeva or Common Service Centre. Payments stop if e-KYC is not done.', 'పోర్టల్‌లో “New Farmer Registration” ద్వారా, లేదా మీసేవ, కామన్ సర్వీస్ సెంటర్‌లో నమోదు చేయించుకోండి. ఈ-కేవైసీ చేయకపోతే చెల్లింపులు ఆగిపోతాయి.'],
    links: [{ label: ['PM Kisan portal', 'పీఎం కిసాన్ పోర్టల్'], url: 'https://pmkisan.gov.in/' }],
    helpline: '155261',
  },
  {
    id: 'ayushman',
    name: ['Ayushman Bharat', 'ఆయుష్మాన్ భారత్'],
    summary: ['Free hospital treatment for eligible families, and for everyone aged 70 or above.', 'అర్హత గల కుటుంబాలకు, 70 ఏళ్లు పైబడిన ప్రతి ఒక్కరికీ ఉచిత ఆసుపత్రి చికిత్స.'],
    gives: [['Up to ₹5 lakh of cashless treatment a year at listed hospitals.', 'జాబితాలోని ఆసుపత్రుల్లో ఏడాదికి ₹5 లక్షల వరకు నగదు రహిత చికిత్స.']],
    checks: [
      ['I am 70 or older by my Aadhaar, or my family is on the scheme’s beneficiary list', 'ఆధార్ ప్రకారం నా వయసు 70 లేదా అంతకంటే ఎక్కువ, లేదా మా కుటుంబం పథకం లబ్ధిదారుల జాబితాలో ఉంది'],
      ['I can complete Aadhaar e-KYC', 'నేను ఆధార్ ఈ-కేవైసీ పూర్తి చేయగలను'],
    ],
    not: null,
    bring: ['Aadhaar, ration card, mobile number', 'ఆధార్, రేషన్ కార్డు, మొబైల్ నంబర్'],
    apply: ['Check your name and make the card on the portal or the Ayushman app, or ask the help desk at a listed hospital. In Telangana, also ask about Rajiv Aarogyasri cover.', 'పోర్టల్‌లో లేదా ఆయుష్మాన్ యాప్‌లో పేరు చూసుకుని కార్డు పొందండి, లేదా జాబితాలోని ఆసుపత్రి సహాయ కేంద్రంలో అడగండి. తెలంగాణలో రాజీవ్ ఆరోగ్యశ్రీ వర్తింపు గురించి కూడా అడగండి.'],
    links: [{ label: ['Ayushman beneficiary portal', 'ఆయుష్మాన్ లబ్ధిదారుల పోర్టల్'], url: 'https://beneficiary.nha.gov.in/' }],
    helpline: '14555',
  },
  {
    id: 'mudra',
    name: ['Mudra loans', 'ముద్ర రుణాలు'],
    summary: ['Business loans without collateral for small shops, services and workshops.', 'చిన్న దుకాణాలు, సేవలు, వర్క్‌షాపులకు పూచీకత్తు లేని వ్యాపార రుణాలు.'],
    gives: [
      ['Shishu up to ₹50,000. Kishore up to ₹5 lakh. Tarun up to ₹10 lakh.', 'శిశు ₹50,000 వరకు. కిశోర్ ₹5 లక్షల వరకు. తరుణ్ ₹10 లక్షల వరకు.'],
      ['Tarun Plus up to ₹20 lakh, only if you have already repaid a Tarun loan.', 'తరుణ్ ప్లస్ ₹20 లక్షల వరకు, ఇప్పటికే తరుణ్ రుణం తిరిగి చెల్లించిన వారికి మాత్రమే.'],
    ],
    checks: [
      ['My business is in manufacturing, trade, services or work allied to farming', 'నా వ్యాపారం తయారీ, వాణిజ్యం, సేవలు లేదా వ్యవసాయ అనుబంధ రంగంలో ఉంది'],
      ['I have no unpaid default with any bank', 'ఏ బ్యాంకులోనూ నాకు ఎగవేసిన రుణం లేదు'],
    ],
    not: ['No one may charge you a fee or commission to get a Mudra loan. Report it to the helpline if they do.', 'ముద్ర రుణం ఇప్పిస్తామని ఎవరూ ఫీజు, కమీషన్ తీసుకోకూడదు. ఎవరైనా అడిగితే హెల్ప్‌లైన్‌కు తెలపండి.'],
    bring: ['Aadhaar, PAN, business address proof, quotations for what you will buy, six months of bank statements', 'ఆధార్, పాన్, వ్యాపార చిరునామా రుజువు, కొనబోయే వాటి కొటేషన్లు, ఆరు నెలల బ్యాంకు స్టేట్‌మెంట్'],
    apply: ['Apply at any bank branch, or online through Jan Samarth.', 'ఏ బ్యాంకు శాఖలోనైనా, లేదా జన్ సమర్థ్ ద్వారా ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.'],
    links: [{ label: ['Jan Samarth portal', 'జన్ సమర్థ్ పోర్టల్'], url: 'https://www.jansamarth.in/' }, { label: ['Mudra website', 'ముద్ర వెబ్‌సైట్'], url: 'https://www.mudra.org.in/' }],
    helpline: null,
  },
  {
    id: 'vishwakarma',
    name: ['PM Vishwakarma', 'పీఎం విశ్వకర్మ'],
    summary: ['Training, tools and low-interest loans for 18 traditional trades, including the toy makers Nirmal is known for.', 'నిర్మల్‌కు పేరు తెచ్చిన బొమ్మల తయారీదారులతో సహా 18 సంప్రదాయ వృత్తులవారికి శిక్షణ, పనిముట్లు, తక్కువ వడ్డీ రుణాలు.'],
    gives: [
      ['Up to ₹15,000 for tools, after skill assessment.', 'నైపుణ్య పరీక్ష తర్వాత పనిముట్ల కోసం ₹15,000 వరకు.'],
      ['Loans at 5% interest: first ₹1 lakh, then ₹2 lakh once the first is repaid on time.', '5% వడ్డీకి రుణాలు: మొదట ₹1 లక్ష, దాన్ని సకాలంలో చెల్లించాక ₹2 లక్షలు.'],
    ],
    checks: [
      ['I am 18 or older and work with my hands or tools in one of the 18 trades', 'నా వయసు 18 లేదా అంతకంటే ఎక్కువ, 18 వృత్తుల్లో ఒకదానిలో చేతితో లేదా పనిముట్లతో పనిచేస్తున్నాను'],
      ['No one else in my family has registered for this scheme', 'మా కుటుంబంలో మరెవరూ ఈ పథకంలో నమోదు కాలేదు'],
      ['No one in my family is a government employee', 'మా కుటుంబంలో ఎవరూ ప్రభుత్వ ఉద్యోగి కాదు'],
      ['I have no similar government business loan pending from the last five years', 'గత ఐదేళ్లలో తీసుకున్న ఇలాంటి ప్రభుత్వ వ్యాపార రుణం ఏదీ బకాయి లేదు'],
    ],
    not: null,
    bring: ['Aadhaar, mobile number linked to Aadhaar, bank passbook, ration card', 'ఆధార్, ఆధార్‌కు అనుసంధానమైన మొబైల్ నంబర్, బ్యాంకు పాసుపుస్తకం, రేషన్ కార్డు'],
    apply: ['Register at a Common Service Centre with your fingerprint. The gram panchayat or municipality then verifies you.', 'కామన్ సర్వీస్ సెంటర్‌లో వేలిముద్రతో నమోదు చేసుకోండి. తర్వాత గ్రామ పంచాయతీ లేదా మున్సిపాలిటీ ధ్రువీకరిస్తుంది.'],
    links: [{ label: ['PM Vishwakarma portal', 'పీఎం విశ్వకర్మ పోర్టల్'], url: 'https://pmvishwakarma.gov.in/' }],
    helpline: null,
  },
];

// Steps from the state government's CMRF notice of July 2024.
export const cmrf = {
  id: 'cmrf',
  name: ['CMRF medical help', 'సీఎంఆర్‌ఎఫ్ వైద్య సహాయం'],
  summary: ['The Chief Minister’s Relief Fund can repay part of a hospital bill. It needs a letter from your MLA or MLC, and this office handles that.', 'ముఖ్యమంత్రి సహాయ నిధి నుంచి ఆసుపత్రి ఖర్చులో కొంత భాగం తిరిగి పొందవచ్చు. దీనికి ఎమ్మెల్యే లేదా ఎమ్మెల్సీ సిఫార్సు లేఖ కావాలి. ఆ పని ఈ కార్యాలయం చూస్తుంది.'],
  steps: [
    ['Bring your papers to the camp office, or call the helpline first to check them.', 'మీ పత్రాలతో క్యాంపు కార్యాలయానికి రండి, లేదా ముందుగా హెల్ప్‌లైన్‌కు ఫోన్ చేసి సరిచూసుకోండి.'],
    ['The office uploads the recommendation letter with your details to the CMRF website.', 'కార్యాలయం మీ వివరాలతో సిఫార్సు లేఖను సీఎంఆర్‌ఎఫ్ వెబ్‌సైట్‌లో నమోదు చేస్తుంది.'],
    ['You receive a code. The original bills go to the Secretariat with that code.', 'మీకు ఒక కోడ్ వస్తుంది. ఆ కోడ్‌తో అసలు బిల్లులను సచివాలయంలో సమర్పించాలి.'],
    ['The hospital confirms the bills. If approved, a cheque is issued with your account number printed on it.', 'ఆసుపత్రి బిల్లులను ధ్రువీకరిస్తుంది. ఆమోదం లభిస్తే మీ ఖాతా నంబర్ ముద్రించిన చెక్కు జారీ అవుతుంది.'],
  ],
  bring: [
    ['Original hospital bills and discharge summary', 'అసలు ఆసుపత్రి బిల్లులు, డిశ్చార్జ్ సమ్మరీ'],
    ['Patient’s Aadhaar and ration card or income certificate', 'రోగి ఆధార్, రేషన్ కార్డు లేదా ఆదాయ ధ్రువపత్రం'],
    ['Bank passbook showing name, account number and IFSC', 'పేరు, ఖాతా నంబర్, ఐఎఫ్‌ఎస్‌సీ ఉన్న బ్యాంకు పాసుపుస్తకం'],
  ],
  link: { label: ['CMRF website', 'సీఎంఆర్‌ఎఫ్ వెబ్‌సైట్'], url: 'https://cmrf.telangana.gov.in/' },
};
