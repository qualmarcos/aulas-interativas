/* =====================================================================
   GIRA-LETRAS — jogo de roda e painel de letras, em equipes.
   Carregado antes de app.js; o motor registra os tipos em window.TIPOS_EXTRA.
   Tipos novos: "letras" (o jogo) e "dicionario" (o dicionário consultável).

   REGRAS (versão para a sala de aula):
   • A palavra (ou expressão) do dicionário aparece escondida no painel. A categoria fica à vista.
   • Na sua vez, a equipe escolhe: 🎡 girar a roda, 🔤 comprar uma vogal ou 🗣️ resolver.
   • Girou e caiu num valor: diga uma CONSOANTE. Cada vez que ela aparece no painel vale esse valor.
     Acertou: a equipe continua (gira de novo, compra vogal ou resolve). Errou ou repetiu: passa a vez.
   • PASSA A VEZ: a vez vai para a outra equipe. PERDE TUDO: a equipe perde o que juntou na rodada e passa a vez.
   • Vogal custa 200 do que a equipe juntou na rodada. Se a vogal não estiver no painel, passa a vez.
   • Resolver: a equipe diz a palavra inteira. Acertou: leva o que juntou na rodada + bônus da dificuldade
     (fácil 300 · médio 600 · difícil 1000). A outra equipe perde o que juntou nesta rodada. Errou: passa a vez.
   • A dificuldade vem da palavra: nível do vocabulário + tamanho + letras raras (J, Q, X, Z, K, W, Y, H).
   • ▶ INICIAR: a partida só começa (relógio e roda) quando o professor toca no botão sobre o painel.
   • A RODA GIRA SOZINHA no começo de cada vez (dá para desligar: "🎡 Roda automática"). Se o aluno da vez
     estiver na 📱 Sala, quem gira é ele: segura o botão no celular, escolhe a força e solta.
     Para resolver, o aluno escreve a palavra no celular; o telão confere sozinho (com o tambor).
     Depois de acertar uma letra, a equipe decide (girar, vogal ou resolver) dentro do tempo.
   • O relógio só começa depois que a roda gira na vez da equipe.
   • RITMO DE PROGRAMA DE AUDITÓRIO: relógio por jogada (15, 30 ou 45 s; ou sem tempo; padrão 30 s). Acabou o tempo: buzina e passa a vez.
     Ao resolver, o tambor rufa antes do veredito; a plateia (sons em sons/, créditos no slide "Créditos dos sons")
     aplaude, vibra, faz "ohhh" e a buzina toca nos erros. O botão 🔊/🔇 do topo desliga tudo.
   • A partida tem rodadas (uma palavra por rodada; as equipes se alternam para começar).
     No fim, vence quem tiver mais pontos.
   ===================================================================== */
(function () {
  const PFX = "jogos-letras-";
  const norm = ch => String(ch).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
  const isL = ch => /[A-ZÀ-ÖØ-Ý]/i.test(ch);
  const VOG = new Set(["A", "E", "I", "O", "U"]);
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const RARAS = new Set(["J", "Q", "X", "Z", "K", "W", "Y"]);
  const DIF = { 1: ["Fácil", "★☆☆", 300], 2: ["Médio", "★★☆", 600], 3: ["Difícil", "★★★", 1000] };

  /* ---------- dicionário ---------- */
  const DIC = (window.DICIONARIO || []).flatMap(c => c.p.trim().split("\n").map(l => {
    const [w, d, n] = l.split("|"); return { w: w.trim(), d: (d || "").trim(), n: +n || 1, c: c.c, i: c.i };
  }));
  function dificuldade(e) {
    const up = norm(e.w), letras = [...up].filter(ch => /[A-Z]/.test(ch));
    const raras = new Set(letras.filter(x => RARAS.has(x)));
    if (/(^|[^CLN])H/.test(up.replace(/[^A-Z]/g, " "))) raras.add("H"); // H fora de CH, LH, NH
    const L = letras.length, tam = L <= 4 ? 1 : L <= 6 ? .5 : L >= 10 ? -.5 : 0;
    const sc = 3 * (e.n - 1) + tam + Math.min(1.5, raras.size * .75);
    return sc < 2.5 ? 1 : sc < 5 ? 2 : 3;
  }
  DIC.forEach(e => e.dif = dificuldade(e));
  window.GIRA = { DIC, dificuldade };

  /* ---------- estilos ---------- */
  const css = `
.gl-card{position:relative}
.gl-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px}
.gl-head .gl-round{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gl-dots i{border:2px solid var(--navy)!important}
.gl-dif{font-weight:900}.gl-dif.d1{background:#e8f6ee;color:#2e8b57}.gl-dif.d2{background:#fff3d6;color:#9a6200}.gl-dif.d3{background:#fde8e8;color:#b3261e}
.gl-board{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;padding:18px 12px;border-radius:18px;background:linear-gradient(160deg,#0b3d2c,#0d5a3a 55%,#11704a);box-shadow:inset 0 0 0 4px rgba(255,255,255,.08),0 6px 18px rgba(0,0,0,.18);min-height:96px;align-items:center}
.gl-word{display:flex;gap:6px}
.gl-tile{width:clamp(34px,3.3vw,54px);height:clamp(44px,4.2vw,68px);border-radius:9px;background:#e9f2ea;box-shadow:inset 0 -4px 0 rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;font-size:clamp(22px,2.4vw,38px);font-weight:900;color:#0b3d2c;perspective:400px}
.gl-tile.h{background:linear-gradient(160deg,#1f8f4e,#15653a);box-shadow:inset 0 -4px 0 rgba(0,0,0,.25),inset 0 0 0 2px rgba(255,255,255,.18)}
.gl-tile.sym{background:transparent;box-shadow:none;color:#fff;width:auto;min-width:14px}
.gl-tile.new{animation:glFlip .55s ease both;background:#fff6c2}
.gl-tile.miss{color:#b3261e}
@keyframes glFlip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.gl-hint{margin:8px 0 0;font-size:17px;min-height:4px}
.gl-play{display:grid;grid-template-columns:minmax(220px,330px) minmax(0,1fr);gap:18px;margin-top:14px;align-items:start}
.gl-wheelbox{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px}
.gl-wheel{position:relative;width:100%;max-width:330px}
.gl-wheel canvas{width:100%;aspect-ratio:1;display:block;filter:drop-shadow(0 8px 16px rgba(0,0,0,.25))}
.gl-pointer{position:absolute;top:-6px;left:50%;transform:translateX(-50%);z-index:2;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:30px solid #c26a00;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
.gl-hubval{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:74px;height:74px;border-radius:50%;background:#fff;border:4px solid #0d5a3a;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;color:#0d5a3a;text-align:center;line-height:1.05;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.gl-turn{margin-bottom:6px}
.gl-pots{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px;font-weight:800}
.gl-pots span{border-radius:12px;padding:5px 12px;background:var(--soft,#eef4ea)}
.gl-pots .t0{box-shadow:inset 4px 0 0 var(--blue)}.gl-pots .t1{box-shadow:inset 4px 0 0 var(--bad)}
.gl-pots b{font-size:20px}
.gl-status{font-size:clamp(17px,1.6vw,21px);font-weight:800;min-height:1.5em;margin:2px 0 8px}
.gl-status .v{color:#c26a00;font-size:1.25em}
.gl-note{font-size:15px;font-weight:800;color:#9a6200;min-height:0;margin:-4px 0 8px}
.gl-keys{display:flex;flex-wrap:wrap;gap:5px;max-width:640px}
.gl-keys button{width:40px;height:44px;border-radius:8px;border:2px solid var(--line);background:#fff;font-weight:900;font-size:17px;transition:.12s;color:var(--ink)}
.gl-keys button.v{background:#fff8e6;border-color:#e8c46a}
.gl-keys button:hover:not(:disabled){transform:translateY(-3px);border-color:var(--blue)}
.gl-keys button:disabled{opacity:.28}
.gl-keys button.hit{background:var(--okbg);border-color:var(--ok);color:var(--ok);opacity:1}
.gl-keys button.miss{background:var(--badbg);border-color:var(--bad);color:var(--bad);opacity:.75}
.gl-keys.wait button:not(.hit):not(.miss){opacity:.45}
.gl-actions{margin-top:12px}
.gl-solve{display:none;margin-top:10px;padding:10px 12px;border-radius:12px;background:#fff8e6;border:2px dashed #e8c46a}
.gl-solve.on{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gl-solve input{flex:1;min-width:180px;font:inherit;font-size:18px;font-weight:800;padding:8px 12px;border-radius:10px;border:2px solid var(--line);text-transform:uppercase}
.gl-def{margin-top:8px;font-size:16px}
/* dicionário */
.dic-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.dic-tools input,.dic-tools select{font:inherit;font-size:16px;font-weight:700;padding:8px 12px;border-radius:999px;border:2px solid var(--line);background:#fff;color:var(--ink)}
.dic-tools input{flex:1;min-width:200px}
.dic-count{font-weight:800;color:var(--muted)}
.dic-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:8px}
.dic-e{background:#fff;border-radius:12px;padding:9px 12px;box-shadow:0 2px 8px rgba(29,53,87,.08);border-left:5px solid var(--c)}
.dic-e.d1{--c:#2e8b57}.dic-e.d2{--c:#d59a1c}.dic-e.d3{--c:#b3261e}
.dic-e b{font-size:17px;letter-spacing:.02em}
.dic-e .m{float:right;font-size:12px;font-weight:800;color:var(--c)}
.dic-e .c{display:block;font-size:12px;font-weight:800;color:var(--muted);margin-top:1px}
.dic-e p{margin:3px 0 0;font-size:14px;line-height:1.4}
/* palco de auditório: azul profundo, dourado e luzes */
.slide:has(.gl-stage){background:radial-gradient(ellipse 80% 55% at 50% -8%,rgba(122,92,255,.55),transparent 70%),radial-gradient(ellipse 60% 50% at 50% 110%,rgba(30,120,255,.35),transparent 70%),linear-gradient(180deg,#0b0a3a,#120c55 45%,#070627);position:relative;overflow:hidden}
.slide:has(.gl-stage)::before{content:"";position:absolute;inset:-20% -10% auto;height:120%;pointer-events:none;background:conic-gradient(from 200deg at 15% -5%,transparent 0 8deg,rgba(255,255,255,.07) 10deg 16deg,transparent 18deg 360deg),conic-gradient(from 130deg at 85% -5%,transparent 0 8deg,rgba(255,255,255,.07) 10deg 16deg,transparent 18deg 360deg);animation:glBeams 9s ease-in-out infinite alternate}
@keyframes glBeams{to{transform:translateX(3%) rotate(1.5deg)}}
.gl-stage{position:relative;color:#eef1ff}
.gl-stage h1{color:#ffd75e;text-shadow:0 0 18px rgba(255,200,60,.45),0 3px 0 rgba(0,0,0,.35)}
.gl-stage .kicker,.gl-stage .kicker span{color:#b9c2ff;border-color:rgba(255,215,94,.35)}
.gl-stage .lead,.gl-stage .tip,.gl-stage .gl-note,.gl-stage .gl-hint,.gl-stage .gl-def,.gl-stage small{color:#c9cffc!important}
.gl-stage .tag,.gl-stage .round-badge,.gl-stage .rounds-sel b{background:rgba(255,255,255,.08);color:#ffe7a3;border:1px solid rgba(255,215,94,.4)}
.gl-stage .rounds-sel b{background:none;border:0}
.gl-stage .chip,.gl-stage select.chip{background:rgba(8,12,70,.75);color:#e8ebff;border:2px solid rgba(255,215,94,.55)}
.gl-stage .chip.sel{background:linear-gradient(180deg,#ffe48a,#d9a520);color:#1a1150;border-color:#ffe48a}
.gl-stage .card.gl-card{background:linear-gradient(180deg,rgba(25,22,110,.92),rgba(10,9,55,.95));border:2px solid rgba(255,215,94,.6);box-shadow:0 0 0 6px rgba(255,215,94,.08),0 0 40px rgba(90,70,255,.35),inset 0 1px 0 rgba(255,255,255,.12);color:#eef1ff}
.gl-stage .btn{--hx:14px;clip-path:polygon(var(--hx) 0,calc(100% - var(--hx)) 0,100% 50%,calc(100% - var(--hx)) 100%,var(--hx) 100%,0 50%);padding:11px 30px;border:2px solid transparent;border-radius:0;background:linear-gradient(180deg,#2a4fd6,#0d1d7a) padding-box,linear-gradient(180deg,#ffe48a,#b9790f) border-box;color:#fff;font-weight:900;box-shadow:none;text-shadow:0 1px 0 rgba(0,0,0,.4)}
.gl-stage .btn:hover:not(:disabled){filter:brightness(1.18)}
.gl-stage .btn.green{background:linear-gradient(180deg,#ffe48a,#d9a520) padding-box,linear-gradient(180deg,#fff3c4,#9a6200) border-box;color:#1a1150;text-shadow:none}
.gl-stage .btn.red{background:linear-gradient(180deg,#e5534b,#8e1b14) padding-box,linear-gradient(180deg,#ffe48a,#b9790f) border-box}
.gl-stage .btn.ghost{background:linear-gradient(180deg,#1b2a8f,#0a1150) padding-box,linear-gradient(180deg,rgba(255,228,138,.8),rgba(185,121,15,.8)) border-box;color:#e8ebff}
.gl-stage .btn:disabled{opacity:.35}
.gl-stage .team-panel{background:linear-gradient(180deg,rgba(30,26,120,.9),rgba(12,10,60,.92));border:2px solid rgba(255,215,94,.35);color:#eef1ff}
.gl-stage .team-panel.turn{border-color:#ffd75e;box-shadow:0 0 0 4px rgba(255,215,94,.25),0 0 30px rgba(255,215,94,.35)}
.gl-stage .tp-name{color:#fff}.gl-stage .tp-score{background:linear-gradient(180deg,#ffe48a,#d9a520);color:#1a1150}
.gl-stage .tp-turn,.gl-stage .tp-count,.gl-stage .tp-empty{color:#c9cffc}
.gl-stage .team-panel.turn .tp-turn{color:#ffd75e}
.gl-stage .tp-member{background:rgba(255,255,255,.08);color:#eef1ff}.gl-stage .tp-member.now{background:rgba(255,215,94,.2);border-color:#ffd75e}
.gl-stage .turn-badge{background:linear-gradient(180deg,#ffe48a,#d9a520);color:#1a1150}
.gl-stage .gl-board{background:radial-gradient(ellipse at 50% 0,#22309e,#0b1050 70%);box-shadow:inset 0 0 0 3px #d9a520,inset 0 0 0 7px #0b1050,inset 0 0 0 9px rgba(255,215,94,.5),0 0 34px rgba(80,110,255,.45)}
.gl-stage .gl-tile{background:linear-gradient(180deg,#ffffff,#e6e9ff);color:#120c55;box-shadow:inset 0 -4px 0 rgba(0,0,0,.15),0 0 0 2px #d9a520}
.gl-stage .gl-tile.h{background:linear-gradient(180deg,#2f55e0,#13238f);box-shadow:inset 0 -4px 0 rgba(0,0,0,.3),0 0 0 2px #d9a520,inset 0 0 12px rgba(120,160,255,.6)}
.gl-stage .gl-tile.sym{background:transparent;box-shadow:none;color:#ffd75e}
.gl-stage .gl-tile.new{background:linear-gradient(180deg,#fff7cf,#ffd75e)}
.gl-stage .gl-keys button{clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%);width:46px;border:0;border-radius:0;background:linear-gradient(180deg,#2a4fd6,#0d1d7a);color:#fff}
.gl-stage .gl-keys button.v{background:linear-gradient(180deg,#8a4be0,#3d1a8a)}
.gl-stage .gl-keys button.hit{background:linear-gradient(180deg,#3fcf86,#13713f);color:#fff}
.gl-stage .gl-keys button.miss{background:linear-gradient(180deg,#e5534b,#7a1510);color:#fff}
.gl-stage .gl-pots span{background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid rgba(255,215,94,.45);color:#eef1ff}
.gl-stage .gl-pots b{color:#ffd75e}
.gl-stage .gl-status{color:#fff}.gl-stage .gl-status .v{color:#ffd75e}
.gl-stage .gl-hubval{background:radial-gradient(circle at 50% 35%,#fff6c2,#ffd75e 60%,#c8901a);border-color:#fff3c4;color:#1a1150}
.gl-stage .gl-pointer{border-top-color:#ffd75e;filter:drop-shadow(0 0 6px rgba(255,215,94,.8))}
.gl-stage .gl-wheel canvas{filter:drop-shadow(0 0 22px rgba(255,215,94,.35)) drop-shadow(0 10px 18px rgba(0,0,0,.5))}
.gl-stage .gl-solve{background:rgba(255,215,94,.12);border-color:#ffd75e}
.gl-stage .gl-solve input{background:#0b1050;color:#fff;border-color:#d9a520}
.gl-stage .fb{color:#fff}
.gl-stage .gl-clock{height:20px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 2px rgba(255,215,94,.5)}
.gl-stage .gl-clock i{background:linear-gradient(90deg,#ffe48a,#d9a520)}
.gl-stage .gl-clock b{color:#1a1150;font-size:13px}
.gl-stage .gl-clock.mid i{background:linear-gradient(90deg,#ffb347,#e07b00)}
.gl-stage .gl-clock.low i{background:linear-gradient(90deg,#ff6b6b,#b3261e)}
.gl-stage .gl-clock.low b,.gl-stage .gl-clock.mid b{color:#fff}
.gl-stage .gl-auto{font-weight:900;color:#ffd75e;min-height:1.3em;text-align:center;font-size:17px}
.gl-stage .gl-power{width:100%;max-width:330px;height:12px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,215,94,.5)}
.gl-stage .gl-power i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3fcf86,#ffd75e 55%,#e5534b);transition:width .4s}
/* barra de cima, progresso e navegação seguem o palco quando o jogo está na tela */
body:has(.slide.on .gl-stage) #stage{background:#070627}
body:has(.slide.on .gl-stage) #topbar{background:linear-gradient(180deg,#1a1468,#0b0a3a);border-bottom:2px solid #d9a520;box-shadow:0 2px 18px rgba(255,215,94,.25)}
body:has(.slide.on .gl-stage) #topbar .brand{color:#ffd75e;text-shadow:0 0 10px rgba(255,215,94,.4)}
body:has(.slide.on .gl-stage) #topbar button,body:has(.slide.on .gl-stage) #topbar .home{--hx:8px;clip-path:polygon(var(--hx) 0,calc(100% - var(--hx)) 0,100% 50%,calc(100% - var(--hx)) 100%,var(--hx) 100%,0 50%);border:1.5px solid transparent;border-radius:0;padding:5px 14px;background:linear-gradient(180deg,#2a4fd6,#0d1d7a) padding-box,linear-gradient(180deg,#ffe48a,#b9790f) border-box;color:#fff;font-weight:800}
body:has(.slide.on .gl-stage) #topbar .score button{padding:3px 10px}
body:has(.slide.on .gl-stage) #topbar button:hover,body:has(.slide.on .gl-stage) #topbar .home:hover{filter:brightness(1.2);transform:translateY(-1px)}
body:has(.slide.on .gl-stage) #topbar button.on{background:linear-gradient(180deg,#ffe48a,#d9a520) padding-box,linear-gradient(180deg,#fff3c4,#9a6200) border-box;color:#1a1150}
body:has(.slide.on .gl-stage) #topbar .score b{color:#ffd75e}
body:has(.slide.on .gl-stage) #topbar .tname{color:#e8ebff}
body:has(.slide.on .gl-stage) #progress{background:#0b0a3a}
body:has(.slide.on .gl-stage) #progress div{background:linear-gradient(90deg,#d9a520,#ffe48a);box-shadow:0 0 10px rgba(255,215,94,.6)}
body:has(.slide.on .gl-stage) #nav{background:linear-gradient(0deg,#1a1468,#0b0a3a);border-top:2px solid #d9a520;color:#e8ebff}
body:has(.slide.on .gl-stage) #nav .btn{--hx:12px;clip-path:polygon(var(--hx) 0,calc(100% - var(--hx)) 0,100% 50%,calc(100% - var(--hx)) 100%,var(--hx) 100%,0 50%);border:2px solid transparent;border-radius:0;padding:9px 28px;box-shadow:none;background:linear-gradient(180deg,#2a4fd6,#0d1d7a) padding-box,linear-gradient(180deg,#ffe48a,#b9790f) border-box;color:#fff;font-weight:900}
body:has(.slide.on .gl-stage) #nav #bNext{background:linear-gradient(180deg,#ffe48a,#d9a520) padding-box,linear-gradient(180deg,#fff3c4,#9a6200) border-box;color:#1a1150}
body:has(.slide.on .gl-stage) #count{color:#ffd75e;font-weight:800}
.gl-stage .btn.gold{background:linear-gradient(180deg,#ffe48a,#d9a520) padding-box,linear-gradient(180deg,#fff3c4,#9a6200) border-box;color:#1a1150;text-shadow:none}
.gl-stage .turnbar{background:linear-gradient(180deg,rgba(30,26,120,.9),rgba(12,10,60,.92));border:1px solid rgba(255,215,94,.4);border-left:6px solid #ffd75e;color:#eef1ff}
.gl-stage .turnbar .tb-tally,.gl-stage .turnbar .tb-rule,.gl-stage .turnbar small{color:#c9cffc}
.gl-stage .turnbar .tb-tally b{color:#ffd75e}
.gl-stage select.chip option{background:#0b1050;color:#fff}
.gl-start{position:absolute;inset:0;z-index:6;display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;background:radial-gradient(ellipse at 50% 40%,rgba(40,30,140,.82),rgba(5,4,30,.92));border-radius:inherit}
.gl-start.on{display:flex}
.gl-start button{font:inherit;font-size:clamp(28px,3.4vw,48px);font-weight:900;letter-spacing:.06em;padding:18px 64px;border:3px solid transparent;cursor:pointer;color:#1a1150;clip-path:polygon(28px 0,calc(100% - 28px) 0,100% 50%,calc(100% - 28px) 100%,28px 100%,0 50%);background:linear-gradient(180deg,#fff3c4,#ffd75e 45%,#d9a520) padding-box,linear-gradient(180deg,#fff,#9a6200) border-box;animation:glGlow 1.2s ease-in-out infinite alternate}
.gl-start button:hover{filter:brightness(1.1)}
.gl-start p{margin:0;color:#c9cffc;font-weight:800;font-size:17px;text-align:center}
@keyframes glGlow{from{filter:drop-shadow(0 0 6px rgba(255,215,94,.4))}to{filter:drop-shadow(0 0 22px rgba(255,215,94,.95))}}
.gl-said{font-size:clamp(20px,2vw,28px);font-weight:900;color:#ffd75e;letter-spacing:.04em}
/* tela de apresentação: o jogo ocupa a altura toda, sem redução de escala */
.gl-stage{display:flex;flex-direction:column;height:calc(var(--sh,100vh) - 36px);min-height:520px}
.gl-stage>.kicker,.gl-stage>.lead,.gl-stage>.tip{display:none}
.gl-stage.cfg>.tip{display:block;margin:4px 0}
.gl-stage>.gl-titlebar{margin:0 0 6px;align-items:center}
.gl-stage>.gl-titlebar h1{font-size:clamp(24px,2.4vw,40px);margin:0}
.gl-stage .gl-power{max-width:none}
.gl-stage .gl-cfg{display:none}
.gl-stage.cfg .gl-cfg{display:flex;margin:4px 0}
.gl-stage .hang-arena{flex:1;min-height:0;grid-template-columns:clamp(130px,11vw,200px) minmax(0,1fr) clamp(130px,11vw,200px);gap:12px;align-items:stretch}
.gl-stage .team-panel{min-height:0;overflow:auto}
.gl-stage .tp-name{font-size:clamp(18px,1.6vw,26px)}
.gl-stage .tp-score{font-size:clamp(22px,2.2vw,36px);padding:2px 12px}
.gl-stage .tp-member{font-size:clamp(15px,1.2vw,20px)}
.gl-stage .card.gl-card{height:100%;display:flex;flex-direction:column;overflow:hidden;padding:12px 16px}
.gl-stage .gl-head{margin-bottom:8px}
.gl-stage .gl-head .tag,.gl-stage .round-badge{font-size:clamp(14px,1.25vw,20px)}
.gl-stage .gl-board{flex:none;gap:calc(var(--ts,60px)*.18) calc(var(--ts,60px)*.45);padding:calc(var(--ts,60px)*.22) 14px;min-height:0}
.gl-stage .gl-word{gap:calc(var(--ts,60px)*.1)}
.gl-stage .gl-tile{width:var(--ts,60px);height:calc(var(--ts,60px)*1.25);font-size:calc(var(--ts,60px)*.72);border-radius:calc(var(--ts,60px)*.14)}
.gl-stage .gl-tile.sym{width:auto;min-width:calc(var(--ts,60px)*.3)}
.gl-stage .gl-hint{font-size:clamp(17px,1.6vw,26px);margin:6px 0 0}
.gl-stage .gl-play{flex:1;min-height:0;grid-template-columns:auto minmax(0,1fr);grid-template-rows:minmax(0,1fr);align-items:stretch;gap:22px;margin-top:10px}
.gl-stage .gl-wheelbox{gap:6px}
.gl-stage .gl-wheel{width:var(--wh,330px);max-width:none}
.gl-stage .gl-hubval{width:calc(var(--wh,330px)*.24);height:calc(var(--wh,330px)*.24);font-size:calc(var(--wh,330px)*.05)}
.gl-stage .gl-pointer{border-left-width:calc(var(--wh,330px)*.05);border-right-width:calc(var(--wh,330px)*.05);border-top-width:calc(var(--wh,330px)*.09)}
.gl-stage .gl-wheelbox .btn{font-size:clamp(17px,1.5vw,24px)}
.gl-stage .gl-ctrl{min-height:0;overflow:auto;padding-right:4px}
.gl-stage .turn-badge{font-size:clamp(17px,1.5vw,26px);padding:6px 18px}
.gl-stage .gl-clock{height:clamp(20px,2vw,30px);max-width:none}
.gl-stage .gl-clock b{font-size:clamp(13px,1.2vw,19px)}
.gl-stage .gl-pots{font-size:clamp(16px,1.4vw,24px)}
.gl-stage .gl-pots b{font-size:clamp(22px,2.2vw,38px)}
.gl-stage .gl-status{font-size:clamp(20px,2vw,34px)}
.gl-stage .gl-note{font-size:clamp(15px,1.3vw,22px)}
.gl-stage .gl-keys{max-width:none;gap:6px}
.gl-stage .gl-keys button{width:clamp(44px,3.7vw,72px);height:clamp(46px,3.9vw,74px);font-size:clamp(19px,1.8vw,32px)}
.gl-stage .gl-actions .btn{font-size:clamp(15px,1.3vw,22px)}
.gl-stage .gl-def,.gl-stage .fb{font-size:clamp(16px,1.5vw,24px)}
.gl-stage .gl-solve input{font-size:clamp(20px,2vw,32px)}
/* coluna de controles compacta: vez + placar na mesma linha, teclado em 2 linhas */
.gl-stage .gl-ctrl{display:flex;flex-wrap:wrap;align-content:flex-start;column-gap:12px;overflow:hidden}
.gl-stage .gl-ctrl>*{flex:1 1 100%;min-width:0}
.gl-stage .gl-ctrl>.gl-turn{flex:0 0 auto;order:1;margin:0 0 6px}.gl-stage .gl-ctrl>.gl-pots{flex:1 1 auto;order:2;margin:0 0 6px;align-items:center}
.gl-stage .gl-ctrl>.gl-clock{order:3}.gl-stage .gl-ctrl>.gl-status{order:4}.gl-stage .gl-ctrl>.gl-note{order:5}.gl-stage .gl-ctrl>.gl-keys{order:6}
.gl-stage .gl-ctrl>.gl-actions{order:7}.gl-stage .gl-ctrl>.gl-solve{order:8}.gl-stage .gl-ctrl>.fb{order:9}.gl-stage .gl-ctrl>.gl-def{order:10}.gl-stage .gl-ctrl>.tans{order:11}
.gl-stage .gl-turn .turn-badge{margin:0}
.gl-stage .gl-clock b{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.8)}
.gl-stage .gl-keys{display:grid;grid-template-columns:repeat(13,var(--kw,56px));gap:calc(var(--kw,56px)*.1);margin-top:2px}
.gl-stage .gl-keys button{width:var(--kw,56px);height:calc(var(--kw,56px)*1.02);font-size:calc(var(--kw,56px)*.46)}
.gl-stage .gl-actions{margin-top:10px;gap:6px}
.gl-stage .gl-actions .btn{font-size:calc(var(--kw,56px)*.27);padding:calc(var(--kw,56px)*.14) calc(var(--kw,56px)*.36)}
.gl-stage .gl-status{font-size:calc(var(--kw,56px)*.5);margin:4px 0 6px;min-height:0}
/* resolvendo: o teclado sai para a caixa de resposta caber grande */
.gl-stage .gl-card.solving .gl-keys{display:none}
/* fim da rodada: some o teclado, fica o botão de próxima rodada bem grande */
.gl-stage .gl-card.fim .gl-keys,.gl-stage .gl-card.fim .gl-actions .btn:not(.green){display:none}
.gl-stage .gl-card.fim .gl-actions .btn.green{font-size:clamp(20px,2vw,32px);padding:12px 40px}
.gl-stage .gl-card.fim .gl-def{font-size:clamp(20px,2vw,32px)}
/* placar das equipes: o número desce para a linha de baixo se não couber */
.gl-stage .tp-head{flex-wrap:wrap;row-gap:4px}
.gl-stage .tp-name{overflow-wrap:normal;word-break:keep-all}
.gl-stage .tp-score{font-size:clamp(20px,1.9vw,32px);max-width:100%}
@media (max-width:900px),(max-height:560px){.gl-stage{height:auto}.gl-stage .hang-arena{grid-template-columns:1fr 1fr}.gl-stage .card.gl-card{height:auto}}
/* ritmo de auditório */
.gl-clock{position:relative;height:16px;border-radius:999px;background:rgba(0,0,0,.08);overflow:hidden;margin:2px 0 8px;max-width:640px}
.gl-clock i{position:absolute;inset:0 auto 0 0;width:100%;background:linear-gradient(90deg,#2e8b57,#4cc38a);border-radius:999px;transition:width .1s linear}
.gl-clock b{position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:900;color:#0b3d2c}
.gl-clock.mid i{background:linear-gradient(90deg,#d59a1c,#f2b705)}
.gl-clock.low i{background:linear-gradient(90deg,#b3261e,#e5534b)}
.gl-clock.low{animation:glPulse .5s ease-in-out infinite alternate}
.gl-clock.off{display:none}
@keyframes glPulse{to{box-shadow:0 0 0 4px rgba(179,38,30,.25)}}
.gl-tile.new{animation-delay:var(--d,0s)}
.gl-flash{position:absolute;left:50%;top:38%;z-index:5;pointer-events:none;transform:translate(-50%,-50%) scale(.4);opacity:0;font-weight:900;font-size:clamp(34px,5vw,76px);color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.25),0 8px 24px rgba(0,0,0,.35);padding:10px 34px;border-radius:24px;background:linear-gradient(160deg,#f2b705,#c26a00);white-space:nowrap}
.gl-flash.ok{background:linear-gradient(160deg,#2e8b57,#11704a)}.gl-flash.bad{background:linear-gradient(160deg,#e5534b,#8e1b14)}.gl-flash.dark{background:linear-gradient(160deg,#333,#000)}
.gl-flash.go{animation:glFlash 1.25s cubic-bezier(.2,1.4,.4,1) both}
@keyframes glFlash{0%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(-6deg)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.08) rotate(2deg)}30%{transform:translate(-50%,-50%) scale(1) rotate(0)}78%{opacity:1}100%{opacity:0;transform:translate(-50%,-62%) scale(.96)}}
.gl-card.tense .gl-board{animation:glTense .18s ease-in-out infinite alternate}
@keyframes glTense{from{box-shadow:inset 0 0 0 4px rgba(255,255,255,.08),0 0 0 0 rgba(242,183,5,.0)}to{box-shadow:inset 0 0 0 4px rgba(242,183,5,.7),0 0 26px 6px rgba(242,183,5,.55)}}
.gl-card.shake .gl-board{animation:glShake .45s ease}
@keyframes glShake{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
:where(html[data-theme="dark"]) .gl-clock{background:rgba(255,255,255,.1)}
:where(html[data-theme="dark"]) .gl-clock b{color:#e4ede6}
@media (max-width:900px){.gl-play{grid-template-columns:1fr}.gl-wheel{max-width:260px}}
:where(html[data-theme="dark"]) .gl-keys button{background:#1b2733;color:#e4ede6}
:where(html[data-theme="dark"]) .gl-keys button.v{background:#3a2e12}
:where(html[data-theme="dark"]) .gl-solve{background:#2e2610}
:where(html[data-theme="dark"]) .dic-e,:where(html[data-theme="dark"]) .dic-tools input,:where(html[data-theme="dark"]) .dic-tools select{background:#17221c;color:#e4ede6}
:where(html[data-theme="dark"]) .gl-hubval{background:#0e1612;color:#4cc38a;border-color:#4cc38a}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- plateia (arquivos em sons/) e efeitos sintetizados ---------- */
  const Plateia = (() => {
    const cache = {}, tocando = new Set();
    function play(n, vol = 1) {
      if (Sound.muted) return null;
      try {
        let a = cache[n]; if (!a) { a = cache[n] = new Audio("sons/" + n + ".mp3"); a.preload = "auto"; }
        const x = a.paused || a.ended ? a : a.cloneNode(); x.volume = Math.min(1, vol); x.currentTime = 0;
        tocando.add(x); x.onended = () => tocando.delete(x); x.play().catch(() => {}); return x;
      } catch (e) { return null; }
    }
    function fade(x, ms = 600) { const v0 = x.volume, t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / ms); x.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(f); else { x.pause(); tocando.delete(x); } })(t0); }
    return { play, stop(ms) { [...tocando].forEach(x => fade(x, ms)); }, preload() { ["aplausos", "aplausos-final", "torcida", "ohhh", "buzina", "acerto", "parabens"].forEach(n => { if (!cache[n]) { cache[n] = new Audio("sons/" + n + ".mp3"); cache[n].preload = "auto"; } }); } };
  })();
  const Fx = (() => {
    let c, out;
    const ac = () => { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); out.gain.value = .6; out.connect(c.destination); } if (c.state === "suspended") c.resume(); return c; };
    function nota(t, f, d, { type = "sine", vol = .25, to = null, vib = 0 } = {}) {
      const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d + .05); }
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(out); o.start(t); o.stop(t + d + .05);
    }
    return {
      /* sino de letra revelada */
      ding(delay = 0) { if (Sound.muted) return; const t = ac().currentTime + delay; nota(t, 1568, .55, { vol: .22 }); nota(t, 2352, .35, { vol: .1 }); nota(t, 3136, .2, { vol: .05 }); },
      /* trombone triste: wah wah wah waaah */
      trombone() {
        if (Sound.muted) return; const t = ac().currentTime + .05, f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1100; f.connect(out);
        [[294, 0, .38], [277, .42, .38], [262, .84, .38], [247, 1.26, 1.1]].forEach(([hz, d, dur], i) => {
          const o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(hz, t + d);
          if (i === 3) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = 7; l.connect(lg).connect(o.frequency); l.start(t + d + .2); l.stop(t + d + dur); }
          g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.2, t + d + .05); g.gain.setValueAtTime(.2, t + d + dur * .7); g.gain.exponentialRampToValueAtTime(.001, t + d + dur);
          o.connect(g).connect(f); o.start(t + d); o.stop(t + d + dur + .05);
        });
      },
      /* batida de coração nos últimos segundos */
      heart() { if (Sound.muted) return; const t = ac().currentTime; nota(t, 70, .16, { vol: .5, to: 45 }); nota(t + .17, 62, .2, { vol: .35, to: 40 }); },
      /* subida para o valor alto da roda */
      rise() { if (Sound.muted) return; const t = ac().currentTime; nota(t, 392, .5, { type: "triangle", vol: .18, to: 1568 }); }
    };
  })();

  /* ---------- a roda ---------- */
  const SEG = [500, 200, "PASSA", 300, 800, 150, 400, "PERDE", 250, 600, 100, "PASSA", 350, 1000, 450, 700];
  const CORES = ["#2747c9", "#6a2fb8", "#c8901a", "#0e7f9a", "#b8326a", "#1d63d6", "#8a4be0", "#b97a12"];
  const segCor = (v, i) => v === "PERDE" ? "#0a0a14" : v === "PASSA" ? "#f3f1ff" : CORES[i % CORES.length];
  const segTxt = v => v === "PERDE" ? ["PERDE", "TUDO"] : ["PASSA", "A VEZ"];

  function R_letras(s, el) {
    header(s, el, "Jogo");
    const keyR = PFX + "rodadas", keyD = PFX + "dif";
    const keyT = PFX + "tempo30", keyA = PFX + "auto";
    let ROUNDS = 5, dif = 0, cat = "Todas", TEMPO = 30, AUTO = true;
    try { ROUNDS = +localStorage.getItem(keyR) || 5; dif = +localStorage.getItem(keyD) || 0; const t = localStorage.getItem(keyT); if (t !== null) TEMPO = +t; AUTO = localStorage.getItem(keyA) !== "0"; } catch (e) {}
    el.classList.add("gl-stage");
    Plateia.preload();
    const cats = (window.DICIONARIO || []).map(c => c.c);
    const match = { played: 0, pts: [0, 0], done: false, start: 0 };
    let cur = null, used = new Set(), called = new Set(), wrong = [], pot = [0, 0], phase = "acao", val = 0, hint = false, over = false, rot = 0, spinning = false, spins = 0;

    /* ferramentas: categoria, dificuldade, rodadas */
    const top = h("div", "row gl-tools");
    const sel = h("select", "chip", ["Todas", ...cats].map(c => `<option value="${c}">${c === "Todas" ? "🎲 Todas as categorias" : (window.DICIONARIO.find(x => x.c === c).i + " " + c)}</option>`).join(""));
    sel.onchange = () => { cat = sel.value; Sound.tock(); paintCount(); if (!match.done && !started()) next(true); };
    const difBox = h("span", "rounds-sel"), cnt = h("span", "tag");
    function paintDif() {
      difBox.innerHTML = `<b>Dificuldade:</b> ` + [[0, "🎲 Misturada"], [1, "★ Fácil"], [2, "★★ Média"], [3, "★★★ Difícil"]].map(([n, t]) => `<button class="chip${n === dif ? " sel" : ""}" data-n="${n}">${t}</button>`).join("");
      difBox.querySelectorAll("button").forEach(b => b.onclick = () => { dif = +b.dataset.n; try { localStorage.setItem(keyD, dif); } catch (e) {} Sound.tock(); paintDif(); paintCount(); if (!match.done && !started()) next(true); });
    }
    const pool = () => DIC.filter(e => (cat === "Todas" || e.c === cat) && (!dif || e.dif === dif));
    const paintCount = () => { cnt.textContent = `${pool().length} palavras`; };
    top.append(sel, difBox, cnt); top.classList.add("gl-cfg"); el.appendChild(top);
    { const bCfg = h("button", "btn ghost", "⚙️ Ajustes"), r0 = el.querySelector(".row"); bCfg.onclick = () => { el.classList.toggle("cfg"); bCfg.textContent = el.classList.contains("cfg") ? "✖ Fechar ajustes" : "⚙️ Ajustes"; Sound.tock(); setTimeout(layout, 30); }; if (r0) { r0.classList.add("gl-titlebar"); r0.appendChild(bCfg); } }
    const tools = Teams.tools(), rsel = h("span", "rounds-sel");
    function paintRounds() {
      rsel.innerHTML = `<b>Rodadas:</b> ` + [3, 5, 7, 10].map(n => `<button class="chip${n === ROUNDS ? " sel" : ""}" data-n="${n}">${n}</button>`).join("");
      rsel.querySelectorAll("button").forEach(b => b.onclick = () => { ROUNDS = +b.dataset.n; try { localStorage.setItem(keyR, ROUNDS); } catch (e) {} Sound.tock(); paintRounds(); newMatch(); });
    }
    const tsel = h("span", "rounds-sel");
    function paintTempo() {
      tsel.innerHTML = `<b>⏱ Tempo por jogada:</b> ` + [[0, "Sem"], [15, "15 s"], [30, "30 s"], [45, "45 s"]].map(([n, t]) => `<button class="chip${n === TEMPO ? " sel" : ""}" data-n="${n}">${t}</button>`).join("");
      tsel.querySelectorAll("button").forEach(b => b.onclick = () => { TEMPO = +b.dataset.n; try { localStorage.setItem(keyT, TEMPO); } catch (e) {} Sound.tock(); paintTempo(); if (cur) startClock(); });
    }
    const bAuto = h("button", "chip"); const paintAuto = () => { bAuto.className = "chip" + (AUTO ? " sel" : ""); bAuto.textContent = AUTO ? "🎡 Roda automática: sim" : "🎡 Roda automática: não"; };
    bAuto.onclick = () => { AUTO = !AUTO; try { localStorage.setItem(keyA, AUTO ? "1" : "0"); } catch (e) {} Sound.tock(); paintAuto(); if (AUTO) scheduleAuto(); else cancelAuto(); };
    const bNew = h("button", "btn ghost", "🔄 Nova partida"); bNew.onclick = () => { Sound.whoosh(); newMatch(); };
    paintRounds(); paintDif(); paintCount(); paintTempo(); paintAuto(); tools.append(rsel, tsel, bAuto, bNew); tools.classList.add("gl-cfg"); el.appendChild(tools);

    const arena = h("div", "hang-arena"), box = h("div", "card gl-card");
    const opt = { turn: true, score: t => match.pts[t], label: "pontos na partida" };
    arena.append(Teams.panel(0, opt), box, Teams.panel(1, opt)); el.appendChild(arena);
    box.innerHTML = `<div class="gl-head"><div class="gl-round"></div><span class="tag gl-cat"></span><span class="tag gl-dif"></span><span class="tag gl-len"></span></div>
      <div class="gl-board"></div><div class="gl-hint"></div>
      <div class="gl-play"><div class="gl-wheelbox"><div class="gl-wheel"><div class="gl-pointer"></div><canvas width="660" height="660"></canvas><div class="gl-hubval"></div></div><div class="gl-power"><i></i></div><div class="gl-auto"></div><button class="btn green gl-spin">🎡 Girar a roda</button></div>
      <div class="gl-ctrl"><div class="gl-turn"></div><div class="gl-clock off"><i></i><b></b></div><div class="gl-pots"></div><div class="gl-status"></div><div class="gl-note"></div><div class="gl-keys"></div>
      <div class="row gl-actions"></div><div class="gl-solve"></div><div class="fb"></div><div class="gl-def"></div><div class="tans"></div></div></div>
      <div class="match-end"></div><div class="gl-flash"></div><div class="gl-start"><button type="button">▶ INICIAR</button><p>O relógio e a roda começam quando você tocar.</p></div>`;
    const $ = q => box.querySelector(q), cv = $("canvas"), ctx = cv.getContext("2d"), keys = $(".gl-keys");
    ABC.forEach(L => { const b = h("button", VOG.has(L) ? "v" : null, L); b.dataset.l = L; b.onclick = () => guess(L); keys.appendChild(b); });
    const bSpin = $(".gl-spin"); bSpin.onclick = () => spin();
    $(".gl-start button").onclick = iniciar;
    const bVow = h("button", "btn ghost", "🔤 Comprar vogal (−200)"), bSolve = h("button", "btn", "🗣️ Resolver"),
      bHint = h("button", "btn ghost", "💡 Definição (−200)"), bPass = h("button", "btn ghost", "⇄ Passar a vez"),
      bSwap = h("button", "btn ghost", "⤼ Trocar palavra"), bNext = h("button", "btn green", "Próxima rodada ›");
    [bVow, bSolve, bHint, bPass, bSwap, bNext].forEach(b => $(".gl-actions").appendChild(b));
    bVow.onclick = () => { if (phase !== "acao" || over || spinning) return; if (pot[T()] < 200) return say(`🔤 Para comprar vogal, ${Teams.name(T())} precisa ter 200 pontos na rodada.`); phase = "vogal"; Sound.tock(); say("🔤 Diga uma <b>vogal</b>: A, E, I, O ou U."); paint(); };
    bSolve.onclick = openSolve;
    bHint.onclick = () => { if (over || hint || spinning) return; if (pot[T()] < 200) return say(`💡 A definição custa 200 da rodada; ${Teams.name(T())} ainda não tem.`); pot[T()] -= 200; hint = true; Sound.pop(); paint(); };
    bPass.onclick = () => { if (over || spinning || judging) return; turnOver("⇄ A equipe passou a vez."); };
    bSwap.onclick = () => { if (started()) return; Sound.whoosh(); next(true); };
    bNext.onclick = () => { Sound.whoosh(); next(); };
    const T = () => Teams.turn;
    let judging = false, fresh = true, autoT = null, autoN = 0, live = false;
    function iniciar() {
      if (live) return; live = true; $(".gl-start").className = "gl-start"; Sound.unlock(); Sound.boom(); Plateia.play("aplausos", .6);
      flash("▶ VALENDO!"); paint(); startClock(); setTimeout(scheduleAuto, 500);
    }
    function aguardar() { live = false; cancelAuto(); stopClock(); $(".gl-start").className = "gl-start on"; }
    /* o aluno da vez está conectado pela Sala? então ele gira pelo celular */
    const celular = () => { const p = phoneTurn(); return p && (Sala.students || []).some(x => x.online && x.name === p) ? p : null; };
    function cancelAuto() { clearTimeout(autoT); autoT = null; const a = $(".gl-auto"); if (a) a.textContent = ""; }
    function scheduleAuto() {
      cancelAuto();
      if (!live || !cur || over || match.done || spinning || judging || phase !== "acao" || !fresh) return;
      const quem = celular();
      if (quem) { $(".gl-auto").textContent = `📱 ${quem} gira pelo celular`; return; }
      if (!AUTO || !faltam(x => !VOG.has(x))) return;
      autoN = 3;
      const passo = () => {
        if (!cur || over || spinning || judging || phase !== "acao" || !fresh) return cancelAuto();
        if (!visivel() || document.hidden) { autoT = setTimeout(passo, 400); return; }
        if (celular()) return scheduleAuto();
        if (autoN > 0) { $(".gl-auto").textContent = `A roda gira sozinha em ${autoN}…`; Sound.tock(); autoN--; autoT = setTimeout(passo, 700); }
        else { $(".gl-auto").textContent = ""; autoT = null; spin(.35 + Math.random() * .6); }
      };
      autoT = setTimeout(passo, 600);
    }
    /* tamanho das placas e da roda calculado para a tela */
    function layout() {
      if (!cur || !visivel()) return;
      const card = box, board = $(".gl-board"), W = board.clientWidth - 28, Hc = card.clientHeight;
      if (!W || !Hc) return;
      const palavras = cur.w.split(" ").map(w => [...w].length), maxH = Math.max(90, Hc * .29);
      let ts = 120;
      for (; ts > 26; ts -= 2) {
        const larg = n => n * ts + (n - 1) * ts * .1, gapW = ts * .45;
        if (Math.max(...palavras.map(larg)) > W) continue;
        let linhas = 1, x = 0; palavras.forEach(n => { const w = larg(n); if (x && x + gapW + w > W) { linhas++; x = w; } else x += (x ? gapW : 0) + w; });
        if (linhas * ts * 1.25 + (linhas - 1) * ts * .18 + ts * .44 <= maxH) break;
      }
      card.style.setProperty("--ts", ts + "px");
      requestAnimationFrame(() => {
        const play = $(".gl-play"), wb = $(".gl-wheelbox"), ctrl = $(".gl-ctrl"); if (!play) return;
        const extra = [...wb.children].filter(c => !c.classList.contains("gl-wheel")).reduce((n, c) => n + c.offsetHeight + 6, 0);
        let wh = Math.max(200, Math.min(play.clientHeight - extra - 8, card.clientWidth * .4, 640));
        card.style.setProperty("--wh", Math.floor(wh) + "px");
        /* teclas: 13 por linha ocupando a largura da coluna; se ainda sobrar conteúdo, encolhe até caber */
        let kw = Math.max(34, Math.min(74, (ctrl.clientWidth - 12 * 6) / 13.2));
        card.style.setProperty("--kw", Math.floor(kw) + "px");
        for (let i = 0; i < 12 && ctrl.scrollHeight > ctrl.clientHeight + 2; i++) {
          if (kw > 36) { kw *= .93; card.style.setProperty("--kw", Math.floor(kw) + "px"); }
          else { ts = Math.max(26, ts * .9); card.style.setProperty("--ts", Math.floor(ts) + "px"); }
        }
        if (play.scrollHeight > play.clientHeight + 2) { wh = Math.max(180, wh - (play.scrollHeight - play.clientHeight) - 4); card.style.setProperty("--wh", Math.floor(wh) + "px"); }
      });
    }
    window.addEventListener("resize", () => setTimeout(layout, 80));
    document.addEventListener("fullscreenchange", () => setTimeout(layout, 120));
    let layKey = "";
    function flash(txt, cls = "") { const f = $(".gl-flash"); f.className = "gl-flash"; f.innerHTML = txt; void f.offsetWidth; f.className = "gl-flash go " + cls; }
    /* relógio por jogada (pausa quando o slide não está à vista) */
    const clock = { end: 0, t: null, last: -1, prev: 0 };
    const visivel = () => { const sl = el.closest(".slide"); return !sl || sl.classList.contains("on"); };
    function stopClock() { clearInterval(clock.t); clock.t = null; paintClock(); }
    window.addEventListener("sala-mudou", () => { if (cur && fresh && phase === "acao" && !spinning) scheduleAuto(); });
    function startClock() {
      clearInterval(clock.t); clock.t = null; clock.last = -1;
      if (live && !fresh && TEMPO && cur && !over && !match.done && !spinning && !judging) { clock.end = performance.now() + TEMPO * 1000; clock.prev = performance.now(); clock.epoch = Date.now() + TEMPO * 1000; clock.t = setInterval(tickClock, 100); }
      paintClock();
    }
    function paintClock(left) {
      const c = $(".gl-clock"); if (!c) return;
      if (!clock.t) { c.className = "gl-clock off"; return; }
      const l = left == null ? TEMPO : left, k = l / TEMPO;
      c.className = "gl-clock" + (l <= 5 ? " low" : k <= .5 ? " mid" : ""); c.querySelector("i").style.width = (k * 100) + "%"; c.querySelector("b").textContent = Math.ceil(l) + " s";
    }
    function tickClock() {
      const now = performance.now(); if (!visivel() || document.hidden) { clock.end += now - clock.prev; clock.epoch += now - clock.prev; } clock.prev = now;
      const left = Math.max(0, (clock.end - now) / 1000), sec = Math.ceil(left); paintClock(left);
      if (sec !== clock.last) { clock.last = sec; if (sec <= 5 && sec > 0) { Sound.tick(1.4); Fx.heart(); } }
      if (left <= 0) { clearInterval(clock.t); clock.t = null; closeSolve(); Plateia.play("buzina", .6); flash("⏰ TEMPO!", "bad"); turnOver("⏰ <b>Tempo esgotado!</b>"); }
    }
    const started = () => !!cur && !over && (called.size > 0 || pot[0] + pot[1] > 0 || spins > 0);
    const letras = () => [...cur.w].filter(isL).map(norm);
    const conta = L => letras().filter(x => x === L).length;
    const faltam = pred => letras().some(x => pred(x) && !called.has(x));
    function say(html, cls) { const fb = $(".gl-status"); fb.innerHTML = html; fb.className = "gl-status" + (cls ? " " + cls : ""); }

    /* ---- desenho da roda ---- */
    function draw() {
      const W = cv.width, R = W / 2 - 8, n = SEG.length, a = 2 * Math.PI / n;
      ctx.clearRect(0, 0, W, W); ctx.save(); ctx.translate(W / 2, W / 2);
      SEG.forEach((v, i) => {
        const a0 = rot + i * a - Math.PI / 2 - a / 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0, a0 + a); ctx.closePath(); ctx.fillStyle = segCor(v, i); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.stroke();
        ctx.save(); ctx.rotate(a0 + a / 2); ctx.textAlign = "right"; ctx.fillStyle = v === "PASSA" ? "#1a1150" : "#fff";
        if (typeof v === "number") { ctx.font = "900 40px Nunito, sans-serif"; ctx.fillText(v, R - 18, 14); }
        else { ctx.font = "900 23px Nunito, sans-serif"; const [l1, l2] = segTxt(v); ctx.fillText(l1, R - 16, -4); ctx.fillText(l2, R - 16, 22); }
        ctx.restore();
      });
      const aro = ctx.createLinearGradient(-R, -R, R, R); aro.addColorStop(0, "#fff3c4"); aro.addColorStop(.5, "#d9a520"); aro.addColorStop(1, "#8a5a00");
      ctx.beginPath(); ctx.arc(0, 0, R, 0, 2 * Math.PI); ctx.lineWidth = 14; ctx.strokeStyle = aro; ctx.stroke();
      const pisca = Math.floor(performance.now() / 320) % 2;
      for (let i = 0; i < n * 2; i++) { const ang = i * a / 2 - Math.PI / 2; const on = (i + pisca) % 2 === 0; ctx.beginPath(); ctx.arc(Math.cos(ang) * (R - 1), Math.sin(ang) * (R - 1), 5.5, 0, 2 * Math.PI); ctx.fillStyle = on ? "#fffbe0" : "#a37415"; ctx.shadowColor = on ? "#ffe48a" : "transparent"; ctx.shadowBlur = on ? 12 : 0; ctx.fill(); }
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    const segAt = r => { const n = SEG.length, a = 2 * Math.PI / n; let x = (-r) % (2 * Math.PI); if (x < 0) x += 2 * Math.PI; return Math.round(x / a) % n; };
    function spin(forca) {
      if (!live) return iniciar();
      if (phase !== "acao" || over || spinning || match.done || judging) return;
      if (!faltam(x => !VOG.has(x))) return say("Não há mais consoantes: compre uma vogal ou resolva.");
      cancelAuto(); fresh = false;
      const f = forca == null ? .45 + Math.random() * .4 : Math.max(.05, Math.min(1, +forca || .5));
      spinning = true; spins++; stopClock(); Sound.whoosh(); paint();
      const pw = $(".gl-power i"); pw.style.width = Math.round(f * 100) + "%";
      const from = rot, dist = 2 * Math.PI * (1 + f * 4.5) + Math.random() * 2 * Math.PI, dur = 1300 + f * 2600, t0 = performance.now();
      let last = segAt(from);
      (function step(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); rot = from + dist * e; draw();
        const sg = segAt(rot); if (sg !== last) { last = sg; Sound.tick(1 + (1 - k) * .4); }
        if (k < 1) requestAnimationFrame(step); else { spinning = false; setTimeout(() => { pw.style.width = "0"; }, 1200); land(SEG[segAt(rot)]); }
      })(t0);
    }
    function land(v) {
      const t = T();
      if (v === "PERDE") { const perdeu = pot[t]; pot[t] = 0; Plateia.play("buzina", .6); Fx.trombone(); if (perdeu) setTimeout(() => Plateia.play("ohhh", .7), 300); flash("💥 PERDE TUDO!", "dark"); $(".gl-hubval").innerHTML = "💥<br>PERDE"; return turnOver(`💥 <b>Perde tudo!</b> ${Teams.name(t)} perdeu ${perdeu} pontos da rodada.`); }
      if (v === "PASSA") { Plateia.play("buzina", .5); flash("⏭ PASSA A VEZ", "bad"); $(".gl-hubval").innerHTML = "⏭<br>PASSA"; return turnOver(`⏭ <b>Passa a vez!</b>`); }
      val = v; phase = "consoante"; Sound.boom(); $(".gl-hubval").textContent = v;
      if (v >= 700) { Fx.rise(); Plateia.play("ohhh", .8); flash(`🤑 ${v}!`); } else flash(String(v));
      say(`Vale <span class="v">${v}</span> por letra. ${Teams.name(t)}: diga uma <b>consoante</b>!`); paint(); startClock();
    }
    function turnOver(msg) {
      Teams.nextTurn(); lastTurn = T(); phase = "acao"; val = 0; fresh = true;
      say(`${msg} Agora é a vez de <b>${Teams.name(T())}</b>.`, "bad"); paint(); startClock(); setTimeout(scheduleAuto, 900);
    }
    function guess(L) {
      if (over || spinning || match.done || judging) return;
      if (phase === "consoante" && VOG.has(L)) return say(`Agora é uma <b>consoante</b> (vale ${val} por letra).`);
      if (phase === "vogal" && !VOG.has(L)) return say(`Agora é uma <b>vogal</b>: A, E, I, O ou U.`);
      if (phase !== "consoante" && phase !== "vogal") return say(VOG.has(L) ? "Para escolher uma vogal, toque em <b>🔤 Comprar vogal</b>." : "Primeiro <b>gire a roda</b> 🎡 para dizer uma consoante.");
      const t = T(), vog = phase === "vogal";
      if (vog) pot[t] -= 200;
      if (called.has(L)) { Plateia.play("buzina", .5); shake(); return turnOver(`🔁 A letra <b>${L}</b> já foi dita.`); }
      called.add(L); const n = conta(L);
      if (!n) { wrong.push(L); Plateia.play("buzina", .55); shake(); flash(`✖ ${L}`, "bad"); return turnOver(`❌ Não tem <b>${L}</b>.`); }
      const ganho = vog ? 0 : n * val; pot[t] += ganho; phase = "acao"; val = 0;
      for (let k = 0; k < n; k++) Fx.ding(k * .16);
      if (ganho) flash(`+${ganho}`, "ok");
      if (n >= 3 || ganho >= 1500) setTimeout(() => Plateia.play("aplausos", .7), n * 160); else setTimeout(() => Sound.success(), n * 160);
      say(`✅ ${n} ${n === 1 ? "letra" : "letras"} <b>${L}</b>!${ganho ? ` <span class="v">+${ganho}</span> para ${Teams.name(t)}.` : ""} Continue: gire, compre vogal ou resolva.`, "ok");
      paint(L);
      if (letras().every(x => called.has(x))) { stopClock(); setTimeout(() => solved(t, true), 300 + n * 160); } else startClock();
    }
    function openSolve() {
      if (over || spinning || match.done || judging || (phase !== "acao")) return;
      cancelAuto(); stopClock(); const sv = $(".gl-solve"); sv.className = "gl-solve on"; box.classList.add("solving"); setTimeout(layout, 0);
      sv.innerHTML = `<b>🗣️ ${Teams.name(T())} resolve:</b><input type="text" placeholder="Diga em voz alta ou digite…" autocomplete="off"><button class="btn green" data-r="1">✔ Acertou</button><button class="btn red" data-r="0">✖ Errou</button><button class="btn ghost" data-r="x">Cancelar</button>`;
      const inp = sv.querySelector("input"); inp.focus();
      const check = () => { const a = norm(inp.value).replace(/[^A-Z]/g, ""), b = norm(cur.w).replace(/[^A-Z]/g, ""); if (a) judgeSolve(a === b); };
      inp.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") check(); if (e.key === "Escape") closeSolve(); });
      sv.querySelectorAll("button").forEach(b => b.onclick = () => b.dataset.r === "x" ? (closeSolve(), startClock(), scheduleAuto()) : judgeSolve(b.dataset.r === "1"));
    }
    function closeSolve() { const sv = $(".gl-solve"); sv.className = "gl-solve"; sv.innerHTML = ""; box.classList.remove("solving"); setTimeout(layout, 0); }
    function shake() { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); }
    /* veredito com tambor, como nos programas de auditório */
    function judgeSolve(ok, dito) {
      if (judging) return; closeSolve(); stopClock(); cancelAuto(); judging = true; paint();
      say(dito ? `🥁 ${Teams.name(T())} respondeu: <span class="gl-said">${dito}</span> … Será?` : "🥁 Será que é isso mesmo?…"); box.classList.add("tense"); Sound.drumroll(1.3);
      setTimeout(() => {
        box.classList.remove("tense"); judging = false;
        if (ok) solved(T());
        else { Plateia.play("buzina", .6); Fx.trombone(); shake(); flash("✖ Não é essa!", "bad"); turnOver(`❌ Não era essa resposta.`); }
      }, 1400);
    }
    function solved(t, porLetras) {
      if (over) return; over = true; phase = "fim"; stopClock();
      const bonus = DIF[cur.dif][2], total = pot[t] + bonus, perdeu = pot[t ? 0 : 1];
      match.pts[t] += total; addPoints(t, total); match.played++; pot = [0, 0];
      const last = match.played >= ROUNDS;
      say(`🎉 <b>${cur.w}</b>! ${Teams.name(t)} leva <span class="v">${total}</span> (${total - bonus} da rodada + bônus ${DIF[cur.dif][0].toLowerCase()} ${bonus}).${perdeu ? ` ${Teams.name(t ? 0 : 1)} perde os ${perdeu} da rodada.` : ""}`, "ok");
      $(".fb").className = "fb ok"; $(".fb").innerHTML = (porLetras ? "O painel ficou completo. " : "") + "Agora use a palavra numa frase!";
      confetti(); Plateia.play("acerto", .7); setTimeout(() => { Plateia.play("torcida", .75); Plateia.play("aplausos", .8); }, 250);
      flash(`🎉 +${total}`, "ok");
      Teams.refresh(); paint(); if (last) setTimeout(finishMatch, 2200);
    }
    function paintRound() {
      const fin = match.played >= ROUNDS, r = Math.min(ROUNDS, match.played + (over ? 0 : 1));
      $(".gl-round").innerHTML = fin ? `<span class="round-badge">🏁 Partida concluída · ${ROUNDS} rodadas</span>`
        : `<span class="round-badge">Rodada <b>${r}</b> de ${ROUNDS}</span><span class="round-dots gl-dots">${Array.from({ length: ROUNDS }, (_, k) => `<i class="${k < match.played ? "d" : k === match.played ? "c" : ""}"></i>`).join("")}</span>`;
    }
    function paint(nova) {
      box.classList.toggle("fim", !!over); setTimeout(phoneSync, 0); setTimeout(layout, 0);
      paintRound();
      const t = T(), p = Teams.player(t);
      $(".gl-turn").innerHTML = over ? "" : `<span class="turn-badge t${t}">🎯 Vez: <b>${Teams.name(t)}</b>${p ? ` · joga <b>${p}</b>` : ""}</span>`;
      $(".gl-pots").innerHTML = `<span class="t0">${Teams.name(0)}: <b>${pot[0]}</b></span><span class="t1">${Teams.name(1)}: <b>${pot[1]}</b></span><small style="align-self:center;color:var(--muted)">juntos nesta rodada</small>`;
      $(".gl-cat").textContent = `${cur.i} ${cur.c}`;
      $(".gl-dif").className = `tag gl-dif d${cur.dif}`; $(".gl-dif").textContent = `${DIF[cur.dif][1]} ${DIF[cur.dif][0]} · bônus ${DIF[cur.dif][2]}`;
      $(".gl-len").textContent = `${letras().length} letras`;
      let ordem = 0;
      const word = w => [...w].map(ch => !isL(ch) ? `<span class="gl-tile sym">${ch}</span>`
        : (called.has(norm(ch)) || over) ? (nova && norm(ch) === nova ? `<span class="gl-tile new" style="--d:${(ordem++) * .16}s">${ch}</span>` : `<span class="gl-tile${over && !called.has(norm(ch)) ? " miss" : ""}">${ch}</span>`) : `<span class="gl-tile h"></span>`).join("");
      $(".gl-board").innerHTML = cur.w.split(" ").map(w => `<span class="gl-word">${word(w)}</span>`).join("");
      $(".gl-hint").innerHTML = hint && !over ? `💡 <b>Definição:</b> ${cur.d}` : "";
      $(".gl-def").innerHTML = over ? `📖 <b>${cur.w}</b>: ${cur.d}` : "";
      $(".tans").textContent = "Resposta: " + cur.w;
      keys.className = "gl-keys" + (phase === "consoante" || phase === "vogal" ? "" : " wait");
      keys.querySelectorAll("button").forEach(b => {
        const L = b.dataset.l, c = called.has(L);
        b.className = (VOG.has(L) ? "v " : "") + (c ? (wrong.includes(L) ? "miss" : "hit") : "");
        b.disabled = c || over || (phase === "consoante" && VOG.has(L)) || (phase === "vogal" && !VOG.has(L));
      });
      const acao = phase === "acao" && !over && !spinning && !match.done && !judging;
      bSpin.disabled = live && (!acao || !faltam(x => !VOG.has(x))); bSpin.textContent = live ? "🎡 Girar a roda" : "▶ Iniciar";
      bVow.disabled = !acao || !faltam(x => VOG.has(x)) || pot[t] < 200;
      bSolve.disabled = !acao; bPass.disabled = over || spinning || judging; bHint.style.display = hint || over ? "none" : ""; bHint.disabled = pot[t] < 200 || spinning;
      bSwap.style.display = started() || over ? "none" : ""; bNext.style.display = over && !match.done && match.played < ROUNDS ? "" : "none";
      $(".gl-note").innerHTML = !faltam(x => !VOG.has(x)) && !over ? `🔤 Não há mais consoantes no painel: ${Teams.name(t)} pode comprar uma vogal ou resolver.` : "";
    }
    function finishMatch() {
      match.done = true;
      const [a, b] = match.pts, na = Teams.name(0), nb = Teams.name(1), tie = a === b, wt = a > b ? 0 : 1;
      const end = $(".match-end"); end.className = "match-end on" + (tie ? "" : " w" + wt);
      end.innerHTML = `<div class="me-card"><div class="me-trophy">${tie ? "🤝" : "🏆"}</div><div class="me-title">${tie ? "Empate!" : `${wt ? nb : na} venceu!`}</div>
        <div class="me-score"><span class="t0">${na} <b>${a}</b></span> × <span class="t1"><b>${b}</b> ${nb}</span></div><div class="me-sub">Fim das ${ROUNDS} rodadas</div>
        <button class="btn green me-new">🔄 Nova partida</button></div>`;
      end.querySelector(".me-new").onclick = () => { Sound.whoosh(); newMatch(); };
      setTimeout(() => { Sound.fanfare(); confetti(160); Plateia.play("aplausos-final", .9); Plateia.play("torcida", .8); }, 600);
    }
    function newMatch() {
      match.played = 0; match.pts = [0, 0]; match.done = false; match.start = T();
      const end = $(".match-end"); end.className = "match-end"; end.innerHTML = ""; over = false; cur = null; Teams.refresh(); aguardar(); next(true);
    }
    function next(troca) {
      if (match.done) return;
      Plateia.stop(500);
      let p = pool(); if (!p.length) { cat = "Todas"; sel.value = "Todas"; p = pool(); }
      let livres = p.filter(e => !used.has(e.w)); if (!livres.length) { p.forEach(e => used.delete(e.w)); livres = p; }
      cur = livres[Math.floor(Math.random() * livres.length)]; used.add(cur.w);
      if (!troca || match.played > 0) { const quem = (match.start + match.played) % 2; if (T() !== quem) Teams.nextTurn(); }
      called = new Set(); wrong = []; pot = [0, 0]; phase = "acao"; val = 0; hint = false; over = false; spins = 0;
      closeSolve(); $(".fb").className = "fb"; $(".fb").textContent = ""; $(".gl-hubval").textContent = "🎡";
      lastTurn = T(); fresh = true; say(`${Teams.name(T())} começa: gire a roda!`); paint(); startClock(); setTimeout(scheduleAuto, 700);
    }
    /* teclado: letras; espaço = girar; Enter = próxima rodada */
    document.addEventListener("keydown", e => {
      const sl = el.closest(".slide"); if (!sl || !sl.classList.contains("on") || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      const L = norm(e.key);
      if (/^[A-Z]$/.test(L)) { e.preventDefault(); guess(L); }
      else if (e.key === " ") { e.preventDefault(); spin(); }
      else if (e.key === "Enter" && !live) { e.preventDefault(); iniciar(); }
      else if (e.key === "Enter" && over && !match.done && match.played < ROUNDS) { Sound.whoosh(); next(); }
      else if (e.key === "Enter" && !over && phase === "acao") { e.preventDefault(); openSolve(); }
    });
    let lastTurn = null;
    Teams.onChange(() => { if (!cur) return; if (T() !== lastTurn && lastTurn !== null && !over) { lastTurn = T(); if (!spinning && !judging) { phase = "acao"; val = 0; fresh = true; } startClock(); scheduleAuto(); } paint(); });
    /* celular: o aluno da vez escolhe a letra */
    s._phone = () => {
      if (!cur) return null; const p = phoneTurn(); if (!p) return null;
      const id = `gira-${match.played}-${spins}-${called.size}-${phase}-${spinning ? 1 : 0}-${judging ? 1 : 0}-${T()}`;
      if (!live) return { kind: "wait", id: "gira-espera-" + match.played, title: s.title, turn: p, note: "⏳ Aguarde: o professor vai iniciar a partida." };
      if (!over && !match.done && !judging && !spinning && phase === "acao" && celular() === p)
        return { kind: "spin", id, only: p, title: "🎡 Sua vez de girar!", cat: `${cur.i} ${cur.c}`, mask: [...cur.w].map(c => !isL(c) ? c : called.has(norm(c)) ? c : "_"),
          vowel: pot[T()] >= 200 && faltam(x => VOG.has(x)), solve: true, ends: clock.t ? Math.round(clock.epoch) : 0 };
      if (over || match.done || (phase !== "consoante" && phase !== "vogal"))
        return { kind: "wait", id, title: s.title, turn: p, note: over ? "A palavra era: " + cur.w : spinning ? "🎡 A roda está girando…" : judging ? "🥁 Será que acertou?" : phase === "acao" ? "Olhe para a tela!" : "" };
      return { kind: "letters", id, only: p, title: phase === "vogal" ? "Escolha uma vogal" : `Vale ${val} por letra: escolha uma consoante`, cat: `${cur.i} ${cur.c}`,
        mask: [...cur.w].map(c => !isL(c) ? c : called.has(norm(c)) ? c : "_"), used: [...called], wrong, lives: 0,
        off: ABC.filter(L => phase === "vogal" ? !VOG.has(L) : VOG.has(L)) };
    };
    s._pick = L => {
      L = String(L);
      if (/^GIRAR:/.test(L)) { const f = parseFloat(L.slice(6)); flash(`💪 ${Math.round(f * 100)}%`); spin(f); }
      else if (L === "VOGAL") bVow.onclick();
      else if (L === "RESOLVER") openSolve();
      else if (/^RESP:/.test(L)) {
        if (over || spinning || judging || match.done || phase !== "acao") return;
        const dito = L.slice(5).trim().slice(0, 60), a = norm(dito).replace(/[^A-Z]/g, ""), b = norm(cur.w).replace(/[^A-Z]/g, "");
        if (a) judgeSolve(a === b, dito.toUpperCase().replace(/[&<>"]/g, ""));
      }
      else if (/^[A-Z]$/.test(L)) guess(L);
    };
    setInterval(() => {
      if (!visivel()) return; if (!spinning) draw();
      const k = box.clientWidth + "x" + box.clientHeight + (cur && cur.w) + el.className; if (k !== layKey) { layKey = k; layout(); }
    }, 320);
    draw(); match.start = T(); aguardar(); next(true);
    el.appendChild(h("p", "tip", "Toque nas letras ou use o teclado (espaço = girar a roda · Enter = resolver / próxima rodada). 🎡 No começo de cada vez a roda gira sozinha; se o aluno da vez estiver na 📱 Sala, ele gira pelo celular escolhendo a força. ⏱ Acabou o tempo, passa a vez. Os acentos e o Ç aparecem sozinhos (A revela Á, Ã, Â; C revela Ç). O botão ✔ Respostas mostra a palavra só para o professor."));
  }

  /* ---------- dicionário consultável ---------- */
  function R_dicionario(s, el) {
    header(s, el, "Dicionário");
    const tools = h("div", "dic-tools"), list = h("div", "dic-list");
    const cats = (window.DICIONARIO || []).map(c => c.c);
    tools.innerHTML = `<input type="search" placeholder="Buscar palavra ou definição…"><select><option value="">Todas as categorias</option>${cats.map(c => `<option>${c}</option>`).join("")}</select>
      <select><option value="0">Todas as dificuldades</option><option value="1">★ Fácil</option><option value="2">★★ Média</option><option value="3">★★★ Difícil</option></select><span class="dic-count"></span>`;
    el.append(tools, list);
    const [q, sc, sd] = tools.querySelectorAll("input,select"), count = tools.querySelector(".dic-count");
    const n0 = s => norm(s).toLowerCase();
    const ord = [...DIC].sort((a, b) => a.w.localeCompare(b.w, "pt-BR"));
    function paint() {
      const t = n0(q.value.trim()), c = sc.value, d = +sd.value;
      const r = ord.filter(e => (!c || e.c === c) && (!d || e.dif === d) && (!t || n0(e.w + " " + e.d).includes(t)));
      count.textContent = `${r.length} de ${DIC.length} verbetes`;
      list.innerHTML = r.map(e => `<div class="dic-e d${e.dif}"><span class="m">${DIF[e.dif][1]} ${DIF[e.dif][0]}</span><b>${e.w}</b><span class="c">${e.i} ${e.c}</span><p>${e.d}</p></div>`).join("");
    }
    q.addEventListener("keydown", e => e.stopPropagation());
    q.oninput = sc.onchange = sd.onchange = paint; paint();
  }

  window.TIPOS_EXTRA = Object.assign(window.TIPOS_EXTRA || {}, { letras: R_letras, dicionario: R_dicionario });
})();
