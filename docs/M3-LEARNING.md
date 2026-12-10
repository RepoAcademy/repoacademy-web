# M3 — Ambiente de aprendizagem

O trabalho partiu de `007f65e3e917da41fc469f40004aef048b381391`, merge de M2 na `main`. Este registro acompanha o [roadmap de M3](11-ROADMAP.md).

## M3-A — Conclusão e posição de estudo

O IndexedDB passou da versão 2 para a 3 no Dexie. A migração adiciona `lessonProgress`, `studyPositions` e `xpEvents`. A abertura de uma aula válida grava o acesso e a última posição do curso por snapshot na mesma transação. A página do curso oferece **Continuar aula** e calcula o progresso pelas aulas obrigatórias.

A conclusão é explícita e verifica a revisão, a geração do banco e a versão da inclusão ativa antes de gravar. O progresso é específico de cada snapshot. A primeira conclusão lógica concede 10 XP em uma transação com o progresso, usando a identidade do conteúdo, curso e aula para impedir duplicação entre abas e versões. A interface mantém a leitura disponível quando falha a gravação da posição e informa o resultado da conclusão depois da gravação.

### Evidências de HVA05

`npm run check` e os 20 testes de `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` passaram no build local.

- Os testes Playwright verificaram retomada da última aula, preservação da posição após endereço inválido, conclusão em duas abas e uma recompensa por aula lógica, inclusive quando duas versões foram concluídas.
- Falhas injetadas nas gravações da posição e do evento XP reverteram as respectivas transações. A leitura continuou disponível e a nova tentativa após retirar a falha gravou a conclusão.
- No Chrome 157.0.8103.78, um perfil com o guia instalado pelo build de M2 atualizou para M3-A na mesma origem local. A migração preservou a inclusão, a referência, o catálogo, o manifesto e os 11 recursos em cache. A aula foi concluída e a posição e o XP foram gravados sem novas requisições ao GitHub.

### Continuidade

M3-B adiciona percurso e retomada da trilha. M3-C adiciona vídeo por ação explícita. A evidência acima cobre HVA05 no recorte M3-A. A validação da jornada completa de M3 e a validação no preview hospedado seguem pendentes.
