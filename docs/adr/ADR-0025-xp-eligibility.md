# ADR-0025 — Elegibilidade de XP e eventos de aprendizagem

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL016–DAL017; RF059, RF064, RN032–RN035, RN037, DUC006; UC006, UC009; ADR-0014.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Recompensar apenas acertos: incentiva avaliação desonesta. Recompensar toda interação: permite repetição artificial. Recompensar revisão regular efetiva: incentiva consistência.

## Decisão

Manter 10 XP pela primeira conclusão de aula e 5 XP por revisão regular elegível de cartão já estudado, vencida no instante da operação, avaliada e persistida. Errei também é elegível quando a revisão regular atende aos critérios. Primeiro estudo, avaliações de etapas curtas de aprendizagem/reaprendizagem, exercício, revelação e repetição da mesma operação não geram XP. Vincular eventos a identidades estáveis e ciclo regular de revisão; somar eventos, atomicamente com a ação. Sem níveis, ranking, metas ou streaks no MVP.

## Justificativa e consequências

Definir identificação exata de ciclo e regras para alterações semânticas de conteúdo na modelagem, sem premiar duplicações. XP não certifica domínio. Valores iniciais sujeitos à validação.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
