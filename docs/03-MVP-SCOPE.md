# RepoAcademy — Minimum Viable Product Scope

## 1. Controle do documento

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-004 |
| Versão | 1.2.0 |
| Data | 10/12/2026 |
| Status | Revisão do curso de referência aprovada pelo idealizador em 10/12/2026 |
| Fase | M0.4 — Definição do Escopo do MVP |
| Arquivo | docs/03-MVP-SCOPE.md |
| Referências | RA-DOC-001/002 v1.0.0; RA-DOC-003 v1.1.0 |

## 2. Objetivo

Delimitar o menor conjunto de funcionalidades necessário para validar a proposta de valor do RepoAcademy, considerando a viabilidade técnica, os recursos disponíveis, os riscos e os objetivos de aprendizagem.

O MVP deverá permitir que um estudante descubra ou importe um conteúdo educacional, percorra uma trilha, realize exercícios, estude flashcards, execute revisões programadas e acompanhe sua evolução sem depender de autenticação ou persistência remota.

## 3. Hipóteses de validação

| ID | Hipótese |
|---|---|
| HV001 | Repositórios GitHub padronizados podem ser interpretados por uma aplicação web client-side. |
| HV002 | Novos conteúdos podem ser disponibilizados sem modificar o código-fonte da aplicação. |
| HV003 | É possível integrar leitura, exercícios e revisão em uma experiência de aprendizagem guiada. |
| HV004 | Um algoritmo executado localmente pode organizar revisões adaptativas. |
| HV005 | O armazenamento do navegador pode sustentar os dados individuais de aprendizagem. |
| HV006 | A exportação e restauração podem proporcionar portabilidade dos dados sem autenticação. |
| HV007 | Estudantes conseguem utilizar os principais fluxos da plataforma com autonomia. |
| HV008 | Produtores de conteúdo conseguem criar materiais compatíveis utilizando a especificação pública. |

## 4. Estratégia de entregas

### 4.1. Proof of Concept — PoC

A prova de conceito deverá validar:

- Acesso a repositórios públicos pelo navegador;
- Identificação e carregamento do manifesto;
- Validação de uma estrutura educacional experimental;
- Interpretação de materiais;
- Renderização de uma aula;
- Persistência experimental no IndexedDB;
- Tratamento básico de erros de rede e conteúdo inválido.

A PoC não constitui uma versão pública completa.

Seu código poderá ser reaproveitado somente quando atender aos critérios arquiteturais e de qualidade do projeto.

### 4.2. Minimum Viable Product — MVP

O MVP deverá disponibilizar uma experiência integrada de aprendizagem, com os principais fluxos funcionais, segurança, persistência, documentação e testes.

Será disponibilizado como beta público identificado no marco M9, com limitações documentadas e conforme AMVP020. A publicação depende da aprovação prevista no [RA-DOC-014](13-RELEASE-STRATEGY.md).

### 4.3. Versão 1.0

A V1.0 deverá consolidar as funcionalidades do MVP, corrigir problemas identificados durante a validação e atender aos critérios de sucesso aprovados no Termo de Abertura.

Funcionalidades adiadas poderão ser incorporadas mediante priorização, mas não constituem automaticamente compromissos de entrega da V1.0.

## 5. Escopo funcional do MVP

### MVP01 — Acesso público

Requisitos: RF001.

- Acesso sem cadastro;
- Apresentação da plataforma;
- Navegação entre áreas principais.

Não haverá contas de usuários.

### MVP02 — Catálogo educacional

Requisitos: RF002, RF004.

- Listagem de conteúdos selecionados pelo mantenedor;
- Apresentação dos metadados;
- Identificação da autoria e origem;
- Consulta da licença;
- Acesso aos conteúdos compatíveis.

O catálogo poderá incluir repositórios próprios e de terceiros.

A seleção oficial não elimina a necessidade de validação técnica e de segurança.

O mecanismo de distribuição do catálogo será definido na arquitetura.

### MVP03 — Importação e biblioteca

Requisitos: RF005–RF007.

- Importação de repositórios públicos compatíveis;
- Adição de conteúdos à biblioteca pessoal;
- Organização dos conteúdos adicionados;
- Remoção da biblioteca sem exclusão automática do histórico.

A importação independente não incluirá automaticamente o conteúdo no catálogo oficial.

### MVP04 — Motor de conteúdos

Requisitos: RF008–RF013, RF015.

- Identificação do manifesto;
- Validação estrutural;
- Verificação da versão do schema;
- Interpretação dos elementos educacionais;
- Renderização segura dos materiais;
- Tratamento de erros;
- Reutilização básica de conteúdos armazenados.

A primeira especificação deverá suportar textos, imagens, links, exemplos de código, questões, flashcards e videoaulas externas incorporadas. Mudança aprovada em 06/12/2026: YouTube é o único provedor inicial obrigatório; Google Drive e OneDrive ficam condicionados à PoC e posterior aprovação. Sem hospedagem própria, autoplay, download/cache de vídeo, autenticação obrigatória ou rastreamento de tempo. Player controlado após ação explícita, link alternativo, isolamento e fallback; conclusão de aula continua explícita. Permitir aula apenas com vídeos válidos. Referências: RF013/CA007 revisados, ADR-0041, DES096–DES109.

Não será permitida a execução arbitrária de JavaScript proveniente dos conteúdos.

A atualização automática de cursos será adiada. A identidade e a versão do conteúdo deverão ser preservadas desde o início.

### MVP05 — Aprendizagem guiada

Requisitos: RF016–RF022.

- Organização em cursos, módulos e aulas;
- Apresentação da sequência de aprendizagem;
- Consulta de objetivos e pré-requisitos;
- Navegação entre aulas;
- Registro de conclusão;
- Retomada da posição de estudo.

A sequência será recomendada, sem bloqueio obrigatório de aulas.

Trilhas integradas entre múltiplos repositórios independentes não fazem parte da primeira versão.

### MVP06 — Exercícios interativos

Requisitos: RF023–RF031.

- Questões de múltipla escolha;
- Questões de verdadeiro ou falso;
- Seleção e confirmação de respostas;
- Correção automática;
- Feedback;
- Dicas e explicações, quando disponíveis;
- Registro de tentativas;
- Apresentação de resultados;
- Repetição de atividades.

A proposta inicial é utilizar correção após a confirmação de cada questão.

Simulados personalizados e práticas direcionadas por estatísticas serão adiados.

### MVP07 — Flashcards

Requisitos: RF034–RF039.

- Carregamento de flashcards do conteúdo educacional;
- Apresentação da frente;
- Revelação da resposta;
- Classificação da dificuldade;
- Registro de avaliações;
- Sessões de estudo de novos cartões.

Classificações iniciais:

- Errei;
- Difícil;
- Bom;
- Fácil.

A compatibilidade dessas classificações será avaliada durante a seleção do algoritmo.

Não haverá editor visual de flashcards no MVP.

### MVP08 — Repetição espaçada

Requisitos: RF041–RF046.

- Cálculo adaptativo da próxima revisão;
- Identificação de cartões pendentes;
- Organização da fila de revisões;
- Atualização do estado dos cartões;
- Persistência dos agendamentos;
- Contagem de revisões pendentes e futuras.

A seleção entre FSRS e outras alternativas será formalizada por decisão arquitetural.

A revisão será executada quando o estudante acessar a aplicação. Não haverá dependência de notificações push ou serviços executados em segundo plano.

### MVP09 — Progresso e desempenho

Requisitos: RF048–RF052.

- Progresso por aula;
- Progresso agregado por módulo, curso e trilha;
- Identificação de conteúdos concluídos;
- Taxa de acertos;
- Dashboard individual.

O dashboard deverá apresentar informações suficientes para responder:

1. O que estou estudando?
2. De onde devo continuar?
3. Quanto já concluí?
4. Como está meu desempenho?
5. Quantos flashcards preciso revisar?

Indicadores avançados de domínio, retenção e tempo de estudo serão adiados.

### MVP10 — Gamificação básica

Requisitos: RF059, RF064.

O MVP deverá oferecer experiência acumulada por atividades de aprendizagem elegíveis.

Proposta inicial de eventos:

| Evento | XP |
|---|---:|
| Primeira conclusão de uma aula | 10 |
| Conclusão de uma revisão programada elegível | 5 |

Os valores são iniciais e sujeitos à validação.

Cada evento deverá possuir identidade suficiente para impedir recompensas duplicadas.

Não haverá níveis, ranking, conquistas, metas diárias ou streaks nesta entrega.

### MVP11 — Persistência local

Requisitos: RF065–RF066, RF070–RF071, RF073, RF075.

- Armazenamento de progresso;
- Histórico de tentativas;
- Estado dos flashcards;
- Histórico de revisões;
- Eventos de experiência;
- Biblioteca pessoal;
- Preferências;
- Exclusão confirmada de dados;
- Comunicação de falhas de armazenamento.

IndexedDB será utilizado para os dados estruturados.

LocalStorage será utilizado para preferências simples.

A plataforma deverá informar claramente as limitações do armazenamento local.

### MVP12 — Exportação e importação de progresso

Requisitos: RF067–RF070.

- Exportação de backup versionado;
- Validação antes da importação;
- Restauração dos dados;
- Confirmação antes da substituição;
- Preservação do estado existente em caso de falha.

A política inicial será a substituição integral após validação e confirmação.

A mesclagem automática de backups não fará parte do MVP.

### MVP13 — Configurações

Requisitos: RF072–RF076.

- Preferências básicas;
- Seleção de tema visual;
- Informações sobre persistência local;
- Gerenciamento dos dados;
- Acesso à documentação oficial.

### MVP14 — Ecossistema de conteúdos

Requisitos: RF077–RF081.

- Especificação pública e versionada;
- Mecanismo reproduzível de validação;
- Modelo de repositório educacional;
- Documentação para produtores;
- Pelo menos um curso de referência;
- Demonstração de que novos conteúdos podem ser interpretados sem alteração no código da aplicação.

O mecanismo de validação poderá ser disponibilizado separadamente da interface web.

## 6. Consolidação dos requisitos funcionais

### 6.1. Requisitos incluídos no MVP

RF001–RF002, RF004–RF013, RF015–RF031, RF034–RF039, RF041–RF046, RF048–RF052, RF059 e RF064–RF081.

Total: 65 requisitos funcionais.

Esses requisitos representam comportamentos e capacidades agrupados em 14 entregas funcionais, não 65 módulos independentes.

### 6.2. Requisitos adiados

| Requisito | Funcionalidade | Justificativa |
|---|---|---|
| RF003 | Pesquisa e filtros no catálogo | Catálogo inicial reduzido |
| RF014 | Atualizações de conteúdos | Exige política de versionamento mais detalhada |
| RF032 | Simulados personalizados | Questionários básicos validam inicialmente a aprendizagem ativa |
| RF033 | Prática direcionada | Depende de histórico suficiente |
| RF040 | Filtros de flashcards | Sessões básicas são suficientes inicialmente |
| RF047 | Consulta detalhada de revisões | Histórico será armazenado, mas sem interface analítica dedicada |
| RF053 | Análise de erros recorrentes | Evolução das estatísticas |
| RF054 | Histórico visual de atividades | Dados serão preservados para evolução |
| RF055 | Frequência de estudo | Evolução dos indicadores |
| RF056 | Retenção estimada | Depende do algoritmo selecionado |
| RF057 | Domínio estimado | Exige metodologia específica |
| RF058 | Tempo de estudo | Exige critérios de atividade e inatividade |
| RF060 | Níveis de experiência | XP é suficiente para validar a gamificação básica |
| RF061 | Metas individuais | Evolução da gamificação |
| RF062 | Streaks | Exige política de datas e elegibilidade |
| RF063 | Conquistas | Evolução da gamificação |

Total: 16 requisitos funcionais adiados.

Os requisitos adiados permanecem registrados no SRS e poderão ser priorizados posteriormente.

Nenhum requisito originalmente classificado como Must Have no SRS será excluído do MVP nesta proposta.

## 7. Requisitos não funcionais

Os 46 requisitos não funcionais definidos no RA-DOC-003 permanecem como referência de qualidade.

Os 40 requisitos classificados como Must Have deverão ser atendidos nos comportamentos entregues pelo MVP.

Os seis requisitos Should Have permanecerão como objetivos técnicos:

- RNF009 — Extensibilidade da persistência;
- RNF017 — Meta de carregamento inicial;
- RNF018 — Meta de resposta das operações locais;
- RNF020 — Eficiência de cache;
- RNF021 — Responsividade durante operações demoradas;
- RNF042 — Meta de cobertura de testes.

O atendimento às metas deverá ser verificado mediante ambientes e critérios de referência documentados.

Eventuais desvios deverão ser registrados e avaliados antes da publicação.

A segurança, a acessibilidade, a privacidade e a integridade dos dados não poderão ser tratadas como funcionalidades opcionais.

## 8. Escopo da especificação educacional inicial

A especificação deverá permitir representar:

| Elemento | MVP |
|---|---|
| Identificação do conteúdo | Sim |
| Versão da especificação | Sim |
| Versão do conteúdo | Sim |
| Metadados e autoria | Sim |
| Licença | Sim |
| Cursos | Sim |
| Módulos | Sim |
| Aulas | Sim |
| Trilhas internas | Sim |
| Objetivos de aprendizagem | Sim |
| Pré-requisitos | Sim |
| Textos | Sim |
| Imagens | Sim |
| Links | Sim |
| Exemplos de código | Sim |
| Questões de múltipla escolha | Sim |
| Verdadeiro ou falso | Sim |
| Explicações e dicas | Sim |
| Flashcards | Sim |
| Referências bibliográficas | Sim |
| Código executável arbitrário | Não |
| Componentes interativos personalizados | Não |
| Trilhas entre repositórios independentes | Não |

A estrutura dos arquivos, schemas, identificadores e políticas de compatibilidade será definida no RA-DOC-007.

## 9. Conteúdo educacional de referência

O curso de referência aprovado é **Primeiros passos no RepoAcademy**, no repositório planejado `course-repoacademy-guide`. O guia ensina a escolher um repositório público compatível, conferir e confirmar a importação, navegar pelas aulas e gerenciar versões na biblioteca. A leitura introdutória no README orienta o primeiro acesso antes da importação.

O objetivo é validar o uso da plataforma com conteúdo autoral que o estudante pode aplicar no próprio fluxo. O primeiro recorte de M2-D tem dois módulos e quatro aulas teóricas. Os demais tipos de recursos serão exercitados conforme o motor avançar.

Escopo sugerido:

- Dois módulos;
- Quatro aulas;
- Doze questões;
- Doze flashcards;
- Uma trilha de aprendizagem;
- Exemplos de imagens e código;
- Referências bibliográficas;
- Autoria e licença identificadas.

Também deverá existir um segundo repositório mínimo, independente, para validar a importação de novos conteúdos sem alterações no código da aplicação.

Essas quantidades são propostas de validação, não requisitos definitivos da especificação de conteúdos.

## 10. Áreas funcionais da interface

| Área | Responsabilidade |
|---|---|
| Home | Apresentação do projeto |
| Dashboard | Continuidade e acompanhamento |
| Explorar | Catálogo oficial e importação |
| Biblioteca | Conteúdos adicionados |
| Ambiente de estudo | Aulas, trilhas e exercícios |
| Revisões | Flashcards e repetição espaçada |
| Configurações | Preferências, informações e backups |

As estatísticas básicas poderão ser integradas ao dashboard.

A definição das páginas, navegação e componentes definitivos será realizada na etapa de UI/UX.

## 11. Exclusões do MVP

Além das exclusões FE001–FE013 estabelecidas no SRS, não fazem parte desta entrega:

- Pesquisa avançada no catálogo;
- Atualização automática de conteúdos;
- Simulados personalizados;
- Prática adaptativa baseada em erros;
- Estatísticas avançadas;
- Estimativas de domínio;
- Monitoramento de tempo de estudo;
- Níveis e conquistas;
- Metas diárias e streaks;
- Mesclagem automática de backups;
- Notificações push;
- Funcionamento offline completo;
- Execução de código;
- Importação direta de cartões do Anki.

As exclusões adicionais são limitações propostas para o MVP, não necessariamente para toda a V1.

## 12. Regras de negócio

As regras de negócio RN001–RN046 permanecem válidas conforme a aplicabilidade das funcionalidades entregues.

As regras associadas a funcionalidades adiadas deverão ser preservadas documentalmente, mas não exigem implementação antecipada dessas funcionalidades.

Não deverão ser introduzidos comportamentos que contrariem regras aprovadas.

## 13. Priorização e dependências

| Entrega | Valor | Esforço relativo | Risco técnico | Dependência principal |
|---|---|---|---|---|
| MVP01 — Acesso | Alto | Baixo | Baixo | Fundação |
| MVP02 — Catálogo | Alto | Baixo | Médio | Especificação |
| MVP03 — Importação | Alto | Médio | Alto | Motor de conteúdos |
| MVP04 — Motor de conteúdos | Crítico | Alto | Alto | Especificação |
| MVP05 — Trilhas | Crítico | Médio | Médio | Motor de conteúdos |
| MVP06 — Exercícios | Alto | Médio | Médio | Conteúdos e persistência |
| MVP07 — Flashcards | Crítico | Médio | Médio | Conteúdos e persistência |
| MVP08 — Repetição espaçada | Crítico | Alto | Alto | Flashcards |
| MVP09 — Progresso | Alto | Médio | Médio | Aprendizagem e persistência |
| MVP10 — Gamificação | Médio | Baixo | Médio | Eventos de aprendizagem |
| MVP11 — Persistência | Crítico | Alto | Alto | Modelagem de dados |
| MVP12 — Backups | Alto | Médio | Alto | Persistência |
| MVP13 — Configurações | Médio | Baixo | Baixo | Fundação e persistência |
| MVP14 — Ecossistema | Crítico | Médio | Alto | Especificação |

As classificações são estimativas qualitativas preliminares.

O esforço será dimensionado após a arquitetura e a decomposição das entregas em atividades.

## 14. Critérios de aceitação do MVP

| ID | Critério |
|---|---|
| AMVP001 | Um estudante consegue acessar a aplicação sem cadastro. |
| AMVP002 | O catálogo apresenta pelo menos um conteúdo de referência válido. |
| AMVP003 | Um segundo repositório compatível pode ser importado sem alteração no código da aplicação. |
| AMVP004 | Conteúdos inválidos são rejeitados com mensagens compreensíveis. |
| AMVP005 | O estudante consegue percorrer uma trilha completa. |
| AMVP006 | Questões são corrigidas de acordo com os gabaritos definidos. |
| AMVP007 | Tentativas anteriores permanecem registradas. |
| AMVP008 | Flashcards podem ser estudados e avaliados. |
| AMVP009 | O algoritmo calcula e preserva os próximos agendamentos. |
| AMVP010 | Revisões vencidas aparecem na fila correspondente. |
| AMVP011 | O progresso permanece disponível após reabrir o navegador, desde que o armazenamento seja preservado. |
| AMVP012 | O dashboard apresenta indicadores consistentes com os dados registrados. |
| AMVP013 | Eventos duplicados não geram recompensas duplicadas. |
| AMVP014 | Um backup válido permite restaurar os dados em outro perfil de navegador. |
| AMVP015 | Backups inválidos não alteram os dados existentes. |
| AMVP016 | Conteúdos externos não conseguem executar scripts arbitrários na aplicação; player YouTube controlado por provedor autorizado e ação explícita não permite frames arbitrários, nem envia dados de aprendizagem. |
| AMVP017 | Os fluxos essenciais são utilizáveis em dispositivos móveis e computadores. |
| AMVP018 | A especificação e as instruções de criação de conteúdos estão documentadas. |
| AMVP019 | Os fluxos críticos possuem testes automatizados executados com sucesso. |
| AMVP020 | O MVP está disponibilizado publicamente como versão beta identificada. |

Esses critérios complementam os critérios CA001–CA037 do SRS.

Critérios associados a funcionalidades adiadas serão retomados quando essas funcionalidades forem selecionadas para implementação.

## 15. Rastreabilidade com os critérios de sucesso do TAP

| Critério original | Cobertura proposta |
|---|---|
| CS01 — Acesso público | MVP |
| CS02 — Conteúdo de referência | MVP |
| CS03 — Independência do conteúdo | MVP |
| CS04 — Trilha completa | MVP |
| CS05 — Exercícios | MVP |
| CS06 — Revisões adaptativas | MVP |
| CS07 — Persistência | MVP |
| CS08 — Portabilidade | MVP |
| CS09 — Responsividade | MVP |
| CS10 — Testes automatizados | MVP |
| CS11 — Documentação | MVP, consolidada na V1.0 |
| CS12 — Release pública | V1.0 estável |

Nenhum critério de sucesso do Termo de Abertura será eliminado.

A publicação beta do MVP antecederá a validação final da V1.0.

## 16. Validação com estudantes

Propõe-se realizar uma avaliação inicial com três a cinco participantes voluntários.

Cada participante deverá executar uma sequência de tarefas:

1. Acessar a plataforma.
2. Adicionar um conteúdo.
3. Iniciar uma trilha.
4. Concluir uma aula.
5. Responder questões.
6. Estudar flashcards.
7. Consultar o agendamento das revisões.
8. Retomar uma sessão anterior.
9. Consultar seu desempenho.
10. Exportar e restaurar um backup.

Deverão ser observadas dificuldades, erros, clareza das informações e facilidade de navegação.

A avaliação terá caráter exploratório e qualitativo.

Esse número de participantes não será utilizado para sustentar conclusões estatísticas sobre toda a população de estudantes.

## 17. Estratégia de implementação incremental

| Marco | Entrega principal |
|---|---|
| M0 | Planejamento |
| M1 | Fundação técnica |
| M2 | Especificação e motor de conteúdos |
| M3 | Aprendizagem guiada |
| M4 | Exercícios |
| M5 | Flashcards e repetição espaçada |
| M6 | Progresso e estatísticas básicas |
| M7 | Gamificação básica |
| M8 | Portabilidade |
| M9 | Validação, segurança e qualidade |
| M10 | Publicação da versão estável |

A PoC deverá ser desenvolvida durante os primeiros incrementos técnicos, após a conclusão do planejamento pertinente.

A persistência deverá ser introduzida desde os primeiros fluxos de aprendizagem, e os testes e controles de segurança deverão acompanhar todas as etapas.

A publicação do beta público encerra M9 após a validação e a autorização previstas no [RA-DOC-014](13-RELEASE-STRATEGY.md). A V1.0 estável corresponde a M10.

O cronograma detalhado será definido no RA-DOC-012.

## 18. Controle de escopo

Novas funcionalidades deverão ser avaliadas considerando:

- Alinhamento com os objetivos do produto;
- Valor para o estudante;
- Dependências;
- Esforço;
- Riscos;
- Impacto arquitetural;
- Impacto na segurança;
- Impacto no cronograma;
- Necessidade para validar as hipóteses do MVP.

A inclusão de novas funcionalidades relevantes dependerá de aprovação do responsável pelo projeto.

Requisitos adiados deverão permanecer registrados para avaliação posterior.

## 19. Definition of Done do MVP

O MVP somente poderá ser considerado concluído quando:

- As entregas selecionadas estiverem implementadas;
- Os critérios de aceitação aplicáveis estiverem atendidos;
- Os fluxos críticos estiverem testados;
- A integridade dos dados tiver sido validada;
- Os riscos críticos estiverem tratados;
- A documentação estiver atualizada;
- O curso de referência estiver disponível;
- A importação independente estiver validada;
- O licenciamento estiver definido;
- A aplicação estiver publicada como beta;
- As limitações conhecidas estiverem documentadas;
- O responsável tiver aprovado a entrega.

## 20. Aprovação

| Campo | Informação |
|---|---|
| Responsável | Idealizador do RepoAcademy |
| Status | Aprovado integralmente |
| Versão aprovada | 1.2.0 |
| Data da aprovação | 10/12/2026 |

### Registro das dez decisões aprovadas

1. Separação das entregas em PoC, MVP beta e V1.0 estável.
2. Inclusão de 65 requisitos funcionais no MVP e adiamento de 16.
3. Manutenção de todos os requisitos Must Have aprovados no SRS.
4. Gamificação inicial limitada ao XP, sem níveis, metas ou streaks.
5. Pontuação inicial de 10 XP por primeira conclusão de aula e 5 XP por revisão elegível.
6. Questionários com correção após confirmação de cada questão.
7. Estatísticas básicas integradas ao dashboard.
8. Primeiros passos no RepoAcademy como curso de referência, por revisão aprovada em 10/12/2026.
9. Segundo repositório mínimo para validar a independência dos conteúdos.
10. Avaliação exploratória com três a cinco participantes voluntários.

A revisão preserva as condições de validação, os 65 requisitos funcionais selecionados, as 14 entregas e os 20 critérios de aceitação do MVP.

## 21. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 05/12/2026 | Elaboração da proposta inicial do escopo do MVP. |
| 1.0.0 | 05/12/2026 | Aprovação integral pelo idealizador, registro das dez decisões e atualização do controle documental. |
| 1.1.0 | 06/12/2026 | Mudança de escopo aprovada: vídeo incorporado YouTube em MVP04, com restrições e critérios RF013/CA007/AMVP016; contagem de RF e entregas preservada. |
| 1.1.1 | 08/12/2026 | Alinha as seções 4.2 e 17 ao AMVP020 e à estratégia de releases aprovada. |
| 1.2.0 | 10/12/2026 | Idealizador aprovou Primeiros passos no RepoAcademy como curso de referência em lugar de Redes de Computadores. Preservados os requisitos, critérios de aceitação e o segundo conteúdo independente. |
