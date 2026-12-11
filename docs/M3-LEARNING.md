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

## M3-B — Percurso da trilha

A visão do conteúdo lista as trilhas declaradas no manifesto e mantém todos os cursos disponíveis. Cada trilha mostra objetivos, pré-requisitos, proporção de aulas obrigatórias concluídas e cursos na ordem recomendada. A pessoa pode retomar a última aula aberta ou escolher uma aula e um curso fora da sequência. A recomendação usa a primeira aula obrigatória pendente. O progresso e a posição continuam vinculados ao curso e ao snapshot.

O cenário automatizado exercitou uma trilha de dois cursos. A pessoa abriu o segundo curso antes do primeiro, concluiu uma aula e, após fechar a aba, retomou a aula com o progresso preservado. A aula ganhou um painel recolhível com os módulos e a navegação do curso. A preferência de tema claro, escuro ou do sistema foi verificada após recarregar.

## M3-C — Vídeo sob demanda

A aplicação valida as referências YouTube e as transcrições declaradas no conteúdo RACS. O adaptador usa apenas o ID do vídeo e o início explícito para montar o destino. A pessoa precisa acionar **Carregar vídeo** para criar o iframe e usar o controle nativo para iniciar a reprodução. Trocar ou encerrar o vídeo desmonta o player anterior. A transcrição segue disponível no cache quando presente, e o link externo permanece acessível. O arquivo audiovisual fica no provedor.

A CSP autoriza frames apenas de `www.youtube-nocookie.com`. O iframe informa apenas a origem da página ao provedor e a política geral da aplicação continua `no-referrer`. Os testes cobriram ausência de contato antes do clique, endereço não autorizado, ação por teclado, uma única incorporação ativa, estado offline e conclusão sem depender do player. A exigência de identificação no referenciador foi verificada na documentação do provedor. [Requisitos do player YouTube](https://developers.google.com/youtube/terms/required-minimum-functionality)

### Evidências de HVA10 e HVA09

| Ensaio | Resultado |
|---|---|
| Chrome 157.0.8103.78 desktop, vídeo público Blender | Reprodução confirmou avanço do vídeo após ação explícita, sem login. |
| Mesmo Chrome, perfil móvel Pixel 7 emulado, vídeo público Google for Developers | Reprodução confirmou avanço do vídeo após ação explícita, sem login. |
| ID indisponível | O iframe mostrou **Vídeo indisponível** e a alternativa externa ficou visível. |
| Conexões ao YouTube | Zero antes da ativação nos três ensaios. O referenciador da requisição inicial continha apenas a origem local. |
| Teclado e dimensão de 360 px | A ativação funcionou por Enter. A aula manteve a largura da viewport e o acesso à transcrição. |
| LCP, cinco reaberturas locais no desktop | 340, 344, 344, 340 e 348 ms. Mediana de **344 ms** no build de produção servido em loopback, com aula sintética e cache aquecido. |

## Estado de entrega

M3-A, M3-B e M3-C foram implementados e validados em ambiente local. As evidências de HVA05 cobrem atomicidade, concorrência e migração. As de HVA10 cobrem playback público, indisponibilidade e ausência de tráfego prévio no Chrome. A avaliação inicial de HVA09 cobre teclado, tela estreita e LCP local.

`npm run check` e os 24 testes Playwright no Chrome passaram no build final. A repetição de HVA02 importou os dois cursos públicos, abriu as seis aulas e recarregou pelo cache sem voltar a consultar o GitHub.

O [PR #6](https://github.com/RepoAcademy/repoacademy-web/pull/6) registrou uma diferença de largura de 2 px no Chromium do CI. A navegação do cabeçalho passou a quebrar linhas em telas estreitas. O teste de vídeo em 360 px e o teste de tema passaram no Chromium local após a correção.

A revalidação em preview hospedado, a reprodução em celular físico e o caso de vídeo não listado seguem pendentes. A matriz completa de HVA09 permanece no plano de validação do beta. M3 foi integrado à `main` no commit `399320a`, com CI aprovado após o merge. [PR #6](https://github.com/RepoAcademy/repoacademy-web/pull/6) · [CI da main](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48692289800)
