# RepoAcademy — Especificação de Casos de Uso

## 1. Controle do documento

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-005 |
| Versão | 1.1.0 |
| Data | 06/12/2026 |
| Status | Revisão aprovada em 06/12/2026 |
| Fase | M0.5 — Casos de Uso |
| Arquivo | docs/04-USE-CASES.md |
| Referências | RA-DOC-001/002 v1.0.0; RA-DOC-003/004 v1.1.0 |

## 2. Objetivo

Especificar as interações entre os atores e o ecossistema RepoAcademy, detalhando os comportamentos necessários para atender aos requisitos e ao escopo aprovado do MVP.

Os casos de uso deverão orientar a arquitetura, a modelagem de dados, o design de interfaces, a implementação e os testes.

## 3. Atores

| ID | Ator | Classificação |
|---|---|---|
| AT01 | Visitante | Ator humano |
| AT02 | Estudante | Ator humano |
| AT03 | Produtor de conteúdo | Ator humano |
| AT04 | Mantenedor | Ator humano |
| AT05 | GitHub | Sistema externo |

Os atores representam papéis, não contas de usuário.

IndexedDB, LocalStorage, mecanismos de validação e algoritmos de repetição espaçada são componentes internos do sistema, não atores externos.

## 4. Convenções

Cada caso de uso deverá possuir:

- Identificador estável;
- Objetivo;
- Atores;
- Precondições;
- Gatilho;
- Fluxo principal;
- Fluxos alternativos;
- Exceções;
- Pós-condições;
- Rastreabilidade.

Os casos UC001–UC014 representam interações com a aplicação web.

Os casos UC015–UC018 representam interações e processos do ecossistema de conteúdos, que poderão ocorrer mediante documentação, ferramentas de validação e operações no GitHub.

### 4.1. Diagramas de casos de uso

- [Aplicação web — PlantUML](diagrams/use-cases/web.puml)
- [Ecossistema de conteúdos — PlantUML](diagrams/use-cases/content-ecosystem.puml)

Os diagramas representam associações de atores e limites conceituais, não decisões de arquitetura física. GitHub participa apenas da obtenção de conteúdos e das atividades externas pertinentes. Produtores e mantenedores não possuem acesso privilegiado aos dados individuais do estudante. Quando utilizam a aplicação para testar conteúdos, assumem o papel de estudante ou visitante.

## 5. Condições transversais

Aplicáveis a todos os casos de uso pertinentes:

| ID | Condição |
|---|---|
| CT001 | A aplicação não deverá exigir autenticação. |
| CT002 | Operações de estudo deverão ser executadas localmente. |
| CT003 | Conteúdos externos deverão ser tratados como não confiáveis. |
| CT004 | Operações não poderão ser apresentadas como concluídas antes da confirmação da persistência necessária. |
| CT005 | Falhas não deverão corromper dados anteriormente persistidos. |
| CT006 | Operações destrutivas deverão exigir confirmação explícita. |
| CT007 | Dados de aprendizagem não deverão ser enviados automaticamente a serviços remotos. |
| CT008 | Mensagens de erro deverão informar o problema e, quando possível, uma ação corretiva. |
| CT009 | Identificadores dos conteúdos deverão ser preservados e contextualizados. |
| CT010 | Os fluxos essenciais deverão respeitar os requisitos de acessibilidade e responsividade. |

Requisitos de persistência RF065–RF066 e tratamento de falhas RF070 são transversais aos casos de uso que consultam ou modificam dados locais.

## 6. Casos de uso — Descoberta e organização

### UC001 — Acessar a plataforma

**Objetivo:** permitir a utilização do RepoAcademy sem cadastro.

**Atores:** AT01, AT02.

**Precondição:** navegador compatível.

**Gatilho:** acesso à aplicação.

**Fluxo principal:**

1. O ator acessa a aplicação.
2. O sistema inicializa seus recursos.
3. O sistema verifica a existência de dados locais.
4. O sistema carrega as preferências e o estado disponível.
5. O sistema apresenta a interface inicial.
6. O ator pode explorar conteúdos ou continuar seus estudos.

**Fluxos alternativos:**

- FA01 — Primeiro acesso: inicializar um estado vazio.
- FA02 — Estudante recorrente: recuperar o estado anteriormente persistido.

**Exceções:**

- EX01 — Armazenamento indisponível: informar a limitação e não prometer persistência.
- EX02 — Dados locais incompatíveis ou corrompidos: informar o problema sem sobrescrevê-los automaticamente.

**Pós-condição:** aplicação disponível para utilização ou limitação informada.

**Rastreabilidade:** MVP01, MVP11; RF001, RF066, RF070, RF075; RN039–RN040; CA001, CA023, CA028; AMVP001, AMVP011.

### UC002 — Explorar catálogo oficial

**Objetivo:** descobrir conteúdos educacionais selecionados pelo RepoAcademy.

**Atores:** AT01, AT02.

**Ator secundário:** AT05, quando necessário para obtenção de dados.

**Precondição:** aplicação inicializada.

**Gatilho:** abertura da área de exploração.

**Fluxo principal:**

1. O ator acessa o catálogo.
2. O sistema obtém os registros disponíveis.
3. O sistema apresenta os conteúdos selecionados.
4. O ator seleciona um conteúdo.
5. O sistema apresenta descrição, objetivos, autoria, dificuldade, pré-requisitos e licença, quando aplicáveis.
6. O ator pode iniciar a importação.

**Fluxos alternativos:**

- FA01 — Catálogo vazio: informar a ausência de conteúdos e disponibilizar a importação independente.
- FA02 — Conteúdo já adicionado: indicar sua disponibilidade na biblioteca.
- FA03 — Dados válidos previamente armazenados: reutilizá-los quando possível.

**Exceções:**

- EX01 — Catálogo indisponível: informar falha e permitir nova tentativa.
- EX02 — Registro inválido: não apresentá-lo como conteúdo oficial válido.

**Pós-condição:** informações do conteúdo apresentadas sem alteração automática dos dados de aprendizagem.

**Rastreabilidade:** MVP02; RF002, RF004, RF015; RN001, RN007–RN009; CA002, CA003; AMVP002.

### UC003 — Importar conteúdo educacional

**Objetivo:** adicionar um repositório público compatível à biblioteca pessoal.

**Ator principal:** AT02.

**Ator secundário:** AT05.

**Precondição:** aplicação inicializada.

**Gatilho:** seleção de um conteúdo do catálogo ou indicação de um repositório GitHub.

**Fluxo principal:**

1. O estudante informa ou seleciona a origem do conteúdo.
2. O sistema identifica o repositório e a referência de versão.
3. O sistema obtém o manifesto.
4. O sistema verifica a versão da especificação.
5. O sistema valida a estrutura e os recursos necessários.
6. O sistema verifica a identidade do conteúdo.
7. O sistema apresenta os metadados relevantes.
8. O estudante confirma a adição.
9. O sistema registra o conteúdo na biblioteca local.
10. O sistema confirma a importação.

**Fluxos alternativos:**

- FA01 — Conteúdo e versão já adicionados: abrir o registro existente, sem duplicação.
- FA02 — Conteúdo previamente removido: restaurar sua associação à biblioteca, preservando o histórico compatível.
- FA03 — Conteúdo disponível em cache válido: reutilizar os recursos compatíveis.
- FA04 — Outra versão do conteúdo: informar a diferença e não substituir automaticamente os dados existentes.

**Exceções:**

- EX01 — Repositório inexistente, privado ou inacessível.
- EX02 — Manifesto ausente ou inválido.
- EX03 — Versão da especificação incompatível.
- EX04 — Recursos obrigatórios ausentes.
- EX05 — Limites de importação excedidos ou conteúdo não permitido.
- EX06 — Falha de rede ou limite de requisições.
- EX07 — Falha de armazenamento.

Em qualquer exceção, o sistema deverá preservar o estado anteriormente válido e comunicar a falha.

**Pós-condição de sucesso:** conteúdo válido disponível na biblioteca.

**Pós-condição de falha:** dados existentes preservados, sem importação parcial apresentada como concluída.

**Rastreabilidade:** MVP03, MVP04, MVP11, MVP14; RF005–RF006, RF008–RF012, RF015, RF065, RF070, RF077; RN001–RN009; CA003–CA006, CA029, CA032, CA034; AMVP003–AMVP004, AMVP016.

### UC004 — Gerenciar biblioteca pessoal

**Objetivo:** consultar e organizar os conteúdos adicionados.

**Ator:** AT02.

**Precondição:** aplicação inicializada.

**Gatilho:** abertura da biblioteca.

**Fluxo principal:**

1. O estudante acessa a biblioteca.
2. O sistema recupera os conteúdos adicionados.
3. O sistema apresenta seus estados de aprendizagem.
4. O estudante seleciona um conteúdo.
5. O sistema disponibiliza o acesso à respectiva estrutura educacional.

**Fluxos alternativos:**

- FA01 — Biblioteca vazia: orientar a exploração do catálogo ou importação.
- FA02 — Remoção: informar que o histórico será preservado e solicitar confirmação.
- FA03 — Readição: executar UC003, reutilizando os registros compatíveis.

**Exceções:**

- EX01 — Conteúdo indisponível: informar a limitação sem apagar o histórico.
- EX02 — Falha ao salvar alterações: preservar o estado anterior.

**Pós-condição:** biblioteca atualizada conforme as ações confirmadas.

**Rastreabilidade:** MVP03, MVP11; RF006–RF007, RF050, RF065, RF070; RN006, RN045–RN046; CA006, CA023.

## 7. Casos de uso — Aprendizagem

### UC005 — Estudar e retomar uma trilha

**Objetivo:** percorrer uma sequência de aprendizagem e retomar os estudos posteriormente.

**Ator principal:** AT02.

**Ator secundário:** AT05, quando necessário para obtenção de materiais.

**Precondição:** conteúdo válido adicionado à biblioteca.

**Gatilho:** abertura de um curso ou retomada de estudos.

**Fluxo principal:**

1. O estudante seleciona um conteúdo.
2. O sistema apresenta cursos, módulos, aulas e sequência recomendada.
3. O estudante consulta objetivos e pré-requisitos.
4. O estudante seleciona uma aula.
5. O sistema apresenta seus materiais de maneira segura.
6. O estudante navega entre as unidades disponíveis.
7. O sistema registra a posição de estudo.
8. O estudante pode iniciar exercícios, estudar flashcards ou concluir a aula.

**Fluxos alternativos:**

- FA01 — Retomada: abrir a última posição registrada.
- FA02 — Aula fora da sequência recomendada: permitir o acesso.
- FA03 — Aula anteriormente concluída: permitir nova consulta.
- FA04 — Videoaula YouTube: apresentar metadados e aviso; carregar player autorizado somente por ação explícita, oferecer link externo seguro; reprodução não conclui aula nem gera XP.

**Exceções:**

- EX01 — Material indisponível: informar a falha e permitir nova tentativa; para vídeo, oferecer link original e preservar os demais recursos.
- EX02 — Recurso não autorizado: impedir sua execução ou utilização insegura.
- EX03 — Falha de persistência: informar que a posição atual não foi salva.

**Pós-condição:** conteúdo apresentado e última posição registrada quando a persistência estiver disponível.

**Rastreabilidade:** MVP04, MVP05, MVP11; RF013, RF015–RF018, RF020–RF022, RF065–RF066; RN002–RN004, RN014–RN016; CA007, CA009, CA011; AMVP005, AMVP011, AMVP016.

### UC006 — Concluir aula

**Objetivo:** registrar a conclusão de uma unidade de aprendizagem.

**Ator:** AT02.

**Precondição:** aula válida disponível.

**Gatilho:** ação explícita de conclusão.

**Fluxo principal:**

1. O estudante solicita a conclusão da aula.
2. O sistema verifica a identidade da aula e seu estado atual.
3. O sistema registra a conclusão.
4. O sistema atualiza os indicadores de progresso.
5. O sistema verifica a elegibilidade para recompensa.
6. Quando elegível, o sistema registra 10 XP pela primeira conclusão.
7. O sistema persiste as alterações.
8. O sistema apresenta a confirmação e a continuidade recomendada.

**Fluxos alternativos:**

- FA01 — Aula já concluída: manter a conclusão sem nova recompensa equivalente.
- FA02 — Última aula da trilha: apresentar a conclusão da sequência correspondente.

**Exceções:**

- EX01 — Evento duplicado: impedir duplicação da conclusão e do XP.
- EX02 — Falha de armazenamento: não confirmar a operação como concluída.

**Pós-condição:** conclusão, progresso e recompensa elegível registrados de forma consistente.

A conclusão da aula não comprova domínio do conteúdo nem elimina revisões futuras.

**Rastreabilidade:** MVP05, MVP09–MVP11; RF019, RF048–RF050, RF059, RF064–RF065, RF070; RN010–RN016, RN032–RN035, RN037; CA010, CA020, CA022, CA023; AMVP005, AMVP011–AMVP013.

### UC007 — Resolver questionário

**Objetivo:** praticar conhecimentos por meio de questões interativas.

**Ator:** AT02.

**Precondição:** atividade válida disponível.

**Gatilho:** início ou retomada de um questionário.

**Fluxo principal:**

1. O estudante seleciona uma atividade.
2. O sistema apresenta uma questão sem revelar sua resposta correta.
3. O estudante seleciona uma alternativa ou resposta.
4. O estudante confirma a resposta.
5. O sistema realiza a correção conforme o gabarito.
6. O sistema registra a tentativa.
7. O sistema apresenta o resultado e a explicação, quando disponível.
8. O estudante avança para outra questão.
9. Ao concluir a atividade, o sistema apresenta os resultados consolidados.
10. O estudante pode repetir a atividade.

**Fluxos alternativos:**

- FA01 — Questão de verdadeiro ou falso: apresentar as opções correspondentes.
- FA02 — Alteração antes da confirmação: permitir modificar a seleção.
- FA03 — Dica disponível: permitir sua consulta.
- FA04 — Interrupção: preservar a posição e as tentativas confirmadas; recuperar o estado não confirmado quando disponível.
- FA05 — Nova tentativa: registrar os novos resultados separadamente dos anteriores.

**Exceções:**

- EX01 — Questão inválida ou sem gabarito válido: impedir correção incorreta e informar o problema.
- EX02 — Confirmação duplicada: impedir duplicação da mesma tentativa.
- EX03 — Falha de persistência: informar a falha, sem declarar o registro como salvo.

**Pós-condição:** tentativas confirmadas preservadas e desempenho atualizado.

Respostas não confirmadas não integrarão as estatísticas.

**Rastreabilidade:** MVP06, MVP09, MVP11; RF021, RF023–RF031, RF052, RF065–RF066, RF070; RN017–RN021, RN023; CA011–CA014, CA020, CA023; AMVP006–AMVP007.

### UC008 — Estudar novos flashcards

**Objetivo:** iniciar a aprendizagem de cartões ainda não avaliados.

**Ator:** AT02.

**Precondição:** conteúdo válido com flashcards disponíveis.

**Gatilho:** início de uma sessão de novos cartões.

**Fluxo principal:**

1. O estudante inicia a sessão.
2. O sistema seleciona um cartão ainda não estudado.
3. O sistema apresenta somente sua frente.
4. O estudante tenta recordar a resposta.
5. O estudante solicita a revelação.
6. O sistema apresenta a resposta.
7. O estudante classifica sua capacidade de recordar.
8. O sistema registra a avaliação.
9. O algoritmo calcula o agendamento inicial.
10. O sistema persiste o estado do cartão.
11. O estudante pode continuar ou encerrar a sessão.

**Fluxos alternativos:**

- FA01 — Ausência de novos cartões: informar que não há cartões disponíveis nessa modalidade.
- FA02 — Interrupção antes da avaliação: não alterar o agendamento do cartão.
- FA03 — Cartão já estudado: não tratá-lo novamente como novo.

**Exceções:**

- EX01 — Cartão inválido: impedir sua utilização.
- EX02 — Falha no cálculo ou na persistência: preservar o último estado confirmado.

**Pós-condição:** cartões avaliados possuem histórico e agendamento válido.

O primeiro estudo de um cartão não será recompensado automaticamente como revisão programada.

**Rastreabilidade:** MVP07, MVP08, MVP11; RF034–RF039, RF041, RF044–RF045, RF065, RF070; RN024–RN030, RN032–RN034; CA016–CA019, CA023; AMVP008–AMVP009.

### UC009 — Realizar revisões programadas

**Objetivo:** revisar conhecimentos conforme os agendamentos adaptativos.

**Ator:** AT02.

**Precondição:** existência de cartões anteriormente avaliados.

**Gatilho:** abertura de uma sessão de revisão.

**Fluxo principal:**

1. O sistema consulta os agendamentos persistidos.
2. O sistema identifica os cartões com revisão vencida ou prevista para o momento atual.
3. O sistema apresenta as quantidades de revisões pendentes e futuras.
4. O estudante inicia a sessão.
5. O sistema apresenta a frente de um cartão pendente.
6. O estudante tenta recordar a resposta.
7. O estudante revela a resposta e informa sua avaliação.
8. O algoritmo calcula o próximo agendamento.
9. O sistema registra a revisão e atualiza o estado do cartão.
10. O sistema registra 5 XP quando a revisão atender aos critérios de elegibilidade.
11. O sistema persiste as alterações.
12. O sistema atualiza a fila e apresenta o próximo cartão, quando disponível.

**Fluxos alternativos:**

- FA01 — Nenhuma revisão pendente: informar o estado e as revisões futuras.
- FA02 — Interrupção antes da avaliação: preservar o agendamento existente.
- FA03 — Curso concluído: manter seus cartões no ciclo de revisão.
- FA04 — Sessão encerrada: conservar as revisões já confirmadas e as demais pendências.

**Exceções:**

- EX01 — Cartão de origem indisponível: informar o problema sem apagar o histórico.
- EX02 — Evento duplicado: impedir registros ou recompensas duplicadas.
- EX03 — Falha de cálculo ou persistência: não confirmar a revisão como concluída.

**Pós-condição:** revisões confirmadas, próximos agendamentos e recompensas elegíveis registrados.

A ordem definitiva da fila e a elegibilidade detalhada do XP serão refinadas com o algoritmo escolhido.

**Rastreabilidade:** MVP07–MVP11; RF034–RF038, RF041–RF046, RF059, RF064–RF065, RF070; RN014, RN024–RN035, RN037; CA016–CA019, CA022–CA023; AMVP008–AMVP011, AMVP013.

## 8. Casos de uso — Acompanhamento

### UC010 — Consultar dashboard

**Objetivo:** acompanhar o estado individual de aprendizagem.

**Ator:** AT02.

**Precondição:** aplicação inicializada.

**Gatilho:** abertura do dashboard.

**Fluxo principal:**

1. O sistema recupera os registros locais disponíveis.
2. O sistema identifica conteúdos iniciados, concluídos e não iniciados.
3. O sistema calcula o progresso por aula, módulo, curso e trilha.
4. O sistema calcula a taxa de acertos.
5. O sistema identifica revisões pendentes e futuras.
6. O sistema calcula a experiência acumulada.
7. O sistema apresenta a última posição de estudo.
8. O estudante pode retomar os estudos ou iniciar uma revisão.

**Fluxos alternativos:**

- FA01 — Ausência de tentativas: apresentar desempenho como não disponível.
- FA02 — Ausência de unidades obrigatórias: apresentar progresso como não aplicável.
- FA03 — Primeiro acesso: apresentar orientações para começar.
- FA04 — Ausência de revisões: apresentar o estado correspondente.

**Exceções:**

- EX01 — Falha de leitura local: informar a indisponibilidade, evitando apresentar valores fictícios.

**Pós-condição:** indicadores apresentados sem modificar os registros de aprendizagem.

O dashboard não apresentará XP, conclusão ou taxa de acertos como certificação de domínio.

**Rastreabilidade:** MVP08–MVP11; RF020, RF046, RF048–RF052, RF064–RF066; RN011–RN015, RN017–RN020, RN028, RN037; CA020, CA022–CA023; AMVP010–AMVP013.

## 9. Casos de uso — Dados e autonomia

### UC011 — Exportar backup

**Objetivo:** gerar uma representação portátil dos dados de aprendizagem.

**Ator:** AT02.

**Precondição:** acesso aos registros locais.

**Gatilho:** solicitação de exportação.

**Fluxo principal:**

1. O estudante solicita a exportação.
2. O sistema recupera os dados individuais.
3. O sistema organiza os registros segundo o contrato de backup.
4. O sistema inclui a identificação da versão do formato.
5. O sistema gera o arquivo.
6. O sistema disponibiliza o arquivo para download.

**Fluxos alternativos:**

- FA01 — Estado inicial sem atividades: informar a situação e permitir a exportação de um estado vazio válido.

**Exceções:**

- EX01 — Falha de leitura ou geração: informar que o backup não foi produzido.

**Pós-condição:** arquivo de backup disponibilizado sem modificar os dados existentes.

O backup deverá representar a biblioteca, progresso, tentativas, flashcards, revisões, agendamentos, XP e preferências aplicáveis. A inclusão de arquivos educacionais armazenados em cache será definida na modelagem de dados.

**Rastreabilidade:** MVP11–MVP12; RF065, RF067, RF070; RN039–RN041, RN044; CA024; AMVP014.

### UC012 — Restaurar backup

**Objetivo:** recuperar dados a partir de um arquivo compatível.

**Ator:** AT02.

**Precondição:** arquivo de backup disponível.

**Gatilho:** seleção de um arquivo para restauração.

**Fluxo principal:**

1. O estudante seleciona o arquivo.
2. O sistema verifica seu formato e versão.
3. O sistema valida sua estrutura, integridade e relações internas.
4. O sistema informa que os dados atuais serão substituídos.
5. O sistema oferece a possibilidade de exportar o estado atual.
6. O estudante confirma explicitamente a substituição.
7. O sistema executa a restauração.
8. O sistema confirma a conclusão somente após a persistência bem-sucedida.
9. O sistema atualiza os indicadores e o estado da aplicação.

**Fluxos alternativos:**

- FA01 — Cancelamento: preservar integralmente os dados atuais.
- FA02 — Outro dispositivo ou perfil de navegador: restaurar o estado representado no arquivo, sem exigir cadastro.
- FA03 — Conteúdo de origem indisponível: preservar os registros válidos e comunicar a indisponibilidade dos materiais.

**Exceções:**

- EX01 — Arquivo inválido, incompleto ou incompatível: rejeitar antes da substituição.
- EX02 — Relações internas inválidas: rejeitar o arquivo.
- EX03 — Falha de armazenamento: preservar ou recuperar o estado anterior.

**Pós-condição de sucesso:** dados anteriores substituídos pelo estado validado do backup.

**Pós-condição de falha:** estado anterior preservado, sem restauração parcial apresentada como concluída.

A mesclagem de backups permanece fora do MVP. O mecanismo de consistência entre IndexedDB e LocalStorage será definido na arquitetura e na modelagem de dados.

**Rastreabilidade:** MVP11–MVP12; RF065–RF070; RN039–RN044; CA024–CA025, CA034; AMVP014–AMVP015.

### UC013 — Excluir dados pessoais de estudo

**Objetivo:** permitir ao estudante remover definitivamente seus dados individuais.

**Ator:** AT02.

**Precondição:** acesso às configurações.

**Gatilho:** solicitação de exclusão.

**Fluxo principal:**

1. O estudante seleciona a operação de exclusão.
2. O sistema informa quais dados serão removidos e as consequências.
3. O sistema oferece a exportação de um backup.
4. O estudante confirma explicitamente a operação.
5. O sistema remove os registros individuais correspondentes.
6. O sistema atualiza a interface para o estado resultante.
7. O sistema informa a conclusão.

**Fluxos alternativos:**

- FA01 — Cancelamento: preservar os dados.
- FA02 — Exportação antes da exclusão: executar UC011 e retornar ao fluxo.

**Exceções:**

- EX01 — Falha de exclusão: informar a falha e o estado efetivo dos dados, sem afirmar que todos foram removidos.

**Pós-condição:** dados individuais abrangidos pela confirmação removidos.

A exclusão definitiva é distinta da simples remoção de um conteúdo da biblioteca.

O comportamento referente às preferências, aos caches e a outras abas abertas deverá ser detalhado na modelagem de dados.

**Rastreabilidade:** MVP11, MVP13; RF070–RF071, RF075; RN039, RN045–RN046; CA026, CA034.

### UC014 — Gerenciar configurações

**Objetivo:** configurar preferências e consultar informações da aplicação.

**Atores:** AT01, AT02.

**Precondição:** aplicação inicializada.

**Gatilho:** abertura das configurações.

**Fluxo principal:**

1. O ator acessa as configurações.
2. O sistema apresenta as preferências disponíveis.
3. O ator seleciona uma preferência, como o tema visual.
4. O sistema aplica a alteração.
5. O sistema persiste a preferência.
6. O sistema disponibiliza informações sobre armazenamento local.
7. O ator pode consultar a documentação e os canais oficiais.

**Fluxos alternativos:**

- FA01 — Gerenciamento dos dados: iniciar UC011, UC012 ou UC013.
- FA02 — Ausência de preferências registradas: utilizar os valores padrão.

**Exceções:**

- EX01 — Falha de persistência: informar que a preferência não foi salva permanentemente.

**Pós-condição:** preferências aplicadas e persistidas quando possível.

**Rastreabilidade:** MVP11, MVP13; RF070–RF076; RN039–RN040; CA027–CA028.

## 10. Casos de uso — Ecossistema de conteúdos

### UC015 — Consultar especificação e modelo

**Objetivo:** compreender o contrato necessário para produzir conteúdo compatível.

**Atores:** AT03, AT04; demais interessados poderão consultar a documentação.

**Precondição:** especificação publicada.

**Gatilho:** intenção de produzir ou manter um repositório educacional.

**Fluxo principal:**

1. O ator acessa a especificação oficial.
2. O ator identifica a versão suportada.
3. O ator consulta a estrutura, os formatos e as regras aplicáveis.
4. O ator consulta os exemplos e o modelo de repositório.
5. O ator identifica os requisitos de autoria e licenciamento.

**Exceção:**

- EX01 — Documentação ou modelo incompatível com a versão pretendida: identificar a divergência antes de utilizá-los.

**Pós-condição:** informações necessárias à produção de conteúdo disponíveis.

**Rastreabilidade:** MVP14; RF076, RF078, RF080; RN001–RN005, RN009; CA028–CA030; AMVP018.

### UC016 — Validar repositório educacional

**Objetivo:** verificar a conformidade técnica de um conteúdo.

**Atores principais:** AT03, AT04.

**Ator secundário:** AT05, quando a origem for um repositório remoto.

**Precondição:** conteúdo disponível para inspeção.

**Gatilho:** solicitação de validação.

**Fluxo principal:**

1. O ator disponibiliza o conteúdo ao mecanismo de validação.
2. O mecanismo identifica o manifesto.
3. O mecanismo verifica a versão da especificação.
4. O mecanismo valida os elementos obrigatórios.
5. O mecanismo verifica referências, identificadores e restrições aplicáveis.
6. O mecanismo informa o resultado da validação.
7. O ator consulta eventuais problemas.

**Fluxos alternativos:**

- FA01 — Conteúdo inválido: apresentar os erros identificados para correção.
- FA02 — Conteúdo corrigido: permitir uma nova validação.

**Exceções:**

- EX01 — Arquivos inacessíveis.
- EX02 — Versão incompatível.
- EX03 — Limites ou restrições de segurança violados.

**Pós-condição:** resultado reproduzível da validação técnica.

A validação técnica não implica aprovação educacional, licenciamento adequado ou inclusão automática no catálogo.

**Rastreabilidade:** MVP04, MVP14; RF008–RF011, RF077–RF079; RN001–RN005, RN009; CA004–CA005, CA029, CA032; AMVP004, AMVP016, AMVP018.

### UC017 — Publicar conteúdo educacional

**Objetivo:** disponibilizar um repositório educacional independente da aplicação.

**Ator principal:** AT03.

**Ator secundário:** AT05.

**Precondições:** conteúdo produzido, licença definida e especificação identificada.

**Gatilho:** intenção de disponibilizar o conteúdo.

**Fluxo principal:**

1. O produtor organiza seu conteúdo conforme a especificação.
2. O produtor identifica autoria, licença e versão.
3. O produtor executa UC016.
4. O produtor corrige eventuais problemas.
5. O produtor publica o conteúdo em um repositório público.
6. O produtor verifica sua importação mediante UC003.
7. O produtor verifica a apresentação dos materiais e atividades.

**Fluxos alternativos:**

- FA01 — Utilização do modelo oficial: consultar UC015.
- FA02 — Interesse em integrar o catálogo: solicitar avaliação conforme UC018.

**Exceções:**

- EX01 — Conteúdo inválido ou licença inadequada: não concluir o processo como publicação compatível.

**Pós-condição:** conteúdo público disponível para importação independente.

A publicação ocorrerá no ambiente de autoria, inicialmente o GitHub, e não exigirá um editor ou painel administrativo na aplicação web.

**Rastreabilidade:** MVP14; RF077–RF081; RN001–RN006, RN008–RN009; CA029–CA030; AMVP003, AMVP018.

### UC018 — Realizar curadoria do catálogo

**Objetivo:** selecionar conteúdos próprios ou de terceiros para o catálogo oficial.

**Ator principal:** AT04.

**Atores secundários:** AT03, AT05.

**Precondição:** conteúdo candidato à inclusão disponível.

**Gatilho:** indicação ou solicitação de inclusão no catálogo.

**Fluxo principal:**

1. O mantenedor identifica o conteúdo candidato.
2. O mantenedor verifica sua origem, autoria, versão e licença.
3. O mantenedor executa ou verifica a validação técnica.
4. O mantenedor avalia a adequação do material aos critérios de curadoria.
5. O mantenedor aprova sua inclusão.
6. O mantenedor registra a referência do conteúdo no catálogo oficial.
7. O mantenedor verifica sua disponibilidade para os estudantes.

**Fluxos alternativos:**

- FA01 — Conteúdo incompatível: solicitar correções.
- FA02 — Conteúdo tecnicamente válido, mas não selecionado: não incluir no catálogo.
- FA03 — Conteúdo anteriormente selecionado torna-se indisponível ou inadequado: revisar sua permanência no catálogo.

**Exceções:**

- EX01 — Licenciamento não esclarecido.
- EX02 — Conteúdo inacessível ou inseguro.
- EX03 — Falha na atualização do catálogo.

**Pós-condição:** somente conteúdos selecionados integram o catálogo oficial.

A exclusão de uma referência do catálogo não deverá apagar automaticamente os dados locais dos estudantes.

O mecanismo de submissão, os critérios formais de curadoria e a política de referência por versão serão definidos posteriormente.

**Rastreabilidade:** MVP02, MVP14; RF002, RF004, RF079, RF081; RN001, RN006–RN009; CA002, CA029–CA030; AMVP002, AMVP018.

## 11. Relacionamentos entre casos de uso

| Caso de uso | Relacionamento funcional |
|---|---|
| UC002 | Pode originar UC003. |
| UC003 | Pode consultar recursos anteriormente armazenados. |
| UC004 | Pode originar UC003 ou UC005. |
| UC005 | Pode originar UC006, UC007 ou UC008. |
| UC008 | Origina agendamentos utilizados por UC009. |
| UC006 e UC009 | Podem registrar eventos elegíveis de XP. |
| UC010 | Permite retomar UC005 ou iniciar UC009. |
| UC012 e UC013 | Podem oferecer UC011 antes de alterações destrutivas. |
| UC014 | Disponibiliza acesso a UC011–UC013. |
| UC017 | Utiliza a validação descrita em UC016 e pode originar UC018. |
| UC018 | Utiliza a validação descrita em UC016. |

Os relacionamentos representam dependências e possibilidades de interação. Não equivalem automaticamente a relacionamentos UML de inclusão ou extensão.

## 12. Matriz de rastreabilidade com o MVP

| Entrega | Casos de uso relacionados |
|---|---|
| MVP01 | UC001 |
| MVP02 | UC002, UC018 |
| MVP03 | UC003, UC004 |
| MVP04 | UC003, UC005, UC016 |
| MVP05 | UC005, UC006 |
| MVP06 | UC007 |
| MVP07 | UC008, UC009 |
| MVP08 | UC008–UC010 |
| MVP09 | UC004, UC006, UC007, UC010 |
| MVP10 | UC006, UC009, UC010 |
| MVP11 | UC001, UC003–UC014 |
| MVP12 | UC011, UC012 |
| MVP13 | UC013, UC014 |
| MVP14 | UC003, UC015–UC018 |

Todos os 65 requisitos funcionais selecionados para o MVP possuem referências nos casos de uso, diretamente ou por condições transversais.

## 13. Rastreabilidade dos critérios de aceitação

| Critério | Caso de uso ou método de verificação |
|---|---|
| AMVP001 | UC001 |
| AMVP002 | UC002, UC018 |
| AMVP003 | UC003, UC016, UC017 |
| AMVP004 | UC003, UC016 |
| AMVP005 | UC005, UC006 |
| AMVP006 | UC007 |
| AMVP007 | UC007 |
| AMVP008 | UC008, UC009 |
| AMVP009 | UC008, UC009 |
| AMVP010 | UC009, UC010 |
| AMVP011 | UC001, UC005–UC010 |
| AMVP012 | UC010 |
| AMVP013 | UC006, UC009 |
| AMVP014 | UC011, UC012 |
| AMVP015 | UC012 |
| AMVP016 | Testes de segurança de UC003, UC005 e UC016 |
| AMVP017 | Testes de interface e acessibilidade dos fluxos essenciais |
| AMVP018 | UC015–UC018 e inspeção documental |
| AMVP019 | Execução de testes automatizados |
| AMVP020 | Evidência de publicação da release beta |

Os critérios CA008, CA015 e CA021 do SRS estão associados a funcionalidades adiadas no MVP.

Nos critérios que agrupam requisitos incluídos e adiados, será considerada somente a parcela correspondente ao escopo aprovado. Isso se aplica, por exemplo, a CA002 e CA022.

Os critérios CA031–CA037 deverão ser detalhados na estratégia de testes, abrangendo acessibilidade, segurança, privacidade, integridade, compatibilidade, qualidade e desempenho.

## 14. Cenários integrados de validação

| ID | Cenário | Casos relacionados |
|---|---|---|
| CI001 | Primeiro acesso até início dos estudos | UC001–UC005 |
| CI002 | Conclusão de trilha e registro de progresso | UC005–UC007, UC010 |
| CI003 | Primeiro estudo e revisão posterior de cartão | UC008–UC010 |
| CI004 | Encerramento do navegador e retomada | UC001, UC005, UC007, UC009 |
| CI005 | Repetição de eventos sem duplicar XP | UC006, UC009, UC010 |
| CI006 | Exportação e restauração em outro navegador | UC011, UC012 |
| CI007 | Rejeição de importações inválidas sem perda de dados | UC003, UC012 |
| CI008 | Remoção e readição de conteúdo com histórico preservado | UC003, UC004 |
| CI009 | Produção e publicação de conteúdo independente | UC015–UC017 |
| CI010 | Inclusão de conteúdo de terceiro no catálogo | UC016–UC018 |
| CI011 | Exclusão confirmada dos dados individuais | UC013 |
| CI012 | Persistência das preferências | UC001, UC014 |

Esses cenários servirão como referência para a futura especificação de casos de teste de integração, sistema e aceitação.

## 15. Refinamentos aprovados e decisões pendentes

| ID | Refinamento aprovado |
|---|---|
| DUC001 | Importar novamente a mesma identidade e versão não deverá duplicar o conteúdo. |
| DUC002 | Versões diferentes não deverão substituir automaticamente conteúdos existentes. |
| DUC003 | A remoção da biblioteca deverá preservar os registros e permitir sua recuperação mediante readição compatível. |
| DUC004 | A conclusão de aula será inicialmente explícita, por ação do estudante. |
| DUC005 | Tentativas confirmadas permanecerão registradas quando um questionário for interrompido. |
| DUC006 | A primeira avaliação de um flashcard não será considerada automaticamente uma revisão programada elegível para XP. |
| DUC007 | A restauração ou exclusão deverá oferecer a possibilidade de exportar previamente os dados atuais. |
| DUC008 | A curadoria de conteúdos será um processo externo à aplicação, conduzido pelo mantenedor. |

Dependem de refinamento posterior:

- Identificação definitiva de repositórios e versões;
- Política de atualização de conteúdos;
- Comportamento das filas de revisão para conteúdos removidos da biblioteca;
- Organização e ordenação das filas de revisão;
- Elegibilidade detalhada de eventos de XP;
- Recuperação de sessões interrompidas;
- Contrato de backups e abrangência da exportação;
- Consistência das operações de persistência;
- Abrangência exata da exclusão de dados;
- Critérios de curadoria e licenciamento.

## 16. Aprovação

A aprovação estabelece a linha de base comportamental do MVP.

Os casos de uso não determinam tecnologias auxiliares, componentes, APIs internas, estruturas físicas de armazenamento ou layout definitivo.

| Campo | Informação |
|---|---|
| Responsável | Idealizador do RepoAcademy |
| Status | Aprovado integralmente, incluindo DUC001–DUC008 |
| Versão aprovada | 1.1.0 |
| Data | 05/12/2026 |

## 17. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 05/12/2026 | Elaboração dos 18 casos de uso, condições transversais, cenários integrados e rastreabilidade do MVP. |
| 1.0.0 | 05/12/2026 | Aprovação integral pelo idealizador, registro dos oito refinamentos e correção documental dos diagramas de atores e limites do sistema. |
| 1.1.0 | 06/12/2026 | Refinamento de UC005 para videoaulas YouTube; UC003 valida referência declarativa sem conexão automática ao provedor, conforme ADR-0041. Mantidos 18 UC. |
