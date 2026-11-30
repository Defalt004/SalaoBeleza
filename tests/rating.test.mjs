import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROTULOS, sugestao } from '../src/lib/rating.js';

test('rótulos das cinco estrelas', () => {
  assert.deepEqual(ROTULOS, ['Pedindo socorro', 'Sem brilho', 'Pode melhorar', 'Quase lá', 'Só manutenção']);
});

test('sugestão de serviço por nota', () => {
  assert.equal(sugestao(1).servico, 'Tratamentos');
  assert.equal(sugestao(2).servico, 'Tratamentos');
  assert.equal(sugestao(3).servico, 'Corte');
  assert.equal(sugestao(4).servico, 'Escova e penteado');
  assert.equal(sugestao(5).servico, 'Corte');
  for (let n = 1; n <= 5; n++) {
    assert.match(sugestao(n).mensagem, /^Olá! Vi o site do Fio de Luz/);
    assert.ok(sugestao(n).texto.length > 10);
  }
});

test('nota inválida devolve null', () => {
  assert.equal(sugestao(0), null);
  assert.equal(sugestao(6), null);
  assert.equal(sugestao('x'), null);
  assert.equal(sugestao(2.5), null);
});
