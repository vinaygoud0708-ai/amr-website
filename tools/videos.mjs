// Fetches the newest uploads from the official YouTube channel into content/latest-videos.json.
// Run by the publish workflow every day:  node tools/videos.mjs
// If YouTube cannot be read, the existing file is kept and the site shows the hand-picked videos.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const CHANNEL = 'UCuMn_OzSFqK5_bqW1pg3y7w';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'latest-videos.json');
const PER_TAB = 15;
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36',
  'Accept-Language': 'en-US',
  Cookie: 'CONSENT=YES+1; SOCS=CAI',
};

export function readInitialData(html) {
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

function collect(node, key, out = []) {
  if (Array.isArray(node)) node.forEach((n) => collect(n, key, out));
  else if (node && typeof node === 'object') {
    if (key in node) out.push(node[key]);
    Object.values(node).forEach((n) => collect(n, key, out));
  }
  return out;
}

const toSecs = (text) => (text && /^\d+(:\d+)+$/.test(text) ? text.split(':').reduce((a, n) => a * 60 + Number(n), 0) : null);

export function videosFrom(data) {
  return collect(data, 'lockupViewModel')
    .filter((l) => /^[\w-]{11}$/.test(l.contentId || '') && (!l.contentType || l.contentType.endsWith('VIDEO')))
    .map((l) => ({
      id: l.contentId,
      secs: toSecs(collect(l.contentImage, 'thumbnailBadgeViewModel')[0]?.text),
      short: false,
      raw: l.metadata?.lockupMetadataViewModel?.title?.content || '',
    }));
}

export function shortsFrom(data) {
  return collect(data, 'shortsLockupViewModel')
    .map((s) => ({ id: (s.entityId || '').replace('shorts-shelf-item-', ''), secs: null, short: true, raw: s.overlayMetadata?.primaryText?.content || '' }))
    .filter((s) => /^[\w-]{11}$/.test(s.id));
}

export const publishDate = (html) => (html.match(/"publishDate":"(\d{4}-\d{2}-\d{2})/) || [])[1] || null;

const RULES = [
  ['assembly', /assembly|అసెంబ్లీ|శాసనసభ|zero hour|జీరో అవర్/i],
  ['press', /press ?meet|ప్రెస్ ?మీట్|విలేకరుల/i],
  ['ground', /yatra|యాత్ర|deeksha|దీక్ష|dharna|ధర్నా|rally|ర్యాలీ|arrest|అరెస్ట్|protest|నిరసన/i],
  ['nirmal', /nirmal|నిర్మల్/i],
];
export const classify = (title) => (RULES.find(([, re]) => re.test(title)) || ['other'])[0];

const CHANNEL_NAME = /alleti|aleti|maheshwar|maheswar|bjp party|official|^\s*bjlp leader|^#?amr$/i;
export function cleanTitle(raw) {
  const parts = raw.replace(/#\S+/g, '').split('|').map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const kept = parts.filter((p) => !CHANNEL_NAME.test(p));
  return (kept.length ? kept : parts).slice(0, 2).join(': ').replace(/[\s:|]+$/, '');
}

/** Hand-picked entries win (they have proper titles in both languages). Newest first. */
export function mergeVideos(curated, latest) {
  const seen = new Set(curated.map((v) => v.id));
  return [...curated, ...(latest || []).filter((v) => !seen.has(v.id))].sort((a, b) => b.date.localeCompare(a.date));
}

async function get(url) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.text();
}

async function main() {
  const known = new Map();
  try { for (const v of JSON.parse(await readFile(OUT, 'utf8')).videos) known.set(v.id, v); } catch { /* first run */ }

  const [videosPage, shortsPage] = await Promise.all([
    get(`https://www.youtube.com/channel/${CHANNEL}/videos`),
    get(`https://www.youtube.com/channel/${CHANNEL}/shorts`),
  ]);
  const found = [
    ...videosFrom(readInitialData(videosPage)).slice(0, PER_TAB),
    ...shortsFrom(readInitialData(shortsPage)).slice(0, PER_TAB),
  ];
  if (!found.length) throw new Error('YouTube returned no videos (page layout may have changed)');

  const videos = await Promise.all(found.map(async (v) => {
    if (known.has(v.id)) return known.get(v.id);
    const date = publishDate(await get(`https://www.youtube.com/watch?v=${v.id}`).catch(() => ''));
    if (!date) return null;
    const title = cleanTitle(v.raw);
    return { id: v.id, date, secs: v.secs, short: v.short, cat: classify(v.raw), title: [title, title] };
  }));
  const list = videos.filter(Boolean);
  await writeFile(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), videos: list }, null, 1));
  console.log(`Saved ${list.length} recent videos to ${OUT}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((e) => {
    console.warn(`Could not refresh videos, keeping the previous list: ${e.message}`);
  });
}
