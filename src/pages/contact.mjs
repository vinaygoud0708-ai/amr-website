import office from '../../content/office.mjs';
import { t, esc, icon } from '../helpers.mjs';
import { helpNav, pageHead, mapFrame, hoursText } from '../layout.mjs';

const anyDirect = office.desks.some((d) => d.phone);
const n = office.offices;

const body = `
${pageHead(['Contact and office directory', 'సంప్రదింపు, కార్యాలయ వివరాలు'], ['One helpline reaches every desk in the office.', 'ఒకే హెల్ప్‌లైన్ ద్వారా కార్యాలయంలోని ప్రతి విభాగాన్ని సంప్రదించవచ్చు.'])}
${helpNav('contact.html')}
<div class="wrap">
  <p class="big-phone"><a href="tel:${office.helpline.tel}">${icon('phone')}${office.helpline.display}</a></p>
  <div class="visit block">
    <div>
      <h2>${t(n.nirmal.name)}</h2>
      <address>${t(n.nirmal.address)}</address>
      <p><b>${t('Visiting hours', 'సందర్శన వేళలు')}</b><br>${hoursText()}</p>
      ${office.landline ? `<p><b>${t('Landline', 'ల్యాండ్‌లైన్')}</b><br><a href="tel:${office.landline.tel}">${esc(office.landline.display)}</a></p>` : ''}
      ${office.email ? `<p><b>${t('Email', 'ఈమెయిల్')}</b><br><a href="mailto:${esc(office.email)}">${esc(office.email)}</a></p>` : ''}
      <p><a class="button" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(n.nirmal.mapQuery)}" target="_blank" rel="noopener">${icon('pin')}${t('Get directions', 'దారి చూపించు')}</a></p>
      <h2>${t(n.hyderabad.name)}</h2>
      <address>${t(n.hyderabad.address)}</address>
    </div>
    <div>${mapFrame()}<p class="hint">${t('The map shows Gajulpet. Call the helpline for the exact building.', 'మ్యాప్ గాజులపేటను చూపిస్తుంది. ఖచ్చితమైన భవనం కోసం హెల్ప్‌లైన్‌కు ఫోన్ చేయండి.')}</p></div>
  </div>

  <section class="block">
    <h2>${t('Office desks', 'కార్యాలయ విభాగాలు')}</h2>
    <p class="section-intro">${anyDirect ? t('Call the desk directly, or use the helpline.', 'నేరుగా విభాగానికి, లేదా హెల్ప్‌లైన్‌కు ఫోన్ చేయండి.') : t('Call the helpline and ask for the desk you need.', 'హెల్ప్‌లైన్‌కు ఫోన్ చేసి మీకు కావలసిన విభాగం పేరు చెప్పండి.')}</p>
    <table class="desks">
      <thead><tr><th scope="col">${t('Desk', 'విభాగం')}</th><th scope="col">${t('Handles', 'చూసే పనులు')}</th><th scope="col">${t('Phone', 'ఫోన్')}</th></tr></thead>
      <tbody>${office.desks.map((d) => {
        const phone = d.phone ?? office.helpline;
        return `<tr><th scope="row">${t(d.desk)}${d.person ? `<span>${t(d.person)}</span>` : ''}</th><td>${t(d.handles)}</td><td><a href="tel:${phone.tel}">${esc(phone.display)}</a></td></tr>`;
      }).join('')}</tbody>
    </table>
  </section>
</div>
`;

export default {
  file: 'contact.html',
  title: ['Contact and office directory', 'సంప్రదింపు, కార్యాలయ వివరాలు'],
  description: 'Helpline, address, map and office desks for the MLA Camp Office at Gajulpet, Nirmal, and the Hyderabad office.',
  body,
};
