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
| Dependency check: npm audit | vermelho |
| Dependency check: dependency-review-action | vermelho |

Os dois checks de dependência são o "5º verificador" opcional da atividade e estão vermelhos por motivos reais, não por erro de configuração:

- **npm audit:** `npm audit --audit-level=high` reporta 70 vulnerabilidades (1 baixa, 45 moderadas, 19 altas, 5 críticas). Vêm principalmente de dependências transitivas do Nx e do webpack-dev-server (por exemplo `ws` e `zod`). Corrigir exige `npm audit fix --force`, que traz mudanças incompatíveis, e foi deixado para uma tarefa própria.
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
