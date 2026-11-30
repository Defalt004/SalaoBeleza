import Foto from './Foto';
import Titulo, { Selo } from './Titulo';
import { espaco } from '../content';

// O espaço e a equipe (creme). Equipe sem rosto: mãos e ferramentas (spec §6.7).
export default function Space() {
  return (
    <section className="secao creme" id="equipe" aria-labelledby="equipe-titulo">
      <div className="conteiner">
        <div className="espaco">
          <div className="espaco__texto" data-reveal>
            <Selo>O espaço e a equipe</Selo>
            <Titulo id="equipe-titulo" texto={espaco.titulo} destaque={espaco.destaque} />
            <p className="secao__texto">{espaco.texto}</p>
          </div>
          <div className="espaco__fotos">
            {espaco.fotos.map((f, i) => (
              <Foto key={f.foto} slug={f.foto} alt={f.alt} sizes="(max-width: 900px) 100vw, 40vw" className={`espaco__foto espaco__foto--${i + 1}`} data-reveal />
            ))}
          </div>
        </div>
        <ul className="equipe" role="list">
          {espaco.equipe.map((p) => (
            <li className="pessoa" key={p.nome} data-reveal>
              <Foto slug={p.foto} alt={p.alt} sizes="(max-width: 700px) 100vw, 50vw" className="pessoa__foto" />
              <p className="pessoa__nome">{p.nome} <small>(exemplo)</small></p>
              <p className="pessoa__papel">{p.papel}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
