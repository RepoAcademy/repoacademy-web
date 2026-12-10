# M2 — Especificação e motor de conteúdos

O idealizador aceitou M1 e autorizou a continuidade em 10/12/2026. A fundação foi integrada no [PR #1](https://github.com/RepoAcademy/repoacademy-web/pull/1), commit `77765f88c8f12cd8ea9a7c977cea177c7b8e14b9`. Este registro acompanha a execução do [roadmap de M2](11-ROADMAP.md).

## M2-A — Distribuição pública sem credenciais

**HVA01 confirmada nas condições do ensaio.** Um navegador abriu uma página servida em loopback com a CSP da aplicação, consultou a REST API do GitHub e leu um arquivo pelo Raw na mesma revisão. O ensaio usou Node.js 24.20.0, npm 11.19.0, Google Chrome 157.0.8103.78 e o repositório público `RepoAcademy/repoacademy-web` no SHA do merge de M1. `index.html` serviu como arquivo de transporte.

### Reprodução

```sh
npm ci
npx playwright install chromium
npm run poc:hva01
```

Se o Chrome já estiver instalado, `npm run poc:hva01 -- --chrome` usa esse navegador. O script executa até cinco GETs públicos, sem cookies, cabeçalho de autorização ou referenciador. Os cenários de cota, redirecionamento inesperado e falha de rede usam respostas de um servidor local. O timeout de 8 s e o limite de 256 KiB por resposta delimitam o experimento. Os limites do produto serão definidos com conteúdo representativo.

### Resultado observado em 10/12/2026

| Chamada real no Chrome | Resultado | Bytes lidos pelo Fetch | Tempo |
|---|---|---:|---:|
| REST `GET /repos/RepoAcademy/repoacademy-web` | 200 via CORS, ID `1475118953` e repositório público | 7.145 | 479 ms |
| REST `GET /repos/…/git/commits/{sha}` | 200 via CORS, SHA conferido | 2.939 | 306 ms |
| Raw `/{owner}/{repo}/{sha}/index.html` | 200 via CORS, conteúdo esperado | 301 | 65 ms |
| REST `GET /repos/…/releases/latest` | 404. Nenhum asset de release pôde ser avaliado nesta origem | 144 | 279 ms |
| REST `GET /repos/…/zipball/{sha}` | `TypeError` com `redirect: "error"`. Uma sondagem HEAD separada confirmou 302 para `codeload.github.com` sem baixar o ZIP | — | — |

O fluxo principal usou duas chamadas REST e uma Raw. A REST expôs os cabeçalhos da cota primária ao JavaScript e apresentou limite 60. Raw não expôs cota numérica na resposta observada. Os bytes da tabela são do corpo lido pelo Fetch, que pode estar descomprimido. Os tempos representam uma execução e não constituem meta de desempenho. Uma comparação na mesma revisão obteve 130.746 bytes do endpoint `/commits/{sha}`. O endpoint `/git/commits/{sha}` confirmou o SHA com 2.939 bytes, sem trazer os dados do diff.

O navegador recebeu as respostas locais 403 com cota restante zero e horário de reset, e 429 com `Retry-After: 60`. Rejeitou o redirecionamento sem consultar o destino e reportou `TypeError` tanto para o redirecionamento recusado quanto para a conexão interrompida. A PoC não esgotou a cota real nem mediu o comportamento de backoff.

### Continuidade

O ensaio sustenta REST + Raw como transporte inicial conforme [ADR-0005](adr/ADR-0005-content-distribution.md). A comparação de transferência, memória e segurança de ZIP e assets de Releases permanece pendente. O resultado usa um arquivo da aplicação e não comprova compatibilidade RACS. A próxima entrega é M2-B, primeiro contrato executável no repositório `repoacademy-spec`, com schemas do fluxo inicial e exemplos válidos e inválidos. A integração do adaptador, os limites operacionais e as hipóteses HVA02–HVA04 seguem no escopo de M2.

Referências de comportamento do provedor: [CORS](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests), [cotas REST](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [Git commits](https://docs.github.com/en/rest/git/commits) e [arquivos de repositório](https://docs.github.com/en/rest/repos/contents).
