// Fonte única das fotos: o script scripts/fotos.mjs gera os arquivos e os créditos; os componentes montam o srcset.
// max = maior largura gerada (2400 só onde a foto ocupa a tela inteira).
export const FOTOS = [
  { slug: 'hero', id: '1638064432604-8da1fc75de09', max: 2400, autor: 'Ramón Benitez', pagina: 'netaAK35IUc', uso: 'Topo (a luz revela)' },
  { slug: 'comparador', id: '1605980766335-d3a41c7332a1', max: 2400, autor: 'Lera Kogan', pagina: 'CIrRI0ujiRo', uso: 'Antes e depois (simulação)' },
  { slug: 'corte', id: '1779350676620-fde279b1d023', max: 1600, autor: 'Lu', pagina: 'TcWwRcf92GY', uso: 'Serviço: corte' },
  { slug: 'cor', id: '1785456283212-338f5bc44d50', max: 1600, autor: 'Yovanka Loria Salon', pagina: 'RpFQdgJ9gQw', uso: 'Serviço: coloração e mechas' },
  { slug: 'tratamento', id: '1758315949140-1972ace0644e', max: 1600, autor: 'masiha Olfi', pagina: 'CxsH6E9lqCo', uso: 'Serviço: tratamentos' },
  { slug: 'escova', id: '1580618672591-eb180b1a973f', max: 1600, autor: 'Adam Winger', pagina: 'FkAZqQJTbXM', uso: 'Serviço: escova e penteado' },
  { slug: 'manicure', id: '1632345031435-8727f6897d53', max: 1600, autor: 'Giorgio Trovato', pagina: 'gb6gtiTZKB8', uso: 'Serviço: manicure' },
  { slug: 'sobrancelha', id: '1542833807-ad5af0977050', max: 1600, autor: 'Linh Ha', pagina: 'nt6KRD9im7A', uso: 'Serviço: sobrancelha' },
  { slug: 'res-penteado', id: '1769869174682-19e960909bdb', max: 1600, autor: 'Guillaume DHALLUIN', pagina: 'yMOnT7VUowA', uso: 'Resultado: penteado' },
  { slug: 'res-morena', id: '1596911647169-7085321c81b8', max: 1600, autor: 'Thalia Ruiz', pagina: '6bqsO6F636w', uso: 'Resultado: morena' },
  { slug: 'res-cachos', id: '1739825353871-2b9c6716142a', max: 1600, autor: 'Ivan Aviles', pagina: 'z9r0fPD-z0U', uso: 'Resultado: cachos pretos volumosos' },
  { slug: 'res-aplique', id: '1667996112645-f373a643cae9', max: 1600, autor: 'Daria Trofimova', pagina: 'YkFUG7h6z20', uso: 'Resultado: aplique de mega hair (cabelo longo)' },
  { slug: 'res-loiro', id: '1734111719430-fe4a3973f8af', max: 1600, autor: 'Jenna Oslin', pagina: 'MmDO1-ezCE4', uso: 'Resultado: loiro escovado' },
  { slug: 'res-aplicacao', id: '1785456439444-5132a64f0dd7', max: 1600, autor: 'Yovanka Loria Salon', pagina: 'ofa5X21-Z2c', uso: 'Resultado: loiro liso' },
  { slug: 'equipe-corte', id: '1761931403671-d020a14928d9', max: 1024, autor: 'Josh Marty', pagina: 'sdh4g0H-uXg', uso: 'Equipe (mãos, sem rosto)' },
  { slug: 'equipe-cor', id: '1595475884562-073c30d45670', max: 1024, autor: 'Adam Winger', pagina: 'KVVjmb3IIL8', uso: 'Equipe (mãos, sem rosto)' },
  { slug: 'equipe-unhas', id: '1762373349045-c2decd4ec3f3', max: 1024, autor: 'Anna Meshkov', pagina: '3AQ_VHXfjEg', uso: 'Equipe (mãos, sem rosto)' },
  { slug: 'espaco-salao', id: '1774660810725-fb04e002003d', max: 1600, autor: 'Alexander Mass', pagina: 'g0cSOCHaHiY', uso: 'O espaço' },
  { slug: 'espaco-lavatorio', id: '1634449571010-02389ed0f9b0', max: 1600, autor: 'Lindsay Cash', pagina: 'Md_DhaFsnCQ', uso: 'O espaço' },
  { slug: 'espaco-cadeiras', id: '1521590832167-7bcbfaa6381f', max: 1600, autor: 'Guilherme Petri', pagina: 'PtOfbGkU3uI', uso: 'O espaço' },
];

const LARGURAS = [640, 1024, 1600, 2400];

export function larguras(slug) {
  const f = FOTOS.find((x) => x.slug === slug);
  if (!f) throw new Error(`foto desconhecida: ${slug}`);
  return LARGURAS.filter((l) => l <= f.max);
}

export function srcset(slug, ext) {
  return larguras(slug).map((w) => `/img/${slug}-${w}.${ext} ${w}w`).join(', ');
}

// Maior arquivo WebP (para <img src> de reserva).
export function src(slug) {
  const ws = larguras(slug);
  return `/img/${slug}-${ws[Math.min(ws.length - 1, 1)]}.webp`;
}
