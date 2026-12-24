import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { photos } from '../content/photos.mjs';
import { people, leaders } from '../content/people.mjs';
import { padayatra } from '../content/padayatra.mjs';
import { fight } from '../content/leader.mjs';
import { readFileSync } from 'node:fs';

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

test('every reel that plays on the site is there with its own sound track', () => {
  const reels = [...people.wall.map((w) => w.reel), ...padayatra.reels.map((r) => r.id), ...fight.items.map((f) => f.reel).filter(Boolean)].map((id) => `video/${id}.mp4`);
  for (const f of [...reels, padayatra.sound]) {
    has(f);
    assert.ok(readFileSync(new URL(f, assets)).includes('mp4a'), `${f} has no sound`);
  }
  has('audio/theme.m4a');
});
