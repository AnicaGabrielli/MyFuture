# Entregável — Semana 8 (Verificadores)

## O que está pronto

| Item | Onde | Situação |
| --- | --- | --- |
| Scripts `lint`, `typecheck`, `build`, `test` | `package.json` | Prontos (`nx run-many -t <alvo> --all`) |
| Workflow de CI | `.github/workflows/ci.yml` | Roda em todo push e PR para `main` |
| Execução na aba Actions | PR [#3](https://github.com/AnicaGabrielli/MyFuture/pull/3) | Rodou; os 4 checks principais passam |
| Branch protection | Settings → Branches | **Não configurada**: limitação de plano (abaixo) |

## Resultado dos checks (PR #3)

| Check | Resultado |
| --- | --- |
| Lint | verde |
| Type check | verde |
| Build | verde |
| Test | verde |
| Dependency check: npm audit | verde (estava vermelho; vulnerabilidades corrigidas, ver abaixo) |
| Dependency check: dependency-review-action | vermelho |

Os checks de dependência são o "5º verificador" opcional da atividade. O `npm audit` está verde; o `dependency-review-action` segue vermelho por limitação de plano, não por erro de configuração:

- **npm audit:** na PR #3, `npm audit --audit-level=high` reportava 70 vulnerabilidades (1 baixa, 45 moderadas, 19 altas, 5 críticas). Foram corrigidas na própria branch da PR #3: pacotes `nx` alinhados em 23.3.3, `next` em 16.5.0 (no `package.json` da raiz e no de `apps/web`), `npm audit fix` e `overrides` para `undici` (7.30.5), `websocket-driver` (0.8.3) e `chokidar` (4.0.3, para o `npm ci` aceitar o lock), cujas correções só existiam em majors novos do `nx` e do `webpack-dev-server`. O `build` passou a depender do `typecheck` das libs (`nx.json`), porque o `next` 16.5 exige o `dist` delas no build limpo do CI. Resultado: `npm audit --audit-level=high` sai com código 0. Restam 40 vulnerabilidades **moderadas** (`glob`, `minimatch`, `uuid`), que só se resolvem com majors novos (`babel-jest`, `nx` 24, `webpack-dev-server` 6) e não bloqueiam o check.
- **dependency-review-action:** em repositório privado, essa action exige o GitHub Advanced Security, que não existe no plano gratuito.

## Branch protection: limitação de plano

O repositório `AnicaGabrielli/MyFuture` é **privado** e a conta está no plano gratuito. Branch protection e rulesets só são gratuitos em repositórios públicos; em repositório privado exigem GitHub Pro, Team ou Enterprise. A API confirma:

```
gh api repos/AnicaGabrielli/MyFuture/branches/main/protection
HTTP 403: Upgrade to GitHub Pro or make this repository public to enable this feature.
```

O repositório continua privado e não foi contratado plano pago só para esta entrega, conforme a seção 0 do `branch-protection-guia.md` da aula. O ruleset a aplicar, caso o repositório vire público ou o Student Pack seja aprovado, é:

- Alvo: branch padrão (`main`), enforcement **Active**.
- Exigir Pull Request antes do merge (0 aprovações, trabalho individual).
- Exigir status checks: `Lint`, `Type check`, `Build`, `Test` e `Dependency check: vulnerabilidade conhecida (npm audit)` (este só depois que o audit ficar verde).

> Print da tela Settings → Branches mostrando a mensagem de limitação: _anexar aqui_.
