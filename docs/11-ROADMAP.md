# Roadmap de implementação do RepoAcademy

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-012 |
| Versão documental | 0.1.0 |
| Data | 08/12/2026 |
| Estado | Em elaboração. M0.12.1 aprovado pelo idealizador. |
| Próximo bloco | M0.12.2 — Fundação técnica |

## M0.12.1 — Estratégia de implementação e organização dos incrementos

Preservar os marcos M1–M10 do [escopo do MVP, § 17](03-MVP-SCOPE.md). Organizar o desenvolvimento por fluxos observáveis do estudante, com fundação mínima e provas de conceito (PoCs) orientadas por risco. O primeiro percurso completo atravessa M2 e M3: importar um conteúdo independente, abrir e concluir uma aula e recuperar o progresso após reabrir o navegador. Introduzir persistência desde o primeiro fluxo de aprendizagem.

A organização por camada facilitaria concentrar o trabalho em cada tecnologia, mas adiaria a descoberta de falhas de integração e identidade. Uma PoC abrangente anteciparia incertezas, porém elevaria o custo de prototipagem para um mantenedor e teria pouca representatividade para jornadas ainda inexistentes. A estratégia aprovada exige recortes pequenos e registro explícito dos contratos e evidências pendentes.

### Sequência, dependências e evidências esperadas

| Marco | Resultado verificável planejado | Dependências e hipóteses |
|---|---|---|
| M1 — Fundação técnica | Build reproduzível, verificações de PR, proteção da main e preview autorizado com rota direta e cabeçalhos verificados. | Registrar versões e licenças. Verificar HVA08. |
| M2 — Especificação e motor de conteúdos | Importar o curso de referência e um segundo repositório sem alterar a aplicação. Rejeitar entrada inválida com mensagem compreensível e sem inclusão parcial. | Contrato RACS executável, exemplos válidos e inválidos, REST/Raw, cache e CSP. Exercitar HVA01–04, catálogo curado e importação independente. |
| M3 — Aprendizagem guiada | Percorrer a trilha, concluir explicitamente uma aula e recuperar o progresso após reabertura. Verificar o player YouTube e ausência de contato com o provedor antes da ação do estudante. | Persistência, identidade e transações (HVA05). Iniciar avaliação de HVA09 e verificar HVA10 no fluxo de aula. |
| M4 — Exercícios | Confirmar e corrigir uma resposta, retomar a sessão interrompida e preservar tentativas anteriores. | Identidades e persistência de M2–M3. Produzir dados para M6. |
| M5 — Flashcards e repetição espaçada | Avaliar um cartão, reabrir a aplicação e encontrá-lo na fila quando vencer. | Validar versão, configuração e reprodutibilidade do FSRS (HVA07). Distinguir primeiro estudo de revisão elegível para XP. |
| M6 — Progresso e estatísticas básicas | Reconciliar indicadores com histórico conhecido de aulas, exercícios e revisões. | Aplicar as definições aprovadas de progresso e desempenho aos dados de M3–M5. |
| M7 — Gamificação básica | Demonstrar concessão única de XP por evento elegível, inclusive com repetição da operação e concorrência entre abas. | Prever identidade e atomicidade dos eventos desde M3 e M5. |
| M8 — Portabilidade | Exportar histórico completo, restaurar em outro perfil e verificar equivalência. Rejeitar backup inválido preservando os dados existentes. | HVA06. Antecipar em M3 as verificações de chaves, versões e transações de que a restauração depende. |
| M9 — Validação, segurança e qualidade | Consolidar as evidências dos 20 AMVP, concluir HVA09 em ambientes reais, avaliar com 3–5 voluntários e decidir sobre a publicação do beta. | Verificar direitos do conteúdo, canal privado, riscos e limitações. Registrar AMVP020 somente após confirmar que o beta público está acessível e identificado. |
| M10 — Publicação estável | Avaliar a prontidão para V1.0 a partir dos resultados do beta e das limitações conhecidas. | Detalhar critérios operacionais no RA-DOC-014. |

Configurações acompanham o incremento que utiliza cada preferência. Testes, acessibilidade e segurança acompanham os fluxos desde M1. Conforme o [ADR-0004](adr/ADR-0004-repository-organization.md), preservar repoacademy-web, repoacademy-spec, repoacademy-catalog, repoacademy-template e course-* por responsabilidade. Detalhar a ativação conforme a necessidade, garantindo em M2 a disponibilidade do segundo conteúdo compatível.

### Experimentos, issues e aceite

Antecipar o experimento quando sua falha puder invalidar a próxima entrega dependente. Registrar resultado, ambiente, revisão, impacto e alternativas. Submeter mudanças de requisito ou ADR ao idealizador. A inviabilidade técnica de YouTube exige revisão explícita de escopo. Drive e OneDrive permanecem exploratórios.

Usar um milestone por marco e issues por resultado, experimento ou pendência técnica. Registrar comportamento esperado, dependência, identificador existente e evidência de encerramento. Por exemplo, a importação do segundo repositório (AMVP003/HVA02) registra as revisões dos dois conteúdos, o commit da aplicação e o resultado observado no navegador. A rejeição de conteúdo inválido (AMVP004) requer evidência própria.

Aplicar [QG001–QG004](09-TEST-STRATEGY.md): feedback local, CI no PR, aceite do incremento pelos requisitos aplicáveis e decisão de release com matriz real, riscos, evidências e aprovação. A aprovação desta estratégia corresponde ao planejamento documental. Os experimentos, controles e entregas descritos permanecem pendentes de execução.

## Histórico

| Versão | Data | Registro |
|---|---|---|
| 0.1.0 | 08/12/2026 | M0.12.1 aprovado. Estratégia incremental, distribuição das hipóteses, milestones, gates e decisão do beta em M9. |
