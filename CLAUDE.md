# AGENTS.md

Instruções para agentes de IA (Claude Code, Codex, Cursor, Copilot etc.) que trabalham neste repositório.

## Visão geral do projeto

**MyFuture** — monorepo Nx com frontend em React/Next.js e backend em Node.js/NestJS,
organizado em camadas (domínio, aplicação, infraestrutura) seguindo os princípios
SOLID e o padrão MVC.

## Stack

- Monorepo: **Nx** (npm workspaces, `apps/*` e `libs/*/*`)
- Frontend: **React** + **Next.js** (App Router)
- Backend: **Node.js** + **NestJS**
- Linguagem: **TypeScript** (strict mode)
- Testes: **Jest** (unitários) e **Playwright** (E2E)
- Lint: **ESLint**

## Estrutura de pastas

- `apps/api` — backend NestJS. Os *Controllers* (camada **C** do MVC) recebem
  requisições HTTP, delegam para os casos de uso da aplicação e convertem
  entidades de domínio em DTOs de resposta.
- `apps/api-e2e` — testes end-to-end do backend.
- `apps/web` — frontend Next.js/React (as *Views*), consumindo os componentes
  de `libs/shared/ui` e os contratos de `libs/shared/types`.
- `apps/web-e2e` — testes end-to-end do frontend (Playwright).
- `libs/shared/domain` — entidades e portas (interfaces) do domínio. Não
  depende de nenhum framework; concentra as regras de negócio (o **Model**
  do MVC) e define os contratos que a infraestrutura implementa (Princípio
  da Inversão de Dependência).
- `libs/shared/application` — casos de uso que orquestram o domínio.
  Dependem apenas das interfaces de `domain`, nunca de implementações
  concretas.
- `libs/shared/infrastructure` — implementações concretas (*adapters*) das
  portas definidas em `domain` (ex.: repositórios). É a única camada que
  pode ser trocada (ex.: memória → banco real) sem alterar domínio ou
  aplicação.
- `libs/shared/types` — DTOs/contratos compartilhados entre frontend e
  backend.
- `libs/shared/ui` — componentes React reutilizáveis (Views compartilhadas).
- `libs/shared/util` — utilitários genéricos compartilhados.
- `libs/testing/test-utils` — fixtures e utilitários reutilizados pelos
  testes de qualquer app/lib.

## Comandos

- Instalar dependências: `npm install`
- Rodar o backend em desenvolvimento: `npx nx serve api`
- Rodar o frontend em desenvolvimento: `npx nx dev web`
- Rodar testes de um projeto: `npx nx test <projeto>`
- Rodar testes de todos os projetos: `npx nx run-many -t test --all`
- Lint de um projeto: `npx nx lint <projeto>`
- Lint de todos os projetos: `npx nx run-many -t lint --all`
- Typecheck de todos os projetos: `npx nx run-many -t typecheck --all`
- Build de todos os projetos: `npx nx run-many -t build --all`
- Listar todos os projetos: `npx nx show projects`
- Ver grafo de dependências: `npx nx graph`

## Convenções

- Idioma: documentação, comentários e mensagens de commit em **português**.
- Siga o estilo do código existente (nomes, formatação, densidade de comentários).
- Prefira mudanças pequenas e focadas; não altere arquivos fora do escopo da tarefa.
- Não commite segredos (chaves de API, senhas, arquivos `.env`).

## Git

- Branch principal: `main`.
- Crie uma branch para cada tarefa (ex.: `feat/nome-da-feature`, `fix/descricao-do-bug`).
- Mensagens de commit curtas e no imperativo (ex.: "Adiciona página de login").
- Só faça commit ou push quando for solicitado.

## Antes de concluir uma tarefa

- Rode os testes e o lint (quando existirem) e garanta que passam.
- Informe claramente o que foi feito, o que não foi e qualquer problema encontrado.
