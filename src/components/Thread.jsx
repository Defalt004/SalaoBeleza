import { useEffect, useRef } from 'react';
import { threadDrawn, yToLength } from '../lib/thread';

const AMOSTRAS = 240;
const CURVA = 110; // meia altura da costura que troca de lado na divisa entre seções

// Monta o caminho do fio a partir das posições medidas das seções. Sempre desce (y crescente).
// Fica perto das bordas (na margem, fora do texto) e cruza de lado na divisa entre seções.
function montarCaminho(main, hero, botao) {
  const base = main.getBoundingClientRect().top + window.scrollY;
  const topo = hero.getBoundingClientRect().bottom + window.scrollY - base;
  const largura = main.clientWidth;
  const margem = Math.max(16, Math.min(56, largura * 0.045));
  const xE = Math.max(8, margem * 0.45);
  const xD = largura - xE;
  const onda = margem * 0.28;
  const secoes = [...main.querySelectorAll(':scope > section')].filter((s) => s !== hero);
  const divisas = secoes.map((s) => s.getBoundingClientRect().top + window.scrollY - base - topo);
  // getBoundingClientRect inclui o translate da entrada (26 px enquanto a chamada final não foi revelada);
  // o fim do fio usa a posição de layout, senão termina abaixo do botão (nada refaz o caminho quando o
  // translate volta a 0, porque transform não muda layout).
  const rr = botao.getBoundingClientRect();
  const revelavel = botao.closest('[data-reveal]');
  const [tx = 0, ty = 0] = revelavel ? getComputedStyle(revelavel).translate.split(' ').map((v) => parseFloat(v) || 0) : [];
  const rb = { top: rr.top - ty, height: rr.height, left: rr.left - tx, right: rr.right - tx };
  const fimY = rb.top + rb.height / 2 + window.scrollY - base - topo;
  const esqMain = main.getBoundingClientRect().left;

  let lado = 0; // 0 = esquerda
  let x = xE;
  let y = 0;
  const d = [`M${x.toFixed(1)},0`];
  const desce = (ate) => {
    // ondulação suave junto à borda, em trechos de ~260 px
    const passos = Math.max(1, Math.round((ate - y) / 260));
    const h = (ate - y) / passos;
    for (let i = 0; i < passos; i++) {
      const dir = (i % 2 === 0 ? 1 : -1) * (lado === 0 ? 1 : -1);
      d.push(`C${(x + dir * onda).toFixed(1)},${(y + h * 0.33).toFixed(1)} ${(x + dir * onda).toFixed(1)},${(y + h * 0.66).toFixed(1)} ${x.toFixed(1)},${(y + h).toFixed(1)}`);
      y += h;
    }
  };
  for (let i = 1; i < divisas.length; i++) {
    const b = divisas[i];
    if (b - CURVA <= y) continue;
    desce(b - CURVA);
    lado = 1 - lado;
    const nx = lado === 0 ? xE : xD;
    d.push(`C${x.toFixed(1)},${b.toFixed(1)} ${nx.toFixed(1)},${b.toFixed(1)} ${nx.toFixed(1)},${(b + CURVA).toFixed(1)}`);
    x = nx;
    y = b + CURVA;
  }
  // desce pela lateral até perto do botão e entra na horizontal (sem cruzar o título centralizado)
  if (fimY - 90 > y) desce(fimY - 90);
  // termina encostando no botão pelo lado de onde vem
  const fimX = lado === 0 ? rb.left - esqMain - 14 : rb.right - esqMain + 14;
  const ctrl = lado === 0 ? fimX - 80 : fimX + 80;
  d.push(`C${x.toFixed(1)},${fimY.toFixed(1)} ${ctrl.toFixed(1)},${fimY.toFixed(1)} ${fimX.toFixed(1)},${fimY.toFixed(1)}`);

  // cor por seção: champanhe no escuro, rosé no claro (paradas duras no degradê vertical)
  const altura = fimY + 40;
  const paradas = [];
  secoes.forEach((s, i) => {
    const inicio = Math.max(0, divisas[i]) / altura;
    const cor = s.classList.contains('escuro') ? '#D8B583' : '#B9705F';
    paradas.push({ o: Math.min(1, inicio), cor });
  });
  return { d: d.join(' '), topo, altura, largura, paradas };
}

export default function Thread({ tier }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!tier) return undefined;
    const svg = svgRef.current;
    const main = svg?.parentElement;
    const hero = main?.querySelector('.hero');
    const botao = main?.querySelector('[data-botao-final]');
    const laco = document.querySelector('#laco');
    if (!svg || !main || !hero || !botao) return undefined;
    const path = svg.querySelector('path');
    const grad = svg.querySelector('linearGradient');
    const progressivo = tier === 'completo' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const geo = { topo: 0, altura: 1, total: 1, amostras: [] };

    const construir = () => {
      const g = montarCaminho(main, hero, botao);
      svg.style.top = `${g.topo}px`;
      svg.style.height = `${g.altura}px`;
      svg.setAttribute('viewBox', `0 0 ${g.largura} ${g.altura}`);
      path.setAttribute('d', g.d);
      grad.setAttribute('y2', String(g.altura));
      grad.replaceChildren(
        ...g.paradas.flatMap((p, i) => {
          const ant = i > 0 ? g.paradas[i - 1].cor : p.cor;
          return [[p.o, ant], [p.o, p.cor]].map(([o, cor]) => {
            const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop.setAttribute('offset', String(o));
            stop.setAttribute('stop-color', cor);
            return stop;
          });
        }),
      );
      geo.topo = g.topo + main.getBoundingClientRect().top + window.scrollY;
      geo.total = path.getTotalLength();
      geo.amostras = [];
      for (let k = 0; k <= AMOSTRAS; k++) {
        const len = (geo.total * k) / AMOSTRAS;
        geo.amostras.push({ y: path.getPointAtLength(len).y, len });
      }
      // o fim do fio precisa ser alcançável pela rolagem: altura útil limitada ao fim da página
      const maxY = document.documentElement.scrollHeight - window.innerHeight + 0.6 * window.innerHeight - geo.topo;
      geo.altura = Math.min(geo.amostras[geo.amostras.length - 1].y, maxY - 4);
      path.style.strokeDasharray = `${geo.total}`;
    };

    const desenhar = () => {
      let desenhado = 1;
      if (progressivo) {
        desenhado = threadDrawn({ scrollY: window.scrollY, viewportH: window.innerHeight, pathTop: geo.topo, pathHeight: geo.altura });
        const len = desenhado >= 1 ? geo.total : yToLength(desenhado * geo.altura, geo.amostras);
        path.style.strokeDashoffset = `${(geo.total - len).toFixed(1)}`;
      } else {
        path.style.strokeDashoffset = '0';
      }
      laco?.classList.toggle('laco--feito', desenhado >= 1);
      window.__fio = { desenhado };
    };

    let quadro = 0;
    let refazer = false;
    const agendar = (reconstruir) => {
      if (reconstruir) refazer = true;
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        if (refazer) { refazer = false; construir(); }
        desenhar();
      });
    };
    const aoRolar = () => agendar(false);
    const aoMudar = () => agendar(true);

    construir();
    desenhar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    const ro = new ResizeObserver(aoMudar);
    ro.observe(main);
    document.fonts?.ready.then(aoMudar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', aoRolar);
      ro.disconnect();
    };
  }, [tier]);

  return (
    <svg ref={svgRef} className="fio-pagina" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <defs>
        <linearGradient id="fio-cor" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1" />
      </defs>
      <path stroke="url(#fio-cor)" />
    </svg>
  );
}

// Laço em volta do botão final: desenhado quando o fio chega ao fim (classe laco--feito).
export function Laco() {
  return (
    <svg id="laco" className="laco" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M8,62 C8,22 60,10 200,10 C340,10 392,24 392,60 C392,98 336,110 200,110 C70,110 16,100 14,70 C12,48 40,40 60,52" />
    </svg>
  );
}
