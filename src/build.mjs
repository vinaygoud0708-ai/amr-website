// Builds the finished website into site/.   Run:  node src/build.mjs
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { page } from './layout.mjs';
import { weave } from './helpers.mjs';

const src = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(src, '..', 'site');
const names = ['home', 'assembly', 'campaigns', 'videos', 'photos', 'media', 'development', 'trust', 'praja-darbar', 'appointments', 'schemes', 'contact'];

const pages = await Promise.all(names.map(async (n) => (await import(`./pages/${n}.mjs`)).default));

// Files are overwritten, never deleted. If you remove or rename a page or photo, delete the old copy from site/ yourself.
await mkdir(out, { recursive: true });
await cp(path.join(src, 'assets'), out, { recursive: true });
await writeFile(path.join(out, 'img', 'weave-v.svg'), weave(false));
await writeFile(path.join(out, 'img', 'weave-h.svg'), weave(true));
await writeFile(path.join(out, 'img', 'weave-tone.svg'), weave(false, ['#F26400', '#F8740F']));
await Promise.all(pages.map((p) => writeFile(path.join(out, p.file), page(p).replace(/^\s*\n/gm, ''))));
console.log(`Built ${pages.length} pages into ${out}`);
