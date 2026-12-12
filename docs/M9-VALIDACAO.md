# M9-A — Validação do MVP

Base integrada `3f972020057c9e4caa632a11b0f1f0f6b4390645`, [PR #11](https://github.com/RepoAcademy/repoacademy-web/pull/11). O [CI pós-merge de M8](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48917587146) passou. Esta matriz distingue verificação automatizada, execução que usa conteúdos públicos e evidência ainda pendente. O resultado do candidato identificável está no relatório de M9.

| Critério | Evidência e situação |
|---|---|
| AMVP001 | Abrir a SPA e acessar rota interna sem conta em perfil limpo. Coberto em Playwright local. |
| AMVP002 | Descoberta e validação do catálogo no E2E com fixture. HVA02 resolveu e importou o guia público no Chrome. |
| AMVP003 | HVA02 importou também Leitura de mapas sem mudança de código. |
| AMVP004 | E2E cobre erros RACS e preservação da entrada anterior. |
| AMVP005 | E2E percorre uma trilha e retoma posição. O guia 0.2.0 também foi percorrido no Chrome pela revisão candidata do catálogo, com 4 de 4 aulas concluídas após reabrir. A recomendação pública aguarda curadoria. Consulte a [evidência complementar](M9-RELATORIO.md#trilha-do-guia-oficial--12122026). |
| AMVP006 | E2E confere múltipla escolha, verdadeiro/falso e feedback após confirmação. |
| AMVP007 | E2E verifica retomada, repetição e consulta ao resultado anterior. |
| AMVP008 | E2E revela e avalia cartão novo com gravação após confirmar. |
| AMVP009 | Dois testes FSRS com relógio fixo e E2E com recarga verificam a persistência do agendamento. |
| AMVP010 | E2E verifica a fronteira do vencimento e a fila após readição. |
| AMVP011 | E2E reabre a aula, a agenda e o questionário com os registros preservados. |
| AMVP012 | E2E compara o painel com 50% de progresso, 50% de acertos e duas revisões com estados distintos. |
| AMVP013 | E2E disputa conclusões e revisões entre abas e snapshots. Reenvio equivalente constatado em M7. |
| AMVP014 | E2E exporta e restaura em outro perfil. M8 também verificou um histórico de 10.000 tentativas. |
| AMVP015 | E2E rejeita arquivo inválido e preserva o histórico diante de escrita abortada ou prévia obsoleta. |
| AMVP016 | E2E verifica CSP e o player por ação explícita. HVA02 conferiu o tráfego GitHub real. Cabeçalhos do deployment final seguem pendentes. |
| AMVP017 | Chrome e larguras de 360 e 1.280 px CSS avaliados. Matriz física, últimas duas versões por produto e tecnologias assistivas seguem pendentes. |
| AMVP018 | RACS, instruções e template publicados. A validação do contrato de autoria integral depende dos schemas normativos de questionários e cartões. |
| AMVP019 | CI executou os testes críticos do merge de M8. Repetir no SHA integrado do candidato. |
| AMVP020 | Verificar somente após promoção autorizada na origem pública. |

## Verificações e limites do ambiente

- Ubuntu 24.04, Linux x86-64, Node 24.20.0 e npm 11.19.0. Chrome desktop 157.0.8103.78. No preview local, o axe-core 4.14.1 apontou zero ocorrências nas regras WCAG 2 A/AA, 2.1 A/AA e 2.2 AA avaliadas em 18 combinações de rota, tema e largura. Foram nove rotas em 1.280 px no tema claro e 360 px no escuro. A inspeção habilitou a injeção do auditor no ambiente isolado. Os testes de CSP usaram a configuração normal.
- O teclado levou o foco ao conteúdo principal pelo link de atalho. Na confirmação de exclusão, o foco inicial foi para Cancelar e Escape devolveu o foco ao botão de abertura.
- O LCP do painel vazio em 360 px teve mediana de 336 ms em cinco navegações no Chrome de laboratório, sem limitação de rede ou CPU. A amostra não representa aparelho físico nem a medição oficial de publicação. Cobertura do núcleo e latência p95 de operações seguem pendentes.
- HVA02 executou no Chrome com o guia oficial `ee4ca80` e Leitura de mapas `7fedda5`. Foram 14 e 9 solicitações GitHub, respectivamente. O navegador não enviou cookies, autorização ou referenciador nas requisições observadas. Todas as aulas abriram, com zero requisições adicionais depois da importação. O ensaio usa os dois materiais públicos no mesmo build.
- Firefox 159.0 do Playwright executou nove cenários de navegação, catálogo, trilha, questionário, agenda, painel, concorrência e restauração. O recorte passou. O teste Chromium de duas abas passou a capturar ambos os controles antes da disputa, para evitar que a substituição imediata do botão bloqueie o segundo clique da automação.

## Protocolo de avaliação com estudantes

Reservar 3 a 5 voluntários adultos para sessões individuais em preview protegido. Cada pessoa usa um perfil isolado e dados fictícios. Informar previamente a finalidade, a participação voluntária e como parar. Registrar um código de sessão, navegador, dispositivo, conclusão, erros, pedidos de ajuda e feedback. Evitar nomes, gravações, backups reais e dados pessoais.

| Jornada | Tarefa entregue ao participante |
|---|---|
| JUX001 | Encontre o guia pelo catálogo. Depois, adicione um segundo curso usando seu endereço do GitHub. |
| JUX002 | Abra uma trilha, conclua uma aula, reabra a aplicação e encontre onde continuar. |
| JUX003 | Responda a uma questão, interrompa e retome. Consulte o resultado e tente novamente. |
| JUX004 | Revele e avalie um cartão novo. Encontre uma revisão preparada para vencer durante a sessão. |
| JUX005 | Exporte seus dados fictícios e restaure o arquivo em outro perfil. Confira o painel. |

Registrar por sessão o resultado de cada tarefa e a evidência observada. Consolidar bloqueios por severidade, reprodução, requisito afetado e ação de correção. A avaliação com voluntários segue pendente.
