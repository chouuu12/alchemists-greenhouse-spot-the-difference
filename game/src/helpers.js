"use strict";
/* Shared painting kit for The Alchemist's Greenhouse.
   Every scene is painted in a 600x470 logical space on a 900x705 canvas,
   so both panels render identically except for the deliberate differences.
   A seeded RNG is re-created for every paint, which keeps scattered props
   (stars, leaves, bubbles, dust) in exactly the same place on both sides. */
const AG = (() => {
  const W = 600, H = 470;

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
  const lerp = (a, b, t) => a + (b - a) * t;

  function vgrad(c, y0, y1, stops) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    for (const [o, col] of stops) g.addColorStop(o, col);
    return g;
  }
  function rgrad(c, x, y, r0, r1, stops) {
    const g = c.createRadialGradient(x, y, r0, x, y, r1);
    for (const [o, col] of stops) g.addColorStop(o, col);
    return g;
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function ell(c, x, y, rx, ry, rot = 0) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
  function fill(c, style) { c.fillStyle = style; c.fill(); }
  function stroke(c, style, w) { c.strokeStyle = style; c.lineWidth = w; c.stroke(); }

  /* Soft contact shadow so props sit on surfaces instead of floating. */
  function shadow(c, x, y, rx, ry, alpha = 0.32) {
    ell(c, x, y, rx, ry);
    fill(c, rgrad(c, x, y, 1, rx, [[0, `rgba(0,0,0,${alpha})`], [1, "rgba(0,0,0,0)"]]));
  }
  /* Warm or cool light pool. */
  function glow(c, x, y, r, color, alpha = 0.5) {
    circ(c, x, y, r);
    fill(c, rgrad(c, x, y, 1, r, [[0, color.replace("A", alpha)], [1, color.replace("A", 0)]]));
  }
  function star(c, x, y, r, color) {
    c.save(); c.translate(x, y); c.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.45 : r, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); fill(c, color); c.restore();
  }
  function sparkle(c, x, y, r, color, alpha = 0.9) {
    c.save(); c.globalAlpha = alpha; c.beginPath();
    c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r); fill(c, color); c.restore();
  }
  /* One leaf: pointed oval with a centre vein and a lighter top edge. */
  function leaf(c, x, y, len, wid, angle, base, light) {
    c.save(); c.translate(x, y); c.rotate(angle);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(wid, -len * 0.32, wid * 0.72, -len * 0.82, 0, -len);
    c.bezierCurveTo(-wid * 0.72, -len * 0.82, -wid, -len * 0.32, 0, 0);
    fill(c, vgrad(c, 0, -len, [[0, base], [1, light]]));
    c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(2, -len * 0.5, 0, -len + 4);
    stroke(c, "rgba(230,255,225,0.35)", 1.6);
    c.restore();
  }
  function fern(c, x, y, scale, angle, r, dark, light) {
    c.save(); c.translate(x, y); c.rotate(angle); c.scale(scale, scale);
    for (let i = 0; i < 9; i++) {
      const t = i / 8, len = 64 * (1 - t * 0.55);
      leaf(c, 0, -t * 58, len * 0.62, 9, -0.95 + t * 0.25, dark, light);
      leaf(c, 0, -t * 58, len * 0.62, 9, 0.95 - t * 0.25, dark, light);
    }
    leaf(c, 0, -56, 44, 8, (r() - 0.5) * 0.2, dark, light);
    c.restore();
  }
  /* Potion bottle with glass highlight, liquid, cork and a paper label. */
  function bottle(c, x, y, w, h, liquid, labelMark, shape = 0) {
    shadow(c, x, y + 2, w * 0.62, 5, 0.3);
    const neckW = w * (shape === 1 ? 0.34 : 0.44), bodyY = y - h * 0.72;
    c.beginPath();
    if (shape === 2) { /* round flask */
      c.arc(x, y - h * 0.34, w * 0.52, 0, Math.PI * 2);
    } else {
      rr(c, x - w / 2, bodyY, w, h * 0.72, w * 0.3);
    }
    fill(c, vgrad(c, bodyY, y, [[0, "rgba(215,245,240,0.55)"], [0.4, liquid], [1, liquid]]));
    c.save(); c.clip();
    ell(c, x, y - h * 0.66, w * 0.55, h * 0.1); fill(c, "rgba(255,255,255,0.28)");
    rr(c, x - w * 0.36, bodyY + 5, w * 0.17, h * 0.6, 5); fill(c, "rgba(255,255,255,0.5)");
    c.restore();
    rr(c, x - neckW / 2, y - h, neckW, h * 0.34, 3);
    fill(c, "rgba(205,238,232,0.75)");
    rr(c, x - neckW * 0.42, y - h - 7, neckW * 0.84, 10, 3);
    fill(c, vgrad(c, y - h - 7, y - h + 3, [[0, "#d8ab72"], [1, "#9a6c38"]]));
    if (labelMark !== null) {
      rr(c, x - w * 0.34, y - h * 0.52, w * 0.68, h * 0.34, 3);
      fill(c, "#f2e3bc"); stroke(c, "rgba(120,85,35,0.55)", 1);
      c.fillStyle = "#6d4c1c"; c.font = `bold ${Math.max(11, w * 0.42)}px Georgia, serif`;
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(labelMark, x, y - h * 0.345);
    }
  }
  function book(c, x, y, w, h, cover, angle = 0) {
    c.save(); c.translate(x, y); c.rotate(angle);
    shadow(c, 2, h / 2 + 3, w * 0.55, 5, 0.3);
    rr(c, -w / 2, -h / 2, w, h, 3); fill(c, cover);
    rr(c, -w / 2 + 4, -h / 2 + 3, w - 7, h - 6, 2); fill(c, "rgba(255,244,205,0.16)");
    c.fillStyle = "rgba(255,226,150,0.85)";
    c.fillRect(-w / 2 + 6, -h / 2 + 7, w - 12, 2.4);
    c.fillRect(-w / 2 + 6, h / 2 - 10, w - 12, 2.4);
    circ(c, 0, 0, Math.min(w, h) * 0.17); stroke(c, "rgba(255,226,150,0.8)", 1.8);
    c.restore();
  }
  function candle(c, x, y, h, t, lit = true) {
    if (lit) glow(c, x, y - h - 12, 46, "rgba(255,176,66,A)", 0.34);
    shadow(c, x, y + 2, 17, 4.5, 0.3);
    ell(c, x, y, 16, 5); fill(c, vgrad(c, y - 5, y + 5, [[0, "#e8c476"], [1, "#8a5f22"]]));
    rr(c, x - 7, y - h, 14, h, 4);
    fill(c, vgrad(c, y - h, y, [[0, "#fff6dc"], [1, "#e3c491"]]));
    c.beginPath(); c.moveTo(x - 7, y - h + 4);
    c.quadraticCurveTo(x - 3, y - h + 16, x - 6, y - h + 24);
    c.quadraticCurveTo(x - 1, y - h + 12, x + 3, y - h + 5);
    c.closePath(); fill(c, "rgba(255,250,230,0.9)");
    if (!lit) {
      c.beginPath(); c.moveTo(x, y - h - 2);
      c.quadraticCurveTo(x + 5, y - h - 12, x + 1, y - h - 20);
      stroke(c, "rgba(200,205,215,0.65)", 2);
      return;
    }
    const fl = Math.sin(t * 7 + x) * 2.2;
    c.save(); c.translate(x + fl * 0.4, y - h - 3); c.rotate(fl * 0.03);
    c.beginPath();
    c.moveTo(0, 2); c.bezierCurveTo(7, -4, 5, -16, 0, -25);
    c.bezierCurveTo(-5, -16, -7, -4, 0, 2);
    fill(c, rgrad(c, 0, -6, 1, 20, [[0, "#fff8d8"], [0.45, "#ffc94e"], [1, "rgba(240,110,30,0.85)"]]));
    ell(c, 0, -6, 2.6, 6); fill(c, "#fffdf0");
    c.restore();
  }
  function woodShelf(c, x, y, w) {
    rr(c, x, y, w, 13, 4);
    fill(c, vgrad(c, y, y + 13, [[0, "#8a5a30"], [0.35, "#6d421f"], [1, "#452712"]]));
    c.fillStyle = "rgba(255,215,150,0.28)"; c.fillRect(x + 3, y + 1.5, w - 6, 2);
    for (const bx of [x + 16, x + w - 26]) {
      c.beginPath(); c.moveTo(bx, y + 13); c.lineTo(bx + 10, y + 13); c.lineTo(bx + 2, y + 30);
      c.closePath(); fill(c, "#3a2210");
    }
  }
  function planks(c, y0, h, base, dark, r) {
    c.fillStyle = base; c.fillRect(0, y0, W, h);
    for (let y = y0; y < y0 + h; y += 26) {
      c.fillStyle = "rgba(0,0,0,0.28)"; c.fillRect(0, y, W, 2);
      c.fillStyle = "rgba(255,220,160,0.10)"; c.fillRect(0, y + 2, W, 2);
      const off = (Math.floor(y / 26) % 2) * 90;
      for (let x = off; x < W; x += 180) { c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(x, y, 2, 26); }
    }
    for (let i = 0; i < 46; i++) {
      c.strokeStyle = `rgba(0,0,0,${0.05 + r() * 0.08})`; c.lineWidth = 1.2;
      const y = y0 + r() * h, x = r() * W;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 34, y + (r() - 0.5) * 5, x + 74, y); c.stroke();
    }
    c.fillStyle = dark; c.fillRect(0, y0, W, 3);
  }
  /* Drifting dust motes / fireflies that catch the light. */
  function motes(c, r, n, color, yMax = H) {
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * yMax, rad = 0.8 + r() * 2.1;
      circ(c, x, y, rad * 3.2);
      fill(c, rgrad(c, x, y, 0, rad * 3.2, [[0, color], [1, "rgba(255,255,255,0)"]]));
    }
  }
  /* Pre-rendered film grain, tiled at low alpha for a painted finish. */
  let grainPattern = null;
  function grain(c) {
    if (!grainPattern) {
      const g = document.createElement("canvas"); g.width = g.height = 140;
      const gc = g.getContext("2d"), img = gc.createImageData(140, 140), r = rng(777);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 118 + Math.floor(r() * 120);
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
      }
      gc.putImageData(img, 0, 0);
      grainPattern = c.createPattern(g, "repeat");
    }
    c.save(); c.globalAlpha = 0.055; c.globalCompositeOperation = "overlay";
    c.fillStyle = grainPattern; c.fillRect(0, 0, W, H); c.restore();
  }
  function vignette(c, strength = 0.42) {
    c.fillStyle = rgrad(c, W / 2, H / 2, H * 0.42, H * 0.98,
      [[0, "rgba(0,0,0,0)"], [1, `rgba(2,6,12,${strength})`]]);
    c.fillRect(0, 0, W, H);
  }
  function finish(c) { grain(c); vignette(c); }

  return { W, H, rng, pick, lerp, vgrad, rgrad, rr, ell, circ, fill, stroke,
           shadow, glow, star, sparkle, leaf, fern, bottle, book, candle,
           woodShelf, planks, motes, finish };
})();
