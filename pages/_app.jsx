// CSS global só aqui (importar CSS global num componente quebra o build na Vercel).
import '../src/styles/fonts.css';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import '../src/styles/sections.css';

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
