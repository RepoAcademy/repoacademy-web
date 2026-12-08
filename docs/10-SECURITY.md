# RA-DOC-011 — Segurança

| Campo | Valor |
|---|---|
| Versão documental | 1.0.0 |
| Data | 07/12/2026 |
| Estado | Aprovado integralmente pelo idealizador; M0.11.1–M0.11.9 concluídos |

## 1. Objetivo e escopo

Planejar segurança incrementalmente, sem pressa ou redundância, preservando a arquitetura client-side do MVP, sem backend próprio, login obrigatório, sincronização ou ranking público. Referências: RA-DOC-003/006 v1.1.0, RA-DOC-007/008/010 v1.0.0, ADR-0034–0041 (em especial 0034/0035/0037/0039/0041). RNF022–036, CA032–034 e AMVP016. Nenhum controle implementado ou validado nesta fase.

## 2. Blocos

### 2.1. M0.11.1 — Fundamentos, ativos e fronteiras de confiança (aprovado em 07/12/2026)

Tríade CIA: confidencialidade (impedir acesso/divulgação indevida), integridade (evitar alteração, corrupção e inconsistência), disponibilidade (recursos utilizáveis e recuperação). Integridade especialmente relevante para histórico e confiabilidade dos conteúdos, sem reduzir os demais objetivos.

#### Princípios

| ID | Princípio | Aplicação |
|---|---|---|
| PSE001 | Security by Design | Considerar segurança desde o planejamento |
| PSE002 | Secure by Default | Configurações restritivas por padrão |
| PSE003 | Defesa em profundidade | Combinar múltiplas camadas de proteção |
| PSE004 | Privilégio mínimo | Conceder somente permissões necessárias |
| PSE005 | Validação explícita | Não confiar automaticamente em dados externos |
| PSE006 | Minimização de dados | Evitar coleta e armazenamento desnecessários |
| PSE007 | Falha segura | Rejeitar operações inseguras sem corromper dados |
| PSE008 | Separação de responsabilidades | Isolar conteúdo, aplicação e aprendizagem |
| PSE009 | Simplicidade | Evitar mecanismos complexos sem justificativa |
| PSE010 | Verificabilidade | Associar controles a testes e evidências |
| PSE011 | Transparência | Comunicar riscos e limitações ao estudante |
| PSE012 | Melhoria contínua | Revisar ameaças e controles durante a evolução |

Defesa em profundidade: origem/transporte (GitHub autorizado, HTTPS, SHA fixado), limites de tamanho/quantidade/complexidade, JSON Schema, semântica/referências, sanitização, componentes controlados, CSP/cabeçalhos e persistência transacional/invariantes. Curadoria não substitui validação; preservar rejeição normativa quando aplicável, não sanitizar para tornar válido um documento proibido. ADR-0041 é exceção estrita para player YouTube controlado.

#### Inventário de ativos

| ID | Ativo | Prioridade inicial |
|---|---|---|
| AST001 | Código-fonte da aplicação | Crítica |
| AST002 | Build distribuído ao navegador | Crítica |
| AST003 | Especificação RACS e schemas | Crítica |
| AST004 | Catálogo oficial | Alta |
| AST005 | Conteúdos educacionais | Alta |
| AST006 | Biblioteca individual | Alta |
| AST007 | Progresso de aprendizagem | Crítica |
| AST008 | Histórico de exercícios | Alta |
| AST009 | Estados e agendamentos FSRS | Crítica |
| AST010 | Histórico de revisões | Crítica |
| AST011 | Eventos de XP | Alta |
| AST012 | Arquivos de backup | Crítica |
| AST013 | Preferências do estudante | Média |
| AST014 | Cache de conteúdos | Média |
| AST015 | Conta e permissões dos mantenedores | Crítica |
| AST016 | Pipeline de integração contínua | Crítica |
| AST017 | Dependências de software | Crítica |
| AST018 | Ambiente de publicação e domínio | Crítica |
| AST019 | Documentação e decisões de engenharia | Alta |

Prioridade de proteção, não severidade definitiva de risco. Classificação CIA inicial:

| Ativo | Confidencialidade | Integridade | Disponibilidade |
|---|---|---|---|
| Código público | Baixa | Crítica | Alta |
| Build | Baixa | Crítica | Alta |
| RACS | Baixa | Crítica | Alta |
| Catálogo | Baixa | Alta | Alta |
| Progresso | Alta | Crítica | Alta |
| Histórico FSRS | Alta | Crítica | Alta |
| XP | Média | Alta | Média |
| Backup | Alta | Crítica | Crítica |
| Cache | Baixa | Alta | Média |
| Credenciais dos mantenedores | Crítica | Crítica | Alta |

#### Zonas e fronteiras

| ID | Zona | Política |
|---|---|---|
| ZCF001 | Código confiável da aplicação | Protegido por revisão, build e publicação |
| ZCF002 | Conteúdos externos | Não confiáveis por padrão |
| ZCF003 | Dados individuais locais | Protegidos, mas sujeitos à validação |
| ZCF004 | Arquivos importados | Não confiáveis por padrão |
| ZCF005 | Serviços externos | Interações limitadas e controladas |
| ZCF006 | Infraestrutura de desenvolvimento | Acesso restrito e auditável |

| ID | Fronteira | Controle principal |
|---|---|---|
| FCT001 | GitHub → aplicação | Validação de origem, revisão e conteúdo |
| FCT002 | Conteúdo → renderização | Sanitização e componentes controlados |
| FCT003 | Aplicação → armazenamento | Transações e invariantes |
| FCT004 | Arquivo de backup → aplicação | Validação integral |
| FCT005 | Aplicação → arquivo exportado | Exportação explícita e avisos |
| FCT006 | Aplicação → YouTube | Interação explícita e player autorizado |
| FCT007 | Colaborador → repositório | Permissões, revisão e PR |
| FCT008 | Dependências → build | Revisão e controle de versões |
| FCT009 | CI/CD → produção | Quality Gates e autorização |
| FCT010 | Aba → estado compartilhado | Controle transacional de concorrência |

Vista conceitual:

```mermaid
flowchart TD
    GH[GitHub: dados externos] --> CE[Motor de conteúdos e validação RACS]
    V[Vercel: build] --> UI[Interface React e renderização controlada]
    CE --> UI
    UI --> D[Domínio de aprendizagem]
    D --> DB[(IndexedDB)]
    UI --> LS[(LocalStorage)]
    DB --> B[Arquivo de backup]
    B --> D
    UI -->|Ação explícita| Y[Player YouTube em contexto externo]
```

Separação modular e armazenamento na mesma origem não constituem isolamento de segurança. Serviços externos possuem confiança limitada à função, não autorização geral sobre dados. Player conforme ADR-0041.

Responsabilidades: RepoAcademy (validação, renderização, persistência, falhas); estudante (preservação de backup e segurança do dispositivo); autor (qualidade, direitos, manutenção); mantenedor (revisão, dependências, curadoria, publicação); GitHub (hospedagem); Vercel (distribuição); YouTube (serviço audiovisual); navegador (isolamento de origens/armazenamento). Limitações: dispositivo comprometido e script malicioso na origem podem expor dados; armazenamento pode ser apagado; backup JSON inicialmente sem criptografia; estudante pode alterar seus dados; serviços podem falhar. XP não certifica domínio nem é mecanismo competitivo resistente à adulteração. Rever modelo em autenticação, sincronização ou ranking futuro.

#### Decisões

| ID | Decisão aprovada |
|---|---|
| DSE001 | Adotar os 12 princípios PSE de segurança. |
| DSE002 | Utilizar a tríade CIA como referência para proteção dos ativos. |
| DSE003 | Manter inventário incremental de ativos AST. |
| DSE004 | Classificar ativos conforme seu valor e necessidade de proteção. |
| DSE005 | Estabelecer zonas de confiança explícitas. |
| DSE006 | Documentar as fronteiras de confiança FCT. |
| DSE007 | Tratar conteúdos externos e arquivos importados como não confiáveis. |
| DSE008 | Não considerar curadoria como substituta da validação técnica. |
| DSE009 | Adotar defesa em profundidade. |
| DSE010 | Preservar a arquitetura client-side aprovada. |
| DSE011 | Definir responsabilidades e limitações de segurança. |
| DSE012 | Revisar o modelo de segurança quando houver alterações relevantes na arquitetura. |
| DSE013 | Associar controles de segurança a requisitos e evidências de testes. |
| DSE014 | Não declarar segurança efetiva antes da validação técnica. |

### 2.2. M0.11.2 — Modelagem de ameaças (aprovado em 07/12/2026)

STRIDE como metodologia principal: S falsificação de identidade (autenticidade), T adulteração (integridade), R repúdio (não repúdio), I divulgação indevida (confidencialidade), D negação de serviço (disponibilidade), E elevação de privilégios (autorização). Alternativas: PASTA mais complexa inicialmente; LINDDUN complementar à privacidade; análise informal sujeita a lacunas. Complementar com privacidade e falhas operacionais; Markdown, diagramas e IDs, sem ferramenta especializada inicialmente. Referências metodológicas: Microsoft STRIDE e OWASP Threat Modeling. Processo iterativo: o que construímos (ativos, fluxos, fronteiras), o que pode dar errado, o que faremos, e como verificaremos. Ameaça potencial não equivale a vulnerabilidade comprovada.

#### Agentes ATM

| ID | Agente | Capacidade potencial |
|---|---|---|
| ATM001 | Autor de conteúdo malicioso | Publicar recursos educacionais perigosos |
| ATM002 | Operador de serviço externo comprometido | Distribuir respostas adulteradas |
| ATM003 | Atacante externo | Explorar vulnerabilidades da aplicação |
| ATM004 | Colaborador comprometido ou mal-intencionado | Alterar código, catálogo ou configuração |
| ATM005 | Dependência comprometida | Introduzir código malicioso no build |
| ATM006 | Pessoa com acesso ao dispositivo | Consultar ou modificar dados locais |
| ATM007 | Operador não autorizado da infraestrutura | Comprometer a distribuição da aplicação |

Considerar também erros de implementação, rede, armazenamento e erros humanos, sem confundi-los com ataques intencionais.

#### Matriz qualitativa

Probabilidade P: 1 baixa (condições pouco prováveis), 2 moderada (condições específicas), 3 alta (exposição relevante/condições comuns), 4 muito alta (condições frequentemente presentes). Impacto I: 1 baixo (limitado), 2 moderado (prejuízo recuperável), 3 alto (exposição relevante/fluxo essencial), 4 crítico (comprometimento amplo, perda grave ou corrupção). R=P×I; 1–3 baixo, 4–7 moderado, 8–11 alto, 12–16 crítico. Escala ordinal para priorização, não probabilidade estatística. Reutilizar no RA-DOC-013 mediante consolidação; requisitos obrigatórios e ameaças graves não ignorados por pontuação. Risco inerente antes de controles; residual reavaliado após implementação e evidências, não presumir redução.

#### Catálogo AME inicial

Classificação principal para organização, permitindo categorias relacionadas. Riscos inerentes preliminares, P/I individuais ainda não atribuídos salvo exemplo AME029; detalhar vínculos ATM/AST/FCT, controles, testes, justificativas e risco residual incrementalmente.

##### S — Spoofing

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME001 | Repositório malicioso apresentado como conteúdo oficial | Alto |
| AME002 | Origem externa apresentada como provedor autorizado | Alto |
| AME003 | Falsificação de identidade de conteúdo educacional | Alto |
| AME004 | Comprometimento de conta de mantenedor | Crítico |

Controles principais planejados: Identidade estável, SHA fixado, validação de origem, HTTPS, proteção de contas e catálogo controlado.

##### T — Tampering

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME005 | Adulteração de manifesto ou recurso educacional | Alto |
| AME006 | Alteração indevida do catálogo oficial | Crítico |
| AME007 | Backup malformado ou adulterado | Alto |
| AME008 | Corrupção de registros de aprendizagem | Crítico |
| AME009 | Duplicação indevida de recompensas | Alto |
| AME010 | Sobrescrita de dados por operações concorrentes | Crítico |
| AME011 | Adulteração do build da aplicação | Crítico |

Controles principais planejados: Validação RACS, invariantes, transações, idempotência, validação de backup e revisão do pipeline. SHA fixa revisão, não comprova segurança.

##### R — Repudiation

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME012 | Alterações de software sem rastreabilidade | Alto |
| AME013 | Alterações do catálogo sem histórico verificável | Alto |
| AME014 | Impossibilidade de identificar a origem de registros de XP | Moderado |

Controles principais planejados: Histórico Git, commits, PRs, identificação de eventos e rastreabilidade; sem auditoria remota dos estudantes ou prova criptográfica de não repúdio local.

##### I — Information Disclosure

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME015 | Exposição de dados locais por scripts maliciosos | Crítico |
| AME016 | Envio indevido de progresso a serviços externos | Crítico |
| AME017 | Exposição de credenciais privadas no frontend | Crítico |
| AME018 | Rastreamento externo sem interação do estudante | Alto |
| AME019 | Divulgação indevida de arquivos de backup | Alto |
| AME020 | Exposição de dados em logs e evidências de testes | Alto |
| AME021 | Acesso indevido ao armazenamento por pessoa com acesso ao dispositivo | Alto |

Controles principais planejados: CSP, sanitização, minimização, ausência de telemetria, comunicação controlada e avisos de backup.

##### D — Denial of Service

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME022 | Conteúdo excessivamente grande ou complexo | Alto |
| AME023 | Esgotamento de memória durante importação | Alto |
| AME024 | Esgotamento da quota de armazenamento | Alto |
| AME025 | Indisponibilidade ou limitação de requisições GitHub | Alto |
| AME026 | Bloqueio da interface por processamento excessivo | Alto |
| AME027 | Indisponibilidade de serviço audiovisual | Moderado |
| AME028 | Perda integral do armazenamento local | Crítico |

Controles principais planejados: Limites, cancelamento, timeout, cache, rollback, medições e exportação de backups.

##### E — Elevation of Privilege

| ID | Ameaça | Risco inicial |
|---|---|---|
| AME029 | Execução de JavaScript originado de conteúdo educacional | Crítico |
| AME030 | Carregamento de recursos externos não autorizados | Alto |
| AME031 | Incorporação de iframe arbitrário | Alto |
| AME032 | Dependência comprometida executando código com privilégios da aplicação | Crítico |
| AME033 | Workflow de CI com permissões excessivas | Crítico |
| AME034 | Publicação não autorizada em produção | Crítico |

Controles principais planejados: Formatos restritos, componentes confiáveis, CSP, revisão de dependências, privilégio mínimo e promoção explícita.

AME029 exemplo: ATM001; E principal, T/I relacionados; FCT002; AST002/007–013; P3 × I4 = 12 crítico. Conteúdo externo → renderização inadequada → execução indevida → acesso/adulteração/comunicação indevida. Mitigar com validação RACS/rejeição, sanitização defensiva, componentes controlados e CSP. RNF022–024, CA032, AMVP016, ADR-0034/0035, TRC025/026 e HVA03. Residual pendente de evidência.

Tratamento: evitar (formatos executáveis proibidos), mitigar (CSP, validação, transações), compartilhar/transferir responsabilidades específicas (provedores, sem transferir responsabilidade integral), aceitar limitações documentadas. Residuais previstos: dispositivo comprometido (informar limites), perda de armazenamento (backup), backup sem criptografia (avisos), indisponibilidade externa (cache/falhas), adulteração voluntária do XP próprio (caráter individual), vulnerabilidades desconhecidas (revisão/incidentes). Não representam aceitação definitiva de riscos residuais ainda não avaliados.

| ID | Decisão aprovada |
|---|---|
| DSE015 | Adotar STRIDE como metodologia principal de modelagem de ameaças. |
| DSE016 | Complementar STRIDE com análise de privacidade e falhas operacionais. |
| DSE017 | Manter inventário dos agentes de ameaça ATM. |
| DSE018 | Manter catálogo incremental de ameaças AME. |
| DSE019 | Associar ameaças aos ativos e fronteiras de confiança. |
| DSE020 | Adotar matriz qualitativa de probabilidade e impacto 4 × 4. |
| DSE021 | Diferenciar risco inerente de risco residual. |
| DSE022 | Definir estratégias explícitas de tratamento. |
| DSE023 | Priorizar ameaças críticas e altas. |
| DSE024 | Associar ameaças a requisitos, controles, testes e evidências. |
| DSE025 | Não considerar controles planejados como controles efetivamente validados. |
| DSE026 | Revisar a modelagem quando houver alterações relevantes na aplicação. |
| DSE027 | Transferir riscos relevantes ao RA-DOC-013 sem duplicar registros desnecessariamente. |
| DSE028 | Preservar os critérios de bloqueio definidos nos Quality Gates. |

34 AME (S4/T7/R3/I7/D7/E6), 7 ATM e 14 DSE adicionais. Preservar Quality Gates. Pendência explícita de rastreabilidade: RA-DOC-010 v1.0.0 consolida HVA01–09, mas RA-DOC-006 v1.1.0 também define HVA10/POC-VID01–10 (ADR-0041). Corrigir de forma explícita em revisão documental autorizada, sem alterar silenciosamente documento aprovado. Nenhum controle ou vulnerabilidade comprovado por testes; detalhar P/I, controles e vínculos nos blocos seguintes e RA-DOC-013.

### 2.3. M0.11.3 — Segurança da importação e dos conteúdos RACS (aprovado em 07/12/2026)

Referências: RA-DOC-007/008/010 v1.0.0; ADR-0034/0036/0041; FCT001–003. Não redefinir a RACS. Fluxo: validar origem, resolver identidade/SHA, obter manifesto, verificar compatibilidade, estrutura/semântica/referências, recursos/limites, concluir verificações obrigatórias, apresentar prévia, confirmação explícita, transação IndexedDB e ativação. Falha impeditiva preserva estado válido. Adaptador de origem obtém recursos; Content Engine coordena validação estrutural, semântica, referencial e de recursos; caso de uso coordena preparação/confirmação, persistência transacional e apresentação. Conteúdo não controla execução, persistência ou regras de aprendizagem.

Identidade: provider github + repositoryId obtido externamente + contentId contextualizado; SnapshotKey acrescenta commitSha. Fork independente, renomeação/transferência exige verificar identidade real (PoC), branch atualizada não altera snapshot, mesmo ID em outra origem distinto, conflito versão/SHA conforme contrato. Catálogo não dispensa validação. SHA não certifica qualidade/segurança.

Caminhos: relativos à raiz, case-sensitive, ASCII conforme RA-DOC-007; até 512 caracteres/20 segmentos; rejeitar absoluto, segmento vazio, . ou .., barra invertida, espaço, controle, percent encoding, query/fragmento e URL arbitrária como caminho. Construir destinos HTTPS GitHub no adaptador a partir de origem verificada, revisão fixada e caminho validado; rejeitar redirecionamento inesperado, sem credenciais privadas no frontend. Validar comportamento de redirecionamentos/renomeações/transferências em PoC; sem acesso automático a links externos.

VAL01–VAL07 preservados, responsabilidades não sequência rígida. JSON UTF-8, rejeitar chaves duplicadas antes da perda de informação, tipo/campo incompatível e desconhecido, sem coerção, mutação, remoção ou defaults. Ajv strict Standalone compilado no build a partir de schemas oficiais; registro de versões explícito, sem carregar/compilar schema arbitrário. Limites antes/durante processamento, parser concreto a selecionar após experimentação; nenhuma dependência nova. Verificar relações, pertencimento e referências. Markdown conforme perfil RACS, código como texto; sem HTML/CSS/JS executável, SVG externo, MDX ou frames arbitrários. PNG/JPEG/WebP estático, imagens declaradas, bytes/formato/estrutura/dimensões validados antes de apresentação; verificar dimensões antes de decodificação custosa. YouTube declarativo conforme ADR-0041; PDF/áudio por links. Obter todo JSON/Markdown obrigatório; bytes de imagens seletivos somente quando verificações obrigatórias já satisfeitas; autoria verifica todos recursos locais.

Limites simultâneos experimentais: manifesto 256 KiB, JSON 2 MiB, Markdown 512 KiB, imagem 5 MiB, total local 50 MiB, JSON 32 níveis, 50 cursos/50 trilhas/100 módulos/1000 aulas/10000 questões/10000 flashcards/500 imagens/1000 vídeos/10000 recursos locais referenciados/200 diagnósticos por repositório ou execução conforme contrato, 4 downloads simultâneos. Imagem 4096 px por dimensão e 8388608 pixels, buffer RGBA ilustrativo 32 MiB no máximo dimensional, não limite real de memória. Demais limites RACS aplicáveis. Contar bytes efetivos, não confiar somente em Content-Length; interromper acima do limite, orçamento agregado, profundidade, cancelamento, timeout e concorrência; limite de diagnósticos não autoriza sucesso. Valores a validar; formalização de contagem, gramática e orçamento de processamento pendentes.

Staging temporário limitado, sem inclusão ativa; proteger recursos em operação, confirmar condições e geração dentro da transação, rede fora de transação de escrita, preservar histórico e referências, limpar staging conforme RA-DOC-008. Cache por snapshot/recurso e versão de validador; revalidar/recuperar ou descartar incompatível/corrompido; ausência de recursos obrigatórios não autoriza sucesso; liberar cache recuperável em quota sem apagar dados individuais. valid permite prosseguir à confirmação após verificações obrigatórias; invalid violação demonstrada, unsupported versão/recurso não suportado, incomplete verificações obrigatórias não concluídas sem violação impeditiva demonstrada. Precedência de causas simultâneas pendente de formalização. Não confirmar parcial.

#### Controles CSE

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE001 | Validação de origem e identidade | AME001–003 |
| CSE002 | Fixação de revisão por SHA | AME003, AME005 |
| CSE003 | Construção controlada de destinos | AME002, AME030 |
| CSE004 | Validação restritiva de JSON | AME005, AME029 |
| CSE005 | Verificação semântica e referencial | AME003, AME005 |
| CSE006 | Validação de formatos educacionais | AME015, AME029–031 |
| CSE007 | Validação de imagens | AME022–023, AME029–030 |
| CSE008 | Limites de bytes e complexidade | AME022–023, AME026 |
| CSE009 | Controle de concorrência e interrupções | AME025–026 |
| CSE010 | Staging e confirmação transacional | AME008, AME010, AME024 |
| CSE011 | Validação e recuperação do cache | AME005, AME024–025 |
| CSE012 | Diagnósticos e rejeição segura | AME005, AME022, AME029 |

#### Refinamento de riscos inerentes (qualitativo)

| Ameaça | P | I | R |
|---|---:|---:|---|
| AME001 | 2 | 4 | 8 Alto |
| AME005 | 3 | 3 | 9 Alto |
| AME022 | 3 | 3 | 9 Alto |
| AME023 | 3 | 3 | 9 Alto |
| AME024 | 3 | 3 | 9 Alto |
| AME025 | 3 | 3 | 9 Alto |
| AME029 | 3 | 4 | 12 Crítico |

Exposição a repositórios públicos/arquivos externos e recursos limitados; impactos sobre dados/disponibilidade/fluxos essenciais. Residual pendente de evidência.

#### Verificação planejada

Caminhos CONF011/TRC021–023; JSON CONF014–015/TRC001–010; semântica/referências CONF009–010/020/TRC011–020; executável CONF019/TRC024–026; imagens CONF012/TRC029–030; vídeo CONF007/016/TRC031–035; limites/falhas CONF017–018/TRC038–040; catálogo TRC043–048; memória HVA04/POC-DM09; quota POC-DM10; atomicidade HVA05/TDM pertinentes. Fixtures controladas, sem executar código de autores.

| ID | Decisão aprovada |
|---|---|
| DSE029 | Manter a RACS como contrato oficial da importação. |
| DSE030 | Determinar a identidade técnica por meio do adaptador de origem. |
| DSE031 | Vincular os recursos educacionais à revisão fixada. |
| DSE032 | Construir destinos externos exclusivamente por adaptadores controlados. |
| DSE033 | Preservar a gramática restritiva de caminhos. |
| DSE034 | Validar JSON sem coerção, mutação ou schemas externos arbitrários. |
| DSE035 | Detectar codificação inválida e chaves duplicadas antes da perda de informação. |
| DSE036 | Validar formatos e características reais dos recursos educacionais. |
| DSE037 | Aplicar limites simultâneos antes e durante o processamento. |
| DSE038 | Permitir interrupção segura de operações de importação. |
| DSE039 | Preservar staging temporário e confirmação transacional. |
| DSE040 | Verificar compatibilidade e integridade dos recursos em cache. |
| DSE041 | Preservar resultados normativos e impedir sucesso falso. |
| DSE042 | Introduzir controles CSE rastreáveis às ameaças e evidências existentes. |

14 DSE adicionais, 42 acumuladas; 12 CSE. Limites, parsing, orçamento, adaptadores e risco residual pendentes de validação técnica. Pendência HVA10 preservada. Sem novo ADR, dependência ou implementação.

### 2.4. M0.11.4 — Segurança do navegador, CSP e renderização (aprovado em 07/12/2026)

Referências: ADR-0034/0035/0041, RA-DOC-007/010 v1.0.0, RNF022–027, CA032/033, AMVP016, FCT002/003/006. XSS armazenado, refletido e DOM-based podem se sobrepor; código indevido na origem pode ler, alterar ou excluir dados. SOP restringe interações entre origens (esquema, host, porta); CORS autoriza acessos específicos, não impede necessariamente envio de requisições; CSP restringe recursos/comportamentos, não substitui validação. Development, Preview e Production em origens distintas não compartilham automaticamente armazenamento.

Renderização: parser → validação do perfil RACS → transformações autorizadas → sanitização defensiva por allowlist → componentes React confiáveis → DOM sob CSP. Preservar react-markdown, remark-gfm, rehype-sanitize. Não interpretar HTML arbitrário, atributos de eventos, estilos/formulários/componentes do autor; código como texto, imagens via componente controlado, links HTTPS validados. Distinguir validação, escaping contextual e sanitização; não converter silenciosamente documento proibido em válido. Restringir dangerouslySetInnerHTML, innerHTML, outerHTML e iframe.srcdoc com dados externos; não usar document.write, eval ou new Function para interpretar conteúdo. Exceções justificadas, revisadas e aprovadas. React não substitui controle de URLs e propriedades. URLs Blob somente de imagens validadas, geridas e revogadas quando não mais necessárias.

#### CSP candidata para PoC

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' blob:; connect-src 'self' https://api.github.com https://raw.githubusercontent.com; font-src 'self'; object-src 'none'; frame-src https://www.youtube-nocookie.com; frame-ancestors 'none'; base-uri 'none'; form-action 'none';
```

Política inicial ADR-0035 refinada exclusivamente pela exceção ADR-0041; frame-src controla frames carregados, frame-ancestors controla incorporação da SPA; default-src é fallback apenas para diretivas aplicáveis. Não habilitar unsafe-inline/unsafe-eval para scripts, curingas genéricos, CDNs ou frames não autorizados. Permissão CSP não é autorização do domínio nem garantia de carregamento; política self não impede código malicioso distribuído na própria origem. Validar Ajv Standalone, objetos locais, redirecionamentos, build/preview e Aurora Liquid Glass: CSS confiável, CSS Modules/tokens, gradientes, transparência, blur, temas, animações, SVG próprio, estilos dinâmicos Radix. Investigar e adaptar implementação/componente antes de propor exceção mínima justificada; não relaxar globalmente por conveniência.

Cabeçalhos: CSP, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy no-referrer, Permissions-Policy restritiva (câmera, microfone, geolocalização, USB, Bluetooth quando suportado, pagamentos bloqueados; fullscreen somente conforme necessidade aprovada), HSTS após validação de domínio/HTTPS, sem definir preload/includeSubDomains prematuramente. Configuração concreta e suporte de navegadores pendentes.

Player: somente YouTube inicialmente, contexto externo controlado, URL construída pelo adaptador, ação explícita com aviso, sem autoplay, thumbnail remota ou prefetch, sem transmissão de progresso, título acessível e link alternativo sempre disponível. Avaliar sandbox e permissões mínimas compatíveis, sem prometer isolamento absoluto. Testar referrerpolicy strict-origin-when-cross-origin especificamente no iframe, preservar no-referrer global; modo de privacidade aprimorada não garante anonimato. Não adicionar outros provedores sem aprovação. Links externos HTTPS por ação explícita, indicação de saída, nova aba noopener noreferrer, sem preview/prefetch automático, validade sintática não garante segurança do destino.

#### Controles CSE

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE013 | Renderização por componentes confiáveis | AME015, AME029 |
| CSE014 | Sanitização baseada em permissões explícitas | AME015, AME029–031 |
| CSE015 | Restrição de APIs de execução e inserção de HTML | AME029 |
| CSE016 | Content Security Policy restritiva | AME015–016, AME029–031 |
| CSE017 | Cabeçalhos HTTP complementares | AME002, AME015, AME031 |
| CSE018 | Restrição de capacidades do navegador | AME015, AME018, AME029 |
| CSE019 | Navegação externa controlada | AME002, AME018, AME030 |
| CSE020 | Isolamento e permissões do player | AME016, AME018, AME030–031 |
| CSE021 | Controle do ciclo de vida de URLs Blob | AME023, AME030 |
| CSE022 | Verificação das proteções no build publicado | AME015, AME029–031 |

#### Refinamentos qualitativos

| Ameaça | P | I | R |
|---|---:|---:|---|
| AME015 | 3 | 4 | 12 Crítico |
| AME016 | 3 | 4 | 12 Crítico |
| AME018 | 3 | 3 | 9 Alto |
| AME029 | 3 | 4 | 12 Crítico |
| AME030 | 3 | 3 | 9 Alto |
| AME031 | 3 | 3 | 9 Alto |

Residual pendente de validação. Verificação: rejeitar executável e protocolo proibido, código textual sem execução, bloquear scripts/frames/imagens não autorizados e incorporação da SPA, zero conexão com provedor antes de ação explícita, player controlado após ação, build e Aurora funcionais sob CSP, sem envio automático de dados individuais. Fixtures controladas e ambiente real Vercel; CONF007/016/019, TRC024–035, HVA03/08/10, POC-VID08/09. Pendência documental HVA10 preservada.

| ID | Decisão aprovada |
|---|---|
| DSE043 | Preservar defesa em profundidade contra XSS. |
| DSE044 | Utilizar componentes confiáveis para renderização. |
| DSE045 | Adotar sanitização baseada em permissões explícitas. |
| DSE046 | Restringir APIs de execução dinâmica e inserção insegura de HTML. |
| DSE047 | Preservar a separação entre dados educacionais e código executável. |
| DSE048 | Adotar CSP restritiva como camada complementar de proteção. |
| DSE049 | Não habilitar unsafe-inline ou unsafe-eval para scripts. |
| DSE050 | Validar a compatibilidade do design com a CSP antes de propor exceções. |
| DSE051 | Aplicar cabeçalhos HTTP complementares de segurança. |
| DSE052 | Restringir capacidades desnecessárias do navegador. |
| DSE053 | Preservar navegação externa controlada e explícita. |
| DSE054 | Restringir a incorporação de vídeos ao provedor aprovado. |
| DSE055 | Validar permissões, isolamento e política de referrer do player. |
| DSE056 | Verificar os controles de segurança no build efetivamente publicado. |

14 DSE adicionais, 56 acumuladas; 10 CSE adicionais, 22 acumulados. CSP, sandbox, permissões, HSTS e compatibilidade Radix/YouTube dependem de PoC. Nenhuma configuração, controle ou teste implementado/executado. Sem novo ADR/dependência.

### 2.5. M0.11.5 — Privacidade, persistência e backups (aprovado em 07/12/2026)

Referências: RA-DOC-003/008/010, ADR-0018/0019/0037, FCT003–005/010, RF067–071/075, RNF025–029/031–036, CA033/034. Privacy by Design/Default, minimização, limitação de finalidade, transparência e controle pelo estudante. Sem coleta de nome, e-mail, CPF, localização ou senha para utilizar o MVP; sem identificador persistente de rastreamento, analytics, telemetria remota própria ou publicidade própria. Dados individuais locais. Vercel distribui aplicação, GitHub fornece conteúdos, YouTube fornece vídeo somente após ação explícita; serviços externos podem receber IP, dados HTTP e metadados técnicos (GitHub: recursos consultados; YouTube: interações), sem envio automático de registros de aprendizagem. Verificar práticas e retenção reais dos provedores antes de publicação; não afirmar ausência de tratamento de dados pessoais por inexistência de backend próprio.

#### Classificação de dados

| ID | Categoria | Exemplos |
|---|---|---|
| CLD001 | Público | Código-fonte, especificação e catálogo |
| CLD002 | Técnico e operacional | Cache, versões e controles de consistência |
| CLD003 | Individual e privado | Progresso, respostas, XP e histórico FSRS |
| CLD004 | Restrito | Credenciais de mantenedores e permissões administrativas |

Backup recebe proteção equivalente aos dados que contém; classificação interna não equivale a dado pessoal sensível na definição jurídica. IndexedDB para dados estruturados e cache, LocalStorage para preferências específicas do dispositivo, isolamento por origem não é cofre de segurança. Transações, índices únicos, invariantes, recordVersion, dataRevision e dataGenerationId protegem consistência, não adulteração arbitrária. Scripts da própria origem, extensões suficientemente privilegiadas, dispositivo comprometido, usuário com acesso e remoção pelo navegador são limitações. Sem criptografia própria de IndexedDB/RABF no MVP conforme ADR-0037. Chave acessível ao JS não resolve comprometimento da origem; senha poderia proteger repouso, mas traz gestão/recuperação. Backup criptografado opcional é evolução candidata, não compromisso. Priorizar execução segura, integridade, minimização e transparência.

RABF JSON UTF-8 lógico versionado, independente de schema físico; incluir referências, biblioteca, progresso/posição, sessões/rascunhos/tentativas, estados/históricos/configurações FSRS, XP e preferências portáveis quando existentes; excluir cache, staging, mídia externa, credenciais, geração/controles exclusivamente locais, preferências do dispositivo e derivados reconstruíveis. Limites experimentais 50 MiB, JSON 32 níveis, 200 diagnósticos, sem compressão/criptografia própria; coerência exportação/restauração, não disponibilizar como restaurável se fora dos limites. Validar integralmente antes de alterações: tamanho, UTF-8, formato/versão, estrutura, referências, invariantes. Somente valid prossegue. Prévia, oferecer exportação prévia, confirmação explícita, conferir geração/revisão na transação e reconfirmar se dados alterados. Substituição integral sem mesclagem; commit atômico, rollback em falhas, nova geração invalida escritas antigas. Reconstruir cópias auxiliares pós-commit conforme modelo, sem falsear falha da restauração confirmada. Origem indisponível não elimina histórico internamente válido. RABF sem assinatura/autenticação; validade lógica não prova autoria nem aprendizagem. XP individual não certifica desempenho competitivo.

Separar remoção da biblioteca (preserva histórico), limpeza de cache (recuperável), restauração (substituição confirmada), exclusão individual (escopo explícito, confirmação e possibilidade de exportação), limpeza pelo navegador (pode apagar origem). Não prometer eliminação física irrecuperável ou recuperação sem backup. Preservar dados em migrações compatíveis; avisar sobre backup não criptografado, armazenamento local, quota e risco de perda; não apagar aprendizagem automaticamente.

#### Privacidade e avaliação legal pré-release

Referência: Lei 13.709/2018, arts. 6, 9, 18, 37, 46 e 48, orientações ANPD. Elaborar inventário de dados, registro de operações de tratamento (finalidade/fluxo/responsáveis), aviso de privacidade, canal de contato, política de incidentes e avaliação de provedores. Determinar aplicabilidade, responsabilidades, bases legais, direitos dos titulares, eventual público infantojuvenil e transferências internacionais antes de lançamento. Guia ANPD de segurança para agentes de pequeno porte como orientação, sem presumir enquadramento. Não constitui conclusão jurídica ou certificação.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes

#### Controles CSE

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE023 | Minimização de dados | AME016, AME018 |
| CSE024 | Ausência de telemetria remota própria | AME016, AME018 |
| CSE025 | Comunicação externa sem dados individuais | AME016 |
| CSE026 | Separação entre dados individuais e cache | AME008, AME024, AME028 |
| CSE027 | Controle transacional de concorrência | AME008–010 |
| CSE028 | Validação integral de backups | AME007–008 |
| CSE029 | Restauração atômica e confirmação explícita | AME007–008, AME010 |
| CSE030 | Proteção do histórico durante migrações | AME008, AME028 |
| CSE031 | Exclusão confirmada e delimitada | AME008, AME028 |
| CSE032 | Avisos sobre sensibilidade dos backups | AME019, AME021 |
| CSE033 | Recuperação e orientação de armazenamento | AME024, AME028 |
| CSE034 | Documentação de privacidade e minimização de evidências | AME016, AME018–021 |

#### Refinamento qualitativo

| Ameaça | P | I | R |
|---|---:|---:|---|
| AME007 | 3 | 3 | 9 Alto |
| AME008 | 3 | 4 | 12 Crítico |
| AME009 | 4 | 2 | 8 Alto |
| AME010 | 3 | 4 | 12 Crítico |
| AME019 | 2 | 4 | 8 Alto |
| AME020 | 3 | 3 | 9 Alto |
| AME021 | 2 | 4 | 8 Alto |
| AME028 | 3 | 4 | 12 Crítico |

Estimativas de risco inerente; XP duplicado representa falha de integridade, não risco financeiro/competitivo. Residual pendente. Verificação CA033/034, POC-DM03/04/05/06/10/12/13/15 e TDM121–148. Inspecionar destinos, parâmetros, cabeçalhos e corpos de requisições em fluxos reais com dados fictícios; minimizar evidências.

| ID | Decisão aprovada |
|---|---|
| DSE057 | Adotar Privacy by Design e Privacy by Default. |
| DSE058 | Preservar a minimização de dados no MVP. |
| DSE059 | Não introduzir identificação pessoal ou rastreamento desnecessário. |
| DSE060 | Preservar a política de ausência de telemetria remota própria. |
| DSE061 | Classificar os dados conforme CLD001–CLD004. |
| DSE062 | Preservar a arquitetura de armazenamento aprovada. |
| DSE063 | Não introduzir criptografia própria de armazenamento no MVP. |
| DSE064 | Não introduzir criptografia própria do RABF no MVP. |
| DSE065 | Preservar transações, invariantes e controles de concorrência. |
| DSE066 | Validar integralmente backups antes de alterações persistentes. |
| DSE067 | Diferenciar integridade lógica de autenticidade dos registros. |
| DSE068 | Preservar confirmação explícita para operações destrutivas. |
| DSE069 | Informar limitações de armazenamento e recuperação. |
| DSE070 | Elaborar documentação pública de privacidade antes do lançamento. |
| DSE071 | Avaliar obrigações legais e responsabilidades dos provedores antes da release. |
| DSE072 | Verificar os fluxos de dados e controles de privacidade por testes e evidências. |

16 DSE adicionais, 72 acumuladas; 12 CSE adicionais, 34 acumulados; 4 CLD. Avaliação jurídica, práticas dos provedores, testes de armazenamento, riscos residuais e correção documental HVA10 pendentes. Sem novo ADR, dependência, implementação ou teste.

### 2.6. M0.11.6 — Comunicação externa, GitHub e vídeos (aprovado em 07/12/2026)

Referências: RA-DOC-006/007/010, ADR-0005/0007/0010/0031/0036/0037/0041, FCT001/006. Preservar SPA client-side sem backend próprio ou autenticação obrigatória. REST API para identidade, metadados e revisão; Raw para manifesto/recursos fixados; cache local quando compatível. Destinos controlados: api.github.com, raw.githubusercontent.com, origem própria e www.youtube-nocookie.com exclusivamente para player sujeito à PoC. Links externos por ação explícita, não destinos arbitrários do adaptador. HTTPS em produção, sem confundir autenticação do transporte com validade do conteúdo. Sem proxy público CORS, desabilitar segurança do navegador ou credenciais privadas no frontend.

Adaptador HTTP Fetch API, AbortController, GET para leitura pública, mode cors, credentials omit, redirect error como configuração candidata, referrerPolicy no-referrer. Checar status explicitamente, limitar bytes efetivos, fila/concorrência, timeout/cancelamento, retries elegíveis e diagnósticos minimizados. Resolver renomeações/transferências de forma controlada e conferir repositoryId, sem seguir destinos inesperados. CORS permite leitura autorizada; no-cors gera resposta opaca inadequada à validação. Validar REST/Raw, CORS e redirecionamentos em navegador real; não presumir que todas as falhas de rede permitam distinguir causas.

Quota REST primária geral de referência consultada: 60/h sem autenticação por IP, 5000/h em autenticação de usuário (não adotada no MVP); limites secundários e exceções existentes, Raw possui restrições próprias. IP compartilhado pode compartilhar quota; medir orçamento real por importação, evitar REST por arquivo e monitorar cabeçalhos expostos quando disponíveis. Quotas sujeitas a mudança. Até 4 downloads simultâneos, timeout 30 s/tentativa e até 2 novas tentativas após falha transitória (3 tentativas totais elegíveis). Teto, não obrigação. Backoff progressivo com jitter candidato, valores concretos na implementação. Respeitar Retry-After, x-ratelimit-reset quando esgotado, orientação GitHub para limites secundários (ao menos um minuto se não houver indicação específica); não repetir continuamente, pode encerrar com orientação de nova tentativa.

HTTP: 200 validar; 304 reutilizar cache compatível quando aplicável; 400/401 não repetir automaticamente; 403 distinguir acesso/limite conforme evidências; 404 comunicar ausência/indisponibilidade sem inferir indevidamente; 429 respeitar quota; 500/502/503/504 retry limitado quando transitório, respeitando espera indicada. Interrupção, erro CORS ou resposta opaca não equivalem a conteúdo válido. Cache-first recursos imutáveis por SHA previamente validados; catálogo mutável reconsulta controlada e última versão válida. ETag/If-None-Match candidato para mutáveis, sem presumir economia de quota sem autenticação. Preservar histórico quando repositório indisponível/removido; sem importação parcial, sem promessa offline integral.

YouTube conforme ADR-0041: interpretar somente formatos RACS permitidos, host exato, HTTPS, ID e parâmetros explicitamente autorizados; construir URL de incorporação sem propagar parâmetros arbitrários. Sem conexão, thumbnail ou prefetch antes de ação explícita com aviso. Não transmitir progresso/XP/FSRS/respostas; provedor pode receber ID de vídeo, IP, metadados e interações. Testar referrer específico do iframe (compatibilidade/erro 153), sem relaxar globalmente no-referrer; permissões/isolamento e CSP conforme M0.11.4. Link alternativo seguro, comunicar falhas observáveis (não garantir detecção de todos erros cross-origin), preservar demais materiais. SHA fixa referência, não mídia externa. Drive/OneDrive apenas exploratórios. Não baixar/cachear vídeo, sem login obrigatório, conclusão automática ou monitoramento de tempo. Testar HVA01/04/10, POC-CE e POC-VID aplicáveis; simular erros sem abusar de provedores, complementar com integração real e inspeção de tráfego.

Referências externas para revalidação na implementação:
- https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api
- https://developer.mozilla.org/en-US/docs/Web/API/RequestInit
- https://developers.google.com/youtube/iframe_api_reference

#### Controles CSE

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE035 | Comunicação HTTPS obrigatória em produção | AME002, AME005 |
| CSE036 | Requisições sem credenciais desnecessárias | AME016–017 |
| CSE037 | Tratamento restritivo de redirecionamentos | AME002, AME030 |
| CSE038 | Verificação da compatibilidade CORS | AME025 |
| CSE039 | Controle de consumo da REST API | AME025 |
| CSE040 | Tratamento de rate limiting | AME025 |
| CSE041 | Timeout, cancelamento e retries limitados | AME025–026 |
| CSE042 | Reutilização de cache validado | AME005, AME025 |
| CSE043 | Normalização das referências audiovisuais | AME002, AME030–031 |
| CSE044 | Reprodução somente após interação explícita | AME016, AME018 |
| CSE045 | Recuperação de falhas dos provedores | AME025, AME027 |
| CSE046 | Inspeção e minimização do tráfego externo | AME016–018, AME020 |

#### Refinamento qualitativo

| Ameaça | P | I | R |
|---|---:|---:|---|
| AME002 | 2 | 4 | 8 Alto |
| AME016 | 3 | 4 | 12 Crítico |
| AME017 | 3 | 4 | 12 Crítico |
| AME018 | 3 | 3 | 9 Alto |
| AME025 | 3 | 3 | 9 Alto |
| AME027 | 2 | 3 | 6 Moderado |
| AME030 | 3 | 3 | 9 Alto |

Risco inerente qualitativo; residual pendente de evidência. Verificar status, cancelamento, redirecionamentos, CORS, REST/Raw, rate limits simulados, cache, reprodução controlada, ausência de conexão prévia e de transmissão automática de dados individuais e preservação de estado em falha.

| ID | Decisão aprovada |
|---|---|
| DSE073 | Preservar HTTPS nas comunicações externas em produção. |
| DSE074 | Utilizar exclusivamente adaptadores controlados para obtenção de conteúdos. |
| DSE075 | Preservar Fetch API e AbortController como mecanismos de comunicação. |
| DSE076 | Omitir credenciais desnecessárias nas requisições públicas. |
| DSE077 | Rejeitar redirecionamentos inesperados e validar resolução de origem. |
| DSE078 | Verificar compatibilidade CORS sem contornar a segurança do navegador. |
| DSE079 | Preservar a arquitetura REST + Raw sem autenticação obrigatória. |
| DSE080 | Controlar consumo e respeitar limites dos provedores. |
| DSE081 | Preservar timeout, concorrência e retries limitados. |
| DSE082 | Avaliar backoff progressivo para falhas transitórias. |
| DSE083 | Priorizar cache compatível de recursos imutáveis. |
| DSE084 | Preservar integração audiovisual restrita ao YouTube inicialmente. |
| DSE085 | Não carregar serviços audiovisuais antes de interação explícita. |
| DSE086 | Preservar dados individuais diante de falhas externas. |
| DSE087 | Verificar segurança, privacidade e viabilidade das integrações reais. |
| DSE088 | Não introduzir mecanismos para contornar quotas ou restrições dos provedores. |

16 DSE adicionais, 88 acumuladas; 12 CSE adicionais, 46 acumulados. Redirecionamentos, orçamento REST, backoff, CORS, player e quotas dependem de validação. Pendência de correção HVA10 permanece. Sem novo ADR, dependência, implementação ou teste.

### 2.7. M0.11.7 — Segurança das dependências, repositórios e CI/CD (aprovado em 07/12/2026)

Referências: ADR-0033/0038/0039/0040, RA-DOC-010 v1.0.0, RNF025/043–045, FCT007–009, QG002–004, HVA08. Proteger toda cadeia: dependências diretas/transitivas, ferramentas e ambiente de desenvolvimento, GitHub, workflows, artefatos, Vercel e execução no navegador.

Dependências: avaliar necessidade, alternativas nativas, manutenção, reputação, licenças, vulnerabilidades, transitivas, bundle, arquitetura/CSP. Popularidade não garante segurança. Versionar package-lock.json; npm ci no CI, sem atualizações silenciosas do manifesto/lockfile; fixação não comprova segurança. Revisar scripts de instalação e avaliar npm ci --ignore-scripts quando compatível, sem impor antes de PoC. npm audit e Dependabot conforme disponibilidade; analisar exposição real e impacto, atualizar em branch e testar, mitigar/substituir quando necessário, não aplicar npm audit fix --force indiscriminadamente. Patch/minor/major com revisão proporcional, sem integração automática inicial. Bloquear publicação com vulnerabilidade alta/crítica conhecida explorável sem tratamento ou mitigação adequada documentada, conforme QG004; ausência de alertas não prova segurança.

Organização: MFA para mantenedores, preferir passkeys quando disponíveis, recuperação segura, sem contas compartilhadas, mínimo privilégio administrativo, revisar apps conectados e escopo/expiração de tokens. Preservar separação de plataforma, especificação, catálogo e repositórios educacionais; nomes de repositórios futuros ilustrativos/candidatos, não autorização de criação. Autor de conteúdo não obtém automaticamente permissão de software/publicação. Na fundação autorizada proteger main de force push/exclusão, alterações de software via PR, checks obrigatórios, revisão do mantenedor sem segundo aprovador artificial, restringir bypass e registrar exceções; verificar recursos do plano. Revisão reforçada de workflows, manifesto/lockfile, configuração de build/deploy, schemas, validadores/sanitizadores e AGENTS.md. main ainda sem proteção na data do planejamento.

CI: workflows de verificação com permissions contents: read como candidato, conceder escrita e OIDC apenas a jobs que necessitem; sem administração da organização. Separar PR não confiável de publicação privilegiada, sem segredos de produção ou permissões de escrita na validação externa; não usar pull_request_target para executar código de contribuição com privilégios. Fixar Actions de terceiros por SHA completo e verificar origem; títulos, comentários, branches e outros dados externos não interpolados diretamente como comandos. Curadoria obtém arquivos como dados, usa validador confiável, revisão editorial/licenciamento e SHA, PR de catálogo; não executar scripts, workflows, dependências ou configurações executáveis de autores, nem compilar código arbitrário do material.

Segredos: considerar tudo distribuído ao frontend público, inclusive variáveis VITE_; URLs/configurações públicas permitidas, tokens/chaves/credenciais privadas proibidos. Segredos somente em mecanismos restritos de infraestrutura quando necessários, menor privilégio; avaliar secret scanning/push protection conforme disponibilidade; exposição exige revogação/rotação e avaliação de comprometimento, não apenas remoção do código.

Ambientes Development, Preview, Production separados por origem; dados fictícios para validação. Merge, build, deployment, promoção e release distintos. Preservar aprovação explícita de produção, validar controle no plano Vercel; preferir promover artefato validado, identificar commit SHA, lockfile, Node/npm, execução CI, deployment e versão. Se houver novo build, verificar novamente. Rollback de código não reverte IndexedDB; verificar compatibilidade antes, detalhar RA-DOC-014. Sem contratação/configuração/deploy agora.

#### Controles CSE

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE047 | Revisão de dependências diretas e transitivas | AME032 |
| CSE048 | Versionamento de lockfile e instalação reproduzível | AME011, AME032 |
| CSE049 | Monitoramento de vulnerabilidades conhecidas | AME032 |
| CSE050 | Revisão de atualizações de dependências | AME011, AME032 |
| CSE051 | Proteção multifator de mantenedores | AME004, AME006 |
| CSE052 | Permissões administrativas mínimas | AME004, AME034 |
| CSE053 | Proteção da branch principal | AME006, AME011–013 |
| CSE054 | Fixação de Actions por SHA | AME032–033 |
| CSE055 | Permissões mínimas dos workflows | AME033–034 |
| CSE056 | Isolamento de contribuições não confiáveis | AME011, AME033 |
| CSE057 | Curadoria sem execução de código externo | AME029, AME032–033 |
| CSE058 | Proteção e detecção de segredos | AME017, AME020 |
| CSE059 | Rastreabilidade de builds e deployments | AME011–012, AME034 |
| CSE060 | Promoção explícita para produção | AME034 |
| CSE061 | Separação entre ambientes | AME016, AME034 |
| CSE062 | Verificação de compatibilidade antes de rollback | AME008, AME028 |

#### Refinamento qualitativo

| Ameaça | P | I | R |
|---|---:|---:|---|
| AME004 | 3 | 4 | 12 Crítico |
| AME006 | 3 | 4 | 12 Crítico |
| AME011 | 3 | 4 | 12 Crítico |
| AME012 | 3 | 3 | 9 Alto |
| AME013 | 3 | 3 | 9 Alto |
| AME032 | 3 | 4 | 12 Crítico |
| AME033 | 3 | 4 | 12 Crítico |
| AME034 | 3 | 4 | 12 Crítico |

Estimativas inerentes, não evidência de comprometimento. Verificar npm ci, relatórios/tratamento de vulnerabilidades, fixação e permissões de Actions, ausência de segredos em PRs externos e build, configuração efetiva de main, curadoria sem execução externa, autorização/rastreabilidade de deployment e compatibilidade de rollback; QG002–004, RNF025/043–045, HVA08. Risco residual pendente de evidência.

| ID | Decisão aprovada |
|---|---|
| DSE089 | Aplicar segurança à cadeia completa de produção do software. |
| DSE090 | Revisar dependências diretas e transitivas antes de sua adoção. |
| DSE091 | Preservar lockfile versionado e instalação por npm ci. |
| DSE092 | Avaliar e restringir scripts de instalação quando viável. |
| DSE093 | Monitorar vulnerabilidades por npm audit e Dependabot. |
| DSE094 | Submeter atualizações de dependências à revisão e testes. |
| DSE095 | Preservar os critérios de bloqueio por vulnerabilidades exploráveis. |
| DSE096 | Proteger contas de mantenedores com autenticação multifator. |
| DSE097 | Restringir permissões administrativas e de contribuição. |
| DSE098 | Habilitar proteção da branch principal na fundação técnica. |
| DSE099 | Fixar Actions de terceiros por SHA completo. |
| DSE100 | Aplicar privilégio mínimo aos workflows. |
| DSE101 | Separar execução de contribuições não confiáveis de processos privilegiados. |
| DSE102 | Não executar código de autores durante a curadoria educacional. |
| DSE103 | Proteger credenciais e impedir inclusão de segredos no frontend. |
| DSE104 | Preservar ambientes de desenvolvimento, preview e produção separados. |
| DSE105 | Rastrear builds e deployments aos respectivos commits e evidências. |
| DSE106 | Exigir autorização explícita para promoção oficial à produção. |

18 DSE adicionais, 106 acumuladas; 16 CSE adicionais, 62 acumulados. Proteção de main, política npm, permissões concretas, recursos GitHub/Vercel e detecção de segredos pendentes. HVA10 permanece como divergência documental a corrigir mediante autorização. Sem novo ADR, dependências, alterações administrativas, workflows, deployments ou testes.

### 2.8. M0.11.8 — Verificação, vulnerabilidades e resposta a incidentes (aprovado em 07/12/2026)

Referências: RA-DOC-010 v1.0.0, ADR-0037/0038/0039/0040, todas FCT. Revisão de código obrigatória, SAST incremental, SCA via npm audit/Dependabot, DAST por testes controlados, Vitest/Playwright, exploração manual, secret scanning conforme disponibilidade, revisão de ameaças em mudanças relevantes. Sem introduzir ferramentas especializadas indiscriminadamente.

| Verificação | PR | Incremento | Release |
|---|---|---|---|
| Revisão de código/dependências/segredos/testes de segurança aplicáveis | Sim | Sim | Sim |
| CSP e tráfego | Conforme alteração | Sim | Sim |
| Exploração manual | Conforme risco | Sim | Sim |
| Modelo de ameaças | Conforme alteração | Conforme risco | Sim |
| Risco residual | Conforme risco | Sim | Sim |

Preservar QG001–004 e critérios de bloqueio; verificação de segredos por mecanismos disponíveis e revisão, sem afirmar scanner habilitado. Ameaça não equivale a vulnerabilidade; vulnerabilidade não comprova incidente. Ciclo: identificação, triagem, classificação, tratamento, validação, distribuição autorizada, encerramento. Estados: reportada, em triagem, confirmada, em tratamento, mitigada, corrigida (validada no código), publicada (distribuída), encerrada, descartada com justificativa. Severidade S1–S4 conforme RA-DOC-010; CVSS complementar para vulnerabilidade concreta, risco contextual e prioridade distintos.

| Severidade | Meta interna de triagem | Tratamento |
|---|---|---|
| S1 crítica | Até 24 horas | Imediatamente após confirmação |
| S2 alta | Até 3 dias úteis | Prioritário |
| S3 média | Até 7 dias úteis | Incremento adequado |
| S4 baixa | Até 10 dias úteis | Backlog planejado |

Metas candidatas internas, não SLA público, disponibilidade 24h ou prazo legal. Divulgação coordenada; GitHub Private Vulnerability Reporting canal principal planejado, confirmar disponibilidade antes de anunciá-lo como ativo. Issues públicas inadequadas para detalhes exploráveis; e-mail dedicado alternativa a avaliar, sem inventar contato; bug bounty fora da necessidade inicial. Relatos: versão/commit, descrição, reprodução controlada, esperado/observado, impacto e evidência minimizada; não solicitar credenciais, backups reais ou dados pessoais desnecessários. Política pública inicial em ../SECURITY.md; sem recompensa financeira, promessa de imunidade jurídica ou autorização irrestrita de testes.

Resposta a incidentes adaptada do NIST SP 800-61 Rev. 3 (2025), integrada ao risco: preparação, detecção, análise, contenção, erradicação, recuperação e aprendizado. Detecção via Dependabot/CI, alertas de provedores, relatos privados/voluntários, testes; sem introduzir telemetria remota ou monitoramento individual. Limitação: não observar todos eventos no navegador.

#### Procedimentos PRI

| ID | Cenário | Ações |
|---|---|---|
| PRI001 | Credencial exposta | Revogar/rotacionar, identificar permissões e sistemas, investigar uso, remover referências, revisar acessos, documentar. Remover último commit não elimina histórico. |
| PRI002 | Dependência comprometida | Identificar versões/builds, suspender distribuição afetada, avaliar exposição, substituir/atualizar/remover, reconstruir em ambiente confiável, testar, autorizar publicação segura e comunicar. |
| PRI003 | Build ou deployment comprometido | Interromper distribuição quando possível, preservar evidências, investigar Git/CI/credenciais, identificar versão confiável, verificar compatibilidade de armazenamento, restaurar distribuição, comunicar afetados. |
| PRI004 | Conteúdo educacional malicioso | Identificar origem/SHA, avaliar execução/exposição, suspender recomendação no catálogo, corrigir motor, avaliar invalidação de cache/snapshot, preservar aprendizagem não comprometida, comunicar. Remover do catálogo não revoga cópias já importadas. |
| PRI005 | Corrupção ou perda de dados | Interromper operações agravantes, identificar versões/ações, preservar registros recuperáveis, corrigir causa, validar recuperação, orientar backup disponível. |
| PRI006 | Exposição de dados pessoais | Conter, identificar dados e titulares afetados, preservar evidência necessária, avaliar riscos/obrigações, comunicar autoridades e titulares quando exigido, corrigir/revisar. |
| PRI007 | Conta de mantenedor comprometida | Recuperar/restringir acesso, revogar sessões/tokens/integrações suspeitas, revisar alterações, identificar builds/publicações afetados, restabelecer permissões confiáveis, revisar MFA/recuperação. |

LGPD art. 48 e Resolução CD/ANPD 15/2024: avaliar natureza dos dados, risco/dano relevante aos titulares, cronologia, controlador/operadores e obrigação de comunicação. Regra geral: comunicação pelo controlador à ANPD e titulares em três dias úteis do conhecimento do incidente que afetou dados pessoais, quando exigida, observadas condições/exceções aplicáveis. Não substituir prazo legal por meta interna. Confirmar aplicabilidade e obrigações na avaliação jurídica pré-release e no incidente. Preservar evidências necessárias e minimizadas.

VUL e INC reservados a ocorrências concretas, sem inventar registros. Modelo: ID, data, descrição, versões/ativos afetados, AME/CSE, severidade, evidências, tratamento, estado e risco residual. Detalhes exploráveis, credenciais e dados pessoais em ambiente privado/restrito; publicação sanitizada e coordenada. Revisão pós-incidente dos controles e ameaças.

#### Exercícios EXS

| ID | Cenário simulado |
|---|---|
| EXS001 | Credencial publicada acidentalmente |
| EXS002 | Dependência com vulnerabilidade crítica |
| EXS003 | Deployment comprometido |
| EXS004 | Repositório educacional malicioso |
| EXS005 | Corrupção de dados após atualização |

Tabletop antes da primeira release pública; verificar procedimentos sem ataque real ou infraestrutura especializada.

#### Controles CSE

| ID | Controle | Finalidade |
|---|---|---|
| CSE063 | Verificações contínuas de segurança | Detectar regressões |
| CSE064 | Triagem de vulnerabilidades | Confirmar exposição e impacto |
| CSE065 | Tratamento e reteste | Comprovar correções |
| CSE066 | Divulgação coordenada | Evitar exposição prematura |
| CSE067 | Canal privado de comunicação | Receber relatos |
| CSE068 | Política pública SECURITY.md | Orientar pesquisadores |
| CSE069 | Procedimentos de resposta | Reduzir impacto de incidentes |
| CSE070 | Preservação de evidências | Permitir investigação |
| CSE071 | Contenção e recuperação | Restabelecer estado seguro |
| CSE072 | Avaliação de obrigações legais | Tratar incidentes de privacidade |
| CSE073 | Exercícios simulados | Verificar procedimentos |
| CSE074 | Revisão pós-incidente | Promover melhoria contínua |

Relacionar CSE063–074 a AME pertinentes na consolidação, especialmente AME004/006–008/011/015–021/028–029/032–034.

| ID | Decisão aprovada |
|---|---|
| DSE107 | Incorporar verificações contínuas de segurança ao desenvolvimento. |
| DSE108 | Reutilizar Quality Gates e ferramentas existentes. |
| DSE109 | Estabelecer ciclo de tratamento de vulnerabilidades. |
| DSE110 | Diferenciar severidade, risco e prioridade. |
| DSE111 | Adotar metas internas proporcionais de triagem. |
| DSE112 | Estabelecer política de divulgação coordenada. |
| DSE113 | Utilizar GitHub Private Vulnerability Reporting como canal principal planejado. |
| DSE114 | Versionar a política pública SECURITY.md. |
| DSE115 | Não solicitar dados pessoais ou credenciais desnecessárias em relatos. |
| DSE116 | Adotar processo de resposta a incidentes adaptado do NIST. |
| DSE117 | Manter os procedimentos PRI001–PRI007. |
| DSE118 | Preservar evidências de maneira restrita e minimizada. |
| DSE119 | Avaliar obrigações legais de comunicação de incidentes. |
| DSE120 | Registrar vulnerabilidades e incidentes concretos mediante VUL e INC. |
| DSE121 | Realizar exercícios simulados antes do lançamento público. |
| DSE122 | Revisar ameaças, controles e riscos após incidentes. |

Referências externas:
- https://csrc.nist.gov/pubs/sp/800/61/r3/final
- https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/configuring-private-vulnerability-reporting-for-a-repository
- https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca

16 DSE adicionais, 122 acumuladas; 12 CSE adicionais, 74 acumulados; 7 PRI, 5 EXS. SECURITY.md inicial versionado; canal privado e proteção de main ainda pendentes de configuração/verificação. Nenhum incidente, vulnerabilidade, exercício, controle ou teste comprovado/executado. HVA10 pendente de correção documental autorizada.

### 2.9. M0.11.9 — Consolidação e aprovação (aprovado em 07/12/2026)

Revisão cruzada: RA-DOC-011 v0.8.0, RA-DOC-003/006 v1.1.0, RA-DOC-007/008/010, ADR-0041. Auditoria documental prévia confirmou 11 séries de identificadores sequenciais sem lacunas/duplicações nas definições: 12 PSE, 19 AST, 6 ZCF, 10 FCT, 7 ATM, 34 AME, 4 CLD, 74 CSE, 7 PRI, 5 EXS e 122 DSE. 31/34 AME com P/I explicitados, 33/34 com vínculo explícito a CSE. Não é auditoria exaustiva de eficácia ou cobertura semântica.

#### Complementação do risco inerente

| Ameaça | P | I | R | Justificativa |
|---|---:|---:|---|---|
| AME003 | 3 | 3 | 9 Alto | Abertura a origens independentes; conflitos de identidade podem associar materiais/históricos incorretos. |
| AME014 | 2 | 3 | 6 Moderado | Origem de XP não identificável prejudica consistência e investigação; sem competição pública. |
| AME026 | 3 | 3 | 9 Alto | Operações volumosas e conteúdos complexos podem bloquear interface em dispositivos limitados. |

Total consolidado: 34/34 ameaças com P/I; 13 críticas, 19 altas, 2 moderadas, 0 baixas. Estimativas qualitativas inerentes, não vulnerabilidades comprovadas nem riscos residuais medidos.

#### Controle complementar

| ID | Controle | Ameaças relacionadas |
|---|---|---|
| CSE075 | Rastreabilidade dos eventos individuais de aprendizagem e XP | AME009, AME014 |

Reutilizar RA-DOC-008: XPEvent com RewardKey determinística, origem efetiva elegível (LessonProgress ou ReviewLog), tipo, valor, instante e versão da política, unicidade e atomicidade. Sem auditoria remota, assinatura, não repúdio criptográfico ou certificação da aprendizagem.

#### Vínculos complementares dos controles operacionais

| Controle | Ameaças principais |
|---|---|
| CSE063 | AME015, AME029, AME032–034 |
| CSE064 | AME015, AME029, AME032 |
| CSE065 | AME008, AME015, AME029, AME032 |
| CSE066 | AME015, AME017, AME029 |
| CSE067 | AME015, AME017, AME029 |
| CSE068 | AME015, AME029, AME032 |
| CSE069 | AME004, AME007–008, AME011, AME028, AME032–034 |
| CSE070 | AME012–013, AME020 |
| CSE071 | AME004, AME008, AME011, AME028, AME034 |
| CSE072 | AME015–021 |
| CSE073 | AME008, AME011, AME017, AME029, AME032 |
| CSE074 | Todas as ameaças pertinentes ao incidente |

Relações muitos-para-muitos, não criar teste ou issue por vínculo. Matriz de grupos:

| Grupo | Controles | Referências |
|---|---|---|
| Origem e identidade | CSE001–005 | ADR-0005/0007, RACS |
| Importação | CSE006–012 | RNF022–024/029–030, CA032/034 |
| Navegador | CSE013–022 | ADR-0034/0035, AMVP016, HVA03 |
| Privacidade e persistência | CSE023–034 | ADR-0037, RNF027–028/031–036 |
| Comunicação externa | CSE035–046 | ADR-0031/0041, HVA01/10 |
| Dependências e CI/CD | CSE047–062 | ADR-0038/0039, RNF025/043–045 |
| Vulnerabilidades e incidentes | CSE063–074 | QG002–004, SECURITY.md |
| Rastreabilidade de aprendizagem | CSE075 | RA-DOC-008/010 |

34/34 ameaças vinculadas a controles planejados. Detalhar vínculos a ativos, fronteiras, requisitos, testes e evidências por incremento, sem declarar validação prévia.

#### Correção documental HVA10

Aprovação final inclui correção autorizada de RA-DOC-010 v1.0.0 para v1.0.1: recuperar HVA10 e POC-VID01–10 já definidos em RA-DOC-006 v1.1.0/ADR-0041. POC-VID01–02 e 06–10 para YouTube; POC-VID03–05 Drive/OneDrive exclusivamente exploratórios. Sem escopo novo, ADR ou teste executado. Esta revisão resolve a pendência histórica de HVA10 mencionada nos blocos anteriores; validação técnica permanece pendente.

#### Checklist de segurança pré-release (QG004)

- [ ] Validação RACS implementada e verificada.
- [ ] Conteúdos externos não executam código arbitrário.
- [ ] Limites de importação validados.
- [ ] CSP e cabeçalhos verificados no ambiente publicado.
- [ ] Ausência de transmissão automática de dados individuais.
- [ ] Atomicidade, concorrência e restauração verificadas.
- [ ] Aviso de privacidade disponibilizado.
- [ ] Avaliação das obrigações legais concluída.
- [ ] Contas de mantenedores protegidas.
- [ ] Branch principal protegida.
- [ ] CI/CD com permissões mínimas.
- [ ] Ausência de credenciais privadas no frontend.
- [ ] Vulnerabilidades bloqueantes tratadas.
- [ ] Canal privado de vulnerabilidades configurado.
- [ ] SECURITY.md atualizado para as versões suportadas e canal verificado.
- [ ] Exercícios de resposta a incidentes realizados.
- [ ] Riscos residuais avaliados.
- [ ] Publicação explicitamente autorizada.

Modelo de checklist, não evidências atuais; não substitui demais gates e aceitação MVP. Risco residual somente após implementação e evidência de eficácia; reavaliar P/I, registrar justificativa, responsável, evidência e decisão de aceitação; não contrariar Must Have ou QG silenciosamente. Revisar controles ineficazes e modelo após mudanças/incidentes. Consolidar riscos em RA-DOC-013.

#### Pendências transferidas

Fundação técnica: MFA e permissões, proteção main, CI/CD, Dependabot/segredos, canal privado, CSP/cabeçalhos; motor de conteúdos: schemas/validadores, parsing, limites e sanitização; integração GitHub: REST/Raw/CORS, redirecionamentos, quotas/backoff; PoCs audiovisuais: player, permissões, referrer e acessibilidade; persistência: concorrência, quota, migrações; portabilidade: RABF; pré-release: aviso de privacidade, avaliação jurídica/provedores, exercícios EXS e validação de controles/gates; contínuo: riscos residuais, testes e rastreabilidade. Preservar demais pendências dos blocos anteriores e critérios de aceitação.

| ID | Decisão aprovada |
|---|---|
| DSE123 | Consolidar a classificação inerente das 34 ameaças identificadas. |
| DSE124 | Garantir vínculo documental entre todas as ameaças e controles de segurança. |
| DSE125 | Introduzir CSE075 para rastreabilidade lógica dos eventos de aprendizagem e XP. |
| DSE126 | Consolidar os vínculos dos controles operacionais às ameaças pertinentes. |
| DSE127 | Corrigir a rastreabilidade da HVA10 no RA-DOC-010 v1.0.1. |
| DSE128 | Adotar checklist de segurança integrado ao QG004. |
| DSE129 | Avaliar riscos residuais somente mediante evidências adequadas. |
| DSE130 | Transferir pendências técnicas aos incrementos responsáveis. |
| DSE131 | Preservar revisão contínua da engenharia de segurança. |
| DSE132 | Consolidar o RA-DOC-011 v1.0.0 como referência oficial de segurança. |

Inventário final: 132 DSE, 75 CSE, 34 AME, 19 AST, 12 PSE, 10 FCT, 7 ATM, 7 PRI, 5 EXS, 6 ZCF, 4 CLD e SECURITY.md. Aprovação integral documental; nenhuma implementação, configuração administrativa, teste ou exercício executado. Próximo M0.12 — Roadmap (RA-DOC-012), a ser retomado em outro chat por solicitação do idealizador. Divisão de blocos do roadmap apenas candidata, a discutir na etapa própria; não iniciar roadmap ou implementação neste fechamento.

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.11.1 Fundamentos, ativos e fronteiras de confiança | Aprovado; DSE001–DSE014, PSE001–PSE012, AST001–AST019, ZCF001–ZCF006, FCT001–FCT010 |
| M0.11.2 Modelagem de ameaças | Aprovado; DSE015–DSE028, ATM001–ATM007, AME001–AME034, STRIDE e matriz 4 × 4 |
| M0.11.3 Segurança da importação e dos conteúdos RACS | Aprovado; DSE029–DSE042, CSE001–CSE012 |
| M0.11.4 Segurança do navegador, CSP e renderização | Aprovado; DSE043–DSE056, CSE013–CSE022 |
| M0.11.5 Privacidade, persistência e backups | Aprovado; DSE057–DSE072, CSE023–CSE034, CLD001–CLD004 |
| M0.11.6 Comunicação externa, GitHub e vídeos | Aprovado; DSE073–DSE088, CSE035–CSE046 |
| M0.11.7 Segurança das dependências, repositórios e CI/CD | Aprovado; DSE089–DSE106, CSE047–CSE062 |
| M0.11.8 Verificação, vulnerabilidades e resposta a incidentes | Aprovado; DSE107–DSE122, CSE063–CSE074, PRI001–PRI007, EXS001–EXS005, SECURITY.md |
| M0.11.9 Consolidação e aprovação | Aprovado; DSE123–DSE132, CSE075, HVA10 corrigida em RA-DOC-010 v1.0.1 |

Todos os nove blocos aprovados. Nenhum novo ADR ou implementação. Próximo: M0.12 — Roadmap, a retomar em outro chat. Pendências históricas HVA10 resolvidas pela revisão documental v1.0.1; validação técnica pendente.

## 4. Histórico

| Versão | Data | Alteração |
|---|---|---|
| 0.1.0 | 07/12/2026 | M0.11.1 aprovado; 14 DSE, 12 PSE, 19 AST, 6 ZCF, 10 FCT. Nenhum controle implementado/testado. |
| 0.2.0 | 07/12/2026 | M0.11.2 aprovado; 14 DSE adicionais, 28 acumuladas, 7 ATM, 34 AME, STRIDE e matriz 4 × 4. Classificações preliminares; nenhum controle testado. |
| 0.3.0 | 07/12/2026 | M0.11.3 aprovado; 14 DSE adicionais, 42 acumuladas, 12 CSE. Refinamentos de risco e evidências planejadas. Nenhum controle testado. |
| 0.4.0 | 07/12/2026 | M0.11.4 aprovado; 14 DSE adicionais, 56 acumuladas; 10 CSE adicionais, 22 acumulados. CSP candidata e verificações planejadas. Nenhum controle testado. |
| 0.5.0 | 07/12/2026 | M0.11.5 aprovado; 16 DSE adicionais, 72 acumuladas; 12 CSE adicionais, 34 acumulados; 4 CLD. Avaliação legal e técnica pendentes. Nenhum controle testado. |
| 0.6.0 | 07/12/2026 | M0.11.6 aprovado; 16 DSE adicionais, 88 acumuladas; 12 CSE adicionais, 46 acumulados. Integrações e limites pendentes de PoC. Nenhum controle testado. |
| 0.7.0 | 07/12/2026 | M0.11.7 aprovado; 18 DSE adicionais, 106 acumuladas; 16 CSE adicionais, 62 acumulados. Proteções de CI e infraestrutura pendentes. Nenhum controle testado. |
| 0.8.0 | 07/12/2026 | M0.11.8 aprovado; 16 DSE adicionais, 122 acumuladas; 12 CSE adicionais, 74 acumulados; 7 PRI, 5 EXS; SECURITY.md inicial. Canal privado pendente. Nenhum controle testado. |
| 1.0.0 | 07/12/2026 | Aprovação integral; M0.11.9, 132 DSE, 75 CSE, 34 AME com P/I e vínculos; HVA10 corrigida em RA-DOC-010 v1.0.1. Nenhum controle testado. |
