# ADR-0017 — Versionamento e migrações locais

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE010; RNF007, RNF035, RF066; DP006.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Reset de banco: incompatível com preservação. Migrações manuais isoladas: maior risco. Versionamento Dexie e migrações testadas: escolha proporcional.

## Decisão

Versionar schema físico do IndexedDB independentemente de versão da aplicação, schema educacional, versão do conteúdo, SHA e versão de backup. Migrações incrementais, documentadas, testadas sobre dados preexistentes e transacionais quando aplicável. Falha não autoriza apagar dados; informar problema e orientar recuperação. Coordenar atualização de versão com abas abertas.

## Justificativa e consequências

Validar upgrade, falha de migração, abas que bloqueiam atualização e compatibilidade. Estratégia detalhada no RA-DOC-008.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
