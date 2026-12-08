# Registro de Riscos do RepoAcademy

| Campo | Informação |
|---|---|
| Documento | RA-DOC-013 · M0.13 |
| Versão documental | 1.0.0 · aprovado integralmente em 08/12/2026 |
| Data de referência | 08/12/2026 |
| Responsável pela aprovação | Samuel Victor Alventino Silva, idealizador |
| Base consultada | [Estado do projeto na main, commit 8013d82](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/PROJECT-STATUS.md) |
| Horizonte | M0 até a decisão da versão estável em M10, com beta previsto em M9 |
| Situação | 13 de 14 documentos de engenharia aprovados com a conclusão de M0.13. Tratamentos e avaliações residuais dependem de execução futura. |

## 1. Decisões de gestão

O registro orienta três decisões do mantenedor: qual exposição tratar no próximo incremento, qual evidência permite aceitar o fluxo e o que ainda precisa de decisão antes do beta. O TAP fornece os riscos RI01–RI12. O registro acrescenta RI13–RI24 para atribuir tratamento e momento de revisão a cenários concretos do roadmap. O inventário de segurança preserva sua identificação AME001–AME034, seus controles e suas notas individuais. [Termo de Abertura, §18](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/00-PROJECT-CHARTER.md) · [Segurança, M0.11.2 e M0.11.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/10-SECURITY.md) · [Roadmap, backlog e gates](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/11-ROADMAP.md)

**Primeiras prioridades pela ordem do trabalho.** Em M1, demonstrar que os checks protegem a integração e que a promoção permanece sob controle do mantenedor (RI16–17). Em M2, demonstrar que o conteúdo importado e o catálogo apontam para revisões verificáveis e que a biblioteca anterior sobrevive a rejeições (RI03–05, RI21 e RI24). Em M3, provar que operações concorrentes preservam o progresso e que a aula com vídeo respeita a fronteira de privacidade (RI13 e RI15). Antecipar a preservação de dados para que a restauração completa de M8 seja viável (RI02 e RI14).

**Alternativas consideradas.** Um registro apenas das ameaças AME deixaria sem responsável riscos de escopo, capacidade, licenciamento e adesão. Uma nova avaliação numérica de todas as ameaças duplicaria a manutenção das notas aprovadas. O registro utiliza os riscos de projeto para orientar ações e a referência individual AME para conservar a exposição de segurança e sua rastreabilidade. Avaliações independentes podem diferir em granularidade e horizonte.

## 2. Escala e estado inicial

Aplicar a matriz ordinal 4 × 4 aprovada no RA-DOC-011. P expressa a probabilidade qualitativa nas condições previstas. I expressa a consequência caso o evento ocorra. A exposição inerente é P × I antes de verificar o efeito dos controles. [Segurança, M0.11.2 e M0.11.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/10-SECURITY.md)

| Nível | Probabilidade | Impacto |
|---|---|---|
| 1 | Baixa, condições pouco prováveis | Baixo, efeito limitado |
| 2 | Moderada, requer condições específicas | Moderado, prejuízo recuperável |
| 3 | Alta, exposição relevante ou condições comuns | Alto, exposição relevante ou fluxo essencial comprometido |
| 4 | Muito alta, condições frequentemente presentes | Crítico, comprometimento amplo, perda grave ou corrupção |

Faixas aprovadas: 1–3 baixo, 4–7 moderado, 8–11 alto e 12–16 crítico. Para os riscos do TAP, a tradução adotada preserva as categorias originais: baixa/baixo = 1, média/médio = 2 e alta/alto = 3. Para RI13–RI24, P/I constituem estimativas iniciais a partir dos cenários descritos nas fichas. Os valores das AME no anexo são os aprovados no documento de segurança.

**Exemplo de leitura.** RI02 herda “média/alto” do TAP, equivalente a 6 neste método. A ameaça específica AME028, perda integral do armazenamento local, tem nota 12 na segurança. O tratamento de RI02 precisa considerar esse cenário crítico, ainda que a linha agregada tenha nota moderada. Uma média entre as notas esconderia a perda possível de todo o histórico.

**Estado comum em 08/12/2026.** Todos os 24 riscos estão abertos, com tratamento proposto ou já planejado nos documentos aprovados. O risco residual de cada um está **por avaliar**. A aprovação do documento formaliza o registro inicial. A redução de P/I ou a aceitação de residual exige evidência identificável e decisão registrada. Uma classificação inerente crítica orienta prioridade. O bloqueio efetivo de um marco ou release segue os requisitos e gates aprovados. [Estratégia de Testes, M0.10.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/09-TEST-STRATEGY.md)

## 3. Inventário e responsáveis

Na configuração atual de mantenedor único, Samuel Victor Alventino Silva assume a responsabilidade pelas decisões do registro. A coluna **Função responsável** identifica em qual papel ele conduz o tratamento. Gestão acompanha capacidade e orçamento, Produto acompanha escopo e utilidade, Plataforma cuida da integração e do navegador, Dados responde pela persistência, Aprendizagem cuida das regras educacionais, Conteúdo e Curadoria respondem pela autoria e pela seleção oficial, Qualidade reúne as evidências, Segurança coordena controles e incidentes, e Operação acompanha publicação e recuperação. Se houver delegação, registrar o nome do novo responsável. Os códigos de backlog são os itens candidatos do RA-DOC-012.

| ID | Risco | Inerente P × I | Função responsável | Primeira revisão e marcos subsequentes |
|---|---|---|---|---|
| RI01 | Crescimento excessivo do escopo | 3 × 3 = 9 · alto | Produto | M0 e abertura de cada marco |
| RI02 | Perda de dados locais do estudante | 2 × 3 = 6 · moderado | Dados | M3-A, M8-A/B e M9-B |
| RI03 | Limitações de acesso aos conteúdos do GitHub | 2 × 3 = 6 · moderado | Plataforma | M2-A/C |
| RI04 | Importação de conteúdos maliciosos | 2 × 3 = 6 · moderado | Segurança | M2-B/C, M3-C e M9-B |
| RI05 | Incompatibilidade entre versões dos conteúdos | 2 × 3 = 6 · moderado | Conteúdo | M2-B/C/D e evolução de schema |
| RI06 | Violação de direitos autorais | 2 × 3 = 6 · moderado | Curadoria | Antes de publicar cada artefato em M2 e no M9-B |
| RI07 | Baixa disponibilidade para desenvolvimento | 2 × 3 = 6 · moderado | Gestão | Abertura de M1, reestimativas após M1/M2 e mudanças de capacidade |
| RI08 | Complexidade excessiva da arquitetura | 2 × 3 = 6 · moderado | Plataforma | M1-A e QG003 de M2 |
| RI09 | Dificuldade na produção de conteúdos compatíveis | 2 × 2 = 4 · moderado | Conteúdo | M2-B/D e M9-A |
| RI10 | Gamificação que incentive métricas inadequadas | 2 × 2 = 4 · moderado | Aprendizagem | M3-A, M5-C, M7-A/B e avaliação M9-A |
| RI11 | Dependência excessiva de serviços externos | 2 × 3 = 6 · moderado | Plataforma | M1-C, M2-A, M3-C e M9-B |
| RI12 | Baixa adesão de estudantes | 2 × 2 = 4 · moderado | Produto | M3-B, M9-A e avaliação do beta em M10-A |
| RI13 | Inconsistência de gravações e concorrência | 3 × 4 = 12 · crítico | Dados | M3-A, M4-A/B, M5-C e M7-A |
| RI14 | Restauração ou migração destrutiva | 3 × 4 = 12 · crítico | Dados | M3-A, M8-A/B/C e M10-A |
| RI15 | Exposição de dados pessoais e evidências | 3 × 4 = 12 · crítico | Segurança | M2-C, M3-C, M8-A/C e M9-B |
| RI16 | Comprometimento da cadeia de entrega | 3 × 4 = 12 · crítico | Segurança | M1-B/C, entrada de dependências e M9-B |
| RI17 | Promoção, origem ou reversão incompatível | 2 × 4 = 8 · alto | Operação | M1-C, M9-C e M10-A/B |
| RI18 | Fluxo inacessível ou lento em ambientes suportados | 3 × 3 = 9 · alto | Qualidade | M3-B/C, M6-B e M9-A |
| RI19 | Agendamento de revisões inconsistente | 2 × 3 = 6 · moderado | Aprendizagem | M5-A/B/C e M8-B |
| RI20 | Correção ou indicadores educacionais incorretos | 2 × 3 = 6 · moderado | Aprendizagem | M4-A/B e M6-A/B |
| RI21 | Curadoria ou catálogo comprometidos | 3 × 4 = 12 · crítico | Curadoria | M2-D/E e M9-B |
| RI22 | Resposta tardia ou inadequada a incidentes | 2 × 4 = 8 · alto | Segurança | M1-B, M9-B e revisão pós-incidente |
| RI23 | Aceitar o beta com evidência insuficiente | 3 × 3 = 9 · alto | Qualidade | QG003 de cada incremento e M9-A/C |
| RI24 | Exaustão de memória, quota ou tempo de importação | 3 × 3 = 9 · alto | Plataforma | M2-A/C, M3-A e M8-B |

Cinco cenários de projeto recebem exposição inerente crítica na avaliação inicial. São eles a concorrência de gravações (RI13), a restauração ou migração destrutiva (RI14), a exposição de dados pessoais (RI15), o comprometimento da cadeia de entrega (RI16) e o comprometimento da curadoria ou do catálogo (RI21). A janela de tratamento começa em marcos diferentes para cada um.

## 4. Tratamento e contingência por risco

Cada ficha registra a condição que expõe o projeto, um sinal observável, a ação preventiva, a resposta quando o sinal se concretiza e a evidência necessária para nova avaliação. Os números do backlog e as hipóteses remetem ao roadmap aprovado. [Roadmap, backlog e gates](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/11-ROADMAP.md)

### RI01 — Crescimento excessivo do escopo

Pedidos fora dos 65 RF selecionados podem consumir a capacidade reservada ao fluxo principal e atrasar o beta.

- **Sinal de alerta.** Uma issue adiciona funcionalidade sem vínculo com requisito aprovado ou altera um AMVP.
- **Prevenção.** Relacionar resultados ao escopo e estimar impacto sobre prazo, risco e dependências.
- **Contingência.** Separar a proposta do marco em curso. O idealizador decide se adia a ideia ou autoriza a revisão da linha de base.
- **Evidência para reavaliar.** Issue ligada ao requisito ou decisão de mudança com documentos e marcos afetados.
- **Vínculos.** MVP01–14 · RA-DOC-004 §18.

### RI02 — Perda de dados locais do estudante

A limpeza do perfil, perda do dispositivo, quota ou troca de origem pode tornar o histórico indisponível. Sem um backup utilizável, a perda pode ser definitiva.

- **Sinal de alerta.** Reabertura deixa de mostrar histórico confirmado ou o usuário interpreta armazenamento local como sincronização.
- **Prevenção.** Explicar o vínculo com perfil e origem, priorizar gravações individuais e oferecer exportação compreensível.
- **Contingência.** Identificar a origem e o estado do armazenamento. Orientar restauração a partir de cópia válida, quando disponível, e comunicar o alcance real da recuperação.
- **Evidência para reavaliar.** Retomada em navegador real e restauração em outro perfil com dados conhecidos. Registrar limitações de recuperação.
- **Vínculos.** MVP11–12 · AMVP011/014 · HVA05/06.

### RI03 — Limitações de acesso aos conteúdos do GitHub

Restrições de rede, orçamento de chamadas ou indisponibilidade podem impedir o carregamento de um curso em navegador sem credenciais.

- **Sinal de alerta.** Importação falha em navegador suportado, repete chamadas ou interrompe a biblioteca já ativa.
- **Prevenção.** Medir chamadas e bytes com REST/Raw, fixar revisão, reutilizar cache válido e tratar respostas de limite de modo controlado.
- **Contingência.** Preservar estado local, informar indisponibilidade e permitir retomada compatível. Se o transporte for inviável, submeter alternativa prevista em PoC.
- **Evidência para reavaliar.** Registro HVA01 em navegador real e ensaio de importação interrompida com a biblioteca anterior íntegra.
- **Vínculos.** HVA01/04 · UC003 · ADR-0005.

### RI04 — Importação de conteúdos maliciosos

Repositórios, recursos e Markdown externos passam pelo motor. Uma validação ou política de renderização insuficiente pode afetar os dados locais e a navegação.

- **Sinal de alerta.** O motor aceita conteúdo rejeitável, usa origem não autorizada ou apresenta interpretação divergente entre validação e exibição.
- **Prevenção.** Validar dados declarativos e referências com regras conhecidas, sanitizar a renderização e verificar a CSP efetiva.
- **Contingência.** Recusar o conteúdo afetado, preservar a biblioteca e corrigir o fluxo antes de aceitá-lo. Encaminhar ocorrências sensíveis pelo canal privado.
- **Evidência para reavaliar.** Fixtures de conformidade, registro de rejeição, teste do build sob CSP e evidência de navegador para o player.
- **Vínculos.** HVA03/10 · AMVP004/016 · ADR-0034–0036/0041.

### RI05 — Incompatibilidade entre versões dos conteúdos

Mudanças de schema, IDs ou revisão podem associar uma nova definição ao histórico anterior ou impedir a importação de materiais válidos.

- **Sinal de alerta.** O mesmo conteúdo e versão apontam para SHAs distintos ou uma revisão altera a identidade interpretada.
- **Prevenção.** Versionar contrato e conteúdo, preservar snapshots e referências duráveis, validar revisão e distinguir origem de caminho.
- **Contingência.** Sinalizar conflito ou incompatibilidade, preservar snapshot utilizável e históricos. Avaliar migração apenas pelos mecanismos aprovados.
- **Evidência para reavaliar.** Fixtures de versões e duas origens importadas pelo mesmo build, mais remoção e readição compatível.
- **Vínculos.** HVA02 · AMVP003/011 · ADR-0007.

### RI06 — Violação de direitos autorais

Um recurso de terceiros sem licença ou autorização verificável pode entrar no curso, no template ou no catálogo oficial.

- **Sinal de alerta.** Autoria, atribuição, licença ou abrangência da autorização de um recurso estão indeterminadas.
- **Prevenção.** Registrar procedência por artefato, aplicar as licenças aprovadas por escopo e revisar materiais na curadoria.
- **Contingência.** Suspender a publicação do item ou retirar a recomendação da revisão afetada. Substituir o recurso por material autorizado e rever a atribuição.
- **Evidência para reavaliar.** Inventário de fontes e licenças, revisão humana e SHA exato do material liberado.
- **Vínculos.** DES150–153 · MVP14 · UC017–018.

### RI07 — Baixa disponibilidade para desenvolvimento

Um mantenedor concentra desenvolvimento, curadoria, revisão e operação. Menor capacidade pode postergar entregas dependentes.

- **Sinal de alerta.** Há resultado essencial parado por falta de tempo, orçamento ou acesso ao ambiente de validação.
- **Prevenção.** Confrontar esforço restante com disponibilidade real e atacar primeiro a dependência que libera o próximo fluxo.
- **Contingência.** Replanejar datas e paralelismo, registrar impedimentos e submeter qualquer mudança de escopo ao idealizador.
- **Evidência para reavaliar.** Reestimativa datada do marco e registro das dependências que ainda limitam a previsão.
- **Vínculos.** TAP · RA-DOC-012, ritmo de execução.

### RI08 — Complexidade excessiva da arquitetura

Abstrações ou integrações antecipadas podem ampliar a manutenção antes que o primeiro fluxo demonstre valor.

- **Sinal de alerta.** O primeiro percurso depende de componentes ou serviços sem consumidor ou evidência correspondente.
- **Prevenção.** Aplicar monólito modular e fronteiras aprovadas na medida dos fluxos. Ativar repositórios conforme o roadmap.
- **Contingência.** Reduzir o recorte de implementação e isolar o experimento. Mudança estrutural relevante segue para decisão arquitetural.
- **Evidência para reavaliar.** Primeiro fluxo integrado, dependências revisadas e justificativa das abstrações que permaneceram.
- **Vínculos.** ADR-0001–0005 · M2-A/B/C.

### RI09 — Dificuldade na produção de conteúdos compatíveis

Um contrato ou template difícil de usar pode impedir um autor de publicar um curso independente e encarecer a manutenção do oficial.

- **Sinal de alerta.** A autoria só termina com edição manual da plataforma ou conhecimento ausente no guia.
- **Prevenção.** Usar exemplos executáveis, diagnósticos legíveis e testar o caminho de criação a partir do template.
- **Contingência.** Corrigir instruções e validadores. Se o template bloquear HVA02, ensaiar o segundo conteúdo diretamente pela especificação e acompanhar o aceite do template.
- **Evidência para reavaliar.** Reprodução por instruções publicadas com commits do template, conteúdos e build. Registrar dificuldades de autoria.
- **Vínculos.** MVP14 · AMVP003/018 · HVA02.

### RI10 — Gamificação que incentive métricas inadequadas

Recompensar repetição de cliques, visitas ou revisões inelegíveis pode distorcer o comportamento e a interpretação de aprendizagem.

- **Sinal de alerta.** XP cresce sem evento elegível ou participantes confundem pontos acumulados com domínio do conteúdo.
- **Prevenção.** Aplicar elegibilidade e unicidade por evento, separar XP de desempenho e observar a interpretação no beta.
- **Contingência.** Investigar eventos, corrigir cálculo ou apresentação e repetir os casos. Uma mudança da regra educacional exige aprovação.
- **Evidência para reavaliar.** Casos de elegibilidade, repetição e concorrência mais observações qualitativas sobre os indicadores.
- **Vínculos.** AMVP013 · ADR-0025 · CSE075.

### RI11 — Dependência excessiva de serviços externos

Mudança de plano, política ou comportamento de GitHub, Vercel ou YouTube pode invalidar um fluxo obrigatório ou a previsão de custo.

- **Sinal de alerta.** Acesso sob as condições aprovadas deixa de funcionar ou o plano disponível impede a configuração esperada.
- **Prevenção.** Verificar os provedores no ambiente real e registrar condições, custo esperado e limitações nos respectivos incrementos.
- **Contingência.** Oferecer o tratamento de falha previsto. Se a incorporação obrigatória do YouTube ou outra premissa aprovada se tornar inviável, levar as alternativas ao idealizador.
- **Evidência para reavaliar.** Registros HVA e decisão documentada quando a viabilidade ou o custo alterar o plano.
- **Vínculos.** HVA01/08/10 · ADR-0005/0039/0041.

### RI12 — Baixa adesão de estudantes

Mesmo com conteúdo compatível, a proposta pode ser pouco clara ou útil para quem tenta iniciar e retomar os estudos.

- **Sinal de alerta.** Participantes abandonam a primeira aula, não encontram a retomada ou não conseguem explicar a utilidade do produto para seu estudo.
- **Prevenção.** Validar tarefas concretas com 3–5 voluntários e colher feedback qualitativo com registros minimizados.
- **Contingência.** Priorizar dificuldades recorrentes e testar os ajustes na jornada. Registrar a incerteza sobre adesão mais ampla.
- **Evidência para reavaliar.** Tarefas observadas, motivos de abandono quando disponíveis e achados vinculados às alterações.
- **Vínculos.** CS01–CS05 · JUX001–005 · RA-DOC-004 §16.

### RI13 — Inconsistência de gravações e concorrência

Confirmar uma resposta, concluir aula ou revisar em duas abas pode produzir registros parciais, sobrescrever estado recente ou duplicar eventos.

- **Sinal de alerta.** A interface confirma uma operação que desaparece ao reabrir ou duas abas divergem sobre o mesmo evento.
- **Prevenção.** Agrupar alterações relacionadas em transações, verificar versão e geração, usar identidades estáveis e confirmar após commit.
- **Contingência.** Interromper o aceite do fluxo afetado, preservar dados existentes, corrigir o conflito e reexecutar regressão nas duas abas.
- **Evidência para reavaliar.** Estado esperado após reenvio, interrupção e concorrência em navegador real, incluindo tentativas e eventos de XP.
- **Vínculos.** HVA05 · POC-DM03/04 · ADR-0014/0019.

### RI14 — Restauração ou migração destrutiva

Uma migração física ou restauração integral com falha pode tornar inacessíveis todos os registros anteriores.

- **Sinal de alerta.** Backup inválido altera o estado, restauração não reproduz o histórico ou migração falha durante atualização.
- **Prevenção.** Validar RABF antes da substituição, exigir confirmação, verificar atomicidade e exercitar compatibilidade com volumes e versões representativos.
- **Contingência.** Suspender a operação ou promoção afetada. Preservar o estado recuperável, informar opções e reavaliar migração e recuperação.
- **Evidência para reavaliar.** Comparação lógica entre perfis, teste de falha preservando dados e ensaio de atualização com histórico anterior.
- **Vínculos.** HVA05/06 · POC-DM05/06/12/15 · AMVP014/015.

### RI15 — Exposição de dados pessoais e evidências

Integrações do navegador, arquivos de backup ou evidências de teste podem revelar atividade individual ou informações locais.

- **Sinal de alerta.** Há conexão externa anterior à ação do estudante, dados de aprendizagem em requisição ou dados individuais em arquivo de evidência compartilhado.
- **Prevenção.** Minimizar dados, revisar destinos e avisos e usar registros fictícios. Explicar o caráter local e a sensibilidade do backup exportado.
- **Contingência.** Interromper o fluxo ou compartilhamento afetado, conter a exposição, avaliar o incidente em canal privado e revisar a informação ao estudante.
- **Evidência para reavaliar.** Inspeção em navegador com dados fictícios, revisão dos artefatos e do aviso antes do beta.
- **Vínculos.** HVA10 · ADR-0037/0041 · CSE023–046.

### RI16 — Comprometimento da cadeia de entrega

Uma conta, dependência ou fluxo de CI comprometido pode afetar todos os usuários do build distribuído.

- **Sinal de alerta.** Verificação obrigatória pode ser contornada, surge alerta relevante ou o artefato promovido não corresponde à revisão autorizada.
- **Prevenção.** Verificar permissões, proteção da principal, credenciais fora do frontend, fixação das dependências/Actions e procedência da entrega.
- **Contingência.** Suspender a promoção, aplicar o procedimento de contenção cabível e revalidar um candidato confiável.
- **Evidência para reavaliar.** Check bloqueante demonstrado, revisão das permissões e dos alertas e rastreabilidade entre commit, build e promoção.
- **Vínculos.** ADR-0033/0038 · QG002/004 · EXS001–003.

### RI17 — Promoção, origem ou reversão incompatível

Uma promoção indevida, troca de origem ou reversão de código incompatível com o banco local pode interromper o estudo e impedir a retomada.

- **Sinal de alerta.** Um merge promove produção automaticamente ou a versão anterior não lê dados já migrados no candidato.
- **Prevenção.** Separar preview e produção, verificar a origem estável e exercitar atualização e recuperação com cópias fictícias representativas.
- **Contingência.** Suspender a promoção e selecionar recuperação compatível com dados existentes. Submeter a decisão operacional ao responsável.
- **Evidência para reavaliar.** Registro de promoção autorizada, teste de atualização e ensaio de recuperação que identifique as versões do código e do schema.
- **Vínculos.** HVA08 · ADR-0039 · interface com RA-DOC-014.

### RI18 — Fluxo inacessível ou lento em ambientes suportados

Contraste, foco, efeitos visuais ou custo de renderização podem impedir o estudante de usar um fluxo essencial em mobile, teclado ou navegador real.

- **Sinal de alerta.** Tarefa crítica não termina em ambiente previsto, foco se perde ou medição excede a meta em ambiente documentado.
- **Prevenção.** Verificar os dois temas, largura de referência, navegação por teclado e matriz real. Medir desempenho com os protocolos aprovados.
- **Contingência.** Simplificar o comportamento afetado e repetir a tarefa. Registrar separadamente o impacto de desvio de meta e de falha em requisito obrigatório.
- **Evidência para reavaliar.** Resultado por ambiente e tarefa, medições reproduzíveis e evidência de revalidação no candidato.
- **Vínculos.** HVA09 · AMVP017 · RNF011/017/018/037.

### RI19 — Agendamento de revisões inconsistente

Versão do FSRS, serialização, relógio ou fila incorretos podem agendar revisões em momentos diferentes após reabrir ou restaurar.

- **Sinal de alerta.** O mesmo histórico e configuração produzem agenda divergente, ou um cartão vencido não aparece na fila.
- **Prevenção.** Fixar versão e configuração, injetar relógio nos ensaios e validar a reconstrução com histórico de referência.
- **Contingência.** Suspender o aceite do agendador ou da portabilidade afetada, isolar a divergência e verificar compatibilidade antes de migrar.
- **Evidência para reavaliar.** Resultado previsto e observado com versão identificada, ensaio de reabertura e round-trip da agenda.
- **Vínculos.** HVA07 · POC-DM07/08 · AMVP008–010.

### RI20 — Correção ou indicadores educacionais incorretos

Gabarito associado à revisão errada, perda de tentativas ou denominador incorreto pode apresentar desempenho enganoso.

- **Sinal de alerta.** Uma tentativa confirmada muda de resultado ou o dashboard diverge do histórico de referência.
- **Prevenção.** Vincular correção e tentativas ao snapshot, verificar dados vazios e comparar agregações com exemplos de resposta conhecida.
- **Contingência.** Recalcular a projeção afetada a partir dos registros preservados e revalidar as jornadas antes do aceite.
- **Evidência para reavaliar.** Fixture reconciliada, teste de retomada e resultado histórico preservado ao introduzir outra versão.
- **Vínculos.** UC007/010 · AMVP006/007/012 · ADR-0023/0024.

### RI21 — Curadoria ou catálogo comprometidos

Uma revisão adulterada ou associação indevida ao selo oficial pode expor todos os estudantes que usam o catálogo.

- **Sinal de alerta.** Metadados divergem do manifesto, o SHA não coincide com a revisão curada ou uma aprovação não é rastreável.
- **Prevenção.** Curar via PR, verificar autoria, metadados e SHA, usar validação controlada e revalidar conteúdo na aplicação.
- **Contingência.** Suspender a recomendação da revisão afetada, comunicar a limitação e verificar o catálogo corrigido com histórico de aprovação.
- **Evidência para reavaliar.** PR e revisão humana identificados, teste da correspondência catálogo–manifesto e tratamento da última versão válida.
- **Vínculos.** UC016–018 · AMVP002/004 · ADR-0008 · CUR001–016.

### RI22 — Resposta tardia ou inadequada a incidentes

Equipe reduzida, canal privado indisponível ou papéis pouco claros podem atrasar contenção e avaliação de impacto.

- **Sinal de alerta.** Um relato não alcança o responsável pelo canal previsto ou um exercício deixa contenção ou decisão sem dono.
- **Prevenção.** Verificar o canal e os procedimentos, exercitar cenários aplicáveis e atribuir avaliação de privacidade e de obrigações quando pertinente.
- **Contingência.** Acionar comunicação privada alternativa aprovada, preservar evidências mínimas e escalar ao idealizador para avaliação e decisão.
- **Evidência para reavaliar.** Canal efetivamente verificado, registro saneado dos exercícios e pendências de resposta acompanhadas em M9.
- **Vínculos.** PRI001–007 · EXS001–005 · SECURITY.md · QG004.

### RI23 — Aceitar o beta com evidência insuficiente

CI parcial, ausência de navegador real ou indisponibilidade de voluntários podem ocultar falhas em uma jornada essencial.

- **Sinal de alerta.** Gate marcado atendido sem link de execução, ambiente obrigatório ausente ou voluntários ainda não disponíveis na janela planejada.
- **Prevenção.** Registrar esperado/observado, escopo e ambiente desde cada incremento e planejar acesso aos dispositivos e participantes.
- **Contingência.** Reabrir o aceite afetado e programar a validação faltante. Levar a restrição ao idealizador com seu efeito no gate.
- **Evidência para reavaliar.** Matriz rastreável do candidato, observações das tarefas e verificação pública de AMVP020 após promoção.
- **Vínculos.** AMVP001–020 · DTE145–147 · QG003/004.

### RI24 — Exaustão de memória, quota ou tempo de importação

Conteúdo volumoso ou histórico extenso pode exceder recursos do dispositivo e interromper uma operação antes do commit.

- **Sinal de alerta.** Importação bloqueia a interface, falha de quota apaga progresso ou o estado parcial se torna ativo.
- **Prevenção.** Medir volumes e limites, controlar carregamento e separar cache descartável dos dados individuais.
- **Contingência.** Cancelar a operação com mensagem compreensível, preservar o estado anterior e oferecer as opções aprovadas de gerenciamento.
- **Evidência para reavaliar.** Ensaios de quota, memória e interrupção com volumes documentados em ambiente representativo.
- **Vínculos.** HVA04 · POC-DM09/10/12/13 · AMVP004/011.

## 5. Uso nos marcos e decisões de aceite

| Momento | Ação do responsável | Registro esperado |
|---|---|---|
| Abertura de um marco ou mudança relevante | Rever riscos cujo fluxo, fornecedor, origem, dados, capacidade ou direito de uso mudou. Atribuir ação e próxima revisão. | RI/AME, item de backlog, responsável e marco de verificação. |
| QG001 e QG002 | Exercitar controles aplicáveis em desenvolvimento e verificar checks obrigatórios no PR. | Execução, revisão e evidência correspondente à alteração. |
| QG003 | Verificar o resultado das PoCs e dos tratamentos dos quais o incremento depende. Diante de resultado inconclusivo, registrar a evidência faltante e o efeito no aceite. | Versão, ambiente, resultado esperado e observado, pendências e decisão. |
| QG004 em M9 e M10 | Rever obrigatórios, riscos críticos, falhas altas pertinentes, evidências em ambiente real e aceitação explícita de residuais permitidos. | Decisão do idealizador sobre o candidato identificado e ações ainda abertas com condição de revisão. |
| Falha observada ou incidente | Tratar a ocorrência com o fluxo aplicável. Vincular a correção ou relato ao risco e reavaliar controles após a recuperação. | Issue de defeito ou registro privado de incidente conforme necessidade. Publicar somente o resumo apropriado. |

No QG004 aplicam-se os bloqueios definidos pela estratégia de testes, incluindo Must Have pendente, falha crítica de segurança ou integridade, falha alta que compromete um obrigatório e vulnerabilidade alta ou crítica explorável sem tratamento ou mitigação documentada. Desvios de objetivos Should Have recebem avaliação de impacto. Uma assinatura de aceitação residual não substitui um gate obrigatório. A decisão de publicar e o procedimento de recuperação serão detalhados no RA-DOC-014. [Estratégia de Testes, M0.10.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/09-TEST-STRATEGY.md) · [Roadmap, backlog e gates](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/11-ROADMAP.md)

**Como atualizar uma ficha.** Registrar data, ID, evento que motivou a revisão, versão/commit e ambiente, resultado observado, link de evidência, P/I inerentes, P/I residuais quando sustentados, justificativa, responsável, decisão e próxima revisão. Usar estados aberto, em tratamento, residual aceito ou encerrado, com reabertura em caso de nova evidência. Para aceitar residual, documentar a exposição remanescente, o efeito sobre o usuário e o motivo da decisão. Encerrar quando a exposição cessar ou o cenário perder aplicabilidade com justificativa. Manter os IDs e o histórico.

**Exemplo de encaminhamento, ainda hipotético.** Se a restauração em outro perfil perder o agendamento de um cartão, registrar o resultado em M8-B, vincular RI14, RI19, HVA06 e AMVP014 e manter pendente o aceite da restauração. Após a correção, repetir a comparação de equivalência com a mesma fixture. O resultado permite reavaliar o cenário exercitado. Outras formas de perda, como exclusão do armazenamento sem backup, continuam em RI02.

**Transição para release e incidentes.** O relatório de M9 acompanha os riscos ainda abertos, a identificação do candidato, os controles exercitados, os bloqueios e as limitações a comunicar. Origem pública, compatibilidade dos dados e recuperação são entradas para M0.14. Um fato observado que envolva segurança segue a política pública e os procedimentos privados previstos. Atribuir registros de vulnerabilidade ou incidente somente a ocorrências concretas. [Política de segurança](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/SECURITY.md) · [Segurança, M0.11.2 e M0.11.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/10-SECURITY.md)

## 6. Correspondência com as 34 ameaças de segurança

A tabela reproduz os títulos e notas inerentes do inventário AME e indica os riscos de projeto que acompanham o mesmo cenário. As relações podem ser múltiplas. Os controles CSE001–CSE075, os procedimentos PRI e os exercícios EXS permanecem no RA-DOC-011. RI22 acompanha a capacidade de resposta transversalmente. A classificação residual das ameaças também aguarda evidências. [Segurança, M0.11.2 e M0.11.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/10-SECURITY.md)

| Ameaça | Cenário do RA-DOC-011 | P × I aprovado | Riscos associados |
|---|---|---|---|
| AME001 | Repositório malicioso apresentado como conteúdo oficial | 2 × 4 = 8 · alto | RI21 |
| AME002 | Origem externa apresentada como provedor autorizado | 2 × 4 = 8 · alto | RI04 |
| AME003 | Falsificação de identidade de conteúdo educacional | 3 × 3 = 9 · alto | RI05, RI20, RI21 |
| AME004 | Comprometimento de conta de mantenedor | 3 × 4 = 12 · crítico | RI16 |
| AME005 | Adulteração de manifesto ou recurso educacional | 3 × 3 = 9 · alto | RI04, RI05, RI21 |
| AME006 | Alteração indevida do catálogo oficial | 3 × 4 = 12 · crítico | RI21 |
| AME007 | Backup malformado ou adulterado | 3 × 3 = 9 · alto | RI14 |
| AME008 | Corrupção de registros de aprendizagem | 3 × 4 = 12 · crítico | RI13, RI14, RI20 |
| AME009 | Duplicação indevida de recompensas | 4 × 2 = 8 · alto | RI10, RI13 |
| AME010 | Sobrescrita de dados por operações concorrentes | 3 × 4 = 12 · crítico | RI13, RI14 |
| AME011 | Adulteração do build da aplicação | 3 × 4 = 12 · crítico | RI16 |
| AME012 | Alterações de software sem rastreabilidade | 3 × 3 = 9 · alto | RI16 |
| AME013 | Alterações do catálogo sem histórico verificável | 3 × 3 = 9 · alto | RI21 |
| AME014 | Impossibilidade de identificar a origem de registros de XP | 2 × 3 = 6 · moderado | RI10 |
| AME015 | Exposição de dados locais por scripts maliciosos | 3 × 4 = 12 · crítico | RI04, RI15 |
| AME016 | Envio indevido de progresso a serviços externos | 3 × 4 = 12 · crítico | RI15 |
| AME017 | Exposição de credenciais privadas no frontend | 3 × 4 = 12 · crítico | RI16 |
| AME018 | Rastreamento externo sem interação do estudante | 3 × 3 = 9 · alto | RI15 |
| AME019 | Divulgação indevida de arquivos de backup | 2 × 4 = 8 · alto | RI15 |
| AME020 | Exposição de dados em logs e evidências de testes | 3 × 3 = 9 · alto | RI15 |
| AME021 | Acesso indevido ao armazenamento por pessoa com acesso ao dispositivo | 2 × 4 = 8 · alto | RI15 |
| AME022 | Conteúdo excessivamente grande ou complexo | 3 × 3 = 9 · alto | RI24 |
| AME023 | Esgotamento de memória durante importação | 3 × 3 = 9 · alto | RI24 |
| AME024 | Esgotamento da quota de armazenamento | 3 × 3 = 9 · alto | RI02, RI24 |
| AME025 | Indisponibilidade ou limitação de requisições GitHub | 3 × 3 = 9 · alto | RI03, RI11 |
| AME026 | Bloqueio da interface por processamento excessivo | 3 × 3 = 9 · alto | RI18, RI24 |
| AME027 | Indisponibilidade de serviço audiovisual | 2 × 3 = 6 · moderado | RI11 |
| AME028 | Perda integral do armazenamento local | 3 × 4 = 12 · crítico | RI02, RI17 |
| AME029 | Execução de JavaScript originado de conteúdo educacional | 3 × 4 = 12 · crítico | RI04 |
| AME030 | Carregamento de recursos externos não autorizados | 3 × 3 = 9 · alto | RI04 |
| AME031 | Incorporação de iframe arbitrário | 3 × 3 = 9 · alto | RI04 |
| AME032 | Dependência comprometida executando código com privilégios da aplicação | 3 × 4 = 12 · crítico | RI16 |
| AME033 | Workflow de CI com permissões excessivas | 3 × 4 = 12 · crítico | RI16 |
| AME034 | Publicação não autorizada em produção | 3 × 4 = 12 · crítico | RI16, RI17 |

## 7. Fontes, histórico e aprovação

- **Escopo e critérios de sucesso.** [Termo de Abertura, §18](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/00-PROJECT-CHARTER.md) · [Visão do Produto](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/01-PRODUCT-VISION.md) · [Requisitos](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/02-PRODUCT-REQUIREMENTS.md) · [Escopo do MVP](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/03-MVP-SCOPE.md) · [Casos de Uso](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/04-USE-CASES.md).
- **Tratamentos e hipóteses técnicas.** [Arquitetura](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/05-SOFTWARE-ARCHITECTURE.md) · [ADRs aceitos](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/adr/README.md) · [RACS](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/06-CONTENT-SPECIFICATION.md) · [Modelo de Dados](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/07-DATA-MODEL.md) · [Design UI/UX](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/08-UI-UX-DESIGN.md).
- **Prioridade, verificação e entrega.** [Estratégia de Testes, M0.10.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/09-TEST-STRATEGY.md) · [Segurança, M0.11.2 e M0.11.9](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/10-SECURITY.md) · [Roadmap, backlog e gates](https://github.com/RepoAcademy/repoacademy-web/blob/8013d82ed955472e8064c68afab6c5ed05a533cc/docs/11-ROADMAP.md).

| Versão | Data | Situação e alteração |
|---|---|---|
| 1.0.0 | 08/12/2026 | Aprovação integral pelo idealizador. Registro inicial de 24 riscos de projeto, vínculos com 34 ameaças, responsáveis, ações, evidências esperadas e critérios de reavaliação e aceitação residual. |

**Aprovação e continuidade.** Samuel Victor Alventino Silva aprovou integralmente o RA-DOC-013 v1.0.0 em 08/12/2026. A próxima etapa de planejamento é M0.14 — Estratégia de Releases (RA-DOC-014).
