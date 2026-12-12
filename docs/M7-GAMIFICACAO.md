# M7 — Gamificação básica

O trabalho partiu de `725d90f`, integração de M6 pelo [PR #9](https://github.com/RepoAcademy/repoacademy-web/pull/9). O [CI pós-merge de M6](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48902631127) passou. M7 cobre MVP10, AMVP013 e as verificações de atomicidade de XP previstas em HVA05. [Roadmap](11-ROADMAP.md)

## M7-A — Política e atomicidade

O commit `014a104` centraliza a política de XP aplicada por aulas e revisões. A primeira conclusão lógica concede 10 XP, inclusive em aula opcional. A revisão regular vencida e elegível concede 5 XP, inclusive com a avaliação Errei. Primeiro estudo, reaprendizagem e revisões em um snapshot equivalente fora do fluxo recompensável preservam a aprendizagem sem conceder XP.

A transação da revisão revalida a definição do cartão antes de gravar estado, log e eventual recompensa. As chaves dos eventos e a versão da política 1.0.0 seguem o formato dos dados existentes. Nenhuma migração do IndexedDB é necessária.

No Chromium, duas abas disputaram a conclusão da mesma aula e a avaliação do mesmo ciclo. Cada evento gerou uma recompensa. Dois snapshots do mesmo cartão registraram ambas as avaliações e apenas uma recompensa. A falha injetada na gravação do XP abortou a atualização da aula e, em outro teste, do estado e do log de revisão.

Um ensaio separado no Chromium repetiu a mesma operação de revisão com o mesmo identificador. O resultado original foi recuperado e o banco manteve os dois logs esperados, de primeiro estudo e de revisão, e uma recompensa. Reenviar o mesmo identificador com avaliação diferente foi rejeitado.

## M7-B — Experiência no painel

O painel apresenta o XP acumulado e os subtotais de aulas e revisões, incluindo os valores de conteúdos removidos. A evolução usa os últimos sete dias com recompensas, no fuso do navegador, com ganho diário, valor acumulado e barras acompanhadas por valores textuais. O saldo usa os valores registrados nos eventos.

O painel aberto em outra aba mostrou 0 XP no início, 10 XP após a conclusão e 15 XP após a revisão regular. O saldo e as duas entradas da evolução permaneceram após remover o curso e recarregar. O teste usou uma tela de 360 px.

- `npm run check` passou com formatação, lint, tipos, testes do agendador e build.
- `npm run test:e2e` passou com 35 testes no Chromium.

## Entrega

O próximo marco é M8 — Portabilidade, com exportação e restauração de backup, limpeza de cache e exclusão confirmada. O preview hospedado de M7 fica pendente.
