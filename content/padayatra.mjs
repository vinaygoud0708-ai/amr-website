// The Maha Padayatra section on the home page. Text is [English, Telugu].
// Route, distance and rain: The Hans India, 4 November 2026. Date: E6 TV, 3 November 2026.
// Photos and reels: his official Instagram, @alletimaheshwarreddy.

const reel = (id) => `https://www.instagram.com/reel/${id}/`;

export const padayatra = {
  title: ['Maha Padayatra', 'మహా పాదయాత్ర'],
  when: ['Nirmal, 3 November 2026', 'నిర్మల్, 3 నవంబర్ 2026'],
  text: [
    'Two kilometres on foot through the rain, from Shanti Nagar Chowrasta to Vivekananda Chowk. He walked at the front, and the people of Nirmal walked with him.',
    'వర్షంలోనూ ఆగని అడుగులు. శాంతినగర్ చౌరస్తా నుంచి వివేకానంద చౌక్ వరకు రెండు కిలోమీటర్లు ఆయన ముందు నడిచారు, నిర్మల్ ప్రజలు వెంట నడిచారు.',
  ],
  // Silent background loop, made from the reel DfUdGECPFw0
  loop: { wide: 'video/padayatra.mp4', phone: 'video/padayatra-phone.mp4' },
  full: 'cZLMrpXiyGc', // the full live video on YouTube
  report: 'https://www.thehansindia.com/telangana/people-of-italian-origin-are-dreaming-of-becoming-pm-bandi-1139136',

  // Files are silent copies in src/assets/video/; the sound is on Instagram.
  reels: [
    { id: 'DfXQZULvYuz', url: reel('DfXQZULvYuz'), title: ['Nirmal turns saffron', 'నిర్మల్ గడ్డ కాషాయమయం'] },
    { id: 'DfgXnl2SVip', url: reel('DfgXnl2SVip'), title: ['Walking with the crowd', 'జనంతో కలిసి అడుగులు'] },
    { id: 'Dfb1E7wP4nv', url: reel('Dfb1E7wP4nv'), title: ['Faces of the march', 'పాదయాత్రలో ప్రజలు'] },
    { id: 'DfSGHlbvKEJ', url: reel('DfSGHlbvKEJ'), title: ['The road fills up', 'జనసంద్రమైన రోడ్లు'] },
  ],
};
