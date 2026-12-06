# ADR-0033 — Qualidade de código e integração contínua

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST015–DST017; RNF040–RNF046.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Verificação manual: inconsistência. CI automatizada: feedback e reprodutibilidade, exige manutenção. Atualização irrestrita de dependências: risco; revisão de alterações.

## Decisão

ESLint, Prettier, typecheck TypeScript, cobertura Vitest, GitHub Actions para checks de formatação, lint, tipagem, testes e build; Dependabot para atualizações/alertas quando habilitados. Padronizar scripts dev/build/typecheck/lint/format:check/test/test:coverage/test:e2e/check. Manter lockfile, npm ci e fronteiras arquiteturais verificáveis. Markdown, Mermaid e PlantUML para documentação.

## Justificativa e consequências

Política de merge, permissões, deploy e release será definida nos próximos blocos. Não instalar dependências, criar workflows nem publicar aplicação nesta etapa.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
