# ADR-0009 — JSON Schema e validação compartilhada

- Status: Aceito
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos
- Referências: DCE008–DCE009; RF009–RF011, RF079, RN001, RN005, RNF006, RNF022–RNF024, RNF030, RNF046; UC003, UC016; DP002, DP011.

## Contexto

O motor de conteúdos deve interpretar repositórios educacionais independentes no navegador, preservando a compatibilidade, segurança, dados do estudante e restrições do MVP. A distribuição inicial REST + Raw e a fronteira de adaptadores estão definidas no ADR-0005.

## Alternativas consideradas

Validação manual duplicada: divergência e manutenção. Somente tipos TypeScript: não validam dados em runtime. Somente JSON Schema: não cobre todas as relações semânticas. Schema público mais regras compartilhadas: interoperabilidade e consistência.

## Decisão

Adotar JSON Schema Draft 2020-12 para o contrato público e núcleo reutilizável de validação pela aplicação e ferramentas de autoria. Verificar sintaxe, estrutura, compatibilidade, semântica, referências e segurança; erros compreensíveis. Usar schemas conhecidos e suportados, não confiar em schemas arbitrários indicados por conteúdo externo. Validar relações, unicidade de IDs no escopo, gabaritos, caminhos e limites antes do uso. Biblioteca de validação será selecionada no bloco de stack.

## Justificativa e consequências

Ferramenta de autoria e aplicação devem concordar sobre regras suportadas. Validação estrutural não certifica qualidade ou segurança total. Limites e regras exatas serão definidos na especificação e segurança. Ajv permanece candidato; não escolhido neste ADR.

## Validação e revisão

Aprovado pelo idealizador em 06/12/2026. Validação técnica ainda pendente da PoC e testes dos incrementos. Mudanças relevantes exigem novo registro de decisão; preservar o histórico.
