// Event photos from his official YouTube posts and videos. Text is [English, Telugu].
// Files are made by tools/photos.py (EVENTS) into src/assets/img/events/. size: pixel width and height of the crop.
// focus: the part of the picture to keep when it is cropped, as CSS object-position.
// date: '2026-06-30', or '2026-07' when only the month is known, or '2026'.

const post = (id) => `https://www.youtube.com/post/${id}`;
const video = (id) => `https://www.youtube.com/watch?v=${id}`;

export const photos = [
  { file: 'podium', size: [1280, 854], focus: '50% 40%', date: '2026-06-30', source: post('Ugkx38K7vVff8oIRPRLjmDlp1jd7owmtRN5l'),
    caption: ['Speaking at the BJP state executive meeting, Ghatkesar', 'ఘట్‌కేసర్‌లో బీజేపీ రాష్ట్ర కార్యవర్గ సమావేశంలో ప్రసంగం'] },
  { file: 'executive', size: [1280, 786], focus: '80% 50%', date: '2026-06-30', source: post('Ugkx38K7vVff8oIRPRLjmDlp1jd7owmtRN5l'),
    caption: ['Addressing party workers from across the state, Ghatkesar', 'ఘట్‌కేసర్‌లో రాష్ట్రవ్యాప్త కార్యకర్తలను ఉద్దేశించి'] },
  { file: 'market-yard', size: [1080, 842], focus: '50% 25%', date: '2026', source: post('UgkxDLZ1nAGwDToEY3gpazEErOvIPQsuVd35'),
    caption: ['Inspecting the market yard at Sarangapur', 'సారంగాపూర్ మార్కెట్ యార్డ్ పరిశీలన'] },
  { file: 'farmers', size: [1080, 896], focus: '50% 30%', date: '2026', source: post('UgkxDLZ1nAGwDToEY3gpazEErOvIPQsuVd35'),
    caption: ['Listening to maize farmers at the Sarangapur market yard', 'సారంగాపూర్ మార్కెట్ యార్డ్‌లో మొక్కజొన్న రైతుల మాటలు వింటూ'] },
  { file: 'padayatra', size: [1280, 720], focus: '20% 30%', date: '2026-11-03', source: video('cZLMrpXiyGc'),
    caption: ['At the Maha Padayatra, Nirmal', 'నిర్మల్ మహా పాదయాత్రలో'] },
  { file: 'bjlp', size: [1280, 710], focus: '20% 50%', date: '2026-12-22', source: post('Ugkxgv-J9XxvjQ8JNUE33S9odIYGmWpNTeJd'),
    caption: ['With the BJP’s MLAs at the Legislature Party meeting, Assembly premises', 'అసెంబ్లీ ప్రాంగణంలో బీజేపీ శాసనసభాపక్ష సమావేశంలో పార్టీ ఎమ్మెల్యేలతో'] },
  { file: 'nadda', size: [720, 717], focus: '50% 30%', date: '2026-07', source: post('UgkxDpXLr0WGHu4fjHAsNrJhWLIB8ikemcyG'),
    caption: ['Welcoming Union Minister J.P. Nadda to Hyderabad', 'హైదరాబాద్‌లో కేంద్ర మంత్రి జేపీ నడ్డాకు సన్మానం'] },
  { file: 'rythu-gosa', size: [1280, 720], focus: '65% 30%', date: '2026-05-26', source: video('ngudS4FJQpM'),
    caption: ['On the Rythu Gosa – BJP Bharosa yatra, day 2', 'రైతు గోస – బీజేపీ భరోసా యాత్ర, రెండో రోజు'] },
  { file: 'namo-nari', size: [1280, 648], focus: '50% 30%', date: '2026-12-02', source: video('t4Xofl7lC6U'),
    caption: ['Namo Nari Ashirvada Yatra, Nirmal', 'నమో నారీ ఆశీర్వాద యాత్ర, నిర్మల్'] },
  { file: 'jawaharnagar', size: [1280, 720], focus: '55% 40%', date: '2026-10-29', source: video('hOOfwFpDHLg'),
    caption: ['With residents over the Jawaharnagar dump yard', 'జవహర్‌నగర్ డంప్‌యార్డ్ సమస్యపై ప్రజలతో'] },
  { file: 'kgbv', size: [2232, 1369], focus: '65% 40%', date: '2026-07', source: post('UgkxtBPv0gV_a0pljDXMrozmQO6MhIvEovNc'),
    caption: ['Foundation stone for new classrooms at the KGBV school, Jam', 'జాం కేజీబీవీ పాఠశాల అదనపు గదులకు శంకుస్థాపన'] },
  { file: 'disha', size: [1280, 845], focus: '45% 40%', date: '2026', source: post('UgkxAgJSMxVwOAfjtMBLnY3EJQLcaZGPxjNy'),
    caption: ['At the DISHA district review with MP Godam Nagesh, Nirmal', 'నిర్మల్ దిశా సమీక్షలో ఎంపీ గోడం నగేష్‌తో'] },
  { file: 'rythu-dharna', size: [1280, 720], focus: '50% 40%', date: '2024-08-23', source: video('iVBdAclQMkQ'),
    caption: ['At the Rythu Maha Dharna', 'రైతు మహా ధర్నాలో'] },
  { file: 'musi', size: [1280, 720], focus: '45% 30%', date: '2024-10-25', source: video('Wnci0sk_y0c'),
    caption: ['At the Maha Dharna for families hit by the Musi project', 'మూసీ బాధితుల కోసం మహా ధర్నాలో'] },
  { file: 'nirudyoga', size: [1280, 720], focus: '38% 40%', date: '2024-07-20', source: video('vdSxfE0Ases'),
    caption: ['At the Maha Dharna for unemployed youth', 'నిరుద్యోగ మహా ధర్నాలో'] },
  { file: 'assembly', size: [1280, 720], focus: '48% 35%', date: '2026-01-02', source: video('KWBdS2sPmoo'),
    caption: ['Speaking in the Telangana Legislative Assembly', 'తెలంగాణ శాసనసభలో ప్రసంగం'] },
  { file: 'press-meet', size: [1280, 720], focus: '52% 35%', date: '2026-12-18', source: video('8E2n7aSXWfk'),
    caption: ['Press meet on the Global Summit and land records', 'గ్లోబల్ సమ్మిట్, భూ రికార్డులపై ప్రెస్ మీట్'] },
];
