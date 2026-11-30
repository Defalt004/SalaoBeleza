import Foto from './Foto';
import Titulo, { Selo } from './Titulo';
import { resultados } from '../content';

// Resultados (escuro). `comparador` recebe o comparador interativo (Tarefa 7); sem ele, mostra só o "depois".
export default function Results({ comparador }) {
  const c = resultados.comparador;
  return (
    <section className="secao escuro" id="resultados" aria-labelledby="resultados-titulo">
      <div className="conteiner">
        <div className="secao__cabeca secao__cabeca--dupla" data-reveal>
          <div>
            <Selo className="selo--escuro">Resultados</Selo>
            <Titulo id="resultados-titulo" texto={resultados.titulo} destaque={resultados.destaque} />
          </div>
          <p className="secao__texto">{resultados.texto}</p>
        </div>
        <div className="resultados__palco" data-reveal>
          {comparador ?? (
            <figure className="comparador comparador--estatico">
              <Foto slug={c.foto} alt={c.alt} sizes="(max-width: 900px) 100vw, 80vw" className="comparador__foto" />
              <figcaption className="comparador__rotulo">{c.rotulo}</figcaption>
            </figure>
          )}
        </div>
        <ul className="galeria" role="list">
          {resultados.galeria.map((g) => (
            <li className="galeria__item" key={g.foto} data-reveal>
              <Foto slug={g.foto} alt={g.alt} sizes="(max-width: 700px) 50vw, 33vw" />
              <span className="galeria__chip">{g.servico} <small>(exemplo)</small></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
