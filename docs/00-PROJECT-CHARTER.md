# RepoAcademy
## Termo de Abertura do Projeto — TAP

### Controle do documento

| Campo | Informação |
|---|---|
| Projeto | RepoAcademy |
| Documento | Project Charter |
| Identificador | RA-DOC-001 |
| Versão | 1.0.0 |
| Data de criação | 27/11/2026 |
| Status | Aprovado em 27/11/2026 |
| Fase | M0 — Planejamento |
| Categoria | EdTech / Open Source |
| Responsável | Samuel Victor Alventino Silva |

## 1. Identificação do projeto

**Nome:** RepoAcademy

**Descrição:** Plataforma web pública de aprendizado interativo e guiado, fundamentada em conteúdos educacionais disponibilizados por meio de repositórios GitHub que seguem uma especificação padronizada.

**Natureza:** Projeto pessoal de software, com perspectiva de disponibilização pública, colaboração aberta e evolução contínua.

**Finalidade complementar:** Desenvolvimento de competências em engenharia de software e construção de portfólio profissional.

## 2. Contextualização

O acesso a conteúdos educacionais na internet tornou-se amplo e diversificado. Entretanto, a disponibilidade de informações não garante que o processo de aprendizagem seja organizado, eficiente ou contínuo.

Materiais educacionais frequentemente encontram-se distribuídos entre documentos, livros, vídeos, anotações, repositórios de código e diferentes plataformas digitais.

Essa fragmentação dificulta a organização de trilhas de aprendizagem, a realização de revisões periódicas e o acompanhamento do desempenho individual.

Além disso, grande parte desses materiais é disponibilizada de maneira passiva, sem mecanismos que incentivem a recuperação ativa do conhecimento, a prática e a retenção de longo prazo.

O RepoAcademy surge como uma proposta de integração entre a distribuição aberta de conteúdos educacionais por meio de repositórios Git e uma interface especializada em aprendizagem interativa.

## 3. Justificativa

O desenvolvimento do RepoAcademy fundamenta-se na oportunidade de oferecer uma experiência de aprendizagem estruturada, acessível e extensível, mantendo a independência entre os conteúdos educacionais e a aplicação responsável por apresentá-los.

A utilização de repositórios GitHub como fonte de conteúdo permitirá aproveitar mecanismos existentes de:

- Versionamento de materiais;
- Colaboração entre autores;
- Distribuição pública de conhecimentos;
- Rastreabilidade de alterações;
- Revisão e melhoria contínua;
- Controle de licenciamento.

A plataforma deverá complementar esses mecanismos com funcionalidades específicas de aprendizagem, como trilhas, exercícios, flashcards, repetição espaçada, acompanhamento de progresso e gamificação.

A adoção inicial de uma arquitetura executada integralmente no navegador permitirá reduzir custos operacionais, simplificar a infraestrutura e disponibilizar a plataforma sem exigir cadastro ou autenticação.

Do ponto de vista profissional, o projeto possibilitará aplicar conhecimentos de engenharia de requisitos, arquitetura de software, desenvolvimento web, modelagem de dados, segurança, algoritmos, testes, documentação e gerenciamento de projetos.

## 4. Visão do produto

Ser uma plataforma aberta de aprendizagem que transforma repositórios estruturados de conhecimento em experiências interativas, personalizadas e progressivas de estudo.

O RepoAcademy deverá proporcionar autonomia tanto aos estudantes quanto aos produtores de conteúdo, permitindo que materiais educacionais sejam criados, distribuídos, atualizados e estudados sem dependência direta de uma plataforma proprietária de autoria.

## 5. Missão

Facilitar o aprendizado contínuo por meio da integração entre conteúdos abertos, técnicas de aprendizagem ativa e ferramentas digitais de acompanhamento e revisão do conhecimento.

## 6. Objetivos

### 6.1. Objetivo geral

Desenvolver uma plataforma web pública, modular e extensível, capaz de interpretar conteúdos educacionais disponibilizados em repositórios GitHub e transformá-los em experiências de aprendizagem guiada e interativa, com acompanhamento individual de progresso.

### 6.2. Objetivos específicos

| ID | Objetivo |
|---|---|
| OE01 | Desenvolver uma especificação padronizada para repositórios de conteúdos educacionais. |
| OE02 | Permitir a descoberta, importação e interpretação de repositórios compatíveis com a plataforma. |
| OE03 | Disponibilizar uma interface centralizada para organização e estudo de diferentes conteúdos. |
| OE04 | Implementar mecanismos de aprendizagem guiada por meio de cursos, módulos, aulas e trilhas. |
| OE05 | Disponibilizar atividades interativas que estimulem a aprendizagem ativa. |
| OE06 | Implementar flashcards com mecanismos adaptativos de repetição espaçada. |
| OE07 | Permitir o acompanhamento do progresso e do desempenho individual. |
| OE08 | Implementar mecanismos de gamificação que incentivem a regularidade do estudo. |
| OE09 | Garantir a persistência local e a portabilidade dos dados do estudante. |
| OE10 | Estabelecer uma arquitetura preparada para futuras integrações com serviços externos. |
| OE11 | Aplicar boas práticas de engenharia de software durante todo o ciclo de desenvolvimento. |
| OE12 | Disponibilizar publicamente a aplicação, sua documentação e seus códigos-fonte, conforme o licenciamento adotado. |

## 7. Público-alvo

O RepoAcademy será destinado principalmente a:

- Estudantes universitários;
- Estudantes autodidatas;
- Profissionais em formação ou especialização;
- Desenvolvedores de software;
- Pessoas interessadas em aprendizado contínuo;
- Professores e produtores de conteúdos educacionais;
- Comunidades interessadas na distribuição aberta de conhecimento.

Embora os primeiros conteúdos possam estar relacionados à computação e à tecnologia, a plataforma não deverá ser arquiteturalmente limitada a essas áreas.

## 8. Partes interessadas — Stakeholders

| Parte interessada | Interesse | Responsabilidade ou participação |
|---|---|---|
| Idealizador do projeto | Desenvolvimento do produto e formação profissional | Planejamento, decisões, implementação e manutenção |
| Estudantes | Aprendizado organizado e interativo | Utilização e avaliação da plataforma |
| Produtores de conteúdo | Distribuição de materiais educacionais | Criação e manutenção de repositórios compatíveis |
| Colaboradores Open Source | Evolução do ecossistema | Contribuições, correções e melhorias |
| Comunidade técnica | Avaliação e compartilhamento de conhecimento | Feedback técnico e sugestões |
| Provedores de infraestrutura | Disponibilização dos serviços utilizados | Hospedagem e distribuição dos conteúdos |

## 9. Proposta de valor

O RepoAcademy será baseado na separação entre três elementos fundamentais:

**Conteúdo educacional:** Responsável pela definição dos conhecimentos, materiais, exercícios, flashcards e organização das trilhas.

**Plataforma de aprendizagem:** Responsável pela interpretação dos conteúdos e pela disponibilização das ferramentas de estudo.

**Dados do estudante:** Responsáveis por representar o progresso, desempenho, preferências e histórico individual de aprendizagem.

Essa separação deverá permitir que os conteúdos sejam mantidos independentemente da aplicação e que os estudantes tenham maior autonomia sobre seus dados.

## 10. Escopo preliminar da primeira versão

A primeira versão deverá validar a viabilidade técnica e funcional da proposta do RepoAcademy.

### 10.1. Funcionalidades contempladas

| ID | Entrega |
|---|---|
| EP01 | Interface web pública e responsiva |
| EP02 | Catálogo de conteúdos educacionais |
| EP03 | Importação de repositórios GitHub compatíveis |
| EP04 | Especificação inicial de conteúdos educacionais |
| EP05 | Validação da estrutura dos conteúdos |
| EP06 | Renderização de materiais educacionais |
| EP07 | Organização de cursos, módulos, aulas e trilhas |
| EP08 | Questionários e exercícios interativos |
| EP09 | Sistema de flashcards |
| EP10 | Repetição espaçada adaptativa |
| EP11 | Registro de progresso e desempenho |
| EP12 | Dashboard individual de aprendizado |
| EP13 | Mecanismos básicos de gamificação |
| EP14 | Persistência local dos dados |
| EP15 | Exportação e importação do progresso |
| EP16 | Documentação técnica e de utilização |
| EP17 | Repositório educacional de referência |
| EP18 | Publicação da aplicação em ambiente de produção |

A priorização definitiva dessas entregas será realizada durante a definição formal do MVP.

### 10.2. Exclusões da primeira versão

Não fazem parte do escopo inicial:

- Cadastro e autenticação de usuários;
- Banco de dados remoto de estudantes;
- Sincronização automática entre dispositivos;
- Integração com Google Drive;
- Ranking público de estudantes;
- Funcionalidades sociais;
- Aplicações móveis nativas;
- Tutores baseados em inteligência artificial;
- Geração automática de conteúdos educacionais por IA;
- Editor visual de conteúdos;
- Painel administrativo para instituições de ensino;
- Monetização e assinaturas.

Essas funcionalidades poderão ser consideradas em versões posteriores, mediante avaliação de necessidade, viabilidade e prioridade.

## 11. Diretrizes do projeto

### 11.1. Conteúdo aberto e independente

Os conteúdos educacionais deverão ser mantidos em repositórios independentes da aplicação, seguindo uma especificação pública e documentada.

### 11.2. Client-side First

A primeira versão deverá executar suas regras de negócio e funcionalidades de aprendizagem integralmente no navegador, sem depender de um backend próprio.

### 11.3. Local First

Os dados do estudante deverão ser armazenados localmente, permitindo a utilização da plataforma sem autenticação e sem dependência de um serviço remoto de persistência.

### 11.4. Privacidade

A plataforma deverá minimizar a coleta de informações pessoais e proporcionar ao estudante controle sobre seus dados.

### 11.5. Aprendizagem ativa

As funcionalidades deverão incentivar a recuperação ativa do conhecimento, a prática, a revisão periódica e a identificação de dificuldades.

### 11.6. Interoperabilidade

A especificação de conteúdos deverá ser independente das tecnologias utilizadas pela interface, permitindo sua interpretação por outras aplicações.

### 11.7. Extensibilidade

O software deverá ser organizado de forma modular, possibilitando a inclusão de novas funcionalidades e integrações sem alterações desnecessárias nos componentes existentes.

### 11.8. Acessibilidade

A experiência de utilização deverá considerar diferentes dispositivos, necessidades e condições de acesso.

### 11.9. Qualidade de software

O desenvolvimento deverá considerar manutenibilidade, segurança, confiabilidade, desempenho, testabilidade e documentação.

### 11.10. Transparência

As decisões técnicas relevantes, limitações, alterações e evolução do projeto deverão ser documentadas e versionadas.

## 12. Premissas

| ID | Premissa |
|---|---|
| P01 | Os conteúdos educacionais serão disponibilizados inicialmente em repositórios públicos do GitHub. |
| P02 | Os repositórios deverão seguir uma especificação compatível com a plataforma. |
| P03 | Os usuários terão acesso a um navegador moderno. |
| P04 | A conexão com a internet estará disponível para obtenção e atualização dos conteúdos. |
| P05 | O progresso será armazenado inicialmente no dispositivo do estudante. |
| P06 | O desenvolvimento inicial será realizado pelo idealizador do projeto. |
| P07 | A aplicação será disponibilizada publicamente. |
| P08 | Os conteúdos e códigos-fonte deverão respeitar seus respectivos licenciamentos. |
| P09 | A documentação será mantida durante todo o desenvolvimento. |
| P10 | Serviços externos poderão ser incorporados posteriormente, conforme a evolução do produto. |

## 13. Restrições

| ID | Restrição |
|---|---|
| R01 | A primeira versão não deverá depender de um backend próprio. |
| R02 | Não será exigida autenticação para a utilização das funcionalidades iniciais. |
| R03 | A persistência inicial deverá utilizar tecnologias de armazenamento do navegador. |
| R04 | A aplicação estará sujeita às limitações dos serviços utilizados para distribuição de conteúdos e hospedagem. |
| R05 | Credenciais privadas não poderão ser incorporadas ao código executado no navegador. |
| R06 | Os conteúdos externos deverão ser tratados como dados não confiáveis. |
| R07 | O desenvolvimento deverá priorizar soluções de baixo custo operacional. |
| R08 | O conteúdo publicado deverá respeitar direitos autorais e licenças de distribuição. |
| R09 | A capacidade de desenvolvimento estará limitada inicialmente à disponibilidade do responsável pelo projeto. |

## 14. Direcionamento tecnológico preliminar

| Componente | Tecnologia |
|---|---|
| Interface | React |
| Linguagem | TypeScript |
| Ferramenta de build | Vite — proposta |
| Hospedagem | Vercel |
| Fonte de conteúdos | GitHub |
| Formato de conteúdo | Markdown e JSON — proposta |
| Persistência estruturada | IndexedDB |
| Preferências locais | LocalStorage |
| Controle de versão | Git |
| Gestão do projeto | GitHub Projects — proposta |
| Algoritmo de repetição espaçada | FSRS — proposta |

A definição completa da stack tecnológica será realizada durante a fase de arquitetura.

As decisões relevantes deverão ser justificadas e registradas por meio de Architecture Decision Records (ADRs).

## 15. Entregáveis do projeto

### 15.1. Entregáveis de planejamento

- Termo de Abertura do Projeto;
- Documento de visão do produto;
- Especificação de requisitos;
- Definição do escopo do MVP;
- Roadmap de desenvolvimento;
- Registro de riscos.

### 15.2. Entregáveis de engenharia

- Documentação da arquitetura de software;
- Especificação dos repositórios educacionais;
- Modelagem dos dados;
- Documentação de decisões arquiteturais;
- Protótipos da interface;
- Código-fonte da aplicação;
- Suíte de testes automatizados;
- Configuração de integração e entrega contínuas.

### 15.3. Entregáveis do produto

- Plataforma web funcional;
- Catálogo público inicial;
- Repositório educacional de referência;
- Documentação para estudantes;
- Documentação para produtores de conteúdo;
- Modelo de repositório educacional;
- Primeira release pública estável.

### 15.4. Entregáveis profissionais

- Portfólio técnico do projeto;
- Documentação da evolução do desenvolvimento;
- Publicações técnicas no LinkedIn;
- Demonstração pública da aplicação;
- Relatório técnico consolidado do desenvolvimento.

## 16. Cronograma macro

| Marco | Descrição |
|---|---|
| M0 | Planejamento e documentação inicial |
| M1 | Fundação do projeto |
| M2 | Especificação e motor de conteúdos |
| M3 | Ambiente de aprendizagem |
| M4 | Questionários e exercícios |
| M5 | Flashcards e repetição espaçada |
| M6 | Progresso e estatísticas |
| M7 | Gamificação |
| M8 | Portabilidade dos dados |
| M9 | Qualidade, segurança e acessibilidade |
| M10 | Lançamento público |

O cronograma detalhado, incluindo estimativas de esforço, dependências e datas, será estabelecido após a aprovação do escopo da primeira versão.

## 17. Orçamento preliminar

O projeto deverá priorizar ferramentas gratuitas, tecnologias abertas e serviços que disponibilizem modalidades de utilização sem custo inicial, respeitando seus limites e condições de uso.

| Recurso | Investimento inicial esperado |
|---|---|
| Desenvolvimento | Trabalho próprio |
| Repositórios GitHub | R$ 0,00 |
| Hospedagem inicial | R$ 0,00 — condicionado ao plano utilizado |
| Banco de dados remoto | Não aplicável ao MVP |
| Bibliotecas e ferramentas | R$ 0,00, priorizando soluções abertas |
| Domínio próprio | Opcional |
| Serviços de autenticação | Não aplicável ao MVP |
| Serviços de inteligência artificial | Não aplicável ao MVP |

**Meta de custo operacional inicial: R$ 0,00.**

A meta não considera o custo do trabalho próprio, equipamentos, energia, internet ou eventual aquisição de domínio.

O orçamento definitivo dependerá dos requisitos e dos serviços selecionados.

## 18. Riscos iniciais

| ID | Risco | Probabilidade | Impacto | Estratégia preliminar |
|---|---|---|---|---|
| RI01 | Crescimento excessivo do escopo | Alta | Alto | Delimitação do MVP e controle de mudanças |
| RI02 | Perda de dados locais do estudante | Média | Alto | Exportação, importação e mecanismos de backup |
| RI03 | Limitações de acesso aos conteúdos do GitHub | Média | Alto | Cache e redução de requisições |
| RI04 | Importação de conteúdos maliciosos | Média | Alto | Validação, sanitização e restrições |
| RI05 | Incompatibilidade entre versões dos conteúdos | Média | Alto | Especificação versionada e identificadores estáveis |
| RI06 | Violação de direitos autorais | Média | Alto | Licenciamento e verificação das fontes |
| RI07 | Baixa disponibilidade para desenvolvimento | Média | Alto | Planejamento incremental e priorização |
| RI08 | Complexidade excessiva da arquitetura | Média | Alto | Simplicidade arquitetural e evolução orientada por necessidades |
| RI09 | Dificuldade na produção de conteúdos compatíveis | Média | Médio | Templates, documentação e exemplos |
| RI10 | Gamificação que incentive métricas inadequadas | Média | Médio | Vinculação das recompensas a atividades de aprendizagem |
| RI11 | Dependência excessiva de serviços externos | Média | Alto | Abstração das integrações e documentação dos contratos |
| RI12 | Baixa adesão de estudantes | Média | Médio | Validação antecipada da experiência de uso |

Os riscos deverão ser revisados periodicamente durante o desenvolvimento.

## 19. Critérios preliminares de sucesso

A primeira versão será considerada bem-sucedida quando demonstrar que:

| ID | Critério de sucesso |
|---|---|
| CS01 | A aplicação está publicamente disponível e pode ser utilizada sem cadastro. |
| CS02 | Pelo menos um repositório educacional de referência pode ser interpretado integralmente pela plataforma. |
| CS03 | Um novo conteúdo compatível pode ser disponibilizado sem alteração no código-fonte da aplicação. |
| CS04 | Um estudante consegue percorrer uma trilha de aprendizagem completa. |
| CS05 | O estudante consegue realizar exercícios e consultar seus resultados. |
| CS06 | O sistema consegue programar revisões adaptativas de flashcards. |
| CS07 | O progresso permanece disponível após o fechamento e a reabertura do navegador, desde que os dados locais sejam preservados. |
| CS08 | O estudante consegue exportar e restaurar seu progresso. |
| CS09 | A aplicação apresenta uma interface responsiva e utilizável. |
| CS10 | Os principais fluxos e regras de negócio possuem testes automatizados. |
| CS11 | A especificação de conteúdos e as decisões arquiteturais estão documentadas. |
| CS12 | A primeira versão está publicada e versionada em uma release pública. |

Os critérios quantitativos de desempenho, acessibilidade e cobertura de testes serão formalizados na especificação de requisitos.

## 20. Metodologia de desenvolvimento

O projeto adotará uma abordagem incremental e iterativa, organizada por marcos de desenvolvimento.

Cada incremento deverá considerar:

1. Identificação da necessidade;
2. Especificação dos requisitos;
3. Planejamento da solução;
4. Avaliação das decisões técnicas;
5. Implementação;
6. Testes e validação;
7. Revisão da documentação;
8. Entrega e avaliação.

O planejamento, a documentação, os testes e a segurança deverão constituir atividades contínuas.

Ferramentas de inteligência artificial poderão ser utilizadas como apoio à pesquisa, ao planejamento, à implementação e à revisão, mantendo a responsabilidade pelas decisões, validações e resultados sob controle do responsável pelo projeto.

## 21. Estratégia de divulgação e portfólio

O desenvolvimento do RepoAcademy também será documentado como uma experiência prática de engenharia de software.

A estratégia de divulgação deverá seguir os princípios de Build in Public, compartilhando etapas relevantes do desenvolvimento, desafios enfrentados, alternativas avaliadas, decisões técnicas e resultados alcançados.

As publicações deverão priorizar a demonstração de conhecimentos e processos de engenharia, evitando limitar-se à apresentação superficial de funcionalidades.

O GitHub será utilizado como evidência técnica do desenvolvimento, enquanto o LinkedIn será utilizado como canal de comunicação profissional.

## 22. Perspectivas de evolução

Após a validação da primeira versão, poderão ser consideradas as seguintes evoluções:

- Autenticação com Firebase ou Supabase;
- Sincronização de progresso entre dispositivos;
- Integração com Google Drive;
- Ranking público;
- Perfis de estudantes;
- Trilhas personalizadas;
- Novos formatos de atividades interativas;
- Ferramentas colaborativas;
- Inteligência artificial aplicada ao aprendizado;
- Aplicações móveis;
- Ferramentas de autoria de conteúdos;
- Ecossistema de extensões e integrações.

A inclusão dessas funcionalidades dependerá da avaliação do produto, das necessidades dos usuários e da viabilidade técnica.

## 23. Governança e controle de mudanças

O responsável pelo projeto terá autoridade sobre:

- Aprovação do escopo;
- Priorização das funcionalidades;
- Aprovação das decisões arquiteturais;
- Gerenciamento dos recursos;
- Aprovação das alterações relevantes;
- Definição dos critérios de lançamento.

Alterações que impactem significativamente o escopo, a arquitetura, o orçamento ou o cronograma deverão ser avaliadas e documentadas.

O Termo de Abertura poderá ser revisado mediante alterações relevantes na concepção do projeto.

## 24. Aprovação do projeto

A aprovação deste documento formaliza o início do projeto RepoAcademy e autoriza a continuidade das atividades de planejamento, especificação e desenvolvimento.

| Campo | Informação |
|---|---|
| Responsável pela aprovação | Samuel Victor Alventino Silva |
| Status | Aprovado |
| Data da aprovação | 27/11/2026 |
| Versão aprovada | 1.0.0 |

## 25. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 27/11/2026 | Elaboração da proposta inicial do Termo de Abertura do Projeto. |
| 1.0.0 | 27/11/2026 | Aprovação pelo idealizador; atualização do controle documental e do registro de aprovação. |

---

**RepoAcademy — Open repositories. Structured learning.**
