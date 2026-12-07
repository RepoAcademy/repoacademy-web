# RepoAcademy — Estratégia de Testes

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-010 |
| Versão documental | 0.1.0 |
| Data | 06/12/2026 |
| Estado | Em elaboração; M0.10.1 aprovado |
| Referências | RA-DOC-003–006 v1.1.0; RA-DOC-007–009 v1.0.0; ADR-0032/0033/0038/0040 |

## 1. Objetivo

Planejar verificações incrementais e reproduzíveis de requisitos, regras educacionais, integridade local, segurança, acessibilidade e regressões. Preservar MVP e arquitetura; M0 documental, sem instalar dependências, implementar testes ou publicar aplicação.

## 2. Estratégia

### 2.1. M0.10.1 — Política de qualidade e estratégia geral (aprovado em 06/12/2026)

| ID | Princípio |
|---|---|
| PQT001 | Qualidade desde a concepção |
| PQT002 | Testes proporcionais aos riscos |
| PQT003 | Reprodutibilidade |
| PQT004 | Automação recorrente |
| PQT005 | Independência das regras de negócio |
| PQT006 | Rastreabilidade |
| PQT007 | Prevenção de regressões |
| PQT008 | Integridade dos dados |
| PQT009 | Segurança desde a implementação |
| PQT010 | Acessibilidade como requisito |
| PQT011 | Evidências acima de suposições |
| PQT012 | Simplicidade e manutenibilidade |

Priorizar por risco: críticos restauração, IndexedDB, conteúdo externo executável, importação, concorrência; altos FSRS, correção, XP, progresso, acessibilidade, navegação; médio identidade visual (defeitos que impedem uso podem ser altos/críticos). Classificação inicial, detalhar RA-DOC-013. Qualidade incremental, não somente release. 

| Nível | Responsabilidade |
|---|---|
| Unidade | Regras isoladas, cálculos, identidades, transições, elegibilidade |
| Contrato | RACS, catálogo, RABF, portas e adaptador FSRS |
| Componentes | Comportamento observável, seleção, feedback, revelação, foco e confirmação |
| Integração | Conteúdo/cache, persistência, concorrência, migrações, transações, histórico e XP |
| E2E | Descoberta, aprendizagem, prática, retenção, portabilidade e recuperação |
| Manual/exploratório | Compatibilidade real, acessibilidade, experiência e avaliação voluntária |

Pirâmide conceitual, sem proporção obrigatória; evitar repetir combinações já comprovadas no nível apropriado. ADR-0032: Vitest, Vitest Coverage, React Testing Library, user-event, fake-indexeddb, Playwright e axe-core. ADR-0033: TypeScript, ESLint, Prettier, GitHub Actions e Dependabot quando habilitado; lockfile/npm ci, scripts padronizados já definidos. Versões, licenças e compatibilidade a conferir na implementação. Simuladores não substituem navegadores reais.

Cobertura RNF042 (Should Have): núcleo de regras de negócio >=80% linhas, >=70% branches, medir escopo explícito; exclusões de gerados justificadas. Não substituir testes críticos por percentual. Particionamento, limites (ex.: 50 MiB -1, igual, +1 byte, dentro do limite ainda exige validação), tabelas de decisão, transições, propriedades, injeção de falhas, exploração e regressão. Não adotar biblioteca adicional sem justificativa. Unitários próximos do código quando adequado, estrutura candidata tests/{contracts,integration,e2e,fixtures,helpers,setup}; criar incrementalmente. Fixtures fictícias/autoria própria, mínimo válido/completo, inválidos, referências ausentes, segurança, snapshots, histórico FSRS, backups vazios/completos/incompatíveis/inconsistentes. Sem dados reais ou credenciais. Clock, UUID, rede, estado isolado, configuração FSRS fixada, timezone e versões controláveis; independência da ordem. Serviços reais em validações separadas. 

Ambientes: desenvolvimento, CI, browser automatizado, preview Vercel, navegadores reais, produção apenas smoke não destrutivo após publicação autorizada. RNF037: últimas duas versões estáveis de Chrome, Edge, Firefox e Safari na data de validação da release; WebKit Playwright não equivale a Safari real. RNF011 360px CSS; teclado, foco, contraste e WCAG 2.2 AA referência, sem alegar conformidade. Aurora claro/escuro: contraste composto, blur, fallback opaco, sobreposição, mobile, foco, movimento reduzido; simplificar efeitos se necessário. RNF017 LCP <=2,5 s na mediana de 5 execuções; RNF018 feedback local <=200ms p95 em ambiente de referência; metas S com desvios registrados; protocolos em M0.10.7/8. RNF023/029/032/034/036/041/045 obrigatórios conforme SRS.

| Gate | Momento | Responsabilidade |
|---|---|---|
| QG001 | Local | Feedback rápido |
| QG002 | PR | CI, formatação, lint, tipagem, unidade, integração, build, E2E crítico e segurança/acessibilidade pertinentes |
| QG003 | Incremento | Requisitos e evidências aplicáveis |
| QG004 | Release | Must Have, matriz real, riscos, evidências e aprovação |

Detalhamento em M0.10.9. Definition of Done: escopo aprovado, implementação revisada/integrada, tipagem e testes aplicáveis aprovados, sem falhas bloqueantes, segurança/acessibilidade, documentação, rastreabilidade e evidências; M0 documental, sem testar código inexistente. Severidade S1 crítica (segurança/integridade), S2 alta (fluxo essencial/resultado incorreto significativo), S3 média, S4 baixa; prioridade distinta conforme impacto, frequência, alternativas. Falhas críticas/altas que comprometem obrigatórios bloqueiam liberação; política final em M0.10.9. Evidências: ID, commit, ambiente/versões, fixture, esperado/observado, status e artefatos úteis, CI como evidência sem relatório manual redundante. Estados planejado, implementado, aprovado/reprovado em execução, bloqueado, não aplicável justificado; não confundir aprovação documental. Rastrear RF/RNF/RN/UC/CA/AMVP/ADR/DES/DDM/INV/TDM/DUX/TUX/HVA até teste e evidência, relações muitos-para-muitos sem duplicação. 172 TUX e 158 TDM planejados, não executados.

| ID | Decisão aprovada |
|---|---|
| DTE001 | Adotar doze PQT |
| DTE002 | Qualidade durante todo o desenvolvimento |
| DTE003 | Priorizar por risco |
| DTE004 | Estratégia equilibrada por níveis |
| DTE005 | Unidade para regras isoladas |
| DTE006 | Contratos RACS e RABF |
| DTE007 | Componentes pelo comportamento observável |
| DTE008 | Integração de persistência e serviços |
| DTE009 | E2E nas jornadas críticas |
| DTE010 | Preservar stack aprovada |
| DTE011 | Metas 80% linhas e 70% branches |
| DTE012 | Cobertura não é único indicador |
| DTE013 | Técnicas formais de testes |
| DTE014 | Unitários próximos do código quando adequado |
| DTE015 | Fixtures controladas fictícias |
| DTE016 | Controlar relógio e não determinismo |
| DTE017 | Distinguir simulação de validação real |
| DTE018 | Preservar matriz RNF037 |
| DTE019 | Validar contraste e desempenho Aurora |
| DTE020 | Quatro níveis candidatos de Quality Gates |
| DTE021 | Definition of Done por entrega |
| DTE022 | Severidade distinta de prioridade |
| DTE023 | Evidências reproduzíveis |
| DTE024 | Distinguir planejamento, implementação e execução |
| DTE025 | Rastreabilidade proporcional |

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.10.1 Política de qualidade e estratégia geral | Aprovado; DTE001–DTE025 |
| M0.10.2 Testes unitários e regras de negócio | Próximo |
| M0.10.3 Testes da especificação RACS e validação | Pendente |
| M0.10.4 Testes de integração e persistência | Pendente |
| M0.10.5 Testes do FSRS e gamificação | Pendente |
| M0.10.6 Testes End-to-End | Pendente |
| M0.10.7 Acessibilidade, usabilidade e compatibilidade | Pendente |
| M0.10.8 Desempenho, resiliência e recuperação | Pendente |
| M0.10.9 Automação, CI e Quality Gates | Pendente |
| M0.10.10 Rastreabilidade e consolidação | Pendente |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | M0.10.1 aprovado; PQT001–PQT012, DTE001–DTE025, QG001–QG004 candidatos. Nenhum teste da aplicação executado. |
