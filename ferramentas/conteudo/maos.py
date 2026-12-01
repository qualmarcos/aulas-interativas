"""Conteúdo PPP extra das aulas feitas à mão (nab2-unidade3, nab3-unidade4, nab3-unidade5, via-brasil1-unidade2).
Essas aulas têm content.js escrito em JavaScript, então o acréscimo é aplicado pelo motor ao abrir a aula:
gera ../../conteudo-extra.js (window.CONTEUDO_EXTRA) e copia as fotos da biblioteca usadas.
Uso: python3 ferramentas/conteudo/maos.py"""
import sys, json, re, shutil; from pathlib import Path; sys.path.insert(0, str(Path(__file__).parent))
from _base import tab, ex, role, reveal, ins

REPO = Path(__file__).resolve().parents[2]
def capa(subj, gram, goal, icon, num="Parte extra"): return {"type": "cover", "num": num, "subj": subj, "gram": gram, "goal": goal, "icon": icon, "menu": subj, "sec": True}
def mc(title, itens, lead="Escolha a opção adequada."):
    return {"type": "mc", "title": title, "lead": lead, "items": [{"q": q, "o": o, "a": a, "c": c} for q, o, a, c in itens]}
X = {}
# ============================ NAB2 · Unidade 3 · Roupa ============================
X["nab2-unidade3"] = {"inserir": [
 ins("Roupas, calçados e acessórios", "fim", role("Desfile da turma", "Uma pessoa “desfila”; outra é a apresentadora e descreve a roupa para a plateia.",
   ["Descreva: Ela está usando uma camisa azul listrada, de algodão…", "Fale do calçado e dos acessórios: Ele está de tênis branco e usa um relógio…", "A plateia comenta: Que elegante! / Combina com…"],
   ["Usei cor + material (de algodão, de couro).", "Fiz a concordância (camisa listrada, sapatos pretos).", "Usei estar de / usar."])),
 ins("Vestir, calçar e usar", "inicio", ex("Vestir, calçar, usar, pôr",
   "Hoje ela <b>está de</b> vestido verde. <b>Calçou</b> a sandália, <b>pôs</b> os brincos e <b>vestiu</b> o casaco porque estava frio.",
   "<p><b>vestir</b>: roupas (vestir uma camisa); <b>vestir-se</b>: arrumar-se (eu me visto rápido). Presente: <b>visto</b>, veste, vestimos, vestem.</p><p><b>calçar</b>: sapatos, meias, luvas. <b>usar</b>: o hábito ou acessórios (uso óculos; ela sempre usa saia). <b>pôr / colocar</b>: o gesto de colocar (pus o chapéu).</p><p><b>estar de</b> + roupa: descrever o que a pessoa veste agora (está de terno).</p>",
   tab(["espanhol", "português"], [["ponerse la camisa", "vestir / pôr a camisa"], ["ponerse los zapatos", "calçar os sapatos"], ["lleva gafas", "usa óculos"], ["lleva puesto un vestido", "está de vestido"]]),
   "<i>Ponerse</i> tem várias traduções: <b>vestir, calçar, pôr</b>. E <i>llevar</i> (roupa) → <b>usar</b> ou <b>estar de</b>; <b>levar</b> em português é carregar.",
   "<s>Eu visto os sapatos</s> → eu <b>calço</b> os sapatos. <s>Ela leva um vestido</s> (=carrega) → ela <b>está de</b> vestido.")),
 ins("Vestir, calçar e usar", "fim", reveal("O que você veste para…?", "Responda com vestir, calçar, usar e estar de.",
   [("…uma entrevista de emprego?", "Visto um terno / uma roupa social e calço sapatos fechados."), ("…ir à praia no Brasil?", "Uso biquíni ou sunga, calço chinelo e ponho protetor solar."), ("O que o professor está vestindo hoje?", "Ele está de camisa xadrez e calça jeans.")])),
 ins("Pôr: um verbo pequeno, muitos usos", "fim", role("Arrumando a mala", "Em dupla: vocês vão viajar amanhã. Arrumem a mala juntos.",
   ["Pergunte: Onde você pôs o carregador? Já pôs o passaporte na bolsa?", "Responda: Pus em cima da cama. / Ainda vou pôr. / Ponha na mochila!", "Contem o que vão pôr na mala para o calor e para o frio."],
   ["Usei ponho / põe / pus / pôs.", "Usei o imperativo ponha.", "Não confundi pôr com poder."])),
 ins("Conversar sobre costumes com curiosidade", "fim", reveal("Convites: diferenças entre culturas", "O livro (Lição 3) compara convites em culturas diferentes. Converse:",
   [("Um brasileiro diz “Aparece lá em casa!”. É um convite de verdade?", "Muitas vezes é só simpatia: se não marcar dia e hora, não é um convite firme."), ("A festa começa às 20h. A que horas os convidados chegam no Brasil? E no seu país?", "No Brasil, numa festa em casa, é normal chegar um pouco depois; em compromissos de trabalho, não."), ("O que se leva quando se é convidado para jantar?", "Uma sobremesa, um vinho ou flores. — E no seu país?")])),
]}
# ============================ NAB3 · Unidade 4 · Tempo ============================
X["nab3-unidade4"] = {"inserir": [
 ins("Regiões, estações e fenômenos", "fim", reveal("O tempo onde você mora", "Compare o clima da sua região com uma região do Brasil.",
   [("Quantas estações há no seu país? Como são?", "Na Costa Rica há duas: a estação seca (verão) e a chuvosa (inverno)."), ("Que fenômeno do tempo é comum onde você mora?", "Na minha região são comuns chuvas fortes à tarde / ventos / neblina."), ("Em que região do Brasil você gostaria de passar o inverno? Por quê?", "No Nordeste, porque faz calor o ano todo.")])),
 ins("Avisos com informação suficiente", "inicio", ex("Recomendar e avisar",
   "<b>Convém que</b> os participantes <b>levem</b> capa de chuva. <b>É necessário que</b> todos <b>cheguem</b> às 8h.",
   "<p>Expressões impessoais de recomendação + <b>que</b> + presente do subjuntivo: convém que, é necessário que, é preciso que, é melhor que, é recomendável que.</p><p>Aviso sem pessoa: infinitivo → <b>É necessário levar</b> documento. Também: <b>Recomenda-se</b> o uso de protetor.</p><p>Um bom aviso diz: o quê, quando, onde, o que levar e o que fazer se mudar o tempo.</p>",
   tab(["geral", "para alguém"], [["É preciso confirmar.", "É preciso que vocês confirmem."], ["Convém levar água.", "Convém que todos levem água."], ["Recomenda-se chegar cedo.", "Recomendamos que cheguem cedo."]]),
   "Igual ao espanhol: <i>conviene que lleven, es necesario que lleguen</i> → <b>convém que levem, é necessário que cheguem</b>.",
   "Depois dessas expressões + que, nada de indicativo: <s>é necessário que todos chegam</s> → <b>cheguem</b>.")),
]}
# ============================ VIA · Unidade 2 ============================
X["via-brasil1-unidade2"] = {
 "inserir": [
  ins("Masculino ou feminino?", "fim", role("O ou a? Caça aos erros", "Em dupla, escrevam um pequeno anúncio com cinco palavras da parte (o mapa, o dia, a moral, o moral, a cabeça, o cabeça…). Outra dupla confere o gênero.",
    ["Escrevam o anúncio: Procura-se o cabeça da equipe que perdeu o mapa…", "Troquem com outra dupla, que marca os erros de gênero.", "Expliquem os sentidos diferentes: a capital × o capital."],
    ["Usei palavras masculinas em -a.", "Usei pares com sentido diferente.", "Conferi a concordância dos adjetivos."])),
  ins("Regência verbal (2)", "inicio", ex("Regência: verbos e preposições (2)",
   "Ela <b>se lembrou do</b> encontro, mas <b>se esqueceu de</b> avisar. Ninguém <b>simpatizou com</b> a ideia.",
   "<p>Muitos verbos pedem uma preposição fixa, que se junta ao artigo: lembrar-se <b>de</b> (do, da), gostar <b>de</b>, simpatizar <b>com</b>, pensar <b>em</b> (no, na), assistir <b>a</b> (ao, à), chegar <b>a</b>.</p><p>Na conversa do Brasil é comum <i>chegar em</i> casa e <i>assistir o</i> jogo; na escrita formal: chegar <b>a</b> casa, assistir <b>ao</b> jogo.</p>",
   tab(["verbo", "português", "espanhol"], [["lembrar-se", "de", "acordarse de"], ["simpatizar", "com", "simpatizar con"], ["pensar", "em", "pensar en"], ["assistir (ver)", "a", "ver (sin a)"], ["namorar", "— (namorar alguém)", "ser novio de"], ["casar-se", "com", "casarse con"]]),
   "Atenção aos que mudam: <i>pensar en</i> → pensar <b>em</b>; <i>ver un partido</i> → assistir <b>a</b> um jogo; <i>ser novio de</i> → <b>namorar</b> (sem preposição).",
   "<s>Namorar com</s> (comum na fala) → na escrita: <b>namorar alguém</b>.")),
  ins("Regência verbal (2)", "fim", reveal("Fale de você", "Responda com a preposição certa.",
   [("De que você sempre se esquece?", "Sempre me esqueço de levar o guarda-chuva / das senhas."), ("Em que você pensa antes de dormir?", "Penso no dia seguinte / nos meus planos."), ("A que série você assistiu recentemente?", "Assisti a… / Assisti à série…")])),
 ],
 "novas": [{"antes_de": "fim", "slides": [
  capa("Identidade e preconceito racial", "Cena brasileira: O negro — o preconceito racial · vocabulário · opinião", "Discutir identidade e preconceito com respeito e argumentos.", "✊🏾"),
  ex("Identidade e preconceito no Brasil",
   "“O Brasil é um país diverso, mas a diversidade nem sempre significa igualdade.” (tema da Cena brasileira, Unidade 2)",
   "<p>No Censo de 2022, a maioria dos brasileiros se declarou <b>parda</b> (45,3%) ou <b>preta</b> (10,2%). Mesmo assim, há <b>desigualdade</b> de renda, de acesso à educação e de oportunidades.</p><p>Datas e fatos: a <b>Lei Áurea</b> (13 de maio de 1888) aboliu a escravidão — o Brasil foi o último país das Américas a fazê-lo; o <b>20 de novembro</b>, Dia de Zumbi e da Consciência Negra, é feriado nacional desde 2024; a <b>Lei de Cotas</b> (2012) reserva vagas nas universidades federais.</p>",
   tab(["palavra", "sentido"], [["preconceito", "opinião negativa formada antes de conhecer"], ["discriminação", "tratar alguém de forma desigual"], ["racismo", "discriminação por cor ou origem (crime no Brasil)"], ["desigualdade", "diferença injusta de oportunidades"], ["cotas / ações afirmativas", "medidas para reduzir a desigualdade"]]),
   "<i>Prejuicio</i> → <b>preconceito</b> (falso amigo: <b>prejuízo</b> = perda de dinheiro).",
   "<b>Negro</b> e <b>preto</b> são as palavras usadas pelo movimento negro e pelo IBGE; evite eufemismos como “moreninho”."),
  mc("Você entendeu?", [("O que foi a Lei Áurea?", ["A lei que aboliu a escravidão em 1888.", "A lei de cotas de 2012.", "A lei do feriado de 20 de novembro."], 0, "13 de maio de 1888."),
   ("Em português, <i>prejuicio</i> é…", ["prejuízo", "preconceito", "preocupação"], 1, "Prejuízo = perda (falso amigo)."),
   ("Por que existe o Dia da Consciência Negra?", ["Para lembrar Zumbi dos Palmares e a luta contra o racismo.", "Para comemorar o fim do Império.", "Para celebrar o Carnaval."], 0, "20 de novembro: data da morte de Zumbi (1695).")]),
  role("Roda de conversa", "Converse em grupo com respeito. Use o subjuntivo e os conectores da unidade.",
   ["Existe preconceito no seu país? Contra quem? Dê um exemplo sem citar nomes.", "O que é preciso fazer para que haja mais igualdade? (É preciso que… / Talvez…)", "Você concorda com as cotas? Dê um argumento a favor e um contra antes de opinar."],
   ["Usei o vocabulário (preconceito, discriminação, desigualdade).", "Usei o subjuntivo (para que, é preciso que, talvez).", "Respeitei opiniões diferentes."]),
 ]}],
}

# ---------- grava conteudo-extra.js e copia as fotos usadas ----------
(REPO / "conteudo-extra.js").write_text("/* Gerado por ferramentas/conteudo/maos.py — conteúdo PPP das aulas feitas à mão, aplicado pelo motor ao abrir a aula. */\nwindow.CONTEUDO_EXTRA = "
                                         + json.dumps(X, ensure_ascii=False) + ";\n")
LIB = REPO / "ferramentas/imagens"; cred = json.loads((LIB / "creditos.json").read_text())
for d, v in X.items():
    usadas = {k for k in re.findall(r"img/([\w\-]+)\.jpg", json.dumps(v)) if (LIB / f"{k}.jpg").exists()}
    if not usadas: continue
    arq = REPO / d / "credits.js"; s = arq.read_text(); atual = json.loads(s[s.index("{"):s.rindex("}") + 1])
    for k in usadas: shutil.copyfile(LIB / f"{k}.jpg", REPO / d / "img" / f"{k}.jpg"); atual[k] = cred[k]
    arq.write_text("window.CREDITS=" + json.dumps(atual, ensure_ascii=False, indent=1) + ";\n")
print("conteudo-extra.js:", {d: sum(len(i["slides"]) for i in v.get("inserir", [])) + sum(len(b["slides"]) for b in v.get("novas", [])) for d, v in X.items()})
