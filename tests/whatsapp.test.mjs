import { test } from 'node:test';
import assert from 'node:assert/strict';
import { whatsappUrl, mensagemServico, mensagemGeral, hrefServico, hrefGeral } from '../src/lib/whatsapp.js';

test('whatsappUrl limpa o número e codifica o texto', () => {
  assert.equal(whatsappUrl('55 (31) 9999-0000', 'Olá & oi'), 'https://wa.me/553199990000?text=Ol%C3%A1%20%26%20oi');
});

test('mensagens prontas', () => {
  assert.equal(mensagemServico('Coloração e mechas'), 'Olá! Vi o site do Fio de Luz e quero marcar Coloração e mechas. Quais horários vocês têm?');
  assert.equal(mensagemGeral(), 'Olá! Vi o site do Fio de Luz e quero marcar um horário. Quais horários vocês têm?');
});

test('hrefServico e hrefGeral usam o número do site', () => {
  assert.ok(hrefServico('Corte').startsWith('https://wa.me/5500000000000?text='));
  assert.ok(hrefServico('Corte').includes(encodeURIComponent('marcar Corte.')));
  assert.equal(hrefGeral(), whatsappUrl('5500000000000', mensagemGeral()));
});
