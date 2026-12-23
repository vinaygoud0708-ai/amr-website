import schemes, { cmrf } from '../../content/schemes.mjs';
import office from '../../content/office.mjs';
import { t, attr, icon } from '../helpers.mjs';
import { helpNav, pageHead } from '../layout.mjs';

const link = (l) => `<a class="button" href="${l.url}" target="_blank" rel="noopener">${t(l.label)}${icon('external')}</a>`;

const section = (s) => `
<section class="scheme" id="${s.id}" aria-labelledby="${s.id}-title">
  <h2 id="${s.id}-title">${t(s.name)}</h2>
  <p class="lead">${t(s.summary)}</p>
  <h3>${t('What you get', 'ఏం లభిస్తుంది')}</h3>
  <ul class="plain">${s.gives.map((g) => `<li>${t(g)}</li>`).join('')}</ul>
  <fieldset class="check" data-check>
    <legend>${t('Check if you can apply', 'మీరు అర్హులేమో చూసుకోండి')}</legend>
    ${s.checks.map((c, i) => `<label class="tick"><input type="checkbox" name="${s.id}-${i}"><span>${t(c)}</span></label>`).join('')}
    <p class="check-result" role="status"><span data-todo>${t('Tick each line that is true for you.', 'మీకు వర్తించే ప్రతి వాక్యానికి టిక్ పెట్టండి.')}</span><span data-ok hidden>${t('You appear to meet the basic conditions. Take the papers below and apply.', 'మీరు ప్రాథమిక అర్హతలు కలిగి ఉన్నట్లు కనిపిస్తోంది. కింది పత్రాలతో దరఖాస్తు చేయండి.')}</span></p>
  </fieldset>
  ${s.not ? `<p class="scheme-not">${t(s.not)}</p>` : ''}
  <h3>${t('Take these papers', 'తీసుకెళ్లాల్సిన పత్రాలు')}</h3>
  <p>${t(s.bring)}</p>
  <h3>${t('How to apply', 'ఎలా దరఖాస్తు చేయాలి')}</h3>
  <p>${t(s.apply)}</p>
  <div class="actions">${s.links.map(link).join('')}</div>
  ${s.helpline ? `<p>${t('Scheme helpline', 'పథకం హెల్ప్‌లైన్')}: <a href="tel:${s.helpline.replace(/-/g, '')}">${s.helpline}</a></p>` : ''}
</section>`;

const body = `
${pageHead(['Government schemes and CMRF help', 'ప్రభుత్వ పథకాలు, సీఎంఆర్‌ఎఫ్ సహాయం'], ['What each scheme gives, who can apply and which papers to take. Applying is free.', 'ప్రతి పథకంలో ఏం లభిస్తుంది, ఎవరు అర్హులు, ఏ పత్రాలు కావాలి. దరఖాస్తుకు ఎలాంటి రుసుము లేదు.'])}
${helpNav('schemes.html')}
<div class="wrap guide">
  <nav class="guide-nav" ${attr('aria-label', ['Schemes', 'పథకాలు'])}>
    <ul>
      ${schemes.map((s) => `<li><a href="#${s.id}">${t(s.name)}</a></li>`).join('')}
      <li><a href="#${cmrf.id}">${t(cmrf.name)}</a></li>
    </ul>
  </nav>
  <div>
    ${schemes.map(section).join('')}
    <section class="scheme" id="${cmrf.id}" aria-labelledby="${cmrf.id}-title">
      <h2 id="${cmrf.id}-title">${t(cmrf.name)}</h2>
      <p class="lead">${t(cmrf.summary)}</p>
      <h3>${t('How it works', 'ఎలా పనిచేస్తుంది')}</h3>
      <ol class="numbered">${cmrf.steps.map((s) => `<li>${t(s)}</li>`).join('')}</ol>
      <h3>${t('Take these papers', 'తీసుకెళ్లాల్సిన పత్రాలు')}</h3>
      <ul class="plain">${cmrf.bring.map((b) => `<li>${t(b)}</li>`).join('')}</ul>
      <div class="actions"><a class="button button-main" href="tel:${office.helpline.tel}">${icon('phone')}${t('Call the office about CMRF', 'సీఎంఆర్‌ఎఫ్ కోసం కార్యాలయానికి ఫోన్')}</a>${link(cmrf.link)}</div>
    </section>
    <p class="footnote">${t('Checked in December 2026. Rules and amounts change, so confirm on the official website before you apply.', '2026 డిసెంబర్‌లో సరిచూశాం. నిబంధనలు, మొత్తాలు మారుతుంటాయి. దరఖాస్తుకు ముందు అధికారిక వెబ్‌సైట్‌లో నిర్ధారించుకోండి.')}</p>
  </div>
</div>
`;

export default {
  file: 'schemes.html',
  title: ['Government schemes and CMRF', 'ప్రభుత్వ పథకాలు, సీఎంఆర్‌ఎఫ్'],
  description: 'Eligibility, papers and application links for PM Awas Yojana, PM Kisan, Ayushman Bharat, Mudra loans, PM Vishwakarma and CMRF medical help.',
  body,
  scripts: ['schemes.js'],
};
