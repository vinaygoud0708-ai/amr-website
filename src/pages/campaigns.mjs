import { news } from '../../content/news.mjs';
import { topics, campaigns } from '../../content/leader.mjs';
import { t, attr, dateText } from '../helpers.mjs';
import { pageHead, newsItem } from '../layout.mjs';
import { videos, byId, playButton, card } from '../video-ui.mjs';

const ext = 'target="_blank" rel="noopener"';

const campaign = (c) => {
  const v = c.video && byId.get(c.video);
  const report = c.news && news.find((n) => n.url === c.news);
  return `
<li class="campaign">
  <div class="campaign-media">${v ? playButton(v) : ''}</div>
  <div>
    <p class="campaign-date"><time datetime="${c.date}">${t(dateText(c.date))}</time><a href="#topic-${c.topic}">${t(topics[c.topic].name)}</a></p>
    <h3>${t(c.name)}</h3>
    <p>${t(c.text)}</p>
    ${report ? `<p class="campaign-src"><a href="${report.url}" ${ext}>${t(`Read the report in ${report.source}`, `${report.source}లో వార్త చదవండి`)}</a></p>` : ''}
  </div>
</li>`;
};

const topicSection = ([key, topic]) => {
  const items = news.filter((n) => n.topic === key);
  const clips = videos.filter((v) => v.topic === key);
  const wide = clips.filter((v) => !v.short).slice(0, 3), tall = clips.filter((v) => v.short).slice(0, 6);
  return `
<section class="topic" id="topic-${key}" aria-labelledby="topic-${key}-title">
  <div class="topic-head">
    <h2 id="topic-${key}-title">${t(topic.name)}</h2>
    <p class="lead">${t(topic.line)}</p>
  </div>
  ${items.length ? `<ul class="news">${items.map(newsItem).join('')}</ul>` : ''}
  ${wide.length ? `<ul class="vgrid">${wide.map(card).join('')}</ul>` : ''}
  ${tall.length ? `<ul class="vgrid vgrid-short">${tall.map(card).join('')}</ul>` : ''}
</section>`;
};

const body = `
${pageHead(['Across Telangana', 'రాష్ట్రవ్యాప్తంగా'], ['The yatras, deekshas and protests he has led, and the causes he has taken up from Vikarabad to Nirmal.', 'ఆయన నాయకత్వం వహించిన యాత్రలు, దీక్షలు, పోరాటాలు; వికారాబాద్ నుంచి నిర్మల్ వరకు చేపట్టిన అంశాలు.'], { dark: true })}
<div class="wrap">
  <nav class="topic-nav" ${attr('aria-label', ['Causes', 'అంశాలు'])}><ul>
    ${Object.entries(topics).map(([key, topic]) => `<li><a href="#topic-${key}">${t(topic.name)}</a></li>`).join('')}
  </ul></nav>
  <section aria-labelledby="campaigns-title">
    <h2 id="campaigns-title" class="block-title">${t('Campaigns he led', 'ఆయన నడిపిన పోరాటాలు')}</h2>
    <ol class="campaigns">${campaigns.map(campaign).join('')}</ol>
  </section>
  ${Object.entries(topics).map(topicSection).join('')}
</div>
`;

export default {
  file: 'campaigns.html',
  title: ['Across Telangana', 'రాష్ట్రవ్యాప్తంగా'],
  description: 'Yatras, deekshas and protests led by Alleti Maheshwar Reddy across Telangana: farmers, land records, public money, students, women and the rights of the House.',
  body,
};
