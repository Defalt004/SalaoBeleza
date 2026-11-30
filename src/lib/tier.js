// Nível de movimento: completo (Lenis + luz com desfoque + fio progressivo), leve (sem desfoque, fio simples), estatico.
export function pickTier(env) {
  if (env?.reduceMotion) return 'estatico';
  if (env?.lowMemory || env?.saveData) return 'leve';
  return 'completo';
}
