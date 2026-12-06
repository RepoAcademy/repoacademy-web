# ADR-0007 — Identidade estável e versionamento de conteúdos

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE004–DCE006; RN003–RN006, RNF007, RF010, RF014, DUC001–DUC003; UC003–UC005; DP003–DP004.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

Caminho como ID: frágil a reorganizações. Branch/tag como versão efetiva: referência mutável. SHA isolado: identifica snapshot, mas não expressa versão de contrato ou evolução pedagógica. Identidades e três dimensões distintas preservam rastreabilidade.

## Decisão

Separar identidade da origem, identidade educacional contextualizada e caminho do arquivo. Distinguir schemaVersion, contentVersion e commit SHA completo. Resolver referências mutáveis antes da importação e obter recursos da revisão fixada; mesma identidade e versão não duplicam a biblioteca, versões distintas não substituem automaticamente dados existentes. Catálogo referencia revisão avaliada. Preservar histórico; IDs iguais não garantem equivalência semântica.

## Justificativa e consequências

Snapshots são reproduzíveis enquanto acessíveis; renomeação/transferência do repositório e mudanças semânticas exigem regras de identidade e compatibilidade. Definir chaves, migrações e política de atualização no RA-DOC-007 e RA-DOC-008. Não implementar atualização automática no MVP.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
