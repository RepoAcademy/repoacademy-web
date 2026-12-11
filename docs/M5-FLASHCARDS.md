# M5 — Flashcards e repetição espaçada

O trabalho partiu de `1f9c935`, integração de M4. O marco segue os três incrementos do [roadmap](11-ROADMAP.md).

## M5-A — Agendador reproduzível

O commit `a5ac67f` fixou `ts-fsrs@6.0.1`, o modelo FSRS-6 e o formato de estado 1. A configuração registra os pesos efetivos, retenção desejada de 90%, etapas de 1 e 10 minutos, reaprendizagem de 10 minutos, intervalo máximo de 36.500 dias e fuzzing desabilitado. A interface do agendador recebe a avaliação e um relógio explícito. As datas persistidas são timestamps em milissegundos. [Documentação da biblioteca](https://open-spaced-repetition.github.io/ts-fsrs/guide/quick-start)

### Evidência HVA07

Com o relógio fixado em 01/12/2026 às 12h UTC, as quatro primeiras avaliações produziram estes resultados.

| Avaliação | Próxima revisão | Tipo |
|---|---|---|
| Errei | 12h01 UTC | Aprendizagem |
| Difícil | 12h05min30s UTC | Aprendizagem |
| Bom | 12h10 UTC | Aprendizagem |
| Fácil | 09/12/2026 às 12h UTC | Regular |

O teste serializou e restaurou um estado de revisão regular. A avaliação Errei no vencimento gerou reaprendizagem em 10 minutos nos dois casos. O adaptador rejeitou relógio regressivo e versão de estado incompatível. Reexecute com `npm run test:fsrs`.

## M5-B — Estudar cartões novos

O commit `4b925fa` acrescentou a coleção RACS de cartões e o estudo pela aula. O complemento local do schema valida os campos e os limites aprovados. O importador rejeita IDs duplicados e Markdown inválido. O verso aparece após ação explícita. Revelar preserva a agenda. Na avaliação, o estado, a configuração imutável e o log são gravados na mesma transação.

No Chromium, a primeira avaliação Bom agendou a revisão para dez minutos depois e preservou a data ao recarregar. A avaliação inicial manteve o saldo de XP.

## M5-C — Revisões programadas

A central separa vencidos e futuros. A agenda futura agrupa o restante do dia, amanhã, o restante dos próximos sete dias e datas posteriores. O estudante pode filtrar as revisões pelo conteúdo, curso ou aula. Conteúdos removidos ficam fora da fila e a readição do mesmo snapshot recupera as datas. Um arquivo de cartões ausente no cache oferece caminho de volta à aula para recuperação.

O teste de ponta a ponta confirmou a passagem de futuro a vencido no instante exato, suspensão e readição com a data original e preservação do estado após reabrir. Duas abas competiram pela mesma avaliação regular. Apenas uma transação registrou a revisão e concedeu 5 XP, mesmo com a avaliação Errei. A reaprendizagem subsequente ficou sem recompensa.

Um ensaio separado no Chromium abriu o build de M4, importou um curso e confirmou uma resposta. Após carregar o build de M5 na mesma origem, a versão nativa do IndexedDB avançou de 40 para 60. A entrada da biblioteca, a sessão e a tentativa continuaram idênticas, as novas coleções estavam vazias e a reabertura ocorreu sem consultas ao GitHub.

## Estado de entrega

Os três incrementos foram implementados e validados localmente. O preview hospedado e a publicação normativa do schema de cartões continuam pendentes. A próxima etapa do roadmap é M6 — Progresso e estatísticas básicas.

- `npm run check` passou com formatação, lint, tipos, dois testes FSRS e build.
- `npm run test:e2e` passou com 29 testes no Chromium.
