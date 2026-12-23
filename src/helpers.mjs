export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Both languages, one visible at a time (see html[lang] rules in site.css). Accepts ([en, te]) or (en, te). */
export const t = (en, te) => {
  if (Array.isArray(en)) [en, te] = en;
  if (!te) throw new Error(`Missing Telugu for: ${en}`);
  return `<span class="en" lang="en">${esc(en)}</span><span class="te" lang="te">${esc(te)}</span>`;
};

/** A translated attribute; site.js swaps it when the language changes. */
export const attr = (name, pair) =>
  `${name}="${esc(pair[0])}" data-en-${name}="${esc(pair[0])}" data-te-${name}="${esc(pair[1])}"`;

/** An <option>, which cannot hold both languages as markup. */
export const option = (value, pair, extra = '') =>
  `<option value="${esc(value)}" data-en-text="${esc(pair[0])}" data-te-text="${esc(pair[1])}"${extra}>${esc(pair[0])}</option>`;

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TE_MONTHS = ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'];

/** '2026-12-04' -> ['4 December 2026', '4 డిసెంబర్ 2026']; '2026-12' -> ['December 2026', 'డిసెంబర్ 2026'] */
export const dateText = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  if (!m) return [String(y), String(y)];
  const day = d ? `${d} ` : '';
  return [`${day}${EN_MONTHS[m - 1]} ${y}`, `${day}${TE_MONTHS[m - 1]} ${y}`];
};

export const picture = ({ name, widths, jpg, alt, sizes, ratio, eager = false, phone }) => `
<picture>
  ${phone ? `<source media="(max-width: 767px)" type="image/webp" srcset="${phone.widths.map((w) => `img/${phone.name}-${w}.webp ${w}w`).join(', ')}" sizes="100vw" width="${phone.ratio[0]}" height="${phone.ratio[1]}">` : ''}
  <source type="image/webp" srcset="${widths.map((w) => `img/${name}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}">
  <img src="img/${name}-${jpg}.jpg" ${attr('alt', alt)} width="${ratio[0]}" height="${ratio[1]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
</picture>`;

const ICONS = {
  road: '<path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3"/>',
  water: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.500 10 12 3 12 3Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z"/>',
  pension: '<path d="M7 5h10M7 9h10M7 5h3.500a4 4 0 0 1 0 8H7l7 7"/>',
  health: '<path d="M9.500 3.500h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
  sprout: '<path d="M12 21v-9M12 12c0-4-2.500-6.500-8-6.500C4 10 7 12 12 12ZM12 14.500c0-3 2.500-5 8-5 0 4-3 5.500-8 5"/>',
  land: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
  book: '<path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500ZM12 6.500v13"/>',
  phone: '<path d="M5 3.500h4l1.500 5L8 10.500a13 13 0 0 0 5.500 5.500l2-2.500 5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15.500 15.500 0 0 1 3.500 5 1.500 1.500 0 0 1 5 3.500Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  play: '<path d="M8 5.500v13l10.500-6.500z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  download: '<path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/>',
  pin: '<path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
};
export const icon = (name) => {
  if (!ICONS[name]) throw new Error(`No icon: ${name}`);
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
};

/**
 * The kanduva weave: plain diamonds left between stepped gold threads, with a
 * column of four-petal dots on each side. One tile is 64 across and 48 along.
 */
export const weave = (horizontal, [ground, thread] = ['#FF6B00', '#FFC23A']) => {
  const r = (x, y, w, h) => (horizontal ? `<rect x="${y}" y="${x}" width="${h}" height="${w}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`);
  let out = '';
  for (let i = 0; i < 8; i++) {
    const y = i * 6 + 1;
    const gap = [1, 5, 9, 13, 13, 9, 5, 1][i];
    out += r(16, y, 16 - gap, 3) + r(32 + gap, y, 16 - gap, 3);
  }
  for (const cx of [7, 57]) for (const cy of [12, 36]) {
    out += r(cx - 2, cy - 7, 4, 4) + r(cx - 2, cy + 3, 4, 4) + r(cx - 7, cy - 2, 4, 4) + r(cx + 3, cy - 2, 4, 4);
  }
  const [w, h] = horizontal ? [48, 64] : [64, 48];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${ground}"/><g fill="${thread}">${out}</g></svg>`;
};
