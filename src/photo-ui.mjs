// Markup for the event photos in content/photos.mjs, including the full-screen viewer.
import { photos } from '../content/photos.mjs';
import { t, attr, esc, dateText } from './helpers.mjs';

const byFile = new Map(photos.map((p) => [p.file, p]));
export const photo = (file) => {
  if (!byFile.has(file)) throw new Error(`Photo ${file} is not in content/photos.mjs`);
  return byFile.get(file);
};

const srcset = (p) => `img/events/${p.file}-640.webp 640w, img/events/${p.file}-1280.webp ${Math.min(1280, p.size[0])}w`;

export const eventImg = (file, sizes, { decorative = false } = {}) => {
  const p = photo(file);
  return `<img src="img/events/${file}-1280.webp" srcset="${srcset(p)}" sizes="${sizes}" width="${p.size[0]}" height="${p.size[1]}" ${decorative ? 'alt=""' : attr('alt', p.caption)} style="object-position:${p.focus}" loading="lazy" decoding="async">`;
};

/** A photo that opens the viewer. */
export const photoButton = (file, sizes, { caption = true } = {}) => {
  const p = photo(file);
  const date = p.date && !p.hideDate ? dateText(p.date) : null;
  const label = (i) => p.caption[i] + (date ? `, ${date[i]}` : '');
  return `<button type="button" class="shot" data-photo="img/events/${file}-1280.webp" data-w="${p.size[0]}" data-h="${p.size[1]}" data-source="${esc(p.source)}"
  data-en-title="${esc(label(0))}" data-te-title="${esc(label(1))}">
  ${eventImg(file, sizes)}${caption ? `<span class="shot-text"><b>${t(p.caption)}</b>${date ? `<span>${t(date)}</span>` : ''}</span>` : ''}
</button>`;
};

export const viewer = () => `
<dialog class="viewer" id="viewer" ${attr('aria-label', ['Photo', 'ఫొటో'])}>
  <img alt="" data-viewer-img>
  <div class="viewer-bar">
    <p data-viewer-text></p>
    <a data-viewer-source target="_blank" rel="noopener">${t('Original post', 'అసలు పోస్టు')}</a>
    <span class="viewer-nav">
      <button type="button" data-viewer-step="-1" ${attr('aria-label', ['Previous photo', 'వెనుకటి ఫొటో'])}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <button type="button" data-viewer-step="1" ${attr('aria-label', ['Next photo', 'తర్వాతి ఫొటో'])}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    </span>
    <button type="button" class="viewer-close" data-viewer-close>${t('Close', 'మూసివేయి')}</button>
  </div>
</dialog>`;
