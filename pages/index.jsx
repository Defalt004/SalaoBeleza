import Head from 'next/head';
import { SITE_NAME } from '../src/config/site';

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${SITE_NAME} · Salão de beleza em BH`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main id="conteudo" />
    </>
  );
}
