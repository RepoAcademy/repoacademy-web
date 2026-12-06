# Estado do projeto

Atualização: 05/12/2026

- Fase: M0 — Planejamento.
- M0.1: TAP aprovado pelo idealizador (27/11/2026).
- M0.2: Visão do Produto aprovada pelo idealizador (27/11/2026).
- M0.3: Engenharia de Requisitos (RA-DOC-003 v1.0.0) aprovada pelo idealizador (05/12/2026).
- Progresso documental: 3/14 documentos aprovados.
- M0.4: Definição do Escopo do MVP — próxima etapa.
- Implementação: não iniciada.

## Linha de base

- Plataforma pública de estudo guiado baseada em repositórios GitHub com schema próprio.
- V1 totalmente client-side, sem backend próprio ou autenticação obrigatória.
- React + TypeScript; Vercel; IndexedDB para dados estruturados; LocalStorage para preferências.
- Trilhas, quizzes, flashcards com repetição espaçada, progresso e gamificação; priorização definitiva no MVP.
- Exportação/importação de progresso desde a V1 como proposta aprovada de planejamento.
- Ecossistema com plataforma, especificação, conteúdo e dados do estudante.
- Learning Loop: Learn → Practice → Recall → Review → Improve.
- Futuro: login (Firebase ou Supabase), sincronização, Google Drive, ranking; fora da V1.
- Objetivo complementar: portfólio técnico e Build in Public no LinkedIn.
- SRS aprovado: 81 RF, 46 RNF, 46 RN e 37 critérios de aceitação de alto nível. Prioridades preliminares; inclusão definitiva no MVP ainda pendente.
- Catálogo oficial com seleção pelo mantenedor e validação de compatibilidade (RN001, RN007); importação independente não implica inclusão no catálogo (RN008).
- Trilhas com sequência recomendada sem bloqueio obrigatório; histórico de tentativas preservado; progresso distinto de desempenho e domínio; IDs estáveis e restauração inicial de backup por substituição integral validada e confirmada.

## Decisões ainda a detalhar

- Licença de software e conteúdos; estrutura final dos demais repositórios e permissões.
- Vite, FSRS/ts-fsrs e demais bibliotecas candidatas: justificar na arquitetura/ADRs.
- Contrato dos conteúdos, IDs estáveis, política de atualização, validação e segurança.
- Escopo definitivo, cronograma, disponibilidade, critérios quantitativos e orçamento validado.
- Curso de referência sugerido: Redes de Computadores, com conteúdo autoral/licenciado.

## Roadmap macro

M0 Planejamento → M1 Fundação → M2 Especificação e motor de conteúdo → M3 Ambiente de aprendizagem → M4 Questionários → M5 Flashcards e repetição espaçada → M6 Progresso e estatísticas → M7 Gamificação → M8 Portabilidade → M9 Qualidade, segurança e acessibilidade → M10 Lançamento público.

## Retomada

Leia os três documentos aprovados e produza a proposta RA-DOC-004 — Escopo do MVP. Avalie prioridades, valor, dependências, esforço e riscos; preserve os critérios de sucesso do TAP ou explicite mudanças para aprovação. Não inicie implementação nesta etapa. Atualize o índice e este arquivo após aprovação.

## Estado do GitHub

Repositório oficial: https://github.com/RepoAcademy/repoacademy-web (público, branch main). Organização RepoAcademy criada pelo idealizador. TAP e Visão do Produto versionados no commit `62f258cc1456ca505a02e6c51f5527e4df06a2a7`. Estrutura documental inicial registrada neste repositório. SRS v1.0.0 aprovado em 05/12/2026 e incluído no versionamento documental. Nenhuma implementação ou release do software nesta fase.
