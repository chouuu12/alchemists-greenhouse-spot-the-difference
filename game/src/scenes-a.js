"use strict";
/* Scenes 1-2 of The Alchemist's Greenhouse.
   paint(c, v, t): v=0 is the original, v=1 the mirror twin. Every deliberate
   difference is a branch on v at the exact coordinates listed in diffs[]. */
const SCENES = [];
const { W, H } = AG;

/* ================= 1. Glasshouse at Midnight ================= */
function paintGlasshouse(c, v, t) {
  const r = AG.rng(1013);
  c.fillStyle = AG.vgrad(c, 0, H, [[0, "#0b1e3d"], [0.45, "#123a44"], [0.78, "#17453c"], [1, "#0d2b26"]]);
  c.fillRect(0, 0, W, H);

  /* night sky, stars, moon (difference 1: full moon vs crescent) */
  for (let i = 0; i < 130; i++) {
    const x = r() * W, y = r() * 300, s = r();
    c.globalAlpha = 0.25 + s * 0.75;
    AG.circ(c, x, y, 0.7 + s * 1.5); AG.fill(c, s > 0.85 ? "#ffe9b8" : "#d9ecff");
  }
  c.globalAlpha = 1;
  AG.glow(c, 478, 74, 92, "rgba(190,220,255,A)", 0.4);
  AG.circ(c, 478, 74, 34);
  AG.fill(c, AG.rgrad(c, 464, 60, 4, 52, [[0, "#fffbe8"], [0.7, "#f2dfae"], [1, "#d9bd7e"]]));
  for (const [cx, cy, cr] of [[464, 62, 6], [492, 86, 8], [484, 54, 4.5], [458, 88, 4]]) {
    AG.circ(c, cx, cy, cr); AG.fill(c, "rgba(190,160,100,0.4)");
  }
  if (v === 1) { /* crescent: bite taken out of the moon, painted as sky */
    AG.circ(c, 497, 61, 30);
    AG.fill(c, AG.vgrad(c, 26, 120, [[0, "#0c2140"], [1, "#11363f"]]));
  }
  AG.sparkle(c, 402, 52, 9, "#ffeec0"); AG.sparkle(c, 552, 138, 7, "#cfe8ff", 0.8);

  /* glass dome: concentric arcs and radial mullions */
  c.save();
  for (const rad of [150, 235, 325, 420]) {
    c.beginPath(); c.arc(300, 468, rad, Math.PI, Math.PI * 2);
    AG.stroke(c, "rgba(170,225,220,0.20)", 3);
    c.beginPath(); c.arc(300, 468, rad - 4, Math.PI, Math.PI * 2);
    AG.stroke(c, "rgba(255,255,255,0.07)", 1.4);
  }
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    c.beginPath();
    c.moveTo(300 + Math.cos(a) * 60, 468 + Math.sin(a) * 60);
    c.lineTo(300 + Math.cos(a) * 428, 468 + Math.sin(a) * 428);
    AG.stroke(c, "rgba(170,225,220,0.16)", 2.6);
  }
  /* moonlight sheen sweeping the glass */
  c.beginPath(); c.moveTo(96, 470); c.lineTo(300, 40); c.lineTo(392, 40); c.lineTo(238, 470);
  c.closePath(); AG.fill(c, "rgba(190,230,255,0.055)");
  c.restore();

  /* hanging vine curtains from the dome ribs */
  for (let i = 0; i < 15; i++) {
    const x = 22 + i * 40 + r() * 14, len = 52 + r() * 96;
    c.beginPath(); c.moveTo(x, 0);
    c.quadraticCurveTo(x + (r() - 0.5) * 26, len * 0.55, x + (r() - 0.5) * 18, len);
    AG.stroke(c, "rgba(38,96,64,0.85)", 2.4);
    for (let j = 0; j < 6; j++) {
      const ly = 12 + (len - 14) * (j / 5);
      AG.leaf(c, x + (r() - 0.5) * 14, ly, 17 + r() * 12, 6.5,
        (j % 2 ? 1 : -1) * (0.7 + r() * 0.5), "#1d5c3a", "#3f9e5f");
    }
  }

  /* hanging glass orbs (difference 6: the middle orb is missing in the twin) */
  const orbs = [[118, 92, 15], [352, 66, 17], [556, 132, 13]];
  orbs.forEach(([x, y, rad], i) => {
    if (i === 1 && v === 1) return;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - rad);
    AG.stroke(c, "rgba(220,190,130,0.6)", 1.8);
    AG.glow(c, x, y, rad * 3.4, "rgba(255,190,90,A)", 0.42);
    AG.circ(c, x, y, rad);
    AG.fill(c, AG.rgrad(c, x - rad * 0.35, y - rad * 0.4, 2, rad * 1.5,
      [[0, "#fff6d8"], [0.55, "#ffcf7a"], [1, "#d98a2e"]]));
    AG.ell(c, x - rad * 0.36, y - rad * 0.42, rad * 0.3, rad * 0.18, -0.6);
    AG.fill(c, "rgba(255,255,255,0.75)");
  });

  /* floor, rug, scattered fallen leaves */
  AG.planks(c, 394, 76, "#4a3220", "rgba(0,0,0,0.5)", r);
  AG.ell(c, 306, 436, 172, 30); AG.fill(c, AG.rgrad(c, 306, 436, 8, 175, [[0, "#7c3049"], [0.75, "#5d2238"], [1, "#42182a"]]));
  AG.ell(c, 306, 436, 140, 22); AG.stroke(c, "rgba(255,214,150,0.55)", 2.4);
  AG.ell(c, 306, 436, 104, 15); AG.stroke(c, "rgba(255,214,150,0.35)", 1.8);
  for (let i = 0; i < 16; i++)
    AG.leaf(c, 30 + r() * 540, 402 + r() * 58, 13 + r() * 9, 5, r() * 6.28, "#275c36", "#4c9a58");

  /* giant monstera in a terracotta pot, left */
  AG.shadow(c, 88, 408, 62, 10);
  for (const [lx, ly, len, ang] of [[88, 356, 150, -0.55], [92, 356, 178, -0.12], [96, 356, 138, 0.42],
                                    [84, 356, 108, -0.95], [100, 356, 104, 0.85]]) {
    c.beginPath(); c.moveTo(92, 362);
    c.quadraticCurveTo(92 + Math.sin(ang) * len * 0.5, 362 - len * 0.55,
                       92 + Math.sin(ang) * len, 362 - len * 0.92);
    AG.stroke(c, "#2c6b42", 4);
    AG.leaf(c, 92 + Math.sin(ang) * len, 362 - len * 0.92 + len * 0.42, len * 0.62, len * 0.21,
            ang, "#175233", "#2f8f57");
  }
  c.beginPath();
  c.moveTo(52, 358); c.lineTo(128, 358); c.lineTo(118, 406); c.lineTo(62, 406); c.closePath();
  AG.fill(c, AG.vgrad(c, 358, 406, [[0, "#b4633a"], [1, "#7c3f22"]]));
  AG.rr(c, 46, 348, 88, 15, 5); AG.fill(c, AG.vgrad(c, 348, 363, [[0, "#c97548"], [1, "#8a4a28"]]));
  AG.ell(c, 90, 356, 36, 6); AG.fill(c, "#3a2817");

  /* branch with the owl (difference 2: scarf colour) */
  c.beginPath(); c.moveTo(150, 148);
  c.bezierCurveTo(230, 128, 300, 136, 386, 112);
  AG.stroke(c, "#4a3018", 11);
  c.beginPath(); c.moveTo(150, 146);
  c.bezierCurveTo(230, 126, 300, 134, 386, 110);
  AG.stroke(c, "#6d4a26", 5);
  for (let i = 0; i < 12; i++)
    AG.leaf(c, 168 + r() * 220, 108 + r() * 34, 20 + r() * 13, 7, r() * 6.28, "#1d5c3a", "#45a363");
  const ox = 268, oy = 100;
  AG.shadow(c, ox, 140, 34, 6, 0.25);
  AG.ell(c, ox, oy + 14, 27, 31); /* body */
  AG.fill(c, AG.vgrad(c, oy - 18, oy + 46, [[0, "#8a6238"], [1, "#5d3f20"]]));
  AG.ell(c, ox, oy + 24, 17, 20); AG.fill(c, "#e8d3a8"); /* belly */
  for (let i = 0; i < 5; i++) {
    c.beginPath(); c.arc(ox - 8 + (i % 2) * 16, oy + 14 + Math.floor(i / 2) * 11, 5.5, 0.15, Math.PI - 0.15);
    AG.stroke(c, "rgba(120,84,40,0.7)", 1.8);
  }
  AG.ell(c, ox - 25, oy + 16, 10, 24, 0.35); AG.fill(c, "#6d4a26"); /* wings */
  AG.ell(c, ox + 25, oy + 16, 10, 24, -0.35); AG.fill(c, "#6d4a26");
  AG.circ(c, ox, oy - 16, 24); AG.fill(c, AG.vgrad(c, oy - 40, oy + 8, [[0, "#9a7142"], [1, "#6d4a26"]]));
  for (const s of [-1, 1]) { /* ear tufts */
    c.beginPath(); c.moveTo(ox + s * 12, oy - 34); c.lineTo(ox + s * 24, oy - 50); c.lineTo(ox + s * 26, oy - 28);
    c.closePath(); AG.fill(c, "#5d3f20");
  }
  AG.ell(c, ox - 11, oy - 16, 12.5, 13.5); AG.fill(c, "#f4e6c4");
  AG.ell(c, ox + 11, oy - 16, 12.5, 13.5); AG.fill(c, "#f4e6c4");
  for (const s of [-1, 1]) {
    AG.circ(c, ox + s * 11, oy - 16, 7.6); AG.fill(c, "#e8a83c");
    AG.circ(c, ox + s * 11, oy - 16, 4.2); AG.fill(c, "#1c1206");
    AG.circ(c, ox + s * 11 - 1.8, oy - 19, 1.7); AG.fill(c, "#fff");
  }
  c.beginPath(); c.moveTo(ox - 5, oy - 6); c.lineTo(ox + 5, oy - 6); c.lineTo(ox, oy + 1);
  c.closePath(); AG.fill(c, "#d97c2e");
  const scarf = v === 0 ? ["#c23b4e", "#8e2436"] : ["#1f9e8c", "#0f6b5e"];
  AG.rr(c, ox - 22, oy + 2, 44, 13, 6);
  AG.fill(c, AG.vgrad(c, oy + 2, oy + 15, [[0, scarf[0]], [1, scarf[1]]]));
  c.beginPath(); c.moveTo(ox + 12, oy + 13); c.lineTo(ox + 24, oy + 13);
  c.lineTo(ox + 21, oy + 38); c.lineTo(ox + 11, oy + 34); c.closePath();
  AG.fill(c, scarf[1]);
  c.fillStyle = "rgba(255,240,200,0.75)";
  for (let i = 0; i < 4; i++) c.fillRect(ox - 18 + i * 11, oy + 4, 3.4, 9);
  for (const s of [-1, 1]) { /* feet gripping the branch */
    c.beginPath(); c.moveTo(ox + s * 11, oy + 42); c.lineTo(ox + s * 11, oy + 50);
    AG.stroke(c, "#d97c2e", 3.4);
  }

  /* brass telescope on a tripod */
  AG.shadow(c, 202, 404, 58, 8);
  for (const [fx, fy] of [[160, 402], [206, 406], [248, 400]]) {
    c.beginPath(); c.moveTo(202, 332); c.lineTo(fx, fy); AG.stroke(c, "#5d3f20", 6);
    c.beginPath(); c.moveTo(202, 332); c.lineTo(fx, fy); AG.stroke(c, "#8a6238", 2.4);
  }
  c.save(); c.translate(202, 322); c.rotate(-0.62);
  AG.rr(c, -58, -13, 128, 26, 12);
  AG.fill(c, AG.vgrad(c, -13, 13, [[0, "#e8c476"], [0.45, "#b8862e"], [1, "#7c5514"]]));
  AG.rr(c, 44, -16, 30, 32, 8); AG.fill(c, "#8a5f22");
  AG.ell(c, 74, 0, 6, 14); AG.fill(c, "#bfe8ff");
  AG.ell(c, 74, 0, 3.4, 9); AG.fill(c, "#5fa8d8");
  AG.rr(c, -76, -8, 20, 16, 6); AG.fill(c, "#6d4a14");
  for (const bx of [-34, 6, 40]) { c.fillStyle = "rgba(70,45,10,0.65)"; c.fillRect(bx, -13, 5, 26); }
  c.restore();
  AG.circ(c, 202, 330, 10); AG.fill(c, "#caa14e"); AG.stroke(c, "#7c5514", 2);

  /* potion shelves, right (difference 4: one bottle changes colour) */
  const shelfBottles = [
    [428, 58, "#2fbf8f", "☾", 0], [462, 48, "#e8a83c", "7", 2],
    [492, 62, v === 0 ? "#d84a9e" : "#3fae4a", "✦", 0], [526, 50, "#4a7ad8", "3", 1],
    [556, 56, "#9a5ae0", "♄", 0],
  ];
  for (const [x, h, col, mark, shape] of shelfBottles) AG.bottle(c, x, 214, 30, h, col, mark, shape);
  AG.woodShelf(c, 404, 214, 176);
  const lowBottles = [
    [430, 46, "#d86a3a", "5", 1], [462, 54, "#2a9ec4", "☿", 0],
    [496, 44, "#7ac74a", "2", 2], [528, 52, "#c23b4e", "9", 0],
  ];
  for (const [x, h, col, mark, shape] of lowBottles) AG.bottle(c, x, 296, 28, h, col, mark, shape);
  AG.book(c, 562, 272, 24, 46, "#5d2a6e", 0.1);
  AG.woodShelf(c, 404, 296, 176);
  /* trailing plant over the top shelf */
  for (let i = 0; i < 8; i++) {
    const x = 412 + i * 22, len = 26 + r() * 40;
    c.beginPath(); c.moveTo(x, 212); c.quadraticCurveTo(x + 6, 212 + len * 0.6, x - 2, 212 + len);
    AG.stroke(c, "rgba(44,110,70,0.8)", 2);
    AG.leaf(c, x - 2, 212 + len, 15, 5.5, 2.6 + r(), "#1d5c3a", "#45a363");
  }

  /* great night-bloom (difference 5: petal colour) */
  AG.shadow(c, 366, 406, 46, 8);
  c.beginPath(); c.moveTo(366, 398);
  c.bezierCurveTo(352, 350, 380, 326, 366, 292); AG.stroke(c, "#2c6b42", 5);
  AG.leaf(c, 352, 366, 52, 15, -1.05, "#175233", "#2f8f57");
  AG.leaf(c, 382, 382, 46, 14, 1.0, "#175233", "#35975e");
  AG.rr(c, 338, 392, 56, 15, 5); AG.fill(c, "#3f6b8a");
  c.beginPath(); c.moveTo(344, 407); c.lineTo(388, 407); c.lineTo(382, 430); c.lineTo(350, 430);
  c.closePath(); AG.fill(c, AG.vgrad(c, 407, 430, [[0, "#4a7d9e"], [1, "#2c4f66"]]));
  const petal = v === 0 ? ["#ff9ecb", "#d84a8c"] : ["#b79aff", "#7a4ae0"];
  AG.glow(c, 366, 282, 58, v === 0 ? "rgba(255,140,190,A)" : "rgba(160,120,255,A)", 0.34);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    AG.ell(c, 366 + Math.cos(a) * 21, 282 + Math.sin(a) * 21, 19, 11, a);
    AG.fill(c, AG.rgrad(c, 366, 282, 2, 42, [[0, petal[0]], [1, petal[1]]]));
  }
  AG.circ(c, 366, 282, 12);
  AG.fill(c, AG.rgrad(c, 362, 278, 1, 14, [[0, "#fff3b0"], [1, "#e8a83c"]]));
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.28;
    AG.circ(c, 366 + Math.cos(a) * 7, 282 + Math.sin(a) * 7, 1.8); AG.fill(c, "#a86a14");
  }

  /* butterfly (difference 7: present only in the original) */
  if (v === 0) {
    const bx = 424, by = 244 + Math.sin(t * 2.4) * 4;
    AG.glow(c, bx, by, 30, "rgba(120,220,255,A)", 0.3);
    for (const s of [-1, 1]) {
      AG.ell(c, bx + s * 13, by - 7, 15, 9, s * -0.55);
      AG.fill(c, AG.rgrad(c, bx, by, 2, 26, [[0, "#aee8ff"], [1, "#3a7ad8"]]));
      AG.ell(c, bx + s * 11, by + 8, 11, 7, s * 0.6);
      AG.fill(c, "#7a5ae0");
      AG.circ(c, bx + s * 16, by - 10, 2.6); AG.fill(c, "#fff3b0");
    }
    AG.ell(c, bx, by, 3.4, 13); AG.fill(c, "#2c2340");
    AG.circ(c, bx, by - 14, 4); AG.fill(c, "#2c2340");
  }

  /* candles on a stone ledge (difference 9: the tall candle is snuffed) */
  AG.rr(c, 118, 400, 92, 13, 5);
  AG.fill(c, AG.vgrad(c, 400, 413, [[0, "#6b7a72"], [1, "#3f4a44"]]));
  AG.candle(c, 142, 400, 44, t, v === 0);
  AG.candle(c, 172, 400, 30, t + 2, true);
  AG.candle(c, 196, 400, 20, t + 4, true);

  /* watering can (difference 8: copper vs sage) */
  const can = v === 0 ? ["#d88a4a", "#9a5a26"] : ["#8ab87a", "#557a44"];
  AG.shadow(c, 452, 432, 44, 7);
  AG.rr(c, 424, 392, 56, 38, 9);
  AG.fill(c, AG.vgrad(c, 392, 430, [[0, can[0]], [1, can[1]]]));
  c.beginPath(); c.moveTo(428, 400); c.lineTo(398, 378); c.lineTo(406, 368); c.lineTo(432, 390);
  c.closePath(); AG.fill(c, can[1]);
  AG.ell(c, 402, 372, 10, 6, -0.7); AG.fill(c, can[0]);
  c.beginPath(); c.arc(452, 392, 21, Math.PI, Math.PI * 2); AG.stroke(c, can[1], 6);
  AG.ell(c, 452, 392, 17, 5); AG.fill(c, "rgba(20,40,50,0.85)");
  c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(434, 398, 7, 26);

  /* stack of spell books + a tiny sprout */
  AG.book(c, 528, 424, 74, 17, "#6e2a3a", 0.03);
  AG.book(c, 524, 408, 64, 16, "#24506e", -0.04);
  AG.book(c, 530, 393, 52, 15, "#2c6b42", 0.05);
  AG.rr(c, 518, 368, 24, 18, 4); AG.fill(c, "#b4633a");
  AG.leaf(c, 530, 370, 24, 7, -0.5, "#2c8f57", "#5cc47e");
  AG.leaf(c, 530, 370, 20, 6, 0.55, "#2c8f57", "#5cc47e");

  /* the cat on the rug (difference 3: gold bell on the collar) */
  const cx = 306, cy = 424;
  AG.shadow(c, cx, cy + 26, 52, 9);
  c.beginPath(); /* tail curling round, striped */
  c.moveTo(cx + 34, cy + 16);
  c.bezierCurveTo(cx + 72, cy + 22, cx + 78, cy - 16, cx + 56, cy - 26);
  AG.stroke(c, "#3a3f52", 13);
  c.beginPath(); c.moveTo(cx + 34, cy + 16);
  c.bezierCurveTo(cx + 72, cy + 22, cx + 78, cy - 16, cx + 56, cy - 26);
  AG.stroke(c, "#565e7a", 7);
  AG.ell(c, cx, cy + 6, 38, 27);
  AG.fill(c, AG.vgrad(c, cy - 22, cy + 34, [[0, "#565e7a"], [1, "#333950"]]));
  AG.ell(c, cx - 4, cy + 14, 22, 16); AG.fill(c, "#d8dce8");
  for (const s of [-1, 1]) { /* front paws */
    AG.ell(c, cx + s * 15, cy + 30, 11, 6); AG.fill(c, "#454e68");
    c.beginPath(); c.moveTo(cx + s * 15 - 4, cy + 27); c.lineTo(cx + s * 15 - 4, cy + 33);
    c.moveTo(cx + s * 15 + 3, cy + 27); c.lineTo(cx + s * 15 + 3, cy + 33);
    AG.stroke(c, "rgba(20,24,38,0.6)", 1.6);
  }
  AG.circ(c, cx, cy - 26, 24);
  AG.fill(c, AG.vgrad(c, cy - 50, cy - 2, [[0, "#646e8c"], [1, "#3f4763"]]));
  for (const s of [-1, 1]) {
    c.beginPath(); c.moveTo(cx + s * 10, cy - 44); c.lineTo(cx + s * 22, cy - 62); c.lineTo(cx + s * 25, cy - 38);
    c.closePath(); AG.fill(c, "#454e68");
    c.beginPath(); c.moveTo(cx + s * 14, cy - 43); c.lineTo(cx + s * 20, cy - 55); c.lineTo(cx + s * 21, cy - 40);
    c.closePath(); AG.fill(c, "#e8a8b8");
  }
  for (let i = -1; i <= 1; i++) { /* forehead stripes */
    c.beginPath(); c.moveTo(cx + i * 8, cy - 48); c.lineTo(cx + i * 8, cy - 40);
    AG.stroke(c, "rgba(28,32,48,0.75)", 2.6);
  }
  for (const s of [-1, 1]) {
    AG.ell(c, cx + s * 10, cy - 28, 6.4, 7.4); AG.fill(c, "#8fe8b0");
    AG.ell(c, cx + s * 10, cy - 28, 2.2, 5.6); AG.fill(c, "#12240f");
    AG.circ(c, cx + s * 10 - 2, cy - 31, 1.6); AG.fill(c, "#fff");
    for (let wI = 0; wI < 3; wI++) {
      c.beginPath(); c.moveTo(cx + s * 16, cy - 16 + wI * 4);
      c.lineTo(cx + s * 34, cy - 19 + wI * 5);
      AG.stroke(c, "rgba(240,244,255,0.65)", 1.3);
    }
  }
  c.beginPath(); c.moveTo(cx - 3.4, cy - 18); c.lineTo(cx + 3.4, cy - 18); c.lineTo(cx, cy - 14.4);
  c.closePath(); AG.fill(c, "#e88aa0");
  c.beginPath(); c.arc(cx, cy - 13, 5, 0.15, Math.PI - 0.15); AG.stroke(c, "#2c3048", 1.8);
  c.beginPath(); c.arc(cx, cy - 8, 21, 0.25, Math.PI - 0.25); AG.stroke(c, "#c23b4e", 6);
  if (v === 0) {
    AG.glow(c, cx, cy + 12, 20, "rgba(255,205,90,A)", 0.45);
    AG.circ(c, cx, cy + 12, 7.5);
    AG.fill(c, AG.rgrad(c, cx - 2.5, cy + 9, 1, 9, [[0, "#fff3b0"], [1, "#d99a26"]]));
    c.beginPath(); c.moveTo(cx - 6, cy + 15); c.lineTo(cx + 6, cy + 15);
    AG.stroke(c, "#8a5f14", 1.8);
    AG.circ(c, cx, cy + 17.4, 1.8); AG.fill(c, "#8a5f14");
  }

  /* foreground ferns framing the corners */
  AG.fern(c, 26, 472, 1.05, -0.32, r, "#123d28", "#2f8f57");
  AG.fern(c, 578, 474, 1.1, 0.34, r, "#123d28", "#2f8f57");
  AG.fern(c, 556, 472, 0.72, 0.08, r, "#175233", "#3fae6b");
  AG.motes(c, r, 42, "rgba(255,226,160,0.55)", 430);
  AG.finish(c);
}
SCENES.push({
  name: "Glasshouse at Midnight",
  sub: "Moonlight, potion shelves and one very smug cat",
  seconds: 180,
  paint: paintGlasshouse,
  diffs: [
    { x: 478, y: 74, r: 42, label: "The moon lost a bite" },
    { x: 268, y: 104, r: 32, label: "The owl changed its scarf" },
    { x: 306, y: 436, r: 27, label: "The cat's bell vanished" },
    { x: 492, y: 183, r: 32, label: "A potion changed colour" },
    { x: 366, y: 282, r: 38, label: "The night-bloom turned violet" },
    { x: 352, y: 66, r: 31, label: "A hanging orb went dark" },
    { x: 424, y: 244, r: 30, label: "The butterfly fluttered away" },
    { x: 452, y: 410, r: 37, label: "The watering can was repainted" },
    { x: 142, y: 344, r: 29, label: "The tall candle was snuffed" },
  ],
});

/* ================= 2. The Potion Pantry ================= */
function paintPantry(c, v, t) {
  const r = AG.rng(2027);
  c.fillStyle = AG.vgrad(c, 0, H, [[0, "#4a2c1c"], [0.5, "#5d3a22"], [1, "#3a2415"]]);
  c.fillRect(0, 0, W, H);
  for (let y = 52; y < 340; y += 44)
    for (let x = 24 + ((Math.floor(y / 44) % 2) * 26); x < W; x += 52) {
      AG.sparkle(c, x, y, 7, "rgba(255,205,140,0.10)", 1);
      AG.circ(c, x, y, 2); AG.fill(c, "rgba(255,205,140,0.12)");
    }
  AG.glow(c, 110, 310, 310, "rgba(255,170,80,A)", 0.20);
  AG.glow(c, 512, 140, 250, "rgba(140,190,255,A)", 0.16);

  /* ceiling beam + hanging herb bundles (difference 4: middle bundle gone) */
  AG.rr(c, -6, 0, 612, 30, 4);
  AG.fill(c, AG.vgrad(c, 0, 30, [[0, "#5d3a1e"], [1, "#38220f"]]));
  c.fillStyle = "rgba(255,215,150,0.22)"; c.fillRect(0, 3, W, 3);
  [238, 292, 346].forEach((x, i) => {
    if (i === 1 && v === 1) return;
    c.beginPath(); c.moveTo(x, 28); c.lineTo(x, 54); AG.stroke(c, "#c8a86a", 2);
    for (let j = 0; j < 9; j++) {
      const a = Math.PI - 0.85 + (j / 8) * 1.7;
      AG.leaf(c, x, 58, 54 + (j % 3) * 10, 8.5, a, "#2c6b3a", "#57a85e");
    }
    AG.rr(c, x - 10, 49, 20, 10, 3); AG.fill(c, "#a83a3a");
  });
  /* garlic string by the window */
  c.beginPath(); c.moveTo(416, 30); c.lineTo(416, 150); AG.stroke(c, "#c8a86a", 2);
  for (let i = 0; i < 5; i++) {
    const y = 56 + i * 22;
    AG.ell(c, 416, y, 10.5, 12.5);
    AG.fill(c, AG.vgrad(c, y - 12, y + 12, [[0, "#f6ecd6"], [1, "#c9b088"]]));
    c.beginPath(); c.moveTo(416, y - 12); c.lineTo(416, y + 10);
    AG.stroke(c, "rgba(150,120,80,0.55)", 1.6);
  }

  /* rainy window, right (difference 7: curtain colour) */
  AG.shadow(c, 502, 252, 78, 9);
  AG.rr(c, 436, 46, 136, 202, 60);
  AG.fill(c, AG.vgrad(c, 46, 248, [[0, "#16283f"], [0.6, "#1d3a52"], [1, "#274b5e"]]));
  c.save(); AG.rr(c, 436, 46, 136, 202, 60); c.clip();
  AG.circ(c, 540, 84, 17); AG.fill(c, "#eef0d8");
  AG.circ(c, 532, 78, 15); AG.fill(c, "#1a3049");
  for (let i = 0; i < 26; i++) {
    const x = 440 + r() * 128, y = 50 + r() * 196;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 15 + r() * 12);
    AG.stroke(c, `rgba(190,225,255,${0.3 + r() * 0.45})`, 1.7);
    AG.circ(c, x - 4, y + 17 + r() * 10, 1.8); AG.fill(c, "rgba(200,232,255,0.8)");
  }
  c.beginPath(); c.moveTo(452, 248); c.lineTo(500, 120); c.lineTo(520, 248); c.closePath();
  AG.fill(c, "rgba(10,24,34,0.55)"); /* rooftop silhouette */
  AG.rr(c, 492, 196, 13, 16, 2); AG.fill(c, "#ffcf7a");
  c.restore();
  AG.rr(c, 436, 46, 136, 202, 60); AG.stroke(c, "#38220f", 9);
  c.beginPath(); c.moveTo(504, 48); c.lineTo(504, 246); AG.stroke(c, "#38220f", 6);
  c.beginPath(); c.moveTo(438, 148); c.lineTo(570, 148); AG.stroke(c, "#38220f", 6);
  const curtain = v === 0 ? ["#b84a32", "#7c2c1c"] : ["#1f8a7d", "#0f5c52"];
  for (const s of [-1, 1]) {
    const x = 504 + s * 62;
    c.beginPath();
    c.moveTo(x - s * 4, 40);
    c.bezierCurveTo(x + s * 26, 70, x + s * 20, 150, x + s * 27, 216);
    c.bezierCurveTo(x + s * 8, 196, x - s * 2, 150, x - s * 8, 96);
    c.bezierCurveTo(x - s * 10, 66, x - s * 8, 50, x - s * 4, 40);
    c.closePath();
    AG.fill(c, AG.vgrad(c, 40, 216, [[0, curtain[0]], [1, curtain[1]]]));
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + s * (2 + i * 7), 52);
      c.quadraticCurveTo(x + s * (10 + i * 6), 130, x + s * (8 + i * 7), 204);
      AG.stroke(c, "rgba(0,0,0,0.28)", 2.4);
    }
    AG.circ(c, x + s * 12, 168, 6); AG.fill(c, "#e8c476"); /* tie-back */
  }
  c.beginPath(); c.moveTo(428, 40); c.lineTo(580, 40); AG.stroke(c, "#8a5f22", 6);
  for (const x of [426, 582]) { AG.circ(c, x, 40, 8); AG.fill(c, "#caa14e"); }
  AG.rr(c, 428, 244, 152, 13, 5); AG.fill(c, AG.vgrad(c, 244, 257, [[0, "#7c4f28"], [1, "#4a2c14"]]));

  /* sill flower (difference 9: bloom colour) */
  AG.rr(c, 486, 222, 34, 24, 5); AG.fill(c, AG.vgrad(c, 222, 246, [[0, "#b4633a"], [1, "#7c3f22"]]));
  for (let i = 0; i < 6; i++)
    AG.leaf(c, 503, 224, 30, 8, -1.1 + i * 0.44, "#2c6b3a", "#57a85e");
  const bloom = v === 0 ? ["#ff8a7a", "#d84a3a"] : ["#ffe27a", "#e8a83c"];
  for (const [fx, fy] of [[488, 196], [516, 190], [503, 208]]) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      AG.ell(c, fx + Math.cos(a) * 7.5, fy + Math.sin(a) * 7.5, 7, 4.6, a);
      AG.fill(c, AG.rgrad(c, fx, fy, 1, 14, [[0, bloom[0]], [1, bloom[1]]]));
    }
    AG.circ(c, fx, fy, 4); AG.fill(c, "#fff3b0");
  }

  /* wall clock (difference 1: the time) */
  AG.shadow(c, 104, 158, 46, 7, 0.3);
  AG.circ(c, 104, 104, 50); AG.fill(c, AG.vgrad(c, 54, 154, [[0, "#7c4f28"], [1, "#4a2c14"]]));
  AG.circ(c, 104, 104, 43);
  AG.fill(c, AG.rgrad(c, 92, 90, 4, 60, [[0, "#fff8e2"], [1, "#e8d3a0"]]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.moveTo(104 + Math.sin(a) * 35, 104 - Math.cos(a) * 35);
    c.lineTo(104 + Math.sin(a) * (i % 3 ? 39 : 41), 104 - Math.cos(a) * (i % 3 ? 39 : 41));
    AG.stroke(c, "#5d3f1c", i % 3 ? 2 : 3.4);
  }
  c.fillStyle = "#5d3f1c"; c.font = "bold 15px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText("XII", 104, 76); c.fillText("VI", 104, 133);
  const hourA = (v === 0 ? 11.1 : 7.35) / 12 * Math.PI * 2;
  const minA = (v === 0 ? 5 : 21) / 60 * Math.PI * 2;
  c.beginPath(); c.moveTo(104, 104);
  c.lineTo(104 + Math.sin(hourA) * 22, 104 - Math.cos(hourA) * 22);
  AG.stroke(c, "#33220e", 5.4);
  c.beginPath(); c.moveTo(104, 104);
  c.lineTo(104 + Math.sin(minA) * 33, 104 - Math.cos(minA) * 33);
  AG.stroke(c, "#33220e", 3.6);
  AG.circ(c, 104, 104, 4.6); AG.fill(c, "#b8862e");
  AG.ell(c, 88, 82, 16, 9, -0.7); AG.fill(c, "rgba(255,255,255,0.35)");

  /* framed recipe card */
  AG.rr(c, 178, 62, 64, 82, 5); AG.fill(c, "#f2e3bc"); AG.stroke(c, "#6d421f", 5);
  AG.sparkle(c, 210, 88, 12, "#b8862e");
  c.fillStyle = "rgba(93,63,28,0.75)";
  for (let i = 0; i < 4; i++) c.fillRect(188, 108 + i * 9, 44 - (i % 2) * 12, 3);

  /* shelves of bottles and jars */
  const topRow = [
    [58, 56, "#2fbf8f", "☾", 0], [94, 46, "#e8a83c", "4", 2], [128, 60, "#d84a9e", "✦", 0],
    [164, 48, "#4a7ad8", "8", 1], [198, 58, "#9a5ae0", "♄", 0], [234, 46, "#d86a3a", "6", 2],
    [268, 60, "#2a9ec4", "☿", 0],
    [302, 54, "#7ac74a", v === 0 ? "7" : "3", 0], /* difference 2: label number */
    [338, 48, "#c23b4e", "1", 1], [372, 56, "#e8c476", "9", 0],
  ];
  for (const [x, h, col, mark, shape] of topRow) AG.bottle(c, x, 196, 29, h, col, mark, shape);
  AG.woodShelf(c, 30, 196, 372);
  const jarCols = ["#d88a3a", "#8a4ae0", v === 0 ? "#3fae6b" : "#d84a8c", "#2a7ac4", "#c4a03a"];
  jarCols.forEach((col, i) => { /* difference 3: third jar's contents */
    const x = 62 + i * 62;
    AG.shadow(c, x, 282, 24, 5, 0.3);
    AG.rr(c, x - 21, 234, 42, 46, 9);
    AG.fill(c, AG.vgrad(c, 234, 280, [[0, "rgba(220,245,240,0.6)"], [0.35, col], [1, col]]));
    for (let j = 0; j < 6; j++) {
      AG.circ(c, x - 13 + r() * 26, 248 + r() * 26, 3.4 + r() * 3);
      AG.fill(c, "rgba(255,255,255,0.30)");
    }
    AG.rr(c, x - 23, 226, 46, 11, 4); AG.fill(c, "#8a5f22");
    AG.rr(c, x - 15, 252, 30, 17, 3); AG.fill(c, "#f2e3bc");
    AG.circ(c, x, 260.5, 5); AG.stroke(c, "#8a5f22", 1.8);
  });
  AG.book(c, 392, 254, 26, 52, "#24506e", -0.08);
  AG.woodShelf(c, 30, 280, 372);

  /* work counter */
  AG.planks(c, 404, 66, "#54381f", "rgba(0,0,0,0.5)", r);
  AG.ell(c, 210, 440, 190, 24); AG.fill(c, AG.rgrad(c, 210, 440, 8, 195, [[0, "#2c5c50"], [1, "#173b35"]]));
  AG.ell(c, 210, 440, 156, 17); AG.stroke(c, "rgba(255,214,150,0.4)", 2.2);
  AG.rr(c, 24, 366, 396, 17, 6);
  AG.fill(c, AG.vgrad(c, 366, 383, [[0, "#96662f"], [0.4, "#6d421f"], [1, "#452712"]]));
  c.fillStyle = "rgba(255,215,150,0.3)"; c.fillRect(28, 368, 388, 2.6);
  for (const x of [40, 384]) {
    AG.rr(c, x, 383, 17, 62, 4); AG.fill(c, AG.vgrad(c, 383, 445, [[0, "#5d3a1e"], [1, "#38220f"]]));
  }
  AG.rr(c, 40, 424, 361, 10, 4); AG.fill(c, "#452712");
  AG.book(c, 96, 410, 56, 15, "#6e2a3a", 0.02);
  AG.bottle(c, 160, 424, 26, 44, "#2fbf8f", "5", 0);
  AG.bottle(c, 196, 424, 24, 38, "#d84a9e", "2", 2);
  AG.rr(c, 268, 392, 84, 32, 5); AG.fill(c, AG.vgrad(c, 392, 424, [[0, "#7c4f28"], [1, "#4a2c14"]]));
  AG.circ(c, 310, 408, 5); AG.fill(c, "#e8c476");

  /* mortar and pestle, candle cluster */
  AG.shadow(c, 84, 368, 36, 6);
  c.beginPath(); c.moveTo(52, 338); c.lineTo(116, 338);
  c.bezierCurveTo(112, 362, 98, 368, 84, 368);
  c.bezierCurveTo(70, 368, 56, 362, 52, 338); c.closePath();
  AG.fill(c, AG.vgrad(c, 338, 368, [[0, "#8a97a3"], [1, "#4c5866"]]));
  AG.ell(c, 84, 338, 32, 7); AG.fill(c, "#57a85e");
  for (let i = 0; i < 8; i++) AG.leaf(c, 62 + r() * 44, 336, 13, 4.5, r() * 6.28, "#2c6b3a", "#6fc47a");
  c.save(); c.translate(104, 330); c.rotate(0.65);
  AG.rr(c, -6, -34, 12, 40, 6); AG.fill(c, "#6b7a86"); c.restore();
  AG.candle(c, 140, 366, 34, t, true);
  AG.candle(c, 162, 366, 22, t + 3, true);

  /* open recipe book (difference 6: moon vs star illustration) */
  AG.shadow(c, 238, 368, 62, 7);
  c.save(); c.translate(238, 344);
  c.beginPath(); c.moveTo(0, -22);
  c.bezierCurveTo(-26, -32, -52, -30, -58, -24);
  c.lineTo(-58, 20); c.bezierCurveTo(-38, 12, -16, 13, 0, 22);
  c.bezierCurveTo(16, 13, 38, 12, 58, 20);
  c.lineTo(58, -24); c.bezierCurveTo(52, -30, 26, -32, 0, -22);
  c.closePath(); AG.fill(c, AG.vgrad(c, -32, 22, [[0, "#fff6dc"], [1, "#e8d3a0"]]));
  AG.stroke(c, "#8a6a38", 2);
  c.beginPath(); c.moveTo(0, -22); c.lineTo(0, 22); AG.stroke(c, "rgba(138,106,56,0.6)", 2);
  if (v === 0) {
    AG.circ(c, -29, -8, 13); AG.fill(c, "#e8b84e");
    AG.circ(c, -23, -13, 11); AG.fill(c, "#f7ead0");
  } else {
    AG.star(c, -29, -8, 15, "#e8b84e");
    AG.star(c, -29, -8, 15, "rgba(0,0,0,0)");
  }
  c.fillStyle = "rgba(93,63,28,0.8)";
  for (let i = 0; i < 3; i++) c.fillRect(-48, 6 + i * 7, 38 - i * 7, 2.8);
  for (let i = 0; i < 5; i++) c.fillRect(10, -16 + i * 8, 40 - (i % 2) * 11, 2.8);
  c.restore();

  /* brass balance (difference 5: pans level vs tipped) */
  const bx = 356;
  AG.shadow(c, bx, 368, 40, 6);
  AG.ell(c, bx, 364, 30, 7); AG.fill(c, AG.vgrad(c, 357, 371, [[0, "#e8c476"], [1, "#8a5f22"]]));
  AG.rr(c, bx - 3.4, 292, 6.8, 72, 3); AG.fill(c, "#b8862e");
  AG.circ(c, bx, 288, 8); AG.fill(c, "#e8c476"); AG.stroke(c, "#8a5f22", 2);
  const tilt = v === 0 ? 0 : 0.30;
  c.save(); c.translate(bx, 300); c.rotate(tilt);
  AG.rr(c, -58, -3, 116, 6, 3); AG.fill(c, "#caa14e");
  c.restore();
  for (const s of [-1, 1]) {
    const px = bx + s * 54 * Math.cos(tilt), py = 300 + s * 54 * Math.sin(tilt);
    for (const off of [-15, 0, 15]) {
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + off, py + 26);
      AG.stroke(c, "rgba(220,190,130,0.8)", 1.5);
    }
    c.beginPath(); c.arc(px, py + 24, 19, 0.12, Math.PI - 0.12);
    AG.fill(c, AG.vgrad(c, py + 24, py + 44, [[0, "#e8c476"], [1, "#8a5f22"]]));
  }
  if (v === 1) { /* the heavy brass weight that tips it */
    const px = bx + 54 * Math.cos(tilt), py = 300 + 54 * Math.sin(tilt);
    AG.rr(c, px - 9, py + 12, 18, 15, 4); AG.fill(c, "#5d6b7a");
    AG.circ(c, px, py + 9, 5); AG.stroke(c, "#5d6b7a", 3);
  } else {
    const px = bx + 54;
    for (let i = 0; i < 3; i++) { AG.circ(c, px - 8 + i * 8, 323, 5.4); AG.fill(c, "#d84a9e"); }
  }
  const lx = bx - 54 * Math.cos(tilt), ly = 300 - 54 * Math.sin(tilt);
  AG.bottle(c, lx, ly + 38, 19, 32, "#2fbf8f", null, 2);

  /* hanging ladle (difference 8: present only in the original) */
  if (v === 0) {
    AG.circ(c, 434, 288, 4.6); AG.fill(c, "#caa14e");
    c.beginPath(); c.moveTo(434, 292); c.lineTo(434, 336); AG.stroke(c, "#aeb9c4", 5.4);
    AG.ell(c, 434, 351, 16.5, 13); AG.fill(c, AG.rgrad(c, 427, 344, 2, 20, [[0, "#eef3f8"], [1, "#7c8a97"]]));
    AG.ell(c, 434, 348, 11.5, 8); AG.fill(c, "#d84a3a");
    AG.ell(c, 430, 345.5, 4.5, 2.6, -0.4); AG.fill(c, "rgba(255,190,150,0.8)");
  }

  /* crate of bottles under the window + a stool */
  AG.shadow(c, 508, 448, 66, 8);
  AG.rr(c, 452, 396, 112, 52, 6); AG.fill(c, AG.vgrad(c, 396, 448, [[0, "#7c4f28"], [1, "#452712"]]));
  for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(0,0,0,0.3)"; c.fillRect(452, 410 + i * 15, 112, 2.6); }
  AG.bottle(c, 478, 400, 26, 48, "#4a7ad8", "3", 0);
  AG.bottle(c, 512, 400, 24, 42, "#e8a83c", "8", 2);
  AG.bottle(c, 542, 400, 25, 50, "#2fbf8f", "☾", 0);
  AG.ell(c, 410, 398, 30, 9); AG.fill(c, AG.vgrad(c, 389, 407, [[0, "#96662f"], [1, "#5d3a1e"]]));
  for (const dx of [-20, 20]) {
    c.beginPath(); c.moveTo(410 + dx * 0.7, 404); c.lineTo(410 + dx, 446);
    AG.stroke(c, "#452712", 7);
  }
  AG.book(c, 410, 386, 46, 13, "#5d2a6e", -0.05);

  AG.motes(c, r, 36, "rgba(255,214,150,0.5)", 420);
  AG.finish(c);
}
SCENES.push({
  name: "The Potion Pantry",
  sub: "Rain on the window, herbs overhead, recipes everywhere",
  seconds: 180,
  paint: paintPantry,
  diffs: [
    { x: 104, y: 104, r: 52, label: "The clock tells a different time" },
    { x: 302, y: 164, r: 31, label: "A bottle label was renumbered" },
    { x: 186, y: 256, r: 32, label: "A jar's contents changed colour" },
    { x: 292, y: 88, r: 40, label: "A herb bundle is missing" },
    { x: 356, y: 318, r: 44, label: "The balance tipped" },
    { x: 209, y: 336, r: 31, label: "The recipe drawing changed" },
    { x: 548, y: 140, r: 34, label: "The curtain changed colour" },
    { x: 434, y: 326, r: 30, label: "The ladle vanished" },
    { x: 503, y: 200, r: 32, label: "The sill flowers turned yellow" },
  ],
});
