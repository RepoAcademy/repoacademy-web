# ADR-0018 — Backup lógico e restauração

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE011–DPE012; RF067–RF071, RN041–RN046, RNF028–RNF029, RNF036; UC011–UC013, DUC007; DP009.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Dump físico: acoplamento ao banco. Backup com todo cache: grande, conteúdo redistribuível nem sempre licenciado. JSON lógico: portabilidade e validação.

## Decisão

Backup JSON lógico versionado, independente do schema físico, com biblioteca, referências de origem/versão, progresso, sessões pertinentes, tentativas, estados de cartões, revisões, eventos de XP e preferências portáveis. Excluir cache recuperável. Validar formato, versão, estrutura, relações e limites antes de alterações; oferecer exportação prévia e solicitar confirmação explícita. Restaurar integralmente dados individuais e preferências portáveis em uma transação IndexedDB; reconstruir cópias auxiliares de LocalStorage após commit. Em falha preservar estado anterior; ausência de conteúdo remoto não elimina registros válidos. Sem mesclagem.

## Justificativa e consequências

IndexedDB e LocalStorage não compartilham transação; preferências portáveis precisam da mesma fronteira atômica. Falha de reconstrução de cópia visual deve ser informada, sem declarar falha da restauração já confirmada. Contrato definitivo e limites no RA-DOC-008; preservar confirmação de exclusão.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
