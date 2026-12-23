import office from '../content/office.mjs';
import { t, attr, esc, icon } from './helpers.mjs';

export const nav = [
  { file: 'praja-darbar.html', name: ['Praja Darbar', 'ప్రజా దర్బార్'] },
  { file: 'appointments.html', name: ['Appointments', 'అపాయింట్‌మెంట్లు'] },
  { file: 'development.html', name: ['Development', 'అభివృద్ధి'] },
  { file: 'schemes.html', name: ['Schemes', 'పథకాలు'] },
  { file: 'trust.html', name: ['Trust', 'ట్రస్ట్'] },
  { file: 'media.html', name: ['Media', 'మీడియా'] },
  { file: 'contact.html', name: ['Contact', 'సంప్రదించండి'] },
];

export const NAME = ['Alleti Maheshwar Reddy', 'ఏలేటి మహేశ్వర్ రెడ్డి'];

const ext = 'target="_blank" rel="noopener"';

const header = (current) => `
<a class="skip" href="#main">${t('Skip to main content', 'ప్రధాన విషయానికి వెళ్లండి')}</a>
<div class="topbar">
  <div class="wrap topbar-in">
    <p class="topbar-title">${t('Office of Sri Alleti Maheshwar Reddy | MLA – Nirmal | BJLP Floor Leader, Telangana', 'శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి కార్యాలయం | ఎమ్మెల్యే – నిర్మల్ | బీజేఎల్పీ నేత, తెలంగాణ')}</p>
    <a class="topbar-phone" href="tel:${office.helpline.tel}">${icon('phone')}<span class="topbar-phone-label">${t('Helpline', 'హెల్ప్‌లైన్')}</span> ${office.helpline.display}</a>
    <div class="lang" role="group" ${attr('aria-label', ['Language', 'భాష'])}>
      <button type="button" data-lang="en" lang="en" aria-pressed="true">English</button>
      <button type="button" data-lang="te" lang="te" aria-pressed="false">తెలుగు</button>
    </div>
  </div>
</div>
<header class="header">
  <div class="wrap header-in">
    <a class="brand" href="index.html"${current === 'index.html' ? ' aria-current="page"' : ''}>
      <span class="brand-mark" aria-hidden="true"></span>
      <span><span class="brand-name">${t(NAME)}</span><span class="brand-role">${t('MLA, Nirmal', 'ఎమ్మెల్యే, నిర్మల్')}</span></span>
    </a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav">
      <span class="when-closed">${icon('menu')}${t('Menu', 'మెనూ')}</span><span class="when-open">${icon('close')}${t('Close', 'మూసివేయి')}</span>
    </button>
    <nav class="nav" id="nav" ${attr('aria-label', ['Main', 'ప్రధాన'])}>
      <ul>${nav.map((n) => `<li><a href="${n.file}"${n.file === current ? ' aria-current="page"' : ''}>${t(n.name)}</a></li>`).join('')}</ul>
    </nav>
  </div>
</header>`;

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
      <ul>${nav.map((n) => `<li><a href="${n.file}">${t(n.name)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>${t('Government websites', 'ప్రభుత్వ వెబ్‌సైట్లు')}</h2>
      <ul>
        <li><a href="https://nirmal.telangana.gov.in/" ${ext}>${t('Nirmal district', 'నిర్మల్ జిల్లా')}</a></li>
        <li><a href="https://www.telangana.gov.in/" ${ext}>${t('Telangana state portal', 'తెలంగాణ రాష్ట్ర పోర్టల్')}</a></li>
        <li><a href="https://bhubharati.telangana.gov.in/" ${ext}>${t('Bhu Bharati land records', 'భూభారతి భూ రికార్డులు')}</a></li>
        <li><a href="https://cmrf.telangana.gov.in/" ${ext}>${t('CM Relief Fund', 'ముఖ్యమంత్రి సహాయ నిధి')}</a></li>
      </ul>
    </div>
    <div>
      <h2>${t('Follow', 'సోషల్ మీడియా')}</h2>
      <ul>${office.social.map((s) => `<li><a href="${s.url}" ${ext}>${s.name}</a></li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap footer-end">
    <p>${t('In an emergency call 112. For an ambulance call 108.', 'అత్యవసర పరిస్థితిలో 112కు, అంబులెన్స్ కోసం 108కు ఫోన్ చేయండి.')}</p>
    <p>${t('© 2026 Office of Sri Alleti Maheshwar Reddy', '© 2026 శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి కార్యాలయం')}</p>
  </div>
</footer>
${['praja-darbar.html', 'appointments.html'].includes(current) ? '' : `
<div class="phonebar">
  <a href="tel:${office.helpline.tel}">${icon('phone')}${t('Call helpline', 'ఫోన్ చేయండి')}</a>
  <a class="phonebar-main" href="praja-darbar.html">${t('Register a grievance', 'ఫిర్యాదు చేయండి')}</a>
</div>`}`;

/** Title block used by every page except home. */
export const pageHead = (title, intro) => `
<div class="pagehead"><div class="wrap">
  <h1>${t(title)}</h1>
  <p class="lead">${t(intro)}</p>
</div></div>`;

export const mapFrame = () => `
<div class="map">
  <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" ${attr('title', ['Map of Gajulpet, Nirmal', 'గాజులపేట, నిర్మల్ మ్యాప్'])}
    src="https://www.google.com/maps?q=${encodeURIComponent(office.offices.nirmal.mapQuery)}&amp;z=15&amp;output=embed"></iframe>
</div>`;

export const hoursText = () =>
  office.visitingHours
    ? t(office.visitingHours)
    : t('To be confirmed. Please call before you travel.', 'త్వరలో తెలియజేస్తాం. బయలుదేరే ముందు ఫోన్ చేయండి.');

export const page = ({ file, title, description, body, scripts = [] }) => {
  const fullTitle = file === 'index.html' ? title : [`${title[0]} | ${NAME[0]}, MLA Nirmal`, `${title[1]} | ${NAME[1]}, నిర్మల్ ఎమ్మెల్యే`];
  const base = office.siteUrl ? office.siteUrl.replace(/\/$/, '') + '/' : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-en-text="${esc(fullTitle[0])}" data-te-text="${esc(fullTitle[1])}">${esc(fullTitle[0])}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0F2747">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle[0])}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
${base ? `<link rel="canonical" href="${base}${file === 'index.html' ? '' : file}">` : ''}
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<script>try{var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('amr-lang');if(l==='te')document.documentElement.lang='te'}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wght@400..700&amp;display=swap">
<link rel="stylesheet" href="css/site.css">
</head>
<body>
${header(file)}
<main id="main">
${body}
</main>
${footer(file)}
<script src="js/core.js"></script>
<script src="js/site.js"></script>
${scripts.map((s) => `<script src="js/${s}"></script>`).join('\n')}
</body>
</html>
`;
};
