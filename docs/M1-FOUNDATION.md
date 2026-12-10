# M1 — Fundação técnica

O idealizador autorizou o início de M1 em 10/12/2026. O [roadmap aprovado](11-ROADMAP.md#m0122--fundação-técnica) define os critérios do marco. O aceite permanece em aberto.

## Implementação

- React e TypeScript estrito com Vite, Node.js fixado em `.nvmrc` e instalação por `npm ci`.
- SPA estática em `src/`, com acesso sem cadastro, rota interna `/sobre` e tratamento de rota desconhecida. O teste em `e2e/navigation.spec.ts` cobre acesso direto, recarregamento e histórico.
- Workflow de CI para formatação, lint, tipagem, build e teste de navegação. As Actions estão fixadas por SHA e recebem somente acesso de leitura ao conteúdo. O repositório inclui a configuração do Dependabot.
- A configuração da Vercel define saída estática, fallback de rotas, CSP e cabeçalhos de segurança. Deploys automáticos por Git estão desativados. O preview e a produção seguem a autorização prevista na [estratégia de releases](13-RELEASE-STRATEGY.md).

## Evidências e pendências de aceite

| Critério | Estado |
|---|---|
| Instalação, tipagem e build | `npm ci` e `npm run check` concluídos no workspace e em cópia isolada sem dependências ou artefatos preexistentes, com Node.js 24.20.0 e npm 11.19.0. A auditoria da instalação reportou zero vulnerabilidades. Instalação e build reproduzidos no checkout do [PR #1](https://github.com/RepoAcademy/repoacademy-web/pull/1). |
| Acesso direto e recarregamento | Cenário Playwright passou no build local com Google Chrome 157.0.8103.78, em cópia isolada com o canal `chrome`. Verificação da URL e dos cabeçalhos da Vercel pendente. |
| CI e proteção de `main` | [Regra ativa](https://github.com/RepoAcademy/repoacademy-web/rules/29193712) exige PR, resolução de conversas e check `Qualidade da SPA` do GitHub Actions. Bloqueia exclusão e force push. O mantenedor único faz a revisão manual. O mínimo de aprovações formais no GitHub é zero para permitir a manutenção individual. |
| Preview e HVA08 | Preview protegido criado e build estático concluído na Vercel. A URL do preview redirecionou ao login em sessão anônima. A verificação autenticada de navegação e cabeçalhos segue pendente. |
| QG003 | Aberto até registrar as evidências e submeter o marco ao idealizador. |

### Verificação do check obrigatório

1. A [execução inicial](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549531541) passou no commit `acadef4`, incluindo Playwright no Chromium.
2. O commit de ensaio `23a2d4c` inseriu uma falha deliberada no arquivo de teste. O Prettier rejeitou a formatação antes da etapa Playwright, e o GitHub informou `mergeStateStatus: BLOCKED` no [check com falha](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549816686).
3. O commit `6e79d31` reverteu integralmente a alteração do ensaio. A [execução de restauração](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48549991235) passou no mesmo PR, incluindo Playwright.

### Preparação da Vercel

Em 10/12/2026 foi criado o projeto `repoacademy-web` no plano Hobby. A configuração reportou Vite, Node 24.x, autenticação para URLs geradas de deploy e ausência de vínculo com Git. A tentativa explícita em Preview usou arquivos versionados do commit `0a9884704e8f1bfe25e97113f5d688b28bb02ade`. A CLI 68.9.0 devolveu `first_deployment_production` antes de criar um deployment. A consulta ao projeto confirmou a lista de deployments vazia.

O idealizador autorizou um primeiro build em estágio. O [build em estágio](https://vercel.com/samuel-0vs-projects/repoacademy-web/CYPL4KaYvwcZ5tY7gBTTbsTeUYvU) recebeu a classificação Production e foi criado com `--skip-domain`. A CLI informou `productionUrl: null`, a API retornou `alias: []`, os dois aliases esperados responderam 404 e a URL gerada respondeu 302 sem autenticação. A consulta ao projeto retornou `targets: {}`. A promoção permanece uma ação explícita do mantenedor.

O [deployment de Preview](https://vercel.com/samuel-0vs-projects/repoacademy-web/9q8BtW8B8NTffVJXTchvxi6N6mv4) ficou `READY`, com autenticação ativa. O estágio e o preview usaram os mesmos arquivos versionados do commit `0a9884704e8f1bfe25e97113f5d688b28bb02ade`. O build em ambos instalou dependências com `npm ci` e a auditoria dessa instalação reportou zero vulnerabilidades. O acesso anônimo direto a `/sobre` no [preview](https://repoacademy-5695raaa3-samuel-0vs-projects.vercel.app/sobre) recebeu 302 para login. A CLI não obteve acesso autenticado por padrão, e o teste no Chrome chegou à tela de login. A verificação dos cabeçalhos da aplicação e do recarregamento depende de uma sessão de teste autenticada.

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
