import { srcset, src } from '../fotos';

// Foto responsiva (AVIF com reserva WebP). `sizes` diz ao navegador a largura de exibição.
export default function Foto({ slug, alt, sizes = '100vw', className, imgClassName, loading = 'lazy', fetchPriority, ...rest }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset(slug, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(slug, 'webp')} sizes={sizes} />
      <img className={imgClassName} src={src(slug)} alt={alt} loading={loading} decoding="async" fetchPriority={fetchPriority} {...rest} />
    </picture>
  );
}
