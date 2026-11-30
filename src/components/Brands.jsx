import Titulo, { Selo } from './Titulo';
import { marcas } from '../content';

// Marcas (creme). `loop` recebe o Logo Loop (Tarefa 8); a grade estática fica para movimento reduzido e sem JS.
export default function Brands({ loop }) {
  return (
    <section className="secao creme" id="marcas" aria-labelledby="marcas-titulo">
      <div className="conteiner">
        <div className="secao__cabeca secao__cabeca--centro" data-reveal>
          <Selo>Marcas</Selo>
          <Titulo id="marcas-titulo" texto={marcas.titulo} destaque={marcas.destaque} />
        </div>
      </div>
      {loop}
      <ul className={`marcas-grade ${loop ? 'marcas-grade--reserva' : ''}`} role="list" data-reveal>
        {marcas.itens.map((m) => (
          <li key={m.arquivo}>
            <img src={`/logos/${m.arquivo}`} alt={m.nome} width={m.w / 2.5} height={48} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
