// Video data (hand-picked + daily refresh) and the markup for video cards, rows and the player.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import curated, { duplicates } from '../content/videos.mjs';
import { mergeVideos } from '../tools/videos.mjs';
import { t, attr, esc, dateText } from './helpers.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const latestFile = path.join(here, '..', 'content', 'latest-videos.json');
let latest = null;
try { latest = JSON.parse(readFileSync(latestFile, 'utf8')).videos; } catch { /* no refresh yet: hand-picked only */ }

for (const v of curated) {
  if (!/^[\w-]{11}$/.test(v.id) || !/^\d{4}-\d{2}-\d{2}$/.test(v.date)) throw new Error(`Bad video entry: ${v.id}`);
}

export const videos = mergeVideos(curated, latest).filter((v) => !duplicates.includes(v.id));

/** For the home page: hand-picked videos, plus any upload newer than all of them that is clearly from the House, a campaign or a press meet. */
const newest = curated.reduce((d, v) => (v.date > d ? v.date : d), '');
const picked = new Set(curated.map((v) => v.id));
export const homeVideos = videos.filter((v) => picked.has(v.id) || (v.date > newest && v.cat !== 'other'));
export const byId = new Map(videos.map((v) => [v.id, v]));
export const pick = (ids) => ids.map((id) => {
  if (!byId.has(id)) throw new Error(`Video ${id} is not in content/videos.mjs`);
  return byId.get(id);
});

export const CATS = {
  assembly: ['In the Assembly', 'అసెంబ్లీలో'],
  ground: ['Across Telangana', 'రాష్ట్రవ్యాప్తంగా'],
  press: ['Press meets', 'ప్రెస్ మీట్లు'],
  nirmal: ['Nirmal', 'నిర్మల్'],
  other: ['Statements', 'ప్రకటనలు'],
};

export const length = (secs) => {
  if (!secs) return '';
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = String(secs % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

/** Local, sharp thumbnail where tools/thumbs.py has made one; otherwise YouTube's. */
export const thumb = (id) => (existsSync(path.join(here, 'assets', 'img', 'v', `${id}.webp`)) ? `img/v/${id}.webp` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);

/** A thumbnail that opens the player. */
export const playButton = (v, { eager = false } = {}) => `
<button type="button" class="vthumb${v.short ? ' vthumb-short' : ''}" data-play="${v.id}"${v.short ? ' data-short' : ''}
  data-en-title="${esc(v.title[0])}" data-te-title="${esc(v.title[1])}" ${attr('aria-label', [`Play: ${v.title[0]}`, `ప్లే చేయండి: ${v.title[1]}`])}>
  <img src="${thumb(v.id)}" alt="" width="${v.short ? 480 : 800}" height="${v.short ? 600 : 450}" ${eager ? '' : 'loading="lazy" '}decoding="async">
  <span class="vplay" aria-hidden="true"></span>
  ${v.secs && !v.short ? `<span class="vlen">${length(v.secs)}</span>` : ''}
</button>`;

export const card = (v) => `
<li class="vcard${v.short ? ' vcard-short' : ''}">
  ${playButton(v)}
  <p class="vtitle">${t(v.title)}</p>
  <p class="vmeta"><time datetime="${v.date}">${t(dateText(v.date))}</time></p>
</li>`;

/** A horizontally scrolling row. auto: scrolls itself until the visitor touches it. */
export const rail = ({ id, title, list, more, auto = true, dark = false }) => list.length ? `
<section class="rail-block${dark ? ' rail-dark' : ''}" aria-labelledby="${id}-title">
  <div class="rail-head">
    <h3 id="${id}-title">${t(title)}</h3>
    ${more ? `<a href="${more}">${t('See all', 'అన్నీ చూడండి')}</a>` : ''}
    <div class="rail-nav">
      <button type="button" data-rail-prev="${id}" ${attr('aria-label', ['Previous videos', 'వెనుకటి వీడియోలు'])}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <button type="button" data-rail-next="${id}" ${attr('aria-label', ['Next videos', 'తర్వాతి వీడియోలు'])}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    </div>
  </div>
  <ul class="rail${list[0].short ? ' rail-short' : ''}" id="${id}"${auto ? ' data-auto' : ''}>${list.map(card).join('')}</ul>
</section>` : '';

/** One dialog per page; site.js puts the YouTube player inside when a thumbnail is pressed. */
export const playerDialog = () => `
<dialog class="player" id="player" ${attr('aria-label', ['Video player', 'వీడియో ప్లేయర్'])}>
  <div class="player-frame"></div>
  <div class="player-bar">
    <p class="player-title"></p>
    <a class="player-yt" target="_blank" rel="noopener"><span data-site="youtube">${t('Watch on YouTube', 'యూట్యూబ్‌లో చూడండి')}</span><span data-site="instagram" hidden>${t('Watch with sound on Instagram', 'ఇన్‌స్టాగ్రామ్‌లో శబ్దంతో చూడండి')}</span></a>
    <button type="button" class="player-close" data-close-player>${t('Close', 'మూసివేయి')}</button>
  </div>
</dialog>`;

/** The TV: one large screen with a tabbed playlist beside it. Pressing an item plays it on the screen. */
export const tv = ({ id, channels }) => {
  const first = channels[0].list[0];
  const item = (v, on) => `
<li><button type="button" class="tv-item"${on ? ' aria-current="true"' : ''} data-tv="${v.id}" data-en-title="${esc(v.title[0])}" data-te-title="${esc(v.title[1])}">
  <span class="tv-thumb"><img src="${thumb(v.id)}" alt="" width="800" height="450" loading="lazy" decoding="async">${v.secs ? `<span class="vlen">${length(v.secs)}</span>` : ''}</span>
  <span class="tv-item-text"><b>${t(v.title)}</b><time datetime="${v.date}">${t(dateText(v.date))}</time></span>
</button></li>`;
  return `
<div class="tv" id="${id}">
  <div class="tv-main">
    <div class="tv-screen">${playButton(first, { eager: true }).replace('data-play=', 'data-tv-first=')}</div>
    <h3 class="tv-title" data-tv-title>${t(first.title)}</h3>
    <p class="tv-date" data-tv-date><time datetime="${first.date}">${t(dateText(first.date))}</time></p>
  </div>
  <div class="tv-side">
    <div class="tabs" role="tablist" ${attr('aria-label', ['Choose videos', 'వీడియోలు ఎంచుకోండి'])}>
      ${channels.map((c, i) => `<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-list-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${t(c.name)}</button>`).join('')}
    </div>
    ${channels.map((c, i) => `<ol class="tv-list" role="tabpanel" id="${id}-list-${i}" aria-labelledby="${id}-tab-${i}"${i ? ' hidden' : ''}>${c.list.map((v) => item(v, i === 0 && v === first)).join('')}</ol>`).join('')}
  </div>
</div>`;
};
