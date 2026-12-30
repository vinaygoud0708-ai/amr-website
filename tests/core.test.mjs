import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/assets/js/core.js';

const { ticketId, normaliseTicket, cleanPhone, checkFiles, whatsappLink, dateLimits, createStore, soundAt, songAt } = globalThis.AMR;
const day = new Date(2026, 11, 23);

test('ticket ID uses prefix, year-month and five clear characters', () => {
  assert.equal(ticketId('PD', day, () => 0), 'PD-2612-22222');
  for (let i = 0; i < 500; i++) assert.match(ticketId('AP', day), /^AP-2612-[2-9A-HJKMNP-Z]{5}$/);
});

test('ticket lookup forgives case, spaces and missing hyphens', () => {
  assert.equal(normaliseTicket(' pd 2612 4f7kx '), 'PD-2612-4F7KX');
  assert.equal(normaliseTicket('PD26124F7KX'), 'PD-2612-4F7KX');
  assert.equal(normaliseTicket('hello'), null);
  assert.equal(normaliseTicket(''), null);
});

test('phone accepts the ways people type an Indian mobile number', () => {
  for (const p of ['9876543210', '+91 98765 43210', '098765 43210', '91-9876543210', '౯౮౭౬౫౪౩౨౧౦'])
    assert.equal(cleanPhone(p), '9876543210', p);
});

test('phone rejects numbers that cannot be Indian mobiles', () => {
  for (const p of ['', '12345', '1234567890', '98765432101', 'abcdefghij']) assert.equal(cleanPhone(p), null, p);
});

test('files: at most 3, up to 5 MB, images or PDF', () => {
  const ok = { name: 'a.jpg', type: 'image/jpeg', size: 1000 };
  assert.deepEqual(checkFiles([ok, ok, ok]), { ok: true });
  assert.equal(checkFiles([ok, ok, ok, ok]).reason, 'count');
  assert.equal(checkFiles([{ ...ok, size: 5 * 1024 * 1024 + 1 }]).reason, 'size');
  assert.equal(checkFiles([{ name: 'a.exe', type: 'application/x-msdownload', size: 10 }]).reason, 'type');
  assert.deepEqual(checkFiles([{ name: 'bill.PDF', type: '', size: 10 }]), { ok: true });
});

test('WhatsApp link carries the message safely', () => {
  const url = whatsappLink('918639483015', ['Ticket: PD-2612-4F7KX', 'Road & drain #4', 'సోన్']);
  assert.ok(url.startsWith('https://wa.me/918639483015?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), 'Ticket: PD-2612-4F7KX\nRoad & drain #4\nసోన్');
});

test('appointment dates run from tomorrow to 60 days ahead', () => {
  assert.deepEqual(dateLimits(day), { min: '2026-12-24', max: '2027-02-21' });
});

test('store saves and finds tickets, and survives blocked storage', () => {
  const mem = {};
  const s = createStore({ getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } });
  s.save({ id: 'PD-2612-4F7KX', sent: false });
  assert.equal(s.find('PD-2612-4F7KX').sent, false);
  s.markSent('PD-2612-4F7KX');
  assert.equal(s.find('PD-2612-4F7KX').sent, true);
  assert.equal(s.find('PD-2612-ZZZZZ'), null);

  const blocked = createStore({ getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } });
  assert.equal(blocked.save({ id: 'PD-2612-4F7KX' }), false);
  assert.equal(blocked.find('PD-2612-4F7KX').id, 'PD-2612-4F7KX');
});

test('sound follows the picture: full on screen, falling as it is scrolled away, silent by half way', () => {
  assert.equal(soundAt(1), 1);
  assert.equal(soundAt(0.95), 1);
  const steps = [0.9, 0.8, 0.7, 0.6].map(soundAt);
  steps.reduce((before, now) => { assert.ok(now < before && now > 0, `${now} after ${before}`); return now; }, 1);
  for (const share of [0.5, 0.3, 0, -2]) assert.equal(soundAt(share), 0);
});

test('the song comes back in step with the film, near where it stopped, inside the part that repeats', () => {
  const loop = [5.025, 65.326], film = 60.301 / 4;
  for (const last of [0, 5.03, 20, 41.7, 65.3]) for (const at of [0, 3, 5.03, 9.9, 15.07]) {
    const song = songAt(at, last, loop);
    assert.ok(song >= loop[0] && song < loop[1], `${song} is outside the loop`);
    const off = (((song - at) % film) + film) % film;
    assert.ok(Math.min(off, film - off) < 1e-6, `film ${at}, song ${song}`);
  }
  assert.ok(Math.abs(songAt(6, 37, loop) - (6 + 2 * film)) < 1e-6);
});
