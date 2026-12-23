// "Among the people" wall and "With national leaders" on the home page. Text is [English, Telugu].
// Photos are files listed in photos.mjs. Loops are silent clips in src/assets/video/, cut from his Instagram reels.
// Each loop NAME.mp4 (720 px wide) needs a light copy for phones beside it: NAME-phone.mp4 (432 px wide).

const reel = (id) => `https://www.instagram.com/reel/${id}/`;

export const people = {
  title: ['Among the people. For the people.', 'ప్రజల మధ్యే. ప్రజల కోసమే.'],
  wall: [
    { photo: 'p-farmers', loop: 'video/people-farmers.mp4', url: reel('DYy11EWPqM6'), name: ['Farmers', 'రైతులు'],
      text: ['An embrace on the Rythu Gosa yatra', 'రైతు గోస యాత్రలో ఓ ఆత్మీయ ఆలింగనం'] },
    { photo: 'p-women', loop: 'video/people-women.mp4', url: reel('DeoNnzMPkHU'), name: ['Women', 'మహిళలు'],
      text: ['Bathukamma with the women of Nirmal', 'నిర్మల్ ఆడపడుచులతో బతుకమ్మ సంబరాలు'] },
    { photo: 'tiranga', loop: 'video/people-children.mp4', url: reel('Db-3QpHPg66'), name: ['Children', 'చిన్నారులు'],
      text: ['The tricolour in every hand', 'ప్రతి చేతిలో మువ్వన్నెల జెండా'] },
    { photo: 'torch', loop: 'video/people-youth.mp4', url: reel('DghmmtuPey-'), name: ['Youth', 'యువత'],
      text: ['Carrying the Khelo India torch', 'ఖేలో ఇండియా జ్యోతితో ముందుకు'] },
  ],
  photos: { tallLeft: 'children', wide: 'women-shg', small: ['schoolgirls', 'students'], tallRight: 'farmers-grain' },
};

export const leaders = {
  title: ['With national leaders', 'జాతీయ నాయకులతో'],
  photos: { big: 'modi', tall: 'amit-shah', small: ['modi-nirmal', 'nadda'], wide: 'nitin-nabin', last: ['gadkari', 'vaishnaw'] },
};
