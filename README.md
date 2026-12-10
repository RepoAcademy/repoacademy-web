# RepoAcademy

> Open repositories. Structured learning.

Plataforma web pública de aprendizagem guiada, baseada em conteúdos educacionais versionados em repositórios GitHub compatíveis com uma especificação aberta.

O RepoAcademy integra trilhas, atividades interativas, flashcards, repetição espaçada, acompanhamento do progresso e gamificação. A primeira versão será client-side, com progresso local e sem autenticação obrigatória.

## Estado do projeto

Planejamento documental de M0 concluído com 14 de 14 documentos aprovados. M1 — Fundação técnica aceita e integrada em 10/12/2026. M2 — Especificação e motor de conteúdos integrado à `main` em 10/12/2026. O próximo marco do roadmap é M3 — Ambiente de aprendizagem.

- [Documentação de engenharia](docs/README.md)
- [Termo de Abertura](docs/00-PROJECT-CHARTER.md)
- [Visão do Produto](docs/01-PRODUCT-VISION.md)
- [Estado e retomada](docs/PROJECT-STATUS.md)
- [Contribuição](CONTRIBUTING.md)
- [Política de segurança](SECURITY.md)

Arquitetura aprovada: monólito modular client-side, React, TypeScript, Vite, IndexedDB/Dexie, LocalStorage, FSRS, GitHub REST + Raw e hospedagem Vercel. Consulte [RA-DOC-006 v1.1.1](docs/05-SOFTWARE-ARCHITECTURE.md) e [ADRs](docs/adr/README.md). [Especificação de Conteúdos RA-DOC-007 v1.1.0](docs/06-CONTENT-SPECIFICATION.md) aprovada; [Modelagem de Dados RA-DOC-008 v1.0.0](docs/07-DATA-MODEL.md) aprovada; [Design UI/UX RA-DOC-009 v1.0.0](docs/08-UI-UX-DESIGN.md) aprovado; [Estratégia de Testes RA-DOC-010 v1.0.2](docs/09-TEST-STRATEGY.md) aprovada; [Segurança RA-DOC-011 v1.0.0](docs/10-SECURITY.md) aprovada. [Roadmap de Implementação RA-DOC-012 v1.1.0](docs/11-ROADMAP.md) aprovado. [Registro de Riscos RA-DOC-013 v1.0.0](docs/12-RISK-REGISTER.md) aprovado. [Estratégia de Releases RA-DOC-014 v1.0.0](docs/13-RELEASE-STRATEGY.md) aprovada.

## Desenvolvimento local

Com Node.js 24.20.0 (`nvm use`) e npm 11:

```sh
npm ci
npm run dev
```

`npm run check` executa formatação, lint, tipagem e build. Após o build, `npm run preview` serve o resultado localmente.
Para verificar acesso direto e recarregamento de `/sobre`, instale o navegador com `npx playwright install chromium` e execute `npm run test:e2e`.

## Licenciamento

Política aprovada: MIT para software, schemas e ferramentas próprias; CC BY 4.0 para documentação pública da RACS e conteúdos educacionais autorais, conforme RA-DOC-007. A aplicação formal dos textos de licença por escopo e a verificação dos direitos ainda estão pendentes. A publicação do repositório não implica autorização automática para reutilização ou redistribuição.
