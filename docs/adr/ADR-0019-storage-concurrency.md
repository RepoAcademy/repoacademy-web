# ADR-0019 — Concorrência entre abas e proteção do armazenamento

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.3 — Persistência, consistência e estado
- Referências: DPE013–DPE014; RNF028–RNF036, RN035, RF070, RF075; UC006–UC014.

## Contexto

O MVP client-side deve preservar dados individuais, garantir integridade em falhas e oferecer portabilidade, respeitando RA-DOC-003–005 e os ADRs anteriores.

## Alternativas consideradas

Confiar somente na UI/notificações: risco de corridas. Bloqueio global permanente: complexidade. Verificação transacional e geração: proteção mínima robusta.

## Decisão

Verificar estado/revisão esperada dentro da transação; rejeitar operações desatualizadas. Usar identificador de geração local, alterado em restauração/exclusão, para impedir escritas pendentes de gerações anteriores. Consultas reativas/notificações ajudam a atualizar abas, sem serem mecanismo de integridade. Web Locks é candidata para coordenação adicional, não requisito. Monitorar estimativas de quota quando suportado, priorizar descarte de cache, nunca apagar progresso automaticamente. Solicitar persistência quando apropriado, sem prometer concessão. Informar riscos e incentivar backup; planejar origem estável de produção.

## Justificativa e consequências

Testar duas abas, restauração/exclusão concorrente, quota excedida e indisponibilidade do armazenamento. Navegador pode remover toda a origem; backup é necessário para recuperação. Política de domínio e limites ainda pendente.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Decisão arquitetural, não implementação. Validar na PoC e nos incrementos pertinentes. Mudanças relevantes exigem novo registro, preservando histórico.
