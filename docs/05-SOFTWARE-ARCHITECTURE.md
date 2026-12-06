# RepoAcademy — Arquitetura de Software (SAD)

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-006 |
| Versão | 0.2.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.6.1 aprovado e M0.6.2 parcialmente aprovado |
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

## 3.4. M0.6.2 — Motor de conteúdos (aprovação parcial)

[ADR-0005 — Distribuição de conteúdos via REST e Raw com adaptadores](adr/ADR-0005-content-distribution.md) aceito em 06/12/2026.

- REST para identificação, metadados necessários e resolução de referências; Raw para obtenção de arquivos públicos.
- O Content Engine acessa conteúdos por uma porta definida a partir de suas necessidades. O adaptador GitHub REST + Raw será a única implementação inicial de produção; validação e interpretação independem do transporte.
- ZIP e Releases serão comparados na PoC, sem compromisso de suporte no MVP. Trees pode complementar a inspeção; demais mecanismos são alternativas, não funcionalidades aprovadas.
- Não implementar adaptadores especulativos ou fallback automático. Validar CORS, limites, desempenho e tratamento de falhas na PoC.
- DCE001 aceito com o refinamento da fronteira de adaptadores. DCE002–DCE012 e ADR-0006–0011 permanecem propostas pendentes. DP010 parcialmente resolvida; política de cache ainda pendente.

## 4. Blocos restantes

| Bloco | Estado |
|---|---|
| M0.6.1 Fundamentos | Aprovado; ADR-0001–0004 |
| M0.6.2 Motor de conteúdos e GitHub | Parcialmente aprovado; ADR-0005 |
| M0.6.3 Persistência, consistência e estado | Pendente |
| M0.6.4 Algoritmos e regras de aprendizagem | Pendente |
| M0.6.5 Stack tecnológica e bibliotecas | Pendente |
| M0.6.6 Segurança, qualidade e infraestrutura | Pendente |
| M0.6.7 Consolidação e ADRs | Pendente |

O formato definitivo dos manifestos, refinamentos de distribuição e política de cache, algoritmo de revisão, persistência e migrações, bibliotecas, licenças e políticas de segurança permanecem pendentes. Não foram realizados testes de viabilidade, implementação ou criação dos demais repositórios.

## 5. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | Registro dos fundamentos aprovados e início da consolidação do SAD. |
| 0.2.0 | 06/12/2026 | Registro da estratégia inicial REST + Raw e fronteira de adaptadores (ADR-0005); demais decisões do motor pendentes. |
