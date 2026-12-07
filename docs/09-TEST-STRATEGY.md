# RepoAcademy — Estratégia de Testes

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-010 |
| Versão documental | 0.2.0 |
| Data | 07/12/2026 |
| Estado | Em elaboração; M0.10.1–M0.10.2 aprovados |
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

### 2.2. M0.10.2 — Testes unitários e regras de negócio (aprovado em 07/12/2026)

Proposta reconstruída a partir da linha de base oficial e aprovada pelo idealizador; não representa recuperação literal da proposta anterior não versionada. Testar comportamentos de domínio isolados, com dependências reais simples e determinísticas e doubles nas fronteiras externas. Vitest e cobertura, TypeScript strict, fixtures fictícias, AAA, testes parametrizados, partições, limites, tabelas de decisão, transições, propriedades, negativos e regressões. Não introduzir fast-check inicialmente nem criar abstrações exclusivamente para testes. Relógio e UUID controláveis. Estrutura candidata: testes próximos do domínio em src/modules/{content,library,learning,assessment,review,gamification,settings}; tests/{fixtures,helpers,contracts,integration,e2e,setup}. Estrutura indicativa, sem implementação. React Testing Library, fake-indexeddb e Playwright não são necessários às regras puras.

Preservar RNF042 (Should Have): >=80% linhas e >=70% branches do núcleo de negócio; escopo explícito. Prioridade inicial crítica para identidade, backup e concorrência; alta para biblioteca, progresso, correção, questionários, estatísticas, revisão e XP; média para preferências visuais. Refinar riscos em RA-DOC-013. Cobertura não substitui casos críticos. Evitar oráculos que reproduzam o algoritmo sob teste.

| ID | Decisão aprovada |
|---|---|
| DTE026 | Utilizar Vitest como ferramenta principal de testes unitários. |
| DTE027 | Priorizar regras de domínio independentes da infraestrutura. |
| DTE028 | Verificar comportamentos e contratos observáveis, evitando detalhes internos desnecessários. |
| DTE029 | Organizar testes preferencialmente próximos às unidades verificadas. |
| DTE030 | Adotar Arrange, Act, Assert ou estrutura equivalente legível. |
| DTE031 | Nomear testes de acordo com os comportamentos esperados. |
| DTE032 | Garantir independência entre testes e sua ordem de execução. |
| DTE033 | Controlar relógio, geração de UUID e outras fontes de não determinismo quando pertinentes. |
| DTE034 | Utilizar fixtures fictícias, pequenas e representativas. |
| DTE035 | Empregar mocks e fakes principalmente nas fronteiras externas. |
| DTE036 | Utilizar particionamento de equivalência e valores-limite. |
| DTE037 | Aplicar testes parametrizados a comportamentos equivalentes. |
| DTE038 | Utilizar tabelas de decisão para regras combinatórias. |
| DTE039 | Verificar transições válidas e inválidas dos estados de negócio. |
| DTE040 | Verificar propriedades transversais e invariantes. |
| DTE041 | Incluir cenários negativos e condições excepcionais. |
| DTE042 | Criar testes de regressão proporcionais aos defeitos identificados. |
| DTE043 | Preservar as metas de cobertura de 80% de linhas e 70% de branches do núcleo de negócio, conforme RNF042. |
| DTE044 | Não utilizar cobertura como substituto da validação das regras críticas. |
| DTE045 | Não introduzir dependências adicionais de testes sem necessidade e justificativa. |
| DTE046 | Verificar identidades, versões e regras de participação na biblioteca. |
| DTE047 | Verificar cálculos de progresso, conclusão e posição de estudo. |
| DTE048 | Verificar correção, sessões de questionário e histórico de tentativas. |
| DTE049 | Verificar agregações, desempenho e tratamento de denominadores. |
| DTE050 | Verificar classificação, disponibilidade e ordenação das filas de revisão. |
| DTE051 | Verificar elegibilidade, identidade e agregação de eventos XP. |
| DTE052 | Verificar precondições e regras semânticas isoláveis de backup, concorrência e preferências, deixando garantias físicas para integração. |
| DTE053 | Manter rastreabilidade entre cenários, propriedades e decisões normativas, sem exigir uma função ou issue independente por identificador. |

#### Cenários unitários planejados

Todos os cenários abaixo estão planejados, não implementados/executados. Rastreabilidade por grupos, muitos-para-muitos; testes parametrizados podem atender múltiplos IDs.

##### Identidades e versões

Referências: RN003–RN006; ADR-0007; DES020–DES033; DDM028–DDM062.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN001 | Mesmo conteúdo na mesma origem | Identidade lógica equivalente |
| TUN002 | Mesmo ID em origens diferentes | Identidades distintas |
| TUN003 | Renomeação do repositório com mesmo repositoryId | Identidade preservada |
| TUN004 | Fork de repositório | Identidade independente |
| TUN005 | Mesmo conteúdo e mesmo SHA | Mesmo snapshot |
| TUN006 | Mesmo conteúdo e versão, mas SHA diferente | Conflito identificado |
| TUN007 | Versões educacionais distintas | Coexistência sem substituição automática |
| TUN008 | Geração de chaves compostas | Determinismo e separação dos escopos |

##### Biblioteca e disponibilidade

Referências: ADR-0007/0010; DDM063–DDM098; INV013–INV023.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN009 | Inclusão repetida do mesmo snapshot | Não criar entrada duplicada |
| TUN010 | Importação incompletamente validada | Não autorizar ativação |
| TUN011 | Remoção de conteúdo | Suspender participação sem apagar histórico |
| TUN012 | Readição do mesmo snapshot compatível | Recuperar inclusão existente |
| TUN013 | Conteúdo removido | Excluir da participação ativa |
| TUN014 | Conteúdo ativo, mas recurso indisponível | Não confundir inclusão com disponibilidade |
| TUN015 | Conteúdo incompatível ou inválido | Não autorizar utilização como conteúdo válido |

##### Progresso

Referências: RN010–RN016; ADR-0024; DDM099–DDM106/123–124.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN016 | Ausência de registro de progresso | Aula não iniciada |
| TUN017 | Primeiro acesso válido à aula | Aula em andamento |
| TUN018 | Conclusão explícita válida | Aula concluída |
| TUN019 | Revisita à aula concluída | Preservar conclusão |
| TUN020 | Conclusão repetida | Não duplicar conclusão |
| TUN021 | Concluir sem resolver exercícios | Permitir conclusão |
| TUN022 | Conclusão com inclusão removida | Operação não autorizada |
| TUN023 | Conclusão com aula inválida ou indisponível | Operação não autorizada |
| TUN024 | Nenhuma aula obrigatória concluída, com total positivo | 0% |
| TUN025 | Todas as aulas obrigatórias concluídas | 100% |
| TUN026 | Aulas opcionais concluídas | Não alterar denominador obrigatório |
| TUN027 | Aulas contabilizadas repetidamente na agregação | Contar cada identidade uma vez |
| TUN028 | Módulos com quantidades diferentes de aulas | Agregação pelo denominador real |
| TUN029 | Denominador zero ou desconhecido | Distinguir não aplicável de não disponível |

##### Correção de exercícios

Referências: RN017–RN023; ADR-0023; DES053–DES071; DDM113–DDM118.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN030 | Alternativa correta | Resultado correto |
| TUN031 | Alternativa incorreta | Resultado incorreto |
| TUN032 | Alternativa inexistente | Resposta inválida |
| TUN033 | Verdadeiro/falso correto | Resultado correto |
| TUN034 | Verdadeiro/falso incorreto | Resultado incorreto |
| TUN035 | Tipo de resposta incompatível | Rejeitar resposta |
| TUN036 | Ausência de resposta válida | Não autorizar confirmação |
| TUN037 | Consulta de dica | Não alterar correção ou aplicar penalidade |
| TUN038 | Alteração posterior de gabarito | Preservar resultado histórico |
| TUN039 | Mesma resposta e mesmo gabarito | Resultado determinístico |

##### Questionários

Referências: ADR-0014/0023; DDM107–DDM122; INV027–INV034.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN040 | Iniciar nova resolução | Identidade de sessão independente |
| TUN041 | Iniciar atividade com sessão em andamento | Oferecer retomada ou abandono explícito |
| TUN042 | Iniciar atividades distintas | Permitir sessões independentes |
| TUN043 | Alteração posterior da definição | Preservar sequência fixada da sessão |
| TUN044 | Selecionar resposta sem confirmar | Manter como rascunho |
| TUN045 | Modificar resposta não confirmada | Substituir apenas o rascunho correspondente |
| TUN046 | Confirmar questão válida | Produzir tentativa e atualização lógica da sessão |
| TUN047 | Reenviar confirmação equivalente | Recuperar resultado anterior sem duplicação |
| TUN048 | Reenviar confirmação conflitante | Rejeitar alteração da tentativa |
| TUN049 | Finalizar com questões pendentes | Não autorizar finalização normal |
| TUN050 | Todas as questões confirmadas | Permitir finalização explícita |
| TUN051 | Abandonar sessão | Preservar tentativas e descartar rascunhos |
| TUN052 | Alterar resposta em sessão terminal | Rejeitar alteração; permitir consulta |

##### Estatísticas

Referências: RN015/RN018–RN020; ADR-0024; DDM122–DDM131.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN053 | Todas as tentativas corretas | 100% de acertos |
| TUN054 | Todas as tentativas incorretas | 0% de acertos |
| TUN055 | Nenhuma tentativa confirmada | Desempenho não disponível |
| TUN056 | Mistura de tentativas e rascunhos | Excluir rascunhos |
| TUN057 | Múltiplas resoluções da mesma questão | Considerar todas as tentativas válidas |
| TUN058 | Sessão abandonada ou interrompida | Considerar tentativas confirmadas válidas |
| TUN059 | Atividades com denominadores diferentes | Calcular taxa pelo total de tentativas |
| TUN060 | Filtrar estatísticas por snapshot ou atividade | Considerar somente o escopo selecionado |
| TUN061 | Desempenho global com conteúdos removidos | Considerar conteúdos ativos e preservar histórico |

##### Filas de revisão

Referências: RN024–RN031; ADR-0021/0022; DDM132–DDM161.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN062 | Cartão sem avaliação confirmada | Classificar como novo |
| TUN063 | Agendamento anterior ao instante atual | Classificar como pendente |
| TUN064 | Agendamento igual ao instante atual | Classificar como pendente |
| TUN065 | Agendamento posterior ao instante atual | Classificar como futuro |
| TUN066 | Diversos cartões pendentes | Ordenar por vencimento mais antigo |
| TUN067 | Diversos cartões novos | Ordenar pela sequência educacional |
| TUN068 | Cartões com prioridade equivalente | Desempatar por identidade estável |
| TUN069 | Curso concluído | Manter participação nas revisões |
| TUN070 | Curso removido | Suspender cartões sem modificar agenda |
| TUN071 | Readição compatível | Recuperar agendamentos preservados |
| TUN072 | Recurso indisponível ou incompatível | Não disponibilizar para estudo inválido |
| TUN073 | Revelação da resposta sem avaliação | Não modificar agenda |
| TUN074 | Consulta ou reconstrução das filas | Não modificar estados dos cartões |

##### Gamificação e XP

Referências: RN032–RN035/RN037; ADR-0025; DDM162–DDM189.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN075 | Primeira conclusão de aula lógica | Elegibilidade de 10 XP |
| TUN076 | Conclusão repetida | Não conceder nova recompensa equivalente |
| TUN077 | Conclusão da mesma aula em outro snapshot | Não duplicar recompensa lógica |
| TUN078 | Primeira conclusão de aula opcional | Elegibilidade de 10 XP |
| TUN079 | Primeiro estudo de flashcard | 0 XP |
| TUN080 | Etapa curta de aprendizagem | 0 XP |
| TUN081 | Etapa curta de reaprendizagem | 0 XP |
| TUN082 | Revisão regular elegível vencida | Elegibilidade de 5 XP |
| TUN083 | Revisão regular elegível avaliada como Errei | Elegibilidade de 5 XP |
| TUN084 | Revisão regular ainda não vencida | 0 XP |
| TUN085 | Ciclo regular já recompensado | 0 XP adicional |
| TUN086 | Nova revisão elegível em outro ciclo do fluxo autorizado | Elegibilidade de 5 XP |
| TUN087 | Snapshot diferente do fluxo recompensável estabelecido | Permitir aprendizagem sem XP equivalente |
| TUN088 | Remoção do conteúdo ou mudança da política | Preservar valores históricos dos eventos |
| TUN089 | Agregação de experiência | Total igual à soma dos eventos XP |

##### Backups, concorrência e preferências

Referências: ADR-0018/0019; DDM210–DDM212/223–265/272–278.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TUN090 | Formato ou versão de backup não suportados | Não autorizar restauração |
| TUN091 | Backup com referência interna inexistente | Detectar inconsistência |
| TUN092 | Backup com identidades ou recompensas duplicadas | Rejeitar inconsistência |
| TUN093 | Origem externa indisponível, com histórico internamente válido | Não invalidar automaticamente o histórico |
| TUN094 | Restauração ou exclusão sem confirmação explícita | Não autorizar operação |
| TUN095 | Geração esperada diferente da geração atual | Rejeitar operação obsoleta |
| TUN096 | Versão esperada de registro ou inclusão divergente | Rejeitar operação desatualizada |
| TUN097 | dataRevision alterada após prévia | Exigir nova confirmação |
| TUN098 | Tema light, dark ou system válido | Interpretar preferência corretamente |
| TUN099 | Preferência de tema ausente ou inválida | Utilizar system como padrão |

Progresso: 100 * concluídas obrigatórias / total obrigatório conhecido, sem média simples; zero quando denominador positivo e numerador zero, não aplicável se total zero, não disponível se desconhecido. Exemplo 2/2 + 2/8 = 40%, não 62,5%. Desempenho: todas as tentativas válidas confirmadas no escopo; 10/10 + 18/90 = 28%, não 60%. Sessão em andamento admite interrupção/retomada, encerra por finalização explícita com todas confirmadas ou abandono explícito; terminal não reabre, nova resolução tem outro ID. Revisão: dueAt <= now, testar now-1ms, now, now+1ms. XP: considerar estado anterior regular vencido, ciclo consumido não recompensado, fluxo autorizado, inclusão ativa, definição válida e confirmação persistida; negativo para primeiro estudo, etapas curtas, revelação, exercício e reenvio. Elegibilidade não comprova concessão transacional. Garantias de atomicidade, rollback, concorrência entre abas, restauração física e falhas de escrita são integração. Contratos RACS/RABF e algoritmos FSRS recebem evidências complementares nos blocos correspondentes.

#### Propriedades transversais planejadas

| ID | Propriedade | Condição esperada |
|---|---|---|
| PTU001 | Determinismo | Mesmas entradas e dependências controladas produzem resultados equivalentes |
| PTU002 | Idempotência | Reenvio equivalente não duplica efeitos de negócio |
| PTU003 | Separação de identidades | Origens e escopos distintos não colidem indevidamente |
| PTU004 | Limites numéricos | Percentuais definidos permanecem entre 0% e 100% |
| PTU005 | Invariância de agregação | Reordenar entradas não altera agregações equivalentes |
| PTU006 | Monotonicidade da conclusão | Em um mesmo snapshot e estrutura fixa, operações normais não desfazem conclusão |
| PTU007 | Preservação de histórico | Novas versões não reclassificam silenciosamente registros anteriores |
| PTU008 | Exclusividade das classificações | Cartões novos, pendentes e futuros não pertencem simultaneamente a mais de uma dessas classes |
| PTU009 | Ordenação determinística | Mesma coleção e mesmo contexto produzem a mesma ordem |
| PTU010 | Unicidade de recompensas | Uma identidade de recompensa não representa múltiplas concessões equivalentes |
| PTU011 | Consistência das agregações XP | Experiência acumulada corresponde à soma do ledger válido |
| PTU012 | Ausência de efeitos em operações rejeitadas | Uma regra que rejeita uma operação não produz alteração lógica autorizada |

Propriedades aplicáveis ao domínio de entradas válidas, com conjuntos determinísticos e parametrizados inicialmente. Entradas inválidas tratadas por contratos, não mascaradas por arredondamento/clamp. Exclusividade de filas no contexto de cartões classificáveis; suspensão/indisponibilidade são condições independentes. Monotonicidade limitada a operações normais no mesmo snapshot/estrutura fixa. Testes unitários não demonstram integridade física. M0.10.3: RACS/contratos e diagnósticos; M0.10.4: persistência/integração; M0.10.5: FSRS/ciclos e integração XP; M0.10.6: jornadas; M0.10.7: UX/acessibilidade; M0.10.8: desempenho/resiliência; M0.10.9: CI/gates; M0.10.10: consolidação. Preservar rastreabilidade RF/RN/ADR/DES/DDM/INV -> TUN/PTU -> testes -> evidências, sem função ou issue obrigatória por ID. Riscos: excesso de mocks, acoplamento a detalhes internos, não determinismo, falsa confiança na cobertura, duplicação, fixtures custosas, reimplementação de FSRS e burocracia; mitigar com isolamento proporcional, oráculos independentes e referências normativas.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.10.1 Política de qualidade e estratégia geral | Aprovado; DTE001–DTE025 |
| M0.10.2 Testes unitários e regras de negócio | Aprovado; DTE026–DTE053, TUN001–TUN099 e PTU001–PTU012 planejados |
| M0.10.3 Testes da especificação RACS e validação | Próximo |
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
| 0.2.0 | 07/12/2026 | M0.10.2 aprovado; 28 DTE, 99 TUN e 12 PTU planejados; 53 DTE acumuladas. Nenhum teste implementado ou executado. |
