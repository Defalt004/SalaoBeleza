/*
 * Movimento do site. Sem movimento reduzido e fora do nível estático liga html[data-motion="on"];
 * sem isso (ou sem JavaScript) tudo fica visível e parado.
 * Para mover a página por código use sempre `scrollTo` daqui: o Lenis guarda a posição própria e
 * reaplicaria a antiga por cima de um window.scrollTo solto.
 */
import gsap from 'gsap';
import Lenis from 'lenis';

export const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

let lenis = null;

export function scrollTo(alvo, { offset = 0, immediate } = {}) {
  const imediato = immediate ?? (reduceMotion() || document.documentElement.dataset.tier === 'estatico');
  if (lenis) {
    lenis.scrollTo(alvo, { offset, immediate: imediato, force: true });
    return;
  }
  const y = typeof alvo === 'number' ? alvo : window.scrollY + alvo.getBoundingClientRect().top + offset;
  window.scrollTo({ top: y, behavior: imediato ? 'auto' : 'smooth' });
}

// Trava a rolagem (menu aberto). Devolve a função que destrava.
export function lockScroll() {
  const html = document.documentElement;
  const anterior = html.style.overflow;
  html.style.overflow = 'hidden';
  lenis?.stop();
  return () => {
    html.style.overflow = anterior;
    lenis?.start();
  };
}

// Revelação ao entrar na tela (uma vez). Também revela o que já ficou acima da janela,
// para um salto de rolagem (âncora, End, recarregar) não deixar título escondido.
export function onReveal(root = document) {
  const itens = [...root.querySelectorAll('[data-reveal]')];
  const revelar = (el) => el.classList.add('visivel');
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          revelar(e.target);
          observador.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  // Cascata: itens irmãos entram com 40 ms de diferença (máx. ~300 ms no total).
  itens.forEach((el) => {
    const irmaos = [...(el.parentElement?.children ?? [])].filter((x) => x.hasAttribute('data-reveal'));
    el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el), 7) * 40}ms`);
    observador.observe(el);
  });
  return () => observador.disconnect();
}

// Liga o movimento para o nível dado. Devolve { lenis, destroy }.
export function startMotion(tier) {
  const html = document.documentElement;
  if (!tier) return { lenis: null, destroy: () => {} }; // nível ainda não resolvido
  if (tier === 'estatico' || reduceMotion()) {
    delete html.dataset.motion;
    return { lenis: null, destroy: () => {} };
  }
  html.dataset.motion = 'on';
  const pararReveal = onReveal();

  let tick = null;
  if (tier === 'completo' && !isTouch()) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    tick = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  // Âncoras internas passam pelo scrollTo (Lenis), com o cabeçalho fixo descontado.
  const cliques = (ev) => {
    const a = ev.target.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const destino = id.length > 1 ? document.querySelector(id) : null;
    if (!destino) return;
    ev.preventDefault();
    scrollTo(destino, { offset: id === '#topo' ? 0 : -72 });
    history.replaceState(null, '', id);
  };
  document.addEventListener('click', cliques);

  return {
    lenis,
    destroy: () => {
      document.removeEventListener('click', cliques);
      pararReveal();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      delete html.dataset.motion;
    },
  };
}
