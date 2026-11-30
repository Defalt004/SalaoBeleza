import { useState } from 'react';
import Titulo, { Selo } from './Titulo';
import { faq } from '../content';

// Dúvidas (creme). <details> continua funcionando sem JavaScript; com ele, o estado vira aria-expanded
// no <summary> e a resposta entra com opacity + translate (motion.css).
function Pergunta({ p, r }) {
  const [aberta, setAberta] = useState(false);
  return (
    <details className="faq__item" open={aberta} onToggle={(e) => setAberta(e.currentTarget.open)}>
      <summary className="faq__pergunta" aria-expanded={aberta}>{p}<span className="faq__icone" aria-hidden="true" /></summary>
      <div className="faq__resposta"><p>{r}</p></div>
    </details>
  );
}

export default function Faq() {
  return (
    <section className="secao creme" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="conteiner conteiner--estreito">
        <div className="secao__cabeca" data-reveal>
          <Selo>Dúvidas</Selo>
          <Titulo id="duvidas-titulo" texto="Perguntas que" destaque="sempre aparecem." />
        </div>
        <div className="faq" data-reveal>
          {faq.map((f) => <Pergunta key={f.p} p={f.p} r={f.r} />)}
        </div>
      </div>
    </section>
  );
}
