/* =====================================================================
   RUMO AO TOPO — quiz em escada, em equipes, com clima de programa de auditório.
   Carregado antes de app.js; o motor registra os tipos em window.TIPOS_EXTRA.
   Tipos novos: "escada" (o jogo) e "banco" (lista de perguntas para o professor).

   REGRAS
   • Cada equipe tem a sua escada de 12 degraus. As equipes se alternam: uma pergunta por vez.
   • Acertou: sobe um degrau. Errou (ou acabou o tempo): cai para o último ACAMPAMENTO ⛺
     alcançado (degraus 3, 6 e 9). As perguntas ficam mais difíceis a cada 3 degraus
     (fácil NAB1 → médio NAB2 → difícil NAB3 → muito difícil VIA).
   • Ajudas (uma de cada por equipe na partida):
       🗳️ Turma: os celulares conectados pela 📱 Sala votam; sem celulares, o professor
          toca nas barras para contar as mãos levantadas.
       ✂️ Corta duas: tira duas alternativas erradas.
       🔄 Troca: outra pergunta do mesmo nível.
   • Relógio por pergunta (30 s por padrão; pausa durante a votação).
   • Vence quem chegar primeiro ao degrau 12, ou quem estiver mais alto quando o professor encerrar.
   • ▶ INICIAR: nada corre antes de o professor tocar.
   • Se o aluno da vez estiver na Sala, ele responde pelo celular.
   ===================================================================== */
(function () {
  const PFX = "jogos-escada-";
  const LET = ["A", "B", "C", "D"];
  const DEGRAUS = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 100000];
  const TOPO = DEGRAUS.length, SEGUROS = [3, 6, 9];
  const NIVEL = { 1: ["Fácil", "NAB1"], 2: ["Médio", "NAB2"], 3: ["Difícil", "NAB3"], 4: ["Muito difícil", "VIA"] };
  const nivelDo = d => d <= 3 ? 1 : d <= 6 ? 2 : d <= 9 ? 3 : 4;   // d = degrau que a equipe tenta alcançar
  const valor = p => p ? DEGRAUS[p - 1] : 0;
  const seguro = p => SEGUROS.filter(x => x <= p).pop() || 0;
  const fmt = n => Number(n).toLocaleString("pt-BR");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const BANCO = String(window.PERGUNTAS || "").trim().split("\n").map((l, id) => {
    const [n, cat, p, ok, e1, e2, e3, exp] = l.split("|");
    return { id, n: +n, cat, p, certa: ok, erradas: [e1, e2, e3], exp: exp || "" };
  }).filter(q => q.p);
  window.ESCADA = { BANCO, NIVEL };

  /* ---------- estilos ---------- */
  const css = `
.slide:has(.es-stage){position:relative;overflow:hidden;background:linear-gradient(180deg,#0e2f45 0%,#1d5f80 38%,#4f93a8 62%,#f2b36b 88%,#f7cf8d 100%)}
.slide:has(.es-stage)::before{content:"";position:absolute;left:0;right:0;bottom:0;height:46%;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400' preserveAspectRatio='none'%3E%3Cpath d='M0 300 L180 170 L300 240 L470 90 L600 210 L760 60 L900 200 L1050 120 L1220 230 L1380 110 L1600 250 L1600 400 L0 400Z' fill='%23305f73' opacity='.55'/%3E%3Cpath d='M470 90 L430 130 L455 125 L470 140 L490 120 L510 128Z M760 60 L715 105 L745 98 L762 116 L782 96 L805 104Z M1380 110 L1345 145 L1368 140 L1382 154 L1398 138 L1418 144Z' fill='%23ffffff' opacity='.8'/%3E%3Cpath d='M0 360 L220 250 L380 320 L560 220 L720 310 L900 230 L1080 330 L1260 240 L1440 320 L1600 280 L1600 400 L0 400Z' fill='%231b3c4a'/%3E%3C/svg%3E") bottom/100% 100% no-repeat}
.slide:has(.es-stage)::after{content:"";position:absolute;right:9%;top:7%;width:110px;height:110px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#fff6d6 0 35%,rgba(255,214,140,.55) 36% 55%,transparent 70%);opacity:.75}
body:has(.slide.on .es-stage) #stage{background:#0e2f45}
body:has(.slide.on .es-stage) #topbar{background:linear-gradient(180deg,#0d3b52,#0a2c3e);border-bottom:3px solid #f28c28}
body:has(.slide.on .es-stage) #topbar .brand{color:#ffd29b}
body:has(.slide.on .es-stage) #topbar button,body:has(.slide.on .es-stage) #topbar .home{border-radius:999px;border:1.5px solid rgba(255,210,155,.55);background:rgba(255,255,255,.1);color:#fff;font-weight:800;padding:5px 12px}
body:has(.slide.on .es-stage) #topbar button:hover,body:has(.slide.on .es-stage) #topbar .home:hover{background:rgba(242,140,40,.35)}
body:has(.slide.on .es-stage) #topbar button.on{background:#f28c28;border-color:#f28c28;color:#fff}
body:has(.slide.on .es-stage) #topbar .score b{color:#ffd29b}
body:has(.slide.on .es-stage) #topbar .tname{color:#e6f1f5}
body:has(.slide.on .es-stage) #progress{background:#0a2c3e}
body:has(.slide.on .es-stage) #progress div{background:linear-gradient(90deg,#2e9e5b,#f28c28)}
body:has(.slide.on .es-stage) #nav{background:#1b3c4a;border-top:3px solid #f28c28;color:#e6f1f5}
body:has(.slide.on .es-stage) #nav .btn{border-radius:999px;background:#14506e;color:#fff;border:2px solid rgba(255,255,255,.3);box-shadow:none;font-weight:900}
body:has(.slide.on .es-stage) #nav #bNext{background:#f28c28;border-color:#f28c28}
body:has(.slide.on .es-stage) #count{color:#ffd29b;font-weight:800}
.es-stage{position:relative;z-index:1;color:#12324a;display:flex;flex-direction:column;height:calc(var(--sh,100vh) - 36px);min-height:540px}
.es-stage>.kicker,.es-stage>.lead,.es-stage>.tip{display:none}
.es-stage.cfg>.tip{display:block;margin:4px 0;color:#e6f1f5}
.es-stage>.es-titlebar{margin:0 0 6px;align-items:center}
.es-stage>.es-titlebar h1{font-size:clamp(24px,2.4vw,40px);margin:0;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25),0 0 22px rgba(255,190,110,.45)}
.es-stage .es-cfg{display:none}.es-stage.cfg .es-cfg{display:flex;margin:4px 0;background:rgba(255,255,255,.9);border-radius:14px;padding:6px 10px}
.es-stage .rounds-sel b{color:#12324a}
.es-stage .chip{background:#fff;color:#14506e;border:2px solid #14506e}
.es-stage .chip.sel{background:#14506e;color:#fff}
.es-stage .btn{border-radius:999px;padding:10px 26px;border:0;background:#14506e;color:#fff;font-weight:900;box-shadow:0 4px 0 #0a2c3e}
.es-stage .btn:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}
.es-stage .btn:active:not(:disabled){transform:translateY(2px);box-shadow:0 2px 0 #0a2c3e}
.es-stage .btn.green,.es-stage .btn.gold{background:#f28c28;color:#fff;box-shadow:0 4px 0 #b55f0f}
.es-stage .btn.ghost{background:#fff;color:#14506e;box-shadow:0 4px 0 #9fbccb;border:2px solid #cfe0ea}
.es-stage .btn:disabled{opacity:.35}
.es-stage .hang-arena{flex:1;min-height:0;display:grid;grid-template-columns:clamp(130px,11vw,200px) minmax(0,1fr) clamp(130px,11vw,200px);gap:12px;align-items:stretch}
.es-stage .team-panel{min-height:0;overflow:auto;background:rgba(255,255,255,.92);border:3px solid transparent;color:#12324a;box-shadow:0 8px 24px rgba(5,30,45,.25)}
.es-stage .team-panel.turn{border-color:#f28c28;box-shadow:0 0 0 5px rgba(242,140,40,.3),0 8px 24px rgba(5,30,45,.25)}
.es-stage .tp-head{flex-wrap:wrap;row-gap:4px}
.es-stage .tp-name{color:#12324a;font-size:clamp(18px,1.6vw,26px)}
.es-stage .tp-score{background:#14506e;color:#fff;font-size:clamp(18px,1.7vw,30px);max-width:100%}
.es-stage .team-panel.turn .tp-score{background:#f28c28}
.es-stage .tp-turn,.es-stage .tp-count,.es-stage .tp-empty{color:#4d6b7c}
.es-stage .team-panel.turn .tp-turn{color:#b55f0f}
.es-stage .tp-member{font-size:clamp(15px,1.2vw,20px)}
.es-stage .es-ajs{margin-top:8px;display:flex;gap:4px;flex-wrap:wrap}
.es-stage .es-ajs span{font-size:clamp(16px,1.4vw,24px)}
.es-stage .es-ajs span.off{opacity:.2;filter:grayscale(1)}
.es-card{position:relative;margin:0!important;height:100%;display:grid;grid-template-columns:minmax(0,1fr) clamp(190px,15vw,290px);gap:16px;padding:14px 16px;border-radius:22px;background:rgba(248,251,253,.94);box-shadow:0 14px 40px rgba(5,30,45,.35);overflow:hidden}
.es-main{display:flex;flex-direction:column;min-height:0;gap:clamp(8px,1.2vh,16px)}
.es-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.es-head .tag{background:#e3eef3;color:#14506e;border:0;font-size:clamp(14px,1.2vw,20px)}
.es-head .es-val{background:#f28c28;color:#fff;font-weight:900}
.es-qwrap{border-radius:20px;background:linear-gradient(135deg,#14506e,#0d3b52);box-shadow:0 6px 0 #0a2c3e}
.es-qbox{position:relative;padding:clamp(14px,1.6vw,26px) clamp(20px,2.4vw,44px);text-align:center;font-weight:900;font-size:clamp(24px,min(2.6vw,5vh),60px);line-height:1.2;color:#fff}
.es-qbox::before{content:"⛰️";position:absolute;left:16px;top:50%;transform:translateY(-50%);font-size:.8em;opacity:.35}
.es-ops{flex:1 1 auto;min-height:0;max-height:46vh;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:clamp(8px,1.4vh,18px)}
.es-op{position:relative;display:flex;align-items:center;gap:14px;text-align:left;font:inherit;font-weight:800;font-size:clamp(19px,min(2vw,4.4vh),50px);color:#12324a;padding:clamp(8px,1vh,18px) clamp(14px,1.6vw,28px);border-radius:18px;border:3px solid #cfe0ea;background:#fff;cursor:pointer;box-shadow:0 5px 0 #b9cfdb;transition:transform .12s,box-shadow .12s,background .15s;min-height:clamp(56px,5.2vw,96px)}
.es-op b{flex:none;display:flex;align-items:center;justify-content:center;width:1.7em;height:1.7em;border-radius:50%;background:#14506e;color:#fff;font-size:.85em}
.es-op:hover:not(:disabled){transform:translateY(-2px);border-color:#f28c28}
.es-op:disabled{cursor:default}
.es-op.cut{opacity:.2;text-decoration:line-through}
.es-op.pick{background:#fff1e0;border-color:#f28c28;box-shadow:0 5px 0 #d07418}.es-op.pick b{background:#f28c28}
.es-op.pick.tense{animation:esPick .35s ease-in-out infinite alternate}
@keyframes esPick{to{transform:scale(1.02);box-shadow:0 0 0 6px rgba(242,140,40,.35),0 5px 0 #d07418}}
.es-op.ok{background:#2e9e5b;border-color:#1f7a43;color:#fff;box-shadow:0 5px 0 #17643a;animation:esOk .5s ease 3}.es-op.ok b{background:#fff;color:#2e9e5b}
.es-op.bad{background:#d64541;border-color:#a8302d;color:#fff;box-shadow:0 5px 0 #8a2421}.es-op.bad b{background:#fff;color:#d64541}
@keyframes esOk{50%{transform:scale(1.03)}}
.es-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.es-clock{position:relative;flex:1;min-width:200px;height:clamp(20px,2vw,30px);border-radius:999px;background:#e3eef3;overflow:hidden}
.es-clock i{position:absolute;inset:0 auto 0 0;width:100%;background:linear-gradient(90deg,#2e9e5b,#5cc48a);border-radius:999px;transition:width .1s linear}
.es-clock b{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:clamp(13px,1.2vw,19px);font-weight:900;color:#12324a}
.es-clock.mid i{background:linear-gradient(90deg,#f2a33a,#f28c28)}.es-clock.low i{background:linear-gradient(90deg,#e5534b,#b3261e)}
.es-clock.low{animation:esPulse .5s ease-in-out infinite alternate}.es-clock.off{visibility:hidden}
@keyframes esPulse{to{box-shadow:0 0 0 4px rgba(229,83,75,.35)}}
.es-aj{font-size:clamp(15px,1.3vw,22px)!important;padding:8px 20px!important}
.es-status{font-weight:900;font-size:clamp(19px,1.8vw,32px);min-height:1.3em;color:#12324a}
.es-status .v{color:#d07418}
.es-exp{font-size:clamp(17px,1.5vw,26px);color:#12324a;background:#fff6e8;border-left:6px solid #f28c28;border-radius:12px;padding:8px 14px;display:none}
.es-exp.on{display:block}
.es-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto}
.es-acts .btn{font-size:clamp(15px,1.3vw,22px)}
.es-acts .es-next{font-size:clamp(20px,1.9vw,32px);padding:12px 40px}
.es-votes{display:none;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;height:clamp(120px,14vh,190px);padding:8px 10px 0;border-radius:16px;background:#eaf3f7;border:2px dashed #9fbccb}
.es-votes.on{display:grid}
.es-vb{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;cursor:pointer;border:0;background:none;font:inherit;color:#12324a}
.es-vb i{display:block;width:70%;min-height:4px;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#f2a33a,#d07418);transition:height .3s}
.es-vb span{font-weight:900;font-size:clamp(14px,1.3vw,22px);color:#d07418}
.es-vb b{font-size:clamp(16px,1.4vw,24px)}
.es-vb.cut{opacity:.2;pointer-events:none}
.es-ladder{position:relative;display:flex;flex-direction:column;gap:3px;min-height:0;padding:8px 8px 6px;border-radius:18px;background:linear-gradient(180deg,#eaf3f7,#d7e7ee 70%,#c9dce4)}
.es-ladder::before{content:"";position:absolute;left:calc(8px + 1.05em);top:14px;bottom:30px;border-left:3px dashed #9fbccb}
.es-rung{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:2em minmax(0,1fr) 2em 2em;align-items:center;gap:6px;padding:0 8px;border-radius:12px;font-weight:900;font-size:clamp(13px,1.15vw,20px);color:#4d6b7c}
.es-rung .n{display:flex;align-items:center;justify-content:center;width:1.7em;height:1.7em;border-radius:50%;background:#fff;color:#14506e;box-shadow:0 0 0 2px #9fbccb;font-size:.85em}
.es-rung .v{text-align:right;letter-spacing:.01em;white-space:nowrap;overflow:hidden}
.es-rung.safe{background:rgba(46,158,91,.12);color:#1f7a43}
.es-rung.safe .n{background:#2e9e5b;color:#fff;box-shadow:none}
.es-rung.safe .v::before{content:"⛺ ";}
.es-rung.top{color:#b55f0f}.es-rung.top .n{background:#f28c28;color:#fff;box-shadow:none}
.es-rung.alvo{background:#f28c28;color:#fff}.es-rung.alvo .n{background:#fff;color:#d07418}
.es-tok{justify-self:center;width:1.9em;height:1.4em;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:.85em;color:#fff;opacity:0}
.es-tok.on{opacity:1;animation:esTok .4s ease}
.es-tok.t0{background:var(--blue,#2356a0);box-shadow:0 0 0 2px #fff}.es-tok.t1{background:var(--bad,#c0392b);box-shadow:0 0 0 2px #fff}
@keyframes esTok{from{transform:scale(.3)}}
.es-floor{text-align:center;font-weight:900;color:#4d6b7c;font-size:clamp(12px,1vw,16px);display:flex;justify-content:center;gap:10px;align-items:center;min-height:1.6em}
.es-start{position:absolute;inset:0;z-index:6;display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;background:rgba(14,47,69,.55);backdrop-filter:blur(3px);border-radius:inherit}
.es-start.on{display:flex}
.es-start button{font:inherit;font-size:clamp(28px,3.4vw,48px);font-weight:900;letter-spacing:.04em;padding:18px 60px;border:0;border-radius:999px;cursor:pointer;color:#fff;background:#f28c28;box-shadow:0 8px 0 #b55f0f,0 16px 40px rgba(0,0,0,.35);animation:esGlow 1.2s ease-in-out infinite alternate}
.es-start p{margin:0;color:#fff;font-weight:800;font-size:17px;text-align:center;text-shadow:0 1px 3px rgba(0,0,0,.5)}
@keyframes esGlow{to{transform:translateY(-3px);box-shadow:0 11px 0 #b55f0f,0 22px 46px rgba(0,0,0,.35)}}
.es-flash{position:absolute;left:38%;top:40%;z-index:5;pointer-events:none;transform:translate(-50%,-50%) scale(.4);opacity:0;font-weight:900;font-size:clamp(34px,5vw,76px);color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.2);padding:10px 34px;border-radius:24px;background:#f28c28;box-shadow:0 10px 30px rgba(0,0,0,.3);white-space:nowrap}
.es-flash.ok{background:#2e9e5b}.es-flash.bad{background:#d64541}.es-flash.roxo{background:#14506e}
.es-flash.go{animation:esFlash 1.4s cubic-bezier(.2,1.4,.4,1) both}
@keyframes esFlash{0%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(-6deg)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.08) rotate(2deg)}30%{transform:translate(-50%,-50%) scale(1) rotate(0)}78%{opacity:1}100%{opacity:0;transform:translate(-50%,-62%) scale(.96)}}
.es-card .match-end{z-index:7}
.es-card.shake .es-qwrap{animation:esShake .45s ease}
@keyframes esShake{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
/* banco de perguntas */
.bq-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.bq-tools input,.bq-tools select{font:inherit;font-size:16px;font-weight:700;padding:8px 12px;border-radius:999px;border:2px solid var(--line);background:#fff;color:var(--ink)}
.bq-tools input{flex:1;min-width:200px}
.bq-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:8px}
.bq-e{background:#fff;border-radius:12px;padding:9px 12px;box-shadow:0 2px 8px rgba(29,53,87,.08);border-left:5px solid var(--c)}
.bq-e.n1{--c:#2e8b57}.bq-e.n2{--c:#d59a1c}.bq-e.n3{--c:#c26a00}.bq-e.n4{--c:#b3261e}
.bq-e .m{float:right;font-size:12px;font-weight:800;color:var(--c)}
.bq-e b{display:block;font-size:16px}
.bq-e .ok{color:var(--ok);font-weight:800}
.bq-e p{margin:3px 0 0;font-size:14px;line-height:1.4;color:var(--muted)}
:where(html[data-theme="dark"]) .bq-e,:where(html[data-theme="dark"]) .bq-tools input,:where(html[data-theme="dark"]) .bq-tools select{background:#17221c;color:#e4ede6}
@media (max-width:900px),(max-height:560px){.es-stage{height:auto}.es-stage .hang-arena{grid-template-columns:1fr 1fr}.es-card{grid-column:1/-1;order:3;grid-template-columns:1fr}.es-ops{grid-template-columns:1fr}}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- plateia (sons/) e efeitos sintetizados ---------- */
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
    return { play, stop(ms) { [...tocando].forEach(x => fade(x, ms)); }, preload() { ["aplausos", "aplausos-final", "torcida", "ohhh", "buzina", "acerto"].forEach(n => { if (!cache[n]) { cache[n] = new Audio("sons/" + n + ".mp3"); cache[n].preload = "auto"; } }); } };
  })();
  const Fx = (() => {
    let c, out;
    const ac = () => { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); out.gain.value = .6; out.connect(c.destination); } if (c.state === "suspended") c.resume(); return c; };
    function nota(t, f, d, { type = "sine", vol = .25, to = null } = {}) {
      const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(out); o.start(t); o.stop(t + d + .05);
    }
    return {
      trombone() {
        if (Sound.muted) return; const t = ac().currentTime + .05, f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1100; f.connect(out);
        [[294, 0, .38], [277, .42, .38], [262, .84, .38], [247, 1.26, 1.1]].forEach(([hz, d, dur], i) => {
          const o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(hz, t + d);
          if (i === 3) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = 7; l.connect(lg).connect(o.frequency); l.start(t + d + .2); l.stop(t + d + dur); }
          g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.2, t + d + .05); g.gain.setValueAtTime(.2, t + d + dur * .7); g.gain.exponentialRampToValueAtTime(.001, t + d + dur);
          o.connect(g).connect(f); o.start(t + d); o.stop(t + d + dur + .05);
        });
      },
      heart() { if (Sound.muted) return; const t = ac().currentTime; nota(t, 70, .16, { vol: .5, to: 45 }); nota(t + .17, 62, .2, { vol: .35, to: 40 }); },
      subir() { if (Sound.muted) return; const t = ac().currentTime; [523, 659, 784, 1047].forEach((f, i) => nota(t + i * .07, f, .25, { type: "triangle", vol: .2 })); },
      tesoura() { if (Sound.muted) return; const t = ac().currentTime; nota(t, 2200, .06, { type: "square", vol: .1, to: 900 }); nota(t + .12, 2200, .06, { type: "square", vol: .1, to: 900 }); },
      sino(delay = 0) { if (Sound.muted) return; const t = ac().currentTime + delay; nota(t, 1568, .5, { vol: .2 }); nota(t, 2352, .3, { vol: .08 }); }
    };
  })();

  /* votos dos celulares: um só ouvinte, que repassa ao jogo aberto */
  let votoAtual = null;
  function ouvirVotos() { if (window.__escadaVotos || !window.Sala) return; window.__escadaVotos = true; Sala.on("vote", (d, name) => { if (votoAtual) votoAtual(d, name); }); }

  /* ---------- o jogo ---------- */
  function R_escada(s, el) {
    header(s, el, "Jogo");
    el.classList.add("es-stage"); ouvirVotos(); Plateia.preload();
    const keyT = PFX + "tempo";
    let TEMPO = 30; try { const t = localStorage.getItem(keyT); if (t !== null) TEMPO = +t; } catch (e) {}

    /* barra do título: ajustes */
    const r0 = el.querySelector(".row"); if (r0) r0.classList.add("es-titlebar");
    const bCfg = h("button", "btn ghost", "⚙️ Ajustes"); bCfg.onclick = () => { el.classList.toggle("es-cfgon"); el.classList.toggle("cfg"); bCfg.textContent = el.classList.contains("cfg") ? "✖ Fechar ajustes" : "⚙️ Ajustes"; Sound.tock(); };
    if (r0) r0.appendChild(bCfg);
    const cfg = h("div", "row es-cfg"), tsel = h("span", "rounds-sel");
    function paintTempo() {
      tsel.innerHTML = `<b>⏱ Tempo por pergunta:</b> ` + [[0, "Sem"], [20, "20 s"], [30, "30 s"], [45, "45 s"]].map(([n, t]) => `<button class="chip${n === TEMPO ? " sel" : ""}" data-n="${n}">${t}</button>`).join("");
      tsel.querySelectorAll("button").forEach(b => b.onclick = () => { TEMPO = +b.dataset.n; try { localStorage.setItem(keyT, TEMPO); } catch (e) {} Sound.tock(); paintTempo(); if (fase === "pergunta") startClock(); });
    }
    const bNew = h("button", "btn ghost", "🔄 Nova partida"); bNew.onclick = () => { Sound.whoosh(); novaPartida(); };
    const bEnd = h("button", "btn ghost", "🏁 Encerrar e ver quem venceu"); bEnd.onclick = () => { if (live && fase !== "fim") encerrar(); };
    paintTempo(); cfg.append(tsel, bNew, bEnd); el.appendChild(cfg);
    const tools = Teams.tools(); tools.classList.add("es-cfg"); el.appendChild(tools);

    /* estado */
    let pos = [0, 0], ajudas = [{ turma: 1, corta: 1, troca: 1 }, { turma: 1, corta: 1, troca: 1 }];
    let live = false, fase = "espera", q = null, ops = [], cut = new Set(), pick = null, usadas = new Set(), nq = 0;
    let votos = new Map(), maos = [0, 0, 0, 0], voteId = "", dq = 1;
    const T = () => Teams.turn;

    const arena = h("div", "hang-arena"), box = h("div", "es-card");
    const opt = { turn: true, score: t => fmt(valor(pos[t])), label: "pontos garantidos no degrau atual" };
    const pA = Teams.panel(0, opt), pB = Teams.panel(1, opt);
    arena.append(pA, box, pB); el.appendChild(arena);
    box.innerHTML = `<div class="es-main">
        <div class="es-head"></div>
        <div class="es-qwrap"><div class="es-qbox"></div></div>
        <div class="es-ops"></div>
        <div class="es-votes"></div>
        <div class="es-bar"><div class="es-clock off"><i></i><b></b></div>
          <button class="btn ghost es-aj" data-a="turma">🗳️ Turma</button><button class="btn ghost es-aj" data-a="corta">✂️ Corta duas</button><button class="btn ghost es-aj" data-a="troca">🔄 Troca</button></div>
        <div class="es-status"></div><div class="es-exp"></div>
        <div class="es-acts"></div><div class="tans"></div>
      </div>
      <div class="es-ladder"></div>
      <div class="match-end"></div><div class="es-flash"></div>
      <div class="es-start on"><button type="button">▶ INICIAR</button><p>O relógio começa quando você tocar.</p></div>`;
    const $ = sel => box.querySelector(sel);
    $(".es-start button").onclick = iniciar;
    box.querySelectorAll(".es-aj").forEach(b => b.onclick = () => ajuda(b.dataset.a));
    const bNext = h("button", "btn green es-next", "Próxima pergunta ›"), bVoteEnd = h("button", "btn green", "✔ Fechar votação");
    bNext.onclick = () => { Sound.whoosh(); proxima(); }; bVoteEnd.onclick = fecharVotacao;
    $(".es-acts").append(bVoteEnd, bNext);

    const visivel = () => { const sl = el.closest(".slide"); return !sl || sl.classList.contains("on"); };
    function flash(txt, cls = "") { const f = $(".es-flash"); f.className = "es-flash"; f.innerHTML = txt; void f.offsetWidth; f.className = "es-flash go " + cls; }
    function say(html) { $(".es-status").innerHTML = html; }

    /* relógio (pausa fora da tela e durante a votação) */
    const clock = { end: 0, t: null, last: -1, prev: 0, resto: 0 };
    function stopClock(guardar) { if (guardar && clock.t) clock.resto = Math.max(1, (clock.end - performance.now()) / 1000); clearInterval(clock.t); clock.t = null; paintClock(); }
    function startClock(seg) {
      clearInterval(clock.t); clock.t = null; clock.last = -1;
      if (live && TEMPO && fase === "pergunta") { clock.end = performance.now() + (seg || TEMPO) * 1000; clock.prev = performance.now(); clock.t = setInterval(tick, 100); }
      paintClock();
    }
    function paintClock(left) {
      const c = $(".es-clock"); if (!clock.t) { c.className = "es-clock off"; return; }
      const l = left == null ? TEMPO : left, k = Math.min(1, l / TEMPO);
      c.className = "es-clock" + (l <= 5 ? " low" : k <= .5 ? " mid" : ""); c.querySelector("i").style.width = (k * 100) + "%"; c.querySelector("b").textContent = Math.ceil(l) + " s";
    }
    function tick() {
      const now = performance.now(); if (!visivel() || document.hidden) clock.end += now - clock.prev; clock.prev = now;
      const left = Math.max(0, (clock.end - now) / 1000), sec = Math.ceil(left); paintClock(left);
      if (sec !== clock.last) { clock.last = sec; if (sec <= 5 && sec > 0) { Sound.tick(1.4); Fx.heart(); } }
      if (left <= 0) { clearInterval(clock.t); clock.t = null; paintClock(); Plateia.play("buzina", .6); flash("⏰ TEMPO!", "bad"); revelar(null); }
    }

    /* perguntas */
    function sortear(nivel, fora) {
      let p = BANCO.filter(x => x.n === nivel && !usadas.has(x.id) && x.id !== fora);
      if (!p.length) { BANCO.filter(x => x.n === nivel).forEach(x => usadas.delete(x.id)); p = BANCO.filter(x => x.n === nivel && x.id !== fora); }
      const x = p[Math.floor(Math.random() * p.length)]; usadas.add(x.id); return x;
    }
    function montar(x) {
      q = x; nq++; cut = new Set(); pick = null; votos = new Map(); maos = [0, 0, 0, 0]; voteId = "";
      ops = [{ t: x.certa, ok: true }, ...x.erradas.map(t => ({ t, ok: false }))].sort(() => Math.random() - .5);
    }
    function novaPergunta() {
      const t = T(); dq = pos[t] + 1; montar(sortear(nivelDo(dq)));
      fase = "pergunta"; $(".es-exp").className = "es-exp"; $(".es-votes").className = "es-votes";
      say(`🎯 ${Teams.name(t)}: pergunta do degrau <span class="v">${pos[t] + 1}</span> valendo <span class="v">${fmt(valor(pos[t] + 1))}</span>`);
      paint(); startClock();
    }
    function responder(i) {
      if (!live || fase !== "pergunta" || cut.has(i) || !ops[i]) return;
      pick = i; fase = "julgando"; stopClock(); paint();
      const b = box.querySelectorAll(".es-op")[i]; b && b.classList.add("tense");
      say(`🥁 ${Teams.name(T())} escolheu a <span class="v">${LET[i]}</span>… Será?`); Sound.drumroll(1.5);
      setTimeout(() => revelar(i), 1650);
    }
    function revelar(i) {
      if (fase !== "julgando" && fase !== "pergunta") return;
      stopClock(); const t = T(), ok = i != null && ops[i].ok, antes = pos[t];
      fase = "revelado";
      if (ok) {
        pos[t]++; addPoints(t, valor(pos[t]) - valor(antes));
        Plateia.play("acerto", .7); setTimeout(() => { Plateia.play("aplausos", .8); if (pos[t] >= 6) Plateia.play("torcida", .6); }, 250); Fx.subir(); confetti(pos[t] >= 9 ? 120 : 40);
        flash(`⬆ ${fmt(valor(pos[t]))}`, "ok");
        say(SEGUROS.includes(pos[t]) ? `🎉 Certo! ${Teams.name(t)} chegou ao <span class="v">acampamento ⛺ ${pos[t]}</span>!` : `🎉 Certo! ${Teams.name(t)} sobe para o degrau <span class="v">${pos[t]}</span>.`);
      } else {
        const novo = seguro(antes); pos[t] = novo; addPoints(t, valor(novo) - valor(antes));
        if (i != null) { Plateia.play("buzina", .6); Fx.trombone(); }
        box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
        if (antes >= 6) setTimeout(() => Plateia.play("ohhh", .7), 350);
        flash(i == null ? "⏰ TEMPO!" : "✖ ERROU", "bad");
        const certa = ops.findIndex(o => o.ok);
        say(`${i == null ? "⏰ O tempo acabou." : "❌ Não era essa."} A certa era a <span class="v">${LET[certa]}</span>. ${novo < antes ? (novo ? `${Teams.name(t)} desce para o acampamento <span class="v">⛺ ${novo}</span>.` : `${Teams.name(t)} volta para a base.`) : (novo ? `${Teams.name(t)} continua no degrau ${novo}.` : `${Teams.name(t)} continua na base.`)}`);
      }
      $(".es-exp").innerHTML = `📖 ${esc(q.exp)}`; $(".es-exp").className = "es-exp on";
      Teams.refresh(); paint();
      if (pos[t] >= TOPO) setTimeout(() => fim(t), 1500);
    }
    function proxima() { if (!live || fase !== "revelado") return; Plateia.stop(400); Teams.nextTurn(); novaPergunta(); }

    /* ajudas */
    function ajuda(a) {
      const t = T(); if (!live || fase !== "pergunta" || !ajudas[t][a]) return;
      ajudas[t][a] = 0;
      if (a === "corta") {
        const erradas = ops.map((o, k) => k).filter(k => !ops[k].ok && !cut.has(k)).sort(() => Math.random() - .5).slice(0, 2);
        erradas.forEach(k => cut.add(k)); Fx.tesoura(); flash("✂️ CORTA DUAS", "roxo"); say("✂️ Sobraram duas alternativas!");
        paint();
      } else if (a === "troca") {
        montar(sortear(q.n, q.id)); Sound.whoosh(); flash("🔄 TROCA", "roxo"); say(`🔄 Pergunta nova, do mesmo nível. Valendo <span class="v">${fmt(valor(pos[t] + 1))}</span>`); paint(); startClock();
      } else if (a === "turma") {
        stopClock(true); fase = "votacao"; voteId = `voto-${nq}-${Date.now() % 100000}`; votos = new Map(); maos = [0, 0, 0, 0];
        const n = (Sala.students || []).filter(x => x.online).length;
        Plateia.play("ohhh", .5); flash("🗳️ TURMA!", "roxo");
        say(n ? `🗳️ A turma vota pelo celular! ${n} ${n === 1 ? "celular conectado" : "celulares conectados"}.` : "🗳️ Mãos para cima! Toque nas barras para contar os votos da turma.");
        $(".es-votes").className = "es-votes on"; paint();
      }
    }
    function fecharVotacao() {
      if (fase !== "votacao") return; fase = "pergunta"; voteId = ""; Sound.pop();
      say("🗳️ Votação fechada. Agora a equipe decide!"); paint(); startClock(clock.resto || TEMPO);
    }
    votoAtual = (d, name) => { if (fase !== "votacao" || d.id !== voteId) return; const i = +d.i; if (!(i >= 0 && i < 4) || cut.has(i)) return; votos.set(name, i); Sound.tock(); paintVotos(); };
    function contagem() { const c = maos.slice(); votos.forEach(i => c[i]++); return c; }
    function paintVotos() {
      const v = $(".es-votes"), c = contagem(), tot = c.reduce((a, b) => a + b, 0), mx = Math.max(1, ...c);
      v.innerHTML = c.map((n, k) => `<button class="es-vb${cut.has(k) ? " cut" : ""}" data-k="${k}"><span>${tot ? Math.round(n / tot * 100) + "%" : ""}</span><i style="height:${Math.round(n / mx * 72)}%"></i><b>${LET[k]}</b></button>`).join("");
      v.querySelectorAll(".es-vb").forEach(b => b.onclick = () => { if (fase !== "votacao") return; maos[+b.dataset.k]++; Sound.tock(); paintVotos(); });
    }

    /* início, fim, nova partida */
    function iniciar() { if (live) return; live = true; $(".es-start").className = "es-start"; Sound.unlock(); Sound.boom(); Plateia.play("aplausos", .6); flash("▶ VALENDO!"); novaPergunta(); }
    function fim(t) {
      fase = "fim"; stopClock(); paint();
      const [a, b] = pos, tie = t == null && a === b, w = t != null ? t : a > b ? 0 : 1;
      const end = $(".match-end"); end.className = "match-end on" + (tie ? "" : " w" + w);
      end.innerHTML = `<div class="me-card"><div class="me-trophy">${tie ? "🤝" : "🏆"}</div><div class="me-title">${tie ? "Empate!" : `${esc(Teams.name(w))} venceu!`}</div>
        <div class="me-score"><span class="t0">${esc(Teams.name(0))} <b>${fmt(valor(a))}</b></span> × <span class="t1"><b>${fmt(valor(b))}</b> ${esc(Teams.name(1))}</span></div>
        <div class="me-sub">${t != null ? "Chegou ao cume! 🚩" : `Degraus: ${a} × ${b}`}</div><button class="btn green me-new">🔄 Nova partida</button></div>`;
      end.querySelector(".me-new").onclick = () => { Sound.whoosh(); novaPartida(); };
      setTimeout(() => { Sound.fanfare(); confetti(160); Plateia.play("aplausos-final", .9); Plateia.play("torcida", .8); }, 500);
    }
    function encerrar() { stopClock(); fim(pos[0] === pos[1] ? null : pos[0] > pos[1] ? 0 : 1); if (pos[0] === pos[1]) { /* empate */ } }
    function novaPartida() {
      Plateia.stop(400); stopClock();
      [0, 1].forEach(t => addPoints(t, -valor(pos[t]))); dq = 1;
      pos = [0, 0]; ajudas = [{ turma: 1, corta: 1, troca: 1 }, { turma: 1, corta: 1, troca: 1 }];
      live = false; fase = "espera"; const end = $(".match-end"); end.className = "match-end"; end.innerHTML = "";
      $(".es-start").className = "es-start on"; montar(sortear(1)); say("Toque em ▶ INICIAR para começar."); $(".es-exp").className = "es-exp"; $(".es-votes").className = "es-votes";
      Teams.refresh(); paint();
    }

    /* desenho */
    function paint() {
      setTimeout(phoneSync, 0);
      const t = T(), alvo = Math.min(TOPO, live ? dq : 1), nv = q ? q.n : 1, emJogo = ["pergunta", "votacao", "julgando"].includes(fase);
      $(".es-head").innerHTML = `<span class="tag es-val">Degrau ${alvo} · ${fmt(valor(alvo))}</span><span class="tag">${NIVEL[nv][0]} · ${NIVEL[nv][1]}</span>${q ? `<span class="tag">${esc(q.cat)}</span>` : ""}<span class="tag">🎯 ${esc(Teams.name(t))}${Teams.player(t) ? " · " + esc(Teams.player(t)) : ""}</span>`;
      $(".es-qbox").textContent = !live && fase !== "fim" ? "🏔️ Prontos para a subida?" : q ? q.p : "";
      const mostrar = live || fase === "fim";
      $(".es-ops").innerHTML = ops.map((o, k) => {
        let c = "es-op"; if (cut.has(k)) c += " cut"; if (pick === k) c += " pick";
        if (fase === "revelado" || fase === "fim") { if (o.ok) c += " ok"; else if (pick === k) c += " bad"; }
        return `<button class="${c}" data-k="${k}" ${fase !== "pergunta" || cut.has(k) ? "disabled" : ""}><b>${LET[k]}</b><span>${mostrar ? esc(o.t) : "…"}</span></button>`;
      }).join("");
      box.querySelectorAll(".es-op").forEach(b => b.onclick = () => responder(+b.dataset.k));
      box.querySelectorAll(".es-aj").forEach(b => { b.disabled = !live || fase !== "pergunta" || !ajudas[t][b.dataset.a]; });
      if (fase === "votacao") paintVotos();
      bVoteEnd.style.display = fase === "votacao" ? "" : "none";
      bNext.style.display = fase === "revelado" && pos[t] < TOPO ? "" : "none";
      $(".tans").textContent = q ? "Resposta: " + LET[ops.findIndex(o => o.ok)] + ") " + q.certa : "";
      /* escada */
      $(".es-ladder").innerHTML = DEGRAUS.map((v, k) => k + 1).reverse().map(d =>
        `<div class="es-rung${SEGUROS.includes(d) ? " safe" : ""}${d === TOPO ? " top" : ""}${emJogo && d === alvo ? " alvo" : ""}"><span class="n">${d}</span><span class="v">${d === TOPO ? "🚩 " : ""}${fmt(valor(d))}</span>
          <span class="es-tok t0${pos[0] === d ? " on" : ""}">A</span><span class="es-tok t1${pos[1] === d ? " on" : ""}">B</span></div>`).join("") +
        `<div class="es-floor">⛺ base${pos[0] === 0 ? ` <span class="es-tok t0 on">A</span>` : ""}${pos[1] === 0 ? ` <span class="es-tok t1 on">B</span>` : ""}</div>`;
      /* ajudas nos painéis das equipes */
      [pA, pB].forEach((p, k) => { let a = p.querySelector(".es-ajs"); if (!a) { a = h("div", "es-ajs"); p.appendChild(a); } a.innerHTML = `<span class="${ajudas[k].turma ? "" : "off"}" title="Turma">🗳️</span><span class="${ajudas[k].corta ? "" : "off"}" title="Corta duas">✂️</span><span class="${ajudas[k].troca ? "" : "off"}" title="Troca">🔄</span>`; });
    }
    Teams.onChange(() => { paint(); });

    /* teclado: A–D ou 1–4 respondem; Enter = iniciar / próxima */
    document.addEventListener("keydown", e => {
      const sl = el.closest(".slide"); if (!sl || !sl.classList.contains("on") || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = "ABCD1234".indexOf(e.key.toUpperCase());
      if (k >= 0) { e.preventDefault(); responder(k % 4); }
      else if (e.key === "Enter") { e.preventDefault(); if (!live) iniciar(); else if (fase === "revelado") { Sound.whoosh(); proxima(); } else if (fase === "votacao") fecharVotacao(); }
    });

    /* celular: o aluno da vez responde; na votação, todos votam */
    s._phone = () => {
      if (!q) return null;
      if (fase === "votacao") return { kind: "vote", id: voteId, title: "🗳️ Ajude a " + Teams.name(T()), q: q.p, o: ops.map((o, k) => ({ t: LET[k] + ") " + o.t, off: cut.has(k) })) };
      const p = phoneTurn(); if (!p) return null;
      const id = `esc-${nq}-${cut.size}-${fase}`;
      if (!live || fase !== "pergunta") return { kind: "wait", id, title: s.title, turn: p, note: !live ? "⏳ Aguarde: o professor vai iniciar." : fase === "julgando" ? "🥁 Será que acertou?" : fase === "fim" ? "Fim de jogo!" : "Olhe para a tela!" };
      return { kind: "choice", id, only: p, title: `Degrau ${pos[T()] + 1} · ${fmt(valor(pos[T()] + 1))}`, n: `${q.cat} · ${NIVEL[q.n][0]}`, q: q.p, o: ops.map((o, k) => ({ t: LET[k] + ") " + o.t, off: cut.has(k) })) };
    };
    s._pick = i => responder(+i);

    montar(sortear(1)); say("Toque em ▶ INICIAR para começar."); paint();
    el.appendChild(h("p", "tip", "Toque nas alternativas ou use o teclado (A, B, C, D ou 1–4; Enter = iniciar / próxima pergunta). Acampamentos seguros ⛺ nos degraus 3, 6 e 9. O botão ✔ Respostas mostra a resposta só para o professor."));
  }

  /* ---------- banco de perguntas (consulta do professor) ---------- */
  function R_banco(s, el) {
    header(s, el, "Perguntas");
    const tools = h("div", "bq-tools"), list = h("div", "bq-list");
    const cats = [...new Set(BANCO.map(x => x.cat))];
    tools.innerHTML = `<input type="search" placeholder="Buscar pergunta ou resposta…"><select><option value="">Todas as categorias</option>${cats.map(c => `<option>${esc(c)}</option>`).join("")}</select>
      <select><option value="0">Todos os níveis</option>${[1, 2, 3, 4].map(n => `<option value="${n}">${NIVEL[n][0]} · ${NIVEL[n][1]}</option>`).join("")}</select><span class="tag"></span>`;
    el.append(tools, list);
    const [qi, sc, sn] = tools.querySelectorAll("input,select"), count = tools.querySelector(".tag");
    const n0 = t => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    function paint() {
      const t = n0(qi.value.trim()), c = sc.value, n = +sn.value;
      const r = BANCO.filter(x => (!c || x.cat === c) && (!n || x.n === n) && (!t || n0(x.p + " " + x.certa + " " + x.exp).includes(t)));
      count.textContent = `${r.length} de ${BANCO.length} perguntas`;
      list.innerHTML = r.map(x => `<div class="bq-e n${x.n}"><span class="m">${NIVEL[x.n][0]} · ${esc(x.cat)}</span><b>${esc(x.p)}</b><span class="ok">✔ ${esc(x.certa)}</span><p>✖ ${x.erradas.map(esc).join(" · ")}<br>📖 ${esc(x.exp)}</p></div>`).join("");
    }
    qi.addEventListener("keydown", e => e.stopPropagation());
    qi.oninput = sc.onchange = sn.onchange = paint; paint();
  }

  window.TIPOS_EXTRA = Object.assign(window.TIPOS_EXTRA || {}, { escada: R_escada, banco: R_banco });
})();
