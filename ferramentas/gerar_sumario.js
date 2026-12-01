// node ferramentas/gerar_sumario.js  → escreve sumario/dados.js (sumário dos módulos + mapa de temas repetidos)
// Rode de novo depois de gerar ou mudar aulas (gerar_aulas.py, aplicar_correcoes.py, aulas feitas à mão).
const fs = require("fs"), vm = require("vm"), path = require("path");
const REPO = path.resolve(__dirname, "..");
const NIVEIS = { nab1: "NAB1", nab2: "NAB2", nab3: "NAB3", via1: "VIA 1" };

/* cartões: aulas geradas + aulas feitas à mão (lista dentro de index.html) */
const ger = JSON.parse(fs.readFileSync(path.join(REPO, "ferramentas/aulas_geradas.json"), "utf8"));
const idx = fs.readFileSync(path.join(REPO, "index.html"), "utf8");
const mao = vm.runInNewContext("(" + idx.split(".concat(")[1].split("]);")[0] + "])");
const cards = [...ger, ...mao].filter(a => NIVEIS[a.level]);

const strip = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const norm = s => strip(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const TIPO = { mc: "Escolha", photoquiz: "Fotos", fill: "Lacunas", memory: "Memória", sort: "Classificar", order: "Ordenar", match: "Associar",
  role: "Conversa", reveal: "Revelar", hangman: "Forca", race: "Relâmpago", where: "Onde está?", gallery: "Galeria", photos: "Fotos", tally: "Contas", html: "Explicação" };

/* famílias de temas: reconhecem o mesmo conteúdo com nomes diferentes */
const FAM = [
  ["Cumprimentos e apresentações", /cumprimento|apresentac|meu nome/],
  ["Verbos regulares no presente (-ar, -er, -ir)", /verbos em -(ar|er|ir)/, true],
  ["Ter que · precisar (obrigação)", /ter que|precisar/],
  ["Convites e lazer", /convite/],
  ["Descrever pessoas e lugares", /descrever (pessoas|lugares)/],
  ["Verbos irregulares e derivados (pôr, vir, ter, dizer…)", /derivados|um verbo pequeno|o verbo (dizer|poder|ser)\b|fazer e preferir|vestir, calcar|trazer e levar|saber e conhecer/, true],
  ["Ser e estar (e ficar)", /\bser e estar|ser × estar|ser, estar|ser\/estar|estar: estados|sentidos de ficar/],
  ["Artigos, gênero e plural", /artigo|\bplural|masculino ou feminino|genero/],
  ["Números e ordinais", /numer|ordinais|\bnumeros?\b/],
  ["Horas, dias, meses e datas", /\bhoras\b|dias da semana|meses|datas|situar no tempo|\bo tempo\b: ja|daqui a/],
  ["Possessivos", /possessiv/],
  ["Demonstrativos", /demonstrativ|este, esse|este\/esse/],
  ["Comparativos e superlativo", /comparativ|superlativ/],
  ["Imperativo", /imperativ/],
  ["Ir + infinitivo / futuro próximo", /ir \+ infinitivo|vou fazer|amanha vou/],
  ["Pretérito perfeito", /preterito perfeito(?! do subj)|perfeito regular|perfeito irregular|narrar no passado|ver no passado/, true],
  ["Pretérito imperfeito", /imperfeito(?! do subj)|perfeito × imperfeito|perfeito e imperfeito|estava \+ gerundio/],
  ["Perfeito composto (tenho feito)", /perfeito composto|tenho feito/],
  ["Mais-que-perfeito (tinha feito)", /mais-que-perfeito(?! do subj)|tinha \+ participio|tinha feito/],
  ["Futuro do presente", /futuro do presente|\bfuturo\b ::|planos, anuncios/],
  ["Futuro do pretérito / cortesia", /futuro do preterito|eu faria|gostaria|pedidos educados/],
  ["Gerúndio (estar/ir/vir + -ndo)", /gerundio|vem vindo|vir vindo/],
  ["Presente do subjuntivo", /presente do subjuntivo|subjuntivo: desejo|formas regulares do subj|formas irregulares|conselhos com subj|e possivel que|e importante que|certeza × duvida|indicativo × subjuntivo|procurar alguem que|o subjuntivo/, true],
  ["Imperfeito do subjuntivo", /imperfeito do subjuntivo|subjuntivo no passado/],
  ["Futuro do subjuntivo", /futuro do subjuntivo|quando tiver|assim que \+/],
  ["Hipóteses com se", /hipotese|se eu fosse|se \+|se e caso/],
  ["Conectores e conjunções", /conector|conjunc|organizadores logicos|argumentar/, true],
  ["Pronomes oblíquos e colocação", /pronomes? o, a|-lo, -la|lhe e lhes|obliquo|colocacao pronominal|pronomes com preposic|verbos pronominais|si, consigo/, true],
  ["Pronomes relativos", /relativ|cujo/],
  ["Pronomes indefinidos, todo/tudo, cada", /indefinid|todo e tudo|todo\/tudo|\bcada\b/],
  ["Advérbios", /adverbio/],
  ["Diminutivo e aumentativo", /diminutiv|aumentativ/],
  ["Voz passiva", /voz passiva|^anuncios$/],
  ["Haver e fazer (impessoais)", /haver e fazer/],
  ["Infinitivo pessoal · para mim × para eu", /infinitivo pessoal|para mim/],
  ["Discurso indireto", /discurso indireto|verbos de relato/],
  ["Registro formal × informal", /registro|formal × informal/],
  ["Regência verbal e nominal", /regencia/, true],
  ["Formação de palavras", /formacao de palavras|prefixo|sufixo/, true],
  ["Expressões idiomáticas e gírias", /expresso|girias|sentido figurado|jeitinho/, true],
  ["Falsos amigos e espanholismos", /falsos amigos|espanholismo/],
  ["Pronúncia e ortografia", /pronuncia|acentuac|ortografia|sons do x|teste da pronuncia/, true],
  ["Variedades do português", /variedade|variacao de|sotaque|portugues no mundo|dialeto/],
  ["Profissões e trabalho", /profiss|trabalho/],
  ["Casa e moradia", /tipos de moradia|comodos|objetos da casa|casa e localizacao/],
  ["Localização e posições", /localizac|formas e posic|orientacao na cidade/],
  ["Corpo e saúde", /corpo/],
  ["Família e relações", /familia/],
  ["Compras, roupas e dinheiro", /roupas|na loja|vestir|dinheiro|consumo|pedidos e quantidades/],
  ["Tempo e clima", /clima|faz calor/],
  ["Viagens e transporte", /viage|transporte/],
];

const lessons = [];
for (const a of cards) {
  const dir = a.dir.replace(/\/$/, ""), file = path.join(REPO, dir, "content.js");
  if (!fs.existsSync(file)) continue;
  const c = { window: {}, document: {} }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(file, "utf8") + ";this.S=S;", c);
  const S = c.S, parts = []; let p = null;
  S.forEach((s, i) => {
    if (s.type === "cover" && !s.main) { p = { n: i + 1, subj: strip(s.subj), gram: strip(s.gram), goal: strip(s.goal), acts: [] }; parts.push(p); return; }
    if (!p || ["img", "cover", "wheel", "credits"].includes(s.type)) return;
    p.acts.push([i + 1, TIPO[s.type] || s.type, strip(s.title || s.menu)]);
  });
  const fams = new Set();
  parts.forEach(pt => { pt.fam = FAM.filter(([, re]) => re.test(norm(pt.subj))).map(([n]) => n); pt.fam.forEach(f => fams.add(f)); });
  const rev = /Revis/.test(a.tag);
  lessons.push({ dir, level: a.level, unit: a.unit, tag: a.tag, short: a.tag.replace(/^(NAB\d|VIA Brasil \d) · /, "").replace("Unidade ", "U").replace("Revisão ", "Rev. "),
    title: strip(a.title), sub: strip(a.sub), rev, mao: !a.gerada, img: a.img, slides: S.length, parts,
    nAtiv: parts.reduce((n, pt) => n + pt.acts.filter(x => x[1] !== "Explicação").length, 0) });
}
const ord = { nab1: 1, nab2: 2, nab3: 3, via1: 4 };
lessons.sort((x, y) => ord[x.level] - ord[y.level] || x.unit - y.unit);

/* mapa de temas: em que aulas cada família aparece */
const mapa = FAM.map(([nome, , serie]) => {
  const onde = lessons.filter(l => l.parts.some(pt => pt.fam.includes(nome))).map(l => ({ dir: l.dir, level: l.level, short: l.short, rev: l.rev,
    caps: l.parts.filter(pt => pt.fam.includes(nome)).map(pt => [pt.n, pt.subj]) }));
  const uni = onde.filter(o => !o.rev), porNivel = {};
  uni.forEach(o => (porNivel[o.level] = porNivel[o.level] || []).push(o.short));
  const mesmoNivel = Object.entries(porNivel).filter(([, v]) => v.length > 1).map(([k, v]) => `${NIVEIS[k]}: ${v.join(", ")}`);
  return { nome, onde, nUni: uni.length, mesmoNivel, serie: !!serie, alerta: mesmoNivel.length > 0 && !serie };
}).filter(m => m.onde.length);

/* capas com o mesmo nome em unidades diferentes (sem contar revisões e recortes culturais) */
const porCapa = {};
const GENERICAS = /^(saida|jogo da forca|pausa)/;
lessons.filter(l => !l.rev).forEach(l => l.parts.filter(pt => !GENERICAS.test(norm(pt.subj))).forEach(pt => { const k = norm(pt.subj); (porCapa[k] = porCapa[k] || []).push(`${NIVEIS[l.level]} ${l.short}`); }));
const capasIguais = Object.entries(porCapa).filter(([, v]) => v.length > 1).map(([k, v]) => [lessons.flatMap(l => l.parts).find(pt => norm(pt.subj) === k).subj, v]);

/* correções já feitas (correcoes.json) */
const cor = JSON.parse(fs.readFileSync(path.join(REPO, "ferramentas/correcoes.json"), "utf8"));
const feitas = Object.entries(cor).filter(([k]) => !k.startsWith("_")).map(([dir, c]) => {
  const l = lessons.find(x => x.dir === dir);
  const o = [];
  if (c.titulo) o.push(`novo título: “${c.titulo}”`);
  Object.entries(c.capas || {}).forEach(([v, [n]]) => o.push(`capa “${v}” → “${n}”`));
  Object.entries(c.slides || {}).forEach(([v, s]) => o.push(`atividade “${v}” reescrita${s.title && s.title !== v ? ` → “${s.title}”` : ""}`));
  return { dir, quem: l ? `${NIVEIS[l.level]} · ${l.short}` : dir, motivo: c._motivo || "", o };
});

/* estados visitados (recorte cultural do cartão: "📍 Estado · …") */
const estados = {};
const ESTADO_MAO = { "nab2-unidade3": "Amazonas · Parintins: figurinos do festival", "nab3-unidade4": "Amapá · Macapá, a linha do Equador e o marabaixo", "nab3-unidade5": "Paraíba · João Pessoa e o artesanato paraibano" };
lessons.forEach(l => { if (!/📍/.test(l.sub) && ESTADO_MAO[l.dir]) l.sub = "📍 " + ESTADO_MAO[l.dir] + " · " + l.sub.replace(/^\S+\s/, ""); });
lessons.forEach(l => { const m = l.sub.match(/📍\s*([^·]+?)\s*(·|$)/); if (m) (estados[m[1].trim()] = estados[m[1].trim()] || []).push({ dir: l.dir, level: l.level, short: l.short, rev: l.rev, foco: l.sub.split(" · ").slice(1).join(" · ") }); });
lessons.forEach(l => { const m = l.sub.match(/📍\s*([^·]+?)\s*(·|$)/); l.estado = m ? m[1].trim() : ""; });

/* livros-base (ferramentas/livros.json, de livros_gerar.py) */
const livrosArq = path.join(REPO, "ferramentas/livros.json");
const livros = fs.existsSync(livrosArq) ? JSON.parse(fs.readFileSync(livrosArq, "utf8")) : [];

const out = { gerado: new Date().toISOString().slice(0, 10), niveis: NIVEIS, lessons, mapa, capasIguais, feitas, estados, livros };
fs.mkdirSync(path.join(REPO, "sumario"), { recursive: true });
fs.writeFileSync(path.join(REPO, "sumario/dados.js"), "/* Gerado por ferramentas/gerar_sumario.js — não edite à mão. */\nwindow.SUMARIO = " + JSON.stringify(out) + ";\n");
console.log(`${lessons.length} aulas · ${mapa.length} temas · ${capasIguais.length} capas com nome repetido · ${feitas.length} aulas corrigidas`);
capasIguais.forEach(([s, v]) => console.log("  =", s, "|", v.join(", ")));
mapa.filter(m => m.alerta).forEach(m => console.log("  ⚠", m.nome, "|", m.mesmoNivel.join(" · ")));
