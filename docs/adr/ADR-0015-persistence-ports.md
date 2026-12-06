# ADR-0015 — Contratos de persistência específicos

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE007, DPE015; RNF008–RNF009, RNF040; ADR-0003.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Acesso Dexie direto no domínio: menor cerimônia, maior acoplamento. Repositório genérico universal: abstração sem necessidade. Contratos específicos: equilíbrio.

## Decisão

Usar contratos Repository proporcionais a casos de uso; infraestrutura Dexie os implementa. Coordenar alterações entre repositórios por fronteira transacional compartilhada. Implementações em memória quando úteis aos testes. IDs estáveis, instantes UTC, histórico e contratos versionados favorecem futura evolução; não criar adaptadores remotos, autenticação ou sincronização antecipadamente.

## Justificativa e consequências

Futuro armazenamento remoto exigirá resolver conflitos, identidade, autenticação e consistência; não é simples troca de adaptador. Testar regras sem UI.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
