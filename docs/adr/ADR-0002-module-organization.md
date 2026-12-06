# ADR-0002 — Organização híbrida orientada a domínios

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.1 — Fundamentos arquiteturais
- Referências: RNF008, RNF040–RNF041; RA-DOC-004, MVP01–MVP14.

## Contexto

O RepoAcademy precisa preservar as restrições do MVP aprovado e equilibrar simplicidade, independência dos conteúdos, qualidade, aprendizado e capacidade de manutenção por um único responsável. Consulte RA-DOC-001 a RA-DOC-005 e os direcionadores no RA-DOC-006.

## Alternativas consideradas

Organização global por camadas: simples, dispersa arquivos de uma funcionalidade. Organização somente por domínio: aproxima funcionalidades, mas pode misturar responsabilidades. Híbrida: combina coesão funcional e fronteiras internas.

## Decisão

Organizar a aplicação em app/, modules/, infrastructure/ e shared/. Módulos iniciais: catalog, content, library, learning, assessment, review, progress, gamification, backup e settings. Dentro de cada módulo, separar domain, application, infrastructure e presentation quando houver responsabilidade concreta; testes acompanham a funcionalidade. Não criar pastas vazias ou abstrações preventivas.

## Justificativa e consequências

Módulos mais coesos e manutenção localizada; exige critérios claros para código compartilhado e dependências. A lista inicial é uma decomposição lógica, não dez pacotes ou unidades de implantação. Ajustes estruturais sem mudança de escopo devem ser documentados.

## Validação e revisão

Decisão aprovada pelo idealizador em 06/12/2026. Validação de viabilidade ainda pendente da PoC e dos incrementos técnicos. Mudanças relevantes devem ser propostas e registradas por ADR subsequente, preservando o histórico.
