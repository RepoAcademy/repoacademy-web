# M2 — Especificação e motor de conteúdos

O idealizador aceitou M1 e autorizou a continuidade em 10/12/2026. A fundação foi integrada no [PR #1](https://github.com/RepoAcademy/repoacademy-web/pull/1), commit `77765f88c8f12cd8ea9a7c977cea177c7b8e14b9`. Este registro acompanha a execução do [roadmap de M2](11-ROADMAP.md).

## Retomada de M2

| Incremento | Estado e evidência | Continuidade |
|---|---|---|
| M2-A | HVA01 confirmada no Chrome com leitura REST/Raw sem credenciais. | Reutilizar a estratégia REST/Raw no ensaio com cursos reais. |
| M2-B | Contrato estrutural candidato publicado em `repoacademy-spec` no commit `0a5d55c`. | Ampliar o contrato conforme os recursos educacionais entrarem no fluxo. |
| M2-C | Estrutura, leitura de Markdown, recuperação seletiva, descarte automático e quota nativa do Chrome verificados no preview protegido de `7113178`. | Usar o motor integrado como base para o ambiente de aprendizagem de M3. |
| M2-D | [Curso oficial](https://github.com/RepoAcademy/course-repoacademy-guide/tree/ee4ca800a5f5a6d429bb82858814621a2ea3a6d0), [segundo curso](https://github.com/RepoAcademy/course-leitura-de-mapas/tree/7fedda543bb969a750e9a1f14f69dbeb32258cfe) e [template teórico](https://github.com/RepoAcademy/repoacademy-template/tree/c90817c64b966cfc049eaf4124b1facacc57c305) públicos. HVA02 passou no build local. As duas importações também passaram no preview protegido. | Completar o template com os recursos previstos quando o motor os suportar. |
| M2-E | [Schema independente](https://github.com/RepoAcademy/repoacademy-spec/tree/27f13e496673020090399bfc5f12c0a6fd8f1d5b/schemas/catalog/v1.0.0) e [catálogo público](https://github.com/RepoAcademy/repoacademy-catalog/tree/2bbd735ca117e6d3a30ac9eddc4f3b778a2e8cae) publicados com workflow aprovado. O catálogo, o SHA recomendado e a importação independente foram verificados no mesmo preview protegido. | Usar o guia oficial como roteiro de validação de M3. |

## Integração à main

Em 10/12/2026, os PRs [#2](https://github.com/RepoAcademy/repoacademy-web/pull/2) e [#3](https://github.com/RepoAcademy/repoacademy-web/pull/3) atualizaram `actions/checkout` e `actions/setup-node`. O [PR #5](https://github.com/RepoAcademy/repoacademy-web/pull/5) integrou M2 em seguida no commit `007f65e3e917da41fc469f40004aef048b381391`. O [CI da main](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48594821189) passou após o merge. O [PR #4](https://github.com/RepoAcademy/repoacademy-web/pull/4) ficou aberto para revisão de compatibilidade dos tipos com Node 24.

**Próxima etapa do roadmap.** M3-A prevê persistir a conclusão de aulas e a posição de estudo. A validação segue HVA05 e os cenários de integridade e concorrência do [roadmap](11-ROADMAP.md).

## M2-A — Distribuição pública sem credenciais

**HVA01 confirmada nas condições do ensaio.** Um navegador abriu uma página servida em loopback com a CSP da aplicação, consultou a REST API do GitHub e leu um arquivo pelo Raw na mesma revisão. O ensaio usou Node.js 24.20.0, npm 11.19.0, Google Chrome 157.0.8103.78 e o repositório público `RepoAcademy/repoacademy-web` no SHA do merge de M1. `index.html` serviu como arquivo de transporte.

### Reprodução

```sh
npm ci
npx playwright install chromium
npm run poc:hva01
```

Se o Chrome já estiver instalado, `npm run poc:hva01 -- --chrome` usa esse navegador. O script executa até cinco GETs públicos, sem cookies, cabeçalho de autorização ou referenciador. Os cenários de cota, redirecionamento inesperado e falha de rede usam respostas de um servidor local. O timeout de 8 s e o limite de 256 KiB por resposta delimitam o experimento. Os limites do produto serão definidos com conteúdo representativo.

### Resultado observado em 10/12/2026

| Chamada real no Chrome | Resultado | Bytes lidos pelo Fetch | Tempo |
|---|---|---:|---:|
| REST `GET /repos/RepoAcademy/repoacademy-web` | 200 via CORS, ID `1475118953` e repositório público | 7.145 | 479 ms |
| REST `GET /repos/…/git/commits/{sha}` | 200 via CORS, SHA conferido | 2.939 | 306 ms |
| Raw `/{owner}/{repo}/{sha}/index.html` | 200 via CORS, conteúdo esperado | 301 | 65 ms |
| REST `GET /repos/…/releases/latest` | 404. Nenhum asset de release pôde ser avaliado nesta origem | 144 | 279 ms |
| REST `GET /repos/…/zipball/{sha}` | `TypeError` com `redirect: "error"`. Uma sondagem HEAD separada confirmou 302 para `codeload.github.com` sem baixar o ZIP | — | — |

O fluxo principal usou duas chamadas REST e uma Raw. A REST expôs os cabeçalhos da cota primária ao JavaScript e apresentou limite 60. Raw não expôs cota numérica na resposta observada. Os bytes da tabela são do corpo lido pelo Fetch, que pode estar descomprimido. Os tempos representam uma execução e não constituem meta de desempenho. Uma comparação na mesma revisão obteve 130.746 bytes do endpoint `/commits/{sha}`. O endpoint `/git/commits/{sha}` confirmou o SHA com 2.939 bytes, sem trazer os dados do diff.

O navegador recebeu as respostas locais 403 com cota restante zero e horário de reset, e 429 com `Retry-After: 60`. Rejeitou o redirecionamento sem consultar o destino e reportou `TypeError` tanto para o redirecionamento recusado quanto para a conexão interrompida. A PoC não esgotou a cota real nem mediu o comportamento de backoff.

### Continuidade

O ensaio sustenta REST + Raw como transporte inicial conforme [ADR-0005](adr/ADR-0005-content-distribution.md). A comparação de transferência, memória e segurança de ZIP e assets de Releases permanece pendente. O resultado usa um arquivo da aplicação e não comprova compatibilidade RACS. A integração do adaptador, os limites operacionais e as hipóteses HVA02–HVA04 seguem no escopo de M2.

Referências de comportamento do provedor: [CORS](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests), [cotas REST](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [Git commits](https://docs.github.com/en/rest/git/commits) e [arquivos de repositório](https://docs.github.com/en/rest/repos/contents).

## M2-B — Primeiro contrato executável da RACS

Foi preparado o candidato `@repoacademy/spec` 0.1.0 no repositório local independente, commit `0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035`. O recorte RACS 1.0.0 inclui definições compartilhadas, manifesto, trilha, curso, módulo, aula e referência de vídeo em JSON Schema Draft 2020-12. Inclui também um curso mínimo com Markdown autoral e exemplos de entradas inválidas.

Com Node.js 24.20.0 e npm 11.19.0, `npm ci` instalou o lockfile e `npm test` passou nos nove casos. Ajv 8.20.0 gerou validadores Standalone em modo estrito, sem coerção ou mutação de dados. A suíte utilizou o código gerado com compilação dinâmica desabilitada. Inclui verificações estruturais associadas a CONF001, CONF004, CONF008, CONF011 e CONF014. Os formatos usam `bcp-47` 3.0.1 e `spdx-license-ids` 3.0.24; versões, licenças e finalidade constam no README do candidato.

O candidato foi publicado no repositório público [RepoAcademy/repoacademy-spec](https://github.com/RepoAcademy/repoacademy-spec/tree/0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035), com autorização do idealizador. Foram verificados o SHA da branch `main` e o acesso sem credenciais ao [schema do manifesto fixado por SHA](https://raw.githubusercontent.com/RepoAcademy/repoacademy-spec/0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035/schemas/v1.0.0/manifest.schema.json).

O pacote cobre forma e formatos. Validação semântica e referencial, leitura de JSON com detecção de duplicatas, demais tipos de recursos, equivalência entre autoria e aplicativo e HVA03 permanecem pendentes.

## M2-C — Pré-validação de um curso teórico

O motor passou a consumir o [contrato RACS fixado por SHA](https://github.com/RepoAcademy/repoacademy-spec/tree/0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035). O lockfile registra a integridade do pacote. O build executa o gerador Standalone do contrato, e o navegador utiliza apenas os validadores gerados.

- O adaptador GitHub confirma a identidade pública pela REST, resolve a branch padrão em um SHA e lê os arquivos desse SHA pelo Raw. As requisições omitem credenciais e o referenciador e rejeitam redirecionamentos. A leitura limita os bytes efetivos de cada arquivo e exige UTF-8 válido.
- A inspeção verifica manifesto, cursos, módulos, aulas teóricas e trilhas, incluindo IDs no escopo correto, vínculos entre documentos, versão, chaves JSON duplicadas e existência de teoria não vazia. Ela só devolve um resumo após concluir as verificações do recorte.
- O recorte sinaliza como não suportados os exemplos que dependem de imagens, atividades, flashcards ou vídeos. A interface de importação, o cache e a atualização atômica da biblioteca são entregas seguintes.

### Evidência de integração

Em 10/12/2026, com Node.js 24.20.0, npm 11.19.0 e Google Chrome 157.0.8103.78, passaram `npm ci`, `npm run check` e os cinco testes de `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. O ensaio gerou um build separado com a CSP da aplicação. Usou o curso mínimo do pacote fixado como fixture, com REST e Raw simulados. Confirmou a resolução por SHA, ausência de credenciais, execução dos validadores sob CSP, rejeição de chaves duplicadas, versão desconhecida, caminhos proibidos e IDs divergentes, e interrupção na falta de um arquivo obrigatório. A consulta direta ao GitHub também confirmou o formato da resposta REST de resolução da branch. Esta evidência cobre os validadores de HVA03.

### Markdown teórico sob CSP

A inspeção agora interpreta a árvore do Markdown antes de aceitar o recorte teórico. O componente React renderiza apenas o perfil permitido e sanitiza o HTML gerado. Links externos HTTPS abrem em nova aba com `noopener noreferrer`, sem consulta prévia. Tabelas, código como texto e listas de tarefas somente leitura foram exercitados. HTML, destinos proibidos, imagens, notas de rodapé e alertas do GitHub foram rejeitados no recorte. Os limites de complexidade usados no ensaio são 50.000 nós e 64 níveis na árvore, além do limite de 512 KiB por documento. Os dois limites da árvore são operacionais e serão revistos com conteúdo representativo.

O lockfile fixa `react-markdown` 10.1.0, `remark-gfm` 4.0.1 e `rehype-sanitize` 6.0.0, bibliotecas previstas no ADR-0030. `unified` 11.0.5 e `remark-parse` 11.0.0 já integram esse pipeline e são declaradas diretamente para que a inspeção possa usar o mesmo parser fora de React. As cinco dependências diretas têm licença MIT.

Na mesma configuração de Chrome e CSP, passaram os oito testes da suíte ampliada. Eles incluem renderização do perfil permitido sem requisições ao destino externo e rejeição do Markdown proibido antes de retornar um resumo da inspeção. HVA03 tem evidência local para os validadores Standalone e Markdown restrito no recorte teórico. Ainda é preciso revalidar no preview com conteúdo representativo e concluir HVA02 e HVA04.

### Importação e biblioteca local

As rotas `/explorar/importar` e `/biblioteca` já permitem verificar um repositório público, revisar metadados e confirmar a inclusão. O preparo valida todos os arquivos obrigatórios do recorte teórico antes de escrever na biblioteca. Cancelar ou falhar nessa etapa preserva o estado anterior.

O banco `repoacademy`, schema físico inicial 1, usa Dexie 4.4.7 (Apache-2.0). A inclusão grava referência, entrada e caches separados em uma transação sem rede. A transação verifica a geração local e o estado de inclusão. A mesma revisão permanece única, versões distintas podem coexistir após confirmação e a mesma versão educacional com outro SHA produz conflito. Remoção lógica tem confirmação e permite readicionar a mesma revisão. O cache inicial tem teto lógico de 200 MiB e informa a falha de gravação sem descartar referências; a política de descarte e a recuperação seletiva seguem pendentes.

No Chrome, sob a CSP de produção aplicada ao preview local e com as respostas GitHub simuladas, o fluxo preservou uma biblioteca vazia até a confirmação, atualizou outra aba após a gravação, manteve a inclusão após recarregar e permitiu remoção e readição sem duplicação. A suíte também verificou conflito, coexistência e reversão da transação numa falha de quota simulada. A tela de importação foi inspecionada em 390 px e 1.440 px sem rolagem horizontal. Os 11 testes de navegador passaram.

A biblioteca lista e gerencia os conteúdos ativos e removidos. A prova com repositórios educacionais independentes, a execução no preview autorizado e o descarte de cache ainda precisam de implementação ou evidência nos incrementos correspondentes.

### Consulta do curso e da aula pelo cache

A biblioteca abre a visão geral do conteúdo, a estrutura do curso e a aula teórica, nas rotas RUX014, RUX016 e RUX017. As URLs preservam a revisão escolhida. A estrutura mantém a ordem de módulos e aulas do autor, e a aula oferece anterior e próxima quando aplicável. O navegador lê apenas a revisão ativa e revalida a estrutura e o Markdown recuperados do cache antes de renderizar. Material ausente, corrompido ou marcado como removido tem estado explícito e acesso de volta à biblioteca. O recorte consulta conteúdo, sem iniciar o registro de posição ou conclusão de M3.

Os 13 testes no Chrome verificaram acesso, navegação e recarregamento usando o IndexedDB sem novas consultas ao GitHub depois da importação. O ensaio também confirmou a atualização quando a revisão é removida em outra aba e a rejeição de Markdown corrompido sem remover a entrada da biblioteca. A evidência ainda usa repositório simulado e o preview local com a CSP da aplicação.

## M2-D — Curso de referência aprovado

**Decisão v1.0, aprovada pelo idealizador em 10/12/2026.** Adotar **Primeiros passos no RepoAcademy** como curso de referência em lugar de Redes de Computadores. O guia ensina o fluxo que o piloto precisa observar: escolher o repositório, conferir a prévia, importar, navegar e distinguir versões. O README pode ser lido antes da importação e orienta o primeiro acesso, evitando depender do próprio curso para descobrir como importá-lo.

A decisão foi registrada no [escopo do MVP v1.2.0](03-MVP-SCOPE.md), em DES157 na [especificação de conteúdos v1.1.0](06-CONTENT-SPECIFICATION.md) e no [roadmap v1.1.0](11-ROADMAP.md#m0124--estrutura-e-ativação-dos-repositórios). O segundo conteúdo de assunto independente continua previsto para HVA02, e os critérios do MVP permanecem vigentes. Questões, flashcards e demais recursos exigidos pelo MVP deverão ser exercitados conforme o suporte do motor.

**Primeiro recorte publicado.** [`RepoAcademy/course-repoacademy-guide`](https://github.com/RepoAcademy/course-repoacademy-guide), repositório público ID `1491413998`, versão educacional `0.1.0`, RACS `1.0.0`, conteúdo autoral em português sob CC BY 4.0. A branch `main` aponta para `ee4ca800a5f5a6d429bb82858814621a2ea3a6d0`, e o [manifesto fixado por SHA](https://raw.githubusercontent.com/RepoAcademy/course-repoacademy-guide/ee4ca800a5f5a6d429bb82858814621a2ea3a6d0/repoacademy.json) pôde ser lido sem credenciais. O guia contém dois módulos e quatro aulas teóricas, com prática orientada em Markdown.

**Evidência.** O build local da aplicação no commit `e65359f` importou os arquivos do candidato no Google Chrome 157.0.8103.78 sob a CSP de produção, com REST e Raw simulados. A confirmação salvou o curso no IndexedDB. As quatro aulas foram abertas na ordem prevista e a última foi recarregada. Houve 14 requisições simuladas na importação e nenhuma consulta ao GitHub durante a leitura. O ensaio confirma a compatibilidade do candidato com o recorte atual e mantém HVA02 e a verificação em preview como pendências.

**Verificação após a publicação.** No build local da aplicação em `9d1a267`, o Chrome 157.0.8103.78 importou a revisão pública sob a CSP da aplicação usando GitHub real. Foram 14 requisições com HTTP 200 durante a importação: duas à REST para identificar a origem e resolver a revisão, e doze à Raw fixadas pelo SHA. Nenhuma enviou credenciais ou referenciador. O navegador abriu as quatro aulas e recarregou a última, sem novas requisições ao GitHub. Esta evidência cobre a primeira origem real. O segundo repositório e a validação em preview hospedado seguem pendentes.

### Template teórico e segundo conteúdo

- **`repoacademy-template`**, commit local `c90817c64b966cfc049eaf4124b1facacc57c305`. Inclui manifesto, curso, módulo, aula em Markdown, instruções de autoria, licenças e workflow estrutural. O workflow usa Actions fixadas por SHA, somente leitura, checkout sem persistência de credenciais e instalação pelo lockfile com scripts de instalação desativados. Os validadores Standalone vêm de `repoacademy-spec` no SHA `0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035`. Atividades e flashcards seguem pendentes para completar o template previsto no roadmap.
- **`course-leitura-de-mapas`**, commit local `7fedda543bb969a750e9a1f14f69dbeb32258cfe`. Foi gerado a partir da estrutura técnica desse template. Usa identidade própria, `leitura-de-mapas`, e duas aulas autorais sobre legenda e escala, em CC BY 4.0.

`npm ci --ignore-scripts` e `npm run validate` passaram nos dois candidatos. A validação também passou numa extração limpa do template e rejeitou um ID de aula divergente em caso controlado. Ela cobre estrutura e referências locais. O motor da aplicação complementa com as verificações do conteúdo Markdown e do JSON.

Com o mesmo build local da aplicação no commit `93ac58a`, no Chrome 157.0.8103.78 sob a CSP da aplicação, foram importados o guia oficial pelo GitHub real (14 requisições), Leitura de mapas com REST/Raw simulados a partir dos arquivos do candidato (9) e o exemplo do template com REST/Raw simulados (7). Os três ficaram na mesma biblioteca, cada um com seu SHA. O Chrome abriu a primeira aula de cada curso e recarregou a segunda aula de Leitura de mapas sem novas consultas ao GitHub. Essa foi a verificação anterior à publicação dos candidatos.

### Publicação e ensaio HVA02 com origens reais

Em 10/12/2026, com autorização do idealizador, foram publicados `RepoAcademy/repoacademy-template` (ID `1491424744`) e `RepoAcademy/course-leitura-de-mapas` (ID `1491424730`), com os SHAs locais acima. A API do GitHub confirmou visibilidade pública para ambos e `is_template: true` para o template. Passaram os workflows dos commits publicados: [template](https://github.com/RepoAcademy/repoacademy-template/actions/runs/48569731735) e [Leitura de mapas](https://github.com/RepoAcademy/course-leitura-de-mapas/actions/runs/48569720418). O curso independente foi derivado da revisão local do template; a criação pelo botão **Use this template** ainda não foi exercitada.

**HVA02 confirmada no recorte teórico, em preview local.** No mesmo build do código da aplicação em `cd7f4d4`, com Google Chrome 157.0.8103.78, a aplicação importou o guia oficial em `ee4ca80` e Leitura de mapas em `7fedda5` diretamente do GitHub, sem simulação. Foram 14 requisições na primeira importação e 9 na segunda, todas HTTP 200 e sem credenciais ou referenciador. Os dois cursos ficaram na mesma biblioteca em revisões distintas. As quatro aulas do guia e as duas de Leitura de mapas foram abertas; o Chrome recarregou a última aula de cada curso sem consultar o GitHub novamente.

Para repetir a verificação, use `npm run poc:hva02` após instalar o Chromium do Playwright ou `npm run poc:hva02 -- --chrome` com Chrome instalado. A prova usa as revisões exatas registradas aqui e depende de acesso ao GitHub. O ensaio em preview hospedado e a validação de limites e quotas de HVA04 seguem pendentes.

## M2-E — Primeira entrada do catálogo

- **`repoacademy-catalog`**, commit local `e02d3b84d2e412acfbaa07e93d374beab61cac35`. A entrada de Primeiros passos no RepoAcademy usa a origem pública ID `1491413998`, o ID lógico `guia-repoacademy`, a versão educacional `0.1.0` e o SHA `ee4ca800a5f5a6d429bb82858814621a2ea3a6d0`. Todos os metadados, inclusive dificuldade e tags, correspondem ao manifesto. O segundo curso segue no ensaio de importação independente.
- **`repoacademy-spec`**, branch local `m2/catalog-schema`, commit `27f13e496673020090399bfc5f12c0a6fd8f1d5b`. O schema independente do catálogo 1.0.0 gera um validador Standalone próprio e reutiliza as definições comuns da RACS. A revisão preserva os schemas educacionais publicados.

Em 10/12/2026, os 11 testes da especificação passaram. O verificador da entrada confirmou via GitHub REST e Raw a identidade pública da origem, o manifesto no SHA declarado e a correspondência dos campos obrigatórios e opcionais. Uma execução controlada com título alterado foi rejeitada. A verificação faz leituras públicas e não executa conteúdo do curso.

O idealizador aprovou a curadoria da primeira entrada e autorizou a publicação. O aceite foi registrado em `2026-12-10T14:45:10Z`. O schema foi disponibilizado primeiro na especificação, commit `27f13e496673020090399bfc5f12c0a6fd8f1d5b`. Depois foi publicado o [catálogo público](https://github.com/RepoAcademy/repoacademy-catalog), ID `1491437335`, commit `2bbd735ca117e6d3a30ac9eddc4f3b778a2e8cae`. O [catalog.json fixado por SHA](https://raw.githubusercontent.com/RepoAcademy/repoacademy-catalog/2bbd735ca117e6d3a30ac9eddc4f3b778a2e8cae/catalog.json) foi lido sem credenciais e revalidado contra a origem pública. O [workflow remoto](https://github.com/RepoAcademy/repoacademy-catalog/actions/runs/48571777143) passou com o schema fixado.

### Integração na aplicação

`/explorar` lista as entradas do catálogo oficial e abre os detalhes em `/explorar/:provider/:repositoryId/:contentId`. `/explorar/importar` mantém a entrada independente por URL. O cache do IndexedDB conserva o último catálogo válido, consulta a origem depois de 24 h ou sob comando e distingue a tentativa mais recente da última validação. A aplicação busca o conteúdo oficial quando a pessoa solicita a verificação, confirma a identidade do repositório e compara o manifesto no SHA recomendado com os metadados curados antes de oferecer a inclusão.

`npm run check` e `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` passaram. Os 15 testes incluem a seleção do SHA recomendado mesmo quando a branch avançou, a preservação do catálogo após uma revisão inválida, a reconsulta após 24 h e o bloqueio de um manifesto divergente. No preview local sob a CSP da aplicação, o Chrome abriu a tela em 375 px, adicionou Primeiros passos no RepoAcademy no SHA `ee4ca80` pelo catálogo público e adicionou Leitura de mapas pelo fluxo independente. Foram 25 requisições públicas, sem credenciais ou referenciador. O repositório do guia recebeu 13 requisições, iniciadas após a ação de verificação e sem consulta à branch do curso.

A primeira entrada não declara capa. A exibição de capas fica para um incremento com recursos de imagem validados.

## Preview protegido e HVA04

O [deployment protegido da Vercel](https://vercel.com/samuel-0vs-projects/repoacademy-web/79A2ZVrjQE8TPkKChS82UYYGbEkH) serviu os arquivos versionados do commit `59f86ff6df3ece7d2773db4bfc961172df562e39`. O acesso anônimo a `/explorar` retornou 302. O Chrome 157.0.8103.78, com viewport de 375 × 812 px, recebeu 200 e confirmou `script-src 'self'` na CSP. Foram adicionados o guia oficial em `ee4ca80` pelo catálogo e Leitura de mapas em `7fedda5` pela importação independente. O guia foi consultado somente após a ação de verificação e sem ler a branch do curso. Nenhuma requisição externa levou credencial, cookie ou referenciador. A credencial temporária da Vercel foi revogada e voltou a receber 302. A API confirmou zero credenciais de automação e o deployment ficou sem aliases.

| Snapshot | Arquivos educacionais validados e gravados | Bytes lógicos gravados | Heap JS antes / pico amostrado |
|---|---:|---:|---:|
| Primeiros passos no RepoAcademy (`ee4ca80`) | 12 | 5.909 | 3.386.988 / 5.333.788 B |
| Leitura de mapas (`7fedda5`) | 7 | 2.685 | 4.883.624 / 5.774.932 B |

Os arquivos e bytes vêm do manifesto e dos recursos no IndexedDB e excluem catálogo e índices. A medição de heap usa `Runtime.getHeapUsage` antes da verificação e amostras a cada 30 ms até a confirmação. São medidas do heap JS da página em uma execução com dois cursos pequenos, sem inferência sobre memória total ou desempenho próximo aos limites.

- **Interrupção.** A requisição inicial de Leitura de mapas foi retida até o cancelamento. As referências, inclusões e caches permaneceram iguais aos do guia já confirmado.
- **Falha de quota.** Um `QuotaExceededError` simulado na gravação de `libraryEntries` reverteu a transação. A interface informou a falha e manteve os dados anteriores. Depois de retirar a simulação, uma nova confirmação adicionou o segundo curso. A tentativa de impor quota pelo CDP não provocou uma falha real no IndexedDB.
- **Perda parcial.** Após a retirada controlada de um Markdown no perfil de teste, a aula dependente informou indisponibilidade. A aula seguinte abriu com o cache restante, sem consultar o GitHub. As duas referências e inclusões e o catálogo permaneceram disponíveis.

Esse preview comprovou preservação na perda parcial de cache. Os ensaios de recuperação, descarte automático e quota nativa foram executados em um build local posterior.

### Recuperação seletiva e descarte automático

A tela de leitura oferece **Recuperar arquivos da revisão** quando falta um arquivo válido. A recuperação reaproveita o cache e confirma a identidade da origem pública antes de buscar os arquivos necessários no SHA salvo. JSON e Markdown passam pelos mesmos validadores usados na importação. A gravação ocorre depois da validação e revalida a inclusão e a geração do banco na transação.

O cache educacional aplica teto lógico de 200 MiB e usa 80% da quota estimada como limiar preventivo quando o navegador disponibiliza a estimativa. O descarte prioriza registros com versão de validador incompatível, depois os de inclusões removidas, Markdown de inclusões ativas e sua estrutura. Em cada grupo saem primeiro os arquivos menos recentes. O cache em gravação fica protegido, e as alterações de cache, seu contador de bytes e a inclusão são atômicos. Um erro nativo de quota permite uma única nova tentativa com descarte adicional. O último catálogo válido fica preservado neste recorte.

No Chrome, a recuperação substituiu um Markdown corrompido após rejeitar uma resposta remota inválida. As duas tentativas consultaram apenas esse arquivo e a identidade do repositório, sem consultar a branch. Os testes de pressão sobre o cache verificaram prioridade, data do último acesso e o contador de bytes. Um Markdown com 524.288 bytes passou; com 524.289 bytes, a prévia foi bloqueada. Com quota nativa do Chrome reduzida a 256 KiB pelo CDP, o IndexedDB reverteu a gravação da segunda revisão e a única nova tentativa. A revisão anterior continuou disponível para leitura.

O ensaio agregado usou 100 aulas e 203 arquivos sintéticos, com os Markdown dimensionados para somar exatamente 52.428.800 bytes com os JSONs. No Chrome 157.0.8103.78, entre a verificação e a confirmação transcorreram 8.581 ms no preview local. O heap JS partiu de 3.010.276 bytes e atingiu pico amostrado de 6.775.932 bytes em intervalos de 100 ms. A medida cobre o heap JS amostrado, com texto sintético repetido, e serve apenas como observação dessa execução. A versão de 52.428.801 bytes foi bloqueada na inspeção e a revisão anterior permaneceu na biblioteca.

`npm run check` e os 18 testes Playwright no Chrome passaram. O ensaio HVA02 voltou a importar os dois cursos públicos, abrir as seis aulas e recarregar sem requisitar o GitHub após a inclusão.

### Revalidação do build no preview protegido

O [deployment de Preview na Vercel](https://vercel.com/samuel-0vs-projects/repoacademy-web/4BYg9VagSh3ATScnJet4toaVXBtJ) serviu o commit `71131787cdbec96dbbfd85d920295257274375fc`, com autenticação e sem aliases. `/explorar`, `/explorar/importar` e `/biblioteca` retornaram 200 com autenticação. O acesso anônimo a `/explorar` retornou 302.

No Chrome 157.0.8103.78, os dois cursos públicos entraram na mesma biblioteca pelos fluxos oficial e independente. Após a retirada controlada de `lessons/escolher-repositorio.md`, a aula afetada informou indisponibilidade, e a aula seguinte abriu sem consultar o GitHub. **Recuperar arquivos da revisão** fez uma chamada para confirmar a identidade do repositório e uma para buscar o Markdown no SHA aprovado. A aula voltou a abrir, inclusive após recarregar sem consultar o GitHub de novo. As referências, inclusões e volumes de cache voltaram ao mesmo estado anterior à retirada. As requisições ao GitHub ficaram sem credenciais ou referenciador.

Cinco cenários controlados também passaram no mesmo deployment. Eles cobriram importação pelo SHA recomendado, descarte por prioridade e último acesso com preservação das inclusões, o limite de 512 KiB de Markdown, duas transações revertidas sob quota nativa de 256 KiB e a rejeição seguida de recuperação de Markdown corrompido.

O ensaio agregado com conteúdo sintético gravou os 203 arquivos de 52.428.800 bytes em 8.590 ms entre verificação e confirmação. O heap JS passou de 3.010.876 para um pico amostrado de 6.624.248 bytes. A inspeção rejeitou a revisão de 52.428.801 bytes e a inclusão anterior permaneceu na biblioteca.

As credenciais temporárias foram revogadas. A API confirmou zero credenciais de automação. Após a propagação, a última credencial revogada recebeu 302. A evidência confirma HVA04 no recorte teórico integrado no PR #5.
