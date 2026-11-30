import { useState } from 'react';
import PeekRating from './reactbits/PeekRating';
import { ROTULOS, sugestao } from '../lib/rating';
import { whatsappUrl, hrefGeral } from '../lib/whatsapp';
import { WHATSAPP_NUMBER } from '../config/site';
import { avaliacoes } from '../content';

// "Como está seu cabelo hoje?": a nota sugere um cuidado e leva ao WhatsApp com a mensagem pronta.
// Não coleta avaliação nenhuma; a nota fica só no navegador.
export default function CabeloHoje() {
  const [nota, setNota] = useState(0);
  const s = sugestao(nota);
  return (
    <>
      <p className="cabelo-hoje__texto">{avaliacoes.perguntaTexto}</p>
      <PeekRating
        value={nota}
        onChange={setNota}
        labels={ROTULOS}
        size={40}
        activeColor="#B9705F"
        idleColor="#E8D6CC"
        tipColor="#1F1517"
        tipTextColor="#FBF6F1"
        ariaLabel="Como está seu cabelo hoje? De 1 (pedindo socorro) a 5 (só manutenção)"
        className="cabelo-hoje__estrelas"
      />
      <div className="cabelo-hoje__sugestao" data-sugestao={s ? '' : undefined} aria-live="polite">
        {s ? (
          <>
            <p><strong>{ROTULOS[nota - 1]}.</strong> {s.texto}</p>
            <a className="botao botao--rose" href={whatsappUrl(WHATSAPP_NUMBER, s.mensagem)} target="_blank" rel="noopener">
              Quero esse cuidado <span aria-hidden="true">→</span>
            </a>
          </>
        ) : (
          <a className="link-seta" href={hrefGeral()} target="_blank" rel="noopener">
            Ou conte pelo WhatsApp <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </>
  );
}
