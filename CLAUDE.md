# CLAUDE.md · Fio de Luz (Site08)

@CONTINUIDADE.md
@../AGENTS.md

Responda em português do Brasil, com acentuação correta. Termos técnicos e nomes de código ficam no original.

## O que é

Site de portfólio da Alcavo para um salão de beleza feminino **fictício** em Belo Horizonte ("de bairro, mas onde toda mulher se sente de luxo"). Conceito de animação **"o fio de luz"**: no topo, uma luz revela o cabelo opaco ao rolar e vira um fio champanhe que costura a página. Nos resultados, a luz revela o antes e depois. No fim, o fio faz um laço no botão do WhatsApp. A ação principal é marcar horário pelo WhatsApp (`wa.me`, sem servidor).

Antes de mexer, leia o spec e o plano:
- `docs/superpowers/specs/2026-11-30-site08-fio-de-luz-design.md` (decisões e o porquê);
- `docs/superpowers/plans/2026-11-30-site08-fio-de-luz.md` (tarefas).

## Stack e comandos

- Next 16.4.6 (Pages Router, JavaScript, CSS puro, exportação estática para `dist/`), React 19.3, `gsap` (ScrollTrigger) e `lenis`. Sem three.js.
- Comandos:
  - `npm run fresh`: build, matar a porta e subir em http://127.0.0.1:4183. Use **depois de cada build**, porque um servidor antigo serve arquivos antigos.
  - `npm test`: lógica pura, `node --test "tests/*.test.mjs"`.
  - `python -P tests-browser/run_all.py`: Playwright. Use `-P`, não `-I`. A variável `FIO_TEST_URL` aponta a suíte para outro endereço, como o Docker.
  - `python -P tests-browser/shot.py <saida.png> [largura] [altura] [rolagem] [query] [--full]`: captura de tela.
  - `?tier=completo|leve|estatico` força o nível de movimento.
- Docker (porta 8089): `docker build -t fio-de-luz .` e depois `docker run --rm -d -p 8089:8080 --name fio-de-luz fio-de-luz`. Mexa só no contêiner `fio-de-luz`.

## Regras

- **CSS global só em `pages/_app.jsx`**, inclusive o dos componentes do React Bits.
- Configuração:
  - `src/config/site.js` guarda `SITE_URL` (provisório) e `WHATSAPP_NUMBER` (placeholder);
  - `src/lib/csp.js` é a fonte única dos cabeçalhos para `vercel.json` (gerado, não edite à mão), `scripts/serve.mjs` e `docker/nginx.conf`.
- O estado de movimento é puro, em `src/lib/` (`light.js`, `thread.js`). Mova a rolagem só por `scrollTo` de `src/lib/motion.js`.
- Animação:
  - anime só `transform`, `opacity` e `translate`/`rotate`/`scale`. As exceções registradas são o `clip-path` da luz do hero e o `stroke-dashoffset` do fio;
  - toda animação fica sob `html[data-motion="on"]`. Sem JavaScript ou com `prefers-reduced-motion`, tudo fica visível.
- Testes de navegador: espere condições com `wait_for_function("() => ...")` (sempre função, por causa da CSP), nunca tempo fixo.
- Dados fictícios levam "(exemplo)". O comparador leva "Simulação ilustrativa". A equipe aparece sem rosto.
- **Não use a skill `carrossel-marketing` neste projeto** (decisão do Nicolas, 30/11/2026). Fotos só com licença livre comercial, registradas em `public/img/CREDITOS.md`.
- Publicar (push ou deploy) só quando o Nicolas pedir. Antes, rode a prévia no Docker (regra global).
