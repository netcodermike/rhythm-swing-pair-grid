import assert from 'node:assert/strict';
import test from 'node:test';
import { swingBar } from './app.mjs';

test('swing shifts offbeats and fits one bar', () => {
  const { beat, long, short, duration, notes } = swingBar(120, .66);
  assert.equal(beat, .5);
  assert.equal(long + short, beat);
  assert.equal(duration, 2);
  assert.equal(notes[5].straight, 1.25);
  assert.equal(notes[5].swung, 1.33);
  assert.equal(notes[6].straight, notes[6].swung);
});

test('50 percent is even and pattern hits stay distinct', () => {
  const hits = [true, false, true, false, true, false, true, true];
  const { notes } = swingBar(100, .5, hits);
  notes.forEach((note, index) => {
    assert.ok(Math.abs(note.straight - note.swung) < 1e-12);
    assert.equal(note.on, hits[index]);
  });
  assert.throws(() => swingBar(0, .5), RangeError);
  assert.throws(() => swingBar(90, .85), RangeError);
});

test('invalid patterns and tempos cannot make inconsistent bars', () => {
  assert.throws(() => swingBar(100, .66, '11111111'), RangeError);
  assert.throws(() => swingBar(100, .66, Array(8)), RangeError);
  assert.throws(() => swingBar(Number.MIN_VALUE, .66), RangeError);
});
