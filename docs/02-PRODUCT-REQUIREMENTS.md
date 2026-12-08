# RepoAcademy — Software Requirements Specification (SRS)

## 1. Controle do documento

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-003 |
| Versão | 1.1.1 |
| Data | 08/12/2026 |
| Status | Revisão documental aprovada em 08/12/2026 |
| Fase | M0.3 — Engenharia de Requisitos |
| Arquivo | docs/02-PRODUCT-REQUIREMENTS.md |
| Referência | RA-DOC-001 v1.0.0 |
| Referência | RA-DOC-002 v1.0.0 |

## 2. Finalidade

Este documento estabelece os requisitos funcionais, requisitos não funcionais, regras de negócio, restrições e critérios de aceitação do RepoAcademy.

Seu objetivo é formalizar o comportamento esperado do sistema e estabelecer uma base para a definição do MVP, arquitetura, modelagem, implementação e testes.

## 3. Escopo do sistema

O RepoAcademy deverá disponibilizar uma plataforma web pública capaz de interpretar conteúdos educacionais provenientes de repositórios GitHub compatíveis com uma especificação própria.

A plataforma deverá permitir que estudantes organizem seus estudos, percorram trilhas de aprendizagem, realizem atividades interativas, pratiquem a recuperação ativa do conhecimento e acompanhem sua evolução.

A primeira versão deverá funcionar integralmente no navegador, sem backend próprio ou autenticação obrigatória.

A priorização definitiva das funcionalidades será estabelecida no documento RA-DOC-004 — Escopo do MVP.

## 4. Atores

| ID | Ator | Responsabilidade |
|---|---|---|
| AT01 | Visitante | Conhecer a plataforma e explorar conteúdos disponíveis. |
| AT02 | Estudante | Adicionar conteúdos, estudar, praticar, revisar e acompanhar seu progresso. |
| AT03 | Produtor de conteúdo | Criar, publicar, validar e atualizar repositórios educacionais. |
| AT04 | Mantenedor | Manter a plataforma, a especificação e o catálogo oficial. |
| AT05 | GitHub | Fornecer acesso aos repositórios educacionais públicos. |

O visitante e o estudante representam papéis de utilização, não necessariamente pessoas diferentes.

Na V1, não haverá autenticação nem controle de acesso baseado nesses papéis.

O produtor de conteúdo e o mantenedor poderão realizar parte de suas atividades diretamente no GitHub, sem necessidade de um painel administrativo na aplicação.

## 5. Glossário

| Termo | Definição |
|---|---|
| Repositório educacional | Repositório que contém materiais estruturados segundo a especificação RepoAcademy. |
| Manifesto | Arquivo que identifica e descreve a estrutura de um conteúdo educacional. |
| Schema | Contrato formal utilizado para definir e validar a estrutura dos dados. |
| Catálogo | Conjunto de conteúdos disponíveis para descoberta. |
| Biblioteca | Conjunto de conteúdos adicionados pelo estudante. |
| Trilha | Sequência orientada de aprendizagem. |
| Curso | Unidade educacional com objetivos definidos. |
| Módulo | Agrupamento temático de aulas. |
| Aula | Unidade de aprendizagem. |
| Tópico | Conceito ou assunto específico. |
| Atividade | Instrumento de prática ou avaliação. |
| Tentativa | Registro de uma resposta ou execução de atividade. |
| Flashcard | Unidade de recuperação ativa de conhecimento. |
| Revisão | Repetição de uma atividade de recuperação do conhecimento. |
| Progresso | Avanço do estudante na estrutura educacional. |
| Desempenho | Resultado obtido nas atividades. |
| Retenção estimada | Estimativa da capacidade de recordar determinado conhecimento. |
| XP | Pontuação de experiência associada às atividades realizadas. |
| Backup | Representação exportável dos dados individuais do estudante. |

## 6. Classificação de prioridades

Será utilizada inicialmente a classificação MoSCoW.

| Prioridade | Significado |
|---|---|
| M — Must Have | Indispensável para validar a proposta fundamental. |
| S — Should Have | Importante, mas admite flexibilização. |
| C — Could Have | Desejável, condicionada à disponibilidade. |
| W — Won't Have | Não prevista para a primeira versão. |

As classificações deste documento são preliminares e deverão ser consolidadas na definição do MVP.

Uma eventual exclusão de requisito necessário a um critério de sucesso aprovado deverá ser explicitamente justificada.

## 7. Requisitos funcionais

### 7.1. Acesso, catálogo e biblioteca

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF001 | Disponibilizar acesso público à plataforma sem cadastro obrigatório. | M |
| RF002 | Apresentar um catálogo de conteúdos educacionais compatíveis. | M |
| RF003 | Permitir pesquisar e filtrar conteúdos por metadados. | S |
| RF004 | Apresentar detalhes de um conteúdo, incluindo descrição, objetivos, autoria, dificuldade, pré-requisitos e licença, quando aplicáveis. | M |
| RF005 | Permitir importar conteúdos provenientes de repositórios públicos do GitHub. | M |
| RF006 | Permitir adicionar e organizar conteúdos na biblioteca pessoal. | M |
| RF007 | Permitir remover conteúdos da biblioteca sem excluir automaticamente o histórico de aprendizagem. | S |

### 7.2. Motor de conteúdos

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF008 | Identificar o manifesto de um repositório educacional. | M |
| RF009 | Validar o manifesto e a estrutura do conteúdo segundo a especificação suportada. | M |
| RF010 | Verificar a compatibilidade da versão da especificação. | M |
| RF011 | Identificar e comunicar erros de carregamento, validação e incompatibilidade. | M |
| RF012 | Carregar e interpretar cursos, módulos, aulas, atividades e flashcards. | M |
| RF013 | Apresentar materiais teóricos, textos, imagens, links, exemplos de código e videoaulas externas incorporadas nos formatos e provedores autorizados. | M |
| RF014 | Identificar e disponibilizar atualizações de conteúdos educacionais. | S |
| RF015 | Reutilizar conteúdos previamente armazenados quando possível, reduzindo requisições externas. | S |

### 7.3. Aprendizagem guiada

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF016 | Apresentar a estrutura hierárquica de cursos, módulos e aulas. | M |
| RF017 | Apresentar trilhas de aprendizagem com sequência e objetivos definidos. | M |
| RF018 | Permitir navegar entre unidades de aprendizagem. | M |
| RF019 | Permitir registrar a conclusão de aulas. | M |
| RF020 | Identificar a última posição de estudo do estudante. | M |
| RF021 | Permitir retomar uma atividade de aprendizagem anteriormente iniciada. | M |
| RF022 | Apresentar pré-requisitos e recomendações de sequência de estudo. | S |

### 7.4. Questionários e exercícios

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF023 | Apresentar questões interativas de múltipla escolha. | M |
| RF024 | Apresentar questões de verdadeiro ou falso. | S |
| RF025 | Permitir selecionar ou alterar respostas antes de sua confirmação. | M |
| RF026 | Avaliar respostas conforme as soluções definidas pelo conteúdo. | M |
| RF027 | Apresentar feedback sobre respostas corretas e incorretas. | M |
| RF028 | Apresentar explicações e dicas quando disponibilizadas pelo produtor do conteúdo. | S |
| RF029 | Registrar tentativas, respostas e resultados das atividades. | M |
| RF030 | Apresentar resultados individuais de questionários. | M |
| RF031 | Permitir repetir atividades, preservando o histórico das tentativas. | M |
| RF032 | Permitir realizar simulados compostos por questões disponíveis. | S |
| RF033 | Permitir praticar questões associadas a assuntos com maior dificuldade. | S |

### 7.5. Flashcards

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF034 | Carregar flashcards disponibilizados pelos repositórios educacionais. | M |
| RF035 | Apresentar inicialmente apenas o estímulo ou a frente do flashcard. | M |
| RF036 | Permitir revelar a resposta do flashcard. | M |
| RF037 | Permitir classificar a dificuldade percebida após a revelação da resposta. | M |
| RF038 | Registrar o histórico de interações com cada flashcard. | M |
| RF039 | Permitir sessões de estudo de novos flashcards. | M |
| RF040 | Permitir selecionar flashcards por curso ou módulo. | S |

### 7.6. Repetição espaçada

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF041 | Calcular a próxima revisão de um flashcard utilizando um algoritmo de repetição espaçada adaptativa. | M |
| RF042 | Identificar flashcards com revisão programada para o momento atual ou anterior. | M |
| RF043 | Apresentar uma fila de revisões pendentes. | M |
| RF044 | Atualizar o estado de revisão após cada avaliação do estudante. | M |
| RF045 | Preservar datas e estados de agendamento entre sessões. | M |
| RF046 | Apresentar a quantidade de revisões pendentes e futuras. | S |
| RF047 | Permitir consultar informações sobre o histórico de revisão. | S |

A seleção do algoritmo e seus parâmetros será realizada durante a fase de arquitetura.

### 7.7. Progresso e acompanhamento

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF048 | Registrar o progresso individual por aula. | M |
| RF049 | Calcular o progresso agregado por módulo, curso e trilha. | M |
| RF050 | Apresentar conteúdos concluídos, em andamento e não iniciados. | M |
| RF051 | Apresentar um dashboard com informações individuais de aprendizagem. | M |
| RF052 | Calcular e apresentar a taxa de acertos nas atividades avaliáveis. | M |
| RF053 | Identificar questões e assuntos associados a erros recorrentes. | S |
| RF054 | Apresentar o histórico de atividades realizadas. | S |
| RF055 | Apresentar indicadores de frequência e regularidade de estudo. | S |
| RF056 | Apresentar estimativas de retenção quando suportadas pelo algoritmo selecionado. | C |
| RF057 | Apresentar indicadores de domínio estimado quando houver metodologia definida. | C |
| RF058 | Registrar o tempo de estudo segundo critérios documentados de atividade. | C |

### 7.8. Gamificação

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF059 | Atribuir pontos de experiência a atividades elegíveis. | M |
| RF060 | Calcular níveis de experiência com base na pontuação acumulada. | S |
| RF061 | Permitir estabelecer metas individuais de estudo. | S |
| RF062 | Apresentar sequências de dias com atividades de estudo elegíveis. | S |
| RF063 | Desbloquear conquistas segundo condições previamente definidas. | C |
| RF064 | Apresentar indicadores de evolução relacionados à gamificação. | S |

A pontuação deverá ser utilizada como incentivo, não como comprovação de domínio do conhecimento.

### 7.9. Persistência e portabilidade

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF065 | Persistir localmente os dados estruturados do estudante. | M |
| RF066 | Restaurar o estado de aprendizagem entre sessões. | M |
| RF067 | Permitir exportar os dados individuais em um arquivo de backup versionado. | M |
| RF068 | Validar arquivos de backup antes da importação. | M |
| RF069 | Permitir restaurar dados a partir de backups compatíveis. | M |
| RF070 | Comunicar falhas de armazenamento e restauração. | M |
| RF071 | Permitir excluir os dados individuais mediante confirmação explícita. | M |

### 7.10. Preferências e configurações

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF072 | Permitir configurar preferências individuais de utilização. | S |
| RF073 | Persistir as preferências entre sessões. | S |
| RF074 | Permitir selecionar o tema visual da interface. | S |
| RF075 | Apresentar informações sobre o armazenamento local e suas limitações. | M |
| RF076 | Permitir acessar a documentação de utilização e os canais oficiais do projeto. | M |

### 7.11. Ecossistema de conteúdos

| ID | Requisito funcional | Prioridade |
|---|---|---|
| RF077 | Permitir interpretar novos conteúdos compatíveis sem alteração no código-fonte da aplicação. | M |
| RF078 | Disponibilizar a especificação pública de conteúdos para consulta. | M |
| RF079 | Disponibilizar um mecanismo reproduzível de validação de repositórios para produtores de conteúdo. | M |
| RF080 | Disponibilizar um modelo de repositório educacional compatível. | S |
| RF081 | Disponibilizar pelo menos um conteúdo educacional de referência. | M |

Os requisitos RF078 a RF081 abrangem capacidades do ecossistema, que poderão ser disponibilizadas por documentação ou ferramentas externas à interface web.

## 8. Requisitos não funcionais

### 8.1. Arquitetura e interoperabilidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF001 | A primeira versão deverá executar as regras de negócio no navegador, sem backend próprio. | M |
| RNF002 | A interface deverá utilizar React e TypeScript. | M |
| RNF003 | A distribuição inicial da aplicação deverá utilizar a Vercel. | M |
| RNF004 | Os dados estruturados do estudante deverão ser armazenados em IndexedDB. | M |
| RNF005 | Preferências simples deverão utilizar LocalStorage. | M |
| RNF006 | A especificação de conteúdos deverá ser independente da tecnologia de interface. | M |
| RNF007 | Os contratos de conteúdos e backups deverão possuir versionamento explícito. | M |
| RNF008 | A arquitetura deverá preservar a separação entre interface, regras de negócio, conteúdos e persistência. | M |
| RNF009 | A introdução futura de persistência remota não deverá exigir a reescrita integral das regras de aprendizagem. | S |

### 8.2. Usabilidade e acessibilidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF010 | A interface deverá adaptar-se a dispositivos móveis, tablets e computadores. | M |
| RNF011 | Os fluxos essenciais deverão funcionar em larguras de tela a partir de 360 pixels CSS. | M |
| RNF012 | Os fluxos essenciais deverão ser utilizáveis por teclado. | M |
| RNF013 | Informações relevantes não deverão depender exclusivamente de cores. | M |
| RNF014 | Elementos interativos deverão possuir identificação acessível, foco visível e contraste adequado. | M |
| RNF015 | Mensagens de erro deverão identificar o problema e indicar uma ação possível quando aplicável. | M |
| RNF016 | O estudante deverá conseguir identificar o progresso, as revisões pendentes e a posição de retomada. | M |

### 8.3. Desempenho e eficiência

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF017 | A tela inicial deverá atingir um LCP de até 2,5 segundos na mediana de cinco execuções em ambiente de teste previamente definido. | S |
| RNF018 | Operações locais simples de navegação e atualização de progresso deverão produzir feedback visual em até 200 ms no percentil 95 das medições de referência. | S |
| RNF019 | O carregamento de conteúdos deverá apresentar indicação de estado quando não for imediato. | M |
| RNF020 | A aplicação deverá evitar requisições externas redundantes de conteúdos cuja versão já esteja disponível e válida no cache. | S |
| RNF021 | Operações demoradas não deverão bloquear desnecessariamente a interação com a interface. | S |

O dispositivo de referência, perfil de rede, conjunto de dados e protocolo de medição deverão ser definidos na estratégia de testes.

Os tempos de acesso a serviços externos não poderão ser garantidos diretamente pela aplicação.

### 8.4. Segurança e privacidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF022 | Todo conteúdo externo deverá ser tratado como não confiável. | M |
| RNF023 | Conteúdos educacionais não deverão executar scripts arbitrários. | M |
| RNF024 | Arquivos e estruturas importados deverão passar por validação antes de serem utilizados. | M |
| RNF025 | A aplicação não deverá incorporar credenciais privadas ao código distribuído ao navegador. | M |
| RNF026 | A comunicação com serviços externos deverá utilizar HTTPS em produção. | M |
| RNF027 | Os dados individuais de aprendizagem não deverão ser enviados automaticamente a serviços remotos na V1. | M |
| RNF028 | Operações destrutivas deverão exigir confirmação explícita. | M |
| RNF029 | Falhas durante a importação não deverão produzir substituição parcial ou corrupção dos dados existentes. | M |
| RNF030 | A especificação deverá prever limites de tamanho, quantidade e complexidade dos conteúdos importados. | M |
| RNF031 | A aplicação deverá informar que os dados locais podem ser perdidos mediante exclusão do armazenamento do navegador. | M |

Os limites numéricos de importação deverão ser definidos durante a especificação de conteúdos e a análise de segurança.

### 8.5. Confiabilidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF032 | O progresso deverá permanecer disponível após o fechamento e a reabertura do navegador, desde que o armazenamento seja preservado. | M |
| RNF033 | Falhas de rede não deverão provocar perda dos dados locais anteriormente persistidos. | M |
| RNF034 | Falhas de armazenamento não deverão ser apresentadas ao estudante como operações concluídas com sucesso. | M |
| RNF035 | A aplicação deverá preservar os dados durante migrações compatíveis de versões locais. | M |
| RNF036 | Backups incompatíveis ou inválidos deverão ser rejeitados sem modificar os dados existentes. | M |

### 8.6. Compatibilidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF037 | A aplicação deverá funcionar nas duas versões estáveis mais recentes de Chrome, Firefox, Edge e Safari na data de validação da release. | M |
| RNF038 | A aplicação deverá funcionar sem instalação de extensões adicionais no navegador. | M |
| RNF039 | A interface deverá utilizar português brasileiro como idioma inicial. | M |

### 8.7. Manutenibilidade e testabilidade

| ID | Requisito não funcional | Prioridade |
|---|---|---|
| RNF040 | As regras centrais de aprendizagem deverão ser testáveis independentemente da interface gráfica. | M |
| RNF041 | Os fluxos críticos de importação, aprendizagem, persistência e backup deverão possuir testes automatizados. | M |
| RNF042 | O núcleo de regras de negócio deverá atingir, como meta inicial, cobertura mínima de 80% de linhas e 70% de branches. | S |
| RNF043 | Alterações relevantes deverão possuir documentação atualizada e rastreabilidade. | M |
| RNF044 | Decisões arquiteturais relevantes deverão ser registradas em ADRs. | M |
| RNF045 | O projeto deverá possuir verificações automatizadas de qualidade, tipagem, testes e build antes da release. | M |
| RNF046 | A especificação pública deverá possuir exemplos e documentação suficientes para a criação independente de conteúdos. | M |

Os percentuais de cobertura são metas propostas e não substituem testes dos comportamentos críticos.

## 9. Regras de negócio

### 9.1. Conteúdos e identificação

| ID | Regra de negócio |
|---|---|
| RN001 | Um conteúdo somente poderá ser utilizado como conteúdo válido após passar pelas verificações obrigatórias da especificação. |
| RN002 | Conteúdos educacionais deverão permanecer independentes dos dados individuais do estudante. |
| RN003 | Cursos, módulos, aulas, questões e flashcards deverão possuir identificadores estáveis dentro de seus respectivos escopos. |
| RN004 | Identificadores de diferentes repositórios deverão ser contextualizados para evitar colisões. |
| RN005 | Versões incompatíveis da especificação não poderão ser interpretadas silenciosamente como versões suportadas. |
| RN006 | Alterações de conteúdo não deverão apagar automaticamente o histórico existente. |
| RN007 | O catálogo oficial deverá apresentar somente conteúdos previamente selecionados pelo mantenedor. |
| RN008 | A importação de um conteúdo não implica sua inclusão automática no catálogo público oficial. |
| RN009 | A disponibilidade pública de um repositório não implica autorização automática de reutilização de seus conteúdos. |

### 9.2. Aprendizagem e progresso

| ID | Regra de negócio |
|---|---|
| RN010 | A conclusão de uma aula deverá ser registrada mediante ação explícita do estudante ou condição objetiva previamente definida. |
| RN011 | A mesma aula não poderá ser contabilizada múltiplas vezes no progresso de conclusão. |
| RN012 | O progresso percentual deverá considerar a proporção de unidades obrigatórias concluídas. |
| RN013 | O progresso deverá permanecer entre 0% e 100%. |
| RN014 | A conclusão de um curso não deverá impedir futuras revisões de seus conteúdos. |
| RN015 | Progresso, desempenho, retenção estimada, domínio estimado e experiência deverão ser tratados como dimensões distintas. |
| RN016 | A sequência recomendada de aprendizagem não deverá bloquear a navegação, salvo regra expressamente definida e aprovada. |

Fórmula inicial de progresso:

`Progresso (%) = 100 × unidades obrigatórias concluídas / total de unidades obrigatórias`

Quando não houver unidades obrigatórias, o progresso deverá ser apresentado como não aplicável, e não automaticamente como 100%.

### 9.3. Questionários

| ID | Regra de negócio |
|---|---|
| RN017 | A correção deverá utilizar as respostas e critérios definidos pelo conteúdo educacional. |
| RN018 | Cada tentativa confirmada deverá possuir registro independente. |
| RN019 | Uma nova tentativa não deverá substituir o histórico de tentativas anteriores. |
| RN020 | Respostas ainda não confirmadas não deverão integrar as estatísticas de desempenho. |
| RN021 | Respostas corretas não deverão ser reveladas antes do momento de correção definido para a atividade, exceto em modo de consulta explicitamente identificado. |
| RN022 | Questões com maior taxa de erro deverão ser consideradas candidatas à prática direcionada. |
| RN023 | Dicas não deverão modificar diretamente o gabarito ou o resultado de correção. |

Fórmula inicial de desempenho:

`Taxa de acertos (%) = 100 × tentativas corretas / tentativas válidas`

Na ausência de tentativas válidas, a taxa deverá ser apresentada como não disponível.

### 9.4. Flashcards e revisões

| ID | Regra de negócio |
|---|---|
| RN024 | A resposta do flashcard deverá permanecer oculta até a ação de revelação. |
| RN025 | A classificação de dificuldade deverá ocorrer após a revelação da resposta. |
| RN026 | Cada avaliação confirmada deverá gerar um registro de revisão. |
| RN027 | O próximo agendamento deverá ser determinado conforme o algoritmo selecionado e o estado do cartão. |
| RN028 | Um flashcard será considerado pendente quando sua data de revisão for menor ou igual ao momento atual. |
| RN029 | A revisão de um flashcard deverá atualizar seu próprio estado de aprendizagem. |
| RN030 | A simples visualização de um flashcard não deverá modificar seu agendamento. |
| RN031 | A conclusão de um curso não deverá remover os flashcards de seu ciclo de revisão. |

Classificações iniciais propostas:

- Errei;
- Difícil;
- Bom;
- Fácil.

A definição formal dessas classificações dependerá da compatibilidade com o algoritmo escolhido.

### 9.5. Gamificação

| ID | Regra de negócio |
|---|---|
| RN032 | A pontuação deverá ser associada a atividades elegíveis previamente definidas. |
| RN033 | A primeira conclusão de uma aula poderá gerar XP, mas repetições da conclusão não deverão gerar a mesma recompensa ilimitadamente. |
| RN034 | Uma revisão efetivamente concluída poderá gerar XP quando atender às regras de elegibilidade. |
| RN035 | Eventos duplicados não deverão produzir recompensas duplicadas. |
| RN036 | A progressão de níveis deverá seguir critérios de pontuação documentados. |
| RN037 | A experiência acumulada não deverá ser apresentada como certificação de conhecimento. |
| RN038 | As sequências de estudo deverão considerar dias com atividades elegíveis, utilizando uma política de datas e fusos horários documentada. |

Os valores de XP, níveis, metas e conquistas serão definidos posteriormente.

### 9.6. Dados e backups

| ID | Regra de negócio |
|---|---|
| RN039 | Os dados de aprendizagem deverão ser associados ao armazenamento local da aplicação. |
| RN040 | A utilização da plataforma em outro navegador ou dispositivo não implica transferência automática dos dados. |
| RN041 | Todo backup deverá possuir identificação de formato e versão. |
| RN042 | Backups deverão ser validados antes de qualquer alteração dos dados existentes. |
| RN043 | A substituição de dados existentes deverá exigir confirmação explícita. |
| RN044 | A restauração deverá preservar as relações entre conteúdos, tentativas, progresso e revisões. |
| RN045 | A remoção de um conteúdo da biblioteca não deverá equivaler automaticamente à exclusão do histórico. |
| RN046 | A exclusão definitiva do progresso deverá ser uma operação distinta e explicitamente confirmada. |

A política inicial proposta é oferecer restauração por substituição integral dos dados, após validação e confirmação. A mesclagem inteligente de backups poderá ser avaliada posteriormente.

## 10. Critérios de aceitação

Os critérios abaixo representam cenários de aceitação de alto nível. Os casos de uso e a estratégia de testes deverão detalhar fluxos alternativos, exceções e dados de teste.

| ID | Requisitos relacionados | Critério verificável |
|---|---|---|
| CA001 | RF001 | Um visitante acessa a aplicação em um navegador sem dados anteriores e inicia seus estudos sem cadastro. |
| CA002 | RF002–RF004 | O visitante consulta o catálogo, identifica um conteúdo e acessa seus metadados. |
| CA003 | RF005, RF008–RF012 | Um repositório compatível é importado e suas unidades são interpretadas corretamente. |
| CA004 | RF009–RF011 | Um manifesto inválido é rejeitado com indicação do problema. |
| CA005 | RF010 | Um schema não suportado gera uma mensagem de incompatibilidade. |
| CA006 | RF006, RF007 | Um conteúdo pode ser adicionado e removido da biblioteca, mantendo seu histórico. |
| CA007 | RF013 | Uma aula com texto, imagem e exemplo de código é apresentada corretamente; uma videoaula YouTube autorizada pode ser reproduzida na aplicação após ação explícita, com alternativa de abertura externa e tratamento de indisponibilidade, sem alterar progresso automaticamente. |
| CA008 | RF014 | Uma atualização compatível é identificada e o histórico associado aos IDs preservados continua disponível. |
| CA009 | RF016–RF018 | O estudante visualiza uma trilha e navega por suas unidades. |
| CA010 | RF019, RF048–RF050 | Ao concluir uma aula, o progresso correspondente é atualizado sem duplicação. |
| CA011 | RF020–RF021 | Após reabrir a aplicação, o estudante consegue retornar à posição anterior de estudo. |
| CA012 | RF023–RF027 | Uma questão pode ser respondida, confirmada e corrigida conforme o gabarito. |
| CA013 | RF028 | Uma questão com dica e explicação disponibiliza essas informações nas condições previstas. |
| CA014 | RF029–RF031 | Duas tentativas da mesma atividade são registradas separadamente. |
| CA015 | RF032–RF033 | Uma sessão de prática utiliza questões disponíveis conforme os critérios selecionados. |
| CA016 | RF034–RF037 | Um flashcard apresenta a frente, permite revelar a resposta e receber uma avaliação. |
| CA017 | RF038, RF041, RF044 | Uma avaliação confirmada gera registro de revisão e atualiza o agendamento segundo o algoritmo. |
| CA018 | RF042–RF043 | Um cartão vencido aparece na fila de revisões pendentes. |
| CA019 | RF045 | O agendamento permanece disponível após o fechamento do navegador. |
| CA020 | RF048–RF052 | O dashboard apresenta progresso e desempenho calculados a partir de dados persistidos. |
| CA021 | RF053–RF055 | O estudante consegue identificar erros recorrentes, histórico e regularidade quando essas funções forem habilitadas. |
| CA022 | RF059–RF064 | Atividades elegíveis atualizam a experiência sem conceder recompensas duplicadas. |
| CA023 | RF065–RF066 | Dados de estudo continuam disponíveis após reabrir a aplicação no mesmo perfil de navegador. |
| CA024 | RF067–RF069 | Um backup válido pode ser exportado e restaurado em outro ambiente, preservando os registros. |
| CA025 | RF068–RF070 | Um backup inválido é rejeitado e os dados anteriores permanecem inalterados. |
| CA026 | RF071 | A exclusão definitiva de dados somente é realizada após confirmação explícita. |
| CA027 | RF072–RF074 | Preferências configuradas permanecem disponíveis entre sessões. |
| CA028 | RF075–RF076 | O estudante consegue consultar informações de armazenamento e documentação oficial. |
| CA029 | RF077–RF079 | Um novo repositório compatível é validado e interpretado sem alteração no código da aplicação. |
| CA030 | RF080–RF081 | Um conteúdo criado a partir do modelo oficial pode ser validado e estudado. |
| CA031 | RNF010–RNF014 | Os fluxos essenciais são utilizáveis em telas de 360 pixels CSS e por navegação via teclado. |
| CA032 | RNF022–RNF024 | Um conteúdo contendo scripts não autorizados não consegue executá-los na aplicação. |
| CA033 | RNF027 | A inspeção das requisições durante os fluxos de estudo não identifica envio automático do progresso a serviços remotos. |
| CA034 | RNF029–RNF036 | Uma falha simulada durante importação ou persistência não corrompe o estado previamente salvo. |
| CA035 | RNF037 | Os fluxos essenciais passam nos testes da matriz de navegadores suportados. |
| CA036 | RNF040–RNF045 | As verificações automatizadas definidas para a release são executadas com sucesso. |
| CA037 | RNF017–RNF018 | As medições no ambiente de referência atendem às metas de desempenho estabelecidas. |

Requisitos complementares e critérios mais específicos deverão ser refinados nos casos de uso e na estratégia de testes. Os requisitos adiados no MVP não deverão ser confundidos com funcionalidades entregues.

## 11. Funcionalidades fora do escopo da V1

| ID | Funcionalidade | Prioridade |
|---|---|---|
| FE001 | Cadastro e autenticação remota. | W |
| FE002 | Sincronização automática entre dispositivos. | W |
| FE003 | Integração com Google Drive. | W |
| FE004 | Ranking público. | W |
| FE005 | Perfis públicos de estudantes. | W |
| FE006 | Recursos sociais e colaborativos. | W |
| FE007 | Tutores baseados em IA generativa. | W |
| FE008 | Geração automática de materiais educacionais. | W |
| FE009 | Editor visual de conteúdos. | W |
| FE010 | Aplicações móveis nativas. | W |
| FE011 | Painel administrativo para instituições de ensino. | W |
| FE012 | Monetização e assinaturas. | W |
| FE013 | Trilhas integradas entre múltiplos repositórios independentes. | W |

A exclusão de uma funcionalidade da primeira versão não impede sua consideração em versões futuras.

## 12. Matriz de rastreabilidade

### 12.1. Objetivos do projeto e requisitos

| Objetivo do TAP | Requisitos relacionados |
|---|---|
| OE01 — Especificação padronizada | RF008–RF010, RF078–RF080, RNF006–RNF007 |
| OE02 — Descoberta e importação | RF002–RF005, RF008–RF015 |
| OE03 — Interface centralizada | RF006–RF007, RF051, RF072–RF076 |
| OE04 — Aprendizagem guiada | RF016–RF022, RF048–RF050 |
| OE05 — Aprendizagem ativa | RF023–RF040 |
| OE06 — Repetição espaçada | RF041–RF047 |
| OE07 — Progresso e desempenho | RF048–RF058 |
| OE08 — Gamificação | RF059–RF064 |
| OE09 — Persistência e portabilidade | RF065–RF075, RNF004–RNF005 |
| OE10 — Extensibilidade | RNF006–RNF009 |
| OE11 — Engenharia de software | RNF022–RNF038, RNF040–RNF046 |
| OE12 — Disponibilização pública | RF001, RF076–RF081, RNF003, RNF043–RNF046 |

### 12.2. Critérios de sucesso do TAP

| Critério | Requisitos relacionados | Aceitação |
|---|---|---|
| CS01 — Acesso público | RF001, RNF001–RNF003 | CA001 e evidência de deploy |
| CS02 — Conteúdo de referência | RF008–RF013, RF081 | CA003, CA007, CA030 |
| CS03 — Independência de conteúdo | RF077–RF079 | CA029 |
| CS04 — Trilha completa | RF016–RF022 | CA009–CA011 |
| CS05 — Exercícios | RF023–RF031 | CA012–CA014 |
| CS06 — Revisões adaptativas | RF034–RF045 | CA016–CA019 |
| CS07 — Persistência | RF065–RF066 | CA023 |
| CS08 — Portabilidade | RF067–RF069 | CA024–CA025 |
| CS09 — Interface responsiva | RNF010–RNF014 | CA031 |
| CS10 — Testes automatizados | RNF040–RNF045 | CA036 |
| CS11 — Documentação | RF078–RF080, RNF043–RNF046 | Inspeção documental |
| CS12 — Release pública | RNF003, RNF045 | Evidência de release e deploy |

A rastreabilidade com entregas preliminares, regras de negócio, casos de uso, ADRs, issues e casos de teste deverá ser complementada progressivamente, sem inventar identificadores de artefatos ainda inexistentes.

## 13. Restrições e dependências

- Disponibilidade dos serviços públicos do GitHub.
- Limites de requisições e distribuição de conteúdo.
- Disponibilidade de armazenamento no navegador.
- Compatibilidade com as tecnologias web utilizadas.
- Licenciamento dos conteúdos educacionais.
- Disponibilidade do responsável pelo desenvolvimento.
- Capacidade e condições dos serviços de hospedagem.
- Ausência de infraestrutura própria de persistência remota na V1.

## 14. Estado das decisões de engenharia

As referências registram a decisão aprovada e as pendências de execução ou validação.

| ID | Decisão | Estado | Definição, pendência e referência |
|---|---|---|---|
| DP001 | Seleção definitiva dos requisitos do MVP. | Definida | O escopo seleciona 65 requisitos funcionais para o MVP. [RA-DOC-004](03-MVP-SCOPE.md) |
| DP002 | Formato e estrutura dos manifestos. | Definida | A RACS estabelece o manifesto na raiz e o contrato de seus campos. Os schemas executáveis ficam para implementação. [RA-DOC-007](06-CONTENT-SPECIFICATION.md) |
| DP003 | Organização de identificadores e versionamento. | Definida | A RACS estabelece identidades contextualizadas, versões de contrato e conteúdo, revisões semânticas e snapshots fixados por SHA. [RA-DOC-007](06-CONTENT-SPECIFICATION.md) |
| DP004 | Política de atualização e remoção de conteúdos. | Definida para o MVP | A remoção preserva o histórico, e a readição compatível pode recuperar a inclusão. A atualização de conteúdo de RF014 foi adiada. [RA-DOC-004](03-MVP-SCOPE.md) · [RA-DOC-007](06-CONTENT-SPECIFICATION.md) |
| DP005 | Seleção do algoritmo de repetição espaçada. | Definida | FSRS via ts-fsrs. A versão e a configuração efetivas serão verificadas em HVA07. [RA-DOC-006](05-SOFTWARE-ARCHITECTURE.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP006 | Modelo de persistência e migrações. | Definida | IndexedDB com Dexie, migrações incrementais e tratamento de concorrência entre abas. A validação técnica está prevista em HVA05 e nas PoCs de dados. [RA-DOC-008](07-DATA-MODEL.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP007 | Seleção das bibliotecas auxiliares. | Definida em nível arquitetural | A arquitetura seleciona a stack complementar. Versões exatas, compatibilidade e licenças das dependências serão verificadas na execução. [RA-DOC-006](05-SOFTWARE-ARCHITECTURE.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP008 | Fórmulas e métricas de gamificação. | Definida para o MVP | 10 XP pela primeira conclusão de aula e 5 XP por revisão regular elegível, sem duplicação. Os valores iniciais serão validados na entrega. [RA-DOC-006](05-SOFTWARE-ARCHITECTURE.md) · [RA-DOC-008](07-DATA-MODEL.md) |
| DP009 | Formato e política definitiva de importação de backups. | Definida | Backup lógico versionado em RABF e restauração por substituição integral após validação e confirmação. Limites e equivalência dependem de ensaio. [RA-DOC-008](07-DATA-MODEL.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP010 | Estratégia de distribuição e cache de conteúdos. | Definida em nível arquitetural | GitHub REST/Raw e cache com carregamento controlado. A viabilidade e os parâmetros operacionais serão verificados em HVA01 e HVA04. [RA-DOC-006](05-SOFTWARE-ARCHITECTURE.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP011 | Limites de segurança para arquivos e repositórios. | Limites ainda em validação | Os controles e limites experimentais estão documentados. Os limites operacionais dependem dos ensaios de importação e processamento. [RA-DOC-007](06-CONTENT-SPECIFICATION.md) · [RA-DOC-011](10-SECURITY.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP012 | Licenciamento do software e dos conteúdos. | Política definida | MIT para software, schemas e ferramentas próprias e CC BY 4.0 nos escopos autorais previstos. Formalização por artefato e verificação de direitos pendentes. [RA-DOC-007](06-CONTENT-SPECIFICATION.md) · [RA-DOC-014](13-RELEASE-STRATEGY.md) |
| DP013 | Ambiente de referência e estratégia de medição de desempenho. | Método definido | Protocolos e metas de medição estão documentados. Ambiente e hardware de referência serão confirmados durante os incrementos. [RA-DOC-010](09-TEST-STRATEGY.md) · [RA-DOC-012](11-ROADMAP.md) |
| DP014 | Critérios de inatividade e tempo efetivo de estudo. | Adiada | Tempo de estudo, RF058, está fora do MVP. [RA-DOC-004](03-MVP-SCOPE.md) |
| DP015 | Metodologia de domínio estimado e personalização. | Adiada | Domínio estimado, RF057, e prática direcionada, RF033, estão fora do MVP. [RA-DOC-004](03-MVP-SCOPE.md) |
| DP016 | Modalidades de correção de questionários. | Definida para o MVP | Correção após confirmação de cada questão, com feedback e preservação das tentativas. [RA-DOC-004](03-MVP-SCOPE.md) · [RA-DOC-005](04-USE-CASES.md) |

## 15. Aprovação

A aprovação deste documento estabelece uma linha de base inicial dos requisitos do RepoAcademy.

A aprovação não representa autorização automática para implementar todos os requisitos nem confirma sua inclusão integral no MVP.

Mudanças relevantes deverão seguir o processo de controle de alterações estabelecido pelo projeto.

| Campo | Informação |
|---|---|
| Responsável pela aprovação | Idealizador do RepoAcademy |
| Status | Aprovado |
| Versão aprovada | 1.1.1 |
| Data da aprovação | 08/12/2026 |

## 16. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 05/12/2026 | Elaboração da proposta inicial de requisitos funcionais, não funcionais, regras de negócio e critérios de aceitação. |
| 1.0.0 | 05/12/2026 | Aprovação pelo idealizador e atualização do controle documental. |
| 1.1.0 | 06/12/2026 | Refinamento aprovado de RF013 e CA007: videoaulas externas com YouTube inicial; demais provedores em avaliação. Mantidos IDs, prioridades e demais requisitos. |
| 1.1.1 | 08/12/2026 | Atualiza o estado de DP001–DP016 e vincula decisões e validações aos documentos aprovados. |
