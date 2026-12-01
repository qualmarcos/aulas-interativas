"""Aplica ferramentas/correcoes.json (títulos, capas e slides revisados) nas aulas geradas.
Usado por gerar_aulas.py e também sozinho, sobre os content.js já gerados:
    python3 ferramentas/aplicar_correcoes.py"""
import html
import re
import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
COR = {k: v for k, v in json.loads((REPO / "ferramentas/correcoes.json").read_text()).items() if not k.startswith("_")}
# conteúdo novo baseado nos livros (método PPP): ferramentas/conteudo/<nivel>.json, mesmo formato; "inserir" soma-se ao de correcoes.json
for _arq in sorted((REPO / "ferramentas/conteudo").glob("*.json")):
    for _k, _v in json.loads(_arq.read_text()).items():
        if _k.startswith("_"): continue
        _d = COR.setdefault(_k, {})
        for _c, _x in _v.items():
            if isinstance(_x, list): _d[_c] = _d.get(_c, []) + _x
            elif isinstance(_x, dict): _d.setdefault(_c, {}).update(_x)
            else: _d[_c] = _x
e = lambda s: html.escape(str(s), quote=False)


def novo_titulo(pasta, titulo):
    return COR.get(pasta, {}).get("titulo", titulo)


def trocar_capas_texto(pasta, texto):
    """Troca nomes de capas dentro de listas 'A · B · C' (capa geral e cartão do launcher)."""
    for velho, (novo, _) in COR.get(pasta, {}).get("capas", {}).items():
        partes = texto.split(" · ")
        texto = " · ".join(novo if p == velho else p for p in partes)
    return texto


def corrigir(pasta, S, titulo):
    """Devolve (S, titulo) corrigidos. 'titulo' é o título que o gerador usou."""
    c = COR.get(pasta)
    if not c: return S, titulo
    novo = c.get("titulo", titulo)
    for s in S:
        if s.get("type") == "cover" and s.get("main"):
            s["subj"] = novo; s["gram"] = trocar_capas_texto(pasta, s.get("gram", ""))
        elif s.get("type") == "html" and s.get("menu") == titulo and novo != titulo:
            s["menu"] = novo; s["html"] = s["html"].replace(f"<h1>{e(titulo)}</h1>", f"<h1>{e(novo)}</h1>")
        elif s.get("type") == "cover" and s.get("subj") in c.get("capas", {}):
            n, g = c["capas"][s["subj"]]
            s["subj"] = s["menu"] = n
            if g: s["gram"] = g
    # seções novas (conteúdo do livro-base que faltava): entram antes da capa indicada; as capas são renumeradas
    for bloco in c.get("novas", []):
        primeira = next((x for x in bloco["slides"] if x.get("type") == "cover"), None)
        if primeira and any(x.get("type") == "cover" and x.get("subj") == primeira["subj"] for x in S): continue
        k = next((i for i, x in enumerate(S) if x.get("type") == "cover" and x.get("subj") == bloco["antes_de"]), None)
        if k is None:  # "fim": antes do fechamento da aula (O que já consigo fazer? / passaporte), senão antes da forca/créditos
            k = next((i for i, x in enumerate(S) if re.search(r"(?i)o que j[aá] consigo|passaporte de sa[ií]da|o que eu revisei", (x.get("title") or "") + (x.get("menu") or ""))), None)
            if k is None: k = next((i for i, x in enumerate(S) if x.get("type") in ("hangman", "credits")), len(S))
        S[k:k] = [dict(x) for x in bloco["slides"]]
    # inserir slides numa seção existente: "inicio" = depois da 1ª explicação (html) da seção; "fim" = antes da próxima capa
    for ins in c.get("inserir", []):
        titulos = {x.get("title") for x in S}
        novos = [dict(x) for x in ins["slides"] if x.get("title") not in titulos]
        if not novos: continue
        k = next((i for i, x in enumerate(S) if x.get("type") == "cover" and x.get("subj") == ins["secao"]), None)
        if k is None: print(f"  ⚠ {pasta}: seção não encontrada: {ins['secao']}"); continue
        fim = next((i for i in range(k + 1, len(S)) if S[i].get("type") in ("cover", "hangman", "credits")), len(S))
        if ins.get("onde") == "fim": pos = fim
        else:
            pos = k + 1
            while pos < fim and S[pos].get("type") == "html" and pos == k + 1: pos += 1
        S[pos:pos] = novos
    # trocar imagens genéricas por fotos do tema (biblioteca ferramentas/imagens/, com créditos)
    for tr in c.get("trocar_img", []):
        for i, x in enumerate(S):
            if tr["slide"] in (x.get("title"), x.get("menu")):
                S[i] = json.loads(json.dumps(x, ensure_ascii=False).replace(f'img/{tr["de"]}.jpg', f'img/{tr["para"]}.jpg'))
    if c.get("novas"):
        n = 0
        for x in S:
            if x.get("type") == "cover" and not x.get("main"): n += 1; x["num"] = f"Parte {n}"
    for t, campos in c.get("slides", {}).items():
        alvo = [s for s in S if s.get("title") == t]
        if not alvo and not any(s.get("title") == campos.get("title") for s in S): print(f"  ⚠ {pasta}: slide não encontrado: {t}")
        for s in alvo: s.update(campos)
    return S, novo


LIB = REPO / "ferramentas/imagens"
def imagens_biblioteca(pasta):
    """Copia para a aula as fotos da biblioteca usadas no content.js e junta os créditos em credits.js."""
    import re, shutil
    txt = (REPO / pasta / "content.js").read_text()
    usadas = {k for k in re.findall(r"img/([\w\-]+)\.jpg", txt) if (LIB / f"{k}.jpg").exists()}
    if not usadas: return 0
    cred = json.loads((LIB / "creditos.json").read_text())
    arq = REPO / pasta / "credits.js"; s = arq.read_text() if arq.exists() else "window.CREDITS={};"
    atual = json.loads(s[s.index("{"):s.rindex("}") + 1])
    for k in usadas:
        shutil.copyfile(LIB / f"{k}.jpg", REPO / pasta / "img" / f"{k}.jpg")
        atual[k] = cred[k]
    arq.write_text("window.CREDITS=" + json.dumps(atual, ensure_ascii=False, indent=1) + ";\n")
    return len(usadas)


def corrigir_cartao(card):
    pasta = card["dir"].rstrip("/")
    card["title"] = novo_titulo(pasta, card["title"])
    card["gram"] = trocar_capas_texto(pasta, card["gram"])
    return card


if __name__ == "__main__":
    for pasta in COR:
        f = REPO / pasta / "content.js"
        linhas = f.read_text().split("\n")
        idx = [i for i, l in enumerate(linhas) if l.startswith("  {")]
        S = [json.loads(linhas[i].strip().rstrip(",")) for i in idx]
        principal = next(s for s in S if s.get("type") == "cover" and s.get("main"))
        antigo = principal["subj"]
        # o título antigo pode já ter sido trocado: recupera pelo slide de apresentação
        S, novo = corrigir(pasta, S, antigo)
        linhas = linhas[:idx[0]] + ["  " + json.dumps(s, ensure_ascii=False) + "," for s in S] + linhas[idx[-1] + 1:]
        for i, l in enumerate(linhas):
            if l.startswith("const LESSON = "):
                L = json.loads(l[len("const LESSON = "):].rstrip(";"))
                L["foot"] = f'{L["short"]} · {novo}'
                linhas[i] = "const LESSON = " + json.dumps(L, ensure_ascii=False) + ";"
        f.write_text("\n".join(linhas)); n = imagens_biblioteca(pasta)
        print(pasta, "ok", "" if novo == antigo else f"→ {novo}", f"· {n} fotos da biblioteca" if n else "")
    arq = REPO / "ferramentas/aulas_geradas.json"
    lista = [corrigir_cartao(c) for c in json.loads(arq.read_text())]
    arq.write_text(json.dumps(lista, ensure_ascii=False, indent=1))
    (REPO / "aulas-geradas.js").write_text("/* Gerado por ferramentas/gerar_aulas.py — cartões do launcher para as aulas geradas dos flipcharts 2026. */\nwindow.AULAS_GERADAS = "
                                            + json.dumps(lista, ensure_ascii=False, indent=1) + ";\n")
    print("cartões ok")
