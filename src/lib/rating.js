// "Como está seu cabelo hoje?": a nota escolhida no Peek Rating sugere um cuidado.
import { mensagemServico } from './whatsapp.js';

export const ROTULOS = ['Pedindo socorro', 'Sem brilho', 'Pode melhorar', 'Quase lá', 'Só manutenção'];

const SUGESTOES = [
  { servico: 'Tratamentos', texto: 'Uma reconstrução devolve força e brilho aos fios cansados.', cuidado: 'Tratamentos (reconstrução)' },
  { servico: 'Tratamentos', texto: 'Uma hidratação profunda traz de volta o brilho e a maciez.', cuidado: 'Tratamentos (hidratação)' },
  { servico: 'Corte', texto: 'Um corte bem pensado já muda o caimento e a leveza do cabelo.', cuidado: 'Corte' },
  { servico: 'Escova e penteado', texto: 'Falta pouco: uma escova bem feita deixa tudo no lugar.', cuidado: 'Escova e penteado' },
  { servico: 'Corte', texto: 'Seu cabelo está ótimo. Que tal um acerto nas pontas para manter assim?', cuidado: 'Corte (manutenção)' },
];

export function sugestao(nota) {
  if (!Number.isInteger(nota) || nota < 1 || nota > 5) return null;
  const s = SUGESTOES[nota - 1];
  return { servico: s.servico, texto: s.texto, mensagem: mensagemServico(s.cuidado) };
}
