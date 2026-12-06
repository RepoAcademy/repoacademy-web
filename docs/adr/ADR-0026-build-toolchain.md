# ADR-0026 — Vite e ambiente de desenvolvimento

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST001–DST003, DST017; RNF001–RNF003, RNF045.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Next.js oferece recursos full-stack não necessários; configuração manual de bundler aumenta manutenção. pnpm/Yarn são alternativas, mas npm é suficiente sem monorepo complexo.

## Decisão

Adotar Vite para SPA estática React/TypeScript, Node.js 24 LTS para desenvolvimento/build/testes/autoria, npm, TypeScript strict, package-lock.json versionado e npm ci. Fixar versões compatíveis no início da implementação; Node não será servidor de produção.

## Justificativa e consequências

Build reproduzível com runtime e lockfile fixados; validar compatibilidade, licenças e vulnerabilidades. Não inicializar aplicação em M0.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
