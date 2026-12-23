import office from '../../content/office.mjs';
import { t, option, picture } from '../helpers.mjs';
import { helpNav, pageHead, hoursText } from '../layout.mjs';
import { field, nameField, phoneField, mandalField, villageField, ticketDialog, officeData } from './parts.mjs';

const radio = (name, value, pair, checked) =>
  `<label class="choice"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${t(pair)}</span></label>`;

const body = `
${pageHead(['Book an office appointment', 'కార్యాలయ అపాయింట్‌మెంట్ కోరండి'], ['Ask to meet Sri Alleti Maheshwar Reddy in Nirmal or Hyderabad. The office calls you to fix the day and time.', 'నిర్మల్‌లో లేదా హైదరాబాద్‌లో ఎమ్మెల్యేను కలవడానికి కోరండి. రోజు, సమయం ఖరారు చేయడానికి కార్యాలయం ఫోన్ చేస్తుంది.'])}
${helpNav('appointments.html')}
<div class="wrap split">
  <form class="form" id="appointment-form" novalidate>
    <fieldset>
      <legend>${t('The meeting', 'సమావేశం')}</legend>
      <div class="field field-wide" role="radiogroup" aria-labelledby="office-label">
        <p class="label" id="office-label">${t('Where', 'ఎక్కడ')}</p>
        <div class="choices">
          ${radio('office', 'nirmal', ['Nirmal camp office, Gajulpet', 'నిర్మల్ క్యాంపు కార్యాలయం, గాజులపేట'], true)}
          ${radio('office', 'hyderabad', ['Hyderabad, Assembly or residence office', 'హైదరాబాద్, శాసనసభ లేదా నివాస కార్యాలయం'])}
        </div>
      </div>
      <div class="field field-wide" role="radiogroup" aria-labelledby="who-label">
        <p class="label" id="who-label">${t('Who is coming', 'ఎవరు వస్తున్నారు')}</p>
        <div class="choices choices-3">
          ${radio('who', 'resident', ['A resident', 'నియోజకవర్గ పౌరులు'], true)}
          ${radio('who', 'leader', ['A local leader', 'స్థానిక నాయకులు'])}
          ${radio('who', 'delegation', ['A delegation', 'ప్రతినిధి బృందం'])}
        </div>
      </div>
      ${field({ id: 'date', label: ['Preferred date', 'మీకు వీలైన తేదీ'], error: ['Choose a date from tomorrow up to 60 days ahead.', 'రేపటి నుంచి 60 రోజుల్లోపు తేదీని ఎంచుకోండి.'], control: (a) => `<input type="date" ${a}>` })}
      ${field({ id: 'time', label: ['Preferred time', 'మీకు వీలైన సమయం'], error: ['Choose a time.', 'సమయం ఎంచుకోండి.'],
        control: (a) => `<select ${a}>${option('morning', ['Morning', 'ఉదయం'])}${option('afternoon', ['Afternoon', 'మధ్యాహ్నం'])}${option('evening', ['Evening', 'సాయంత్రం'])}</select>` })}
      ${field({ id: 'people', label: ['Number of people', 'ఎంత మంది'], error: ['Enter a number from 1 to 50.', '1 నుంచి 50 మధ్య సంఖ్య రాయండి.'], control: (a) => `<input type="number" inputmode="numeric" min="1" max="50" value="1" ${a}>` })}
      ${field({ id: 'purpose', wide: true, label: ['What do you want to discuss?', 'ఏ విషయం మాట్లాడాలి?'], error: ['Say what the meeting is about.', 'సమావేశం దేని గురించో రాయండి.'], control: (a) => `<textarea rows="4" maxlength="600" ${a}></textarea>` })}
    </fieldset>
    <fieldset>
      <legend>${t('Your details', 'మీ వివరాలు')}</legend>
      ${nameField()}
      ${phoneField()}
      ${mandalField()}
      ${villageField()}
    </fieldset>
    <button class="button button-main button-large" type="submit">${t('Request appointment', 'అపాయింట్‌మెంట్ కోరండి')}</button>
  </form>

  <aside class="aside">
    ${picture({ name: 'appointments', widths: [480, 800, 1200], jpg: 800, ratio: [1200, 908], sizes: '(max-width: 1023px) 90vw, 34vw', alt: ['Sri Alleti Maheshwar Reddy seated, listening', 'కూర్చొని వింటున్న శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}
    <h2>${t(office.offices.nirmal.name)}</h2>
    <address>${t(office.offices.nirmal.address)}</address>
    <p><b>${t('Visiting hours', 'సందర్శన వేళలు')}</b><br>${hoursText()}</p>
    <h2>${t(office.offices.hyderabad.name)}</h2>
    <address>${t(office.offices.hyderabad.address)}</address>
  </aside>
</div>
${ticketDialog({ id: 'appointment-dialog', title: ['Your request is ready. Now send it to the office.', 'మీ అభ్యర్థన సిద్ధం. ఇప్పుడు కార్యాలయానికి పంపండి.'], note: ['This is a request, not a fixed appointment. Please travel only after the office calls to confirm.', 'ఇది అభ్యర్థన మాత్రమే, ఖరారైన అపాయింట్‌మెంట్ కాదు. కార్యాలయం ఫోన్ చేసి ఖరారు చేసిన తర్వాతే బయలుదేరండి.'] })}
${officeData()}
`;

export default {
  file: 'appointments.html',
  title: ['Book an appointment', 'అపాయింట్‌మెంట్'],
  description: 'Request a meeting with Sri Alleti Maheshwar Reddy, MLA for Nirmal, at the Nirmal camp office or in Hyderabad.',
  body,
  scripts: ['forms.js'],
};
