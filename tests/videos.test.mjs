import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readInitialData, videosFrom, shortsFrom, publishDate, classify, cleanTitle, mergeVideos } from '../tools/videos.mjs';

const page = (data) => `<html><script>var ytInitialData = ${JSON.stringify(data)};</script></html>`;

const videosTab = {
  contents: [
    { lockupViewModel: {
      contentId: 'aJWjnnRz7jA',
      contentImage: { thumbnailViewModel: { overlays: [{ thumbnailBottomOverlayViewModel: { badges: [{ thumbnailBadgeViewModel: { text: '19:39' } }] } }] } },
      metadata: { lockupMetadataViewModel: { title: { content: 'Nasha Mukt Bharat | Short Discussion in Assembly  I Drug Free Society | #nashamuktbharat' } } },
    } },
    { lockupViewModel: { contentId: 'PLAYLIST000', contentType: 'LOCKUP_CONTENT_TYPE_PLAYLIST', metadata: { lockupMetadataViewModel: { title: { content: 'A playlist' } } } } },
  ],
};
const shortsTab = {
  items: [{ shortsLockupViewModel: { entityId: 'shorts-shelf-item-FVrGXMzC3WM', overlayMetadata: { primaryText: { content: 'Nirmal Critical Care Hospital Pending Bill | Zero Hour | Assembly' } } } }],
};

test('reads YouTube page data, or null when YouTube shows something else', () => {
  assert.deepEqual(readInitialData(page({ a: 1 })), { a: 1 });
  assert.equal(readInitialData('<html>Before you continue to YouTube</html>'), null);
});

test('finds landscape videos with their length, skipping playlists', () => {
  assert.deepEqual(videosFrom(videosTab), [{ id: 'aJWjnnRz7jA', secs: 1179, short: false, raw: 'Nasha Mukt Bharat | Short Discussion in Assembly  I Drug Free Society | #nashamuktbharat' }]);
});

test('finds Shorts', () => {
  assert.deepEqual(shortsFrom(shortsTab), [{ id: 'FVrGXMzC3WM', secs: null, short: true, raw: 'Nirmal Critical Care Hospital Pending Bill | Zero Hour | Assembly' }]);
});

test('reads the publish date from a watch page', () => {
  assert.equal(publishDate('..."publishDate":"2026-12-21T05:30:00-08:00",...'), '2026-12-21');
  assert.equal(publishDate('<html></html>'), null);
});

test('sorts videos into Assembly, press, ground, Nirmal or other', () => {
  assert.equal(classify('Nasha Mukt Bharat | Short Discussion in Assembly'), 'assembly');
  assert.equal(classify('తెలంగాణలో డ్రగ్స్ మహమ్మారి విజృంభిస్తోంది! అసెంబ్లీ'), 'assembly');
  assert.equal(classify('Press meet 14-02-2026 BJLP Leader'), 'press');
  assert.equal(classify('నమో నారీ ఆశీర్వాద యాత్ర | Nirmal'), 'ground');
  assert.equal(classify('బీజేపీ రైతు హామీల సాధన దీక్ష'), 'ground');
  assert.equal(classify('Sri Hanuman Janmotsav in Nirmal'), 'nirmal');
  assert.equal(classify('Happy Birthday to PM'), 'other');
});

test('tidies titles: drops hashtags and channel-name segments', () => {
  assert.equal(cleanTitle('Nasha Mukt Bharat | Short Discussion in Assembly  I Drug Free Society | #nashamuktbharat'), 'Nasha Mukt Bharat: Short Discussion in Assembly I Drug Free Society');
  assert.equal(cleanTitle('ఇది పేదల నడ్డివిరిస్తున్న ప్రభుత్వం #bjp #TelanganaAssembly #alletimaheshwarreddy'), 'ఇది పేదల నడ్డివిరిస్తున్న ప్రభుత్వం');
  assert.equal(cleanTitle('Rythu Gosa BJP Bharosa | Alleti Maheshwar Reddy | Telangana'), 'Rythu Gosa BJP Bharosa: Telangana');
  assert.equal(cleanTitle('Alleti Maheshwar Reddy'), 'Alleti Maheshwar Reddy');
});

test('merging keeps hand-written titles, adds new uploads, newest first', () => {
  const curated = [{ id: 'A', date: '2026-12-01', title: ['Mine', 'నాది'] }];
  const latest = [{ id: 'A', date: '2026-12-01', title: ['Raw', 'Raw'] }, { id: 'B', date: '2026-12-20', title: ['New', 'New'] }];
  assert.deepEqual(mergeVideos(curated, latest).map((v) => [v.id, v.title[0]]), [['B', 'New'], ['A', 'Mine']]);
  assert.deepEqual(mergeVideos(curated, null).map((v) => v.id), ['A']);
});
