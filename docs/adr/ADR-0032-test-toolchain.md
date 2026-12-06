# ADR-0032 — Ferramentas de testes automatizados

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST011–DST014; RNF012–RNF014, RNF037, RNF040–RNF042; CA031, CA035–CA036.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Somente testes unitários: não cobre integração e browser. Somente E2E: lentidão e diagnóstico difícil. Combinação por responsabilidade: proporcional.

## Decisão

Vitest para unidade/integração e cobertura; React Testing Library e user-event para comportamento; fake-indexeddb para persistência simulada; Playwright para E2E; axe-core para verificações automatizadas de acessibilidade. Complementar simulações com navegadores reais, inclusive matriz RNF037; Playwright WebKit não equivale ao Safari real.

## Justificativa e consequências

Definir matriz, critérios e ambientes em RA-DOC-010. Cobertura de linhas/branches é meta do SRS, não evidência isolada de qualidade. Acessibilidade requer verificações manuais também.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
