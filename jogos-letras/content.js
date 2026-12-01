/* =====================================================================
   JOGOS · GIRA-LETRAS — escrito à mão (o motor vem de ferramentas/gerar_jogos.py).
   O jogo e o dicionário consultável ficam em letras.js; as palavras, em dicionario.js.
   ===================================================================== */
const LESSON = {
  short: "Jogos · Gira-Letras",
  foot: "Jogos · Gira-Letras · Roda de pontos e painel de letras",
  source: "Gira-Letras: jogo de roda e painel de letras criado para as turmas da Intercultura · Classes de Português (Heredia, Costa Rica). Dicionário escrito para o jogo, em português do Brasil, com definições simples e nível de vocabulário.",
};
const I = n => "img/" + n + ".jpg";
const SH = {};
const S = [];
const G = window.GIRA || { DIC: [] }, NCAT = (window.DICIONARIO || []).length;
const nDif = d => G.DIC.filter(e => e.dif === d).length;

S.push({ type: "cover", main: true, icon: "🎡", num: "Jogos · Gira-Letras", subj: "Gira-Letras",
  gram: `Roda de pontos · Painel de letras · ${G.DIC.length} palavras e expressões do Brasil`, goal: "Girar, dizer letras, juntar pontos e descobrir a palavra antes da outra equipe.", menu: "Capa", sec: true });

S.push({ type: "html", menu: "Como jogar", html: `
<div class="kicker"><span>Intercultura · Português do Brasil</span><span>Jogos</span></div>
<h1>Como jogar</h1>
<div class="cols" style="align-items:start">
  <div class="card" style="font-size:clamp(16px,1.7vw,21px);line-height:1.5">
    <p>1️⃣ A palavra fica escondida no painel; a <b>categoria</b> aparece.</p>
    <p>2️⃣ Na sua vez, a equipe escolhe: <b>🎡 girar</b>, <b>🔤 comprar vogal</b> ou <b>🗣️ resolver</b>.</p>
    <p>3️⃣ Girou e caiu num valor? Diga uma <b>consoante</b>: cada vez que ela aparece vale esse valor. Acertou, <b>continua jogando</b>. Errou ou repetiu, <b>passa a vez</b>.</p>
    <p>4️⃣ <b>PASSA A VEZ</b>: a outra equipe joga. <b>PERDE TUDO</b>: perde o que juntou na rodada.</p>
    <p>5️⃣ Vogal custa <b>200</b>. A definição (💡) também custa 200.</p>
    <p>6️⃣ Quem <b>resolve</b> leva o que juntou + <b>bônus</b>; a outra equipe perde o que juntou na rodada.</p>
  </div>
  <div class="card" style="font-size:clamp(15px,1.6vw,20px);line-height:1.5">
    <p><b>⭐ Dificuldade da palavra</b></p>
    <p>★ <b>Fácil</b> · bônus 300 · ${nDif(1)} palavras</p>
    <p>★★ <b>Média</b> · bônus 600 · ${nDif(2)} palavras</p>
    <p>★★★ <b>Difícil</b> · bônus 1000 · ${nDif(3)} palavras</p>
    <p style="font-size:.85em;color:var(--muted)">A dificuldade vem da própria palavra: o nível do vocabulário (NAB1 → VIA), o tamanho e as letras raras (J, Q, X, Z, K, W, Y, H).</p>
    <p style="margin-top:10px"><b>🏁 Partida</b>: 3, 5, 7 ou 10 rodadas, uma palavra por rodada. As equipes se alternam para começar. Vence quem somar mais pontos.</p>
    <p style="margin-top:10px">📱 Com a <b>Sala</b>, o aluno da vez escolhe a letra pelo celular.</p>
  </div>
</div>` });

S.push({ type: "wheel", menu: "Roleta da turma", title: "🎡 Roleta da turma",
  lead: "Escreva os nomes dos alunos (um por linha) e sorteie as equipes ou quem começa. Quem entra pela 📱 Sala já aparece aqui." });

S.push({ type: "letras", menu: "Gira-Letras", title: "🎡 Gira-Letras",
  lead: `Escolha a categoria e a dificuldade. ${G.DIC.length} palavras e expressões em ${NCAT} categorias.` });

S.push({ type: "cover", num: "Consulta", subj: "Dicionário do Gira-Letras", gram: `${G.DIC.length} verbetes · ${NCAT} categorias · fácil, médio e difícil`,
  goal: "Revise as palavras antes ou depois da partida.", icon: "📖", menu: "Dicionário", sec: true });

S.push({ type: "dicionario", noFit: true, menu: "Dicionário completo", title: "📖 Dicionário",
  lead: "Busque uma palavra ou filtre por categoria e dificuldade. Todas estas palavras podem aparecer no Gira-Letras." });

S.push({ type: "credits", noFit: true, menu: "Referências e créditos", title: "Referências e créditos" });
