---
name: analise-pesquisa
description: Analisa as respostas da pesquisa de descoberta do MyFuture ("Pesquisa sobre planejamento pessoal e rotina", exportada do Google Forms em CSV) e transforma os dados em evidências e hipóteses de funcionalidade para o produto. Use esta skill sempre que houver um CSV de respostas do formulário, ou quando o usuário pedir para analisar, resumir, interpretar ou tirar conclusões da pesquisa, das respostas, do formulário ou das entrevistas, mesmo que ele não diga "análise". Use também quando ele perguntar se os dados validam uma funcionalidade (orçamento de tempo, data projetada, revisão semanal, IA etc.) ou o que priorizar no MVP com base no que as pessoas responderam.
---

# Análise da pesquisa de descoberta do MyFuture

O objetivo desta pesquisa é descobrir se as dores que motivaram o MyFuture existem de verdade nas pessoas, e quais funcionalidades elas justificam. O formulário foi escrito para **não revelar o produto**, então as respostas falam de comportamento e sentimento, não de opinião sobre o app. A análise deve respeitar isso: o trabalho é ir da evidência até a hipótese, com honestidade sobre o que os dados sustentam e o que não sustentam.

## Regras que valem para toda a análise

1. **Separe evidência de interpretação.** Todo achado deve deixar claro o que as pessoas disseram (dado) e o que você está concluindo (interpretação). Nunca apresente uma interpretação como se fosse fato.
2. **Não confirme o que o usuário quer ouvir.** O criador do MyFuture tem hipóteses fortes. Procure ativamente respostas que **contradizem** essas hipóteses e dê a elas o mesmo destaque que às que confirmam. Uma hipótese derrubada cedo é um resultado valioso, não um fracasso.
3. **Respeite o tamanho da amostra.** Com menos de 30 respostas, trate percentuais como sinais ("metade das 14 pessoas") e não generalize para "os usuários". Diga sempre a base de cada número.
4. **Proteja os contatos.** A última pergunta coleta e-mails e WhatsApps. Nunca copie esses dados para relatórios, resumos, commits ou mensagens. Informe apenas quantas pessoas toparam conversar.
5. **Cite as pessoas com moderação.** Trechos curtos de respostas abertas dão vida ao relatório, mas remova qualquer detalhe que identifique alguém (nomes, empresas, cidades pequenas).

## Fluxo de trabalho

### 1. Localizar e conferir os dados
Encontre o CSV exportado do Google Forms (normalmente em `pesquisa/` ou na raiz do projeto; se não encontrar, pergunte onde está). Leia `references/perguntas.json`: ele contém cada pergunta do formulário, seu tipo, as opções de resposta e a **hipótese de produto** que ela testa.

### 2. Rodar o resumo quantitativo
```bash
python .claude/skills/analise-pesquisa/scripts/resumo_quantitativo.py <arquivo.csv> \
  --saida pesquisa/resumo_quantitativo.md --abertas pesquisa/respostas_abertas.json
```
O script conta as perguntas fechadas, separa as respostas digitadas em "Outro" (inclusive em caixas de seleção, onde o Google Forms junta tudo com vírgula) e exporta as respostas abertas para JSON, já sem a coluna de contato. Se ele avisar que alguma pergunta não foi encontrada, é provável que o título tenha sido editado no formulário: atualize o `titulo` correspondente em `perguntas.json` e rode de novo.

### 3. Cruzar dados quando fizer sentido
Os números isolados dizem pouco. Alguns cruzamentos que costumam revelar mais:
- **Q4 × Q5**: quem "não sabe por onde começar" sente mais ansiedade?
- **Q11 × Q13**: quem abandona por falta de tempo também tem mais objetivos do que tempo? (sustenta o orçamento de tempo)
- **Q17 × Q18 × Q14**: quem usa app de finanças organiza o resto da vida de forma diferente?
- **Q19 × Q20**: quem revisa pouco é quem mais desiste quando atrasa?
- **Q1/Q2** contra as dores principais: existe um perfil em que a dor é mais forte? Esse pode ser o público inicial.

Faça os cruzamentos com um script Python curto, lendo o CSV. Só reporte um cruzamento se houver pelo menos 5 pessoas em cada grupo comparado.

### 4. Análise qualitativa das respostas abertas
Para cada pergunta aberta em `respostas_abertas.json`:
1. Leia **todas** as respostas antes de criar qualquer categoria.
2. Crie temas a partir do que aparece nas respostas, não a partir das funcionalidades planejadas. Um tema precisa de pelo menos 2 respostas.
3. Conte quantas respostas caem em cada tema (uma resposta pode ter mais de um).
4. Escolha um ou dois trechos curtos que representem bem cada tema.
5. Anote respostas surpreendentes ou que não se encaixam em nada. Elas costumam ser as mais valiosas.

Atenção especial a **Q6** (objetivos reais: classifique como acumulativo, prazo fixo, financeiro ou experiência), **Q12** (sentimentos ao abandonar, que orientam o tom do app) e **Q21** (ideias vindas das próprias pessoas).

### 5. Conectar com o produto
Use o campo `hipotese` de cada pergunta para avaliar as funcionalidades do MyFuture. Para cada uma, dê um veredito:
- **Sustentada**: os dados apontam claramente nessa direção.
- **Fraca**: há algum sinal, mas pouco ou contraditório.
- **Contrariada**: os dados apontam na direção oposta.
- **Sem dados**: a pesquisa não permite dizer.

Funcionalidades a avaliar: linha do tempo da vida, data desejada vs. data projetada, orçamento de tempo, rastreador de hábitos, revisão semanal, quebra de objetivos com IA, replanejamento inteligente, tom "honestidade sem punição". Inclua também qualquer **necessidade nova** que tenha surgido e não esteja no plano.

## Formato do relatório

Salve em `pesquisa/relatorio_AAAA-MM-DD.md`, com esta estrutura:

```markdown
# Relatório da pesquisa de descoberta: [data]

## Resumo
[3 a 5 frases: quantas respostas, as 2 ou 3 descobertas mais importantes e a principal surpresa]

## Quem respondeu
[Perfil em poucas linhas, com as bases]

## Principais descobertas
### [Descoberta 1]
**O que os dados mostram:** ...
**Interpretação:** ...
**Trechos:** "..."

## Hipóteses do produto
| Funcionalidade | Veredito | Evidência |
|---|---|---|

## Necessidades que não estavam no plano

## Limitações
[Tamanho e viés da amostra: por exemplo, se a maioria veio de um mesmo grupo de WhatsApp]

## Próximos passos sugeridos
[Inclua o que investigar nas entrevistas com quem deixou contato]
```

Ao terminar, apresente ao usuário apenas o resumo e a tabela de hipóteses na conversa, e indique o caminho do relatório completo.
