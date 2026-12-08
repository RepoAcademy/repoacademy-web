# RA-DOC-011 — Segurança

| Campo | Valor |
|---|---|
| Versão documental | 0.1.0 |
| Data | 07/12/2026 |
| Estado | Em elaboração; M0.11.1 aprovado |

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

## 3. Estado dos blocos

| Bloco | Estado |
|---|---|
| M0.11.1 Fundamentos, ativos e fronteiras de confiança | Aprovado; DSE001–DSE014, PSE001–PSE012, AST001–AST019, ZCF001–ZCF006, FCT001–FCT010 |
| M0.11.2 Modelagem de ameaças | Próximo |
| M0.11.3 Segurança da importação e dos conteúdos RACS | Pendente |
| M0.11.4 Segurança do navegador, CSP e renderização | Pendente |
| M0.11.5 Privacidade, persistência e backups | Pendente |
| M0.11.6 Comunicação externa, GitHub e vídeos | Pendente |
| M0.11.7 Segurança das dependências, repositórios e CI/CD | Pendente |
| M0.11.8 Verificação, vulnerabilidades e resposta a incidentes | Pendente |
| M0.11.9 Consolidação e aprovação | Pendente |

Divisão candidata, ajustável com aprovação conforme necessidades. Nenhum novo ADR ou implementação. Próximo: modelagem STRIDE proposta, ameaças, controles e risco residual.

## 4. Histórico

| Versão | Data | Alteração |
|---|---|---|
| 0.1.0 | 07/12/2026 | M0.11.1 aprovado; 14 DSE, 12 PSE, 19 AST, 6 ZCF, 10 FCT. Nenhum controle implementado/testado. |
