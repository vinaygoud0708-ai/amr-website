import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { photos } from '../content/photos.mjs';
import { people, leaders } from '../content/people.mjs';

const assets = new URL('../src/assets/', import.meta.url);
const has = (path) => assert.ok(existsSync(new URL(path, assets)), `missing src/assets/${path}`);
const listed = new Set(photos.map((p) => p.file));

test('every listed photo has both sizes and is listed once', () => {
  assert.equal(listed.size, photos.length);
  for (const f of listed) for (const w of [640, 1280]) has(`img/events/${f}-${w}.webp`);
});

test('people and leaders sections use listed photos, and each loop has a phone copy', () => {
  const used = [...people.wall.map((w) => w.photo), ...Object.values(people.photos).flat(), ...Object.values(leaders.photos).flat()];
  for (const f of used) assert.ok(listed.has(f), `${f} is not in content/photos.mjs`);
  for (const w of people.wall) { has(w.loop); has(w.loop.replace('.mp4', '-phone.mp4')); }
});
