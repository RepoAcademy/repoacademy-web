# ADR-0006 — Formatos declarativos e manifesto

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE002–DCE003; RF008–RF013, RF077–RF080, RNF006–RNF007; MVP04, MVP14; UC003, UC015–UC017; DP002.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

HTML/MDX executável: maior liberdade, incompatível com segurança e independência. Um único JSON: fácil processamento, pior autoria de textos extensos. Markdown + JSON: legibilidade humana e estrutura verificável.

## Decisão

Markdown para teoria e JSON para manifestos, metadados, estrutura, questões e flashcards. Um manifesto na raiz é o ponto de entrada e referencia recursos por caminhos. Imagens em formatos autorizados. O nome repoacademy.json e os exemplos de pastas/campos são referências conceituais até o RA-DOC-007 definir o contrato.

## Justificativa e consequências

A autoria permanece independente da aplicação. O manifesto evita varredura indiscriminada. Definir contratos, referências, formatos e limites em RA-DOC-007; validar na PoC.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
