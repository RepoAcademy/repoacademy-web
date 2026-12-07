# Referência visual aprovada — RepoAcademy

RA-DOC-009 v1.0.0, M0.9.9. [Documento normativo](../08-UI-UX-DESIGN.md). Aurora Liquid Glass claro e escuro. Abra [prototipo.html](prototypes/prototipo.html) após baixar localmente; GitHub pode exibir código-fonte, não executar HTML. Use seletor de telas, tema, larguras e guia visual. Dados fictícios, interações simuladas, sem serviços externos necessários, sem implementação real. 

## Marca

[Principal](brand/brand.svg), [símbolo e nome](brand/brand-wordmark.svg), [monocromática clara](brand/brand-mono-claro.svg), [monocromática escura](brand/brand-mono-escuro.svg). O HTML prevalece como referência visual atual; Figma desktop anterior não está sincronizado com Aurora. 

## Matriz de referência

| UI | Interface | RUX | Componentes indicativos |
|---|---|---|---|
| UI001 | Home | RUX001 | CMP001/003/004/024 |
| UI002 | Dashboard | RUX002 | CMP010/025/026/031/042–044 |
| UI003 | Catálogo | RUX003 | CMP018/022/031 |
| UI004 | Detalhes oficiais | RUX004 | CMP001/015/027/031 |
| UI005 | Importação independente | RUX005 | CMP006/018/021/023 |
| UI006 | Biblioteca | RUX006 | CMP007/013/015/031 |
| UI007 | Visão geral do conteúdo | RUX014 | CMP010/031–033 |
| UI008 | Detalhes da trilha | RUX015 | CMP010/032 |
| UI009 | Estrutura do curso | RUX016 | CMP015/029/034 |
| UI010 | Ambiente de aprendizagem | RUX017 | CMP029–030/035–036 |
| UI011 | Apresentação e início da atividade | RUX018 | CMP001/004/010 |
| UI012 | Resolução do questionário | RUX020 | CMP009/010/037–039 |
| UI013 | Resultado e consulta das tentativas | RUX021 | CMP012/039/042 |
| UI014 | Estudo de novos flashcards | RUX019 | CMP040–041/044 |
| UI015 | Central de revisões | RUX007 | CMP018/042/044 |
| UI016 | Sessão de revisão programada | RUX022 | CMP040–041 |
| UI017 | Configurações gerais e aparência | RUX008 | CMP028/004 |
| UI018 | Gerenciamento do armazenamento | RUX009 | CMP013/018/042 |
| UI019 | Backup e restauração | RUX010 | CMP013/018/021 |
| UI020 | Gerenciamento dos dados individuais | RUX011 | CMP013/018 |
| UI021 | Documentação e ajuda | RUX012 | CMP003/024 |
| UI022 | Página não encontrada | RUX013 | CMP023 |
| UI023 | Recuperação de falhas críticas | Estado global | CMP018/023 |

## Evidências e limitações

[Resumo de verificação do protótipo](validacao.json). 138 renderizações em Chromium, 1440/390/360 px e dois temas, sem overflow horizontal do contêiner ou erro JS detectado, troca de tema/navegação verificadas. Não equivale a validação de requisitos, acessibilidade, segurança ou desempenho. Testes formais futuros. HTML original SHA-256 d1b43d761e3c1bd012149244c0e18a8d3f99da223f54576589c67c21506279a0. Capturas locais dashboard-claro.png e dashboard-escuro.png não foram transferidas: conector não retornou bytes originais; podem ser regeneradas a partir do HTML ou adicionadas separadamente. Não publicar como aplicação. 
