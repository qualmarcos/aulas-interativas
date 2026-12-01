"""Funções comuns para escrever o conteúdo PPP (explica = Apresentação, role/reveal = Produção)."""
import json
from pathlib import Path

def tab(cab, linhas):
    h = "".join(f"<th>{c}</th>" for c in cab)
    return "<table class='conj'><tr>" + h + "</tr>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in l) + "</tr>" for l in linhas) + "</table>"
def ex(title, ctx, regra, tabela="", es="", atencao="", lead=""):
    d = {"type": "explica", "title": title, "ctx": ctx, "regra": regra}
    for k, v in (("tabela", tabela), ("es", es), ("atencao", atencao), ("lead", lead)):
        if v: d[k] = v
    return d
def role(title, lead, cards, check, img=None):
    d = {"type": "role", "title": title, "lead": lead, "cards": cards, "check": check}
    if img: d["img"] = img
    return d
def reveal(title, lead, itens):
    return {"type": "reveal", "title": title, "lead": lead, "items": [{"q": q, "a": a} for q, a in itens]}
def ins(secao, onde, *slides): return {"secao": secao, "onde": onde, "slides": list(slides)}
def salvar(arquivo, C, sobre):
    out = Path(arquivo).with_suffix(".json")
    out.write_text(json.dumps({"_sobre": sobre, **C}, ensure_ascii=False, indent=1) + "\n")
    n = sum(len(s["slides"]) for v in C.values() for s in v.get("inserir", []))
    print(out.name, n, "slides")
