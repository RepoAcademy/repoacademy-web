# RepoAcademy — Especificação Pública de Conteúdos (RACS)

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-007 |
| Versão documental | 1.1.0 |
| Data | 10/12/2026 |
| Estado | Revisão de DES157 aprovada pelo idealizador em 10/12/2026. Contrato RACS 1.0.0 preservado. |
| Referências | RA-DOC-001/002 v1.0.0; RA-DOC-003–006 v1.1.0; ADR-0004–0011, ADR-0023–0025, ADR-0029–0030, ADR-0034–0036, ADR-0041 |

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
| Aula → Vídeo externo | 0:N (YouTube; ADR-0041) |

Trilha é uma sequência recomendada de cursos, com objetivos; curso é unidade educacional; módulo agrupa aulas; aula é unidade fundamental de aprendizagem. Cursos podem existir sem trilha e participar de múltiplas trilhas locais. Trilhas entre repositórios não integram o MVP. Cada aula deve conter pelo menos um recurso educacional válido (teoria, atividade, flashcards ou vídeo autorizado; seção 2.11). Aulas obrigatórias participam do denominador de progresso; opcionais não bloqueiam a navegação. O progresso e XP não devem ser duplicados pelo compartilhamento de cursos entre trilhas.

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

Especificação Markdown, JSON Schemas versionados e exemplos válidos/inválidos no futuro repoacademy-spec. Organização de referência: specification/, schemas/v1.0.0/, examples/ (minimal-course, complete-course, invalid-content), README, CHANGELOG e CONTRIBUTING; licenciamento conforme seção 2.13. RA-DOC-007 registra decisões; contrato público terá fonte normativa única, evitando duplicação divergente.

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
| assets | string | Opcional; obrigatório quando houver imagens utilizadas (seção 2.10) |
| $schema | string | Opcional; autoria, sem seleção dinâmica (seção 2.12) |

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

Declaração SPDX não prova titularidade ou autorização de uso. Licenças próprias e política de curadoria aprovadas na seção 2.13; formalização das licenças e verificação de direitos pendentes. Dificuldade é informativa, não bloqueio. Interface inicial pt-BR não restringe idiomas dos conteúdos.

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
| Lesson | id, revision, title, required | description, objectives, prerequisites, estimatedMinutes; content (ResourcePath), activities (EntityReference[]), flashcards (ResourcePath), videos (VideoResource[]), sujeitos à exigência condicional (seção 2.11) |

Cada aula contém ao menos um recurso educacional válido e não vazio (teoria, atividade, coleção de flashcards ou referência de vídeo autorizada; seção 2.11). Permitir várias atividades e uma coleção de cartões por aula; não exigir arquivos vazios. O contrato interno de atividades e cartões será definido em M0.7.4. Campos textuais seguem tipos compartilhados. Campos não obrigatórios podem ser omitidos. Arrays de hierarquia representam ordem educacional; não exigir campo order.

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

## 2.9. M0.7.4 — Questões, atividades e flashcards (aprovado em 06/12/2026)

### Contratos

| Entidade | Campos obrigatórios | Campos opcionais |
|---|---|---|
| Activity | id, title, questions (Question[]) | description, objectives, difficulty, estimatedMinutes |
| Question (comum) | id, revision, type, statement | hint, explanation, difficulty, tags |
| Multiple-choice | Campos comuns + options (Option[]), correctOptionId (Identifier) | Campos comuns opcionais |
| True-false | Campos comuns + correctAnswer (boolean) | Campos comuns opcionais |
| Option | id, text | — |
| Flashcard | id, revision, front, back | difficulty, tags |
| FlashcardCollection | flashcards (Flashcard[]) | — |

Um arquivo JSON por atividade, com questões embutidas; coleção de flashcards por aula como objeto contendo array flashcards, sem ID adicional. Tipos compartilhados conforme 2.7–2.8. type aceita exclusivamente multiple-choice e true-false. Alternativas de múltipla escolha têm IDs estáveis no escopo da questão; correctOptionId referencia exatamente uma opção existente, independente da posição. Verdadeiro/falso usa booleano JSON, sem alternativas declaradas. Campos de tipos distintos não são intercambiáveis. Flashcards exclusivamente frente/verso; outros tipos fora do contrato inicial.

statement, text (alternativa), hint, explanation, front e back são strings Markdown conforme perfil de recursos a definir em M0.7.5. Títulos, descrições, objetivos e identificadores são texto simples. Não executar código. Dificuldade editorial informativa e independente da estimativa do FSRS.

### Exemplos ilustrativos

```json
{
  "id": "internet-quiz",
  "title": "Exercícios de Redes",
  "questions": [
    {
      "id": "tcp-transport-protocol",
      "revision": 1,
      "type": "multiple-choice",
      "statement": "Qual protocolo de transporte oferece entrega confiável e orientada à conexão?",
      "options": [{"id":"udp","text":"UDP"},{"id":"tcp","text":"TCP"}],
      "correctOptionId": "tcp",
      "hint": "Considere confirmações e retransmissões.",
      "explanation": "TCP oferece mecanismos de entrega confiável."
    },
    {
      "id": "udp-reliability",
      "revision": 1,
      "type": "true-false",
      "statement": "UDP garante entrega de todos os datagramas.",
      "correctAnswer": false,
      "explanation": "UDP não oferece essa garantia por si só."
    }
  ]
}
```

```json
{
  "flashcards": [
    {"id":"tcp-definition","revision":1,"front":"O que significa TCP?","back":"Transmission Control Protocol."},
    {"id":"udp-definition","revision":1,"front":"O que significa UDP?","back":"User Datagram Protocol."}
  ]
}
```

### Comportamento e histórico

Dica opcional sob demanda antes da confirmação, sem penalizar ou modificar correção. Orientar autoria a não revelar gabarito na dica; qualidade pedagógica requer revisão humana. Explicação opcional após confirmação. Avaliar conforme gabarito da versão estudada, persistir tentativa antes de confirmar registro e exibir resultado, preservar tentativas anteriores e distinguir nova tentativa de reenvio. Não introduzir modos de correção ou pontuação definidos pelo autor. A modelagem poderá avaliar registro de consulta de dica, sem compromisso de novo indicador. Gabaritos públicos não são secretos: ocultação é comportamento da interface, não controle antifraude de prova fiscalizada.

Flashcard apresenta frente, revela verso após ação e permite avaliação; apenas avaliação confirmada modifica agendamento. Estado, dificuldade FSRS, estabilidade, datas, histórico e XP pertencem aos dados individuais. Autor não define esses campos ou comportamento executável. Ordem de arrays define sequência inicial das questões e novos cartões; fila de revisão segue ADR-0022.

Revisão semântica: ortografia, formatação, ordem das opções e dificuldade editorial não exigem incremento se significado preservado. Corrigir gabarito incorreto ou modificar conhecimento avaliado exige incremento; entidade completamente distinta preferencialmente recebe novo ID. Preservar resultados associados ao snapshot e revision, sem recalcular histórico nem migrar progresso automaticamente entre versões.

### Limites iniciais experimentais

| Elemento | Limite |
|---|---:|
| Atividades por aula | 20 |
| Questões por atividade | 200 |
| Alternativas por questão | 2–10 |
| Flashcards por aula | 500 |
| Enunciado | 16.000 caracteres |
| Alternativa | 4.000 caracteres |
| Dica | 4.000 caracteres |
| Explicação | 16.000 caracteres |
| Frente | 8.000 caracteres |
| Verso | 16.000 caracteres |

Todos os limites aplicáveis são simultâneos, inclusive ADR-0036 (JSON 2 MiB, 10.000 questões e 10.000 flashcards por repositório, 50 MiB total). Valores não medidos; validar na PoC e consolidar no contrato de limites.

### Regras de validação

| ID | Regra |
|---|---|
| REQ001 | Pelo menos duas alternativas |
| REQ002 | Até dez alternativas inicialmente |
| REQ003 | IDs únicos de alternativas na questão |
| REQ004 | Gabarito referencia exatamente uma opção existente |
| REQ005 | Enunciado e alternativas válidos e não vazios |
| REQ006 | IDs de alternativas independentes da posição |
| REA001 | Atividade contém ao menos uma questão |
| REA002 | IDs de atividade únicos na aula |
| REA003 | IDs de questão únicos no curso |
| REA004 | Tipo suportado pela versão |
| REA005 | Campos correspondentes ao tipo |
| REA006 | Gabarito válido e inequívoco |
| REA007 | Ordem inicial das questões pelo array |
| REF001 | Coleção declarada contém ao menos um cartão |
| REF002 | IDs de cartões únicos no curso |
| REF003 | Frente e verso válidos e não vazios |
| REF004 | revision inteiro positivo |
| REF005 | Sem estado individual no cartão |
| REF006 | Ordem inicial de cartões novos pelo array |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DES053 | Campos de atividade |
| DES054 | Um JSON por atividade |
| DES055 | Questões com estrutura comum e discriminador type |
| DES056 | Apenas múltipla escolha e verdadeiro/falso |
| DES057 | IDs estáveis das alternativas |
| DES058 | correctOptionId para múltipla escolha |
| DES059 | correctAnswer booleano |
| DES060 | Dicas e explicações opcionais |
| DES061 | Dicas sem penalização direta |
| DES062 | Correção imediata após confirmação |
| DES063 | Campos de flashcard |
| DES064 | Coleção como objeto com array flashcards |
| DES065 | Cartões básicos frente/verso |
| DES066 | Dificuldade editorial independente do FSRS |
| DES067 | Markdown nos campos educacionais especificados |
| DES068 | Preservar histórico por revisão semântica |
| DES069 | Limites específicos experimentais |
| DES070 | Regras de consistência e validação |
| DES071 | Conteúdo não controla XP, agendamento ou execução |

Rastreabilidade: RF023–RF031, RF034–RF039, RF041–RF046, RF052; RN017–RN021, RN023–RN030, RN032–RN035; RNF006–RNF007, RNF022–RNF024, RNF030; MVP06–MVP08; UC007–UC009; ADR-0020–0023, ADR-0025, ADR-0030, ADR-0036. Exemplos ilustrativos, sem schema executável ou implementação.

## 2.10. M0.7.5 — Markdown, imagens, links e recursos (aprovação com ressalva em 06/12/2026)

O idealizador aceitou as sugestões deste bloco e solicitou adicionalmente reprodução de vídeos externos (YouTube, Google Drive e OneDrive) dentro da aplicação, sem armazenar os arquivos de vídeo no GitHub. DES072–DES091 e DES093–DES095 aceitas; DES092 parcialmente aceita para PDFs/áudios e links de vídeo como alternativa. A exclusividade de links externos para vídeo não foi aceita. A proposta de mudança de escopo e arquitetura para incorporação controlada será avaliada antes de concluir o bloco; não altera automaticamente os documentos aprovados.

### Perfil Markdown

RACS Markdown Profile v1: CommonMark e extensões GFM selecionadas. Permitir parágrafos, títulos, ênfase, tachado, listas ordenadas/não ordenadas/aninhadas, citações, separadores, código inline e blocos, tabelas, links HTTPS, imagens locais autorizadas e listas de tarefas somente leitura. Notas de rodapé e alertas GitHub adiados. HTML arbitrário, scripts, CSS, MDX executável e componentes do autor proibidos. Código como texto, linguagem declarativa e fallback legível; realce de sintaxe a avaliar na implementação. Matemática LaTeX/KaTeX como evolução prioritária, não obrigatória no MVP; Mermaid/PlantUML dinâmicos adiados, diagramas exportados em formatos de imagem permitidos. Nenhuma nova dependência aprovada.

### Caminhos

Referências de arquivos nos JSON e em Markdown resolvidas a partir da raiz da revisão fixada. Isso pode reduzir compatibilidade com visualização nativa de Markdown aninhado no GitHub. Caminhos case-sensitive, ASCII com letras, dígitos, hífen, underscore, ponto em nomes válidos e separador /. Proibir espaços, caminhos absolutos, segmentos vazios, . e .., barras invertidas, caracteres de controle, percent encoding, query e fragmento; até 512 caracteres e 20 segmentos. Adaptador constrói URL após validação; detalhes de gramática e casos-limite no bloco de schemas. Restrições sobre caminhos educacionais, não arquivos auxiliares.

### Inventário e imagens

Campo assets (ResourcePath) opcional no manifesto, obrigatório quando houver imagens utilizadas, inclusive capas. Inventário JSON com array images; cada item path e mediaType (image/png, image/jpeg ou image/webp), attribution quando aplicável, com author/license quando exigidos, source HTTPS quando aplicável e title opcional. Toda imagem usada deve estar declarada; não inventariar JSON/Markdown já referenciados nem arquivos auxiliares não utilizados. Atribuição geral não elimina obrigações de terceiros; permitir consulta na interface. Política de licenciamento conforme seção 2.13.

Imagens estáticas somente PNG, JPEG e WebP, obtidas pelo adaptador da revisão fixada, verificadas quanto a formato, bytes, dimensões e animação antes do uso; cache e URL de objeto local, liberada quando desnecessária. Não carregar URLs arbitrárias de imagens, SVG de terceiros, GIF ou AVIF. Imagens informativas exigem alt não vazio; diagramas complexos descrição complementar; capas decorativas tratadas pela interface.

| Limite experimental | Valor |
|---|---:|
| Imagem individual | 5 MiB |
| Largura e altura máximas (cada) | 4.096 pixels |
| Total de pixels por imagem | 8.388.608 |
| Imagens por repositório | 500 |
| Imagens por documento Markdown | 50 |
| Alt | 500 caracteres |

Aplicar limites simultaneamente com ADR-0036; verificar dimensões antes de decodificação potencialmente custosa; validar em PoC.

### Links, acessibilidade e validação

Links externos HTTPS absolutos válidos; rejeitar outros protocolos, links relativos de páginas e âncoras internas inicialmente. Abertura por ação explícita, indicação de destino externo, nova aba com noopener/noreferrer. Não realizar previews, prefetch ou consulta automática de destinos arbitrários. Validação sintática não garante confiabilidade do destino. PDFs e áudios por links; vídeo por link como fallback, com incorporação solicitada ainda em análise. Manter bloqueio de iframes arbitrários e de HTML do autor.

Orientar títulos hierárquicos, alt informativo, descrição de diagramas, links descritivos, tabelas com cabeçalhos, código legível e questões sem dependência exclusiva de cores. Verificações automáticas não substituem curadoria humana.

Obter e validar todo Markdown teórico declarado, JSON estrutural/educacional e inventário durante importação. Verificar referências e existência de imagens, limites verificáveis e declaração. Bytes de imagens podem ser carregados seletivamente somente se verificações obrigatórias da importação já estiverem satisfeitas; se a imagem for indispensável à validade ou verificações não puderem ser concluídas sem bytes, obter/validar antecipadamente. Não confirmar sucesso parcial (UC003/RN001). Links externos: validação sintática e de protocolo, sem acessar destino. Ferramenta de autoria verifica todos os recursos locais. Pipeline: parser, validação de perfil, identificação de referências, transformações autorizadas, sanitização, componentes controlados; react-markdown, remark-gfm, rehype-sanitize, Fetch e Dexie já aprovados.

### Decisões

| ID | Decisão |
|---|---|
| DES072 | RACS Markdown Profile v1 |
| DES073 | CommonMark e extensões selecionadas GFM |
| DES074 | Blocos de código sem execução |
| DES075 | Avaliar realce de sintaxe na implementação |
| DES076 | LaTeX/KaTeX como evolução prioritária |
| DES077 | Diagramas como imagens exportadas inicialmente |
| DES078 | Adiar Mermaid e PlantUML dinâmicos |
| DES079 | Imagens estáticas PNG/JPEG/WebP |
| DES080 | Texto alternativo de imagens informativas |
| DES081 | Caminhos JSON e Markdown relativos à raiz |
| DES082 | Gramática restritiva de caminhos |
| DES083 | assets no manifesto obrigatório quando houver imagens utilizadas |
| DES084 | Inventário centralizado de imagens |
| DES085 | Atribuições específicas de terceiros |
| DES086 | Imagens obtidas pelo Content Source Adapter |
| DES087 | Validação de imagens e URLs de objetos locais |
| DES088 | Limites experimentais de imagens |
| DES089 | Links externos HTTPS válidos |
| DES090 | Sem acesso automático a destinos externos arbitrários |
| DES091 | Proteções de navegação externa |
| DES092 | Refinada e aprovada: PDFs e áudios por links externos; vídeo YouTube incorporado com link alternativo, conforme DES096–DES109. |
| DES093 | Diretrizes de acessibilidade de autoria |
| DES094 | Obter e validar Markdown na importação |
| DES095 | Carregamento seletivo de imagens sem comprometer validade |

### Histórico da solicitação de mudança — vídeo externo (resolvida na seção 2.11)

O idealizador solicitou reprodução incorporada de vídeos referenciados, sem hospedar os vídeos no GitHub. Avaliar contrato declarativo de mídia, componente controlado com provedores e origens permitidos, acionamento explícito, fallback para link externo, permissões e disponibilidade sem login, privacidade, acessibilidade e ausência de cache do vídeo. YouTube, Google Drive e OneDrive são provedores solicitados; suporte efetivo depende de PoC. Não há autorização para HTML/iframe arbitrário ou credenciais privadas. O RA-DOC-004 MVP04, RF013, ADR-0011, ADR-0034 e ADR-0035 devem ser reconciliados por mudança explícita antes de aprovação técnica. CSP e política de referrer precisam ser avaliadas (YouTube requer identificação da origem). Nenhum ADR aprovado foi alterado; nenhuma implementação realizada.

Rastreabilidade: RF013, RN001, RN009, RNF006, RNF022–RNF027, RNF030; MVP04, UC003, UC005; ADR-0010–0011, ADR-0030, ADR-0034–0036; DP011.

## 2.11. Complemento M0.7.5 — Vídeos externos (aprovado em 06/12/2026)

A solicitação registrada na seção 2.10 foi aprovada pelo idealizador com YouTube como provedor inicial do MVP. A ressalva DES092 está resolvida; esta seção prevalece sobre as formulações anteriores de pendência e sobre a enumeração anterior dos recursos de aula. RA-DOC-003–006 v1.1.0 e ADR-0041 formalizam a mudança.

### Contrato VideoResource

Campo opcional videos (array VideoResource) em Lesson; IDs únicos na aula, ordem do array. Quando declarado, contém ao menos um vídeo. Ao menos um recurso educacional válido dentre content, activities, flashcards e videos. O único provider reconhecido no MVP é youtube; google-drive e onedrive são candidatos a extensões posteriores, não valores válidos iniciais. A gramática final de URL e limites por aula serão definidos em M0.7.6.

| Campo | Tipo | Presença |
|---|---|---|
| id | Identifier | Obrigatório |
| title | String | Obrigatório |
| provider | Enum (youtube inicialmente) | Obrigatório |
| url | URL HTTPS autorizada | Obrigatório |
| description | String | Opcional |
| durationSeconds | Inteiro positivo | Opcional, informativo |
| startSeconds | Inteiro não negativo | Opcional, se suportado |
| transcript | ResourcePath Markdown | Opcional |

Exemplo ilustrativo (ID real deve existir e permitir incorporação):

```json
{
  "id": "tcp-introduction",
  "revision": 1,
  "title": "Introdução ao TCP",
  "required": true,
  "videos": [
    {
      "id": "tcp-video",
      "title": "Videoaula sobre TCP",
      "provider": "youtube",
      "url": "https://www.youtube.com/watch?v=VIDEO_ID",
      "transcript": "lessons/tcp/transcript.md"
    }
  ]
}
```

Transcrição declarada é recurso local, validado na importação. Aulas só com vídeo são permitidas, com recomendação de material acessível complementar. Validar estrutura, provedor, URL e referências locais antes da importação; não acessar provedor automaticamente. Validade da referência não prova disponibilidade/reprodução remota. Curadoria e PoC verificam vídeos autorizados; falhas posteriores são tratadas no player. SHA fixa referência, não mídia. Aplicação não armazena vídeo, não mede tempo assistido nem conclui aula por reprodução. Player oficial construído pelo adaptador após ação explícita, aviso de privacidade, link alternativo sempre visível, sem autoplay nem credenciais. Não aceitar iframe ou HTML arbitrário. Limitar CSP e política de referrer segundo ADR-0041; demais provedores não habilitados. Legendas, tela cheia e velocidade conforme suporte; título acessível e transcrição recomendada.

| ID | Decisão aprovada |
|---|---|
| DES096 | Videoaulas externas incorporadas |
| DES097 | Campo videos na aula |
| DES098 | Múltiplos vídeos por aula |
| DES099 | Aulas exclusivamente compostas por vídeos válidos |
| DES100 | Adaptador por provedor, somente YouTube inicialmente |
| DES101 | YouTube no MVP; Drive e OneDrive experimentais, adoção posterior condicionada |
| DES102 | Transcrição Markdown opcional |
| DES103 | Player após ação explícita |
| DES104 | Sem hospedagem ou cache de arquivo de vídeo |
| DES105 | Link externo como alternativa |
| DES106 | Conclusão independente da reprodução |
| DES107 | Revisar CSP e segurança conforme ADR-0041 |
| DES108 | Dados de aprendizagem independentes do provedor |
| DES109 | Experimentos de vídeo na PoC |

POC-VID01/02 YouTube público/não listado; 03 Drive; 04 OneDrive pessoal; 05 OneDrive institucional; 06 mobile; 07 privado/indisponível; 08 CSP e isolamento; 09 ausência de conexão prévia; 10 ausência de login obrigatório. 03–05 são exploratórios, sem compromisso de adoção no MVP. Rastreabilidade: RF013, CA007, MVP04, UC003/005, AMVP016, ADR-0041. Nenhum teste realizado.

## 2.12. M0.7.6 — JSON Schemas, validação e compatibilidade (aprovado em 06/12/2026)

### Contrato estrutural e seleção de versão

JSON Schema Draft 2020-12, diretórios schemas/v1.0.0/ e versões completas coexistentes. Arquivos common, manifest, trail, course, module, lesson, activity, question, flashcard, flashcard-collection, asset-inventory, video-resource (sufixo .schema.json); catálogo no bloco seguinte. Identificadores $id exclusivos e estáveis, referências resolvidas no build, $defs/$ref compartilhados. Não carregar schemas fornecidos por conteúdo não confiável. Campo $schema opcional nos documentos estruturados para autoria, jamais seleciona schema de runtime; schemaVersion do manifesto seleciona versão explicitamente suportada. Esquemas completos e pacote de conformidade serão produzidos na etapa autorizada; exemplos aqui são fragmentos.

Tipos compartilhados: Identifier, Title, Description, Revision, Difficulty, Objective, Prerequisite, ResourcePath, EntityReference, Language (BCP 47), License (SPDX), SemanticVersion, Markdown, HttpsUrl, Author e estimatedMinutes. Restrições anteriores preservadas. revision inteiro 1–9007199254740991. Strings obrigatórias não vazias nem somente espaços; campos opcionais omitidos em vez de null salvo autorização expressa. JSON UTF-8 válido; rejeitar chaves duplicadas antes de parser que descarte ocorrências; limites de bytes/profundidade durante processamento. Campos desconhecidos rejeitados (additionalProperties false ou unevaluatedProperties conforme composição), sem coerção, remoção ou preenchimento de defaults; Ajv strict true, coerceTypes/removeAdditional/useDefaults false, validadores Standalone de schemas oficiais no build. Formatos BCP47/SPDX/URL e relações exigem verificações explícitas, não confiar apenas em anotação format. Sem código externo executável.

Lesson exige id/revision/title/required e anyOf entre content, activities, flashcards, videos; cada campo declarado válido, arrays de recursos não vazios e existência verificada semanticamente/referencialmente. Question oneOf entre multiple-choice e true-false, com type const em cada ramo e campos incompatíveis rejeitados. Unicidade por propriedade id é regra semântica (uniqueItems compara elementos completos). Manter tipos e contratos anteriores.

### Vídeos

Apenas youtube. URLs HTTPS em youtube.com ou www.youtube.com com /watch?v=ID, youtu.be/ID, www.youtube.com/embed/ID. Validar host exato, caminho e ID; sem credenciais ou portas não padrão; não resolver redirecionamentos arbitrários. Descartar parâmetros de compartilhamento, não propagar parâmetros do autor ao player; startSeconds explícito determina início quando suportado. Playlists/canais não suportados. Construir destino autorizado no adaptador conforme ADR-0041, sem conexão prévia. Limites propostos e aceitos como experimentais: 20 vídeos/aula, URL 2048 caracteres, título 160, descrição 4000, duração 1–86400 s, início 0–86399 s, início menor que duração quando ambos presentes. Validação da referência não comprova reprodução; curadoria verifica separadamente.

### Níveis e limites

| ID | Nível | Finalidade |
|---|---|---|
| VAL01 | Sintática | JSON, UTF-8, chaves duplicadas |
| VAL02 | Compatibilidade | Versão suportada |
| VAL03 | Estrutural | Campos, tipos, cardinalidades |
| VAL04 | Semântica | IDs, gabaritos, regras |
| VAL05 | Referencial | Arquivos, relações, pertencimento |
| VAL06 | Segurança | Caminhos, URLs, formatos, perfil Markdown e limites |
| VAL07 | Editorial | Recomendações e curadoria humana |

VAL01–06 verificações obrigatórias conforme aplicabilidade; VAL07 avisos/revisão humana, sem confundir validade técnica e qualidade. Verificar tamanho, codificação e complexidade antes e durante processamento; percorrer somente recursos declarados, controlar visitados, impedir ciclos e duplicações de pertencimento. Referência ausente, ID divergente, imagem não declarada, transcrição ausente e caminhos proibidos são erros; imagem declarada não usada aviso; arquivos auxiliares não referenciados permitidos. Validar Markdown e todos os JSON obrigatórios na importação; imagens necessárias à validade antecipadamente; demais bytes seletivamente conforme seção 2.10. Autoria valida todos os recursos locais. Vídeos e links externos não acessados automaticamente na importação.

Limites prévios simultâneos (ADR-0036 e seções 2.8–2.11): manifesto 256 KiB, JSON 2 MiB, Markdown 512 KiB, imagem 5 MiB, total de recursos locais 50 MiB, 100 módulos, 1000 aulas, 10000 questões, 10000 cartões, 500 imagens por repositório, JSON 32 níveis, 20 atividades/aula, 200 questões/atividade, 500 cartões/aula, 4 downloads simultâneos, demais limites textuais/imagens e caminhos já aprovados. Novos limites experimentais: 50 cursos/repositório, 50 trilhas/repositório, 50 autores, 30 tags/entidade, 1000 vídeos/repositório, 10000 recursos locais referenciados, 200 diagnósticos/execução. Vídeo externo não integra orçamento de bytes, transcrição local integra. Limite de backup pertence ao RA-DOC-008. Contagem operacional, detalhes de gramática e testes de limites devem ser formalizados antes de publicação normativa. Limite de diagnósticos não pode mascarar falha; se interromper verificações obrigatórias, não retornar valid.

### Diagnósticos e relatório

Diagnóstico: severity (error/warning/info), code estável, stage, file e pointer JSON Pointer quando aplicáveis, message compreensível, suggestion opcional. Códigos independentes do idioma e implementação. Catálogo inicial:

| Código | Significado |
|---|---|
| RACS-SYN-001 | JSON inválido |
| RACS-SYN-002 | Chave duplicada |
| RACS-VER-001 | Versão não suportada |
| RACS-STR-001 | Campo obrigatório ausente |
| RACS-STR-002 | Tipo incorreto |
| RACS-STR-003 | Campo desconhecido |
| RACS-SEM-001 | ID duplicado |
| RACS-SEM-002 | ID incompatível |
| RACS-SEM-004 | Gabarito inválido |
| RACS-REF-001 | Arquivo inexistente |
| RACS-SEC-001 | Caminho proibido |
| RACS-SEC-002 | URL não autorizada |
| RACS-SEC-003 | HTML não permitido |
| RACS-SEC-004 | Provedor de vídeo não suportado |
| RACS-LIM-001 | Tamanho excedido |
| RACS-LIM-002 | Quantidade excedida |
| RACS-IO-001 | Falha de conexão |
| RACS-IO-002 | Limite de requisições |
| RACS-EDU-001 | Descrição de imagem potencialmente inadequada |

Prefixos SYN, VER, STR, SEM, REF, SEC, LIM, IO e EDU. Relatório: status, schemaVersion quando disponível, summary (errors/warnings), diagnostics. valid: verificações obrigatórias do modo concluídas; invalid: violação obrigatória demonstrada; unsupported: versão/recurso não suportado; incomplete: verificações não concluídas por falha/limite operacional. Limite normativo de conteúdo violado = invalid; falha operacional = incomplete se não demonstrada violação impeditiva. Somente valid autoriza importação; não declarar sucesso parcial. Os modos importação e autoria compartilham regras, com diferença explícita de abrangência; validade técnica não certifica reprodução remota, licença ou qualidade pedagógica.

### Núcleo e ferramentas de autoria

Núcleo de validação independente de React, IndexedDB, Vercel e acesso GitHub, com adaptadores de fonte local/remota, schemas oficiais compilados Standalone e regras semânticas compartilhadas. CLI planejada (nome ilustrativo @repoacademy/validator, não publicado): validate, --json, --strict (avisos impeditivos no modo estrito), --version, --help. Códigos: 0 válido no modo, 1 inválido/falha estrita, 2 argumentos/configuração, 3 não suportado, 4 incompleto. Sem geração automática, migração ou correção de arquivos inicialmente. Equivalência entre aplicação e CLI nas mesmas verificações sobre os mesmos dados. SemVer da especificação preservado; versão nova pode suportar contratos antigos explicitamente, leitor antigo não precisa aceitar campos/versões futuras. Não migrar automaticamente conteúdo/progresso.

### Conformidade

Suíte versionada conformance/valid e conformance/invalid (incluindo resultados unsupported/incomplete e casos de falha simulados); resultados/códigos esperados, exemplos mínimos e completos.

| ID | Cenário | Resultado |
|---|---|---|
| CONF001 | Curso mínimo | valid |
| CONF002 | Múltiplos cursos | valid |
| CONF003 | Curso compartilhado em trilhas | valid |
| CONF004 | Aula teórica | valid |
| CONF005 | Aula de exercícios | valid |
| CONF006 | Aula de flashcards | valid |
| CONF007 | Aula com referência YouTube válida (sem atestar disponibilidade) | valid |
| CONF008 | Aula sem recursos | invalid |
| CONF009 | IDs duplicados | invalid |
| CONF010 | Gabarito inexistente | invalid |
| CONF011 | Caminho fora do repositório | invalid |
| CONF012 | Imagem não declarada | invalid |
| CONF013 | Versão desconhecida | unsupported |
| CONF014 | Campos desconhecidos | invalid |
| CONF015 | Chaves JSON duplicadas | invalid |
| CONF016 | Provedor de vídeo não suportado | unsupported |
| CONF017 | Arquivo acima do limite | invalid |
| CONF018 | Falha de rede impede conclusão | incomplete |
| CONF019 | Conteúdo executável não autorizado | invalid |
| CONF020 | ID divergente da referência | invalid |

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DES110 | Sete níveis de validação |
| DES111 | Schemas em diretórios de versão completa |
| DES112 | Definições compartilhadas $defs/$ref |
| DES113 | Rejeitar campos desconhecidos |
| DES114 | Validação sem mutação ou coerção |
| DES115 | Ajv strict e Standalone |
| DES116 | anyOf para composição de aulas |
| DES117 | oneOf com discriminador type para questões |
| DES118 | Validação semântica de IDs, gabaritos e relações |
| DES119 | Normalização YouTube em adaptador controlado |
| DES120 | Limites experimentais adicionais |
| DES121 | Rejeitar chaves JSON duplicadas |
| DES122 | Verificar recursos antes e durante processamento |
| DES123 | Diagnósticos estruturados |
| DES124 | Códigos estáveis de erro |
| DES125 | Severidades error, warning, info |
| DES126 | Resultados valid, invalid, unsupported, incomplete |
| DES127 | Modos importação e autoria |
| DES128 | Núcleo compartilhado |
| DES129 | CLI de validação planejada |
| DES130 | Relatórios JSON e códigos de saída |
| DES131 | Registro explícito de versões suportadas |
| DES132 | Não carregar schemas arbitrários |
| DES133 | Suíte versionada de conformidade |
| DES134 | Equivalência de regras entre CLI e aplicação |
| DES135 | $schema opcional para autoria, sem seleção dinâmica |

Rastreabilidade: RF008–RF013, RF077–RF081; RN001–RN006, RN009; RNF006–RNF007, RNF022–RNF025, RNF030, RNF046; UC003, UC015–UC018, MVP04/MVP14; ADR-0009, ADR-0029, ADR-0036, ADR-0041. Nenhum schema executável, CLI, pacote ou teste implementado.

## 2.13. M0.7.7 — Catálogo oficial, autoria e consolidação (aprovado em 06/12/2026)

### Catálogo oficial

Repositório repoacademy-catalog separado, catalog.json único no MVP, README, LICENSE, CONTRIBUTING, CURATION, CHANGELOG, modelo de PR e workflow de validação planejados. Catálogo referencia conteúdos; não hospeda cópias dos cursos. Schema próprio, independente da RACS, a formalizar em catalog.schema.json com tipos compartilhados quando pertinentes.

| Entidade | Campos obrigatórios | Campos opcionais |
|---|---|---|
| Catalog | catalogSchemaVersion (SemVer), updatedAt (UTC), entries (CatalogEntry[]) | — |
| CatalogEntry | source (SourceReference), contentId, schemaVersion, contentVersion, title, description, language, authors, license, reviewedAt (UTC) | difficulty, tags, cover, objectives, prerequisites |
| SourceReference | provider (github), repositoryId (string), owner, repository, commitSha (SHA completo) | — |

Metadados são projeção do manifesto do snapshot aprovado; não fonte independente de verdade. CI verifica identidade, versão e correspondência dos metadados, inclusive campos opcionais quando presentes. Uma revisão recomendada por identidade contextualizada de conteúdo, histórico no Git. Entrada oficial não dispensa validação técnica no cliente. Catálogo consumido em runtime de origem oficial controlada, validado antes de substituir cache; manter última versão válida em falha ou incompatibilidade, indicar possível desatualização e indisponibilidade se não houver cache. Atualização ou remoção de entrada não substitui conteúdo da biblioteca nem apaga histórico; remoção emergencial não garante revogação de cópias offline.

Exemplo ilustrativo de M0 com tema de redes. O curso de referência vigente consta em DES157.
```json
{
  "catalogSchemaVersion": "1.0.0",
  "updatedAt": "2026-12-06T15:00:00Z",
  "entries": [
    {
      "source": {
        "provider": "github",
        "repositoryId": "123456789",
        "owner": "RepoAcademy",
        "repository": "course-computer-networks",
        "commitSha": "<commit-sha-completo>"
      },
      "contentId": "computer-networks",
      "schemaVersion": "1.0.0",
      "contentVersion": "1.0.0",
      "title": "Redes de Computadores",
      "description": "Formação em fundamentos de redes.",
      "language": "pt-BR",
      "authors": [{"name": "RepoAcademy"}],
      "license": "CC-BY-4.0",
      "reviewedAt": "2026-12-06T15:00:00Z"
    }
  ]
}
```

### Curadoria

Produtor publica repositório, valida, submete PR no catálogo; CI controlada verifica dados e revisão fixada sem executar scripts/workflows/instaladores dos candidatos; mantenedor revisa e decide, merge somente após aprovação. Conteúdo oficial distinto do independente na descoberta; indicação não certifica qualidade acadêmica nem segurança absoluta. Importação direta continua independente, não implica inclusão.

| ID | Critério | Natureza |
|---|---|---|
| CUR001 | Repositório público e acessível | Obrigatório |
| CUR002 | Especificação suportada | Obrigatório |
| CUR003 | Validação técnica concluída com sucesso | Obrigatório |
| CUR004 | Identidade e versão verificadas | Obrigatório |
| CUR005 | Autoria identificada | Obrigatório |
| CUR006 | Licenciamento adequado | Obrigatório |
| CUR007 | Ausência de conteúdo executável não autorizado | Obrigatório |
| CUR008 | Objetivos educacionais coerentes | Obrigatório |
| CUR009 | Correção conceitual | Obrigatório |
| CUR010 | Gabaritos consistentes | Obrigatório |
| CUR011 | Flashcards pedagogicamente adequados quando existentes | Obrigatório |
| CUR012 | Acessibilidade dos recursos | Obrigatório |
| CUR013 | Organização e clareza | Obrigatório |
| CUR014 | Referências bibliográficas quando pertinentes | Recomendado |
| CUR015 | Transcrições ou alternativas textuais para vídeos | Recomendado |
| CUR016 | Vídeos autorizados e reproduzíveis quando existentes | Obrigatório |

### Licenciamento aprovado (DP012)

| Artefato próprio | Licença escolhida |
|---|---|
| Software repoacademy-web | MIT |
| Documentação pública da RACS | CC BY 4.0 |
| JSON Schemas | MIT |
| Validador e ferramentas de autoria | MIT |
| Estrutura técnica do template | MIT |
| Conteúdos educacionais de exemplo | CC BY 4.0 |
| Curso autoral Primeiros passos no RepoAcademy | CC BY 4.0 |
| Metadados originais do catálogo | CC BY 4.0 |

Escolha de política aprovada; aplicação formal dos textos de licença, escopo de arquivos e verificação de titularidade/compatibilidade ainda pendentes na criação/publicação autorizada. Não relicenciar materiais de terceiros; preservar atribuições e obrigações específicas. Catálogo aceita após revisão CC-BY-4.0, CC-BY-SA-4.0 (respeitar condições), CC0-1.0 e MIT/Apache-2.0 quando apropriadas aos recursos. NC/ND para avaliação individual futura; sem licença ou todos os direitos reservados não incluir sem autorização adequada, conforme política aprovada. Declaração SPDX não comprova direitos. Incorporação de vídeo requer autorização e condições do provedor; licença do curso não se estende ao vídeo. Separar licença do software e documentação/conteúdo onde coexistirem; não afirmar concessão de licença antes de formalizar a aplicação.

### Template e autoria

repoacademy-template será GitHub Template Repository, exemplo mínimo funcional e validável, manifesto na raiz, curso/módulo/aula de exemplo, Markdown, atividade e flashcards, README, licença(s), instruções, workflow de validação controlado e configuração VS Code opcional. Autor cria repositório do template, personaliza manifesto, organiza unidades, escreve materiais, inclui atividades/cartões/vídeos opcionais, valida e corrige, publica, testa importação e solicita curadoria se desejar. Não criar editor visual no MVP. O primeiro curso oficial aprovado é **Primeiros passos no RepoAcademy**, no repositório planejado `course-repoacademy-guide`. O recorte de M2-D cobre importação, navegação e versões na biblioteca. Segundo repositório mínimo independente, preferencialmente de outro domínio, demonstra interpretação sem alteração da aplicação.

### Governança e consolidação

Versões independentes de aplicação, RACS, validador, template, schema do catálogo, conteúdo, schema físico IndexedDB e backup. Mudanças: proposta, análise de compatibilidade, aprovação, alteração do contrato, testes de conformidade e publicação versionada. Preservar artefatos normativos de versões publicadas; sem mudanças silenciosas. RA-DOC-007 estabelece linha de base documental; futura RACS v1.0.0 normativa exige schemas completos, regras, exemplos, testes, validador reproduzível, catálogo e template funcionais, sem confundir aprovação documental com lançamento. Consolidar a leitura dos contratos: assets e $schema opcionais nos escopos aprovados, vídeos válidos como recurso de aula, caminhos Markdown relativos à raiz, versão suportada explícita, revisão semântica, metadados de catálogo verificados, limites experimentais sujeitos à PoC e direitos de terceiros preservados. SHA fixa referência local ao vídeo, não seus bytes. Não alterar escopo ou arquitetura fora das aprovações existentes.

### Decisões aprovadas

| ID | Decisão |
|---|---|
| DES136 | Catálogo único catalog.json inicialmente |
| DES137 | Schema do catálogo com versão independente |
| DES138 | Campos de CatalogEntry |
| DES139 | Referências oficiais por identidade de origem e SHA |
| DES140 | Projeção de metadados no catálogo |
| DES141 | Correspondência de metadados com manifesto |
| DES142 | Uma revisão recomendada por conteúdo |
| DES143 | Preservação de biblioteca e histórico |
| DES144 | Último catálogo válido em falhas |
| DES145 | Submissão por Pull Request |
| DES146 | Validação automatizada e revisão humana |
| DES147 | Critérios CUR001–CUR016 |
| DES148 | Sem execução de código dos candidatos |
| DES149 | Distinguir oficial de independente |
| DES150 | MIT para software, schemas e ferramentas próprias |
| DES151 | CC BY 4.0 para documentação e conteúdos educacionais autorais |
| DES152 | Política de licenças aceitas |
| DES153 | Preservar licenças e atribuições de terceiros |
| DES154 | GitHub Template Repository |
| DES155 | Modelo mínimo funcional e validável |
| DES156 | Fluxo de autoria e validação |
| DES157 | Primeiros passos no RepoAcademy como primeiro curso oficial, por revisão aprovada em 10/12/2026 |
| DES158 | Versionamentos independentes |
| DES159 | Preservar versões publicadas |
| DES160 | Consolidação e aprovação integral do RA-DOC-007 |

Rastreabilidade: RF002, RF004–RF005, RF077–RF081; RN001–RN009; RNF006–RNF007, RNF043–RNF046; MVP02/MVP14, UC002/UC003/UC015–UC018, DUC008, AMVP002/AMVP018; ADR-0004, ADR-0008–0010, ADR-0038, ADR-0041; DP012. Aprovação integral do RA-DOC-007 pelo idealizador em 06/12/2026; 160 DES aprovadas, sem execução de PoC ou publicação do contrato executável.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.7.1 Fundamentos, hierarquia e estrutura | Aprovado; DES001–DES014 |
| M0.7.2 Manifestos, identidades e versionamento | Aprovado; DES015–DES033 |
| M0.7.3 Contratos de cursos, módulos, aulas e trilhas | Aprovado; DES034–DES052 |
| M0.7.4 Questões, atividades e flashcards | Aprovado; DES053–DES071 |
| M0.7.5 Markdown, imagens, links e recursos | Aprovado; DES072–DES109, YouTube inicial |
| M0.7.6 JSON Schemas, validação e compatibilidade | Aprovado; DES110–DES135 |
| M0.7.7 Catálogo oficial, modelo de autoria e consolidação | Aprovado; DES136–DES160 |

Linha de base de engenharia aprovada integralmente. Permanecem pendentes schemas completos, gramáticas e restrições operacionais exatas, suíte de conformidade executável, validador/CLI, catálogo e template funcionais, formalização das licenças, curso de referência, PoC, chaves físicas (RA-DOC-008), validação de limites, segurança e publicação normativa. Nenhum teste de viabilidade executado.

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Fundamentos da RACS aprovados (DES001–DES014); início do RA-DOC-007. |
| 0.2.0 | 06/12/2026 | Manifestos, identidades e versionamento aprovados (DES015–DES033). Próximo bloco: contratos educacionais. |
| 0.3.0 | 06/12/2026 | Contratos educacionais aprovados (DES034–DES052); corrigida duplicação editorial que interrompia a expressão regular dos IDs, sem alteração da regra. |
| 0.4.0 | 06/12/2026 | Questões, atividades e flashcards aprovados (DES053–DES071); avanço para Markdown e recursos. |
| 0.5.0 | 06/12/2026 | Markdown e recursos aprovados com ressalva (DES072–DES095, DES092 parcial); registrada solicitação de reprodução incorporada de vídeos externos. |
| 0.6.0 | 06/12/2026 | Ressalva resolvida: YouTube no MVP, DES096–DES109 aprovadas; ADR-0041 e documentos correlatos revisados. |
| 0.7.0 | 06/12/2026 | Estratégia de schemas, validação e compatibilidade aprovada (DES110–DES135); avanço para catálogo, autoria e consolidação. |
| 1.0.0 | 06/12/2026 | Catálogo, autoria, licenciamento e consolidação aprovados (DES136–DES160); aprovação integral do RA-DOC-007 e avanço para modelagem de dados. |
| 1.1.0 | 10/12/2026 | DES157 revisada com aprovação do idealizador: o guia de uso passa a ser o curso oficial de referência. As versões de schema da RACS e do catálogo permanecem 1.0.0. |
