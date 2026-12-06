# ADR-0027 — Navegação com React Router

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST004; RNF001, RNF010–RNF016, RNF037; UC001–UC014.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Navegação manual por estado: menor dependência, pior URLs e histórico. TanStack Router: tipagem avançada, maior complexidade. React Router declarativo: proporcional.

## Decisão

Adotar React Router em modo declarativo com BrowserRouter. Configurar fallback SPA na Vercel para URLs internas e recarregamento; rotas e estados não encontrados serão definidos no RA-DOC-009.

## Justificativa e consequências

Testar URLs diretas, histórico, recarregamento e acessibilidade de navegação. Não introduzir servidor ou rotas de backend.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
