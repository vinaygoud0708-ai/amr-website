import office from '../../content/office.mjs';
import projects, { statuses } from '../../content/projects.mjs';
import { news } from '../../content/news.mjs';
import { mandals, departments } from '../../content/lists.mjs';
import { t, attr, icon, picture, dateText } from '../helpers.mjs';
import { mapFrame, hoursText } from '../layout.mjs';
import { trackForm } from './parts.mjs';

const byDate = [...projects].sort((a, b) => b.date.localeCompare(a.date));
const inMandal = (id) => byDate.filter((p) => p.mandals.includes(id));
const wide = byDate.filter((p) => p.mandals.includes('all'));

const workItem = (p) => `
<li class="work-line">
  <span class="status status-${p.status}">${t(statuses[p.status])}</span>
  <span class="work-line-title">${t(p.title)}</span>
  <span class="work-line-meta">${t(p.place)}${p.amount ? `<b>${t(p.amount, p.amountTe)}</b>` : ''}</span>
</li>`;

const panel = (m, i) => {
  const own = inMandal(m.id);
  return `
<div class="mandal-panel" id="works-${m.id}" role="tabpanel" aria-labelledby="tab-${m.id}"${i ? ' hidden' : ''}>
  <h3>${t(m.name)}</h3>
  ${own.length ? `<ul>${own.slice(0, 4).map(workItem).join('')}</ul>` : `<p class="mandal-empty">${t(`No reported works listed for ${m.name[0]} yet. Tell the office what your village needs.`, `${m.name[1]} మండలంలో నమోదైన పనులు ఇంకా లేవు. మీ గ్రామానికి ఏం కావాలో కార్యాలయానికి తెలియజేయండి.`)}</p>
  <p><a class="link-light" href="praja-darbar.html?mandal=${m.id}">${t('Register a grievance', 'ఫిర్యాదు చేయండి')}</a></p>`}
</div>`;
};

const body = `
<section class="hero">
  <div class="hero-text">
    <h1>${t('Namaste. How can the MLA’s office help you?', 'నమస్కారం. ఎమ్మెల్యే కార్యాలయం మీకు ఎలా సహాయపడగలదు?')}</h1>
    <p class="lead">${t('Welcome to the office of Sri Alleti Maheshwar Reddy, MLA for Nirmal. People from all eight mandals can report a problem, ask for a meeting or get help with a government scheme here.', 'నిర్మల్ ఎమ్మెల్యే శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి కార్యాలయానికి స్వాగతం. ఎనిమిది మండలాల ప్రజలు ఇక్కడ సమస్యలు తెలపవచ్చు, సమావేశం కోరవచ్చు, ప్రభుత్వ పథకాలపై సహాయం పొందవచ్చు.')}</p>
    <div class="actions">
      <a class="button button-main" href="praja-darbar.html">${t('Register a grievance', 'ఫిర్యాదు నమోదు చేయండి')}</a>
      <a class="button" href="appointments.html">${t('Book office appointment', 'అపాయింట్‌మెంట్ కోరండి')}</a>
    </div>
    <dl class="hero-office">
      <div><dt>${t('Camp office', 'క్యాంపు కార్యాలయం')}</dt><dd>${t('Gajulpet, Nirmal', 'గాజులపేట, నిర్మల్')}</dd></div>
      <div><dt>${t('Visiting hours', 'సందర్శన వేళలు')}</dt><dd>${hoursText()}</dd></div>
    </dl>
  </div>
  <div class="weave-v" aria-hidden="true"></div>
  <div class="hero-photo">${picture({ name: 'hero', widths: [640, 960, 1400], jpg: 960, ratio: [1400, 1400], sizes: '(max-width: 767px) 100vw, 48vw', eager: true, alt: ['Sri Alleti Maheshwar Reddy greeting with folded hands', 'చేతులు జోడించి నమస్కరిస్తున్న శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'], phone: { name: 'hero-phone', widths: [480, 750, 1080], ratio: [1080, 844] } })}</div>
</section>

<section class="track-strip" aria-labelledby="track-title"><div class="wrap track-strip-in">
  <h2 id="track-title">${t('Already have a ticket number?', 'మీ దగ్గర టికెట్ నంబర్ ఉందా?')}</h2>
  ${trackForm()}
</div></section>

<section class="section"><div class="wrap">
  <h2>${t('What is the problem about?', 'సమస్య దేనికి సంబంధించినది?')}</h2>
  <p class="section-intro">${t('Choose a department to start your complaint.', 'ఫిర్యాదు ప్రారంభించడానికి శాఖను ఎంచుకోండి.')}</p>
  <ul class="dept-list">
    ${departments.map((d) => `<li><a href="praja-darbar.html?dept=${d.id}">${icon(d.icon)}<span><b>${t(d.name)}</b><span>${t(d.examples)}</span></span></a></li>`).join('')}
  </ul>
</div></section>

<section class="section section-navy"><div class="wrap">
  <h2>${t('Works in your mandal', 'మీ మండలంలో పనులు')}</h2>
  <div class="mandals">
    <div class="mandal-tabs" role="tablist" ${attr('aria-label', ['Mandals', 'మండలాలు'])}>
      ${mandals.map((m, i) => `<button type="button" role="tab" id="tab-${m.id}" aria-controls="works-${m.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${t(m.name)}<span class="count">${inMandal(m.id).length}</span></button>`).join('')}
    </div>
    <div class="mandal-panels">
      ${mandals.map(panel).join('')}
      <div class="mandal-wide">
        <h3>${t('Across the constituency', 'నియోజకవర్గం అంతటా')}</h3>
        <ul>${wide.map(workItem).join('')}</ul>
      </div>
    </div>
  </div>
  <p><a class="link-light" href="development.html">${t('See all works and their sources', 'అన్ని పనులు, వాటి ఆధారాలు చూడండి')}</a></p>
</div></section>

<section class="section"><div class="wrap about">
  <div class="about-photo">${picture({ name: 'about', widths: [480, 800, 1200], jpg: 800, ratio: [1200, 1534], sizes: '(max-width: 767px) 90vw, 38vw', alt: ['Sri Alleti Maheshwar Reddy wearing an orange kanduva', 'కాషాయ కండువాతో శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}</div>
  <div>
    <h2>${t('About the MLA', 'ఎమ్మెల్యే గురించి')}</h2>
    <p class="lead">${t('Sri Alleti Maheshwar Reddy represents Nirmal in the Telangana Legislative Assembly and leads the BJP’s members there.', 'శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి తెలంగాణ శాసనసభలో నిర్మల్‌కు ప్రాతినిధ్యం వహిస్తున్నారు. సభలో బీజేపీ శాసనసభాపక్షానికి నాయకత్వం వహిస్తున్నారు.')}</p>
    <p>${t('He was born in Nirmal. His grandfather, A. Rajeshwar Reddy, was a freedom fighter and the town’s first municipal chairman. He studied at St. Paul’s High School, took a BA from Osmania University and a postgraduate diploma in business management.', 'ఆయన నిర్మల్‌లో జన్మించారు. తాత ఎ. రాజేశ్వర్ రెడ్డి స్వాతంత్ర్య సమరయోధులు, నిర్మల్ తొలి మున్సిపల్ చైర్మన్. సెయింట్ పాల్స్ హైస్కూల్‌లో చదివి, ఉస్మానియా విశ్వవిద్యాలయం నుంచి బీఏ, బిజినెస్ మేనేజ్‌మెంట్‌లో పీజీ డిప్లొమా పొందారు.')}</p>
    <ol class="years">
      <li><b>2006</b><span>${t('Founds the Maheshwara Trust for students in the Nirmal region.', 'నిర్మల్ ప్రాంత విద్యార్థుల కోసం మహేశ్వర ట్రస్ట్ స్థాపన.')}</span></li>
      <li><b>2009</b><span>${t('First elected as MLA for Nirmal.', 'తొలిసారి నిర్మల్ ఎమ్మెల్యేగా ఎన్నిక.')}</span></li>
      <li><b>2023</b><span>${t('Joins the BJP and is elected from Nirmal with 1,06,400 votes, 54% of those polled.', 'బీజేపీలో చేరిక. 1,06,400 ఓట్లతో (పోలైన ఓట్లలో 54%) నిర్మల్ నుంచి ఎన్నిక.')}</span></li>
      <li><b>2024</b><span>${t('Appointed BJP floor leader in the Telangana Legislative Assembly.', 'తెలంగాణ శాసనసభలో బీజేపీ పక్ష నేతగా నియామకం.')}</span></li>
    </ol>
  </div>
</div></section>

<section class="section section-soft"><div class="wrap">
  <div class="heading-row"><h2>${t('Latest updates', 'తాజా సమాచారం')}</h2><a href="media.html">${t('All updates and photos', 'అన్ని వార్తలు, ఫొటోలు')}</a></div>
  <ul class="news">
    ${news.slice(0, 4).map((n) => `<li><time datetime="${n.date}">${t(dateText(n.date))}</time><a href="${n.url}" target="_blank" rel="noopener">${t(n.title)}</a><span>${n.source}</span></li>`).join('')}
  </ul>
</div></section>

<section class="section"><div class="wrap visit">
  <div>
    <h2>${t('Visit the camp office', 'క్యాంపు కార్యాలయానికి రండి')}</h2>
    <address>${t(office.offices.nirmal.address)}</address>
    <p><b>${t('Visiting hours', 'సందర్శన వేళలు')}</b><br>${hoursText()}</p>
    <p><b>${t('Helpline', 'హెల్ప్‌లైన్')}</b><br><a href="tel:${office.helpline.tel}">${office.helpline.display}</a></p>
    <p><a class="button" href="contact.html">${t('See the office directory', 'కార్యాలయ వివరాలు చూడండి')}</a></p>
  </div>
  ${mapFrame()}
</div></section>
`;

export default {
  file: 'index.html',
  title: ['Alleti Maheshwar Reddy | MLA Nirmal, BJLP Floor Leader', 'ఏలేటి మహేశ్వర్ రెడ్డి | నిర్మల్ ఎమ్మెల్యే, బీజేఎల్పీ నేత'],
  description: 'Office of Sri Alleti Maheshwar Reddy, MLA for Nirmal and BJP floor leader in the Telangana Legislative Assembly. Register a grievance, book an appointment and get help with government schemes.',
  body,
};
