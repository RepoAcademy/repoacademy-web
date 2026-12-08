# Estratégia de Releases do RepoAcademy

| Campo | Informação |
|---|---|
| Identificador | RA-DOC-014 · M0.14 |
| Versão documental | 1.0.0 · aprovado integralmente em 08/12/2026 |
| Data | 08/12/2026 |
| Responsável pela decisão | Samuel Victor Alventino Silva, idealizador e mantenedor |
| Base oficial | [Estado do projeto no commit 11e405c](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/PROJECT-STATUS.md) |
| Situação | 14 dos 14 documentos de engenharia aprovados. Planejamento documental de M0 concluído. Versões, registros e cenários de software apresentados aqui são exemplos ou entregas futuras. |

## 1. Decisão de publicação

Uma release do RepoAcademy associa uma versão do produto a um commit, um build identificável, evidências de qualidade, decisão explícita do mantenedor e verificação na origem pública. O primeiro beta é previsto em M9. A V1.0 estável depende das evidências do beta e de uma nova decisão em M10. Os cenários tratam de uma SPA estática com progresso local. A perda de acesso a dados individuais pesa na decisão de publicar ou reverter mesmo quando a página inicial abre normalmente. [RA-DOC-012 — Roadmap](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/11-ROADMAP.md) · [ADR-0039 — Ambientes e publicação](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0039-deployment-environments.md) · [RA-DOC-013 — Riscos](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/12-RISK-REGISTER.md)

| Decisão | Base da decisão | Motivo e custo assumido |
|---|---|---|
| Promover um candidato identificado após QG004 | Aprovada no roadmap e no ADR-0039. Este documento detalha o procedimento. | Publicar todo merge reduziria a operação manual, mas permitiria colocar em produção alterações antes da decisão sobre migrações, riscos e compatibilidade. |
| Usar uma linha principal integrada, branches temporárias e tags de release | Fluxo de branches aprovado no RA-DOC-010. Convenção de tags e canais aprovada neste documento. | Manter branches permanentes de release facilitaria o suporte simultâneo a várias linhas. A linha única reduz retroaplicações e custo para o mantenedor atual. |
| Manter uma origem pública estável desde o beta e promover o artefato exercitado | Derivada do ADR-0039 e dos critérios do RA-DOC-011. Nome e plano serão validados na execução. | Uma origem distinta para a estável exigiria transferir os dados de quem estudou no beta. Preview continua disponível para ensaios isolados. |
| Reverter código somente com compatibilidade demonstrada e preferir correção prospectiva quando houver migração incompatível | Desenvolve ADR-0017, RA-DOC-008 e CSE062. | Reverter para o build anterior pode ser rápido, mas o IndexedDB de cada estudante pode já ter avançado. O caminho apropriado depende dos estados locais alcançáveis. |

O idealizador aprovou esta estratégia em 08/12/2026. A execução de M1 e cada promoção pública têm autorização própria. Os recursos do plano Vercel, a origem oficial, as permissões e a configuração concreta serão verificados no momento previsto pelo roadmap.

## 2. Canais, identificação e política de suporte

| Entrega | Identificação planejada | Quem usa e o que encerra a etapa |
|---|---|---|
| PoC ou preview de PR | Commit, execução de CI e ID/URL de preview. | Mantenedor e avaliadores autorizados, com dados fictícios. Encerra com resultado da hipótese ou do PR. |
| Candidato de release | Versão pretendida, SHA integrado, build/deployment exato e configuração aplicável. | Mantenedor valida em preview representativo e registra a decisão sobre aquele candidato. Mudança de artefato exige nova vinculação de evidências. |
| Beta público em M9 | Primeira tag prevista `v1.0.0-beta.1`. Betas subsequentes usam sufixos crescentes. GitHub Release identificada como pré-release. | Estudantes veem a indicação de beta, versão, limitações, orientação sobre dados locais e canal de feedback. AMVP020 é verificado após a promoção. |
| V1.0 estável em M10 | Tag prevista `v1.0.0` e GitHub Release estável. | Acesso público, atualização a partir do beta, critérios de sucesso do TAP, decisão QG004 e verificação final. |
| Manutenção | Exemplo de correção estável `v1.0.1`. Durante o primeiro beta público, uma correção gera o próximo identificador de beta. | Cada correção parte da versão pública afetada, mantém rastreabilidade e passa pelos gates aplicáveis. |

**Convenção aprovada para a aplicação.** Usar `vMAJOR.MINOR.PATCH` em tags. PATCH corrige defeito compatível, MINOR acrescenta funcionalidade compatível e MAJOR comunica mudança incompatível em contrato público da aplicação. Identificar o contrato afetado e o caminho de atualização nas notas. A abertura de uma nova versão maior continua sujeita aos requisitos de preservação dos dados. Uma tag pública aponta permanentemente para o commit original. Uma correção recebe outra versão. A versão mostrada ao estudante, as notas e o registro do deployment devem concordar.

**Suporte proporcional à capacidade.** Durante o beta inicial, o beta público vigente recebe correções. A publicação estável inicia a manutenção da linha estável vigente e encerra a manutenção daquela pré-release. Informar versões atendidas, transição e canais no `SECURITY.md` e nas notas. Na V1, priorizar a atualização para a correção vigente. Manutenção paralela de uma linha anterior exige decisão expressa sobre responsável, custo e duração. A política de suporte ao código e a capacidade de ler dados ou backups legados são decisões distintas. Um estudante que pulou versões continua sujeito à matriz de compatibilidade da próxima seção. Feedback de uso pode ser público quando não contiver dados pessoais. Relatos de vulnerabilidade seguem o canal privado verificado. [Política pública de segurança](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/SECURITY.md)

## 3. Versões que acompanham o candidato

| Artefato | Identidade a registrar | Efeito sobre a validação |
|---|---|---|
| Aplicação web | Versão pública, SHA completo, lockfile, versões Node/npm, execução CI, ID do artefato/deployment e origem. | Vincular a decisão ao build efetivamente servido. Identificar diferenças de configuração entre preview e produção. |
| Contrato RACS e catálogo | Versões ou intervalos RACS explicitamente suportados, revisão dos schemas/validador, versão do schema do catálogo e revisão do catálogo usada na validação. | Revalidar conformidade e compatibilidade. O catálogo tem ciclo próprio e pode recomendar outro conteúdo por curadoria posterior. |
| Conteúdo educacional | Origem, `contentVersion`, SHA aprovado e revisões semânticas pertinentes. | Preservar o histórico ligado ao snapshot. Para a evidência de independência, identificar os dois repositórios e o mesmo build. |
| IndexedDB e armazenamento local | Versão física esperada, versões de origem suportadas e migrações aplicáveis. | Exercitar dados anteriores e acessos por abas de versões diferentes. Registrar se o build anterior consegue operar com os dados produzidos pelo novo. |
| Backups RABF | Versões explicitamente aceitas para leitura e versão emitida, com conversores verificados quando previstos. | Validar antes da substituição. Preservar o arquivo original, a confirmação do estudante e a atomicidade. |
| FSRS | Versão do motor, modelo, configuração e representação de estado compatível. | Preservar agenda e histórico ou aplicar conversão especificamente validada. O upgrade físico, por si só, não autoriza recalcular agendamentos. |
| Documentação de engenharia | Versão documental e referência Git. | Um commit documental pode registrar decisão sem produzir uma versão da aplicação. |

A publicação de um curso ou alteração curada de catálogo segue os controles de seu repositório. Quando não há mudança de aplicação ou contrato, o responsável verifica o conteúdo e a interoperabilidade afetada e registra a revisão daquele artefato. Uma nova RACS ou RABF entra na matriz da aplicação somente após suporte explícito e ensaio compatível. Se um snapshot oficial causar problema, considerar também a correção ou retirada da recomendação no catálogo, preservando identidade e histórico locais. [RA-DOC-007 — RACS](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/06-CONTENT-SPECIFICATION.md) · [RA-DOC-008 — Modelo de dados](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/07-DATA-MODEL.md)

## 4. Preparação e promoção

O mantenedor prepara o candidato e reúne as evidências. O idealizador decide pela publicação. No cenário de responsável único, Samuel pode exercer ambos os papéis e registra a decisão, a versão e o momento. Testadores e voluntários contribuem com evidências das jornadas. O modelo permite delegação nominal futura.

1. **Delimitar a entrega.** Identificar milestone, mudanças desde a versão pública anterior, issues, requisitos, correções, riscos e contratos afetados. Escolher a versão. Atualizar o changelog e preparar notas com limitações, suporte, ações para o estudante e eventual migração.
2. **Integrar e congelar o candidato.** Usar PR e checks obrigatórios na principal. Identificar o SHA integrado. Se a integração alterar o SHA validado no PR, vincular os resultados ao novo candidato e executar as verificações correspondentes antes de promovê-lo. Colocar a versão final pretendida no build que será exercitado.
3. **Validar o artefato.** Produzir o candidato em ambiente controlado com lockfile e configuração rastreável. Usar preview autorizado e dados fictícios. Comparar configurações relevantes para rotas, CSP, origens e recursos externos. Guardar resultados de CI, matriz de compatibilidade, riscos e opção de recuperação. Identificar uma versão anterior de referência quando existir.
4. **Decidir no QG004.** Registrar aprovação, adiamento ou rejeição, justificativa e responsável. Uma autorização vale para o artefato e as condições indicadas. Se for necessário reconstruir, trocar configuração relevante ou alterar código, voltar à validação afetada e renovar a decisão para o candidato final. Isso se aplica inclusive à troca da identificação de beta para estável.
5. **Promover em produção.** Verificar origem, versão em produção e destino antes da ação. Usar a capacidade de promoção autorizada confirmada em M1. Preferir o artefato já validado. Coordenar uma promoção por vez para impedir que outra operação substitua o candidato em avaliação. Registrar identificador e horário.
6. **Verificar a publicação.** Acessar a origem oficial com perfil limpo e realizar o smoke não destrutivo da seção 6. Conferir versão, identidade do deployment e cabeçalhos efetivos. Se falhar, registrar a publicação como afetada e aplicar a decisão de contenção da seção 8.
7. **Registrar a release.** Com a verificação concluída, publicar ou concluir a tag e as notas no GitHub para o SHA correto, identificar o canal beta ou estável, atualizar suporte e ligar o registro às evidências. Para M9, vincular a confirmação de AMVP020. Para M10, vincular a confirmação de CS12.

**Falhas parciais e repetição segura.** Se a promoção receber timeout, consultar primeiro a versão servida, o deployment ativo e o histórico da operação. Se o candidato já estiver ativo, continuar do smoke. Se ainda estiver ativo o anterior, verificar se a autorização e o candidato continuam válidos antes de repetir. Se a aplicação já foi verificada mas a publicação das notas falhou, completar somente o registro pendente. Se uma tag já existir, comparar SHA e versão. Conflito exige interromper a finalização e reconciliar o histórico. Conservar a identidade pública de toda release já distribuída, inclusive quando posteriormente retirada ou substituída.

## 5. Decisões de aceite por canal

| Critério | M9 · beta público | M10 · primeira estável |
|---|---|---|
| Escopo e jornadas | M1–M8 aceitos. Evidências AMVP001–019 no candidato. Curso de referência e segundo conteúdo testados com o mesmo build. | Considerar a matriz do beta, corrigir bloqueios e reexecutar jornadas e regressões no candidato estável conforme o impacto. Verificar CS01–CS11 e confirmar CS12 após publicação. |
| Avaliação | Achados das cinco jornadas JUX001–005 em avaliação exploratória com 3–5 voluntários, com encaminhamento dos bloqueios. | Registrar o que foi observado no beta, quais problemas se materializaram, quais correções foram verificadas e quais limitações permanecem aceitas. |
| Compatibilidade e qualidade | Evidências do RA-DOC-010, inclusive últimas duas versões estáveis de Chrome, Edge, Firefox e Safari na data da validação, matriz real e fluxos em mobile. Verificar teclado, foco, contraste e jornada a 360 px CSS. | Atualizar a matriz para a data da estável. Verificar atualização de perfis com dados do beta e a opção de recuperação em condições representativas. |
| Dados e segurança | Restauração entre perfis e rejeição de backup inválido, concorrência, privacidade, CSP, canal privado verificado, licenciamento e controles aplicáveis do RA-DOC-011. | Reavaliar alterações, exposições e residuais do beta, compatibilidade retroativa e recuperação do candidato. Atualizar notas e política de suporte. |
| Decisão | Registrar evidência e decisão QG004. Verificar a versão beta identificada após promoção para encerrar AMVP020. | Registrar nova decisão QG004 e confirmar a release pública estável, o SHA e a versão exibida. |

**Regras de bloqueio.** Aplicar QG001 local, QG002 no PR, QG003 no incremento e QG004 na release. Falha em teste obrigatório, tipagem ou build bloqueia a integração. Must Have pendente, falha crítica de segurança/integridade, falha alta que comprometa um obrigatório ou vulnerabilidade alta/crítica explorável sem tratamento ou mitigação documentada bloqueiam a release nos termos aprovados. Evidência obrigatória inconclusiva mantém o aceite pendente. A exposição inerente de um risco orienta prioridade. A decisão sobre residual usa evidência, responsável e efeito sobre o estudante. [RA-DOC-010 — Testes](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/09-TEST-STRATEGY.md) · [RA-DOC-011 — Segurança](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/10-SECURITY.md) · [RA-DOC-013 — Riscos](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/12-RISK-REGISTER.md)

**Objetivos técnicos.** Registrar as medições e avaliar desvios dos seis Should Have conforme o RA-DOC-004. Incluem as metas de LCP até 2,5 s na mediana de cinco execuções, feedback local até 200 ms no p95 e cobertura do núcleo de negócio de 80% das linhas e 70% dos ramos. Identificar ambiente, escopo, método e impacto, sem substituir a verificação funcional por um percentual. [RA-DOC-004 — Escopo do MVP](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/03-MVP-SCOPE.md) · [RA-DOC-010 — Testes](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/09-TEST-STRATEGY.md)

## 6. Evidências, smoke e observação do beta

**Antes de promover.** Relacionar CI e testes críticos ao SHA candidato, preservar a matriz real, verificar CSP, limites de conteúdo, ações do player e privacidade. Conferir autoria e licença do curso e do template, revisão do catálogo, dependências e canal privado. Registrar os riscos pertinentes, incluindo RI14 migração, RI16 cadeia de entrega, RI17 promoção/origem, RI21 curadoria e RI23 evidências. Usar o checklist de segurança QG004 e documentar a avaliação de privacidade e de obrigações prevista no RA-DOC-011.

**Após promover.** Na origem oficial, abrir a página pública e uma rota interna diretamente, conferir HTTPS, identificação de beta ou estável, cabeçalhos e carregamento do curso oficial. Usar uma sessão própria de verificação sem dados pessoais. Exercitar apenas o necessário para confirmar acesso e disponibilidade. Restauração, exclusão, corrupção simulada, ensaios com falha e testes de carga ficam em ambiente controlado com dados fictícios. Em produção, registrar horário, resultado esperado e observado, versão e evidências sanitizadas.

**Durante o beta.** Reunir feedback voluntário, relatos privados e achados das jornadas. Acompanhar por revisão de candidato, relato material e decisão de marco. O modelo dispensa telemetria individual permanente. A duração do beta será decidida a partir dos resultados disponíveis, dos bloqueios tratados e da capacidade do mantenedor. O silêncio dos usuários, isoladamente, é evidência insuficiente para promover a estável.

## 7. Dados locais, atualização e origem pública

| Estado a exercitar antes da promoção | Resultado necessário para a decisão |
|---|---|
| Perfil limpo | Instalação inicial lógica e acesso ao curso sem cadastro, com orientação sobre dados locais. |
| Perfil em versão anterior suportada, inclusive salto de versões | Atualização por caminho documentado. Biblioteca, referências, conclusões, tentativas, agenda FSRS e XP preservados conforme o modelo. |
| Duas abas, incluindo uma ainda no build anterior | Coordenar atualização, tratar banco bloqueado, pedir recarga quando necessário e impedir escritas incompatíveis ou obsoletas. |
| Falha durante migração ou falta de recursos | Preservar o estado recuperável e comunicar a decisão ao estudante. Repetir a operação somente após avaliar a condição de falha. |
| Backup de versão suportada e arquivo incompatível | O primeiro passa por validação, prévia e confirmação e restaura o estado esperado. O segundo é recusado sem mutação. Conferir equivalência entre perfis. |
| Perfil já migrado, com novas operações após atualização | Exercitar leitura **e escrita** pelo destino de recuperação considerado. Verificar também a próxima atualização. Registrar se a ação possível é reversão ou correção prospectiva. |

Executar a matriz com snapshots e dados fictícios. Registrar a compatibilidade em cada par de versões efetivamente suportado ou grupo de versões com equivalência justificada. Preservar as versões do banco físico e do RABF independentemente da aplicação e as referências ao conteúdo mesmo com cache ausente. Uma atualização pode revalidar ou reconstruir cache descartável. Limpeza automática do progresso e downgrade automático do banco contrariam a modelagem aprovada. [RA-DOC-008 — Modelo de dados](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/07-DATA-MODEL.md) · [ADR-0017 — Migrações](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0017-local-schema-migrations.md) · [ADR-0019 — Concorrência](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0019-storage-concurrency.md)

**Mudança excepcional de origem.** Definir a origem estável antes de M9. Se uma futura alteração de esquema HTTPS, host ou porta separar o estudante de seus dados, manter a origem anterior acessível para exportação quando viável, disponibilizar instruções, testar restauração na origem de destino e comunicar limitações e prazo combinado. Um redirecionamento ou nova URL não transfere IndexedDB nem preferências. Se o perfil anterior estiver ilegível ou indisponível, avaliar recuperação e comunicar o alcance possível com os backups disponíveis. [ADR-0039 — Ambientes e publicação](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0039-deployment-environments.md) · [ADR-0018 — Backup lógico](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0018-logical-backup.md)

## 8. Contenção, rollback e hotfix

O primeiro passo diante de falha é identificar a versão efetivamente servida, o último build conhecido e as populações de dados potencialmente afetadas: perfil ainda antigo, perfil migrado, abas abertas e perfil já usado após a atualização. Pode haver vários estados ao mesmo tempo, mesmo com uma única origem pública. Registrar o impacto, suspender novas promoções conflitantes e acionar o fluxo privado de segurança quando pertinente.

| Situação observada | Decisão operacional | Evidência antes de encerrar |
|---|---|---|
| Falha isolada em conteúdo ou catálogo | Tratar a revisão do artefato afetado pela curadoria. Corrigir ou suspender a recomendação conforme o caso e preservar os snapshots de estudo. | Revisões de origem e catálogo, restauração do acesso ao conteúdo válido e preservação de histórico. |
| Regressão da SPA com build anterior comprovadamente compatível com todos os estados locais alcançáveis | Autorizar retorno ao deployment conhecido na mesma origem. Verificar configurações, acesso, leitura e escrita, incluindo perfis que já usaram o candidato. | Identidade dos dois builds, justificativa de compatibilidade, decisão, smoke e registro da release substituída. |
| Schema local já avançou, há alteração lógica incompatível ou a compatibilidade é desconhecida | Conter o fluxo afetado pelos meios disponíveis. Priorizar build corretivo capaz de lidar com perfis anteriores e já migrados. | Ensaios nos estados relevantes, preservação de novas gravações e resultado do hotfix. |
| Conta, segredo ou artefato potencialmente comprometido | Priorizar contenção e verificação da cadeia de confiança conforme RA-DOC-011. Selecionar destino de recuperação com procedência e compatibilidade demonstradas. | Evidências restritas, decisão do mantenedor, correção verificada e comunicação adequada. |
| Primeiro beta sem deployment público anterior utilizável | Suspender a distribuição problemática ou aplicar correção prospectiva conforme o impacto e os meios verificados. Comunicar a indisponibilidade e orientar a preservação do perfil. | Acesso revalidado, versão corrigida e documentação do impacto e da recuperação. |

**Exemplo para decisão.** Suponha que o beta B tenha migrado um perfil e registrado uma revisão de flashcard. O beta A anterior ainda abre a página inicial, mas não foi exercitado com o novo banco. A opção prevista é corrigir B e validar um perfil anterior, um migrado e um que já gravou a revisão. A reabertura da página inicial com A, sozinha, deixa em aberto o risco de perda de agenda e de tentativas.

**Correção urgente.** Partir do commit efetivamente distribuído quando a principal contiver mudanças não prontas. Usar branch temporária e PR, preservar revisão, testes obrigatórios e autorização explícita. Delimitar o ensaio adicional pelo impacto da correção e manter os gates aplicáveis. Registrar nova versão, revalidar o smoke, reconciliar a correção com a principal e comunicar versões afetadas. Uma restauração de dados individuais segue o fluxo de backup com consentimento explícito do estudante e preservação do original. As medidas e os detalhes sensíveis de um incidente seguem a política de divulgação coordenada. [RA-DOC-011 — Segurança](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/10-SECURITY.md) · [Política pública de segurança](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/SECURITY.md) · [RA-DOC-013 — Riscos](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/12-RISK-REGISTER.md)

## 9. Registro reutilizável por release

Preencher o registro na issue de release, PR ou notas associadas, com links para as evidências já produzidas. As informações de segurança restritas ficam no canal apropriado. Os campos abaixo estão em branco até existir um candidato real.

| Campo | Conteúdo a preencher |
|---|---|
| Identidade | Versão e canal, milestone, SHA, lockfile, ambiente Node/npm, execução CI, deployment e origem pretendida. |
| Alterações e impacto | Requisitos, issues, revisões de especificação e catálogo, SHAs dos conteúdos usados, versões de dados e FSRS, migrações e versões anteriores afetadas. |
| Evidências | QG002–004, fluxos críticos, matriz de ambientes, resultados da atualização, backup/restauração, segurança, privacidade, licenciamento e documentação. |
| Riscos, bloqueios e recuperação | IDs RI/AME quando aplicáveis, evidência residual, desvios avaliados, opção de contenção, versão de retorno e estados de dados com compatibilidade comprovada. |
| Decisão | Nome de quem autorizou, data/hora, versão e deployment autorizados, condições e justificativa para publicar ou adiar. |
| Resultado público | Origem e versão observadas, horário, smoke, tag e release GitHub, limitações, notas, canal de suporte e encaminhamento se a promoção falhar. |

**Conteúdo mínimo das notas ao estudante.** Identificar beta ou estável, explicar o que mudou em termos de estudo, informar compatibilidade e migrações, ações recomendadas de backup, limitações conhecidas, recuperação possível e onde obter ajuda. Incluir links para versão e documentação apropriadas. O texto público preserva a privacidade e a divulgação coordenada de incidentes.

## 10. Pendências, coerência documental e aprovação

| Quando | Evidência ainda a produzir | Vínculo |
|---|---|---|
| M1 | Confirmar recursos e custo do plano, isolamento dos ambientes, possibilidade de impedir promoção automática, proteção da principal e procedência do build. Registrar procedimento concreto e substituto seguro se o provedor exigir novo build. | M1-B/C, HVA08, RI11/16/17 |
| M2–M8 | Versionar contratos executáveis, curso e catálogo. Construir a matriz real de versões e ensaios de migração, concorrência, restauração e compatibilidade FSRS. | HVA02/05/06/07, RI02/05/13/14/19/21 |
| Antes de M9 | Confirmar origem oficial e disponibilidade da matriz real, voluntários, aviso de privacidade, canal privado verificado, licenças por artefato e termos adequados de suporte. | M9-A/B, RI06/15/18/22/23 |
| M9 e M10 | Identificar candidatos reais, registrar decisões, publicar sob autorização e conferir o resultado observado. | M9-C, M10-A/B, QG004 |

**Coerência do guia de contribuição.** Na base consultada, o guia apresentava a política de licenças como pendente. A redação do guia foi alinhada na aprovação deste documento. A linha de base aprovada já define MIT para software, schemas e ferramentas próprias e CC BY 4.0 nos escopos autorais previstos. A aplicação formal dos textos e a verificação de direitos continuam pendentes. Conferir as licenças e atribuições dos artefatos na preparação de sua publicação. [Guia de contribuição](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/CONTRIBUTING.md) · [README do projeto](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/README.md) · [RA-DOC-007 — RACS](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/06-CONTENT-SPECIFICATION.md)

| Versão documental | Data | Registro |
|---|---|---|
| 1.0.0 | 08/12/2026 | Aprovação integral pelo idealizador. Canais, identificação de versões, suporte, gates, promoção, preservação de dados e recuperação estabelecidos para execução futura. |

**Aprovação e continuidade.** Samuel Victor Alventino Silva aprovou integralmente o RA-DOC-014 v1.0.0 em 08/12/2026. Os 14 documentos de engenharia de M0 estão aprovados. O início de M1 — Fundação técnica aguarda autorização do idealizador.

### Referências de aceite

[RA-DOC-001 — Termo de Abertura](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/00-PROJECT-CHARTER.md) · [RA-DOC-004 — Escopo do MVP](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/03-MVP-SCOPE.md) · [RA-DOC-010 — Testes](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/09-TEST-STRATEGY.md) · [RA-DOC-011 — Segurança](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/10-SECURITY.md) · [RA-DOC-012 — Roadmap](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/11-ROADMAP.md) · [RA-DOC-013 — Riscos](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/12-RISK-REGISTER.md) · [ADR-0040 — Quality Gates](https://github.com/RepoAcademy/repoacademy-web/blob/11e405ce159392e8765fe1de2bb76059a62f67be/docs/adr/ADR-0040-quality-gates.md)
