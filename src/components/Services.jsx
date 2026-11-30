import Foto from './Foto';
import Titulo, { Selo } from './Titulo';
import { servicos } from '../content';
import { hrefServico } from '../lib/whatsapp';

export default function Services() {
  return (
    <section className="secao blush" id="servicos" aria-labelledby="servicos-titulo">
      <div className="conteiner">
        <div className="secao__cabeca" data-reveal>
          <Selo>Serviços</Selo>
          <Titulo id="servicos-titulo" texto="Tudo o que seu cabelo pede," destaque="num só lugar." />
        </div>
        <ul className="servicos" role="list">
          {servicos.map((s) => (
            <li className="servico" key={s.id} data-reveal>
              <Foto slug={s.foto} alt={s.alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="servico__foto" />
              <div className="servico__corpo">
                <h3 className="servico__nome">{s.nome}</h3>
                <p className="servico__frase">{s.frase}</p>
                <p className="servico__preco">{s.preco} <small>(exemplo)</small></p>
                <a className="link-seta" href={hrefServico(s.nome)} target="_blank" rel="noopener" aria-label={`Marcar ${s.nome} pelo WhatsApp`}>
                  Marcar este serviço <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
