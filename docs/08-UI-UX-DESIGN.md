# RepoAcademy — Design UI/UX

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-009 |
| Versão documental | 0.2.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.9.1–M0.9.2 aprovados |
| Referências | RA-DOC-001/002/007/008 v1.0.0; RA-DOC-003–006 v1.1.0; ADR-0027/0040/0041 |

## 1. Objetivo

Definir a experiência educacional, arquitetura de informação, navegação, identidade visual, componentes e fluxos do MVP antes de sua implementação. Preservar escopo, arquitetura client-side e regras de aprendizagem e persistência aprovadas. Distinguir proposta visual, aprovação documental, implementação e evidência de usabilidade.

## 2. M0.9.1 — Princípios de UX e experiência educacional (aprovado em 06/12/2026)

### 2.1. Posicionamento e público

Conhecimento aberto, aprendizagem estruturada e evolução contínua. Interface moderna, minimalista, educacional, profissional, acolhedora, transparente e orientada à continuidade. Priorizar estudantes universitários, autodidatas e profissionais em formação; perfis estabelecidos em RA-DOC-002, não personas validadas empiricamente. Produtores e colaboradores acessam documentação, especificação, templates e ferramentas externas; sem painel administrativo ou editor visual no MVP.

Ciclo Learn (aprender), Practice (praticar), Recall (recordar), Review (revisar), Improve (evoluir), sem sequência obrigatória. Objetivos, pré-requisitos e recomendações orientam sem bloquear acesso a aulas anteriores, futuras ou concluídas. Não exigir cadastro ou onboarding obrigatório. Primeiro acesso: apresentação breve, explorar catálogo ou importar repositório, consultar detalhes, confirmar inclusão, estudar. Explicar armazenamento local sem barreira artificial.

### 2.2. Princípios aprovados

| ID | Princípio |
|---|---|
| PUX001 | Aprendizagem acima da decoração |
| PUX002 | Autonomia do estudante |
| PUX003 | Orientação sem bloqueios artificiais |
| PUX004 | Acessibilidade desde a concepção |
| PUX005 | Mobile-first |
| PUX006 | Consistência visual e comportamental |
| PUX007 | Redução da carga cognitiva |
| PUX008 | Continuidade entre sessões |
| PUX009 | Feedback claro e oportuno |
| PUX010 | Prevenção de erros |
| PUX011 | Transparência sobre armazenamento |
| PUX012 | Privacidade por padrão |
| PUX013 | Gamificação complementar |
| PUX014 | Separação entre gerenciamento e concentração |
| PUX015 | Desempenho e responsividade |
| PUX016 | Controle sobre operações destrutivas |

### 2.3. Organização e ações

Ambiente de gerenciamento (dashboard, explorar, biblioteca, revisões, configurações) e concentração (aula, questionário, sessão de cartões), com navegação global reduzida no segundo, saída/retorno sempre acessíveis. Exemplos de layout apenas conceituais. Hierarquia, consistência, linguagem familiar, divulgação progressiva e prevenção de erros. Uma ação principal por contexto, sem ocultar alternativas necessárias: começar a estudar, encontrar conteúdo, adicionar, abrir, concluir explicitamente, confirmar resposta, revelar cartão, classificar recordação ou iniciar revisão.

Dashboard orientado à ação antes da análise: hierarquia candidata continuar de onde parou, revisões pendentes, questionários interrompidos, conteúdos, progresso/desempenho, XP. Retomada e recomendação distintas; indicadores não confundem conclusão, acerto, retenção e experiência. Gamificação discreta, sem celebrações obrigatórias ou competição; feedback XP somente após commit e quando elegível.

Flashcards: frente sem resposta, revelar explicitamente, avaliar após revelação (Errei = não recordou; Difícil = recordou com dificuldade; Bom = esforço razoável; Fácil = facilidade), confirmação persistida e próximo agendamento quando pertinente. Encerrar livremente, não condicionar recompensa a classificação positiva. Vídeo: YouTube inicial, player somente por ação explícita após aviso de privacidade, sem autoplay ou contatos prévios com provedor, fallback externo seguro, transcrição quando disponível, conclusão independente e sem cache audiovisual; Drive/OneDrive condicionados à avaliação e aprovação posterior.

### 2.4. Responsividade e acessibilidade

Mobile-first, desktop aproveita espaço para conteúdo técnico. Fluxos essenciais a partir de 360 px CSS conforme RNF011; faixas candidatas 360–639, 640–1023 e >=1024 px, a ajustar conforme componentes e testes, não classes rígidas de dispositivos. Navegação compacta/expandida, cartões em coluna/grade, conteúdo legível, estrutura lateral quando houver espaço. WCAG 2.2 AA referência (ADR-0040), sem declaração de conformidade: HTML semântico, teclado, foco visível, nomes acessíveis, leitores de tela, contraste, informação não dependente somente de cor, redimensionamento, movimento reduzido e meta de toque 44x44 px CSS nos controles móveis principais. Critérios aplicáveis WCAG não se limitam ao mínimo de 360 px do SRS.

### 2.5. Transparência e estados

Explicar armazenamento neste navegador, ausência de sincronização automática, exportação e risco de perda, falha de gravação e confirmação destrutiva. Restauração apresenta substituição, exclusão exige confirmação; respeitar RABF e dataRevision. Projetar carregamento, vazio com ação possível, sucesso, erro acionável, indisponibilidade, disponibilidade parcial, desatualização e operação destrutiva. Feedback de processamento não equivale a confirmação de persistência. Preservar metas RNF017 (LCP <=2,5 s mediana de cinco execuções), RNF018 (feedback local <=200 ms p95), RNF010–021 e RNF037/039; ambientes e evidências pendentes.

### 2.6. Avaliação planejada

Avaliação exploratória com 3–5 voluntários conforme MVP; observar realização, erros, dificuldades, ajuda e clareza, sem telemetria centralizada. Tarefas planejadas, não executadas:

| ID | Tarefa |
|---|---|
| TUX001 | Primeiro acesso |
| TUX002 | Encontrar e adicionar conteúdo |
| TUX003 | Importar repositório compatível |
| TUX004 | Iniciar aula |
| TUX005 | Interromper e retomar aprendizagem |
| TUX006 | Reproduzir videoaula |
| TUX007 | Resolver questionário |
| TUX008 | Retomar questionário interrompido |
| TUX009 | Estudar cartões novos |
| TUX010 | Realizar revisões pendentes |
| TUX011 | Interpretar progresso, desempenho e XP |
| TUX012 | Exportar backup |
| TUX013 | Restaurar backup |
| TUX014 | Fluxos essenciais por teclado |
| TUX015 | Utilizar aplicação em tela móvel |

### 2.7. Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX001 | Adotar os 16 princípios PUX |
| DUX002 | Priorizar experiência dos estudantes |
| DUX003 | Autoria avançada fora do MVP |
| DUX004 | Ciclo Learn, Practice, Recall, Review e Improve |
| DUX005 | Recomendar sequência sem bloquear navegação |
| DUX006 | Separar gerenciamento e concentração |
| DUX007 | Adotar mobile-first |
| DUX008 | Breakpoints conforme componentes |
| DUX009 | WCAG 2.2 AA como referência |
| DUX010 | Áreas de toque confortáveis |
| DUX011 | Divulgação progressiva |
| DUX012 | Destacar ação principal do contexto |
| DUX013 | Sem onboarding obrigatório |
| DUX014 | Priorizar continuidade no dashboard |
| DUX015 | Destacar revisões pendentes |
| DUX016 | Preservar recuperação ativa nos flashcards |
| DUX017 | Vídeos com privacidade e autonomia |
| DUX018 | Gamificação discreta |
| DUX019 | Comunicar limites do armazenamento local |
| DUX020 | Projetar estados vazios, erro e indisponibilidade |
| DUX021 | Preservar metas de desempenho e acessibilidade |
| DUX022 | Adotar 15 tarefas iniciais de avaliação UX |

Rastreabilidade: RA-DOC-002 seções 5/7–14; MVP01–14; RF001–076 conforme escopo; UC001–015; RNF010–021/031/037/039; ADR-0040/0041; RA-DOC-008 v1.0.0. Nenhum protótipo, código ou teste executado.

## 2.8. M0.9.2 — Arquitetura da informação e navegação (aprovado em 06/12/2026)

### Contextos, sitemap e navegação

Três contextos: institucional (Home/documentação/contribuição), gerenciamento (dashboard, explorar, biblioteca, revisões, configurações) e concentração (aulas, questionários, flashcards). Home acessível pelo logotipo, documentação por links institucionais e configurações; sem login, perfil/avatar de conta, logout ou áreas administrativas. Sitemap: dashboard com continuidade, pendências e indicadores; explorar com catálogo, detalhes e importação; biblioteca com visão geral, trilhas, cursos, módulos expansíveis e aulas; aula com teoria/vídeos/atividades/cartões; revisões com pendentes/futuros/sessão; configurações com aparência, armazenamento, backup, dados e sobre; documentação com guias, RACS e autoria externa. Elementos podem ser seções em vez de páginas.

Desktop: barra lateral de gerenciamento (240 px candidato), cinco destinos, item ativo acessível, contador de revisões pendentes, tema e ajuda em cabeçalho; recolhimento a avaliar. Mobile: barra inferior com Início (dashboard), Explorar, Biblioteca e Revisões; configurações no cabeçalho. Rótulos legíveis, ícones complementares. Concentração reduz navegação global, retorno e saída acessíveis, estrutura de curso lateral no desktop/painel expansível no mobile, navegação anterior/concluir/próxima na aula, controles específicos em questionário/cartões. Barras fixas não encobrem conteúdo/foco, respeitam áreas seguras.

Trilhas referenciam cursos, acesso a curso não exige trilha. Módulos são agrupamentos expansíveis, sem página própria inicialmente. Breadcrumbs semânticos conforme hierarquia, reduzidos no mobile, não mera reprodução da URL. Layouts candidatos PublicLayout (Home/documentação), AppLayout (gerenciamento), LearningLayout (aula), FocusLayout (questionários/cartões).

### Rotas candidatas

BrowserRouter declarativo conforme ADR-0027, fallback SPA Vercel, rotas principais em português sem acentos (dashboard como nome estabelecido). S é abreviação documental de /biblioteca/:provider/:repositoryId/:contentId/:commitSha, não segmento literal.

| ID | Rota | Responsabilidade |
|---|---|---|
| RUX001 | `/` | Home institucional |
| RUX002 | `/dashboard` | Painel individual |
| RUX003 | `/explorar` | Catálogo oficial |
| RUX004 | `/explorar/:provider/:repositoryId/:contentId` | Detalhes de entrada oficial |
| RUX005 | `/explorar/importar` | Importação independente |
| RUX006 | `/biblioteca` | Biblioteca pessoal |
| RUX007 | `/revisoes` | Filas e agendamentos |
| RUX008 | `/configuracoes` | Preferências gerais |
| RUX009 | `/configuracoes/armazenamento` | Informações e cache |
| RUX010 | `/configuracoes/backup` | Exportação/restauração |
| RUX011 | `/configuracoes/dados` | Exclusão de dados |
| RUX012 | `/documentacao` | Guias e documentação |
| RUX013 | `*` | Página não encontrada |
| RUX014 | `S` | Visão geral do conteúdo |
| RUX015 | `S/trilhas/:trailId` | Detalhes de trilha |
| RUX016 | `S/cursos/:courseId` | Estrutura do curso |
| RUX017 | `S/cursos/:courseId/aulas/:lessonId` | Aula |
| RUX018 | `S/cursos/:courseId/aulas/:lessonId/atividades/:activityId` | Iniciar/retomar atividade |
| RUX019 | `S/cursos/:courseId/aulas/:lessonId/flashcards` | Novos cartões da aula |
| RUX020 | `/questionarios/:sessionId` | Resolução/consulta da sessão |
| RUX021 | `/questionarios/:sessionId/resultado` | Resultado |
| RUX022 | `/revisoes/estudar` | Sessão de revisão |

Catálogo por identidade lógica, snapshot fixado durante preparação de importação; atualização do catálogo não muda revisão em confirmação. Biblioteca por componentes de SnapshotKey, não nome/título/slug de repositório ou UUID local. IDs de curso/aula conforme RACS; moduleId não integra identidade da aula, trilha como contexto auxiliar sem duplicar progresso. Validar parâmetros e contexto, não confiar em URL. Sessão por UUID local, não link público de resultado nem credencial. Não colocar respostas/gabaritos/histórico/backup ou outros dados individuais desnecessários em URL. Escopo educacional em query quando apropriado; estado da sessão no IndexedDB, revelação temporária no React. URLs podem constar em histórico e registros técnicos: avaliar exposição do UUID de sessão e política de referrer no RA-DOC-011, sem tratar UUID como segredo ou autorização.

Deep link: abrir snapshot ativo com recursos válidos, obter/revalidar cache ausente; removido oferece readição, desconhecido orienta importação, aula ausente indica erro, indisponível preserva histórico, incompatível informa limitação. Sem substituição silenciosa. Resolução de origem desconhecida por ID GitHub/metadados depende de PoC; se não resolvível orientar importação manual, sem garantir acesso compartilhável. Sessões são locais; outro dispositivo sem registro recebe indisponibilidade.

### Jornadas e continuidade

Home sempre institucional, botão começar leva dashboard; dashboard vazio orienta descoberta/importação. Sem redirecionamento automático por histórico local; recarregar mantém rota. Catálogo -> detalhes (metadados RACS, origem/versão/licença, distinguir oficial de certificação) -> preparar e validar -> confirmar -> biblioteca/conteúdo -> curso/aula. Importação independente em Explorar: endereço GitHub, origem/SHA, validação, diagnósticos, abrir existente, sinalizar conflito, confirmação explícita, visão geral; sem execução de código ou importação parcial.

Aprendizagem: dashboard/biblioteca -> conteúdo -> trilha opcional/curso -> estrutura -> aula, teoria/vídeos/exercícios/cartões em ordem livre, conclusão explícita e próxima aula. Questionário: resolver atividade, retomar sessão em andamento ou abandonar explicitamente antes de nova sessão; navegar/confirmar questões, finalizar somente todas confirmadas, resultado. Sair não abandona; preservar rascunhos/tentativas, informar gravação pendente antes de descartar seleção não salva. Revisões: global ou por conteúdo/curso, fila calculada, frente/revelação/classificação/commit, próximo cartão, resumo; novos da aula distintos de vencidos e futuros. Sem entidade persistente ReviewSession.

Continuar aula = StudyPosition; retomar questionário = QuizSession; revisão = vencimentos; próxima aula recomendada = sequência/progresso. Não usar última URL como fonte canônica. Histórico voltar/avançar/recarregar previsível, mudanças de aula atualizam URL, seleções/revelações não criam entradas. Retornos internos contextuais independentes de histórico: aula -> curso, curso -> conteúdo, questionário -> aula quando acessível, revisão -> revisões, detalhes -> explorar; fallback seguro se ausente. 

### Estados e acessibilidade

Distinguir rota inexistente, parâmetro inválido, conteúdo desconhecido/removido, unidade ausente, falha de rede, incompatibilidade, sessão inexistente, armazenamento indisponível e dados corrompidos; ações possíveis específicas (importar, readicionar, retornar, tentar novamente, recuperação), sem perda de histórico ou promessa de persistência. Título da página atualizado, foco no título/região principal em navegação completa, skip link, destino ativo acessível, teclado, painéis expansíveis semânticos, retorno de foco após modal, rolagem apropriada; não mover foco sem necessidade em interações menores. Testar fallback SPA, rotas diretas, histórico, foco, responsividade.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX016 | Menu desktop — encontrar destinos |
| TUX017 | Barra inferior mobile — acessar destinos |
| TUX018 | Aula por URL direta — contexto correto |
| TUX019 | Snapshot desconhecido — orientar importação |
| TUX020 | Recarregar aula — manter localização |
| TUX021 | Versões educacionais — separar progresso |
| TUX022 | Curso sem trilha — acesso independente |
| TUX023 | Sair de questionário incompleto — preservar sessão |
| TUX024 | Retomar questionário — recuperar estado |
| TUX025 | Rota inexistente — erro acionável |
| TUX026 | Retorno após acesso direto — destino contextual |
| TUX027 | Navegar por teclado — foco e acessibilidade |
| TUX028 | Sessão local em outro dispositivo — indisponibilidade |
| TUX029 | Conteúdo removido — orientar readição |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX023 | Três contextos de navegação |
| DUX024 | Sitemap proposto |
| DUX025 | Cinco destinos principais |
| DUX026 | Barra lateral desktop |
| DUX027 | Barra inferior mobile |
| DUX028 | Configurações no cabeçalho mobile |
| DUX029 | Reduzir navegação global em concentração |
| DUX030 | Painel adaptativo de estrutura do curso |
| DUX031 | Cursos independentes de trilhas |
| DUX032 | Módulos em agrupamentos expansíveis |
| DUX033 | Breadcrumbs contextuais |
| DUX034 | Rotas principais em português sem acentos |
| DUX035 | 22 rotas candidatas RUX |
| DUX036 | Catálogo por identidade lógica |
| DUX037 | Biblioteca por snapshot |
| DUX038 | Questionários por UUID |
| DUX039 | Sem moduleId na identidade da rota de aula |
| DUX040 | Suportar acesso direto |
| DUX041 | Não substituir snapshots silenciosamente |
| DUX042 | Home institucional |
| DUX043 | Jornadas de descoberta e importação |
| DUX044 | Aula como contexto central |
| DUX045 | Distinguir saída e abandono de questionário |
| DUX046 | Revisão global e por escopo educacional |
| DUX047 | Separar ações de continuidade |
| DUX048 | Histórico e recarregamento do navegador |
| DUX049 | Retornos internos contextuais |
| DUX050 | Separar URL de dados individuais |
| DUX051 | Quatro layouts candidatos |
| DUX052 | Estados específicos de navegação inválida |
| DUX053 | Gerenciar foco e acessibilidade na navegação |
| DUX054 | 14 cenários adicionais de avaliação |

Rastreabilidade: UC001–014, UC015–018 por documentação/ferramentas externas; RF001–022/076, RNF010–016/039, MVP áreas funcionais, ADR-0027/0040, RACS DES020–033/045, RA-DOC-008 v1.0.0. Nenhuma rota, componente, protótipo funcional ou teste implementado.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.9.1 Princípios de UX e experiência educacional | Aprovado; DUX001–DUX022 |
| M0.9.2 Arquitetura da informação e navegação | Aprovado; DUX023–DUX054 |
| M0.9.3 Identidade visual e design system | Próximo |
| M0.9.4 Dashboard, catálogo e biblioteca | Pendente |
| M0.9.5 Ambiente de aprendizagem e videoaulas | Pendente |
| M0.9.6 Experiência de resolução de exercícios | Pendente |
| M0.9.7 Flashcards e repetição espaçada | Pendente |
| M0.9.8 Configurações, backups e estados de exceção | Pendente |
| M0.9.9 Wireframes, protótipos e consolidação | Pendente |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | M0.9.1 aprovado: 16 PUX, 22 DUX e 15 TUX planejadas. |
| 0.2.0 | 06/12/2026 | M0.9.2 aprovado: DUX023–DUX054, 22 RUX e 29 TUX planejadas no total. |
