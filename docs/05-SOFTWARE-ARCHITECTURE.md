# RepoAcademy — Arquitetura de Software (SAD)

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-006 |
| Versão | 0.6.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.6.1–M0.6.5 aprovados |
| Referências | RA-DOC-001 a RA-DOC-005, v1.0.0 |

## 1. Objetivo e restrições

Definir a solução técnica para o MVP aprovado sem iniciar a implementação. Preservar a execução client-side, React, TypeScript, Vercel, IndexedDB, LocalStorage, conteúdo independente, ausência de backend próprio ou login obrigatório e portabilidade de dados. O documento completo ainda não está aprovado.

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
- course-computer-networks e demais course-*: conteúdos próprios independentes (planejados).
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

## 4. Blocos restantes

| Bloco | Estado |
|---|---|
| M0.6.1 Fundamentos | Aprovado; ADR-0001–0004 |
| M0.6.2 Motor de conteúdos e GitHub | Aprovado; ADR-0005–0011 |
| M0.6.3 Persistência, consistência e estado | Aprovado; ADR-0012–0019 |
| M0.6.4 Algoritmos e regras de aprendizagem | Aprovado; ADR-0020–0025 |
| M0.6.5 Stack tecnológica e bibliotecas | Aprovado; ADR-0026–0033 |
| M0.6.6 Segurança, qualidade e infraestrutura | Próximo |
| M0.6.7 Consolidação e ADRs | Pendente |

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
