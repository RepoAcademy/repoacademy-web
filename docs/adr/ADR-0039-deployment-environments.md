# ADR-0039 — Infraestrutura, ambientes e publicação

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ015–DSQ017; RNF001–RNF003, RNF026, RNF031, RNF045; ADR-0001, ADR-0019, ADR-0027.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Deploy automático irrestrito na main: menor operação, mistura merge e release. Promoção controlada: reduz risco e preserva evidência de entrega.

## Decisão

Vercel para distribuição estática HTTPS; sem servidor próprio. Development local, Preview para validar alterações, Production em origem oficial estável definida antes do lançamento público. Armazenamento por origem, sem transferência automática entre ambientes. PoC pode usar URL Vercel. PR com checks e preview, merge e candidato de build, promoção explícita autorizada para produção; não tratar qualquer merge como release oficial. Validar recursos do plano para garantir o controle. Nome de domínio, plano e política de release pendentes.

## Justificativa e consequências

Não contratar domínio nem configurar deploy agora. Alterar origem pode exigir exportação/restauração. RA-DOC-014 detalhará promoção, rollback e compatibilidade de schema; rollback do código não reverte automaticamente dados locais.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
