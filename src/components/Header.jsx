import { useEffect, useRef, useState } from 'react';
import { hrefGeral } from '../lib/whatsapp';
import { lockScroll } from '../lib/motion';

export const LINKS = [
  { href: '#servicos', rotulo: 'Serviços' },
  { href: '#resultados', rotulo: 'Resultados' },
  { href: '#marcas', rotulo: 'Marcas' },
  { href: '#avaliacoes', rotulo: 'Avaliações' },
  { href: '#equipe', rotulo: 'Equipe' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
];

// Cabeçalho fixo: esconde ao descer e volta ao subir. No celular (até 960 px) o menu vira um painel
// que trava a rolagem do fundo, leva o foco ao primeiro link e fecha com Esc (foco volta ao botão).
export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const botao = useRef(null);
  const painel = useRef(null);
  const destravar = useRef(null);

  const fechar = (devolverFoco) => {
    destravar.current?.();
    destravar.current = null;
    // Já aqui (não só no cleanup do efeito): o salto da âncora, que roda logo depois deste clique,
    // precisa focar a seção com o <main> fora de inert.
    for (const el of [document.getElementById('conteudo'), document.querySelector('footer')]) if (el) el.inert = false;
    setAberto(false);
    if (devolverFoco) botao.current?.focus();
  };

  // Esconde ao descer depois de 60% da janela; volta ao subir. Nunca esconde com o menu aberto.
  useEffect(() => {
    let ultimo = window.scrollY;
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const y = window.scrollY;
      if (Math.abs(y - ultimo) < 4) return;
      setEscondido(y > window.innerHeight * 0.6 && y > ultimo);
      ultimo = y;
    };
    const aoRolar = () => { if (!pedido) pedido = requestAnimationFrame(medir); };
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => { window.removeEventListener('scroll', aoRolar); cancelAnimationFrame(pedido); };
  }, []);

  useEffect(() => {
    if (!aberto) return undefined;
    destravar.current = lockScroll();
    // O painel cobre a tela: o que está atrás sai do Tab e do leitor de tela enquanto ele está aberto.
    const atras = [document.getElementById('conteudo'), document.querySelector('footer')].filter(Boolean);
    atras.forEach((el) => { el.inert = true; });
    painel.current?.querySelector('a')?.focus();
    const tecla = (e) => { if (e.key === 'Escape') fechar(true); };
    const largura = () => { if (window.innerWidth > 960) fechar(false); };
    document.addEventListener('keydown', tecla);
    window.addEventListener('resize', largura);
    return () => {
      document.removeEventListener('keydown', tecla);
      window.removeEventListener('resize', largura);
      atras.forEach((el) => { el.inert = false; });
      destravar.current?.();
      destravar.current = null;
    };
  }, [aberto]);

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header
        className="cabecalho"
        data-cabecalho
        data-escondido={escondido && !aberto ? 'true' : undefined}
        data-aberto={aberto ? 'true' : undefined}
        onFocus={() => setEscondido(false)}
      >
        <div className="cabecalho__barra">
          <a className="marca" href="#topo" aria-label="Fio de Luz, início">Fio de Luz</a>
          <nav className="nav" aria-label="Seções">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.rotulo}</a></li>
              ))}
            </ul>
          </nav>
          <div className="cabecalho__acoes">
            <a className="botao botao--pequeno botao--creme" href={hrefGeral()} target="_blank" rel="noopener">Marcar horário</a>
            <button
              type="button"
              className="menu-botao"
              ref={botao}
              data-menu-botao
              aria-expanded={aberto}
              aria-controls="menu-celular"
              aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => (aberto ? fechar(true) : setAberto(true))}
            >
              <span className="menu-botao__traco" aria-hidden="true" />
              <span className="menu-botao__traco" aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav className="menu-celular" id="menu-celular" ref={painel} data-menu aria-label="Seções" inert={!aberto}>
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ '--i': i }}>
                <a href={l.href} onClick={() => fechar(false)}>{l.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
