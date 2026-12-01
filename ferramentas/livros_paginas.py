"""Páginas de cada tema nos livros-base, conferidas nos livros (sumário, títulos das seções e quadros de gramática).
Para cada lição: [expressão regular (sem acentos, minúsculas) que reconhece a capa da aula, página do livro-texto, página do livro de exercícios].
A primeira expressão que combinar com “assunto + estrutura” da capa vale. Use None quando não houver página.
Temas que a aula trabalha mas o livro ensina em outra lição: o script procura nas outras lições do mesmo livro."""

P = {
 "nab1": {
  "Lição 1": [
   (r"cumpriment|apresenta|primeiro encontro", 2, None), (r"alfabeto|soletr|se escreve|nomes", 2, None),
   (r"verbo ser|o verbo ser|eu sou", 3, 62), (r"-ar\b|em -ar", 3, 63), (r"profiss", 2, None),
   (r"origem|moradia|morar|nacionalidade|de onde", 4, None), (r"numer", 6, 66), (r"gente|dados pessoais", 5, 64)],
  "Lição 2": [
   (r"pergunta|perguntas pessoais", 8, None), (r"horas|hora", 9, 67), (r"demonstrativ", 10, 68), (r"possessiv", 10, 68),
   (r"verbo ir|\bir\b", 11, 69), (r"poder", 11, 69), (r"ter que|\bter\b", 11, 70), (r"convite|vamos", 8, None),
   (r"dias da semana|fim de semana|semana", 13, None)],
  "Lição 3": [
   (r"restaurante|mesa", 16, 73), (r"pedir|comida|bebida", 16, None), (r"convite", 17, None), (r"gostar", 18, None),
   (r"ser e estar|ser ou estar|ser × estar", 20, None), (r"-er\b|em -er", 19, None), (r"querer", 20, 75), (r"estar", 19, 74),
   (r"carne|peixe|alimenta", 21, None)],
  "Lição 4": [
   (r"hotel|reserva|reclam", 24, 80), (r"orientac|siga|direc|caminho", 25, None), (r"ficar", 26, None), (r"compara", 27, 82),
   (r"-ir\b|em -ir", 28, 81), (r"fazer|preferir", 28, None), (r"gerundio|funcionando", 29, None), (r"imperativo|receita", 29, None),
   (r"transito|placa", 32, None), (r"numer|bilhao", 32, 84)],
  "Lição 5": [
   (r"moradia|casa|apartamento|alugar", 34, 85), (r"descrever|adjetiv|escur", 35, 85), (r"localiza|cadê|cade|em cima|preposi", 36, 86),
   (r"perfeito", 36, 86), (r"compara", 38, 88), (r"objetos|decora|comodo", 39, None)],
  "Lição 6": [
   (r"rotina|frequencia|dia a dia", 44, 91), (r"irregular|fui|fiz", 45, 92), (r"dar\b", 47, 93), (r"pronomes o, a|-lo|-la|pronomes", 48, 93),
   (r"passado, presente|futuro", 45, None), (r"meses|datas|calendario", 51, None), (r"poesia|sinal fechado", 52, 96)],
 },
 "nab2": {
  "Lição 1": [
   (r"corpo|saude|dor", 3, 73), (r"imperativo", 4, None), (r"verbo ver|\bver\b", 5, 74), (r"lhe", 6, 74), (r"superlativ", 6, None),
   (r"plural", 7, 75), (r"ter que|precisar", 8, None), (r"descrever|pessoas|caracter", 8, None), (r"esporte", 9, 77)],
  "Lição 2": [
   (r"profiss|trabalho", 11, 79), (r"opini|concord", 12, None), (r"perfeito × imperfeito|perfeito x imperfeito|cenario|estava|gerundio", 16, 82),
   (r"imperfeito", 15, 81), (r"ordina", 17, 84)],
  "Lição 3": [
   (r"loja|compra|quanto custa", 22, 89), (r"roupa|calcado|acessorio", 21, 89), (r"vestir|calcar|usar", 23, 89), (r"\bpor\b|pôr", 24, None),
   (r"ir e vir|ir / vir|\bvir\b", 26, 91), (r"futuro do preterito|faria|gostaria|diria", 28, None), (r"futuro|planos|previs", 27, 91),
   (r"costumes|convite", 29, None)],
  "Lição 4": [
   (r"famil|parent|relacoes", 34, None), (r"trazer|levar", 36, 96), (r"saber|conhecer", 37, 97), (r"dizer", 37, None),
   (r"mais-que-perfeito", 38, 98), (r"hipotese|futuro do preterito", 37, None), (r"festa|maranhao|bumba", 39, None), (r"imigra|entrevista", 41, None)],
  "Lição 5": [
   (r"turis|viage|ferias", 44, 109), (r"perfeito composto|tenho feito", 47, 110), (r"adverbio", 48, 111), (r"indefinid", 48, 112),
   (r"diminutiv", 53, None), (r"ecolog|natureza", 50, 113)],
  "Lição 6": [
   (r"regi|variedad|sotaque", 56, None), (r"estereot", 58, 117), (r"voz passiva|passiva|particip", 59, 118), (r"anuncio|-se", 60, None),
   (r"todo|tudo", 61, 119), (r"\bcada\b", 61, 119), (r"influenc|tradic", 62, None)],
 },
 "nab3": {
  "Lição 1": [
   (r"formas regulares|formas irregulares|formas", 4, None), (r"desejo|duvida|sentimento|espero que|certeza", 5, None),
   (r"demonstrativ", 5, 77), (r"escola|universidade", 6, 78), (r"carreira|estudos|curso|trabalho", 2, 79), (r"conselho|sugiro|escolhas|indicativo × subjuntivo", 5, None)],
  "Lição 2": [
   (r"possivel que|importante que|impesso|convem|necessario que|avisos", 12, 81), (r"regi|estac|fenomen", 16, None),
   (r"tempo|clima|chuv|calor", 10, None)],
  "Lição 3": [
   (r"conect|conjunc|para que|embora", 20, 86), (r"alguem que", 21, 86), (r"dinheiro|pagar|consumo|valores|negociar|orcamento", 18, 88)],
  "Lição 4": [
   (r"opini|concordo", 25, 91), (r"presente × imperfeito|presente x imperfeito", 28, 93), (r"subjuntivo no passado|pediu que|queria que", 28, 93),
   (r"imperfeito do subjuntivo", 27, 92), (r"hipotese|se \+|e se", 28, 93), (r"imaginario|lenda|saci", 31, None)],
  "Lição 5": [
   (r"problema|servic|defeito", 42, 99), (r"futuro composto|perfeito do subjuntivo|mais-que-perfeito do subjuntivo|tenha|tivesse", 41, 101),
   (r"futuro do subjuntivo", 40, 100), (r"conectores|causa|condic", 40, 100), (r"trabalho|condicoes", 44, None)],
  "Lição 6": [
   (r"orientac|cidade|transito", 47, 105), (r"infinitivo pessoal × futuro|infinitivo pessoal x futuro", 48, 106), (r"infinitivo pessoal|para eu|para mim", 48, 106),
   (r"haver|fazer", 48, None), (r"oficina|carro", 51, None), (r"porque|porques", 49, None)],
  "Lição 7": [
   (r"convite|lazer|toparia", 54, 109), (r"hipotese|tivesse|passado", 56, 110), (r"cujo|o qual", 57, None), (r"relativ|pistas", 56, 110),
   (r"registro|formal|interjei|mensage|abrevia", 60, 112), (r"televis|midia|canais", 59, None)],
  "Lição 8": [
   (r"discurso indireto", 62, 113), (r"verbos de relato|relato", 66, 114), (r"marcadores|tempo no relato", 64, None),
   (r"portugal|variac|mundo|portugues", 68, 115)],
 },
 "via": {
  "Unidade 1": [
   (r"ser, estar e ficar|ser, estar|ficar", 5, None), (r"passado|imperfeito|perfeito", 5, None), (r"obliquo", 5, None),
   (r"formacao de palavras|prefix|sufix", 9, None), (r"compostos|plural", 9, None), (r"expresso|idiomat", 12, None),
   (r"acentuac|silaba", 12, None), (r"regencia", 12, None), (r"argument|opini|convencer", 16, None), (r"problemas|conselhos", 8, None)],
  "Unidade 2": [
   (r"subjuntivo|conjunc", 22, None), (r"colocacao", 22, None), (r"masculino|feminino|genero", 22, None),
   (r"formando verbos|formacao de palavras", 29, None), (r"como e que e|pausa|expresso", 31, None), (r"superlativ", 32, None),
   (r"pronuncia|\bx\b", 32, None), (r"regencia", 32, None), (r"mensage|interjei", 28, None)],
  "Unidade 3": [
   (r"derivados de ver|prever", 51, None), (r"valor possessivo|possessivo", 51, None), (r"infancia|junina", 40, None), 
   (r"futuro do subjuntivo", 44, None), (r"contrac|todo|tudo", 44, None), (r"numer", 44, None), (r"transporte|locomoc", 44, None),
   (r"ter e derivados|derivados|compostos", 51, None), (r"sentido figurado|figurado", 54, None), (r"coletiv", 55, None),
   (r"regencia", 55, None), (r"simpatia|fe popular", 57, None)],
  "Unidade 4": [
   (r"vir ou ver", 67, None), (r"mais-que-perfeito", 67, None), (r"erudito", 79, None), 
   (r"perfeito composto", 67, None), (r"lamentar|criticar|deveria ter", 67, None), (r"ir e vir|gerundio|vem vindo", 62, None),
   (r"expresso|giria|meme", 73, None), (r"indefinid|acabar", 75, None), (r"estilo|gradac|repetic", 62, None),
   (r"regencia", 79, None), (r"redac|dissertativ|temas de conversa|opini", 80, None)],
  "Unidade 5": [
   (r"levar e trazer", 89, None), (r"relativos variaveis", 89, None), (r"erudito", 100, None), (r"politica", 84, None), 
   (r"se e caso|condicion", 89, None), (r"reclamar|gesto|comportamento", 102, None), (r"vir", 100, None), (r"\bpor\b|pôr", 100, None),
   (r"haver|fazer|impesso", 103, None), (r"regencia", 103, None)],
  "Unidade 6": [
   (r"tempos compostos", 113, None), (r"3a conjugacao|irregulares da 3", 113, None), (r"trabalho e emprego", 126, None), 
   (r"situar no tempo|daqui a|\bha\b|o tempo", 113, None), (r"expresso|familiares|dia a dia", 120, None), (r"progredir", 121, None),
   (r"adverbio", 123, None), (r"regencia", 123, None)],
  "Unidade 7": [
   (r"discurso indireto", 134, None), (r"crase", 134, None), (r"pintura|literatura", 142, None), 
   (r"ocio|cuidado", 151, None), (r"dizer|pedir", 141, None), (r"pronomina|consigo|\bsi\b", 146, None), (r"regencia", 146, None),
   (r"mao|pe\b|expresso", 140, None), (r"jeitinho", 140, None)],
  "Unidade 8": [
   (r"-ear|-iar|-uir", 160, None), (r"infinitivo pessoal", 160, None), (r"tu e voce|coloquial", 171, None), 
   (r"aumentativ|diminutiv", 166, None), (r"pronomes com preposic|para mim|comigo", 171, None), (r"regencia", 171, None)],
  "Unidade 9": [
   (r"para ou por", 182, None), (r"passiva|reduzid", 182, None), (r"proverbio", 178, None), 
   (r"meio|metade", 189, None), (r"curinga|tornar|\bja\b|mesmo", 189, None), (r"regencia nominal|regencia", 194, None),
   (r"emoc|produtividade|estresse", 189, None), (r"para × por|para - por|voz passiva|reduzid", 182, None)],
  "Unidade 10": [
   (r"transformar", 206, None), 
   (r"conjuncoes coordenativas|coordenativ|pois", 210, None), (r"causa|concess|logo que|depois que", 214, None),
   (r"regencia", 214, None), (r"animais|expresso", 208, None), (r"conclusiv|explicativ", 210, None)],
 },
}
