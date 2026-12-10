# M1 — Fundação técnica

O idealizador autorizou o início de M1 e aceitou o marco em 10/12/2026. A fundação foi integrada no [PR #1](https://github.com/RepoAcademy/repoacademy-web/pull/1) no commit `77765f88c8f12cd8ea9a7c977cea177c7b8e14b9`, com [CI aprovado na main](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48555025943). Os critérios constam no [roadmap aprovado](11-ROADMAP.md#m0122--fundação-técnica).

## Implementação

- React e TypeScript estrito com Vite, Node.js fixado em `.nvmrc` e instalação por `npm ci`.
- SPA estática em `src/`, com acesso sem cadastro, rota interna `/sobre` e tratamento de rota desconhecida. O teste em `e2e/navigation.spec.ts` cobre acesso direto, recarregamento e histórico.
- Workflow de CI para formatação, lint, tipagem, build e teste de navegação. As Actions estão fixadas por SHA e recebem somente acesso de leitura ao conteúdo. O repositório inclui a configuração do Dependabot.
- A configuração da Vercel define saída estática, fallback de rotas, CSP e cabeçalhos de segurança. Deploys automáticos por Git estão desativados. O preview e a produção seguem a autorização prevista na [estratégia de releases](13-RELEASE-STRATEGY.md).

## Evidências e pendências de aceite

| Critério | Estado |
|---|---|
| Instalação, tipagem e build | `npm ci` e `npm run check` concluídos no workspace e em cópia isolada sem dependências ou artefatos preexistentes, com Node.js 24.20.0 e npm 11.19.0. A auditoria da instalação reportou zero vulnerabilidades. Instalação e build reproduzidos no checkout do [PR #1](https://github.com/RepoAcademy/repoacademy-web/pull/1). |
| Acesso direto e recarregamento | Cenário Playwright passou no build local, em CI e no preview protegido. No preview, `/sobre` respondeu 200 na abertura direta e no recarregamento. Navegação para a raiz e retorno pelo histórico funcionaram. |
| CI e proteção de `main` | [Regra ativa](https://github.com/RepoAcademy/repoacademy-web/rules/29193712) exige PR, resolução de conversas e check `Qualidade da SPA` do GitHub Actions. Bloqueia exclusão e force push. O mantenedor único faz a revisão manual. O mínimo de aprovações formais no GitHub é zero para permitir a manutenção individual. |
| Preview e HVA08 | Verificada no commit `0a9884704e8f1bfe25e97113f5d688b28bb02ade`. O preview exige autenticação, entregou os cabeçalhos versionados e serviu a SPA estática. O primeiro build ficou em estágio sem domínio de produção. |
| QG003 | M1 aceito pelo idealizador em 10/12/2026. As evidências deste registro sustentaram a decisão. |

### Verificação do check obrigatório

1. A [execução inicial](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549531541) passou no commit `acadef4`, incluindo Playwright no Chromium.
2. O commit de ensaio `23a2d4c` inseriu uma falha deliberada no arquivo de teste. O Prettier rejeitou a formatação antes da etapa Playwright, e o GitHub informou `mergeStateStatus: BLOCKED` no [check com falha](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549816686).
3. O commit `6e79d31` reverteu integralmente a alteração do ensaio. A [execução de restauração](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549991235) passou no mesmo PR, incluindo Playwright.

### Preparação da Vercel

Em 10/12/2026 foi criado o projeto `repoacademy-web` no plano Hobby. A configuração reportou Vite, Node 24.x, autenticação para URLs geradas de deploy e ausência de vínculo com Git. A tentativa explícita em Preview usou arquivos versionados do commit `0a9884704e8f1bfe25e97113f5d688b28bb02ade`. A CLI 68.9.0 devolveu `first_deployment_production` antes de criar um deployment. A consulta ao projeto confirmou a lista de deployments vazia.

O idealizador autorizou um primeiro build em estágio. O [build em estágio](https://vercel.com/samuel-0vs-projects/repoacademy-web/CYPL4KaYvwcZ5tY7gBTTbsTeUYvU) recebeu a classificação Production e foi criado com `--skip-domain`. A CLI informou `productionUrl: null`, a API retornou `alias: []`, os dois aliases esperados responderam 404 e a URL gerada respondeu 302 sem autenticação. A consulta ao projeto retornou `targets: {}`. A promoção permanece uma ação explícita do mantenedor.

O [deployment de Preview](https://vercel.com/samuel-0vs-projects/repoacademy-web/9q8BtW8B8NTffVJXTchvxi6N6mv4) ficou `READY`, com autenticação ativa. O estágio e o preview usaram os mesmos arquivos versionados do commit `0a9884704e8f1bfe25e97113f5d688b28bb02ade`. O build em ambos instalou dependências com `npm ci` e a auditoria dessa instalação reportou zero vulnerabilidades.

### Resultado de HVA08

Em 10/12/2026, no [preview protegido](https://repoacademy-5695raaa3-samuel-0vs-projects.vercel.app/sobre), o acesso anônimo a `/sobre` retornou 302 para login. Com a credencial de automação temporária autorizada pelo idealizador, requisições a `/` e `/sobre` retornaram 200. Um caminho de asset inexistente retornou 404. Playwright com Google Chrome 157.0.8103.78 confirmou acesso direto, recarregamento, navegação para a raiz e retorno pelo histórico, sem erro de execução da página. O teste usou as respostas do preview e restringiu a credencial à sua origem.

| Cabeçalho em `/sobre` | Valor observado |
|---|---|
| `Content-Security-Policy` | Igual ao `vercel.json` do commit testado, incluindo `script-src 'self'`, `frame-src 'none'` e `frame-ancestors 'none'`. |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `no-referrer` |
| `Permissions-Policy` | `camera=(), geolocation=(), microphone=()` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload`, entregue pela Vercel no domínio de preview. |

A credencial temporária foi revogada. A API confirmou zero credenciais de automação restantes e a repetição da requisição com a credencial revogada retornou 302. A validação de cabeçalhos deverá ser repetida na origem pública antes da publicação. M2 deve validar Ajv Standalone e Markdown restrito sob a CSP, conforme o roadmap.

## Dependências diretas

Versões e licenças consultadas nos manifestos instalados. O `package-lock.json` registra a resolução das dependências transitivas.

| Uso | Dependências e versões | Licença |
|---|---|---|
| Aplicação | `react` 19.3.1, `react-dom` 19.3.1, `react-router` 8.5.4 | MIT |
| Build | `vite` 8.4.2, `@vitejs/plugin-react` 6.3.1 | MIT |
| Tipagem | `@types/node` 24.19.5, `@types/react` 19.3.3, `@types/react-dom` 19.3.0 | MIT |
| Compilador | `typescript` 6.0.3 | Apache-2.0 |
| Qualidade | `eslint` 10.16.0, `@eslint/js` 10.0.1, `typescript-eslint` 8.75.0, `prettier` 3.10.2 | MIT |
| Navegador | `@playwright/test` 1.65.2 | Apache-2.0 |
