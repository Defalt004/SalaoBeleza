// Título Bodoni com a palavra-chave em itálico (champanhe no escuro, rosé escuro no claro).
export default function Titulo({ as: Tag = 'h2', texto, destaque, className = '', id }) {
  return (
    <Tag className={`titulo ${className}`} id={id}>
      {texto} <em>{destaque}</em>
    </Tag>
  );
}

export function Selo({ children, className = '' }) {
  return <p className={`selo ${className}`}><span aria-hidden="true">✦</span> {children}</p>;
}
