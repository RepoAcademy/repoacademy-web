# ADR-0003 — Fronteiras de dependência e separação de responsabilidades

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.1 — Fundamentos arquiteturais
- Referências: RNF008–RNF009, RNF029, RNF032–RNF036, RNF040; UC003, UC006–UC009, UC012.

## Contexto

O RepoAcademy precisa preservar as restrições do MVP aprovado e equilibrar simplicidade, independência dos conteúdos, qualidade, aprendizado e capacidade de manutenção por um único responsável. Consulte RA-DOC-001 a RA-DOC-005 e os direcionadores no RA-DOC-006.

## Alternativas consideradas

Regras em componentes/hooks: menor cerimônia, pior isolamento. Clean Architecture rígida: maior uniformidade, excesso de interfaces e mapeamentos. Coordenação explícita e fronteiras proporcionais: equilíbrio para um mantenedor.

## Decisão

Adotar princípios de Clean Architecture e Ports and Adapters de modo proporcional. Domínio concentra regras testáveis sem React, GitHub ou armazenamento; aplicação coordena casos de uso; infraestrutura implementa adaptadores; apresentação oferece interação. Dependências de código apontam para contratos e regras internas, com composição explícita na aplicação. Criar portas apenas nos pontos de integração relevantes. Evitar ciclos e barramento de eventos complexo no MVP. Coordenar alterações relacionadas, como conclusão e XP, numa unidade consistente de persistência.

## Justificativa e consequências

Permite testes de domínio independentes e substituição de adaptadores sem reescrever integralmente as regras. Não garante sincronização futura trivial. Operações atômicas locais, recuperação de falhas e consistência entre IndexedDB e LocalStorage serão detalhadas em decisões posteriores.

## Validação e revisão

Decisão aprovada pelo idealizador em 06/12/2026. Validação de viabilidade ainda pendente da PoC e dos incrementos técnicos. Mudanças relevantes devem ser propostas e registradas por ADR subsequente, preservando o histórico.
