# ADR-0034 — Fronteiras de confiança e defesa em profundidade

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ001–DSQ004; RNF022–RNF024, RNF027, RNF030; ADR-0011, ADR-0029–0030; CA032, AMVP016.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Confiar em catálogo ou sanitizador isolado: insuficiente. Renderização livre: risco de execução. Defesa em camadas com formatos restritos: decisão.

## Decisão

Tratar repositórios, catálogo, backups e recursos externos como não confiáveis. Combinar validação de origem, limites, validação estrutural/semântica, sanitização, componentes controlados, CSP e testes. Permitir Markdown, tabelas, listas, código como texto, imagens PNG/JPEG/WebP autorizadas da revisão fixada e links HTTPS validados. Bloquear SVG de terceiros, imagens de domínios arbitrários, HTML/CSS arbitrário, scripts, iframes e MDX executável. Obter imagens pelo adaptador, validar bytes e formato antes de apresentar; controlar URLs de objetos locais.

## Justificativa e consequências

Ameaças preliminares incluem XSS, repositório/backup malformado, rastreamento, indisponibilidade e adulteração. Detalhar controles e risco residual em RA-DOC-011/013. SVG gerado pelo código confiável da aplicação não se confunde com SVG de terceiros.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
