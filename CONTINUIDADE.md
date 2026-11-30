# CONTINUIDADE · Fio de Luz (Site08)

## Estado atual (2026-11-30)

**Planejado, sem código.** O documento de design foi aprovado pelo Nicolas e o plano de 11 tarefas está pronto. O Git é local, sem remoto.

- Spec: `docs/superpowers/specs/2026-11-30-site08-fio-de-luz-design.md` (leia inteiro antes de codar).
- Plano: `docs/superpowers/plans/2026-11-30-site08-fio-de-luz.md`.
- Mockups aprovados e fotos de referência: `.superpowers/brainstorm/1543-1796052148/content/` (ignorado pelo Git). A identidade aprovada está em `identidade-1e3-v2.html`, e as fotos do Unsplash em `f1.jpg` até `f8.jpg`.

**Próximo passo:** o Nicolas troca de modelo e escolhe o modo de execução (subagentes ou nativo). Depois, executar o plano a partir da Tarefa 1. A Tarefa 1 cria o `CLAUDE.md` do site e **atualiza** este arquivo.

## Decisões do Nicolas (30/11/2026)

- Salão de beleza feminino em BH, "de bairro, mas onde toda mulher se sente de luxo". Os serviços foram confirmados.
- **Conceito "o fio de luz"**: uma luz revela o cabelo no topo e vira um fio que costura a página. A luz volta nos resultados e termina num laço no botão do WhatsApp.
- **Identidade "1 + 3"**: títulos em Bodoni Moda e texto em Plus Jakarta Sans, sobre a paleta rosé champanhe refinada.
- **Logos reais** no Logo Loop ("se der algum b.o eu removo depois"). **Peek Rating** nas avaliações.
- **Stack**: caminho 1, Next estático com GSAP e Lenis, luz em CSS e SVG (sem WebGL).
- **Antes e depois** como "Simulação ilustrativa".
- **Proibida a skill `carrossel-marketing`** neste projeto: as peças geradas foram reprovadas como amadoras.

## Decisões minhas, para o Nicolas conferir

O nome "Fio de Luz", o topo fixo durante a luz, a entrada automática da luz até 30%, a equipe sem rosto, as portas 4183 e 8089, a ordem das seções e a lista de marcas. O detalhe está no spec, §17.

## Pendências

- [ ] Executar o plano.
- [ ] Ligar o Docker Desktop antes da prévia de publicação.
- [ ] Definir o WhatsApp real, o domínio e a indexação.
- [ ] Logos: há risco de marca registrada (fica a decisão do Nicolas).
- [ ] Fotos do Unsplash: trocar antes de qualquer uso comercial.

## Histórico

### 2026-11-30 · Execução, Tarefa 1 (Claude Code, Sonnet, modo nativo, branch `construcao`)
- Esqueleto Next (porta 4183), CSP única em `src/lib/csp.js` (gera `vercel.json` e alimenta `serve.mjs` e `docker/nginx.conf`), `fresh.ps1`, Dockerfile, kit Playwright (`helpers.py`, `shot.py`, `run_all.py`), `test_smoke.py`.
- Teste: `test_smoke.py` passa em 1440 e 390 (status, `lang`, CSP, `nosniff`, internos 404).

### 2026-11-30 · Planejamento (Claude Code, Opus)
- **Objetivo:** planejar o Site08.
- **Feito:** reconhecimento de todo o ProjetoSite e do vault, brainstorming com mockups no navegador, design aprovado, revisão do design por um builder independente e plano de implementação.
- **Commits:** `89c956d` (spec) e `c70f2a9` (plano).
- **Registro:** no vault, em `Projetos/Site08/` (hub, decisões, pendências e conversa).
- **Testes:** nenhum ainda (não há código).
