# ADR-0024 — Cálculo de progresso e desempenho

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL014–DAL015; RF048–RF052, RN010–RN016, RN017–RN020; UC006, UC007, UC010.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Média simples dos percentuais de módulos ou questões: pode distorcer pesos. Proporções sobre unidades e tentativas: refletem denominador real.

## Decisão

Progresso = 100 x unidades obrigatórias concluídas / unidades obrigatórias totais; aula obrigatória é unidade inicial, identidade contada uma vez no escopo da versão considerada. Agregar por módulo, curso e trilha sem média simples de percentuais. Sem unidades obrigatórias: não aplicável. Conclusão explícita, independente de acertos ou revisão. Desempenho = 100 x tentativas corretas / tentativas válidas confirmadas no escopo declarado; sem tentativas: não disponível. Preservar histórico de versões; não confundir conclusão, desempenho, retenção, domínio e XP.

## Justificativa e consequências

Definir escopos e tratamento de versões no RA-DOC-007/008. Testar denominadores vazios, duplicações, limites e agregação.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
