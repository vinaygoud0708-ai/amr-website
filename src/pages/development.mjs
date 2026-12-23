import projects, { statuses, types, fundings } from '../../content/projects.mjs';
import { mandals } from '../../content/lists.mjs';
import { t, attr, option, dateText } from '../helpers.mjs';
import { pageHead } from '../layout.mjs';
import { videos, rail } from '../video-ui.mjs';

const order = { completed: 0, ongoing: 1, proposed: 2 };
const sorted = [...projects].sort((a, b) => order[a.status] - order[b.status] || b.date.localeCompare(a.date));
const mandalName = (id) => (id === 'all' ? ['All mandals', 'అన్ని మండలాలు'] : mandals.find((m) => m.id === id).name);

const row = (p) => `
<li class="work" data-mandals="${p.mandals.join(' ')}" data-status="${p.status}" data-type="${p.type}">
  <div class="work-main">
    <h2>${t(p.title)}</h2>
    <p class="work-place">${t(p.place)}<span class="work-mandal">${p.mandals.map((m) => t(mandalName(m))).join(', ')}</span></p>
    <p>${t(p.note)}</p>
  </div>
  <div class="work-side">
    <span class="status status-${p.status}">${t(statuses[p.status])}</span>
    <b class="work-amount">${p.amount ? t(p.amount, p.amountTe) : `<span class="muted">${t('Amount not published', 'మొత్తం ప్రకటించలేదు')}</span>`}</b>
    ${p.funding ? `<span>${t(fundings[p.funding])}</span>` : ''}
    <span class="work-source">${t(dateText(p.date))}, <a href="${p.source.url}" target="_blank" rel="noopener">${p.source.name}</a></span>
  </div>
</li>`;

const count = (s) => projects.filter((p) => p.status === s).length;

const body = `
${pageHead(['Nirmal, his home constituency', 'నిర్మల్, ఆయన సొంత నియోజకవర్గం'], ['Works reported across Nirmal’s eight mandals, with the date and source of each report. Filter by your mandal.', 'నిర్మల్‌లోని ఎనిమిది మండలాల్లో నివేదించిన పనులు, ప్రతి వార్త తేదీ, ఆధారంతో. మీ మండలం ప్రకారం చూడండి.'])}
<div class="wrap">
  <form class="filters" id="filters">
    <div class="field"><label for="f-mandal">${t('Mandal', 'మండలం')}</label>
      <select id="f-mandal">${option('', ['All mandals', 'అన్ని మండలాలు'])}${mandals.map((m) => option(m.id, m.name)).join('')}</select></div>
    <div class="field"><label for="f-type">${t('Type of work', 'పని రకం')}</label>
      <select id="f-type">${option('', ['All types', 'అన్ని రకాలు'])}${Object.entries(types).map(([id, name]) => option(id, name)).join('')}</select></div>
    <div class="field field-status" role="group" ${attr('aria-label', ['Status', 'స్థితి'])}>
      <span class="label">${t('Status', 'స్థితి')}</span>
      <div class="segmented">
        <button type="button" data-status="" aria-pressed="true">${t('All', 'అన్నీ')} ${projects.length}</button>
        ${Object.entries(statuses).map(([id, name]) => `<button type="button" data-status="${id}" aria-pressed="false">${t(name)} ${count(id)}</button>`).join('')}
      </div>
    </div>
  </form>
  <p class="result-count" role="status"><b id="shown">${projects.length}</b> ${t('works shown', 'పనులు చూపిస్తున్నాం')}</p>
  <ul class="works" id="works">${sorted.map(row).join('')}</ul>
  <div class="empty" id="empty" hidden>
    <h2>${t('No works match this choice', 'ఈ ఎంపికకు సరిపోయే పనులు లేవు')}</h2>
    <p>${t('Try another mandal or status, or tell the office what your village needs.', 'మరో మండలం లేదా స్థితిని ఎంచుకోండి, లేదా మీ గ్రామానికి ఏం కావాలో కార్యాలయానికి తెలియజేయండి.')}</p>
    <div class="actions"><button type="button" class="button" id="clear">${t('Show all works', 'అన్ని పనులు చూపించు')}</button><a class="button" href="praja-darbar.html">${t('Register a grievance', 'ఫిర్యాదు చేయండి')}</a></div>
  </div>
  <div class="footnote">
    <p>${t('Completed means the work was inaugurated. Ongoing means the foundation stone was laid or work began. Proposed means it was sanctioned or planned. Status is as last reported and may have moved on since.', 'పూర్తయింది అంటే ప్రారంభోత్సవం జరిగింది. కొనసాగుతోంది అంటే శంకుస్థాపన జరిగింది లేదా పని మొదలైంది. ప్రతిపాదిత అంటే మంజూరైంది లేదా ప్రణాళికలో ఉంది. ఇవి చివరిసారి నివేదించిన స్థితులు, ఆ తర్వాత మారి ఉండవచ్చు.')}</p>
  </div>
  ${rail({ id: 'rail-nirmal', title: ['Nirmal on video', 'నిర్మల్ వీడియోలు'], list: videos.filter((v) => v.cat === 'nirmal' || (v.topic === null && /nirmal|నిర్మల్/i.test(v.title.join(' ')))).filter((v) => v.short).slice(0, 12), more: 'videos.html', auto: false })}
</div>
`;

export default {
  file: 'development.html',
  title: ['Nirmal: development works', 'నిర్మల్: అభివృద్ధి పనులు'],
  description: 'Roads, temples, schools, water and irrigation works in Nirmal constituency by mandal and status, with published sources.',
  body,
  scripts: ['works.js'],
};
