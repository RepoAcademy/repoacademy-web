# ADR-0014 — Consistência transacional, idempotência e eventos de XP

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE004–DPE006; RN011, RN018–RN020, RN026, RN029, RN032–RN035, RNF029, RNF034; UC003, UC006–UC009, UC012.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Escritas independentes: risco de progresso sem XP. Apenas total XP: difícil rastrear duplicação. Transações e eventos individuais: preservam consistência.

## Decisão

Agrupar alterações relacionadas em transações IndexedDB, ler/verificar estado dentro da transação, confirmar interface só após sucesso. Identidades estáveis e unicidade impedem duplicação de conclusão, confirmação e recompensa, distinguindo reenvio de nova tentativa legítima. Persistir eventos individuais de XP com identidade, origem e valor; derivar total a partir deles. Não adotar Event Sourcing geral. Não depender de botão desabilitado para integridade.

## Justificativa e consequências

Evitar espera de rede dentro das transações; preparar recursos externos antes de iniciar escrita. Falha aborta conjunto relacionado; testar interrupções, concorrência e duplicações. Identidade exata será definida na modelagem.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
