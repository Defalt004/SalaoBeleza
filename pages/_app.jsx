// CSS global só aqui (importar CSS global num componente quebra o build na Vercel).
import '../src/styles/fonts.css';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import '../src/styles/sections.css';
import '../src/components/reactbits/LogoLoop.css';
import '../src/components/reactbits/PeekRating.css';
import '../src/styles/motion.css';
import { useEffect } from 'react';
import { useTier } from '../src/lib/useTier';
import { startMotion } from '../src/lib/motion';

export default function App({ Component, pageProps }) {
  const tier = useTier();
  useEffect(() => startMotion(tier).destroy, [tier]);
  return <Component {...pageProps} tier={tier} />;
}
