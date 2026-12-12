# M9 — Relatório para aprovação do beta

**Decisão proposta no QG004: adiar a promoção.** A preparação técnica chegou ao candidato `v1.0.0-beta.1` na branch `codex/m9-candidato-beta`. A aprovação deste relatório registra o trabalho realizado. A promoção requer uma decisão explícita sobre o SHA integrado e o artefato final depois de fechar as evidências obrigatórias.

## Candidato

| Item | Identificação |
|---|---|
| Código | Terceiro commit da branch `codex/m9-candidato-beta`, baseado em `3f972020057c9e4caa632a11b0f1f0f6b4390645` |
| Build | Node 24.20.0, npm 11.19.0, `npm ci` e `npm run build`; versão visível na página inicial e em Sobre |
| SHA-256 do lockfile | `dc50ff19e32b6dd61ad3e0cf2a97059c964503b04dddb289bf945e4b73c10e65` |
| Contratos | RACS 1.0.0 em `27f13e496673020090399bfc5f12c0a6fd8f1d5b` e RABF 1.0.0 |
| Catálogo | `2bbd735ca117e6d3a30ac9eddc4f3b778a2e8cae` |
| Curso oficial | Primeiros passos no RepoAcademy, `ee4ca800a5f5a6d429bb82858814621a2ea3a6d0` |
| Segundo conteúdo | Leitura de mapas, `7fedda543bb969a750e9a1f14f69dbeb32258cfe` |
| Template teórico | `c90817c64b966cfc049eaf4124b1facacc57c305` |

## Trabalho por etapa

- **M9-A** · `1dcc083` — [Matriz AMVP001–020 e protocolo com voluntários](M9-VALIDACAO.md). Comprovações locais de jornadas completas com fixtures e importação real dos dois conteúdos públicos.
- **M9-B** · `70f0251` — [Evidências de segurança, privacidade e licenciamento](M9-SEGURANCA.md). Inclui aviso no aplicativo, canal privado habilitado, licenças do build e auditoria das dependências.
- **M9-C** — Versão do candidato visível no aplicativo, teste do aviso e licenças e verificação de que backups levam a versão do aplicativo sem alterar RABF 1.0.0. Inclui as condições de aceite e as notas de beta abaixo.

No candidato local, o Chrome abriu o catálogo público em 360 px, confirmou o SHA recomendado e importou o curso oficial. As 16 solicitações externas observadas ficaram sem credenciais ou referenciador. Firefox e WebKit também passaram nos testes de identificação da versão, acesso ao aviso e exportação do backup. A reprodução das instruções do template fixado por SHA passou com um curso, um módulo e uma aula. O axe-core não apontou ocorrências nas 22 combinações inspecionadas do build versionado. A amostra de LCP local do painel vazio teve mediana de 328 ms, sem limitação de rede ou CPU.

## Evidências e pendências do QG004

| Critério | Evidência ou pendência |
|---|---|
| Integração e testes | CI pós-merge de M8 aprovado. No candidato, `npm ci` e `npm run check` passaram, além dos 40 testes de ponta a ponta no Chrome instalado. A integração por PR, o CI da `main` e a revalidação do SHA integrado ficam para antes da decisão de promoção. |
| Compatibilidade (AMVP017/HVA09) | Chrome 157 instalado e motores Firefox 159 e WebKit 27.2 do Playwright verificados no Linux. O recorte de nove cenários passou em cada um dos dois motores do Playwright. Faltam as duas versões estáveis por produto, Safari real, dispositivos móveis físicos e leitores de tela previstos na matriz. |
| Avaliação com estudantes | Protocolo de cinco jornadas pronto. As sessões com 3 a 5 voluntários e o tratamento dos achados seguem pendentes. |
| Curso oficial (AMVP005/018) | Os dois repositórios públicos foram importados no Chrome. A trilha passou com fixture. A revisão pública do guia ainda é teórica, sem trilha declarada. A revisão do guia e os schemas normativos complementares precisam de publicação e revalidação onde aplicável. |
| Segurança e privacidade | Proteção de `main` e canal privado verificados, aviso integrado e auditoria npm sem alertas. Faltam a validação do candidato hospedado e do player com tráfego real, a avaliação das obrigações de privacidade e provedores, e as evidências operacionais de mantenedores e incidentes. |
| Origem e recuperação | A origem pública estável, o destino de promoção e a referência de recuperação precisam ser confirmados. Preservar a origem escolhida para manter acesso aos dados locais durante atualizações. |
| AMVP020 | Reservado para verificação após promoção autorizada. |

Com as pendências fechadas, registrar responsável, SHA integrado, identificação do deployment, justificativa e decisão. Usar um perfil limpo após a promoção para verificar HTTPS, cabeçalhos, abertura de rota interna, versão beta visível e acesso ao curso oficial. Associar a verificação à tag e à pré-release no GitHub. [Estratégia de releases](13-RELEASE-STRATEGY.md)

## Notas do beta preparadas para publicação

O primeiro beta permite importar cursos públicos, concluir aulas, retomar questionários, revisar flashcards, acompanhar progresso e XP e transportar seu histórico por backup. A aplicação funciona sem conta própria. O histórico depende deste navegador, perfil e endereço. Antes de trocar de aparelho ou limpar os dados do site, exporte um backup RABF e guarde o arquivo em local seguro.

O guia oficial é a entrada para novos estudantes. Problemas gerais podem ser relatados nas issues do projeto. Use o formulário privado para vulnerabilidades e evite enviar históricos ou arquivos pessoais em espaços públicos. Os resultados da matriz do candidato determinam quais plataformas podem ser documentadas como verificadas.
