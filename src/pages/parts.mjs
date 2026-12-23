// Form pieces shared by the grievance, appointment and home pages.
import office from '../../content/office.mjs';
import { mandals } from '../../content/lists.mjs';
import { t, option, icon } from '../helpers.mjs';

/** Label + optional hint + control + error message. `control` receives the shared attributes. */
export const field = ({ id, label, hint, error, optional = false, control, wide = false }) => `
<div class="field${wide ? ' field-wide' : ''}">
  <label for="${id}">${t(label)}${optional ? ` <span class="optional">${t('(optional)', '(ఐచ్ఛికం)')}</span>` : ''}</label>
  ${hint ? `<p class="hint" id="${id}-hint">${t(hint)}</p>` : ''}
  ${control(`id="${id}" name="${id}" aria-describedby="${hint ? `${id}-hint ` : ''}${id}-error"${optional ? '' : ' required'}`)}
  <p class="error" id="${id}-error" hidden>${error ? t(error) : ''}</p>
</div>`;

export const nameField = () => field({
  id: 'name', label: ['Your name', 'మీ పేరు'], error: ['Enter your name.', 'మీ పేరు రాయండి.'],
  control: (a) => `<input type="text" autocomplete="name" ${a}>`,
});

export const phoneField = () => field({
  id: 'phone', label: ['Mobile number', 'మొబైల్ నంబర్'], hint: ['The office will call this number.', 'కార్యాలయం ఈ నంబర్‌కు ఫోన్ చేస్తుంది.'],
  error: ['Enter a 10-digit mobile number, for example 98765 43210.', '10 అంకెల మొబైల్ నంబర్ రాయండి. ఉదా: 98765 43210.'],
  control: (a) => `<input type="tel" inputmode="tel" autocomplete="tel" ${a}>`,
});

export const mandalField = () => field({
  id: 'mandal', label: ['Mandal', 'మండలం'], error: ['Choose your mandal.', 'మీ మండలాన్ని ఎంచుకోండి.'],
  control: (a) => `<select ${a}>${option('', ['Choose mandal', 'మండలం ఎంచుకోండి'])}${mandals.map((m) => option(m.id, m.name)).join('')}</select>`,
});

export const villageField = () => field({
  id: 'village', label: ['Village or ward', 'గ్రామం లేదా వార్డు'], error: ['Enter your village or ward.', 'మీ గ్రామం లేదా వార్డు రాయండి.'],
  control: (a) => `<input type="text" ${a}>`,
});

/** Shown after a form is completed. site scripts fill the empty elements. */
export const ticketDialog = ({ id, title, note }) => `
<dialog class="ticket" id="${id}" aria-labelledby="${id}-title">
  <div class="weave-h" aria-hidden="true"></div>
  <div class="ticket-in">
    <h2 id="${id}-title">${t(title)}</h2>
    <p class="ticket-number"><output data-ticket></output><button type="button" class="button button-small" data-copy><span class="copy-idle">${t('Copy', 'కాపీ')}</span><span class="copy-done">${t('Copied', 'కాపీ అయింది')}</span></button></p>
    <dl data-summary></dl>
    <p class="ticket-note">${t(note)}</p>
    <div class="ticket-actions">
      ${office.whatsapp ? `<a class="button button-main" data-whatsapp target="_blank" rel="noopener">${t('Send on WhatsApp', 'వాట్సాప్‌లో పంపండి')}</a>` : ''}
      <a class="button" href="tel:${office.helpline.tel}">${icon('phone')}${t('Call helpline', 'హెల్ప్‌లైన్‌కు ఫోన్')}</a>
      <button type="button" class="button button-plain" data-close>${t('Close', 'మూసివేయి')}</button>
    </div>
  </div>
</dialog>`;

export const trackForm = () => `
<form class="track" data-track novalidate>
  <label for="ticket">${t('Ticket number', 'టికెట్ నంబర్')}</label>
  <div class="track-row">
    <input id="ticket" name="ticket" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="PD-2612-4F7KX" aria-describedby="track-result">
    <button class="button" type="submit">${t('Check status', 'స్థితి చూడండి')}</button>
  </div>
  <div class="track-result" id="track-result" role="status">
    <p data-state="invalid" hidden>${t('A ticket number looks like PD-2612-4F7KX. Check it and try again.', 'టికెట్ నంబర్ PD-2612-4F7KX లాగా ఉంటుంది. సరిచూసి మళ్లీ ప్రయత్నించండి.')}</p>
    <p data-state="missing" hidden>${t(`This ticket was not created on this phone or computer. Call ${office.helpline.display} and give the number to know its status.`, `ఈ టికెట్ ఈ ఫోన్ లేదా కంప్యూటర్‌లో సృష్టించినది కాదు. దాని స్థితి కోసం ${office.helpline.display}కు ఫోన్ చేసి నంబర్ చెప్పండి.`)}</p>
    <div data-state="found" hidden>
      <p><b data-found-id></b> <span data-found-detail></span></p>
      <ol class="steps-line">
        <li class="done">${t('Created', 'సృష్టించారు')}</li>
        <li data-step-sent>${t('Sent to office', 'కార్యాలయానికి పంపారు')}</li>
        <li>${t('Office calls you', 'కార్యాలయం ఫోన్ చేస్తుంది')}</li>
      </ol>
      <p data-unsent>${t('This ticket has not been sent to the office yet.', 'ఈ టికెట్‌ను ఇంకా కార్యాలయానికి పంపలేదు.')} <a href="tel:${office.helpline.tel}">${t('Call the helpline to send it', 'పంపడానికి హెల్ప్‌లైన్‌కు ఫోన్ చేయండి')}</a></p>
      <p data-sent>${t('For progress after this, call the helpline with your ticket number.', 'తర్వాతి పురోగతి కోసం టికెట్ నంబర్‌తో హెల్ప్‌లైన్‌కు ఫోన్ చేయండి.')}</p>
    </div>
  </div>
</form>`;

export const officeData = () =>
  `<script type="application/json" id="office-data">${JSON.stringify({ whatsapp: office.whatsapp })}</script>`;

