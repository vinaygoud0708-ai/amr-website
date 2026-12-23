import office from '../../content/office.mjs';
import { t, picture, icon } from '../helpers.mjs';
import { pageHead } from '../layout.mjs';

const body = `
${pageHead(['Maheshwara Trust', 'మహేశ్వర ట్రస్ట్'], ['Founded in 2006 by Sri Alleti Maheshwar Reddy to support education in the Nirmal region.', 'నిర్మల్ ప్రాంతంలో విద్యకు తోడ్పడేందుకు శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి 2006లో స్థాపించారు.'])}
<div class="wrap trust">
  <div class="trust-photo">${picture({ name: 'trust', widths: [480, 800, 1200], jpg: 800, ratio: [1200, 1208], sizes: '(max-width: 767px) 90vw, 42vw', alt: ['Sri Alleti Maheshwar Reddy, founder of the Maheshwara Trust', 'మహేశ్వర ట్రస్ట్ వ్యవస్థాపకులు శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}</div>
  <div class="trust-text">
    <h2>${t('Free professional education', 'ఉచిత వృత్తి విద్య')}</h2>
    <p>${t('The trust pays for students from poor families to study professional courses: engineering, MBA and MCA.', 'పేద కుటుంబాల విద్యార్థులు ఇంజనీరింగ్, ఎంబీఏ, ఎంసీఏ వంటి వృత్తి విద్యా కోర్సులు చదివేందుకు ట్రస్ట్ ఖర్చు భరిస్తుంది.')}</p>
    <h2>${t('A few in every hundred', 'ప్రతి వంద మందిలో కొందరు')}</h2>
    <p>${t('For every 100 students, a fixed number receive completely free education, along with medical assistance.', 'ప్రతి 100 మంది విద్యార్థుల్లో నిర్ణీత సంఖ్యలో కొందరికి పూర్తి ఉచిత విద్యతో పాటు వైద్య సహాయం అందిస్తారు.')}</p>
    <h2>${t('Help with hospital bills', 'ఆసుపత్రి బిల్లులకు సహాయం')}</h2>
    <p>${t('For treatment costs, the MLA’s office can recommend an application to the Chief Minister’s Relief Fund.', 'చికిత్స ఖర్చుల కోసం ముఖ్యమంత్రి సహాయ నిధికి ఎమ్మెల్యే కార్యాలయం సిఫార్సు చేయగలదు.')} <a href="schemes.html#cmrf">${t('See how CMRF works', 'సీఎంఆర్‌ఎఫ్ ఎలా పనిచేస్తుందో చూడండి')}</a></p>
    <div class="aside-box">
      <h2>${t('Ask about a scholarship', 'ఉపకార వేతనం గురించి అడగండి')}</h2>
      <p>${t('Call with the student’s name, course, college and family income. The office will tell you what is open this year.', 'విద్యార్థి పేరు, కోర్సు, కళాశాల, కుటుంబ ఆదాయం వివరాలతో ఫోన్ చేయండి. ఈ ఏడాది ఏవి అందుబాటులో ఉన్నాయో కార్యాలయం చెబుతుంది.')}</p>
      <a class="button button-main" href="tel:${office.helpline.tel}">${icon('phone')}${office.helpline.display}</a>
    </div>
  </div>
</div>
`;

export default {
  file: 'trust.html',
  title: ['Maheshwara Trust', 'మహేశ్వర ట్రస్ట్'],
  description: 'The Maheshwara Trust, founded in 2006, supports free professional education for students from poor families in the Nirmal region.',
  body,
};
