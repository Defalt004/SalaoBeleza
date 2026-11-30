# Segurança do Site08 (Fio de Luz)

Revisão de 30/11/2026, conforme `../SEGURANCA-WEB.md` e o guia de Mayk Brito (lido por inteiro, em duas leituras, nesta data). O guia é voltado a apps com backend. Para um site estático, os pontos úteis são:

- segredos fora do bundle;
- sem source maps;
- cabeçalhos HTTP na hospedagem;
- `.git` inacessível;
- dependências verificadas.

## Arquitetura

- Exportação estática do Next para `dist/`, sem servidor de aplicação.
- Não há login, sessão, cookies, banco de dados, upload, pagamento nem API própria.
- A única ação é abrir um link `wa.me` com uma mensagem pronta. O texto vem do próprio código (`src/lib/whatsapp.js`, com `encodeURIComponent`) e nunca de entrada do visitante.
- O "Como está seu cabelo hoje?" só guarda a nota no estado do React. Nada é enviado nem salvo.
- Nenhum script, fonte, imagem ou medição de terceiros. Tudo é servido do próprio domínio.

## Verificações e resultados

| Verificação | Resultado |
| --- | --- |
| `npm audit --omit=dev` | `found 0 vulnerabilities` |
| Arquivos `.map` em `dist/` (`find dist -name "*.map"`) | 0 (`productionBrowserSourceMaps: false`) |
| Busca de segredos em `dist/` (`api_key`, `secret`, `token`, `password`, `senha`, `sk_live`/`sk_test`, `AKIA…`, chave privada, `ghp_…`, JWT) | Nenhum segredo encontrado. Houve dois falsos positivos: "de**senha**do" (fio da página) e as funções `getAssetToken` do runtime do Next. |
| `.env` ou credenciais no repositório | Não existem. O `.gitignore` já cobre `.env*`. |
| `/.git/config` no servidor local | 404. Na Vercel, `dist/` é o único diretório publicado. |
| Arquivos internos em `dist/` | Só os públicos `img/CREDITOS.md` e `logos/FONTES.md`, que são créditos e fontes das fotos e logos, de propósito. Nenhum script, teste nem documentação interna. |
| CSP igual em `vercel.json`, servidor local e `docker/nginx.conf` | Igual. O `tests-browser/test_seo.py` compara as três. |

## Cabeçalhos configurados

A fonte única é `src/lib/csp.js`, usada pelo `vercel.json` (gerado), por `scripts/serve.mjs` e por `docker/nginx.conf`.

- **CSP:** `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`.
  - Sem `'unsafe-inline'` nem `'unsafe-eval'` em `script-src`. Por isso os testes de navegador usam `wait_for_function` só com função.
  - `'unsafe-inline'` em `style-src` serve aos estilos inline do React, como as variáveis `--atraso`, `--revela` e `--i`. O risco é baixo: nenhum conteúdo do visitante vira HTML.
- **Outros cabeçalhos:**
  - `X-Content-Type-Options: nosniff`;
  - `Referrer-Policy: strict-origin-when-cross-origin`;
  - `X-Frame-Options: DENY`;
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **Cache imutável de um ano** para `/_next/static`, `/fonts` e `/img`. Para trocar uma foto ou fonte, mude o nome do arquivo.

## O que não se aplica (e por quê)

- **Autenticação, sessão, CSRF, cookies, JWT e tokens em localStorage:** não há login.
- **Banco, RLS, regras do Firebase e campos sensíveis:** não há banco.
- **Upload e reprocessamento de imagens:** não há upload.
- **Rate limiting e limite de gastos por usuário:** não há endpoint próprio.
- **Preço no servidor, webhooks e assinatura:** não há checkout. Os preços "a partir de" só aparecem na página.
- **SQL injection, prompt injection e Server Actions:** não há consultas nem IA, e a exportação estática não executa Server Actions.
- **Deep links e armazenamento de app móvel:** não há app. O `wa.me` é só um link de saída.

## Pendências (dependem da publicação)

- [ ] Depois do deploy, conferir os cabeçalhos reais: `curl -I https://site08-fio-de-luz.vercel.app/` e `/.git/config` (esperado: 404).
- [ ] Abrir a página em 390 px e 1440 px com o console aberto. O esperado é nenhuma violação de CSP.
- [ ] Sem `noindex`, o site fictício pode ser indexado. A decisão de indexação fica com o Nicolas (regra do `../CLAUDE.md`).
- [ ] Logos reais das marcas: há risco de marca registrada. O Nicolas aceitou ("se der algum b.o eu removo depois").
