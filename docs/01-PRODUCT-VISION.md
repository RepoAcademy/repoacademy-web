# RepoAcademy — Product Vision Document

## 1. Controle do documento

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-002 |
| Versão | 1.0.0 |
| Data | 27/11/2026 |
| Status | Aprovado em 27/11/2026 |
| Documento de referência | RA-DOC-001 — Termo de Abertura v1.0.0 |

## 2. Visão do produto

Transformar repositórios abertos de conhecimento em experiências estruturadas, interativas e personalizadas de aprendizagem, proporcionando aos estudantes autonomia para aprender, praticar, revisar e acompanhar sua evolução.

O RepoAcademy deverá funcionar como uma camada de aprendizagem sobre uma infraestrutura aberta de distribuição de conteúdos.

## 3. Posicionamento

Para estudantes, profissionais e autodidatas que desejam aprender de maneira organizada e contínua, o RepoAcademy é uma plataforma de aprendizagem interativa que utiliza repositórios GitHub padronizados como fonte de conteúdos educacionais.

Seu diferencial consiste na combinação de:

- Conteúdo educacional aberto e versionado;
- Trilhas de aprendizagem;
- Aprendizagem ativa;
- Repetição espaçada adaptativa;
- Acompanhamento individual;
- Gamificação;
- Independência entre conteúdo, aplicação e dados do estudante.

A plataforma não pretende ser apenas um leitor de Markdown, um sistema de flashcards ou um catálogo de cursos. Sua proposta é integrar essas capacidades em um ambiente unificado de aprendizagem.

## 4. Pilares do produto

### 4.1. Conhecimento aberto

Os conteúdos educacionais poderão ser criados, mantidos, distribuídos e versionados independentemente da aplicação.

### 4.2. Aprendizagem guiada

O estudante deverá encontrar uma sequência organizada de conteúdos, objetivos, atividades e revisões, reduzindo a necessidade de planejar sozinho cada etapa do aprendizado.

### 4.3. Aprendizagem ativa

O produto deverá incentivar o estudante a recuperar, aplicar e relacionar conhecimentos, em vez de apenas consumir informações.

### 4.4. Retenção de longo prazo

O sistema deverá utilizar técnicas de repetição espaçada para determinar momentos adequados de revisão dos conteúdos estudados.

### 4.5. Autonomia e privacidade

O estudante deverá conseguir utilizar a plataforma sem cadastro e manter controle sobre seus dados de aprendizagem.

### 4.6. Evolução mensurável

A plataforma deverá apresentar indicadores que permitam identificar progresso, dificuldades, regularidade e desempenho.

### 4.7. Ecossistema extensível

A arquitetura e a especificação de conteúdos deverão possibilitar a expansão da plataforma sem exigir sua reconstrução a cada nova funcionalidade.

## 5. Perfis de usuários

### 5.1. Estudante universitário

**Necessidades:**

- Organizar conteúdos de diferentes disciplinas;
- Revisar assuntos antes de avaliações;
- Identificar dificuldades;
- Acompanhar o progresso acadêmico.

**Resultado esperado:** estudar de maneira organizada e manter os conhecimentos adquiridos ao longo do semestre.

### 5.2. Estudante autodidata

**Necessidades:**

- Encontrar uma sequência adequada de aprendizado;
- Identificar pré-requisitos;
- Manter regularidade;
- Avaliar a própria evolução.

**Resultado esperado:** desenvolver conhecimentos com autonomia e orientação.

### 5.3. Profissional em formação contínua

**Necessidades:**

- Aprender novas tecnologias e conceitos;
- Revisar conhecimentos anteriores;
- Desenvolver competências específicas;
- Identificar lacunas de conhecimento.

**Resultado esperado:** manter uma rotina contínua de desenvolvimento profissional.

### 5.4. Produtor de conteúdo

**Necessidades:**

- Criar materiais educacionais utilizando ferramentas conhecidas;
- Versionar conteúdos;
- Distribuir cursos publicamente;
- Receber contribuições da comunidade;
- Criar atividades interativas sem desenvolver uma aplicação própria.

**Resultado esperado:** transformar um repositório estruturado em um ambiente de aprendizagem funcional.

### 5.5. Colaborador Open Source

**Necessidades:**

- Consultar a documentação;
- Compreender a arquitetura;
- Propor melhorias;
- Corrigir problemas;
- Contribuir com funcionalidades ou conteúdos.

**Resultado esperado:** participar da evolução do ecossistema RepoAcademy.

## 6. Modelo conceitual do ecossistema

O RepoAcademy será constituído por quatro elementos:

| Elemento | Responsabilidade |
|---|---|
| RepoAcademy Platform | Disponibilizar a experiência de aprendizagem |
| RepoAcademy Specification | Definir o contrato dos conteúdos educacionais |
| RepoAcademy Content | Disponibilizar cursos, trilhas e atividades |
| RepoAcademy Learning Data | Representar os dados individuais de aprendizagem |

Esses elementos deverão evoluir de maneira coordenada, preservando a independência entre suas responsabilidades.

## 7. Jornada do estudante

A experiência principal deverá seguir as seguintes etapas:

1. Descobrir um conteúdo de interesse.
2. Consultar seus objetivos e pré-requisitos.
3. Adicionar o conteúdo à biblioteca pessoal.
4. Iniciar uma trilha de aprendizagem.
5. Estudar os materiais teóricos.
6. Realizar atividades práticas.
7. Responder questionários.
8. Estudar flashcards.
9. Identificar dificuldades.
10. Realizar revisões programadas.
11. Acompanhar a evolução.
12. Avançar para novos conteúdos.

A jornada não deverá terminar com a conclusão de uma aula ou curso. Os conteúdos anteriormente estudados poderão continuar fazendo parte da rotina de revisão.

## 8. Jornada do produtor de conteúdo

1. Consultar a especificação oficial.
2. Criar um repositório compatível.
3. Organizar módulos e aulas.
4. Produzir materiais educacionais.
5. Criar questões, explicações e flashcards.
6. Validar a estrutura do repositório.
7. Publicar o conteúdo.
8. Importar o repositório na plataforma.
9. Verificar a experiência de aprendizagem.
10. Atualizar o conteúdo e receber contribuições.

O produtor não deverá precisar alterar o código-fonte da aplicação para disponibilizar um novo curso compatível.

## 9. Organização do conhecimento

A plataforma deverá considerar a seguinte hierarquia conceitual:

| Entidade | Descrição |
|---|---|
| Área de conhecimento | Agrupamento amplo de assuntos |
| Trilha | Sequência orientada de conteúdos |
| Curso | Unidade educacional com objetivo definido |
| Módulo | Agrupamento temático de aulas |
| Aula | Unidade de aprendizado |
| Tópico | Conceito ou assunto específico |
| Atividade | Instrumento de prática ou avaliação |
| Flashcard | Unidade de recuperação ativa do conhecimento |

Uma trilha poderá futuramente relacionar cursos provenientes de diferentes repositórios, permitindo experiências de aprendizagem mais abrangentes.

## 10. Modelo de aprendizagem

O processo de aprendizagem será fundamentado em cinco etapas.

### 10.1. Learn — Aprender

Consumir conteúdos teóricos, exemplos, diagramas e materiais complementares.

### 10.2. Practice — Praticar

Aplicar os conhecimentos por meio de questões e atividades interativas.

### 10.3. Recall — Recordar

Recuperar informações da memória antes de consultar suas respostas.

### 10.4. Review — Revisar

Revisitar conhecimentos em intervalos determinados pelo histórico de aprendizagem.

### 10.5. Improve — Evoluir

Identificar dificuldades, analisar resultados e direcionar esforços de estudo.

## 11. Dimensões do aprendizado

A plataforma deverá distinguir diferentes dimensões da evolução do estudante.

| Dimensão | Significado |
|---|---|
| Progresso | Quanto do conteúdo foi percorrido |
| Desempenho | Resultados obtidos nas atividades |
| Retenção estimada | Probabilidade estimada de recordar um conhecimento |
| Domínio estimado | Evidências acumuladas de compreensão de determinado assunto |
| Consistência | Regularidade das atividades de estudo |
| Experiência | Pontuação associada às ações realizadas |

Essas dimensões não deverão ser tratadas como equivalentes.

A conclusão de uma aula não comprova seu domínio, assim como uma pontuação elevada não garante a retenção do conhecimento.

## 12. Gamificação

A gamificação deverá atuar como instrumento complementar de motivação.

Poderão ser utilizados:

- Pontos de experiência;
- Níveis;
- Conquistas;
- Metas individuais;
- Sequências de estudo;
- Desafios;
- Indicadores de evolução.

O sistema deverá priorizar comportamentos relacionados à aprendizagem, evitando recompensar excessivamente ações repetitivas que não representem evolução.

O ranking público será considerado posteriormente, mediante a introdução de autenticação e mecanismos confiáveis de validação.

## 13. Personalização

A plataforma deverá evoluir para oferecer experiências adaptadas ao comportamento do estudante.

A personalização poderá considerar:

- Histórico de respostas;
- Frequência de erros;
- Dificuldade percebida;
- Flashcards pendentes;
- Objetivos individuais;
- Conteúdos concluídos;
- Assuntos com menor desempenho.

Na primeira versão, a personalização deverá priorizar mecanismos determinísticos e algoritmos executados localmente, sem depender de inteligência artificial generativa.

## 14. Princípios de experiência do usuário

A interface deverá ser:

- Intuitiva;
- Responsiva;
- Acessível;
- Consistente;
- Orientada ao aprendizado;
- Livre de distrações desnecessárias;
- Transparente sobre o armazenamento dos dados;
- Adequada a sessões curtas ou prolongadas de estudo.

O estudante deverá conseguir identificar facilmente o que estudar, de onde continuar e quais conhecimentos precisam ser revisados.

## 15. Indicadores de sucesso do produto

| Indicador | Objetivo |
|---|---|
| Conclusão de trilhas | Avaliar a capacidade de orientar o aprendizado |
| Taxa de acertos | Acompanhar o desempenho nas atividades |
| Revisões realizadas | Avaliar a utilização da repetição espaçada |
| Frequência de estudo | Identificar regularidade |
| Retorno à plataforma | Avaliar a continuidade da utilização |
| Tempo para iniciar um curso | Identificar dificuldades de entrada |
| Facilidade de criação de conteúdos | Avaliar a experiência dos produtores |
| Compatibilidade dos repositórios | Avaliar a consistência da especificação |

Na primeira versão, esses indicadores poderão ser observados localmente ou mediante testes voluntários, sem exigir coleta centralizada de dados pessoais.

## 16. Limites da proposta

O RepoAcademy não pretende inicialmente:

- Substituir instituições de ensino;
- Emitir certificações acadêmicas reconhecidas;
- Comprovar domínio profissional exclusivamente por pontuação;
- Funcionar como uma rede social;
- Tornar obrigatório o armazenamento remoto de dados;
- Produzir automaticamente todos os conteúdos educacionais;
- Substituir integralmente professores, livros ou atividades práticas.

A plataforma deverá atuar como ferramenta complementar de aprendizagem.

## 17. Visão de evolução

### V1 — Fundação

Plataforma pública, arquitetura client-side, conteúdos padronizados, aprendizagem interativa, repetição espaçada e progresso local.

### V2 — Conectividade

Autenticação, sincronização entre dispositivos, backups remotos, integração com Google Drive e ranking.

### V3 — Aprendizagem avançada

Personalização ampliada, novos formatos de atividades, ferramentas de autoria e possíveis funcionalidades baseadas em inteligência artificial.

### V4 — Ecossistema

Comunidade de produtores de conteúdo, integrações externas, colaboração e expansão para outras plataformas.

As versões futuras representam direções estratégicas, não compromissos definitivos de entrega.

## 18. Identidade do produto

**Nome:** RepoAcademy

**Slogan:** Open repositories. Structured learning.

**Conceito central:** conhecimento aberto, aprendizado estruturado e evolução contínua.

**Valores:**

- Autonomia;
- Transparência;
- Colaboração;
- Qualidade;
- Acessibilidade;
- Privacidade;
- Aprendizado contínuo.

## 19. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 27/11/2026 | Elaboração da proposta inicial de visão do produto. |
| 1.0.0 | 27/11/2026 | Aprovação pelo idealizador e atualização do controle documental. |
