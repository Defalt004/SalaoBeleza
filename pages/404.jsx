import Head from 'next/head';

export default function NaoEncontrada() {
  return (
    <>
      <Head>
        <title>Página não encontrada · Fio de Luz</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main id="conteudo" className="pagina-404">
        <h1>Esta página não existe.</h1>
        <p><a href="/">Voltar para o Fio de Luz</a></p>
      </main>
    </>
  );
}
