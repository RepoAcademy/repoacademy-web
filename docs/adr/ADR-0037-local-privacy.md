# ADR-0037 — Privacidade e tratamento dos dados locais

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.6 — Segurança, qualidade e infraestrutura
- Referências: DSQ009–DSQ011; RNF025–RNF028, RNF031; CA033; ADR-0013, ADR-0018.

## Contexto

O RepoAcademy é uma aplicação client-side que processa dados externos não confiáveis. A proteção do código, dos dados individuais e da publicação, além da qualidade e acessibilidade, são direcionadores do MVP.

## Alternativas consideradas

Telemetria remota: facilitaria diagnóstico, adiciona tratamento de dados. Criptografia com chave acessível ao JS: não resolve comprometimento da origem. Minimização e proteção da execução: decisão.

## Decisão

Sem analytics, telemetria remota, publicidade ou identificação persistente de dispositivo no MVP. Não enviar automaticamente registros de aprendizagem a serviços externos. GitHub e Vercel recebem metadados técnicos das requisições necessárias. Não implementar criptografia própria do IndexedDB ou do backup JSON inicialmente. Informar limites do armazenamento local e sensibilidade do backup; oferecer exportação e exclusão confirmadas. Sem credenciais privadas no frontend.

## Justificativa e consequências

Dados locais e arquivos exportados não são invulneráveis. Documentar privacidade, metadados dos provedores e riscos de perda; verificar tráfego em fluxos reais. Avaliar requisitos legais e política pública antes do lançamento.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Controles ainda não implementados nem testados. Mudanças relevantes exigem novo registro, preservando histórico.
