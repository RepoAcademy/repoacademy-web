# ADR-0031 — Comunicação HTTP nativa

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST009; RF005, RF008–RF015, RNF019–RNF026, RNF030; ADR-0005.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Axios: conveniências e interceptadores; dependência adicional. Fetch: suficiente para necessidades atuais.

## Decisão

Fetch API em adaptador HTTP; AbortController para timeout/cancelamento, checagem de status, limites de transferência, URLs permitidas, controle de concorrência e recuperação limitada de falhas transitórias respeitando cotas. Não adicionar Axios, TanStack Query ou SWR inicialmente; Content Engine controla acesso/cache.

## Justificativa e consequências

Fetch não rejeita automaticamente status HTTP de erro; explicitar tratamento, cancelamento, limites e falhas. Validar CORS e comportamento REST/Raw na PoC.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
