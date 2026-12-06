# ADR-0020 — FSRS e ts-fsrs

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL001–DAL002, DAL004–DAL005; RF041–RF045, RN027, DP005; MVP07–MVP08.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Leitner: simples, adaptação limitada. SM-2: adaptação por fator de facilidade, modelo mais simples. FSRS: modelagem de dificuldade, estabilidade e recuperabilidade com meta de retenção. Algoritmo próprio: custo e risco de validação desnecessários.

## Decisão

Adotar FSRS por meio de ts-fsrs, com retenção desejada inicial de 90% e parâmetros padrão do modelo selecionado, sem otimização individual de parâmetros no MVP. Agendamentos adaptam-se ao estado e às avaliações de cada cartão. Não oferecer configuração avançada inicialmente. A versão exata da biblioteca e do modelo será fixada após validação técnica.

## Justificativa e consequências

A meta não garante retenção real de 90%. Avaliar carga de revisões, compatibilidade e licença; preservar histórico para futura otimização. Não implementar otimizador no MVP.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
