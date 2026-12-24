// "Among the people" wall and "With national leaders" on the home page. Text is [English, Telugu].
// Photos are files listed in photos.mjs. Loops are silent clips in src/assets/video/, cut from his Instagram reels;
// reel is the whole video with its sound (src/assets/video/REEL.mp4), played under the mouse or in the large player.
// Each loop NAME.mp4 (720 px wide) needs a light copy for phones beside it: NAME-phone.mp4 (432 px wide).

export const people = {
  title: ['Among the people. For the people.', 'ప్రజల మధ్యే. ప్రజల కోసమే.'],
  wall: [
    { photo: 'p-farmers', loop: 'video/people-farmers.mp4', reel: 'DYy11EWPqM6', name: ['Farmers', 'రైతులు'],
      text: ['An embrace on the Rythu Gosa yatra', 'రైతు గోస యాత్రలో ఓ ఆత్మీయ ఆలింగనం'] },
    { photo: 'p-women', loop: 'video/people-women.mp4', reel: 'DeoNnzMPkHU', name: ['Women', 'మహిళలు'],
      text: ['Bathukamma with the women of Nirmal', 'నిర్మల్ ఆడపడుచులతో బతుకమ్మ సంబరాలు'] },
    { photo: 'tiranga', loop: 'video/people-children.mp4', reel: 'Db-3QpHPg66', name: ['Children', 'చిన్నారులు'],
      text: ['The tricolour in every hand', 'ప్రతి చేతిలో మువ్వన్నెల జెండా'] },
    { photo: 'torch', loop: 'video/people-youth.mp4', reel: 'DghmmtuPey-', name: ['Youth', 'యువత'],
      text: ['Carrying the Khelo India torch', 'ఖేలో ఇండియా జ్యోతితో ముందుకు'] },
  ],
  photos: { tallLeft: 'children', wide: 'women-shg', small: ['schoolgirls', 'students'], tallRight: 'farmers-grain' },
};

export const leaders = {
  title: ['With national leaders', 'జాతీయ నాయకులతో'],
  // In the order they pass in the 3D gallery. The first one stands in the centre when the page opens.
  photos: ['modi', 'amit-shah', 'modi-nirmal', 'nitin-nabin', 'nadda', 'gadkari', 'vaishnaw'],
};
