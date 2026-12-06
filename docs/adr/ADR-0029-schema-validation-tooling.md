# ADR-0029 — Validação com Ajv Standalone

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.5 — Stack tecnológica e bibliotecas
- Referências: DST007; RNF006, RNF022–RNF025, RNF030, RF079; ADR-0009.

## Contexto

A implementação do MVP precisa respeitar a arquitetura client-side aprovada e equilibrar segurança, qualidade, manutenção e aprendizado, sem dependências desnecessárias.

## Alternativas consideradas

Validação manual: duplicação e manutenção. Zod/Valibot: úteis para contratos TS, mas contrato público é JSON Schema. Ajv dinâmico no navegador: potencial conflito com CSP. Standalone: geração antecipada.

## Decisão

Ajv com JSON Schema Draft 2020-12 e geração Standalone de validadores oficiais durante build, reutilizáveis na aplicação e ferramentas de autoria. Não compilar schemas externos arbitrários no navegador nem permitir unsafe-eval para atender à biblioteca. Validação semântica complementar continua obrigatória.

## Justificativa e consequências

Verificar compatibilidade de schemas, formatos, módulos gerados e CSP; validar equivalência entre CLI e aplicação. Não aceitar schemas ou código não confiável como entrada de geração.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Versões exatas, compatibilidade e testes pendentes da implementação. Mudanças relevantes exigem novo registro, preservando histórico.
