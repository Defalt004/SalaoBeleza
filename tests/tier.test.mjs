import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickTier } from '../src/lib/tier.js';

test('pickTier', () => {
  assert.equal(pickTier({ reduceMotion: true }), 'estatico');
  assert.equal(pickTier({ reduceMotion: true, lowMemory: true }), 'estatico');
  assert.equal(pickTier({ lowMemory: true }), 'leve');
  assert.equal(pickTier({ saveData: true }), 'leve');
  assert.equal(pickTier({}), 'completo');
  assert.equal(pickTier(undefined), 'completo');
});
