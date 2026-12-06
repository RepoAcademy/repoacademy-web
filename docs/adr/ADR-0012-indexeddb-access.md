# ADR-0012 — Dexie.js sobre IndexedDB

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE001; RNF004, RNF008, RNF035; UC001, UC006–UC014.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

IndexedDB nativo: sem dependência, API mais trabalhosa. idb: wrapper enxuto, próximo da API nativa. Dexie: consultas, transações, migrações e observação de alterações integradas.

## Decisão

Adotar Dexie.js para acesso ao IndexedDB e integração reativa com React quando pertinente. Manter Dexie na infraestrutura; não adotar Dexie Cloud. Versões das dependências serão fixadas na implementação.

## Justificativa e consequências

Reduz complexidade de acesso e migração; aumenta dependência externa. Validar comportamento nos navegadores suportados e licença antes da adoção definitiva no build.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
