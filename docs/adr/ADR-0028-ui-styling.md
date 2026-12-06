# ADR-0028 — Estilização e componentes acessíveis

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST005–DST006, DST010; RNF010–RNF014, RNF016; RA-DOC-009.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Tailwind: prototipação rápida, abordagem utilitária. MUI/Bootstrap/shadcn: oferecem diferentes graus de sistema visual pronto. CSS Modules e primitivas seletivas preservam controle e aprendizado.

## Decisão

CSS Modules e CSS Custom Properties para design tokens, temas e responsividade. HTML semântico e componentes próprios simples; Radix UI seletivamente para interações complexas, como diálogos e menus. Inicialmente gráficos/indicadores com HTML/CSS/SVG, sem biblioteca de gráficos. Recharts somente se necessidade comprovada.

## Justificativa e consequências

Acessibilidade de primitivas não garante acessibilidade final; testar foco, teclado, contraste e leitores de tela. Identidade visual e tokens exatos no RA-DOC-009.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
