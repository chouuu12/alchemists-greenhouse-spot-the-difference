"use strict";
/* Scenes 3-4 of The Alchemist's Greenhouse (see scenes-a.js for the contract). */

/* ================= 3. Aquarium Conservatory ================= */
function fish(c, x, y, len, body, fin, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip, 1);
  c.beginPath(); /* tail */
  c.moveTo(-len * 0.42, 0); c.lineTo(-len * 0.72, -len * 0.3);
  c.quadraticCurveTo(-len * 0.6, 0, -len * 0.72, len * 0.3);
  c.closePath(); AG.fill(c, fin);
  AG.ell(c, 0, 0, len * 0.52, len * 0.3);
  AG.fill(c, AG.vgrad(c, -len * 0.3, len * 0.3, [[0, body], [1, fin]]));
  c.beginPath(); /* dorsal fin */
  c.moveTo(-len * 0.18, -len * 0.24);
  c.quadraticCurveTo(len * 0.05, -len * 0.52, len * 0.3, -len * 0.2);
  c.closePath(); AG.fill(c, fin);
  AG.ell(c, len * 0.08, len * 0.1, len * 0.2, len * 0.12, 0.6); AG.fill(c, fin);
  c.beginPath(); c.arc(len * 0.22, 0, len * 0.2, -1.1, 1.1);
  AG.stroke(c, "rgba(0,0,0,0.28)", 2);
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.arc(-len * 0.05 - i * len * 0.14, 0, len * 0.17, -1.15, 1.15);
    AG.stroke(c, "rgba(255,255,255,0.30)", 2.2);
  }
  AG.circ(c, len * 0.34, -len * 0.08, len * 0.075); AG.fill(c, "#fff");
  AG.circ(c, len * 0.36, -len * 0.08, len * 0.042); AG.fill(c, "#12222e");
  c.restore();
}
function coralBranch(c, x, y, h, col, dark, r) {
  c.save(); c.translate(x, y);
  const branch = (bx, by, len, ang, wdt, depth) => {
    const ex = bx + Math.sin(ang) * len, ey = by - Math.cos(ang) * len;
    c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey);
    AG.stroke(c, depth ? col : dark, wdt);
    AG.circ(c, ex, ey, wdt * 0.62); AG.fill(c, col);
    if (depth > 0) {
      branch(ex, ey, len * 0.72, ang - 0.42 - r() * 0.2, wdt * 0.72, depth - 1);
      branch(ex, ey, len * 0.68, ang + 0.38 + r() * 0.2, wdt * 0.72, depth - 1);
    }
  };
  branch(0, 0, h * 0.42, 0, 11, 3);
  c.restore();
}
function jelly(c, x, y, s, col, t) {
  AG.glow(c, x, y, 44 * s, "rgba(255,150,220,A)", 0.30);
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(x + i * 9 * s, y + 8 * s);
    c.bezierCurveTo(x + i * 13 * s, y + 30 * s, x + i * 5 * s, y + 44 * s,
                    x + i * 11 * s + Math.sin(t * 2 + i) * 3, y + 62 * s);
    AG.stroke(c, col, 3.2 * s);
  }
  c.beginPath(); c.arc(x, y + 8 * s, 24 * s, Math.PI, Math.PI * 2);
  c.quadraticCurveTo(x, y + 20 * s, x - 24 * s, y + 8 * s);
  AG.fill(c, AG.rgrad(c, x - 8 * s, y - 12 * s, 2, 34 * s,
    [[0, "rgba(255,235,250,0.95)"], [0.55, col], [1, col]]));
  AG.ell(c, x - 8 * s, y - 8 * s, 8 * s, 5 * s, -0.6); AG.fill(c, "rgba(255,255,255,0.65)");
  for (const sgn of [-1, 1]) {
    AG.circ(c, x + sgn * 8 * s, y + 2 * s, 2.4 * s); AG.fill(c, "#40203a");
  }
  c.beginPath(); c.arc(x, y + 5 * s, 5 * s, 0.2, Math.PI - 0.2);
  AG.stroke(c, "#40203a", 1.8 * s);
}

function paintAquarium(c, v, t) {
  const r = AG.rng(3037);
  c.fillStyle = AG.vgrad(c, 0, H, [[0, "#0d2b33"], [0.7, "#10383a"], [1, "#0a2428"]]);
  c.fillRect(0, 0, W, H);
  for (let y = 30; y < 400; y += 46)
    for (let x = 20 + (Math.floor(y / 46) % 2) * 26; x < W; x += 52)
      AG.sparkle(c, x, y, 6.5, "rgba(150,230,220,0.08)", 1);

  /* the great arched tank */
  const tank = () => {
    c.beginPath();
    c.moveTo(42, 394); c.lineTo(42, 150);
    c.bezierCurveTo(42, 58, 150, 30, 300, 30);
    c.bezierCurveTo(450, 30, 558, 58, 558, 150);
    c.lineTo(558, 394); c.closePath();
  };
  AG.shadow(c, 300, 404, 270, 14, 0.4);
  tank();
  AG.fill(c, AG.vgrad(c, 30, 394, [[0, "#2a7d9e"], [0.4, "#1a5f82"], [0.78, "#124a6e"], [1, "#0d3a5c"]]));
  c.save(); tank(); c.clip();

  /* god rays from the surface */
  for (let i = 0; i < 6; i++) {
    const x = 84 + i * 86 + r() * 22;
    c.beginPath(); c.moveTo(x, 26); c.lineTo(x + 30, 26); c.lineTo(x + 92, 394); c.lineTo(x + 18, 394);
    c.closePath(); AG.fill(c, `rgba(190,240,255,${0.05 + r() * 0.05})`);
  }
  /* distant rock silhouettes and a sunken arch */
  c.beginPath(); c.moveTo(42, 394); c.lineTo(42, 300);
  c.bezierCurveTo(110, 262, 150, 316, 196, 394); c.closePath();
  AG.fill(c, "rgba(10,44,66,0.65)");
  c.beginPath(); c.moveTo(558, 394); c.lineTo(558, 286);
  c.bezierCurveTo(492, 250, 452, 318, 414, 394); c.closePath();
  AG.fill(c, "rgba(10,44,66,0.65)");
  c.beginPath(); c.arc(300, 356, 74, Math.PI, Math.PI * 2);
  AG.stroke(c, "rgba(16,58,82,0.8)", 17);

  /* sandy bed with ripples, shells and pebbles */
  c.beginPath(); c.moveTo(42, 394); c.lineTo(42, 356);
  c.bezierCurveTo(160, 338, 260, 362, 380, 350);
  c.bezierCurveTo(470, 342, 530, 354, 558, 348);
  c.lineTo(558, 394); c.closePath();
  AG.fill(c, AG.vgrad(c, 340, 394, [[0, "#e8d3a0"], [1, "#b89a62"]]));
  for (let i = 0; i < 26; i++) {
    const x = 56 + r() * 492, y = 356 + r() * 32;
    c.beginPath(); c.arc(x, y, 9 + r() * 13, 0.25, Math.PI - 0.25);
    AG.stroke(c, "rgba(140,110,64,0.4)", 1.8);
  }
  for (let i = 0; i < 14; i++) {
    const x = 60 + r() * 486, y = 360 + r() * 28;
    AG.ell(c, x, y, 6 + r() * 5, 4 + r() * 3, r());
    AG.fill(c, AG.pick(r, ["#f2c4c4", "#e8d8f0", "#c4e2d8", "#f6e3bc"]));
  }

  /* seaweed forests */
  for (const baseX of [66, 92, 508, 534, 238, 352]) {
    for (let i = 0; i < 4; i++) {
      const x = baseX + (r() - 0.5) * 22, h = 74 + r() * 86;
      c.beginPath(); c.moveTo(x, 392);
      c.bezierCurveTo(x - 13, 392 - h * 0.35, x + 13, 392 - h * 0.7, x + (r() - 0.5) * 16, 392 - h);
      AG.stroke(c, i % 2 ? "#1f8a5e" : "#2fae72", 6.5);
      c.beginPath(); c.moveTo(x, 392);
      c.bezierCurveTo(x - 13, 392 - h * 0.35, x + 13, 392 - h * 0.7, x, 392 - h);
      AG.stroke(c, "rgba(190,255,215,0.35)", 2);
    }
  }
  /* corals (difference 8: the right coral changes colour) */
  coralBranch(c, 148, 386, 92, "#ff8a6b", "#c45a3e", AG.rng(55));
  coralBranch(c, 404, 388, 104, v === 0 ? "#2fd8c4" : "#ff5aa8", v === 0 ? "#189a8a" : "#c43a7d", AG.rng(56));
  for (const [x, col] of [[186, "#ffb84e"], [438, "#b79aff"], [120, "#ff7ab0"]]) {
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.34;
      AG.ell(c, x + Math.cos(a) * 15, 384 + Math.sin(a) * 15, 13, 6.5, a);
      AG.fill(c, col);
    }
    AG.circ(c, x, 384, 8); AG.fill(c, "#fff3d8");
  }

  /* anchor (difference 7: present only in the original) */
  if (v === 0) {
    c.save(); c.translate(96, 348); c.rotate(0.16);
    AG.circ(c, 0, -34, 10); AG.stroke(c, "#5d6b7a", 6);
    c.beginPath(); c.moveTo(0, -26); c.lineTo(0, 34); AG.stroke(c, "#6b7a8a", 8);
    c.beginPath(); c.moveTo(-24, -14); c.lineTo(24, -14); AG.stroke(c, "#6b7a8a", 6);
    c.beginPath(); c.arc(0, 4, 34, 0.35, Math.PI - 0.35); AG.stroke(c, "#6b7a8a", 8);
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(s * 32, 16); c.lineTo(s * 44, 2); c.lineTo(s * 22, 0);
      c.closePath(); AG.fill(c, "#5d6b7a");
    }
    c.beginPath(); c.moveTo(-3, -24); c.lineTo(-3, 32); AG.stroke(c, "rgba(230,240,250,0.5)", 2.4);
    c.restore();
  }

  /* treasure chest (difference 3: lid open with gold vs shut) */
  AG.shadow(c, 300, 388, 56, 8, 0.35);
  AG.rr(c, 258, 348, 84, 40, 7);
  AG.fill(c, AG.vgrad(c, 348, 388, [[0, "#7c4f28"], [1, "#4a2c14"]]));
  for (const x of [270, 322]) { c.fillStyle = "#3a3f4a"; c.fillRect(x, 348, 9, 40); }
  if (v === 0) {
    AG.glow(c, 300, 344, 62, "rgba(255,205,90,A)", 0.5);
    c.save(); c.translate(258, 350); c.rotate(-0.98);
    AG.rr(c, 0, -26, 84, 27, 12);
    AG.fill(c, AG.vgrad(c, -26, 0, [[0, "#96662f"], [1, "#5d3a1e"]]));
    c.fillStyle = "#3a3f4a"; c.fillRect(12, -26, 9, 27); c.fillRect(62, -26, 9, 27);
    c.restore();
    for (let i = 0; i < 16; i++) {
      AG.circ(c, 268 + r() * 64, 340 + r() * 10, 5.5 + r() * 3.4);
      AG.fill(c, AG.rgrad(c, 296, 340, 1, 12, [[0, "#fff3b0"], [1, "#e8a83c"]]));
      AG.stroke(c, "#a86a14", 1.2);
    }
    AG.star(c, 300, 336, 9, "#ff7ab0");
    AG.sparkle(c, 278, 322, 9, "#ffeec0"); AG.sparkle(c, 326, 328, 7, "#ffeec0", 0.85);
  } else {
    c.beginPath(); c.arc(300, 350, 42, Math.PI, Math.PI * 2);
    c.lineTo(342, 352); c.lineTo(258, 352); c.closePath();
    AG.fill(c, AG.vgrad(c, 308, 352, [[0, "#96662f"], [1, "#5d3a1e"]]));
    for (const x of [270, 322]) { c.fillStyle = "#3a3f4a"; c.fillRect(x, 314, 9, 38); }
  }
  AG.rr(c, 290, 350, 20, 22, 4); AG.fill(c, "#e8c476"); AG.stroke(c, "#8a5f22", 2);
  AG.circ(c, 300, 358, 4); AG.fill(c, "#5d3f14");

  /* starfish (difference 5: colour) */
  const sf = v === 0 ? "#ff9a3e" : "#ff6bb0";
  c.save(); c.translate(228, 376); c.rotate(0.4);
  AG.star(c, 0, 0, 24, sf);
  AG.star(c, 0, 0, 15, "rgba(255,255,255,0.28)");
  for (let i = 0; i < 7; i++) {
    const a = r() * 6.28;
    AG.circ(c, Math.cos(a) * 9, Math.sin(a) * 9, 2); AG.fill(c, "rgba(255,244,220,0.85)");
  }
  c.restore();

  /* diver helmet statue (difference 6: porthole lamp lit vs dark) */
  AG.shadow(c, 486, 390, 44, 8, 0.35);
  AG.rr(c, 452, 368, 68, 22, 5); AG.fill(c, AG.vgrad(c, 368, 390, [[0, "#6b7a72"], [1, "#3f4a44"]]));
  AG.circ(c, 486, 322, 40);
  AG.fill(c, AG.rgrad(c, 468, 300, 5, 62, [[0, "#e8c476"], [0.6, "#b8862e"], [1, "#7c5514"]]));
  AG.rr(c, 450, 348, 72, 15, 6); AG.fill(c, "#8a5f22");
  for (let i = 0; i < 6; i++) {
    AG.circ(c, 458 + i * 11.5, 355.5, 2.8); AG.fill(c, "#5d3f14");
  }
  if (v === 0) AG.glow(c, 486, 322, 52, "rgba(255,220,140,A)", 0.55);
  AG.circ(c, 486, 322, 24); AG.fill(c, "#5d3f14");
  AG.circ(c, 486, 322, 20);
  AG.fill(c, v === 0
    ? AG.rgrad(c, 478, 314, 2, 26, [[0, "#fff8d8"], [1, "#ffb84e"]])
    : AG.rgrad(c, 478, 314, 2, 26, [[0, "#2c4a5e"], [1, "#12242e"]]));
  for (const [gx, gy] of [[486, 302], [486, 342], [466, 322], [506, 322]]) {
    AG.circ(c, gx, gy, 3.4); AG.fill(c, "#e8c476");
  }
  AG.ell(c, 462, 300, 12, 7, -0.7); AG.fill(c, "rgba(255,255,255,0.5)");

  /* turtle (difference 1: spotted shell vs plain) */
  const tx = 150, ty = 152 + Math.sin(t * 1.3) * 4;
  AG.shadow(c, tx, 392, 56, 8, 0.18);
  for (const [fx, fy, rot] of [[-38, 18, 0.7], [36, 20, -0.6], [-30, -20, -0.8], [34, -18, 0.8]]) {
    AG.ell(c, tx + fx, ty + fy, 19, 9.5, rot); AG.fill(c, "#4a9e72");
  }
  AG.ell(c, tx + 58, ty - 6, 15, 12); AG.fill(c, "#57b57e"); /* head */
  AG.circ(c, tx + 64, ty - 10, 3.6); AG.fill(c, "#12240f");
  AG.circ(c, tx + 65.4, ty - 11.4, 1.3); AG.fill(c, "#fff");
  c.beginPath(); c.arc(tx + 62, ty - 2, 6, 0.2, 1.7); AG.stroke(c, "#2c6b42", 1.8);
  AG.circ(c, tx + 52, ty + 1, 4.6); AG.fill(c, "rgba(255,150,160,0.65)");
  AG.ell(c, tx, ty, 50, 36);
  AG.fill(c, AG.rgrad(c, tx - 14, ty - 16, 5, 66, [[0, "#3fae72"], [0.65, "#237a4e"], [1, "#155c38"]]));
  AG.ell(c, tx, ty, 50, 36); AG.stroke(c, "#0f4a2c", 3.4);
  AG.ell(c, tx, ty, 34, 23); AG.stroke(c, "rgba(220,255,225,0.4)", 2.4);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    c.beginPath(); c.moveTo(tx + Math.cos(a) * 15, ty + Math.sin(a) * 10);
    c.lineTo(tx + Math.cos(a) * 47, ty + Math.sin(a) * 33);
    AG.stroke(c, "rgba(15,74,44,0.65)", 2.4);
  }
  AG.ell(c, tx, ty, 16, 11.5); AG.fill(c, "#2c8f5a"); AG.stroke(c, "#0f4a2c", 2.2);
  if (v === 0) {
    for (const [sx, sy, sr] of [[-30, -14, 7], [-8, 16, 8], [24, -18, 6.4], [30, 12, 7.4], [-34, 10, 5.6]]) {
      AG.circ(c, tx + sx, ty + sy, sr); AG.fill(c, "#ffe27a");
      AG.circ(c, tx + sx, ty + sy, sr * 0.5); AG.fill(c, "#ffb84e");
    }
  }

  /* fish school + the odd one out (difference 2: its colour) */
  const school = [
    [258, 108, 44, "#ffb84e", "#e07c2e", 1], [316, 84, 38, "#7ac7ff", "#3a7ad8", 1],
    [108, 252, 40, "#ff8ab0", "#d84a7d", 1], [452, 238, 42, "#a8e87a", "#57a83e", -1],
    [238, 196, 34, "#c4a8ff", "#7a5ae0", 1], [492, 142, 36, "#ffe27a", "#e0a83e", -1],
    [84, 150, 32, "#7ae8d8", "#2a9e8c", 1],
  ];
  for (const [x, y, len, b, f, flip] of school) fish(c, x, y + Math.sin(t * 2 + x) * 2.5, len, b, f, flip);
  fish(c, 368, 152 + Math.sin(t * 2.2) * 3, 58,
       v === 0 ? "#ff8a3e" : "#b04ae0", v === 0 ? "#d85a1e" : "#6d2a9e", 1);

  /* seahorse (difference 9: present only in the original) */
  if (v === 0) {
    const sx = 262, sy = 238 + Math.sin(t * 1.8) * 4;
    AG.glow(c, sx, sy, 38, "rgba(255,220,130,A)", 0.35);
    c.beginPath();
    c.moveTo(sx, sy - 30);
    c.bezierCurveTo(sx + 20, sy - 18, sx + 16, sy + 8, sx + 2, sy + 24);
    c.bezierCurveTo(sx - 10, sy + 38, sx + 8, sy + 48, sx + 14, sy + 38);
    AG.stroke(c, "#e8b84e", 13);
    c.beginPath();
    c.moveTo(sx, sy - 30);
    c.bezierCurveTo(sx + 20, sy - 18, sx + 16, sy + 8, sx + 2, sy + 24);
    AG.stroke(c, "#ffdf8a", 6);
    AG.ell(c, sx + 8, sy - 34, 13, 10, 0.3); AG.fill(c, "#e8b84e");
    AG.rr(c, sx + 16, sy - 38, 15, 7, 3.4); AG.fill(c, "#d99a26");
    for (let i = 0; i < 4; i++) {
      c.beginPath(); c.moveTo(sx - 2 + i * 3, sy - 42 + i * 2);
      c.lineTo(sx - 8 + i * 3, sy - 54 + i * 2); c.lineTo(sx + 4 + i * 3, sy - 40 + i * 2);
      c.closePath(); AG.fill(c, "#d99a26");
    }
    AG.circ(c, sx + 10, sy - 37, 3); AG.fill(c, "#33220e");
    AG.ell(c, sx - 12, sy - 4, 13, 7, -0.7); AG.fill(c, "rgba(255,190,90,0.85)");
    for (let i = 0; i < 4; i++) {
      c.beginPath(); c.arc(sx + 4, sy - 16 + i * 13, 9, -0.7, 0.9);
      AG.stroke(c, "rgba(150,100,20,0.6)", 2);
    }
  }

  /* jellyfish (difference 4: the small one is missing in the twin) */
  jelly(c, 452, 96, 1, "rgba(255,140,210,0.85)", t);
  if (v === 0) jelly(c, 520, 196, 0.72, "rgba(150,200,255,0.85)", t + 2);

  /* bubbles rising in columns */
  for (const bx of [128, 330, 470]) {
    for (let i = 0; i < 9; i++) {
      const y = 384 - ((i * 41 + bx) % 330), x = bx + Math.sin(i * 2.1 + bx) * 7;
      const rad = 2.4 + (i % 4) * 1.5;
      AG.circ(c, x, y, rad); AG.fill(c, "rgba(210,245,255,0.20)");
      AG.stroke(c, "rgba(230,250,255,0.65)", 1.3);
      AG.circ(c, x - rad * 0.35, y - rad * 0.35, rad * 0.3); AG.fill(c, "rgba(255,255,255,0.85)");
    }
  }
  /* plankton sparkle */
  for (let i = 0; i < 70; i++) {
    AG.circ(c, 50 + r() * 500, 44 + r() * 340, 0.8 + r() * 1.4);
    AG.fill(c, `rgba(220,250,255,${0.2 + r() * 0.5})`);
  }
  /* glass sheen */
  c.beginPath(); c.moveTo(96, 394); c.lineTo(238, 34); c.lineTo(316, 34); c.lineTo(206, 394);
  c.closePath(); AG.fill(c, "rgba(220,250,255,0.07)");
  c.beginPath(); c.moveTo(420, 394); c.lineTo(520, 90); c.lineTo(552, 110); c.lineTo(478, 394);
  c.closePath(); AG.fill(c, "rgba(220,250,255,0.05)");
  c.restore();

  /* brass frame, rivets, name plate */
  tank(); AG.stroke(c, "#8a5f22", 10);
  tank(); AG.stroke(c, "rgba(255,226,160,0.55)", 2.4);
  for (let i = 0; i < 9; i++) {
    AG.circ(c, 70 + i * 57.5, 388, 4); AG.fill(c, "#e8c476");
  }
  AG.rr(c, 238, 378, 124, 24, 7);
  AG.fill(c, AG.vgrad(c, 378, 402, [[0, "#e8c476"], [1, "#a87a2a"]]));
  c.fillStyle = "#4a3208"; c.font = "bold 13.5px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText("~ THE CONSERVATORY ~", 300, 390.5);

  /* wall sconces glowing in the room's top corners */
  for (const sx of [24, 576]) {
    AG.glow(c, sx, 74, 52, "rgba(255,196,100,A)", 0.38);
    AG.circ(c, sx, 74, 10);
    AG.fill(c, AG.rgrad(c, sx - 3, 70, 1, 13, [[0, "#fff6d8"], [1, "#d98a2e"]]));
    AG.rr(c, sx - 3, 84, 6, 16, 3); AG.fill(c, "#8a5f22");
  }
  /* room floor, rug, bucket and books in front of the glass */
  AG.planks(c, 402, 68, "#3d2c1c", "rgba(0,0,0,0.5)", r);
  AG.ell(c, 300, 442, 200, 23); AG.fill(c, AG.rgrad(c, 300, 442, 8, 205, [[0, "#1f5c66"], [1, "#123a42"]]));
  AG.ell(c, 300, 442, 166, 17); AG.stroke(c, "rgba(150,230,220,0.4)", 2.2);
  AG.shadow(c, 86, 450, 40, 7);
  c.beginPath(); c.moveTo(56, 412); c.lineTo(116, 412); c.lineTo(108, 448); c.lineTo(64, 448);
  c.closePath(); AG.fill(c, AG.vgrad(c, 412, 448, [[0, "#4a7d9e"], [1, "#2c4f66"]]));
  AG.ell(c, 86, 412, 30, 7); AG.fill(c, "#7ac7e8");
  c.beginPath(); c.arc(86, 412, 28, Math.PI, Math.PI * 2); AG.stroke(c, "#9aa7b3", 4);
  AG.book(c, 500, 438, 72, 16, "#24506e", 0.03);
  AG.book(c, 496, 423, 60, 15, "#6e2a3a", -0.04);
  AG.fern(c, 20, 474, 0.95, -0.3, r, "#123d33", "#2f8f72");
  AG.fern(c, 584, 474, 0.95, 0.3, r, "#123d33", "#2f8f72");
  AG.finish(c);
}
SCENES.push({
  name: "Aquarium Conservatory",
  sub: "A turtle, a treasure chest and very curious jellyfish",
  seconds: 180,
  paint: paintAquarium,
  diffs: [
    { x: 150, y: 152, r: 46, label: "The turtle lost its spots" },
    { x: 368, y: 152, r: 36, label: "One fish turned purple" },
    { x: 300, y: 344, r: 44, label: "The treasure chest was shut" },
    { x: 520, y: 208, r: 38, label: "A jellyfish drifted away" },
    { x: 228, y: 376, r: 30, label: "The starfish turned pink" },
    { x: 486, y: 322, r: 38, label: "The helmet lamp went dark" },
    { x: 96, y: 344, r: 40, label: "The anchor vanished" },
    { x: 404, y: 340, r: 42, label: "The coral turned pink" },
    { x: 262, y: 238, r: 38, label: "The seahorse swam off" },
  ],
});

/* ================= 4. Clockmaker's Corner ================= */
function gear(c, x, y, rad, teeth, col, dark, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  AG.shadow(c, 4, rad * 0.86, rad * 0.8, 6, 0.3);
  c.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, step = (Math.PI * 2) / teeth;
    const pts = [[a, rad * 0.82], [a + step * 0.28, rad * 0.82], [a + step * 0.4, rad],
                 [a + step * 0.68, rad], [a + step * 0.8, rad * 0.82]];
    for (const [pa, pr] of pts) {
      const px = Math.cos(pa) * pr, py = Math.sin(pa) * pr;
      (i === 0 && pa === a) ? c.moveTo(px, py) : c.lineTo(px, py);
    }
  }
  c.closePath();
  AG.fill(c, AG.rgrad(c, -rad * 0.3, -rad * 0.3, 2, rad * 1.35, [[0, col], [1, dark]]));
  AG.circ(c, 0, 0, rad * 0.58); AG.fill(c, "rgba(0,0,0,0.22)");
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    AG.circ(c, Math.cos(a) * rad * 0.38, Math.sin(a) * rad * 0.38, rad * 0.13);
    AG.fill(c, "rgba(24,14,24,0.75)");
  }
  AG.circ(c, 0, 0, rad * 0.17); AG.fill(c, dark);
  AG.circ(c, 0, 0, rad * 0.08); AG.fill(c, "#e8d8b0");
  c.restore();
}
function paintClockmaker(c, v, t) {
  const r = AG.rng(4049);
  c.fillStyle = AG.vgrad(c, 0, H, [[0, "#33203a"], [0.55, "#42294a"], [1, "#2a1a30"]]);
  c.fillRect(0, 0, W, H);
  for (let y = 34; y < 400; y += 46)
    for (let x = 22 + (Math.floor(y / 46) % 2) * 27; x < W; x += 54)
      AG.sparkle(c, x, y, 6.5, "rgba(255,205,170,0.09)", 1);
  AG.glow(c, 520, 320, 280, "rgba(255,180,90,A)", 0.22);
  AG.glow(c, 160, 180, 260, "rgba(190,160,255,A)", 0.14);

  /* string of warm bulbs along the top */
  c.beginPath(); c.moveTo(-4, 22);
  c.bezierCurveTo(160, 58, 420, 58, 604, 18);
  AG.stroke(c, "rgba(20,12,20,0.85)", 2.6);
  for (let i = 0; i < 11; i++) {
    const x = 30 + i * 54, y = 30 + Math.sin((i / 10) * Math.PI) * 24;
    c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y + 4); AG.stroke(c, "#241428", 3);
    AG.glow(c, x, y + 12, 26, "rgba(255,196,100,A)", 0.4);
    AG.circ(c, x, y + 12, 7.5);
    AG.fill(c, AG.rgrad(c, x - 2.5, y + 9, 1, 10, [[0, "#fff6d8"], [1, "#e8a83c"]]));
  }

  /* floor and rug */
  AG.planks(c, 404, 66, "#3d2a20", "rgba(0,0,0,0.5)", r);
  AG.ell(c, 300, 442, 216, 24); AG.fill(c, AG.rgrad(c, 300, 442, 8, 220, [[0, "#5d2a4e"], [1, "#3a1a32"]]));
  AG.ell(c, 300, 442, 180, 18); AG.stroke(c, "rgba(255,214,170,0.4)", 2.2);
  AG.ell(c, 300, 442, 128, 12); AG.stroke(c, "rgba(255,214,170,0.28)", 1.8);

  /* ---- the great clock tower ---- */
  AG.shadow(c, 160, 440, 104, 11, 0.42);
  AG.rr(c, 76, 118, 168, 318, 12);
  AG.fill(c, AG.vgrad(c, 118, 436, [[0, "#7c4f28"], [0.5, "#5d3a1e"], [1, "#3f2612"]]));
  for (let i = 0; i < 9; i++) {
    c.fillStyle = `rgba(0,0,0,${0.10 + (i % 3) * 0.05})`;
    c.fillRect(84 + i * 18, 126, 2.4, 302);
  }
  AG.rr(c, 76, 118, 168, 318, 12); AG.stroke(c, "#2c1a0c", 3);
  /* roof + finial */
  c.beginPath(); c.moveTo(58, 126); c.lineTo(160, 44); c.lineTo(262, 126);
  c.closePath();
  AG.fill(c, AG.vgrad(c, 44, 126, [[0, "#4a5e8a"], [1, "#2c3a5e"]]));
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(74 + i * 8, 118 - i * 15); c.lineTo(246 - i * 8, 118 - i * 15);
    AG.stroke(c, "rgba(16,24,44,0.55)", 3);
  }
  c.beginPath(); c.moveTo(58, 126); c.lineTo(160, 44); c.lineTo(262, 126);
  AG.stroke(c, "#1c2742", 4);
  AG.circ(c, 160, 40, 9); AG.fill(c, "#e8c476");
  c.beginPath(); c.moveTo(160, 49); c.lineTo(160, 62); AG.stroke(c, "#b8862e", 4);

  /* cuckoo door (difference 1: bird out vs door shut) */
  AG.rr(c, 132, 84, 56, 62, 26); AG.fill(c, "#241428");
  AG.rr(c, 132, 84, 56, 62, 26); AG.stroke(c, "#caa14e", 3.4);
  if (v === 0) {
    AG.ell(c, 160, 126, 17, 20);
    AG.fill(c, AG.vgrad(c, 106, 146, [[0, "#4ab8d8"], [1, "#247a9e"]]));
    AG.ell(c, 160, 134, 10, 12); AG.fill(c, "#fff3d8");
    AG.circ(c, 160, 104, 14); AG.fill(c, "#5cc7e8");
    for (let i = -1; i <= 1; i++) {
      c.beginPath(); c.moveTo(160 + i * 6, 92); c.lineTo(160 + i * 9, 80);
      AG.stroke(c, "#247a9e", 3.4);
      AG.circ(c, 160 + i * 9, 79, 3.4); AG.fill(c, "#ff8ab0");
    }
    for (const s of [-1, 1]) {
      AG.circ(c, 160 + s * 5.6, 102, 3); AG.fill(c, "#14202a");
      AG.ell(c, 160 + s * 15, 124, 7, 14, s * 0.5); AG.fill(c, "#247a9e");
    }
    c.beginPath(); c.moveTo(154, 110); c.lineTo(166, 110); c.lineTo(160, 117);
    c.closePath(); AG.fill(c, "#e8a83c");
    AG.rr(c, 138, 144, 44, 7, 3.4); AG.fill(c, "#8a5f22");
  } else {
    AG.rr(c, 138, 90, 44, 50, 20);
    AG.fill(c, AG.vgrad(c, 90, 140, [[0, "#96662f"], [1, "#5d3a1e"]]));
    AG.circ(c, 160, 112, 9); AG.stroke(c, "#e8c476", 2.6);
    AG.star(c, 160, 112, 6.4, "#e8c476");
    AG.circ(c, 174, 126, 3.6); AG.fill(c, "#e8c476");
  }

  /* clock face (difference 2: the time) */
  AG.circ(c, 160, 206, 66); AG.fill(c, AG.vgrad(c, 140, 272, [[0, "#caa14e"], [1, "#7c5514"]]));
  AG.circ(c, 160, 206, 58);
  AG.fill(c, AG.rgrad(c, 142, 186, 5, 84, [[0, "#fff8e2"], [1, "#e3c98e"]]));
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
    c.beginPath();
    c.moveTo(160 + Math.sin(a) * (big ? 46 : 51), 206 - Math.cos(a) * (big ? 46 : 51));
    c.lineTo(160 + Math.sin(a) * 55, 206 - Math.cos(a) * 55);
    AG.stroke(c, "#5d3f1c", big ? 3.6 : 1.5);
  }
  c.fillStyle = "#5d3f1c"; c.font = "bold 17px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText("XII", 160, 168); c.fillText("III", 198, 207);
  c.fillText("VI", 160, 245); c.fillText("IX", 122, 207);
  AG.sparkle(c, 160, 206, 13, "rgba(184,134,46,0.5)");
  const hourA = (v === 0 ? 11.93 : 4.42) / 12 * Math.PI * 2;
  const minA = (v === 0 ? 57 : 25) / 60 * Math.PI * 2;
  for (const [a, len, wdt] of [[hourA, 32, 7], [minA, 47, 4.6]]) {
    c.beginPath(); c.moveTo(160 - Math.sin(a) * 9, 206 + Math.cos(a) * 9);
    c.lineTo(160 + Math.sin(a) * len, 206 - Math.cos(a) * len);
    AG.stroke(c, "#33220e", wdt);
    AG.circ(c, 160 + Math.sin(a) * len, 206 - Math.cos(a) * len, wdt * 0.62);
    AG.fill(c, "#33220e");
  }
  AG.circ(c, 160, 206, 6.4); AG.fill(c, "#b8862e"); AG.stroke(c, "#5d3f14", 2);
  AG.ell(c, 134, 176, 22, 11, -0.7); AG.fill(c, "rgba(255,255,255,0.32)");

  /* pendulum window (difference 3: round bob vs star bob) */
  AG.rr(c, 116, 288, 88, 128, 40); AG.fill(c, "#1c1220");
  AG.rr(c, 116, 288, 88, 128, 40); AG.stroke(c, "#caa14e", 3.2);
  c.save(); AG.rr(c, 116, 288, 88, 128, 40); c.clip();
  AG.glow(c, 160, 356, 74, "rgba(255,205,120,A)", 0.28);
  const swing = Math.sin(t * 1.9) * 0.16;
  c.save(); c.translate(160, 292); c.rotate(swing);
  AG.rr(c, -2.6, 0, 5.2, 76, 2.6); AG.fill(c, "#caa14e");
  if (v === 0) {
    AG.circ(c, 0, 88, 21);
    AG.fill(c, AG.rgrad(c, -7, 80, 2, 28, [[0, "#fff3b0"], [0.6, "#e8b84e"], [1, "#a87a2a"]]));
    AG.circ(c, 0, 88, 13); AG.stroke(c, "rgba(122,84,20,0.7)", 2.4);
  } else {
    AG.star(c, 0, 88, 26, "#e8b84e");
    AG.star(c, 0, 88, 17, "#ffdf8a");
    AG.circ(c, 0, 88, 6); AG.fill(c, "#a87a2a");
  }
  c.restore();
  for (const wx of [132, 188]) { /* hanging weights */
    c.beginPath(); c.moveTo(wx, 288); c.lineTo(wx, 344); AG.stroke(c, "#8a7a5a", 2);
    AG.rr(c, wx - 8, 344, 16, 40, 7);
    AG.fill(c, AG.vgrad(c, 344, 384, [[0, "#caa14e"], [1, "#7c5514"]]));
  }
  c.beginPath(); c.moveTo(128, 416); c.lineTo(186, 296); c.lineTo(206, 296); c.lineTo(162, 416);
  c.closePath(); AG.fill(c, "rgba(220,235,255,0.08)");
  c.restore();
  AG.rr(c, 64, 424, 192, 15, 6); AG.fill(c, AG.vgrad(c, 424, 439, [[0, "#96662f"], [1, "#452712"]]));

  /* wall gears (difference 5: the brass gear turns teal) */
  gear(c, 414, 122, 52, 12, "#b8862e", "#6d4a14", t * 0.12);
  gear(c, 502, 92, 38, 10, v === 0 ? "#e8c476" : "#2fb8a8", v === 0 ? "#8a5f22" : "#147a6e", -t * 0.16);
  gear(c, 548, 168, 44, 11, "#9a6a8a", "#5d3a52", t * 0.1);
  gear(c, 330, 196, 30, 9, "#7a8a9e", "#45525f", -t * 0.2);

  /* calendar (difference 4: the date) */
  AG.shadow(c, 322, 150, 34, 6, 0.3);
  AG.rr(c, 290, 92, 64, 84, 6); AG.fill(c, "#f6ecd6"); AG.stroke(c, "#8a6a38", 2.6);
  AG.rr(c, 290, 92, 64, 22, 6); AG.fill(c, "#b83a4a");
  c.fillStyle = "#fff3d8"; c.font = "bold 14px Georgia, serif";
  c.fillText("DEC", 322, 103.5);
  c.fillStyle = "#3a2a18"; c.font = "bold 40px Georgia, serif";
  c.fillText(v === 0 ? "15" : "16", 322, 142);
  c.fillStyle = "rgba(93,63,28,0.7)";
  for (let i = 0; i < 2; i++) c.fillRect(302, 158 + i * 8, 40 - i * 13, 3);
  AG.circ(c, 322, 88, 5); AG.fill(c, "#caa14e");

  /* framed blueprint of a gear train */
  AG.rr(c, 372, 196, 86, 64, 5); AG.fill(c, "#22406e"); AG.stroke(c, "#caa14e", 4);
  gear(c, 400, 228, 20, 9, "#a8c8ee", "#5a7aa8", 0.4);
  gear(c, 434, 218, 14, 8, "#a8c8ee", "#5a7aa8", 1.1);
  c.strokeStyle = "rgba(200,225,255,0.6)"; c.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(380, 246 + i * 6); c.lineTo(422 - i * 9, 246 + i * 6); c.stroke();
  }

  /* pegboard of tools (difference 6: the brass key is missing) */
  AG.rr(c, 472, 222, 104, 118, 9);
  AG.fill(c, AG.vgrad(c, 222, 340, [[0, "#5d3a4e"], [1, "#3a2432"]]));
  AG.rr(c, 472, 222, 104, 118, 9); AG.stroke(c, "#caa14e", 2.6);
  for (let y = 236; y < 334; y += 16)
    for (let x = 484; x < 570; x += 16) {
      AG.circ(c, x, y, 2); AG.fill(c, "rgba(0,0,0,0.45)");
    }
  /* hammer */
  c.save(); c.translate(496, 262); c.rotate(0.24);
  AG.rr(c, -4, -6, 8, 52, 3.4); AG.fill(c, "#96662f");
  AG.rr(c, -17, -22, 34, 17, 4); AG.fill(c, AG.vgrad(c, -22, -5, [[0, "#c8d2dc"], [1, "#6b7a86"]]));
  c.restore();
  /* wrench */
  c.save(); c.translate(532, 268); c.rotate(-0.3);
  AG.rr(c, -4, -18, 8, 54, 3.4); AG.fill(c, "#9aa7b3");
  AG.circ(c, 0, -24, 11); AG.fill(c, "#b8c4d0");
  c.beginPath(); c.moveTo(0, -24); c.lineTo(12, -34); c.lineTo(12, -16); c.closePath();
  AG.fill(c, "#4a2f42");
  c.restore();
  /* screwdriver + pliers */
  AG.rr(c, 552, 238, 9, 30, 4); AG.fill(c, "#c23b4e");
  c.beginPath(); c.moveTo(556.5, 268); c.lineTo(556.5, 302); AG.stroke(c, "#c8d2dc", 4.6);
  c.save(); c.translate(524, 326); c.rotate(0.5);
  AG.rr(c, -3, -24, 6, 26, 3); AG.fill(c, "#9aa7b3");
  AG.rr(c, -9, 0, 7, 26, 3.4); AG.fill(c, "#2a7a8a");
  AG.rr(c, 3, 0, 7, 26, 3.4); AG.fill(c, "#2a7a8a");
  c.restore();
  if (v === 0) {
    AG.glow(c, 486, 320, 30, "rgba(255,214,130,A)", 0.4);
    AG.circ(c, 486, 304, 11); AG.stroke(c, "#e8c476", 5);
    c.beginPath(); c.moveTo(486, 315); c.lineTo(486, 340); AG.stroke(c, "#e8c476", 5.4);
    c.beginPath(); c.moveTo(486, 330); c.lineTo(498, 330); c.moveTo(486, 340); c.lineTo(496, 340);
    AG.stroke(c, "#e8c476", 4.6);
  }

  /* workbench */
  AG.shadow(c, 438, 448, 150, 10, 0.4);
  AG.rr(c, 292, 372, 292, 17, 6);
  AG.fill(c, AG.vgrad(c, 372, 389, [[0, "#96662f"], [0.4, "#6d421f"], [1, "#452712"]]));
  c.fillStyle = "rgba(255,215,150,0.3)"; c.fillRect(296, 374, 284, 2.6);
  for (const x of [306, 552]) {
    AG.rr(c, x, 389, 17, 56, 4); AG.fill(c, AG.vgrad(c, 389, 445, [[0, "#5d3a1e"], [1, "#38220f"]]));
  }
  AG.rr(c, 306, 424, 263, 10, 4); AG.fill(c, "#452712");
  AG.book(c, 356, 412, 58, 15, "#24506e", 0.02);
  gear(c, 452, 414, 21, 9, "#b8862e", "#6d4a14", 0.7);
  AG.bottle(c, 520, 424, 24, 40, "#9a5ae0", "☿", 0);

  /* potted bloom on the bench (difference 9: petal colour) */
  AG.rr(c, 316, 344, 36, 28, 5); AG.fill(c, AG.vgrad(c, 344, 372, [[0, "#b4633a"], [1, "#7c3f22"]]));
  for (let i = 0; i < 6; i++)
    AG.leaf(c, 334, 346, 34, 9, -1.15 + i * 0.46, "#2c6b3a", "#57a85e");
  const bloom = v === 0 ? ["#ff9ecb", "#d84a8c"] : ["#8ae8ff", "#2a9ec4"];
  for (const [fx, fy] of [[318, 316], [350, 310], [334, 328]]) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      AG.ell(c, fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 7.6, 5, a);
      AG.fill(c, AG.rgrad(c, fx, fy, 1, 15, [[0, bloom[0]], [1, bloom[1]]]));
    }
    AG.circ(c, fx, fy, 4.2); AG.fill(c, "#fff3b0");
  }

  /* hourglass (difference 8: sand mostly up vs mostly down) */
  const hx = 404;
  AG.shadow(c, hx, 374, 26, 5);
  AG.rr(c, hx - 22, 366, 44, 8, 4); AG.fill(c, "#5d3a1e");
  AG.rr(c, hx - 22, 306, 44, 8, 4); AG.fill(c, "#5d3a1e");
  for (const s of [-1, 1]) {
    AG.rr(c, hx + s * 19 - 3, 312, 6, 56, 3); AG.fill(c, "#7c4f28");
  }
  c.beginPath();
  c.moveTo(hx - 15, 314); c.bezierCurveTo(hx - 15, 332, hx - 4, 336, hx - 3, 340);
  c.bezierCurveTo(hx - 4, 344, hx - 15, 348, hx - 15, 366);
  c.lineTo(hx + 15, 366);
  c.bezierCurveTo(hx + 15, 348, hx + 4, 344, hx + 3, 340);
  c.bezierCurveTo(hx + 4, 336, hx + 15, 332, hx + 15, 314);
  c.closePath();
  AG.fill(c, "rgba(210,238,248,0.30)"); AG.stroke(c, "rgba(230,248,255,0.7)", 1.8);
  if (v === 0) {
    c.beginPath(); c.moveTo(hx - 13, 318); c.lineTo(hx + 13, 318);
    c.bezierCurveTo(hx + 8, 332, hx + 3, 336, hx, 339);
    c.bezierCurveTo(hx - 3, 336, hx - 8, 332, hx - 13, 318);
    c.closePath(); AG.fill(c, "#e8c476");
    c.beginPath(); c.moveTo(hx, 340); c.lineTo(hx, 360); AG.stroke(c, "#e8c476", 2.2);
    AG.ell(c, hx, 364, 9, 3.6); AG.fill(c, "#e8c476");
  } else {
    c.beginPath(); c.moveTo(hx - 6, 328); c.lineTo(hx + 6, 328);
    c.bezierCurveTo(hx + 3, 334, hx + 1, 337, hx, 339);
    c.bezierCurveTo(hx - 1, 337, hx - 3, 334, hx - 6, 328);
    c.closePath(); AG.fill(c, "#e8c476");
    c.beginPath(); c.moveTo(hx - 13, 366);
    c.bezierCurveTo(hx - 8, 352, hx - 3, 348, hx, 346);
    c.bezierCurveTo(hx + 3, 348, hx + 8, 352, hx + 13, 366);
    c.closePath(); AG.fill(c, "#e8c476");
  }

  /* little alarm clock + scattered gears on the bench */
  AG.circ(c, 456, 348, 24); AG.fill(c, "#b83a4a");
  AG.circ(c, 456, 348, 19); AG.fill(c, "#fff6dc");
  for (const s of [-1, 1]) {
    AG.ell(c, 456 + s * 17, 326, 10, 7, s * 0.6); AG.fill(c, "#e8c476");
    c.beginPath(); c.moveTo(456 + s * 12, 368); c.lineTo(456 + s * 17, 378);
    AG.stroke(c, "#7c2432", 4.4);
  }
  c.beginPath(); c.moveTo(456, 348); c.lineTo(456, 335); AG.stroke(c, "#33220e", 3.4);
  c.beginPath(); c.moveTo(456, 348); c.lineTo(466, 354); AG.stroke(c, "#33220e", 3.4);
  gear(c, 496, 360, 15, 8, "#7a8a9e", "#45525f", 0.3);
  gear(c, 524, 366, 11, 8, "#b8862e", "#6d4a14", 1.2);

  /* desk lamp (difference 7: shade colour) */
  AG.shadow(c, 556, 374, 30, 5);
  AG.ell(c, 556, 370, 24, 7); AG.fill(c, "#33222e");
  c.beginPath(); c.moveTo(556, 366); c.quadraticCurveTo(574, 330, 552, 306);
  AG.stroke(c, "#4a3444", 7);
  const shade = v === 0 ? ["#2fae72", "#176b44"] : ["#d84a6b", "#8e243e"];
  AG.glow(c, 540, 322, 84, "rgba(255,205,110,A)", 0.42);
  c.save(); c.translate(542, 306); c.rotate(0.5);
  c.beginPath(); c.moveTo(-13, -20); c.lineTo(13, -20); c.lineTo(30, 16); c.lineTo(-30, 16);
  c.closePath();
  AG.fill(c, AG.vgrad(c, -20, 16, [[0, shade[0]], [1, shade[1]]]));
  AG.ell(c, 0, 16, 30, 7); AG.fill(c, "#ffe9b0");
  c.restore();
  AG.circ(c, 534, 322, 8); AG.fill(c, "#fff6d8");

  AG.fern(c, 24, 474, 0.9, -0.3, r, "#2c1a33", "#5d3a6e");
  AG.motes(c, r, 34, "rgba(255,220,170,0.5)", 420);
  AG.finish(c);
}
SCENES.push({
  name: "Clockmaker's Corner",
  sub: "Gears, a cuckoo with opinions, and time itself",
  seconds: 180,
  paint: paintClockmaker,
  diffs: [
    { x: 160, y: 112, r: 38, label: "The cuckoo went back inside" },
    { x: 160, y: 206, r: 50, label: "The tower clock changed time" },
    { x: 160, y: 380, r: 36, label: "The pendulum bob became a star" },
    { x: 322, y: 134, r: 38, label: "The calendar flipped a day" },
    { x: 502, y: 92, r: 42, label: "A gear turned teal" },
    { x: 486, y: 322, r: 30, label: "The brass key is missing" },
    { x: 542, y: 310, r: 36, label: "The lamp shade changed colour" },
    { x: 404, y: 340, r: 34, label: "The hourglass ran down" },
    { x: 334, y: 320, r: 34, label: "The bench flowers turned blue" },
  ],
});
