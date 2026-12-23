import office from '../../content/office.mjs';
import projects from '../../content/projects.mjs';
import { news } from '../../content/news.mjs';
import { role, hero, numbers, topics, journey, campaigns } from '../../content/leader.mjs';
import { channel } from '../../content/videos.mjs';
import { t, attr, icon, picture, dateText } from '../helpers.mjs';
import { videos, rail, playButton, length } from '../video-ui.mjs';

// The home page shows only categorised videos; uncategorised new uploads stay on the Videos page.
const shown = videos.filter((v) => v.cat !== 'other');
const landscape = shown.filter((v) => !v.short);
const featured = landscape.find((v) => v.cat === 'assembly');
const upNext = landscape.filter((v) => v !== featured).slice(0, 4);
const stateNews = news.filter((n) => n.topic !== 'nirmal');
const ext = 'target="_blank" rel="noopener"';

const topicRow = ([key, topic]) => {
  const items = stateNews.filter((n) => n.topic === key).slice(0, 2);
  const events = items.length ? [] : campaigns.filter((c) => c.topic === key).slice(0, 2);
  const clip = shown.find((v) => v.topic === key);
  return `
<li class="cause" id="cause-${key}">
  <div class="cause-head">
    <h3>${t(topic.name)}</h3>
    <p>${t(topic.line)}</p>
  </div>
  <ul class="cause-news">
    ${items.map((n) => `<li><a href="${n.url}" ${ext}>${t(n.title)}</a><span><time datetime="${n.date}">${t(dateText(n.date))}</time>, ${n.source}</span></li>`).join('')}
    ${events.map((c) => `<li><a href="campaigns.html#topic-${key}">${t(c.name)}</a><span><time datetime="${c.date}">${t(dateText(c.date))}</time></span></li>`).join('')}
  </ul>
  ${clip ? `<div class="cause-clip">${playButton(clip)}</div>` : ''}
</li>`;
};

const counts = { completed: 0, ongoing: 0, proposed: 0 };
projects.forEach((p) => { counts[p.status]++; });

const body = `
<section class="hero">
  <div class="hero-text">
    <p class="hero-role">${t(role)}<span>${t('MLA, Nirmal', 'ఎమ్మెల్యే, నిర్మల్')}</span></p>
    <h1>${t(hero.headline)}</h1>
    <p class="lead">${t(hero.lead)}</p>
    <div class="actions">
      <a class="button button-main" href="#watch">${icon('play')}${t('Watch his speeches', 'ప్రసంగాలు చూడండి')}</a>
      <a class="button button-light" href="${channel.url}?sub_confirmation=1" ${ext}>${t('Subscribe on YouTube', 'యూట్యూబ్‌లో సబ్‌స్క్రైబ్ చేయండి')}</a>
    </div>
  </div>
  <div class="weave-v" aria-hidden="true"></div>
  <div class="hero-photo">${picture({ name: 'leader', widths: [640, 960, 1400], jpg: 960, ratio: [1400, 1435], sizes: '(max-width: 767px) 100vw, 46vw', eager: true, alt: ['Sri Alleti Maheshwar Reddy wearing a saffron kanduva', 'కాషాయ కండువాతో శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'], phone: { name: 'leader-phone', widths: [480, 750, 1080], ratio: [1080, 749] } })}</div>
</section>

<section class="watch" id="watch" aria-labelledby="watch-title">
  <div class="wrap">
    <div class="watch-head">
      <h2 id="watch-title">${t('Watch', 'చూడండి')}</h2>
      <p>${t('From the floor of the Assembly, the yatras and the press room.', 'అసెంబ్లీ నుంచి, యాత్రల నుంచి, ప్రెస్ మీట్ల నుంచి.')}</p>
    </div>
    <div class="feature">
      <div class="feature-main">
        ${playButton(featured, { big: true, eager: true })}
        <p class="feature-kicker">${t('Latest speech in the Assembly', 'అసెంబ్లీలో తాజా ప్రసంగం')}</p>
        <h3>${t(featured.title)}</h3>
        <p class="vmeta"><time datetime="${featured.date}">${t(dateText(featured.date))}</time>${featured.secs ? `, ${length(featured.secs)}` : ''}</p>
      </div>
      <ol class="up-next" ${attr('aria-label', ['More videos', 'మరిన్ని వీడియోలు'])}>
        ${upNext.map((v) => `<li>${playButton(v)}<div><p class="vtitle">${t(v.title)}</p><p class="vmeta"><time datetime="${v.date}">${t(dateText(v.date))}</time></p></div></li>`).join('')}
      </ol>
    </div>
    ${rail({ id: 'rail-shorts', title: ['Short clips', 'షార్ట్స్'], list: shown.filter((v) => v.short).slice(0, 16), more: 'videos.html#shorts', dark: true })}
    ${rail({ id: 'rail-assembly', title: ['Speeches in the Assembly', 'అసెంబ్లీ ప్రసంగాలు'], list: landscape.filter((v) => v.cat === 'assembly').slice(0, 12), more: 'assembly.html', dark: true })}
    ${rail({ id: 'rail-ground', title: ['Yatras and protests', 'యాత్రలు, పోరాటాలు'], list: landscape.filter((v) => v.cat === 'ground').slice(0, 12), more: 'campaigns.html', dark: true })}
    <p class="watch-more"><a class="button button-light" href="videos.html">${t('All videos', 'అన్ని వీడియోలు')}</a> <a href="${channel.url}" ${ext}>${t(`${channel.videos} videos on his YouTube channel`, `ఆయన యూట్యూబ్ ఛానల్‌లో ${channel.videos} వీడియోలు`)}</a></p>
  </div>
</section>

<section class="numbers" ${attr('aria-label', ['In numbers', 'అంకెల్లో'])}>
  <div class="wrap"><ul>
    ${numbers.map((n) => `<li><b>${n.value}</b><span>${t(n.label)}</span><small>${t(n.note)}</small></li>`).join('')}
  </ul></div>
</section>

<section class="section" aria-labelledby="causes-title"><div class="wrap">
  <div class="heading-row"><h2 id="causes-title">${t('Fighting for Telangana', 'తెలంగాణ కోసం పోరాటం')}</h2><a href="campaigns.html">${t('All campaigns', 'అన్ని పోరాటాలు')}</a></div>
  <ul class="causes">${Object.entries(topics).map(topicRow).join('')}</ul>
</div></section>

<section class="section section-soft" aria-labelledby="press-title"><div class="wrap">
  <div class="heading-row"><h2 id="press-title">${t('In the news', 'వార్తల్లో')}</h2><a href="media.html">${t('All news', 'అన్ని వార్తలు')}</a></div>
  <ul class="press-wall">
    ${stateNews.slice(0, 6).map((n) => `<li><a href="${n.url}" ${ext}><span class="press-src">${n.source}</span><span class="press-head">${t(n.title)}</span><time datetime="${n.date}">${t(dateText(n.date))}</time></a></li>`).join('')}
  </ul>
  <p class="outlets">${t('Reported by', 'ప్రచురించినవి')} <span>${[...new Set(stateNews.map((n) => n.source))].join('</span><span>')}</span></p>
</div></section>

<section class="section" aria-labelledby="journey-title"><div class="wrap">
  <h2 id="journey-title">${t('The journey', 'ప్రయాణం')}</h2>
  <ol class="journey">${journey.map((j) => `<li><b>${j.year}</b><p>${t(j.text)}</p></li>`).join('')}</ol>
  <p class="journey-note">${t('Born in Nirmal. His grandfather, A. Rajeshwar Reddy, was a freedom fighter and the town’s first municipal chairman.', 'నిర్మల్‌లో జన్మించారు. తాత ఎ. రాజేశ్వర్ రెడ్డి స్వాతంత్ర్య సమరయోధులు, నిర్మల్ తొలి మున్సిపల్ చైర్మన్.')}</p>
</div></section>

<section class="home-base" aria-labelledby="base-title">
  <div class="home-base-photo">${picture({ name: 'hero', widths: [640, 960, 1400], jpg: 960, ratio: [1400, 1400], sizes: '(max-width: 767px) 100vw, 45vw', alt: ['Sri Alleti Maheshwar Reddy greeting with folded hands', 'చేతులు జోడించి నమస్కరిస్తున్న శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}</div>
  <div class="home-base-text">
    <h2 id="base-title">${t('Namaste, Nirmal', 'నమస్తే నిర్మల్')}</h2>
    <p class="lead">${t('Nirmal is home. Roads, temples, schools and water works across its eight mandals, each with its news source.', 'నిర్మల్ ఆయన సొంత గడ్డ. ఎనిమిది మండలాల్లో రోడ్లు, దేవాలయాలు, పాఠశాలలు, తాగునీటి పనులు, ప్రతి దానికి వార్తా ఆధారంతో.')}</p>
    <ul class="base-counts">
      <li><b>${counts.completed}</b>${t('completed', 'పూర్తయినవి')}</li>
      <li><b>${counts.ongoing}</b>${t('under way', 'కొనసాగుతున్నవి')}</li>
      <li><b>${counts.proposed}</b>${t('sanctioned', 'మంజూరైనవి')}</li>
    </ul>
    <div class="actions">
      <a class="button button-main" href="development.html">${t('See works in Nirmal', 'నిర్మల్ పనులు చూడండి')}</a>
      <a class="button button-light" href="trust.html">${t('Maheshwara Trust', 'మహేశ్వర ట్రస్ట్')}</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="help-title"><div class="wrap">
  <h2 id="help-title">${t('Need help from the office?', 'కార్యాలయం నుంచి సహాయం కావాలా?')}</h2>
  <ul class="help-strip">
    <li><a href="praja-darbar.html"><b>${t('Register a grievance', 'ఫిర్యాదు నమోదు')}</b><span>${t('Roads, water, power, pensions, land and more. You get a ticket number.', 'రోడ్లు, నీరు, విద్యుత్, పింఛన్లు, భూమి ఇంకా ఇతర సమస్యలు. టికెట్ నంబర్ వస్తుంది.')}</span></a></li>
    <li><a href="appointments.html"><b>${t('Book an appointment', 'అపాయింట్‌మెంట్ కోరండి')}</b><span>${t('Meet him in Nirmal or Hyderabad.', 'నిర్మల్‌లో లేదా హైదరాబాద్‌లో కలవండి.')}</span></a></li>
    <li><a href="schemes.html"><b>${t('Schemes and CMRF', 'పథకాలు, సీఎంఆర్‌ఎఫ్')}</b><span>${t('Who can apply, which papers to take, where to apply.', 'ఎవరు అర్హులు, ఏ పత్రాలు, ఎక్కడ దరఖాస్తు.')}</span></a></li>
    <li><a href="tel:${office.helpline.tel}"><b>${office.helpline.display}</b><span>${t('Call or WhatsApp the helpline.', 'హెల్ప్‌లైన్‌కు ఫోన్ లేదా వాట్సాప్ చేయండి.')}</span></a></li>
  </ul>
</div></section>

<section class="follow" aria-labelledby="follow-title"><div class="wrap">
  <h2 id="follow-title">${t('Follow him', 'ఫాలో అవ్వండి')}</h2>
  <ul>${office.social.map((s) => `<li><a href="${s.url}" ${ext}><b>${s.name}</b><span>${s.count ? (s.name === 'YouTube' ? t(`${s.count} subscribers`, `${s.count} సబ్‌స్క్రైబర్లు`) : t(`${s.count} followers`, `${s.count} ఫాలోవర్లు`)) : s.handle}</span></a></li>`).join('')}</ul>
</div></section>
`;

export default {
  file: 'index.html',
  title: ['Alleti Maheshwar Reddy | BJP Floor Leader, Telangana Legislative Assembly', 'ఏలేటి మహేశ్వర్ రెడ్డి | తెలంగాణ శాసనసభలో బీజేపీ పక్ష నేత'],
  description: 'Sri Alleti Maheshwar Reddy, BJP floor leader in the Telangana Legislative Assembly and MLA for Nirmal. Speeches, campaigns across Telangana, news, and the office help desk.',
  body,
};
