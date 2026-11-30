import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clampSplit, nextSplit } from '../src/lib/compare.js';

test('nextSplit pelo teclado', () => {
  assert.equal(nextSplit(0.5, 'ArrowRight'), 0.55);
  assert.equal(nextSplit(0.5, 'ArrowLeft'), 0.45);
  assert.equal(nextSplit(0.5, 'ArrowUp'), 0.55);
  assert.equal(nextSplit(0.5, 'ArrowDown'), 0.45);
  assert.equal(nextSplit(0.5, 'Home'), 0);
  assert.equal(nextSplit(0.5, 'End'), 1);
  assert.equal(nextSplit(0.9, 'PageUp'), 1);
  assert.equal(nextSplit(0.5, 'PageDown'), 0.25);
  assert.equal(nextSplit(0.5, 'a'), 0.5);
  assert.equal(nextSplit(0.15, 'ArrowLeft'), 0.1);
});

test('clampSplit', () => {
  assert.equal(clampSplit(-1), 0);
  assert.equal(clampSplit(2), 1);
  assert.equal(clampSplit(NaN), 0);
});
