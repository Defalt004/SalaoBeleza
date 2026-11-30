import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { SECURITY_HEADERS } from '../src/lib/csp.js';

const imutavel = 'public, max-age=31536000, immutable';

// vercel.json é gerado (npm run build roda este script antes): não editar à mão.
// "framework": null é obrigatório: o preset nextjs exige routes-manifest.json, que a exportação estática não gera.
export function buildVercelConfig() {
  return {
    framework: null,
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    headers: [
      { source: '/(.*)', headers: SECURITY_HEADERS },
      { source: '/_next/static/(.*)', headers: [{ key: 'Cache-Control', value: imutavel }] },
      { source: '/fonts/(.*)', headers: [{ key: 'Cache-Control', value: imutavel }] },
      { source: '/img/(.*)', headers: [{ key: 'Cache-Control', value: imutavel }] },
    ],
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  writeFileSync(new URL('../vercel.json', import.meta.url), JSON.stringify(buildVercelConfig(), null, 2) + '\n');
  console.log('vercel.json gravado');
}
