import { useRef, useState } from 'react';
import Foto from './Foto';
import { clampSplit, nextSplit } from '../lib/compare';

// Antes e depois com a mesma luz do topo: a faixa marca a divisa; à esquerda dela, o "depois".
// O "antes" é a mesma foto com o tratamento opaco (simulação ilustrativa, decisão do Nicolas).
// Toque: touch-action pan-y deixa a rolagem vertical com a página; o arrasto horizontal move a luz.
export default function Comparador({ foto, alt, rotulo }) {
  const [split, setSplit] = useState(0.5);
  const ref = useRef(null);
  const arrastando = useRef(false);

  const deX = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    return clampSplit((clientX - r.left) / r.width);
  };

  // Mouse: clicar já move a luz. Toque: só depois de um gesto claramente horizontal,
  // para quem só encosta o dedo para rolar não mexer na luz.
  const inicio = useRef(null);
  const aoDescer = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    ref.current.setPointerCapture?.(e.pointerId);
    if (e.pointerType === 'mouse') {
      arrastando.current = true;
      setSplit(deX(e.clientX));
    } else {
      inicio.current = { x: e.clientX, y: e.clientY };
    }
  };
  const aoMover = (e) => {
    if (!arrastando.current && inicio.current) {
      const dx = Math.abs(e.clientX - inicio.current.x);
      const dy = Math.abs(e.clientY - inicio.current.y);
      if (dx > 6 && dx > dy) arrastando.current = true;
    }
    if (arrastando.current) setSplit(deX(e.clientX));
  };
  const aoSoltar = (e) => {
    arrastando.current = false;
    inicio.current = null;
    ref.current.releasePointerCapture?.(e.pointerId);
  };
  const aoTeclar = (e) => {
    const novo = nextSplit(split, e.key);
    if (novo !== split || ['Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(e.key)) {
      e.preventDefault();
      setSplit(novo);
    }
  };

  const pct = Math.round(split * 100);
  return (
    <figure className="comparador comparador--vivo" style={{ '--corte': `${split * 100}%` }}>
      <div
        ref={ref}
        className="comparador__area"
        role="slider"
        tabIndex={0}
        aria-label="Antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={`${pct}% revelado`}
        onPointerDown={aoDescer}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onKeyDown={aoTeclar}
      >
        <Foto slug={foto} alt={alt} sizes="(max-width: 900px) 100vw, 80vw" className="comparador__foto" draggable="false" />
        <Foto slug={foto} alt="" aria-hidden="true" sizes="(max-width: 900px) 100vw, 80vw" className="comparador__foto comparador__antes" draggable="false" />
        <span className="comparador__luz" aria-hidden="true" />
        <span className="comparador__alca" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg>
        </span>
        <span className="comparador__marca comparador__marca--depois" aria-hidden="true">Depois</span>
        <span className="comparador__marca comparador__marca--antes" aria-hidden="true">Antes</span>
      </div>
      <figcaption className="comparador__rotulo">{rotulo}</figcaption>
    </figure>
  );
}
