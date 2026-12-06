# ADR-0016 — Gerenciamento de estado e fonte de verdade

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE008–DPE009; RF048–RF052, RF065–RF066, RNF008, RNF016; UC010.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Context/React nativo: poucas dependências, reatividade granular limitada. Zustand: seletores e store leve. Redux Toolkit: convenções e ferramentas, maior complexidade para MVP.

## Decisão

Começar com useState/useReducer, Context para informação compartilhada pequena e consultas reativas Dexie encapsuladas na apresentação. IndexedDB é fonte de verdade da aprendizagem persistida; estado derivado é calculado a partir dos registros, sem cópias independentes em store global. Estado temporário fica na memória; dados necessários à retomada serão persistidos conforme casos de uso. Adiar Zustand e Redux Toolkit até necessidade demonstrada.

## Justificativa e consequências

Evitar estados redundantes; medir renderizações e reavaliar se necessário. Consultas reativas não substituem proteção transacional.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
