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
  // Como o Lenis, desconta o scroll-padding-top do html (a altura do cabeçalho fixo, base.css).
  const folga = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const y = typeof alvo === 'number' ? alvo + offset : window.scrollY + alvo.getBoundingClientRect().top - folga + offset;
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
// Depois da entrada o item vira data-reveal="feito": sai da regra de transição da revelação e volta à
// transição própria (senão o atraso da cascata e os 700 ms atrasariam o hover dos cartões).
export function onReveal(root = document) {
  const itens = [...root.querySelectorAll('[data-reveal]')];
  const pendentes = new Set(itens.filter((el) => !el.classList.contains('visivel')));
  const timers = [];
  const revelar = (el) => {
    if (!pendentes.delete(el)) return;
    observador.unobserve(el);
    el.classList.add('visivel');
    const atraso = parseFloat(el.style.getPropertyValue('--atraso')) || 0;
    timers.push(setTimeout(() => { el.dataset.reveal = 'feito'; }, 660 + atraso));
  };
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) revelar(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  // Um salto (âncora, End) passa por cima de itens sem mudar a interseção deles, e o observador não
  // avisa: na rolagem, revela o que já ficou acima da janela.
  let pedido = 0;
  const acima = () => {
    pedido = 0;
    for (const el of pendentes) if (el.getBoundingClientRect().bottom < 0) revelar(el);
  };
  const aoRolar = () => { if (!pedido && pendentes.size) pedido = requestAnimationFrame(acima); };
  window.addEventListener('scroll', aoRolar, { passive: true });
  // Cascata: itens irmãos entram com 40 ms de diferença (máx. ~300 ms no total).
  itens.forEach((el) => {
    const irmaos = [...(el.parentElement?.children ?? [])].filter((x) => x.hasAttribute('data-reveal'));
    el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el), 7) * 40}ms`);
    observador.observe(el);
  });
  return () => {
    observador.disconnect();
    window.removeEventListener('scroll', aoRolar);
    cancelAnimationFrame(pedido);
    timers.forEach(clearTimeout);
  };
}

// Liga o movimento para o nível dado. Devolve { lenis, destroy }.
export function startMotion(tier) {
  const html = document.documentElement;
  if (!tier) return { lenis: null, destroy: () => {} }; // nível ainda não resolvido
  if (tier === 'estatico' || reduceMotion()) {
    delete html.dataset.motion;
    return { lenis: null, destroy: () => {} };
  }
  // O que já está na tela (recarregar no meio da página, janela alta) entra pronto: senão a regra de
  // opacidade 0 e a transição chegam juntas e o conteúdo some e volta num piscar.
  for (const el of document.querySelectorAll('[data-reveal]')) {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('visivel');
      el.dataset.reveal = 'feito';
    }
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
    scrollTo(destino);
    history.replaceState(null, '', id);
    // O foco acompanha o salto (o preventDefault tirou da âncora esse comportamento nativo): o próximo
    // Tab segue dali, e um link do menu do celular, que fica inert ao fechar, não deixa o foco no <body>.
    if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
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
