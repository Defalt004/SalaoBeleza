import PeekRating from './reactbits/PeekRating';

// Estrelas somente leitura (Peek Rating). `escuro`: champanhe sobre tinta; senão rosé sobre claro.
export default function Nota({ nota = 5, tamanho = 18, escuro = false }) {
  return (
    <PeekRating
      readOnly
      value={nota}
      size={tamanho}
      lift={0}
      activeColor={escuro ? '#D8B583' : '#B9705F'}
      idleColor={escuro ? '#4A3A3C' : '#E8D6CC'}
      className="nota"
    />
  );
}
