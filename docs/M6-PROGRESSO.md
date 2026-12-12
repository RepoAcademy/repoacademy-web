# M6 — Progresso e estatísticas básicas

O trabalho partiu de `19763e4`, integração de M5. O [CI pós-merge de M5](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48879718068) passou. A entrega cobre MVP09, UC010 e AMVP012 conforme o [roadmap](11-ROADMAP.md).

## M6-A — Indicadores derivados

O commit `a7115c7` reúne as leituras em uma transação somente de leitura do IndexedDB. A mesma regra calcula aulas obrigatórias concluídas para módulo, curso, trilha e snapshot. Aulas opcionais concluídas aparecem no total registrado. Estrutura ausente deixa o percentual indisponível. Um escopo conhecido sem aulas obrigatórias tem progresso não aplicável.

A taxa de acertos inclui respostas válidas confirmadas em conteúdos ativos, inclusive de sessões em andamento ou abandonadas. Rascunhos ficam de fora. A agenda usa os critérios da central de revisões. Conteúdo removido mantém os registros para readição e sai dos indicadores ativos. O painel deriva os resultados dos registros existentes, sem migração do banco.

## M6-B — Painel e continuidade

A rota `/dashboard` oferece a retomada da última aula disponível e das sessões de questionário em andamento. A agenda distingue cartões vencidos, futuros e indisponíveis. No primeiro acesso, o painel orienta a explorar ou importar cursos. Falha de leitura aparece como indisponibilidade.

## Evidências

O cenário de referência tem três aulas, duas obrigatórias. Foram concluídas uma obrigatória e uma opcional. O painel apresentou 50% de progresso e duas aulas concluídas registradas. Uma resposta correta em sessão abandonada e uma incorreta em sessão em andamento produziram 50% de acertos. Um rascunho ficou fora do cálculo. No instante testado, havia um cartão vencido e um futuro.

O teste reabriu a mesma sessão após recarregar, preservou o rascunho e acompanhou em outra aba a remoção e a readição do curso. Os casos de primeiro acesso em 360 px, ausência de aulas obrigatórias, estrutura ausente no cache e falha de leitura também foram verificados.

Em cinco leituras locais no Chromium com 10.000 tentativas sintéticas, a consulta levou entre 315 e 334 ms. Cada leitura contou 4.000 acertos em 8.000 tentativas de conteúdo ativo. A medição inclui a leitura do IndexedDB e a agregação, com o servidor de desenvolvimento local.

- `npm run check` passou com formatação, lint, tipos, dois testes do agendador e build.
- `npm run test:e2e` passou com 33 testes no Chromium.

## Próximo marco

M7 trata a validação da elegibilidade e atomicidade dos eventos de XP e a apresentação do total acumulado. M6 foi integrado pelo [PR #9](https://github.com/RepoAcademy/repoacademy-web/pull/9) em `725d90f`, com [CI pós-merge aprovado](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48902631127). O [preview de `main`](https://repoacademy-rh3nbo553-samuel-0vs-projects.vercel.app/dashboard) ficou disponível. O acesso anônimo a `/dashboard` retornou HTTP 302 para autenticação. Os testes funcionais registrados acima foram executados localmente.
