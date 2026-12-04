<div align="center">

# Fio de Luz · Salão de Beleza

**Site de um salão em Belo Horizonte em que uma luz atravessa a foto do topo e, depois, um fio de seda desce costurando a página inteira.**

[![Ver o site](https://img.shields.io/badge/ver_o_site-site08--fio--de--luz.vercel.app-C9837A?style=for-the-badge)](https://site08-fio-de-luz.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?logo=greensock&logoColor=000)
![Lenis](https://img.shields.io/badge/Lenis-smooth_scroll-111)
![React Bits](https://img.shields.io/badge/React_Bits-componentes-5227FF)
![Docker](https://img.shields.io/badge/Docker-nginx-2496ED?logo=docker&logoColor=fff)
![Testes](https://img.shields.io/badge/testes-Node_+_Playwright-2EAD33?logo=playwright&logoColor=fff)

<img src="public/share.jpg" alt="Capa do site Fio de Luz em tons de blush e creme" width="820">

</div>

## O que é

Site de portfólio da Alcavo para um salão de beleza feminino fictício em Belo Horizonte.

**Conceito de animação: "o fio de luz"**, a combinação de duas ideias:

1. **A luz que revela.** O topo fica fixo por um trecho da rolagem enquanto uma faixa de luz passa pela foto e revela o cabelo.
2. **O fio de seda.** Quando o topo se solta, um fio começa a ser desenhado e desce pela página, ligando as seções até a chamada final.

## Seções e funcionalidades

- **Topo** com a luz que revela (`HeroLight.jsx`).
- **Resultados** com comparador de antes e depois (simulação ilustrativa).
- **Serviços**, **marcas**, **o espaço** e **avaliações** com estrelas.
- **Como agendar** e chamada para o WhatsApp com mensagem pronta.
- **Dúvidas frequentes**.
- **Três níveis de movimento** (completo, leve e estático); o conteúdo também aparece sem JavaScript.

## Destaques técnicos

- **Estado puro:** `src/lib/light.js` mapeia a rolagem do topo para a posição da luz e da máscara; `src/lib/thread.js` calcula quanto do fio está desenhado. As duas funções são testadas em Node e não quebram com salto de rolagem.
- Só `transform`, `opacity`, máscara e `stroke-dashoffset` são animados, para manter a fluidez.
- Identidade com escuro só nos momentos fortes (topo, resultados e chamada final) e blush e creme no resto.

## Como rodar

```bash
npm install
npm run fresh      # build + servidor em http://127.0.0.1:4183
```

### Com Docker

```bash
docker build -t fio-de-luz .
docker run --rm -d -p 8089:8080 fio-de-luz     # http://127.0.0.1:8089
```

## Como abrir no Windows

Dê dois cliques em `Abrir Fio de Luz.cmd`. O arquivo faz tudo sozinho:

1. confere se o Node.js 22 está instalado;
2. instala as dependências (`npm ci`) se a pasta `node_modules` não existir;
3. compila o site (`npm run build`) se a pasta `dist/` não existir;
4. sobe o servidor (`npm start`) e abre o navegador em `http://127.0.0.1:4183`.

Se a prévia já estiver rodando, ele só abre o navegador. Para recompilar depois de mudar o código, apague a pasta `dist/` ou rode `npm run build`. Se algo falhar, a janela mostra a mensagem em português e espera uma tecla antes de fechar.

## Como encerrar

Feche a janela do prompt que o `Abrir Fio de Luz.cmd` abriu, ou clique nela e pressione `Ctrl+C`. O servidor para e a porta 4183 fica livre. Fechar só a aba do navegador não encerra o servidor.

## CI

O workflow `.github/workflows/ci.yml` roda no GitHub Actions a cada push na `master` e `construcao` e em todo pull request: `npm ci`, `npm run build` e `npm test`, com Node 22 e cache do npm. O build vem antes dos testes porque parte deles confere os arquivos gerados pelo prebuild e o `dist/`. As ações estão fixadas por SHA de commit, o workflow só tem permissão de leitura (`contents: read`) e não usa segredos nem faz deploy. Os testes de navegador (Playwright) não rodam no CI; rode-os localmente.

## Testes

```bash
npm test                              # lógica
python -P tests-browser/run_all.py    # navegador: 1440 px, 390 px com toque, movimento reduzido e sem JavaScript
```

## Créditos

- Componentes do **React Bits** (MIT + Commons Clause), em `src/components/reactbits/`, com notas em `LICENSES/`.
- Fontes com licença em `LICENSES/fontes.md`. Fotos de bancos com licença livre, com créditos no site.

## Licença

O código está sob a [licença MIT](LICENSE). Componentes de terceiros, fotos e fontes mantêm as licenças próprias.
