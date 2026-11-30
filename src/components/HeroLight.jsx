import { useEffect } from 'react';
import gsap from 'gsap';
import { revealProgress, lightState, clamp01 } from '../lib/light';
import { scrollTo } from '../lib/motion';

const TRECHO = 0.8; // rolagem extra com o topo fixo, em frações da altura do palco
const LIMIAR_ALTURA = 160; // mudanças só de altura menores que isso (barra, teclado) são ignoradas

// Liga a luz do topo. Sem movimento: deixa a foto revelada e publica __luz = 1.
export default function HeroLight({ tier }) {
  useEffect(() => {
    if (!tier) return undefined; // nível ainda não resolvido
    const secao = document.querySelector('.hero');
    const palco = secao?.querySelector('[data-hero-palco]');
    const foto = secao?.querySelector('.hero__foto');
    const opaca = secao?.querySelector('.hero__camada--opaca');
    const luz = secao?.querySelector('.hero__luz');
    const fio = secao?.querySelector('#fio-hero');
    if (!secao || !palco || !opaca || !luz || !fio) return undefined;

    const parado = tier === 'estatico' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (parado) {
      window.__luz = { progresso: 1, revelado: 1, trecho: 0 };
      window.__mover = (y) => scrollTo(y, { immediate: true });
      return undefined;
    }

    const estado = { intro: 0, introDone: false, scroll: 0, larg: 0, alt: 0, palcoH: 0, trecho: 0 };

    const medir = () => {
      const minimo = window.innerWidth <= 900 ? 600 : 640;
      estado.larg = window.innerWidth;
      estado.alt = window.innerHeight;
      estado.palcoH = Math.max(minimo, Math.min(1080, window.innerHeight));
      estado.trecho = Math.round(estado.palcoH * TRECHO);
      secao.style.setProperty('--palco-h', `${estado.palcoH}px`);
      secao.style.setProperty('--trecho', `${estado.trecho}px`);
    };

    const desenhar = () => {
      const p = revealProgress(estado);
      const s = lightState(p);
      // borda suave e inclinada como a faixa (-12°): a máscara corre de -10% a 110% junto com a luz
      opaca.style.setProperty('--revela', `${(s.beamX * 100).toFixed(2)}%`);
      // a faixa tem 30% da largura da foto; translate em % é relativo à própria faixa
      luz.style.translate = `${((s.beamX / 0.3 - 0.5) * 100).toFixed(2)}% 0`;
      luz.style.opacity = s.beamOpacity;
      fio.style.strokeDashoffset = (1 - s.heroThread).toFixed(4);
      window.__luz = { progresso: estado.scroll, revelado: s.reveal, trecho: estado.trecho };
    };

    const lerRolagem = () => {
      estado.scroll = estado.trecho > 0 ? clamp01((window.scrollY - secao.offsetTop) / estado.trecho) : 0;
    };

    let quadro = 0;
    const aoRolar = () => {
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        lerRolagem();
        desenhar();
      });
    };

    const aoRedimensionar = () => {
      const soAltura = window.innerWidth === estado.larg && Math.abs(window.innerHeight - estado.alt) < LIMIAR_ALTURA;
      if (soAltura) return;
      // decide "dentro do trecho" pelo layout antigo e preserva o progresso no novo
      const dentro = window.scrollY > secao.offsetTop && window.scrollY < secao.offsetTop + estado.trecho;
      const progresso = estado.scroll;
      medir();
      if (dentro) scrollTo(secao.offsetTop + progresso * estado.trecho, { immediate: true });
      aoRolar();
    };

    medir();
    lerRolagem();
    // salto de rolagem (âncora, recarregar no meio): a entrada não volta a luz para trás
    if (estado.scroll > 0) estado.introDone = true;
    desenhar();

    const entrada = gsap.to(estado, {
      intro: 1,
      duration: 1.2,
      delay: 0.25,
      ease: 'power2.out',
      onUpdate: desenhar,
      onComplete: () => { estado.introDone = true; desenhar(); },
    });

    window.__mover = (y) => scrollTo(y, { immediate: true });
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRedimensionar);
    return () => {
      entrada.kill();
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', aoRedimensionar);
      secao.style.removeProperty('--palco-h');
      secao.style.removeProperty('--trecho');
      opaca.style.removeProperty('--revela');
      luz.style.translate = '';
      luz.style.opacity = '';
      fio.style.strokeDashoffset = '';
    };
  }, [tier]);

  return null;
}
