# RepoAcademy — Design UI/UX

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-009 |
| Versão documental | 1.0.0 |
| Data | 06/12/2026 |
| Estado | Aprovado; M0.9.1–M0.9.9 |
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

## 2.9. M0.9.3 — Identidade visual e design system (aprovado em 06/12/2026)

### Marca e fundamentos

Direção Modern Technical Learning: minimalista, tecnológica, educacional, profissional e acolhedora. Superfícies neutras, azul primário, violeta para XP, bordas moderadas, sombras discretas, gradientes somente institucionais quando úteis, animações funcionais. Sem neon, glassmorphism excessivo ou celebrações que disputem atenção. Logotipo candidato combina livro aberto e nós conectados, sem imitar GitHub ou sugerir vínculo oficial; símbolo + nome, símbolo isolado/favicon, monocromáticas claras/escuras e uso institucional. Slogan aprovado: Open repositories. Structured learning. Arte definitiva pendente.

### Tokens de cor candidatos

| Token | Claro | Escuro |
|---|---|---|
| background | #F8FAFC | #0F172A |
| surface | #FFFFFF | #111827 |
| surface-muted | #F1F5F9 | #1E293B |
| text-primary | #0F172A | #E2E8F0 |
| text-secondary | #475569 | #94A3B8 |
| border | #CBD5E1 | #334155 |
| border-control | #64748B | #94A3B8 |
| primary | #1D4ED8 | #93C5FD |
| primary-hover | #1E40AF | #BFDBFE |
| on-primary | #FFFFFF | #0F172A |
| focus | #1D4ED8 | #93C5FD |
| xp | #6D28D9 | #C4B5FD |

| Feedback | Texto claro | Fundo claro | Texto escuro | Fundo escuro |
|---|---|---|---|---|
| success | #166534 | #DCFCE7 | #86EFAC | #14532D |
| error | #991B1B | #FEE2E2 | #FCA5A5 | #7F1D1D |
| warning | #92400E | #FEF3C7 | #FCD34D | #451A03 |
| xp | #6D28D9 | #F5F3FF | #C4B5FD | #2E1065 |

Separadores decorativos não substituem bordas necessárias de controles. Verde conclusão/sucesso, vermelho erro, âmbar atenção/revisão pendente, azul ação/em andamento, violeta XP. Ícone/texto além da cor. Razões matemáticas preliminares recalculadas a partir dos valores aprovados (WCAG luminância relativa):

| Par | Claro | Escuro |
|---|---|---|
| text-primary/surface | 17.85:1 | 14.39:1 |
| text-secondary/background | 7.24:1 | 6.96:1 |
| on-primary/primary | 6.70:1 | 9.90:1 |
| success texto/fundo | 6.49:1 | 6.49:1 |
| error texto/fundo | 6.80:1 | 5.28:1 |
| warning texto/fundo | 6.37:1 | 10.39:1 |
| xp texto/fundo | 6.48:1 | 8.25:1 |

Meta WCAG 2.2 AA: 4,5:1 texto normal, 3:1 texto grande e contraste não textual aplicável. Testar todos os estados, foco, composição e controles reais; não declarar conformidade. Tema light/dark/system, padrão system, LocalStorage repoacademy:device-preferences:v1, acompanhar mudança do sistema quando selecionado, fallback inválido, falha avisa não persistência, backup não substitui preferência local. Evitar flash de tema respeitando CSP.

### Tipografia, espaçamento e adaptação

Fontes nativas: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; código ui-monospace, "Cascadia Code", "SFMono-Regular", Consolas, monospace. Sem fontes externas obrigatórias; eventual fonte própria hospedada com licença verificada. Escala xs/sm/base/lg/xl/2xl/3xl/4xl/5xl = 12/14/16/18/20/24/30/36/48 px de referência em rem; pesos 400/500/600/700; altura de linha títulos 1,2–1,3, interface/código 1,5, conteúdo 1,6–1,7. Texto educacional 16–18 px, largura aproximadamente 70ch, alinhamento à esquerda, links distinguíveis e sublinhados quando apropriado. Tabelas/código com rolagem própria acessível quando necessária, imagens proporcionais, respeitar RACS.

Espaçamento: space-0/1/2/3/4/5/6/8/10/12/16 = 0/4/8/12/16/20/24/32/40/48/64 px; ícone/rótulo 8, relacionados 8–12, campos 12–16, cartões 16–24, seções 24–48, margem mobile 16 e desktop 24–32. Radius none/sm/md/lg/xl/full = 0/4/8/12/16 px/circular. Elevação 0 comum, 1 destaque, 2 menu/popover, 3 diálogo; sombras discretas. Breakpoints sm/md/lg/xl/2xl = 640/768/1024/1280/1536 px candidatos, adaptar conforme componentes; fluxos 360 px e refluxo equivalente 320 px conforme critérios WCAG aplicáveis. Mobile barra inferior, desktop sidebar, grades adaptativas 1–2/2–4, estrutura de curso expansível/lateral. Iconografia linear 24 px, compacta 16–20, traço aprox. 2, SVG confiável da aplicação, cor semântica; Lucide candidata, não adotada; não flexibilizar RACS para SVG externo.

### Componentes candidatos

| ID | Componente | Categoria |
|---|---|---|
| CMP001 | Button | Básico |
| CMP002 | IconButton | Básico |
| CMP003 | Link | Básico |
| CMP004 | Card | Básico |
| CMP005 | Badge | Básico |
| CMP006 | Input | Básico |
| CMP007 | Select | Básico |
| CMP008 | Checkbox | Básico |
| CMP009 | RadioGroup | Básico |
| CMP010 | ProgressBar | Básico |
| CMP011 | Separator | Básico |
| CMP012 | Dialog | Interação/feedback |
| CMP013 | AlertDialog | Interação/feedback |
| CMP014 | Drawer | Interação/feedback |
| CMP015 | Accordion | Interação/feedback |
| CMP016 | Tabs | Interação/feedback |
| CMP017 | Tooltip | Interação/feedback |
| CMP018 | Alert | Interação/feedback |
| CMP019 | Toast | Interação/feedback |
| CMP020 | Skeleton | Interação/feedback |
| CMP021 | Spinner | Interação/feedback |
| CMP022 | EmptyState | Interação/feedback |
| CMP023 | ErrorState | Interação/feedback |
| CMP024 | Header | Navegação |
| CMP025 | Sidebar | Navegação |
| CMP026 | BottomNavigation | Navegação |
| CMP027 | Breadcrumbs | Navegação |
| CMP028 | ThemeSelector | Navegação |
| CMP029 | CourseOutline | Navegação |
| CMP030 | StudyNavigation | Navegação |
| CMP031 | ContentCard | Educacional |
| CMP032 | CourseCard | Educacional |
| CMP033 | TrailCard | Educacional |
| CMP034 | LessonItem | Educacional |
| CMP035 | MarkdownContent | Educacional |
| CMP036 | VideoPlayer | Educacional |
| CMP037 | QuestionCard | Educacional |
| CMP038 | AnswerOption | Educacional |
| CMP039 | QuestionFeedback | Educacional |
| CMP040 | Flashcard | Educacional |
| CMP041 | ReviewRating | Educacional |
| CMP042 | StatCard | Educacional |
| CMP043 | XPIndicator | Educacional |
| CMP044 | ReviewCounter | Educacional |

Catálogo de responsabilidades, não backlog de criação antecipada. Button: primary/secondary/outline/ghost/destructive/icon; alturas candidatas 32/44/48 px, meta 44x44 nos controles móveis principais; default/hover/focus-visible/active/disabled/loading, rótulo acessível. Não confundir loading ou bloqueio de clique com idempotência. Cartões com título, descrição, metadados, progresso textual e ação quando pertinente, capa opcional. Alternativas com área inteira interativa e semântica RadioGroup, teclado, seleção distinta de confirmação. Flashcard frente sem resposta, revelar explicitamente, verso e ratings Errei/Difícil/Bom/Fácil (vermelho/âmbar/verde/azul complementares), dimensões/destaque equivalentes, sem incentivo visual a avaliação positiva. ProgressBar com proporção/denominador textual e nome acessível, não inventar valores ausentes.

Feedback inline para questão/campo, toast para confirmação breve, alert para avisos importantes, dialog para interação contextual, alertdialog para confirmação destrutiva, errorstate para bloqueio de experiência; mensagens críticas persistentes, sucesso só após commit. Motion fast/normal/slow 100/200/300 ms, funcional, respeitar prefers-reduced-motion; sem flip ou celebração obrigatórios.

### Implementação futura e governança

ADR-0028: CSS Modules, CSS Custom Properties, HTML semântico, Radix seletivo para complexidade justificada; gráficos simples HTML/CSS/SVG inicialmente. Tokens primitivos/semânticos (ex. --color-primary, --space-4, --radius-md), tokens específicos só quando necessário. Temas por data-theme ou equivalente compatível com CSP. Estrutura candidata src/design-system/{tokens,themes,components,patterns}, componentes específicos nos módulos, assets/brand. Sem pacote/repositório independente, sem Storybook inicial. Reutilizar, documentar variantes, testar ambos temas, foco, teclado, nomes/estados acessíveis, leitores de tela, contraste, responsividade e movimento; dependências justificadas. Nenhum código, logotipo final ou protótipo renderizado executado.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX030 | Alternar temas — legibilidade |
| TUX031 | Mudar tema do sistema — acompanhar quando aplicável |
| TUX032 | Teclado — foco visível |
| TUX033 | Ampliar texto — acesso preservado |
| TUX034 | 360 px — fluxos essenciais |
| TUX035 | Refluxo 320 px equivalentes — critérios aplicáveis |
| TUX036 | Feedback sem cor — compreensão |
| TUX037 | Área completa de alternativa — interação confortável |
| TUX038 | Movimento reduzido — reduzir animações |
| TUX039 | Conteúdo sem capa — organização |
| TUX040 | Quatro avaliações FSRS — compreensão |
| TUX041 | Tabela/código extenso — navegação |
| TUX042 | Diálogo por teclado — foco correto |
| TUX043 | Falha de persistência — sem sucesso falso |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX055 | Direção Modern Technical Learning |
| DUX056 | Identidade minimalista, tecnológica e educacional |
| DUX057 | Logotipo livro e nós conectados |
| DUX058 | Preservar slogan institucional |
| DUX059 | Azul primário |
| DUX060 | Violeta para XP |
| DUX061 | Paleta clara candidata |
| DUX062 | Paleta escura candidata |
| DUX063 | Cores semânticas de feedback |
| DUX064 | Validar contraste de estados relevantes |
| DUX065 | Tema do sistema padrão |
| DUX066 | Fontes nativas inicialmente |
| DUX067 | Escala tipográfica proposta |
| DUX068 | Largura de leitura limitada |
| DUX069 | Unidades relativas na tipografia |
| DUX070 | Espaçamento baseado em quatro |
| DUX071 | Arredondamentos e elevação |
| DUX072 | Breakpoints candidatos |
| DUX073 | Refluxo WCAG 2.2 |
| DUX074 | Iconografia linear |
| DUX075 | Avaliar biblioteca de ícones sem adoção automática |
| DUX076 | Catálogo de 44 componentes candidatos |
| DUX077 | Componentes incrementalmente |
| DUX078 | Variantes e estados de botões |
| DUX079 | Área inteira da alternativa interativa |
| DUX080 | Avaliações FSRS com destaque equivalente |
| DUX081 | Indicadores de progresso padronizados |
| DUX082 | Feedback por contexto/severidade |
| DUX083 | Animações curtas funcionais |
| DUX084 | Respeitar movimento reduzido |
| DUX085 | Design tokens semânticos |
| DUX086 | CSS Modules e CSS Custom Properties |
| DUX087 | Radix UI seletivamente |
| DUX088 | Separar genéricos de domínio |
| DUX089 | Design System no repositório principal |
| DUX090 | 14 cenários adicionais de avaliação |

Rastreabilidade: RNF010–021/039, RF072–074, ADR-0028/0040, DDM210–212, PUX001–016. Valores candidatos sujeitos à validação prática; contraste matemático não substitui testes.

## 2.10. M0.9.4 — Dashboard, catálogo e biblioteca (aprovado em 06/12/2026)

### Interfaces e rastreabilidade

| ID | Interface | Rota | UC/RF |
|---|---|---|---|
| UI001 | Home | RUX001 | UC001; RF001/076 |
| UI002 | Dashboard | RUX002 | UC010; RF020/046/048–052/064 |
| UI003 | Catálogo | RUX003 | UC002; RF002/004/015 |
| UI004 | Detalhes oficiais | RUX004 | UC002–003; RF004–005 |
| UI005 | Importação independente | RUX005 | UC003; RF005–012/015 |
| UI006 | Biblioteca | RUX006 | UC004; RF006–007/050 |
| UI007 | Visão geral do conteúdo | RUX014 | UC004–005; RF016–018/049 |
| UI008 | Detalhes da trilha | RUX015 | UC005; RF017/022/049 |
| UI009 | Estrutura do curso | RUX016 | UC005–006; RF016–020/022/048–049 |

Composição de baixa fidelidade, aplicar Design System e layouts aprovados; sem protótipo renderizado.

### UI001 — Home

Cabeçalho com marca, explorar, documentação, tema; hero com proposta de valor (conhecimento aberto, aprendizagem estruturada), ação principal começar a estudar (dashboard), secundária explorar. Explicar ciclo de aprendizagem, recursos, ecossistema aberto, privacidade e dados locais, chamada final, rodapé com GitHub/documentação/licença. Autoria e contribuição por documentação/repositórios oficiais. Identificar beta quando efetivamente publicado; sem métricas, avaliações ou depoimentos fictícios. Sem cadastro/onboarding obrigatório.

### UI002 — Dashboard

Ordem: continuidade, revisões pendentes, questionários em andamento, meus conteúdos, progresso/desempenho, XP. Desktop sidebar com cartões de continuidade/revisões lado a lado conforme espaço; mobile coluna e barra inferior, sem carrossel automático para itens essenciais. Primeiro acesso sem dados: orientar explorar/importar, explicar armazenamento no navegador; derivar estado dos registros, sem isFirstAccess persistido. Biblioteca sem ativos mas com histórico não equivale a ausência de histórico.

Continuar = posição válida mais recente de curso/snapshot ativo; não substituir silenciosamente posição indisponível, oferecer alternativa. Última aula concluída permite consultar ou escolher próxima recomendada; curso não iniciado oferece iniciar; retomar questionário abre sessão persistida, não outra; mostrar confirmadas/total. Revisões recalculadas com relógio, separar disponíveis de vencidas indisponíveis, não confundir quantidade com XP nem declarar em dia quando leitura incompleta.

Indicadores derivados: ativos, aulas concluídas, progresso de curso/snapshot, taxa de acertos geral de tentativas confirmadas de ativos, revisões pendentes/futuras de ativos, sessões em andamento e XP de todos os eventos preservados inclusive removidos. Explicitar escopos, não confundir dimensões. Sem tentativas = desempenho não disponível; sem obrigatórias = progresso não aplicável; denominador desconhecido = não disponível; falha de leitura não vira zero. Evolução simples do XP por eventos, gráfico HTML/CSS/SVG acompanhado de alternativa textual/tabular conforme ADR-0028, sem biblioteca adicional, tempo de estudo, estimativa de domínio, ranking ou streaks.

### UI003/004 — Catálogo e detalhes

Catálogo oficial distinto da biblioteca. Cartões com título, resumo, autoria, idioma, dificuldade quando declarada, versão recomendada, capa opcional validada, estado de inclusão. Sem imagens externas arbitrárias. Ordenação determinística por título e identidade lógica para desempate. RF003 (busca/filtros de metadados) e RF014 (atualização de conteúdos) postergados; sem pesquisa GitHub/recomendações personalizadas. Importação independente visível. Reconsulta acionada pelo uso após 24 h e atualização manual (DDM078–080); loading inicial, manter cache válido durante atualização, vazio legítimo orienta importar, falha com cache informa desatualização e última atualização válida distinta de última tentativa, falha sem cache informa indisponibilidade, revisão inválida não substitui válida.

Detalhes: título, descrição, objetivos, pré-requisitos, autoria, idioma, dificuldade, licença, origem e versão educacional; campos opcionais ausentes não inventados. Schema, SHA e revisão editorial em detalhes técnicos; não inferir estrutura de cursos por metadados, validar recursos quando necessários. Não confundir curadoria com certificação. Ação conforme snapshot: adicionar, abrir ativo, readicionar removido, adicionar outra versão com diferença explícita, informar conflito de mesma versão/SHA distinto ou incompatibilidade. Fixar SHA na preparação; não substituir versão silenciosamente.

### UI005 — Importação independente

Endereço GitHub público, explicação RACS e link de autoria. Sem ZIP, repositório privado, tokens/credenciais ou URLs arbitrárias. Etapas: identificar origem/SHA, manifesto/schema, estrutura/recursos obrigatórios, prévia de metadados e identidade, confirmação, persistência atômica, resultado após commit. Reutilizar cache válido, abrir existente sem duplicação, readicionar compatível, informar coexistência ou conflito. Progresso por etapas; percentual somente com denominador real conhecido, sem estimativas fictícias. Cancelar preparação sem ativar inclusão parcial; não declarar cancelamento após commit. Diagnósticos com resumo compreensível, ação possível e detalhes RACS expansíveis (origem inacessível, manifesto, versão, estrutura, recursos, limites, rede/rate limit, armazenamento, conflito). Dados externos não confiáveis, sem HTML arbitrário. Preservar dados anteriores em falha.

### UI006 — Biblioteca

Lista/grade de ativos, adicionar por explorar/importar. Filtros simples de aprendizagem (todos, não iniciados, em andamento, concluídos; preservar acesso a estados não aplicável/indeterminado), distintos de busca por metadados do catálogo. Ordenação acesso recente (padrão, inclusão como fallback), inclusão recente ou nome, desempates determinísticos. Cada snapshot cartão independente com versão e contexto da origem, título, progresso textual, ação continuar/iniciar/consultar; sem misturar FSRS ou progresso. Concluído somente denominador obrigatório conhecido positivo e integralmente concluído; sem obrigatórias não aplicável; estrutura desconhecida indeterminado; disponibilidade independente do estado de aprendizagem. Remoção secundária com confirmação, preserva histórico/XP, suspende filas; seção removidos recolhida inicialmente, consultar histórico disponível e readicionar via UC003 sem garantia de origem recuperável. Não excluir dados, não migrar progresso entre snapshots.

### UI007–009 — Estrutura educacional

Visão geral de conteúdo: identificação/versionamento, descrição, progresso proporcional, posição válida, trilhas declaradas (omitir se ausentes), todos os cursos independentemente de trilha, metadados autoria/licença/origem/objetivos. Trilha: objetivos, progresso pela proporção de aulas obrigatórias únicas dos cursos referenciados, sequência recomendada sem bloqueio, acesso individual aos cursos. Curso: título, progresso com denominador, continuidade, objetivos/pré-requisitos, módulos expansíveis na ordem RACS; expandir inicialmente módulo da posição conhecida, senão primeiro, permitir escolha livre. Aulas em ordem declarada, estados concluída/em andamento/não iniciada, opcional e indisponibilidade independentes; identificar teoria/vídeos/exercícios/cartões quando presentes. Sem páginas próprias de módulos. Acesso ao ambiente de concentração por aula contextualizada.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX044 | Home inicial — compreender proposta |
| TUX045 | Dashboard vazio — identificar início |
| TUX046 | Dashboard com histórico — localizar continuidade |
| TUX047 | Revisões — interpretar quantidade e disponibilidade |
| TUX048 | Retomar questionário — recuperar sessão |
| TUX049 | Indicadores — distinguir progresso/desempenho/XP |
| TUX050 | Catálogo indisponível com cache — compreender aviso |
| TUX051 | Detalhes — identificar objetivos/autoria/licença |
| TUX052 | Importar válido — compreender etapas e confirmar |
| TUX053 | Importar inválido — compreender problema |
| TUX054 | Cancelar importação — sem inclusão parcial |
| TUX055 | Versões — identificar snapshot |
| TUX056 | Remover — compreender preservação do histórico |
| TUX057 | Readicionar — recuperar continuidade |
| TUX058 | Curso sem trilha — encontrar estrutura |
| TUX059 | Módulos — encontrar aula |
| TUX060 | Aula opcional — distinguir da obrigatória |
| TUX061 | Indicadores indisponíveis — não interpretar ausência como zero |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX091 | Nove interfaces UI001–UI009 |
| DUX092 | Estrutura institucional da Home |
| DUX093 | Destacar início e exploração |
| DUX094 | Identificar beta sem métricas fictícias |
| DUX095 | Dashboard orientado à ação |
| DUX096 | Dashboard adaptado ao primeiro acesso |
| DUX097 | Posição válida mais recente |
| DUX098 | Destacar questionários interrompidos |
| DUX099 | Distinguir revisões disponíveis e indisponíveis |
| DUX100 | Comunicar escopo dos indicadores |
| DUX101 | Evolução simples do XP |
| DUX102 | Cartões de catálogo com capa opcional |
| DUX103 | Pesquisa avançada fora do MVP |
| DUX104 | Ordenação determinística do catálogo |
| DUX105 | Último catálogo válido com aviso |
| DUX106 | Separar informações educacionais e técnicas |
| DUX107 | Ações de inclusão conforme identidade e versão |
| DUX108 | Importação em etapas |
| DUX109 | Sem percentuais fictícios de importação |
| DUX110 | Diagnósticos por divulgação progressiva |
| DUX111 | Filtros simples por estado na biblioteca |
| DUX112 | Ordenação por acesso, inclusão ou nome |
| DUX113 | Apresentar snapshots separadamente |
| DUX114 | Distinguir remoção e exclusão de histórico |
| DUX115 | Seção de conteúdos removidos |
| DUX116 | Visão geral com trilhas e cursos independentes |
| DUX117 | Trilha sem bloqueio de sequência |
| DUX118 | Curso com módulos expansíveis |
| DUX119 | Identificar aulas opcionais e recursos disponíveis |
| DUX120 | 18 cenários adicionais de avaliação |

Rastreabilidade adicional: RN001–016/045, RNF010–034 conforme aplicabilidade, MVP01–05/09–11, AMVP001–005/010–013/017, DES136–149, DDM036/040/063–098/103–106/123–128, ADR-0010/0024/0028/0040. Nenhuma implementação, protótipo funcional ou avaliação executada.

## 2.11. M0.9.5 — Ambiente de aprendizagem e videoaulas (aprovado em 06/12/2026)

### Interface

| ID | Interface | Rota | UC/RF |
|---|---|---|---|
| UI010 | Ambiente de aprendizagem | RUX017 | UC005–006; RF012–022/048–049/059 |

LearningLayout com LearningHeader (retorno ao curso e contexto), CourseOutline (estrutura), LessonContent (materiais), LearningActivities (exercícios/cartões) e StudyNavigation (anterior/concluir/próxima). Desktop duas colunas, sidebar educacional recolhível, largura candidata 280–320 px, cabeçalho 64 px, margens 24–32 px, texto aproximadamente 70ch; mobile coluna, estrutura em painel expansível, controles inferiores sem encobrir conteúdo ou foco, respeitar áreas seguras e meta de toque 44 px. Valores candidatos, sem wireframe renderizado. CourseOutline reutilizado na estrutura do curso; módulo atual inicialmente expandido, expansão transitória; estados de progresso, aula selecionada, opcionalidade e disponibilidade independentes, informação textual/ícone. Permitir acesso fora da ordem e revisita de concluídas. Anterior/seguinte seguem ordem declarada, recomendação considera progresso, última posição é StudyPosition; não confundir nem substituir silenciosamente.

### Conteúdo e leitura

Página contínua: título, descrição, objetivos/pré-requisitos, teoria, vídeos, exercícios, flashcards e navegação/conclusão; omitir seções não declaradas, respeitar ordem dos arrays. Permitir aula só com um tipo válido de recurso. Índice local simples candidato para aulas longas, gerado pela aplicação, sem ampliar gramática de links RACS. Pré-requisitos orientativos, estimativa de tempo do autor quando declarada, sem medir tempo real. Títulos semânticos adaptados à hierarquia da página.

Markdown conforme DES072–095: CommonMark/GFM selecionado, código somente leitura, imagens autorizadas, tabelas semânticas, links HTTPS externos por ação explícita com proteção, listas de tarefas somente leitura; não permitir HTML/CSS/JS/MDX arbitrários, Mermaid dinâmico ou LaTeX obrigatório. Parser, transformações autorizadas, sanitização e componentes controlados; validar antes de renderizar, conteúdo sempre não confiável. Código monoespaçado, linguagem declarada, rolagem própria; avaliar copiar por ação explícita, falha com seleção manual, realce de sintaxe a avaliar, sem editor/execução. Tabelas preservam relações e cabeçalhos, rolagem própria quando necessária. Imagens PNG/JPEG/WebP autorizadas e validadas, proporção, alt, descrição e atribuição conforme RACS; ampliação acessível de imagem já validada sem buscar origem diferente, retorno de foco, falhas contextuais.

### VideoPlayer

YouTube único provedor inicial; Drive/OneDrive somente experimentos condicionados à aprovação; sem hospedagem própria. Placeholder local com título, descrição/duração declaradas quando existentes, provedor, aviso de conexão externa, ação carregar, link externo seguro sempre acessível e transcrição quando declarada. Nenhum iframe, thumbnail remota, API, prefetch ou contato automático com provedor antes da ação. Adaptador valida URL/ID e constrói player autorizado (youtube-nocookie.com candidato conforme ADR-0041), nunca src arbitrário do autor; sem autoplay, scripts externos na SPA, credenciais, cache/download de vídeo ou envio de dados de aprendizagem. Modo de privacidade aprimorada não garante anonimato nem ausência de publicidade. CSP/referrer/permissões mínimas dependem de POC-VID e RA-DOC-011.

Controles nativos do provedor (reprodução/pausa, volume, legendas, velocidade, tela cheia conforme suporte); aplicação controla carregar/encerrar e alternativas. Um player ativo por aula inicialmente; avisar substituição antes de carregar outro, encerrar anterior, sem próximo vídeo automático; posição de reprodução pode ser perdida, não persistir. Encerrar ao sair da aula. Transcrição Markdown validada independente do player, acessível sem conexão ao provedor; omitir se não declarada, erro específico se indisponível, sem geração automática. Estados placeholder/carregando/incorporado/falha detectável/encerrado; não prometer detectar todos os erros cross-origin ou que iframe carregado implica vídeo reproduzível. Link externo e transcrição permanecem alternativas; preservar demais recursos. SHA fixa referência, não bytes de vídeo.

### Prática, conclusão e retomada

Atividades no contexto da aula: iniciar, retomar sessão existente com confirmadas/total, consultar resultado/repetir, nova resolução após abandono, erro se inválida. Voltar à aula após saída, sem conclusão automática. Cartões: total e novos/vencidos disponíveis derivados da definição/estado/relógio, distinguir indisponíveis e próximos vencimentos; RUX019 para novos, RUX022 com escopo contextual quando disponível, sem duplicação de estados. Fluxos detalhados em M0.9.6/7.

Concluir aula explicitamente, verificar identidade, revisão, inclusão ativa, validade/disponibilidade e concorrência; persistir conclusão e XP elegível atomicamente, só comunicar sucesso após commit, exibir XP somente concedido. Não exigir leitura completa, vídeo assistido, exercícios/acertos/cartões; sem avanço automático, permitir continuar consultando. Aula já concluída mantém estado, sem nova recompensa equivalente. Final da sequência não implica conclusão agregada: obrigatórias concluídas/total conhecido positivo, indicar pendências anteriores, opcionais não bloqueiam; sem obrigatórias não aplicável, denominador desconhecido não declarar conclusão.

Abertura válida atualiza progresso/posição conforme RA-DOC-008; falha de gravação permite consulta válida com aviso de posição não salva. Sem persistir rolagem, tempo, instante do vídeo ou expansão do painel. Retornar à aula sem carregar player automaticamente. Cache-first por snapshot, revalidar quando exigido, obter seletivamente, sem requisições redundantes; imagem/vídeo/atividade indisponível recebe aviso específico, preservar outros materiais válidos e histórico, não renderizar Markdown inseguro nem iniciar atividade inválida. Disponibilidade parcial não dispensa validação obrigatória nem permite conclusão sem precondições. Acessibilidade: título principal, skip link, estrutura por teclado, aula atual e progresso identificáveis, alt, player com título, tabelas semânticas, foco em diálogos, barras fixas, zoom/refluxo e movimento reduzido.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX062 | Aula desktop — identificar conteúdo e estrutura |
| TUX063 | Aula mobile — leitura e navegação |
| TUX064 | Expandir módulos — localizar aulas |
| TUX065 | Aula fora de sequência — permitir |
| TUX066 | Aula textual — apresentar materiais |
| TUX067 | Aula apenas vídeo — apresentar recurso válido |
| TUX068 | Abrir sem interagir com vídeo — sem conexão ao provedor |
| TUX069 | Carregar explicitamente — player controlado |
| TUX070 | Selecionar outro vídeo — encerrar anterior |
| TUX071 | Consultar transcrição sem player — permitir |
| TUX072 | Vídeo indisponível — alternativas |
| TUX073 | Ampliar diagrama — legibilidade e foco |
| TUX074 | Código extenso — leitura/navegação |
| TUX075 | Retornar de questionário — contexto da aula |
| TUX076 | Concluir sem exercícios — permitir se válida |
| TUX077 | Concluir aula já recompensada — sem XP duplicado |
| TUX078 | Última aula com pendências — não declarar conclusão agregada |
| TUX079 | Falha de persistência — sem sucesso falso |
| TUX080 | Disponibilidade parcial — preservar recursos válidos |
| TUX081 | Teclado — acesso e foco |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX121 | UI010 ambiente central de aprendizagem |
| DUX122 | Cinco regiões LearningLayout |
| DUX123 | Estrutura lateral recolhível desktop |
| DUX124 | Painel expansível mobile |
| DUX125 | Módulo atual inicialmente expandido |
| DUX126 | Independência seleção/progresso/disponibilidade |
| DUX127 | Distinguir anterior, seguinte, recomendada e última posição |
| DUX128 | Página contínua com seções |
| DUX129 | Omitir recursos não declarados |
| DUX130 | Objetivos e pré-requisitos sem bloqueio |
| DUX131 | Renderização Markdown conforme RACS |
| DUX132 | Avaliar cópia de código |
| DUX133 | Preservar semântica de tabelas |
| DUX134 | Ampliação acessível de imagens validadas |
| DUX135 | Metadados locais antes do vídeo |
| DUX136 | Placeholder próprio sem thumbnail remota |
| DUX137 | Ação explícita e aviso antes do player |
| DUX138 | Controles nativos do provedor |
| DUX139 | Somente um player ativo por aula inicialmente |
| DUX140 | Sem reprodução automática do próximo vídeo |
| DUX141 | Transcrição independente do player |
| DUX142 | Link externo e indisponibilidade |
| DUX143 | Exercícios no contexto da aula |
| DUX144 | Separar novos cartões e revisões |
| DUX145 | Conclusão confirmada após persistência |
| DUX146 | XP somente efetivamente concedido |
| DUX147 | Sem avanço automático após conclusão |
| DUX148 | Distinguir final da sequência de conclusão |
| DUX149 | Retomar sem persistir rolagem/reprodução |
| DUX150 | Preservar recursos válidos diante de falhas parciais |
| DUX151 | 20 cenários adicionais de avaliação |

Rastreabilidade: UC005–006, MVP04–05/09–11, RF012–022/048–049/059, RN010–016, RNF010–034 conforme aplicabilidade, DES034–052/072–109, DDM101–106/123–128, ADR-0010/0011/0024/0025/0034/0035/0040/0041. Nenhuma interface, player, protótipo funcional ou teste executado.

## 2.12. M0.9.6 — Experiência de resolução de exercícios (aprovado em 06/12/2026)

### Interfaces

| ID | Interface | Rota | UC/RF |
|---|---|---|---|
| UI011 | Apresentação e início da atividade | RUX018 | UC007; RF023–031 |
| UI012 | Resolução do questionário | RUX020 | UC007; RF023–029 |
| UI013 | Resultado e consulta das tentativas | RUX021 | UC007; RF029–031/052 |

MVP: múltipla escolha de resposta única e verdadeiro/falso, correção imediata, dicas/explicações do autor, rascunhos, retomada, resultados e repetição. Sem simulados personalizados, prática direcionada por estatísticas, discursivas, IA, cronômetro ou correção somente ao final. Não ampliar escopo.

### Apresentação, retomada e layout

UI011: retorno à aula, título/descrição/objetivos, quantidade e tipos de questões, dificuldade e estimativa do autor quando declaradas; informar correção após confirmar, interrupção permitida e imutabilidade da resposta confirmada. Sem inventar metadados. Histórico na própria atividade, sessão em andamento destacada; retomar existente, consultar histórico, abandonar explicitamente para começar nova, ou voltar sem encerrar. Uma sessão aberta por atividade/snapshot.

UI012: FocusLayout, uma questão por vez, cabeçalho com saída e contexto, barra de confirmadas/total, QuestionCard central, mapa lateral desktop/painel expansível mobile, navegação anterior/próxima e confirmação destacada. Controles fixos não encobrem conteúdo/foco; rolagem própria do mapa quando necessário (limite RACS). QuestionCard usa enunciado, opções, dica e explicação conforme perfil Markdown seguro, imagens autorizadas, código somente leitura, posição na lista fixa, dificuldade editorial opcional. Sem conteúdo executável. Toda área de alternativa interativa com semântica RadioGroup e teclado; letras visuais pela posição, correção por optionId; verdadeiro/falso por booleano. Seleção exclusiva, alterável antes de confirmar, não corrigir ao selecionar.

### Rascunhos, dicas e correção

Persistir rascunhos automaticamente na QuizSession; indicar salvamento quando necessário, falha explícita e possibilidade de tentar novamente. Recuperar somente o efetivamente persistido; não duplicar em LocalStorage. Durante confirmação impedir interação conflitante, sem confiar no bloqueio visual como garantia. Dicas opcionais sob ação explícita, revelar sem penalidade; controle revealedHintQuestionIds antes da confirmação, hintUsed no registro confirmado. Sem dicas geradas por IA ou pontuação diferenciada.

Confirmar resposta válida conforme definição/revisão fixada, atualizar sessão/remover rascunho e persistir tentativa atomicamente; feedback apenas após commit. Resposta correta/incorreta, identificação de seleção e gabarito, explicação quando fornecida; sem modal obrigatório ou justificativa inventada. Linguagem objetiva e formativa, sem declarar domínio. Não revelar gabarito de pendentes antes da confirmação. Após falha, manter seleção quando possível, informar não salva, permitir recuperação segura.

### Navegação, progresso e encerramento

Ordem declarada fixada na criação, sem embaralhamento inicial. Anterior/próxima e mapa permitem navegar/pular, recuperar rascunho e consultar confirmadas somente leitura. Estado atual independente de pendente, rascunho, correto ou incorreto; texto/ícone além da cor, nomes acessíveis. Progresso = confirmadas/total; desempenho = corretas/confirmadas, não confundir. Pular não é errar. Na última questão com pendências, listar números e orientar revisão; finalizar explicitamente apenas todas confirmadas. Sessão 100% confirmada sem finalizar continua retomável.

Sair/fechar preserva sessão e rascunhos persistidos, sem confirmação destrutiva normal; avisar se seleção ainda não salva puder ser perdida. Abandonar explicitamente com confirmação: descartar rascunhos, preservar tentativas, encerrar sem retomada; permitir nova sessão. Finalizar preserva tentativas e leva ao resultado. Nenhuma conclusão automática de aula ou XP por exercícios.

### Resultado e histórico

UI013: estado, título, total fixado, confirmadas/corretas/incorretas/não confirmadas e taxa de acertos derivada, lista de questões, consultar e repetir/voltar à aula. Abandonada claramente identificada como parcial, não confirmadas não são erros, sem confirmadas = desempenho não disponível. Consulta individual das confirmadas em painel expansível ou diálogo acessível, somente leitura, enunciado/opções/explicação se recursos originais válidos disponíveis, seleção e gabarito históricos. Não revelar automaticamente gabarito de questões não confirmadas abandonadas.

Histórico na UI011 por atividade/snapshot, mais recentes primeiro, data/estado/confirmadas/total/desempenho, sessão aberta separada, sem exclusão individual inicial; repetir cria UUID e tentativas independentes, não sobrescreve resultados. Se origem indisponível, preservar e apresentar IDs, respostas/gabarito registrados, resultado e contagens; explicar que textos, imagens e explicações originais podem faltar; nunca substituir pelo conteúdo de outro snapshot. Client-side não garante sigilo absoluto contra inspeção técnica.

### Concorrência, falhas e acessibilidade

Verificar geração, inclusão ativa e versão, sessão/recordVersion, identidade/revisão/gabarito e unicidade dentro da transação. Reenvio equivalente recupera resultado sem duplicação, conflito obsoleto rejeitado, atualizar UI e avisar mudança em outra aba. Questão/gabarito inválido, recurso indispensável indisponível, remoção durante resolução, mudança de geração/restauração, sessão ausente e falha de persistência recebem estado/ação contextual; não apagar tentativas anteriores nem confirmar indevidamente. Consultas reativas auxiliam, não substituem transação. Teclado, semântica RadioGroup, área de toque, foco visível/retorno em diálogos, feedback anunciado, enunciado semântico, alt, mapa acessível, ampliação/refluxo e controles não obstrutivos. Sem atalhos globais de tecla única inicialmente.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX082 | Apresentação — compreender regras |
| TUX083 | Múltipla escolha — selecionar uma alternativa |
| TUX084 | Verdadeiro/falso — resposta válida |
| TUX085 | Área inteira da alternativa — selecionar |
| TUX086 | Alterar antes de confirmar — permitir |
| TUX087 | Dica — revelar sem penalizar |
| TUX088 | Correta — feedback após persistência |
| TUX089 | Incorreta — gabarito e explicação disponível |
| TUX090 | Revisitar confirmada — somente consulta |
| TUX091 | Pular — preservar pendência |
| TUX092 | Reabrir — recuperar sessão e rascunho persistido |
| TUX093 | Mapa — identificar estados |
| TUX094 | Finalizar incompleta — orientar pendências |
| TUX095 | Finalizar completa — resultado |
| TUX096 | Sair — preservar sessão |
| TUX097 | Abandonar — preservar confirmadas e descartar rascunhos |
| TUX098 | Abandonada — interpretar resultado parcial |
| TUX099 | Repetir — sessão independente |
| TUX100 | Histórico sem origem — preservar resultados |
| TUX101 | Duas abas — sem sobrescrita ou duplicação |
| TUX102 | Falha de persistência — sem confirmação indevida |
| TUX103 | Smartphone — conforto e legibilidade |
| TUX104 | Teclado — acesso integral |
| TUX105 | Sem tentativas — desempenho não disponível |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX152 | Interfaces UI011–UI013 |
| DUX153 | Informações e regras antes do início |
| DUX154 | Priorizar retomada de sessão existente |
| DUX155 | FocusLayout para questionários |
| DUX156 | Uma questão por vez |
| DUX157 | Mapa lateral desktop/painel expansível mobile |
| DUX158 | Markdown seguro |
| DUX159 | Área inteira da alternativa interativa |
| DUX160 | Letras visuais independentes dos IDs |
| DUX161 | Apresentação verdadeiro/falso |
| DUX162 | Distinguir seleção e confirmação |
| DUX163 | Preservar rascunhos automaticamente |
| DUX164 | Comunicar falhas de persistência da seleção |
| DUX165 | Dicas por ação explícita |
| DUX166 | Sem penalização por dicas |
| DUX167 | Correção imediata após persistência |
| DUX168 | Feedback diretamente na questão |
| DUX169 | Linguagem objetiva e formativa |
| DUX170 | Navegação livre entre questões |
| DUX171 | Ordem fixada das questões |
| DUX172 | Consulta somente leitura das confirmadas |
| DUX173 | Distinguir estados no mapa |
| DUX174 | Progresso por confirmadas |
| DUX175 | Orientar revisão de pendências |
| DUX176 | Finalização explícita |
| DUX177 | Distinguir saída e abandono |
| DUX178 | Confirmação de abandono |
| DUX179 | Resultado consolidado |
| DUX180 | Resultados parciais de abandonadas |
| DUX181 | Consulta individual de respostas históricas |
| DUX182 | Histórico de resoluções na atividade |
| DUX183 | Novas resoluções independentes |
| DUX184 | Sem XP por exercícios |
| DUX185 | Preservar resultados sem conteúdo original |
| DUX186 | Comunicar alterações concorrentes |
| DUX187 | Estados específicos de erro |
| DUX188 | Acessibilidade sem atalhos globais desnecessários |
| DUX189 | 24 cenários adicionais de avaliação |

Rastreabilidade: UC007, MVP06/09/11, RF021/023–031/052/065–066/070, RN017–021/023, RNF010–016/034, DES053–062/067–070, DDM107–122/129–131/271, ADR-0014/0019/0023/0024/0040. Nenhum componente, protótipo funcional ou teste executado.

## 2.13. M0.9.7 — Flashcards e repetição espaçada (aprovado em 06/12/2026)

### Interfaces

| ID | Interface | Rota | UC/RF |
|---|---|---|---|
| UI014 | Estudo de novos flashcards | RUX019 | UC008; RF034–039 |
| UI015 | Central de revisões | RUX007 | UC009; RF042–046 |
| UI016 | Sessão de revisão programada | RUX022 | UC009; RF034–038/041–046/059 |

Compartilhar Flashcard e ReviewRating, sem duplicar agendador. FSRS via adapter aprovado, versão exata e parâmetros efetivos sujeitos a PoC. Sem editor, configuração avançada, otimização individual, histórico detalhado de revisão na interface (RF047 postergado), metas, streaks ou push. Histórico persistido desde MVP. Novos = sem avaliação confirmada; pendentes = dueAt <= agora (incluindo etapas curtas); futuros = dueAt > agora. Estados internos learning/review/relearning não precisam dominar a interface.

### Novos cartões e experiência de concentração

UI014 apresenta contexto da aula, contagens derivadas de novos, vencidos, futuros e indisponíveis conforme definições e estados disponíveis; orientar tentativa de recordar antes de revelar e priorizar pendentes sem bloquear novos. Sem limite diário obrigatório. UI014/UI016 usam FocusLayout, um cartão por vez, saída acessível, contexto de origem/snapshot, contadores e ação revelar. Frente inicialmente sem verso (inclusive árvore de acessibilidade); após ação explícita, manter frente e resposta visíveis, Markdown seguro, sem rotação obrigatória. Abrir, revelar, encerrar ou prévia não alteram agenda. Client-side não garante sigilo técnico absoluto.

ReviewRating: Errei/Again = não recordou corretamente; Difícil/Hard = recordou corretamente com dificuldade; Bom/Good = esforço razoável; Fácil/Easy = facilidade. Quatro opções com dimensões/destaque equivalentes, sem avaliação padrão, cor complementar, descrições textuais, desktop lado a lado quando couber/mobile 2 colunas, meta de toque 44px. Clique na classificação confirma diretamente; comunicar esse efeito. Desabilitar durante processamento, não substituir garantias transacionais. Sem desfazer no MVP. Mostrar próximo dueAt efetivamente persistido após commit, formatação local relativa/absoluta conforme contexto; não inventar intervalos. Prévia antes da avaliação somente se PoC validar cálculo real não mutante e invalidação por mudança de estado. Sem prometer retenção real de 90%.

### Central e filas

UI015 orientada à ação: disponíveis agora, iniciar, pendências indisponíveis, distribuição por conteúdo, próximos vencimentos e explicação breve. Estados distintos sem cartões estudados, sem vencidos, pendências indisponíveis e falha de leitura; declarar em dia somente se dados suficientes e nenhuma pendência efetiva. Contagens separadas para disponíveis, indisponíveis, incompatíveis e suspensos, sem zeros artificiais. Novos em ordem educacional; pendentes do vencimento mais antigo; futuros do mais próximo; desempate por identidade estável. Atualizar filas com relógio/avaliação/alterações de inclusão; não ordenar por XP nem antecipar cartões futuros. Etapas curtas reaparecem apenas quando vencidas.

DUX209 delimita DUX046/144: novos por aula; revisões globais ou restritas ao contexto de conteúdo/curso/aula como subconjunto da fila já vencida e elegível, sem criar seleção arbitrária de cartões, filtros avançados por módulo, baralhos/sessões personalizadas ou prática antecipada. RF040 permanece postergado; não reivindicar sua implementação integral. Revisão contextual não altera estado, agendamento ou identidade. Próximos vencimentos: agrupamentos mutuamente exclusivos (restante de hoje, amanhã, demais dias no horizonte dos próximos 7 dias, depois), pelo calendário local e apenas futuros, sem misturar vencidos. Mostrar como agenda atual sujeita a novas avaliações, não previsão de carga garantida; sem calendário avançado/simulação.

### Sessão, XP e continuidade

UI016 apresenta origem e versão para distinguir snapshots. Fila dinâmica, não percentual rígido; contadores de avaliações confirmadas nesta sessão, cartões distintos, pendentes disponíveis e indisponíveis, XP concedido. Novos podem usar contagem de conjunto inicial explicitamente identificado. Não confundir distribuição de ratings com acerto/domínio. Encerrar livremente, preservar confirmadas, não alterar cartão não avaliado; sem ReviewSession persistida, ao retornar reconstruir fila, sem promessa de mesmo cartão. Resumo temporário de avaliações confirmadas, cartões distintos, distribuição por rating, XP efetivo, pendências atuais; continuar ou voltar, sem nova entidade ou histórico de sessão. Se encerramento durante gravação, comunicar resultado efetivo antes de declarar sessão encerrada.

XP conforme DDM162–189: +5 somente revisão regular anterior vencida elegível, inclusive Errei, ciclo único e fluxo recompensável único por cartão lógico fixado na primeira recompensa, sem transferência automática entre snapshots. Novo, revelação, aprendizagem/reaprendizagem curta, duplicação e fluxo não recompensável não geram XP adicional; ausência legítima não invalida revisão. Feedback discreto após commit, não antecipar recompensa por cartão nem incentivar rating positivo. Curso concluído continua na fila; removido suspende participação preservando estado, readição compatível recupera agenda. 

### Falhas e acessibilidade

Validar definição, frente/verso e recursos indispensáveis, estado/revisão/configuração, inclusão, geração, recordVersion, ciclo e relógio. Reenvio equivalente recupera resultado, conflito não reaplica rating a estado diferente; avisar alteração concorrente e reconstruir fila. Falha de cálculo/escrita preserva último estado confirmado, não avançar falsamente; tentar novamente só com precondições válidas. Incompatibilidade FSRS, origem indisponível, remoção, relógio anterior à avaliação ou restauração recebem orientação contextual. Teclado, frente sem resposta acessível antes de revelar, anúncio/foco apropriado após revelação e avaliação, alt, rótulos, toque, zoom/refluxo e movimento reduzido; sem atalhos globais de tecla única inicialmente.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX106 | Novos pela aula — identificar modalidade |
| TUX107 | Frente — não revelar resposta |
| TUX108 | Revelar — verso acessível |
| TUX109 | Encerrar após revelar — sem alterar agenda |
| TUX110 | Errei/Difícil — distinguir |
| TUX111 | Bom/Fácil — compreender |
| TUX112 | Avaliar novo — agendamento sem XP |
| TUX113 | Próximo vencimento — interpretar data registrada |
| TUX114 | Central sem estudados — orientação |
| TUX115 | Sem vencidos — próximas revisões |
| TUX116 | Indisponíveis — distinguir de disponíveis |
| TUX117 | Revisão global — ordenação aprovada |
| TUX118 | Escopo contextual — somente elegíveis |
| TUX119 | Etapa curta vence — atualizar fila |
| TUX120 | Regular elegível — XP após commit |
| TUX121 | Errei elegível — sem penalizar recompensa |
| TUX122 | Reaprendizagem — sem XP |
| TUX123 | Encerrar parcialmente — preservar confirmadas |
| TUX124 | Resumo — distinguir avaliações e cartões únicos |
| TUX125 | Retornar — reconstruir fila atual |
| TUX126 | Curso concluído — preservar agenda |
| TUX127 | Remover/readicionar — recuperar agenda |
| TUX128 | Duas abas — impedir operação obsoleta |
| TUX129 | Falha de persistência — sem confirmação |
| TUX130 | Relógio inconsistente — preservar estado |
| TUX131 | Smartphone — conforto |
| TUX132 | Teclado — acessibilidade |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX190 | Interfaces UI014–UI016 |
| DUX191 | Compartilhar componentes de estudo/revisão |
| DUX192 | Simplificar apresentação dos estados FSRS |
| DUX193 | Separar novos, pendentes e futuros |
| DUX194 | Recomendar pendentes antes de novos sem bloquear |
| DUX195 | FocusLayout nas sessões |
| DUX196 | Um cartão por vez |
| DUX197 | Recuperação ativa antes de revelar |
| DUX198 | Manter frente visível junto ao verso |
| DUX199 | Sem rotação obrigatória |
| DUX200 | Explicar quatro classificações |
| DUX201 | Destaque equivalente nas avaliações |
| DUX202 | Confirmação direta pelo botão de avaliação |
| DUX203 | Sem desfazer avaliações no MVP |
| DUX204 | Comunicar agendamento após confirmação |
| DUX205 | Prévia de intervalos condicionada à PoC |
| DUX206 | Central orientada à ação |
| DUX207 | Distinguir ausência de pendências e indisponibilidade |
| DUX208 | Ordenação determinística |
| DUX209 | Delimitar revisões contextuais sem ampliar RF040 |
| DUX210 | Sem revisão antecipada de futuros |
| DUX211 | Atualizar filas por vencimento/avaliação |
| DUX212 | Sem percentual rígido para filas dinâmicas |
| DUX213 | Distinguir avaliações e cartões únicos |
| DUX214 | Encerramento livre |
| DUX215 | Reconstruir fila sem ReviewSession |
| DUX216 | Resumo temporário |
| DUX217 | XP só após concessão efetiva |
| DUX218 | Não incentivar classificação positiva por recompensa |
| DUX219 | Agrupamento simples de próximos vencimentos |
| DUX220 | Revisões de cursos concluídos preservadas |
| DUX221 | Comunicar suspensão de removidos |
| DUX222 | Tratar concorrência e obsolescência |
| DUX223 | Estados de falha e incompatibilidade |
| DUX224 | Acessibilidade na revelação/avaliação |
| DUX225 | 27 cenários adicionais de avaliação |

Rastreabilidade: UC008–009, MVP07–08/10–11, RF034–039/041–046/059/064, RN024–035/037, RNF010–016/034, DES063–071, DDM132–189, ADR-0019/0020–0022/0025/0040. Nenhum agendador, componente, protótipo funcional ou teste executado.

## 2.14. M0.9.8 — Configurações, backups e estados de exceção (aprovado em 06/12/2026)

| ID | Interface | Rota | UC/RF |
|---|---|---|---|
| UI017 | Configurações gerais e aparência | RUX008 | UC014; RF072–076 |
| UI018 | Gerenciamento do armazenamento | RUX009 | UC014; RF070/075 |
| UI019 | Backup e restauração | RUX010 | UC011–012; RF067–070 |
| UI020 | Gerenciamento dos dados individuais | RUX011 | UC013; RF071 |
| UI021 | Documentação e ajuda | RUX012 | UC001/014–018; RF076 |
| UI022 | Página não encontrada | RUX013 | RNF015 |
| UI023 | Recuperação de falhas críticas | Estado global | RF070; RNF034–036 |

### Configurações e armazenamento (UI017–018)

Categorias aparência, armazenamento, backup/restauração, dados e sobre; desktop navegação secundária quando útil, mobile lista. Tema claro/escuro/sistema aplicado imediatamente, padrão sistema, LocalStorage repoacademy:device-preferences:v1, falha permite uso temporário com aviso, restauração preserva tema. Sem controles fictícios de funcionalidades futuras. Informar dados neste navegador/origem, sem conta ou sincronização, sem telemetria de aprendizagem/publicidade própria, serviços GitHub/Vercel e vídeo explícito podem receber metadados técnicos. Não afirmar anonimato ou ausência absoluta de tráfego externo.

Distinguir uso/quota estimados da origem (quando API disponível), tamanho lógico do cache e representação exportável, tamanho efetivo do arquivo; não somar estimativas como distribuição física exata, não inventar valores. Persistência concedida/não concedida/não suportada/consulta falhou; solicitar quando apropriado, sem garantia contra exclusão pelo usuário ou perda do dispositivo. Limites experimentais: cache 200 MiB, quota estimada 80%, RABF 50 MiB, orientação acima de 70%, aviso acima de 85%, limitação quando arquivo excede teto. Limpar cache não reduz histórico exportável. Limpeza independente e confirmação: materiais poderão precisar de nova obtenção, preservar biblioteca, progresso, tentativas, estados/logs FSRS, XP, tema; proteger recursos em uso, comunicar escopo efetivamente removido e dependência da origem.

### Backup e restauração (UI019)

Destacar exportação e seleção de arquivo. RABF lógico JSON versionado: referências/biblioteca, progresso/posição, sessões/rascunhos/tentativas, estados/configuração/logs FSRS, XP, preferências portáveis quando existirem; excluir cache, vídeo, tema do dispositivo e controles locais. Leitura consistente, serialização e validação do próprio arquivo, inclusive vazio. Informar disponibilização, nome/tamanho e última exportação conhecida, não garantir que download foi salvo; avisar ausência de criptografia própria, guardar com segurança. Avaliar lembrete discreto local quando houver dados e nenhuma exportação conhecida ou mais de 30 dias; frequência e descarte a avaliar, sem push/email/upload/background.

Selecionar arquivo não modifica dados. Validar localmente VBK001–006, sem rede, somente valid prossegue; informar etapas sem percentuais fictícios; cancelar preparação preserva dados. Prévia comparativa por critérios equivalentes: nome, data declarada, versões RABF/aplicação, ativos, aulas concluídas, tentativas, cartões estudados, avaliações e XP; sem certificar autenticidade. Explicitar substituição integral, perda potencial de atividades posteriores e caso de backup vazio; oferecer exportação atual sem obrigar. Sem mesclagem, seletividade ou resolução de conflitos entre dispositivos. Confirmar explicitamente; verificar dataGenerationId/dataRevision, atualizar prévia e reconfirmar se mudaram; transação única conforme RA-DOC-008. Sucesso somente após commit, atualizar indicadores, materiais podem precisar de obtenção; origem indisponível não invalida histórico interno. Falha comunica estado efetivamente conhecido, sem falsa garantia de preservação se indeterminado. Diagnósticos RABF com resumo/ação e detalhes expansíveis sem conteúdo pessoal desnecessário.

### Dados individuais (UI020)

Separar remoção de biblioteca, limpeza de cache, substituição por backup e exclusão integral. Seção destrutiva distinta, listar referências/biblioteca, progresso/posição, sessões/tentativas, estados/configurações/logs FSRS, XP e preferências portáveis removidos; preservar tema, cache em operação separada. Oferecer exportação, explicar recuperação por backup compatível, AlertDialog acessível com foco inicial seguro, confirmação explícita sem frase digitada inicialmente. Prévia protegida por geração/revisão, reconfirmar mudanças, excluir atomicamente, nova geração, atualizar dashboard/biblioteca/filas/XP pelo estado efetivo após commit, invalidar operações antigas. Cancelamento/falha não equivale a sucesso. Sem exclusão seletiva inicial.

### Recuperação, ajuda e estados globais (UI021–023)

Recuperação independente da inicialização normal: banco indisponível, upgrade bloqueado, migração falha, schema incompatível, leitura ou quota. Orientar fechar/atualizar outras abas, tentar novamente quando seguro, detalhes técnicos e guia; exportação emergencial somente se leitura/interpretação possível; sem reset automático, downgrade ou promessa de recuperação. Suspender escritas incompatíveis. Falhas locais não bloqueiam toda a plataforma desnecessariamente. Skeleton/carregando, spinner com texto, vazio legítimo, alert/errorstate contextual, toast/inline para sucesso, AlertDialog para destrutivas, aviso de desatualização/parcial. Cache pode permitir consulta com app aberta, exportação/validação/restauração locais quando armazenamento acessível, sem garantir reabertura offline, sem Service Worker inicial.

Documentação e ajuda: sobre, versão real, guia de estudante/backup, RACS/autoria, GitHub oficial, licenciamento efetivo e reportar problema sem expor dados; política pública de privacidade pendente. Rota inexistente oferece dashboard/explorar/home sem redirecionamento inesperado; não confundir com unidade indisponível. Acessibilidade: tema semântico, seletor de arquivo convencional (não apenas drag/drop), etapas textuais, tabela com cabeçalhos e adaptação mobile, foco/retorno e cancelar em diálogos, contraste, teclado, anúncios, 360 px e refluxo aplicável.

### Cenários planejados

| ID | Cenário/resultado esperado |
|---|---|
| TUX133 | Alterar tema — aplicar/persistir |
| TUX134 | Falha ao salvar tema — avisar |
| TUX135 | Armazenamento — distinguir aprendizagem/cache |
| TUX136 | Quota indisponível — sem valores fictícios |
| TUX137 | Solicitar persistência — resultado real |
| TUX138 | Limpar cache — preservar individuais |
| TUX139 | Cancelar limpeza — preservar |
| TUX140 | Exportar vazio — válido |
| TUX141 | Exportar histórico — disponibilização |
| TUX142 | Falha exportação — sem sucesso |
| TUX143 | Lembrete — compreender |
| TUX144 | Backup compatível — prévia |
| TUX145 | Inválido — rejeitar sem alteração |
| TUX146 | Versão incompatível — explicar |
| TUX147 | Cancelar restauração — preservar |
| TUX148 | Exportar antes — permitir |
| TUX149 | Restaurar válido — atualizar indicadores |
| TUX150 | Mudança após prévia — reconfirmar |
| TUX151 | Falha restauração — sem sucesso parcial |
| TUX152 | Origem indisponível — preservar histórico |
| TUX153 | Excluir — compreender consequências |
| TUX154 | Cancelar exclusão — preservar |
| TUX155 | Excluir integralmente — atualizar |
| TUX156 | Migração bloqueada — orientação |
| TUX157 | Banco indisponível — recuperação |
| TUX158 | Rota inexistente — destinos válidos |
| TUX159 | Restaurar mobile — legibilidade |
| TUX160 | Configurações teclado — acesso/foco |
| TUX161 | Limite backup — compreender risco |
| TUX162 | Restaurar sem rede — validação local quando possível |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DUX226 | Interfaces UI017–UI023 |
| DUX227 | Configurações por categorias |
| DUX228 | Aplicar tema imediatamente |
| DUX229 | Comunicar falha de persistência de preferência |
| DUX230 | Explicar armazenamento local e ausência de sincronização |
| DUX231 | Comunicar implicações de serviços externos |
| DUX232 | Separar dados individuais e cache |
| DUX233 | Estimativas aproximadas |
| DUX234 | Comunicar proteção de armazenamento |
| DUX235 | Distinguir quota e limite de backup |
| DUX236 | Limpeza independente de cache |
| DUX237 | Informar consequências da limpeza |
| DUX238 | Central de backup/restauração |
| DUX239 | Informar dados incluídos/excluídos |
| DUX240 | Confirmar disponibilização sem garantir armazenamento seguro |
| DUX241 | Avisar ausência de criptografia própria |
| DUX242 | Avaliar lembrete local de 30 dias |
| DUX243 | Restauração em etapas |
| DUX244 | Validação sem percentuais fictícios |
| DUX245 | Somente restauração integralmente validada |
| DUX246 | Prévia comparativa |
| DUX247 | Oferecer exportação anterior |
| DUX248 | Comunicar substituição integral |
| DUX249 | Reconfirmar após mudança concorrente |
| DUX250 | Sucesso só após commit |
| DUX251 | Separar restauração e disponibilidade de materiais |
| DUX252 | Diagnósticos por divulgação progressiva |
| DUX253 | Separar destrutivas de rotineiras |
| DUX254 | Informar escopo de exclusão |
| DUX255 | Confirmação destrutiva acessível |
| DUX256 | Atualizar UI pelo estado efetivo após exclusão |
| DUX257 | Interface de recuperação crítica |
| DUX258 | Comunicar bloqueios e falhas de migração |
| DUX259 | Estados globais de carregamento/erro |
| DUX260 | Sem promessa de offline completo |
| DUX261 | Documentação e ajuda oficial |
| DUX262 | Página contextual de rota inexistente |
| DUX263 | Acessibilidade no gerenciamento |
| DUX264 | 30 cenários adicionais |

Rastreabilidade: UC011–014, MVP11–13, RF065–076, RN039–046, RNF010–016/027–036, DDM210–212/223–265/278, ADR-0013/0017–0019/0037/0040. Limites, proteção de armazenamento e recuperação dependem de PoCs. Nenhuma implementação ou teste executado.

## 2.15. M0.9.9 — Refinamento da direção visual (registro histórico da escolha em 06/12/2026)

Após comparar Frost Glass, Aurora Liquid Glass e Orbit, incluindo uma proposta intermediária híbrida, o responsável pelo produto escolheu exclusivamente **Aurora Liquid Glass nos temas claro e escuro**. A opção híbrida Aurora/Orbit fica superada. Este refinamento explícito complementa DUX055–064/085–088 e a seção 2.9: permite gradientes ambientais discretos na aplicação e translucidez controlada, em vez de restringir gradientes ao contexto institucional. Não autoriza glassmorphism excessivo, perda de contraste ou efeitos que disputem atenção com o estudo.

- Um único Design System, dois temas e preferência system existente; mesmas 23 interfaces, rotas, componentes, regras de negócio e hierarquia informacional.
- Vidro em navegação, cabeçalhos e destaques, com contornos, profundidade e gradientes azul/violeta; superfícies de leitura, alternativas, flashcards e diálogos estáveis, preservando legibilidade, foco, semântica e estados. Azul primário e violeta XP preservados; sem grade tecnológica ou geometria própria de Orbit.
- Efeitos de blur, opacidade, raios e sombras são valores candidatos do protótipo, não garantia de conformidade ou desempenho. Prever alternativa opaca quando necessário, inclusive sem suporte ao filtro; respeitar preferências de movimento/transparência quando disponíveis. Validar contraste sobre composição real, teclado, refluxo e desempenho em navegadores suportados.
- Protótipo HTML local atualizado para Aurora em ambos os temas: 138 verificações de renderização (23 interfaces × 3 viewports × 2 temas) no Chromium, sem erros JS ou overflow horizontal do contêiner detectados; troca de tema e navegação verificadas. Dados fictícios e operações simuladas; nenhuma validação da futura aplicação, WCAG formal ou medição de desempenho. Figma não atualizado nesta revisão. Artefatos visuais e aprovação integral do RA-DOC-009 continuam pendentes de consolidação/versionamento final.

A escolha da direção visual é aprovada; DUX265–278 e TUX163–172 permanecem propostas para a aprovação integral, sem alterar os totais de DUX/TUX já aprovados. Nenhuma alteração no escopo, arquitetura, código ou deploy.

## 2.16. M0.9.9 — Consolidação e aprovação integral (06/12/2026)

O responsável pelo produto aprovou o protótipo Aurora Liquid Glass nos temas claro e escuro e autorizou avançar à estratégia de testes. As 23 interfaces e 22 rotas candidatas permanecem conforme os blocos anteriores. A seção 2.15 prevalece sobre restrições visuais anteriores incompatíveis; tokens-base, tipografia, semântica, regras e objetivos de acessibilidade preservados. Raios, blur, opacidades, sombras e gradientes do protótipo são referências candidatas, sujeitas a contraste e desempenho reais. Não adotar Orbit. Marca livro/nós e quatro variações aprovadas como referência de projeto. 

Artefatos em [docs/ui-ux/](ui-ux/README.md): protótipo HTML autossuficiente, guia visual embutido, quatro SVGs, matriz de UI/RUX/CMP e evidências de renderização. Figma [refinamento desktop anterior](https://www.figma.com/design/8OkTZbE2IPIie4rjkhnI1x) não representa a versão final Aurora; referência histórica, HTML aprovado prevalece. As capturas PNG locais não puderam ser transferidas pelo conector; a referência HTML exata foi versionada, e as capturas serão anexadas posteriormente se necessário. Nenhum deploy. Não incluir artefatos em src ou distribuir como implementação.

| ID | Jornada | Sequência |
|---|---|---|
| JUX001 | Descoberta | Home → catálogo → detalhes → importação |
| JUX002 | Aprendizagem | Dashboard → biblioteca → curso → aula |
| JUX003 | Prática | Aula → atividade → questionário → resultado |
| JUX004 | Retenção | Aula → flashcards → central de revisões → revisão |
| JUX005 | Portabilidade | Configurações → backup → prévia → confirmação |

Validação exploratória do protótipo e posteriormente do MVP com 3–5 voluntários conforme planejamento, tarefas representativas, registro de dificuldades, sem afirmar validade estatística. TUX são cenários de avaliação planejados, não testes aprovados na execução. Verificações anteriores do protótipo (138 renderizações Chromium, 23 interfaces × 3 larguras × 2 temas; troca de tema e navegação; sem erros JS/overflow detectados) não demonstram conformidade WCAG, compatibilidade real, desempenho, persistência, segurança ou aceitação da aplicação. Sem avaliação de voluntários realizada. Validar vidro/fallback opaco e contraste contextual no RA-DOC-010. Nenhuma nova entidade ou alteração de escopo/arquitetura.

| ID | Cenário |
|---|---|
| TUX163 | Compreender identidade visual |
| TUX164 | Percorrer descoberta |
| TUX165 | Percorrer aprendizagem |
| TUX166 | Percorrer exercícios |
| TUX167 | Percorrer repetição espaçada |
| TUX168 | Percorrer backup/restauração |
| TUX169 | Comparar desktop/mobile |
| TUX170 | Comparar legibilidade claro/escuro |
| TUX171 | Identificar inconsistências de componentes |
| TUX172 | Avaliar com voluntários |

| ID | Decisão aprovada |
|---|---|
| DUX265 | Protótipo navegável como referência de planejamento, edição Aurora final |
| DUX266 | Aprovar representação gráfica da marca |
| DUX267 | Quatro variações vetoriais |
| DUX268 | Guia visual do Design System |
| DUX269 | Representações das 23 interfaces |
| DUX270 | Desktop e mobile |
| DUX271 | Consistência claro/escuro Aurora |
| DUX272 | Cinco jornadas principais |
| DUX273 | Matriz de rastreabilidade |
| DUX274 | Versionar referências em docs/ui-ux/ |
| DUX275 | Separar protótipo de código de aplicação |
| DUX276 | Avaliação exploratória antes da liberação |
| DUX277 | Dez cenários finais de avaliação |
| DUX278 | Aprovar RA-DOC-009 v1.0.0 |

Baseline final: 16 PUX, 278 DUX, 22 RUX, 44 CMP, 23 UI, 5 JUX, 172 TUX planejadas. Não exigir uma issue ou teste individual por identificador; rastrear por responsabilidade e risco. A aprovação é documental, não validação de produto. Próxima etapa M0.10 — Estratégia de Testes (RA-DOC-010).

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.9.1 Princípios de UX e experiência educacional | Aprovado; DUX001–DUX022 |
| M0.9.2 Arquitetura da informação e navegação | Aprovado; DUX023–DUX054 |
| M0.9.3 Identidade visual e design system | Aprovado; DUX055–DUX090 |
| M0.9.4 Dashboard, catálogo e biblioteca | Aprovado; DUX091–DUX120 |
| M0.9.5 Ambiente de aprendizagem e videoaulas | Aprovado; DUX121–DUX151 |
| M0.9.6 Experiência de resolução de exercícios | Aprovado; DUX152–DUX189 |
| M0.9.7 Flashcards e repetição espaçada | Aprovado; DUX190–DUX225 |
| M0.9.8 Configurações, backups e estados de exceção | Aprovado; DUX226–DUX264 |
| M0.9.9 Wireframes, protótipos e consolidação | Aprovado; DUX265–DUX278 |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | M0.9.1 aprovado: 16 PUX, 22 DUX e 15 TUX planejadas. |
| 0.2.0 | 06/12/2026 | M0.9.2 aprovado: DUX023–DUX054, 22 RUX e 29 TUX planejadas no total. |
| 0.3.0 | 06/12/2026 | M0.9.3 aprovado: DUX055–DUX090, 44 CMP, 43 TUX planejadas no total. |
| 0.4.0 | 06/12/2026 | M0.9.4 aprovado: DUX091–DUX120, UI001–UI009, 61 TUX planejadas no total. |
| 0.5.0 | 06/12/2026 | M0.9.5 aprovado: DUX121–DUX151, UI010, 81 TUX planejadas no total. |
| 0.6.0 | 06/12/2026 | M0.9.6 aprovado: DUX152–DUX189, UI011–UI013, 105 TUX planejadas no total. |
| 0.7.0 | 06/12/2026 | M0.9.7 aprovado: DUX190–DUX225, UI014–UI016, 132 TUX planejadas no total. |
| 0.8.0 | 06/12/2026 | M0.9.8 aprovado: DUX226–DUX264, UI017–UI023, 162 TUX planejadas no total. |
| 0.8.1 | 06/12/2026 | Escolha Aurora Liquid Glass nos dois temas; substitui proposta híbrida. M0.9.9 permanece aberto. |
| 1.0.0 | 06/12/2026 | Aprovação integral; Aurora claro/escuro, 278 DUX, 172 TUX planejadas, referências versionadas; avaliação futura. |
