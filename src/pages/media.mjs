import office from '../../content/office.mjs';
import { news, tourPhotos, pressReleases, portraits } from '../../content/news.mjs';
import { t, attr, esc, icon, dateText, picture } from '../helpers.mjs';
import { pageHead } from '../layout.mjs';

const facebook = office.social.find((s) => s.name === 'Facebook');
const list = (kind) => `
<ul class="news">${news.filter((n) => n.kind === kind).map((n) => `<li><time datetime="${n.date}">${t(dateText(n.date))}</time><a href="${n.url}" target="_blank" rel="noopener">${t(n.title)}</a><span>${n.source}</span></li>`).join('')}</ul>`;

const SOCIAL_NOTE = {
  Facebook: ['Updates and constituency tour photos', 'తాజా సమాచారం, నియోజకవర్గ పర్యటన ఫొటోలు'],
  X: ['Statements as floor leader', 'పక్ష నేతగా ప్రకటనలు'],
  Instagram: ['Photos and short videos', 'ఫొటోలు, చిన్న వీడియోలు'],
  YouTube: ['Assembly speeches and press meets', 'అసెంబ్లీ ప్రసంగాలు, విలేకరుల సమావేశాలు'],
};

const body = `
${pageHead(['Assembly and media updates', 'అసెంబ్లీ, మీడియా సమాచారం'], ['Reports on his work in the Assembly and in Nirmal, and photographs for press use.', 'అసెంబ్లీలో, నిర్మల్‌లో ఆయన పనిపై వార్తలు, పత్రికల కోసం ఫొటోలు.'])}
<div class="wrap">
  <section class="block assembly">
    <div>
    <h2>${t('In the Assembly', 'అసెంబ్లీలో')}</h2>
    ${list('assembly')}
    <p><a href="${office.social.find((s) => s.name === 'YouTube').url}" target="_blank" rel="noopener">${t('Watch Assembly speeches on YouTube', 'అసెంబ్లీ ప్రసంగాలు యూట్యూబ్‌లో చూడండి')}</a></p>
    </div>
    ${picture({ name: 'office', widths: [640, 1000, 1500], jpg: 1000, ratio: [1500, 1008], sizes: '(max-width: 767px) 92vw, 36vw', alt: ['Sri Alleti Maheshwar Reddy, BJP floor leader', 'బీజేపీ పక్ష నేత శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}
  </section>
  <section class="block">
    <h2>${t('In the constituency', 'నియోజకవర్గంలో')}</h2>
    ${list('constituency')}
  </section>
  ${pressReleases.length ? `<section class="block"><h2>${t('Press releases', 'పత్రికా ప్రకటనలు')}</h2><ul class="news">${pressReleases.map((p) => `<li><time datetime="${p.date}">${t(dateText(p.date))}</time><a href="${esc(p.file)}">${t(p.title)}</a><span>PDF</span></li>`).join('')}</ul></section>` : ''}
  ${tourPhotos.length ? `<section class="block"><h2>${t('Constituency tours', 'నియోజకవర్గ పర్యటనలు')}</h2><ul class="photos">${tourPhotos.map((p) => `<li><img src="img/tours/${esc(p.file)}" ${attr('alt', p.caption)} loading="lazy"><p>${t(p.caption)}</p></li>`).join('')}</ul></section>` : ''}
</div>
<section class="section section-soft"><div class="wrap social">
  <div>
    <h2>${t('Official accounts', 'అధికారిక ఖాతాలు')}</h2>
    <ul class="accounts">${office.social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener"><b>${s.name}</b> <span>${s.handle}</span></a><p>${t(SOCIAL_NOTE[s.name])}</p></li>`).join('')}</ul>
  </div>
  <div class="feed" data-feed="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebook.url)}&amp;tabs=timeline&amp;width=500&amp;height=560&amp;small_header=true&amp;adapt_container_width=true">
    <h2>${t('Latest from Facebook', 'ఫేస్‌బుక్‌లో తాజా పోస్టులు')}</h2>
    <p>${t('Posts load from Facebook and use more data.', 'పోస్టులు ఫేస్‌బుక్ నుంచి వస్తాయి, ఎక్కువ డేటా వాడతాయి.')}</p>
    <button type="button" class="button">${t('Show Facebook posts', 'ఫేస్‌బుక్ పోస్టులు చూపించు')}</button>
  </div>
</div></section>
<section class="section"><div class="wrap">
  <h2>${t('Photographs for press use', 'పత్రికల కోసం ఫొటోలు')}</h2>
  <p class="section-intro">${t('High-resolution portraits, October 2026.', 'అధిక నాణ్యత ఫొటోలు, అక్టోబర్ 2026.')}</p>
  <ul class="photos">${portraits.map((p) => `<li>
    <a href="img/press/${p.file}.jpg" download><img src="img/press/${p.file}-small.webp" ${attr('alt', p.caption)} width="560" height="700" loading="lazy">
    <span>${t(p.caption)}</span><span class="download">${icon('download')}${t('Download JPG', 'JPG డౌన్‌లోడ్')}</span></a></li>`).join('')}</ul>
</div></section>
`;

export default {
  file: 'media.html',
  title: ['Assembly and media updates', 'అసెంబ్లీ, మీడియా సమాచారం'],
  description: 'Assembly statements, constituency news, official social media accounts and press photographs of Sri Alleti Maheshwar Reddy.',
  body,
};
