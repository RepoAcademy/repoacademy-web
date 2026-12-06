# RepoAcademy — Especificação Pública de Conteúdos (RACS)

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-007 |
| Versão documental | 0.3.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.7.1–M0.7.3 aprovados |
| Referências | RA-DOC-001–006 v1.0.0; ADR-0004–0011, ADR-0023–0025, ADR-0029–0030, ADR-0034–0036 |

## 1. Objetivo

Consolidar as decisões de engenharia para a RepoAcademy Content Specification (RACS), contrato público, versionado e independente da aplicação. O futuro repositório repoacademy-spec concentrará a publicação normativa, schemas e exemplos, sem manter duas especificações independentes. A versão documental não equivale à versão do contrato público. Nenhum schema, validador ou repositório adicional foi criado nesta etapa.

## 2. M0.7.1 — Fundamentos (aprovados em 06/12/2026)

### 2.1. Princípios

| ID | Princípio |
|---|---|
| PEC001 | Independência da aplicação |
| PEC002 | Legibilidade humana |
| PEC003 | Interpretação automatizada |
| PEC004 | Versionamento explícito |
| PEC005 | Identificadores estáveis |
| PEC006 | Segurança por padrão |
| PEC007 | Autoria acessível |
| PEC008 | Extensibilidade controlada |
| PEC009 | Separação entre conteúdo e dados do estudante |
| PEC010 | Respeito à autoria e ao licenciamento |

### 2.2. Hierarquia e cardinalidades

| Relacionamento | Cardinalidade |
|---|---|
| Repositório → Curso | 1:N |
| Repositório → Trilha | 0:N |
| Trilha ↔ Curso | N:N, dentro do mesmo repositório |
| Curso → Módulo | 1:N |
| Módulo → Aula | 1:N |
| Aula → Material teórico | 0:1 |
| Aula → Atividade | 0:N |
| Atividade → Questão | 1:N |
| Aula → Flashcard | 0:N |

Trilha é uma sequência recomendada de cursos, com objetivos; curso é unidade educacional; módulo agrupa aulas; aula é unidade fundamental de aprendizagem. Cursos podem existir sem trilha e participar de múltiplas trilhas locais. Trilhas entre repositórios não integram o MVP. Cada aula deve conter pelo menos um recurso educacional válido (teoria, atividade ou flashcards). Aulas obrigatórias participam do denominador de progresso; opcionais não bloqueiam a navegação. O progresso e XP não devem ser duplicados pelo compartilhamento de cursos entre trilhas.

```mermaid
flowchart TD
  R[Repositório] --> T[Trilhas]
  R --> C[Cursos]
  T -. referencia .-> C
  C --> M[Módulos]
  M --> A[Aulas]
  A --> MT[Material teórico]
  A --> AT[Atividades]
  AT --> Q[Questões]
  A --> F[Flashcards]
```

### 2.3. Estrutura recomendada

```text
course-computer-networks/
├── README.md
├── LICENSE
├── repoacademy.json
├── trails/
│   └── fundamentals.json
├── courses/
│   └── introduction/
│       ├── course.json
│       └── modules/
│           └── fundamentals/
│               ├── module.json
│               └── lessons/
│                   └── internet/
│                       ├── lesson.json
│                       ├── content.md
│                       ├── questions.json
│                       └── flashcards.json
└── assets/
    └── images/
        └── internet-topology.png
```

A única localização/nome fixo para descoberta é repoacademy.json na raiz. Demais arquivos são descobertos por referências declaradas, não por varredura de pastas. README e LICENSE são recomendados; requisitos de declaração de licença e condições de publicação serão detalhados. A estrutura acima é ilustrativa; nomes internos e contratos ainda serão definidos.

### 2.4. Formatos e responsabilidades

JSON UTF-8 para estruturas, metadados, questões e flashcards; Markdown UTF-8 para teoria; PNG, JPEG e WebP para imagens autorizadas; JSON Schema Draft 2020-12 para contratos. Não aceitar execução arbitrária, HTML/CSS arbitrário, SVG de terceiros, MDX ou componentes fornecidos pelo autor. O produtor define conhecimento, objetivos, sequência recomendada, questões, gabaritos, explicações, flashcards e pré-requisitos. A aplicação controla conclusão, correção, agendamentos, XP, armazenamento e interface.

### 2.5. Artefatos

Especificação Markdown, JSON Schemas versionados e exemplos válidos/inválidos no futuro repoacademy-spec. Organização de referência: specification/, schemas/v1/, examples/ (minimal-course, complete-course, invalid-content), README, CHANGELOG e CONTRIBUTING; licenciamento pendente de governança. RA-DOC-007 registra decisões; contrato público terá fonte normativa única, evitando duplicação divergente.

### 2.6. Decisões aprovadas

| ID | Decisão |
|---|---|
| DES001 | Nome RepoAcademy Content Specification (RACS) |
| DES002 | Dez princípios PEC001–PEC010 |
| DES003 | Um ou mais cursos por repositório |
| DES004 | Trilhas referenciam sequências de cursos |
| DES005 | Cursos reutilizáveis em diferentes trilhas locais |
| DES006 | Cursos independentes sem trilha |
| DES007 | Hierarquia curso → módulo → aula |
| DES008 | Teoria, atividades e flashcards associados à aula |
| DES009 | Aulas exclusivamente teóricas, práticas ou de memorização permitidas |
| DES010 | repoacademy.json obrigatório na raiz |
| DES011 | Estrutura recomendada e descoberta declarativa por referências |
| DES012 | Aulas obrigatórias e opcionais |
| DES013 | Regras de aprendizagem e gamificação independentes dos conteúdos |
| DES014 | Markdown, JSON Schemas e exemplos para documentar contrato |

Rastreabilidade: RF004–RF013, RF016–RF018, RF022–RF028, RF034–RF039, RF077–RF081; RN001–RN006, RN009, RN010–RN016; RNF006–RNF007, RNF022–RNF024, RNF030, RNF046; MVP03–MVP08, MVP09–MVP10, MVP14; UC003, UC005–UC009, UC015–UC018; DP002–DP004, DP011. Mapeamento de direcionamento, não evidência de implementação.

## 2.7. M0.7.2 — Manifestos, identidades e versionamento (aprovado em 06/12/2026)

### Manifesto principal

Arquivo obrigatório repoacademy.json na raiz. JSON UTF-8. Campos aprovados:

| Campo | Tipo | Presença |
|---|---|---|
| schemaVersion | string | Obrigatório; versão RACS |
| contentVersion | string | Obrigatório; versão educacional |
| id | string | Obrigatório; ID estável do conteúdo |
| title | string | Obrigatório |
| description | string | Obrigatório |
| language | string | Obrigatório; BCP 47 |
| authors | array | Obrigatório; autores responsáveis |
| license | string | Obrigatório; identificador SPDX |
| courses | array | Obrigatório; referências a um ou mais cursos |
| trails | array | Opcional; referências a trilhas |
| tags | array | Opcional |
| difficulty | string | Opcional; beginner, intermediate, advanced |
| objectives | array | Opcional |
| prerequisites | array | Opcional |
| cover | string | Opcional; caminho de imagem autorizada |
| homepage | string | Opcional; endereço da página oficial |

Referências estruturais possuem id e path. O exemplo anterior usa authors com name e url opcional; detalhes de tipos internos, cardinalidades e restrições serão consolidados nos schemas. Exemplo ilustrativo, não licença oficial:

```json
{
  "schemaVersion": "1.0.0",
  "contentVersion": "1.0.0",
  "id": "computer-networks",
  "title": "Redes de Computadores",
  "description": "Formação em fundamentos de redes.",
  "language": "pt-BR",
  "authors": [{"name": "RepoAcademy"}],
  "license": "CC-BY-4.0",
  "courses": [{"id": "introduction", "path": "courses/introduction/course.json"}],
  "trails": [{"id": "fundamentals", "path": "trails/fundamentals.json"}]
}
```

Declaração SPDX não prova titularidade ou autorização de uso. Licenças próprias, aceitas na curadoria e política de atribuição continuam pendentes. Dificuldade é informativa, não bloqueio. Interface inicial pt-BR não restringe idiomas dos conteúdos.

### Identidades e referências

IDs: 1–64 caracteres, expressão `^[a-z0-9]+(?:-[a-z0-9]+)*$`, minúsculas ASCII, dígitos e hífens separadores. Títulos não sofrem essa restrição. Identidade da origem é determinada externamente pelo adaptador, inicialmente provider github + ID de repositório obtido da REST API, representável como string; owner/repository são metadados de localização. Verificar comportamento em renomeações/transferências na PoC, sem confiar apenas em redirecionamentos. Não confiar em identidade técnica declarada pelo autor. Forks possuem origem independente.

| Entidade | Escopo de unicidade |
|---|---|
| Conteúdo | Repositório |
| Trilha | Conteúdo |
| Curso | Conteúdo |
| Módulo | Curso |
| Aula | Curso |
| Atividade | Aula |
| Questão | Curso |
| Flashcard | Curso |

Identidade contextualizada: origem + contentId; curso acrescenta courseId; módulo, aula, questão e flashcard acrescentam tipo e ID no curso; atividade usa identidade da aula e activityId; trilha usa identidade do conteúdo e trailId. Representação física no RA-DOC-008. Mudança de pasta, título ou ordem não altera identidade; mover aula/questão/cartão entre módulos do mesmo curso não altera ID. Alteração de ID constitui nova unidade; sem aliases ou transferências automáticas entre origens.

Referências JSON relativas à raiz do repositório, sem caminhos absolutos, URLs arbitrárias, segmentos de navegação proibidos, caracteres de controle, separadores ambíguos ou codificações para contornar validação. Adaptador constrói destinos permitidos; ID de referência deve corresponder ao ID do documento referenciado. Gramática detalhada e tratamento de links Markdown no bloco de recursos.

### Versionamento e revisão semântica

| Dimensão | Regra |
|---|---|
| schemaVersion | SemVer; major incompatível, minor adição compatível, patch correção compatível. Suporte explícito por versão/intervalo; não aceitar automaticamente qualquer versão da mesma major. |
| contentVersion | MAJOR.MINOR.PATCH educacional; patch correções sem mudança de significado, minor adições compatíveis, major reestruturações incompatíveis. Incrementar quando alterar conteúdo publicado. |
| commitSha | SHA completo resolvido externamente; identifica snapshot exato, não deve constar como autorreferência no manifesto. |
| revision | Inteiro positivo, inicial 1, obrigatório em aula, questão e flashcard; identifica mudança semântica individual. |

Incrementar revision em alterações substanciais de objetivo, conhecimento avaliado ou gabarito incorreto; não em correções ortográficas, mudança de localização ou apresentação sem alteração semântica. Entidade completamente distinta preferencialmente recebe novo ID. Curso, módulo e trilha não exigem revision inicialmente. Declaração do autor não comprova equivalência pedagógica.

Mesmo snapshot reimportado não duplica biblioteca; remoção e readição da mesma versão recuperam registros compatíveis. Mesmo ID/revision entre versões é potencialmente compatível, não autorização para transferência automática. Revisões diferentes e entidades removidas preservam histórico sem reutilizar automaticamente estado anterior. Distintos snapshots com mesma contentVersion permanecem distinguíveis por SHA; não substituir automaticamente, sinalizar reutilização inadequada de versão na curadoria. Mudanças exclusivamente em arquivos não educacionais podem manter contentVersion. Não implementar migração automática de progresso, aliases, atualização automática de conteúdo ou transferência entre forks no MVP. Modelo físico e seleção de versão ainda requerem RA-DOC-008; preservar DUC001–DUC003 e ADR-0007.

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DES015 | Campos obrigatórios e opcionais do manifesto |
| DES016 | IDs kebab-case de até 64 caracteres |
| DES017 | Três níveis de dificuldade |
| DES018 | Idiomas BCP 47 |
| DES019 | Identificadores SPDX para licenças |
| DES020 | Identidade contextualizada pela origem |
| DES021 | ID de repositório fornecido pelo GitHub |
| DES022 | Forks com identidades independentes |
| DES023 | Escopos de unicidade por entidade |
| DES024 | IDs de aula, questão e flashcard independentes do módulo |
| DES025 | SemVer para a especificação |
| DES026 | Versionamento educacional MAJOR.MINOR.PATCH |
| DES027 | revision para aula, questão e flashcard |
| DES028 | Preservação de histórico de revisões incompatíveis |
| DES029 | Fixação por commit SHA |
| DES030 | Metadados de origem externos ao manifesto |
| DES031 | Referências JSON relativas à raiz |
| DES032 | Correspondência dos IDs declarados e referenciados |
| DES033 | Sem migração automática de progresso entre versões no MVP |

Rastreabilidade: RF004–RF012, RF014 (adiado), RF077–RF079; RN001–RN006, RN009; RNF006–RNF007, RNF024, RNF030; UC003–UC005, DUC001–DUC003; DP002–DP004; ADR-0005–0009, ADR-0036. Detalhamento aprovado da arquitetura existente; não altera o SAD aprovado ou amplia o MVP. Nenhum schema executável ou teste realizado.

## 2.8. M0.7.3 — Contratos de cursos, módulos, aulas e trilhas (aprovado em 06/12/2026)

### Tipos compartilhados

Identifier conforme seção 2.7; Title, Description, Objective e Prerequisite são strings; Difficulty é beginner/intermediate/advanced; ResourcePath é caminho relativo à raiz; EntityReference é objeto com id e path; Revision inteiro positivo; Required booleano. Verificar correspondência de IDs e existência de recursos.

| Campo | Limite inicial |
|---|---:|
| ID | 64 caracteres |
| Título | 160 caracteres |
| Descrição | 4.000 caracteres |
| Objetivo individual | 500 caracteres |
| Pré-requisito individual | 500 caracteres |
| Tag individual | 64 caracteres |
| Objetivos por entidade | 30 |
| Pré-requisitos por entidade | 30 |
| estimatedMinutes | Inteiro de 1 a 1.440 |

### Contratos aprovados

| Entidade | Campos obrigatórios | Campos opcionais |
|---|---|---|
| Trail | id, title, description, objectives (string[]), courses (Identifier[]) | prerequisites, difficulty, tags, cover |
| Course | id, title, description, objectives (string[]), modules (EntityReference[]) | prerequisites, difficulty, tags, cover |
| Module | id, title, lessons (EntityReference[]) | description, objectives, prerequisites |
| Lesson | id, revision, title, required | description, objectives, prerequisites, estimatedMinutes; content (ResourcePath), activities (EntityReference[]), flashcards (ResourcePath), sujeitos à exigência condicional |

Cada aula contém ao menos um recurso educacional válido e não vazio (teoria, atividade ou coleção de flashcards). Permitir várias atividades e uma coleção de cartões por aula; não exigir arquivos vazios. O contrato interno de atividades e cartões será definido em M0.7.4. Campos textuais seguem tipos compartilhados. Campos não obrigatórios podem ser omitidos. Arrays de hierarquia representam ordem educacional; não exigir campo order.

### Regras de consistência

| ID | Regra |
|---|---|
| RET001 | Trilha referencia ao menos um curso |
| RET002 | Cursos existem no manifesto do mesmo conteúdo/repositório |
| RET003 | Curso não se repete na mesma trilha |
| RET004 | Curso pode participar de várias trilhas |
| RET005 | Ordem do array representa sequência recomendada |
| RET006 | Sequência não bloqueia acesso |
| REC001 | Curso possui ao menos um módulo |
| REC002 | IDs de módulos únicos no curso |
| REC003 | Ordem dos módulos pelo array |
| REC004 | Curso pode existir sem trilha |
| REC005 | Registros do mesmo curso/snapshot compartilhados entre trilhas |
| REM001 | Módulo possui ao menos uma aula |
| REM002 | Módulo pertence a um único curso |
| REM003 | IDs de aulas únicos em todo o curso |
| REM004 | Ordem das aulas pelo array |
| REM005 | Mover aula entre módulos do mesmo curso preserva identidade |

Não reutilizar módulos entre cursos nem associar uma aula estruturalmente a dois módulos. Pré-requisitos textuais e informativos, sem grafo ou bloqueio. Idioma, autoria e licença gerais definidos no manifesto, respeitando atribuições e licenças específicas de terceiros; dificuldade pode ser especializada em curso/trilha; objetivos, pré-requisitos e tags são próprios da entidade. Sem herança genérica recursiva. estimatedMinutes é estimativa do autor, não medição nem condição de conclusão. required determina participação no denominador de progresso; não impede navegação; zero unidades obrigatórias = não aplicável. Aulas opcionais podem ser concluídas; conclusão explícita e independente de acertos. Agregações por unidades, sem média simples nem duplicação de curso compartilhado.

### Exemplo integrado ilustrativo

```json
{
  "id": "fundamentals",
  "title": "Fundamentos de Redes de Computadores",
  "description": "Trilha introdutória.",
  "objectives": ["Compreender fundamentos de redes."],
  "courses": ["introduction", "tcp-ip-architecture"]
}
```

```json
{
  "id": "introduction",
  "title": "Introdução às Redes",
  "description": "Conceitos fundamentais de redes.",
  "objectives": ["Compreender os protocolos."],
  "modules": [{"id": "fundamentals", "path": "courses/introduction/modules/fundamentals/module.json"}]
}
```

```json
{
  "id": "fundamentals",
  "title": "Fundamentos de Redes",
  "lessons": [{"id": "internet-introduction", "path": "courses/introduction/modules/fundamentals/lessons/internet/lesson.json"}]
}
```

```json
{
  "id": "internet-introduction",
  "revision": 1,
  "title": "O que é a Internet?",
  "required": true,
  "estimatedMinutes": 30,
  "content": "courses/introduction/modules/fundamentals/lessons/internet/content.md",
  "activities": [{"id": "internet-quiz", "path": "courses/introduction/modules/fundamentals/lessons/internet/questions.json"}],
  "flashcards": "courses/introduction/modules/fundamentals/lessons/internet/flashcards.json"
}
```

Fragmentos ilustrativos: manifesto deve incluir ambos os cursos da trilha e todos os arquivos necessários devem existir. Não constituem repositório completo validado.

### Validação na importação e antes de uso

| Recurso | Importação | Antes de uso |
|---|---|---|
| Manifesto, trilhas, cursos, módulos, aulas | Validação completa | Reutilizar validação compatível |
| Atividades, questões, flashcards | Validação completa | Reutilizar validação compatível |
| Markdown | Existência e limites conhecidos | Conteúdo, tamanho real e segurança |
| Imagens | Referências previamente declaradas, existência quando obrigatória e limites conhecidos | Formato, tamanho real e segurança |

A ferramenta de autoria deve verificar todos os recursos, inclusive Markdown e imagens. A estratégia seletiva é condicionada à PoC: se não for possível verificar requisitos obrigatórios (incluindo ao menos um recurso válido e não vazio por aula) sem obter seus bytes, obtê-los e validá-los antes da confirmação. Não apresentar importação parcial como concluída; preservar UC003 e RN001. A classificação de recursos obrigatórios e opcionais e a verificação de imagens/links Markdown serão detalhadas nos blocos de recursos e validação.

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DES034 | Tipos compartilhados |
| DES035 | Limites iniciais de metadados textuais |
| DES036 | Campos de trilha |
| DES037 | Cursos em trilhas por ID |
| DES038 | Campos de curso |
| DES039 | Campos de módulo |
| DES040 | Campos de aula |
| DES041 | Pelo menos um recurso educacional válido por aula |
| DES042 | Múltiplas atividades por aula |
| DES043 | Uma coleção de flashcards por aula |
| DES044 | estimatedMinutes opcional |
| DES045 | Ordem natural dos arrays |
| DES046 | Pré-requisitos textuais |
| DES047 | Metadados gerais no manifesto, sem herança genérica |
| DES048 | required obrigatório |
| DES049 | Progresso proporcional a unidades obrigatórias |
| DES050 | Impedir duplicações e referências inconsistentes |
| DES051 | Validar estrutura e dados necessários na importação |
| DES052 | Validação seletiva de recursos maiores, respeitando verificações obrigatórias |

Rastreabilidade: RF004, RF008–RF013, RF016–RF022, RF048–RF050, RF077–RF081; RN001–RN006, RN010–RN016; RNF006–RNF007, RNF024, RNF030; MVP03–MVP05, MVP09, MVP14; UC003, UC005–UC006, UC015–UC016; ADR-0006–0010, ADR-0024, ADR-0036. Sem alteração de arquitetura ou implementação.

## 3. Blocos restantes

| Bloco | Estado |
|---|---|
| M0.7.1 Fundamentos, hierarquia e estrutura | Aprovado; DES001–DES014 |
| M0.7.2 Manifestos, identidades e versionamento | Aprovado; DES015–DES033 |
| M0.7.3 Contratos de cursos, módulos, aulas e trilhas | Aprovado; DES034–DES052 |
| M0.7.4 Questões, atividades e flashcards | Próximo |
| M0.7.5 Markdown, imagens, links e recursos | Pendente |
| M0.7.6 JSON Schemas, validação e compatibilidade | Pendente |
| M0.7.7 Catálogo oficial, modelo de autoria e consolidação | Pendente |

Campos e tipos do manifesto, escopos de identidade e regras de versionamento aprovados; contratos de trilhas, cursos, módulos e aulas também aprovados; restrições internas e contratos de atividades, questões e cartões, chaves físicas, gramática de caminhos, compatibilidade operacional, licença, limites e validação ainda requerem detalhamento. Nenhum teste de viabilidade executado.

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Fundamentos da RACS aprovados (DES001–DES014); início do RA-DOC-007. |
| 0.2.0 | 06/12/2026 | Manifestos, identidades e versionamento aprovados (DES015–DES033). Próximo bloco: contratos educacionais. |
| 0.3.0 | 06/12/2026 | Contratos educacionais aprovados (DES034–DES052); corrigida duplicação editorial que interrompia a expressão regular dos IDs, sem alteração da regra. |
