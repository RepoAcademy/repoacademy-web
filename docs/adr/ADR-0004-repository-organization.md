# ADR-0004 — Separação dos repositórios do ecossistema

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.1 — Fundamentos arquiteturais
- Referências: RF077–RF081, RNF006–RNF007, RNF046; UC015–UC018; DUC008.

## Contexto

O RepoAcademy precisa preservar as restrições do MVP aprovado e equilibrar simplicidade, independência dos conteúdos, qualidade, aprendizado e capacidade de manutenção por um único responsável. Consulte RA-DOC-001 a RA-DOC-005 e os direcionadores no RA-DOC-006.

## Alternativas consideradas

Monorepo de todo o ecossistema: mudanças coordenadas, porém acopla ciclos de publicação e autoria. Repositórios por módulo de frontend: custos de integração e versionamento sem benefício necessário. Repositórios por artefato de ecossistema: independência de conteúdo e contrato.

## Decisão

Manter repoacademy-web como repositório da aplicação e documentação de engenharia. Planejar repoacademy-spec (contrato público), repoacademy-catalog (lista oficial curada), repoacademy-template (modelo de autoria) e course-* (conteúdos próprios, inicialmente course-computer-networks). Repositórios de terceiros permanecem sob seus autores. Não separar cada módulo interno do frontend em repositórios. Criar os demais repositórios quando necessários à etapa autorizada.

## Justificativa e consequências

Permite novos conteúdos e alterações no catálogo sem mudar código da aplicação, desde que compatíveis. Exige versionamento e testes de compatibilidade; distribuição, referências imutáveis, validação, licença e política de curadoria ainda serão detalhadas. Nenhum repositório adicional é criado por este ADR.

## Validação e revisão

Decisão aprovada pelo idealizador em 06/12/2026. Validação de viabilidade ainda pendente da PoC e dos incrementos técnicos. Mudanças relevantes devem ser propostas e registradas por ADR subsequente, preservando o histórico.

Em 10/12/2026, o idealizador revisou a escolha do primeiro curso de referência para **Primeiros passos no RepoAcademy**, no repositório planejado `course-repoacademy-guide` ([RA-DOC-012 v1.1.0](../11-ROADMAP.md)). Segue vigente a decisão de distribuir aplicação, contrato, catálogo, template e cursos em repositórios independentes.
