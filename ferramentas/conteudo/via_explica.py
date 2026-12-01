"""Explicações (Apresentação do PPP) com comparação ao espanhol para as partes que já existiam no VIA.
Uso: python3 ferramentas/conteudo/via_explica.py && python3 ferramentas/aplicar_correcoes.py"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).parent))
from _base import tab, ex, ins, salvar

C = {}
def e(aula, secao, *a, **k): C.setdefault(aula, {"inserir": []})["inserir"].append(ins(secao, "inicio", ex(*a, **k)))
def reg(aula, secao, n, linhas, es, at, ctx):
    e(aula, secao, f"Regência ({n}): português × espanhol", ctx,
      "<p>Cada verbo escolhe a sua preposição, que se junta ao artigo (de + o = <b>do</b>, em + a = <b>na</b>, a + a = <b>à</b>, por + o = <b>pelo</b>). Aprenda o verbo <b>com</b> a preposição.</p>",
      tab(["português", "espanhol", "exemplo"], linhas), es, at)

# ---------------- UNIDADE 1 ----------------
e("via1-unidade1", "Ser, estar e ficar", "Ser, estar e ficar",
  "Ela <b>é</b> passista. Hoje <b>está</b> nervosa. Quando a escola entrou, <b>ficou</b> emocionada. O barracão <b>fica</b> no Centro.",
  "<p><b>ser</b>: identidade, características, onde acontece um evento (O desfile é na Sapucaí).</p><p><b>estar</b>: estado no momento.</p><p><b>ficar</b>: (1) mudança de estado (ficou triste), (2) permanecer (fiquei em casa), (3) localização fixa (o hotel fica no centro).</p>",
  tab(["espanhol", "português"], [["se puso triste", "ficou triste"], ["me quedé en casa", "fiquei em casa"], ["el hotel está en el centro", "o hotel fica (é) no centro"], ["la fiesta es en mi casa", "a festa é na minha casa"]]),
  "<b>ficar</b> cobre três verbos do espanhol: <i>ponerse, quedarse</i> e <i>estar</i> (lugar fixo).",
  "<s>O museu está no centro</s> soa estranho: use <b>fica</b> (ou é).")
e("via1-unidade1", "Pronomes oblíquos", "Pronomes oblíquos: o, lo, no",
  "Comprei o presente e <b>o</b> entreguei. Vou entregá-<b>lo</b> amanhã. Eles compraram-<b>no</b> ontem.",
  "<p><b>o, a, os, as</b> mudam conforme o fim do verbo: depois de <b>-r, -s, -z</b> → <b>lo, la</b> (e o verbo perde a letra: comprar → comprá-lo; fiz → fi-lo); depois de som nasal (<b>-m, -ão, -õe</b>) → <b>no, na</b> (compraram-no, põe-na).</p><p>No Brasil, na fala, o pronome vem antes do verbo (Eu <b>o</b> vi) ou é trocado por <i>ele</i> (vi ele). Na escrita formal, siga as regras.</p>",
  tab(["espanhol", "português (escrita)"], [["lo compré", "comprei-o / eu o comprei"], ["voy a comprarlo", "vou comprá-lo"], ["lo compraron", "compraram-no"], ["dámelo", "dê-mo (raro) → me dê isso"]]),
  "O espanhol junta o pronome ao infinitivo sem mudança (<i>comprarlo</i>); o português tira o <b>r</b> e acentua: <b>comprá-lo, vendê-lo, abri-lo</b>.",
  "<s>Comprar-lo</s> → <b>comprá-lo</b>; <s>compraram-o</s> → <b>compraram-no</b>.")
e("via1-unidade1", "Sílabas e acentuação", "Acentuação: português × espanhol",
  "café · você · sofá · fácil · lâmpada · pública · saúde · país",
  "<p>Português tem três sinais: <b>agudo</b> (´) para vogal aberta (café, fácil), <b>circunflexo</b> (^) para vogal fechada (você, lâmpada) e <b>til</b> (~) para nasal (mão, põe). Todas as proparoxítonas levam acento.</p><p>Paroxítonas terminadas em <b>-l, -r, -x, -ão, -um, -i(s)</b> levam acento: fácil, açúcar, tórax, órgão, álbum, táxi.</p>",
  tab(["espanhol", "português"], [["teléfono", "telefone"], ["fácil", "fácil"], ["acción", "ação"], ["está / esta", "está / esta"], ["sábado", "sábado"], ["inglés", "inglês"]]),
  "Muitas palavras perdem o acento do espanhol (<i>acción → ação</i>, <i>razón → razão</i>) e outras ganham o circunflexo (<i>inglés → inglês</i>, <i>bebé → bebê</i>).",
  "<b>pôr</b> (verbo) × <b>por</b> (preposição); <b>pôde</b> (passado) × <b>pode</b> (presente): acentos diferenciais que continuam.")
reg("via1-unidade1", "Regência verbal (1)", 1,
    [["acreditar <b>em</b>", "creer en", "Acredito em você."], ["aconselhar alguém <b>a</b> + inf.", "aconsejar + inf.", "Aconselhei-o a estudar."], ["acabar <b>de</b> + inf.", "acabar de", "Acabei de chegar."], ["agradar <b>a</b>", "agradar a", "O samba agradou ao público."], ["aborrecer-se <b>com</b>", "enfadarse con", "Aborreceu-se com o vizinho."]],
    "Quase igual. A diferença está em <b>aconselhar a</b> + infinitivo (<i>le aconsejé estudiar</i> → aconselhei-o <b>a</b> estudar).",
    "<s>Acredito no que você</s>… está certo; mas <s>acredito você</s> não: <b>acredito em você</b>.",
    "Eu <b>acredito em</b> você e te <b>aconselho a</b> desfilar este ano!")
# ---------------- UNIDADE 3 ----------------
e("via1-unidade3", "Precisão: contrações e todo/tudo", "Contrações: muito mais que al e del",
  "Moro <b>nesta</b> rua, perto <b>daquele</b> prédio. Fui <b>à</b> igreja <b>pela</b> manhã.",
  "<p>As preposições <b>de, em, a, por</b> se juntam a artigos, demonstrativos e pronomes: do, no, ao, pelo; deste, neste, desse, nesse, daquele, naquele, àquele; dele, nele.</p><p>A contração é obrigatória na escrita e na fala.</p>",
  tab(["espanhol", "português"], [["del / al", "do / ao"], ["en el / en la", "no / na"], ["en este", "neste"], ["de aquel", "daquele"], ["por el / por la", "pelo / pela"], ["de él", "dele"]]),
  "O espanhol só tem <i>al</i> e <i>del</i>; o português contrai quase tudo: <i>en esta</i> → <b>nesta</b>, <i>de ella</i> → <b>dela</b>.",
  "<s>Em o</s> → <b>no</b>; <s>de ele</s> → <b>dele</b>; <s>por a</s> → <b>pela</b>.")
e("via1-unidade3", "Futuro do subjuntivo", "Futuro do subjuntivo (revisão avançada)",
  "<b>Quando</b> eu <b>me formar</b>, vou viajar. <b>Se</b> você <b>for</b> a Salvador, <b>assim que chegar</b>, amarre uma fita.",
  "<p>Depois de <b>quando, se, assim que, logo que, enquanto, sempre que, conforme, à medida que</b> e de relativos com sentido futuro (<b>quem quiser</b>, <b>o que vier</b>).</p><p>Forma: perfeito (eles) sem <b>-ram</b>: fize-ram → <b>fizer</b>, estive-ram → <b>estiver</b>, pude-ram → <b>puder</b>, fo-ram → <b>for</b>.</p>",
  tab(["espanhol (presente do subj.)", "português (futuro do subj.)"], [["cuando llegues", "quando você chegar"], ["si puedes", "se você puder"], ["el que quiera", "quem quiser"], ["sea lo que sea", "seja o que for"]]),
  "O espanhol usa o presente do subjuntivo; o português, o <b>futuro do subjuntivo</b>. Com <b>se</b>, o espanhol usa indicativo: <i>si puedes</i> → se você <b>puder</b>.",
  "<s>Quando eu tenho tempo</s> (futuro) → quando eu <b>tiver</b> tempo.")
e("via1-unidade3", "Numerais", "Numerais: o que muda",
  "<b>Duzentas e duas</b> páginas · <b>mil e uma</b> noites · a <b>centésima décima segunda</b> posição · o <b>dobro</b> · um <b>terço</b>",
  "<p>Os números concordam em gênero: <b>um/uma, dois/duas</b> e as centenas (<b>duzentos/duzentas</b>).</p><p>Ordinais: primeiro, segundo… décimo, vigésimo, centésimo, milésimo. Frações: meio/metade, um terço, um quarto, dois quintos, um décimo. Multiplicativos: dobro, triplo, quádruplo.</p>",
  tab(["espanhol", "português"], [["doscientas personas", "duzentas pessoas"], ["un millón de", "um milhão de"], ["el doble", "o dobro"], ["la mitad", "a metade"], ["un tercio", "um terço"]]),
  "<i>Doble</i> → <b>dobro</b>; <i>mitad</i> → <b>metade</b>. Como no espanhol, <b>mil</b> não leva “um”.",
  "Ordinais concordam: a <b>primeira</b> vez, as <b>segundas</b> opções.")
reg("via1-unidade3", "Regência verbal (3)", 3,
    [["casar-se <b>com</b>", "casarse con", "Ela se casou com um baiano."], ["arrepender-se <b>de</b>", "arrepentirse de", "Arrependi-me de ter saído."], ["concentrar-se <b>em</b>", "concentrarse en", "Concentre-se na prova."], ["começar <b>a</b> + inf. / <b>por</b>", "empezar a / por", "Comecei a estudar."], ["combinar <b>com</b>", "quedar con / combinar", "Combinei com ela às 8."]],
    "Muito parecido. Atenção a <b>combinar com alguém</b> = <i>quedar con alguien</i>.",
    "<s>Casou-se a</s> → casou-se <b>com</b>.",
    "Eles <b>se casaram com</b> pressa, mas não <b>se arrependeram de</b> nada.")
# ---------------- UNIDADE 4 ----------------
e("via1-unidade4", "Perfeito composto", "Perfeito composto × pretérito perfeito",
  "Ultimamente vocês não <b>têm vindo</b> às aulas. — Ontem eu não <b>vim</b> porque estava doente.",
  "<p><b>tenho feito</b>: ação repetida ou contínua do passado até agora (ultimamente, nos últimos tempos).</p><p><b>fiz</b>: ação pontual e terminada, mesmo que recente (hoje, agora há pouco).</p>",
  tab(["espanhol", "português"], [["He comido (hoy).", "Comi."], ["He estado trabajando mucho.", "Tenho trabalhado muito."], ["¿Has visto a Ana? (alguna vez)", "Você já viu a Ana?"]]),
  "Falso amigo de tempo verbal: <i>he hecho</i> quase nunca é <b>tenho feito</b>. Para experiência use <b>já</b> + perfeito: <i>¿Has estado en Brasil?</i> → <b>Você já esteve no Brasil?</b>",
  "<s>Hoje tenho almoçado tarde</s> → hoje <b>almocei</b> tarde.")
e("via1-unidade4", "Lamentar e criticar o passado", "Deveria ter, poderia ter",
  "Você <b>deveria ter</b> chutado para o gol! Eu <b>poderia ter</b> estudado mais.",
  "<p><b>deveria / poderia + ter + particípio</b>: crítica ou lamento sobre algo que não aconteceu.</p><p>Também: <b>devia ter</b> (mais coloquial), <b>tinha que ter</b> + particípio.</p>",
  tab(["espanhol", "português"], [["Deberías haber estudiado.", "Você deveria ter estudado."], ["Podría haber llamado.", "Poderia ter ligado."], ["Debí haberlo dicho.", "Eu devia ter dito."]]),
  "<i>haber</i> → <b>ter</b>: <i>debería haber ido</i> → deveria <b>ter</b> ido.",
  "<s>Deveria haver ido</s> (calco) → deveria <b>ter</b> ido.")
e("via1-unidade4", "Ir e vir + gerúndio", "Vir vindo, ir indo",
  "— Como vai o trabalho? — <b>Vai indo</b>. A crise <b>vem piorando</b> desde o ano passado.",
  "<p><b>ir</b> + gerúndio: ação progressiva, aos poucos (vai melhorando). <b>vir</b> + gerúndio: ação que vem do passado até agora (vem crescendo).</p><p><b>vai indo</b> = mais ou menos, sem grandes novidades.</p>",
  tab(["espanhol", "português"], [["va mejorando", "vai melhorando"], ["viene creciendo", "vem crescendo"], ["ahí vamos", "vai indo"]]),
  "Funciona como em espanhol (<i>va mejorando, viene creciendo</i>).",
  "Gerúndio sem <b>i</b>: <s>comiendo</s> → <b>comendo</b>; <s>viniendo</s> → <b>vindo</b>.")
reg("via1-unidade4", "Regência verbal (4)", 4,
    [["confiar <b>em</b>", "confiar en", "Confio em você."], ["contar <b>com</b>", "contar con", "Conte comigo!"], ["depender <b>de</b>", "depender de", "Depende do tempo."], ["desconfiar <b>de</b>", "desconfiar de", "Desconfio dele."]],
    "Iguais ao espanhol! Basta lembrar as contrações: depende <b>do</b> tempo, confio <b>nela</b>.",
    "<s>Conte conmigo</s> → conte <b>comigo</b>.",
    "Pode <b>contar comigo</b>: <b>confio em</b> você.")
e("via1-unidade4", "Pronomes indefinidos e acabar", "Algum, nenhum, certo e os sentidos de acabar",
  "Não vi filme <b>algum</b> (= nenhum). <b>Certas</b> pessoas não mudam. <b>Acabou por</b> aceitar e <b>acabou com</b> a discussão.",
  "<p><b>algum</b> depois do nome, em frase negativa = <b>nenhum</b>: não tenho dúvida alguma.</p><p><b>certo</b> antes do nome = algum (certo dia); depois = correto (a resposta certa).</p><p><b>acabar de</b> (acabou de chegar), <b>acabar com</b> (terminar, destruir), <b>acabar por</b> / <b>acabar</b> + gerúndio (no fim: acabou aceitando), <b>acabar em</b> (terminar em: acabou em pizza).</p>",
  tab(["espanhol", "português"], [["acaba de llegar", "acabou de chegar"], ["terminó aceptando", "acabou aceitando / por aceitar"], ["no tengo duda alguna", "não tenho dúvida alguma"]]),
  "<i>Acabar de</i> no presente espanhol (<i>acaba de llegar</i>) → no Brasil usamos o <b>perfeito</b>: <b>acabou de chegar</b>.",
  "Expressão: <b>acabar em pizza</b> = terminar sem punição.")
# ---------------- UNIDADE 5 ----------------
e("via1-unidade5", "Vir e derivados", "Vir e seus derivados",
  "Convém que você <b>intervenha</b>. Se o problema <b>sobrevier</b>, avise. O dinheiro <b>provém</b> do turismo.",
  "<p><b>convir, intervir, provir, sobrevir, advir</b> se conjugam como <b>vir</b>: intervenho, intervém, intervim, interveio, interviesse, intervier.</p><p>Lembre: o derivado de <b>ver</b> (prever, rever) segue <b>ver</b>; o de <b>vir</b> segue <b>vir</b>.</p>",
  tab(["", "vir", "intervir"], [["presente (eu)", "venho", "intervenho"], ["perfeito (ele)", "veio", "interveio"], ["imperf. subj.", "viesse", "interviesse"], ["futuro subj.", "vier", "intervier"]]),
  "<i>intervenir, convenir</i> → <b>intervir, convir</b> (sem o -enir). <i>intervino</i> → <b>interveio</b>.",
  "<s>Ele interviu</s> → ele <b>interveio</b> (como veio).")
e("via1-unidade5", "Pôr: expressões e derivados", "Pôr e seus derivados",
  "<b>Proponho</b> que coloquemos as cartas na mesa. Ninguém <b>impôs</b> nada; <b>suponho</b> que todos concordem.",
  "<p><b>propor, impor, supor, compor, dispor, expor, repor, opor</b> se conjugam como <b>pôr</b>: ponho → proponho; pôs → propôs; pusesse → propusesse; puser → propuser.</p><p>Expressões: pôr as barbas de molho (precaver-se), pôr as cartas na mesa (falar com franqueza), pôr os pingos nos is (esclarecer).</p>",
  tab(["espanhol", "português"], [["propongo", "proponho"], ["propuso", "propôs"], ["supongo", "suponho"], ["poner los puntos sobre las íes", "pôr os pingos nos is"]]),
  "<i>propongo, propuso</i> → <b>proponho, propôs</b>: mesmo padrão de <i>poner → pôr</i>.",
  "Os derivados não levam acento no infinitivo: propor, supor (só <b>pôr</b> tem).")
e("via1-unidade5", "Haver e fazer impessoais", "Haver e fazer: sempre no singular",
  "<b>Havia</b> muitas vagas. <b>Houve</b> problemas. <b>Faz</b> dois anos que moro aqui.",
  "<p><b>haver</b> = existir e <b>fazer</b> = tempo decorrido ou clima são <b>impessoais</b>: ficam no singular, mesmo com plural depois (havia muitas pessoas; faz dez dias).</p><p>Com locução, o auxiliar também fica no singular: <b>vai haver</b> eleições; <b>deve fazer</b> três anos.</p>",
  tab(["espanhol", "português"], [["había muchas personas", "havia muitas pessoas"], ["hubo problemas", "houve problemas"], ["hace dos años", "faz / há dois anos"], ["va a haber", "vai haver"]]),
  "Igual ao espanhol (<i>había, hubo, hace</i>), e com o mesmo erro comum: pluralizar.",
  "<s>Haviam</s> muitas pessoas → <b>havia</b>; <s>fazem</s> dois anos → <b>faz</b>.")
reg("via1-unidade5", "Regência verbal (5)", 5,
    [["desistir <b>de</b>", "desistir de", "Desisti da viagem."], ["insistir <b>em</b>", "insistir en", "Ela insiste em pagar."], ["interessar-se <b>por</b>", "interesarse por", "Interesso-me por arte."], ["fugir <b>de</b>", "huir de", "Fugiu do trânsito."]],
    "Iguais ao espanhol. Atenção às formas: <i>huir</i> → <b>fugir</b> (fujo, foge).",
    "<s>Insistir a</s> → insistir <b>em</b>.",
    "Ele <b>desistiu do</b> curso, mas ainda <b>se interessa por</b> história.")
# ---------------- UNIDADE 6 ----------------
e("via1-unidade6", "Situar no tempo", "Há, a, à, daqui a",
  "Cheguei <b>há</b> duas horas. A festa começa <b>daqui a</b> três dias. Moro <b>a</b> dez minutos do centro. Saio <b>às</b> seis.",
  "<p><b>há</b> (verbo haver) = tempo passado: há dois anos.</p><p><b>daqui a</b> / <b>a</b> = futuro ou distância: daqui a uma semana; fica a 5 km.</p><p><b>à / às</b> = horas (crase): à uma, às duas.</p>",
  tab(["espanhol", "português"], [["hace dos años", "há dos anos"], ["dentro de una semana", "daqui a uma semana"], ["a diez minutos", "a dez minutos"], ["a las seis", "às seis"]]),
  "<i>Hace</i> (passado) → <b>há</b>; <i>dentro de</i> (futuro) → <b>daqui a</b>.",
  "<s>Daqui há dois dias</s> → daqui <b>a</b> dois dias (futuro não leva h).")
e("via1-unidade6", "Pronúncia: r e rr", "R e RR: o som que muda o sentido",
  "caro × carro · coro × corro · era × erra · muro × murro",
  "<p><b>r</b> entre vogais = som suave, como no espanhol <i>pero</i>.</p><p><b>rr</b>, <b>r</b> no início da palavra e depois de <b>n, l, s</b> = som forte, que no Brasil sai pela garganta, parecido com o <i>j</i> espanhol (<b>rato</b> ≈ “jato”, <b>carro</b> ≈ “cajo”).</p><p>No fim da sílaba varia por região: porta, mar (no interior de SP, o r caipira).</p>",
  tab(["palavra", "som do r"], [["caro", "suave (como “pero”)"], ["carro", "forte (garganta, ≈ j)"], ["Rio", "forte"], ["honra", "forte"]]),
  "O <i>rr</i> vibrante do espanhol não é o padrão no Brasil: <b>carro</b> soa mais perto de “cajo” do que de <i>carro</i>.",
  "<b>Rio de Janeiro</b>: os dois R fortes, ≈ “Hio de Janeiro”.")
e("via1-unidade6", "Progredir e derivados", "Progredir, prevenir, agredir",
  "Eu <b>progrido</b> a cada semana. Ele <b>agride</b> com palavras. É bom que <b>previnamos</b> os problemas.",
  "<p>Verbos com <b>e</b> no radical que viram <b>i</b> nas formas tônicas do presente (eu, você, eles) e em todo o presente do subjuntivo: progredir, agredir, prevenir, transgredir, regredir.</p>",
  tab(["", "progredir", "prevenir"], [["eu", "progrido", "previno"], ["você / ele", "progride", "previne"], ["nós", "progredimos", "prevenimos"], ["eles", "progridem", "previnem"], ["que eu", "progrida", "previna"]]),
  "<i>progreso → progrido</i>; <i>prevengo → previno</i> (o espanhol usa -go; o português muda a vogal).",
  "<s>Eu progredo</s> → eu <b>progrido</b>; <s>que eles prevenham</s> → que eles <b>previnam</b>.")
reg("via1-unidade6", "Regência verbal (6) e biografias", 6,
    [["parecer-se <b>com</b>", "parecerse a", "Ela se parece com a mãe."], ["lutar <b>por</b> / <b>contra</b>", "luchar por / contra", "Lutou pela liberdade."], ["prevenir <b>de</b> / <b>contra</b>", "prevenir de / contra", "Preveniu-o do perigo."], ["nascer <b>em</b>", "nacer en", "Nasceu em 1902."]],
    "A diferença importante: <i>parecerse <b>a</b></i> → parecer-se <b>com</b>.",
    "<s>Parece-se a seu pai</s> → parece-se <b>com</b> o pai.",
    "Ele <b>se parece com</b> o avô e também <b>lutou pelos</b> direitos dos trabalhadores.")
# ---------------- UNIDADE 7 ----------------
e("via1-unidade7", "Falsos amigos", "Falsos amigos (1)",
  "Ele é muito <b>esperto</b>: resolveu tudo sozinho. A rua é <b>larga</b>, mas o caminho é <b>comprido</b>.",
  "<p>Palavras parecidas com sentidos diferentes confundem até alunos avançados.</p>",
  tab(["português", "quer dizer", "em espanhol se diz"], [["esperto", "inteligente, sagaz", "listo"], ["largo", "de grande largura", "ancho"], ["comprido", "longo", "largo"], ["exquisito → esquisito", "estranho", "raro"], ["polvo", "pulpo (animal)", "pulpo"], ["borracha", "goma de borrar", "goma"]]),
  "<i>Largo</i> em espanhol (longo) → <b>comprido</b>; <b>largo</b> em português é <i>ancho</i>.",
  "<i>Expert</i> (especialista) existe em português, mas <b>esperto</b> não é <i>experto</i>.")
e("via1-unidade7", "Plural em -ão e -al", "Plural de -ão e -al",
  "Os <b>balões</b>, os <b>alemães</b>, as <b>bênçãos</b> e os <b>túneis</b> da festa.",
  "<p><b>-ão</b>: a maioria vira <b>-ões</b> (balão → balões); algumas <b>-ães</b> (alemão, pão, capitão, cão); poucas <b>-ãos</b> (mão, irmão, cidadão, bênção, órgão). Algumas aceitam duas formas: verões/verãos, anciãos/anciões.</p><p><b>-al, -el, -ol, -ul</b> → <b>-ais, -éis, -óis, -uis</b>; <b>-il</b> tônico → <b>-is</b> (funil → funis), átono → <b>-eis</b> (túnel → túneis, fácil → fáceis).</p>",
  tab(["espanhol", "português"], [["canciones", "canções"], ["alemanes", "alemães"], ["hermanos", "irmãos"], ["túneles", "túneis"], ["animales", "animais"]]),
  "Pista: se o espanhol termina em <i>-ones</i>, o português costuma ter <b>-ões</b>; <i>-anes</i> → <b>-ães</b>; <i>-anos</i> → <b>-ãos</b>.",
  "<s>Cidadões</s> → <b>cidadãos</b> (cf. <i>ciudadanos</i>).")
e("via1-unidade7", "Dizer, pedir e derivados", "Derivados de dizer e de pedir",
  "Não me <b>contradiga</b>! Ninguém <b>predisse</b> a crise. Ele <b>impediu</b> a entrada e <b>se despediu</b>.",
  "<p><b>contradizer, predizer, desdizer, bendizer, maldizer</b> se conjugam como <b>dizer</b>: contradigo, contradisse, contradissesse, contradisser.</p><p><b>impedir, despedir, expedir</b> se conjugam como <b>pedir</b>: impeço, impede; que eu impeça.</p>",
  tab(["", "dizer", "contradizer", "pedir", "impedir"], [["eu (pres.)", "digo", "contradigo", "peço", "impeço"], ["ele (perf.)", "disse", "contradisse", "pediu", "impediu"], ["que eu", "diga", "contradiga", "peça", "impeça"]]),
  "<i>contradigo, contradijo</i> → <b>contradigo, contradisse</b>; <i>impido</i> → <b>impeço</b>.",
  "<s>Eu impido</s> → eu <b>impeço</b>; <s>despido-me</s> → <b>despeço-me</b>.")
e("via1-unidade7", "Verbos pronominais", "Verbos pronominais e se, si, consigo",
  "Ele <b>se debateu</b> na água (= agitou-se). Eles <b>debateram</b> o tema. Ela só pensa em <b>si</b> e leva tudo <b>consigo</b>.",
  "<p>Alguns verbos mudam de sentido ou de regência com o pronome: debater (discutir) × debater-se (agitar-se); admirar (alguém) × admirar-se <b>de</b> (espantar-se); esquecer (algo) × esquecer-se <b>de</b> algo; lembrar × lembrar-se <b>de</b>.</p><p><b>si</b> e <b>consigo</b> são reflexivos (referem-se ao sujeito): Ele fala de si. Ela levou o livro consigo.</p>",
  tab(["espanhol", "português"], [["acordarse de", "lembrar-se de"], ["olvidarse de", "esquecer-se de"], ["consigo (mismo)", "consigo"], ["sí mismo", "si mesmo"]]),
  "Igual ao espanhol em <b>si / consigo</b>. Mas no Brasil <b>consigo</b> = com a própria pessoa (não “com você”).",
  "<s>Quero falar consigo</s> (=com você, uso de Portugal) → no Brasil: <b>quero falar com você</b>.")
reg("via1-unidade7", "Regência verbal (7)", 7,
    [["pensar <b>em</b>", "pensar en", "Penso em você."], ["precisar <b>de</b> + nome", "necesitar (sin prep.)", "Preciso de ajuda."], ["queixar-se <b>de</b>", "quejarse de", "Queixou-se do barulho."], ["referir-se <b>a</b>", "referirse a", "Refiro-me ao texto."], ["pedir <b>para</b> / <b>que</b>", "pedir que", "Pediu que eu ficasse."]],
    "A grande diferença: <i>necesitar ayuda</i> → precisar <b>de</b> ajuda (mas precisar + verbo, sem de: preciso sair).",
    "<s>Preciso um médico</s> → preciso <b>de</b> um médico.",
    "Eu <b>preciso de</b> férias: só <b>penso na</b> praia e <b>me queixo do</b> trabalho.")
# ---------------- UNIDADE 8 ----------------
e("via1-unidade8", "Falsos amigos", "Falsos amigos (2)",
  "Vou <b>fazer</b> um curso de inglês. Ele <b>tentou</b> abrir a porta. Precisamos <b>tratar</b> desse assunto.",
  "<p>Mais pares que enganam o falante de espanhol.</p>",
  tab(["espanhol", "português", "atenção"], [["llevar un curso", "fazer um curso", "levar = carregar"], ["intentar", "tentar", "tentar (esp.) = seduzir"], ["tratar de (intentar)", "tentar", "tratar = cuidar, falar de"], ["laboral", "trabalhista / profissional", "laboral é raro"], ["oficina (trabajo)", "escritório", "oficina = garage"]]),
  "<i>Trato de llegar temprano</i> → <b>tento chegar cedo</b> (não “trato de”).",
  "<s>Levo um curso</s> → <b>faço</b> um curso.")
e("via1-unidade8", "Pronúncia: j, g, v, b", "J, G, V e B",
  "janela · gelo · chá · vala × bala · vela × bela",
  "<p><b>j</b> e <b>g</b> (antes de e, i) soam como o <i>y</i> argentino (“sh” sonoro): janela, gente, girafa — nunca como o <i>j</i> espanhol.</p><p><b>ch</b> soa “sh” surdo: chá, chuva.</p><p><b>v</b> (dentes no lábio) é diferente de <b>b</b> (lábios juntos): vala ≠ bala, vela ≠ bela.</p>",
  tab(["letra", "som em português", "referência"], [["j / ge, gi", "[ʒ] sonoro", "como “ll/y” rioplatense"], ["ch", "[ʃ] surdo", "como “sh”"], ["v", "lábio + dentes", "como o v do inglês"], ["b", "dois lábios", "como o b espanhol"]]),
  "O <i>j</i> espanhol (garganta) não existe em português; o som mais parecido é o <b>rr</b> brasileiro (rato).",
  "<b>Janeiro</b> ≠ “Ranero”. Treine: “gente”, “janela”, “hoje”.")
e("via1-unidade8", "Aumentativo e diminutivo", "Aumentativo e diminutivo: tamanho e atitude",
  "Que <b>casarão</b>! Um <b>gatinho</b> lindo. Que <b>gentinha</b>… (desprezo) · Que <b>golaço</b>!",
  "<p>Diminutivo: <b>-inho, -zinho</b> (comum), <b>-ejo</b> (lugarejo), <b>-ela</b> (ruela), <b>-ito</b> (cabrito). Aumentativo: <b>-ão</b> (casarão), <b>-aço</b> (golaço), <b>-orra</b> (cabeçorra), <b>-arra</b> (bocarra).</p><p>Além do tamanho, mostram <b>afeto</b> (amorzinho), <b>desprezo</b> (gentinha, livreco) ou <b>ironia</b> (que jeitinho…).</p>",
  tab(["espanhol", "português"], [["cafecito", "cafezinho"], ["casona", "casarão"], ["golazo", "golaço"], ["callejuela", "ruela"]]),
  "<i>-ito → -inho</i>; <i>-ón/-ona → -ão/-ona</i>; <i>-azo → -aço</i>.",
  "Cuidado: <b>-ão</b> nem sempre aumenta: <b>portão</b> (porta grande) mas <b>cartão</b> (tarjeta) e <b>pião</b> não são aumentativos.")
e("via1-unidade8", "Pronomes com preposição", "Para mim, comigo, conosco",
  "Isso é <b>para mim</b>? — É, e é <b>para eu</b> usar amanhã. Venha <b>conosco</b>!",
  "<p>Depois de preposição: <b>mim, ti, si</b> (para mim, de ti, entre si). Com <b>com</b>: <b>comigo, contigo, consigo, conosco, convosco</b>. Para as outras pessoas, a forma é igual ao pronome reto: para ele, com você, com eles.</p><p>Se o pronome é sujeito de um infinitivo: <b>para eu fazer</b>.</p>",
  tab(["espanhol", "português"], [["para mí", "para mim"], ["conmigo / contigo", "comigo / contigo"], ["con nosotros", "conosco"], ["para que yo haga", "para eu fazer"]]),
  "<i>con nosotros</i> → <b>conosco</b> (numa palavra só).",
  "<s>Com nós</s> → <b>conosco</b> (exceto “com nós dois/todos”).")
reg("via1-unidade8", "Regência verbal (8)", 8,
    [["sonhar <b>com</b>", "soñar con", "Sonhei com você."], ["zangar-se <b>com</b>", "enojarse con", "Zangou-se com o filho."], ["resistir <b>a</b>", "resistir (sin prep.) / a", "Não resisti ao doce."], ["tocar <b>em</b>", "tocar (sin prep.)", "Não toque na obra."], ["telefonar <b>para</b>", "llamar a", "Telefonei para ela."], ["rir <b>de</b>", "reírse de", "Riram da piada."]],
    "Diferenças: <i>tocar algo</i> → tocar <b>em</b> algo; <i>llamar a alguien</i> → telefonar / ligar <b>para</b> alguém.",
    "<s>Liguei a ela</s> → liguei <b>para</b> ela.",
    "Ontem <b>sonhei com</b> o mar e <b>liguei para</b> minha mãe; ela <b>riu do</b> meu sonho.")
# ---------------- UNIDADE 9 ----------------
e("via1-unidade9", "Meio, meia, metade", "Meio, meia, metade",
  "Comi <b>meia</b> pizza; ela estava <b>meio</b> fria. Já fiz <b>metade</b> do trabalho. São duas e <b>meia</b>.",
  "<p><b>meio</b> advérbio (= um pouco), antes de adjetivo, <b>não varia</b>: ela está meio cansada.</p><p><b>meio / meia</b> numeral, antes de nome, <b>concorda</b>: meio quilo, meia hora, meia dúzia, duas e meia.</p><p><b>metade</b> é substantivo: a metade do bolo.</p>",
  tab(["espanhol", "português"], [["medio cansada", "meio cansada"], ["media hora", "meia hora"], ["la mitad", "a metade"], ["las dos y media", "duas e meia"]]),
  "Igual ao espanhol na regra (<i>medio</i> advérbio não varia).",
  "<s>Ela está meia cansada</s> → ela está <b>meio</b> cansada.")
e("via1-unidade9", "Palavras curinga", "Tornar, já, mesmo",
  "Ele <b>tornou-se</b> médico e <b>tornou a</b> estudar. <b>Já</b> volto! Foi ele <b>mesmo</b> quem disse.",
  "<p><b>tornar-se</b> = virar, transformar-se (tornou-se famoso). <b>tornar a</b> + inf. = fazer de novo (tornou a ligar).</p><p><b>já</b>: agora (já vou), antes (já fui lá), logo (já já).</p><p><b>mesmo</b>: próprio (ele mesmo), de verdade (é mesmo?), até (mesmo assim), igual (o mesmo livro).</p>",
  tab(["espanhol", "português"], [["se volvió famoso", "tornou-se / ficou famoso"], ["volvió a llamar", "tornou a ligar / ligou de novo"], ["ya vuelvo", "já volto"], ["¿de veras?", "é mesmo?"]]),
  "<i>volverse</i> → <b>tornar-se</b>; <i>volver a</i> + inf. → <b>tornar a</b> / <b>voltar a</b> + inf.",
  "<b>Já já</b> = daqui a pouquinho (bem brasileiro).")
reg("via1-unidade9", "Regência nominal (1)", "nominal 1",
    [["amor <b>a</b> / <b>por</b>", "amor a / por", "amor à natureza"], ["capaz <b>de</b>", "capaz de", "capaz de tudo"], ["ansioso <b>por</b>", "ansioso por", "ansioso pelas férias"], ["grato <b>a</b> alguém <b>por</b> algo", "agradecido a … por", "grato a você pela ajuda"]],
    "Nomes e adjetivos também pedem preposição, quase sempre a mesma do espanhol.",
    "<s>Grato com você</s> → grato <b>a</b> você.",
    "Sou <b>grato a</b> todos <b>pelo</b> apoio e estou <b>ansioso pela</b> próxima viagem.")
# ---------------- UNIDADE 10 ----------------
e("via1-unidade10", "Conjunções coordenativas", "Conjunções coordenativas",
  "Choveu, <b>mas</b> fomos às Cataratas. <b>Ou</b> pegamos o barco, <b>ou</b> vamos a pé. Estava frio; <b>portanto</b>, levamos casaco.",
  "<p><b>Aditivas</b>: e, nem, não só… mas também. <b>Adversativas</b>: mas, porém, contudo, todavia, no entanto. <b>Alternativas</b>: ou… ou, ora… ora, quer… quer. <b>Conclusivas</b>: logo, portanto, por isso, pois (depois do verbo). <b>Explicativas</b>: porque, pois (antes do verbo), que.</p>",
  tab(["espanhol", "português"], [["pero / sin embargo", "mas / porém, no entanto"], ["ni… ni", "nem… nem"], ["por lo tanto", "portanto"], ["pues (conclusivo)", "pois / logo"]]),
  "<i>Todavía</i> ≠ <b>todavia</b>! Em português <b>todavia</b> = porém (adversativa); <i>todavía</i> = <b>ainda</b>.",
  "<s>Mais</s> (advérbio de quantidade) × <b>mas</b> (conjunção = pero).")
e("via1-unidade10", "Causa, concessão e futuro", "Como, embora, logo que",
  "<b>Como</b> estava chovendo, ficamos no hotel. <b>Embora</b> estivesse cansado, fui. <b>Logo que</b> chegarmos, ligo.",
  "<p><b>como</b> (causa) vem no início da frase + indicativo.</p><p><b>embora, ainda que, mesmo que</b> (concessão) + subjuntivo.</p><p><b>logo que, depois que, assim que</b> + futuro do subjuntivo (futuro) ou indicativo (fato).</p>",
  tab(["espanhol", "português"], [["como llovía", "como chovia"], ["aunque estuviera", "embora estivesse"], ["en cuanto lleguemos", "logo que chegarmos"]]),
  "<i>aunque</i> com indicativo (fato) → em português use <b>apesar de</b> / <b>mesmo</b>: <i>aunque llueve, salgo</i> → <b>embora chova</b>, saio (embora sempre com subjuntivo).",
  "<s>Embora está</s> → embora <b>esteja</b>.")
reg("via1-unidade10", "Regência nominal (2)", "nominal 2",
    [["medo <b>de</b>", "miedo a / de", "medo de altura"], ["orgulho <b>de</b>", "orgullo de", "orgulho da filha"], ["prejudicial <b>a</b>", "perjudicial para", "prejudicial à saúde"], ["preferência <b>por</b>", "preferencia por", "preferência por praia"]],
    "<i>Miedo a las alturas</i> → medo <b>de</b> altura; <i>perjudicial para</i> → prejudicial <b>a</b> (à saúde).",
    "<s>Medo a</s> → medo <b>de</b>.",
    "Tenho <b>medo de</b> avião, mas tenho <b>orgulho de</b> ter ido a Foz do Iguaçu.")

salvar(__file__, C, "Explicações com espanhol para as partes existentes do VIA — gerado por via_explica.py")
