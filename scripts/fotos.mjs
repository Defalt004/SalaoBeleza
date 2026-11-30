// Baixa as fotos de apoio (Unsplash, licença gratuita) e gera AVIF + WebP responsivos em public/img.
// Uso: node scripts/fotos.mjs   (refaz só o que falta; apague public/img/<slug>-* para regerar)
// Não usa a skill carrossel-marketing (decisão do Nicolas, spec §10).
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FOTOS } from '../src/fotos.js';

const SAIDA = new URL('../public/img/', import.meta.url);
const CACHE = new URL('../.fotos-cache/', import.meta.url);
const LARGURAS = [640, 1024, 1600, 2400];

const existe = (u) => access(u).then(() => true, () => false);

async function baixar(f) {
  const destino = new URL(`${f.slug}.jpg`, CACHE);
  if (await existe(destino)) return destino;
  const url = `https://images.unsplash.com/photo-${f.id}?fm=jpg&q=90&w=${f.max}`;
  const r = await fetch(url, { headers: { 'User-Agent': 'site08-fotos/1.0' } });
  if (!r.ok) throw new Error(`${f.slug}: HTTP ${r.status}`);
  await writeFile(destino, Buffer.from(await r.arrayBuffer()));
  return destino;
}

await mkdir(SAIDA, { recursive: true });
await mkdir(CACHE, { recursive: true });

for (const f of FOTOS) {
  const origem = await baixar(f);
  const meta = await sharp(fileURLToPath(origem)).metadata();
  for (const w of LARGURAS.filter((l) => l <= f.max && l <= meta.width)) {
    const base = new URL(`${f.slug}-${w}`, SAIDA);
    const img = () => sharp(fileURLToPath(origem)).resize({ width: w, withoutEnlargement: true });
    if (!(await existe(new URL(`${f.slug}-${w}.avif`, SAIDA)))) await img().avif({ quality: 55, effort: 5 }).toFile(fileURLToPath(base) + '.avif');
    if (!(await existe(new URL(`${f.slug}-${w}.webp`, SAIDA)))) await img().webp({ quality: 78 }).toFile(fileURLToPath(base) + '.webp');
  }
  console.log(`ok ${f.slug} (${meta.width}x${meta.height})`);
}

const linhas = [
  '# Créditos das fotos',
  '',
  'Fotos de apoio (stand-in) do Unsplash, Unsplash License (uso comercial gratuito, sem atribuição obrigatória; creditamos mesmo assim). Nenhuma é Unsplash+.',
  'Nenhuma mostra trabalho deste salão: o Fio de Luz é fictício. Substituir por fotos reais antes de uso comercial.',
  '',
  '| Arquivo | Uso | Autor | Página |',
  '|---|---|---|---|',
  ...FOTOS.map((f) => `| ${f.slug} | ${f.uso} | ${f.autor} | https://unsplash.com/photos/${f.pagina} |`),
  '',
];
await writeFile(new URL('CREDITOS.md', SAIDA), linhas.join('\n'));
console.log('CREDITOS.md gravado');
