import { channel } from '../../content/videos.mjs';
import { t, attr } from '../helpers.mjs';
import { pageHead } from '../layout.mjs';
import { videos, CATS, card } from '../video-ui.mjs';

// Newest first, with uncategorised statements after everything else.
const ordered = [...videos.filter((v) => v.cat !== 'other'), ...videos.filter((v) => v.cat === 'other')];
const used = Object.keys(CATS).filter((c) => videos.some((v) => v.cat === c));
const ext = 'target="_blank" rel="noopener"';

const body = `
${pageHead(['Videos', 'వీడియోలు'], ['Speeches, press meets and yatras from his official YouTube channel. New uploads appear here every day.', 'ఆయన అధికారిక యూట్యూబ్ ఛానల్ నుంచి ప్రసంగాలు, ప్రెస్ మీట్లు, యాత్రలు. కొత్త వీడియోలు ప్రతిరోజూ ఇక్కడ చేరుతాయి.'], { dark: true })}
<div class="wrap">
  <div class="video-filter" role="group" ${attr('aria-label', ['Show videos from', 'వీడియోల రకం'])}>
    <button type="button" data-cat="" aria-pressed="true">${t('All', 'అన్నీ')}</button>
    ${used.map((c) => `<button type="button" data-cat="${c}" aria-pressed="false">${t(CATS[c])}</button>`).join('')}
  </div>
  <p class="result-count" role="status"><b id="video-count">${videos.length}</b> ${t('videos', 'వీడియోలు')}</p>
  <section id="shorts" aria-labelledby="shorts-title">
    <h2 id="shorts-title" class="block-title">${t('Short clips', 'షార్ట్స్')}</h2>
    <ul class="vgrid vgrid-short" data-videos>${ordered.filter((v) => v.short).map((v) => card(v).replace('<li class', `<li data-cat="${v.cat}" class`)).join('')}</ul>
  </section>
  <section aria-labelledby="full-title">
    <h2 id="full-title" class="block-title">${t('Speeches and events', 'ప్రసంగాలు, కార్యక్రమాలు')}</h2>
    <ul class="vgrid" data-videos>${ordered.filter((v) => !v.short).map((v) => card(v).replace('<li class', `<li data-cat="${v.cat}" class`)).join('')}</ul>
  </section>
  <p class="watch-more"><a class="button button-main" href="${channel.url}?sub_confirmation=1" ${ext}>${t(`Subscribe: ${channel.subscribers} subscribers`, `సబ్‌స్క్రైబ్ చేయండి: ${channel.subscribers} సబ్‌స్క్రైబర్లు`)}</a> <a href="${channel.url}/videos" ${ext}>${t(`All ${channel.videos} videos on YouTube`, `యూట్యూబ్‌లో మొత్తం ${channel.videos} వీడియోలు`)}</a></p>
</div>
`;

export default {
  file: 'videos.html',
  title: ['Videos', 'వీడియోలు'],
  description: 'Assembly speeches, press meets, yatras and short clips of Alleti Maheshwar Reddy, BJP floor leader in the Telangana Assembly.',
  body,
  scripts: ['videos.js'],
};
