# RepoAcademy — Estratégia de Testes

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-010 |
| Versão documental | 1.0.2 |
| Data | 10/12/2026 |
| Estado | Estratégia aprovada em 07/12/2026. Referência de HVA02 atualizada conforme decisão de 10/12/2026. |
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

### 2.3. M0.10.3 — Testes da especificação RACS e validação (aprovado em 07/12/2026)

Preservar RA-DOC-007 v1.0.0, ADR-0007/0009/0011/0029/0034/0036/0041 e VAL01–VAL07. Núcleo compartilhado com fontes locais simuladas e adaptadores remotos; JSON Schema Draft 2020-12 e Ajv Standalone strict, sem coerção, remoção ou defaults, sem mutação, complementados por regras semânticas, referenciais e de segurança. Testes dos schemas oficiais por versão (common, manifest, trail, course, module, lesson, activity, question, flashcard, flashcard-collection, asset-inventory, video-resource; catalog independente), mínimos/completos, campos, tipos, cardinalidades, enumerações, valores vazios e null quando não autorizado. Validar bytes UTF-8 e chaves duplicadas antes de parser que descarte ocorrências. Verificar limites antes/durante processamento; níveis não impõem sequência rígida.

Compatibilidade: schemaVersion seleciona versão explicitamente suportada; versão bem formada não suportada = unsupported; versão ausente/inválida = invalid quando obrigatória. $schema opcional não seleciona contrato em runtime. Distinguir schemaVersion, contentVersion, commitSha e revision. Manter regressões das versões suportadas. Reutilizar CONF001–CONF020 normativos de RA-DOC-007, sem renumerar ou duplicar implementação. Organização candidata em repoacademy-spec: schemas/v1.0.0/, examples/, conformance/{valid,invalid,unsupported,incomplete,expected}/. Fixtures mínimas, completas, inválidas, bytes originais e fontes simuladas para falhas; expectativas independentes da implementação, códigos e severidades, sem acoplamento a mensagens localizadas. Dois repositórios de referência para HVA02 (Primeiros passos no RepoAcademy e segundo conteúdo mínimo independente), sem rede na suíte principal. Formato de expectativas ilustrativo, não novo contrato.

Limites experimentais existentes: manifesto 256 KiB, JSON 2 MiB, Markdown 512 KiB, imagem 5 MiB, total local 50 MiB, profundidade JSON 32; 50 cursos, 50 trilhas, 100 módulos, 1000 aulas, 10000 questões, 10000 cartões, 500 imagens, 1000 vídeos, 10000 recursos locais por repositório; 20 atividades/aula, 200 questões/atividade, 500 cartões/aula, 50 imagens/Markdown, 20 vídeos/aula, 50 autores, 30 tags/entidade, 200 diagnósticos, 4 downloads simultâneos; imagem 4096 px por dimensão, 8388608 pixels, alt 500 caracteres; caminho 512 caracteres e 20 segmentos. Exercitar L-1/L/L+1 e combinações; dentro do limite não implica validade. Demais limites normativos conforme RA-DOC-007. Convenções detalhadas de contagem, gramática e precedência de causas simultâneas ainda pendentes de formalização, não definir silenciosamente. Viabilidade em PoC/M0.10.8. Limites de diagnóstico não mascaram falhas. Apenas valid autoriza importação; invalid para violação obrigatória demonstrada, unsupported para versão/recurso não suportado, incomplete quando verificações não concluídas sem violação impeditiva demonstrada.

CLI planejada: validate, --json, --strict; códigos 0 válido, 1 inválido/falha estrita, 2 argumentos/configuração, 3 não suportado, 4 incompleto. Equivalência CLI/aplicação nas mesmas verificações e dados, preservando diferença de abrangência entre autoria e importação seletiva. Catálogo com versão independente, correspondência de metadados e SHA, uma revisão recomendada por identidade; não dispensar validação técnica do cliente. Cache físico em M0.10.4. Vídeo: somente YouTube inicial, normalizar destino autorizado, não acessar na importação, reprodução/CSP/ausência de conexão prévia em integração, segurança e E2E. Validade técnica não certifica qualidade pedagógica, licença, disponibilidade externa ou segurança efetiva; curadoria humana separada. Sem dependências ou ADR novo.

| ID | Decisão aprovada |
|---|---|
| DTE054 | Preservar os sete níveis VAL01–VAL07 como referência de testes da RACS. |
| DTE055 | Testar o núcleo compartilhado independentemente da aplicação e da infraestrutura externa. |
| DTE056 | Verificar os JSON Schemas oficiais e as respectivas versões suportadas. |
| DTE057 | Verificar a equivalência entre schemas oficiais e validadores Ajv Standalone. |
| DTE058 | Testar validação sem coerção, remoção de campos ou preenchimento automático de defaults. |
| DTE059 | Verificar separadamente sintaxe, compatibilidade, estrutura, semântica e referências. |
| DTE060 | Utilizar fixtures de bytes originais para testes de codificação e chaves duplicadas. |
| DTE061 | Reutilizar os 20 cenários CONF existentes sem renumeração. |
| DTE062 | Adotar 54 cenários TRC complementares. |
| DTE063 | Adotar oito propriedades transversais PRC. |
| DTE064 | Manter suítes de conformidade associadas às versões explicitamente suportadas. |
| DTE065 | Verificar seleção de contrato sem carregamento de schemas externos. |
| DTE066 | Comparar resultados normativos da CLI e da aplicação em verificações equivalentes. |
| DTE067 | Verificar relatórios estruturados, severidades e códigos de saída aprovados. |
| DTE068 | Aplicar testes de valores-limite às restrições de tamanho e cardinalidade. |
| DTE069 | Verificar combinações de limites simultâneos. |
| DTE070 | Verificar caminhos, Markdown, imagens, URLs e referências audiovisuais autorizadas. |
| DTE071 | Diferenciar violações normativas de interrupções operacionais. |
| DTE072 | Impedir sucesso falso quando verificações obrigatórias não forem concluídas. |
| DTE073 | Verificar separadamente os contratos do catálogo e sua correspondência com snapshots aprovados. |
| DTE074 | Complementar fixtures locais com os dois repositórios educacionais de referência. |
| DTE075 | Preservar a distinção entre conformidade técnica, segurança efetiva, disponibilidade externa e qualidade editorial. |

#### Cenários complementares TRC planejados

Reutilizar evidências e fixtures de CONF001–CONF020 quando equivalentes, sem exigir teste independente por ID.

##### Sintaxe e estrutura

Referências: VAL01/03; DES110–DES121.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC001 | JSON malformado | Rejeitar |
| TRC002 | Codificação UTF-8 inválida | Rejeitar |
| TRC003 | Chaves duplicadas em objeto aninhado | Rejeitar antes de perder informação no parsing |
| TRC004 | Campo obrigatório ausente | Rejeitar |
| TRC005 | Campo opcional ausente | Aceitar quando demais condições forem satisfeitas |
| TRC006 | Campo obrigatório vazio ou somente espaços | Rejeitar |
| TRC007 | Campo desconhecido | Rejeitar sem removê-lo |
| TRC008 | Tipo incompatível | Rejeitar sem coerção |
| TRC009 | null não permitido | Rejeitar |
| TRC010 | Validação de documento válido | Não modificar o objeto original |

##### Semântica e referências

Referências: VAL04/05; DES034–DES071; RET001–006, REC001–005, REM001–005.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC011 | IDs iguais em escopos autorizados distintos | Aceitar |
| TRC012 | IDs repetidos no mesmo escopo | Rejeitar |
| TRC013 | Curso referenciado por trilha inexistente no manifesto | Rejeitar |
| TRC014 | Mesmo curso utilizado por trilhas diferentes | Aceitar |
| TRC015 | Curso repetido na mesma trilha | Rejeitar |
| TRC016 | Módulo associado indevidamente a múltiplos cursos | Rejeitar |
| TRC017 | Aula associada indevidamente a múltiplos módulos | Rejeitar |
| TRC018 | Arquivo referenciado inexistente | Rejeitar quando ausência comprovada |
| TRC019 | ID do documento diferente da referência | Rejeitar |
| TRC020 | Questão com gabarito incompatível com seu tipo ou alternativas | Rejeitar |

##### Caminhos, Markdown e imagens

Referências: VAL05/06; DES072–DES095; ADR-0011/0036.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC021 | Caminho relativo válido à raiz | Aceitar |
| TRC022 | Caminho absoluto, segmento .. ou caminho proibido | Rejeitar |
| TRC023 | Caminho com codificação percentual, separador ou caracteres proibidos | Rejeitar |
| TRC024 | Markdown utilizando elementos autorizados | Aceitar |
| TRC025 | HTML arbitrário, script ou componente executável | Rejeitar |
| TRC026 | Código apresentado em bloco somente para leitura | Aceitar sem executar |
| TRC027 | Link externo HTTPS válido | Aceitar sintaticamente sem acessar destino |
| TRC028 | Protocolo de link não permitido | Rejeitar |
| TRC029 | Imagem com formato, bytes, declaração ou dimensões incompatíveis | Rejeitar |
| TRC030 | Imagem informativa sem texto alternativo obrigatório | Detectar violação |

##### Vídeos externos

Referências: DES096–DES109; DES119; ADR-0041.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC031 | URL YouTube nos formatos autorizados | Extrair identidade válida |
| TRC032 | Host semelhante, porém não autorizado, ou caminho incompatível | Rejeitar |
| TRC033 | URL com parâmetros arbitrários de compartilhamento | Não propagá-los ao player |
| TRC034 | Google Drive, OneDrive ou outro provedor não suportado | unsupported |
| TRC035 | Início do vídeo maior ou igual à duração declarada | Rejeitar |

##### Compatibilidade, limites e diagnóstico

Referências: DES110–DES135; VAL01–VAL07.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC036 | Schema oficial suportado e registrado | Selecionar validador correspondente |
| TRC037 | $schema externo indicado pelo conteúdo | Não carregar nem compilar schema externo |
| TRC038 | Limites normativos excedidos | invalid |
| TRC039 | Interrupção operacional impede verificações obrigatórias | incomplete se não houver violação impeditiva demonstrada |
| TRC040 | Limite de diagnósticos atingido antes de concluir verificações | Não retornar sucesso indevido |
| TRC041 | Diagnóstico de erro conhecido | Preservar código estável e localização quando aplicável |
| TRC042 | Aviso editorial sem erro obrigatório | Não invalidar automaticamente no modo normal |

##### Catálogo oficial

Referências: DES136–DES160; ADR-0008; CUR001–CUR016.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC043 | Catálogo válido com identidade e SHA definidos | Aceitar contrato |
| TRC044 | Catálogo com versão de schema não suportada | unsupported |
| TRC045 | Múltiplas revisões recomendadas para a mesma identidade | Rejeitar inconsistência |
| TRC046 | Metadados divergentes do manifesto fixado | Detectar inconsistência |
| TRC047 | Catálogo inválido recebido em atualização | Não autorizar substituição da última versão válida |
| TRC048 | Conteúdo oficial que falha na validação técnica | Não permitir uso apenas por constar no catálogo |

##### Equivalência entre ferramentas

Referências: ADR-0009/0029; DES127–DES135.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TRC049 | CLI e aplicação recebem os mesmos dados sob verificações equivalentes | Mesmo resultado normativo |
| TRC050 | Modo de autoria com aviso e opção --strict | Aplicar política estrita aprovada |
| TRC051 | Validação com saída JSON | Relatório estruturado consistente |
| TRC052 | Resultados da CLI | Códigos de saída conforme contrato |
| TRC053 | Validador gerado por Ajv Standalone | Equivalência com schema oficial |
| TRC054 | Núcleo de validação isolado de GitHub e React | Executar com fonte local controlada |

#### Propriedades PRC planejadas

| ID | Propriedade | Resultado esperado |
|---|---|---|
| PRC001 | Determinismo | Mesmos dados, contexto e versão produzem resultados normativos equivalentes |
| PRC002 | Não mutação | A validação não modifica silenciosamente o conteúdo |
| PRC003 | Equivalência | CLI e aplicação concordam nas verificações equivalentes |
| PRC004 | Isolamento de versões | Contratos distintos não são selecionados implicitamente |
| PRC005 | Rejeição segura | Entradas incompatíveis ou inválidas não autorizam importação |
| PRC006 | Independência da localização | Mesmos recursos e contexto produzem resultados equivalentes em fontes distintas |
| PRC007 | Integridade diagnóstica | Interrupções e limites não produzem sucesso falso |
| PRC008 | Independência de conteúdo externo | A validação não executa código fornecido pelos autores |

PRC006 pressupõe identidade, disponibilidade e abrangência equivalentes. Mitigar divergência entre ferramentas, dependência de rede, confiança excessiva no schema, acoplamento ao Ajv, incompatibilidade, duplicação CONF/TRC e falsa certificação com núcleo compartilhado, fixtures, oráculos normativos, limites, curadoria e rastreabilidade. Todos os cenários/propriedades são planejados, sem schemas, validadores, testes ou repositórios adicionais implementados. Consolidação de rastreabilidade em M0.10.10.

### 2.4. M0.10.4 — Testes de integração e persistência (aprovado em 07/12/2026)

Verificar colaboração entre módulos, armazenamento e integridade individual. Referências: RA-DOC-008 v1.0.0, ADR-0012/0014/0015/0018/0019, M0.10.1–3. Vitest + Dexie + fake-indexeddb para integração local de repositórios, índices e transações; Playwright com IndexedDB real para persistência, concorrência e comportamento do navegador; navegadores reais para quotas, disponibilidade, particularidades e compatibilidade. Simulação não substitui evidência real. Isolar bancos, fixtures, relógio e estados; não usar dados reais.

Reutilizar 158 TDM, 100 INV e 15 POC-DM, sem novo catálogo redundante. Distribuição por responsabilidade, não obrigação de executar todos em integração:

| Grupo | Referências |
|---|---|
| Identidades e versões | TDM001–TDM016 |
| Importação, biblioteca e cache | TDM018–TDM035 |
| Progresso e questionários | TDM036–TDM057 |
| Flashcards e FSRS | TDM058–TDM078 |
| Gamificação e XP | TDM079–TDM098 |
| Banco, índices e transações | TDM099–TDM120 |
| Backups, migrações e exclusão | TDM121–TDM148 |
| Integridade e refinamentos | TDM149–TDM158 |

TDM017 reutilizado em revisão (vencimento exato). Priorizar PoCs de integridade/persistência conforme risco; manter demais experimentos aplicáveis.

Atomicidade: importação (referências duráveis/biblioteca), primeiro acesso (progresso/posição quando aplicável), conclusão (progresso/XP elegível), confirmação (sessão/tentativa/rascunho), avaliação (estado/histórico/XP elegível), restauração (conjunto individual), exclusão definitiva (dados abrangidos/geração). Incluir controles e stores exigidos pelo modelo aprovado. Induzir falhas intermediárias e verificar rollback integral, sem sucesso antes do commit. Concorrência: duas abas concluem mesma aula (XP único), confirmam mesma questão (tentativa única), avaliam mesmo cartão (rejeitar obsoleta), iniciam mesma atividade (uma sessão ativa); restauração invalida geração anterior; remoção impede escritas obsoletas; alterações após prévia exigem reconfirmação. Verificar recordVersion, dataRevision, dataGenerationId e índices únicos dentro da transação; consultas reativas não garantem integridade. Separar cache recuperável dos duráveis.

RABF: exportar vazio/completo, restaurar em outro navegador, rejeitar inválido, cancelar sem alteração, induzir falha/rollback, preservar histórico internamente válido sem GitHub, exportar com escrita concorrente de forma consistente, round-trip exportar/restaurar/exportar com equivalência lógica (excluir controles locais reconstruíveis conforme RA-DOC-008). Migrações: inicializar schema físico 1; testar migrações reais quando introduzidas, não criar v2 fictícia agora; preservar registros, tratar bloqueios por abas, impedir escrita incompatível e não apagar banco automaticamente em falha.

| ID | Decisão aprovada |
|---|---|
| DTE076 | Reutilizar os 158 cenários TDM existentes, distribuídos pelos níveis de teste apropriados. |
| DTE077 | Utilizar Vitest, Dexie e fake-indexeddb para integração automatizada local. |
| DTE078 | Complementar a simulação com IndexedDB real em navegadores. |
| DTE079 | Verificar índices, chaves compostas e restrições de unicidade. |
| DTE080 | Testar atomicidade mediante falhas induzidas e rollback. |
| DTE081 | Verificar concorrência, idempotência e rejeição de operações obsoletas. |
| DTE082 | Testar separação entre cache recuperável e dados individuais. |
| DTE083 | Verificar exportação, restauração e equivalência lógica do RABF. |
| DTE084 | Testar migrações reais quando introduzidas, preservando dados e compatibilidade. |
| DTE085 | Priorizar os experimentos POC-DM relacionados à integridade e persistência. |
| DTE086 | Isolar bancos, fixtures e estados entre execuções de testes. |
| DTE087 | Não duplicar cenários já cobertos, mantendo evidências complementares quando necessárias. |

Abordagem documental enxuta: reutilizar TDM/INV, TUN, ADRs e evidências por níveis; detalhar novos casos apenas quando necessário. Sequência de incrementos de implementação permanece candidata, sujeita à aprovação no roadmap. Nenhum teste, banco ou migração implementado/executado.

### 2.5. M0.10.5 — Testes do FSRS e gamificação (aprovado em 07/12/2026)

Referências: RA-DOC-008 v1.0.0; ADR-0014/0020/0021/0022/0025. Prioridade alta com integridade crítica. Testar uso correto de ts-fsrs pelo adaptador, não reimplementar o algoritmo. Unidade: regras e filas; contrato: entradas/saídas do Scheduler Port/Adapter; integração: estado, histórico e XP; E2E: jornada; PoC: viabilidade, configuração e comportamento. Preservar retenção desejada inicial 90% (não garantia de retenção real), parâmetros padrão do modelo selecionado, fuzzing inicialmente desabilitado, relógio controlável, sem otimização individual/configuração avançada no MVP. Fixar versão exata da biblioteca/modelo após PoC. Mapear Errei/Again, Difícil/Hard, Bom/Good, Fácil/Easy; resposta declarada incorreta exige Errei. Transições novo/aprendizagem/revisão/reaprendizagem conforme modelo/configuração. Não fixar intervalos numéricos antecipadamente.

Reutilizar TUN062–TUN074, TDM058–TDM078 e INV038–INV052: importação sem estados artificiais, revelação sem mudança, primeira avaliação, quatro classificações, ciclo regular criado/consumido, Errei elegível, reaprendizagem sem XP, reenvio, concorrência, rollback, preservação após interrupção, filas, curso concluído, inconsistência temporal, restauração, configuração incompatível e cálculo reproduzível. Vencimento exato TDM017. Casos de referência após PoC: versão da biblioteca/modelo, configuração, estado anterior, instante, avaliação, estado/agendamento esperados; oráculos independentes ou resultados de referência verificados. Atualizações não alteram comportamento silenciosamente; validar regressões, compatibilidade e migração explícita quando pertinente.

XP: primeira conclusão de aula lógica +10; revisão regular elegível +5, inclusive Errei; primeiro estudo, etapas curtas de aprendizagem/reaprendizagem, exercício, revelação e reenvio não geram XP. Reutilizar TUN075–TUN089, TDM079–TDM098 e INV053–INV064; preservar unicidade por identidade lógica/ciclo consumido, fluxo recompensável único por cartão lógico, aprendizagem normal sem XP equivalente em outros snapshots, histórico e valores de política anteriores após remoção/mudança; ledger canônico, soma dos eventos. Testar atomicidade de recompensa elegível com ação e concorrência; falha obrigatória aborta conjunto. Exemplo: concluir A (+10), consultar A (+0), concluir B (+10), primeiro estudo (+0), revisão regular elegível (+5), reenvio (+0), outro ciclo regular elegível (+5): total 30 XP. Sem antifraude complexo, níveis, ranking, conquistas ou streaks no MVP.

Priorizar POC-DM03 (atomicidade), 04 (concorrência), 07 (serialização/reconstrução FSRS), 08 (ciclos regulares), 12 (backup extenso) e 15 (equivalência lógica), nos incrementos pertinentes. Sem novo ADR, dependência ou catálogo redundante.

| ID | Decisão aprovada |
|---|---|
| DTE088 | Testar o contrato do agendador independentemente da interface e da persistência. |
| DTE089 | Utilizar relógio, configuração e versão controlados nos testes FSRS. |
| DTE090 | Criar casos de referência após fixar a versão e o modelo do agendador. |
| DTE091 | Verificar regressões de agendamento em atualizações de dependências. |
| DTE092 | Testar classificações, transições, ciclos regulares e filas de revisão. |
| DTE093 | Verificar preservação de estados, configurações e histórico após restauração. |
| DTE094 | Verificar elegibilidade, unicidade e valores das recompensas XP. |
| DTE095 | Testar concorrência e atomicidade entre aprendizagem, avaliações e recompensas. |
| DTE096 | Verificar o total de XP a partir dos eventos canônicos, preservando valores históricos. |
| DTE097 | Reutilizar os cenários TUN, TDM, INV e POC-DM pertinentes, sem criar catálogo redundante. |

Versão, modelo, parâmetros concretos e resultados numéricos de referência pendentes de validação técnica. Nenhum teste, algoritmo ou integração implementado/executado.

### 2.6. M0.10.6 — Testes End-to-End (aprovado em 07/12/2026)

Referências: RA-DOC-004/005 v1.1.0, RA-DOC-009 v1.0.0, ADR-0032; 20 AMVP, 18 UC, 23 UI, 5 JUX e 172 TUX existentes. Playwright para fluxos completos pela perspectiva do estudante, integrando apresentação, casos de uso, domínio, infraestrutura e persistência. Selecionar jornadas por valor e risco; não reproduzir todas as combinações dos níveis inferiores.

| Conjunto | Finalidade | Execução candidata |
|---|---|---|
| Smoke | Inicialização e disponibilidade de fluxos essenciais | CI e preview |
| Critical | Jornadas críticas de aprendizagem e integridade | PRs e incrementos pertinentes |
| Regression | Regressões de comportamentos implementados | Incrementos e releases |

Condições obrigatórias de execução em M0.10.9. Seletores semânticos/acessíveis, comportamento observável, isolamento de contextos/dados, relógio e rede controláveis, aguardar condições em vez de tempos fixos, traces/screenshots em falha, investigar instabilidade sem mascarar com retries indiscriminados. Fixtures fictícias e respostas de rede controladas na suíte principal, complementadas por repositórios GitHub reais de referência. Avançar relógio para revisões sem espera real. Estrutura candidata incremental tests/e2e/{smoke,discovery,learning,assessment,review,portability,security,fixtures,helpers}.

| Jornada | Verificações principais | Rastreabilidade |
|---|---|---|
| JUX001 Descoberta | Acesso sem autenticação, catálogo, importação válida/inválida, reimportação sem duplicação, segundo repositório sem mudança de código | UC001–UC004; AMVP001–AMVP004 |
| JUX002 Aprendizagem | Navegação, material válido, conclusão explícita, progresso, 10 XP na primeira conclusão elegível, revisita sem duplicação, reabrir e retomar | UC005/006/010; AMVP005/011–013 |
| JUX003 Prática | Gabarito não revelado antes de confirmar, correção após persistência, interrupção/retomada de sessão e rascunhos, resultado consistente, nova tentativa sem apagar histórico | UC007; AMVP006–007 |
| JUX004 Retenção | Novo cartão avaliado/agendado, revelação sem efeito, vencimento, revisão regular elegível +5 XP, interrupção e reabertura preservam avaliações/agenda | UC008–009; AMVP008–011/013 |
| JUX005 Portabilidade | Exportar backup, restaurar em outro perfil, rejeitar inválido, cancelar sem alteração, confirmar substituição, exclusão definitiva limitada ao escopo aprovado | UC011–014; AMVP014–015 |

Fluxos complementares: remoção/readição com histórico; dashboard coerente; preferências de aparência persistidas; links diretos e rotas inválidas; impedir execução de conteúdo externo não autorizado; player controlado somente após interação explícita; recuperação sem sucesso falso; concorrência entre abas; responsividade desktop/mobile. UC015–UC018 também verificados por contratos, ferramentas de autoria e processos externos ao navegador.

Matriz automatizada: Chromium principal, Firefox, WebKit e viewports móveis. RNF037: duas versões estáveis mais recentes de Chrome/Edge/Firefox/Safari na data de validação da release; WebKit não equivale a Safari real, emulação não substitui dispositivos físicos. Detalhar matriz em M0.10.7. Não executar operações destrutivas em dados reais.

| ID | Decisão aprovada |
|---|---|
| DTE098 | Utilizar Playwright para testes End-to-End. |
| DTE099 | Organizar a estratégia em conjuntos Smoke, Critical e Regression. |
| DTE100 | Reutilizar as cinco jornadas JUX como referência principal. |
| DTE101 | Rastrear jornadas aos casos de uso, critérios AMVP e cenários TUX existentes. |
| DTE102 | Verificar comportamentos observáveis mediante seletores semânticos e acessíveis. |
| DTE103 | Isolar contextos de navegador, armazenamento e fixtures entre testes. |
| DTE104 | Utilizar relógio e comunicação externa controláveis para garantir reprodutibilidade. |
| DTE105 | Complementar simulações com integrações reais de referência. |
| DTE106 | Verificar persistência, recuperação e fluxos destrutivos de maneira controlada. |
| DTE107 | Registrar evidências de falhas e investigar instabilidades sem mascará-las com retries. |
| DTE108 | Preservar a matriz de compatibilidade RNF037, distinguindo emulação de validação real. |
| DTE109 | Evitar duplicação indiscriminada de cenários já verificados em níveis inferiores. |

Reutilizar UC, AMVP, JUX e TUX, sem novo catálogo redundante, ADR ou dependência. Conjuntos e estrutura de diretórios candidatos; matriz CI pendente de M0.10.9. Nenhum código/teste implementado ou executado.

### 2.7. M0.10.7 — Acessibilidade, usabilidade e compatibilidade (aprovado em 07/12/2026)

Referências: RA-DOC-003 v1.1.0 (RNF010–016, RNF037–039; CA031/035), RA-DOC-009 v1.0.0 (172 TUX, 23 UI, 5 JUX), AMVP017, ADR-0032/0040. WCAG 2.2 AA como referência, sem declaração prévia de conformidade. Combinar axe-core, React Testing Library, Playwright e verificações manuais de teclado, leitores de tela, ordem/visibilidade/retorno do foco, semântica, nomes/estados/mensagens acessíveis, contraste e informação não dependente de cor. Contraste texto normal 4,5:1, texto grande e não textual 3:1 quando aplicável; alt apropriado, movimento reduzido, redimensionamento, meta de toque 44 × 44 px CSS em controles móveis principais conforme design.

Aurora Liquid Glass: validar transparência/contraste composto, gradientes, blur, sombras, temas claro/escuro, diálogos, foco, seleção, erro/sucesso, movimento reduzido e alternativa opaca sem filtro. Priorizar acessibilidade, usabilidade e desempenho sobre consistência visual e decoração; simplificar efeitos problemáticos sem perder identidade aprovada. Verificar larguras candidatas 320 (refluxo aplicável), 360 (mínimo RNF011), 390, 768, 1024, 1440 e 1920 px CSS, texto 200%, refluxo equivalente a 320 px, tabelas/blocos de código, barras fixas, menus e diálogos sem sobreposição de controles. Cobertura proporcional ao risco e alterações, não produto cartesiano a cada PR.

RNF037: duas versões estáveis mais recentes de Chrome, Firefox, Edge e Safari na data da release; registrar versões concretas. Playwright Chromium/Firefox/WebKit e emulação complementares, não equivalentes à matriz real. Plataformas físicas candidatas Linux/Windows/macOS/Android/iOS; confirmar disponibilidade de dispositivos e leitores de tela. Se parte obrigatória não puder ser validada, manter pendência, não declarar aprovação. Verificar funcionamento sem extensões e interface pt-BR.

Avaliações exploratórias com 3–5 voluntários no protótipo e depois no MVP, distinguindo evidências; tarefas JUX001–005 (descobrir/importar, iniciar/concluir/retomar aula, questionário, estudar/revisar cartões, exportar/restaurar). Observar conclusão, tempo, erros, pedidos de ajuda, abandono e feedback qualitativo; sem metas arbitrárias antes da avaliação nem generalização estatística. Minimizar registros, participação voluntária e dados fictícios. Reutilizar TUX/JUX/RNF/CA/AMVP pertinentes sem novo catálogo redundante.

| ID | Decisão aprovada |
|---|---|
| DTE110 | Preservar WCAG 2.2 AA como referência, sem declarar conformidade antes de avaliação adequada. |
| DTE111 | Combinar testes automatizados com verificações manuais de acessibilidade. |
| DTE112 | Verificar navegação por teclado, foco e leitores de tela. |
| DTE113 | Validar contraste, semântica e feedback nos temas claro e escuro. |
| DTE114 | Validar os efeitos Aurora Liquid Glass e suas alternativas opacas. |
| DTE115 | Priorizar acessibilidade, usabilidade e desempenho sobre efeitos decorativos. |
| DTE116 | Adotar a matriz candidata de larguras, incluindo zoom e refluxo. |
| DTE117 | Preservar integralmente a matriz RNF037. |
| DTE118 | Distinguir emulação de validação em navegadores e dispositivos reais. |
| DTE119 | Realizar avaliações exploratórias com 3 a 5 voluntários. |
| DTE120 | Registrar dificuldades, resultados e evidências de usabilidade, preservando a privacidade. |
| DTE121 | Reutilizar TUX, JUX, RNF e critérios de aceitação existentes. |

Matriz de larguras e plataformas físicas candidatas, disponibilidade de dispositivos/leitores/participantes pendente. Nenhuma dependência/ADR novo. Nenhum teste de acessibilidade, compatibilidade ou avaliação com voluntários executado na aplicação.

### 2.8. M0.10.8 — Desempenho, resiliência e recuperação (aprovado em 07/12/2026)

Referências: RA-DOC-003 v1.1.0 (RNF017–021, RNF029–036, CA034/037), RA-DOC-007/008/009 v1.0.0, ADR-0019/0036/0040. Preservar LCP <=2,5 s na mediana de cinco execuções (RNF017 S), feedback local <=200 ms p95 (RNF018 S), indicação de carregamento (RNF019 M), cache sem requisições redundantes (RNF020 S), evitar bloqueios desnecessários (RNF021 S). Build de produção, ambiente/dispositivo de referência documentado, versão do navegador, rede controlada, cache frio como medição inicial principal e aquecido complementar, cinco execuções por condição de LCP e pelo menos 100 operações por cenário de feedback local. Registrar mediana, p95 e condições; distinguir feedback de processamento e confirmação após persistência. Hardware concreto pendente; desvios Should Have registrados e avaliados.

Fixtures pequenas, representativas e próximas dos limites; medir motor de conteúdos, consultas IndexedDB, dashboard, filas FSRS, importação/memória, backup, responsividade e custo dos efeitos Aurora. Sem novos limites arbitrários. Preservar limites experimentais simultâneos: manifesto 256 KiB, JSON 2 MiB, Markdown 512 KiB, imagem 5 MiB, recursos locais por repositório 50 MiB, backup 50 MiB, cache recuperável 200 MiB adaptável, 4 downloads simultâneos, timeout HTTP 30 s/tentativa, até 2 novas tentativas transitórias respeitando cotas, limiar preventivo de quota estimada 80%, staging interrompido até 24 h. Demais limites RACS/RABF permanecem aplicáveis; valores não são garantias físicas.

Resiliência: simular indisponibilidade GitHub, interrupção, timeout, rate limit, catálogo inválido, cache válido, vídeo indisponível e origem removida. Preservar dados, não confirmar importação parcial, respeitar políticas de comunicação, usar último catálogo válido e recursos em cache compatíveis quando disponíveis. Sem promessa de offline integral. Em quota de gravação individual: abortar transação, preservar último estado confirmado, liberar cache recuperável quando possível, repetir operação local no máximo uma vez com mesmas identidades e precondições, informar não salvo se falhar; jamais apagar automaticamente aprendizagem. Sucesso só após commit.

Recuperação: fechamento inesperado preserva confirmadas quando armazenamento preservado; importação interrompida não ativa inclusão parcial; restauração com falha aborta, backup incompatível rejeitado sem mutação; falha de migração preserva banco anterior; rejeitar geração obsoleta; cache corrompido revalidar/recuperar; preferência inválida usa padrão; perda integral de armazenamento orientar backup, sem promessa de recuperar sem arquivo. Reutilizar TDM/INV/TRC/TUX, priorizar POC-DM03/04/05/06/09/10/11/12/13/15 nos incrementos correspondentes.

Otimização após medição: lazy loading, code splitting e cache quando adequados; workers, agregações persistidas e virtualização apenas se evidência justificar; simplificar efeitos visuais prejudiciais. Medir novamente e verificar regressões. Preservar simplicidade; mudanças relevantes sujeitas à aprovação.

| ID | Decisão aprovada |
|---|---|
| DTE122 | Preservar as metas de desempenho RNF017–RNF021. |
| DTE123 | Adotar protocolo reproduzível de medição em ambiente documentado. |
| DTE124 | Diferenciar carregamento com cache frio e aquecido. |
| DTE125 | Verificar desempenho com conjuntos de dados de diferentes dimensões. |
| DTE126 | Avaliar memória, processamento, armazenamento e responsividade. |
| DTE127 | Preservar os limites operacionais aprovados até sua validação técnica. |
| DTE128 | Simular falhas de rede, serviços externos e interrupções de importação. |
| DTE129 | Verificar tratamento de quota sem descarte automático de dados individuais. |
| DTE130 | Validar recuperação, rollback e preservação do último estado consistente. |
| DTE131 | Priorizar experimentos POC-DM pertinentes. |
| DTE132 | Condicionar otimizações adicionais a medições e evidências. |
| DTE133 | Reutilizar TDM, INV, TRC, TUX e requisitos existentes. |

Protocolo, amostras e perfis aprovados como planejamento, ambiente físico a definir. Nenhum teste ou medição executado, nenhum novo ADR/dependência.

### 2.9. M0.10.9 — Automação, CI e Quality Gates (aprovado em 07/12/2026)

Referências: RA-DOC-003 v1.1.0, ADR-0032/0033/0038/0040. GitHub Actions para integração contínua e Vercel para preview/hospedagem. Fluxo: desenvolvimento local, commit, PR, npm ci, formatação/lint/tipagem, unidade/integração, build, E2E crítico, segurança/acessibilidade pertinentes, gate, revisão, merge na main, validação do incremento, aprovação explícita da release, publicação. Aprovação de CI não autoriza deploy público. Manter ESLint, Prettier, TypeScript, Vitest, Playwright, axe-core, npm audit e Dependabot quando aplicável; sem infraestrutura adicional Jenkins/SonarQube. Comandos ADR-0033: dev, build, typecheck, lint, format:check, test, test:coverage, test:e2e, check (npm run); consistência local/CI.

Consolidar QG001–QG004 da seção 2.1. QG001 local: feedback rápido; QG002 PR: impedir integração com falha bloqueante; QG003 incremento: critérios de aceitação/evidências e aprovação; QG004 release: obrigatórios, matriz real, riscos, evidências e aprovação explícita. Matriz de execução:

| Verificação | Local | PR | Incremento | Release |
|---|---|---|---|---|
| Formatação | Sim | Sim | Sim | Sim |
| Lint | Sim | Sim | Sim | Sim |
| Tipagem | Sim | Sim | Sim | Sim |
| Unitários | Sim | Sim | Sim | Sim |
| Integração | Opcional | Sim | Sim | Sim |
| Build | Opcional | Sim | Sim | Sim |
| Cobertura | Opcional | Sim | Sim | Sim |
| E2E crítico | Opcional | Sim | Sim | Sim |
| E2E regressão | — | Conforme risco | Sim | Sim |
| Segurança | Conforme risco | Sim | Sim | Sim |
| Acessibilidade | Conforme risco | Sim | Sim | Sim |
| Desempenho | — | Conforme risco | Aplicável | Sim |
| Navegadores reais | — | — | Aplicável | Sim |
| Documentação | Aplicável | Sim | Sim | Sim |
| Aprovação da entrega | — | — | Sim | Sim |

Introduzir verificações progressivamente conforme funcionalidades implementadas; segurança/acessibilidade pertinentes conforme ADR-0040. Cobertura medida com escopo explícito e exclusões justificadas, 80% linhas e 70% branches do núcleo (RNF042 Should Have), não substituir testes críticos nem criar testes superficiais.

Severidade S1 crítica (corrupção/segurança), S2 alta (fluxo essencial indisponível/resultado incorreto significativo), S3 média (secundária prejudicada), S4 baixa (visual sem impacto funcional relevante). Bloquear integração por build, tipagem ou teste obrigatório falho; bloquear release por Must Have não atendido, falha crítica de segurança/integridade, falha alta comprometendo obrigatório ou vulnerabilidade alta/crítica conhecida explorável sem tratamento/mitigação documentada. Desvio Should Have registrado e impacto avaliado, defeito visual baixo avaliado/registrado. Falha de teste obrigatório não ignorada por severidade aparente; corrigir teste/implementação ou revisar explicitamente política. Evidências e investigação de instabilidades; retries não mascaram falhas.

Fluxo simplificado: main integrada; branches feat/*, fix/*, refactor/*, docs/*, test/*, chore/*; sem Git Flow com branches permanentes develop/release/hotfix. Na implementação, alterações de software via PR, checks obrigatórios, impedir force push/exclusão de main, revisão do mantenedor sem segundo aprovador artificial; efetivação conforme recursos do plano e autorização. Lockfile versionado, npm ci, Actions de terceiros fixadas por SHA completo, permissões mínimas, Dependabot quando aplicável, revisar atualizações/licenças, analisar vulnerabilidades, sem credenciais no frontend; curadoria valida dados sem executar código de autores; evidências sem dados pessoais/segredos. npm audit não garante segurança.

Definition of Done por entrega (critérios aplicáveis): escopo/requisitos aprovados, implementação conforme arquitetura, código revisado, tipagem/lint/formatação verificadas, testes aplicáveis executados com sucesso, critérios de aceitação atendidos, segurança/acessibilidade verificadas, ausência de defeitos bloqueantes, documentação atualizada, rastreabilidade/evidências registradas, alterações versionadas e integradas.

| ID | Decisão aprovada |
|---|---|
| DTE134 | Utilizar GitHub Actions como infraestrutura de integração contínua. |
| DTE135 | Padronizar comandos locais e automatizados conforme ADR-0033. |
| DTE136 | Consolidar os quatro Quality Gates QG001–QG004. |
| DTE137 | Adotar a matriz de verificações por etapa. |
| DTE138 | Bloquear integração quando verificações obrigatórias falharem. |
| DTE139 | Preservar as metas de cobertura estabelecidas pelo RNF042. |
| DTE140 | Classificar defeitos por severidade e impacto. |
| DTE141 | Registrar e avaliar desvios de requisitos Should Have. |
| DTE142 | Adotar fluxo simplificado de branches e Pull Requests. |
| DTE143 | Proteger a branch principal durante a fase de implementação. |
| DTE144 | Aplicar os controles de segurança da cadeia de dependências. |
| DTE145 | Preservar evidências de execução e investigar testes instáveis. |
| DTE146 | Adotar Definition of Done verificável para cada entrega. |
| DTE147 | Separar aprovação de integração da autorização de publicação. |

Matriz, fluxo de branches e checklist aprovados documentalmente. Configuração efetiva de workflows, checks e proteção de main no incremento de fundação autorizado; nenhum pipeline, proteção, código, teste ou deploy implementado/executado. Sem novo ADR/dependência.

### 2.10. M0.10.10 — Rastreabilidade e consolidação (aprovado em 07/12/2026)

Inventário final: 12 PQT, 155 DTE, 99 TUN, 12 PTU, 54 TRC, 8 PRC e 4 QG. Reutilizar 81 RF (65 no MVP), 46 RNF, 46 RN, 37 CA, 20 AMVP, 18 UC, 10 HVA, 10 POC-VID (03–05 exploratórios), 20 CONF, 100 INV, 158 TDM, 15 POC-DM, 172 TUX e 5 JUX, além das decisões e ADRs pertinentes. Séries próprias verificadas no v0.9.0 sem lacunas/duplicações; contagem não equivale a auditoria semântica de cobertura nem a número de testes executados.

Rastreabilidade bidirecional e incremental: objetivos → RF/RNF → RN/UC/ADR e critérios → cenários → issues → código/testes → evidências → QG → release. Relações muitos-para-muitos; registrar IDs em código, issue ou documentação conforme conveniência, evitando redundância. Exemplo conceitual UC006, TUN018/075/076, TDM109, INV054/055, JUX002, AMVP005/011/013. Não requer uma issue/teste independente por ID.

| Hipótese | Evidência planejada |
|---|---|
| HVA01 | REST/Raw, CORS e limites sem credenciais, navegador real |
| HVA02 | Dois repositórios compatíveis sem alteração da aplicação |
| HVA03 | Validadores Standalone e Markdown restrito sob CSP |
| HVA04 | Cache/importação seletiva e limites de memória/quota |
| HVA05 | Dexie, atomicidade, concorrência e migrações |
| HVA06 | Backup válido em outro perfil; inválido preserva estado |
| HVA07 | FSRS reproduzível sob configuração controlada |
| HVA08 | Build SPA, URLs diretas, cabeçalhos e publicação controlada Vercel |
| HVA09 | Acessibilidade/desempenho nos ambientes definidos |
| HVA10 | Reprodução audiovisual controlada respeita segurança, privacidade e acessibilidade; POC-VID01–02 e 06–10 |

Correção documental autorizada em M0.11.9 (RA-DOC-011 v1.0.0, DSE127): HVA10 de RA-DOC-006 v1.1.0 e ADR-0041 recuperada na matriz. POC-VID01/02: YouTube público/não listado; 06: mobile; 07: privado/indisponível; 08: CSP/isolamento; 09: ausência de conexão prévia; 10: sem login obrigatório. POC-VID03–05 são experimentos exploratórios Drive/OneDrive, sem compromisso de entrega ou inclusão em contrato inicial. Validar em navegadores reais; se YouTube não for viável, submeter revisão de escopo. Sem novo teste, ADR ou alteração de escopo. Todas HVA pendentes de validação técnica. Estados: planejado, implementado, aprovado/reprovado em execução, bloqueado, não aplicável justificado. Evidência: ID/requisito, commit/versão, ambiente/configuração, esperado/observado, status e artefatos necessários; relatórios CI aproveitados diretamente. Aprovação documental não altera estado de execução.

Pendências transferidas: versões exatas/licenças/compatibilidade das dependências (fundação/incrementos); schemas e fixtures RACS (motor); schema físico IndexedDB (persistência); FSRS versão/modelo (repetição espaçada); ambiente/hardware de medição (desempenho); matriz real e avaliação com voluntários (incrementos/releases); CI e proteção main (fundação); testes e rastreabilidade detalhada (cada incremento). Resolver antes de aceitar entregas correspondentes. Preservar demais pendências normativas da RACS, PoCs, riscos e políticas de segurança/release. Não confundir autorização de planejamento com implementação. Não há auditoria semântica exaustiva de todos os vínculos; verificar e corrigir divergências de referência explicitamente durante implementação, sem alterar requisito aprovado silenciosamente.

| ID | Decisão aprovada |
|---|---|
| DTE148 | Manter rastreabilidade bidirecional entre requisitos e testes. |
| DTE149 | Reutilizar os identificadores existentes nos artefatos de implementação. |
| DTE150 | Permitir relações muitos-para-muitos entre requisitos, issues e testes. |
| DTE151 | Atualizar a rastreabilidade incrementalmente durante o desenvolvimento. |
| DTE152 | Vincular evidências de testes às versões e commits avaliados. |
| DTE153 | Diferenciar aprovação documental de aprovação técnica. |
| DTE154 | Transferir pendências técnicas para os incrementos correspondentes. |
| DTE155 | Consolidar o RA-DOC-010 v1.0.0 como referência oficial da estratégia de testes. |

Consolidação integral aprovada pelo idealizador. Manter método incremental, sem apressar planejamento ou criar burocracia redundante. Próxima etapa M0.11 — Segurança, em blocos proporcionais à complexidade. Sem novo ADR, código, teste, workflow ou deploy.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.10.1 Política de qualidade e estratégia geral | Aprovado; DTE001–DTE025 |
| M0.10.2 Testes unitários e regras de negócio | Aprovado; DTE026–DTE053, TUN001–TUN099 e PTU001–PTU012 planejados |
| M0.10.3 Testes da especificação RACS e validação | Aprovado; DTE054–DTE075, CONF001–CONF020 reutilizados, TRC001–TRC054 e PRC001–PRC008 planejados |
| M0.10.4 Testes de integração e persistência | Aprovado; DTE076–DTE087; TDM/INV/POC-DM reutilizados |
| M0.10.5 Testes do FSRS e gamificação | Aprovado; DTE088–DTE097; TUN/TDM/INV/POC-DM reutilizados |
| M0.10.6 Testes End-to-End | Aprovado; DTE098–DTE109; UC/AMVP/JUX/TUX reutilizados |
| M0.10.7 Acessibilidade, usabilidade e compatibilidade | Aprovado; DTE110–DTE121; TUX/JUX/RNF/CA reutilizados |
| M0.10.8 Desempenho, resiliência e recuperação | Aprovado; DTE122–DTE133; TDM/INV/TRC/TUX/POC-DM reutilizados |
| M0.10.9 Automação, CI e Quality Gates | Aprovado; DTE134–DTE147; QG001–QG004 consolidados |
| M0.10.10 Rastreabilidade e consolidação | Aprovado; DTE148–DTE155; RA-DOC-010 v1.0.0 consolidado |

## 4. Histórico

| Versão | Data | Descrição |
|---|---|---|
| 0.1.0 | 06/12/2026 | M0.10.1 aprovado; PQT001–PQT012, DTE001–DTE025, QG001–QG004 candidatos. Nenhum teste da aplicação executado. |
| 0.2.0 | 07/12/2026 | M0.10.2 aprovado; 28 DTE, 99 TUN e 12 PTU planejados; 53 DTE acumuladas. Nenhum teste implementado ou executado. |
| 0.3.0 | 07/12/2026 | M0.10.3 aprovado; 22 DTE, 20 CONF reutilizados, 54 TRC e 8 PRC planejados; 75 DTE acumuladas. Nenhum teste executado. |
| 0.4.0 | 07/12/2026 | M0.10.4 aprovado; 12 DTE, 158 TDM, 100 INV e 15 POC-DM reutilizados; 87 DTE acumuladas. Nenhum teste executado. |
| 0.5.0 | 07/12/2026 | M0.10.5 aprovado; 10 DTE, reutilização de TUN/TDM/INV/POC-DM; 97 DTE acumuladas. Nenhum teste executado. |
| 0.6.0 | 07/12/2026 | M0.10.6 aprovado; 12 DTE, reutilização de UC/AMVP/JUX/TUX; 109 DTE acumuladas. Nenhum teste executado. |
| 0.7.0 | 07/12/2026 | M0.10.7 aprovado; 12 DTE, reutilização de TUX/JUX/RNF/CA; 121 DTE acumuladas. Nenhum teste executado. |
| 0.8.0 | 07/12/2026 | M0.10.8 aprovado; 12 DTE, reutilização de TDM/INV/TRC/TUX/POC-DM; 133 DTE acumuladas. Nenhum teste executado. |
| 0.9.0 | 07/12/2026 | M0.10.9 aprovado; 14 DTE, QG001–QG004 consolidados; 147 DTE acumuladas. Nenhum pipeline/teste executado. |
| 1.0.0 | 07/12/2026 | Aprovação integral; M0.10.10, 8 DTE adicionais, 155 acumuladas; rastreabilidade incremental. Nenhum teste executado. |
| 1.0.1 | 07/12/2026 | Correção autorizada M0.11.9: incluir HVA10 e POC-VID01–10 na rastreabilidade (03–05 exploratórios), preservando escopo e 155 DTE. Nenhum teste executado. |
| 1.0.2 | 10/12/2026 | Atualizada a referência de HVA02 para Primeiros passos no RepoAcademy. Preservados o segundo conteúdo independente e os critérios de teste. |
