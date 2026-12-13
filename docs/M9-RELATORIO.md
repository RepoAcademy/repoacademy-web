# M9 — Relatório para aprovação do beta

**Decisão proposta no QG004: adiar a promoção.** A preparação técnica chegou ao candidato `v1.0.0-beta.1` na branch `codex/m9-candidato-beta`. A aprovação deste relatório registra o trabalho realizado. A promoção requer uma decisão explícita sobre o SHA integrado e o artefato final depois de fechar as evidências obrigatórias.

## Candidato

| Item | Identificação |
|---|---|
| Código | Terceiro commit da branch `codex/m9-candidato-beta`, baseado em `3f972020057c9e4caa632a11b0f1f0f6b4390645` |
| Build | Node 24.20.0, npm 11.19.0, `npm ci` e `npm run build`; versão visível na página inicial e em Sobre |
| SHA-256 do lockfile | `dc50ff19e32b6dd61ad3e0cf2a97059c964503b04dddb289bf945e4b73c10e65` |
| Contratos | RACS 1.0.0 em `27f13e496673020090399bfc5f12c0a6fd8f1d5b` e RABF 1.0.0 |
| Catálogo | `19694f88503e690147f4324e09e457e88d79e71a` na revalidação da trilha pública |
| Curso oficial | Primeiros passos no RepoAcademy 0.2.0, `890a682cc05c6d9eb2171f73cedef0d4516fb21e` |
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
| Integração e testes | O [PR #12](https://github.com/RepoAcademy/repoacademy-web/pull/12) integrou o candidato em `b8fe48d`, com [CI pós-merge aprovado](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48928208485). Os 40 testes no Chrome passaram na branch do candidato. `npm run check` passou no SHA integrado usado no ensaio da trilha. |
| Compatibilidade (AMVP017/HVA09) | Chrome 157 instalado e motores Firefox 159 e WebKit 27.2 do Playwright verificados no Linux. O recorte de nove cenários passou em cada um dos dois motores do Playwright. O refinamento da retomada também foi exercitado no Chrome com janela em um notebook físico. Faltam as duas versões estáveis por produto, Safari real, dispositivos móveis físicos e leitores de tela previstos na matriz. |
| Avaliação com estudantes | Protocolo de cinco jornadas pronto. A etapa está em espera até que haja 3 a 5 voluntários para as sessões. |
| Curso oficial (AMVP005/018) | O guia 0.2.0 foi aprovado em curadoria e percorreu as quatro aulas pela recomendação pública do catálogo. Os schemas normativos complementares seguem pendentes. |
| Segurança e privacidade | Proteção de `main` e canal privado verificados, aviso integrado e auditoria npm sem alertas. Faltam a validação do candidato hospedado e do player com tráfego real, a avaliação das obrigações de privacidade e provedores, e as evidências operacionais de mantenedores e incidentes. |
| Origem e recuperação | A origem pública estável, o destino de promoção e a referência de recuperação precisam ser confirmados. Preservar a origem escolhida para manter acesso aos dados locais durante atualizações. |
| AMVP020 | Reservado para verificação após promoção autorizada. |

Com as pendências fechadas, registrar responsável, SHA integrado, identificação do deployment, justificativa e decisão. Usar um perfil limpo após a promoção para verificar HTTPS, cabeçalhos, abertura de rota interna, versão beta visível e acesso ao curso oficial. Associar a verificação à tag e à pré-release no GitHub. [Estratégia de releases](13-RELEASE-STRATEGY.md)

## Trilha do guia oficial — 12/12/2026

A versão educacional 0.2.0 adiciona a trilha **Primeiros passos no RepoAcademy** ao curso existente. O diff preserva os arquivos e as revisões das quatro aulas, os dois módulos e a ordem original. O manifesto, a trilha e a hierarquia passaram nos validadores RACS 1.0.0. O verificador do catálogo confirmou os metadados com o manifesto publicado pelo SHA candidato.

O ensaio preliminar usou o catálogo candidato `54b4ba8`, selecionado ao resolver a referência Git do catálogo. O idealizador aprovou a curadoria em 12/12/2026. O guia foi integrado primeiro e o merge preservou o SHA verificado. O catálogo registrou o aceite e foi integrado em seguida. O [CI pós-merge do catálogo](https://github.com/RepoAcademy/repoacademy-catalog/actions/runs/48929368156) passou.

| Artefato | Revisão exercitada |
|---|---|
| Aplicativo | `b8fe48df1eeb5fb85afe62ef6ce36a13e226056e` na `main` |
| Guia 0.2.0 | `890a682cc05c6d9eb2171f73cedef0d4516fb21e` · [PR do guia](https://github.com/RepoAcademy/course-repoacademy-guide/pull/1) |
| Catálogo público 1.0.0 | `19694f88503e690147f4324e09e457e88d79e71a` · [PR de curadoria](https://github.com/RepoAcademy/repoacademy-catalog/pull/1) |

Em perfil limpo do Chrome 157.0.8103.78, a 360 px CSS, o percurso começou em Explorar e usou **Verificar curso recomendado**. O aplicativo resolveu a branch pública do catálogo sem interceptação de rede. O arquivo do catálogo e os arquivos do guia foram baixados do GitHub pelos SHAs acima. Foram observadas 17 requisições a GitHub, com ausência de cookies, autorização e referenciador. Depois de importar, o navegador acessou a trilha e o painel a partir dos dados locais.

A cada conclusão, a trilha passou a recomendar a próxima aula, na sequência:

1. Escolha um repositório compatível.
2. Confira a prévia e importe.
3. Abra um curso e percorra as aulas.
4. Gerencie versões na biblioteca.

Ao reabrir a trilha em outra aba do mesmo perfil, a aplicação mostrou **4 de 4 aulas obrigatórias concluídas**. A retomada apontou para a quarta aula e o painel apresentou **40 XP**. A recomendação pública do catálogo agora aponta para o guia 0.2.0. A promoção do beta continua pendente.

## Refinamento da retomada — 12/12/2026

O [PR #13](https://github.com/RepoAcademy/repoacademy-web/pull/13) integrou o registro da validação do guia em `c521627`, com [CI pós-merge aprovado](https://github.com/RepoAcademy/repoacademy-web/actions/runs/48930355048). A partir desse merge, o fluxo **Continue seus estudos** do painel passou a oferecer a próxima aula obrigatória pendente do mesmo curso quando a aula mais recente está concluída. O estudante pode rever a aula concluída. Se a próxima aula estiver sem os arquivos locais, o painel oferece recuperação pela revisão salva. Ao concluir todas as obrigatórias, resta a opção de rever.

O cenário automatizado no Chrome 157.0.8103.78 com janela, em um notebook Samsung 550XED com Ubuntu 24.04.4, confirmou o salto de uma aula opcional, a leitura do painel sem gravar progresso, a recuperação do Markdown ausente e a retirada da recomendação ao completar as obrigatórias. As sessões com estudantes, os ensaios em dispositivos móveis físicos e o Safari seguem pendentes.

No mesmo Chrome, com janela de 360 px CSS, o ensaio importou o guia 0.2.0 pelo catálogo público e percorreu as quatro aulas usando as três recomendações do painel. Ao fim, a trilha mostrou **4 de 4 aulas obrigatórias concluídas**, e o painel registrou **40 XP** e a opção de rever a quarta aula. O navegador fez 17 requisições ao GitHub durante a descoberta e a importação, sem novas requisições após a importação. `npm run check` e os 41 testes da suíte E2E em Chromium passaram com o refinamento.

## Identidade visual Aurora Liquid Glass — 12/12/2026

A aplicação local passou a usar a referência [Aurora aprovada no M0.9.9](ui-ux/README.md) nos temas claro e escuro. A página inicial apresenta as entradas para o painel e o catálogo e o ciclo de aprendizagem. A navegação usa o símbolo aprovado de livro aberto e nós conectados com o nome RepoAcademy em texto. A aba usa o mesmo símbolo em SVG, com PNG de 32 px como alternativa. Os dois formatos são servidos pelo aplicativo.

Gradientes azul e violeta, translucidez e contornos foram aplicados à estrutura compartilhada e aos painéis de gestão. O azul indica ações e o violeta destaca XP. Aulas, exercícios, flashcards e formulários usam superfícies opacas. O cabeçalho e os painéis usam superfícies sólidas quando o filtro não está disponível ou o sistema indica transparência reduzida. O HTML do protótipo permanece versionado em `docs/ui-ux/` como referência de projeto.

Na branch da identidade, baseada em `f46dbf1`, passaram `npm run check` e os 42 testes E2E em Chromium. Os testes de marca, favicon e troca de tema passaram no Firefox e no WebKit do Playwright. No Chrome 157 em Linux, o axe-core não apontou violações nas regras avaliadas em 110 combinações de 11 rotas, cinco larguras CSS de 320 a 1440 px e dois temas. Nessas combinações, o símbolo carregou e não houve rolagem horizontal da página. A emulação de transparência reduzida confirmou a retirada do gradiente e do filtro do cabeçalho. A avaliação com voluntários, leitores de tela, Safari e dispositivos móveis físicos segue pendente. A publicação do beta continua adiada.

## Notas do beta preparadas para publicação

O primeiro beta permite importar cursos públicos, concluir aulas, retomar questionários, revisar flashcards, acompanhar progresso e XP e transportar seu histórico por backup. A aplicação funciona sem conta própria. O histórico depende deste navegador, perfil e endereço. Antes de trocar de aparelho ou limpar os dados do site, exporte um backup RABF e guarde o arquivo em local seguro.

O guia oficial é a entrada para novos estudantes. Problemas gerais podem ser relatados nas issues do projeto. Use o formulário privado para vulnerabilidades e evite enviar históricos ou arquivos pessoais em espaços públicos. Os resultados da matriz do candidato determinam quais plataformas podem ser documentadas como verificadas.
