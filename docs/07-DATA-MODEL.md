# RepoAcademy — Modelagem de Dados

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-008 |
| Versão documental | 1.0.0 |
| Data | 06/12/2026 |
| Estado | Aprovado integralmente em 06/12/2026; validação técnica pendente |
| Referências | RA-DOC-003–006 v1.1.0; RA-DOC-007 v1.0.0; ADR-0007, 0010, 0012–0025 |

## 1. Objetivo

Definir os modelos conceitual, lógico e físico de dados para o MVP, preservando a independência dos conteúdos e dos dados individuais, a integridade e a portabilidade. Este documento não constitui implementação nem validação técnica.

## 2. M0.8.1 — Modelo conceitual (aprovado em 06/12/2026)

### 2.1. Domínios e fronteiras

Conteúdo educacional: repositório GitHub e snapshot fixado por SHA como origem dos arquivos locais do conteúdo; referências de vídeo não fixam bytes externos. Dados individuais: IndexedDB como fonte de verdade. Cache recuperável: IndexedDB separado logicamente, descartável sem apagar aprendizagem. Controle: metadados em IndexedDB e preferências simples do dispositivo em LocalStorage; preferências portáveis aplicáveis em IndexedDB. Domínios conceituais Content, Library, Learning, Assessment, Review, Gamification, Settings e System; não são necessariamente object stores ou módulos novos.

Sem entidade User ou userId artificial no MVP: contexto de armazenamento local da aplicação, sem múltiplos perfis ou autenticação. Identificadores de controle não identificam o estudante remotamente.

### 2.2. Conteúdo e biblioteca

ContentSource identifica origem (provider + repositoryId); Content é identidade lógica contextualizada pela origem e contentId; ContentSnapshot representa revisão exata com versões RACS/educacional e SHA. Definições de curso, trilha, módulo, aula, atividade, questão, flashcard, vídeo, teoria e imagem pertencem ao snapshot, conforme RA-DOC-007. Identidades educacionais independentes de caminhos, conforme escopos RACS; chaves no próximo bloco.

LibraryEntry representa inclusão de snapshot, datas de inclusão/remoção e participação na biblioteca. Separar participação, disponibilidade, validade e progresso. Remoção lógica candidata, preservando histórico e referências; estratégia física em M0.8.3. Sem substituição automática de versões.

### 2.3. Aprendizagem, avaliação e revisão

| Entidade | Informações e responsabilidade conceituais |
|---|---|
| LessonProgress | Aula/snapshot/revisão, primeiro e último acesso, conclusão explícita e instante |
| StudyPosition | Curso/snapshot, aula selecionada e última atualização |
| QuizSession | Identidade de resolução, atividade/snapshot, início, posição, estado e encerramento |
| QuestionAttempt | Tentativa confirmada independente, sessão, questão/revisão, resposta, gabarito utilizado, resultado e instante |
| FlashcardState | Cartão/snapshot/revisão, etapa do algoritmo, próximo vencimento, última avaliação, dados e versão do agendador, controle concorrente |
| ReviewLog | Avaliação confirmada, cartão, instante, classificação, transição de estado e versão/configuração do agendador |
| XPEvent | Identidade, tipo, origem elegível, valor, instante e regra aplicável |

Aula não iniciada representada por ausência de progresso quando possível. Estados não iniciada, em andamento, concluída; nova consulta não desfaz conclusão. Progresso agregado por aulas obrigatórias, sem persistir percentuais canônicos. Posição independente da conclusão; uma por curso/snapshot. Sem posição de reprodução, tempo efetivo ou histórico integral de navegação no MVP.

QuizSession em andamento, concluída ou abandonada explicitamente. Interrupção permite retomada com posição e seleção não confirmada quando disponível; abandono preserva tentativas confirmadas. Nova resolução tem nova identidade; reenvio não duplica. Somente tentativas confirmadas contam no desempenho. Preservar gabarito usado e resultado original, sem copiar necessariamente enunciado e todas as alternativas em cada tentativa.

FlashcardState criado na primeira avaliação confirmada; ReviewLog registra cada avaliação confirmada. Extensão dos estados anterior/resultante e formato FSRS serão detalhados em M0.8.5. Filas derivadas das definições, estado, participação, disponibilidade e relógio: novos sem avaliação, pendentes com vencimento <= agora, futuros com vencimento posterior. Suspensão/indisponibilidade não apagam ou substituem estado FSRS. Conclusão de curso não encerra revisões.

XPEvent por primeira conclusão de aula (10 XP) ou revisão regular elegível (5 XP), com origem alternativa exclusiva; total derivado dos eventos. Valores iniciais sujeitos à validação. Sem níveis, ranking, streaks ou Event Sourcing geral; identidade exata de recompensa e ciclo em M0.8.2/6.

### 2.4. Diagrama conceitual

```mermaid
erDiagram
    CONTENT_SOURCE ||--o{ CONTENT : disponibiliza
    CONTENT ||--o{ CONTENT_SNAPSHOT : versiona
    CONTENT_SNAPSHOT ||--o| LIBRARY_ENTRY : integra
    CONTENT_SNAPSHOT ||--|{ COURSE : define
    CONTENT_SNAPSHOT ||--o{ TRAIL : define
    TRAIL }o--|{ COURSE : referencia
    COURSE ||--|{ MODULE : possui
    MODULE ||--|{ LESSON : possui
    LESSON ||--o| LESSON_PROGRESS : acompanha
    COURSE ||--o| STUDY_POSITION : registra
    LESSON ||--o| THEORY_RESOURCE : apresenta
    LESSON ||--o{ VIDEO_RESOURCE : referencia
    CONTENT_SNAPSHOT ||--o{ IMAGE_ASSET : declara
    LESSON ||--o{ ACTIVITY : oferece
    ACTIVITY ||--|{ QUESTION : define
    ACTIVITY ||--o{ QUIZ_SESSION : origina
    QUIZ_SESSION ||--o{ QUESTION_ATTEMPT : registra
    QUESTION ||--o{ QUESTION_ATTEMPT : avaliada
    LESSON ||--o{ FLASHCARD : oferece
    FLASHCARD ||--o| FLASHCARD_STATE : acompanha
    FLASHCARD_STATE ||--|{ REVIEW_LOG : registra
    LESSON_PROGRESS |o--o| XP_EVENT : origem
    REVIEW_LOG |o--o| XP_EVENT : origem
```

Leitura por estudante local e snapshot. TheoryResource cardinalidade máxima 1 por aula, conforme RACS; origens XP alternativas exclusivas. Definições educacionais não implicam stores físicas. Referências persistentes não dependem da presença de bytes no cache. Diagrama conceitual sem validação de renderização.

### 2.5. Persistência, cache e controle

| Grupo | Persistência candidata | Backup lógico |
|---|---|---|
| Origem e referências de snapshots, LibraryEntry | IndexedDB | Sim |
| LessonProgress, StudyPosition, QuizSession, QuestionAttempt | IndexedDB | Sim |
| FlashcardState, ReviewLog, XPEvent | IndexedDB | Sim |
| PortablePreferences, quando aplicável | IndexedDB | Sim |
| CatalogCache, ContentManifestCache, ContentResourceCache | IndexedDB | Não |
| SystemMetadata | IndexedDB e mecanismos do navegador | Somente metadados lógicos necessários |
| DevicePreferences | LocalStorage | Não |

Cache de manifesto, definições, Markdown, questões, cartões, imagens, transcrições e metadados de vídeo; sem arquivo audiovisual. Preservar referências e histórico mesmo se origem indisponível. Preferência de tema/dispositivo candidata ao LocalStorage, classificação definitiva em bloco posterior. Geração local de concorrência não restaurada do backup; nova geração ao restaurar/excluir. Schema físico e formatos versionados independentemente.

Agregações de progresso, desempenho, resultado de questionário, filas e total XP derivadas; não persistir agregações independentes sem evidência de necessidade. Projeções futuras reconstruíveis.

### 2.6. Atomicidade e rastreabilidade

| Operação | Registros envolvidos |
|---|---|
| Importação | Referências e biblioteca |
| Conclusão | LessonProgress e XPEvent elegível |
| Confirmação de questão | QuestionAttempt e QuizSession |
| Avaliação de cartão | FlashcardState, ReviewLog e XPEvent elegível |
| Remoção | Participação na biblioteca e controles pertinentes |
| Restauração | Dados individuais e preferências portáveis |
| Exclusão | Registros abrangidos e geração local |

Confirmar sucesso somente após commit transacional, sem espera de rede dentro de transação. Rastreabilidade: biblioteca RF008–RF015/UC003–004; progresso RF019–RF021/RF048–RF050/UC005–006; questões RF023–RF031/RF052/UC007; cartões RF034–RF039/UC008; revisão RF041–RF046/UC009; indicadores RF048–RF052/UC010; XP RF059/RF064/UC006/009/010; backup RF065–RF070/UC011–012; exclusão RF071/UC013; preferências RF072–RF075/UC014. RN001–RN006, RN010–RN035, RN039–RN046; RNF004–005, RNF027–036; DUC001–007. Mapeamento documental, não evidência de cumprimento.

### 2.7. Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM001 | Separar modelo conceitual, lógico e físico |
| DDM002 | Separar conteúdos, dados individuais, cache e controle |
| DDM003 | Distinguir ContentSource, Content e ContentSnapshot |
| DDM004 | Sem entidade User no MVP |
| DDM005 | Sem userId artificial nos registros |
| DDM006 | Biblioteca contextualizada por snapshot |
| DDM007 | Separar participação, disponibilidade, validade e progresso |
| DDM008 | Preservar referências e histórico após remoção |
| DDM009 | Progresso individual por aula |
| DDM010 | Aula não iniciada representada pela ausência de progresso |
| DDM011 | Calcular progresso agregado a partir das aulas |
| DDM012 | Separar posição de estudo de progresso |
| DDM013 | Posição por curso e snapshot |
| DDM014 | Separar QuizSession de QuestionAttempt |
| DDM015 | Preservar tentativas e gabarito utilizado |
| DDM016 | Retomar sessões interrompidas |
| DDM017 | Preservar tentativas confirmadas de sessões abandonadas |
| DDM018 | Separar Flashcard, FlashcardState e ReviewLog |
| DDM019 | Estado do cartão após primeira avaliação confirmada |
| DDM020 | Calcular filas de revisão |
| DDM021 | Recompensas como XPEvent |
| DDM022 | Experiência acumulada derivada dos eventos |
| DDM023 | Separar cache recuperável e referências persistentes |
| DDM024 | Separar preferências portáveis e de dispositivo |
| DDM025 | Metadados internos de controle e geração |
| DDM026 | Sem agregações persistidas sem necessidade demonstrada |
| DDM027 | Atomicidade de alterações relacionadas |

## 2.8. M0.8.2 — Identidades, chaves e relacionamentos (aprovado em 06/12/2026)

### Identidades e escopos

Estratégia híbrida: chaves naturais/compostas para entidades com identidade conhecida; UUID v4 via Web Crypto para sessões e acontecimentos independentes, sem identificadores pessoais ou contador central. UUID não substitui restrições de unicidade contextual. Chaves lógicas são tuplas ordenadas; quando necessário escalar, serialização determinística sem ambiguidades (exemplo JSON de tupla). Tipo da entidade discrimina espaços compartilhados. Representação física e índices no M0.8.7; não introduzir hash geral.

| Entidade | Chave lógica |
|---|---|
| ContentSource | provider + repositoryId |
| Content | SourceKey + contentId |
| ContentSnapshot | ContentKey + commitSha |
| Trail | ContentKey + trailId |
| Course | ContentKey + courseId |
| Module | CourseKey + moduleId |
| Lesson | CourseKey + lessonId |
| Activity | LessonKey + activityId |
| Question | CourseKey + questionId |
| Flashcard | CourseKey + flashcardId |
| Option | QuestionKey + optionId |
| VideoResource | LessonKey + videoId |
| LibraryEntry | SnapshotKey |
| LessonProgress | SnapshotKey + courseId + lessonId |
| StudyPosition | SnapshotKey + courseId |
| QuizSession | UUID v4; referência de atividade por SnapshotKey + courseId + lessonId + activityId |
| QuestionAttempt | UUID v4; unicidade (quizSessionId, questionId) |
| FlashcardState | SnapshotKey + courseId + flashcardId |
| ReviewLog | UUID v4 da operação, reutilizado em reenvio |
| XPEvent | RewardKey determinística |
| ContentResourceCache | SnapshotKey + resourcePath |
| DataGeneration | UUID v4 local |

Owner, nome, branch, URL e caminhos não integram identidade da origem/educacional. repositoryId obtido da API autorizada; confirmar estabilidade e resolução em renomeações/transferências na PoC. Forks independentes. Mudança de contentId constitui novo conteúdo. schemaVersion e contentVersion atributos de snapshot; SHA completo resolvido na origem. Revisão semântica (revision) obrigatória nos registros de aula, questão e cartão, correspondente à definição no snapshot; não confundir com recordVersion concorrente. Estados isolados por snapshot, ainda que identidade/revision iguais; sem migração automática. Reorganizar aula entre módulos preserva identidade lógica; posição compartilhada entre trilhas no mesmo curso/snapshot.

### Admissão e versões

Um vínculo por (ContentKey, contentVersion) no histórico local de admissões, incluindo entradas removidas. Mesmo SHA/versão reutiliza inclusão e histórico compatível; mesma versão com SHA diferente sinaliza conflito e não substitui ou duplica entrada. Versão educacional distinta pode ser adicionada explicitamente, sem substituir anterior. Conflito pode ocorrer inclusive em commit apenas auxiliar; não afirmar que arquivos são diferentes sem comparar. Não comparar integralmente snapshots para equivalência no MVP. RA-DOC-007 admite commits auxiliares com mesma contentVersion, mas política local conservadora não admite um segundo SHA para a versão já conhecida. Não apagar o vínculo apenas por descarte de cache ou remoção da biblioteca.

### Operações, concorrência e recompensas

Uma confirmação por questão por sessão; reenvio correspondente retorna resultado anterior, resposta conflitante não altera tentativa confirmada; nova resolução tem UUID próprio. ReviewLogId gerado antes da persistência e reutilizado em retry; verificar recordVersion esperado dentro da transação, incrementando após atualização confirmada; dois novos cartões sem estado anterior também devem respeitar a unicidade e precondição de ausência. Geração global UUID local muda em restauração/exclusão abrangente, não é identidade do estudante, não é enviada a serviços e não se restaura do backup; verificar junto à transação.

RewardKey de primeira conclusão: tipo lesson-first-completed + LessonKey lógica, independentemente de snapshot/revision. Progresso continua isolado, mas somente primeira conclusão lógica recebe 10 XP; nova unidade com novo ID é elegível. RewardKey de revisão: tipo scheduled-review-completed + FlashcardStateKey + ReviewCycleId. Ciclo regular elegível e regras entre versões serão refinados em M0.8.5/6; não autorizar recompensas indevidas. XPEvent preserva origem efetiva, valor, instante, tipo e versão da política; unicidade de recompensa e atomicidade com acontecimento. Não adotar Event Sourcing geral.

### Tempo e integridade

Instantes internos UTC como inteiros em milissegundos desde época Unix; apresentação localizada; relógio injetável para regras. Relógio local pode ser alterado, sem garantia de tempo confiável; preservar histórico e sinalizar inconsistência relevante. Formato de backup no M0.8.8. IndexedDB não possui foreign keys relacionais; verificar relações, unicidade, estado, geração e versão na aplicação/transação. Referências duráveis suficientes para preservar relações mesmo sem recursos em cache ou origem acessível; distinguir referência interna inválida de indisponibilidade externa. Validação de backup sem rede não certifica autenticidade acadêmica ou correspondência com arquivo remoto indisponível. Sem cascatas indiscriminadas: remoção da biblioteca, catálogo, cache ou importação de outra versão não apaga aprendizagem; exclusão confirmada e restauração integral por caso de uso específico.

| ID | Invariante |
|---|---|
| INV001 | Snapshot referencia conteúdo conhecido |
| INV002 | Biblioteca referencia snapshot válido para inclusão |
| INV003 | Progresso referencia aula contextualizada |
| INV004 | Posição referencia aula do curso correspondente |
| INV005 | Sessão referencia atividade de origem |
| INV006 | Tentativa referencia sessão existente |
| INV007 | Questão pertence à atividade estudada |
| INV008 | Estado referencia cartão contextualizado |
| INV009 | Avaliação referencia estado/cartão correspondente |
| INV010 | XP referencia origem elegível |
| INV011 | Recompensa única por chave |
| INV012 | Descarte de cache não invalida referências duráveis |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM001 | Reimportação idempotente — uma entrada |
| TDM002 | Mesma versão outro SHA — conflito |
| TDM003 | Outra versão — histórico isolado |
| TDM004 | Fork — identidade independente |
| TDM005 | Mover aula entre módulos — identidade lógica preservada |
| TDM006 | Readicionar snapshot — recuperar histórico |
| TDM007 | Dupla confirmação — uma tentativa |
| TDM008 | Nova sessão — nova tentativa |
| TDM009 | Duas abas avaliam cartão — rejeitar estado desatualizado |
| TDM010 | Reenvio de avaliação — sem duplicação |
| TDM011 | Repetir conclusão — XP único |
| TDM012 | Concluir aula em nova versão — sem XP inicial duplicado |
| TDM013 | Excluir cache — preservar aprendizagem |
| TDM014 | Backup com referência interna inválida — rejeitar |
| TDM015 | Backup com origem indisponível — preservar dados |
| TDM016 | Operação antiga após restauração — rejeitar geração |
| TDM017 | Vencimento exato — pendente |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM028 | Estratégia híbrida de identificadores |
| DDM029 | UUID v4 para sessões e acontecimentos independentes |
| DDM030 | Web Crypto para UUIDs |
| DDM031 | Origem por provider e repositoryId |
| DDM032 | Separar identidade e localização |
| DDM033 | ContentKey contextualizada pela origem |
| DDM034 | SnapshotKey por ContentKey e SHA |
| DDM035 | Versões educacional e de schema como atributos |
| DDM036 | Conflito para mesma versão e SHA diferente |
| DDM037 | Preservar versões diferentes sem substituição automática |
| DDM038 | Escopos RACS |
| DDM039 | Distinguir identidade lógica, snapshot e revisão semântica |
| DDM040 | Estados de aprendizagem isolados por snapshot |
| DDM041 | Chaves compostas estruturadas e determinísticas |
| DDM042 | Uma entrada de biblioteca por snapshot |
| DDM043 | Recuperar inclusão existente na readição |
| DDM044 | Um progresso por aula/snapshot |
| DDM045 | Uma posição por curso/snapshot |
| DDM046 | UUID independente por resolução |
| DDM047 | Unicidade de confirmação por sessão/questão |
| DDM048 | Distinguir reenvio de nova tentativa |
| DDM049 | Um estado por cartão/snapshot |
| DDM050 | UUID de avaliação reutilizado em reenvios |
| DDM051 | Versão de registro para concorrência |
| DDM052 | Recompensas por chaves determinísticas |
| DDM053 | XP inicial por identidade lógica de aula entre versões |
| DDM054 | Recompensa de revisão por ciclo regular elegível |
| DDM055 | Preservar referência ao acontecimento de origem |
| DDM056 | Cache por snapshot e caminho |
| DDM057 | Instantes UTC em milissegundos |
| DDM058 | Relógio controlável |
| DDM059 | Integridade referencial na aplicação/transações |
| DDM060 | Referências duráveis independentes do cache |
| DDM061 | Sem cascatas indiscriminadas |
| DDM062 | UUID de geração local em restauração/exclusão |

Rastreabilidade: RN003–006, RN011, RN018–020, RN026–035, RN039–046; RNF029–036; DUC001–003, DUC005–007; UC003–009, UC011–013; DES020–033; ADR-0007, ADR-0014, ADR-0018–0019, ADR-0023–0025. Chaves lógicas aprovadas; estruturas físicas, detalhes de ciclo FSRS, validação do backup e testes pendentes.

## 2.9. M0.8.3 — Biblioteca e cache (aprovado em 06/12/2026)

### Contratos lógicos

Campos abaixo são propostas aprovadas de modelo lógico, não stores ou tipos físicos definitivos. Chaves e versões conforme seção 2.8. ContentReference e LibraryEntry são duráveis e integram backup; cache e staging são recuperáveis/operacionais e não integram backup.

| Entidade | Campos |
|---|---|
| ContentReference | snapshotKey (PK lógica), contentKey, provider, repositoryId, owner, repository, commitSha, contentId, schemaVersion, contentVersion, title, description, language, authors (Author[]), license, firstImportedAt |
| LibraryEntry | snapshotKey (PK lógica), status (active/removed), addedAt, reactivatedAt? (última readição), removedAt? (última remoção), recordVersion |
| CatalogCache | catalogKey (origem oficial), catalogSchemaVersion, sourceCommitSha, payload validado, fetchedAt, validatedAt, lastCheckedAt, validatorVersion |
| ContentManifestCache | snapshotKey, manifest validado, schemaVersion, validatorVersion, validatedAt, lastAccessedAt, byteLength |
| ContentResourceCache | resourceKey (SnapshotKey + ResourcePath), snapshotKey, resourcePath, resourceType, mediaType validado, payload, byteLength, fetchedAt, validatedAt, validatorVersion, lastAccessedAt |
| ImportSession (operacional, se necessário) | importSessionId, snapshotKey, startedAt, lastUpdatedAt, generationId, status |

Metadados duplicados de forma limitada para identificar biblioteca/histórico sem cache. Owner/repository são localização conhecida, não identidade. Campos redundantes podem ser consolidados fisicamente. Datas UTC em ms. JSON estruturado, Markdown/transcrição como string, imagem Blob são representações candidatas; não persistir múltiplas representações sem necessidade. Revalidação que exija bytes originais (ex. chaves JSON duplicadas) não pode depender apenas de objeto interpretado: recuperar bytes quando necessário e não certificar validação incompleta. Vídeo externo não armazenado; referência integra JSON.

### Biblioteca e importação

Participação active/removed independente de disponibilidade local (completa/parcial/ausente), disponibilidade remota conhecida (acessível/indisponível/desconhecida), compatibilidade, validação e progresso; derivar quando possível. Remoção lógica confirmada mantém ContentReference, LibraryEntry e todos os registros individuais; suspende participação em filas, sem alterar vencimentos. Cache de removidos elegível a descarte prioritário. Readição do mesmo snapshot recupera inclusão e histórico; mesma versão SHA diferente conflito, outras versões coexistem por confirmação explícita. Verificar inclusão ativa dentro da transação de aprendizagem, inclusive abas antigas.

Preparação: resolver identidade e SHA; obter/validar manifesto, compatibilidade, estrutura e recursos obrigatórios, limites e conflito; apresentar metadados. Confirmação explícita: transação revalida condições de inclusão e geração, registra referência e entrada ativa atomicamente, confirma só após commit. Sem requisições de rede dentro de transação de escrita. Staging limitado em memória ou IndexedDB, incremental, temporário, sem inclusão ativa; ImportSession opcional. Cancelamento/interrupção/falha não ativa inclusão; limpar staging expirado/interrompido, sem retomada complexa de downloads no MVP. Recursos individualmente validados podem ser reutilizados com segurança, mas não equivalem a validação integral. Proteger recursos em operação; antes de confirmar, garantir que os dados obrigatórios validados continuam utilizáveis, ou concluir novamente verificações fora da transação. Respeitar UC003 e geração.

### Cache e revalidação

Catálogo mutável: reconsulta acionada pelo uso após 24 horas inicialmente ou atualização manual; sem tarefa periódica permanente. Apresentar último cache válido e compatível; atualizar somente após obter e validar revisão; em falha manter último válido compatível e sinalizar desatualização, sem cache informar indisponibilidade. lastCheckedAt distingue tentativa de atualização de fetchedAt/validatedAt. Manifesto e arquivos de snapshot imutável: cache-first se recurso válido e regras compatíveis; revalidar quando mudança de segurança/validador exigir, refazer obtenção se necessário; corrompido descartar e recuperar, incompatível não usar. Não dispensar renderização segura. Chave por snapshot/caminho; sem deduplicação por hash inicialmente.

Antecipar manifesto, trilhas, cursos, módulos, aulas, questões, cartões, Markdown teórico/transcrições, inventário e imagens indispensáveis conforme RACS. Imagens restantes sob demanda somente quando verificações obrigatórias satisfeitas; vídeo somente por ação explícita, sem arquivo em cache. Continuidade parcial sem rede se aplicação já disponível e recursos locais válidos; não prometer abertura offline do aplicativo nem vídeo offline, sem Service Worker obrigatório.

### Orçamento, quota e descarte

Limites anteriores simultâneos (ADR-0036/RACS): manifesto 256 KiB, JSON 2 MiB, Markdown 512 KiB, imagem 5 MiB, total local por repositório 50 MiB, 4 downloads simultâneos, 30 s por tentativa e até 2 retries transitórios. Novos parâmetros experimentais: teto lógico de cache recuperável 200 MiB adaptável ao dispositivo, limiar preventivo de 80% da quota estimada da origem, staging interrompido até 24 h, atualização lastAccessedAt agrupada/limitada (exemplo 5 min). Não são reservas ou garantias físicas. Consultar navigator.storage.estimate/persist/persisted quando disponíveis; concessão de persistência não obrigatória, sem promessa de durabilidade. Estimativas não substituem tratamento de QuotaExceededError.

Descarte por prioridade de contexto + LRU dentro da categoria, nesta ordem: staging interrompido/expirado; inválidos/incompatíveis; cache de conteúdos removidos; imagens menos recentes; demais recursos educacionais menos recentes; estrutura de ativos se necessário; último catálogo válido somente em necessidade extrema. Proteger temporariamente recursos em operação contra descarte pela aplicação. Nunca descartar automaticamente referências duráveis, biblioteca, progresso, posições, sessões, tentativas, estados/revisões, XP ou preferências individuais. Falha de quota em gravação individual: abortar transação, preservar estado confirmado, liberar cache quando possível, repetir operação local no máximo uma vez com mesmas identidades e precondições; se persistir falha, informar não salvo. Não declarar sucesso antes de commit.

Configurações (RF075): estimativas de armazenamento com distinção entre dados individuais/cache, situação de persistência quando disponível, limpeza manual de cache e explicação de novos downloads; separar remoção de conteúdo, backup, restauração e exclusão confirmada. Estimativa lógica não é tamanho físico exato. Backup inclui referências/biblioteca/dados individuais, exclui cache e staging; após restauração materiais podem exigir nova obtenção, sem perda de histórico.

### Invariantes

| ID | Invariante |
|---|---|
| INV013 | Importação incompleta não ativa inclusão |
| INV014 | Conteúdo removido não participa de filas ativas |
| INV015 | Remoção não altera vencimentos |
| INV016 | Cache não substitui dados individuais |
| INV017 | Recursos de snapshots distintos não colidem |
| INV018 | Recurso incompatível não utilizado como válido |
| INV019 | Catálogo inválido não substitui último válido |
| INV020 | Reenvio de importação não duplica inclusão |
| INV021 | Aprendizagem verifica inclusão ativa |
| INV022 | Falha de cache/quota não confirma gravação individual malsucedida |
| INV023 | Staging não integra backup |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM018 | Importação cancelada — nenhuma inclusão nova |
| TDM019 | Falha de validação — preservar estado anterior |
| TDM020 | Fechar navegador durante staging — sem inclusão parcial |
| TDM021 | Remover conteúdo estudado — preservar histórico |
| TDM022 | Remover conteúdo com cartões pendentes — suspender |
| TDM023 | Readicionar conteúdo — recuperar agendamentos |
| TDM024 | Recurso válido em cache — sem nova requisição |
| TDM025 | Mudança nas regras — revalidar quando necessário |
| TDM026 | Catálogo novo inválido — preservar último válido |
| TDM027 | Falha de rede no catálogo — usar cache compatível |
| TDM028 | Exceder orçamento — descarte controlado |
| TDM029 | Falha de quota — preservar dados individuais |
| TDM030 | Limpeza manual — preservar aprendizagem |
| TDM031 | Backup sem cache — recuperar registros |
| TDM032 | Estudo local sem rede com recurso válido — permitir |
| TDM033 | Aba antiga após remoção — rejeitar gravação |
| TDM034 | Persistência negada — continuar com aviso |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM063 | ContentReference durável |
| DDM064 | Metadados essenciais independentes do cache |
| DDM065 | Atributos de LibraryEntry |
| DDM066 | Remoção lógica da biblioteca |
| DDM067 | Separar participação, disponibilidade, compatibilidade e validação |
| DDM068 | Importação em preparação e confirmação transacional |
| DDM069 | Sem requisições externas em transações de escrita |
| DDM070 | Staging temporário limitado |
| DDM071 | Não ativar importações parcialmente validadas |
| DDM072 | Descartar staging interrompido/expirado |
| DDM073 | Coexistência de versões distintas |
| DDM074 | Suspender revisões de conteúdos removidos |
| DDM075 | Recuperar agendamentos na readição compatível |
| DDM076 | Verificar inclusão ativa em operações de aprendizagem |
| DDM077 | CatalogCache independente |
| DDM078 | Reconsulta do catálogo a cada 24 h inicialmente |
| DDM079 | Atualização manual do catálogo |
| DDM080 | Preservar última revisão válida |
| DDM081 | ContentManifestCache |
| DDM082 | ContentResourceCache |
| DDM083 | Representações apropriadas de recursos |
| DDM084 | Cache-first para snapshots imutáveis |
| DDM085 | Versão das regras de validação |
| DDM086 | Revalidar quando necessário |
| DDM087 | Carregamento seletivo conforme RACS |
| DDM088 | Orçamento experimental de cache de 200 MiB |
| DDM089 | Monitorar estimativas de quota |
| DDM090 | Solicitar persistência sem exigir concessão |
| DDM091 | Descarte por contexto e LRU |
| DDM092 | Limitar atualizações de último acesso |
| DDM093 | Proteção temporária de recursos em utilização |
| DDM094 | Sem descarte automático de dados individuais |
| DDM095 | Falha de quota com descarte e reenvio limitado |
| DDM096 | Continuidade parcial sem conexão |
| DDM097 | Informações e limpeza manual de cache |
| DDM098 | Excluir cache e staging do backup |

Rastreabilidade: RF005–015, RF065–070, RF075; RN001–009, RN039–046; RNF020–021, RNF024, RNF029–036; UC002–005, UC011–014, DUC001–003; ADR-0007, ADR-0010, ADR-0013–0014, ADR-0018–0019, ADR-0022, ADR-0036; RA-DOC-007. Limites, proteção entre abas, consumo físico e revalidação dependem da PoC; nenhum teste ou implementação realizado.

## 2.10. M0.8.4 — Progresso, sessões e tentativas (aprovado em 06/12/2026)

### Contratos lógicos

| Entidade | Campos |
|---|---|
| LessonProgress | snapshotKey, courseId, lessonId (chave composta), lessonRevision, status (in-progress/completed), startedAt, lastAccessedAt, completedAt (se concluída), recordVersion |
| StudyPosition | snapshotKey, courseId (chave composta), lessonId, updatedAt, recordVersion |
| QuizSession | sessionId (UUID v4), snapshotKey, courseId, lessonId, activityId, status (in-progress/completed/abandoned), questions (lista fixada QuestionReference[]), currentQuestionId, draftAnswers (DraftAnswer[]), startedAt, updatedAt, completedAt/abandonedAt condicionais, recordVersion |
| QuestionReference | questionId, revision, type (multiple-choice/true-false) |
| DraftAnswer | questionId, answer (Answer) |
| QuestionAttempt | attemptId (UUID v4), sessionId, questionId, questionRevision, questionType, selectedAnswer, correctAnswer, isCorrect, confirmedAt, hintUsed (boolean) |

Campos obrigatórios salvo condição expressa; representação física pendente. Answer é união discriminada: {type: "multiple-choice", optionId: Identifier} ou {type: "true-false", value: boolean}. Contexto da tentativa obtido pela sessão; possível duplicação para índices somente após avaliação física. Sessão mantém também controle temporário de IDs de questões com dica consultada antes da confirmação, mesmo sem seleção; nome e representação física a definir.

### Aula e posição

Ausência de registro = aula não iniciada. Primeiro acesso válido cria progresso em andamento; revisita atualiza último acesso sem desfazer conclusão. Conclusão explícita de aula válida/disponível em inclusão ativa, com identidade/revisão verificadas; não exige vídeo assistido, questões, acertos ou avaliações de cartões. Não implementar reversão individual da conclusão inicialmente; reconsultar livremente. XP elegível inclusive em aula opcional, conforme identidade lógica e política já aprovada. Operação de conclusão idempotente e atômica com XP.

StudyPosition por curso/snapshot, atualizada após abertura válida de aula (inclusive concluída); não por dashboard, falha de abertura, revisão global ou posição de vídeo. Progresso de acesso e posição em uma transação quando ambos necessários; falha permite apresentar material válido com aviso de posição não salva. Retomar última posição é diferente de recomendar próxima aula obrigatória não concluída; sem posição recomendar primeira aula, permitir seleção alternativa se indisponível, não recomendar removidos nem migrar posição entre snapshots. Sem rastrear tempo ou rolagem.

### Questionários

Uma sessão em andamento por atividade/snapshot; atividades distintas podem ter sessões simultâneas. Nova resolução recebe UUID; oferecer retomar ou abandonar explicitamente a anterior antes de iniciar nova. Fechar navegador/interromper não abandona. Lista ordenada de questionId/revision/type fixada na criação; não alterar silenciosamente. Permitir navegar entre questões, consultar resposta/explicação já confirmada e recuperar seleção não confirmada; não modificar resposta confirmada. Rascunho por questão não confirmada, limitado à lista; modificar substitui somente rascunho correspondente; remover atomicamente após confirmação. Dica consultada antes de confirmar registrada em hintUsed, sem penalização nem novo indicador MVP.

Confirmar uma resposta: preparar definição válida fora da transação; verificar geração, inclusão ativa e versão da inclusão, sessão em andamento e versão esperada, pertencimento, tipo/valor da resposta e gabarito da revisão fixada. Persistir tentativa independente e atualizar sessão/remover rascunho em transação. Unicidade (sessionId, questionId); reenvio equivalente recupera resultado persistido sem nova escrita, conflitante rejeitado. Feedback e explicação após commit, falha não declara salvo. Tentativa histórica não editável por aprendizagem normal; preservar resposta, gabarito, isCorrect, revisão, instante e dica, sem copiar enunciados, alternativas completas ou imagens. Sem reclassificação silenciosa por novo gabarito.

Finalização normal explícita somente com todas as questões confirmadas; completedAt registrado. Sessão com tudo confirmado mas sem finalizar continua retomável para encerramento. Abandono explícito encerra como abandoned, descarta rascunhos e mantém tentativas confirmadas; sessão terminal somente consulta, repetição cria outra. Datas/estados coerentes; controles concorrentes transacionais, sem depender de notificação ou botão. Verificar versão de LibraryEntry além de active para detectar remoção seguida de readição.

### Indicadores derivados

Resultado da sessão: total da lista fixada, confirmadas/corretas/incorretas das tentativas válidas, não confirmadas por diferença; progresso da resolução = confirmadas/total * 100, taxa de acertos = corretas/confirmadas * 100; sem confirmadas = não disponível. Tentativas de sessões interrompidas/abandonadas contam se confirmadas e válidas; rascunhos não contam. Sem penalizar dica. Não persistir percentuais, pontuação agregada ou totais canônicos redundantes.

Progresso por módulo, curso, trilha e conteúdo/snapshot: 100 * aulas obrigatórias concluídas / aulas obrigatórias totais, contar unidade uma vez no escopo; não média simples. Aulas opcionais não entram no denominador. Sem obrigatórias conhecidas = não aplicável; estrutura ausente/denominador desconhecido = não disponível (pode informar quantidade de conclusões registradas); zero somente quando denominador conhecido positivo e numerador zero. Desempenho = 100 * corretas / tentativas válidas confirmadas no escopo declarado, inclui todas resoluções, não média simples nem última tentativa apenas. Escopos específicos por snapshot, atividade ou sessão; dashboard global inicial usa tentativas de conteúdos ativos, inclusive versões distintas se ativas, sem confundir resoluções. Histórico de removidos preservado; total XP deriva de todos os eventos preservados, não apenas ativos. Dashboard usa biblioteca, progresso, posição, sessões, tentativas, estados de cartões e eventos XP; não certifica domínio.

Backup inclui referências, progresso, posições, sessões (inclusive rascunhos e controles de dica aplicáveis) e tentativas; exclui cache, estado temporário da interface e indicadores derivados. Verificar relações internas, lista de questões, tipos, revisão e coerência de resultado. Ausência de origem não invalida histórico internamente válido nem permite certificar autenticidade do gabarito remoto.

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV024 | Acesso à aula concluída não desfaz conclusão |
| INV025 | Conclusão exige ação explícita e aula válida |
| INV026 | Posição pertence ao curso/snapshot |
| INV027 | Uma sessão em andamento por atividade/snapshot |
| INV028 | Sequência de questões fixa na sessão |
| INV029 | Rascunhos não integram desempenho |
| INV030 | Questão confirmada não modificável |
| INV031 | Confirmação e remoção do rascunho atômicas |
| INV032 | Tentativa usa gabarito da revisão estudada |
| INV033 | Abandono preserva tentativas confirmadas |
| INV034 | Sessão concluída tem todas as questões confirmadas |
| INV035 | Agregações respeitam denominadores reais |
| INV036 | Denominador desconhecido não produz percentual fictício |
| INV037 | Operação desatualizada não sobrescreve estado confirmado |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM035 | Importar 100 aulas — sem registros vazios |
| TDM036 | Primeiro acesso — progresso e posição |
| TDM037 | Revisitar concluída — manter conclusão |
| TDM038 | Concluir sem exercícios — permitir |
| TDM039 | Navegar fora de ordem — permitir |
| TDM040 | Reabrir — recuperar posição |
| TDM041 | Interromper questionário — preservar sessão |
| TDM042 | Abrir atividade com sessão — oferecer retomada |
| TDM043 | Selecionar sem confirmar — preservar rascunho |
| TDM044 | Alterar antes de confirmar — permitir |
| TDM045 | Alterar resposta confirmada — rejeitar |
| TDM046 | Confirmar com dica — sem penalização |
| TDM047 | Abandonar parcial — preservar tentativas |
| TDM048 | Finalizar incompleto — impedir |
| TDM049 | Repetir atividade — nova sessão |
| TDM050 | Agregar módulos desiguais — proporção real |
| TDM051 | Sem aulas obrigatórias — não aplicável |
| TDM052 | Sem tentativas — não disponível |
| TDM053 | Estrutura indisponível — sem denominador fictício |
| TDM054 | Novo gabarito em outro snapshot — preservar histórico |
| TDM055 | Duas abas confirmam — uma tentativa |
| TDM056 | Remover e readicionar durante operação — rejeitar obsoleta |
| TDM057 | Falha na confirmação — não declarar sucesso |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM099 | Atributos de LessonProgress |
| DDM100 | Ausência de registro para aula não iniciada |
| DDM101 | Conclusão explícita independente de exercícios |
| DDM102 | Sem reversão individual da conclusão inicialmente |
| DDM103 | Atributos de StudyPosition |
| DDM104 | Atualizar posição após abertura válida |
| DDM105 | Progresso inicial e posição atômicos quando aplicável |
| DDM106 | Separar última posição de próxima recomendação |
| DDM107 | Atributos de QuizSession |
| DDM108 | Fixar referências e sequência de questões |
| DDM109 | Estados in-progress, completed e abandoned |
| DDM110 | Uma sessão em andamento por atividade/snapshot |
| DDM111 | Rascunhos dentro da sessão |
| DDM112 | Excluir rascunhos após confirmação ou abandono |
| DDM113 | Atributos de QuestionAttempt |
| DDM114 | Respostas com tipos discriminados |
| DDM115 | Preservar gabarito e resultado original |
| DDM116 | Sem cópia integral de questões por tentativa |
| DDM117 | Registrar consulta de dica sem penalização |
| DDM118 | Confirmação e atualização de sessão atômicas |
| DDM119 | Navegação e consulta de questões confirmadas |
| DDM120 | Todas as respostas confirmadas para finalização normal |
| DDM121 | Preservar tentativas de sessões abandonadas |
| DDM122 | Resultados derivados das tentativas |
| DDM123 | Progresso agregado por unidades obrigatórias |
| DDM124 | Distinguir zero, não aplicável e não disponível |
| DDM125 | Desempenho por todas as tentativas válidas do escopo |
| DDM126 | Indicadores específicos por snapshot |
| DDM127 | Conteúdos ativos no desempenho global inicial |
| DDM128 | Dashboard derivado dos registros canônicos |
| DDM129 | Verificar versões da sessão e inclusão em concorrência |
| DDM130 | Sessões, rascunhos e tentativas no backup |
| DDM131 | Sem agregações persistidas sem necessidade demonstrada |

Rastreabilidade: RF019–031, RF048–052, RF059, RF064–070; RN010–023, RN032–035; UC005–007, UC010–012; DUC004–005; ADR-0014, ADR-0019, ADR-0023–0025; MVP05–06, MVP09–12. Nenhuma implementação ou teste realizado.

## 2.11. M0.8.5 — Flashcards, FSRS e revisões (aprovado em 06/12/2026)

### Contratos lógicos e fronteira do agendador

FSRS via ts-fsrs atrás de Scheduler Port/Adapter, conforme ADR-0020/0021. Recebe estado, avaliação e instante controlável; retorna estado e agendamento. Não conhece biblioteca, curso, XP ou persistência. Dificuldade (D), estabilidade (S) e recuperabilidade (R) são conceitos do modelo de memória; R depende do instante e é calculada quando necessária, não persistida como valor canônico. Retenção desejada de 90% é meta estimada, não garantia. Dificuldade editorial do autor é independente do FSRS.

| Entidade | Campos |
|---|---|
| FlashcardState | snapshotKey, courseId, flashcardId (chave composta), flashcardRevision, schedulerConfigId, state, scheduleKind, dueAt, lastReviewedAt, firstReviewedAt, reviewCount, reviewCycleId? (UUID quando regular), schedulerState (objeto versionado), recordVersion |
| SchedulerConfiguration | schedulerConfigId (identidade imutável), algorithm (FSRS), modelVersion, libraryVersion, stateFormatVersion, desiredRetention, weights, learningSteps, relearningSteps, maximumIntervalDays, enableFuzz, createdAt; demais parâmetros exigidos pelo modelo |
| ReviewLog | reviewId (UUID da operação), flashcardStateKey, flashcardRevision, schedulerConfigId, rating, reviewedAt, previousState (objeto ou null), resultingState (objeto), previousRecordVersion (inteiro ou null), resultingRecordVersion, reviewCycleId? (ciclo consumido) |

Representações lógicas, campos operacionais exatos a fixar após PoC. Configuração compartilhada, imutável e versionada, incluída no backup com estados e histórico. Persistir todos os campos necessários para continuidade fiel da versão selecionada, incluindo parâmetros efetivos, sem depender de defaults futuros; não persistir instâncias/funções da biblioteca. Estado versionado compacto com serialização/desserialização explícita; pode incluir stability, difficulty, componentes adicionais, repetitions, lapses, learningStep, scheduledDays e datas conforme modelo. Não selecionar FSRS-6/7 ou versão exata prematuramente. Evitar redundâncias inconsistentes entre envelope e payload; confirmar representação física e verificações de coerência em M0.8.7/8. reviewCount representa avaliações confirmadas, não necessariamente contador interno do algoritmo. ReviewLog preserva transição anterior/resultante compacta, inclusive contexto necessário para interpretar a configuração de cada estado; sem copiar frente/verso. Custo histórico e backup a medir.

### Configuração candidata

| Parâmetro | Valor |
|---|---|
| Retenção desejada | 0,90 (já aprovado) |
| Pesos | Padrão do modelo escolhido, registrar valores efetivos |
| Etapas iniciais | 1 min e 10 min |
| Reaprendizagem | 10 min |
| Agendamento de curto prazo | Habilitado |
| Intervalo máximo | 36500 dias |
| Fuzzing | Desabilitado inicialmente |
| Otimização individual/configuração avançada | Não |

Valores candidatos sujeitos à PoC, sem pressupor compatibilidade de todas as opções com qualquer versão. Fixar modelo/biblioteca/configuração/contrato após validação; controlar relógio e aleatoriedade se aplicável. Sem migração ou troca automática de modelo ao atualizar dependência. Estados incompatíveis não interpretados silenciosamente; migração explicitamente validada, preservar histórico e agenda quando compatível.

### Estados, avaliações e ciclos

Novo (new) representado pela ausência de estado individual até primeira avaliação; learning, review e relearning conforme modelo selecionado. Transições determinadas pelo agendador, não fixar intervalos manualmente. Primeira avaliação cria estado e log; rating textual estável again/hard/good/easy (Errei/Difícil/Bom/Fácil), mapeado pelo adaptador; Difícil significa recordação correta com dificuldade, erro = Errei. Revelar verso após ação, avaliar somente após revelação; visualização, revelação, prévia ou interrupção não mudam agenda. Prévia de intervalos opcional, sem persistência, sujeita à compatibilidade da versão; invalidar se estado mudar.

scheduleKind = learning-step/relearning-step/regular, derivado pelo adaptador da semântica do agendamento, não apenas da duração em minutos/dias. Ao produzir agendamento regular, reviewCycleId = reviewId da avaliação que o originou; etapas não regulares não têm ciclo regular atual. ReviewLog registra ciclo regular consumido, se aplicável, e estado resultante registra novo ciclo quando houver. Recompensa refere-se ao ciclo consumido, não ao recém-gerado. Primeira avaliação, aprendizagem e reaprendizagem não geram XP; revisão regular previamente agendada, vencida, efetivamente avaliada e persistida pode gerar 5 XP inclusive again. Regras de XP entre snapshots a detalhar em M0.8.6; não confundir ciclo com identidade do cartão ou revisão semântica.

### Operação, filas e tempo

Preparar definição válida antes de transação. Verificar geração, inclusão ativa e versão esperada, identidade/revisão, estado/recordVersion (ausência para novo), reviewId de reenvio, ciclo e vencimento. Reenvio equivalente recupera resultado anterior; rejeitar conflito ou estado obsoleto, não recalcular automaticamente sobre estado não apresentado. Calcular localmente com instante controlado, persistir FlashcardState, ReviewLog e XP elegível na mesma transação, confirmar somente após commit. Falha aborta conjunto. Avaliação anterior à última persistida rejeitada; detectar inconsistência temporal e preservar estado, sem antifraude complexo; mudança de fuso não altera timestamps.

Filas derivadas: novos sem avaliação; pendentes com dueAt <= agora (inclui etapas curtas vencidas); futuros com dueAt > agora. Ordenar novos por sequência educacional, pendentes por vencimento mais antigo e futuros por próximo vencimento, empates por identidade estável. Recomendar pendentes antes de novos, sem bloquear. Suspensão por remoção, indisponibilidade de recurso e incompatibilidade são condições independentes do estado FSRS, distinguir contagens; curso concluído permanece em revisão; readição compatível recupera agenda. Sem ReviewSession persistida, fila reconstruída após interrupção, avaliações confirmadas duráveis; sem limite diário obrigatório de novos cartões, metas avançadas fora do MVP.

Backup inclui estado, revisão, configuração, histórico, datas, ciclos, referências duráveis e eventos elegíveis; não inclui fila, recuperabilidade instantânea, sessão temporária ou conteúdo em cache. Não resetar agenda na restauração; incompatibilidade exige tratamento explícito e validação antes de alterar dados existentes.

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV038 | Cartão sem avaliação não tem estado persistido |
| INV039 | Revelação não altera agendamento |
| INV040 | Avaliação exige revelação no fluxo normal |
| INV041 | Cada avaliação confirmada gera ReviewLog |
| INV042 | Estado e histórico atômicos |
| INV043 | Estado referencia configuração compatível |
| INV044 | Ciclo regular tem identidade estável |
| INV045 | Ciclo regular não gera recompensa duplicada |
| INV046 | Etapas de aprendizagem/reaprendizagem sem XP |
| INV047 | Remoção não altera estado FSRS |
| INV048 | Filas não modificam estados |
| INV049 | Operação obsoleta não sobrescreve avaliação |
| INV050 | Inconsistência temporal não altera estado |
| INV051 | Mudança de algoritmo não reinterpreta silenciosamente |
| INV052 | Backup preserva agendamentos/configurações |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM058 | Importar 500 cartões — sem estados vazios |
| TDM059 | Revelar sem avaliar — sem alteração |
| TDM060 | Primeira avaliação — estado e histórico |
| TDM061 | Errei — classificação correspondente |
| TDM062 | Difícil — classificação correspondente |
| TDM063 | Bom — classificação correspondente |
| TDM064 | Fácil — classificação correspondente |
| TDM065 | Graduar para revisão regular — criar ciclo |
| TDM066 | Revisão regular vencida — consumir ciclo e agendar |
| TDM067 | Errei em revisão regular elegível — manter elegibilidade |
| TDM068 | Reaprendizagem — sem XP |
| TDM069 | Reenvio — sem duplicação |
| TDM070 | Duas abas — rejeitar operação obsoleta |
| TDM071 | Falha no histórico — abortar conjunto |
| TDM072 | Fechar sessão — preservar avaliações |
| TDM073 | Reconstruir fila — estados e instante |
| TDM074 | Concluir curso — manter revisões |
| TDM075 | Relógio anterior à última revisão — detectar |
| TDM076 | Restaurar backup compatível — preservar agenda |
| TDM077 | Configuração incompatível — não reinterpretar |
| TDM078 | Entradas controladas — cálculo reproduzível |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM132 | Atributos de FlashcardState |
| DDM133 | Representação persistida independente dos tipos da biblioteca |
| DDM134 | Estado operacional versionado |
| DDM135 | Recuperabilidade calculada quando necessária |
| DDM136 | Configuração imutável e versionada do agendador |
| DDM137 | Compartilhar configurações entre estados e avaliações |
| DDM138 | Preservar versões, pesos e parâmetros |
| DDM139 | Avaliar parâmetros iniciais na PoC |
| DDM140 | Fuzzing inicialmente desabilitado |
| DDM141 | Atributos de ReviewLog |
| DDM142 | Estados anterior e resultante compactos |
| DDM143 | Avaliações por identificadores textuais estáveis |
| DDM144 | Separar estado e natureza do agendamento |
| DDM145 | Ciclo regular identificado pelo ReviewId originador |
| DDM146 | Distinguir ciclo consumido de próximo ciclo |
| DDM147 | Estado, histórico e XP elegível atômicos |
| DDM148 | XP independente de avaliação positiva ou negativa |
| DDM149 | Filas derivadas de estados e relógio |
| DDM150 | Ordenação determinística |
| DDM151 | Sem ReviewSession persistida inicialmente |
| DDM152 | Reconstruir filas após interrupção |
| DDM153 | Sem limite diário obrigatório de novos cartões |
| DDM154 | Prévia de intervalos opcional |
| DDM155 | Sem alteração antes de avaliação confirmada |
| DDM156 | Verificar versões de estado/inclusão e geração |
| DDM157 | Rejeitar inconsistências temporais |
| DDM158 | Preservar histórico ao mudar algoritmo |
| DDM159 | Compatibilidade ou migração validada |
| DDM160 | Configurações e agendamentos no backup |
| DDM161 | Sem filas ou recuperabilidade instantânea no backup |

Rastreabilidade: RF034–039, RF041–046, RF059, RF064–070; RN024–035, RN037; UC008/009/010/011/012; MVP07–08/10–12; ADR-0014/0019/0020–0022/0025; DES063–068. Nenhuma dependência instalada, versão exata selecionada, cálculo FSRS ou teste executado.

## 2.12. M0.8.6 — Gamificação e eventos XP (aprovado em 06/12/2026)

### Contrato lógico e elegibilidade

XP incentiva consistência, não certifica conhecimento, nota ou domínio. Ledger individual, sem Event Sourcing geral, contador canônico redundante, níveis, ranking, conquistas, metas, streaks, multiplicadores ou recompensas personalizadas no MVP.

| Campo XPEvent | Tipo/finalidade |
|---|---|
| rewardKey | Chave determinística primária, única |
| eventType | lesson-first-completed ou scheduled-review-completed |
| amount | Inteiro positivo efetivamente concedido |
| occurredAt | Instante UTC em ms |
| policyVersion | Versão da política aplicada |
| source | RewardSource discriminada, exatamente uma origem |

Origem lesson-completion: snapshotKey, courseId, lessonId, lessonRevision; referencia LessonProgress concluído. Origem flashcard-review: flashcardKey lógico, flashcardStateKey contextualizado, reviewId, reviewCycleId consumido; referencia ReviewLog confirmado e contexto correspondente. Não duplicar rating nem conteúdo educacional. Representação física e índices no M0.8.7. Não gerar UUID extra para XPEvent.

Primeira conclusão lógica concede 10 XP; RewardKey = tupla (lesson-first-completed, provider, repositoryId, contentId, courseId, lessonId). Independente de snapshot e revision; reorganização e nova versão não geram nova recompensa equivalente. Novos IDs ou origens independentes possuem identidade distinta. Progresso segue isolado por snapshot. Aulas opcionais elegíveis.

Revisão regular elegível concede 5 XP; RewardKey = tupla (scheduled-review-completed, FlashcardStateKey, ReviewCycleId consumido). Avaliar estado anterior: cartão previamente estudado, inclusão ativa, definição válida, agendamento regular anterior vencido (dueAt <= instante da operação), avaliação confirmada e persistida, ciclo não recompensado e fluxo permitido. Again também elegível; aprendizagem inicial, primeiro estudo, reaprendizagem curta, exercício, vídeo, revelação, importação e repetição não geram XP. Valores iniciais sujeitos à validação.

### Fluxo recompensável entre snapshots

Um único fluxo por FlashcardKey lógico, fixado pelo snapshot/FlashcardStateKey da primeira recompensa regular persistida. Derivar associação do ledger, sem entidade independente inicialmente. Verificar associação dentro da mesma transação de estado, log e XP, inclusive corridas entre snapshots. Se não houver recompensa anterior, primeira elegível estabelece fluxo; se houver, somente mesmo fluxo pode receber novas recompensas regulares por ciclos distintos. Outros snapshots continuam aprendizagem e agendamento normalmente, sem XP equivalente. Remoção preserva associação, readição compatível recupera participação; sem transferência automática mesmo se snapshot anterior ficar definitivamente indisponível. Isso evita multiplicação artificial mas pode reduzir incentivo em versão nova; avaliar na validação. Transferência futura exige decisão explícita. Preservar identidade lógica mesmo com mudança de revision.

### Persistência, consultas e política

Gamification determina elegibilidade/valor, Learning e Review coordenam casos de uso e persistência; não executar FSRS dentro da política XP. Verificar geração, versões, participação, identidade, origem, RewardKey e fluxo dentro de transação compartilhada. Conclusão ou avaliação elegível e recompensa atômicas; ausência legítima de XP não impede aprendizagem. Reenvio não cria recompensa; duas conclusões válidas em snapshots diferentes podem persistir mas só primeira recompensa lógica. Falha de gravação obrigatória aborta conjunto e não declara sucesso.

Versão da política inicial candidata 1.0.0, valores preservados por evento; não incluir policyVersion em RewardKey. Mudança futura aprovada afeta concessões prospectivas, sem recálculo retroativo. XP total = soma dos valores do ledger, incluindo removidos; subtotais por tipo e evolução temporal derivados, sem séries persistidas independentes. Projeções apenas se necessidade medida. Não expirar, descontar ou alterar valores por remoção, readição, nova versão, indisponibilidade, catálogo ou cache. Restauração substitui ledger validado; exclusão explícita remove registros abrangidos conforme caso de uso.

### Backup e confiança

Ledger integra backup. Validar chaves reconstruíveis, unicidade, tipo, valor e versão de política suportada, origem interna e revisão, estado anterior regular vencido, ciclo consumido, coerência temporal e único fluxo por cartão lógico; verificar relações com progresso e ReviewLog. Preservar valores efetivamente concedidos, não regenerar automaticamente ledger inconsistente. Sem backend confiável, validação protege consistência, não certifica autenticidade da atividade; sem antifraude complexo ou competição pública. Ranking futuro exigirá revisão da fronteira de confiança.

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV053 | XPEvent possui origem válida e elegível |
| INV054 | RewardKey única |
| INV055 | Uma recompensa inicial por aula lógica |
| INV056 | Uma recompensa por ciclo regular consumido |
| INV057 | Primeiro estudo e etapas curtas sem XP |
| INV058 | Errei não elimina elegibilidade regular |
| INV059 | Um fluxo recompensável por cartão lógico |
| INV060 | Recompensa e atividade elegível atômicas |
| INV061 | Eventos não recalculados por mudança de política |
| INV062 | Remoção não reduz XP acumulado |
| INV063 | Total corresponde à soma dos eventos |
| INV064 | Backup sem recompensas órfãs |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM079 | Primeira conclusão — +10 XP |
| TDM080 | Repetir conclusão — sem XP |
| TDM081 | Mesma aula em outro snapshot — sem XP |
| TDM082 | Nova aula independente — +10 XP |
| TDM083 | Primeiro estudo — 0 XP |
| TDM084 | Etapa inicial — 0 XP |
| TDM085 | Revisão regular vencida — +5 XP quando elegível |
| TDM086 | Errei regular — mantém elegibilidade |
| TDM087 | Reaprendizagem — 0 XP |
| TDM088 | Reenvio — sem duplicação |
| TDM089 | Cartão equivalente em outro snapshot — revisão sem XP adicional |
| TDM090 | Remover snapshot recompensável — preservar associação e XP |
| TDM091 | Readicionar — recuperar participação |
| TDM092 | Duas abas disputam primeira recompensa — uma recompensa equivalente |
| TDM093 | Falha no XP elegível — abortar conjunto |
| TDM094 | Nova política — preservar valores históricos |
| TDM095 | Limpar cache — preservar ledger |
| TDM096 | Backup com recompensa duplicada — rejeitar |
| TDM097 | Backup com recompensa órfã — rejeitar |
| TDM098 | Experiência acumulada — soma dos eventos |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM162 | Atributos de XPEvent |
| DDM163 | RewardKey como identidade primária lógica |
| DDM164 | Tipos de recompensa por conclusão e revisão |
| DDM165 | Ledger individual como fonte de verdade |
| DDM166 | 10 XP por primeira conclusão lógica |
| DDM167 | 5 XP por revisão regular elegível |
| DDM168 | Elegibilidade pelo estado anterior |
| DDM169 | Recompensa associada ao ciclo consumido |
| DDM170 | Um fluxo recompensável por identidade lógica de cartão |
| DDM171 | Primeira recompensa estabelece fluxo |
| DDM172 | Preservar associação sem transferência automática |
| DDM173 | Aprendizagem normal em snapshots não recompensáveis |
| DDM174 | Derivar associação dos eventos sem entidade independente |
| DDM175 | Centralizar política no módulo Gamification |
| DDM176 | Atividade e recompensa elegível atômicas |
| DDM177 | Origem discriminada dos eventos |
| DDM178 | Registrar versão da política |
| DDM179 | Versão da política fora da identidade equivalente |
| DDM180 | Preservar valores históricos sem recálculo |
| DDM181 | Experiência acumulada derivada do ledger |
| DDM182 | Indicadores de evolução derivados |
| DDM183 | Preservar XP após remoção |
| DDM184 | Sem expiração ou desconto automático |
| DDM185 | Ledger no backup lógico |
| DDM186 | Validar origem, elegibilidade e unicidade na restauração |
| DDM187 | Não regenerar ledger inconsistente automaticamente |
| DDM188 | Sem antifraude complexo |
| DDM189 | Níveis, ranking, conquistas, metas e streaks fora do MVP |

Rastreabilidade: RF059, RF064–071; RN032–035, RN037, RN039–046; CA022, AMVP013; UC006/009/010/011/012/013; MVP10–12; ADR-0014/0019/0025. Detalhes de implementação, índices e validação prática pendentes.

## 2.13. M0.8.7 — Modelo físico IndexedDB/Dexie (aprovado em 06/12/2026)

### Banco e schema candidato

Banco único repoacademy, schema físico inicial 1, independente de versões de aplicação, RACS, conteúdo, revisão, backup, FSRS e política XP. Dexie apenas na infraestrutura (ADR-0012–0017), sem Dexie Cloud. Quinze stores candidatas; importSessions somente se staging persistente necessário. Dez primeiras duráveis, três caches recuperáveis e duas de controle operacional. Preferências portáveis em IndexedDB se houver necessidade real, sem store vazia especulativa. Tipos dos registros conforme seções 2.9–2.12; campos FSRS exatos e versão Dexie pendentes de PoC. Declaração ilustrativa, não executada:

```typescript
db.version(1).stores({
  "contentReferences": "snapshotKey, &[contentKey+contentVersion], contentKey",
  "libraryEntries": "snapshotKey, status",
  "lessonProgress": "[snapshotKey+courseId+lessonId], [snapshotKey+courseId], lastAccessedAt",
  "studyPositions": "[snapshotKey+courseId], updatedAt",
  "quizSessions": "sessionId, &activeActivityKey, [snapshotKey+courseId], [snapshotKey+courseId+lessonId+activityId], status, updatedAt",
  "questionAttempts": "attemptId, &[sessionId+questionId], confirmedAt",
  "flashcardStates": "[snapshotKey+courseId+flashcardId], [snapshotKey+dueAt], dueAt, schedulerConfigId",
  "reviewLogs": "reviewId, [flashcardStateKey+reviewedAt], reviewedAt, schedulerConfigId",
  "schedulerConfigurations": "schedulerConfigId",
  "xpEvents": "rewardKey, eventType, occurredAt, flashcardKey",
  "catalogCache": "catalogKey",
  "manifestCache": "snapshotKey, lastAccessedAt",
  "resourceCache": "[snapshotKey+resourcePath], snapshotKey, lastAccessedAt, [resourceType+lastAccessedAt]",
  "importSessions": "importSessionId, snapshotKey, lastUpdatedAt",
  "systemMetadata": "key"
});
```

Primeiro item de cada declaração é PK, & indica índice único, colchetes chave/índice composto. IndexedDB não impõe foreign keys, schema de propriedades ou CHECK relacional; TypeScript, validação runtime, regras e transações garantem invariantes. Sem índices de payloads grandes ou booleanos diretos; reavaliar índices redundantes cobertos por prefixos em PoC. 

### Identidades físicas e consultas

ContentKey e SnapshotKey escalares por JSON.stringify de tuplas ordenadas de strings autorizadas conforme seção 2.8 (provider, repositoryId, contentId; acrescentar commitSha para snapshot). Identidades educacionais em tuplas determinísticas, discriminar tipo em espaços compartilhados. RewardKey escalar serializada de tupla conforme seção 2.12; sem hash geral. PK composta nativa para progresso, posição, estado de cartão e recurso; representação escalar da mesma tupla FlashcardStateKey para referências/indexação em ReviewLog e XP. UUID v4 para acontecimentos. Reconstruir chaves de componentes validados, sem confiar em índices derivados.

contentReferences: unicidade (contentKey, contentVersion) inclusive removidos; libraryEntries por snapshot, status para lista ativa. lessonProgress consulta aula pela PK, curso/snapshot por composto/prefixo, último acesso; studyPositions por PK e updatedAt, filtrar ativos antes de recomendar. quizSessions: activeActivityKey = serialização da tupla (snapshotKey, courseId, lessonId, activityId) somente para in-progress; índice único sobre propriedade opcional, remover na transição terminal atomicamente; ausência de chave indexável em sessões terminais. Reconstruir no backup; validar obrigatoriedade condicional na aplicação. questionAttempts PK UUID, unicidade sessão/questão, confirmado por data, isCorrect boolean sem índice. flashcardStates por PK, dueAt global e [snapshotKey+dueAt], schedulerConfigId; filtrar ativos/disponibilidade/compatibilidade; novos por ausência de estado. reviewLogs por UUID, cartão e data, configuração; histórico não editável por aprendizagem normal. schedulerConfigurations PK imutável, sem índice adicional. xpEvents rewardKey PK, eventType, occurredAt, flashcardKey derivada somente para revisão; índice não único permite múltiplos ciclos legítimos. Consultar fluxo recompensável dentro da transação de XP, não apenas interface. 

catalogCache catalogKey; manifestCache snapshotKey/lastAccessedAt; resourceCache PK composta, snapshot, último acesso e categoria/data para descarte; payload candidato união discriminada JSON estruturado, Markdown string ou imagem Blob, validar e reobter bytes se necessários, sem arquivo audiovisual. importSessions controle de staging; systemMetadata chave/valor (dataGenerationId, createdAt, lastBackupExportAt/lastBackupRestoreAt candidatos). Versão física do mecanismo Dexie, sem contador independente; geração e metadados operacionais não são identidade restaurada. 

### Preferências

LocalStorage chave repoacademy:device-preferences:v1, JSON com theme light/dark/system; system padrão na ausência/invalidez; estado visual simples de menu se persistido também dispositivo. Falha permite uso temporário e aviso de não persistência. Não exportar/restaurar preferências do dispositivo. Estado transitório React. Posição educacional IndexedDB, integra backup; retenção 90% em SchedulerConfiguration, não preferência avançada editável. Se futura preferência portável exigir restauração atômica, fonte de verdade IndexedDB conforme ADR-0013/0018. 

### Fronteiras transacionais candidatas

| Operação | Stores principais |
|---|---|
| Importar | contentReferences, libraryEntries, systemMetadata, controles de cache/staging aplicáveis |
| Remover | libraryEntries, systemMetadata |
| Acesso aula | libraryEntries, lessonProgress, studyPositions, systemMetadata |
| Concluir aula | libraryEntries, lessonProgress, xpEvents, systemMetadata |
| Iniciar questionário | libraryEntries, quizSessions, systemMetadata |
| Confirmar questão | libraryEntries, quizSessions, questionAttempts, systemMetadata |
| Avaliar cartão | libraryEntries, flashcardStates, reviewLogs, schedulerConfigurations, xpEvents, systemMetadata |
| Exportar | todas as duráveis abrangidas, leitura consistente |
| Restaurar/excluir | todas as duráveis abrangidas e controles necessários |

Incluir toda store efetivamente lida/escrita para verificar precondições, ajustar conjunto mínimo durante implementação. Preparar recursos externos antes da transação; sem aguardar rede ou promessas arbitrárias dentro dela. Erro obrigatório deve propagar para abortar, tratar fora; confirmar só após commit. Geração, versões e inclusão verificadas dentro da transação. Repositórios específicos candidatos: ContentReferenceRepository, LibraryRepository, LearningRepository, AssessmentRepository, ReviewRepository, XPRepository, ContentCacheRepository, SystemRepository; compartilhar fronteira transacional entre eles, sem CRUD universal ou acoplamento do domínio ao Dexie. Organização de arquivos candidata infrastructure/persistence/{database.ts,schema/version-1.ts,records,repositories,transactions,migrations}, proporcional às responsabilidades reais. Consultas reativas Dexie encapsuladas na apresentação (liveQuery/useLiveQuery conforme suporte), React para estado temporário, sem cópias canônicas em store global. Recalcular filas com passagem do tempo mesmo sem escrita; reatividade não garante integridade concorrente. Não persistir projeções redundantes sem evidências.

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV065 | Chaves físicas preservam identidades lógicas |
| INV066 | Uma versão educacional por SHA admitido para identidade |
| INV067 | Uma sessão em andamento por atividade contextualizada |
| INV068 | Sessão terminal sem activeActivityKey |
| INV069 | Campos derivados correspondem a registros canônicos |
| INV070 | Sem índices de payloads grandes |
| INV071 | Cache separado de dados duráveis |
| INV072 | Operações relacionadas na mesma transação |
| INV073 | Domínio sem dependência Dexie |
| INV074 | Reatividade não substitui concorrência |
| INV075 | Preferências do dispositivo fora da restauração individual |
| INV076 | Indicadores temporais consideram relógio |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM099 | Inicializar banco vazio — schema compatível |
| TDM100 | SnapshotKey duplicada — impedir |
| TDM101 | Versão conflitante — rejeitar |
| TDM102 | Duas sessões abertas — impedir segunda |
| TDM103 | Encerrar e iniciar outra — permitir |
| TDM104 | Tentativa duplicada — rejeitar |
| TDM105 | Consulta por chave composta — correto |
| TDM106 | Cartões vencidos — limite temporal |
| TDM107 | Cartões por snapshot — isolamento |
| TDM108 | Imagem Blob — recuperar |
| TDM109 | Falha na conclusão — abortar progresso/XP |
| TDM110 | Falha na avaliação — abortar estado/log/XP |
| TDM111 | Outra aba altera — atualizar consulta |
| TDM112 | Relógio atinge vencimento — fila atualizada sem escrita |
| TDM113 | LocalStorage inválido — padrão |
| TDM114 | LocalStorage indisponível — informar |
| TDM115 | Limpar cache — preservar duráveis |
| TDM116 | Geração anterior — rejeitar |
| TDM117 | Dashboard histórico extenso — medir |
| TDM118 | Corrida de fluxos XP — fluxo único |
| TDM119 | Serializar/reconstruir chave — identidade preservada |
| TDM120 | Backup — excluir índices/controles reconstruíveis |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM190 | Banco IndexedDB único repoacademy |
| DDM191 | 15 object stores candidatas |
| DDM192 | Separação por stores de duráveis, cache e controle |
| DDM193 | Serialização determinística de identidades escalares |
| DDM194 | Chaves compostas nativas quando apropriado |
| DDM195 | UUID v4 para acontecimentos independentes |
| DDM196 | Índice único composto por conteúdo/versão |
| DDM197 | Índices de biblioteca/progresso propostos |
| DDM198 | activeActivityKey para unicidade condicional |
| DDM199 | Remover activeActivityKey ao encerrar sessão |
| DDM200 | Unicidade tentativa por sessão/questão |
| DDM201 | Sem índices booleanos diretos |
| DDM202 | Índices temporais de agendamento |
| DDM203 | Índices contextuais de histórico |
| DDM204 | Configurações imutáveis compartilhadas |
| DDM205 | RewardKey como PK XPEvent |
| DDM206 | Índice de identidade lógica de cartão em XP |
| DDM207 | Fluxo recompensável verificado na transação |
| DDM208 | Sem índices de payloads grandes |
| DDM209 | SystemMetadata para controles |
| DDM210 | Tema e preferências simples no LocalStorage |
| DDM211 | Namespace versionado de preferências |
| DDM212 | Tema do sistema como padrão |
| DDM213 | Fronteiras transacionais propostas |
| DDM214 | Preparar recursos externos antes de transações |
| DDM215 | Repositórios específicos |
| DDM216 | Dexie restrito à infraestrutura |
| DDM217 | Consultas reativas |
| DDM218 | Recalcular indicadores dependentes do relógio |
| DDM219 | Evitar índices redundantes/especulativos |
| DDM220 | Excluir representações físicas reconstruíveis do backup |
| DDM221 | Schema físico inicial 1 |
| DDM222 | Validar modelo e consultas na PoC |

Rastreabilidade: RNF004–005, RNF008–009, RNF029–036; RF065–075; RN039–046; UC003–014; ADR-0012–0019, ADR-0025; HVA05/06. Nenhum banco, índice, código ou teste executado. Validar índices, transações, concorrência e desempenho em PoC e navegadores reais.

## 2.14. M0.8.8 — Backups, migrações e consistência (aprovado em 06/12/2026)

### RABF — contrato lógico de portabilidade

RepoAcademy Backup Format (RABF), JSON UTF-8 sem compressão ou criptografia inicialmente, extensão .json, application/json, nome sugerido repoacademy-backup-<instante-UTC-com-separadores-seguros>.json. Independente de RACS, versão física e versão da aplicação. Envelope candidato inicial, com todas as coleções obrigatórias inclusive vazias:

```json
{
  "format": "repoacademy-backup",
  "formatVersion": "1.0.0",
  "exportedAt": 1796600400000,
  "applicationVersion": "1.0.0",
  "data": {
    "contentReferences": [],
    "libraryEntries": [],
    "lessonProgress": [],
    "studyPositions": [],
    "quizSessions": [],
    "questionAttempts": [],
    "flashcardStates": [],
    "reviewLogs": [],
    "schedulerConfigurations": [],
    "xpEvents": [],
    "portablePreferences": {}
  }
}
```

Instante ilustrativo; timestamps inteiros seguros em ms Unix, apresentação localizada. Dados individuais conforme contratos anteriores; incluir referências, biblioteca, progresso, posição, sessões/rascunhos, tentativas, estados/histórico/configurações FSRS, XP e preferências portáveis quando existirem. Excluir cache, staging, índices e campos físicos reconstruíveis (ex. activeActivityKey), geração local, preferências específicas do dispositivo, estado temporário e agregações. Export/import mappers convertem entre contrato lógico e schema físico; reconstruir chaves/campos derivados. Controles exclusivamente concorrentes podem ser reinicializados com nova geração se não afetarem continuidade histórica; versões de transição ReviewLog preservadas quando necessárias à continuidade FSRS. Detalhar essa distinção na consolidação. Sem upload automático, assinatura ou mecanismo de autenticação do arquivo; avisar JSON não criptografado e sensível, validação não comprova autenticidade.

### Exportação

Ler todas as stores duráveis necessárias em uma transação de leitura consistente, serializar e disponibilizar fora da transação; não modificar aprendizagem. Validar backup produzido com regras de restauração e limites compatíveis; estado vazio válido. Sucesso = arquivo gerado/disponibilizado, não comprovação de armazenamento seguro pelo estudante. Metadado lastBackupExportAt apenas indica última disponibilização conhecida. Orientar backup periódico; avaliar lembrete discreto local a cada 30 dias, sem push, tarefas externas ou upload.

### Validação

Tratar backup como não confiável; seis níveis obrigatórios, sem rede ou schemas fornecidos pelo arquivo. JSON Schema Draft 2020-12 e Ajv Standalone, schemas próprios com infraestrutura compartilhável. Limites antes/durante leitura e processamento, UTF-8 estrito, rejeitar chaves duplicadas e campos desconhecidos, sem coerção silenciosa.

| ID | Nível |
|---|---|
| VBK001 | Segurança e limites: tamanho, complexidade, codificação |
| VBK002 | Sintática: JSON válido, sem chaves duplicadas |
| VBK003 | Compatibilidade: formato e versão explicitamente suportados |
| VBK004 | Estrutural: tipos, campos, cardinalidades |
| VBK005 | Referencial: relações internas |
| VBK006 | Semântica: invariantes de aprendizagem, FSRS e XP |

Diagnósticos candidatos: RABF-SYN-001 JSON inválido; SYN-002 chave duplicada; VER-001 formato desconhecido; VER-002 versão não suportada; STR-001 campo obrigatório ausente; STR-002 tipo incompatível; REF-001 referência interna ausente; SEM-001 identidade duplicada; SEM-002 sessão inconsistente; SEM-003 estado FSRS inconsistente; SEM-004 XP inválido; LIM-001 tamanho; LIM-002 complexidade; IO-001 falha de leitura/escrita (todos prefixados RABF-). Resultados valid, invalid, unsupported, incomplete; somente valid prossegue. Diagnósticos estruturados sem expor dados desnecessários.

Verificar identidade e chaves reconstruíveis, unicidade e conflito versão/SHA, referências duráveis e participação, estados/datas de progresso, lista fixa de questões, tipos/respostas e gabarito, resultado consistente, sessão concluída integralmente confirmada, rascunhos apenas pendentes, uma sessão aberta por atividade/snapshot. Tentativa referencia sessão; progresso/posição/sessão/estado referencia snapshot; cartão e histórico referenciam configuração compatível; transições, datas, ciclos e continuidade do estado FSRS coerentes. XP com origem interna (conclusão/ReviewLog), chave/valor/política/ciclo/fluxo válidos, sem recálculo automático. Disponibilidade externa é distinta de integridade interna: não exigir GitHub nem cache para preservar histórico, não certificar correspondência com definição remota ausente. Não recalcular agenda ou ledger silenciosamente.

Limites experimentais: arquivo 50 MiB UTF-8, profundidade JSON 32, até 200 diagnósticos; sem compactação. Medir volume de históricos longos e custo de memória/processamento. Mesmos limites na exportação e restauração; se ultrapassados não disponibilizar arquivo como backup restaurável válido, informar limitação. Monitorar tamanho lógico estimado, limiares candidatos acima de 70% (orientação), 85% (aviso), 100% (limitação). Não apagar histórico nem impedir aprendizagem automaticamente por crescimento; se uso normal comprometer portabilidade, validar ajuste de limite ou propor formato incremental antes da liberação. Pendência de viabilidade, não garantia de portabilidade ilimitada.

### Restauração e concorrência

Validar integralmente, preparar registros físicos e resumo comparativo, oferecer exportação atual, informar substituição integral e perda de atividades posteriores ao backup, confirmar explicitamente. Sem mesclagem/seletividade. Em uma transação de todas as stores duráveis e controles aplicáveis, verificar confirmação e precondições, limpar escopo anterior, inserir registros validados, estabelecer nova geração, confirmar somente após commit. Falha aborta conjunto; sem clear confirmado separado. Não aguardar rede dentro da transação.

dataRevision: contador global de alterações duráveis, incrementado atomicamente em operações que as alteram (não leituras/cache), distinto de dataGenerationId (UUID do conjunto) e recordVersion (registro). Prévia associada à geração/revisão observadas; verificar ambas na transação, se mudança exigir resumo e nova confirmação. Nova geração após restauração ou exclusão abrangente; operações antigas rejeitadas. Custo/contenda em systemMetadata a medir. Geração/revisão locais não são dados do backup. Reutilizar cache compatível por snapshot, revalidar/descartar incompatível, manter catálogo válido, invalidar staging anterior, obter recursos seletivamente; não modificar histórico se origem indisponível. Reconstruir eventual cópia visual de preferência portável após commit, falha auxiliar não significa restauração desfeita.

### Exclusão e preferências

UC013: exclusão integral confirmada da aprendizagem inicialmente (referências duráveis, biblioteca, progresso, posições, sessões/tentativas, estados/configurações/histórico FSRS, XP e preferências portáveis), oferecer exportação, remover atomicamente e criar nova geração; cancelamento/falha preserva estado anterior. Sem exclusão seletiva de curso nesta versão. Preservar tema/preferências específicas do dispositivo; catálogo e cache recuperáveis não precisam ser apagados por exclusão individual, limpeza separada com explicação dos dados remanescentes. Não equivale a remover conteúdo da biblioteca.

### Migrações e recuperação

Schema físico incremental Dexie, independente de versões lógicas; migrações documentadas, determinísticas quando possível, testadas com dados anteriores, transacionais quando aplicável, sem rede, sem reset automático. Tratar versionchange/blocked, suspender operações incompatíveis, fechar conexão antiga e solicitar atualização, informar bloqueio. Falha não autoriza apagar dados; modo de recuperação com orientação acionável, tentar novamente quando seguro, exportação emergencial somente se leitura/interpretação possível. Código antigo com schema novo não suporta downgrade automático; rollback de código não implica rollback de dados (RA-DOC-014). Priorizar correções prospectivas e compatibilidade.

RABF: lista explícita de versões suportadas, inicialmente 1.0.0 planejada; não aceitar versões futuras por inferência SemVer. Conversor específico validado antes/depois, fora da transação de substituição, sem alterar arquivo original. Migração física não recalcula FSRS; preservar agenda e histórico, conversão equivalente de representação somente validada; modelo/configuração desconhecidos exigem suporte ou migração explícita, rejeitar restauração incompatível sem alteração. Falhas de quota, leitura, memória ou escrita comunicadas; não prometer recuperação de perda física ou armazenamento eliminado sem backup. 

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV077 | Formato e versão identificáveis |
| INV078 | Exportação por leitura consistente |
| INV079 | Sem cache recuperável no backup |
| INV080 | Sem geração do dispositivo no backup |
| INV081 | Validação integral anterior à escrita |
| INV082 | Backup inválido não altera dados existentes |
| INV083 | Restauração exige confirmação explícita |
| INV084 | Substituição individual atômica |
| INV085 | Nova geração após restauração |
| INV086 | Mudança após prévia exige nova confirmação |
| INV087 | Origem indisponível não invalida automaticamente histórico |
| INV088 | Falha de migração não autoriza exclusão automática |
| INV089 | Código incompatível não modifica schema desconhecido |
| INV090 | Migração física não recalcula agenda silenciosamente |
| INV091 | Exclusão definitiva exige confirmação explícita |
| INV092 | Exportação e restauração respeitam limites compatíveis |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM121 | Exportar vazio — válido |
| TDM122 | Exportar dados individuais — relações preservadas |
| TDM123 | Exportar com outra aba escrevendo — consistente |
| TDM124 | Restaurar outro navegador — recuperar aprendizagem |
| TDM125 | JSON malformado — rejeitar |
| TDM126 | Chaves duplicadas — rejeitar |
| TDM127 | Formato desconhecido — rejeitar |
| TDM128 | Versão não suportada — incompatibilidade |
| TDM129 | Referência interna inexistente — rejeitar |
| TDM130 | Origem indisponível — preservar válidos |
| TDM131 | Estado FSRS inconsistente — rejeitar |
| TDM132 | XP duplicado — rejeitar |
| TDM133 | Cancelar restauração — preservar |
| TDM134 | Falhar após clear transacional — abortar e preservar |
| TDM135 | Quota excedida na restauração — sem sucesso falso |
| TDM136 | Dados alterados após prévia — reconfirmar |
| TDM137 | Operação de geração anterior — rejeitar |
| TDM138 | Backup sem cache — recuperar dados individuais |
| TDM139 | Backup antigo — substituir após confirmação |
| TDM140 | Migração física v1/v2 — preservar |
| TDM141 | Falhar migração — preservar |
| TDM142 | Migração com outra aba — tratar bloqueio |
| TDM143 | Código antigo com schema novo — impedir escrita |
| TDM144 | Exclusão confirmada — remover escopo |
| TDM145 | Cancelar exclusão — preservar |
| TDM146 | Backup próximo do limite — orientação |
| TDM147 | Exportar/restaurar/exportar — equivalência lógica |
| TDM148 | Falha ao disponibilizar arquivo — informar |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM223 | Adotar RepoAcademy Backup Format — RABF |
| DDM224 | Backup lógico JSON UTF-8 |
| DDM225 | Versionamento independente do schema físico |
| DDM226 | Envelope proposto |
| DDM227 | Coleções obrigatórias mesmo vazias |
| DDM228 | Timestamps em milissegundos |
| DDM229 | Excluir cache e estruturas físicas reconstruíveis |
| DDM230 | Reconstruir campos físicos na restauração |
| DDM231 | Exportação por leitura transacional consistente |
| DDM232 | Validar também backups produzidos |
| DDM233 | Seis níveis de validação VBK |
| DDM234 | JSON Schema e Ajv Standalone |
| DDM235 | Validar referências internas |
| DDM236 | Validar invariantes semânticas |
| DDM237 | Validação sem conexão externa |
| DDM238 | Diagnósticos estruturados RABF |
| DDM239 | Limite experimental de 50 MiB |
| DDM240 | Rejeitar chaves duplicadas e campos desconhecidos |
| DDM241 | Monitorar aproximação dos limites de portabilidade |
| DDM242 | Não descartar histórico automaticamente |
| DDM243 | Informar ausência de criptografia |
| DDM244 | Sem envio automático a serviços externos |
| DDM245 | Prévia da restauração |
| DDM246 | Oferecer exportação anterior à substituição |
| DDM247 | Restauração integral sem mesclagem |
| DDM248 | Substituição em transação única |
| DDM249 | Nova geração após restauração |
| DDM250 | dataRevision para detectar mudanças após prévia |
| DDM251 | Reutilizar somente cache compatível |
| DDM252 | Separar exclusão individual e limpeza de cache |
| DDM253 | Exclusão integral da aprendizagem inicialmente |
| DDM254 | Preservar preferências do dispositivo |
| DDM255 | Migrações físicas incrementais |
| DDM256 | Não apagar banco automaticamente em falhas |
| DDM257 | Tratar schema em múltiplas abas |
| DDM258 | Versões de backup explicitamente suportadas |
| DDM259 | Validar antes e depois de conversões |
| DDM260 | Separar migração física e modelo FSRS |
| DDM261 | Preservar agenda e histórico compatíveis |
| DDM262 | Impedir escrita por código incompatível |
| DDM263 | Orientações de recuperação |
| DDM264 | Avaliar lembretes locais de backup de 30 dias |
| DDM265 | Validar equivalência lógica exportação/restauração |

Rastreabilidade: RF065–075, RN039–046, RNF004–005/027–036, UC011–014, DUC007, CA024–028/034, AMVP014–015, ADR-0017–0019/0036/0037, HVA05/06, DP006/009/011. Contrato lógico aprovado, schemas executáveis, limites operacionais, versão FSRS, migrações, restauração, testes e benchmark pendentes.

## 2.15. M0.8.9 — Consolidação e dicionário de dados (aprovado em 06/12/2026)

Esta seção consolida as seções 2.1–2.14, sem ampliar escopo. Refinamentos aprovados DDM266–281 prevalecem sobre representações candidatas anteriores. Documento aprovado em nível de projeto; schema executável, versão FSRS e evidências técnicas pendentes.

### Dicionário de tipos

| Tipo | Representação/contrato |
|---|---|
| Identifier | String conforme RACS, até 64 caracteres |
| UUID | UUID v4 string |
| Timestamp | Inteiro seguro, ms Unix UTC |
| Revision | Inteiro positivo seguro conforme RACS |
| RecordVersion | Inteiro de concorrência por registro |
| SemanticVersion | String SemVer |
| CommitSha | Identificador completo resolvido na origem |
| RepositoryId | String de identidade técnica GitHub |
| ResourcePath | Caminho relativo à raiz conforme RACS |
| ContentKey, SnapshotKey, RewardKey | Tuplas ordenadas serializadas deterministicamente conforme 2.8/2.12/2.13 |
| FlashcardStateKey | Tupla snapshotKey/courseId/flashcardId; escalar determinística em referências |
| ByteLength | Inteiro não negativo |
| XPAmount | Inteiro positivo |
| Answer | União discriminada multiple-choice/optionId ou true-false/value boolean |
| QuestionReference | questionId, revision, type |
| DraftAnswer | questionId, answer |
| RewardSource | União exclusiva de conclusão ou avaliação, conforme 2.12 |
| Author | Contrato RACS |

Tipos específicos (ex. branded types TypeScript) para identidades relevantes; não substituem validação runtime. Contratos lógicos independentes de tipos físicos da biblioteca.

### Dicionário consolidado de entidades

| Store/entidade | Campos lógicos e físicos principais | PK | Backup |
|---|---|---|---|
| contentReferences / ContentReference | snapshotKey, contentKey, provider, repositoryId, owner, repository, commitSha, contentId, schemaVersion, contentVersion, title, description, language, authors, license, firstImportedAt | snapshotKey | Sim |
| libraryEntries / LibraryEntry | snapshotKey, status, addedAt, reactivatedAt?, removedAt?, recordVersion | snapshotKey | Sim |
| lessonProgress / LessonProgress | snapshotKey, courseId, lessonId, lessonRevision, status, startedAt, lastAccessedAt, completedAt condicional, recordVersion | [snapshotKey+courseId+lessonId] | Sim |
| studyPositions / StudyPosition | snapshotKey, courseId, lessonId, updatedAt, recordVersion | [snapshotKey+courseId] | Sim |
| quizSessions / QuizSession | sessionId, snapshotKey, courseId, lessonId, activityId, status, questions, currentQuestionId, draftAnswers, revealedHintQuestionIds, startedAt, updatedAt, completedAt/abandonedAt condicionais, recordVersion, activeActivityKey derivada condicional | sessionId | Sim, sem índice derivado |
| questionAttempts / QuestionAttempt | attemptId, sessionId, questionId, questionRevision, questionType, selectedAnswer, correctAnswer, isCorrect, confirmedAt, hintUsed | attemptId | Sim |
| flashcardStates / FlashcardState | snapshotKey, courseId, flashcardId, flashcardRevision, schedulerConfigId, state, scheduleKind, dueAt, lastReviewedAt, firstReviewedAt, reviewCount, reviewCycleId condicional, schedulerState versionado, recordVersion | [snapshotKey+courseId+flashcardId] | Sim |
| reviewLogs / ReviewLog | reviewId, flashcardStateKey, flashcardRevision, schedulerConfigId, rating, reviewedAt, previousState (null na primeira), resultingState, previousRecordVersion (null na primeira), resultingRecordVersion, reviewCycleId consumido quando aplicável | reviewId | Sim |
| schedulerConfigurations / SchedulerConfiguration | schedulerConfigId, algorithm, modelVersion, libraryVersion, stateFormatVersion, desiredRetention, weights, learningSteps, relearningSteps, maximumIntervalDays, enableFuzz, createdAt, parâmetros efetivos exigidos pelo modelo | schedulerConfigId | Sim |
| xpEvents / XPEvent | rewardKey, eventType, amount, occurredAt, policyVersion, source, flashcardKey derivada condicional | rewardKey | Sim, sem duplicação física de flashcardKey |
| catalogCache / CatalogCache | catalogKey, payload, catalogSchemaVersion, sourceCommitSha, fetchedAt, validatedAt, lastCheckedAt, validatorVersion | catalogKey | Não |
| manifestCache / ContentManifestCache | snapshotKey, manifesto, schemaVersion, validatorVersion, validatedAt, lastAccessedAt, byteLength | snapshotKey | Não |
| resourceCache / ContentResourceCache | snapshotKey, resourcePath, resourceType, mediaType, payload, byteLength, fetchedAt, validatedAt, validatorVersion, lastAccessedAt | [snapshotKey+resourcePath] | Não |
| importSessions / ImportSession | importSessionId, snapshotKey, startedAt, lastUpdatedAt, generationId, status; somente se staging persistente necessário | importSessionId | Não |
| systemMetadata / SystemMetadata | key, value (dataGenerationId, dataRevision, createdAt, lastBackupExportAt?, lastBackupRestoreAt?) | key | Não para controles locais |

Tipos de campos conforme contratos anteriores; ? = opcional; datas Timestamp, IDs contextualizados conforme RACS, versões e contadores inteiros, booleanos explícitos. revealedHintQuestionIds é lista de IDs de dicas consultadas em sessão antes da confirmação, com hintUsed histórico em tentativa; sem penalidade. Campos derivados não são fonte canônica. Configuração FSRS imutável; campos específicos e intervalos a fixar após PoC. Preferências portáveis quando concretamente necessárias; tema no LocalStorage, padrão system. Sem User, ranking, níveis, stores de filas, agregações ou ReviewSession. Dez stores duráveis, três recuperáveis, duas operacionais candidatas; índices conforme 2.13.

### Enumerações

| Tipo | Valores |
|---|---|
| ContentProvider | github |
| LibraryStatus | active, removed |
| LessonProgressStatus | in-progress, completed |
| QuizSessionStatus | in-progress, completed, abandoned |
| QuestionType | multiple-choice, true-false |
| FlashcardLearningState persistido | learning, review, relearning |
| Rating | again, hard, good, easy |
| ScheduleKind | learning-step, relearning-step, regular |
| XPEventType | lesson-first-completed, scheduled-review-completed |
| Theme | light, dark, system |
| ValidationResult | valid, invalid, unsupported, incomplete |

Novo cartão sem estado persistido. Relações duráveis conforme diagramas anteriores: referência e inclusão 1:1 para snapshots admitidos; referência contextualiza progresso/posição/sessões/estados; sessão possui 0..N tentativas; estado tem 1..N logs; configuração referencia estados e logs; XP tem exatamente uma origem alternativa conclusão ou log. Não são foreign keys nativas.

### Refinamentos de consistência

- Restauração gera novo dataGenerationId e reinicializa dataRevision; LibraryEntry, LessonProgress, StudyPosition e QuizSession recordVersion reiniciam em 1. Preservar FlashcardState.recordVersion e ReviewLog.previousRecordVersion/resultingRecordVersion para continuidade histórica. Excluir controles exclusivamente locais da equivalência lógica do round-trip.
- Sem migração de algoritmo, primeiro log tem estado/versão anterior ausente; ordenar cadeia por versões, datas não decrescentes, cada transição anterior corresponde à resultante precedente, reviewCount coerente, última transição corresponde ao estado atual, ciclo regular referencia avaliação originadora. Migrações futuras definem continuidade explicitamente.
- Cache preserva bytes originais de JSON (inclusive manifesto e catálogo JSON), sem manter segunda representação completa persistida; objeto interpretado/validado em memória. Markdown string validada, imagem Blob, vídeo referência. Refinamento da representação candidata das seções 2.9/2.13; revalidar sintaxe e chaves duplicadas com bytes, medir desempenho. 
- Referência interna inválida difere de referência externa não verificável. Backup válido sem rede não certifica existência histórica de unidade ou autenticidade do gabarito; inclusão active não garante disponibilidade/validade atual. Verificar recurso antes de apresentação.
- dataRevision também protege prévia de exclusão integral: comparar geração/revisão na transação, reconfirmar resumo atualizado se alteradas. Incrementar atomicamente em mudanças duráveis efetivas, não em leitura, cache ou reenvio idempotente sem escrita.

### Matriz transacional e fontes canônicas

| Operação | Dados principais | Controle |
|---|---|---|
| Importar/remover | Referência, biblioteca conforme operação | Geração, unicidade, versão |
| Abrir aula | Progresso, posição | Inclusão e geração |
| Concluir | Progresso, XP elegível | Geração, unicidade |
| Iniciar/salvar rascunho | Sessão | Unicidade condicional, versão |
| Confirmar questão | Sessão, tentativa | Unicidade, concorrência |
| Encerrar questionário | Sessão, leitura de tentativas | Integridade de resolução |
| Avaliar cartão | Estado, log, XP elegível, configuração | Versão, geração, ciclo, fluxo |
| Exportar | Duráveis | Leitura consistente |
| Restaurar/excluir | Duráveis e controles | Geração, dataRevision, confirmação |
| Limpar cache | Recuperáveis | Proteção de operações ativas |

Incluir todas as stores lidas/escritas nas transações correspondentes, inclusive LibraryEntry e systemMetadata conforme precondições, dataRevision em alterações duráveis. Fontes canônicas: LibraryEntry (participação), LessonProgress (conclusão), StudyPosition (retomada), QuizSession (sessão), QuestionAttempt (resultado), FlashcardState (agenda), ReviewLog (avaliações), SchedulerConfiguration (parâmetros), XPEvent (experiência), LocalStorage (tema). Derivar percentuais, resultados, filas, totais, séries e indicadores; conteúdo GitHub fixado por SHA, cache reconstruível, estado transitório React. Versões de aplicação, RACS, catálogo, conteúdo, SHA, revision, schema físico, RABF, modelo/formato/configuração FSRS, política XP, recordVersion, dataRevision e dataGenerationId independentes.

### Rastreabilidade consolidada

| Domínio | RF | UC | ADR |
|---|---|---|---|
| Identidade/conteúdo | 008–015 | 003–004 | 0007,0010 |
| Biblioteca | 005–007 | 003–004 | 0013–0014 |
| Aprendizagem | 016–022 | 005–006 | 0014,0024 |
| Questionários | 023–031 | 007 | 0023 |
| Flashcards | 034–039 | 008 | 0020–0022 |
| Repetição espaçada | 041–046 | 009 | 0020–0022 |
| Indicadores | 048–052 | 010 | 0024 |
| XP | 059,064 | 006,009–010 | 0014,0025 |
| Persistência | 065–066 | Transversal | 0012–0019 |
| Backup | 067–070 | 011–012 | 0018 |
| Exclusão | 071 | 013 | 0018–0019 |
| Preferências | 072–075 | 014 | 0013,0016 |

### Viabilidade (planejada, HVA04–07)

| ID | Experimento | Prioridade |
|---|---|---|
| POC-DM01 | Schema Dexie e índices compostos | Alta |
| POC-DM02 | Unicidade condicional de sessões | Alta |
| POC-DM03 | Atomicidade de progresso, histórico e XP | Crítica |
| POC-DM04 | Concorrência duas abas | Crítica |
| POC-DM05 | Restauração com falha induzida | Crítica |
| POC-DM06 | Migração física preserva registros | Crítica |
| POC-DM07 | Serialização/reconstrução FSRS | Crítica |
| POC-DM08 | Classificação de ciclos regulares | Alta |
| POC-DM09 | Memória na importação/revalidação | Alta |
| POC-DM10 | Quota excedida | Alta |
| POC-DM11 | Desempenho de consultas/dashboard | Alta |
| POC-DM12 | Backups de históricos extensos | Crítica |
| POC-DM13 | Preservação em navegadores móveis | Alta |
| POC-DM14 | Reatividade e relógio | Média |
| POC-DM15 | Equivalência lógica exportação/restauração | Crítica |

Validar versão exata FSRS, campos operacionais, limites de memória/quota e portabilidade de históricos longos, índices e desempenho, concorrência, migrações e schema RABF executável antes de liberação. DDM orienta decisão, INV integridade, TDM testes, POC-DM riscos; agrupar cenários relacionados em testes e issues proporcionais, sem um artefato obrigatório por ID.

### Invariantes adicionais

| ID | Invariante |
|---|---|
| INV093 | Identidades não usadas em contextos incompatíveis |
| INV094 | Restauração preserva versões históricas FSRS |
| INV095 | Histórico coerente com estado atual |
| INV096 | Validação sintática não depende só de objeto interpretado |
| INV097 | Inclusão ativa não implica disponibilidade/validade |
| INV098 | Campos físicos derivados reconstruídos do canônico |
| INV099 | dataRevision atualizada atomicamente em mudanças duráveis |
| INV100 | Mudança após prévia de exclusão exige reconfirmação |

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TDM149 | Restaurar histórico de avaliações — preservar continuidade |
| TDM150 | Transição interrompida — rejeitar |
| TDM151 | Timestamps iguais — ordenar por versões |
| TDM152 | Revalidar JSON com duplicação original — detectar |
| TDM153 | Biblioteca ativa sem cache — preservar inclusão, verificar disponibilidade |
| TDM154 | Reconstruir campos derivados — preservar identidades |
| TDM155 | Reenvio sem alteração — não incrementar dataRevision |
| TDM156 | Alterar dados após prévia de exclusão — reconfirmar |
| TDM157 | Identidade incompatível — rejeitar |
| TDM158 | Origem indisponível — preservar histórico válido |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DDM266 | Dicionário de tipos compartilhados |
| DDM267 | Tipos específicos para identidades |
| DDM268 | Contratos das dez entidades duráveis |
| DDM269 | Contratos das cinco stores recuperáveis/operacionais candidatas |
| DDM270 | Enumerações persistidas padronizadas |
| DDM271 | revealedHintQuestionIds para dicas consultadas |
| DDM272 | Reinicializar controles exclusivamente concorrentes |
| DDM273 | Preservar versões históricas FSRS |
| DDM274 | Validar cadeia de transições |
| DDM275 | Preservar bytes JSON originais no cache |
| DDM276 | Distinguir integridade interna de verificabilidade externa |
| DDM277 | Separar inclusão de disponibilidade/validade |
| DDM278 | dataRevision também na confirmação de exclusão |
| DDM279 | Matriz transacional e fontes canônicas |
| DDM280 | 15 experimentos de viabilidade |
| DDM281 | Aprovação integral RA-DOC-008 v1.0.0 |

Linha de base aprovada: 281 DDM, 100 INV, 158 TDM e 15 POC-DM planejados. DP006 e DP009 detalhadas documentalmente, DP011 limites experimentais dependem de PoC/segurança. Nenhuma implementação, benchmark ou teste executado. Alterações relevantes exigem revisão aprovada e versionada.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.8.1 Modelo conceitual | Aprovado; DDM001–DDM027 |
| M0.8.2 Identidades, chaves e relacionamentos | Aprovado; DDM028–DDM062 |
| M0.8.3 Biblioteca e cache | Aprovado; DDM063–DDM098 |
| M0.8.4 Progresso, sessões e tentativas | Aprovado; DDM099–DDM131 |
| M0.8.5 Flashcards, FSRS e revisões | Aprovado; DDM132–DDM161 |
| M0.8.6 Gamificação e XP | Aprovado; DDM162–DDM189 |
| M0.8.7 Modelo físico IndexedDB/Dexie | Aprovado; DDM190–DDM222 |
| M0.8.8 Backups, migrações e consistência | Aprovado; DDM223–DDM265 |
| M0.8.9 Consolidação e dicionário | Aprovado; DDM266–DDM281 |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Modelo conceitual aprovado (DDM001–DDM027); início do RA-DOC-008. |
| 0.2.0 | 06/12/2026 | Identidades, chaves e relacionamentos aprovados (DDM028–DDM062); 12 invariantes e 17 cenários planejados. |
| 0.3.0 | 06/12/2026 | Biblioteca e cache aprovados (DDM063–DDM098); 23 invariantes e 34 cenários planejados. |
| 0.4.0 | 06/12/2026 | Progresso, sessões e tentativas aprovados (DDM099–DDM131); 37 invariantes e 57 cenários planejados. |
| 0.5.0 | 06/12/2026 | Flashcards, FSRS e revisões aprovados (DDM132–DDM161); 52 invariantes e 78 cenários planejados. |
| 0.6.0 | 06/12/2026 | Gamificação e XP aprovados (DDM162–DDM189); 64 invariantes e 98 cenários planejados. |
| 0.7.0 | 06/12/2026 | Modelo físico IndexedDB/Dexie aprovado (DDM190–DDM222); 76 invariantes e 120 cenários planejados. |
| 0.8.0 | 06/12/2026 | Backups, migrações e consistência aprovados (DDM223–DDM265); 92 invariantes e 148 cenários planejados. |
| 1.0.0 | 06/12/2026 | Consolidação e aprovação integral (DDM266–DDM281); 281 decisões, 100 invariantes, 158 cenários e 15 PoCs planejadas. |
