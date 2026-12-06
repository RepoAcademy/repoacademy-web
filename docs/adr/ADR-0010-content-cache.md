# ADR-0010 — Cache de conteúdos e carregamento controlado

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE010–DCE011; RF015, RN002, RNF004, RNF020–RNF021, RNF029, RNF031–RNF034; UC002–UC005; DP010; ADR-0005, ADR-0007.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

Sem cache: requisições repetidas e dependência de rede. Download integral: custo inicial e memória maiores. Cache controlado com carregamento seletivo: equilíbrio de transferência, disponibilidade e complexidade.

## Decisão

Separar logicamente cache recuperável e dados individuais de aprendizagem, utilizando IndexedDB para cache quando apropriado. Cache-first para recursos válidos de revisão imutável, com identidade da origem, commit e recurso como contexto da chave; manter compatibilidade da validação. Catálogo mutável tem política distinta de reconsulta e última versão válida. Validar inicialmente estrutura e recursos obrigatórios; antecipar dados estruturados necessários e obter materiais maiores sob demanda, validando cada recurso antes do uso. Não apresentar importação parcial como válida; confirmar UC003 somente após verificações obrigatórias. Preservar dados locais em falhas.

## Justificativa e consequências

Cache descartável não equivale a progresso descartável. Garantir limites de armazenamento e tratamento de falhas; política física, invalidação, revalidação, quotas e abrangência do backup serão detalhadas. Offline completo fora do MVP. PoC verificará se carregamento seletivo satisfaz importação válida.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
