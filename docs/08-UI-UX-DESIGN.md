# RepoAcademy — Design UI/UX

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-009 |
| Versão documental | 0.1.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.9.1 aprovado |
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

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.9.1 Princípios de UX e experiência educacional | Aprovado; DUX001–DUX022 |
| M0.9.2 Arquitetura da informação e navegação | Próximo |
| M0.9.3 Identidade visual e design system | Pendente |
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
