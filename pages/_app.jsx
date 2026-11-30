// CSS global só aqui (importar CSS global num componente quebra o build na Vercel).
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
