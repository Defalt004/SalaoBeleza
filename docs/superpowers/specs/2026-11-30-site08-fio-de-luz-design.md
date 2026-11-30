# Site08 · Fio de Luz: documento de design

Data: 2026-11-30 · Autor: Claude (brainstorming com o Nicolas) · Estado: **em revisão** (aguarda aprovação do Nicolas)

Leia junto: `../../../../CLAUDE.md` (raiz do ProjetoSite), `../../../../AGENTS.md`, `../../../../SEGURANCA-WEB.md` e a nota do vault `D:\Cerebro Nicolas\Conhecimento\Sites - Como o Site04 foi feito e como acelerar os próximos.md`. O site mais parecido em stack é o **Site07** (`../Site07/`), e o mais parecido em uso do React Bits é o **Site00** (`../Site00/`).

---

## 1. Intenção e o porquê

O Site08 é um site de **portfólio da Alcavo** (empresa do Nicolas que vende sites para negócios locais). O negócio é **fictício**: um salão de beleza feminino em Belo Horizonte chamado **Fio de Luz** (nome provisório; ver §11).

O Nicolas quer usar o site para mostrar a donos de salão o que a Alcavo entrega. Por isso ele precisa ser:

- **bonito e instigante**, capaz de **gerar desejo** na cliente de ir ao salão;
- **bem estruturado**, porque é peça de portfólio;
- **muito fluido** na rolagem e nas transições;
- forte em **prova social**: avaliações com o componente **Peek Rating** e, principalmente, **resultados**;
- capaz de mostrar **as marcas que o salão usa** num **Logo Loop**, com marcas brasileiras e algumas internacionais famosas.

**Posicionamento (palavras do Nicolas):** "um salão moderno de bairro, mas que também pode ser um salão de luxo, no qual qualquer mulher pode ir e se sentir uma mulher de luxo."

Na prática, o salão é perto e acessível, mas cada cliente é tratada como a mais importante do dia. O luxo aparece no **cuidado e no acabamento**, não no preço. O site nunca deve parecer caro e distante, nem simples demais.

**Ação principal:** marcar horário pelo **WhatsApp** (link `wa.me` com mensagem pronta, sem servidor e sem guardar dados).

## 2. Objetivos, não objetivos e antiobjetivos

**Objetivos**
1. A primeira tela emociona: o conceito "fio de luz" (§4) acontece no topo.
2. Resultados em destaque, com comparação de antes e depois guiada pela luz.
3. Avaliações com o Peek Rating e marcas com o Logo Loop.
4. Rolagem fluida (Lenis), entradas suaves ao descer, microinterações, versão estática completa e `prefers-reduced-motion`.
5. Nível mínimo de qualidade igual ao Site04, que é a régua do Nicolas.
6. Conversão simples: todo serviço tem um botão "Marcar" que abre o WhatsApp com a mensagem daquele serviço.

**Não objetivos**
- Agenda real, login, pagamento, formulário que envie dados a um servidor e painel administrativo.
- Cena 3D e three.js.
- Blog e várias páginas. É uma página única, mais a 404.

**Antiobjetivos** (o site fracassa se isso acontecer, mesmo funcionando)
- **Cara de template ou "feito por IA"**: formas geométricas genéricas, ícones de wireframe, tudo centralizado, mesmo layout repetido. O Nicolas reprovou exatamente isso nas peças da skill de imagens (ver §10).
- Apresentar o salão como real, ou inventar clientes, números e avaliações sem o rótulo de exemplo.
- Animação que trava no celular, ou conteúdo escondido sem JavaScript ou com movimento reduzido.
- Parecer caro e frio (luxo distante) ou barato.

## 3. Restrições

- **Regras do ProjetoSite** (`CLAUDE.md` e `AGENTS.md` da raiz):
  - Taste Skill, Transitions.dev (`transitions-dev` e `transitions-polish`) e React Bits são referências obrigatórias;
  - segurança pelo guia de Mayk Brito e pelo `SEGURANCA-WEB.md`;
  - teste em 390 px com toque e em 1440 px, com Playwright em `python -P`;
  - `prefers-reduced-motion` em tudo;
  - `CONTINUIDADE.md` e vault atualizados;
  - **só publicar quando o Nicolas pedir**, com prévia no Docker antes.
- **Docker Desktop:** o cliente está instalado, mas o daemon estava parado em 30/11/2026. Ele é necessário só antes de publicar.
- **Node:** a máquina tem Node 26 e os projetos pedem `22.x` (só gera um aviso `EBADENGINE`; no Site07 o build e os testes rodaram no 26).
- **Máquina sem GPU no headless:** os testes esperam condições, nunca tempo fixo. Esse é mais um motivo para não usar WebGL.
- **CSP:** `wait_for_function` só na forma de função (`() => ...`).
- **Conteúdo fictício:** preços, avaliações, médias, números, horários e endereço levam o rótulo **"(exemplo)"** ou "Avaliação de exemplo". O rodapé diz "Projeto conceitual de portfólio da Alcavo. Salão fictício."

## 4. Conceito de animação: "o fio de luz" (decisão do Nicolas)

O Nicolas escolheu combinar dois conceitos que viu em mockup: **A, "a luz que revela"**, e **C, "o fio de seda"**.

1. **Topo (hero):**
   - Uma foto grande mostra uma mulher de cabelo ondulado com mechas. A foto começa **opaca**: dessaturada, mais escura e sem brilho.
   - Conforme a pessoa **rola**, uma **faixa de luz quente** atravessa a foto, de diagonal e com leve desfoque, da esquerda para a direita. Por onde ela passa, a foto aparece com cor e brilho.
   - Quando a luz chega à borda, ela **vira um fio champanhe** em forma de mecha ondulada, que começa a se desenhar.
2. **O fio desce pela página junto com a rolagem**, como uma costura. Ele é um único traço SVG que atravessa as seções e se desenha (`stroke-dashoffset`) conforme o progresso da página. Cada seção aparece com sua entrada suave quando o fio "encosta" nela.
3. **Resultados:** o fio volta a ser a faixa de luz. Na comparação de antes e depois, a cliente **arrasta o dedo ou o mouse** (e também pode usar o teclado), e a luz revela o "depois".
4. **Final:** o fio termina fazendo um **laço** em volta do botão do WhatsApp da chamada final.

**Decisões de comportamento do hero** (tomadas por mim após a revisão do builder):
- **Hero fixo (pinned) enquanto a luz passa.** O hero fica preso na tela por um trecho de rolagem extra de cerca de 80% da altura da janela (ajustável). O `light.js` mapeia esse trecho para 0 a 1. O fio do `thread.js` começa quando o hero se solta. Os testes de salto (âncora, End, recarregar) partem desse mapeamento. O hero continua com altura de uma tela no celular; o trecho fixo é rolagem extra, não altura do conteúdo.
- **Entrada automática curta ao carregar.** Ao abrir, a luz entra sozinha até cerca de 30% da travessia em ~1,2 s e para, para a primeira tela já emocionar. Depois a rolagem assume. A regra é `revelado = max(entrada, rolagem)` enquanto a entrada não terminou; depois manda só a rolagem (subir até o topo volta aos 30%, não ao opaco total). Sem a entrada (movimento reduzido ou nível estático), a foto já aparece revelada.

**Arquitetura do movimento** (reaproveitada do Site04 e do Site07):
- **Estado puro:** uma função recebe o progresso (0 a 1) e devolve o estado. No hero, a posição da luz, a máscara e o início do fio. Na página, o comprimento desenhado do fio. Fica testável em Node, reversível e imune a salto de rolagem (âncora, End, recarregar).
- O **ScrollTrigger** só entrega o progresso. O componente só desenha o estado e não acumula animação.
- A rolagem só se move por `scrollTo` de `src/lib/motion.js`, pelo Lenis; nunca use `window.scrollTo` solto.
- **Três níveis** (`completo`, `leve`, `estatico`), detectados pelo aparelho e forçados com `?tier=`:
  - `estatico` mostra a foto já revelada e o fio inteiro;
  - `leve` dispensa o desfoque da faixa e o desenho fino do fio no celular fraco.
- **Movimento reduzido ou sem JavaScript:** a foto aparece revelada, o fio fica desenhado e estático e todo o conteúdo fica visível.
- Animar só `transform`, `opacity`, `clip-path` ou máscara na luz, e `stroke-dashoffset` no fio. A exceção de propriedade é a máscara e o `clip-path` do hero; registrar.

## 5. Identidade visual (decisão do Nicolas: "1 + 3")

O Nicolas viu três versões em HTML (paleta A refinada, com tipografias diferentes) e escolheu **combinar a 1 (editorial de revista) com a 3 (calorosa de bairro)**. A referência viva é o mockup aprovado: `.superpowers/brainstorm/1543-1796052148/content/identidade-1e3-v2.html` (servido em `/files/` pelo servidor de mockups). Tudo nele é estudo; o site final segue este documento.

**Paleta** (tokens em `:root`):

| Token | Hex | Uso |
|---|---|---|
| `--tinta` | `#1F1517` | fundo escuro, texto principal no claro |
| `--tinta-2` | `#2C1F21` | superfícies no escuro |
| `--creme` | `#FBF6F1` | fundo claro e cartões |
| `--blush` | `#F1E1D9` | fundo de seção acolhedora |
| `--linho` | `#E8D6CC` | divisórias e bordas |
| `--rose` | `#B9705F` | detalhe e estrelas no claro; **não** como texto pequeno no creme (contraste de cerca de 3,6:1) |
| `--rose-esc` | `#8E4F42` | texto de destaque, links e botão no claro |
| `--champ` | `#D8B583` | **o fio**, palavras em itálico e estrelas **no escuro** |
| `--cinza` | `#6E5A55` | texto secundário (conferir 4,5:1; no blush pode precisar escurecer) |

**Tipografia**
- Títulos: **Bodoni Moda**, peso 400, com a palavra-chave em **itálico**. No escuro o itálico vai em champanhe, no claro em rosé escuro.
- Texto, botões e interface: **Plus Jakarta Sans** (400, 500 e 600).
- As duas são do Google Fonts (OFL). **Hospedar os arquivos** em `public/fonts` (woff2, subconjunto latino), sem Google Fonts em execução, como no Site05 e no Site07, por causa da CSP.

**Linguagem visual**
- **Escuro só nos momentos fortes:** hero, resultados e chamada final. O resto alterna **blush e creme** (o calor da versão 3).
- Selo ("kicker") em pílula arredondada, por exemplo "✦ Salão de beleza em BH".
- Botões em pílula. No escuro o botão é creme com texto tinta; no claro é rosé escuro com texto branco. Hover sobe 2 px com sombra suave.
- Foto do hero com curva grande no canto inferior esquerdo. Cartões de serviço com cantos de 22 px, foto em cima e texto embaixo.
- Nada de formas geométricas soltas. O único motivo gráfico da marca é **o fio**.
- Todas as fontes, cores e pares diferem dos sites anteriores (ver o mapa do portfólio no vault).

## 6. Estrutura da página (ordem e conteúdo)

Proposta minha, aprovada em conversa: serviços e cidade confirmados pelo Nicolas; o resto fica para o builder ajustar com bom senso.

1. **Cabeçalho:** marca "Fio de Luz" em Bodoni, links (Serviços, Resultados, Marcas, Avaliações, Equipe, Dúvidas) e o botão "Marcar horário". Ele recolhe ao rolar para baixo e volta ao subir. No celular vira um menu (padrão `transitions-dev`). Um link "Pular para o conteúdo" vem antes.
2. **Hero (escuro):**
   - selo, título "Seu cabelo em *outra luz.*" e um texto curto;
   - botão "Marcar meu horário";
   - linha de prova: Peek Rating somente leitura com 4,9, rótulo "(exemplo)" e "Seg a sáb";
   - foto com a luz que revela (§4).
3. **Serviços (blush):** seis cartões com foto, nome, frase curta, "a partir de R$ X (exemplo)" e o botão "Marcar este serviço". Cada botão abre o WhatsApp com a mensagem do serviço. Os serviços são os confirmados pelo Nicolas:
   1. Corte;
   2. Coloração e mechas (loiros);
   3. Tratamentos (hidratação e reconstrução);
   4. Escova e penteado;
   5. Manicure;
   6. Sobrancelha.
4. **Resultados (escuro, o destaque):**
   - **comparador de antes e depois com a luz** (§4.3);
   - abaixo, uma **galeria de resultados** com seis a oito fotos de cabelos prontos (corte, loiro, morena iluminada, cachos, liso brilhante, penteado), com rótulo do serviço e "(exemplo)".
5. **Marcas (creme):** Logo Loop com os logos reais (§8), título "As marcas que cuidam do seu cabelo", pausa no hover e bordas com esmaecimento.
6. **Avaliações (blush):**
   - **nota média** com o Peek Rating somente leitura e "4,9 · 120 avaliações (exemplo)";
   - **quatro a seis cartões** de avaliação, cada um com Peek Rating somente leitura, frase, primeiro nome, serviço e "Avaliação de exemplo";
   - **"Como está seu cabelo hoje?"**: o Peek Rating **interativo** com rótulos por estrela (1 "pedindo socorro" até 5 "só manutenção"). A nota escolhida sugere um serviço e mostra o botão "Quero esse cuidado", que abre o WhatsApp com a mensagem pronta. É a microinteração que dá uso real ao componente sem fingir que coleta avaliação.
7. **O espaço e a equipe (creme):** duas ou três fotos do ambiente e três profissionais fictícios, com nome, especialidade e "(exemplo)". **Sem rosto** (decisão minha): fotos de mãos trabalhando, de costas ou de ferramentas, para não pôr o rosto de uma pessoa real de banco de imagens com nome inventado.
8. **Como marcar (blush):** três passos (escolha o serviço, chame no WhatsApp, venha relaxar), horário de funcionamento "(exemplo)" e bairro de BH sem número.
9. **Dúvidas (creme):** accordion (`transitions-dev`) com seis a oito perguntas (preço, duração, estacionamento, formas de pagamento, teste de mecha, atraso, crianças).
10. **Chamada final (escuro):** frase grande ("Hoje é o seu dia de luz." ou similar) e o botão do WhatsApp com o **laço do fio**.
11. **Rodapé:**
    - marca, endereço de bairro (exemplo), horário e link do WhatsApp;
    - créditos das fotos (autor e licença);
    - nota "Projeto conceitual de portfólio da Alcavo. Salão fictício; preços, avaliações e números são exemplos. Os logos são marcas de seus donos e não indicam parceria.";
    - link para a Alcavo.

## 7. Componentes do React Bits

Instalar a variante **JS + CSS** (o projeto é JavaScript com CSS puro), copiada para `src/components/reactbits/`. A licença (MIT + Commons Clause) e a lista de componentes e modificações vão em `LICENSES/react-bits.md`, como no Site00. **CSS global só em `pages/_app.jsx`**: mover para lá os `import` de `.css` dos componentes.

Obrigatórios (pedidos pelo Nicolas):
- **Logo Loop:** https://reactbits.dev/animations/logo-loop. Marquee contínuo com pausa no hover. Conferir as props no código-fonte do repositório `DavidHDev/react-bits`, porque a página não mostra as props sem JavaScript. Com movimento reduzido, mostrar os logos parados numa grade.
- **Peek Rating:** https://reactbits.dev/micro/peek-rating. Código em `src/content/Micro/PeekRating/` do repositório.
  - **Props:** `value`, `defaultValue`, `onChange`, `onPreview`, `count`, `shape` (`star`, `heart` ou `bolt`), `labels`, `activeColor`, `idleColor`, `tipColor`, `tipTextColor`, `size`, `lift`, `magnify`, `riseDuration`, `popScale`, `showTip`, `allowClear`, `readOnly`, `disabled`, `ariaLabel` e `className`.
  - **Comportamento:** as estrelas sobem em onda até o ponteiro e dão um "pop" ao clicar. Funciona com teclado (setas, Home, End, Delete) e toque, e respeita o movimento reduzido.
  - **Dependências:** `@hugeicons/react` e `@hugeicons/core-free-icons`. Avaliar trocar o ícone por um SVG próprio (prop `icon`) para não puxar o pacote de ícones; decisão do builder, registrar.
  - **Cores:** `activeColor` é `--champ` no escuro e `--rose` no claro.

Sugeridos (escolha final do builder, sempre adaptados à identidade; máximo de 2 ou 3 a mais, porque credibilidade pesa mais que efeito):
- Entrada de texto do título do hero, por exemplo **BlurText** ou **SplitText**, discreta e sem atrasar o primeiro quadro.
- Para a galeria de resultados, um componente de grade ou carrossel de fotos do React Bits que combine com a fluidez, ou CSS próprio.
- Uma microinteração do diretório `Micro` para os botões do WhatsApp, se ficar elegante.

## 8. Marcas do Logo Loop (decisão do Nicolas: logos reais)

O Nicolas decidiu usar os **logos reais** das marcas, sabendo do risco de marca registrada: "se der algum b.o eu removo depois". Registre isso como decisão dele no `CONTINUIDADE.md` e no vault. O rodapé traz a nota "marcas de seus donos, sem parceria".

- **Brasileiras (maioria):** Truss, Braé, Cadiveu Professional, Lowell, Amend, mais Risqué e Impala (esmaltes, para a manicure).
- **Internacionais famosas:** L'Oréal Professionnel, Kérastase e Wella Professionals.
- **Fonte dos logos:** SVG oficial do site ou press kit da marca, ou o Wikimedia Commons. Registre a origem de cada um em `public/logos/FONTES.md`.
- **Aparência:** monocromáticos na cor `--tinta` (ou creme no escuro), com altura uniforme e otimizados com SVGO.
- Se o SVG de alguma marca não for encontrado com qualidade, troque a marca por outra da mesma categoria e registre.

## 9. Fotos (decisão do Nicolas)

O Nicolas autorizou **pegar exemplos de cortes e cabelos de salão**.

**Fontes**
- Fotos com **licença livre de uso comercial**:
  - Unsplash License: só fotos gratuitas, **nunca Unsplash+**;
  - Pexels;
  - Wikimedia Commons com CC0, CC BY ou CC BY-SA.
- Nenhuma licença NC. Registre autor, link e licença de cada foto em `public/img/CREDITOS.md` e no rodapé.
- **Nunca apresentar trabalho de outro salão como deste:** toda foto de resultado leva "(exemplo)".

**Já baixadas e aprovadas no mockup** (Unsplash, em `.superpowers/brainstorm/1543-1796052148/content/f1.jpg` até `f8.jpg`; baixar de novo em resolução maior para o site):

| Arquivo | Foto | Uso |
|---|---|---|
| f2 | ondulado com mechas, Ramón Benitez, `unsplash.com/photos/netaAK35IUc` | **foto do hero** |
| f1 | liso brilhante, masiha Olfi, `unsplash.com/photos/CxsH6E9lqCo` | tratamentos |
| f6 | loiro visto de costas, Lera Kogan, `unsplash.com/photos/CIrRI0ujiRo` | mechas |
| f3 | escova, Adam Winger, `unsplash.com/photos/FkAZqQJTbXM` | escova |
| f4 | lavatório, Lindsay Cash, `unsplash.com/photos/Md_DhaFsnCQ` | o espaço |
| f5 | aplicação no loiro, Yovanka Loria Salon, `unsplash.com/photos/ofa5X21-Z2c` | resultados |
| f7 | salão moderno, Barney Goodman, `unsplash.com/photos/_Fy7Kq0w6OI` | o espaço; a foto está em preto e branco |
| f8 | cadeiras de salão, Guilherme Petri, `unsplash.com/photos/PtOfbGkU3uI` | reserva |

**Antes e depois**
- Pares reais da mesma pessoa com licença livre são raros. **Decisão do Nicolas (30/11/2026: "sim")**: o comparador usa a **mesma foto de resultado**, com o "antes" simulado pelo mesmo tratamento opaco do hero (dessaturado, sem brilho, levemente frisado se possível só com filtros).
- O rótulo visível é **"Simulação ilustrativa"**.
- Se o builder encontrar pares reais de antes e depois com licença livre, use-os com "(exemplo)" e prefira-os.

**Tratamento**
- Gerar AVIF ou WebP responsivos (`srcset`, 640, 1024, 1600 e 2400 px), com nitidez preservada.
- A foto do hero precisa de pelo menos 2400 px no lado maior (Unsplash permite `w=2400`).
- Ferramenta à escolha do builder (sharp ou Pillow), **sem a skill `carrossel-marketing`** (§10).
- Cache imutável em `/img` e `/fonts`: ao trocar um arquivo, mudar o nome.

**Imagem de compartilhamento**
- `public/share.jpg` (1200×630), montada em HTML ou CSS (o próprio hero renderizado) e capturada pelo Playwright.
- `og:image` com URL absoluta.

## 10. Proibição da skill de imagens (decisão do Nicolas)

O Nicolas viu as três direções de marca geradas pela skill `carrossel-marketing` e as reprovou ("estão uma merda, todas amadoras... não usa essa skill de criar imagens").

**No Site08 não use a `carrossel-marketing`** (`nova_marca.py`, `lote.py`, FigCraft, PhotoCraft). Esta é a "ordem expressa do Nicolas" que a regra global de imagens prevê. A identidade e as imagens se resolvem no próprio design web.

As peças geradas ficaram em `D:\Claude Projetos\Edicaoimagens\clientes\fio-de-luz\` e **não** devem ser usadas.

## 11. Nome, endereço e dados

- **Nome provisório:** **Fio de Luz**. Busca na web em 30/11/2026 sem salão com esse nome em BH. Registrar a busca em `names.json`, como no Site07. O Nicolas pode trocar.
- **Bairro:** um bairro de BH sem número na rua (regra da Taste Skill), por exemplo Santa Tereza ou Prado; decisão do builder.
- **WhatsApp:** número placeholder `5500000000000` em um só lugar (`src/config/site.js`). Gerar o link por uma função pura (`src/lib/whatsapp.js`) testada, com mensagem por serviço e por nota do "Como está seu cabelo hoje?".
- **Endereço do site:** provisório `https://site08-fio-de-luz.vercel.app`. Fica em `SITE_URL` em `src/config/site.js` e alimenta `og:url`, canonical, `robots.txt` e `sitemap.xml`.
- **Indexação:** sem `noindex` (portfólio público, como o Site07). Confirmar com o Nicolas antes de publicar.

## 12. Conflitos com a Taste Skill (decisão do Nicolas)

Decidido antes de construir, seguindo o que o Nicolas já decidiu no Alcavo, no Site04 e no Site07, e confirmado nesta conversa:

- **Entradas ao rolar** (`scroll-reveal`): **ficam**. É o padrão "transições de descida" do Nicolas.
- **Luz e fio controlados pela rolagem** (`pinned`, `effect-kind` etc.): **ficam**. É o conceito.
- **Grade do kit da Taste Skill:** **não adotar**.

Rodar o gate da Taste Skill (`--kind place` ou `service`, a classificar), **corrigir o que for de implementação** (contraste, foco, títulos com substantivo, ação em cada item com preço, hero com altura de uma tela no celular) e registrar os conflitos acima como decisões do Nicolas, sem mascará-los com waivers. Ver a nota do vault `Sites - Gate da Taste Skill e conflitos com o padrão do Nicolas.md`.

## 13. Abordagens consideradas (decisão do Nicolas: 1)

1. **Next estático com a luz e o fio em CSS e SVG.** Next 16.4.6 (Pages Router, JavaScript, CSS puro, exportação para `dist/`), React 19.3, GSAP 3.15 (ScrollTrigger) e Lenis 1.3.27, como no Site07. A luz é feita com duas camadas da foto e uma máscara em movimento; o fio é um SVG desenhado pela rolagem. **Escolhida:** é leve no celular, testável sem GPU, reaproveita o kit e deixa o React Bits entrar direto.
2. **A mesma base, com a luz do hero em WebGL** (brilho real sobre os fios). Teria mais impacto, mas exige níveis, reserva e testes lentos sem GPU, que é o que mais atrasou o Site04. Ficou como evolução opcional, trocando só o hero.
3. **HTML, CSS e JavaScript puros.** Descartada, porque o React Bits só roda em React.

## 14. Como fica a casa (estrutura sugerida)

Copiar do Site07 e do Site04 o que serve, e adaptar:

- `package.json`: scripts `dev`, `build` (`next build --webpack`), `start` (`node scripts/serve.mjs`), `fresh` (build, matar a porta e subir), `test` (`node --test tests/`), e `engines.node` `22.x`.
- **Porta local: 4183.** As portas 4178 a 4181 e a 4190 já são usadas por outros sites. No Docker, a 8089.
- `pages/_app.jsx` (todo o CSS global), `pages/_document.jsx` (`lang="pt-BR"`), `pages/index.jsx` (metadados og/twitter/canonical) e `pages/404.jsx`.
- `src/content.js` (todos os textos e dados), `src/config/site.js` (`SITE_URL` e `WHATSAPP_NUMBER`).
- `src/lib/`:
  - `light.js`: estado puro do hero (progresso para posição da luz, máscara e início do fio);
  - `thread.js`: estado puro do fio (progresso da página para o comprimento desenhado, e os pontos de encosto das seções);
  - `whatsapp.js`;
  - `rating.js`: nota para serviço sugerido e mensagem;
  - `tier.js` e `useTier.js`;
  - `motion.js`: Lenis, ScrollTrigger, revelações e `scrollTo`.
- `src/components/`: Header, Hero, Services, Results (comparador e galeria), Brands, Reviews, Space, HowTo, Faq, FinalCta, Footer e `reactbits/`.
- `src/styles/`: `fonts.css`, `tokens.css`, `base.css`, `sections.css` e `motion.css`. Toda animação fica sob `html[data-motion="on"]`.
- `scripts/serve.mjs`: servidor local com os **mesmos cabeçalhos** do `vercel.json`. Também `scripts/shot.py` (ou `tests-browser/shot.py`).
- `vercel.json`:
  - `"framework": null`, `buildCommand`, `outputDirectory: "dist"`;
  - CSP e cabeçalhos (`nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy` sem câmera nem microfone);
  - **nunca** `"framework": "nextjs"`.
- `Dockerfile` e `docker/nginx.conf`, que servem o `dist/` com os mesmos cabeçalhos.
- `tests/`: lógica pura (`light`, `thread`, `whatsapp`, `rating`, `tier`).
- `tests-browser/`: Playwright com `helpers.py`, `check()` e `page_at(browser, largura, "?tier=...")`.
- `CLAUDE.md`, `AGENTS.md` (se útil), `CONTINUIDADE.md`, `README.md`, `names.json`, `LICENSES/`, `docs/seguranca-site08.md` e `.gitignore` (com `node_modules`, `dist`, `.superpowers/`, `shots/` e `.next`).
- Git local na pasta `Site08/`. **Sem remoto e sem push** até o Nicolas pedir.

## 15. Verificação (o que "pronto" significa)

- `npm test` com a lógica pura passando, e TDD nas funções de estado.
- Testes de navegador em 1440 e 390 px (com toque), em `?tier=completo`, `leve` e `estatico`, com movimento reduzido e sem JavaScript. Eles conferem:
  - a luz revela ao rolar e volta ao subir;
  - o fio se desenha e chega ao laço;
  - o comparador funciona com arrasto, toque e teclado;
  - o Logo Loop corre e pausa;
  - o Peek Rating interativo sugere um serviço e o link `wa.me` sai certo;
  - o accordion abre e fecha;
  - o menu do celular funciona;
  - as fotos carregam;
  - o console não tem erros.
- Capturas por seção em 1440 e 390 px e uma folha de contato da página. **Olhar as imagens** a cada etapa visual.
- Passada da `transitions-polish` nas durações e curvas, e o gate da Taste Skill (§12).
- Segurança:
  - `npm audit --omit=dev`;
  - nenhum `.map` no `dist/`;
  - cabeçalhos iguais no servidor local, no `vercel.json` e no nginx;
  - varredura de segredos.
- **Revisão independente** (subagente revisor) antes de mostrar o resultado ao Nicolas e depois dos tratadores de evento (resize, teclado do celular, foco).
- `CONTINUIDADE.md` e vault (`Projetos/Site08/`: hub, decisões, pendências e conversa) atualizados. Hoje o projeto ainda não existe no vault; criar.

## 16. O que fica para o builder

- Textos finais (tom: próximo, elegante, sem clichê de salão; segunda pessoa, "você").
- Os componentes sugeridos do React Bits além dos obrigatórios.
- Duração e curva de cada animação (pelos tokens da `transitions-dev` e da `transitions-polish`).
- O desenho exato do caminho do fio e do laço.
- O bairro, os nomes da equipe, as perguntas do FAQ e os preços de exemplo.
- Trocar uma marca do Logo Loop se não houver SVG com qualidade.

## 17. Decisões tomadas por mim, para o Nicolas conferir

1. **Nome provisório** "Fio de Luz".
2. ~~Antes e depois como simulação~~: **aprovado pelo Nicolas** em 30/11/2026 (agora é decisão dele, §9).
3. **Peek Rating interativo** em "Como está seu cabelo hoje?", que sugere um serviço e leva ao WhatsApp.
4. **Lista de marcas** do Logo Loop (§8).
5. **Ordem das seções** (§6).
6. **Porta 4183** e Docker na porta 8089.
7. **Hero fixo** durante a travessia da luz, com trecho extra de cerca de 80% da janela (§4).
8. **Entrada automática** da luz até cerca de 30% ao carregar (§4).
9. **Equipe sem rosto**, com mãos, costas e ferramentas (§6.7).
