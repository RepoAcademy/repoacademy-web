# ADR-0030 — Bibliotecas de renderização Markdown

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST008; RF013, RNF022–RNF024; ADR-0011.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

HTML bruto/MDX: maior flexibilidade e risco. Texto puro: experiência insuficiente. Pipeline declarativo: equilíbrio.

## Decisão

Adotar react-markdown, remark-gfm conforme especificação e rehype-sanitize com lista permitida restritiva; componentes React controlados e validação de URLs. Não adotar rehype-raw nem MDX executável; HTML arbitrário bloqueado. Sanitizar após transformações não confiáveis e controlar renderizadores.

## Justificativa e consequências

Plugins e componentes também são superfície de ataque; testar links, imagens, HTML, atributos e CSP no RA-DOC-011. Contrato Markdown definitivo no RA-DOC-007.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
