# ADR-0005 — Distribuição de conteúdos via GitHub REST e Raw com adaptadores

- Status: Aceito — estratégia inicial, sujeita à validação técnica na PoC.
- Data: 06/12/2026
- Fase: M0.6.2 — Motor de conteúdos e integração com GitHub.
- Referências: RF005, RF008–RF013, RF015, RF077, RNF001, RNF006, RNF008, RNF020–RNF027, RNF029–RNF030; MVP03–MVP04; UC003; DUC001–DUC002; DP010 (parcial); ADR-0001, ADR-0003 e ADR-0004.

## Contexto

A aplicação deve obter conteúdos educacionais de repositórios públicos do GitHub diretamente no navegador, sem backend próprio, credenciais privadas ou autenticação obrigatória. A estratégia de distribuição deve ser independente das regras de aprendizagem e evitar acoplamento a um único mecanismo de transporte. A REST API tem limite primário documentado de 60 requisições por hora por IP sem autenticação; Raw Content não possui uma cota numérica pública fixa equivalente identificada, mas está sujeito a restrições operacionais. Não assumir acesso ilimitado.

## Alternativas

| Alternativa | Avaliação |
|---|---|
| Somente REST API | Simples para metadados e arquivos pequenos, mas muitas chamadas podem consumir a cota. |
| REST + Raw | Permite usar REST para identificação e resolução de referências e Raw para arquivos, sem configuração de publicação adicional pelo autor. Escolha inicial. |
| Git Trees API | Pode complementar a inspeção estrutural; compartilha a cota REST. Avaliar quando necessário. |
| Snapshot ZIP/TAR | Reduz chamadas, mas exige transferência e processamento de arquivo completo, limites de segurança e verificação de CORS. Avaliar ZIP na PoC. |
| Pacotes em GitHub Releases | Distribuição compacta de recursos selecionados; exige publicação adicional e verificação de CORS, integridade e vínculo à versão. Avaliar na PoC. |
| GitHub Pages/CDN de terceiros | Alternativas futuras; exigem configuração ou dependência adicional e avaliação de políticas de uso. |
| GraphQL | Não adotar no MVP; requer autenticação. |

## Decisão

Adotar REST + Raw como estratégia inicial. REST será utilizado para identificação do repositório, metadados necessários e resolução de referências; Raw será utilizado preferencialmente para obter os arquivos educacionais. Não introduzir tokens privados no frontend ou proxies para contornar restrições.

O Content Engine deve depender de uma porta de acesso a conteúdos, definida a partir das necessidades reais de obtenção de recursos e resolução de origem/versão. O primeiro adaptador de produção será o de GitHub REST + Raw. O motor deverá receber recursos e metadados de origem por esse contrato, sem incorporar URLs ou detalhes de transporte nas regras de aprendizagem. Validação e interpretação permanecem independentes do transporte; todo conteúdo externo é não confiável.

Não implementar antecipadamente adaptadores alternativos, mecanismos automáticos de fallback, frameworks de plugins ou abstrações genéricas além das necessárias. ZIP e Releases são candidatos a experimentos isolados de viabilidade, não compromissos de suporte ao MVP. A interface técnica exata da porta será definida durante o projeto e implementação pertinentes.

## Justificativa e consequências

A abordagem mantém a arquitetura client-side e reduz chamadas REST por arquivo. Uma fronteira de acesso a conteúdos facilita testar com fontes controladas e avaliar mecanismos futuros sem reescrever as regras de aprendizagem. A disponibilidade, a latência e as restrições dos serviços externos continuam sendo riscos. Adaptadores adicionais podem exigir tratamento específico de segurança, versionamento, integridade e distribuição.

A política definitiva de identidade e versionamento (ADR-0007 proposto), o cache (ADR-0010 proposto), os formatos e a validação ainda dependem de aprovação. Este ADR não aprova os demais ADRs do bloco nem altera o escopo do MVP.

## Validação e revisão

Na PoC, verificar acesso REST e Raw diretamente pelo navegador, incluindo CORS, redirecionamentos, falhas de rede, cotas, quantidade de chamadas e transferência. Comparar, em experimentos delimitados, Raw, snapshot ZIP e assets de Releases quanto à viabilidade, tamanho, tempo de carregamento, memória e segurança. Verificar se o contrato de acesso permite substituir a fonte por uma implementação de teste sem modificar a validação ou as regras de aprendizagem. Preservar o estado local anterior em falhas de importação, conforme UC003.

Nenhum experimento foi executado nesta aprovação. Caso a estratégia se mostre inadequada, registrar uma proposta de revisão por ADR subsequente.

## Referências técnicas

- https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests
- https://github.blog/changelog/2025-05-08-updated-rate-limits-for-unauthenticated-requests/
- https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives
- https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
