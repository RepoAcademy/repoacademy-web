# ADR-0008 — Catálogo independente e curadoria

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE007; RF002, RF004–RF005, RF077–RF081; RN007–RN009; UC002, UC018; DUC008; ADR-0004–0005.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

Lista embutida na aplicação: exige deploy a cada inclusão. Descoberta automática: não garante seleção oficial. Catálogo externo curado: separa publicação de conteúdo da aplicação.

## Decisão

Catálogo versionado em repoacademy-catalog, consumido em tempo de execução, com referências a revisões específicas aprovadas. Solicitações de inclusão por Pull Request, validação estrutural automatizada e revisão humana de autoria, licença e adequação educacional. Somente mantenedor aprova inclusão; importação independente não implica curadoria. Continuar validando conteúdo oficial na aplicação. GitHub Actions é meio candidato para automatizar verificações.

## Justificativa e consequências

Novos cursos compatíveis podem ser incluídos sem redeploy da aplicação. Catálogo mutável requer atualização controlada e última versão válida quando disponível. Critérios formais, schema do catálogo, permissões e licenciamento serão detalhados; não criar repositório ou workflow agora.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
