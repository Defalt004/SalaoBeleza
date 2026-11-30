// Comparador de antes e depois: posição da luz (0 = tudo "antes", 1 = tudo "depois").
import { clamp01 } from './light.js';

const redondo = (x) => Math.round(x * 100) / 100;

export const clampSplit = (x) => clamp01(x);

const PASSOS = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, PageUp: 0.25, PageDown: -0.25 };

export function nextSplit(atual, tecla) {
  if (tecla === 'Home') return 0;
  if (tecla === 'End') return 1;
  const passo = PASSOS[tecla];
  if (passo === undefined) return clampSplit(atual);
  return redondo(clampSplit(clampSplit(atual) + passo));
}
