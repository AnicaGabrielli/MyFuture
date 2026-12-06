---
name: revisao-arquitetura
description: Revisa mudanças do MyFuture em três pontos que o lint não pega - fronteira entre camadas (domain, application, infrastructure, controllers), testes que não conferem o cenário e convenções do AGENTS.md (português, estilo, escopo). Use ao revisar o diff de uma PR deste repositório.
---

# Revisão de arquitetura e testes do MyFuture

Rode esta revisão **depois** do CI (lint, typecheck, build, testes). Não repita o que esses sensores já pegam: formatação, tipos, import não usado.

## O que olhar

### 1. Fronteira entre camadas
Referência: seção "Estrutura de pastas" do `AGENTS.md`.
- `libs/shared/domain` não importa framework (`@nestjs/*`, `next`, `react`) nem outras libs do projeto.
- `libs/shared/application` importa apenas interfaces de `@myfuture/domain`; nunca `@myfuture/infrastructure`.
- Implementações concretas (repositórios) ficam só em `libs/shared/infrastructure` e são ligadas no `*.module.ts` (composition root).
- Controllers em `apps/api` só traduzem HTTP para caso de uso e entidade para DTO. Regra de negócio no controller é achado.
- Erros HTTP (`NotFoundException` etc.) só na borda (controller), nunca em domain ou application.

### 2. Testes que não conferem o cenário
- Todo caso de uso, endpoint ou entidade nova tem teste cobrindo o caminho feliz **e** o caminho de falha (não encontrado, duplicado, inválido).
- O teste confere o valor que importa (campo retornado, exceção específica), não só que "não quebrou" ou que o resultado é truthy/definido.
- Teste do controller que só confere status ou tamanho de lista, sem conferir conteúdo, é achado.
- Código novo em uma camada tem teste nessa camada (um teste só do controller não cobre o caso de uso).

### 3. Convenções do projeto
- Comentários, documentação e mensagens de erro em português.
- Nomes e estilo seguem o código vizinho (por exemplo, `*.use-case.ts`, `execute(...)` nos casos de uso).
- A PR não mexe em arquivos fora do escopo declarado.

## Como classificar

- **bloqueia**: quebra uma regra de camada, deixa caminho de falha sem tratamento ou sem teste, ou pode gerar bug em produção.
- **sugestão**: melhoraria clareza ou manutenção, mas a PR funciona sem isso.
- **dúvida**: o revisor não consegue decidir sem contexto do autor. Faça a pergunta.

Não invente achado para preencher a lista. Se um dos três pontos está limpo, diga isso numa linha.

## Formato de saída

Comece com uma linha: `Achados: N (X bloqueiam, Y sugestões, Z dúvidas)`. Depois, cada achado neste formato:

```
### [bloqueia|sugestão|dúvida] <título curto>
- Arquivo: caminho/do/arquivo.ts:LINHA
- Problema: o que está errado, em uma ou duas frases.
- Por que importa: qual regra ou risco isso fere.
- Sugestão: mudança concreta (descreva; não edite o arquivo).
```

Termine com a seção `### O que não foi coberto`: o que a revisão não conseguiu verificar (ex.: comportamento em runtime, cenários que o diff não mostra).