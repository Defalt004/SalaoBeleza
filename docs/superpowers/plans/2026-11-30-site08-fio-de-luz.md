# Site08 · Fio de Luz: plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use `superpowers:subagent-driven-development` (recomendado) ou `superpowers:executing-plans` para executar este plano tarefa por tarefa. Os passos usam caixas (`- [ ]`) para acompanhamento.

**Objetivo:** construir o site de portfólio "Fio de Luz" (salão de beleza feminino fictício em BH): página única, conceito "fio de luz" guiado pela rolagem, prova social com Peek Rating, marcas com Logo Loop e conversão por WhatsApp.

**Arquitetura:**
- Next 16 com exportação estática para `dist/`.
- O movimento sai de funções puras de estado (`src/lib/*.js`, testadas em Node). O ScrollTrigger só entrega o progresso e os componentes só desenham o estado.
- A luz do topo é feita com duas camadas da mesma foto e uma máscara que corre. O fio é um traço SVG único desenhado pela rolagem.
- Três níveis de movimento (`completo`, `leve`, `estatico`), forçáveis com `?tier=`.

**Stack:**
- Next 16.4.6 (Pages Router, JavaScript, CSS puro), React 19.3.0, react-dom 19.3.0.
- gsap 3.15.1 (ScrollTrigger) e lenis 1.3.27.
- Componentes do React Bits na variante JS + CSS.
- Testes de lógica com `node --test`; testes de navegador com Playwright em Python (`python -P`).

**Spec:** `docs/superpowers/specs/2026-11-30-site08-fio-de-luz-design.md`. **Leia o spec inteiro antes da primeira tarefa.** Ele decide textos, cores, seções e o porquê, e este plano não repete o que está lá.

**Bases para copiar e adaptar** (não reinvente):
- **Site00** (`../Site00/`):
  - `scripts/serve.mjs`, `scripts/fresh.ps1`, `scripts/gen-vercel.mjs`, `scripts/gen-seo.mjs`;
  - `src/lib/csp.js`, `src/lib/useTier.js`, `src/lib/motion.js` (`scrollTo`, `lockScroll`, `startLenis`);
  - `tests-browser/helpers.py`, `shot.py`, `run_all.py`;
  - `docker/nginx.conf` e `Dockerfile`.
- **Site07** (`../Site07/`): `src/lib/motion.js` (Lenis com ScrollTrigger e `data-motion`), `src/styles/motion.css`, `vercel.json` e `names.json`.

## Restrições globais

- Responder e escrever textos em **PT-BR com acentuação correta**. Código e identificadores podem ficar em português, como nos outros sites.
- `engines.node: "22.x"`. A máquina tem Node 26: o aviso `EBADENGINE` é esperado e não bloqueia.
- **CSS global só em `pages/_app.jsx`**, inclusive o CSS dos componentes do React Bits. Importar CSS global num componente quebra o build na Vercel.
- `next.config.mjs`: `output: 'export'`, `distDir: 'dist'`, `images: { unoptimized: true }`, `productionBrowserSourceMaps: false`. O build usa `next build --webpack`.
- **Porta local 4183** (`npm run fresh`). **Docker na porta 8089**, contêiner `fio-de-luz`. Mexa só nele.
- Animar só `transform`, `opacity` e `translate`/`rotate`/`scale`. Exceções registradas: `clip-path` ou `mask-position` da luz do hero e `stroke-dashoffset` do fio.
- Toda animação fica sob `html[data-motion="on"]`, ligado por JavaScript só quando o nível não é `estatico` e não há movimento reduzido. **Sem JavaScript ou com movimento reduzido, tudo fica visível**: foto revelada, fio inteiro e estático.
- Mover a rolagem só por `scrollTo` de `src/lib/motion.js`; nunca `window.scrollTo` solto.
- Testes de navegador esperam **condições** (`page.wait_for_function("() => ...")`, sempre na forma de função por causa da CSP), nunca tempo fixo. Rode com `python -P`.
- **Depois de cada build, use `npm run fresh`**: um servidor antigo serve arquivos antigos.
- Dados fictícios levam "(exemplo)" ou "Avaliação de exemplo". O comparador leva "Simulação ilustrativa". A equipe aparece **sem rosto**.
- **Nunca use a skill `carrossel-marketing`** (decisão do Nicolas, spec §10). Fotos só com licença livre de uso comercial (Unsplash gratuita, sem Unsplash+; Pexels; Commons sem NC), registradas em `public/img/CREDITOS.md`.
- Fontes hospedadas em `public/fonts`: Bodoni Moda (400, 400 itálico) e Plus Jakarta Sans (400, 500, 600), em woff2. Sem Google Fonts em execução.
- Cabeçalhos de segurança **idênticos** em `vercel.json`, `scripts/serve.mjs` e `docker/nginx.conf`, gerados a partir de `src/lib/csp.js`.
- **Sem push e sem remoto.** Commit local pode. Publicar só quando o Nicolas pedir.
- `git add` com caminhos explícitos; commits com `-c user.name=Nicolas -c user.email=83559388+Defalt004@users.noreply.github.com`; mensagens terminam com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Os avisos de LF/CRLF são normais.
- Arquivos com muito texto: escreva com a ferramenta de escrita, não com heredoc.

## Foco da revisão

Casos que o spec implica e que podem pegar a cliente de verdade:

1. **Salto de rolagem no meio do topo fixo** (âncora do menu, tecla End, recarregar no meio): a luz e o fio mostram o estado da posição atual, sem animar de 0 nem travar. Teste na Tarefa 5.
2. **A altura da janela muda no celular** (barra de endereço, teclado, rotação): o topo fixo não joga a pessoa para o início nem para o fim. Mudança só de altura não recalcula o ponto de rolagem. Teste na Tarefa 5.
3. **Comparador no toque:** arrastar na horizontal move a luz sem prender a rolagem vertical da página (`touch-action: pan-y`). O teclado (setas, Home, End) funciona, com foco visível. Teste na Tarefa 7.
4. **Sem JavaScript ou com movimento reduzido:** a foto já aparece revelada, o fio fica desenhado e estático, o Logo Loop vira grade parada e nenhum conteúdo fica com `opacity: 0`. Teste nas Tarefas 4 e 8.
5. **Foto lenta ou que falha:** o topo não fica preto. O fundo tinta e o texto aparecem, e as duas camadas usam o mesmo `src`, para não haver flash entre opaca e colorida. Teste na Tarefa 5.

---

### Tarefa 1: Esqueleto e kit de verificação

**Arquivos:**
- Criar:
  - `package.json`, `next.config.mjs`, `jsconfig.json`;
  - `pages/_app.jsx`, `pages/_document.jsx`, `pages/index.jsx` (página vazia por enquanto, com `<main id="conteudo">`), `pages/404.jsx`;
  - `src/config/site.js`, `src/lib/csp.js`;
  - `scripts/serve.mjs`, `scripts/fresh.ps1`, `scripts/gen-vercel.mjs`, `scripts/gen-seo.mjs`;
  - `Dockerfile`, `docker/nginx.conf`;
  - `tests-browser/helpers.py`, `tests-browser/shot.py`, `tests-browser/run_all.py`, `tests-browser/test_smoke.py`;
  - `CLAUDE.md`, `README.md`.
- Modificar: `.gitignore` (já existe; acrescente `.next/` se faltar) e `CONTINUIDADE.md` (já existe, com as decisões do planejamento; acrescente uma entrada, não apague nada).

**Interfaces:**
- Produz:
  - `src/config/site.js` exporta `SITE_URL = 'https://site08-fio-de-luz.vercel.app'`, `WHATSAPP_NUMBER = '5500000000000'` e `SITE_NAME = 'Fio de Luz'`;
  - `src/lib/csp.js` exporta `CSP` (string) e `SECURITY_HEADERS` (array `{key, value}`);
  - `npm run fresh` compila e serve em `http://127.0.0.1:4183`;
  - `helpers.py` com `BASE` (variável `FIO_TEST_URL`, padrão `http://127.0.0.1:4183`), `page_at(browser, width, query="")`, `check(nome, ok, detalhe="")` e `finish()`.

- [ ] **Passo 1:** copie e adapte as bases do Site00 listadas no cabeçalho:
  - porta 4183;
  - variável de ambiente `FIO_TEST_URL`;
  - nome do contêiner `fio-de-luz`;
  - no `package.json`, os scripts `dev`, `prebuild` (`node scripts/gen-vercel.mjs && node scripts/gen-seo.mjs`), `build` (`next build --webpack`), `start`, `test` (`node --test "tests/*.test.mjs"`) e `fresh`;
  - as dependências fixas da Stack (`npm install`).

  A CSP permite `default-src 'self'`, imagens de `'self' data:`, fontes de `'self'`, sem `unsafe-eval`, e `frame-ancestors 'none'`. O `Permissions-Policy` vale `camera=(), microphone=(), geolocation=()`.
- [ ] **Passo 2:** escreva `tests-browser/test_smoke.py`. Ele abre a página em 1440 e 390 px e checa:
  - `status == 200`;
  - `html[lang] == "pt-BR"`;
  - nenhum `pageerror`;
  - a resposta tem `content-security-policy` e `x-content-type-options: nosniff`;
  - `/.git/HEAD` devolve 404.
- [ ] **Passo 3:** rode `npm run fresh` e depois `python -P tests-browser/test_smoke.py`. Resultado esperado: todos os `PASS`.
- [ ] **Passo 4:** `CLAUDE.md` do site no molde do `Site07/CLAUDE.md`: o que é, stack, comandos, regras de código, a proibição da skill de imagens e a porta. `CONTINUIDADE.md` com o estado e uma entrada datada.
- [ ] **Passo 5:** commit, `chore: esqueleto do Site08 e kit de verificação`.

### Tarefa 2: Estado puro da luz e do fio

**Arquivos:**
- Criar: `src/lib/light.js`, `src/lib/thread.js`.
- Teste: `tests/light.test.mjs`, `tests/thread.test.mjs`.

**Interfaces (produz):**
- `light.js`:
  - `INTRO_ATE = 0.3`;
  - `revealProgress({ intro, scroll, introDone }) -> number`, de 0 a 1;
  - `lightState(p) -> { reveal, beamX, beamOpacity, heroThread }`.
- `thread.js`:
  - `threadDrawn({ scrollY, viewportH, pathTop, pathHeight }) -> number`, de 0 a 1;
  - `yToLength(y, samples) -> number`, onde `samples` é `[{ y, len }]` em ordem crescente de `y`.
- `clamp01(x)` é exportado de `light.js` e reutilizado.

- [ ] **Passo 1: testes que falham.**
```js
// tests/light.test.mjs
assert.equal(revealProgress({ intro: 0, scroll: 0, introDone: false }), 0);
assert.equal(revealProgress({ intro: 0.5, scroll: 0, introDone: false }), 0.15);
assert.equal(revealProgress({ intro: 1, scroll: 0, introDone: true }), 0.3);
assert.equal(revealProgress({ intro: 1, scroll: 1, introDone: true }), 1);
assert.ok(Math.abs(revealProgress({ intro: 0.2, scroll: 0.5, introDone: false }) - 0.65) < 1e-9);
const perto = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`); // ponto flutuante
const s0 = lightState(0), s1 = lightState(1);
perto(s0.reveal, 0); perto(s0.beamX, -0.1); perto(s0.beamOpacity, 0); perto(s0.heroThread, 0);
perto(s1.reveal, 1); perto(s1.beamX, 1.1); perto(s1.beamOpacity, 0); perto(s1.heroThread, 1);
assert.equal(lightState(0.5).beamOpacity, 1);
perto(lightState(0.925).heroThread, 0.5);
assert.deepEqual(lightState(-3), lightState(0));     // fora da faixa: prende
assert.deepEqual(lightState(NaN), lightState(0));
// tests/thread.test.mjs
assert.equal(threadDrawn({ scrollY: 0, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 0);
assert.equal(threadDrawn({ scrollY: 1520, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 0.25); // ponta a 60% da janela
assert.equal(threadDrawn({ scrollY: 99999, viewportH: 800, pathTop: 1000, pathHeight: 4000 }), 1);
const s = [{ y: 0, len: 0 }, { y: 100, len: 300 }, { y: 200, len: 400 }];
assert.equal(yToLength(50, s), 150); assert.equal(yToLength(150, s), 350);
assert.equal(yToLength(-5, s), 0); assert.equal(yToLength(999, s), 400);
```
- [ ] **Passo 2:** `npm test` deve FALHAR (módulo inexistente).
- [ ] **Passo 3:** implemente as funções. As regras são:
  - **`revealProgress`:**
    - com `introDone`, devolve `INTRO_ATE + (1 - INTRO_ATE) * scroll`;
    - sem ele, devolve `max(INTRO_ATE * intro, scroll > 0 ? INTRO_ATE + (1 - INTRO_ATE) * scroll : 0)`.
  - **`lightState`:**
    - `reveal = p` e `beamX = -0.1 + 1.2 * p`;
    - `beamOpacity` é 1 dentro de (0, 1) e 0 nas pontas;
    - `heroThread = clamp01((p - 0.85) / 0.15)`.
  - **`threadDrawn`:** devolve `clamp01((scrollY + 0.6 * viewportH - pathTop) / pathHeight)`.
  - **`yToLength`:** interpolação linear entre as amostras, presa nas pontas.
  - **Entradas inválidas** (`NaN` e `undefined`) viram 0.
- [ ] **Passo 4:** `npm test` deve PASSAR.
- [ ] **Passo 5:** commit, `feat: estado puro da luz e do fio`.

### Tarefa 3: Estado puro de WhatsApp, sugestão por nota, comparador e nível

**Arquivos:**
- Criar: `src/lib/whatsapp.js`, `src/lib/rating.js`, `src/lib/compare.js`, `src/lib/tier.js`, `src/lib/useTier.js` (adaptado do Site00).
- Teste: `tests/whatsapp.test.mjs`, `tests/rating.test.mjs`, `tests/compare.test.mjs`, `tests/tier.test.mjs`.

**Interfaces (produz):**
- `whatsapp.js`:
  - `whatsappUrl(number, text) -> string`;
  - `mensagemServico(nome) -> string`;
  - `mensagemGeral() -> string`;
  - `hrefServico(nome) -> string` e `hrefGeral() -> string`, que já usam `WHATSAPP_NUMBER`.
- `rating.js`:
  - `ROTULOS` (5 strings);
  - `sugestao(nota) -> { servico, texto, mensagem } | null`.
- `compare.js`:
  - `clampSplit(x) -> number`, de 0 a 1;
  - `nextSplit(atual, tecla) -> number`.
- `tier.js`: `pickTier({ reduceMotion, lowMemory, saveData }) -> 'completo' | 'leve' | 'estatico'`.
- `useTier.js`:
  - `TIERS`, `forcedTier()`, `resolveTier()` e `useTier()`;
  - o nível também vai para `document.documentElement.dataset.tier`;
  - **não** precisa da checagem de WebGL do Site00.

- [ ] **Passo 1: testes que falham.**
```js
assert.equal(whatsappUrl('55 (31) 9999-0000', 'Olá & oi'), 'https://wa.me/5531999990000?text=Ol%C3%A1%20%26%20oi');
assert.equal(mensagemServico('Coloração e mechas'), 'Olá! Vi o site do Fio de Luz e quero marcar Coloração e mechas. Quais horários vocês têm?');
assert.equal(mensagemGeral(), 'Olá! Vi o site do Fio de Luz e quero marcar um horário. Quais horários vocês têm?');
assert.deepEqual(ROTULOS, ['Pedindo socorro', 'Sem brilho', 'Pode melhorar', 'Quase lá', 'Só manutenção']);
assert.equal(sugestao(1).servico, 'Tratamentos');   // reconstrução
assert.equal(sugestao(2).servico, 'Tratamentos');   // hidratação
assert.equal(sugestao(3).servico, 'Corte');
assert.equal(sugestao(4).servico, 'Escova e penteado');
assert.equal(sugestao(5).servico, 'Corte');         // manutenção
assert.match(sugestao(1).mensagem, /^Olá! Vi o site do Fio de Luz/);
assert.equal(sugestao(0), null); assert.equal(sugestao(6), null); assert.equal(sugestao('x'), null);
assert.equal(nextSplit(0.5, 'ArrowRight'), 0.55); assert.equal(nextSplit(0.5, 'ArrowLeft'), 0.45);
assert.equal(nextSplit(0.5, 'Home'), 0); assert.equal(nextSplit(0.5, 'End'), 1);
assert.equal(nextSplit(0.9, 'PageUp'), 1); assert.equal(nextSplit(0.5, 'a'), 0.5);
assert.equal(clampSplit(-1), 0); assert.equal(clampSplit(2), 1);
assert.equal(pickTier({ reduceMotion: true }), 'estatico');
assert.equal(pickTier({ lowMemory: true }), 'leve'); assert.equal(pickTier({ saveData: true }), 'leve');
assert.equal(pickTier({}), 'completo');
```
  - O `texto` de `sugestao(n)` é uma frase curta, por exemplo "Uma reconstrução devolve força e brilho." Escreva as cinco no tom do spec.
  - `PageUp` e `PageDown` andam ±0,25. Arredonde os resultados a 2 casas.
- [ ] **Passo 2:** `npm test` deve FALHAR.
- [ ] **Passo 3:** implemente.
  - `whatsappUrl` remove o que não for dígito do número e usa `encodeURIComponent`.
  - `useTier` detecta `reduceMotion` por `matchMedia`, `lowMemory` por `navigator.deviceMemory <= 2` e `saveData` por `navigator.connection?.saveData`.
- [ ] **Passo 4:** `npm test` deve PASSAR.
- [ ] **Passo 5:** commit, `feat: whatsapp, sugestão por nota, comparador e nível`.

### Tarefa 4: Ativos, conteúdo e página estática completa

Esta tarefa entrega a página inteira **sem movimento**: a versão estática, que também é a de reserva.

**Arquivos:**
- Criar:
  - `scripts/fotos.mjs` (baixa e gera os tamanhos), `public/img/*`, `public/img/CREDITOS.md`;
  - `public/fonts/*.woff2`, `src/styles/fonts.css`;
  - `public/logos/*.svg`, `public/logos/FONTES.md`;
  - `src/content.js`;
  - `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/sections.css`;
  - `src/components/Header.jsx`, `Hero.jsx`, `Services.jsx`, `Results.jsx`, `Brands.jsx`, `Reviews.jsx`, `Space.jsx`, `HowTo.jsx`, `Faq.jsx`, `FinalCta.jsx`, `Footer.jsx`;
  - `names.json`, `LICENSES/fontes.md`.
- Modificar: `pages/index.jsx` (monta as seções na ordem do spec §6), `pages/_app.jsx` (importa os CSS).
- Teste: `tests-browser/test_secoes.py`.

**Interfaces:**
- Consome: `hrefServico`, `hrefGeral` e `ROTULOS` (Tarefa 3).
- Produz:
  - `src/content.js` exporta `hero`, `servicos` (6 itens `{ id, nome, frase, preco, foto, alt }`), `resultados` (`{ comparador: { foto, alt }, galeria: [...] }`), `marcas` (`{ nome, arquivo, origem }`), `avaliacoes` (`{ media, total, itens: [{ nome, servico, texto, nota }] }`), `equipe`, `passos`, `horario`, `bairro`, `faq` e `creditos`;
  - cada seção é um `<section id="servicos|resultados|marcas|avaliacoes|equipe|como-marcar|duvidas">` com `data-reveal` nos blocos que vão animar.

- [ ] **Passo 1: fotos.** `scripts/fotos.mjs` baixa do Unsplash (`https://images.unsplash.com/photo-<id>?fm=jpg&q=85&w=2400`) as fotos da tabela do spec §9 e gera:
  - AVIF e WebP em 640, 1024, 1600 e 2400 px, com `sharp` como `devDependency`;
  - nomes `public/img/<slug>-<largura>.<ext>`.

  Faltam fotos da galeria de resultados (6 a 8: corte, loiro, morena iluminada, cachos, liso brilhante, penteado), das mãos da equipe (3) e da manicure e da sobrancelha. **Busque-as** no Unsplash (gratuitas) ou no Pexels:
  - olhe cada uma antes de usar;
  - sem rosto na equipe;
  - registre autor, link e licença em `CREDITOS.md`.
- [ ] **Passo 2: fontes.** Baixe os woff2 de Bodoni Moda (400 e 400 itálico) e Plus Jakarta Sans (400, 500 e 600), com subconjunto latino, do repositório google/fonts ou do Fontsource. Declare `@font-face` com `font-display: swap` e registre a licença OFL em `LICENSES/fontes.md`.
- [ ] **Passo 3: logos.** Baixe o SVG de cada marca do spec §8, do site oficial, do press kit ou do Commons. Depois:
  - otimize com `svgo` (via `npx`);
  - deixe em uma cor (`currentColor`) e com a mesma altura visual;
  - registre a origem em `FONTES.md`;
  - se uma marca não tiver SVG bom, troque por outra da mesma categoria e registre.
- [ ] **Passo 4: conteúdo e seções estáticas.** Os textos seguem o spec §6 (tom próximo e elegante, "você") e a identidade segue o §5 (tokens, tipografia, escuro só no hero, nos resultados e na chamada final).
  - **Hero:** as duas camadas da foto ficam no HTML (`.hero-foto--cor` e `.hero-foto--opaca`), com o mesmo `srcset`. No estático a camada opaca fica escondida. O fio do hero é um `<path>` inteiro.
  - **Comparador** (estático): mostra só o "depois", com o rótulo "Simulação ilustrativa".
  - **Marcas** (estático): grade de logos.
  - **Avaliações** (estático): estrelas em SVG próprio com `aria-label="Nota 5 de 5"`.
  - **Botões de serviço:** `href={hrefServico(nome)}`, com `target="_blank" rel="noopener"`.
  - **Rodapé:** créditos e a nota de portfólio fictício (spec §6.11).
- [ ] **Passo 5: teste que falha.** `test_secoes.py`, em 1440 e 390 px, em `?tier=estatico` **e** com `java_script_enabled=False`. Ele checa:
  - todos os ids de seção existem;
  - nenhum elemento `[data-reveal]` tem `opacity` computada < 1;
  - 6 botões `a[href^="https://wa.me/5500000000000?text="]` nos serviços;
  - todas as `<img>` têm `naturalWidth > 0` (esperar por condição);
  - o texto "(exemplo)" aparece nos preços e "Simulação ilustrativa" no comparador;
  - o rodapé contém "Salão fictício";
  - não há rolagem horizontal em 390 px (`scrollWidth <= innerWidth`).
- [ ] **Passo 6:** `npm run fresh` e `python -P tests-browser/test_secoes.py`: deve PASSAR.
- [ ] **Passo 7:** capture com `shot.py --full` em 1440 e 390 px e **olhe as imagens**. A referência é o mockup aprovado (`.superpowers/brainstorm/1543-1796052148/content/identidade-1e3-v2.html`). Corrija o que destoar.
- [ ] **Passo 8:** commit, `feat: conteúdo, ativos e página estática`.

### Tarefa 5: Movimento base e a luz do topo

**Arquivos:**
- Criar: `src/lib/motion.js`, `src/styles/motion.css`, `src/components/HeroLight.jsx`.
- Modificar: `src/components/Hero.jsx`, `pages/_app.jsx`.
- Teste: `tests-browser/test_hero.py`.

**Interfaces:**
- Consome:
  - `revealProgress`, `lightState` e `INTRO_ATE` (Tarefa 2);
  - `resolveTier` e `useTier` (Tarefa 3).
- Produz, em `motion.js`:
  - `reduceMotion()`;
  - `startMotion(tier) -> { lenis, destroy }`, que liga `html[data-motion="on"]`, inicia o Lenis (só no nível `completo`; no toque a rolagem é nativa, como no Site00) e registra o ScrollTrigger;
  - `scrollTo(alvo, { offset })`;
  - `lockScroll() -> unlock`;
  - `onReveal(root)`, revelações por `IntersectionObserver` em `[data-reveal]`.
- Produz também o gancho de teste `window.__luz = { progresso, revelado }`, atualizado a cada quadro.

- [ ] **Passo 1: teste que falha.** `test_hero.py` em `?tier=completo`, 1440 px:
  - ao carregar, espera `window.__luz.revelado` chegar a ≥ 0,29 (é a entrada automática);
  - rola até o fim do trecho fixo e espera `revelado == 1` e `getComputedStyle(.hero)` ainda fixo durante o trecho;
  - rola de volta ao topo e espera `revelado ≈ 0,3`;
  - **salto:** abre `?tier=completo#servicos` e espera `revelado == 1` sem animação de 0;
  - **altura da janela:** no meio do trecho, muda o viewport de 390×800 para 390×700 e checa que `scrollY` varia menos de 2 px e `progresso` menos de 0,02;
  - com `?tier=estatico` e com `reduced_motion="reduce"`: `revelado == 1`, sem `data-motion`, camada opaca invisível;
  - **foto bloqueada:** interceptar `/img/*` com `route.abort()` e checar que o título do hero está visível e o fundo do `.hero` é `rgb(31, 21, 23)`.
- [ ] **Passo 2:** rode e confirme que FALHA.
- [ ] **Passo 3: implemente `HeroLight`.** Funciona assim:
  - o ScrollTrigger com `pin: true` e `end: '+=80%'` entrega `scroll` de 0 a 1;
  - a entrada automática é um tween de `intro` de 0 a 1 em 1,2 s, com `power2.out`;
  - em cada atualização, `p = revealProgress(...)`, depois `s = lightState(p)`, e então desenha:
    - `clip-path: inset(0 0 0 calc(s.reveal * 100%))` na camada opaca (ela some da esquerda para a direita);
    - `translate: calc(s.beamX * 100%)` e `opacity` na faixa de luz (gradiente quente, `mix-blend-mode: screen`, inclinação de −12°, e `filter: blur` só no nível completo);
    - `stroke-dashoffset` do fio do hero por `s.heroThread`.
  - A camada opaca usa `filter: grayscale(.85) brightness(.78) contrast(.9)`.
  - **Resize:** ignore mudanças só de altura menores que 160 px (barra e teclado). Nas outras, faça `ScrollTrigger.refresh()` preservando o progresso pelo layout antigo (lição do Site04).
- [ ] **Passo 4:** `npm run fresh` e `python -P tests-browser/test_hero.py`: deve PASSAR.
- [ ] **Passo 5:** capture o hero em p = 0, 0,3, 0,6 e 1, em 1440 e 390 px, e **olhe**. A luz precisa parecer luz quente sobre o cabelo, não um retângulo.
- [ ] **Passo 6:** commit, `feat: luz que revela no topo`.

### Tarefa 6: O fio que costura a página e o laço final

**Arquivos:**
- Criar: `src/components/Thread.jsx`.
- Modificar: `pages/index.jsx`, `src/components/FinalCta.jsx`, `src/styles/motion.css`.
- Teste: `tests-browser/test_fio.py`.

**Interfaces:**
- Consome: `threadDrawn`, `yToLength` (Tarefa 2) e `startMotion` (Tarefa 5).
- Produz: `window.__fio = { desenhado }`, de 0 a 1.

- [ ] **Passo 1: teste que falha.** `test_fio.py`, `?tier=completo`, 1440 e 390 px:
  - no topo, `__fio.desenhado == 0`;
  - ao rolar até `#avaliacoes`, fica entre 0,3 e 0,9;
  - no fim da página, `== 1`, e o laço (`#laco`) tem `stroke-dashoffset` igual a 0;
  - em `?tier=estatico`, o fio inteiro fica visível e sem `data-motion`;
  - o SVG do fio tem `aria-hidden="true"` e `pointer-events: none`.
- [ ] **Passo 2:** confirme que FALHA.
- [ ] **Passo 3: implemente.**
  - Um SVG absoluto, da altura do `<main>`, atrás do conteúdo (`z-index` baixo), começando onde o hero se solta.
  - O caminho é gerado no cliente a partir das posições medidas das seções: ondula entre as margens e passa perto do título de cada seção.
  - O caminho é recalculado no resize de largura, e as amostras `{ y, len }` vêm de `getPointAtLength`.
  - O desenho usa `yToLength(threadDrawn(...) * pathHeight, amostras)` em `stroke-dashoffset`.
  - O laço em volta do botão final é um `<path id="laco">` separado, desenhado quando o fio chega a 1.
  - **Cor:** `--champ` no escuro e `--rose` no claro. Divida o traço por seção ou use `mix-blend-mode`; escolha o que ficar bonito e registre.
  - **Nível `leve`:** traço sem desenho progressivo, com uma revelação simples por seção.
- [ ] **Passo 4:** deve PASSAR. Faça a folha de contato da página inteira e **olhe**: o fio não pode cobrir texto nem botões.
- [ ] **Passo 5:** commit, `feat: fio de luz pela página`.

### Tarefa 7: Resultados com o comparador de luz

**Arquivos:**
- Criar: `src/components/Comparador.jsx`.
- Modificar: `src/components/Results.jsx`, `src/styles/sections.css`.
- Teste: `tests-browser/test_resultados.py`.

**Interfaces:**
- Consome: `clampSplit` e `nextSplit` (Tarefa 3).
- Produz: `<Comparador foto alt rotulo="Simulação ilustrativa" />`, com `role="slider"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow`, `aria-label="Antes e depois"` e `tabIndex=0`.

- [ ] **Passo 1: teste que falha.** `test_resultados.py`:
  - **1440 px:** arrastar com o mouse de 20% a 80% da largura leva `aria-valuenow` a ≈ 80;
  - **teclado:** com foco, `ArrowLeft` × 2 dá −10, `Home` dá 0 e `End` dá 100, e o anel de foco é visível (contraste de outline ≥ 3:1);
  - **390 px com toque:** arrasto horizontal muda o valor, e um gesto vertical sobre o comparador **rola a página** (`scrollY` muda);
  - o rótulo "Simulação ilustrativa" é visível;
  - a galeria tem de 6 a 8 imagens carregadas, cada uma com "(exemplo)".
- [ ] **Passo 2:** confirme que FALHA.
- [ ] **Passo 3: implemente.**
  - A mesma foto aparece em duas camadas: "antes" opaca, com o filtro do hero, e "depois" colorida.
  - A divisória é a mesma faixa de luz do hero, com o fio passando por ela.
  - Usa Pointer Events com `setPointerCapture` e `touch-action: pan-y`.
  - A galeria de resultados é feita com CSS próprio ou com um componente de galeria do React Bits (spec §7). Se usar React Bits, siga a regra de CSS da Tarefa 8.
- [ ] **Passo 4:** deve PASSAR. Capture e **olhe**.
- [ ] **Passo 5:** commit, `feat: resultados com comparador de luz`.

### Tarefa 8: React Bits: Logo Loop e Peek Rating

**Arquivos:**
- Criar: `src/components/reactbits/LogoLoop.jsx` e `.css`, `src/components/reactbits/PeekRating.jsx` e `.css`, `LICENSES/react-bits.md`, `src/components/CabeloHoje.jsx`.
- Modificar: `src/components/Brands.jsx`, `src/components/Reviews.jsx`, `src/components/Hero.jsx` (nota do topo), `pages/_app.jsx` (CSS).
- Teste: `tests-browser/test_bits.py`.

**Interfaces:**
- Consome: `sugestao` e `ROTULOS` (Tarefa 3); `marcas` e `avaliacoes` (Tarefa 4).
- Produz: `<CabeloHoje />`, com Peek Rating interativo (`labels={ROTULOS}`). Ao `onChange(n)`, mostra `sugestao(n).texto` e um botão "Quero esse cuidado" com `href=whatsappUrl(WHATSAPP_NUMBER, sugestao(n).mensagem)`.

- [ ] **Passo 1: copiar os componentes.**
  - Copie a variante **JS + CSS** do repositório `DavidHDev/react-bits`: o Logo Loop vem de `src/content/Animations/LogoLoop/` e o Peek Rating de `src/content/Micro/PeekRating/`. Confira os caminhos no repositório.
  - Mova os `import '...css'` para `pages/_app.jsx`.
  - No Peek Rating, troque o ícone do Hugeicons pelo SVG de estrela próprio (prop `icon`), para não instalar `@hugeicons/*`. Se não der, instale e registre.
  - Registre os componentes e as modificações em `LICENSES/react-bits.md` (MIT + Commons Clause).
- [ ] **Passo 2: teste que falha.** `test_bits.py`:
  - **Logo Loop** (`?tier=completo`, 1440): a trilha se move (o `transform` muda entre duas leituras feitas com espera por condição), pausa no hover e mostra todos os logos com `alt` igual ao nome da marca. Com `reduced_motion="reduce"` e em `?tier=estatico`, a trilha fica parada e todos os logos aparecem.
  - **Avaliações:** a média e cada cartão têm o Peek Rating somente leitura (`readOnly`), com "Avaliação de exemplo".
  - **"Como está seu cabelo hoje?":**
    - no 390 com toque, tocar a estrela 1 mostra "Pedindo socorro" e um botão cujo `href` contém `wa.me/5500000000000?text=` e `Tratamentos`;
    - no 1440 com teclado: foco, `End` e `Enter` levam à nota 5, que sugere `Corte`.
  - **Cores:** no hero (escuro) as estrelas usam `--champ`; no claro, `--rose`.
- [ ] **Passo 3:** confirme que FALHA.
- [ ] **Passo 4: integre.**
  - Logo Loop com velocidade lenta e elegante, `pauseOnHover`, bordas esmaecidas, logos monocromáticos em `--tinta` e altura uniforme. Os nomes das props estão no código copiado.
  - Peek Rating com `activeColor` e `idleColor` pelos tokens e `size` cerca de 28 nos cartões e 40 na pergunta.
- [ ] **Passo 5:** deve PASSAR. Capture e **olhe**.
- [ ] **Passo 6:** commit, `feat: Logo Loop das marcas e Peek Rating`.

### Tarefa 9: Navegação, dúvidas, entradas ao rolar e microinterações

**Arquivos:**
- Modificar: `src/components/Header.jsx`, `src/components/Faq.jsx`, `src/styles/motion.css`, `src/styles/sections.css`, e os componentes que recebem `data-reveal`.
- Criar, opcional: um componente de texto do React Bits para o título do hero (BlurText ou SplitText), em `src/components/reactbits/`.
- Teste: `tests-browser/test_nav.py`.

**Interfaces:**
- Consome: `scrollTo`, `lockScroll` e `onReveal` (Tarefa 5).

- [ ] **Passo 1: teste que falha.** `test_nav.py`:
  - **Link "Pular para o conteúdo":** é o primeiro item focável e leva a `#conteudo`.
  - **Cabeçalho:** esconde ao rolar para baixo e volta ao subir.
  - **Âncoras do menu:** usam `scrollTo` e a seção de destino fica visível (não `opacity: 0`) logo após o salto, mesmo pulando seções.
  - **Menu no 390:** abre com o botão; o foco vai para o primeiro link; `Esc` fecha e devolve o foco ao botão; o fundo não rola enquanto está aberto.
  - **FAQ:** o accordion abre e fecha com clique e `Enter`, com `aria-expanded` correto.
  - **Movimento reduzido:** nada anima e tudo fica visível.
- [ ] **Passo 2:** confirme que FALHA.
- [ ] **Passo 3: implemente** pelos padrões da skill `transitions-dev`:
  - menu móvel: painel ou dropdown;
  - accordion;
  - hover de cartão: sobe 4 px;
  - seta "learn more" nos links "Marcar este serviço";
  - botões: sobem 2 px.

  As **entradas ao rolar** usam `translate` mais `opacity`, com cascata de 40 ms por item e no máximo ~300 ms no total. Para não deixar título escondido depois de um salto, revele também tudo o que estiver acima da janela.
- [ ] **Passo 4:** deve PASSAR.
- [ ] **Passo 5:** commit, `feat: navegação, dúvidas e microinterações`.

### Tarefa 10: SEO, compartilhamento, 404 e segurança

**Arquivos:**
- Modificar: `pages/index.jsx` (metadados), `pages/404.jsx`, `scripts/gen-seo.mjs`, `scripts/gen-vercel.mjs`.
- Criar: `scripts/gen-share.py` e `scripts/share.html` (como no Site00), `public/share.jpg`, `public/favicon.svg`, `docs/seguranca-site08.md`.
- Teste: `tests-browser/test_seo.py`.

- [ ] **Passo 1: teste que falha.** `test_seo.py`:
  - `og:title`, `og:description`, `og:url` (igual a `SITE_URL + '/'`) e `og:image` (absoluta, terminando em `/share.jpg`);
  - `twitter:card`, `canonical` e `<title>`;
  - `/robots.txt` com `Sitemap:` e `/sitemap.xml` válidos;
  - `/share.jpg` com 1200×630;
  - sem `noindex`;
  - `/rota-que-nao-existe` devolve a 404 do site;
  - a CSP é igual em `vercel.json`, no servidor local e em `docker/nginx.conf`: o teste lê os dois arquivos e compara com o cabeçalho recebido.
- [ ] **Passo 2:** confirme que FALHA.
- [ ] **Passo 3: implemente.** A `share.jpg` é o hero renderizado em HTML (`scripts/share.html`, a foto revelada, o título e a marca), capturado pelo Playwright em 1200×630. Não use a skill de imagens.
- [ ] **Passo 4: segurança.** Leia na íntegra o guia de Mayk Brito e o `../SEGURANCA-WEB.md`. Depois:
  - rode `npm audit --omit=dev` (esperado: 0 vulnerabilidades altas);
  - confirme 0 arquivos `.map` em `dist/`;
  - rode `grep` de padrões de segredo em `dist/`;
  - registre os resultados em `docs/seguranca-site08.md`, incluindo o que não se aplica: não há login, banco, upload nem servidor.
- [ ] **Passo 5:** deve PASSAR. Commit, `feat: SEO, compartilhamento e segurança`.

### Tarefa 11: Polimento, gate, revisão independente e registro

**Arquivos:**
- Modificar: o que o polimento e a revisão apontarem, `CONTINUIDADE.md`, `CLAUDE.md` do site e `../CLAUDE.md` da raiz (incluir o Site08 na lista de sites).
- Vault: criar `D:\Cerebro Nicolas\Projetos\Site08\` com `Site08.md` (hub), `Decisões Site08.md`, `Pendências Site08.md` e `Conversas/2026-11-30 Criação do Site08.md`. Atualizar `00-Início/Mapa.md` e dar ao projeto um grupo de cor em `.obsidian/graph.json`.

- [ ] **Passo 1: polimento do movimento.** Faça uma passada da skill `transitions-polish` nas durações, curvas, distâncias e cascatas. Lembre: fechar é mais rápido que abrir, e o delay nunca atrasa fechamento.
- [ ] **Passo 2: gate da Taste Skill.**
  - Rode: `node "~/.claude/skills/design-taste-frontend/scripts/gate.mjs" --start dist/index.html --root dist --kind service --category "salão de beleza" --primary "marcar horário pelo WhatsApp"` e depois `gate.mjs dist/index.html --root dist`. No máximo três rodadas.
  - Corrija o que for implementação.
  - Registre como **decisão do Nicolas** (spec §12) os achados `scroll-reveal`, `pinned`, `effect-kind` e os de grade do kit.
  - Leia antes a nota `Sites - Gate da Taste Skill e conflitos com o padrão do Nicolas.md`.
- [ ] **Passo 3: suíte completa.** `npm test` e `python -P tests-browser/run_all.py` com tudo PASS, em 1440, 390 com toque, movimento reduzido e sem JavaScript. Faça a folha de contato final em 1440 e 390 px e **olhe**.
- [ ] **Passo 4: revisão independente.** Um subagente revisor, sem permissão de edição, revisa a branch inteira, com foco nos tratadores de evento (resize, teclado do celular, foco, arrasto) e no "Foco da revisão" deste plano. Corrija cada achado com um teste que falhe antes.
- [ ] **Passo 5: Docker.**
  - Se o Docker Desktop estiver no ar: `docker build -t fio-de-luz .`, depois `docker run --rm -d -p 8089:8080 --name fio-de-luz fio-de-luz`, e então `FIO_TEST_URL=http://127.0.0.1:8089 python -P tests-browser/run_all.py`.
  - Se não estiver, registre o bloqueio no `CONTINUIDADE.md`. É só exigência antes de publicar.
- [ ] **Passo 6: registro.** Atualize o `CONTINUIDADE.md` (estado, decisões com o motivo, testes, pendências, próximo passo) e o vault (Tarefa 11, Arquivos). As pendências conhecidas são:
  - o número de WhatsApp real;
  - o domínio;
  - a indexação;
  - o risco de marca dos logos (decisão do Nicolas);
  - as fotos de apoio (substituir antes de uso comercial);
  - o teste em celular real.
- [ ] **Passo 7:** commit, `chore: polimento, revisão e registro do Site08`. **Não faça push.** Avise o Nicolas, com as capturas, o que ficou aberto.
