# Estado do projeto

Atualização: 05/12/2026

- Fase: M0 — Planejamento.
- M0.1: TAP aprovado pelo idealizador (27/11/2026).
- M0.2: Visão do Produto aprovada pelo idealizador (27/11/2026).
- M0.3: Engenharia de Requisitos (RA-DOC-003 v1.0.0) aprovada pelo idealizador (05/12/2026).
- M0.4: Escopo do MVP (RA-DOC-004 v1.0.0) aprovado integralmente pelo idealizador (05/12/2026).
- Progresso documental: 4/14 documentos aprovados.
- M0.5: Casos de Uso — próxima etapa.
- Implementação: não iniciada.

## Linha de base

- Plataforma pública de estudo guiado baseada em repositórios GitHub com schema próprio.
- V1 totalmente client-side, sem backend próprio ou autenticação obrigatória.
- React + TypeScript; Vercel; IndexedDB para dados estruturados; LocalStorage para preferências.
- Trilhas, quizzes, flashcards com repetição espaçada, progresso e gamificação; priorização definida no RA-DOC-004.
- Exportação/importação de progresso desde a V1 como proposta aprovada de planejamento.
- Ecossistema com plataforma, especificação, conteúdo e dados do estudante.
- Learning Loop: Learn → Practice → Recall → Review → Improve.
- Futuro: login (Firebase ou Supabase), sincronização, Google Drive, ranking; fora da V1.
- Objetivo complementar: portfólio técnico e Build in Public no LinkedIn.
- SRS aprovado: 81 RF, 46 RNF, 46 RN e 37 critérios de aceitação de alto nível. Prioridades do SRS preservadas; seleção do MVP formalizada no RA-DOC-004.
- Catálogo oficial com seleção pelo mantenedor e validação de compatibilidade (RN001, RN007); importação independente não implica inclusão no catálogo (RN008).
- Trilhas com sequência recomendada sem bloqueio obrigatório; histórico de tentativas preservado; progresso distinto de desempenho e domínio; IDs estáveis e restauração inicial de backup por substituição integral validada e confirmada.
- Entregas: PoC técnica → MVP beta público → V1.0 estável.
- MVP: 65 RF selecionados, 16 RF adiados, 14 entregas funcionais e 20 critérios de aceitação específicos; 40 RNF obrigatórios e seis objetivos técnicos Should Have. Todos os RF Must Have do SRS foram mantidos.
- Exercícios com correção após confirmação de cada questão; estatísticas básicas no dashboard; gamificação inicialmente limitada a XP (10 pela primeira conclusão de aula e 5 por revisão programada elegível, sem duplicação; valores sujeitos à validação).
- Curso de referência: introdução a Redes de Computadores, com conteúdo autoral/licenciado; segundo repositório mínimo para testar independência da aplicação; validação exploratória com três a cinco voluntários.

## Decisões ainda a detalhar

- Licença de software e conteúdos; estrutura final dos demais repositórios e permissões.
- Vite, FSRS/ts-fsrs e demais bibliotecas candidatas: justificar na arquitetura/ADRs.
- Contrato dos conteúdos, IDs estáveis, política de atualização, validação e segurança.
- Cronograma detalhado, disponibilidade, ambiente de referência para métricas e orçamento validado.
- Refinamento dos fluxos, critérios de aceitação, política de atualização de conteúdos, elegibilidade de XP e demais decisões técnicas pendentes do SRS; DP001 (seleção do MVP) resolvida pelo RA-DOC-004.

## Roadmap macro

M0 Planejamento → M1 Fundação → M2 Especificação e motor de conteúdo → M3 Ambiente de aprendizagem → M4 Questionários → M5 Flashcards e repetição espaçada → M6 Progresso e estatísticas → M7 Gamificação → M8 Portabilidade → M9 Qualidade, segurança e acessibilidade → M10 Lançamento público.

## Retomada

Leia os quatro documentos aprovados e produza a proposta RA-DOC-005 — Casos de Uso (`docs/04-USE-CASES.md`). Modele os atores e fluxos do MVP, precondições, fluxos principais e alternativos, exceções, pós-condições e rastreabilidade com RF, RN, CA e AMVP. Não inicie implementação nesta etapa. Atualize o índice e este arquivo após aprovação.

## Estado do GitHub

Repositório oficial: https://github.com/RepoAcademy/repoacademy-web (público, branch main). Organização RepoAcademy criada pelo idealizador. TAP e Visão do Produto versionados no commit `62f258cc1456ca505a02e6c51f5527e4df06a2a7`. Estrutura documental inicial registrada neste repositório. SRS v1.0.0 aprovado em 05/12/2026 e incluído no versionamento documental. Escopo do MVP v1.0.0 aprovado em 05/12/2026 e incluído no versionamento documental. Nenhuma implementação ou release do software nesta fase.
