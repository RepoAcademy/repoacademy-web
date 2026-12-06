# ADR-0013 — Organização lógica do armazenamento

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE002–DPE003, DPE012; RNF004–RNF005, RN002, RN039–RN044; UC011–UC014; ADR-0010.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Bancos separados: isolamento físico, transações cruzadas não disponíveis. Um banco: permite transações abrangendo coleções. LocalStorage para tudo: sem transações conjuntas e inadequado a dados estruturados.

## Decisão

Um banco IndexedDB com coleções separadas de dados individuais, referências, cache e controle. Preservar registros de aprendizagem e referências mesmo quando recursos remotos indisponíveis. Cache recuperável é descartável. Preferências simples do dispositivo ficam no LocalStorage; preferências portáveis que precisam integrar restauração atômica ficam no IndexedDB. Uma cópia auxiliar no LocalStorage pode antecipar tema visual, mas é reconstruível e não constitui fonte independente. Manter RNF005 para preferências simples; detalhar classificação no RA-DOC-008 e rastrear o refinamento aprovado.

## Justificativa e consequências

Separação lógica não garante proteção contra limpeza da origem pelo navegador. Modelo físico e classificação de preferências permanecem pendentes; não alterar silenciosamente SRS.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
