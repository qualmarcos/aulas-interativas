"""Troca automática das fotos genéricas (amigos, workteam, phone…) por fotos do mesmo tipo de cena
da biblioteca ferramentas/imagens/, em rodízio entre as aulas (sem repetir dentro de uma aula).
Gera imagens_auto.json (trocar_img), aplicado por aplicar_correcoes.py. Rode depois das trocas manuais."""
import json, re
from pathlib import Path
REPO = Path(__file__).resolve().parents[2]
POOL = {
 "conversa": ["g-conversa-1", "g-conversa-2", "g-conversa-3", "g-conversa-4", "g-conversa-5", "amigos-cumprimento", "conversa-cafe", "conversa-rua", "sala-conversa", "debate-grupo", "rio-jovens", "pizza-amigos"],
 "celular": ["g-celular-1", "g-celular-2", "mensagem-celular"], "agenda": ["g-agenda-1", "calendario", "despertador"],
 "cozinha": ["g-cozinha-1", "g-cozinha-2", "g-cozinha-3"], "onibus": ["g-onibus-1", "g-onibus-2", "g-onibus-3", "onibus-bahia", "rodoviaria-poa"],
 "familia": ["g-familia-1", "avo-neto", "jantar-familia"], "compras": ["g-compras-1", "g-compras-2", "feira-sp", "barraca-frutas"],
 "maos": ["paneleira-goiabeiras"], "escritorio": ["g-escritorio-1", "g-escritorio-2", "g-escritorio-3"],
 "estudo": ["g-estudo-1", "g-estudo-2", "cadernos", "recepcao-curso"], "retrato": ["g-retrato-1", "g-retrato-2", "g-retrato-3"],
 "festa": ["g-festa-1", "g-festa-2", "g-festa-3"], "parque": ["g-parque-1", "g-parque-2", "g-parque-3", "parque-redencao", "orla-guaiba"],
 "viagem": ["mapa-rua", "turistas-fotos"], "cafe": ["g-cafe-1", "g-cafe-2", "g-cafe-3", "xicara-cafe", "dois-cafes"],
}
KEY = {"amigos": "conversa", "workteam": "conversa", "phone": "celular", "agenda": "agenda", "cooking": "cozinha", "bus": "onibus", "familia": "familia",
       "shopping": "compras", "maos": "maos", "escritorio": "escritorio", "caderno": "estudo", "livros-xicara": "estudo", "teacher": "estudo",
       "retrato": "retrato", "presente": "festa", "parque": "parque", "bicicleta": "parque", "mapa-viagem": "viagem", "cafe-janela": "cafe"}
cont = {k: 0 for k in POOL}; out = {}
for d in sorted(p.parent.name for p in REPO.glob("*/content.js")):
    if not re.match(r"(nab|via)\d", d): continue
    linhas = [l for l in (REPO / d / "content.js").read_text().split("\n") if l.startswith("  {")]
    try: [json.loads(l.strip().rstrip(",")) for l in linhas]
    except ValueError: continue  # aula feita à mão (content.js em JavaScript)
    if not linhas: continue
    usados, trocas = set(), []
    for l in linhas:
        s = json.loads(l.strip().rstrip(","))
        if s.get("type") in ("match", "memory", "credits"): continue
        nome = s.get("title") or s.get("menu")
        for k in dict.fromkeys(re.findall(r"img/([\w\-]+)\.jpg", l)):
            if k not in KEY or not nome: continue
            pool = POOL[KEY[k]]
            for _ in range(len(pool)):
                esc = pool[cont[KEY[k]] % len(pool)]; cont[KEY[k]] += 1
                if esc not in usados: break
            usados.add(esc); trocas.append({"slide": nome, "de": k, "para": esc})
    if trocas: out[d] = {"trocar_img": trocas}
(Path(__file__).with_name("imagens_auto.json")).write_text(json.dumps({"_sobre": "gerado por imagens_auto.py", **out}, ensure_ascii=False, indent=1) + "\n")
print(len(out), "aulas ·", sum(len(v["trocar_img"]) for v in out.values()), "trocas")
