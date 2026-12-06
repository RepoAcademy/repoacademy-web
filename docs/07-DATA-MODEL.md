# RepoAcademy — Modelagem de Dados

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-008 |
| Versão documental | 0.2.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.8.1–M0.8.2 aprovados |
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

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.8.1 Modelo conceitual | Aprovado; DDM001–DDM027 |
| M0.8.2 Identidades, chaves e relacionamentos | Aprovado; DDM028–DDM062 |
| M0.8.3 Biblioteca e cache | Próximo |
| M0.8.4 Progresso, sessões e tentativas | Pendente |
| M0.8.5 Flashcards, FSRS e revisões | Pendente |
| M0.8.6 Gamificação e XP | Pendente |
| M0.8.7 Modelo físico IndexedDB/Dexie | Pendente |
| M0.8.8 Backups, migrações e consistência | Pendente |
| M0.8.9 Consolidação e dicionário | Pendente |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Modelo conceitual aprovado (DDM001–DDM027); início do RA-DOC-008. |
| 0.2.0 | 06/12/2026 | Identidades, chaves e relacionamentos aprovados (DDM028–DDM062); 12 invariantes e 17 cenários planejados. |
