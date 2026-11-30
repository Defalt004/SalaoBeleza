import Titulo, { Selo } from './Titulo';
import { faq } from '../content';

// Dúvidas (creme). <details> funciona sem JavaScript; a animação do accordion entra na Tarefa 9.
export default function Faq() {
  return (
    <section className="secao creme" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="conteiner conteiner--estreito">
        <div className="secao__cabeca" data-reveal>
          <Selo>Dúvidas</Selo>
          <Titulo id="duvidas-titulo" texto="Perguntas que" destaque="sempre aparecem." />
        </div>
        <div className="faq" data-reveal>
          {faq.map((f) => (
            <details className="faq__item" key={f.p}>
              <summary className="faq__pergunta">{f.p}<span className="faq__icone" aria-hidden="true" /></summary>
              <div className="faq__resposta"><p>{f.r}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
