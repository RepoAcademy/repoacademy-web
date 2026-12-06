# ADR-0036 — Segurança e limites de importação

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ007–DSQ008; RF005, RF008–RF013, RF068, RNF024–RNF030, RNF036; DP011; ADR-0005, ADR-0009, ADR-0031.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Sem limites: risco de memória/quota. Limites do provedor apenas: não protegem dispositivo. Limites próprios mensuráveis: decisão.

## Decisão

Aceitar origem GitHub pública via HTTPS e construir destinos no adaptador a partir da identidade, commit fixado e caminho validado. Rejeitar caminhos fora da origem, destinos arbitrários e redirecionamentos inesperados; validar referências, IDs e schema. Limitar bytes efetivamente recebidos, complexidade e concorrência, sem confiar exclusivamente em Content-Length. Limites experimentais: manifesto 256 KiB; JSON educacional 2 MiB; Markdown 512 KiB; imagem 5 MiB; total de conteúdo por repositório 50 MiB; 100 módulos, 1.000 aulas, 10.000 questões, 10.000 flashcards; profundidade JSON 32; backup 50 MiB; 4 downloads simultâneos; timeout HTTP 30 s por tentativa; até 2 novas tentativas após falha transitória, respeitando cotas. Experimentos ZIP devem limitar tamanho descompactado, arquivos e expansão. Falhas não substituem dados válidos.

## Justificativa e consequências

Valores experimentais, não benchmarks. RA-DOC-007/008/011 definirão contrato, contagem, limites de imagem decodificada, orçamento de processamento e coerência entre exportação e importação. Verificar suporte em dispositivos de referência.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
