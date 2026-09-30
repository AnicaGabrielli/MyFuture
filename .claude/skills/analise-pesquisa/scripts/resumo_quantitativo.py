#!/usr/bin/env python3
"""
Gera o resumo quantitativo das respostas da pesquisa exportadas do Google Forms.

Uso:
    python resumo_quantitativo.py respostas.csv [--saida resumo.md] [--abertas abertas.json]

- Conta as perguntas fechadas (escolha única e múltipla), separando corretamente
  as opções conhecidas das respostas digitadas em "Outro".
- Exporta as respostas abertas para um JSON (sem a coluna de contato) para a
  análise qualitativa.
- Usa só a biblioteca padrão do Python.
"""
import argparse
import csv
import json
import sys
import unicodedata
from collections import Counter
from pathlib import Path

REF = Path(__file__).resolve().parent.parent / "references" / "perguntas.json"


def normalizar(texto):
    texto = unicodedata.normalize("NFKD", texto or "").encode("ascii", "ignore").decode()
    return " ".join(texto.lower().split())


def achar_coluna(titulo, cabecalhos):
    alvo = normalizar(titulo)
    for c in cabecalhos:
        if normalizar(c) == alvo:
            return c
    for c in cabecalhos:  # tolera pequenas edições no título
        if normalizar(c).startswith(alvo[:40]):
            return c
    return None


def separar_multipla(resposta, opcoes):
    """Separa uma resposta de caixa de seleção em opções conhecidas + 'Outro'."""
    restante = resposta
    escolhidas = []
    for op in sorted(opcoes, key=len, reverse=True):
        if op in restante:
            escolhidas.append(op)
            restante = restante.replace(op, "")
    sobra = restante.strip(" ,;")
    return escolhidas, (sobra or None)


def barra(pct, largura=20):
    cheio = round(pct / 100 * largura)
    return "█" * cheio + "░" * (largura - cheio)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--saida", default="resumo_quantitativo.md")
    ap.add_argument("--abertas", default="respostas_abertas.json")
    args = ap.parse_args()

    ref = json.loads(REF.read_text(encoding="utf-8"))
    with open(args.csv, encoding="utf-8-sig", newline="") as f:
        leitor = csv.DictReader(f)
        cabecalhos = leitor.fieldnames or []
        linhas = list(leitor)

    n = len(linhas)
    if n == 0:
        sys.exit("O CSV não tem respostas.")

    col_contato = achar_coluna(ref["coluna_contato"], cabecalhos)
    contatos = sum(1 for l in linhas if col_contato and l.get(col_contato, "").strip())

    saida = [f"# Resumo quantitativo da pesquisa\n", f"**Total de respostas:** {n}  "]
    saida.append(f"**Toparam conversar:** {contatos} (contatos omitidos deste relatório)\n")
    if n < 30:
        saida.append(f"> ⚠️ Amostra pequena ({n} respostas). Trate os percentuais como sinais, não como conclusões.\n")

    abertas = {}
    nao_encontradas = []
    parte_atual = None

    for p in ref["perguntas"]:
        col = achar_coluna(p["titulo"], cabecalhos)
        if not col:
            nao_encontradas.append(f'{p["id"]}: {p["titulo"]}')
            continue
        if p["parte"] != parte_atual:
            parte_atual = p["parte"]
            saida.append(f"\n## {parte_atual}\n")

        valores = [l.get(col, "").strip() for l in linhas]
        respondidas = [v for v in valores if v]

        if p["tipo"] == "aberta":
            abertas[p["id"]] = {"titulo": p["titulo"], "hipotese": p["hipotese"], "respostas": respondidas}
            saida.append(f"**{p['id']}. {p['titulo']}** *(aberta)*: {len(respondidas)} respostas. Ver análise qualitativa.\n")
            continue

        cont, outros = Counter(), []
        for v in respondidas:
            if p["tipo"] == "multipla":
                escolhidas, sobra = separar_multipla(v, p["opcoes"])
                cont.update(escolhidas)
            else:
                escolhidas, sobra = ([v], None) if v in p["opcoes"] else ([], v)
                cont.update(escolhidas)
            if sobra:
                cont["Outro"] += 1
                outros.append(sobra)

        base = len(respondidas) or 1
        nota = " *(múltipla escolha: a soma passa de 100%)*" if p["tipo"] == "multipla" else ""
        saida.append(f"**{p['id']}. {p['titulo']}**{nota}  \nRespondentes: {len(respondidas)}\n")
        saida.append("| Opção | Qtd | % | |\n|---|---:|---:|---|")
        for op in p["opcoes"] + (["Outro"] if cont["Outro"] else []):
            pct = cont[op] / base * 100
            saida.append(f"| {op} | {cont[op]} | {pct:.0f}% | {barra(pct)} |")
        if outros:
            saida.append("\nRespostas em \"Outro\": " + "; ".join(f'"{o}"' for o in outros))
            abertas[f"{p['id']}_outro"] = {"titulo": p["titulo"] + " (Outro)", "hipotese": p["hipotese"], "respostas": outros}
        saida.append("")

    if nao_encontradas:
        saida.append("\n## ⚠️ Perguntas não encontradas no CSV\n")
        saida += [f"- {x}" for x in nao_encontradas]

    Path(args.saida).write_text("\n".join(saida), encoding="utf-8")
    Path(args.abertas).write_text(json.dumps(abertas, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{n} respostas processadas -> {args.saida} e {args.abertas}")
    if nao_encontradas:
        print(f"Atenção: {len(nao_encontradas)} pergunta(s) não encontrada(s) no CSV.")


if __name__ == "__main__":
    main()
