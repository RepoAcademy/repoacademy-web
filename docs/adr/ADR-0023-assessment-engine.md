# ADR-0023 — Correção e histórico de exercícios

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL012–DAL013; RF023–RF031, RN017–RN023, DUC005; UC007.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Questões discursivas, múltiplas respostas ou correção por IA: maior complexidade; fora do MVP. Correção declarativa de resposta única: determinística e verificável.

## Decisão

Múltipla escolha com uma única resposta correta e verdadeiro/falso. Seleção alterável antes da confirmação, correção imediata após confirmar, gabarito conforme versão do conteúdo, feedback/dica/explicação conforme disponibilidade. Persistir cada tentativa confirmada e referência da versão utilizada; não reclassificar resultados históricos silenciosamente se gabarito mudar. Nova resolução é tentativa legítima distinta; reenvio da mesma confirmação não duplica. Respostas não confirmadas não entram no desempenho.

## Justificativa e consequências

Definir tipos e validação dos gabaritos na especificação. Sem novos formatos de atividade nem alteração da modalidade de correção aprovada.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
