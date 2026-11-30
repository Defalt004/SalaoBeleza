import { hrefGeral } from '../lib/whatsapp';

export const LINKS = [
  { href: '#servicos', rotulo: 'Serviços' },
  { href: '#resultados', rotulo: 'Resultados' },
  { href: '#marcas', rotulo: 'Marcas' },
  { href: '#avaliacoes', rotulo: 'Avaliações' },
  { href: '#equipe', rotulo: 'Equipe' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
];

export default function Header() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header className="cabecalho" data-cabecalho>
        <div className="cabecalho__barra">
          <a className="marca" href="#topo" aria-label="Fio de Luz, início">Fio de Luz</a>
          <nav className="nav" aria-label="Seções">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.rotulo}</a></li>
              ))}
            </ul>
          </nav>
          <a className="botao botao--pequeno botao--creme" href={hrefGeral()} target="_blank" rel="noopener">Marcar horário</a>
        </div>
      </header>
    </>
  );
}
