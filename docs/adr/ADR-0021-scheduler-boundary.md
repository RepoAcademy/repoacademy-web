# ADR-0021 — Contrato, configuração e versionamento do agendador

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.4 — Algoritmos e regras de aprendizagem
- Referências: DAL003, DAL006–DAL007, DAL018; RN024–RN030, RNF007–RNF008, RNF040; ADR-0003, ADR-0014.

## Contexto

O MVP deve integrar aprendizagem guiada, exercícios, flashcards, revisões, progresso e XP, preservando os comportamentos aprovados e a execução local testável.

## Alternativas consideradas

Acoplamento direto à biblioteca: menos código, maior dependência do modelo. Adaptador proporcional: facilita testes e evolução. Implementar múltiplos agendadores: desnecessário.

## Decisão

Isolar ts-fsrs atrás de um contrato de agendamento. Receber estado, avaliação e instante atual controlável; devolver novo estado e agendamento. Mapear Errei/Again, Difícil/Hard, Bom/Good, Fácil/Easy; resposta incorreta deve ser Errei. Registrar versão da biblioteca, modelo, configuração e formato persistido; não trocar modelo automaticamente com atualização de dependência. Preservar registros e definir migração se o agendador mudar.

## Justificativa e consequências

Testar com relógio/configuração controlados, inclusive controlar aleatoriedade quando aplicável. A versão exata e os contratos físicos serão detalhados nos incrementos e RA-DOC-008.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica e implementação pendentes. Mudanças relevantes exigem novo registro, preservando histórico.
