import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revealProgress, lightState, INTRO_ATE, clamp01 } from '../src/lib/light.js';

const perto = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test('INTRO_ATE é 0,3', () => assert.equal(INTRO_ATE, 0.3));

test('revealProgress: entrada automática e rolagem', () => {
  assert.equal(revealProgress({ intro: 0, scroll: 0, introDone: false }), 0);
  perto(revealProgress({ intro: 0.5, scroll: 0, introDone: false }), 0.15);
  perto(revealProgress({ intro: 1, scroll: 0, introDone: true }), 0.3);
  perto(revealProgress({ intro: 1, scroll: 1, introDone: true }), 1);
  perto(revealProgress({ intro: 0.2, scroll: 0.5, introDone: false }), 0.65);
});

test('revealProgress: entradas inválidas viram 0', () => {
  assert.equal(revealProgress({ intro: NaN, scroll: undefined, introDone: false }), 0);
});

test('lightState nas pontas e no meio', () => {
  const s0 = lightState(0), s1 = lightState(1);
  perto(s0.reveal, 0); perto(s0.beamX, -0.1); perto(s0.beamOpacity, 0); perto(s0.heroThread, 0);
  perto(s1.reveal, 1); perto(s1.beamX, 1.1); perto(s1.beamOpacity, 0); perto(s1.heroThread, 1);
  assert.equal(lightState(0.5).beamOpacity, 1);
  perto(lightState(0.925).heroThread, 0.5);
});

test('lightState prende fora da faixa e com NaN', () => {
  assert.deepEqual(lightState(-3), lightState(0));
  assert.deepEqual(lightState(NaN), lightState(0));
  assert.deepEqual(lightState(7), lightState(1));
});

test('clamp01', () => {
  assert.equal(clamp01(-1), 0); assert.equal(clamp01(2), 1); assert.equal(clamp01(NaN), 0); assert.equal(clamp01(0.4), 0.4);
});
