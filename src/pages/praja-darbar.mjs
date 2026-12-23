import { departments } from '../../content/lists.mjs';
import { t, option } from '../helpers.mjs';
import { helpNav, pageHead } from '../layout.mjs';
import { field, nameField, phoneField, mandalField, villageField, ticketDialog, trackForm, officeData } from './parts.mjs';

const body = `
${pageHead(['Help desk: Praja Darbar', 'సహాయ కేంద్రం: ప్రజా దర్బార్'], ['Tell the office about a problem in your village or ward. You get a ticket number to follow it up.', 'మీ గ్రామం లేదా వార్డులోని సమస్యను కార్యాలయానికి తెలియజేయండి. పురోగతి తెలుసుకోవడానికి మీకు టికెట్ నంబర్ వస్తుంది.'])}
${helpNav('praja-darbar.html')}
<div class="wrap split">
  <form class="form" id="grievance-form" novalidate>
    <fieldset>
      <legend>${t('The problem', 'సమస్య')}</legend>
      ${field({ id: 'dept', wide: true, label: ['Department', 'శాఖ'], error: ['Choose the department.', 'శాఖను ఎంచుకోండి.'],
        control: (a) => `<select ${a}>${option('', ['Choose department', 'శాఖ ఎంచుకోండి'])}${departments.map((d) => option(d.id, d.name)).join('')}</select>` })}
      ${mandalField()}
      ${villageField()}
      ${field({ id: 'details', wide: true, label: ['What is wrong, and where?', 'సమస్య ఏమిటి, ఎక్కడ ఉంది?'], hint: ['Give a landmark and say since when. Do not write Aadhaar or bank details.', 'గుర్తు పట్టేలా స్థలం, ఎప్పటి నుంచి ఉందో రాయండి. ఆధార్, బ్యాంకు వివరాలు రాయవద్దు.'], error: ['Describe the problem in a sentence or two.', 'సమస్యను ఒకటి రెండు వాక్యాల్లో వివరించండి.'],
        control: (a) => `<textarea rows="5" maxlength="1200" ${a}></textarea>` })}
      ${field({ id: 'files', wide: true, optional: true, label: ['Photos or documents', 'ఫొటోలు లేదా పత్రాలు'], hint: ['Up to 3 files, 5 MB each. JPG, PNG or PDF.', '3 ఫైళ్ల వరకు, ఒక్కొక్కటి 5 ఎంబీ లోపు. JPG, PNG లేదా PDF.'],
        control: (a) => `<input type="file" accept="image/*,.pdf" multiple ${a}><ul class="file-list" id="file-list"></ul>` })}
      <p class="error" id="files-count" hidden>${t('Choose no more than 3 files.', '3 ఫైళ్లకు మించి ఎంచుకోవద్దు.')}</p>
      <p class="error" id="files-size" hidden>${t('One of the files is larger than 5 MB. Choose a smaller one.', 'ఒక ఫైల్ 5 ఎంబీ కంటే పెద్దగా ఉంది. చిన్నది ఎంచుకోండి.')}</p>
      <p class="error" id="files-type" hidden>${t('Only photos and PDF files can be added.', 'ఫొటోలు, PDF ఫైళ్లు మాత్రమే జోడించవచ్చు.')}</p>
    </fieldset>
    <fieldset>
      <legend>${t('Your details', 'మీ వివరాలు')}</legend>
      ${nameField()}
      ${phoneField()}
    </fieldset>
    <button class="button button-main button-large" type="submit">${t('Register grievance', 'ఫిర్యాదు నమోదు చేయండి')}</button>
  </form>

  <aside class="aside">
    <h2>${t('What happens next', 'తర్వాత ఏం జరుగుతుంది')}</h2>
    <ol class="numbered">
      <li>${t('You get a ticket number.', 'మీకు టికెట్ నంబర్ వస్తుంది.')}</li>
      <li>${t('You send the ticket to the office on WhatsApp, with your photos.', 'టికెట్‌ను ఫొటోలతో కలిపి వాట్సాప్‌లో కార్యాలయానికి పంపుతారు.')}</li>
      <li>${t('The office takes it up with the department and calls you.', 'కార్యాలయం సంబంధిత శాఖతో మాట్లాడి మీకు ఫోన్ చేస్తుంది.')}</li>
    </ol>
    <div class="aside-box">
      <h2>${t('Check a ticket', 'టికెట్ స్థితి')}</h2>
      ${trackForm()}
    </div>
    <p>${t('For fire, crime or accidents call 112. For power emergencies call 1912.', 'అగ్ని ప్రమాదం, నేరం, రోడ్డు ప్రమాదాలకు 112కు ఫోన్ చేయండి. విద్యుత్ అత్యవసరాలకు 1912.')}</p>
  </aside>
</div>
${ticketDialog({ id: 'grievance-dialog', title: ['Your ticket is ready. Now send it to the office.', 'మీ టికెట్ సిద్ధం. ఇప్పుడు కార్యాలయానికి పంపండి.'], note: ['The office receives your complaint only after you send it. In WhatsApp, attach your photos in the same chat.', 'మీరు పంపిన తర్వాతే ఫిర్యాదు కార్యాలయానికి చేరుతుంది. వాట్సాప్‌లో అదే చాట్‌లో ఫొటోలు జోడించండి.'] })}
${officeData()}
`;

export default {
  file: 'praja-darbar.html',
  title: ['Praja Darbar grievances', 'ప్రజా దర్బార్ ఫిర్యాదులు'],
  description: 'Register a complaint with the Nirmal MLA’s office about roads, drinking water, electricity, pensions, healthcare, agriculture, land records or education.',
  body,
  scripts: ['forms.js'],
};
