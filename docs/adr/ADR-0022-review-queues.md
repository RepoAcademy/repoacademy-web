# ADR-0022 — Estados dos cartões e filas de revisão

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL008–DAL011; RF034–RF046, RN024–RN031, DUC003, DUC006; UC008–UC009.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Fila única: mistura objetivos. Priorização preditiva avançada: maior complexidade. Filas separadas com ordenação determinística: simples e testável.

## Decisão

Representar novo, aprendizagem, revisão e reaprendizagem conforme modelo selecionado. Novos: sem avaliação confirmada. Pendentes: agendamento <= instante atual. Futuros: agendamento posterior. Sessões separadas; recomendar pendentes antes de novos, sem bloquear. Ordenar pendentes por vencimento mais antigo, novos pela sequência educacional, empates por ID estável. Curso concluído continua nas revisões; removido da biblioteca tem participação suspensa, sem apagar estado ou mudar datas; readição compatível recupera agendamentos. Se recurso estiver indisponível, informar e preservar histórico. Apenas avaliação confirmada altera agendamento.

## Justificativa e consequências

Definir contagens distinguindo indisponibilidade e suspensão; testar vencimento exato, remoção/readição e transições compatíveis com FSRS. Não ampliar filtros ou prática adaptativa fora do MVP.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
