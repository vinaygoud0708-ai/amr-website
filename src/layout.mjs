import office from '../content/office.mjs';
import { news } from '../content/news.mjs';
import { t, attr, esc, icon, dateText } from './helpers.mjs';
import { playerDialog } from './video-ui.mjs';

export const NAME = ['Alleti Maheshwar Reddy', 'ఏలేటి మహేశ్వర్ రెడ్డి'];

export const nav = [
  { file: 'assembly.html', name: ['Assembly', 'అసెంబ్లీ'] },
  { file: 'campaigns.html', name: ['Across Telangana', 'రాష్ట్రవ్యాప్తంగా'] },
  { file: 'videos.html', name: ['Videos', 'వీడియోలు'] },
  { file: 'photos.html', name: ['Photos', 'ఫొటోలు'] },
  { file: 'media.html', name: ['News', 'వార్తలు'] },
  { file: 'development.html', name: ['Nirmal', 'నిర్మల్'] },
  { file: 'praja-darbar.html', name: ['Help desk', 'సహాయ కేంద్రం'], also: ['appointments.html', 'schemes.html', 'contact.html'] },
];

const HELP = [
  { file: 'praja-darbar.html', name: ['Register a grievance', 'ఫిర్యాదు నమోదు'] },
  { file: 'appointments.html', name: ['Book an appointment', 'అపాయింట్‌మెంట్'] },
  { file: 'schemes.html', name: ['Schemes and CMRF', 'పథకాలు, సీఎంఆర్‌ఎఫ్'] },
  { file: 'contact.html', name: ['Contact and offices', 'కార్యాలయాలు, ఫోన్'] },
];
const FORM_PAGES = ['praja-darbar.html', 'appointments.html'];

const ext = 'target="_blank" rel="noopener"';
const isCurrent = (n, file) => n.file === file || (n.also || []).includes(file);

/** Thin strip at the very top: latest statements scrolling, and the helpline. The second list is the seamless loop's copy. */
const strip = () => {
  const items = news.filter((n) => n.topic !== 'nirmal').slice(0, 8);
  const list = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${items.map((n) => `<li><a href="${n.url}" ${ext}${hidden ? ' tabindex="-1"' : ''}>${t(n.title)}<span class="ticker-src">${esc(n.source)}</span></a></li>`).join('')}</ul>`;
  return `
<div class="strip">
  <div class="ticker" role="region" ${attr('aria-label', ['Latest statements', 'తాజా ప్రకటనలు'])}>
    <p class="ticker-label">${t('Latest', 'తాజా')}</p>
    <div class="ticker-window"><div class="ticker-track">${list(false)}${list(true)}</div></div>
  </div>
  <a class="strip-phone" href="tel:${office.helpline.tel}" ${attr('aria-label', [`Helpline ${office.helpline.display}`, `హెల్ప్‌లైన్ ${office.helpline.display}`])}>${icon('phone')}${office.helpline.display}</a>
</div>`;
};

const header = (current) => `
<a class="skip" href="#main">${t('Skip to main content', 'ప్రధాన విషయానికి వెళ్లండి')}</a>
${strip()}
<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="index.html"${current === 'index.html' ? ' aria-current="page"' : ''}>
      <img class="brand-mark" src="img/bjp-logo.svg" width="141" height="151" alt="">
      <span><span class="brand-name">${t(NAME)}</span><span class="brand-role">${t('BJP Floor Leader, Telangana', 'బీజేపీ శాసనసభాపక్ష నేత')}</span></span>
    </a>
    <nav class="nav" id="nav" ${attr('aria-label', ['Main', 'ప్రధాన'])}>
      <ul>${nav.map((n) => `<li><a href="${n.file}"${isCurrent(n, current) ? ' aria-current="page"' : ''}>${t(n.name)}</a></li>`).join('')}</ul>
    </nav>
    <div class="lang" role="group" ${attr('aria-label', ['Language', 'భాష'])}>
      <button type="button" data-lang="te" lang="te" aria-pressed="true">తెలుగు</button>
      <button type="button" data-lang="en" lang="en" aria-pressed="false">English</button>
    </div>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav" ${attr('aria-label', ['Menu', 'మెనూ'])}>
      <span class="when-closed">${icon('menu')}</span><span class="when-open">${icon('close')}</span>
    </button>
  </div>
</header>`;

const followLinks = () => office.social.map((s) => `<li><a href="${s.url}" ${ext}><b>${s.name}</b>${s.count ? ` <span>${esc(s.count)}</span>` : ''}</a></li>`).join('');

const footer = (current) => `
<footer class="footer">
  <div class="weave-h" aria-hidden="true"></div>
  <div class="wrap footer-in">
    <div>
      <h2>${t(office.offices.nirmal.name)}</h2>
      <address>${t(office.offices.nirmal.address)}</address>
      <p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(office.offices.nirmal.mapQuery)}" ${ext}>${t('Open in Google Maps', 'గూగుల్ మ్యాప్స్‌లో చూడండి')}</a></p>
      <p class="footer-phone"><a href="tel:${office.helpline.tel}">${office.helpline.display}</a></p>
      ${office.landline ? `<p><a href="tel:${office.landline.tel}">${esc(office.landline.display)}</a></p>` : ''}
      ${office.email ? `<p><a href="mailto:${esc(office.email)}">${esc(office.email)}</a></p>` : ''}
    </div>
    <div>
      <h2>${t('On this website', 'ఈ వెబ్‌సైట్‌లో')}</h2>
      <ul>${nav.filter((n) => n.file !== 'praja-darbar.html').map((n) => `<li><a href="${n.file}">${t(n.name)}</a></li>`).join('')}<li><a href="trust.html">${t('Maheshwara Trust', 'మహేశ్వర ట్రస్ట్')}</a></li></ul>
    </div>
    <div>
      <h2>${t('Help desk', 'సహాయ కేంద్రం')}</h2>
      <ul>${HELP.map((h) => `<li><a href="${h.file}">${t(h.name)}</a></li>`).join('')}
        <li><a href="https://cmrf.telangana.gov.in/" ${ext}>${t('CM Relief Fund website', 'సీఎం సహాయ నిధి వెబ్‌సైట్')}</a></li>
        <li><a href="https://bhubharati.telangana.gov.in/" ${ext}>${t('Bhu Bharati land records', 'భూభారతి భూ రికార్డులు')}</a></li>
      </ul>
    </div>
    <div>
      <h2>${t('Follow', 'ఫాలో అవ్వండి')}</h2>
      <ul class="footer-follow">${followLinks()}</ul>
    </div>
  </div>
  <div class="wrap footer-end">
    <p>${t('In an emergency call 112. For an ambulance call 108.', 'అత్యవసర పరిస్థితిలో 112కు, అంబులెన్స్ కోసం 108కు ఫోన్ చేయండి.')}</p>
    <p class="footer-office"><img src="img/bjp-badge.svg" width="200" height="200" loading="lazy" ${attr('alt', ['BJP lotus logo', 'బీజేపీ కమలం గుర్తు'])}>${t('© 2026 Office of Sri Alleti Maheshwar Reddy', '© 2026 శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి కార్యాలయం')}</p>
  </div>
</footer>
${FORM_PAGES.includes(current) ? '' : `
<nav class="phonebar" ${attr('aria-label', ['Quick links', 'త్వరిత లింకులు'])}>
  <a href="tel:${office.helpline.tel}">${icon('phone')}${t('Call', 'ఫోన్')}</a>
  <a href="videos.html">${icon('play')}${t('Videos', 'వీడియోలు')}</a>
  <a class="phonebar-main" href="praja-darbar.html">${t('Help desk', 'సహాయ కేంద్రం')}</a>
</nav>`}`;

/** Title block used by every page except home. */
export const pageHead = (title, intro, { dark = false } = {}) => `
<div class="pagehead${dark ? ' pagehead-dark' : ''}"><div class="pagehead-flag" aria-hidden="true"><i></i><canvas data-flag="head"></canvas></div><div class="wrap">
  <h1>${t(title)}</h1>
  <p class="lead">${t(intro)}</p>
</div></div>`;

/** Tabs across the three help desk pages. */
export const helpNav = (current) => `
<nav class="helpnav" ${attr('aria-label', ['Help desk', 'సహాయ కేంద్రం'])}><div class="wrap"><ul>
  ${HELP.map((h) => `<li><a href="${h.file}"${h.file === current ? ' aria-current="page"' : ''}>${t(h.name)}</a></li>`).join('')}
</ul></div></nav>`;

export const mapFrame = () => `
<div class="map">
  <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" ${attr('title', ['Map of Gajulpet, Nirmal', 'గాజులపేట, నిర్మల్ మ్యాప్'])}
    src="https://www.google.com/maps?q=${encodeURIComponent(office.offices.nirmal.mapQuery)}&amp;z=15&amp;output=embed"></iframe>
</div>`;

export const hoursText = () =>
  office.visitingHours
    ? t(office.visitingHours)
    : t('To be confirmed. Please call before you travel.', 'త్వరలో తెలియజేస్తాం. బయలుదేరే ముందు ఫోన్ చేయండి.');

/** A dated link to a news report. */
export const newsItem = (n) => `<li><time datetime="${n.date}">${t(dateText(n.date))}</time><a href="${n.url}" ${ext}>${t(n.title)}</a><span>${esc(n.source)}</span></li>`;

/** The sound button in the corner of every page (sound.js). */
const dock = () => `
<div class="dock" data-dock data-state="ask" hidden>
  <button type="button" class="dock-button" aria-pressed="false" ${attr('aria-label', ['Sound', 'శబ్దం'])}><span class="dock-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="dock-text"><span data-when="ask">${t('Turn sound on', 'శబ్దం ఆన్ చేయండి')}</span><span data-when="on">${t('Sound on', 'శబ్దం ఆన్')}</span><span data-when="off">${t('Sound off', 'శబ్దం ఆఫ్')}</span></span></button>
  <input type="range" min="0" max="100" step="5" value="80" ${attr('aria-label', ['Volume', 'శబ్ద స్థాయి'])}>
</div>`;

export const page = ({ file, title, description, body, music, styles = [], scripts = [] }) => {
  const fullTitle = file === 'index.html' ? title : [`${title[0]} | ${NAME[0]}, BJP Floor Leader`, `${title[1]} | ${NAME[1]}, బీజేపీ పక్ష నేత`];
  const base = office.siteUrl ? office.siteUrl.replace(/\/$/, '') + '/' : '';
  return `<!DOCTYPE html>
<html lang="te">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-en-text="${esc(fullTitle[0])}" data-te-text="${esc(fullTitle[1])}">${esc(fullTitle[1])}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0A1C35">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(`${fullTitle[1]} | ${fullTitle[0]}`)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
${base ? `<link rel="canonical" href="${base}${file === 'index.html' ? '' : file}">` : ''}
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<script>try{var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('amr-lang');if(l==='en')document.documentElement.lang='en'}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wdth,wght@75..125,400..800&amp;display=swap">
<link rel="stylesheet" href="css/site.css">${styles.map((s) => `\n<link rel="stylesheet" href="css/${s}">`).join('')}
</head>
<body${file === 'index.html' ? ' class="home"' : ''}${music ? ` data-music="${music}"` : ''}>
${header(file)}
<main id="main">
${body}
</main>
${footer(file)}
${playerDialog()}
${dock()}
<script src="js/core.js"></script>
<script src="js/flag.js"></script>
<script src="js/site.js"></script>
<script src="js/sound.js"></script>
${scripts.map((s) => `<script src="js/${s}"></script>`).join('\n')}
</body>
</html>
`;
};
