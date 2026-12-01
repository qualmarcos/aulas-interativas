/* =====================================================================
   DICIONÁRIO DO GIRA-LETRAS — português do Brasil, escrito à mão.
   Cada linha: PALAVRA|definição simples|nível do vocabulário
     1 = básico (NAB1–NAB2) · 2 = intermediário (NAB2–NAB3) · 3 = avançado (NAB3–VIA)
   A dificuldade no jogo (fácil, médio, difícil) é calculada em letras.js a partir
   desse nível + o tamanho da palavra + as letras raras (J, Q, X, Z, K, W, Y, H).
   Para acrescentar uma palavra, escreva uma linha nova na categoria que quiser.
   ===================================================================== */
window.DICIONARIO = [
{ c: "Animais", i: "🐾", p: `
GATO|Animal doméstico que mia.|1
CACHORRO|Animal doméstico que late; o melhor amigo do homem.|1
CAVALO|Animal grande que as pessoas montam.|1
VACA|Animal da fazenda que dá leite.|1
PORCO|Animal da fazenda, rosado, que vive na lama.|1
GALINHA|Ave da fazenda que bota ovos.|1
PATO|Ave que nada no lago e faz “quá-quá”.|1
COELHO|Animal de orelhas compridas que gosta de cenoura.|1
RATO|Animal pequeno de que o gato gosta de correr atrás.|1
PEIXE|Animal que vive na água e respira por guelras.|1
PÁSSARO|Animal com penas, bico e asas.|1
LEÃO|Grande felino conhecido como o rei da selva.|1
TIGRE|Grande felino laranja com listras pretas.|1
ELEFANTE|O maior animal terrestre, com tromba.|1
MACACO|Animal ágil que vive nas árvores e come banana.|1
GIRAFA|Animal de pescoço muito comprido.|1
URSO|Animal grande e peludo que hiberna em lugares frios.|1
COBRA|Réptil comprido, sem patas.|1
SAPO|Animal que pula e vive perto da água.|1
BORBOLETA|Inseto de asas coloridas.|1
ABELHA|Inseto que faz mel.|1
FORMIGA|Inseto pequeno que trabalha em grupo.|1
MOSQUITO|Inseto pequeno que pica e transmite doenças.|2
ARANHA|Animal de oito patas que faz teia.|1
TARTARUGA|Réptil lento que carrega um casco.|1
GOLFINHO|Mamífero do mar, muito inteligente e brincalhão.|2
BALEIA|O maior mamífero do mar.|2
TUBARÃO|Peixe grande do mar, com muitos dentes.|2
POLVO|Animal do mar com oito tentáculos.|2
CARANGUEJO|Animal com carapaça e pinças que anda de lado.|2
OVELHA|Animal da fazenda que dá lã.|1
CABRA|Animal da fazenda que dá leite e gosta de subir em pedras.|2
BURRO|Animal parecido com o cavalo, menor e de orelhas grandes.|2
CORUJA|Ave noturna de olhos grandes.|2
PAPAGAIO|Ave colorida que imita a voz humana.|2
POMBO|Ave cinzenta muito comum nas praças das cidades.|2
LAGARTIXA|Pequeno réptil que anda pelas paredes das casas.|3
MORCEGO|Mamífero que voa à noite.|2
JACARÉ|Réptil grande dos rios brasileiros, parecido com o crocodilo.|2
ZEBRA|Animal africano com listras pretas e brancas.|1
CANGURU|Animal australiano que pula e carrega o filhote numa bolsa.|2
MINHOCA|Animal comprido e sem patas que vive na terra.|2
BARATA|Inseto que muita gente detesta encontrar na cozinha.|2
PERNILONGO|Mosquito de pernas compridas que zune à noite.|3
`},
{ c: "Animais do Brasil", i: "🦜", p: `
ONÇA-PINTADA|O maior felino das Américas, com manchas pretas.|2
ARARA|Ave grande e colorida, parente do papagaio.|2
TUCANO|Ave de bico enorme e colorido.|2
CAPIVARA|O maior roedor do mundo; vive perto de rios.|2
TAMANDUÁ|Animal que come formigas com a língua comprida.|2
BICHO-PREGUIÇA|Mamífero muito lento que vive pendurado nas árvores.|2
BOTO|Golfinho de rio da Amazônia; há lendas sobre ele.|2
MICO-LEÃO-DOURADO|Pequeno macaco de pelo laranja da Mata Atlântica.|3
TATU|Animal com carapaça que cava buracos.|2
QUATI|Mamífero de focinho comprido e cauda listrada; famoso em Foz do Iguaçu.|3
SAGUI|Macaquinho pequeno, comum em parques do Brasil.|3
JABUTI|Tartaruga terrestre brasileira.|3
PIRANHA|Peixe de rio com dentes afiados.|2
PIRARUCU|Um dos maiores peixes de água doce do mundo, da Amazônia.|3
TAMBAQUI|Peixe da Amazônia muito usado na culinária do Norte.|3
TUIUIÚ|Ave símbolo do Pantanal, de pescoço preto e vermelho.|3
EMA|Grande ave brasileira que não voa.|2
SERIEMA|Ave do Cerrado de canto alto e pernas compridas.|3
LOBO-GUARÁ|Canídeo de pernas compridas do Cerrado; está na nota de 200 reais.|3
SUCURI|Cobra enorme que vive perto da água.|3
JIBOIA|Cobra grande que não tem veneno.|3
PEIXE-BOI|Mamífero aquático grande e calmo da Amazônia e do litoral.|3
BEIJA-FLOR|Ave pequenina que bate as asas muito rápido.|2
SABIÁ|Pássaro cantor; aparece na Canção do Exílio.|3
BEM-TE-VI|Pássaro amarelo e preto que parece dizer o próprio nome.|3
GARÇA|Ave branca de pernas compridas que vive em lagos.|2
URUBU|Ave preta que come animais mortos.|2
TARTARUGA MARINHA|Réptil do mar protegido pelo Projeto Tamar.|2
ARIRANHA|Mamífero aquático da Amazônia, parente da lontra.|3
`},
{ c: "Frutas", i: "🍉", p: `
BANANA|Fruta amarela e comprida, muito comum no Brasil.|1
MAÇÃ|Fruta vermelha ou verde, redonda e crocante.|1
LARANJA|Fruta cítrica usada para fazer suco.|1
LIMÃO|Fruta azeda e verde, usada na caipirinha.|1
UVA|Fruta pequena que nasce em cachos.|1
MORANGO|Fruta vermelha e pequena, com sementes por fora.|1
ABACAXI|Fruta com coroa de folhas e casca espinhosa.|1
MELANCIA|Fruta grande, verde por fora e vermelha por dentro.|1
MAMÃO|Fruta laranja por dentro, boa para o café da manhã.|1
MANGA|Fruta tropical doce e suculenta.|1
PERA|Fruta parecida com a maçã, de forma alongada.|1
PÊSSEGO|Fruta de casca aveludada.|2
CEREJA|Fruta vermelha pequena com caroço.|2
COCO|Fruta da praia com água dentro.|1
GOIABA|Fruta usada para fazer goiabada.|2
MARACUJÁ|Fruta azedinha usada em sucos e mousses.|2
CAJU|Fruta do Nordeste; a castanha nasce do lado de fora.|2
ACEROLA|Frutinha vermelha com muita vitamina C.|2
AÇAÍ|Fruta roxa da Amazônia, servida na tigela.|2
CUPUAÇU|Fruta amazônica usada em doces e sucos.|3
GRAVIOLA|Fruta verde com espinhos moles e polpa branca.|3
JABUTICABA|Fruta roxa que nasce grudada no tronco da árvore.|3
PITANGA|Frutinha vermelha com gomos.|3
CAQUI|Fruta laranja e macia.|2
KIWI|Fruta de casca marrom e peluda, verde por dentro.|2
MELÃO|Fruta grande e doce, de casca amarela.|1
TANGERINA|Fruta parecida com a laranja, fácil de descascar; também chamada mexerica.|2
FIGO|Fruta pequena e doce, roxa por fora.|2
AMEIXA|Fruta roxa; seca, ajuda o intestino.|2
ABACATE|Fruta verde e cremosa; no Brasil, comemos com açúcar.|2
CARAMBOLA|Fruta amarela que, cortada, parece uma estrela.|3
FRAMBOESA|Frutinha vermelha muito usada em doces.|3
PEQUI|Fruto do Cerrado com cheiro forte, típico de Goiás.|3
BURITI|Fruto de uma palmeira das veredas e da Amazônia.|3
`},
{ c: "Comidas e bebidas", i: "🍽️", p: `
ARROZ|Grão branco que acompanha o feijão no prato brasileiro.|1
FEIJÃO|Grão preto ou marrom, base do prato do dia a dia.|1
PÃO|Alimento feito de farinha, comum no café da manhã.|1
QUEIJO|Alimento feito de leite.|1
OVO|A galinha bota; pode ser frito ou cozido.|1
CARNE|Alimento que vem do boi, do porco ou do frango.|1
FRANGO|Carne de galinha.|1
SALADA|Prato de folhas e verduras.|1
SOPA|Comida líquida e quente.|1
MACARRÃO|Massa italiana, como o espaguete.|1
BOLO|Doce de aniversário.|1
SORVETE|Doce gelado.|1
CHOCOLATE|Doce feito de cacau.|1
BISCOITO|Doce ou salgado pequeno e crocante; em algumas regiões, bolacha.|2
MANTEIGA|Gordura feita do leite que passamos no pão.|1
AÇÚCAR|Deixa as coisas doces.|1
SAL|Tempero que deixa a comida salgada.|1
PIMENTA|Tempero que arde.|1
ALHO|Tempero de cheiro forte, muito usado no arroz.|1
CEBOLA|Legume que faz chorar quando cortamos.|1
TOMATE|Fruto vermelho usado em saladas e molhos.|1
BATATA|Legume usado para fazer purê e fritas.|1
CENOURA|Legume laranja e comprido.|1
ALFACE|Folha verde da salada.|1
MILHO|Grão amarelo da espiga; base da pamonha.|1
FARINHA|Pó usado para fazer pão e bolo.|2
ÁGUA|Bebida sem cor e sem gosto, essencial para a vida.|1
LEITE|Bebida branca que vem da vaca.|1
SUCO|Bebida feita de frutas.|1
CAFÉ|Bebida preta e quente, muito tomada no Brasil.|1
CHÁ|Bebida quente feita com folhas.|1
REFRIGERANTE|Bebida doce com gás.|2
CERVEJA|Bebida alcoólica gelada, muito tomada no calor.|2
VINHO|Bebida feita de uva.|2
IOGURTE|Alimento cremoso feito de leite fermentado.|2
PRESUNTO|Frio feito de carne de porco, usado no sanduíche.|2
LINGUIÇA|Carne temperada dentro de uma tripa, ótima no churrasco.|2
SALSICHA|Usada no cachorro-quente.|2
MOLHO|Líquido grosso que acompanha a comida.|2
AZEITE|Óleo de oliva.|2
SOBREMESA|Doce que comemos depois do almoço ou do jantar.|2
LANCHE|Refeição pequena entre as principais.|2
ALMOÇO|Refeição do meio do dia.|1
JANTAR|Refeição da noite.|1
CAFÉ DA MANHÃ|A primeira refeição do dia.|1
`},
{ c: "Comidas típicas do Brasil", i: "🇧🇷", p: `
FEIJOADA|Prato de feijão preto com carnes de porco, servido no sábado.|2
PÃO DE QUEIJO|Bolinho de polvilho e queijo, típico de Minas Gerais.|1
BRIGADEIRO|Docinho de chocolate de festa de aniversário.|1
COXINHA|Salgado em forma de gota com recheio de frango.|1
PASTEL|Massa frita com recheio, vendida na feira.|1
AÇAÍ NA TIGELA|Creme gelado de açaí com granola e banana.|2
TAPIOCA|Massa de goma de mandioca feita na frigideira.|2
ACARAJÉ|Bolinho de feijão-fradinho frito no azeite de dendê, da Bahia.|3
MOQUECA|Ensopado de peixe com leite de coco e dendê.|2
FAROFA|Farinha de mandioca torrada com manteiga e temperos.|2
CHURRASCO|Carne assada na brasa, típica do Sul.|1
CHIMARRÃO|Chá quente de erva-mate tomado numa cuia, no Sul.|2
CAIPIRINHA|Bebida de cachaça, limão, açúcar e gelo.|2
CACHAÇA|Bebida destilada da cana-de-açúcar.|2
GUARANÁ|Fruta da Amazônia e refrigerante muito popular.|2
PAMONHA|Massa de milho verde cozida na palha.|3
CANJICA|Doce de milho branco com leite, da festa junina.|3
PAÇOCA|Doce de amendoim moído.|2
QUINDIM|Doce amarelo de gema e coco.|3
BEIJINHO|Docinho de coco de festa de aniversário.|2
COCADA|Doce de coco.|2
GOIABADA|Doce de goiaba que combina com queijo.|2
ROMEU E JULIETA|Goiabada com queijo.|3
VATAPÁ|Creme de pão, camarão, amendoim e dendê, da Bahia.|3
TACACÁ|Caldo quente amazônico com tucupi e jambu.|3
TUCUPI|Caldo amarelo da mandioca, típico do Pará.|3
BAIÃO DE DOIS|Arroz com feijão-de-corda e queijo coalho, do Ceará.|3
CARNE DE SOL|Carne salgada e seca ao sol, do Nordeste.|3
ESCONDIDINHO|Purê de mandioca com carne-seca por baixo.|3
VIRADO À PAULISTA|Prato com tutu de feijão, couve, bisteca e ovo.|3
POLENTA|Prato de fubá cozido, de origem italiana.|2
CUSCUZ|Massa de milho cozida no vapor, comum no Nordeste.|2
BOLINHO DE CHUVA|Bolinho frito com açúcar e canela.|2
QUEIJO COALHO|Queijo assado no espeto, vendido na praia.|2
PUDIM|Sobremesa de leite condensado com calda de caramelo.|2
MANDIOCA|Raiz muito usada no Brasil; também chamada aipim ou macaxeira.|2
DENDÊ|Óleo alaranjado de palmeira, básico na cozinha baiana.|3
COUVE|Folha verde servida refogada com a feijoada.|2
`},
{ c: "Cores e formas", i: "🎨", p: `
VERMELHO|A cor do sangue e do morango.|1
AZUL|A cor do céu num dia de sol.|1
AMARELO|A cor do sol e da banana.|1
VERDE|A cor das folhas.|1
BRANCO|A cor da neve e do leite.|1
PRETO|A cor do carvão e da noite sem lua.|1
CINZA|Cor entre o preto e o branco.|1
ROSA|Cor clara entre o vermelho e o branco.|1
ROXO|Cor da uva e do açaí.|1
MARROM|A cor do chocolate.|1
LARANJA|Cor entre o vermelho e o amarelo.|1
BEGE|Cor clara parecida com a da areia.|2
DOURADO|Da cor do ouro.|2
PRATEADO|Da cor da prata.|2
COLORIDO|Com muitas cores.|1
ESCURO|O contrário de claro.|1
CLARO|O contrário de escuro.|1
CÍRCULO|Forma redonda.|1
QUADRADO|Forma de quatro lados iguais.|1
TRIÂNGULO|Forma de três lados.|1
RETÂNGULO|Forma de quatro lados, dois longos e dois curtos.|2
LOSANGO|Forma amarela da bandeira do Brasil.|2
ESTRELA|Forma com pontas; também brilha no céu.|1
CORAÇÃO|Forma que representa o amor.|1
LISTRADO|Com listras.|2
XADREZ|Com quadradinhos; também é um jogo de tabuleiro.|2
ESTAMPADO|Tecido com desenhos.|2
LISO|De uma cor só, sem desenhos.|2
`},
{ c: "Família e relações", i: "👨‍👩‍👧", p: `
PAI|O homem que é pai de alguém.|1
MÃE|A mulher que é mãe de alguém.|1
FILHO|O menino em relação aos pais.|1
FILHA|A menina em relação aos pais.|1
IRMÃO|Filho dos mesmos pais que você.|1
IRMÃ|Filha dos mesmos pais que você.|1
AVÔ|O pai do seu pai ou da sua mãe.|1
AVÓ|A mãe do seu pai ou da sua mãe.|1
NETO|O filho do seu filho ou da sua filha.|1
TIO|O irmão do seu pai ou da sua mãe.|1
TIA|A irmã do seu pai ou da sua mãe.|1
PRIMO|O filho do seu tio ou da sua tia.|1
SOBRINHO|O filho do seu irmão ou da sua irmã.|2
MARIDO|O homem casado em relação à esposa.|1
ESPOSA|A mulher casada em relação ao marido.|1
NAMORADO|Pessoa com quem alguém namora.|1
NOIVA|Mulher que vai se casar.|2
SOGRA|A mãe do marido ou da esposa.|2
SOGRO|O pai do marido ou da esposa.|2
GENRO|O marido da sua filha.|3
NORA|A esposa do seu filho.|3
CUNHADO|O irmão do marido ou da esposa; ou o marido da irmã.|2
ENTEADO|O filho do marido ou da esposa, de outro relacionamento.|3
PADRASTO|O marido da mãe que não é o pai.|3
MADRINHA|Mulher escolhida para proteger alguém no batizado ou no casamento.|2
PADRINHO|Homem escolhido para proteger alguém no batizado ou no casamento.|2
BISAVÓ|A mãe do avô ou da avó.|3
GÊMEOS|Irmãos que nasceram no mesmo parto.|2
CASAL|Duas pessoas que namoram ou são casadas.|2
VIZINHO|Pessoa que mora perto de você.|2
AMIGO|Pessoa de quem gostamos e em quem confiamos.|1
COLEGA|Pessoa que estuda ou trabalha com você.|1
PARENTE|Pessoa da mesma família.|2
SOLTEIRO|Pessoa que não é casada.|2
DIVORCIADO|Pessoa que se separou oficialmente.|3
VIÚVA|Mulher cujo marido morreu.|3
`},
{ c: "Corpo e saúde", i: "🩺", p: `
CABEÇA|Parte do corpo onde ficam os olhos e a boca.|1
CABELO|Cresce na cabeça.|1
OLHO|Usamos para ver.|1
ORELHA|Usamos para ouvir.|1
NARIZ|Usamos para respirar e sentir cheiros.|1
BOCA|Usamos para comer e falar.|1
DENTE|Usamos para mastigar.|1
LÍNGUA|Fica dentro da boca e sente o gosto; também é um idioma.|1
PESCOÇO|Liga a cabeça ao corpo.|1
OMBRO|Parte entre o pescoço e o braço.|1
BRAÇO|Membro entre o ombro e a mão.|1
MÃO|Tem cinco dedos.|1
DEDO|A mão tem cinco.|1
UNHA|Cresce na ponta dos dedos.|1
BARRIGA|Parte da frente do corpo, onde fica o estômago.|1
COSTAS|Parte de trás do corpo.|1
PERNA|Usamos para andar.|1
JOELHO|Articulação no meio da perna.|1
PÉ|Fica no fim da perna; usamos sapato nele.|1
CORAÇÃO|Órgão que bombeia o sangue.|1
PULMÃO|Órgão da respiração.|2
ESTÔMAGO|Órgão que digere os alimentos.|2
SANGUE|Líquido vermelho que corre nas veias.|1
OSSO|Parte dura do esqueleto.|2
PELE|Cobre todo o corpo.|1
TORNOZELO|Liga o pé à perna.|2
COTOVELO|Articulação no meio do braço.|2
QUEIXO|Parte de baixo do rosto.|2
SOBRANCELHA|Pelos acima dos olhos.|2
BOCHECHA|Lado do rosto, abaixo dos olhos.|2
FEBRE|Temperatura alta do corpo quando estamos doentes.|1
GRIPE|Doença com febre, tosse e nariz escorrendo.|1
TOSSE|Ar que sai com força da garganta.|1
DOR DE CABEÇA|Incômodo na cabeça.|1
REMÉDIO|O que tomamos para melhorar de uma doença.|1
FARMÁCIA|Onde compramos remédios.|1
HOSPITAL|Lugar onde tratamos doenças graves.|1
MÉDICO|Profissional que cuida da saúde.|1
CONSULTA|Encontro marcado com o médico.|2
RECEITA|Papel do médico com o nome do remédio; também é modo de fazer comida.|2
VACINA|Protege contra doenças; dada com injeção ou gotinha.|2
ALERGIA|Reação do corpo a uma coisa, como pólen ou camarão.|2
RESFRIADO|Doença leve, com nariz entupido.|2
GESSO|O que colocam no braço quando quebramos um osso.|3
PRONTO-SOCORRO|Lugar de atendimento médico de urgência.|3
PLANO DE SAÚDE|Serviço que pagamos para ter atendimento médico particular.|3
`},
{ c: "Roupas e acessórios", i: "👕", p: `
CAMISETA|Peça de manga curta, sem botões.|1
CAMISA|Tem gola e botões na frente.|1
CALÇA|Cobre as pernas, da cintura até o tornozelo.|1
BERMUDA|Calça curta, até perto do joelho.|1
SAIA|Peça feminina que cobre da cintura para baixo.|1
VESTIDO|Peça única que cobre o tronco e as pernas.|1
CASACO|Peça grossa para o frio.|1
JAQUETA|Casaco mais curto.|2
BLUSA|Peça que cobre a parte de cima do corpo.|1
MOLETOM|Blusa de frio de tecido macio, às vezes com capuz.|2
PIJAMA|Roupa de dormir.|1
TERNO|Roupa formal com paletó e calça.|2
GRAVATA|Usada no pescoço com camisa social.|2
MEIA|Usamos nos pés, dentro do sapato.|1
TÊNIS|Calçado confortável para caminhar e fazer esporte.|1
SAPATO|Calçado fechado e mais formal.|1
SANDÁLIA|Calçado aberto, preso por tiras.|1
CHINELO|Calçado aberto e simples, muito usado no calor.|1
BOTA|Calçado que cobre o tornozelo.|1
CHAPÉU|Protege a cabeça, com aba em volta.|1
BONÉ|Protege do sol, com aba só na frente.|1
ÓCULOS|Ajudam a enxergar ou protegem do sol.|1
RELÓGIO|Mostra as horas no pulso.|1
CINTO|Segura a calça na cintura.|1
BOLSA|Usada para carregar carteira e celular.|1
MOCHILA|Bolsa que levamos nas costas.|1
CARTEIRA|Onde guardamos dinheiro e documentos.|1
BRINCO|Enfeite da orelha.|1
COLAR|Enfeite do pescoço.|1
ANEL|Enfeite do dedo.|1
PULSEIRA|Enfeite do pulso.|2
CACHECOL|Protege o pescoço do frio.|2
LUVAS|Protegem as mãos do frio.|2
BIQUÍNI|Roupa de banho de duas peças.|2
SUNGA|Roupa de banho masculina.|2
MAIÔ|Roupa de banho feminina de uma peça.|2
GUARDA-CHUVA|Protege da chuva.|2
REGATA|Camiseta sem mangas.|2
MACACÃO|Peça única com calça e parte de cima.|2
UNIFORME|Roupa igual para todos de uma escola ou empresa.|2
PROVADOR|Lugar da loja onde experimentamos a roupa.|2
ETIQUETA|Mostra o tamanho e o preço da roupa.|2
`},
{ c: "Casa e objetos", i: "🏠", p: `
CASA|Lugar onde moramos.|1
APARTAMENTO|Moradia num prédio.|1
QUARTO|Cômodo onde dormimos.|1
SALA|Cômodo onde recebemos visitas e vemos televisão.|1
COZINHA|Cômodo onde preparamos a comida.|1
BANHEIRO|Cômodo com chuveiro e vaso sanitário.|1
VARANDA|Área aberta da casa ou do apartamento.|2
QUINTAL|Área livre atrás ou ao lado da casa.|2
GARAGEM|Lugar onde guardamos o carro.|2
JANELA|Abertura na parede para entrar luz e ar.|1
PORTA|Por onde entramos no cômodo.|1
ESCADA|Usamos para subir e descer.|1
TELHADO|Cobre a casa por cima.|2
PAREDE|Divide os cômodos.|1
CAMA|Móvel onde dormimos.|1
TRAVESSEIRO|Colocamos a cabeça nele para dormir.|2
COBERTOR|Cobre a gente na cama quando faz frio.|2
LENÇOL|Tecido que cobre o colchão.|2
SOFÁ|Móvel da sala para várias pessoas sentarem.|1
MESA|Móvel onde comemos.|1
CADEIRA|Móvel para uma pessoa sentar.|1
ARMÁRIO|Móvel onde guardamos roupas ou louça.|1
ESTANTE|Móvel com prateleiras para livros.|2
GELADEIRA|Mantém a comida fria.|1
FOGÃO|Usamos para cozinhar.|1
MICRO-ONDAS|Aparelho que esquenta a comida rapidinho.|2
PIA|Onde lavamos a louça.|1
TORNEIRA|Abre e fecha a água.|2
CHUVEIRO|Usamos para tomar banho.|1
ESPELHO|Mostra a nossa imagem.|1
TAPETE|Fica no chão da sala.|2
CORTINA|Tecido que cobre a janela.|2
LUMINÁRIA|Objeto que dá luz numa mesa ou no teto.|3
VENTILADOR|Aparelho que faz vento.|2
AR-CONDICIONADO|Aparelho que esfria o ambiente.|2
VASSOURA|Usamos para varrer o chão.|2
PANELA|Usamos para cozinhar no fogão.|1
FRIGIDEIRA|Panela rasa para fritar.|2
COLHER|Talher para tomar sopa.|1
GARFO|Talher com dentes.|1
FACA|Talher para cortar.|1
PRATO|Onde colocamos a comida.|1
COPO|Onde colocamos a bebida.|1
XÍCARA|Copinho com asa para café ou chá.|1
CHAVE|Abre a porta.|1
CAMPAINHA|Tocamos para avisar que chegamos.|2
VARAL|Onde penduramos a roupa para secar.|3
REDE|Tecido pendurado para descansar e balançar.|2
`},
{ c: "Profissões", i: "🧑‍⚕️", p: `
PROFESSOR|Ensina os alunos.|1
MÉDICO|Cuida da saúde dos pacientes.|1
ENFERMEIRA|Cuida dos pacientes no hospital.|1
DENTISTA|Cuida dos dentes.|1
ADVOGADO|Defende as pessoas na Justiça.|2
ENGENHEIRO|Projeta pontes, prédios e máquinas.|2
ARQUITETO|Desenha casas e prédios.|2
COZINHEIRO|Prepara a comida.|1
GARÇOM|Serve as mesas no restaurante.|1
MOTORISTA|Dirige ônibus, táxi ou caminhão.|1
POLICIAL|Cuida da segurança.|1
BOMBEIRO|Apaga incêndios e faz resgates.|1
CARTEIRO|Entrega as cartas.|2
VENDEDOR|Atende os clientes na loja.|1
CAIXA|Recebe o pagamento no supermercado.|2
PADEIRO|Faz pão.|2
AÇOUGUEIRO|Vende carne.|3
FAZENDEIRO|Dono de uma fazenda.|2
AGRICULTOR|Trabalha plantando na terra.|2
PESCADOR|Pega peixes no rio ou no mar.|2
MECÂNICO|Conserta carros.|1
ELETRICISTA|Conserta a parte elétrica.|2
ENCANADOR|Conserta canos e torneiras.|3
PEDREIRO|Constrói paredes e casas.|2
PINTOR|Pinta paredes ou quadros.|2
CABELEIREIRO|Corta e arruma o cabelo.|2
JORNALISTA|Escreve e apresenta notícias.|2
FOTÓGRAFO|Tira fotos profissionais.|2
PSICÓLOGO|Cuida da saúde mental.|3
VETERINÁRIO|Cuida dos animais.|2
FARMACÊUTICO|Trabalha na farmácia.|3
PROGRAMADOR|Escreve programas de computador.|2
SECRETÁRIA|Organiza a agenda e atende no escritório.|2
GUIA TURÍSTICO|Mostra a cidade aos turistas.|2
ATOR|Trabalha no teatro, no cinema ou na televisão.|1
CANTOR|Canta profissionalmente.|1
PILOTO|Dirige o avião.|1
COMISSÁRIO DE BORDO|Atende os passageiros no avião.|3
DIARISTA|Faz a limpeza da casa por dia de trabalho.|3
PORTEIRO|Controla a entrada do prédio.|2
FAXINEIRA|Faz a limpeza.|3
CONTADOR|Cuida das contas e dos impostos da empresa.|3
ARTESÃO|Faz objetos à mão, como renda, cerâmica e cestos.|3
`},
{ c: "Escola e estudos", i: "📚", p: `
ESCOLA|Lugar onde estudamos.|1
ALUNO|Pessoa que estuda.|1
SALA DE AULA|Onde acontecem as aulas.|1
LIVRO|Tem páginas para ler.|1
CADERNO|Onde escrevemos nas aulas.|1
CANETA|Escreve com tinta.|1
LÁPIS|Escreve e pode ser apagado.|1
BORRACHA|Apaga o lápis.|1
RÉGUA|Mede e ajuda a fazer linhas retas.|1
TESOURA|Corta papel.|1
MOCHILA|Leva o material nas costas.|1
QUADRO|Onde o professor escreve na frente da sala.|1
DICIONÁRIO|Livro que explica o significado das palavras.|2
PROVA|Avaliação para mostrar o que aprendemos.|1
NOTA|Número que mostra o resultado da prova.|1
DEVER DE CASA|Exercício que fazemos depois da aula.|2
FÉRIAS|Período sem aulas.|1
RECREIO|Intervalo para brincar e lanchar na escola.|2
BIBLIOTECA|Lugar com muitos livros para ler e pegar emprestado.|2
UNIVERSIDADE|Onde fazemos a faculdade.|2
FACULDADE|Curso superior.|2
DIPLOMA|Documento de quem terminou um curso.|2
MATRÍCULA|Inscrição num curso ou numa escola.|3
VESTIBULAR|Prova para entrar na faculdade.|3
FORMATURA|Festa de quem terminou o curso.|3
GRAMÁTICA|Regras da língua.|2
VOCABULÁRIO|Conjunto de palavras de uma língua.|2
REDAÇÃO|Texto que escrevemos sobre um tema.|2
APOSTILA|Material de estudo impresso de um curso.|3
ESTOJO|Onde guardamos lápis e canetas.|2
CALCULADORA|Faz contas.|2
INTERCÂMBIO|Estudar ou morar um tempo em outro país.|3
BOLSA DE ESTUDOS|Ajuda para pagar o curso.|3
`},
{ c: "Cidade e lugares", i: "🏙️", p: `
RUA|Caminho da cidade com casas dos dois lados.|1
AVENIDA|Rua larga e movimentada.|1
PRAÇA|Espaço público aberto, com bancos e árvores.|1
PARQUE|Área verde para passear.|1
SUPERMERCADO|Loja grande de comida e produtos de casa.|1
PADARIA|Onde compramos pão.|1
FARMÁCIA|Onde compramos remédios.|1
BANCO|Onde guardamos dinheiro; também é assento de praça.|1
CORREIOS|Onde mandamos cartas e encomendas.|2
HOSPITAL|Onde tratamos doenças.|1
ESCOLA|Onde estudamos.|1
IGREJA|Templo religioso.|1
MUSEU|Lugar com obras de arte ou objetos históricos.|1
CINEMA|Onde assistimos a filmes.|1
TEATRO|Onde assistimos a peças.|1
SHOPPING|Centro comercial com muitas lojas.|1
RESTAURANTE|Onde comemos fora de casa.|1
LANCHONETE|Lugar de lanches rápidos.|2
FEIRA|Mercado de rua com frutas e verduras.|2
MERCADO MUNICIPAL|Mercado grande e tradicional da cidade.|3
AEROPORTO|De onde saem os aviões.|1
RODOVIÁRIA|De onde saem os ônibus de viagem.|2
ESTAÇÃO|Onde pegamos o trem ou o metrô.|2
PREFEITURA|Sede do governo da cidade.|3
DELEGACIA|Onde ficam os policiais e registramos ocorrências.|3
POSTO DE GASOLINA|Onde abastecemos o carro.|2
ESTACIONAMENTO|Lugar para deixar o carro.|2
CALÇADA|Parte da rua para os pedestres.|2
SEMÁFORO|Luzes que controlam o trânsito; também chamado sinal ou farol.|3
FAIXA DE PEDESTRES|Listras na rua para atravessar.|2
PONTE|Passa por cima do rio.|1
PRÉDIO|Construção alta com vários andares.|1
BAIRRO|Parte da cidade.|1
CENTRO|Parte principal e mais antiga da cidade.|1
ACADEMIA|Lugar para fazer exercícios.|2
HOTEL|Onde nos hospedamos numa viagem.|1
POUSADA|Hotel pequeno e simples.|2
ORLA|Área de passeio à beira-mar ou à beira-rio.|3
ESQUINA|Encontro de duas ruas.|2
QUARTEIRÃO|Conjunto de construções entre quatro ruas.|3
`},
{ c: "Transportes e viagem", i: "✈️", p: `
CARRO|Veículo de quatro rodas.|1
ÔNIBUS|Transporte coletivo com muitos passageiros.|1
METRÔ|Trem que anda debaixo da terra.|1
TREM|Transporte sobre trilhos.|1
AVIÃO|Transporte que voa.|1
BARCO|Transporte na água.|1
NAVIO|Barco muito grande.|2
BICICLETA|Veículo de duas rodas movido com os pés.|1
MOTO|Veículo de duas rodas com motor.|1
TÁXI|Carro que levamos pagando a corrida.|1
CAMINHÃO|Veículo grande de carga.|2
HELICÓPTERO|Aeronave com hélices em cima.|2
PATINETE|Veículo pequeno; hoje há muitos elétricos.|3
BALSA|Barco que leva carros de uma margem à outra.|3
PASSAGEM|Bilhete para viajar.|1
PASSAPORTE|Documento para viajar a outro país.|1
MALA|Onde levamos a roupa na viagem.|1
BAGAGEM|Malas e bolsas da viagem.|2
VIAGEM|Ir para outro lugar.|1
TURISTA|Pessoa que viaja para conhecer lugares.|1
HOSPEDAGEM|Lugar onde ficamos na viagem.|3
RESERVA|Garantir um quarto ou uma mesa antes.|2
ROTEIRO|Plano dos lugares que vamos visitar.|2
MAPA|Desenho que mostra os lugares e caminhos.|1
FRONTEIRA|Limite entre dois países.|2
ALFÂNDEGA|Controle do que entra e sai do país.|3
EMBARQUE|Momento de entrar no avião ou no ônibus.|2
ATRASO|Quando algo chega depois da hora.|2
CINTO DE SEGURANÇA|Prende o passageiro no banco do carro.|2
ENGARRAFAMENTO|Muitos carros parados na rua.|3
PEDÁGIO|Valor pago para usar uma estrada.|3
ESTRADA|Caminho entre cidades.|1
CARONA|Viagem de graça no carro de alguém.|2
MOCHILÃO|Viagem barata com a mochila nas costas.|3
`},
{ c: "Tempo e clima", i: "🌦️", p: `
SOL|Estrela que ilumina a Terra de dia.|1
CHUVA|Água que cai das nuvens.|1
NUVEM|Fica no céu e pode trazer chuva.|1
VENTO|Ar em movimento.|1
CALOR|Temperatura alta.|1
FRIO|Temperatura baixa.|1
NEVE|Gelo branco que cai do céu em lugares muito frios.|1
NEBLINA|Névoa baixa que atrapalha a visão.|2
GAROA|Chuva fininha, famosa em São Paulo.|3
TEMPESTADE|Chuva forte com vento e trovões.|2
TROVÃO|Barulho forte durante a tempestade.|2
RELÂMPAGO|Luz rápida no céu durante a tempestade.|2
ARCO-ÍRIS|Faixa colorida no céu depois da chuva.|1
GEADA|Gelo fino que se forma no chão nas manhãs frias.|3
SECA|Longo período sem chuva.|2
ENCHENTE|Quando a água do rio invade a cidade.|3
TEMPERATURA|Mede o calor ou o frio em graus.|2
UMIDADE|Quantidade de água no ar.|3
PREVISÃO DO TEMPO|Informação sobre como vai estar o clima.|2
PRIMAVERA|Estação das flores.|1
VERÃO|A estação mais quente.|1
OUTONO|Estação em que as folhas caem.|1
INVERNO|A estação mais fria.|1
ENSOLARADO|Dia com muito sol.|2
NUBLADO|Céu com muitas nuvens.|2
ABAFADO|Calor úmido, sem vento.|3
FRESCO|Nem quente nem frio, agradável.|2
TERMÔMETRO|Instrumento que mede a temperatura.|2
`},
{ c: "Natureza e meio ambiente", i: "🌳", p: `
ÁRVORE|Planta grande com tronco e galhos.|1
FLOR|Parte colorida e perfumada da planta.|1
FOLHA|Parte verde da planta.|1
FLORESTA|Lugar com muitas árvores.|1
RIO|Água doce que corre até o mar.|1
MAR|Grande extensão de água salgada.|1
PRAIA|Areia à beira do mar.|1
MONTANHA|Elevação muito alta de terra.|1
CACHOEIRA|Água do rio caindo de uma altura.|1
LAGO|Água parada cercada de terra.|1
ILHA|Terra cercada de água.|1
AREIA|Grãozinhos da praia.|1
PEDRA|Material duro e pesado da natureza.|1
CÉU|O espaço azul acima de nós.|1
LUA|Brilha no céu à noite.|1
ESTRELA|Ponto de luz no céu da noite.|1
TERRA|O nosso planeta; também o chão onde plantamos.|1
CAVERNA|Buraco grande dentro da rocha.|2
VULCÃO|Montanha que solta lava.|2
DESERTO|Lugar muito seco, com pouca chuva.|2
DUNA|Monte de areia formado pelo vento.|2
MANGUE|Vegetação onde o rio encontra o mar.|3
SERRA|Conjunto de montanhas.|2
VALE|Terreno baixo entre montanhas.|2
LIXO|O que jogamos fora.|1
RECICLAGEM|Transformar o lixo em coisa nova.|2
POLUIÇÃO|Sujeira no ar, na água ou na terra.|2
DESMATAMENTO|Derrubada das florestas.|3
QUEIMADA|Fogo usado para limpar o terreno, que destrói a mata.|3
SUSTENTÁVEL|Que não esgota os recursos da natureza.|3
ENERGIA SOLAR|Energia que vem do sol.|2
AQUECIMENTO GLOBAL|Aumento da temperatura do planeta.|3
ESPÉCIE|Grupo de seres vivos do mesmo tipo.|3
EXTINÇÃO|Quando uma espécie desaparece.|3
SEMENTE|Dela nasce uma nova planta.|2
JARDIM|Lugar com plantas e flores.|1
`},
{ c: "Brasil: estados", i: "🗺️", p: `
ACRE|Estado do Norte; capital Rio Branco.|2
ALAGOAS|Estado do Nordeste; capital Maceió.|2
AMAPÁ|Estado do Norte cortado pela linha do Equador; capital Macapá.|2
AMAZONAS|O maior estado do Brasil; capital Manaus.|1
BAHIA|Estado do Nordeste; capital Salvador.|1
CEARÁ|Estado do Nordeste; capital Fortaleza.|1
ESPÍRITO SANTO|Estado do Sudeste; capital Vitória.|2
GOIÁS|Estado do Centro-Oeste; capital Goiânia.|2
MARANHÃO|Estado do Nordeste dos Lençóis Maranhenses; capital São Luís.|2
MATO GROSSO|Estado do Centro-Oeste; capital Cuiabá.|2
MATO GROSSO DO SUL|Estado do Pantanal e de Bonito; capital Campo Grande.|2
MINAS GERAIS|Estado do pão de queijo; capital Belo Horizonte.|1
PARÁ|Estado do Círio de Nazaré; capital Belém.|1
PARAÍBA|Estado do ponto mais a leste das Américas; capital João Pessoa.|2
PARANÁ|Estado das Cataratas do Iguaçu; capital Curitiba.|1
PERNAMBUCO|Estado do frevo; capital Recife.|2
PIAUÍ|Estado do Nordeste; capital Teresina.|2
RIO DE JANEIRO|Estado do Cristo Redentor.|1
RIO GRANDE DO NORTE|Estado do Nordeste; capital Natal.|2
RIO GRANDE DO SUL|Estado do chimarrão; capital Porto Alegre.|1
RONDÔNIA|Estado do Norte; capital Porto Velho.|3
RORAIMA|O estado mais ao norte; capital Boa Vista.|3
SANTA CATARINA|Estado do Sul; capital Florianópolis.|2
SÃO PAULO|O estado mais populoso do Brasil.|1
SERGIPE|O menor estado do Brasil; capital Aracaju.|3
TOCANTINS|O estado mais novo; capital Palmas.|3
DISTRITO FEDERAL|Onde fica Brasília, a capital do país.|2
`},
{ c: "Brasil: capitais", i: "🏛️", p: `
BRASÍLIA|A capital do Brasil.|1
RIO BRANCO|Capital do Acre.|2
MACEIÓ|Capital de Alagoas.|2
MACAPÁ|Capital do Amapá.|3
MANAUS|Capital do Amazonas.|1
SALVADOR|Capital da Bahia.|1
FORTALEZA|Capital do Ceará.|1
VITÓRIA|Capital do Espírito Santo.|2
GOIÂNIA|Capital de Goiás.|2
SÃO LUÍS|Capital do Maranhão.|2
CUIABÁ|Capital de Mato Grosso.|3
CAMPO GRANDE|Capital de Mato Grosso do Sul.|2
BELO HORIZONTE|Capital de Minas Gerais.|2
BELÉM|Capital do Pará.|2
JOÃO PESSOA|Capital da Paraíba.|2
CURITIBA|Capital do Paraná.|1
RECIFE|Capital de Pernambuco.|1
TERESINA|Capital do Piauí.|3
NATAL|Capital do Rio Grande do Norte.|2
PORTO ALEGRE|Capital do Rio Grande do Sul.|2
PORTO VELHO|Capital de Rondônia.|3
BOA VISTA|Capital de Roraima.|3
FLORIANÓPOLIS|Capital de Santa Catarina.|2
ARACAJU|Capital de Sergipe.|3
PALMAS|Capital do Tocantins.|3
`},
{ c: "Brasil: lugares e cultura", i: "🎭", p: `
CRISTO REDENTOR|Estátua no alto do Corcovado, no Rio.|1
PÃO DE AÇÚCAR|Morro do Rio com bondinho.|2
COPACABANA|Praia famosa do Rio de Janeiro.|1
IPANEMA|Praia do Rio que dá nome a uma bossa nova famosa.|2
PELOURINHO|Centro histórico de Salvador.|3
AMAZÔNIA|A maior floresta tropical do mundo.|1
PANTANAL|Grande área alagada do Centro-Oeste.|2
CERRADO|Savana do centro do Brasil.|2
CAATINGA|Vegetação seca do sertão nordestino.|3
MATA ATLÂNTICA|Floresta da costa brasileira.|2
PAMPA|Campos do sul do Brasil.|3
SERTÃO|Região seca do interior do Nordeste.|3
LENÇÓIS MARANHENSES|Dunas brancas com lagoas no Maranhão.|2
FERNANDO DE NORONHA|Arquipélago famoso pelas praias e golfinhos.|3
CHAPADA DIAMANTINA|Parque de serras e cachoeiras na Bahia.|3
JALAPÃO|Região de dunas e fervedouros no Tocantins.|3
BONITO|Cidade de rios cristalinos em Mato Grosso do Sul.|2
OURO PRETO|Cidade histórica de Minas Gerais.|2
PARINTINS|Cidade do festival dos bois-bumbás, no Amazonas.|3
CARNAVAL|A maior festa popular do Brasil.|1
SAMBA|Ritmo do Carnaval do Rio.|1
FORRÓ|Dança a dois do Nordeste, com sanfona.|2
FREVO|Dança de Pernambuco com sombrinha colorida.|2
BOSSA NOVA|Estilo musical de Tom Jobim e João Gilberto.|2
CAPOEIRA|Luta e dança de origem afro-brasileira.|2
BERIMBAU|Instrumento de arco usado na capoeira.|3
PANDEIRO|Instrumento redondo com platinelas.|2
CAVAQUINHO|Violão pequeno de quatro cordas.|3
FESTA JUNINA|Festa de junho com fogueira e quadrilha.|1
QUADRILHA|Dança da festa junina.|2
BUMBA MEU BOI|Festa popular com o boi, forte no Maranhão.|3
MARACATU|Cortejo com tambores de Pernambuco.|3
ESCOLA DE SAMBA|Grupo que desfila no Carnaval.|2
SAMBÓDROMO|Avenida dos desfiles do Carnaval.|3
CORDEL|Literatura popular em folhetos, com xilogravuras.|3
FUTEBOL|O esporte mais popular do Brasil.|1
MARACANÃ|Estádio famoso do Rio de Janeiro.|2
SACI|Menino de uma perna só e gorro vermelho do folclore.|2
CURUPIRA|Protetor da floresta, com os pés virados para trás.|3
IARA|Sereia dos rios no folclore brasileiro.|3
CHORINHO|Música instrumental do Rio, com flauta e cavaquinho.|3
NOVELA|Série de televisão que passa todos os dias.|2
`},
{ c: "Esportes e lazer", i: "⚽", p: `
FUTEBOL|Esporte com bola jogado com os pés.|1
VÔLEI|Esporte com rede em que não se pode deixar a bola cair.|1
BASQUETE|Esporte em que jogamos a bola na cesta.|1
NATAÇÃO|Esporte na piscina.|1
CORRIDA|Esporte de correr.|1
CICLISMO|Esporte de bicicleta.|2
SURFE|Esporte de deslizar nas ondas.|2
SKATE|Prancha com rodinhas.|2
TÊNIS|Esporte com raquete e rede.|1
GINÁSTICA|Exercícios para o corpo; há a artística e a rítmica.|2
JUDÔ|Arte marcial japonesa de faixas coloridas.|2
BOXE|Luta com luvas.|2
XADREZ|Jogo de tabuleiro com rei e rainha.|2
FUTEVÔLEI|Vôlei jogado com os pés, criado nas praias do Rio.|3
GOL|Quando a bola entra no futebol.|1
JOGADOR|Pessoa que joga.|1
TIME|Grupo de jogadores.|1
TORCIDA|Grupo de pessoas que apoia um time.|2
ESTÁDIO|Lugar dos grandes jogos.|1
CAMPEONATO|Competição com vários jogos.|2
MEDALHA|Prêmio de ouro, prata ou bronze.|2
OLIMPÍADAS|Grande competição mundial de esportes.|2
JUIZ|Pessoa que apita o jogo.|2
APITO|O juiz usa para parar o jogo.|2
PISCINA|Tanque de água para nadar.|1
CAMINHADA|Andar como exercício.|2
TRILHA|Caminho na mata.|2
ACAMPAMENTO|Lugar com barracas para dormir ao ar livre.|2
PIQUENIQUE|Refeição ao ar livre, no parque.|2
CHURRASCO|Encontro para comer carne assada.|1
VIDEOGAME|Jogo eletrônico na televisão.|2
QUEBRA-CABEÇA|Jogo de encaixar peças para formar uma imagem.|2
PALAVRAS CRUZADAS|Passatempo de escrever palavras num quadriculado.|3
BALADA|Festa noturna para dançar.|3
`},
{ c: "Sentimentos e personalidade", i: "💛", p: `
FELIZ|Contente, alegre.|1
TRISTE|O contrário de feliz.|1
CANSADO|Precisa descansar.|1
NERVOSO|Agitado e preocupado.|1
CALMO|Tranquilo.|1
COM MEDO|Sentindo medo.|1
ANIMADO|Com muita energia e vontade.|2
PREOCUPADO|Pensando muito num problema.|2
ENTEDIADO|Sem nada interessante para fazer.|3
EMOCIONADO|Tocado por algo muito bonito.|2
ORGULHOSO|Feliz com uma conquista.|2
ENVERGONHADO|Com vergonha.|2
COM CIÚMES|Com medo de perder a atenção de alguém.|2
SAUDADE|Falta que sentimos de alguém ou de um lugar.|2
ALEGRIA|Sentimento de quem está feliz.|1
RAIVA|Sentimento de quem está muito bravo.|1
AMOR|Sentimento forte de carinho.|1
CARINHO|Gesto de afeto.|2
ESPERANÇA|Acreditar que algo bom vai acontecer.|2
ANSIEDADE|Preocupação com o que vai acontecer.|3
SIMPÁTICO|Agradável com as pessoas.|1
ANTIPÁTICO|O contrário de simpático.|2
GENEROSO|Gosta de dividir e ajudar.|2
EGOÍSTA|Só pensa em si mesmo.|2
PREGUIÇOSO|Não gosta de trabalhar.|2
TRABALHADOR|Gosta de trabalhar e se esforça.|2
TÍMIDO|Fica sem jeito com pessoas novas.|1
EXTROVERTIDO|Fala com todo mundo.|2
TEIMOSO|Não muda de ideia.|2
CURIOSO|Quer saber de tudo.|1
ENGRAÇADO|Faz os outros rirem.|1
CHATO|Que incomoda; que não é divertido.|1
EDUCADO|Tem bons modos.|1
PACIENTE|Sabe esperar com calma.|2
SINCERO|Fala a verdade.|2
CIUMENTO|Sente ciúmes com frequência.|3
MANDÃO|Gosta de dar ordens.|3
DESCOLADO|Moderno, à vontade, que sabe se virar (informal).|3
`},
{ c: "Rotina e verbos do dia a dia", i: "⏰", p: `
ACORDAR|Deixar de dormir.|1
LEVANTAR|Sair da cama.|1
ESCOVAR OS DENTES|Limpar os dentes com escova e pasta.|1
TOMAR BANHO|Lavar o corpo no chuveiro.|1
VESTIR|Colocar a roupa.|1
TOMAR CAFÉ|Fazer a primeira refeição do dia.|1
TRABALHAR|Exercer a profissão.|1
ESTUDAR|Aprender lendo e fazendo exercícios.|1
ALMOÇAR|Comer no meio do dia.|1
JANTAR|Comer à noite.|1
DORMIR|Descansar de olhos fechados à noite.|1
COZINHAR|Preparar a comida.|1
LAVAR A LOUÇA|Limpar pratos e copos.|1
ARRUMAR A CAMA|Esticar o lençol e o cobertor de manhã.|2
PASSAR ROUPA|Tirar as dobras com o ferro.|2
VARRER|Limpar o chão com a vassoura.|2
FAZER COMPRAS|Ir ao mercado ou às lojas.|1
PAGAR AS CONTAS|Pagar a luz, a água e o aluguel.|2
PEGAR O ÔNIBUS|Entrar no ônibus para ir a algum lugar.|1
CHEGAR|Alcançar o destino.|1
SAIR|Ir para fora.|1
VOLTAR|Ir de novo para o lugar de onde saiu.|1
DESCANSAR|Parar para recuperar a energia.|1
PASSEAR|Andar por prazer.|1
CONVERSAR|Falar com alguém.|1
TELEFONAR|Falar pelo telefone.|1
MANDAR MENSAGEM|Escrever no celular para alguém.|1
ASSISTIR|Ver um filme, um jogo ou uma série.|1
COCHILAR|Dormir um pouquinho durante o dia.|3
MADRUGAR|Acordar muito cedo.|3
ESPREGUIÇAR|Esticar o corpo depois de acordar.|3
ATRASAR|Chegar depois da hora.|2
ESQUECER|Não lembrar.|1
LEMBRAR|Ter na memória.|1
ESPERAR|Ficar até alguém chegar.|1
APRENDER|Passar a saber algo novo.|1
ENSINAR|Ajudar alguém a aprender.|1
`},
{ c: "Tecnologia e comunicação", i: "📱", p: `
CELULAR|Telefone que levamos no bolso.|1
COMPUTADOR|Máquina para trabalhar, estudar e navegar na internet.|1
INTERNET|Rede que liga computadores do mundo todo.|1
SENHA|Código secreto para entrar numa conta.|1
APLICATIVO|Programa do celular.|2
MENSAGEM|Texto que mandamos a alguém.|1
TECLADO|Tem as teclas para digitar.|1
MOUSE|Aparelho que move a seta na tela do computador.|2
TELA|Onde vemos as imagens.|1
CARREGADOR|Recarrega a bateria do celular.|2
BATERIA|Guarda a energia do celular.|2
FONE DE OUVIDO|Usamos para ouvir música sem incomodar ninguém.|2
IMPRESSORA|Imprime documentos no papel.|2
WI-FI|Internet sem fio.|1
REDE SOCIAL|Site ou aplicativo para compartilhar fotos e conversar.|2
SELFIE|Foto que tiramos de nós mesmos.|2
VÍDEO|Imagens em movimento.|1
ÁUDIO|Mensagem de voz; muitos brasileiros preferem a escrever.|2
E-MAIL|Correio eletrônico.|1
ARQUIVO|Documento guardado no computador.|2
BAIXAR|Copiar um arquivo da internet para o aparelho.|2
SALVAR|Guardar um arquivo.|2
COMPARTILHAR|Mandar para outras pessoas.|2
CURTIR|Marcar que gostou de uma publicação.|2
SEGUIDOR|Pessoa que acompanha alguém na rede social.|2
NOTEBOOK|Computador portátil.|1
TABLET|Tela portátil maior que o celular.|2
CÂMERA|Tira fotos e grava vídeos.|1
CONTROLE REMOTO|Muda o canal da televisão.|2
ATUALIZAÇÃO|Nova versão de um programa.|3
NUVEM|Onde guardamos arquivos na internet.|2
TELETRABALHO|Trabalhar de casa pela internet; também home office.|3
FIGURINHA|Imagem engraçada que mandamos no aplicativo de mensagens.|3
`},
{ c: "Compras e dinheiro", i: "💰", p: `
DINHEIRO|Usamos para comprar coisas.|1
REAL|A moeda do Brasil.|1
MOEDA|Dinheiro de metal.|1
NOTA|Dinheiro de papel; também chamada cédula.|1
PREÇO|Quanto custa uma coisa.|1
BARATO|Que custa pouco.|1
CARO|Que custa muito.|1
DESCONTO|Quando o preço fica menor.|1
PROMOÇÃO|Período com preços baixos.|2
LIQUIDAÇÃO|Venda com descontos grandes.|3
TROCO|Dinheiro que volta quando pagamos com uma nota maior.|2
CARTÃO DE CRÉDITO|Pagamos depois, na fatura.|2
PIX|Pagamento instantâneo pelo celular, muito usado no Brasil.|1
BOLETO|Documento para pagar uma conta no banco.|3
PARCELA|Parte de um pagamento dividido.|2
PARCELAR|Pagar em várias vezes.|2
À VISTA|Pagar tudo de uma vez.|2
FATURA|Conta mensal do cartão.|3
JUROS|Valor a mais pago por pagar depois.|3
SALÁRIO|Dinheiro que recebemos pelo trabalho.|1
ALUGUEL|Valor pago para morar num imóvel de outra pessoa.|2
ORÇAMENTO|Plano dos gastos e das entradas de dinheiro.|3
ECONOMIZAR|Gastar menos e guardar dinheiro.|2
POUPANÇA|Conta para guardar dinheiro.|2
GASTO|Dinheiro que sai.|2
RECIBO|Papel que prova um pagamento.|2
NOTA FISCAL|Documento da compra que a loja emite.|3
CAIXA ELETRÔNICO|Máquina do banco para sacar dinheiro.|2
SACAR|Tirar dinheiro do banco.|3
SACOLA|Bolsa para levar as compras.|2
CARRINHO|Levamos as compras dentro dele no supermercado.|1
FILA|Pessoas esperando uma atrás da outra.|1
PECHINCHAR|Pedir um preço mais baixo.|3
VITRINE|Onde a loja mostra os produtos para quem passa.|2
TROCA|Devolver um produto para levar outro.|2
GARANTIA|Prazo em que a loja conserta ou troca o produto.|3
`},
{ c: "Trabalho e escritório", i: "💼", p: `
EMPRESA|Organização que vende produtos ou serviços.|1
ESCRITÓRIO|Lugar de trabalho com mesas e computadores.|1
CHEFE|Pessoa que coordena o trabalho dos outros.|1
FUNCIONÁRIO|Pessoa que trabalha numa empresa.|2
COLEGA DE TRABALHO|Pessoa que trabalha com você.|1
REUNIÃO|Encontro para conversar sobre o trabalho.|1
ENTREVISTA|Conversa para conseguir um emprego.|2
CURRÍCULO|Documento com a experiência e a formação.|2
EMPREGO|Trabalho com salário.|1
DESEMPREGO|Situação de quem não tem trabalho.|2
VAGA|Posto de trabalho disponível.|2
CONTRATO|Documento com as regras de um acordo.|2
FÉRIAS|Período de descanso remunerado.|1
HORA EXTRA|Trabalho além do horário normal.|2
PRAZO|Data limite para entregar algo.|2
PROJETO|Plano de trabalho com objetivo.|2
CLIENTE|Pessoa que compra ou contrata.|1
CARTEIRA DE TRABALHO|Documento brasileiro onde se registra o emprego.|3
DEMISSÃO|Saída de um emprego.|3
PROMOÇÃO|Subir de cargo.|2
APOSENTADORIA|Fim da vida profissional, com pagamento mensal.|3
EXPEDIENTE|Horário de trabalho.|3
PLANILHA|Tabela no computador para fazer contas.|3
CRACHÁ|Cartão com o nome que usamos no trabalho.|3
ESTAGIÁRIO|Estudante que trabalha para aprender.|3
AUTÔNOMO|Trabalha por conta própria, sem patrão.|3
`},
{ c: "Adjetivos", i: "🔤", p: `
GRANDE|O contrário de pequeno.|1
PEQUENO|O contrário de grande.|1
ALTO|O contrário de baixo.|1
BAIXO|O contrário de alto.|1
GORDO|O contrário de magro.|1
MAGRO|O contrário de gordo.|1
NOVO|O contrário de velho.|1
VELHO|O contrário de novo.|1
BONITO|Agradável de ver.|1
FEIO|O contrário de bonito.|1
RÁPIDO|O contrário de lento.|1
LENTO|O contrário de rápido.|1
FÁCIL|O contrário de difícil.|1
DIFÍCIL|O contrário de fácil.|1
LIMPO|O contrário de sujo.|1
SUJO|O contrário de limpo.|1
QUENTE|O contrário de frio.|1
GELADO|Muito frio.|1
CHEIO|O contrário de vazio.|1
VAZIO|O contrário de cheio.|1
GOSTOSO|Com sabor bom.|1
SALGADO|Com muito sal.|1
DOCE|Com açúcar.|1
AZEDO|Com gosto de limão.|2
BARULHENTO|Com muito barulho.|2
SILENCIOSO|Sem barulho.|2
APERTADO|Pequeno demais; o contrário de largo.|2
LARGO|Grande demais para o corpo; o contrário de apertado.|2
COMPRIDO|Longo; o contrário de curto.|2
CURTO|O contrário de comprido.|1
PESADO|O contrário de leve.|1
LEVE|O contrário de pesado.|1
MOLHADO|O contrário de seco.|2
ESQUISITO|Estranho (em espanhol, “exquisito” é delicioso).|3
CONFORTÁVEL|Que dá conforto.|2
PERIGOSO|Que pode causar dano.|2
ANIMADO|Cheio de energia.|2
AGRADÁVEL|Que dá prazer.|2
INCRÍVEL|Muito bom, difícil de acreditar.|2
MARAVILHOSO|Muito bonito ou muito bom.|2
`},
{ c: "Expressões brasileiras", i: "💬", p: `
SAUDADE|Falta que sentimos de alguém; palavra símbolo do português.|2
CAFUNÉ|Carinho na cabeça, mexendo no cabelo.|3
JEITINHO|Forma criativa de resolver um problema.|3
GAMBIARRA|Conserto improvisado.|3
FOFOCA|Conversa sobre a vida dos outros.|2
CAFEZINHO|Café pequeno oferecido às visitas.|2
BELEZA|Tudo bem? Combinado! (informal).|2
VALEU|Obrigado! (informal).|2
TRANQUILO|Sem problemas (informal).|2
LEGAL|Bom, bacana.|1
NOSSA|Exclamação de surpresa.|1
CARAMBA|Exclamação de surpresa ou espanto.|2
PUXA VIDA|Exclamação de surpresa ou pena.|3
QUE SAUDADE|O que dizemos quando sentimos falta de algo.|2
SE DEUS QUISER|Expressão de esperança.|3
FICA TRANQUILO|Não se preocupe.|2
TÁ BOM|Está bem, combinado.|1
BORA|Vamos! (informal).|2
DE BOA|Tranquilo, sem estresse (informal).|3
FALA SÉRIO|Não acredito! (informal).|3
QUE MASSA|Que legal! (informal, comum no Nordeste).|3
SHOW DE BOLA|Excelente! (informal).|3
PÃO-DURO|Pessoa que não gosta de gastar dinheiro.|3
MÃO DE VACA|Pessoa avarenta, que não gosta de gastar.|3
ARRETADO|Muito bom, incrível (Nordeste).|3
BAH|Interjeição gaúcha de surpresa.|3
UAI|Interjeição mineira de surpresa.|3
ÉGUA|Interjeição paraense de surpresa.|3
OXENTE|Interjeição nordestina de surpresa.|3
CHUCHU BELEZA|Tudo ótimo (informal e brincalhão).|3
`},
{ c: "Expressões idiomáticas", i: "🗣️", p: `
PISAR NA BOLA|Errar, decepcionar alguém.|3
PAGAR O PATO|Sofrer a culpa de algo que outra pessoa fez.|3
ENGOLIR SAPO|Aceitar algo ruim sem reclamar.|3
FICAR DE MOLHO|Ficar em casa descansando, geralmente doente.|3
CHOVER NO MOLHADO|Repetir o que já se sabe.|3
DESCASCAR UM ABACAXI|Resolver um problema difícil.|3
PISAR EM OVOS|Agir com muito cuidado.|3
FALAR PELOS COTOVELOS|Falar demais.|3
TIRAR O CAVALO DA CHUVA|Desistir de uma ideia.|3
PEGAR NO PÉ|Cobrar ou incomodar alguém o tempo todo.|3
SEM PÉ NEM CABEÇA|Sem lógica.|3
ESTAR NO VERMELHO|Estar devendo dinheiro.|3
DAR UMA MÃOZINHA|Ajudar.|2
TER UM PÉ ATRÁS|Desconfiar.|3
QUEBRAR O GALHO|Resolver de forma improvisada; ajudar.|3
ENCHER LINGUIÇA|Falar ou escrever muito sem dizer nada.|3
SEGURAR VELA|Acompanhar um casal sem ter par.|3
BATER PAPO|Conversar de forma descontraída.|2
CAIR A FICHA|Finalmente entender algo.|3
FAZER VAQUINHA|Juntar dinheiro em grupo.|3
DAR UM BOLO|Não ir a um encontro marcado.|3
ARMAR UM BARRACO|Fazer escândalo.|3
EMPURRAR COM A BARRIGA|Adiar um problema.|3
TER CAROÇO NESSE ANGU|Haver algo escondido ou suspeito.|3
FICAR A VER NAVIOS|Ficar sem nada, esperando em vão.|3
DORMIR NO PONTO|Perder uma oportunidade por distração.|3
BICHO DE SETE CABEÇAS|Algo que parece mais difícil do que é.|3
AMIGO DA ONÇA|Falso amigo.|3
PEIXE FORA D’ÁGUA|Pessoa que não se sente à vontade num lugar.|3
SER CORUJA|Pai ou mãe que elogia muito o filho.|3
VAI DAR ZEBRA|Vai acontecer algo inesperado.|3
MACACO VELHO|Pessoa experiente.|3
FRIO NA BARRIGA|Nervosismo antes de algo importante.|3
EM CIMA DA HORA|No último momento.|3
PRA INGLÊS VER|Só para aparentar, sem ser de verdade.|3
`},
{ c: "Falsos amigos (espanhol × português)", i: "⚠️", p: `
ESQUISITO|Em português é estranho; em espanhol “exquisito” é delicioso.|3
BORRACHA|Em português é o que apaga o lápis; não é uma pessoa bêbada.|2
POLVO|Em português é o animal de oito tentáculos; “polvo” em espanhol é pó.|2
ACORDAR|Em português é deixar de dormir; não é lembrar.|2
APELIDO|Em português é o nome carinhoso; o “apellido” espanhol é sobrenome.|2
SOBRENOME|Em português é o nome de família.|2
OFICINA|Em português é onde consertamos o carro.|2
ESCRITÓRIO|Em português é o lugar de trabalho com mesas; não é móvel.|2
TALHER|Em português é garfo, faca ou colher; em espanhol “taller” é oficina.|3
LARGO|Em português é largo de lado; o espanhol “largo” é comprido.|2
COMPRIDO|Em português é longo.|2
ESPERTO|Em português é inteligente, sagaz; para quem sabe muito de um assunto, dizemos especialista.|2
ROXO|Em português é a cor da uva; não é vermelho.|2
RATO|Em português é o animal; em espanhol “rato” é um momento.|1
CENA|Em português é uma parte do filme ou da peça; em espanhol “cena” é o jantar.|2
PRESUNTO|Em português é o frio de porco; não quer dizer suposto.|2
SALSA|Em português é um tempero verde (salsinha); em espanhol “salsa” é o molho.|2
FECHA|Em português é do verbo fechar; em espanhol “fecha” é a data.|2
TIRAR|Em português é retirar ou tirar uma foto; o “tirar” espanhol é jogar fora.|2
CADEIRA|Em português é o móvel para sentar; em espanhol “cadera” é o quadril.|1
GALHETA|Em português é o vidrinho de azeite ou vinagre; em espanhol “galleta” é biscoito.|3
EMBARAÇADA|Em português é sem graça, constrangida; em espanhol “embarazada” é grávida.|3
GRÁVIDA|Espera um bebê.|2
PELADO|Em português é sem roupa; em espanhol “pelado” é careca.|3
CARECA|Sem cabelo.|2
SÍTIO|Em português é uma pequena propriedade no campo; em espanhol “sitio” é lugar.|3
BERRO|Em português é um grito alto; em espanhol “berro” é agrião.|3
PRONTO|Em português é preparado, terminado; em espanhol “pronto” é logo.|2
TODAVIA|Em português quer dizer porém; em espanhol “todavía” é ainda.|3
BRINCAR|Em português é se divertir com jogos; em espanhol “brincar” é pular.|2
COLA|Em português é o que gruda papel; em espanhol “cola” é fila ou rabo.|2
FIRMA|Em português é uma empresa; em espanhol “firma” é assinatura.|3
VASO|Em português é vaso de flores ou vaso sanitário; em espanhol “vaso” é copo.|2
`},
{ c: "Tempo e calendário", i: "📅", p: `
SEGUNDA-FEIRA|O primeiro dia útil da semana.|1
TERÇA-FEIRA|O dia depois da segunda.|1
QUARTA-FEIRA|O meio da semana.|1
QUINTA-FEIRA|O dia antes da sexta.|1
SEXTA-FEIRA|O último dia útil da semana.|1
SÁBADO|Primeiro dia do fim de semana.|1
DOMINGO|Último dia do fim de semana.|1
JANEIRO|O primeiro mês do ano.|1
FEVEREIRO|Mês do Carnaval, na maioria dos anos.|1
MARÇO|O terceiro mês do ano.|1
ABRIL|O quarto mês do ano.|1
MAIO|O quinto mês do ano.|1
JUNHO|Mês das festas juninas.|1
JULHO|Mês das férias de inverno no Brasil.|1
AGOSTO|O oitavo mês do ano.|1
SETEMBRO|Mês da Independência do Brasil.|1
OUTUBRO|O décimo mês do ano.|1
NOVEMBRO|O penúltimo mês do ano.|1
DEZEMBRO|Mês do Natal.|1
FIM DE SEMANA|Sábado e domingo.|1
FERIADO|Dia de folga por uma data especial.|2
MADRUGADA|Período entre a meia-noite e o amanhecer.|2
MEIO-DIA|As doze horas.|1
MEIA-NOITE|As vinte e quatro horas.|1
ANTEONTEM|O dia antes de ontem.|3
DEPOIS DE AMANHÃ|O dia depois de amanhã.|2
QUINZENA|Período de quinze dias.|3
SEMESTRE|Período de seis meses.|2
DÉCADA|Período de dez anos.|2
SÉCULO|Período de cem anos.|2
ANIVERSÁRIO|O dia em que alguém nasceu, comemorado todo ano.|1
VÉSPERA|O dia anterior a uma data.|3
`},
];
