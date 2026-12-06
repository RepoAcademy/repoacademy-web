# ADR-0041 — Reprodução controlada de conteúdos audiovisuais externos

- Status: Aceito
- Data: 06/12/2026
- Aprovação: idealizador; recomendações aceitas para o MVP com YouTube primeiro.
- Referências: RF013, CA007, MVP04, UC003, UC005, RNF022–RNF027, RNF030, DES096–DES109; ADR-0011, ADR-0034, ADR-0035, ADR-0037.
- Refinamento parcial: prevalece sobre a proibição geral de frames dos ADR-0011/0034/0035 exclusivamente para o player controlado aqui descrito. Demais proteções permanecem vigentes.

## Contexto

Incluir videoaulas hospedadas externamente, sem hospedar, baixar para cache ou redistribuir vídeos pelo RepoAcademy. Manter SPA client-side e dados individuais locais.

## Alternativas

Link externo apenas: simples, mas interrompe a experiência. Iframe arbitrário do autor: risco inaceitável. Player HTML5 com URL direta: inadequado como solução geral para serviços de compartilhamento. Incorporação oficial por adaptador controlado: escolhida, inicialmente YouTube.

## Decisão

Aceitar referências declarativas de vídeo na aula, com provedor e URL validáveis. Implementar somente YouTube como provedor inicial do MVP, com player oficial incorporado e modo de privacidade aprimorada quando viável. Google Drive e OneDrive são candidatos a experimentos; não são compromisso de implementação nem valores suportados no contrato executável inicial. Inclusão futura depende de validação, revisão de compatibilidade e aprovação. Não antecipar adaptadores adicionais. Não exigir API key, OAuth, credenciais privadas ou backend próprio.

A aplicação interpreta formatos autorizados de URL, extrai ID de vídeo e constrói o destino de incorporação; não usa URL arbitrária como src, não aceita HTML/iframe do produtor. Validar por parser de URL, host exato, HTTPS, formato de caminho/ID e parâmetros permitidos; não propagar parâmetros arbitrários. Player somente após ação explícita com aviso de conexão externa; sem autoplay, thumbnail remota, prefetch ou consulta ao provedor antes da interação. Não enviar progresso, XP ou histórico ao provedor. Não baixar/armazenar arquivos de vídeo na aplicação nem incluí-los no backup. O provedor pode processar metadados técnicos e dados de interação; modo de privacidade aprimorada não significa anonimato.

CSP: testar frame-src https://www.youtube-nocookie.com; manter script-src restritivo, frame-ancestors none e bloqueio de demais frames. Testar referrerpolicy strict-origin-when-cross-origin no iframe em vez de relaxar globalmente no-referrer (compatibilidade YouTube/erro 153); aplicar permissões e isolamento mínimos compatíveis com reprodução oficial, acessibilidade e tela cheia. Não permitir scripts externos na origem da SPA por conveniência. Não adicionar domínios de Drive/OneDrive sem aprovação. Política final depende de testes e revisão no RA-DOC-011.

Player acessível com título, controles nativos e link alternativo seguro sempre disponível; legendas/velocidade/tela cheia conforme provedor. Falhas de reprodução não comprometem demais materiais nem dados; não prometer detectar todos os erros em iframe cross-origin. Sem monitoramento de tempo, retomada de vídeo ou conclusão automática; conclusão explícita mantém regras XP. Vídeo exclusivo pode constituir recurso educacional se referência válida e apoiada pelo provedor inicial; indisponibilidade posterior deve ser comunicada. SHA fixa somente referência, não bytes do vídeo externo. Curadoria verifica direito de uso e disponibilidade; não carregar provedor automaticamente na importação.

## Validação

POC-VID01/02 (YouTube público/não listado), 06 (mobile), 07 (privado/indisponível), 08 (CSP/isolamento), 09 (sem conexão prévia), 10 (sem login obrigatório). POC-VID03–05 exploratórios para Drive e OneDrive, sem obrigação de entrega. Verificar comportamento em navegadores reais e políticas do provedor. Nenhum teste realizado. Se a incorporação inicial não for viável, submeter revisão de escopo antes de declarar MVP concluído.

## Consequências

Aumenta superfície externa e dependência da disponibilidade do provedor; mantém custo próprio de hospedagem de vídeo nulo (não garante custo total zero nem ausência de publicidade). Contrato e limites finais em RA-DOC-007; testes em RA-DOC-010/011; riscos em RA-DOC-013. Preservar histórico dos ADRs anteriores.
