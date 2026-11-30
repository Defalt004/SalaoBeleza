import Head from 'next/head';
import { SITE_NAME, SITE_URL } from '../src/config/site';
import Header from '../src/components/Header';
import Hero from '../src/components/Hero';
import HeroLight from '../src/components/HeroLight';
import Thread, { Laco } from '../src/components/Thread';
import Services from '../src/components/Services';
import Results from '../src/components/Results';
import Comparador from '../src/components/Comparador';
import { resultados, marcas } from '../src/content';
import LogoLoop from '../src/components/reactbits/LogoLoop';
import Brands from '../src/components/Brands';
import Reviews from '../src/components/Reviews';
import Space from '../src/components/Space';
import HowTo from '../src/components/HowTo';
import Faq from '../src/components/Faq';
import FinalCta from '../src/components/FinalCta';
import Footer from '../src/components/Footer';

const TITULO = `${SITE_NAME} · Salão de beleza em BH`;
const DESCRICAO = 'Salão de beleza em Belo Horizonte: corte, coloração e mechas, tratamentos, escova, manicure e sobrancelha. Marque pelo WhatsApp.';

export default function Home({ tier }) {
  return (
    <>
      <Head>
        <title>{TITULO}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={DESCRICAO} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        {/* URLs absolutas: o WhatsApp não resolve caminho relativo na prévia do link. */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={TITULO} />
        <meta property="og:description" content={DESCRICAO} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:image" content={`${SITE_URL}/share.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Fio de Luz, salão de beleza em BH: seu cabelo em outra luz." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITULO} />
        <meta name="twitter:description" content={DESCRICAO} />
        <meta name="twitter:image" content={`${SITE_URL}/share.jpg`} />
      </Head>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero>
          <HeroLight tier={tier} />
        </Hero>
        <Services />
        <Results comparador={<Comparador {...resultados.comparador} />} />
        <Brands
          loop={tier && tier !== 'estatico' ? (
            <div className="marcas-loop">
              <LogoLoop
                logos={marcas.itens.map((m) => ({ src: `/logos/${m.arquivo}`, alt: m.nome, width: Math.round(m.w / 3), height: 40 }))}
                speed={42}
                logoHeight={40}
                gap={72}
                pauseOnHover
                fadeOut
                fadeOutWidth={0.12}
                draggable={false}
                ariaLabel="Marcas que usamos"
              />
            </div>
          ) : null}
        />
        <Reviews />
        <Space />
        <HowTo />
        <Faq />
        <FinalCta laco={<Laco />} />
        <Thread tier={tier} />
      </main>
      <Footer />
    </>
  );
}
