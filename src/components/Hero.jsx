import Foto from './Foto';
import Estrelas from './Estrelas';
import { Selo } from './Titulo';
import { hero, avaliacoes, horario } from '../content';
import { hrefGeral } from '../lib/whatsapp';

// O topo. No estático a foto aparece revelada e o fio do topo inteiro.
// A camada opaca, a faixa de luz e o desenho do fio só agem com html[data-motion="on"] (Tarefa 5).
export default function Hero({ children }) {
  return (
    <section className="hero escuro" id="topo" aria-labelledby="hero-titulo">
      <div className="hero__palco" data-hero-palco>
        <div className="hero__texto">
          <div data-enter>
            <Selo className="selo--escuro">{hero.selo}</Selo>
            <h1 className="titulo titulo--hero" id="hero-titulo">
              {hero.titulo}<br />{hero.tituloFim} <em>{hero.destaque}</em>
            </h1>
            <p className="hero__lead">{hero.texto}</p>
          </div>
          <div className="hero__acoes" data-enter>
            <a className="botao botao--creme" href={hrefGeral()} target="_blank" rel="noopener">
              {hero.botao} <span aria-hidden="true">→</span>
            </a>
            <p className="hero__prova">
              <span className="hero__nota" data-hero-nota><Estrelas nota={5} tamanho={16} className="estrelas--escuro" /></span>
              <span>{String(avaliacoes.media).replace('.', ',')} de média (exemplo)</span>
              <span>{horario[0].dias.split(' ')[0]} a sáb</span>
            </p>
          </div>
        </div>
        <div className="hero__foto">
          <Foto slug={hero.foto.slug} alt={hero.foto.alt} sizes="(max-width: 900px) 100vw, 52vw" className="hero__camada hero__camada--cor" loading="eager" fetchPriority="high" />
          <Foto slug={hero.foto.slug} alt="" sizes="(max-width: 900px) 100vw, 52vw" className="hero__camada hero__camada--opaca" loading="eager" aria-hidden="true" />
          <div className="hero__luz" aria-hidden="true" />
        </div>
        <svg className="hero__fio" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
          <path id="fio-hero" pathLength="1" d="M1200,120 C1060,70 980,190 830,140 S560,60 450,150 S220,190 0,150" />
        </svg>
        {children}
      </div>
    </section>
  );
}
