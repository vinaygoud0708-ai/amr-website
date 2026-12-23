import { photos } from '../../content/photos.mjs';
import office from '../../content/office.mjs';
import { t } from '../helpers.mjs';
import { pageHead } from '../layout.mjs';
import { photoButton, viewer } from '../photo-ui.mjs';

const ig = office.social.find((s) => s.name === 'Instagram');
const order = [...photos].sort((a, b) => (b.date || '9999').localeCompare(a.date || '9999'));

const body = `
${pageHead(['Photos', 'ఫొటోలు'], ['In the House, on the road and among the people. Each photo links to his original post.', 'సభలో, యాత్రల్లో, ప్రజల మధ్య. ప్రతి ఫొటో ఆయన అసలు పోస్టుకు లింక్ అవుతుంది.'], { dark: true })}
<div class="wrap">
  <ul class="gallery">${order.map((p) => `<li>${photoButton(p.file, '(max-width: 767px) 94vw, (max-width: 1100px) 46vw, 30vw')}</li>`).join('')}</ul>
  <p class="watch-more"><a class="button button-main" href="${ig.url}" target="_blank" rel="noopener">${t('More photos on Instagram', 'ఇన్‌స్టాగ్రామ్‌లో మరిన్ని ఫొటోలు')}</a> <a href="media.html#press-photos">${t('Portraits for press use', 'పత్రికల కోసం ఫొటోలు')}</a></p>
</div>
${viewer()}
`;

export default {
  file: 'photos.html',
  title: ['Photos', 'ఫొటోలు'],
  description: 'Photographs of Alleti Maheshwar Reddy in the Assembly, on yatras, at protests and with people across Telangana.',
  body,
  scripts: ['photos.js'],
};
