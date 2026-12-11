# M4 — Exercícios e questionários

M4 parte da integração de M3 no commit `399320a`. O escopo segue os incrementos M4-A e M4-B do [roadmap](11-ROADMAP.md).

## M4-A — Responder e corrigir

A aula abre atividades de múltipla escolha com resposta única e de verdadeiro/falso. O importador verifica o gabarito, a identidade das questões, os limites e o Markdown antes de incluir o snapshot. O pacote RACS fixado no projeto ainda não inclui o schema de atividades. O build compila um complemento local baseado no RA-DOC-007 e nas definições comuns do pacote. O schema remoto permanece vinculado ao commit já registrado no lockfile.

A seleção gera um rascunho. A confirmação grava a resposta, o gabarito da revisão estudada e o resultado em uma transação. A interface apresenta correção e explicação depois da confirmação. A dica fica disponível por ação explícita, sem alterar a pontuação. A chave única por sessão e questão impede a duplicação de uma tentativa.

## M4-B — Retomar, finalizar e consultar

O questionário fixa a ordem e a revisão das questões no início. Há uma sessão aberta por atividade e snapshot. A pessoa pode voltar à posição salva, recuperar rascunhos, revisar respostas confirmadas e finalizar depois de responder todas as questões. O abandono pede confirmação, descarta rascunhos e mantém as tentativas confirmadas. Refazer cria uma sessão independente. O histórico apresenta acertos, erros e questões pendentes e preserva a resposta e o gabarito registrados mesmo se o arquivo original sair do cache.

## Evidências

`npm run check` e os 27 testes Playwright passaram no Chromium local.

- A jornada no Chromium exercitou dica, resposta incorreta e correta, rascunho após recarregar, retomada, finalização, abandono e repetição com histórico preservado.
- A falha de gravação simulada reverteu a confirmação e preservou a seleção. O reenvio em duas abas gerou uma única tentativa.
- A importação rejeitou um gabarito que não correspondia a nenhuma alternativa.
- No Chrome 157.0.8103.78, a migração do Dexie de 3 para 4 preservou a biblioteca, a conclusão, a posição e o XP criados pelo build integrado de M3. A aula continuou legível sem requisições ao GitHub.

M4 foi integrado à `main` em `1f9c935` e o CI pós-merge passou. O preview hospedado de M4 e a publicação normativa do schema de atividades no repositório RACS continuam pendentes. [PR #7](https://github.com/RepoAcademy/repoacademy-web/pull/7) · [CI da main](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48827717552)
