# Roadmap de implementação do RepoAcademy

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-012 |
| Versão documental | 0.4.0 |
| Data | 08/12/2026 |
| Estado | Em elaboração. M0.12.1–M0.12.4 aprovados pelo idealizador. |
| Próximo passo | Revisão da minuta completa do RA-DOC-012 |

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
| M2, após o contrato inicial | `course-computer-networks` | Primeiro recorte autoral ou licenciado do curso oficial, com manifesto e aula navegável em revisão identificada. Ampliar nos incrementos seguintes para exercitar a trilha, exercícios e cartões. |
| M2, após o contrato inicial | `repoacademy-template` | GitHub Template Repository funcional e validável com manifesto, curso, módulo, aula, Markdown, atividade, flashcards, instruções, licenças e workflow de validação controlado conforme RA-DOC-007. Verificar o caminho de autoria criando um conteúdo independente. |
| M2, antes do aceite de HVA02 | Segundo repositório de conteúdo | Conteúdo mínimo com identidade e material próprios, preferencialmente de outro domínio. Importar esse conteúdo e o oficial com o mesmo build. Registrar o commit da aplicação e os SHAs dos dois conteúdos. |
| M2, após revisão aprovada do curso oficial | `repoacademy-catalog` | Primeiro `catalog.json` válido, com metadados conferidos contra o manifesto e SHA aprovado por curadoria. Verificar descoberta pelo catálogo e importação independente como jornadas distintas. |

O curso e o template podem avançar em paralelo a partir do contrato executável do primeiro recorte. Preferir criar o segundo conteúdo a partir do template. Se isso impedir o ensaio HVA02, criar um conteúdo mínimo com base direta na especificação. A verificação do template segue como entrega própria do MVP.

Ativar todos os repositórios em M1 anteciparia sua configuração e distribuiria manutenção antes de existirem artefatos para validar. Concentrar o ecossistema em `repoacademy-web` facilitaria as primeiras mudanças, mas adiaria a prova de independência. A ativação aprovada permite comparar revisões identificáveis de aplicação, contrato, catálogo e conteúdo. A aplicação mantém a validação de conteúdos oficiais e independentes. Aplicar MIT a software, schemas e ferramentas próprias, CC BY 4.0 à documentação pública da RACS, ao conteúdo educacional autoral e aos metadados originais do catálogo. Conferir direitos, licenças e atribuições de materiais de terceiros antes da publicação.

Referências [RA-DOC-004](03-MVP-SCOPE.md), [RA-DOC-007](06-CONTENT-SPECIFICATION.md), [ADR-0008](adr/ADR-0008-official-catalog.md) e [ADR-0009](adr/ADR-0009-shared-content-validation.md).

## Histórico

| Versão | Data | Registro |
|---|---|---|
| 0.1.0 | 08/12/2026 | M0.12.1 aprovado. Estratégia incremental, distribuição das hipóteses, milestones, gates e decisão do beta em M9. |
| 0.2.0 | 08/12/2026 | M0.12.2 aprovado. Escopo e evidências de saída da fundação técnica, incluindo HVA08. |
| 0.3.0 | 08/12/2026 | M0.12.3 aprovado. Ordem de HVA01–HVA10, evidências e efeito dos resultados no aceite das entregas. |
| 0.4.0 | 08/12/2026 | M0.12.4 aprovado. Ordem de ativação dos repositórios e caminho preferencial para o segundo conteúdo de M2. |
