import Estrelas from './Estrelas';
import Titulo, { Selo } from './Titulo';
import { avaliacoes } from '../content';
import { hrefGeral } from '../lib/whatsapp';

// Avaliações (blush). `Nota` troca as estrelas estáticas pelo Peek Rating somente leitura (Tarefa 8);
// `cabeloHoje` recebe o Peek Rating interativo. Sem eles, fica a versão estática.
export default function Reviews({ Nota, cabeloHoje }) {
  const Est = Nota ?? Estrelas;
  const media = String(avaliacoes.media).replace('.', ',');
  return (
    <section className="secao blush" id="avaliacoes" aria-labelledby="avaliacoes-titulo">
      <div className="conteiner">
        <div className="secao__cabeca secao__cabeca--dupla" data-reveal>
          <div>
            <Selo>Avaliações</Selo>
            <Titulo id="avaliacoes-titulo" texto={avaliacoes.titulo} destaque={avaliacoes.destaque} />
          </div>
          <div className="media">
            <p className="media__numero">{media}</p>
            <Est nota={5} tamanho={24} />
            <p className="media__total">{avaliacoes.total} avaliações (exemplo)</p>
          </div>
        </div>
        <ul className="avaliacoes" role="list">
          {avaliacoes.itens.map((a) => (
            <li className="avaliacao" key={a.nome} data-reveal>
              <Est nota={a.nota} tamanho={18} />
              <blockquote><p>“{a.texto}”</p></blockquote>
              <p className="avaliacao__autor"><strong>{a.nome}</strong> · {a.servico}</p>
              <p className="avaliacao__aviso">Avaliação de exemplo</p>
            </li>
          ))}
        </ul>
        <div className="cabelo-hoje" id="cabelo-hoje" data-reveal>
          <h3 className="titulo titulo--menor">{avaliacoes.pergunta}</h3>
          {cabeloHoje ?? (
            <>
              <p className="cabelo-hoje__texto">Conte pelo WhatsApp e a gente sugere o cuidado certo.</p>
              <a className="botao botao--rose" href={hrefGeral()} target="_blank" rel="noopener">Quero uma sugestão <span aria-hidden="true">→</span></a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
