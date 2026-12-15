"use strict";
/* The Alchemist's Greenhouse — spot-the-difference game logic.
   Two canvases paint the same scene; variant 1 carries the differences.
   Click either panel (or drive the keyboard crosshair) to mark a find. */
(() => {
  const $ = (id) => document.getElementById(id);
  const canvases = [$("canvas-a"), $("canvas-b")];
  const ctxs = canvases.map((cv) => cv.getContext("2d"));
  const SCALE = 1.5; /* 600x470 logical space on 900x705 canvases */

  const state = {
    level: 0, found: new Set(), score: 0, combo: 1, bestCombo: 1,
    timeLeft: 180, playing: false, paused: false, over: false,
    hints: 3, wrong: 0, startedAt: 0,
    cross: { panel: 0, x: 300, y: 235, visible: false },
    marks: [], /* transient wrong-click crosses {panel,x,y,until} */
    hintRing: null, /* {x,y,until} */
    ripples: [], /* correct-find rings {x,y,at} */
    muted: false, shot: false,
  };

  /* ---------- sound: tiny WebAudio synth, no assets ---------- */
  let audio = null, ambience = null;
  function ensureAudio() {
    if (audio || state.muted) return;
    try {
      audio = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) { audio = null; }
  }
  function tone(freq, dur, type = "sine", gain = 0.16, delay = 0, slide = 0) {
    if (!audio || state.muted) return;
    const t0 = audio.currentTime + delay;
    const osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(audio.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  const sfx = {
    found(combo) {
      const base = 660 + Math.min(combo, 8) * 60;
      tone(base, 0.22, "sine", 0.18); tone(base * 1.5, 0.3, "sine", 0.14, 0.07);
      tone(base * 2, 0.36, "triangle", 0.1, 0.14);
    },
    wrong() { tone(190, 0.28, "sawtooth", 0.07, 0, -90); tone(140, 0.32, "square", 0.045, 0.03, -50); },
    hint() { tone(1180, 0.4, "sine", 0.1); tone(1560, 0.5, "sine", 0.08, 0.12); },
    click() { tone(520, 0.08, "triangle", 0.08); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.55, "triangle", 0.15, i * 0.13)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.5, "sine", 0.13, i * 0.16)); },
  };
  function startAmbience() {
    if (!audio || ambience || state.muted) return;
    const g = audio.createGain(); g.gain.value = 0.028; g.connect(audio.destination);
    const oscs = [196, 294, 392].map((f, i) => {
      const o = audio.createOscillator(); o.type = "sine"; o.frequency.value = f;
      const og = audio.createGain(); og.gain.value = i === 0 ? 1 : 0.45;
      const lfo = audio.createOscillator(); lfo.frequency.value = 0.07 + i * 0.045;
      const lg = audio.createGain(); lg.gain.value = 0.16;
      lfo.connect(lg).connect(og.gain);
      o.connect(og).connect(g); o.start(); lfo.start();
      return o;
    });
    ambience = { g, oscs };
  }
  function stopAmbience() {
    if (!ambience) return;
    ambience.oscs.forEach((o) => { try { o.stop(); } catch (e) { /* already stopped */ } });
    ambience = null;
  }

  /* ---------- HUD ---------- */
  const scene = () => SCENES[state.level];
  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function say(text, kind = "") {
    const m = $("message"); m.textContent = text; m.className = kind;
  }
  function refreshHud(pop = false) {
    const total = scene().diffs.length, found = state.found.size;
    $("scene-name").textContent = scene().name + " — " + scene().sub;
    $("counter-big").textContent = (total - found) + " LEFT";
    $("counter-sub").textContent = "FOUND " + found + " OF " + total;
    $("score").textContent = state.score;
    $("combo").textContent = "×" + state.combo;
    $("timer").textContent = fmtTime(state.timeLeft);
    $("timer").parentElement.classList.toggle("danger", state.timeLeft <= 30 && state.playing);
    $("btn-hint").textContent = "Hint (" + state.hints + ")";
    $("btn-hint").disabled = state.hints <= 0 || !state.playing;
    $("btn-pause").textContent = state.paused ? "Resume" : "Pause";
    $("btn-mute").textContent = state.muted ? "Sound Off" : "Sound On";
    const dots = $("dots");
    if (dots.children.length !== total) {
      dots.innerHTML = "";
      for (let i = 0; i < total; i++) dots.appendChild(document.createElement("i"));
    }
    [...dots.children].forEach((d, i) => d.classList.toggle("found", state.found.has(i)));
    if (pop) {
      const c = $("counter");
      c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop");
    }
  }

  /* ---------- rendering ---------- */
  function drawMarkers(c, now) {
    for (const i of state.found) {
      const d = scene().diffs[i];
      const pulse = 1 + Math.sin(now / 380 + i) * 0.045;
      c.save();
      AG.glow(c, d.x, d.y, d.r * 1.5, "rgba(90,255,180,A)", 0.30);
      AG.circ(c, d.x, d.y, d.r * pulse);
      AG.stroke(c, "rgba(10,60,40,0.85)", 7);
      AG.circ(c, d.x, d.y, d.r * pulse);
      AG.stroke(c, "#5df0ae", 4);
      AG.circ(c, d.x, d.y, d.r * pulse - 5);
      AG.stroke(c, "rgba(255,255,255,0.75)", 1.8);
      /* check badge at the top-right of the ring */
      const bx = d.x + d.r * 0.72, by = d.y - d.r * 0.72;
      AG.circ(c, bx, by, 13); AG.fill(c, "#17a86e"); AG.stroke(c, "#eafff3", 2.6);
      c.beginPath(); c.moveTo(bx - 6, by + 0.5); c.lineTo(bx - 1.6, by + 5.4); c.lineTo(bx + 6.4, by - 5.4);
      AG.stroke(c, "#ffffff", 3.6);
      c.restore();
    }
    for (const rip of state.ripples) {
      const age = (now - rip.at) / 650;
      if (age >= 1) continue;
      AG.circ(c, rip.x, rip.y, 14 + age * 66);
      AG.stroke(c, `rgba(140,255,200,${0.75 * (1 - age)})`, 4.5 * (1 - age) + 1);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + age;
        AG.sparkle(c, rip.x + Math.cos(a) * (20 + age * 52), rip.y + Math.sin(a) * (20 + age * 52),
                   7 * (1 - age) + 2, "rgba(255,240,190,0.9)", 1 - age);
      }
    }
    if (state.hintRing && now < state.hintRing.until) {
      const h = state.hintRing, age = 1 - (h.until - now) / 2600;
      const rad = 58 - Math.sin(Math.min(1, age * 1.6) * Math.PI * 0.5) * 22
        + Math.sin(now / 160) * 3;
      AG.circ(c, h.x, h.y, rad); AG.stroke(c, "rgba(60,40,4,0.8)", 7);
      AG.circ(c, h.x, h.y, rad); AG.stroke(c, "#ffd968", 4.2);
      AG.sparkle(c, h.x, h.y - rad - 8, 10, "#ffeec0");
    }
  }
  function drawPanel(panel, now, t) {
    const c = ctxs[panel];
    c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    scene().paint(c, panel, t);
    drawMarkers(c, now);
    for (const m of state.marks) {
      if (m.panel !== panel || now > m.until) continue;
      const fade = Math.min(1, (m.until - now) / 350);
      c.save(); c.globalAlpha = fade;
      AG.circ(c, m.x, m.y, 19); AG.fill(c, "rgba(120,16,16,0.55)");
      AG.circ(c, m.x, m.y, 19); AG.stroke(c, "#ff7a5e", 3.6);
      c.beginPath();
      c.moveTo(m.x - 9, m.y - 9); c.lineTo(m.x + 9, m.y + 9);
      c.moveTo(m.x + 9, m.y - 9); c.lineTo(m.x - 9, m.y + 9);
      AG.stroke(c, "#ffd8cc", 4.6);
      c.restore();
    }
    if (state.cross.visible && state.cross.panel === panel && state.playing && !state.paused) {
      const { x, y } = state.cross;
      c.save();
      AG.circ(c, x, y, 21); AG.stroke(c, "rgba(20,30,20,0.85)", 6.4);
      AG.circ(c, x, y, 21); AG.stroke(c, "#ffeec0", 3.4);
      c.beginPath();
      c.moveTo(x - 30, y); c.lineTo(x - 12, y); c.moveTo(x + 12, y); c.lineTo(x + 30, y);
      c.moveTo(x, y - 30); c.lineTo(x, y - 12); c.moveTo(x, y + 12); c.lineTo(x, y + 30);
      AG.stroke(c, "#ffeec0", 3);
      AG.circ(c, x, y, 2.6); AG.fill(c, "#ffeec0");
      c.restore();
    }
    if (state.paused || (state.over && !state.playing)) {
      c.fillStyle = "rgba(6,16,20,0.45)"; c.fillRect(0, 0, AG.W, AG.H);
    }
  }
  let lastTick = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastTick) / 1000);
    lastTick = now;
    if (state.playing && !state.paused && !state.shot) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; endGame(false); }
      if (Math.ceil(state.timeLeft) !== Math.ceil(state.timeLeft + dt)) refreshHud();
    }
    const t = state.shot ? 2.4 : now / 1000;
    drawPanel(0, now, t);
    drawPanel(1, now, t);
    state.marks = state.marks.filter((m) => now < m.until + 60);
    state.ripples = state.ripples.filter((r) => now - r.at < 700);
    requestAnimationFrame(frame);
  }

  /* ---------- game flow ---------- */
  function startLevel(level) {
    state.level = level;
    state.found = new Set();
    state.combo = 1; state.bestCombo = 1; state.wrong = 0;
    state.hints = 3; state.timeLeft = scene().seconds;
    state.playing = true; state.paused = false; state.over = false;
    state.marks = []; state.hintRing = null; state.ripples = [];
    state.cross = { panel: 0, x: 300, y: 235, visible: false };
    hideOverlay();
    say("Find " + scene().diffs.length + " differences. Click either picture — wrong clicks cost 5 seconds.");
    refreshHud(true);
  }
  function endGame(won) {
    state.playing = false; state.over = true;
    stopAmbience();
    if (won) {
      const timeBonus = Math.round(state.timeLeft) * 10;
      state.score += timeBonus;
      sfx.win();
      const stars = state.wrong === 0 && state.hints === 3 ? 3
        : state.wrong <= 3 ? 2 : 1;
      showOverlay(`
        <h2>Every secret found!</h2>
        <div class="stars">${"★".repeat(stars)}<span class="dim">${"★".repeat(3 - stars)}</span></div>
        <p class="sub">${scene().name} solved with ${fmtTime(state.timeLeft)} to spare.<br>
        Time bonus +${timeBonus} &middot; best combo ×${state.bestCombo} &middot; score ${state.score}</p>
        ${state.level < SCENES.length - 1
          ? '<button class="big-btn gold" data-act="next">Next scene</button>' : ""}
        <button class="big-btn" data-act="replay">Play again</button>
        <button class="big-btn" data-act="levels">All scenes</button>`);
      say("Scene complete — beautifully spotted.", "good");
    } else {
      sfx.lose();
      showOverlay(`
        <h2>The candles guttered out…</h2>
        <p class="sub">You found ${state.found.size} of ${scene().diffs.length} differences in
        ${scene().name}. The greenhouse keeps its secrets a little longer.</p>
        <button class="big-btn gold" data-act="replay">Try again</button>
        <button class="big-btn" data-act="levels">All scenes</button>`);
      say("Time is up — the remaining differences stay hidden.", "bad");
    }
    refreshHud();
  }
  function mark(panel, x, y) {
    if (!state.playing || state.paused) return;
    ensureAudio(); startAmbience();
    const diffs = scene().diffs;
    let best = -1, bestDist = Infinity;
    diffs.forEach((d, i) => {
      if (state.found.has(i)) return;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r + 12 && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best >= 0) {
      state.found.add(best);
      const gained = 100 * state.combo;
      state.score += gained;
      state.combo = Math.min(9, state.combo + 1);
      state.bestCombo = Math.max(state.bestCombo, state.combo);
      state.ripples.push({ x: diffs[best].x, y: diffs[best].y, at: performance.now() });
      sfx.found(state.combo);
      const left = diffs.length - state.found.size;
      say(diffs[best].label + ". +" + gained + (left ? " — " + left + " to go." : ""), "good");
      refreshHud(true);
      if (left === 0) setTimeout(() => endGame(true), 650);
    } else {
      state.wrong++;
      state.combo = 1;
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      state.marks.push({ panel, x, y, until: performance.now() + 1100 });
      sfx.wrong();
      const stage = $("stage");
      stage.classList.remove("shake"); void stage.offsetWidth; stage.classList.add("shake");
      say("Nothing there — 5 seconds lost. Combo reset.", "bad");
      refreshHud();
      if (state.timeLeft <= 0) endGame(false);
    }
  }
  function useHint() {
    if (!state.playing || state.paused || state.hints <= 0) return;
    ensureAudio();
    const remaining = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
    if (!remaining.length) return;
    const i = remaining[Math.floor(Math.random() * remaining.length)];
    const d = scene().diffs[i];
    state.hints--;
    state.score = Math.max(0, state.score - 50);
    state.hintRing = { x: d.x, y: d.y, until: performance.now() + 2600 };
    sfx.hint();
    say("The alchemist's candle flickers near a secret… (−50)", "");
    refreshHud();
  }
  function togglePause(force) {
    if (!state.playing) return;
    state.paused = force !== undefined ? force : !state.paused;
    if (state.paused) {
      showOverlay(`
        <h2>Paused</h2>
        <p class="sub">The greenhouse holds its breath.<br>
        ${scene().diffs.length - state.found.size} differences remain in ${scene().name}.</p>
        <button class="big-btn gold" data-act="resume">Keep looking</button>
        <button class="big-btn" data-act="replay">Restart scene</button>
        <button class="big-btn" data-act="levels">All scenes</button>`);
    } else hideOverlay();
    refreshHud();
  }

  /* ---------- overlays / level select ---------- */
  function showOverlay(html) {
    $("overlay-card").innerHTML = html;
    $("overlay").hidden = false;
    $("overlay-card").querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureAudio(); sfx.click();
        const act = btn.dataset.act;
        if (act === "next") startLevel(Math.min(SCENES.length - 1, state.level + 1));
        else if (act === "replay") startLevel(state.level);
        else if (act === "levels") showLevels();
        else if (act === "resume") togglePause(false);
        else if (act.startsWith("level-")) startLevel(Number(act.slice(6)));
      });
    });
  }
  function hideOverlay() { $("overlay").hidden = true; }
  function showLevels() {
    state.playing = false; state.paused = false;
    const cards = SCENES.map((s, i) => `
      <button class="level-card" data-act="level-${i}">
        <b>${i + 1}. ${s.name}</b><span>${s.sub}</span>
        <em>${s.diffs.length} differences &middot; ${fmtTime(s.seconds)}</em>
      </button>`).join("");
    showOverlay(`
      <h2>The Alchemist's Greenhouse</h2>
      <p class="sub">Four painted rooms, each with a mirror twin hiding
      nine small betrayals. Spot them all before the candles burn down.</p>
      <div class="level-grid">${cards}</div>`);
    refreshHud();
  }

  /* ---------- input ---------- */
  canvases.forEach((cv, panel) => {
    cv.addEventListener("pointerdown", (e) => {
      const rect = cv.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * AG.W;
      const y = (e.clientY - rect.top) / rect.height * AG.H;
      state.cross = { panel, x, y, visible: false };
      mark(panel, x, y);
    });
  });
  $("btn-hint").addEventListener("click", useHint);
  $("btn-pause").addEventListener("click", () => { ensureAudio(); sfx.click(); togglePause(); });
  $("btn-restart").addEventListener("click", () => { ensureAudio(); sfx.click(); startLevel(state.level); });
  $("btn-levels").addEventListener("click", () => { ensureAudio(); sfx.click(); showLevels(); });
  $("btn-mute").addEventListener("click", () => {
    state.muted = !state.muted;
    if (state.muted) stopAmbience();
    else { ensureAudio(); startAmbience(); }
    refreshHud();
  });

  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    const step = e.shiftKey ? 42 : 17;
    const move = (dx, dy) => {
      state.cross.visible = true;
      state.cross.x = Math.max(8, Math.min(AG.W - 8, state.cross.x + dx));
      state.cross.y = Math.max(8, Math.min(AG.H - 8, state.cross.y + dy));
      e.preventDefault();
    };
    if (key === "arrowleft" || key === "a") move(-step, 0);
    else if (key === "arrowright" || key === "d") move(step, 0);
    else if (key === "arrowup" || key === "w") move(0, -step);
    else if (key === "arrowdown" || key === "s") move(0, step);
    else if (key === "tab" || key === "q" || key === "e") {
      state.cross.panel = 1 - state.cross.panel;
      state.cross.visible = true;
      say("Crosshair on panel " + (state.cross.panel === 0 ? "A — the original." : "B — the mirror twin."));
      e.preventDefault();
    } else if (key === "enter" || key === " ") {
      state.cross.visible = true;
      mark(state.cross.panel, state.cross.x, state.cross.y);
      e.preventDefault();
    } else if (key === "h") useHint();
    else if (key === "p" || key === "escape") togglePause();
    else if (key === "r") startLevel(state.level);
    else if (key === "l") showLevels();
    else if (key === "m") $("btn-mute").click();
  });

  /* fit the 1280x720 stage into smaller windows without scrolling */
  function fit() {
    const s = Math.min(1, window.innerWidth / 1280, window.innerHeight / 720);
    $("app").style.transform = s < 1 ? `scale(${s})` : "";
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- screenshot staging: ?shot=1..4 ---------- */
  const params = new URLSearchParams(location.search);
  const shot = Number(params.get("shot") || 0);
  if (shot >= 1 && shot <= SCENES.length) {
    state.shot = true;
    startLevel(shot - 1);
    /* a believable mid-game moment: three found, six still hiding,
       spread across each scene so the markers read clearly */
    const staged = [[0, 1, 7], [0, 3, 5], [1, 2, 8], [0, 3, 6]][shot - 1];
    staged.forEach((i) => state.found.add(i));
    state.score = 100 + 200 + 300;
    state.combo = 4; state.bestCombo = 4;
    state.timeLeft = 137;
    state.hintRing = null;
    say(scene().diffs[staged[2]].label + ". +300 — 6 to go.", "good");
    refreshHud();
  } else {
    startLevel(0);
    showLevels();
    state.playing = false;
    refreshHud();
  }
  requestAnimationFrame(frame);

  /* exposed for local sanity checks */
  window.__greenhouse = { state, SCENES, startLevel, mark };
})();
