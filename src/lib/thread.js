// Estado puro do fio que costura a página. Sem DOM: testável em Node.
import { clamp01 } from './light.js';

const num = (x) => (Number.isFinite(x) ? x : 0);

// Fração do fio desenhada: a ponta acompanha um ponto a 60% da altura da janela.
export function threadDrawn({ scrollY, viewportH, pathTop, pathHeight } = {}) {
  const h = num(pathHeight);
  if (h <= 0) return 0;
  return clamp01((num(scrollY) + 0.6 * num(viewportH) - num(pathTop)) / h);
}

// Converte uma altura (y no SVG) no comprimento do caminho até ela.
// samples: [{ y, len }] em ordem crescente de y (medidos com getPointAtLength).
export function yToLength(y, samples) {
  if (!samples?.length) return 0;
  const v = num(y);
  if (v <= samples[0].y) return samples[0].len;
  const ultimo = samples[samples.length - 1];
  if (v >= ultimo.y) return ultimo.len;
  for (let i = 1; i < samples.length; i++) {
    const b = samples[i];
    if (v <= b.y) {
      const a = samples[i - 1];
      const t = b.y === a.y ? 1 : (v - a.y) / (b.y - a.y);
      return a.len + t * (b.len - a.len);
    }
  }
  return ultimo.len;
}
