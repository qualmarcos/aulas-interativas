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
   • RITMO DE PROGRAMA DE AUDITÓRIO: relógio por jogada (10, 15 ou 20 s; ou sem tempo). Acabou o tempo: buzina e passa a vez.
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
  const CORES = ["#1f8f4e", "#145da1", "#c26a00", "#6b4598", "#a6462d", "#0d7c8c", "#b8860b", "#c2185b"];
  const segCor = (v, i) => v === "PERDE" ? "#151515" : v === "PASSA" ? "#eef2f4" : CORES[i % CORES.length];
  const segTxt = v => v === "PERDE" ? ["PERDE", "TUDO"] : ["PASSA", "A VEZ"];

  function R_letras(s, el) {
    header(s, el, "Jogo");
    const keyR = PFX + "rodadas", keyD = PFX + "dif";
    const keyT = PFX + "tempo";
    let ROUNDS = 5, dif = 0, cat = "Todas", TEMPO = 15;
    try { ROUNDS = +localStorage.getItem(keyR) || 5; dif = +localStorage.getItem(keyD) || 0; const t = localStorage.getItem(keyT); if (t !== null) TEMPO = +t; } catch (e) {}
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
    top.append(sel, difBox, cnt); el.appendChild(top);
    const tools = Teams.tools(), rsel = h("span", "rounds-sel");
    function paintRounds() {
      rsel.innerHTML = `<b>Rodadas:</b> ` + [3, 5, 7, 10].map(n => `<button class="chip${n === ROUNDS ? " sel" : ""}" data-n="${n}">${n}</button>`).join("");
      rsel.querySelectorAll("button").forEach(b => b.onclick = () => { ROUNDS = +b.dataset.n; try { localStorage.setItem(keyR, ROUNDS); } catch (e) {} Sound.tock(); paintRounds(); newMatch(); });
    }
    const tsel = h("span", "rounds-sel");
    function paintTempo() {
      tsel.innerHTML = `<b>⏱ Tempo por jogada:</b> ` + [[0, "Sem"], [10, "10 s"], [15, "15 s"], [20, "20 s"]].map(([n, t]) => `<button class="chip${n === TEMPO ? " sel" : ""}" data-n="${n}">${t}</button>`).join("");
      tsel.querySelectorAll("button").forEach(b => b.onclick = () => { TEMPO = +b.dataset.n; try { localStorage.setItem(keyT, TEMPO); } catch (e) {} Sound.tock(); paintTempo(); if (cur) startClock(); });
    }
    const bNew = h("button", "btn ghost", "🔄 Nova partida"); bNew.onclick = () => { Sound.whoosh(); newMatch(); };
    paintRounds(); paintDif(); paintCount(); paintTempo(); tools.append(rsel, tsel, bNew); el.appendChild(tools);

    const arena = h("div", "hang-arena"), box = h("div", "card gl-card");
    const opt = { turn: true, score: t => match.pts[t], label: "pontos na partida" };
    arena.append(Teams.panel(0, opt), box, Teams.panel(1, opt)); el.appendChild(arena);
    box.innerHTML = `<div class="gl-head"><div class="gl-round"></div><span class="tag gl-cat"></span><span class="tag gl-dif"></span><span class="tag gl-len"></span></div>
      <div class="gl-board"></div><div class="gl-hint"></div>
      <div class="gl-play"><div class="gl-wheelbox"><div class="gl-wheel"><div class="gl-pointer"></div><canvas width="660" height="660"></canvas><div class="gl-hubval"></div></div><button class="btn green gl-spin">🎡 Girar a roda</button></div>
      <div class="gl-ctrl"><div class="gl-turn"></div><div class="gl-clock off"><i></i><b></b></div><div class="gl-pots"></div><div class="gl-status"></div><div class="gl-note"></div><div class="gl-keys"></div>
      <div class="row gl-actions"></div><div class="gl-solve"></div><div class="fb"></div><div class="gl-def"></div><div class="tans"></div></div></div>
      <div class="match-end"></div><div class="gl-flash"></div>`;
    const $ = q => box.querySelector(q), cv = $("canvas"), ctx = cv.getContext("2d"), keys = $(".gl-keys");
    ABC.forEach(L => { const b = h("button", VOG.has(L) ? "v" : null, L); b.dataset.l = L; b.onclick = () => guess(L); keys.appendChild(b); });
    const bSpin = $(".gl-spin"); bSpin.onclick = spin;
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
    let judging = false;
    function flash(txt, cls = "") { const f = $(".gl-flash"); f.className = "gl-flash"; f.innerHTML = txt; void f.offsetWidth; f.className = "gl-flash go " + cls; }
    /* relógio por jogada (pausa quando o slide não está à vista) */
    const clock = { end: 0, t: null, last: -1, prev: 0 };
    const visivel = () => { const sl = el.closest(".slide"); return !sl || sl.classList.contains("on"); };
    function stopClock() { clearInterval(clock.t); clock.t = null; paintClock(); }
    function startClock() {
      clearInterval(clock.t); clock.t = null; clock.last = -1;
      if (TEMPO && cur && !over && !match.done && !spinning && !judging) { clock.end = performance.now() + TEMPO * 1000; clock.prev = performance.now(); clock.t = setInterval(tickClock, 100); }
      paintClock();
    }
    function paintClock(left) {
      const c = $(".gl-clock"); if (!c) return;
      if (!clock.t) { c.className = "gl-clock off"; return; }
      const l = left == null ? TEMPO : left, k = l / TEMPO;
      c.className = "gl-clock" + (l <= 5 ? " low" : k <= .5 ? " mid" : ""); c.querySelector("i").style.width = (k * 100) + "%"; c.querySelector("b").textContent = Math.ceil(l) + " s";
    }
    function tickClock() {
      const now = performance.now(); if (!visivel() || document.hidden) clock.end += now - clock.prev; clock.prev = now;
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
        ctx.save(); ctx.rotate(a0 + a / 2); ctx.textAlign = "right"; ctx.fillStyle = v === "PASSA" ? "#1d3557" : "#fff";
        if (typeof v === "number") { ctx.font = "900 40px Nunito, sans-serif"; ctx.fillText(v, R - 18, 14); }
        else { ctx.font = "900 23px Nunito, sans-serif"; const [l1, l2] = segTxt(v); ctx.fillText(l1, R - 16, -4); ctx.fillText(l2, R - 16, 22); }
        ctx.restore();
      });
      ctx.beginPath(); ctx.arc(0, 0, R, 0, 2 * Math.PI); ctx.lineWidth = 10; ctx.strokeStyle = "#0b3d2c"; ctx.stroke();
      for (let i = 0; i < n; i++) { const ang = rot + i * a - Math.PI / 2 - a / 2; ctx.beginPath(); ctx.arc(Math.cos(ang) * (R - 2), Math.sin(ang) * (R - 2), 6, 0, 2 * Math.PI); ctx.fillStyle = "#f4d35e"; ctx.fill(); }
      ctx.restore();
    }
    const segAt = r => { const n = SEG.length, a = 2 * Math.PI / n; let x = (-r) % (2 * Math.PI); if (x < 0) x += 2 * Math.PI; return Math.round(x / a) % n; };
    function spin() {
      if (phase !== "acao" || over || spinning || match.done) return;
      if (!faltam(x => !VOG.has(x))) return say("Não há mais consoantes: compre uma vogal ou resolva.");
      spinning = true; spins++; stopClock(); Sound.whoosh(); paint();
      const from = rot, dist = 2 * Math.PI * (2.5 + Math.random() * 1.5) + Math.random() * 2 * Math.PI, dur = 2500, t0 = performance.now();
      let last = segAt(from);
      (function step(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); rot = from + dist * e; draw();
        const sg = segAt(rot); if (sg !== last) { last = sg; Sound.tick(1 + (1 - k) * .4); }
        if (k < 1) requestAnimationFrame(step); else { spinning = false; land(SEG[segAt(rot)]); }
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
      Teams.nextTurn(); lastTurn = T(); phase = "acao"; val = 0;
      say(`${msg} Agora é a vez de <b>${Teams.name(T())}</b>.`, "bad"); paint(); startClock();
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
      stopClock(); const sv = $(".gl-solve"); sv.className = "gl-solve on";
      sv.innerHTML = `<b>🗣️ ${Teams.name(T())} resolve:</b><input type="text" placeholder="Diga em voz alta ou digite…" autocomplete="off"><button class="btn green" data-r="1">✔ Acertou</button><button class="btn red" data-r="0">✖ Errou</button><button class="btn ghost" data-r="x">Cancelar</button>`;
      const inp = sv.querySelector("input"); inp.focus();
      const check = () => { const a = norm(inp.value).replace(/[^A-Z]/g, ""), b = norm(cur.w).replace(/[^A-Z]/g, ""); if (a) judgeSolve(a === b); };
      inp.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") check(); if (e.key === "Escape") closeSolve(); });
      sv.querySelectorAll("button").forEach(b => b.onclick = () => b.dataset.r === "x" ? (closeSolve(), startClock()) : judgeSolve(b.dataset.r === "1"));
    }
    function closeSolve() { const sv = $(".gl-solve"); sv.className = "gl-solve"; sv.innerHTML = ""; }
    function shake() { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); }
    /* veredito com tambor, como nos programas de auditório */
    function judgeSolve(ok) {
      if (judging) return; closeSolve(); stopClock(); judging = true; paint();
      say("🥁 Será que é isso mesmo?…"); box.classList.add("tense"); Sound.drumroll(1.3);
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
      setTimeout(phoneSync, 0);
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
      bSpin.disabled = !acao || !faltam(x => !VOG.has(x));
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
      const end = $(".match-end"); end.className = "match-end"; end.innerHTML = ""; over = false; cur = null; Teams.refresh(); next(true);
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
      lastTurn = T(); say(`${Teams.name(T())} começa: gire a roda!`); paint(); startClock();
    }
    /* teclado: letras; espaço = girar; Enter = próxima rodada */
    document.addEventListener("keydown", e => {
      const sl = el.closest(".slide"); if (!sl || !sl.classList.contains("on") || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      const L = norm(e.key);
      if (/^[A-Z]$/.test(L)) { e.preventDefault(); guess(L); }
      else if (e.key === " ") { e.preventDefault(); spin(); }
      else if (e.key === "Enter" && over && !match.done && match.played < ROUNDS) { Sound.whoosh(); next(); }
      else if (e.key === "Enter" && !over && phase === "acao") { e.preventDefault(); openSolve(); }
    });
    let lastTurn = null;
    Teams.onChange(() => { if (!cur) return; if (T() !== lastTurn && lastTurn !== null && !over) { lastTurn = T(); if (!spinning && !judging) { phase = "acao"; val = 0; } startClock(); } paint(); });
    /* celular: o aluno da vez escolhe a letra */
    s._phone = () => {
      if (!cur) return null; const p = phoneTurn(); if (!p) return null;
      const id = `gira-${match.played}-${spins}-${called.size}-${phase}`;
      if (over || match.done || (phase !== "consoante" && phase !== "vogal"))
        return { kind: "wait", id, title: s.title, turn: p, note: over ? "A palavra era: " + cur.w : phase === "acao" ? "Gire a roda na tela!" : "" };
      return { kind: "letters", id, only: p, title: phase === "vogal" ? "Escolha uma vogal" : `Vale ${val} por letra: escolha uma consoante`, cat: `${cur.i} ${cur.c}`,
        mask: [...cur.w].map(c => !isL(c) ? c : called.has(norm(c)) ? c : "_"), used: [...called], wrong, lives: 0,
        off: ABC.filter(L => phase === "vogal" ? !VOG.has(L) : VOG.has(L)) };
    };
    s._pick = L => { if (/^[A-Z]$/.test(String(L))) guess(String(L)); };
    draw(); match.start = T(); next(true);
    el.appendChild(h("p", "tip", "Toque nas letras ou use o teclado (espaço = girar a roda · Enter = resolver / próxima rodada). ⏱ O relógio corre a cada jogada; acabou o tempo, passa a vez. Os acentos e o Ç aparecem sozinhos (A revela Á, Ã, Â; C revela Ç). O botão ✔ Respostas mostra a palavra só para o professor."));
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
