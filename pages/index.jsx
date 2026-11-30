import Head from 'next/head';
import { SITE_NAME } from '../src/config/site';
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

export default function Home({ tier }) {
  return (
    <>
      <Head>
        <title>{`${SITE_NAME} · Salão de beleza em BH`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Salão de beleza em Belo Horizonte: corte, coloração e mechas, tratamentos, escova, manicure e sobrancelha. Marque pelo WhatsApp." />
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
