/* ---- gift reveal: inside the box, then flowers flood the screen and fall away to chapter 1 ---- */
const reveal = document.getElementById("giftReveal"),
  box3d = document.getElementById("box3d"),
  bqEl = document.getElementById("bq"),
  popRing = document.getElementById("popRing"),
  popCanvas = document.getElementById("popCanvas"),
  pctx = popCanvas.getContext("2d");
function flowerHead(type) {
  const rot = (k, n, off = 0) =>
    `rotate(${(((k + off) * 360) / n).toFixed(1)} 50 40)`;
  let h = "";
  if (type === "alstro") {
    for (let k = 0; k < 6; k++) {
      const big = k % 2 === 0;
      h += `<ellipse cx="50" cy="${big ? 20 : 24}" rx="${big ? 10.5 : 8.5}" ry="${big ? 19 : 15}" fill="${big ? "#e58aa3" : "#f2aabb"}" stroke="#c96d89" stroke-width=".7" transform="${rot(k, 6)}"/>`;
    }
    for (let k = 0; k < 6; k++)
      h += `<path d="M50 36 L50 ${k % 2 ? 29 : 23}" stroke="#a84f6b" stroke-width="1.1" stroke-linecap="round" transform="${rot(k, 6)}"/>`;
    h += '<circle cx="50" cy="40" r="3.6" fill="#f2cf72"/>';
  } else if (type === "gerbera") {
    for (let k = 0; k < 16; k++)
      h += `<ellipse cx="50" cy="20" rx="4.4" ry="19" fill="#f2c64e" stroke="#dba936" stroke-width=".5" transform="${rot(k, 16)}"/>`;
    for (let k = 0; k < 16; k++)
      h += `<ellipse cx="50" cy="27" rx="3.6" ry="12.5" fill="#f9dc6e" transform="${rot(k, 16, 0.5)}"/>`;
    h +=
      '<circle cx="50" cy="40" r="9.5" fill="#6b4a33"/><circle cx="50" cy="40" r="6" fill="#8b6240"/><circle cx="50" cy="40" r="2.6" fill="#b58a58"/>';
  } else {
    for (let k = 0; k < 5; k++)
      h += `<ellipse cx="50" cy="22" rx="15" ry="18" fill="#fffdf8" stroke="#e2d9c7" stroke-width=".8" transform="${rot(k, 5)}"/>`;
    for (let k = 0; k < 5; k++)
      h += `<ellipse cx="50" cy="29" rx="11" ry="13" fill="#fffaf0" stroke="#eadfcb" stroke-width=".7" transform="${rot(k, 5, 0.5)}"/>`;
    h +=
      '<circle cx="50" cy="40" r="5.5" fill="#dfe6b7"/><circle cx="50" cy="40" r="2.2" fill="#e9c16c"/>';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 -2 84 84" width="200" height="200">${h}</svg>`;
}
const FTYPES = ["alstro", "gerbera", "lisi"],
  SPR = {};
function drawHead(c, type) {
  const pt = (cx, cy, rx, ry, deg, fill, stroke, lw) => {
    c.save();
    c.translate(50, 40);
    c.rotate((deg * Math.PI) / 180);
    c.beginPath();
    c.ellipse(cx - 50, cy - 40, rx, ry, 0, 0, 6.2832);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }
    c.restore();
  };
  const dot = (r, f) => {
    c.beginPath();
    c.arc(50, 40, r, 0, 6.2832);
    c.fillStyle = f;
    c.fill();
  };
  if (type === "alstro") {
    for (let k = 0; k < 6; k++) {
      const big = k % 2 === 0;
      pt(
        50,
        big ? 20 : 24,
        big ? 10.5 : 8.5,
        big ? 19 : 15,
        k * 60,
        big ? "#e58aa3" : "#f2aabb",
        "#c96d89",
        0.7,
      );
    }
    c.strokeStyle = "#a84f6b";
    c.lineWidth = 1.1;
    c.lineCap = "round";
    for (let k = 0; k < 6; k++) {
      c.save();
      c.translate(50, 40);
      c.rotate((k * Math.PI) / 3);
      c.beginPath();
      c.moveTo(0, -4);
      c.lineTo(0, k % 2 ? -11 : -17);
      c.stroke();
      c.restore();
    }
    dot(3.6, "#f2cf72");
  } else if (type === "gerbera") {
    for (let k = 0; k < 16; k++)
      pt(50, 20, 4.4, 19, k * 22.5, "#f2c64e", "#dba936", 0.5);
    for (let k = 0; k < 16; k++)
      pt(50, 27, 3.6, 12.5, (k + 0.5) * 22.5, "#f9dc6e");
    dot(9.5, "#6b4a33");
    dot(6, "#8b6240");
    dot(2.6, "#b58a58");
  } else {
    for (let k = 0; k < 5; k++)
      pt(50, 22, 15, 18, k * 72, "#fffdf8", "#e2d9c7", 0.8);
    for (let k = 0; k < 5; k++)
      pt(50, 29, 11, 13, (k + 0.5) * 72, "#fffaf0", "#eadfcb", 0.7);
    dot(5.5, "#dfe6b7");
    dot(2.2, "#e9c16c");
  }
}
FTYPES.forEach((t) => {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 200;
  const c = cv.getContext("2d");
  c.scale(200 / 84, 200 / 84);
  c.translate(-8, 2);
  drawHead(c, t);
  SPR[t] = cv;
});
let parts = [],
  bigs = [],
  raf = 0,
  lastT = 0,
  T0 = 0,
  fallInit = false,
  W = 0,
  H = 0,
  revT = [];
const PAL = [
  "#d889a0",
  "#e58aa3",
  "#f2aabb",
  "#e8a08f",
  "#f2c64e",
  "#f9dc6e",
  "#f5b942",
  "#fffdf8",
  "#f7f0e1",
  "#d8b57b",
  "#b8945d",
  "#8aa57c",
];
function later(fn, ms) {
  revT.push(setTimeout(fn, ms));
}
const easeOut = (u) => 1 - Math.pow(1 - u, 3),
  easeBack = (u) => {
    const c = 1.70158;
    return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
  };
function sizeCanvas() {
  const d = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth;
  H = innerHeight;
  popCanvas.width = W * d;
  popCanvas.height = H * d;
  pctx.setTransform(d, 0, 0, d, 0, 0);
}
function burst(n, ox, oy) {
  for (let i = 0; i < n; i++) {
    const a = ((-90 + (Math.random() * 2 - 1) * 62) * Math.PI) / 180,
      sp = 620 + Math.random() * 820,
      r = Math.random();
    const k =
      r < 0.35 ? "petal" : r < 0.6 ? "rect" : r < 0.8 ? "streamer" : "spark";
    parts.push({
      k,
      x: ox + (Math.random() * 2 - 1) * 14,
      y: oy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      rot: Math.random() * 6.28,
      vr: (Math.random() * 2 - 1) * 9,
      flap: Math.random() * 6.28,
      vf: 6 + Math.random() * 8,
      ph: Math.random() * 6.28,
      sw: 2 + Math.random() * 3,
      s: k === "spark" ? 6 + Math.random() * 5 : 7 + Math.random() * 6,
      c: PAL[(Math.random() * PAL.length) | 0],
      t: 0,
      life: 2.2 + Math.random() * 1.2,
    });
  }
}
function drawPiece(p) {
  const c = pctx;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rot);
  c.globalAlpha = Math.min(1, (p.life - p.t) / 0.8);
  c.fillStyle = p.c;
  c.strokeStyle = "rgba(90,70,50,.2)";
  c.lineWidth = 0.8;
  if (p.k === "petal") {
    c.beginPath();
    c.ellipse(0, 0, p.s * 0.45, p.s, 0, 0, 6.283);
    c.fill();
    c.stroke();
  } else if (p.k === "rect") {
    c.scale(1, Math.cos(p.flap));
    c.fillRect(-p.s * 0.5, -p.s * 0.3, p.s, p.s * 0.6);
  } else if (p.k === "streamer") {
    c.strokeStyle = p.c;
    c.lineWidth = 3.2;
    c.lineCap = "round";
    c.beginPath();
    const L = p.s * 3;
    for (let i = 0; i <= 8; i++) {
      const yy = (i / 8 - 0.5) * L,
        xx = Math.sin(i * 0.9 + p.flap) * p.s * 0.45;
      i ? c.lineTo(xx, yy) : c.moveTo(xx, yy);
    }
    c.stroke();
  } else {
    const s = p.s;
    c.fillStyle = "#e7c27a";
    c.beginPath();
    c.moveTo(0, -s);
    c.quadraticCurveTo(0, 0, s, 0);
    c.quadraticCurveTo(0, 0, 0, s);
    c.quadraticCurveTo(0, 0, -s, 0);
    c.quadraticCurveTo(0, 0, 0, -s);
    c.fill();
  }
  c.restore();
}
function spawnFlowers(ox, oy) {
  bigs = [];
  const base = Math.max(90, Math.min(190, W / 3.4)),
    R = Math.random;
  for (let i = 0; i < 56; i++) {
    const a = ((-90 + (R() * 2 - 1) * 80) * Math.PI) / 180,
      sp = 800 + R() * 900;
    bigs.push({
      t: FTYPES[i % 3],
      kind: "burst",
      x: ox,
      y: oy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      s: base * (0.6 + R() * 0.7),
      rot: R() * 6.28,
      vr: (R() * 2 - 1) * 3,
      born: 0,
      sc: 0,
    });
  }
  const maxd = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)),
    step = base * 0.5;
  for (let layer = 0; layer < 3; layer++)
    for (let gx = -1; gx < W / step + 1; gx++)
      for (let gy = -1; gy < H / step + 1; gy++) {
        const x = (gx + R()) * step,
          y = (gy + R()) * step,
          d = Math.hypot(x - ox, y - oy) / maxd;
        bigs.push({
          t: FTYPES[(R() * 3) | 0],
          kind: "bloom",
          x,
          y,
          vx: 0,
          vy: 0,
          s: base * (0.7 + R() * 0.8),
          rot: R() * 6.28,
          vr: (R() * 2 - 1) * 0.6,
          born: 0.3 + d * 1.2 + R() * 0.25,
          sc: 0,
        });
      }
  bigs.sort((a, b) => a.born - b.born);
}
function loop(now) {
  const dt = Math.min(0.034, (now - lastT) / 1000 || 0.016);
  lastT = now;
  pctx.clearRect(0, 0, W, H);
  if (T0) {
    const T = (now - T0) / 1000;
    if (!fallInit && T >= 2.45) {
      fallInit = true;
      bigs.forEach((b) => {
        b.fallAt = 2.5 + (1 - b.y / H) * 0.45 + Math.random() * 0.35;
        b.vy = Math.max(0, b.vy);
      });
    }
    bigs = bigs.filter((b) => {
      const falling = b.fallAt !== undefined && T >= b.fallAt;
      if (falling) {
        b.vy += 1900 * dt;
        b.y += b.vy * dt;
        if (b.y > H + b.s) return false;
      } else if (b.kind === "burst") {
        const dr = Math.exp(-2.2 * dt);
        b.vx *= dr;
        b.vy *= dr;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }
      b.rot += b.vr * dt;
      b.sc =
        b.kind === "burst"
          ? 0.25 + 0.75 * easeOut(Math.min(1, T / 0.6))
          : T < b.born
            ? 0
            : easeBack(Math.min(1, (T - b.born) / 0.5));
      if (b.sc > 0.01 && SPR[b.t]) {
        const c = pctx;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.rot);
        c.scale(b.sc, b.sc);
        c.drawImage(SPR[b.t], -b.s / 2, -b.s / 2, b.s, b.s);
        c.restore();
      }
      return true;
    });
    if (fallInit && !bigs.length) {
      resetReveal();
      return;
    }
  }
  parts = parts.filter((p) => {
    p.t += dt;
    if (p.t > p.life || p.y > H + 60) return false;
    const dr = Math.exp(-2.3 * dt);
    p.vx *= dr;
    p.vy = (p.vy + 560 * dt) * dr;
    p.x += p.vx * dt + Math.sin(p.t * p.sw + p.ph) * 26 * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.flap += p.vf * dt;
    drawPiece(p);
    return true;
  });
  raf = requestAnimationFrame(loop);
}
function pop() {
  sizeCanvas();
  const r = bqEl.getBoundingClientRect(),
    ox = r.left,
    oy = r.top - 4;
  box3d.classList.remove("shake");
  box3d.classList.add("pop");
  reveal.classList.add("popped");
  popRing.classList.add("go");
  spawnFlowers(ox, oy);
  burst(45, ox, oy);
  T0 = performance.now();
  later(() => {
    show(1);
    reveal.classList.add("clear");
  }, 2400);
}
function playReveal() {
  lastT = performance.now();
  raf = requestAnimationFrame(loop);
  later(() => box3d.classList.add("shake"), 800);
  later(pop, 1200);
}
function resetReveal() {
  revT.forEach(clearTimeout);
  revT = [];
  cancelAnimationFrame(raf);
  parts = [];
  bigs = [];
  T0 = 0;
  fallInit = false;
  pctx.clearRect(0, 0, W || 1, H || 1);
  reveal.classList.remove("show", "popped");
  reveal.setAttribute("aria-hidden", "true");
  box3d.classList.remove("shake", "pop");
  popRing.classList.remove("go");
}
function openGift() {
  if (giftOpened) return;
  if (needsChristmasNote()) return; // "better to wait for christmas" pop-up
  giftOpened = true;
  startMusic(); // must run inside the tap so the browser allows audio
  const g = document.getElementById("gift");
  g.classList.add("open");
  later(() => {
    const r = g.querySelector(".boxbody").getBoundingClientRect();
    box3d.style.setProperty("--k", r.width / 200);
    box3d.style.left = r.left + r.width / 2 - 100 + "px";
    box3d.style.top = r.bottom - 140 + "px";
    reveal.classList.remove("clear");
    reveal.classList.add("show");
    reveal.setAttribute("aria-hidden", "false");
    playReveal();
  }, 450);
}
