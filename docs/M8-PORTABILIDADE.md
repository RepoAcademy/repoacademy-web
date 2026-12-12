# M8 — Portabilidade dos dados

O trabalho partiu de `58ffd92`, integração de M7 pelo [PR #10](https://github.com/RepoAcademy/repoacademy-web/pull/10). O [CI pós-merge](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48914637336) passou. M8 cobre o backup e a restauração de MVP12, a gestão dos registros locais e as verificações de HVA06. [Roadmap](11-ROADMAP.md)

## M8-A — Exportação consistente

O commit `c94ddfa` implementou o RABF 1.0.0. Em Configurações → Backup dos estudos, a exportação lê as coleções duráveis em uma transação e valida o JSON antes de oferecê-lo para download. O arquivo inclui biblioteca, progresso, posições, questionários, tentativas, agenda e logs FSRS e XP. O cache, o tema e os controles de concorrência ficam no navegador. O limite experimental é 50 MiB, com JSON UTF-8 e profundidade máxima de 32 níveis. O arquivo contém histórico em texto legível e deve ser guardado com segurança.

O [schema executável](../scripts/rabf-schema.mjs) é compilado em um validador Ajv Standalone no build. A validação rejeita chaves duplicadas, campos desconhecidos, versões não suportadas e inconsistências entre entidades.

Em um ensaio no Chromium, um JSON válido preenchido até exatamente 50 MiB chegou à prévia. A leitura rejeitou um byte além do limite e um documento com 33 níveis. O ensaio de equivalência com histórico usou o arquivo representativo descrito a seguir.

## M8-B — Validação e restauração

O commit `41c961e` acrescentou seleção de arquivo, prévia comparativa e confirmação da substituição integral. O arquivo é validado localmente. Alterações em outra aba renovam a prévia e exigem nova confirmação. A restauração reconstrói índices e controles locais em uma transação, gera uma nova identidade do conjunto de dados e mantém o formato do banco. A agenda e o XP são preservados. Materiais ausentes podem ser recuperados pela aula na revisão de origem.

No Chromium, um segundo perfil exportou dados logicamente iguais aos do primeiro, incluindo uma resposta confirmada, um rascunho, a primeira conclusão, agenda, histórico de revisão e 15 XP. O segundo perfil manteve seu tema e a operação não consultou o GitHub. Versão futura, chave duplicada, UTF-8 inválido, prévia desatualizada e falha de escrita preservaram os dados anteriores.

Um ensaio adicional restaurou e reexportou um histórico sintético com 10.000 tentativas em 200 sessões. O arquivo tinha 3.936.519 bytes. A prévia levou 781 ms e a confirmação levou 421 ms nessa execução local no Chromium. A comparação ignorou a ordem de coleções sem ordem lógica. Os registros coincidiram.

## M8-C — Cache e exclusão

A tela de armazenamento exibe as estimativas disponibilizadas pelo navegador e permite medir o tamanho exportável. A limpeza de cache remove as cópias baixadas de materiais e catálogo, com proteção entre abas via Web Locks. Uma tela de estudo aberta impede a limpeza. A exclusão integral exige confirmação e oferece o caminho de exportação. Ela preserva tema e cache e invalida confirmações anteriores vinculadas a outra geração. [Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)

O teste em 360 px verificou a recusa da limpeza enquanto outra aba estudava, a recuperação de material após limpar, a recusa de uma confirmação de remoção anterior à restauração e o cancelamento da exclusão com retorno de foco. A exclusão confirmada preservou o tema e o cache recuperado.

- `npm run check` passou com formatação, lint, tipos, dois testes do agendador e build.
- `npm run test:e2e` passou com 39 testes no Chromium.

## Próximo marco

M9 consolida a validação do MVP, inclui verificação em dispositivos e avaliação com voluntários e prepara a decisão de publicação do beta. A validação de M8 em preview hospedado e nos demais navegadores segue pendente.
