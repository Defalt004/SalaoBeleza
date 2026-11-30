import { test } from 'node:test';
import assert from 'node:assert/strict';
import { threadDrawn, yToLength } from '../src/lib/thread.js';

test('threadDrawn: ponta do fio a 60% da janela', () => {
  assert.equal(threadDrawn({ scrollY: 0, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 0);
  assert.equal(threadDrawn({ scrollY: 1520, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 0.25);
  assert.equal(threadDrawn({ scrollY: 99999, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 1);
});

test('threadDrawn: altura zero ou entradas inválidas não dão NaN', () => {
  assert.equal(threadDrawn({ scrollY: 10, viewportH: 800, pathTop: 0, pathHeight: 0 }), 0);
  assert.equal(threadDrawn({}), 0);
});

test('yToLength interpola e prende nas pontas', () => {
  const s = [{ y: 0, len: 0 }, { y: 100, len: 300 }, { y: 200, len: 400 }];
  assert.equal(yToLength(50, s), 150);
  assert.equal(yToLength(150, s), 350);
  assert.equal(yToLength(-5, s), 0);
  assert.equal(yToLength(999, s), 400);
});

test('yToLength sem amostras devolve 0', () => {
  assert.equal(yToLength(50, []), 0);
});
