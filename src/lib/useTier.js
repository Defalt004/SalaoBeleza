import { useEffect, useState } from 'react';
import { pickTier } from './tier.js';

export const TIERS = ['completo', 'leve', 'estatico'];

function matchesMedia(query) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia(query).matches;
}

// Sinais do aparelho. No servidor (sem window) devolve valores neutros.
export function detectEnv() {
  if (typeof navigator === 'undefined') return {};
  const mem = navigator.deviceMemory;
  return {
    reduceMotion: matchesMedia('(prefers-reduced-motion: reduce)'),
    lowMemory: typeof mem === 'number' && mem <= 2,
    saveData: Boolean(navigator.connection?.saveData),
  };
}

// `?tier=completo|leve|estatico` força o nível (QA e testes). Movimento reduzido sempre vence.
export function forcedTier() {
  if (typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get('tier');
  return TIERS.includes(value) ? value : null;
}

let cached = null;

export function resolveTier() {
  if (!cached) {
    const env = detectEnv();
    cached = env.reduceMotion ? 'estatico' : forcedTier() ?? pickTier(env);
  }
  return cached;
}

// No servidor e na primeira pintura devolve null (ainda não resolvido: o HTML exportado é a versão
// estática, tudo visível); o nível real entra logo depois e vai para document.documentElement.dataset.tier.
export function useTier() {
  const [tier, setTier] = useState(null);
  useEffect(() => {
    const real = resolveTier();
    document.documentElement.dataset.tier = real;
    setTier(real);
  }, []);
  return tier;
}
