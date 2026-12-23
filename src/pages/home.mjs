import office from '../../content/office.mjs';
import projects from '../../content/projects.mjs';
import { news } from '../../content/news.mjs';
import { hero, fight, service, topics, journey } from '../../content/leader.mjs';
import { padayatra } from '../../content/padayatra.mjs';
import { people, leaders } from '../../content/people.mjs';
import { t, attr, icon, picture, dateText } from '../helpers.mjs';
import { byId, homeVideos, rail, tv } from '../video-ui.mjs';
import { eventImg, photo, photoButton, viewer } from '../photo-ui.mjs';

const ext = 'target="_blank" rel="noopener"';
const wide = homeVideos.filter((v) => !v.short);
const stateNews = news.filter((n) => n.topic !== 'nirmal');
const [lead, ...restNews] = stateNews.slice(0, 6);
const account = (name) => office.social.find((s) => s.name === name);
const plural = (s) => (s.name === 'YouTube' ? ['subscribers', 'సబ్‌స్క్రైబర్లు'] : ['followers', 'ఫాలోవర్లు']);

// The first and last tiles are wide.
const CAUSES = ['farmers', 'land', 'money', 'youth', 'women', 'house'];
const isWide = (i) => i === 0 || i === CAUSES.length - 1;

const march = byId.get(padayatra.full);
const reelCard = (r) => `
<li class="vcard vcard-short">
  <button type="button" class="vthumb vthumb-short" data-reel="video/${r.id}.mp4" data-reel-source="${r.url}" data-en-title="${r.title[0]}" data-te-title="${r.title[1]}" ${attr('aria-label', [`Play: ${r.title[0]}`, `ప్లే చేయండి: ${r.title[1]}`])}>
    <img src="img/reels/${r.id}.webp" alt="" width="480" height="600" loading="lazy" decoding="async"><span class="vplay" aria-hidden="true"></span>
  </button>
  <p class="vtitle">${t(r.title)}</p>
</li>`;

const wallPanel = (w) => {
  const p = photo(w.photo);
  return `
<li><a href="${w.url}" ${ext}>
  <img src="img/events/${p.file}-1280.webp" srcset="img/events/${p.file}-640.webp 640w, img/events/${p.file}-1280.webp ${Math.min(1280, p.size[0])}w" sizes="(max-width: 767px) 50vw, 25vw" width="${p.size[0]}" height="${p.size[1]}" alt="" style="object-position:${p.focus}" loading="lazy" decoding="async">
  <video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-loop="${w.loop}" data-loop-phone="${w.loop.replace('.mp4', '-phone.mp4')}" style="object-position:${p.focus}"></video>
  <span class="wall-text"><b>${t(w.name)}</b><span>${t(w.text)}</span></span>
</a></li>`;
};

const fightItem = (f) => {
  const p = photo(f.photo);
  const v = f.play && byId.get(f.play);
  const label = v ? v.title : f.name;
  const play = f.play
    ? `data-play="${f.play}"`
    : `data-reel="video/${f.reel}.mp4" data-reel-source="https://www.instagram.com/reel/${f.reel}/"`;
  return `
<li>
  <button type="button" class="fight-shot" ${play} data-en-title="${label[0]}" data-te-title="${label[1]}" ${attr('aria-label', [`Play the video: ${f.name[0]}`, `వీడియో చూడండి: ${f.name[1]}`])}>
    <img src="img/events/${p.file}-1280.webp" srcset="img/events/${p.file}-640.webp 640w, img/events/${p.file}-1280.webp ${Math.min(1280, p.size[0])}w" sizes="(max-width: 767px) 94vw, 44vw" alt="" width="${p.size[0]}" height="${p.size[1]}" style="object-position:${p.focus}" loading="lazy" decoding="async"><span class="vplay" aria-hidden="true"></span>
  </button>
  <p class="fight-when">${t(f.when)}</p>
  <h3>${t(f.name)}</h3>
  <p>${t(f.text)}</p>
  ${f.source ? `<p class="fight-src"><a href="${f.source.url}" ${ext}>${t(`Reported by ${f.source.name}`, `${f.source.name} వార్త`)}</a></p>` : ''}
</li>`;
};

const body = `
<section class="rise" aria-labelledby="rise-name">
  <div class="rise-art">
    <picture aria-hidden="true"><source media="(max-width: 767px)" srcset="img/hero-bg-phone-750.webp 750w, img/hero-bg-phone-1080.webp 1080w" sizes="100vw"><img class="rise-crowd" src="img/hero-bg-wide-1400.webp" srcset="img/hero-bg-wide-1400.webp 1400w, img/hero-bg-wide-2800.webp 2800w" sizes="(min-aspect-ratio: 2/1) 100vw, 160vh" width="2800" height="1400" alt="" fetchpriority="high"></picture>
    <picture><source media="(max-width: 767px)" srcset="img/hero-fg-phone-750.webp 750w, img/hero-fg-phone-1080.webp 1080w" sizes="100vw"><img class="rise-him" src="img/hero-fg-wide-1400.webp" srcset="img/hero-fg-wide-1400.webp 1400w, img/hero-fg-wide-2800.webp 2800w" sizes="(min-aspect-ratio: 2/1) 100vw, 160vh" width="2800" height="1400" fetchpriority="high" ${attr('alt', ['Alleti Maheshwar Reddy raising a flag in his fist at the head of the padayatra, the crowd behind him', 'పాదయాత్ర ముందు వరుసలో పిడికిలి బిగించి జెండా ఎత్తిన ఏలేటి మహేశ్వర్ రెడ్డి, వెనుక జనసంద్రం'])}></picture>
  </div>
  <img class="rise-logo" src="img/bjp-badge.svg" width="200" height="200" ${attr('alt', ['BJP lotus logo', 'బీజేపీ కమలం గుర్తు'])}>
  <div class="rise-words">
    <h1 id="rise-name">${t('Alleti', 'ఏలేటి')} <br>${t('Maheshwar Reddy', 'మహేశ్వర్ రెడ్డి')}</h1>
    <p class="rise-caption"><span>${t(hero.caption)}</span></p>
    <p class="rise-text">${t(hero.text)}</p>
    <div class="actions">
      <a class="button button-white" href="#fight">${t('See his fight', 'ఆయన పోరాటం చూడండి')}</a>
      <a class="button button-light" href="praja-darbar.html">${t('Tell him your problem', 'మీ సమస్య చెప్పండి')}</a>
    </div>
  </div>
</section>

<section class="fight" id="fight" aria-labelledby="fight-title"><div class="wrap">
  <h2 id="fight-title">${t(fight.title)}</h2>
  <ol class="fight-row">${fight.items.map(fightItem).join('')}</ol>
</div></section>

<section class="march" aria-labelledby="march-title">
  <div class="march-screen">
    <img src="img/events/pad-march-1280.webp" srcset="img/events/pad-march-640.webp 640w, img/events/pad-march-1280.webp 1280w, img/events/pad-march-1920.webp 1905w" sizes="(max-width: 767px) 180vw, 100vw" width="1905" height="1069" loading="lazy" decoding="async" ${attr('alt', ['He walks at the front of the padayatra holding a flag, with the crowd filling the street behind', 'జెండా చేతబట్టి పాదయాత్ర ముందు వరుసలో నడుస్తున్న ఆయన, వెనుక వీధి నిండా జనం'])}>
    <video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-loop="${padayatra.loop.wide}" data-loop-phone="${padayatra.loop.phone}"></video>
    <button type="button" class="march-pause" hidden aria-pressed="false" ${attr('aria-label', ['Pause the moving background', 'కదిలే నేపథ్యాన్ని ఆపండి'])}><span aria-hidden="true"></span></button>
    <div class="wrap march-text">
      <p class="march-when">${t(padayatra.when)}</p>
      <h2 id="march-title">${t(padayatra.title)}</h2>
      <p>${t(padayatra.text)}</p>
      <div class="actions">
        <button type="button" class="button button-main" data-play="${march.id}" data-en-title="${march.title[0]}" data-te-title="${march.title[1]}">${icon('play')}${t('Watch the full march', 'పూర్తి పాదయాత్ర చూడండి')}</button>
        <a class="button button-light" href="${padayatra.report}" ${ext}>${t('Read the report', 'వార్త చదవండి')}</a>
      </div>
    </div>
  </div>
  <div class="wrap">
    <ul class="march-photos">
      <li class="march-big">${photoButton('pad-wave', '(max-width: 767px) 94vw, 620px')}</li>
      <li class="march-wide">${photoButton('pad-stage', '(max-width: 767px) 94vw, 620px')}</li>
      <li>${photoButton('pad-petals', '(max-width: 767px) 60vw, 400px')}</li>
      <li>${photoButton('pad-flag', '(max-width: 767px) 47vw, 400px')}</li>
    </ul>
    <div class="heading-row march-reels-head"><h3>${t('Reels from the march', 'పాదయాత్ర రీల్స్')}</h3><a href="${account('Instagram').url}" ${ext}>${t('More on Instagram', 'ఇన్‌స్టాగ్రామ్‌లో మరిన్ని')}</a></div>
    <ul class="march-reels">${padayatra.reels.map(reelCard).join('')}</ul>
  </div>
</section>

<section class="people" aria-labelledby="people-title">
  <div class="wrap"><h2 id="people-title">${t(people.title)}</h2></div>
  <div class="wall">
    <ul>${people.wall.map(wallPanel).join('')}</ul>
    <button type="button" class="march-pause" hidden aria-pressed="false" ${attr('aria-label', ['Pause the moving pictures', 'కదిలే చిత్రాలను ఆపండి'])}><span aria-hidden="true"></span></button>
  </div>
  <div class="wrap">
    <ul class="crowd">
      <li class="crowd-tall">${photoButton(people.photos.tallLeft, '(max-width: 767px) 94vw, 360px')}</li>
      <li class="crowd-wide">${photoButton(people.photos.wide, '(max-width: 767px) 94vw, 640px')}</li>
      <li class="crowd-tall crowd-end">${photoButton(people.photos.tallRight, '(max-width: 767px) 94vw, 360px')}</li>
      ${people.photos.small.map((f) => `<li>${photoButton(f, '(max-width: 767px) 47vw, 360px')}</li>`).join('')}
    </ul>
    <p class="serve-more"><a href="photos.html">${t('All photos', 'అన్ని ఫొటోలు')}</a><a href="${account('Instagram').url}" ${ext}>${t('More on Instagram', 'ఇన్‌స్టాగ్రామ్‌లో మరిన్ని')}</a></p>
  </div>
</section>

<section class="leaders" aria-labelledby="leaders-title"><div class="wrap">
  <h2 id="leaders-title">${t(leaders.title)}</h2>
  <ul>
    <li class="leaders-big">${photoButton(leaders.photos.big, '(max-width: 767px) 94vw, 640px')}</li>
    <li class="leaders-tall">${photoButton(leaders.photos.tall, '(max-width: 767px) 94vw, 360px')}</li>
    ${leaders.photos.small.map((f) => `<li>${photoButton(f, '(max-width: 767px) 47vw, 360px')}</li>`).join('')}
    <li class="leaders-wide">${photoButton(leaders.photos.wide, '(max-width: 767px) 94vw, 640px')}</li>
    ${leaders.photos.last.map((f) => `<li class="leaders-last">${photoButton(f, '(max-width: 767px) 94vw, 360px')}</li>`).join('')}
  </ul>
</div></section>

<section class="serve" aria-labelledby="serve-title"><div class="wrap">
  <div class="serve-head"><h2 id="serve-title">${t(service.title)}</h2><p class="lead">${t(service.lead)}</p></div>
  <div class="serve-grid">
    <article class="serve-main">${eventImg(service.main.photo, '(max-width: 1023px) 94vw, 56vw')}
      <div><h3>${t(service.main.name)}</h3><p>${t(service.main.text)}</p></div></article>
    <ul>${service.items.map((s) => `<li>${eventImg(s.photo, '(max-width: 767px) 38vw, 220px')}<div><h3>${t(s.name)}</h3><p>${t(s.text)}</p></div></li>`).join('')}</ul>
  </div>
  <p class="serve-more"><a href="development.html">${t('Works in Nirmal', 'నిర్మల్ పనులు')}</a></p>
</div></section>

<section class="home-base" aria-labelledby="base-title">
  <div class="home-base-photo">${picture({ name: 'hero', widths: [640, 960, 1400], jpg: 960, ratio: [1400, 1400], sizes: '(max-width: 767px) 100vw, 42vw', alt: ['Sri Alleti Maheshwar Reddy greeting with folded hands', 'చేతులు జోడించి నమస్కరిస్తున్న శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}</div>
  <div class="home-base-text">
    <h2 id="base-title">${t('Namaste, Nirmal', 'నమస్తే నిర్మల్')}</h2>
    <p class="lead">${t(`His home town and his constituency: ${projects.length} reported works, eight mandals, and an office to take your call.`, `ఆయన సొంత ఊరు, నియోజకవర్గం. ఎనిమిది మండలాల్లో ${projects.length} పనులు, మీ సమస్య వినే కార్యాలయం.`)}</p>
    <ul class="services">
      <li><a href="praja-darbar.html"><b>${t('Register a grievance', 'ఫిర్యాదు నమోదు')}</b><span>${t('Roads, water, power, pensions, land', 'రోడ్లు, నీరు, విద్యుత్, పింఛన్లు, భూమి')}</span></a></li>
      <li><a href="appointments.html"><b>${t('Book an appointment', 'అపాయింట్‌మెంట్ కోరండి')}</b><span>${t('In Nirmal or Hyderabad', 'నిర్మల్‌లో లేదా హైదరాబాద్‌లో')}</span></a></li>
      <li><a href="schemes.html"><b>${t('Schemes and CMRF', 'పథకాలు, సీఎంఆర్‌ఎఫ్')}</b><span>${t('Who can apply and what to take', 'ఎవరు అర్హులు, ఏ పత్రాలు కావాలి')}</span></a></li>
      <li><a href="development.html"><b>${t('Works in Nirmal', 'నిర్మల్ పనులు')}</b><span>${t('By mandal, with sources', 'మండలాల వారీగా, ఆధారాలతో')}</span></a></li>
    </ul>
    <p class="services-call"><a class="button button-main" href="tel:${office.helpline.tel}">${icon('phone')}${office.helpline.display}</a> <span>${t('Call or WhatsApp', 'ఫోన్ లేదా వాట్సాప్')}</span></p>
  </div>
</section>
<section class="watch" id="watch" aria-labelledby="watch-title"><div class="wrap">
  <div class="heading-row"><h2 id="watch-title">${t('Watch', 'చూడండి')}</h2><a href="videos.html">${t('All videos', 'అన్ని వీడియోలు')}</a></div>
  ${tv({ id: 'tv', channels: [
    { name: ['Assembly', 'అసెంబ్లీ'], list: wide.filter((v) => v.cat === 'assembly').slice(0, 7) },
    { name: ['Yatras and protests', 'యాత్రలు, పోరాటాలు'], list: wide.filter((v) => v.cat === 'ground').slice(0, 7) },
    { name: ['Press meets', 'ప్రెస్ మీట్లు'], list: wide.filter((v) => v.cat === 'press').slice(0, 7) },
  ] })}
  ${rail({ id: 'rail-shorts', title: ['Shorts', 'షార్ట్స్'], list: homeVideos.filter((v) => v.short).slice(0, 14), more: 'videos.html', dark: true })}
</div></section>

<section class="section" aria-labelledby="causes-title"><div class="wrap">
  <div class="heading-row"><h2 id="causes-title">${t('What he fights for', 'ఆయన పోరాటం దేని కోసం')}</h2><a href="campaigns.html">${t('All campaigns', 'అన్ని పోరాటాలు')}</a></div>
  <ul class="issues">
    ${CAUSES.map((key, i) => `<li${isWide(i) ? ' class="issue-wide"' : ''}><a href="campaigns.html#topic-${key}">${eventImg(topics[key].photo, isWide(i) ? '(max-width: 767px) 94vw, 720px' : '(max-width: 767px) 80vw, 720px', { decorative: true })}<span class="issue-text"><b>${t(topics[key].name)}</b><span>${t(topics[key].line)}</span></span></a></li>`).join('')}
  </ul>
</div></section>

<section class="section" aria-labelledby="press-title"><div class="wrap">
  <div class="heading-row"><h2 id="press-title">${t('In the news', 'వార్తల్లో')}</h2><a href="media.html">${t(`All ${news.length} reports`, `మొత్తం ${news.length} వార్తలు`)}</a></div>
  <div class="press">
    <div class="press-main"><a class="press-lead" href="${lead.url}" ${ext}>
      <span class="press-src">${lead.source}</span>
      <span class="press-head">${t(lead.title)}</span>
      <time datetime="${lead.date}">${t(dateText(lead.date))}</time>
    </a>
    <p class="outlets">${t('Reported by', 'ప్రచురించినవి')} <span>${[...new Set(news.map((n) => n.source))].join('</span><span>')}</span></p></div>
    <ul>${restNews.map((n) => `<li><a href="${n.url}" ${ext}><span class="press-head">${t(n.title)}</span><span class="press-meta"><span class="press-src">${n.source}</span><time datetime="${n.date}">${t(dateText(n.date))}</time></span></a></li>`).join('')}</ul>
  </div>
</div></section>

<section class="journey-band" aria-labelledby="journey-title"><div class="wrap">
  <h2 id="journey-title">${t('The journey', 'ప్రయాణం')}</h2>
  <ol class="journey">${journey.map((j) => `<li><b>${j.year}</b><p>${t(j.text)}</p></li>`).join('')}</ol>
</div></section>

<section class="section" aria-labelledby="follow-title"><div class="wrap follow">
  <div>
    <h2 id="follow-title">${t('Follow him', 'ఫాలో అవ్వండి')}</h2>
    <ul class="follow-list">
      ${['Facebook', 'Instagram', 'YouTube', 'X'].map(account).map((s) => `<li><a href="${s.url}" ${ext}><span><b>${s.name}</b><span>${s.handle.startsWith('@') ? s.handle : `@${s.handle}`}</span></span>${s.count ? `<span class="follow-count"><b>${s.count}</b>${t(plural(s))}</span>` : icon('external')}</a></li>`).join('')}
    </ul>
  </div>
  <div class="live" data-live>
    <div class="live-head"><h3>${t('Latest posts', 'తాజా పోస్టులు')}</h3>
      <div class="live-tabs">
        <button type="button" data-src="${account('Instagram').url}embed/" data-h="560" aria-pressed="false">Instagram</button>
        <button type="button" data-src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(account('Facebook').url)}&amp;tabs=timeline&amp;width=500&amp;height=700&amp;small_header=true&amp;adapt_container_width=true" data-h="700" aria-pressed="false">Facebook</button>
      </div>
    </div>
    <div class="live-frame"><p>${t('Choose Instagram or Facebook to see his newest posts here. They load from those sites and use more data.', 'ఆయన తాజా పోస్టులు ఇక్కడ చూడటానికి ఇన్‌స్టాగ్రామ్ లేదా ఫేస్‌బుక్ ఎంచుకోండి. అవి ఆ సైట్ల నుంచి వస్తాయి, ఎక్కువ డేటా వాడతాయి.')}</p></div>
  </div>
</div></section>

${viewer()}
`;

export default {
  file: 'index.html',
  title: ['Alleti Maheshwar Reddy | BJP Floor Leader, Telangana Legislative Assembly', 'ఏలేటి మహేశ్వర్ రెడ్డి | తెలంగాణ శాసనసభలో బీజేపీ పక్ష నేత'],
  description: 'Sri Alleti Maheshwar Reddy, BJP floor leader in the Telangana Legislative Assembly and MLA for Nirmal. Speeches, campaigns across Telangana, photos, news, and the office help desk.',
  body,
  scripts: ['photos.js'],
};
