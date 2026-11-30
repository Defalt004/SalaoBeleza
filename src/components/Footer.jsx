import { FOTOS } from '../fotos';
import { horario, bairro, rodape } from '../content';
import { hrefGeral } from '../lib/whatsapp';

const autores = [...new Set(FOTOS.map((f) => f.autor))];

export default function Footer() {
  return (
    <footer className="rodape escuro">
      <div className="conteiner rodape__grade">
        <div>
          <p className="marca marca--rodape">Fio de Luz</p>
          <p>{bairro} <small>(exemplo)</small></p>
          {horario.map((h) => <p key={h.dias}>{h.dias}: {h.horas} <small>(exemplo)</small></p>)}
          <p><a href={hrefGeral()} target="_blank" rel="noopener">WhatsApp</a></p>
        </div>
        <div className="rodape__aviso">
          <p>{rodape.aviso}</p>
          <p className="rodape__creditos">
            Fotos de apoio do Unsplash (Unsplash License): {autores.join(', ')}. Fontes Bodoni Moda e Plus Jakarta Sans (SIL OFL).
          </p>
          <p>Site feito pela <a href="https://alcav.vercel.app" target="_blank" rel="noopener">Alcavo</a>.</p>
        </div>
      </div>
    </footer>
  );
}
