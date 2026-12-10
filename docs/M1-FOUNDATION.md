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
| Instalação, tipagem e build | `npm ci` e `npm run check` concluídos no workspace e em cópia isolada sem dependências ou artefatos preexistentes, com Node.js 24.20.0 e npm 11.19.0. A auditoria da instalação reportou zero vulnerabilidades. Falta reproduzir em CI a partir do checkout do PR. |
| Acesso direto e recarregamento | Cenário Playwright passou no build local com Google Chrome 157.0.8103.78, em cópia isolada com o canal `chrome`. Verificação da URL e dos cabeçalhos da Vercel pendente. |
| CI e proteção de `main` | Workflow preparado. Execução remota, obrigatoriedade do check e bloqueio de force push e exclusão a verificar em PR. |
| Preview e HVA08 | Configuração preparada. Falta autorização para o preview e registro do commit, URL, rota, cabeçalhos efetivos e controle de promoção. HSTS aguarda validação do domínio. |
| QG003 | Aberto até registrar as evidências e submeter o marco ao idealizador. |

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
