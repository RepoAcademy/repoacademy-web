# Roadmap de implementação do RepoAcademy

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-012 |
| Versão documental | 1.1.0 |
| Data | 10/12/2026 |
| Estado | Revisão da referência de M2-D aprovada pelo idealizador em 10/12/2026 |
| Base oficial | [RA-DOC-012 v0.4.0](https://github.com/RepoAcademy/repoacademy-web/blob/7a444f2e6085e66aea12cbbd1dbca958c4c12163/docs/11-ROADMAP.md) |

## M0.12.1 — Estratégia de implementação e organização dos incrementos

Preservar os marcos M1–M10 do [escopo do MVP, § 17](03-MVP-SCOPE.md). Organizar o desenvolvimento por fluxos observáveis do estudante, com fundação mínima e provas de conceito (PoCs) orientadas por risco. O primeiro percurso completo atravessa M2 e M3: importar um conteúdo independente, abrir e concluir uma aula e recuperar o progresso após reabrir o navegador. Introduzir persistência desde o primeiro fluxo de aprendizagem.

A organização por camada facilitaria concentrar o trabalho em cada tecnologia, mas adiaria a descoberta de falhas de integração e identidade. Uma PoC abrangente anteciparia incertezas, porém elevaria o custo de prototipagem para um mantenedor e teria pouca representatividade para jornadas ainda inexistentes. A estratégia aprovada exige recortes pequenos e registro explícito dos contratos e evidências pendentes.

### Sequência, dependências e evidências esperadas

| Marco | Resultado verificável planejado | Dependências e hipóteses |
|---|---|---|
| M1 — Fundação técnica | Build reproduzível, verificações de PR, proteção da main e preview autorizado com rota direta e cabeçalhos verificados. | Registrar versões e licenças. Verificar HVA08. |
| M2 — Especificação e motor de conteúdos | Importar o curso de referência e um segundo repositório sem alterar a aplicação. Rejeitar entrada inválida com mensagem compreensível e sem inclusão parcial. | Contrato RACS executável, exemplos válidos e inválidos, REST/Raw, cache e CSP. Exercitar HVA01–04, catálogo curado e importação independente. |
| M3 — Aprendizagem guiada | Percorrer a trilha, concluir explicitamente uma aula e recuperar o progresso após reabertura. Verificar o player YouTube e ausência de contato com o provedor antes da ação do estudante. | Persistência, identidade e transações (HVA05). Iniciar avaliação de HVA09 e verificar HVA10 no fluxo de aula. |
| M4 — Exercícios | Confirmar e corrigir uma resposta, retomar a sessão interrompida e preservar tentativas anteriores. | Identidades e persistência de M2–M3. Produzir dados para M6. |
| M5 — Flashcards e repetição espaçada | Avaliar um cartão, reabrir a aplicação e encontrá-lo na fila quando vencer. | Validar versão, configuração e reprodutibilidade do FSRS (HVA07). Distinguir primeiro estudo de revisão elegível para XP. |
| M6 — Progresso e estatísticas básicas | Reconciliar indicadores com histórico conhecido de aulas, exercícios e revisões. | Aplicar as definições aprovadas de progresso e desempenho aos dados de M3–M5. |
| M7 — Gamificação básica | Demonstrar concessão única de XP por evento elegível, inclusive com repetição da operação e concorrência entre abas. | Prever identidade e atomicidade dos eventos desde M3 e M5. |
| M8 — Portabilidade | Exportar histórico completo, restaurar em outro perfil e verificar equivalência. Rejeitar backup inválido preservando os dados existentes. | HVA06. Antecipar em M3 as verificações de chaves, versões e transações de que a restauração depende. |
| M9 — Validação, segurança e qualidade | Consolidar as evidências dos 20 AMVP, concluir HVA09 em ambientes reais, avaliar com 3–5 voluntários e decidir sobre a publicação do beta. | Verificar direitos do conteúdo, canal privado, riscos e limitações. Registrar AMVP020 somente após confirmar que o beta público está acessível e identificado. |
| M10 — Publicação estável | Avaliar a prontidão para V1.0 a partir dos resultados do beta e das limitações conhecidas. | Detalhar critérios operacionais no RA-DOC-014. |

Configurações acompanham o incremento que utiliza cada preferência. Testes, acessibilidade e segurança acompanham os fluxos desde M1. Conforme o [ADR-0004](adr/ADR-0004-repository-organization.md), preservar repoacademy-web, repoacademy-spec, repoacademy-catalog, repoacademy-template e course-* por responsabilidade. Detalhar a ativação conforme a necessidade, garantindo em M2 a disponibilidade do segundo conteúdo compatível.

### Experimentos, issues e aceite

Antecipar o experimento quando sua falha puder invalidar a próxima entrega dependente. Registrar resultado, ambiente, revisão, impacto e alternativas. Submeter mudanças de requisito ou ADR ao idealizador. A inviabilidade técnica de YouTube exige revisão explícita de escopo. Drive e OneDrive permanecem exploratórios.

Usar um milestone por marco e issues por resultado, experimento ou pendência técnica. Registrar comportamento esperado, dependência, identificador existente e evidência de encerramento. Por exemplo, a importação do segundo repositório (AMVP003/HVA02) registra as revisões dos dois conteúdos, o commit da aplicação e o resultado observado no navegador. A rejeição de conteúdo inválido (AMVP004) requer evidência própria.

Aplicar [QG001–QG004](09-TEST-STRATEGY.md): feedback local, CI no PR, aceite do incremento pelos requisitos aplicáveis e decisão de release com matriz real, riscos, evidências e aprovação. A aprovação desta estratégia corresponde ao planejamento documental. Os experimentos, controles e entregas descritos permanecem pendentes de execução.

## M0.12.2 — Fundação técnica

Aprovado pelo idealizador em 08/12/2026. O objetivo de M1 é habilitar o desenvolvimento do motor de conteúdos em ambiente reproduzível, com integração contínua e evidência de que a SPA pode ser servida sob as condições aprovadas. A execução pertence à fase M1.

| Ordem | Trabalho planejado | Evidência de aceite |
|---|---|---|
| 1. Build reproduzível | Fixar versão compatível do Node.js 24, usar npm com lockfile versionado e TypeScript estrito. Registrar versões e licenças das dependências introduzidas. | Em checkout limpo, `npm ci`, checagem de tipos e build de produção concluem no ambiente registrado. |
| 2. Estrutura mínima da SPA | Criar o ponto de entrada e uma rota interna capaz de exercitar navegação e carregamento direto. Aplicar as fronteiras conforme surgirem módulos reais. | Um teste em navegador abre a rota diretamente e a recarrega. O resultado é reproduzível localmente e verificável no preview. |
| 3. CI e proteção da main | Configurar os checks aplicáveis ao código existente, permissões mínimas, Actions de terceiros fixadas por SHA e proteção contra force push e exclusão. Manter revisão pelo mantenedor único. | Em PR de verificação, uma falha controlada bloqueia o merge e a correção restabelece o check. Registrar as proteções disponíveis e efetivamente ativas. |
| 4. Preview e HVA08 | Validar entrega estática, URLs internas, cabeçalhos e possibilidade de promoção controlada na Vercel em preview autorizado. | Registrar commit, URL, rota, cabeçalhos efetivos e resultado. Verificar que a configuração permite reservar a promoção para produção à autorização explícita. |
| 5. Aceite de M1 | Reunir as evidências no QG003 e atribuir pendências aos incrementos responsáveis. | Vincular cada resultado ao commit, à execução de CI ou à observação reproduzível. Submeter à decisão do idealizador qualquer limitação que comprometa HVA08 ou um check obrigatório antes do aceite. |

Encerrar M1 no build local adiaria a verificação da hospedagem e da política do navegador até a primeira importação. Preparar toda a infraestrutura do MVP em M1 anteciparia a integração ao custo de criar schemas, tabelas e testes antes dos fluxos que os utilizam. A fundação aprovada verifica a CSP entregue e a abertura da SPA em M1, a validação e a renderização sob CSP em M2 e o comportamento do player controlado em M3. As verificações de CI passam a acompanhar os comportamentos implementados à medida que os incrementos avançam.

Referências de execução: [ADR-0026](adr/ADR-0026-build-toolchain.md), [ADR-0033](adr/ADR-0033-continuous-quality.md), [ADR-0035](adr/ADR-0035-browser-security-headers.md), [ADR-0038](adr/ADR-0038-supply-chain-security.md), [ADR-0039](adr/ADR-0039-deployment-environments.md) e [RA-DOC-010](09-TEST-STRATEGY.md).

## M0.12.3 — Experimentos de viabilidade arquitetural

Aprovado pelo idealizador em 08/12/2026. Executar cada PoC antes de aceitar o primeiro fluxo que depende do resultado. Usar ensaios delimitados para dependências críticas e verificar o comportamento integrado em jornadas representativas. Uma rodada inicial de todas as PoCs anteciparia descobertas, mas produziria pouca evidência para agendamento, restauração e acessibilidade. Concentrar os ensaios no fim aumentaria o custo de rever dependências já usadas pela aplicação.

| Quando | Hipótese | Evidência esperada |
|---|---|---|
| M1 — Fundação | HVA08 | Abrir e recarregar uma rota interna em preview autorizado. Verificar cabeçalhos efetivos e possibilidade de promoção explícita para produção conforme M0.12.2. |
| M2 — Primeiro ensaio | HVA01 | Obter conteúdo público sem credenciais em navegador real. Registrar chamadas, bytes, CORS, redirecionamentos e falhas de rede. Exercitar respostas de limite com fixtures controladas. |
| M2 — Contrato e importação | HVA02–HVA04 | Usar o mesmo build com dois repositórios compatíveis em revisões identificadas. Verificar Ajv Standalone e Markdown restrito sob CSP, medir a importação seletiva com volumes documentados e verificar preservação da biblioteca em interrupção ou quota excedida. |
| M3 — Dados locais | HVA05 | Verificar preservação dos dados em falhas transacionais, concorrência entre duas abas e migrações. Reutilizar as POC-DM de atomicidade, concorrência e migração e verificar os eventos de XP no fluxo de M7. |
| M3 — Videoaula e jornada inicial | HVA10 e início de HVA09 | Verificar YouTube em navegadores reais, inclusive mobile, indisponibilidade e ausência de conexão antes da ação explícita. Verificar acessibilidade e medir desempenho na jornada de aula, com ambiente e configuração registrados. |
| M5 — Revisão programada | HVA07 | Fixar versão, configuração, relógio e avaliações do FSRS. Reconstruir o estado persistido e verificar o próximo agendamento com dados de referência. |
| M8 — Restauração | HVA06 | Restaurar histórico em outro perfil e conferir equivalência lógica. Incluir histórico extenso e verificar que entrada inválida ou falha de restauração preserva o estado anterior. |
| M9 — Validação do beta | Consolidação de HVA09 | Completar a matriz real de navegadores e dispositivos nas jornadas essenciais. Levar ao QG004 as medições, os resultados de acessibilidade e as limitações observadas. |

Reutilizar HVA01–HVA10, POC-DM e POC-VID conforme [RA-DOC-006](05-SOFTWARE-ARCHITECTURE.md), [RA-DOC-008](07-DATA-MODEL.md), [RA-DOC-010 v1.0.1](09-TEST-STRATEGY.md) e [ADR-0041](adr/ADR-0041-external-video-playback.md). REST/Raw é o caminho inicial e ZIP/Releases entram em comparações delimitadas conforme o [ADR-0005](adr/ADR-0005-content-distribution.md). YouTube usa POC-VID01–02 e POC-VID06–10. Os casos POC-VID03–05 para Drive e OneDrive permanecem exploratórios.

Cada experimento registra hipótese, entrega dependente, condição de sucesso, commit, ambiente, dados de entrada, resultado observado e evidência. Onde o limite ainda estiver pendente, registrar a medição separadamente do valor a decidir.

- Hipótese confirmada nas condições observadas. Usar a evidência no QG003 e manter o aceite do fluxo condicionado aos seus critérios completos.
- Falha com correção compatível com as decisões aprovadas. Vincular a correção ao incremento e repetir a verificação antes do aceite da entrega dependente.
- Falha que exige revisão de requisito, ADR ou escopo. Submeter alternativas e impactos ao idealizador, inclusive se YouTube for inviável. Avançar nos trabalhos independentes dessa hipótese.
- Resultado inconclusivo. Registrar o ambiente, dado ou evidência que falta. Manter pendente o aceite da entrega que depende da hipótese.

## M0.12.4 — Estrutura e ativação dos repositórios

Aprovado pelo idealizador em 08/12/2026. Usar o repositório existente da aplicação e ativar os demais conforme a necessidade de M2, observando o [ADR-0004](adr/ADR-0004-repository-organization.md).

| Quando | Repositório | Primeiro resultado verificável |
|---|---|---|
| M1 | `repoacademy-web` | Fundação da SPA e documentação de engenharia. Em M2, o motor consome revisão identificada do contrato RACS. |
| Início de M2 | `repoacademy-spec` | Primeira revisão executável da RACS usada pelo motor, com schemas do primeiro fluxo, exemplos válidos e inválidos e instruções de validação. Identificar essa revisão nas evidências. |
| M2, após o contrato inicial | `course-repoacademy-guide` | Primeiro recorte autoral de Primeiros passos no RepoAcademy, com manifesto e quatro aulas teóricas navegáveis em revisão identificada. Ampliar a cobertura da trilha, exercícios e cartões nos incrementos seguintes. |
| M2, após o contrato inicial | `repoacademy-template` | GitHub Template Repository funcional e validável com manifesto, curso, módulo, aula, Markdown, atividade, flashcards, instruções, licenças e workflow de validação controlado conforme RA-DOC-007. Verificar o caminho de autoria criando um conteúdo independente. |
| M2, antes do aceite de HVA02 | Segundo repositório de conteúdo | Conteúdo mínimo com identidade e material próprios, preferencialmente de outro domínio. Importar esse conteúdo e o oficial com o mesmo build. Registrar o commit da aplicação e os SHAs dos dois conteúdos. |
| M2, após revisão aprovada do curso oficial | `repoacademy-catalog` | Primeiro `catalog.json` válido, com metadados conferidos contra o manifesto e SHA aprovado por curadoria. Verificar descoberta pelo catálogo e importação independente como jornadas distintas. |

O curso e o template podem avançar em paralelo a partir do contrato executável do primeiro recorte. Preferir criar o segundo conteúdo a partir do template. Se isso impedir o ensaio HVA02, criar um conteúdo mínimo com base direta na especificação. A verificação do template segue como entrega própria do MVP.

Ativar todos os repositórios em M1 anteciparia sua configuração e distribuiria manutenção antes de existirem artefatos para validar. Concentrar o ecossistema em `repoacademy-web` facilitaria as primeiras mudanças, mas adiaria a prova de independência. A ativação aprovada permite comparar revisões identificáveis de aplicação, contrato, catálogo e conteúdo. A aplicação mantém a validação de conteúdos oficiais e independentes. Aplicar MIT a software, schemas e ferramentas próprias, CC BY 4.0 à documentação pública da RACS, ao conteúdo educacional autoral e aos metadados originais do catálogo. Conferir direitos, licenças e atribuições de materiais de terceiros antes da publicação.

Referências [RA-DOC-004](03-MVP-SCOPE.md), [RA-DOC-007](06-CONTENT-SPECIFICATION.md), [ADR-0008](adr/ADR-0008-official-catalog.md) e [ADR-0009](adr/ADR-0009-shared-content-validation.md).

## Consolidação do roadmap

### Escopo, entrega e ritmo de execução

A linha de base do MVP é o [RA-DOC-004](03-MVP-SCOPE.md), com 65 RF selecionados, 14 entregas, 20 AMVP, 40 RNF Must Have e seis RNF Should Have. O [RA-DOC-003](02-PRODUCT-REQUIREMENTS.md) define os requisitos e o [RA-DOC-005](04-USE-CASES.md) define os fluxos. A aplicação é pública e client-side, com estudo sem cadastro, dados estruturados em IndexedDB/Dexie e preferências simples no LocalStorage. O aprendizado segue do acesso a uma aula até prática, revisão e melhoria. A primeira prova desse percurso começa com a importação e a retomada após reabertura, entre M2 e M3.

A sequência aprovada continua **PoCs nos primeiros incrementos técnicos e nas entregas dependentes → MVP beta em M9 → V1.0 estável em M10**. Em M0, a consolidação deste roadmap prepara a elaboração do RA-DOC-013 e do RA-DOC-014. O início da implementação depende da autorização correspondente. As decisões de risco e práticas operacionais de release terão seus documentos próprios.

A programação é por dependência e evidência. Para um mantenedor, a proposta é começar pelo próximo resultado que desbloqueia o fluxo principal. Dentro de M2, autoria do curso e do template pode ocorrer após o primeiro contrato executável. Atividades de curadoria, licenciamento e preparação da avaliação podem ocorrer enquanto os fluxos avançam. O caminho de aprendizagem parte de M1–M3 e alimenta M4 e M5. M6 depende dos registros de M3–M5. M7 depende dos eventos de M3 e M5. M8 depende dos contratos persistidos de M3–M7. M9 depende do conjunto do MVP, e M10 depende do beta e da decisão de prontidão.

As datas de início e fim ficam pendentes de disponibilidade, esforço e orçamento. Ao abrir cada milestone, estimar a capacidade efetiva, identificar as dependências externas e medir o progresso pelos resultados aceitos. Reestimar após M1 e M2, quando os primeiros dados de esforço e viabilidade estiverem disponíveis. A estimativa usa o trabalho pendente, os bloqueios e a capacidade observada. Mudança de prazo pode ser replanejada dentro do mesmo escopo. Uma mudança nas entregas aprovadas exige decisão do idealizador.

### Milestones, incrementos e evidências

| Marco | Dependências para iniciar o trabalho principal | Entregas e aceite do incremento | Rastreabilidade principal |
|---|---|---|---|
| **M1 — Fundação técnica** | Planejamento pertinente e autorização de início. | Build limpo e reproduzível, checks efetivos no PR, proteção verificada e rota interna com cabeçalhos no preview autorizado. Navegação sem cadastro verificável no primeiro fluxo. | MVP01 inicial, UC001, AMVP001, HVA08 |
| **M2 — Especificação e motor de conteúdos** | Fundação aceita e contrato RACS mínimo executável para o fluxo. | Curso oficial descoberto em catálogo, duas origens compatíveis importadas pelo mesmo build, versões identificadas, biblioteca idempotente e rejeição compreensível. Remoção preserva histórico e readição compatível recupera a inclusão. Especificação, mecanismo de validação, template e instruções disponíveis para demonstrar autoria. | MVP02–04, MVP11 biblioteca/cache, MVP14, UC002–004, UC015–018, AMVP002–004/016/018, HVA01–04 |
| **M3 — Aprendizagem guiada** | Conteúdo validado e identificável vindo de M2. Persistência dos primeiros dados confirmada em navegador real. | Percorrer uma trilha, concluir aula explicitamente e retomar posição e progresso após reabrir. Usar sequenciamento recomendado e tratar conteúdo indisponível. Validar YouTube controlado com alternativa externa quando pertinente. | MVP04 vídeo, MVP05, MVP11, MVP13 preferências iniciais, UC005–006/014, AMVP005/011/016, HVA05/09/10 |
| **M4 — Exercícios** | Snapshot e identidade de conteúdo, sessão e persistência disponíveis. | Resolver questão de resposta única ou verdadeiro/falso, corrigir após confirmação, apresentar feedback e retomar sessão interrompida. Nova tentativa preserva o histórico por snapshot. | MVP06, MVP11, UC007, AMVP006–007 |
| **M5 — Flashcards e repetição espaçada** | Cartões RACS validados, persistência transacional e evidência FSRS. | Revelar e avaliar cartão novo, persistir a agenda e mostrar as filas de novos, pendentes e futuros conforme os horários. Registrar revisões e tratar a suspensão dos cartões de conteúdo removido conforme regras aprovadas. | MVP07–08, MVP11, UC008–009, AMVP008–010, HVA07 |
| **M6 — Progresso e estatísticas básicas** | Dados confirmados de aulas, tentativas e revisões. | Reconciliar dashboard e agregações com histórico conhecido. Conferir continuidade, aulas obrigatórias, taxa sobre tentativas válidas e revisões pendentes. | MVP09, UC010, AMVP012 |
| **M7 — Gamificação básica** | Eventos de conclusão e revisão de M3/M5 com identidade durável e transações. | Verificar XP acumulado e concessão única por evento elegível, inclusive em reenvio e concorrência. Aplicar os valores iniciais do MVP, 10 pela primeira conclusão e 5 por revisão programada elegível, sujeitos à validação prevista no escopo. | MVP10–11, UC006/009/010, AMVP013, HVA05 |
| **M8 — Portabilidade** | Contratos de persistência versionados e dados representativos de M3–M7. | Exportar backup RABF e restaurar em outro perfil após validação, prévia e confirmação. Preservar o estado diante de backup inválido ou falha. Exercitar exclusão confirmada de dados e limpeza de cache como operações distintas. | MVP11–13, UC011–014, AMVP014–015, HVA06 |
| **M9 — Validação, segurança e qualidade** | M1–M8 aceitos e candidato a beta identificável. | Consolidar escopo, evidências, compatibilidade, licenças, riscos e avaliação exploratória. Submeter publicação ao QG004, verificar o beta publicado e encerrar AMVP020 mediante observação. | MVP01–14, AMVP001–020, HVA09, QG004 |
| **M10 — Publicação estável** | Beta público verificado, evidências do uso inicial e estratégia de releases aplicável. | Avaliar feedback e riscos, verificar compatibilidade dos dados locais e a estratégia de recuperação com uma atualização representativa, aprovar a promoção e registrar a V1.0. | Critérios de sucesso do TAP, RA-DOC-014, QG004 |

MVP11 acompanha cada fluxo que grava dados, desde a biblioteca em M2 e a aprendizagem em M3. O mecanismo de configuração acompanha a primeira preferência aplicada. M8 conclui a jornada de gerenciamento dos dados. Em M2, o contrato deve permitir o primeiro recorte executável e a incorporação dos artefatos que os próximos fluxos exigem. A cobertura dos requisitos normativos aplicáveis à RACS e às ferramentas de autoria será verificada para o candidato em M9.

#### Backlog inicial para GitHub

Os identificadores abaixo referenciam itens candidatos do roadmap. Ao criar as issues durante a etapa autorizada, associar cada uma ao milestone indicado e vincular dependências, requisito ou cenário existente e evidência esperada. Dividir um item quando ele tiver resultados que possam ser aceitos em separado. Agrupar referências que compartilham a mesma evidência.

| Marco | Issues candidatas em ordem de trabalho | Evidência de fechamento |
|---|---|---|
| M1 | **M1-A** Reproduzir o build limpo e criar a rota mínima. **M1-B** Demonstrar CI e proteção da principal. **M1-C** Verificar o preview e a promoção controlada. | Execução do build, PR com falha e correção registradas e evidência HVA08. |
| M2 | **M2-A** Distribuir conteúdo sem credenciais. **M2-B** Publicar o primeiro contrato executável e validar fixtures. **M2-C** Importar e gerenciar snapshots com segurança. **M2-D** Exercitar autoria com curso de referência, template e segundo conteúdo. **M2-E** Descobrir o curso pelo catálogo curado. | HVA01–04 e casos CONF/TRC pertinentes, referências imutáveis e jornadas de catálogo, importação e autoria verificadas. M2-C depende do contrato e do transporte. M2-E depende de revisão curada de M2-D. |
| M3 | **M3-A** Persistir conclusão e posição com integridade. **M3-B** Percorrer e retomar uma trilha. **M3-C** Reproduzir vídeo após ação explícita. | HVA05 e casos INV/TDM pertinentes, jornada retomada em navegador real e evidência HVA10. |
| M4 | **M4-A** Confirmar, corrigir e registrar uma questão. **M4-B** Retomar e finalizar questionário com histórico. | Testes de gabarito e tentativas, retomada após interrupção e nova resolução sem perda de resultados anteriores. |
| M5 | **M5-A** Fixar e verificar o agendador FSRS. **M5-B** Estudar cartões novos. **M5-C** Construir a fila de revisão programada e tratar mudanças de disponibilidade. | HVA07, agendamento reproduzível e agenda persistida, casos de fronteira de horário e conteúdo removido. |
| M6 | **M6-A** Derivar progresso, desempenho e contagem de revisões. **M6-B** Apresentar dashboard e continuidade. | Indicadores comparados a valores esperados de uma fixture conhecida, incluindo ausência de tentativas e conteúdos removidos conforme escopo aprovado. |
| M7 | **M7-A** Aplicar elegibilidade e atomicidade dos eventos de XP. **M7-B** Apresentar XP acumulado. | Revisão elegível e primeira conclusão recompensadas uma vez, inclusive com repetição e duas abas. Desempenho e progresso mantêm suas métricas próprias. |
| M8 | **M8-A** Exportar backup consistente. **M8-B** Validar e restaurar em outro perfil. **M8-C** Concluir gerenciamento de dados, limpeza de cache e exclusão confirmada. | Equivalência lógica, backup inválido preservando estado, falha de restauração controlada e cenários de confirmação e recuperação. |
| M9 | **M9-A** Consolidar evidências do MVP e validar com estudantes. **M9-B** Fechar pendências de segurança, privacidade, origem e licenciamento. **M9-C** Avaliar o candidato, promover o beta autorizado e verificar acesso público. | Matriz de requisitos e dispositivos, avaliação com voluntários, decisão QG004 e smoke pós-publicação com versão identificada. |
| M10 | **M10-A** Avaliar evidências do beta e validar a atualização. **M10-B** Submeter, publicar e verificar V1.0 conforme RA-DOC-014. | Decisão de prontidão, evidência de compatibilidade de dados, release rastreável e verificação pós-publicação. |

Em M2-D, a issue pode usar os seguintes campos. **Resultado esperado** — importar curso oficial e conteúdo independente com o mesmo build. **Depende de** M2-B e M2-C. **Vínculos** AMVP003, HVA02, UC003 e requisitos de autoria pertinentes. **Evidência** commit da aplicação, dois SHAs, ambiente, esperado, observado e link para a execução. Para uma issue de PoC, incluir também o efeito de reprovação no aceite do fluxo.

### Aceite e Quality Gates

| Gate | Quando | Evidência esperada |
|---|---|---|
| **QG001** | Durante o desenvolvimento local | Feedback rápido das verificações aplicáveis e teste reproduzível do fluxo afetado. |
| **QG002** | Antes do merge | Verificações obrigatórias no PR conforme o RA-DOC-010, com build, tipagem e testes aplicáveis. Revisão pelo mantenedor e evidência do CI. |
| **QG003** | Antes do aceite de um incremento | Requisitos aplicáveis atendidos e evidenciados, artefatos e documentação atualizados, experimentos dependentes decididos e riscos ou defeitos registrados. |
| **QG004** | Antes de publicar o beta ou a versão estável | Evidência dos obrigatórios aplicáveis, testes críticos, matriz em ambientes reais, avaliação de riscos e aprovação explícita do idealizador. O resultado pós-publicação complementa a evidência da entrega. |

Aplicar severidade e bloqueios conforme o [RA-DOC-010, M0.10.9](09-TEST-STRATEGY.md) e a [engenharia de segurança](10-SECURITY.md). Build, tipagem ou teste obrigatório falho bloqueiam integração. Requisito obrigatório pendente, falha crítica de segurança ou integridade, falha alta que comprometa um obrigatório e vulnerabilidades altas ou críticas exploráveis sem tratamento ou mitigação documentada bloqueiam a release conforme a política aprovada. Classificar impacto e registrar desvios dos Should Have. Cobertura do núcleo, desempenho e compatibilidade devem usar escopo, ambiente e procedimento identificados. Reutilizar evidência do CI onde ela demonstrar o resultado.

#### Matriz de aceitação do MVP

| Critérios | Primeira evidência esperada | Revalidação em M9 |
|---|---|---|
| **AMVP001** | M1, acesso sem cadastro na SPA. | Acesso em perfil limpo no candidato a beta. |
| **AMVP002–004** | M2, catálogo com referência válida, dois repositórios e rejeição compreensível. | Catálogo e SHAs esperados, fluxo independente, cenário negativo e preservação da biblioteca. |
| **AMVP005** | M3, percurso de trilha representativa. | Trilha completa do curso oficial. |
| **AMVP006–007** | M4, correção e histórico de tentativas. | Questões representativas, retomada e repetição. |
| **AMVP008–010** | M5, avaliação de cartões, agenda persistida e fila de vencidos. | Reexecução com relógio controlado e reabertura em navegador real. |
| **AMVP011** | M3, progresso após reabrir. | Persistência em ambiente real para os fluxos integrados. |
| **AMVP012** | M6, dashboard comparado a dados conhecidos. | Reconciliar indicadores de jornada completa. |
| **AMVP013** | M7, deduplicação de XP. | Reenvio e concorrência sem recompensa duplicada. |
| **AMVP014–015** | M8, round-trip entre perfis e rejeição sem perda. | Backup representativo, restauração validada e entrada inválida preservando os dados. |
| **AMVP016** | M2, renderização declarativa sob CSP. M3, YouTube autorizado sob ação explícita, sem envio de dados de aprendizagem. | Evidências defensivas do candidato e inspeção das origens efetivamente utilizadas no preview. |
| **AMVP017** | A partir de M3, jornada em desktop e mobile. | Matriz de navegadores e dispositivos reais, teclado, foco e contraste. |
| **AMVP018** | M2, especificação e instruções de autoria. | Exercitar instruções publicadas na versão suportada e verificar compatibilidade do template. |
| **AMVP019** | Desde M1, checks que acompanham cada fluxo. | Executar com sucesso os testes automatizados críticos no commit candidato. |
| **AMVP020** | M9, após promoção autorizada. | Verificar o acesso público e a identificação de beta. |

### Pendências técnicas e decisões transferidas

| Responsável no roadmap | Pendência herdada | Resultado esperado |
|---|---|---|
| **M1 e cada nova dependência** | Versões exatas, compatibilidade, licenças, lockfile, CI, proteção da principal, permissões mínimas, MFA, Dependabot, proteção contra segredos quando aplicável e recursos efetivos GitHub/Vercel. | Comprovar o que está ativo, registrar eventuais limites do plano e levar bloqueios ao aceite de M1. Iniciar a verificação do canal privado e confirmar seu funcionamento antes de publicar. |
| **M2** | Schemas executáveis, validação semântica e por referência, fixtures, páginas de autoria, segurança de parsing, limites de importação/cache e comportamento real de REST/Raw, CORS, redirecionamentos e cotas. | Contratos e medições versionados. Fixar limites sustentados pela PoC e registrar os que ainda dependam de dados de referência. Aplicar política de licenças e curadoria nos repositórios criados. |
| **M2–M3 e evoluções posteriores** | Chaves físicas, índices, schema e migrações Dexie, transações, deduplicação, concorrência, quota e preservação de dados no mobile. | Invariantes e cenários POC-DM verificados em navegador real nos incrementos dependentes. Registrar a evidência de migração à medida que houver versões físicas para comparar. |
| **M3, com revalidação em M9** | Integração YouTube, políticas efetivas do provedor, comportamento sob CSP, ativação do player por ação explícita, privacidade e acessibilidade do fluxo. | Evidência HVA10 para YouTube. Encaminhar revisão de escopo se houver inviabilidade. |
| **M5** | Versão e configuração FSRS, compatibilidade do estado persistido, relógio e resultados de referência. | Fixture reproduzível e evidência de reabertura, classificação e preservação da agenda aprovada. |
| **M6–M7** | Desempenho das consultas do dashboard, origem dos indicadores e atomicidade de XP. | Casos com histórico representativo e evidência de elegibilidade, reenvio e concorrência. |
| **M8** | Contrato executável RABF, limites de histórico, equivalência, migrações e restauração ou exclusão com consistência. | Testar exportação, restauração e falhas com dados fictícios em perfis separados. Documentar limitações da origem de armazenamento e do arquivo de backup. |
| **M3–M9** | Validação dos fluxos Aurora, ambiente e hardware de referência, matriz real e disponibilidade de participantes. | Testes de acessibilidade e compatibilidade, medições e observações qualitativas. Usar os protocolos do RA-DOC-010 para desempenho e os cenários de RA-DOC-009. Tratar os PNGs de protótipo pendentes como registro documental quando úteis à rastreabilidade. |
| **M0.13 e M9** | Riscos residuais, controles de segurança, aviso de privacidade, avaliação jurídica e de provedores, exercícios de resposta a incidentes e canal privado de relato. | RA-DOC-013 registra avaliação, tratamento e responsabilidade. Em M9, evidenciar controles e pendências, revisar o aviso e verificar o canal e a preparação conforme RA-DOC-011. |
| **M0.14 e M9–M10** | Origem pública estável, plano de hospedagem, promoção, rollback, compatibilidade e política de suporte. | RA-DOC-014 define o procedimento. Verificar a configuração real e a continuidade de dados no beta e na evolução para a estável. |

Os grupos acima atribuem o momento de tratamento. As listas de cenários, hipóteses e controles continuam nos documentos de origem. As evidências podem atender vários identificadores. Quando houver divergência entre referências, registrar a ocorrência e encaminhar a correção documental explicitamente.

### Preparação do beta e da versão estável

1. **Formar o candidato em M9.** Identificar commit, versão da aplicação, revisão da RACS, revisão do catálogo e SHA de referência do curso. Usar a trilha, o template e os dois conteúdos como evidência do ecossistema previsto. Registrar as limitações conhecidas e o licenciamento por artefato.
2. **Validar as jornadas em preview autorizado.** Exercitar acesso, descoberta e importação, conclusão e retomada, exercícios, cartões, dashboard, XP e restauração. Usar a matriz do RNF037 na data de validação, incluindo Safari real conforme RA-DOC-010, além de mobile e largura de referência de 360 px CSS. Avaliar teclado, foco e contraste em ambos os temas.
3. **Realizar avaliação exploratória com 3–5 voluntários.** Cobrir as jornadas JUX001–005 com dados fictícios e registros minimizados. Observar conclusão das tarefas, erros, pedidos de ajuda e feedback. Relacionar os achados a issues e tratar bloqueios antes da publicação. As observações orientam ajustes qualitativos.
4. **Fechar a decisão de release.** Consolidar obrigatórios, evidências dos 19 AMVP verificáveis antes da publicação e exceções permitidas para Should Have. Conferir a origem pública, o aviso de privacidade, o canal privado de segurança, os direitos dos materiais, os riscos residuais e a autorização do idealizador para promoção.
5. **Confirmar o beta.** Após promoção autorizada, abrir a URL pública em perfil limpo, verificar a identificação da versão e o acesso ao curso oficial e registrar a evidência do AMVP020. Vincular notas do beta, limitações e canais previstos ao commit e à release.
6. **Avaliar V1.0 em M10.** Usar os resultados do beta, os critérios do TAP e a estratégia do RA-DOC-014. Verificar atualização e preservação dos dados locais, identificar as consequências de uma mudança de origem, testar a recuperação aplicável e submeter a promoção estável ao QG004. A decisão de voltar o código e a compatibilidade do schema local precisam de análise conjunta.

### Aprovação e continuidade

O idealizador aprovou integralmente o RA-DOC-012 v1.0.0 em 08/12/2026. A consolidação reúne os blocos M0.12.1–M0.12.4, os incrementos, o backlog inicial, a matriz de aceitação, as pendências e a preparação do beta. A próxima etapa do planejamento é M0.13 — Registro de Riscos (RA-DOC-013).

### Fontes de engenharia

- [Termo de Abertura](00-PROJECT-CHARTER.md), [Visão](01-PRODUCT-VISION.md), [Requisitos](02-PRODUCT-REQUIREMENTS.md), [Escopo](03-MVP-SCOPE.md) e [Casos de Uso](04-USE-CASES.md).
- [Arquitetura](05-SOFTWARE-ARCHITECTURE.md), [RACS](06-CONTENT-SPECIFICATION.md), [Modelo de Dados](07-DATA-MODEL.md) e [Design UI/UX](08-UI-UX-DESIGN.md).
- [Estratégia de Testes v1.0.1](09-TEST-STRATEGY.md), [Segurança v1.0.0](10-SECURITY.md), [política pública de segurança](../SECURITY.md) e [ADRs](adr/README.md).

## Histórico

| Versão | Data | Registro |
|---|---|---|
| 0.1.0 | 08/12/2026 | M0.12.1 aprovado. Estratégia incremental, distribuição das hipóteses, milestones, gates e decisão do beta em M9. |
| 0.2.0 | 08/12/2026 | M0.12.2 aprovado. Escopo e evidências de saída da fundação técnica, incluindo HVA08. |
| 0.3.0 | 08/12/2026 | M0.12.3 aprovado. Ordem de HVA01–HVA10, evidências e efeito dos resultados no aceite das entregas. |
| 0.4.0 | 08/12/2026 | M0.12.4 aprovado. Ordem de ativação dos repositórios e caminho preferencial para o segundo conteúdo de M2. |
| 1.0.0 | 08/12/2026 | Aprovação integral de M0.12. Consolidação dos incrementos, backlog, critérios de aceitação, Quality Gates, pendências e preparação do beta e da V1.0. |
| 1.1.0 | 10/12/2026 | O idealizador aprovou `course-repoacademy-guide` como referência de M2-D. Preservados ordem, dependências, segundo conteúdo independente e critérios de saída dos incrementos. |
