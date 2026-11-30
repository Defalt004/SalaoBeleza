# CONTINUIDADE · Fio de Luz (Site08)

## Estado atual (2026-11-30)

**Construído localmente, revisado e testado; ainda não publicado.** As 11 tarefas do plano foram executadas na branch `construcao`, só com commits locais. Não há remoto e não houve push.

- Spec: `docs/superpowers/specs/2026-11-30-site08-fio-de-luz-design.md`.
- Plano: `docs/superpowers/plans/2026-11-30-site08-fio-de-luz.md`.
- Mockups aprovados: `.superpowers/brainstorm/1543-1796052148/content/` (ignorado pelo Git).

**Testes (30/11/2026):**

- `npm test`: 19 de 19.
- `python -P tests-browser/run_all.py`: os 9 arquivos passam ("Todos passaram"), tanto no servidor local (4183) quanto no **Docker** (`fio-de-luz`, porta 8089, `FIO_TEST_URL=http://127.0.0.1:8089`).
- Os arquivos cobrem: `smoke`, `secoes`, `hero`, `fio`, `resultados`, `bits`, `nav`, `seo` e `revisao`.
- Situações testadas: 1440 px, 390 px com toque, movimento reduzido e sem JavaScript.

**Gate da Taste Skill** (`--kind service`, 3 rodadas): foi de 110 para 83 reprovações (`GATE: OPEN`).

- Corrigi o que era implementação: contraste do cinza (`#4f3f3a`), anel de foco, escala dos títulos, logos que não carregavam, fotos ampliadas, créditos e tamanho dos botões.
- Os 83 abertos são decisão do Nicolas (spec §12):
  - entradas ao rolar;
  - luz e fio pela rolagem;
  - não adotar a grade do kit.
- Também ficam abertos o título "Seu cabelo em outra luz." da identidade aprovada e a foto do topo sob o cabeçalho translúcido.
- Há 3 waivers em `.taste-skill/waivers.json` (ignorado pelo Git):
  - o laço decorativo;
  - a legenda "Simulação ilustrativa", que é obrigatória;
  - o foco do `<main>`.

**Revisão independente** (subagente, branch inteira): nenhum achado crítico. Corrigi quatro achados, cada um com teste em `test_revisao.py` que falhou antes:

- o fio terminava 26 px abaixo do botão final;
- o foco escapava do menu do celular;
- as âncoras não levavam o foco à seção;
- o conteúdo piscava ao recarregar no meio da página.

**Próximo passo:** o Nicolas olha o site (`npm run fresh` ou Docker na 8089) e decide o que falta para publicar: WhatsApp real, domínio e indexação. Para publicar é preciso criar o remoto e o projeto na Vercel e fazer o merge de `construcao` em `master`. Isso só acontece com pedido explícito dele.

## Decisões do Nicolas (30/11/2026)

- Salão de beleza feminino em BH, "de bairro, mas onde toda mulher se sente de luxo". Os serviços foram confirmados.
- **Conceito "o fio de luz"**: uma luz revela o cabelo no topo e vira um fio que costura a página. A luz volta nos resultados e termina num laço no botão do WhatsApp.
- **Identidade "1 + 3"**: títulos em Bodoni Moda e texto em Plus Jakarta Sans, sobre a paleta rosé champanhe refinada.
- **Logos reais** no Logo Loop ("se der algum b.o eu removo depois"). **Peek Rating** nas avaliações.
- **Stack**: caminho 1, Next estático com GSAP e Lenis, luz em CSS e SVG (sem WebGL).
- **Antes e depois** como "Simulação ilustrativa".
- **Proibida a skill `carrossel-marketing`** neste projeto: as peças geradas foram reprovadas como amadoras. A `share.jpg` é o topo do site em HTML (`scripts/share.html` e `scripts/gen-share.py`).
- Conflitos com a Taste Skill (entradas ao rolar, rolagem controlando a luz e o fio, sem grade do kit) **ficam**, como no Alcavo, no Site04 e no Site07.

## Decisões minhas, para o Nicolas conferir

- Do planejamento: o nome "Fio de Luz", o topo fixo durante a luz, a entrada automática da luz até 30%, a equipe sem rosto, as portas 4183 e 8089, a ordem das seções e a lista de marcas (spec, §17).
- Da execução:
  - Truss, Amend, Risqué, Impala e Embelleze trocados por outras marcas, porque os logos não estavam disponíveis com qualidade.
  - O toque no comparador só move a luz depois de um gesto horizontal, para a rolagem do celular não arrastar a luz.
  - As dúvidas fecham sem animação: altura não é animável pela regra do projeto.
  - As âncoras usam o `scroll-padding-top` (84 px) em vez de um offset.
  - O cinza do texto escureceu para `#4f3f3a` (7:1 no blush).
  - O título do topo ficou sem BlurText ou SplitText (era opcional).

## Pendências

- [ ] Número de WhatsApp real (`src/config/site.js`, hoje `5500000000000`).
- [ ] Domínio (o `SITE_URL` é provisório: `site08-fio-de-luz.vercel.app`) e decisão de indexação (hoje sem `noindex`).
- [ ] Logos: há risco de marca registrada (decisão do Nicolas).
- [ ] Fotos de apoio do Unsplash: trocar antes de qualquer uso comercial (`public/img/CREDITOS.md`).
- [ ] Testar num celular real: travamento de rolagem do menu no iOS, rotação e barra de endereço.
- [ ] Achados menores adiados da revisão:
  - sem JavaScript, o fio da página não aparece (só o do topo e o laço);
  - o `aria-expanded` do FAQ fica fixo em "false" sem JavaScript;
  - num desktop estreito, abrir o menu tira a barra de rolagem.
- [ ] Depois do deploy: conferir os cabeçalhos reais e o console sem violação de CSP (`docs/seguranca-site08.md`).

## Histórico

### 2026-11-30 · Execução, Tarefas 2 a 11 (Claude Code, Sonnet, modo nativo, branch `construcao`)
- **Commits** (de `1ecddec` a este registro):
  - lógica pura, página estática, luz do topo, fio com laço e comparador;
  - `e06d2dc` Logo Loop e Peek Rating;
  - `4254e70` navegação, dúvidas e microinterações;
  - `ae0213e` SEO, compartilhamento e segurança;
  - `b0e96be` polimento e gate;
  - correções da revisão e registro.
- **Segurança** (`docs/seguranca-site08.md`):
  - `npm audit` sem vulnerabilidades;
  - nenhum `.map` no `dist/`;
  - nenhum segredo publicado;
  - CSP igual na Vercel, no servidor local e no nginx.

### 2026-11-30 · Execução, Tarefa 1 (Claude Code, Sonnet, modo nativo, branch `construcao`)
- Esqueleto Next (porta 4183), CSP única em `src/lib/csp.js` (gera `vercel.json` e alimenta `serve.mjs` e `docker/nginx.conf`), `fresh.ps1`, Dockerfile, kit Playwright (`helpers.py`, `shot.py`, `run_all.py`), `test_smoke.py`.
- Teste: `test_smoke.py` passa em 1440 e 390 (status, `lang`, CSP, `nosniff`, internos 404).

### 2026-11-30 · Planejamento (Claude Code, Opus)
- **Objetivo:** planejar o Site08.
- **Feito:** reconhecimento de todo o ProjetoSite e do vault, brainstorming com mockups no navegador, design aprovado, revisão do design por um builder independente e plano de implementação.
- **Commits:** `89c956d` (spec) e `c70f2a9` (plano).
- **Registro:** no vault, em `Projetos/Site08/` (hub, decisões, pendências e conversa).
