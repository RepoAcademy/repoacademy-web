# ADR-0035 — CSP e cabeçalhos de segurança

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ005–DSQ006; RNF023, RNF025–RNF027; ADR-0029–0030.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Sem CSP: menor esforço, perde defesa adicional. CSP permissiva: proteção reduzida. Política restritiva testada: decisão.

## Decisão

Adotar CSP restritiva em produção, sem unsafe-eval nem unsafe-inline para scripts. Referência inicial: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' blob:; connect-src 'self' https://api.github.com https://raw.githubusercontent.com; font-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'. Cabeçalhos adicionais: X-Content-Type-Options nosniff, Referrer-Policy no-referrer, X-Frame-Options DENY, Permissions-Policy para capacidades não utilizadas e HSTS após validação de domínio. Versionar configuração; validar compatibilidade real antes de publicação.

## Justificativa e consequências

Política de referência não testada. Verificar estilos inline de Radix, Ajv Standalone, objetos locais, redirecionamentos e preview; não relaxar scripts por conveniência. Ajustes de política devem ser justificados.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
