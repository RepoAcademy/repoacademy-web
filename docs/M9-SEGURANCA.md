# M9-B — Segurança, privacidade e licenciamento

## Controles e evidências

- A regra de integridade da `main` está ativa sem atores isentos. Exige PR, resolução de conversas e o check Qualidade da SPA. Bloqueia exclusão da branch e force push. O workflow usa acesso de leitura ao código, versões de ações fixadas e checkout sem persistir credenciais. [Regra 29193712](https://github.com/RepoAcademy/repoacademy-web/rules/29193712)
- O canal privado de vulnerabilidades foi habilitado e confirmado via API do GitHub. A rota de relato pediu autenticação em acesso anônimo. Nenhum relato fictício foi enviado. A política SECURITY aponta para o formulário. [Canal privado](https://github.com/RepoAcademy/repoacademy-web/security/advisories/new)
- A auditoria npm local retornou zero alertas para o lockfile, e os 11 testes de conformidade da revisão RACS instalada passaram. A configuração do GitHub mantém atualizações de segurança do Dependabot e varredura de segredos desativadas. O workflow de atualização de versões existe. A exigência de MFA da organização e a eficácia das proteções de segredos seguem sem evidência.
- A CSP local restringe scripts e estilos à origem, conexões a GitHub API/Raw e frames ao domínio autorizado do YouTube. A observação HVA02 confirmou os destinos do GitHub e ausência de cookies, credenciais e referenciador nas solicitações observadas. A suíte testa ativação explícita do player com respostas externas controladas. Rever os cabeçalhos efetivos e o player no deployment autorizado.
- Restauração e exclusão são locais. M8 demonstrou que uma escrita abortada preserva o histórico. Para um incidente de integridade, preservar a evidência sanitizada, impedir a promoção, identificar o SHA e a versão física afetados e verificar recuperação em perfil isolado. O exercício operacional formal com registro de responsáveis e tempos continua pendente. [Engenharia de segurança](10-SECURITY.md)

## Privacidade e origem

O aviso de privacidade está disponível em `/privacidade`. Ele explica o armazenamento por origem e perfil, o controle do histórico e os dados técnicos que podem chegar à hospedagem, ao GitHub e ao YouTube. O código inspecionado mantém progresso, rascunhos, avaliações e XP no IndexedDB e o tema no LocalStorage. O aplicativo disponibiliza arquivos de backup somente por ação do estudante.

| Fluxo | Destino e dados observados ou previstos |
|---|---|
| Abrir e navegar | Vercel serve a SPA e pode processar metadados de conexão. |
| Descobrir, importar ou recuperar materiais | GitHub API/Raw recebe a consulta do catálogo, do repositório e dos recursos na revisão fixa. |
| Abrir vídeo | O navegador conecta-se ao YouTube após ação explícita. |
| Feedback e segurança | Discussão geral no GitHub público e vulnerabilidades pelo formulário privado. |

A avaliação de obrigações legais, o canal privado para solicitações dos titulares, a atribuição formal de responsabilidades e a avaliação de provedores e transferências precisam de confirmação do mantenedor antes da publicação. O aviso informa os fluxos técnicos verificados. [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

O projeto Vercel está configurado para Node 24 e não possui integração Git ativa. A consulta do time retornou zero domínios registrados e o GitHub não declara homepage. A escolha e a comprovação da origem pública estável ficam pendentes. A avaliação do candidato usa um endereço de preview e dados fictícios.

## Proveniência e licenciamento

| Artefato | Revisão verificada | Evidência |
|---|---|---|
| Aplicação | Esta branch | Texto MIT no repositório. O build gera `/assets/THIRD-PARTY-NOTICES.txt` a partir dos pacotes instalados do lockfile para produção. |
| RACS | `27f13e4` | Licença MIT presente e contrato local compilado. Os schemas complementares de questionários e cartões usados pela aplicação ainda dependem de publicação normativa. [Especificação](https://github.com/RepoAcademy/repoacademy-spec/tree/27f13e496673020090399bfc5f12c0a6fd8f1d5b) |
| Catálogo | `2bbd735` | Metadados sob CC BY 4.0 e ferramenta sob MIT. [Catálogo](https://github.com/RepoAcademy/repoacademy-catalog/tree/2bbd735ca117e6d3a30ac9eddc4f3b778a2e8cae) |
| Template | `c90817c` | Texto MIT presente. [Template](https://github.com/RepoAcademy/repoacademy-template/tree/c90817c64b966cfc049eaf4124b1facacc57c305) |
| Guia oficial | `ee4ca80` | Autoria RepoAcademy e CC BY 4.0 no manifesto e na documentação do curso. Arquivos de estudo teóricos em Markdown. [Guia](https://github.com/RepoAcademy/course-repoacademy-guide/tree/ee4ca800a5f5a6d429bb82858814621a2ea3a6d0) |
| Leitura de mapas | `7fedda5` | Revisão importada em HVA02. O README distingue materiais CC BY 4.0 da infraestrutura MIT. [Conteúdo independente](https://github.com/RepoAcademy/course-leitura-de-mapas/tree/7fedda543bb969a750e9a1f14f69dbeb32258cfe) |

A auditoria verifica as declarações e textos publicados. O aceite dos direitos e da atribuição por artefato permanece na decisão do mantenedor.
