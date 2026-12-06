# ADR-0001 — Monólito modular client-side

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.1 — Fundamentos arquiteturais
- Referências: RNF001–RNF003, RNF008, RNF040; TAP R01, R07, R09; MVP01–MVP14.

## Contexto

O RepoAcademy precisa preservar as restrições do MVP aprovado e equilibrar simplicidade, independência dos conteúdos, qualidade, aprendizado e capacidade de manutenção por um único responsável. Consulte RA-DOC-001 a RA-DOC-005 e os direcionadores no RA-DOC-006.

## Alternativas consideradas

Monólito sem fronteiras: menor esforço inicial, maior risco de acoplamento. Microfrontends: implantação independente, custo de coordenação injustificado. Microserviços: serviços distribuídos e operação incompatível com as restrições desta V1.

## Decisão

Uma única aplicação web estática, React/TypeScript, distribuída na Vercel, com módulos internos e execução no navegador. GitHub fornece conteúdos públicos; IndexedDB guarda dados estruturados e LocalStorage guarda preferências. Sem backend próprio e sem autenticação obrigatória na V1.

## Justificativa e consequências

Uma unidade de distribuição reduz infraestrutura e coordenação; módulos permitem evolução e testes independentes. Exige disciplina de dependências. Não implica um único arquivo de build nem proíbe divisão de bundles. A futura integração remota exigirá novas decisões sobre autenticação, sincronização e conflitos.

## Validação e revisão

Decisão aprovada pelo idealizador em 06/12/2026. Validação de viabilidade ainda pendente da PoC e dos incrementos técnicos. Mudanças relevantes devem ser propostas e registradas por ADR subsequente, preservando o histórico.
