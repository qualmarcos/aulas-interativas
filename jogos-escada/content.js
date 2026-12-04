/* =====================================================================
   JOGOS · RUMO AO TOPO — escrito à mão (o motor vem de ferramentas/gerar_jogos.py).
   O jogo e a lista de perguntas ficam em escada.js; as perguntas, em perguntas.js.
   ===================================================================== */
const LESSON = {
  short: "Jogos · Rumo ao Topo",
  foot: "Jogos · Rumo ao Topo · Quiz em escada para equipes",
  source: "Rumo ao Topo: quiz em escada criado para as turmas da Intercultura · Classes de Português (Heredia, Costa Rica). Perguntas originais sobre falsos amigos português × espanhol, gramática, vocabulário, expressões e cultura do Brasil, do NAB1 ao VIA.",
};
const I = n => "img/" + n + ".jpg";
const SH = {};
const S = [];
const E = window.ESCADA || { BANCO: [] };
const nNiv = n => E.BANCO.filter(x => x.n === n).length;

S.push({ type: "cover", main: true, icon: "🏔️", num: "Jogos · Rumo ao Topo", subj: "Rumo ao Topo",
  gram: `Quiz em escada · 12 degraus · ${E.BANCO.length} perguntas do NAB1 ao VIA`, goal: "Responder certo, subir degrau por degrau e chegar ao topo antes da outra equipe.", menu: "Capa", sec: true });

S.push({ type: "html", menu: "Como jogar", html: `
<div class="kicker"><span>Intercultura · Português do Brasil</span><span>Jogos</span></div>
<h1>Como jogar</h1>
<div class="cols" style="align-items:start">
  <div class="card" style="font-size:clamp(16px,1.7vw,21px);line-height:1.5">
    <p>1️⃣ Cada equipe tem a sua <b>escada de 12 degraus</b>. As equipes se alternam: uma pergunta por vez.</p>
    <p>2️⃣ A pergunta tem 4 alternativas (A, B, C, D). <b>Acertou, sobe um degrau.</b></p>
    <p>3️⃣ <b>Errou ou acabou o tempo</b>: a equipe desce para o último <b>acampamento ⛺</b> (degraus 3, 6 e 9).</p>
    <p>4️⃣ A cada 3 degraus as perguntas ficam mais difíceis: fácil (NAB1), médio (NAB2), difícil (NAB3) e muito difícil (VIA).</p>
    <p>5️⃣ Vence quem chegar primeiro ao <b>cume, no degrau 12 🚩</b>, ou quem estiver mais alto quando o professor encerrar.</p>
  </div>
  <div class="card" style="font-size:clamp(15px,1.6vw,20px);line-height:1.5">
    <p><b>🛟 Ajudas</b> (uma de cada por equipe):</p>
    <p>🗳️ <b>Turma</b>: a turma vota. Quem está na 📱 Sala vota pelo celular; sem celular, contem as mãos levantadas.</p>
    <p>✂️ <b>Corta duas</b>: saem duas alternativas erradas.</p>
    <p>🔄 <b>Troca</b>: outra pergunta do mesmo nível.</p>
    <p style="margin-top:10px">⏱ <b>30 segundos</b> por pergunta (o relógio para durante a votação).</p>
    <p style="margin-top:10px">📱 Com a <b>Sala</b>, o aluno da vez responde pelo celular.</p>
    <p style="font-size:.85em;color:var(--muted)">Perguntas: fácil ${nNiv(1)} · médio ${nNiv(2)} · difícil ${nNiv(3)} · muito difícil ${nNiv(4)}.</p>
  </div>
</div>` });

S.push({ type: "wheel", menu: "Roleta da turma", title: "🎡 Roleta da turma",
  lead: "Escreva os nomes dos alunos (um por linha) e sorteie as equipes ou quem começa. Quem entra pela 📱 Sala já aparece aqui." });

S.push({ type: "escada", noFit: true, menu: "Rumo ao Topo", title: "🏔️ Rumo ao Topo",
  lead: `${E.BANCO.length} perguntas em 4 níveis.` });

S.push({ type: "cover", num: "Consulta", subj: "Perguntas do Rumo ao Topo", gram: `${E.BANCO.length} perguntas · falsos amigos, gramática, vocabulário, expressões e Brasil`,
  goal: "Revise as perguntas e as explicações depois da partida.", icon: "📋", menu: "Perguntas", sec: true });

S.push({ type: "banco", noFit: true, menu: "Todas as perguntas", title: "📋 Todas as perguntas",
  lead: "Busque, filtre por categoria e nível e veja a resposta certa com a explicação." });

S.push({ type: "html", menu: "Créditos dos sons", html: `
<div class="kicker"><span>Intercultura · Português do Brasil</span><span>Jogos</span></div>
<h1>Créditos dos sons</h1>
<div class="card" style="font-size:15px">
<p style="color:var(--muted)">Sons da plateia recortados e com volume ajustado para o jogo. Tambor, trombone triste, tesoura e relógio são sintetizados no navegador.</p>
<div class="tablewrap"><table class="conj" style="font-size:14px"><tr><th>Som no jogo</th><th>Original</th><th>Autoria</th><th>Licença</th></tr>
<tr><td>👏 Aplausos</td><td><a href="https://commons.wikimedia.org/wiki/File:277021_sandermotions_applause-2.wav" target="_blank" rel="noopener">applause-2.wav</a></td><td>Sandermotions</td><td>CC0</td></tr>
<tr><td>👏 Aplausos do fim</td><td><a href="https://commons.wikimedia.org/wiki/File:Clapping_hurray.ogg" target="_blank" rel="noopener">Clapping hurray</a></td><td>starlite (PDSounds)</td><td>Domínio público</td></tr>
<tr><td>📣 Torcida</td><td><a href="https://opengameart.org/content/free-crowd-cheering-sounds" target="_blank" rel="noopener">Free Crowd Cheering Sounds · 04</a></td><td>Gregor Quendel</td><td>CC BY 4.0</td></tr>
<tr><td>😮 Ohhh da plateia</td><td><a href="https://commons.wikimedia.org/wiki/File:Ohhh_ahhh.ogg" target="_blank" rel="noopener">Ohhh ahhh</a></td><td>starlite (PDSounds)</td><td>Domínio público</td></tr>
<tr><td>🚨 Buzina</td><td><a href="https://commons.wikimedia.org/wiki/File:Buzzer.wav" target="_blank" rel="noopener">Buzzer.wav</a></td><td>David Pride</td><td>CC0</td></tr>
<tr><td>✨ Acerto</td><td><a href="https://opengameart.org/content/win-sound-effect" target="_blank" rel="noopener">Win sound effect</a></td><td>OpenGameArt</td><td>CC0</td></tr>
</table></div></div>` });

S.push({ type: "credits", noFit: true, menu: "Referências e créditos", title: "Referências e créditos" });
