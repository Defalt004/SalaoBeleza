import { chamadaFinal } from '../content';
import { hrefGeral } from '../lib/whatsapp';

// Chamada final (escuro). O laço do fio em volta do botão entra na Tarefa 6 (`laco`).
export default function FinalCta({ laco }) {
  return (
    <section className="secao escuro final" id="marcar" aria-labelledby="final-titulo">
      <div className="conteiner final__conteudo" data-reveal>
        <h2 className="titulo titulo--final" id="final-titulo">{chamadaFinal.titulo} <em>{chamadaFinal.destaque}</em></h2>
        <p className="secao__texto">{chamadaFinal.texto}</p>
        <div className="final__botao">
          {laco}
          <a className="botao botao--creme botao--grande" href={hrefGeral()} target="_blank" rel="noopener" data-botao-final>
            {chamadaFinal.botao} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
