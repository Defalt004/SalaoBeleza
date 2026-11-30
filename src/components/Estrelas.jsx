// Estrelas somente leitura (versão estática; o Peek Rating entra por cima quando há movimento).
export const ESTRELA = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z';

export default function Estrelas({ nota = 5, tamanho = 18, className = '' }) {
  return (
    <span className={`estrelas ${className}`} role="img" aria-label={`Nota ${nota} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={tamanho} height={tamanho} viewBox="0 0 24 24" aria-hidden="true" className={n <= nota ? 'cheia' : 'vazia'}>
          <path d={ESTRELA} />
        </svg>
      ))}
    </span>
  );
}
