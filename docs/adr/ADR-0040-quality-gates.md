# ADR-0040 — Quality Gates e validação arquitetural

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ018–DSQ020; RNF010–RNF021, RNF037, RNF040–RNF045; CA031–CA037; ADR-0032–0033.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Qualidade somente ao final: alto risco de retrabalho. Gates incrementais proporcionais: decisão.

## Decisão

WCAG 2.2 AA como referência de projeto, sem declaração de conformidade prévia. Testes manuais de teclado, leitores de tela, foco, contraste e responsividade 360 px; axe-core complementar. Preservar objetivos SRS: LCP até 2,5 s na mediana de cinco execuções, feedback local até 200 ms p95, cache eficiente, operações não bloqueantes e cobertura núcleo 80% linhas/70% branches. Dividir bundles/carregar rotas e conteúdos sob demanda quando adequado; workers somente se medição justificar. PR: formatação, lint, tipagem, unidade, integração, build, E2E crítico e verificações de segurança/acessibilidade pertinentes; beta e V1: matriz real RNF037, requisitos obrigatórios, evidências e aprovação. Metas Should Have com desvios registrados e avaliados.

## Justificativa e consequências

Ambiente de referência, procedimentos de teste, severidade e evidências detalhados no RA-DOC-010. Não afirmar cumprimento de metas, conformidade WCAG ou compatibilidade antes da execução.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
