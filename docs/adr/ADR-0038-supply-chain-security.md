# ADR-0038 — Segurança da cadeia de dependências, repositórios e CI

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ012–DSQ014; RNF025, RNF043–RNF045; ADR-0008, ADR-0033.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Atualização irrestrita e CI privilegiada: risco. Controle proporcional de dependências e permissões: decisão.

## Decisão

Revisar dependências, licenças e atualizações, versionar lockfile, npm ci, npm audit e Dependabot. Bloquear publicação com vulnerabilidade alta/crítica conhecida explorável sem tratamento/mitigação documentada. Não aplicar atualizações forçadas sem revisão. Fixar Actions de terceiros por SHA completo, permissões mínimas e não executar código de autores de conteúdos em curadoria; validar somente dados com ferramenta controlada. Planejar 2FA para mantenedores, main protegida contra force push/exclusão, alterações de software via PR e checks obrigatórios, revisão pelo mantenedor sem exigir segundo aprovador artificial. Documentar SECURITY.md e canal de vulnerabilidades.

## Justificativa e consequências

Não confundir npm audit com garantia de segurança. Configurar controles somente na etapa autorizada, conforme recursos do plano. Tratar workflows e alterações de schemas como código confiável sujeito a revisão.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
