import office from '../../content/office.mjs';
import { news, tourPhotos, pressReleases, portraits } from '../../content/news.mjs';
import { topics } from '../../content/leader.mjs';
import { t, attr, esc, icon, dateText } from '../helpers.mjs';
import { pageHead, newsItem } from '../layout.mjs';

const ext = 'target="_blank" rel="noopener"';
const TOPIC_NAMES = { ...Object.fromEntries(Object.entries(topics).map(([k, v]) => [k, v.name])), leader: ['Leadership', 'నాయకత్వం'], nirmal: ['Nirmal', 'నిర్మల్'] };
const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];

const body = `
${pageHead(['In the news', 'వార్తల్లో'], ['What newspapers, TV channels and agencies have reported about his work. Each headline links to the original report.', 'ఆయన పనిపై పత్రికలు, టీవీ ఛానళ్లు, వార్తా సంస్థలు ప్రచురించిన వార్తలు. ప్రతి శీర్షిక అసలు వార్తకు లింక్ అవుతుంది.'], { dark: true })}
<div class="wrap">
  <p class="outlets">${t('Reported by', 'ప్రచురించినవి')} <span>${[...new Set(news.map((n) => n.source))].join('</span><span>')}</span></p>
  <div class="video-filter" role="group" ${attr('aria-label', ['Show news about', 'వార్తల అంశం'])} data-news-filter>
    <button type="button" data-topic="" aria-pressed="true">${t('All', 'అన్నీ')}</button>
    ${Object.entries(TOPIC_NAMES).filter(([k]) => news.some((n) => n.topic === k)).map(([k, name]) => `<button type="button" data-topic="${k}" aria-pressed="false">${t(name)}</button>`).join('')}
  </div>
  ${years.map((y) => `
  <section class="block news-year" aria-labelledby="y${y}">
    <h2 id="y${y}">${y}</h2>
    <ul class="news">${news.filter((n) => n.date.startsWith(y)).map((n) => newsItem(n).replace('<li>', `<li data-topic="${n.topic}">`)).join('')}</ul>
  </section>`).join('')}
  ${pressReleases.length ? `<section class="block"><h2>${t('Press releases', 'పత్రికా ప్రకటనలు')}</h2><ul class="news">${pressReleases.map((p) => `<li><time datetime="${p.date}">${t(dateText(p.date))}</time><a href="${esc(p.file)}">${t(p.title)}</a><span>PDF</span></li>`).join('')}</ul></section>` : ''}
  ${tourPhotos.length ? `<section class="block"><h2>${t('Constituency tours', 'నియోజకవర్గ పర్యటనలు')}</h2><ul class="photos">${tourPhotos.map((p) => `<li><img src="img/tours/${esc(p.file)}" ${attr('alt', p.caption)} loading="lazy"><p>${t(p.caption)}</p></li>`).join('')}</ul></section>` : ''}
</div>
<section class="section section-soft"><div class="wrap social">
  <div>
    <h2>${t('Official accounts', 'అధికారిక ఖాతాలు')}</h2>
    <ul class="accounts">${office.social.map((s) => `<li><a href="${s.url}" ${ext}><b>${s.name}</b> <span>${s.handle}</span></a>${s.count ? `<p>${s.name === 'YouTube' ? t(`${s.count} subscribers`, `${s.count} సబ్‌స్క్రైబర్లు`) : t(`${s.count} followers`, `${s.count} ఫాలోవర్లు`)}</p>` : ''}</li>`).join('')}</ul>
  </div>
  <div class="feed" data-feed="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(office.social[0].url)}&amp;tabs=timeline&amp;width=500&amp;height=560&amp;small_header=true&amp;adapt_container_width=true">
    <h2>${t('Latest from Facebook', 'ఫేస్‌బుక్‌లో తాజా పోస్టులు')}</h2>
    <p>${t('Posts load from Facebook and use more data.', 'పోస్టులు ఫేస్‌బుక్ నుంచి వస్తాయి, ఎక్కువ డేటా వాడతాయి.')}</p>
    <button type="button" class="button">${t('Show Facebook posts', 'ఫేస్‌బుక్ పోస్టులు చూపించు')}</button>
  </div>
</div></section>
<section class="section"><div class="wrap">
  <h2 id="press-photos">${t('Photographs for press use', 'పత్రికల కోసం ఫొటోలు')}</h2>
  <p class="section-intro">${t('High-resolution portraits, October 2026.', 'అధిక నాణ్యత ఫొటోలు, అక్టోబర్ 2026.')}</p>
  <ul class="photos">${portraits.map((p) => `<li>
    <a href="img/press/${p.file}.jpg" download><img src="img/press/${p.file}-small.webp" ${attr('alt', p.caption)} width="560" height="700" loading="lazy">
    <span>${t(p.caption)}</span><span class="download">${icon('download')}${t('Download JPG', 'JPG డౌన్‌లోడ్')}</span></a></li>`).join('')}</ul>
</div></section>
`;

export default {
  file: 'media.html',
  title: ['In the news', 'వార్తల్లో'],
  description: 'News coverage of Alleti Maheshwar Reddy, BJP floor leader in the Telangana Assembly, with links to the original reports, plus press photographs.',
  body,
  scripts: ['news.js'],
};
