import Titulo, { Selo } from './Titulo';
import { passos, horario, bairro } from '../content';
import { hrefGeral } from '../lib/whatsapp';

export default function HowTo() {
  return (
    <section className="secao blush" id="como-marcar" aria-labelledby="como-titulo">
      <div className="conteiner">
        <div className="secao__cabeca" data-reveal>
          <Selo>Como marcar</Selo>
          <Titulo id="como-titulo" texto="Marcar seu horário" destaque="leva um minuto." />
        </div>
        <ol className="passos">
          {passos.map((p, i) => (
            <li className="passo" key={p.titulo} data-reveal>
              <span className="passo__numero" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="passo__titulo">{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
        <div className="info" data-reveal>
          <div>
            <h3 className="info__titulo">Horário <small>(exemplo)</small></h3>
            <ul role="list">
              {horario.map((h) => <li key={h.dias}><span>{h.dias}</span> <strong>{h.horas}</strong></li>)}
            </ul>
          </div>
          <div>
            <h3 className="info__titulo">Onde fica <small>(exemplo)</small></h3>
            <p>{bairro}</p>
          </div>
          <a className="botao botao--rose" href={hrefGeral()} target="_blank" rel="noopener">Chamar no WhatsApp <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
