# RepoAcademy — Arquitetura de Software (SAD)

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-006 |
| Versão | 1.1.1 |
| Data | 10/12/2026 |
| Estado | Arquitetura aprovada em 06/12/2026. Referência de conteúdo atualizada conforme decisão de 10/12/2026. |
| Referências | RA-DOC-001/002 v1.0.0; RA-DOC-003–005 v1.1.0 |

## 1. Objetivo e restrições

Definir a solução técnica para o MVP aprovado sem iniciar a implementação. Preservar a execução client-side, React, TypeScript, Vercel, IndexedDB, LocalStorage, conteúdo independente, ausência de backend próprio ou login obrigatório e portabilidade de dados. O documento estabelece a linha de base arquitetural aprovada, sujeita à validação técnica das hipóteses registradas e ao detalhamento posterior.

## 2. Direcionadores arquiteturais

| ID | Direcionador | Origem |
|---|---|---|
| DA001 | Execução client-side | RNF001 |
| DA002 | Independência dos conteúdos | RF077, RNF006 |
| DA003 | Modularidade e manutenção | RNF008 |
| DA004 | Integridade dos dados | RNF029, RNF032–RNF036 |
| DA005 | Segurança de conteúdos externos | RNF022–RNF030 |
| DA006 | Privacidade e autonomia | RNF027, RN039–RN044 |
| DA007 | Extensibilidade | RNF009 |
| DA008 | Testabilidade | RNF040–RNF042 |
| DA009 | Baixo custo operacional | TAP R07 |
| DA010 | Eficiência e desempenho | RNF017–RNF021 |

## 3. M0.6.1 — Fundamentos arquiteturais (aprovados)

O idealizador aceitou as recomendações do bloco em 06/12/2026. As decisões aprovadas são registradas nos quatro ADRs abaixo.

| ADR | Decisão |
|---|---|
| [ADR-0001](adr/ADR-0001-architecture-style.md) | Monólito modular client-side |
| [ADR-0002](adr/ADR-0002-module-organization.md) | Organização híbrida orientada a domínios |
| [ADR-0003](adr/ADR-0003-dependency-boundaries.md) | Separação de responsabilidades, dependências internas e adaptadores proporcionais |
| [ADR-0004](adr/ADR-0004-repository-organization.md) | Repositórios independentes por artefato do ecossistema |

### 3.1. Visão de contexto

```mermaid
flowchart LR
  V[Vercel: distribuição estática] --> B[Navegador: aplicação React e TypeScript]
  E[Estudante] --> B
  B --> I[(IndexedDB: dados estruturados)]
  B --> L[(LocalStorage: preferências)]
  B --> G[GitHub: conteúdos públicos e catálogo]
```

As setas representam relações de acesso, não envio de progresso ao GitHub. Não há backend próprio na V1.

### 3.2. Organização lógica inicial

```text
src/
├── app/
├── modules/
│   ├── catalog/
│   ├── content/
│   ├── library/
│   ├── learning/
│   ├── assessment/
│   ├── review/
│   ├── progress/
│   ├── gamification/
│   ├── backup/
│   └── settings/
├── infrastructure/
└── shared/
```

Separações internas domain/application/infrastructure/presentation e testes serão introduzidas conforme responsabilidades concretas. O domínio não depende de React, GitHub, Vercel ou IndexedDB. Casos de uso coordenam regras e persistência; infraestrutura implementa portas relevantes; apresentação não concentra regras fundamentais. Evitar ciclos e barramento de eventos complexo no MVP. Exemplo UC006: coordenar conclusão e XP elegível de forma consistente e confirmar somente após persistência.

### 3.3. Ecossistema

- repoacademy-web: aplicação e documentação de engenharia (existente).
- repoacademy-spec: contrato e schemas públicos (planejado).
- repoacademy-catalog: catálogo oficial curado (planejado).
- repoacademy-template: modelo de autoria (planejado).
- `course-repoacademy-guide` e demais `course-*`: conteúdos próprios independentes (planejados).
- Repositórios de terceiros compatíveis permanecem sob controle dos autores.

Não criar um repositório por módulo interno. Novos conteúdos compatíveis não devem exigir alteração no código da aplicação.

## 3.4. M0.6.2 — Motor de conteúdos (aprovado)

[ADR-0005 — Distribuição de conteúdos via REST e Raw com adaptadores](adr/ADR-0005-content-distribution.md) aceito em 06/12/2026.

- REST para identificação, metadados necessários e resolução de referências; Raw para obtenção de arquivos públicos.
- O Content Engine acessa conteúdos por uma porta definida a partir de suas necessidades. O adaptador GitHub REST + Raw será a única implementação inicial de produção; validação e interpretação independem do transporte.
- ZIP e Releases serão comparados na PoC, sem compromisso de suporte no MVP. Trees pode complementar a inspeção; demais mecanismos são alternativas, não funcionalidades aprovadas.
- Não implementar adaptadores especulativos ou fallback automático. Validar CORS, limites, desempenho e tratamento de falhas na PoC.
- DCE001 aceito com o refinamento da fronteira de adaptadores. DCE002–DCE012 aceitos em 06/12/2026. DP010 definida em nível arquitetural; refinamentos e validação técnica pendentes.

| ADR | Decisão | DCE |
|---|---|---|
| [ADR-0006](adr/ADR-0006-declarative-content.md) | Formatos declarativos e manifesto | DCE002–DCE003 |
| [ADR-0007](adr/ADR-0007-content-identity-versioning.md) | Identidade estável e versionamento de conteúdos | DCE004–DCE006 |
| [ADR-0008](adr/ADR-0008-official-catalog.md) | Catálogo independente e curadoria | DCE007 |
| [ADR-0009](adr/ADR-0009-shared-content-validation.md) | JSON Schema e validação compartilhada | DCE008–DCE009 |
| [ADR-0010](adr/ADR-0010-content-cache.md) | Cache de conteúdos e carregamento controlado | DCE010–DCE011 |
| [ADR-0011](adr/ADR-0011-safe-content-rendering.md) | Renderização declarativa e segura | DCE012 |

### Fluxo lógico aprovado

```mermaid
flowchart TD
  A[Catálogo oficial ou origem indicada] --> B[Content Source Port]
  B --> C[GitHub REST + Raw]
  C --> D[Manifesto e recursos da revisão fixada]
  D --> E[Validação estrutural e semântica compartilhada]
  E --> F[Modelo educacional validado]
  F --> G[Cache de conteúdo]
  F --> H[Renderização segura e módulos de aprendizagem]
  H --> I[(Dados individuais separados)]
```

- Formatos: Markdown para teoria, JSON para dados estruturados, manifesto como ponto de entrada; schema público Draft 2020-12. Estrutura e campos definitivos no RA-DOC-007.
- Identidade: origem contextualizada, IDs educacionais independentes de caminho, versão de schema, versão de conteúdo e SHA completo. Não substituir automaticamente versões diferentes; preservar histórico.
- Catálogo: repositório independente, referências aprovadas, submissão por PR, validação automatizada e curadoria humana. Importação independente não inclui automaticamente no catálogo.
- Cache: recursos imutáveis com cache-first e catálogo mutável com reconsulta; dados do estudante separados logicamente. Carregamento seletivo com validação obrigatória de importação e de cada recurso antes de usar.
- Renderização: conteúdo declarativo, sem código executável, HTML/CSS arbitrário, MDX ou componentes fornecidos pelo autor.

### Experimentos previstos na PoC

| ID | Experimento |
|---|---|
| POC-CE01 | Consultar repositório público sem autenticação |
| POC-CE02 | Resolver referência para commit específico |
| POC-CE03 | Obter Raw no navegador e verificar CORS |
| POC-CE04 | Validar manifestos válidos e inválidos |
| POC-CE05 | Renderizar aula Markdown |
| POC-CE06 | Bloquear conteúdo executável não autorizado |
| POC-CE07 | Armazenar e recuperar conteúdo no IndexedDB |
| POC-CE08 | Reutilizar cache sem requisições redundantes |
| POC-CE09 | Importar segundo repositório independente |
| POC-CE10 | Tratar indisponibilidade e restrições de requisição |

Complementar com a comparação delimitada de ZIP e Releases prevista no ADR-0005. Nenhum experimento realizado. Ajv e react-markdown permanecem candidatos; escolha de bibliotecas pendente.

## 3.5. M0.6.3 — Persistência, consistência e estado (aprovado)

DPE001–DPE015 aprovadas pelo idealizador em 06/12/2026.

| ADR | Decisão | DPE |
|---|---|---|
| [ADR-0012](adr/ADR-0012-indexeddb-access.md) | Dexie.js sobre IndexedDB | DPE001 |
| [ADR-0013](adr/ADR-0013-storage-organization.md) | Organização lógica do armazenamento | DPE002–DPE003, DPE012 |
| [ADR-0014](adr/ADR-0014-transactional-integrity.md) | Consistência transacional, idempotência e eventos de XP | DPE004–DPE006 |
| [ADR-0015](adr/ADR-0015-persistence-ports.md) | Contratos de persistência específicos | DPE007, DPE015 |
| [ADR-0016](adr/ADR-0016-react-state.md) | Gerenciamento de estado e fonte de verdade | DPE008–DPE009 |
| [ADR-0017](adr/ADR-0017-local-schema-migrations.md) | Versionamento e migrações locais | DPE010 |
| [ADR-0018](adr/ADR-0018-logical-backup.md) | Backup lógico e restauração | DPE011–DPE012 |
| [ADR-0019](adr/ADR-0019-storage-concurrency.md) | Concorrência entre abas e proteção do armazenamento | DPE013–DPE014 |

- Dexie.js sobre IndexedDB, sem serviço em nuvem. Banco único com coleções de dados individuais, cache recuperável e controle. LocalStorage para preferências simples do dispositivo; preferências portáveis em IndexedDB para restauração atômica, cópia visual auxiliar reconstruível se necessária. Refinamento aprovado de RNF005, classificação definitiva no RA-DOC-008.
- IndexedDB como fonte de verdade. React nativo e consultas reativas; Zustand somente se necessidade demonstrada.
- Transações compartilhadas para alterações relacionadas, restrições de unicidade e identidades estáveis; histórico individual de XP, sem Event Sourcing geral.
- Repository específico e fronteira transacional, sem adaptadores remotos antecipados.
- Migrações versionadas incrementais, sem reset automático em falha.
- Backup JSON lógico versionado, sem cache recuperável; validar e confirmar antes de substituir integralmente; oferecer exportação prévia. Preservar referências e histórico mesmo se conteúdo remoto indisponível.
- Proteção entre abas por revisão esperada e geração de dados; notificações não substituem integridade. Web Locks candidata. Monitorar quota, descartar cache antes de dados individuais e informar riscos de perda; definir origem estável.

```mermaid
flowchart TD
  UI[React] --> UC[Casos de uso]
  UC --> P[Contratos Repository e transação]
  P --> D[Dexie]
  D --> I[(IndexedDB)]
  I --> Q[Consultas reativas]
  Q --> UI
  I --> B[Backup lógico]
  UI --> L[LocalStorage: preferências simples]
```

Coleções e contratos de dados apresentados na discussão são conceituais; RA-DOC-008 detalhará chaves, índices, formatos, migrações e limites. DP006 e DP009 definidos em nível arquitetural, não encerrados em detalhe. Validar transações abortadas, idempotência, concorrência, migração, quota e backup em navegadores reais. Nenhum teste executado.

## 3.6. M0.6.4 — Algoritmos e regras de aprendizagem (aprovado)

DAL001–DAL018 aprovadas pelo idealizador em 06/12/2026.

| ADR | Decisão | DAL |
|---|---|---|
| [ADR-0020](adr/ADR-0020-spaced-repetition-algorithm.md) | FSRS e ts-fsrs | DAL001–DAL002, DAL004–DAL005 |
| [ADR-0021](adr/ADR-0021-scheduler-boundary.md) | Contrato, configuração e versionamento do agendador | DAL003, DAL006–DAL007, DAL018 |
| [ADR-0022](adr/ADR-0022-review-queues.md) | Estados dos cartões e filas de revisão | DAL008–DAL011 |
| [ADR-0023](adr/ADR-0023-assessment-engine.md) | Correção e histórico de exercícios | DAL012–DAL013 |
| [ADR-0024](adr/ADR-0024-learning-metrics.md) | Cálculo de progresso e desempenho | DAL014–DAL015 |
| [ADR-0025](adr/ADR-0025-xp-eligibility.md) | Elegibilidade de XP e eventos de aprendizagem | DAL016–DAL017 |

- FSRS via ts-fsrs, retenção desejada inicial de 90%, parâmetros padrão e sem otimizador individual. Meta estimada, não garantia.
- Scheduler Port com relógio controlável, versões de biblioteca/modelo/configuração/estado identificadas; avaliações Errei, Difícil, Bom, Fácil.
- Novos, pendentes (data <= agora) e futuros; sessões separadas, recomendação de revisar primeiro, ordenação por vencimento ou sequência educacional, desempate por ID. Remoção suspende fila sem excluir histórico.
- Exercícios de resposta única e verdadeiro/falso, correção após confirmação e tentativas preservadas com versão de origem.
- Progresso = aulas obrigatórias concluídas / aulas obrigatórias do escopo × 100; desempenho = tentativas corretas / válidas × 100. Denominadores vazios: não aplicável ou não disponível, respectivamente.
- XP: 10 na primeira conclusão; 5 em revisão regular elegível inclusive Errei. Sem XP no primeiro estudo, etapas curtas de aprendizagem/reaprendizagem ou repetição de evento. Transações e unicidade conforme ADR-0014.

### Cenários de teste propostos

| ID | Cenário |
|---|---|
| TAL001 | Correção de múltipla escolha |
| TAL002 | Correção de verdadeiro/falso |
| TAL003 | Preservação de tentativas |
| TAL004 | Progresso agregado por unidades |
| TAL005 | Desempenho sem tentativas |
| TAL006 | Primeira avaliação de cartão |
| TAL007 | Quatro classificações |
| TAL008 | Vencimento no instante exato |
| TAL009 | Histórico e estado persistidos |
| TAL010 | Suspensão e recuperação de revisões |
| TAL011 | XP sem duplicação |
| TAL012 | Sem XP em reaprendizagem curta |
| TAL013 | Agendamento com relógio/configuração controlados |
| TAL014 | Compatibilidade após restauração |

Versão exata do modelo, parâmetros operacionais e formato persistido sujeitos à validação e detalhamento. Nenhum teste ou implementação executado.

## 3.7. M0.6.5 — Stack tecnológica (aprovado)

DST001–DST017 aprovadas pelo idealizador em 06/12/2026.

| ADR | Decisão | DST |
|---|---|---|
| [ADR-0026](adr/ADR-0026-build-toolchain.md) | Vite e ambiente de desenvolvimento | DST001–DST003, DST017 |
| [ADR-0027](adr/ADR-0027-client-routing.md) | Navegação com React Router | DST004 |
| [ADR-0028](adr/ADR-0028-ui-styling.md) | Estilização e componentes acessíveis | DST005–DST006, DST010 |
| [ADR-0029](adr/ADR-0029-schema-validation-tooling.md) | Validação com Ajv Standalone | DST007 |
| [ADR-0030](adr/ADR-0030-markdown-tooling.md) | Bibliotecas de renderização Markdown | DST008 |
| [ADR-0031](adr/ADR-0031-http-client.md) | Comunicação HTTP nativa | DST009 |
| [ADR-0032](adr/ADR-0032-test-toolchain.md) | Ferramentas de testes automatizados | DST011–DST014 |
| [ADR-0033](adr/ADR-0033-continuous-quality.md) | Qualidade de código e integração contínua | DST015–DST017 |

| Responsabilidade | Tecnologia selecionada |
|---|---|
| Interface/build | React, TypeScript strict, Vite |
| Desenvolvimento | Node.js 24 LTS, npm, lockfile e npm ci |
| Navegação | React Router declarativo / BrowserRouter |
| Estilos | CSS Modules, CSS Custom Properties, HTML semântico, Radix UI seletivo |
| Estado e dados | React nativo, Dexie, IndexedDB, LocalStorage |
| Repetição espaçada | FSRS / ts-fsrs |
| HTTP | Fetch API |
| Validação | JSON Schema 2020-12, Ajv Standalone, regras semânticas |
| Markdown | react-markdown, remark-gfm, rehype-sanitize |
| Visualização | HTML/CSS/SVG; sem biblioteca de gráficos inicialmente |
| Testes | Vitest, React Testing Library, user-event, fake-indexeddb, Playwright, axe-core |
| Qualidade | ESLint, Prettier, TypeScript, Vitest Coverage |
| Automação | GitHub Actions, Dependabot |
| Distribuição | Vercel estática; GitHub REST + Raw para conteúdos |
| Documentação | Markdown, Mermaid, PlantUML |

Scripts propostos: dev, build, typecheck, lint, format:check, test, test:coverage, test:e2e e check. Não adotar inicialmente Next.js, Redux, Zustand, Axios, TanStack Query/SWR, Tailwind, biblioteca de gráficos, Storybook, Service Worker, Docker, Firebase/Supabase ou backend próprio. Evoluções exigem justificativa e aprovação quando pertinente.

Ajv gera validadores conhecidos no build sem exigir unsafe-eval em produção. Markdown sem HTML arbitrário nem MDX executável. Simulação IndexedDB e Playwright WebKit não substituem validação em navegadores reais. Versões, licenças e vulnerabilidades devem ser verificadas antes da adoção prática. Nenhuma biblioteca instalada ou workflow configurado.

## 3.8. M0.6.6 — Segurança, qualidade e infraestrutura (aprovado)

DSQ001–DSQ020 aprovadas pelo idealizador em 06/12/2026.

| ADR | Decisão | DSQ |
|---|---|---|
| [ADR-0034](adr/ADR-0034-trust-boundaries.md) | Fronteiras de confiança e defesa em profundidade | DSQ001–DSQ004 |
| [ADR-0035](adr/ADR-0035-browser-security-headers.md) | CSP e cabeçalhos de segurança | DSQ005–DSQ006 |
| [ADR-0036](adr/ADR-0036-import-safety-limits.md) | Segurança e limites de importação | DSQ007–DSQ008 |
| [ADR-0037](adr/ADR-0037-local-privacy.md) | Privacidade e tratamento dos dados locais | DSQ009–DSQ011 |
| [ADR-0038](adr/ADR-0038-supply-chain-security.md) | Segurança da cadeia de dependências, repositórios e CI | DSQ012–DSQ014 |
| [ADR-0039](adr/ADR-0039-deployment-environments.md) | Infraestrutura, ambientes e publicação | DSQ015–DSQ017 |
| [ADR-0040](adr/ADR-0040-quality-gates.md) | Quality Gates e validação arquitetural | DSQ018–DSQ020 |

- Defesa em profundidade; conteúdos e backups não confiáveis; imagens autorizadas da revisão fixada (PNG/JPEG/WebP), sem SVG de terceiros, HTML arbitrário ou código executável.
- CSP restritiva e cabeçalhos; referência no ADR-0035, a testar com a stack.
- Destinos de importação controlados e limites experimentais no ADR-0036, não resultados de benchmark.
- Sem analytics/telemetria remota nem criptografia própria inicial; informar sensibilidade de backups e metadados técnicos recebidos pelos provedores.
- Dependências revisadas, lockfile e CI de privilégio mínimo, Actions por SHA, main protegida e curadoria sem execução de código dos autores.
- Development/Preview/Production, origem oficial estável e publicação explícita; sem backend.
- WCAG 2.2 AA como referência; Quality Gates e metas do SRS preservados. Não há evidências de cumprimento ainda.

## 3.9. M0.6.7 — Consolidação (aprovada)

Esta seção organiza decisões já aceitas, sem aprovar tecnologias adicionais. As vistas são conceituais, em Mermaid, inspiradas nos níveis C4; não são diagramas de implementação nem evidência de implantação.

### Vista 1 — Contexto do sistema

```mermaid
flowchart LR
  S[Estudante / visitante] -->|estuda e gerencia dados| R[RepoAcademy]
  P[Produtor] -->|publica conteúdo| G[GitHub público]
  M[Mantenedor] -->|curadoria e publicação| G
  G -->|conteúdo e catálogo| R
  V[Vercel] -->|distribui aplicação estática| R
  R -->|exportação solicitada| F[Arquivo de backup local]
  F -->|restauração confirmada| R
```

GitHub/Vercel recebem requisições técnicas, não registros individuais de aprendizagem. O autor e mantenedor não acessam os dados do estudante por privilégio na aplicação.

### Vista 2 — Containers e execução

```mermaid
flowchart LR
  S[Estudante] --> UI
  V[Vercel: artefato estático HTTPS] -->|HTML CSS JS| UI
  subgraph B[Navegador — aplicação RepoAcademy]
    UI[SPA React / TypeScript]
    DB[(IndexedDB)]
    LS[(LocalStorage)]
    UI -->|Dexie| DB
    UI -->|preferências simples| LS
  end
  UI -->|REST e Raw por HTTPS| G[GitHub público]
  UI -->|download e leitura local| F[Backup JSON]
```

A SPA é a única unidade de execução da aplicação; IndexedDB e LocalStorage são mecanismos do navegador, não serviços remotos ou containers implantáveis independentemente. CLI/validador de autoria e CI são ferramentas externas à aplicação em execução.

### Vista 3 — Componentes lógicos da SPA

```mermaid
flowchart TD
  UI[Apresentação React / rotas] --> APP[Composição e casos de uso]
  APP --> C[Catalog / Content / Library]
  APP --> L[Learning / Assessment / Review]
  APP --> P[Progress / Gamification]
  APP --> B[Backup / Settings]
  C --> SP[Porta de conteúdo]
  SP --> GH[Adaptador GitHub REST e Raw]
  C --> V[Validador compartilhado e renderizador controlado]
  L --> SC[Porta do agendador]
  SC --> FS[Adaptador FSRS]
  C --> R[Contratos de persistência e transação]
  L --> R
  P --> R
  B --> R
  R --> D[Adaptador Dexie]
  D --> I[(IndexedDB)]
```

Setas indicam colaboração lógica em runtime; dependências de código respeitam ADR-0003 e contratos internos. Domínio não importa React, Dexie, GitHub ou detalhes do FSRS. Não criar camadas ou interfaces sem responsabilidade real.

### Fluxos críticos

| Fluxo | Sequência lógica | Invariante |
|---|---|---|
| UC003 importação | Resolver origem/SHA → manifesto → validar estrutura/recursos obrigatórios → confirmar → registrar biblioteca | Falha não substitui estado válido; carregamento seletivo só após verificações exigidas |
| UC006 conclusão | Ler estado dentro da transação → concluir → XP elegível → commit → feedback | Conclusão e recompensa atômicas/idempotentes |
| UC007 questão | Selecionar → confirmar → corrigir conforme versão → persistir tentativa/sessão → feedback | Tentativas anteriores preservadas; não confirmadas fora das métricas |
| UC008–UC009 cartão | Revelar → avaliar → agendar → verificar revisão esperada → persistir estado/histórico/XP elegível | Visualização não altera agenda; não duplicar eventos |
| UC011–UC012 backup | Exportar snapshot lógico; importar → validar → oferecer exportação → confirmar → transação de substituição → reconstruir cópias auxiliares | Arquivo inválido não altera dados; cache não integra backup |
| UC013 exclusão | Explicar escopo → oferecer backup → confirmar → excluir e trocar geração → atualizar abas | Operações de geração antiga não recriam dados |

### Rastreabilidade arquitetural com as entregas do MVP

Identificadores de ADR abreviados abaixo com prefixo ADR-0 implícito (001 = ADR-0001). Mapeamento representativo de responsabilidades, não prova de cobertura funcional.

| MVP | Entrega | Componente | ADRs |
|---|---|---|---|
| MVP01 | Acesso público | app, presentation | 001, 027, 039 |
| MVP02 | Catálogo educacional | catalog, content | 005, 008–010 |
| MVP03 | Importação e biblioteca | content, library | 005–010, 013–015, 036 |
| MVP04 | Motor de conteúdos | content | 005–011, 029–031, 034–036 |
| MVP05 | Aprendizagem guiada | learning, progress | 002–003, 014–016, 024 |
| MVP06 | Exercícios interativos | assessment | 014, 023 |
| MVP07 | Flashcards | review | 020–022 |
| MVP08 | Repetição espaçada | review | 020–022, 014 |
| MVP09 | Progresso e desempenho | progress | 016, 023–024 |
| MVP10 | Gamificação básica | gamification | 014, 025 |
| MVP11 | Persistência local | infrastructure, modules | 012–019 |
| MVP12 | Exportação e importação de progresso | backup | 013–019, 036–037 |
| MVP13 | Configurações | settings | 013, 016, 028 |
| MVP14 | Ecossistema de conteúdos | spec, catalog, template, cursos | 004, 006–009, 029, 038 |

### Rastreabilidade com requisitos não funcionais

| RNF | ADRs (abreviados) | Responsabilidade |
|---|---|---|
| RNF001–003 | 001, 026, 039 | SPA estática, React/TS/Vercel |
| RNF004–005 | 012–013, 018 | IndexedDB e LocalStorage; refinamento de preferências portáveis |
| RNF006–009 | 003–009, 015, 017–018, 029 | Contratos independentes/versionados, fronteiras e extensibilidade |
| RNF010–016 | 016, 027–028, 032, 040 | Interface, teclado, contraste, feedback e indicadores |
| RNF017–021 | 010, 026–028, 031, 040 | Desempenho, cache, feedback, carregamento controlado |
| RNF022–026 | 009, 011, 029–031, 034–038 | Validação, execução restrita, credenciais e HTTPS |
| RNF027–030 | 014, 018–019, 034–037 | Privacidade, confirmação, integridade e limites |
| RNF031–036 | 012–019, 037, 039 | Preservação, falhas, migrações e backups |
| RNF037–039 | 027–028, 032, 040 | Navegadores, nenhuma extensão, pt-BR conforme SRS |
| RNF040–042 | 003, 015, 021, 032–033, 040 | Regras testáveis, testes críticos e cobertura |
| RNF043–046 | 004, 006–009, 033, 038, 040 | Documentação, ADRs, automação e contrato público |

As 14 entregas e os 46 RNF estão representados na matriz documental, agrupados quando pertinente. Os 40 RNF Must Have continuam obrigatórios; seis Should Have são metas técnicas. A matriz não comprova atendimento, não substitui rastreabilidade RF/RN/CA/AMVP do RA-DOC-005 nem testes futuros.

### Revisão de coerência e questões em aberto

| Tema | Resultado da revisão | Encaminhamento |
|---|---|---|
| Seleção de bibliotecas | ADR-0009/0011 citam candidatos históricos; ADR-0029/0030 formalizam Ajv e Markdown | Ler decisões em conjunto; preservar histórico |
| RNF005 | ADR-0013/0018 aprovam refinamento para preferências portáveis no IndexedDB e simples no LocalStorage | Classificar preferências e formalizar rastreabilidade no RA-DOC-008; não alterar SRS silenciosamente |
| Carregamento sob demanda | UC003 requer verificação de recursos obrigatórios antes de confirmar importação | Definir requisitos mínimos verificáveis em RA-DOC-007 e testar na PoC |
| Identidade/versionamento | SHA fixo garante referência a snapshot, mas não equivalência semântica nem disponibilidade eterna | RA-DOC-007/008: chaves, revisão de conteúdo e compatibilidade |
| Backup e limites | Limite experimental de 50 MiB pode ser insuficiente para histórico acumulado | RA-DOC-008/011: validar capacidade de exportar/restaurar dados válidos sem truncamento |
| CSP e Radix | Política inicial pode conflitar com estilos inline de componentes | PoC/RA-DOC-011: testar e propor ajustes justificados |
| Publicação e rollback | Promoção controlada depende do plano e rollback de código não reverte IndexedDB | RA-DOC-014: compatibilidade, migrações e procedimento de release |
| Licenças | Licenças próprias e compatibilidade de dependências/conteúdos ainda não definidas | Governança DP012 antes de publicação |
| Validação de qualidade | Metas e matriz de navegadores aprovadas, sem medições | RA-DOC-010: ambientes, evidências e testes reais |

### Hipóteses prioritárias de viabilidade

| ID proposto | Hipótese a testar |
|---|---|
| HVA01 | REST/Raw, CORS e limites funcionam no navegador sem credenciais |
| HVA02 | Conteúdo independente é interpretável em dois repositórios compatíveis, sem alteração da aplicação |
| HVA03 | Validadores Standalone e Markdown restrito funcionam sob CSP |
| HVA04 | Cache e importação seletiva satisfazem UC003 e limites de memória/quota |
| HVA05 | Transações Dexie, idempotência, duas abas e migrações preservam dados |
| HVA06 | Backup válido restaura em outro perfil; inválido não altera dados |
| HVA07 | FSRS e avaliações compatíveis geram agendamentos reproduzíveis sob configuração controlada |
| HVA08 | Build SPA, URLs diretas, cabeçalhos e publicação controlada funcionam na Vercel |
| HVA09 | Fluxos essenciais atendem acessibilidade e desempenho nos ambientes definidos |

Relacionar estes grupos aos POC-CE01–10, TAL001–14 e futuros testes, sem assumir que todos serão executados no mesmo incremento. A prova de conceito não foi iniciada.

### Disposição das decisões pendentes do SRS

DP001 resolvida no MVP; DP005, DP007, DP008 (MVP), DP010 definidas arquiteturalmente; DP016 definida no MVP e ADR-0023. DP002–004, DP006, DP009 e DP011 possuem direcionamento aprovado, mas detalhamento pendente de especificação, modelagem e segurança; DP012 governança; DP013 estratégia de testes; DP014–015 adiadas conforme escopo. Versões exatas de dependências, parâmetros operacionais, identidade, limites, domínio e evidências continuam pendentes.

## 3.10. Revisão arquitetural aprovada — vídeos externos

[ADR-0041](adr/ADR-0041-external-video-playback.md) introduz exceção estrita ao bloqueio geral de frames (ADR-0011, ADR-0034, ADR-0035). Aprovada em 06/12/2026 para MVP04/RF013: apenas YouTube inicialmente, Google Drive/OneDrive exploratórios e condicionados a aprovação posterior. Sem backend, autenticação própria ou dependências obrigatórias adicionais. Content Engine valida referência declarativa; apresentação usa adaptador YouTube e player controlado por ação explícita; não executar HTML do autor. CSP frame-src restrito e referrer específico a validar; demais controles preservados. Link externo de fallback sempre disponível. Dados individuais não são transmitidos ao provedor; vídeo não integra cache/backup. O provedor pode receber dados técnicos e de reprodução. SHA fixa referência e não bytes externos. HVA10/POC-VID01–10: validar reprodução, falhas, privacidade, acessibilidade e CSP; experimentos Drive/OneDrive não obrigatórios para MVP. Nenhuma implantação ou teste realizado.

## 4. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.6.1 Fundamentos | Aprovado; ADR-0001–0004 |
| M0.6.2 Motor de conteúdos e GitHub | Aprovado; ADR-0005–0011 |
| M0.6.3 Persistência, consistência e estado | Aprovado; ADR-0012–0019 |
| M0.6.4 Algoritmos e regras de aprendizagem | Aprovado; ADR-0020–0025 |
| M0.6.5 Stack tecnológica e bibliotecas | Aprovado; ADR-0026–0033 |
| M0.6.6 Segurança, qualidade e infraestrutura | Aprovado; ADR-0034–0040 |
| M0.6.7 Consolidação e ADRs | Aprovado integralmente em 06/12/2026 |

O contrato definitivo dos manifestos, refinamentos de distribuição, cache e segurança, versão e configuração operacional do algoritmo de revisão, modelo físico de persistência e migrações, versões exatas das bibliotecas, licenças e políticas de segurança permanecem pendentes. Não foram realizados testes de viabilidade, implementação ou criação dos demais repositórios.

## 5. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Registro dos fundamentos aprovados e início da consolidação do SAD. |
| 0.2.0 | 06/12/2026 | Registro da estratégia inicial REST + Raw e fronteira de adaptadores (ADR-0005); demais decisões do motor pendentes. |
| 0.3.0 | 06/12/2026 | Aprovação das demais decisões do motor de conteúdos (ADR-0006–0011), registro dos experimentos previstos e avanço para persistência. |
| 0.4.0 | 06/12/2026 | Persistência, consistência e estado aprovados (ADR-0012–0019); avanço para algoritmos de aprendizagem. |
| 0.5.0 | 06/12/2026 | Algoritmos e regras de aprendizagem aprovados (ADR-0020–0025); avanço para stack tecnológica. |
| 0.6.0 | 06/12/2026 | Stack tecnológica aprovada (ADR-0026–0033); avanço para segurança, qualidade e infraestrutura. |
| 0.7.0 | 06/12/2026 | Segurança, qualidade e infraestrutura aprovadas (ADR-0034–0040); proposta de consolidação, vistas, fluxos, rastreabilidade e hipóteses. |
| 1.0.0 | 06/12/2026 | Aprovação integral da arquitetura pelo idealizador, preservando os 40 ADRs, as hipóteses técnicas e pendências. Avanço para RA-DOC-007. |
| 1.1.0 | 06/12/2026 | ADR-0041 aprovado: incorporação controlada de YouTube no MVP, refinando ADR-0011/0034/0035; demais provedores condicionados à PoC. |
| 1.1.1 | 10/12/2026 | Atualizada a referência ao primeiro repositório de conteúdo conforme RA-DOC-004 v1.2.0 e RA-DOC-012 v1.1.0. A separação arquitetural dos repositórios foi preservada. |
