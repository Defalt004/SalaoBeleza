// Converte os logos de origem (SVG) em PNG monocromáticos na cor da tinta, com transparência.
// O branco vira transparente (preserva texto vazado, como em L'Oréal Professionnel) e o resto vira tinta.
// Uso: node scripts/logos.mjs <pasta-de-origem>   (origens e licenças em public/logos/FONTES.md)
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ALTURA = 120; // 2x da maior altura de exibição (60 px)
const TINTA = [0x1f, 0x15, 0x17];
const GANHO = 2.4; // tons médios (vermelho da Wella, laranja da Natura) viram tinta cheia

const origem = process.argv[2];
if (!origem) throw new Error('Informe a pasta com os SVGs de origem.');
const saida = fileURLToPath(new URL('../public/logos/', import.meta.url));
await mkdir(saida, { recursive: true });

for (const arquivo of (await readdir(origem)).filter((f) => f.endsWith('.svg'))) {
  const nome = path.basename(arquivo, '.svg');
  const meta = await sharp(path.join(origem, arquivo)).metadata();
  // Renderiza grande (lado maior ~2400 px), recorta a margem e só depois reduz para a altura final.
  const density = Math.min(2400, Math.max(72, (72 * 2400) / Math.max(meta.width, meta.height)));
  const grande = await sharp(path.join(origem, arquivo), { density })
    .flatten({ background: '#ffffff' })
    .trim({ background: '#ffffff', threshold: 10 })
    .toBuffer();
  const { data, info } = await sharp(grande)
    .resize({ height: ALTURA, fit: 'inside' })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const tinta = Math.min(1, ((255 - data[i]) / 255) * GANHO);
    rgba.set([...TINTA, Math.round(tinta * 255)], i * 4);
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(saida, `${nome}.png`));
  console.log(`ok ${nome} ${info.width}x${info.height}`);
}
