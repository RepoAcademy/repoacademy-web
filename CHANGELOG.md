# Histórico de mudanças

## [Unreleased]

- Aplicada a identidade Aurora Liquid Glass nos temas claro e escuro, com a marca aprovada no cabeçalho e favicon em SVG e PNG.
- O painel Meu aprendizado oferece a próxima aula obrigatória pendente do curso, com opção de rever a última aula concluída e de recuperar os arquivos da recomendação quando necessário.
- O idealizador aprovou **Primeiros passos no RepoAcademy** como curso de referência do MVP em 10/12/2026. Escopo, especificação, roadmap e documentos correlatos registram a decisão e seu histórico.
- O primeiro recorte do guia foi publicado em `RepoAcademy/course-repoacademy-guide` e importado no Chrome a partir do GitHub sem credenciais.
- Preparados o template de autoria teórica e Leitura de mapas, segundo curso independente. O mesmo build os importou com respostas simuladas e importou o guia oficial diretamente do GitHub.
- Publicados o template teórico e Leitura de mapas. Os workflows passaram e HVA02 confirmou as duas importações públicas no mesmo build local.
- Preparados o schema independente do catálogo e sua primeira entrada candidata. Os metadados do guia oficial foram conferidos por SHA no GitHub.
- Publicados o schema do catálogo 1.0.0 e a primeira entrada aprovada. O workflow remoto confirmou a correspondência com a revisão pública do curso de referência.
- Adicionada a tela Explorar com catálogo oficial, cache local e verificação do manifesto no SHA recomendado antes da inclusão na biblioteca. O guia oficial e Leitura de mapas foram adicionados por fluxos distintos no mesmo preview local.
- Verificadas as duas importações no preview protegido de M2. Registrados volumes, amostras de heap e a preservação da biblioteca sob cancelamento, falha de quota simulada e perda parcial de cache.
- Adicionadas recuperação seletiva pelo SHA salvo, descarte automático de cache por prioridade e último acesso, e uma nova tentativa transacional após erro de quota. A biblioteca foi preservada em ensaio com quota imposta pelo Chrome.
- Revalidados no preview protegido de M2 a recuperação de um Markdown do guia oficial e os cenários de descarte seletivo, quota nativa e limites de conteúdo.
- Integrado o recorte teórico de M2 na `main` pelo PR #5. O CI do commit de merge passou com as atualizações das ações de checkout e configuração do Node.js dos PRs #2 e #3.
- Adicionadas conclusão explícita de aulas, retomada da posição por curso e snapshot e recompensa de 10 XP pela primeira conclusão lógica. A migração do IndexedDB preservou a biblioteca existente.
- Adicionadas trilhas com progresso e retomada, preferência local de tema e vídeo YouTube por ação explícita com transcrição e link externo.
- Integrado o ambiente de aprendizagem de M3 pelo PR #6. O CI após o merge passou.
- Adicionados exercícios de múltipla escolha e verdadeiro/falso com confirmação, correção, retomada e histórico por snapshot.
- Integrados os questionários de M4 pelo PR #7, com CI aprovado após o merge.
- Adicionados cartões novos, agenda FSRS persistida e fila de revisões com suspensão por remoção e XP por revisão regular elegível. M5 foi integrado pelo PR #8, com CI aprovado após o merge.
- Adicionado o painel Meu aprendizado, com retomada de aulas e questionários, contagem da agenda e progresso e desempenho derivados do histórico local. M6 foi integrado pelo PR #9, com CI aprovado após o merge e preview protegido da `main`.
- Centralizada a política de XP e adicionados ao painel o saldo, os subtotais e a evolução de XP. M7 foi integrado pelo PR #10, com CI aprovado após o merge.
- Adicionados exportação RABF 1.0.0, restauração transacional com prévia, armazenamento, limpeza de cache e exclusão confirmada dos dados de estudo. M8 foi integrado pelo PR #11, com CI pós-merge aprovado.
- Preparado o candidato `1.0.0-beta.1` com identificação no aplicativo, aviso de privacidade, licenças distribuídas e relatório para decisão de publicação.

- M1 — Fundação técnica iniciada em 10/12/2026 com autorização do idealizador. Adicionadas a SPA mínima, a configuração de qualidade e CI e a configuração estática para preview.
- M1 aceita e integrada em 10/12/2026. Build reproduzido, bloqueio de integração demonstrado no PR e HVA08 verificada no preview protegido da Vercel.
- M2 iniciada em 10/12/2026. O ensaio HVA01 confirmou leitura pública sem credenciais pelo GitHub REST e Raw nas condições observadas.
- O motor de conteúdos passou a pré-validar cursos teóricos fixados por SHA usando os validadores Standalone da revisão candidata da RACS.
- O recorte teórico passou a validar e renderizar Markdown restrito. Os testes no Chrome verificaram o perfil permitido e o bloqueio de conteúdo proibido sob a CSP da aplicação.
- Adicionadas importação com prévia e biblioteca local para o recorte teórico, com gravação atômica, controle de versões, remoção lógica e readição.
- A biblioteca agora abre a estrutura do curso e a aula teórica salvas no cache da revisão. Acrescentado o quadro de retomada de M2 ao registro de execução.

- Termo de Abertura (RA-DOC-001) aprovado em 27/11/2026.
- Visão do Produto (RA-DOC-002) aprovada em 27/11/2026.
- Estrutura documental inicial versionada no GitHub.
- Especificação de Requisitos (RA-DOC-003 v1.0.0) aprovada em 05/12/2026.
- Escopo do MVP (RA-DOC-004 v1.0.0) aprovado integralmente em 05/12/2026: 65 RF selecionados, 16 adiados, 14 entregas e 20 critérios de aceitação.
- Casos de Uso (RA-DOC-005 v1.0.0) aprovados integralmente em 05/12/2026: 18 UC, 10 condições transversais, 12 cenários integrados, oito refinamentos e dois diagramas UML em fonte PlantUML; próxima etapa: arquitetura de software.

- Fundamentos arquiteturais (M0.6.1) aprovados em 06/12/2026; ADR-0001–0004 aceitos e RA-DOC-006 v0.1.0 iniciado. Próximo bloco: motor de conteúdos.

- Estratégia inicial de distribuição REST + Raw com adaptadores aprovada em 06/12/2026 (ADR-0005); SAD v0.2.0, M0.6.2 parcialmente aprovado. ZIP e Releases candidatos à PoC, não ao escopo obrigatório do MVP.

- Motor de conteúdos (M0.6.2) aprovado integralmente em 06/12/2026; ADR-0006–0011 aceitos e SAD v0.3.0 atualizado. Próximo bloco: persistência, consistência e estado. PoC e implementação pendentes.

- Persistência, consistência e estado (M0.6.3) aprovados em 06/12/2026; ADR-0012–0019 aceitos e SAD v0.4.0 atualizado. Próximo bloco: algoritmos e regras de aprendizagem. Implementação e validação pendentes.

- Algoritmos e regras de aprendizagem (M0.6.4) aprovados em 06/12/2026; ADR-0020–0025 aceitos e SAD v0.5.0 atualizado. Próximo bloco: stack tecnológica. Implementação e validação pendentes.

- Stack tecnológica (M0.6.5) aprovada em 06/12/2026; ADR-0026–0033 aceitos e SAD v0.6.0 atualizado. Próximo bloco: segurança, qualidade e infraestrutura. Implementação e validação pendentes.

- Segurança, qualidade e infraestrutura (M0.6.6) aprovadas em 06/12/2026; ADR-0034–0040 aceitos. SAD v0.7.0 inclui consolidação em revisão; aprovação integral pendente. Nenhuma configuração ou implementação executada.

- Arquitetura de Software (RA-DOC-006 v1.0.0) aprovada integralmente em 06/12/2026: 40 ADRs aceitos, vistas e matrizes documentais consolidadas; hipóteses de viabilidade pendentes. Próxima etapa: especificação pública de conteúdos.

- Fundamentos da RACS (M0.7.1) aprovados em 06/12/2026: DES001–DES014 registrados no RA-DOC-007 v0.1.0. Próxima etapa: manifesto, identidade e versionamento. Nenhum schema ou repositório adicional criado.

- Manifestos, identidades e versionamento da RACS (M0.7.2) aprovados em 06/12/2026: DES015–DES033 registrados no RA-DOC-007 v0.2.0. Próxima etapa: contratos de cursos, módulos, aulas e trilhas. Implementação e validação pendentes.

- Contratos educacionais RACS (M0.7.3) aprovados em 06/12/2026: DES034–DES052 registrados no RA-DOC-007 v0.3.0; corrigido erro editorial na regex de IDs. Próxima etapa: questões, atividades e flashcards. Implementação e validação pendentes.

- Questões, atividades e flashcards (M0.7.4) aprovados em 06/12/2026: DES053–DES071 registrados no RA-DOC-007 v0.4.0. Próxima etapa: Markdown, imagens, links e recursos. Implementação e validação pendentes.

- Markdown, imagens, links e recursos (M0.7.5) aprovados com ressalva em 06/12/2026: DES072–DES095 (DES092 parcial), RA-DOC-007 v0.5.0. Registrada solicitação de reprodução incorporada de vídeos externos; proposta técnica pendente, sem implementação ou alteração dos ADRs aprovados.

- Vídeo externo aprovado para o MVP em 06/12/2026: YouTube inicial, Drive/OneDrive exploratórios. ADR-0041, RA-DOC-003–006 v1.1.0 e RA-DOC-007 v0.6.0 (DES096–DES109) registrados; ressalva DES092 resolvida. Próxima etapa: schemas e validação. Nenhuma implementação ou teste.

- Estratégia de JSON Schemas, validação e compatibilidade (M0.7.6) aprovada em 06/12/2026: DES110–DES135 registrados no RA-DOC-007 v0.7.0; 20 cenários de conformidade propostos para execução futura. Próxima etapa: catálogo, autoria e consolidação. Nenhum schema ou teste executado.

- Especificação de Conteúdos (RA-DOC-007 v1.0.0) aprovada integralmente em 06/12/2026: catálogo, autoria, curadoria, licenciamento e consolidação (DES136–DES160); 160 decisões registradas. Política de licenças aprovada, aplicação formal pendente. Avanço para modelagem de dados. Sem schemas executáveis, novos repositórios, PoC ou implementação.

- Modelo conceitual de dados (M0.8.1) aprovado em 06/12/2026: DDM001–DDM027 registrados no RA-DOC-008 v0.1.0. Próximo bloco: identidades, chaves e relacionamentos. Nenhuma implementação ou teste realizado.

- Identidades, chaves e relacionamentos (M0.8.2) aprovados em 06/12/2026: DDM028–DDM062 registrados no RA-DOC-008 v0.2.0. Próximo bloco: biblioteca e cache. Nenhuma implementação ou teste realizado.

- Biblioteca e cache (M0.8.3) aprovados em 06/12/2026: DDM063–DDM098 registrados no RA-DOC-008 v0.3.0. Próximo bloco: progresso, sessões e tentativas. Nenhuma implementação ou teste realizado.

- Progresso, sessões e tentativas (M0.8.4) aprovados em 06/12/2026: DDM099–DDM131 registrados no RA-DOC-008 v0.4.0. Próximo bloco: flashcards, FSRS e revisões. Nenhuma implementação ou teste realizado.

- Flashcards, FSRS e revisões (M0.8.5) aprovados em 06/12/2026: DDM132–DDM161 registrados no RA-DOC-008 v0.5.0. Próximo bloco: gamificação e XP. Nenhuma implementação ou teste realizado.

- Gamificação e XP (M0.8.6) aprovados em 06/12/2026: DDM162–DDM189 registrados no RA-DOC-008 v0.6.0. Próximo bloco: modelo físico IndexedDB/Dexie. Nenhuma implementação ou teste realizado.

- Modelo físico IndexedDB/Dexie (M0.8.7) aprovado em 06/12/2026: DDM190–DDM222 registrados no RA-DOC-008 v0.7.0. Próximo bloco: backups, migrações e consistência. Nenhuma implementação ou teste realizado.

- Backups, migrações e consistência (M0.8.8) aprovados em 06/12/2026: DDM223–DDM265 registrados no RA-DOC-008 v0.8.0. Próximo bloco: consolidação e dicionário. Nenhuma implementação ou teste realizado.

- RA-DOC-008 v1.0.0 aprovado integralmente em 06/12/2026: M0.8.9 (DDM266–DDM281), 281 decisões, 100 invariantes, 158 cenários e 15 PoCs planejadas. Progresso documental 8/14; próxima etapa M0.9 — Design UI/UX. Nenhuma implementação ou teste realizado.

- Princípios de UX e experiência educacional (M0.9.1) aprovados em 06/12/2026: RA-DOC-009 v0.1.0, 16 PUX, 22 DUX e 15 TUX planejadas. Próximo bloco: arquitetura da informação e navegação. Nenhum protótipo, implementação ou teste realizado.

- Arquitetura da informação e navegação (M0.9.2) aprovadas em 06/12/2026: RA-DOC-009 v0.2.0, DUX023–DUX054, 22 RUX e 29 TUX planejadas. Próximo bloco: identidade visual e design system. Nenhum protótipo, implementação ou teste realizado.

- Identidade visual e Design System (M0.9.3) aprovados em 06/12/2026: RA-DOC-009 v0.3.0, DUX055–DUX090, 44 CMP candidatas e 43 TUX planejadas. Próximo bloco: dashboard, catálogo e biblioteca. Nenhum protótipo, implementação ou teste realizado.

- Dashboard, catálogo e biblioteca (M0.9.4) aprovados em 06/12/2026: RA-DOC-009 v0.4.0, DUX091–DUX120, UI001–UI009 e 61 TUX planejadas. Próximo bloco: ambiente de aprendizagem e videoaulas. Nenhum protótipo, implementação ou teste realizado.

- Ambiente de aprendizagem e videoaulas (M0.9.5) aprovados em 06/12/2026: RA-DOC-009 v0.5.0, DUX121–DUX151, UI010 e 81 TUX planejadas. Próximo bloco: experiência de resolução de exercícios. Nenhum protótipo, implementação ou teste realizado.

- Experiência de resolução de exercícios (M0.9.6) aprovada em 06/12/2026: RA-DOC-009 v0.6.0, DUX152–DUX189, UI011–UI013 e 105 TUX planejadas. Próximo bloco: flashcards e repetição espaçada. Nenhum protótipo, implementação ou teste realizado.

- Flashcards e repetição espaçada (M0.9.7) aprovados em 06/12/2026: RA-DOC-009 v0.7.0, DUX190–DUX225, UI014–UI016 e 132 TUX planejadas. Próximo bloco: configurações, backups e estados de exceção. Nenhum protótipo, implementação ou teste realizado.

- Configurações, backups e estados de exceção (M0.9.8) aprovados em 06/12/2026: RA-DOC-009 v0.8.0, DUX226–DUX264, UI017–UI023 e 162 TUX planejadas. Próximo bloco: wireframes, protótipos e consolidação. Nenhuma implementação ou teste realizado.

- Refinamento de identidade visual (M0.9.9): escolha Aurora Liquid Glass nos temas claro e escuro aprovada em 06/12/2026, RA-DOC-009 v0.8.1. Protótipo local atualizado; consolidação visual e aprovação integral pendentes. Nenhuma implementação da aplicação.

- RA-DOC-009 v1.0.0 aprovado em 06/12/2026: M0.9.9 concluído, 278 DUX, 172 TUX planejadas, 23 UI, 5 JUX. HTML Aurora e quatro SVGs versionados, capturas PNG pendentes de transferência. Próxima etapa M0.10 — Estratégia de Testes. Verificações do protótipo não constituem testes da aplicação.

- Política de qualidade e estratégia geral (M0.10.1) aprovada em 06/12/2026: RA-DOC-010 v0.1.0, 12 PQT, 25 DTE e quatro QG candidatos. Próximo M0.10.2. Nenhum teste da aplicação implementado ou executado.

- Testes unitários e regras de negócio (M0.10.2) aprovados em 07/12/2026: RA-DOC-010 v0.2.0, DTE026–DTE053, 99 TUN e 12 PTU planejados. Próximo M0.10.3. Nenhum teste da aplicação implementado ou executado.

- Testes da especificação RACS e validação (M0.10.3) aprovados em 07/12/2026: RA-DOC-010 v0.3.0, DTE054–DTE075, 20 CONF reutilizados, 54 TRC e 8 PRC planejados. Próximo M0.10.4. Nenhum schema, validador ou teste implementado/executado.

- Testes de integração e persistência (M0.10.4) aprovados em 07/12/2026: RA-DOC-010 v0.4.0, DTE076–DTE087, reutilização de 158 TDM, 100 INV e 15 POC-DM. Próximo M0.10.5. Nenhum teste implementado/executado.

- Testes do FSRS e gamificação (M0.10.5) aprovados em 07/12/2026: RA-DOC-010 v0.5.0, DTE088–DTE097, reutilização de TUN/TDM/INV/POC-DM. Próximo M0.10.6. Nenhum teste implementado/executado.

- Testes End-to-End (M0.10.6) aprovados em 07/12/2026: RA-DOC-010 v0.6.0, DTE098–DTE109, reutilização de UC/AMVP/JUX/TUX. Próximo M0.10.7. Nenhum teste implementado/executado.

- Acessibilidade, usabilidade e compatibilidade (M0.10.7) aprovadas em 07/12/2026: RA-DOC-010 v0.7.0, DTE110–DTE121, reutilização de TUX/JUX/RNF/CA. Próximo M0.10.8. Nenhum teste implementado/executado.

- Desempenho, resiliência e recuperação (M0.10.8) aprovados em 07/12/2026: RA-DOC-010 v0.8.0, DTE122–DTE133, reutilização de TDM/INV/TRC/TUX/POC-DM. Próximo M0.10.9. Nenhum teste ou medição implementado/executado.

- Automação, CI e Quality Gates (M0.10.9) aprovados em 07/12/2026: RA-DOC-010 v0.9.0, DTE134–DTE147, QG001–QG004 consolidados. Próximo M0.10.10. Nenhum pipeline, proteção de branch ou teste implementado/executado.

- RA-DOC-010 v1.0.0 aprovado integralmente em 07/12/2026: M0.10.10 concluído, DTE148–DTE155, 155 DTE acumuladas, 12 PQT, 99 TUN, 12 PTU, 54 TRC, 8 PRC e 4 QG. Rastreabilidade incremental e pendências transferidas aos incrementos. Próximo M0.11 — Segurança, elaboração incremental. Nenhum teste da aplicação executado.

- Fundamentos de segurança (M0.11.1) aprovados em 07/12/2026: RA-DOC-011 v0.1.0, DSE001–DSE014, 12 PSE, 19 AST, 6 ZCF e 10 FCT. Próximo M0.11.2. Nenhum controle implementado/testado.

- Modelagem de ameaças (M0.11.2) aprovada em 07/12/2026: RA-DOC-011 v0.2.0, DSE015–DSE028, 7 ATM, 34 AME, STRIDE e matriz 4 × 4. Próximo M0.11.3. Pendência de rastreabilidade HVA10; nenhum controle implementado/testado.

- Segurança da importação e dos conteúdos RACS (M0.11.3) aprovada em 07/12/2026: RA-DOC-011 v0.3.0, DSE029–DSE042, CSE001–CSE012. Próximo M0.11.4. Nenhum controle implementado/testado.

- Segurança do navegador, CSP e renderização (M0.11.4) aprovada em 07/12/2026: RA-DOC-011 v0.4.0, DSE043–DSE056, CSE013–CSE022. Próximo M0.11.5. Nenhum controle implementado/testado.

- Privacidade, persistência e backups (M0.11.5) aprovada em 07/12/2026: RA-DOC-011 v0.5.0, DSE057–DSE072, CSE023–CSE034, CLD001–CLD004. Próximo M0.11.6. Avaliação jurídica e técnica pendentes; nenhum controle implementado/testado.

- Comunicação externa, GitHub e vídeos (M0.11.6) aprovada em 07/12/2026: RA-DOC-011 v0.6.0, DSE073–DSE088, CSE035–CSE046. Próximo M0.11.7. Integrações e limites pendentes de PoC; nenhum controle implementado/testado.

- Segurança das dependências, repositórios e CI/CD (M0.11.7) aprovada em 07/12/2026: RA-DOC-011 v0.7.0, DSE089–DSE106, CSE047–CSE062. Próximo M0.11.8. Proteções de infraestrutura pendentes; nenhum controle implementado/testado.

- Verificação, vulnerabilidades e resposta a incidentes (M0.11.8) aprovada em 07/12/2026: RA-DOC-011 v0.8.0, DSE107–DSE122, CSE063–CSE074, PRI001–007, EXS001–005, SECURITY.md inicial. Próximo M0.11.9. Canal privado pendente; nenhum controle ou exercício executado.

- RA-DOC-011 v1.0.0 aprovado integralmente em 07/12/2026: M0.11.9, DSE123–DSE132, CSE075, 132 DSE, 75 CSE e 34 AME com P/I e vínculos; checklist QG004 e pendências para incrementos. RA-DOC-010 v1.0.1 corrige HVA10/POC-VID conforme autorização, sem mudança de escopo. Próximo M0.12 — Roadmap em outro chat, não iniciado. Nenhum controle, teste ou software implementado.

- M0.12.1 aprovado em 08/12/2026: RA-DOC-012 v0.1.0 iniciado. Fundação mínima, PoCs orientadas por risco, incrementos por fluxo e decisão do beta em M9. Próximo M0.12.2 — Fundação técnica.

- M0.12.2 aprovado em 08/12/2026. RA-DOC-012 v0.2.0 registra o escopo de M1 e seus critérios de saída: build limpo, bloqueio de PR demonstrado e HVA08 verificada em preview autorizado. Próximo M0.12.3 — Experimentos de viabilidade arquitetural. A execução de M1 permanece pendente.

- M0.12.3 aprovado em 08/12/2026. RA-DOC-012 v0.3.0 registra a ordem das hipóteses HVA01–HVA10, as evidências esperadas e o efeito dos resultados no aceite dos incrementos. Próximo M0.12.4 — Estrutura e ativação dos repositórios. PoCs pendentes de execução.

- M0.12.4 aprovado em 08/12/2026. RA-DOC-012 v0.4.0 registra a ordem de ativação dos repositórios, o contrato inicial e o caminho preferencial de autoria para o segundo conteúdo de M2. Próximo passo: revisão da minuta completa do roadmap.

- RA-DOC-012 v1.0.0 aprovado integralmente em 08/12/2026. O roadmap consolida os marcos M1–M10, experimentos, ativação dos repositórios, 28 itens candidatos de backlog, matriz dos 20 AMVP, Quality Gates e preparação do beta público. Progresso documental 12/14. Próximo M0.13 — Registro de Riscos.

- RA-DOC-013 v1.0.0 aprovado integralmente em 08/12/2026. O registro vincula 24 riscos de projeto a tratamentos e marcos de revisão, e relaciona os cenários às 34 ameaças do RA-DOC-011. Os 24 riscos estão abertos, com avaliação residual pendente de evidência. Planejamento documental 13/14. Próximo M0.14 — Estratégia de Releases.

- RA-DOC-014 v1.0.0 aprovado integralmente em 08/12/2026. Define canais, versionamento, suporte, promoção e recuperação compatível com os dados locais. Guia de contribuição alinhado à política de licenças aprovada. Planejamento documental de M0 concluído com 14/14 documentos aprovados.

- Revisão documental pré-M1 aprovada em 08/12/2026. RA-DOC-003 v1.1.1 atualiza o estado de DP001–DP016. RA-DOC-004 v1.1.1 alinha a publicação do beta público em M9 ao AMVP020. O estado do projeto identifica as versões vigentes de RA-DOC-003–006.

Ainda não existe release do software. As versões dos documentos são independentes da versão da aplicação.
