"""Gera livros-refs.js: para cada aula, a lição do livro-base e a página de cada parte (capa).
As páginas vêm de ferramentas/livros_paginas.py (conferidas nos livros); a correspondência lição ↔ aula, de livros.json.
Uso: python3 ferramentas/livros_refs.py   (depois: node ferramentas/gerar_sumario.js para atualizar o sumário)"""
import json, re, sys, unicodedata
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "ferramentas"))
from livros_paginas import P

LIVROS = json.loads((REPO / "ferramentas/livros.json").read_text())
txt = (REPO / "sumario/dados.js").read_text()
SUM = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")
GENERICAS = re.compile(r"^(saida|jogo da forca|o que vou levar|uma decisao|pausa: como)")

refs, sem = {}, []
for B in LIVROS:
    tab = P.get(B["id"], {})
    for li in B["licoes"]:
        for d in li["site"]:
            aula = next((l for l in SUM["lessons"] if l["dir"] == d), None)
            if not aula: continue
            r = refs.setdefault(d, {"livro": B["nome"], "licoes": [], "capas": {}})
            r["licoes"].append({"n": li["n"], "t": li["titulo"], "pg": li["pg"], "ex": li.get("ex")})
            ordem = [li["n"]] + [x["n"] for x in B["licoes"] if x["n"] != li["n"]]
            for pt in aula["parts"]:
                if pt["subj"] in r["capas"] or GENERICAS.search(norm(pt["subj"])): continue
                alvo = norm(pt["subj"] + " :: " + pt["gram"])
                achou = None
                # 1º o nome da capa (nesta lição e depois nas outras do livro); 2º assunto + estrutura, só nesta lição
                for texto, licoes in ((norm(pt["subj"]), ordem), (alvo, [li["n"]])):
                    for n in licoes:
                        for rx, p, e in tab.get(n, []):
                            if re.search(rx, texto):
                                achou = {"n": n, "t": next(x["titulo"] for x in B["licoes"] if x["n"] == n), "p": p, "e": e}; break
                        if achou: break
                    if achou: break
                if achou: r["capas"][pt["subj"]] = achou
                elif "revis" not in d: sem.append(f"{d}: {pt['subj']}")
(REPO / "livros-refs.js").write_text("/* Gerado por ferramentas/livros_refs.py — lição e páginas do livro-base de cada aula.\n   O motor mostra 📘 nas capas e nos slides e cria o slide “📘 No livro”. */\nwindow.LIVRO_REFS = "
                                      + json.dumps(refs, ensure_ascii=False) + ";\n")
tot = sum(1 for d in refs for l in SUM["lessons"] if l["dir"] == d for pt in l["parts"] if not GENERICAS.search(norm(pt["subj"])))
print(f"{len(refs)} aulas · {sum(len(r['capas']) for r in refs.values())} de {tot} capas com página")
print("Sem página (fora das revisões):", len(sem)); print("\n".join(sem))
