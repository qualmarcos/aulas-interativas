"""Mapa dos livros-base → aulas.  Uso: python3 ferramentas/livros_gerar.py  (precisa de pymupdf? não: só lê o OCR)
1) OCR (uma vez, no Mac):  swiftc -O ferramentas/ocr_livro.swift -o /tmp/ocr && /tmp/ocr ~/Downloads/"Novo Avenida Brasil 1.pdf" ~/Documents/livros-base/ocr/"Novo Avenida Brasil 1.ocr.txt"
2) Este script: separa o texto por lição em ~/Documents/livros-base/<livro>/ (uso interno, NÃO publicar)
   e escreve ferramentas/livros.json (sumário dos livros + cobertura nas aulas; editar em livros_mapa.py).
3) node ferramentas/gerar_sumario.js  → aba 📚 Livros do sumário."""
import re, json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from livros_mapa import LIVROS
OUT = os.path.expanduser("~/Documents/livros-base")
def paginas(txt):
    parts = re.split(r"\n\n=== PÁGINA (\d+) ===\n", txt)
    return {int(parts[i]): parts[i + 1] for i in range(1, len(parts), 2)}
SEC = re.compile(r"^([AaBbCcDdEeАВС])\s?([1-9ZzЗз])$")
def secoes(pgs, ini, fim, off):
    out = []
    for p in range(ini, fim + 1):
        linhas = pgs.get(p + off, "").split("\n")
        for i, l in enumerate(linhas):
            m = SEC.match(l.strip())
            if m:
                a = {"А": "A", "В": "B", "С": "C"}.get(m.group(1), m.group(1)).upper()
                n = {"Z": "2", "z": "2", "З": "3", "з": "3"}.get(m.group(2), m.group(2))
                tit = next((x.strip() for x in linhas[i + 1:i + 3] if len(x.strip()) > 3), "")
                out.append([a + n, tit[:70], p])
    seen, res = set(), []
    for s in out:
        if s[0] not in seen: seen.add(s[0]); res.append(s)
    return res
mapa = []
for L in LIVROS:
    pgs = paginas(open(f"{OUT}/ocr/{L['arquivo'][:-4]}.ocr.txt").read())
    d = os.path.join(OUT, L["id"]); os.makedirs(d, exist_ok=True)
    for k, li in enumerate(L["licoes"]):
        if "pdf" in li: a, b = li["pdf"]; texto = [(p, pgs.get(p, "")) for p in range(a, b + 1)]; li["sec"] = []
        else:
            off, offx = L["offset"], L["offsetEx"]
            texto = [(p + off, pgs.get(p + off, "")) for p in range(li["pg"][0], li["pg"][1] + 1)]
            texto += [(p + offx, pgs.get(p + offx, "")) for p in range(li["ex"][0], li["ex"][1] + 1)]
            li["pdf"] = [li["pg"][0] + off, li["pg"][1] + off]; li["pdfEx"] = [li["ex"][0] + offx, li["ex"][1] + offx]
            li["sec"] = secoes(pgs, li["pg"][0], li["pg"][1], off)
        nome = f"{k + 1:02d} {li['n']} - {li['titulo']}".replace("/", "-")
        cab = f"{L['nome']} · {li['n']}: {li['titulo']}\nTemas: {li['temas']}\nComunicação: {li['com']}\nGramática: {' · '.join(li['gram'])}\nPáginas do PDF: {li['pdf']}" + (f" · exercícios {li['pdfEx']}" if 'pdfEx' in li else "") + "\n(Texto extraído por OCR do livro; uso interno, não publicar.)\n"
        open(os.path.join(d, nome + ".txt"), "w").write(cab + "".join(f"\n\n=== PDF p. {p} ===\n{t}" for p, t in texto))
    mapa.append(L)
open(os.path.join(OUT, "LEIA-ME.txt"), "w").write("Livros-base das aulas (Intercultura).\nCada arquivo = uma lição/unidade com o texto do OCR (livro-texto + livro de exercícios), para criar conteúdo e atividades.\nUso interno: os livros têm direitos autorais; NÃO publicar estes textos no GitHub.\nMapa e cobertura: aba 📚 Livros do sumário (aulas-interativas/sumario) · dados em ferramentas/livros.json.\nPDFs originais: ~/Downloads (Novo Avenida Brasil 1-3, Via Brasil, VIA Curriculum).\n")
for L in mapa:
    for li in L["licoes"]: li.pop("sec", None)  # seções do OCR ficam só nos textos locais (detecção incompleta)
json.dump(mapa, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "livros.json"), "w"), ensure_ascii=False, indent=1)
for L in mapa:
    for li in L["licoes"]: print(L["id"], li["n"], li["pdf"], len(li.get("sec", [])), "seções", [s[0] for s in li.get("sec", [])][:12])
