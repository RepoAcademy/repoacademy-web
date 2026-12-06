# ADR-0011 — Renderização declarativa e segura

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE012; RF013, RNF022–RNF027, RNF030; MVP04, UC003, UC005; CA032, AMVP016.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

HTML/MDX livres: flexibilidade com risco de execução e quebra de isolamento. Texto puro: menor superfície, experiência insuficiente. Renderização declarativa com lista permitida: equilíbrio.

## Decisão

Renderizar Markdown e dados declarativos com componentes próprios. Permitir texto, blocos de código somente para leitura, imagens autorizadas e links HTTPS validados; bloquear HTML arbitrário, scripts, CSS arbitrário, iframes, MDX executável e componentes fornecidos pelo autor. Tratar todo conteúdo externo como não confiável, inclusive catálogo oficial. Validar URLs, caminhos e formatos, e limitar recursos externos de acordo com política de segurança. Não executar código de repositórios.

## Justificativa e consequências

Renderização e validação são complementares; dependências e plugins também exigem avaliação. react-markdown é candidato, não escolha definitiva. Componentes interativos declarativos personalizados são evolução futura, não compromisso do MVP. Definir política de sanitização, imagens, navegação e testes de segurança no RA-DOC-011.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
