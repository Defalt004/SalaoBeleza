// Estado puro da luz do topo. Progresso 0..1 → o que desenhar. Sem DOM: testável em Node.

// Até onde a luz entra sozinha ao carregar a página (spec §4).
export const INTRO_ATE = 0.3;

const num = (x) => (Number.isFinite(x) ? x : 0);
export const clamp01 = (x) => Math.min(1, Math.max(0, num(x)));

// intro: 0..1 da entrada automática; scroll: 0..1 do trecho fixo; introDone: a entrada terminou.
// Enquanto a entrada roda, vale o maior dos dois; depois, só a rolagem (topo = INTRO_ATE).
export function revealProgress({ intro, scroll, introDone } = {}) {
  const s = clamp01(scroll);
  const porRolagem = INTRO_ATE + (1 - INTRO_ATE) * s;
  if (introDone) return porRolagem;
  return Math.max(INTRO_ATE * clamp01(intro), s > 0 ? porRolagem : 0);
}

// reveal: fração já revelada (a camada opaca some da esquerda para a direita).
// beamX: posição da faixa de luz em frações da largura (sai antes da borda esquerda e passa da direita).
// heroThread: o fio do topo nasce nos últimos 15% da travessia.
export function lightState(progresso) {
  const p = clamp01(progresso);
  return {
    reveal: p,
    beamX: -0.1 + 1.2 * p,
    beamOpacity: p > 0 && p < 1 ? 1 : 0,
    heroThread: clamp01((p - 0.85) / 0.15),
  };
}
