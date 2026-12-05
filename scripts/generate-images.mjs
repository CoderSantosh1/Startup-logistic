// Generates every illustration and the logo used by the site into public/image.
// Run with: node scripts/generate-images.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "image");
mkdirSync(out, { recursive: true });

const W = 1600;
const H = 1000;

let uid = 0;
const id = (p) => `${p}${++uid}`;

const svg = (body, defs = "", w = W, h = H) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>\n`;

const linear = (gid, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${gid}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join("")}</linearGradient>`;

const radial = (gid, stops) =>
  `<radialGradient id="${gid}">${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join("")}</radialGradient>`;

// ---------- palettes ----------
const P = {
  sunset: { sky: ["#3b2a5c", "#8a5a8f", "#e59a7a", "#f6c99a"], sun: "#ffd9a0", sea: ["#6b6f9a", "#2c2f55"], land: ["#b8643a", "#5e2c1e"], cloud: "#f3b49a" },
  dusk: { sky: ["#141b3a", "#3c3b72", "#b2607a", "#f0a86f"], sun: "#ffc98a", sea: ["#3d4677", "#151a38"], land: ["#4d3044", "#1d1424"], cloud: "#c87d8e" },
  day: { sky: ["#3d7fc4", "#79b1de", "#bfe0f2", "#eaf6fb"], sun: "#fff6d8", sea: ["#2f7fae", "#14466b"], land: ["#7d9a5a", "#3e5a32"], cloud: "#ffffff" },
  dawn: { sky: ["#2b3f6b", "#7d86b8", "#f2b6a0", "#fde3c4"], sun: "#fff0c8", sea: ["#5f7aa8", "#263a63"], land: ["#8a6a5a", "#3d2a2a"], cloud: "#f8d0bf" },
  night: { sky: ["#05081a", "#101a3e", "#1f2c5c", "#3a3f72"], sun: "#f4f1d6", sea: ["#1a2450", "#070b20"], land: ["#1b1e36", "#08091a"], cloud: "#2a3466" },
};

// ---------- building blocks ----------
function sky(p, defs) {
  const g = id("sky");
  defs.push(linear(g, [[0, p.sky[0]], [0.45, p.sky[1]], [0.75, p.sky[2]], [1, p.sky[3]]]));
  return `<rect width="${W}" height="${H}" fill="url(#${g})"/>`;
}

function sun(p, defs, x, y, r = 70) {
  const g = id("sun");
  defs.push(radial(g, [[0, p.sun, 1], [0.35, p.sun, 0.55], [1, p.sun, 0]]));
  return `<circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#${g})"/><circle cx="${x}" cy="${y}" r="${r}" fill="${p.sun}"/>`;
}

function stars(n = 90) {
  let s = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H * 0.5).toFixed(0)}" r="${(rnd() * 1.8 + 0.4).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.7 + 0.3).toFixed(2)}"/>`;
  }
  return s;
}

function clouds(p, y = 180, op = 0.55) {
  const c = (x, yy, s) =>
    `<g transform="translate(${x} ${yy}) scale(${s})" opacity="${op}" fill="${p.cloud}"><ellipse cx="0" cy="0" rx="140" ry="22"/><ellipse cx="-40" cy="-14" rx="70" ry="22"/><ellipse cx="50" cy="-10" rx="80" ry="20"/><ellipse cx="180" cy="8" rx="90" ry="12"/></g>`;
  return c(220, y, 1.2) + c(760, y - 70, 0.9) + c(1250, y + 10, 1.4) + c(520, y + 90, 0.7) + c(1450, y - 90, 0.8);
}

function mountains(color, base, peaks, op = 1) {
  let d = `M0 ${H} L0 ${base}`;
  peaks.forEach(([x, y]) => (d += ` L${x} ${y}`));
  d += ` L${W} ${base} L${W} ${H} Z`;
  return `<path d="${d}" fill="${color}" opacity="${op}"/>`;
}

function sea(p, defs, top) {
  const g = id("sea");
  defs.push(linear(g, [[0, p.sea[0]], [1, p.sea[1]]]));
  let waves = "";
  for (let i = 0; i < 14; i++) {
    const y = top + 18 + i * 22;
    waves += `<path d="M${(i * 97) % 300} ${y} q40 -6 80 0 t80 0" stroke="#fff" stroke-opacity="${0.18 - i * 0.008}" stroke-width="2" fill="none"/>`;
    waves += `<path d="M${600 + ((i * 173) % 500)} ${y + 8} q50 -6 100 0 t100 0" stroke="#fff" stroke-opacity="${0.15 - i * 0.007}" stroke-width="2" fill="none"/>`;
  }
  return `<rect y="${top}" width="${W}" height="${H - top}" fill="url(#${g})"/>${waves}`;
}

function truck({ x, y, s = 1, body = "#d7dae0", trailer = "#c7cad1", accent = "#5a0a26", lights = false }) {
  const wheel = (cx) =>
    `<g><circle cx="${cx}" cy="300" r="46" fill="#15161a"/><circle cx="${cx}" cy="300" r="24" fill="#8b8f98"/><circle cx="${cx}" cy="300" r="8" fill="#2a2c31"/></g>`;
  const beam = lights
    ? `<path d="M-10 255 L-520 210 L-520 330 Z" fill="#fff6c8" opacity="0.22"/>`
    : "";
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${beam}
  <ellipse cx="330" cy="345" rx="420" ry="22" fill="#000" opacity="0.35"/>
  <rect x="210" y="40" width="520" height="230" rx="10" fill="${trailer}"/>
  <rect x="210" y="40" width="520" height="230" rx="10" fill="#fff" opacity="0.08"/>
  <rect x="230" y="62" width="480" height="8" fill="#fff" opacity="0.35"/>
  <rect x="210" y="200" width="520" height="16" fill="${accent}"/>
  <text x="470" y="160" font-family="Arial, sans-serif" font-weight="700" font-size="54" fill="${accent}" text-anchor="middle" letter-spacing="2">VECTOR</text>
  <path d="M0 270 L0 150 Q0 110 30 100 L70 60 Q90 40 130 40 L200 40 L200 270 Z" fill="${body}"/>
  <path d="M30 140 L80 75 Q92 62 115 62 L185 62 L185 140 Z" fill="#2c3b55"/>
  <path d="M40 135 L85 80 L120 80 L70 135 Z" fill="#fff" opacity="0.25"/>
  <rect x="0" y="175" width="60" height="60" rx="6" fill="#9ea3ad"/>
  <g stroke="#6c707a" stroke-width="4">${[185, 197, 209, 221].map((yy) => `<line x1="6" y1="${yy}" x2="54" y2="${yy}"/>`).join("")}</g>
  <rect x="-6" y="150" width="22" height="16" rx="4" fill="${lights ? "#fff7c2" : "#f3d9a0"}"/>
  <rect x="0" y="245" width="210" height="24" fill="#3a3d44"/>
  ${wheel(90)}${wheel(330)}${wheel(430)}${wheel(620)}${wheel(690)}
</g>`;
}

function van({ x, y, s = 1, color = "#ffffff" }) {
  const wheel = (cx) => `<circle cx="${cx}" cy="210" r="34" fill="#15161a"/><circle cx="${cx}" cy="210" r="15" fill="#9aa0a8"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="200" cy="245" rx="230" ry="14" fill="#000" opacity="0.3"/>
  <path d="M0 210 L0 120 Q4 92 34 86 L90 40 Q104 28 128 28 L400 28 Q420 28 420 48 L420 210 Z" fill="${color}"/>
  <path d="M40 100 L96 52 L150 52 L150 100 Z" fill="#2c3b55"/>
  <rect x="170" y="70" width="230" height="64" rx="6" fill="#5a0a26"/>
  <text x="285" y="114" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" text-anchor="middle">VECTOR</text>
  <rect x="-4" y="128" width="18" height="14" rx="3" fill="#f6dc9e"/>
  ${wheel(80)}${wheel(340)}
</g>`;
}

function container(x, y, w, h, color) {
  let ribs = "";
  for (let i = 8; i < w - 4; i += 12) ribs += `<line x1="${x + i}" y1="${y + 4}" x2="${x + i}" y2="${y + h - 4}" stroke="#000" stroke-opacity="0.18" stroke-width="3"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" rx="2"/>${ribs}<rect x="${x}" y="${y}" width="${w}" height="6" fill="#fff" opacity="0.15"/>`;
}

const boxColors = ["#5a0a26", "#c2552f", "#2f6f8f", "#e0a33a", "#3f7d5b", "#8a8f99", "#7a2e4a", "#1f4e79"];

function ship({ x, y, s = 1 }) {
  let boxes = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) boxes += container(150 + c * 64, 120 - r * 36 + 50, 60, 32, boxColors[(r * 3 + c * 5) % boxColors.length]);
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${boxes}
  <rect x="860" y="20" width="90" height="200" fill="#e9e9ee"/>
  <rect x="870" y="40" width="70" height="16" fill="#2c3b55"/><rect x="870" y="70" width="70" height="16" fill="#2c3b55"/>
  <rect x="890" y="-20" width="30" height="40" fill="#5a0a26"/>
  <path d="M60 220 L1040 220 L990 320 L110 320 Z" fill="#1f2433"/>
  <path d="M60 220 L1040 220 L1032 240 L68 240 Z" fill="#5a0a26"/>
  <text x="300" y="290" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" opacity="0.85" letter-spacing="6">VECTOR TRANSIT</text>
</g>`;
}

function crane(x, base, h = 420, color = "#c2552f") {
  return `<g fill="${color}">
  <rect x="${x}" y="${base - h}" width="22" height="${h}"/><rect x="${x + 120}" y="${base - h}" width="22" height="${h}"/>
  <rect x="${x - 180}" y="${base - h - 30}" width="520" height="28"/>
  <path d="M${x} ${base - h} L${x + 142} ${base - h + 140} L${x + 120} ${base - h + 140} L${x} ${base - h + 22} Z" opacity="0.8"/>
  <rect x="${x - 120}" y="${base - h - 2}" width="6" height="${h * 0.45}" fill="#333"/>
  <rect x="${x - 150}" y="${base - h + h * 0.45}" width="66" height="20" fill="#333"/>
</g>`;
}

function plane({ x, y, s = 1, rot = -8 }) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M0 60 Q20 30 120 28 L640 28 Q720 30 760 60 Q720 92 640 92 L120 92 Q20 90 0 60 Z" fill="#eef0f4"/>
  <path d="M640 28 L720 -70 L760 -70 L720 40 Z" fill="#5a0a26"/>
  <path d="M300 70 L470 70 L330 230 L280 230 Z" fill="#d9dce3"/>
  <path d="M310 50 L440 50 L350 -60 L320 -60 Z" fill="#c9ccd4"/>
  <ellipse cx="330" cy="150" rx="40" ry="16" fill="#9ca1ab"/>
  <path d="M20 52 Q30 40 70 38 L70 56 Z" fill="#2c3b55"/>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${130 + i * 40}" cy="50" r="5" fill="#2c3b55"/>`).join("")}
  <rect x="140" y="64" width="480" height="8" fill="#5a0a26"/>
</g>`;
}

function train({ x, y, s = 1 }) {
  let cars = "";
  for (let i = 0; i < 6; i++) {
    const cx = 330 + i * 300;
    cars += container(cx, 30, 280, 130, boxColors[(i * 3) % boxColors.length]);
    cars += `<rect x="${cx}" y="160" width="280" height="18" fill="#2a2c31"/><circle cx="${cx + 50}" cy="190" r="22" fill="#15161a"/><circle cx="${cx + 230}" cy="190" r="22" fill="#15161a"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${cars}
  <path d="M0 178 L0 70 Q0 30 40 20 L290 20 L290 178 Z" fill="#5a0a26"/>
  <rect x="30" y="45" width="90" height="50" rx="6" fill="#2c3b55"/>
  <rect x="140" y="60" width="130" height="14" fill="#e0a33a"/>
  <rect x="0" y="160" width="300" height="18" fill="#2a2c31"/>
  ${[50, 120, 190, 250].map((c) => `<circle cx="${c}" cy="190" r="22" fill="#15161a"/>`).join("")}
</g>`;
}

function warehouse(x, base, w = 900, h = 320) {
  let doors = "";
  const n = 5;
  for (let i = 0; i < n; i++) {
    const dx = x + 60 + i * ((w - 120) / n);
    doors += `<rect x="${dx}" y="${base - 170}" width="${(w - 120) / n - 30}" height="170" fill="#4a4f5a"/>`;
    for (let j = 0; j < 9; j++) doors += `<line x1="${dx}" y1="${base - 170 + j * 19}" x2="${dx + (w - 120) / n - 30}" y2="${base - 170 + j * 19}" stroke="#2a2d34" stroke-width="3"/>`;
  }
  return `<g>
  <path d="M${x} ${base} L${x} ${base - h + 60} L${x + w / 2} ${base - h} L${x + w} ${base - h + 60} L${x + w} ${base} Z" fill="#e3ddd4"/>
  <path d="M${x - 20} ${base - h + 64} L${x + w / 2} ${base - h - 8} L${x + w + 20} ${base - h + 64}" stroke="#5a0a26" stroke-width="22" fill="none"/>
  <rect x="${x + w / 2 - 160}" y="${base - h + 80}" width="320" height="50" fill="#5a0a26"/>
  <text x="${x + w / 2}" y="${base - h + 116}" font-family="Arial, sans-serif" font-weight="700" font-size="32" fill="#fff" text-anchor="middle" letter-spacing="4">VECTOR HUB</text>
  ${doors}
</g>`;
}

function boxesStack(x, base) {
  const b = (bx, by, s) => `<g><rect x="${bx}" y="${by}" width="${s}" height="${s * 0.8}" fill="#c99a63"/><rect x="${bx + s * 0.42}" y="${by}" width="${s * 0.16}" height="${s * 0.8}" fill="#e6c48f"/></g>`;
  return b(x, base - 80, 100) + b(x + 105, base - 80, 100) + b(x + 50, base - 160, 100) + `<rect x="${x - 10}" y="${base}" width="230" height="14" fill="#8a6a45"/>`;
}

function forklift(x, base) {
  return `<g transform="translate(${x} ${base - 190})">
  <rect x="0" y="80" width="160" height="80" rx="10" fill="#e0a33a"/>
  <path d="M30 80 L40 10 L130 10 L140 80" stroke="#2a2c31" stroke-width="10" fill="none"/>
  <rect x="170" y="0" width="12" height="170" fill="#2a2c31"/>
  <rect x="182" y="150" width="110" height="10" fill="#2a2c31"/>
  <circle cx="40" cy="170" r="24" fill="#15161a"/><circle cx="130" cy="170" r="24" fill="#15161a"/>
</g>`;
}

function city(color, base, op = 1) {
  let s = "";
  let seed = 3;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let x = 0; x < W; ) {
    const w = 60 + rnd() * 90;
    const h = 120 + rnd() * 300;
    s += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${color}" opacity="${op}"/>`;
    for (let wy = base - h + 20; wy < base - 20; wy += 34)
      for (let wx = x + 12; wx < x + w - 16; wx += 24)
        if (rnd() > 0.55) s += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="10" height="16" fill="#ffd9a0" opacity="${op * 0.7}"/>`;
    x += w + 6;
  }
  return s;
}

function road(top, color = "#2b2a33") {
  return `<rect y="${top}" width="${W}" height="${H - top}" fill="${color}"/>
  <rect y="${top}" width="${W}" height="8" fill="#9b9aa5" opacity="0.6"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 150 + 20}" y="${top + (H - top) / 2 - 4}" width="80" height="8" fill="#f2e6c9" opacity="0.8"/>`).join("")}`;
}

function vignette(defs) {
  const g = id("vig");
  defs.push(`<radialGradient id="${g}" cx="50%" cy="45%" r="75%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></radialGradient>`);
  return `<rect width="${W}" height="${H}" fill="url(#${g})"/>`;
}

// ---------- scenes ----------
function sceneCoastalTruck(p = P.sunset, opts = {}) {
  const d = [];
  const g = id("land");
  d.push(linear(g, [[0, p.land[0]], [1, p.land[1]]]));
  const body =
    sky(p, d) +
    (p === P.night ? stars() : "") +
    sun(p, d, 1180, 470, 60) +
    clouds(p, 220) +
    mountains(p.sea[0], 520, [[150, 500], [380, 470], [560, 505], [700, 520]], 0.7) +
    sea(p, d, 520) +
    `<path d="M1000 560 L1100 380 L1220 330 L1360 300 L1480 260 L1600 230 L1600 1000 L900 1000 Z" fill="url(#${g})"/>` +
    `<path d="M1150 520 L1260 420 L1400 380 L1600 340 L1600 520 Z" fill="#000" opacity="0.15"/>` +
    `<path d="M0 760 Q600 690 1000 640 Q1300 600 1600 560 L1600 700 Q1300 730 1000 790 Q600 880 0 960 Z" fill="#2b2a33"/>` +
    `<path d="M0 860 Q600 780 1000 715 Q1300 665 1600 630" stroke="#f2e6c9" stroke-width="5" stroke-dasharray="40 30" fill="none" opacity="0.8"/>` +
    `<path d="M0 960 Q600 880 1000 790 Q1300 730 1600 700 L1600 1000 L0 1000 Z" fill="${p.land[1]}"/>` +
    truck({ x: opts.tx ?? 380, y: opts.ty ?? 440, s: opts.ts ?? 1.05, lights: p === P.night || p === P.dusk }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneHighway(p = P.dusk) {
  const d = [];
  const body =
    sky(p, d) +
    (p === P.night ? stars() : "") +
    sun(p, d, 380, 560, 80) +
    clouds(p, 260, 0.4) +
    mountains(p.land[0], 640, [[120, 560], [300, 600], [520, 500], [760, 590], [980, 520], [1240, 600], [1420, 540], [1600, 580]], 0.9) +
    mountains(p.land[1], 700, [[200, 660], [500, 640], [800, 680], [1100, 630], [1400, 670]]) +
    road(700) +
    truck({ x: 620, y: 520, s: 0.95, lights: true }) +
    truck({ x: 80, y: 600, s: 0.55, body: "#5a0a26", trailer: "#e3ddd4", accent: "#5a0a26", lights: true }) +
    vignette(d);
  return svg(body, d.join(""));
}

function scenePort(p = P.dawn) {
  const d = [];
  let yard = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) yard += container(1060 + c * 88, 700 - r * 46, 84, 42, boxColors[(r * 5 + c * 3) % boxColors.length]);
  const body =
    sky(p, d) +
    sun(p, d, 1300, 420, 55) +
    clouds(p, 200) +
    city(p.sea[1], 580, 0.35) +
    sea(p, d, 580) +
    crane(260, 760, 470) +
    crane(820, 760, 500, "#2f6f8f") +
    ship({ x: 120, y: 470, s: 0.95 }) +
    `<rect x="0" y="760" width="${W}" height="240" fill="#3a3d44"/><rect y="760" width="${W}" height="10" fill="#e0a33a"/>` +
    yard +
    truck({ x: 220, y: 760, s: 0.55, trailer: "#2f6f8f", accent: "#e3ddd4" }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneAir(p = P.day) {
  const d = [];
  const body =
    sky(p, d) +
    sun(p, d, 1350, 180, 50) +
    clouds(p, 300, 0.85) +
    clouds(p, 520, 0.6) +
    mountains("#8fa6be", 760, [[200, 690], [450, 720], [700, 660], [1000, 710], [1300, 670], [1600, 700]], 0.8) +
    `<rect y="780" width="${W}" height="220" fill="#4a4d55"/>` +
    Array.from({ length: 10 }, (_, i) => `<rect x="${i * 170}" y="880" width="100" height="10" fill="#f5f5f5"/>`).join("") +
    `<rect y="780" width="${W}" height="8" fill="#f5f5f5" opacity="0.7"/>` +
    plane({ x: 330, y: 300, s: 1.15, rot: -10 }) +
    container(1100, 720, 160, 60, "#5a0a26") +
    container(1270, 720, 160, 60, "#2f6f8f") +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneWarehouse(p = P.day) {
  const d = [];
  const body =
    sky(p, d) +
    sun(p, d, 260, 200, 50) +
    clouds(p, 200, 0.8) +
    mountains(p.land[0], 620, [[300, 560], [700, 600], [1100, 540], [1500, 590]], 0.6) +
    `<rect y="620" width="${W}" height="380" fill="#b9b5ad"/>` +
    warehouse(350, 760, 1000, 380) +
    `<rect y="760" width="${W}" height="240" fill="#55565c"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 210 + 60}" y="860" width="110" height="8" fill="#f2e6c9"/>`).join("") +
    boxesStack(120, 760) +
    forklift(1290, 830) +
    van({ x: 560, y: 680, s: 0.75 }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneRail(p = P.sunset) {
  const d = [];
  const body =
    sky(p, d) +
    sun(p, d, 1200, 500, 70) +
    clouds(p, 220) +
    mountains(p.land[0], 640, [[100, 500], [340, 420], [600, 560], [880, 400], [1150, 540], [1400, 450], [1600, 520]], 0.85) +
    mountains(p.land[1], 700, [[300, 640], [700, 600], [1000, 650], [1300, 610]]) +
    `<rect y="700" width="${W}" height="300" fill="${p.land[1]}"/>` +
    `<rect y="820" width="${W}" height="14" fill="#6d6f77"/><rect y="842" width="${W}" height="8" fill="#6d6f77"/>` +
    Array.from({ length: 40 }, (_, i) => `<rect x="${i * 42}" y="830" width="18" height="30" fill="#3d2a22"/>`).join("") +
    train({ x: -40, y: 610, s: 1 }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneCity(p = P.dusk) {
  const d = [];
  const body =
    sky(p, d) +
    (p === P.night ? stars() : "") +
    sun(p, d, 800, 520, 90) +
    city("#2b2747", 760, 0.6) +
    city("#1b1830", 800, 0.95) +
    road(800, "#26252e") +
    van({ x: 560, y: 650, s: 1.1 }) +
    van({ x: 1180, y: 720, s: 0.6, color: "#e3ddd4" }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneYard(p = P.day) {
  const d = [];
  let yard = "";
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 14; c++) {
      if ((r * 7 + c * 3) % 11 === 0) continue;
      yard += container(40 + c * 112, 420 + r * 90, 104, 80, boxColors[(r * 5 + c * 7) % boxColors.length]);
    }
  const body =
    sky(p, d) +
    clouds(p, 160, 0.85) +
    `<rect y="380" width="${W}" height="620" fill="#6c6e75"/>` +
    yard +
    crane(1180, 420, 330, "#e0a33a") +
    vignette(d);
  return svg(body, d.join(""));
}

// ---------- detailed hero scenes ----------
function glow(defs, x, y, r, color, op = 0.8) {
  const g = id("glow");
  defs.push(radial(g, [[0, color, op], [0.4, color, op * 0.35], [1, color, 0]]));
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`;
}

function fog(defs, y, h, color = "#ffffff", op = 0.35) {
  const g = id("fog");
  defs.push(linear(g, [[0, color, 0], [0.5, color, op], [1, color, 0]]));
  return `<rect y="${y}" width="${W}" height="${h}" fill="url(#${g})"/>`;
}

function pines(color, base, count, minH, maxH, seed0 = 11) {
  let seed = seed0;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let s = "";
  for (let i = 0; i < count; i++) {
    const x = (i / count) * W + rnd() * 40 - 20;
    const h = minH + rnd() * (maxH - minH);
    const w = h * 0.38;
    s += `<path d="M${x} ${base - h} L${x + w / 2} ${base} L${x - w / 2} ${base} Z" fill="${color}"/>`;
  }
  return s;
}

function reflection(defs, x, top, color, w = 260) {
  let s = "";
  for (let i = 0; i < 16; i++) {
    const ww = w * (1 - i / 20) * (0.6 + ((i * 37) % 10) / 25);
    s += `<rect x="${x - ww / 2}" y="${top + 8 + i * 16}" width="${ww}" height="5" rx="2.5" fill="${color}" opacity="${0.75 - i * 0.04}"/>`;
  }
  return s;
}

function sceneBridge() {
  const p = P.sunset;
  const d = [];
  const deck = 600;
  let cables = "";
  for (let i = 0; i <= 26; i++) {
    const x = 120 + i * 52;
    const t = (x - 120) / 1360;
    const sag = 200 + 230 * Math.pow(2 * t - 1, 2) * (t < 0.5 ? 1 : 1);
    cables += `<line x1="${x}" y1="${deck}" x2="${x}" y2="${deck - 400 + sag}" stroke="#3a1e2c" stroke-width="3" opacity="0.9"/>`;
  }
  const body =
    sky(p, d) +
    sun(p, d, 820, 560, 85) +
    glow(d, 820, 560, 700, "#ffb27a", 0.45) +
    clouds(p, 200, 0.5) +
    mountains("#6c4a6e", 640, [[100, 570], [260, 600], [420, 540], [600, 610], [1000, 600], [1200, 520], [1420, 590], [1600, 560]], 0.85) +
    sea(p, d, 640) +
    reflection(d, 820, 640, "#ffd2a0", 340) +
    // towers
    `<rect x="380" y="180" width="34" height="520" fill="#3a1e2c"/><rect x="440" y="180" width="34" height="520" fill="#3a1e2c"/><rect x="380" y="260" width="94" height="16" fill="#3a1e2c"/><rect x="380" y="420" width="94" height="16" fill="#3a1e2c"/>` +
    `<rect x="1130" y="180" width="34" height="520" fill="#3a1e2c"/><rect x="1190" y="180" width="34" height="520" fill="#3a1e2c"/><rect x="1130" y="260" width="94" height="16" fill="#3a1e2c"/><rect x="1130" y="420" width="94" height="16" fill="#3a1e2c"/>` +
    `<path d="M-40 ${deck - 40} Q200 ${deck - 60} 427 190 Q800 ${deck - 30} 1177 190 Q1400 ${deck - 60} 1640 ${deck - 40}" stroke="#3a1e2c" stroke-width="9" fill="none"/>` +
    cables +
    `<rect x="0" y="${deck}" width="${W}" height="34" fill="#2a1520"/><rect x="0" y="${deck}" width="${W}" height="6" fill="#e0a33a" opacity="0.8"/>` +
    `<rect x="0" y="${deck + 34}" width="${W}" height="14" fill="#1a0d14"/>` +
    [0, 1, 2, 3, 4].map((i) => `<rect x="${360 + i * 260}" y="${deck + 48}" width="30" height="${H - deck}" fill="#1a0d14" opacity="0.85"/>`).join("") +
    truck({ x: 520, y: deck - 205, s: 0.55, lights: true }) +
    truck({ x: 1000, y: deck - 205, s: 0.55, body: "#5a0a26", trailer: "#e3ddd4", lights: true }) +
    truck({ x: 80, y: deck - 205, s: 0.55, trailer: "#2f6f8f", accent: "#e3ddd4", lights: true }) +
    vignette(d);
  return svg(body, d.join(""));
}

function scenePortNight() {
  const p = P.night;
  const d = [];
  let lights = "";
  for (let i = 0; i < 18; i++) lights += glow(d, 60 + i * 90, 720, 50, "#ffcf7a", 0.7);
  let yard = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) yard += container(1000 + c * 86, 760 - r * 44, 82, 40, boxColors[(r * 3 + c * 5) % boxColors.length]);
  const body =
    sky(p, d) +
    stars(160) +
    sun(p, d, 1350, 170, 38) +
    city("#141a3a", 600, 0.9) +
    sea(p, d, 600) +
    reflection(d, 1350, 600, "#f4f1d6", 120) +
    ship({ x: 80, y: 410, s: 1 }) +
    Array.from({ length: 10 }, (_, i) => `<circle cx="${230 + i * 70}" cy="${640}" r="3" fill="#ffe2a0"/>`).join("") +
    crane(240, 760, 520, "#e0a33a") +
    crane(800, 760, 560, "#c2552f") +
    glow(d, 240, 230, 160, "#fff1c4", 0.6) +
    glow(d, 800, 190, 160, "#fff1c4", 0.6) +
    `<rect x="0" y="760" width="${W}" height="240" fill="#1d2035"/><rect y="760" width="${W}" height="8" fill="#e0a33a" opacity="0.8"/>` +
    yard +
    lights +
    truck({ x: 260, y: 770, s: 0.55, lights: true, trailer: "#5a0a26", accent: "#e3ddd4" }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneConvoy() {
  const p = P.dawn;
  const d = [];
  const body =
    sky(p, d) +
    sun(p, d, 1180, 430, 70) +
    glow(d, 1180, 430, 600, "#ffd9b0", 0.4) +
    clouds(p, 180, 0.6) +
    mountains("#8a86b0", 560, [[0, 420], [200, 330], [380, 440], [560, 300], [760, 420], [960, 320], [1180, 450], [1380, 340], [1600, 420]], 0.75) +
    `<path d="M560 300 L600 335 L580 340 L620 370 L520 360 Z" fill="#fff" opacity="0.6"/><path d="M960 320 L1000 355 L940 360 Z" fill="#fff" opacity="0.6"/>` +
    fog(d, 420, 220, "#fde3c4", 0.55) +
    mountains("#5d5577", 640, [[0, 560], [300, 500], [600, 580], [900, 510], [1200, 590], [1600, 530]]) +
    pines("#3b3550", 660, 70, 60, 130) +
    fog(d, 600, 140, "#f2b6a0", 0.35) +
    `<rect y="660" width="${W}" height="340" fill="#2e2a3e"/>` +
    road(720, "#34303f") +
    pines("#231f30", 1000, 26, 140, 260, 29) +
    truck({ x: 1080, y: 560, s: 0.5, lights: true, body: "#5a0a26", trailer: "#e3ddd4" }) +
    truck({ x: 620, y: 545, s: 0.65, lights: true }) +
    truck({ x: 40, y: 520, s: 0.85, lights: true, trailer: "#2f6f8f", accent: "#e3ddd4" }) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneWarehouseInterior() {
  const d = [];
  const g = id("floor");
  d.push(linear(g, [[0, "#8d8a85"], [1, "#4a4846"]]));
  const wall = id("wall");
  d.push(linear(wall, [[0, "#2b2d36"], [1, "#4d4f58"]]));
  const vx = W / 2;
  const vy = 420;
  let racks = "";
  // perspective racks on both sides
  for (let i = 0; i < 7; i++) {
    const t = i / 7;
    const t2 = (i + 1) / 7;
    const xl1 = 0 + (vx - 200) * t * 0.9;
    const xl2 = 0 + (vx - 200) * t2 * 0.9;
    const top1 = 60 + (vy - 160 - 60) * t;
    const top2 = 60 + (vy - 160 - 60) * t2;
    const bot1 = H - (H - vy - 60) * t;
    const bot2 = H - (H - vy - 60) * t2;
    for (const side of [0, 1]) {
      const X1 = side ? W - xl1 : xl1;
      const X2 = side ? W - xl2 : xl2;
      racks += `<path d="M${X1} ${top1} L${X2} ${top2} L${X2} ${bot2} L${X1} ${bot1} Z" fill="#3a3c46"/>`;
      for (let sh = 0; sh < 4; sh++) {
        const y1 = top1 + ((bot1 - top1) * sh) / 4;
        const y2 = top2 + ((bot2 - top2) * sh) / 4;
        const yb1 = top1 + ((bot1 - top1) * (sh + 1)) / 4 - 14 * (1 - t);
        const yb2 = top2 + ((bot2 - top2) * (sh + 1)) / 4 - 14 * (1 - t2);
        const col = ["#c99a63", "#b98955", "#d8ae75", "#a8794a"][(i + sh + side) % 4];
        racks += `<path d="M${X1} ${y1 + 16 * (1 - t)} L${X2} ${y2 + 16 * (1 - t2)} L${X2} ${yb2} L${X1} ${yb1} Z" fill="${col}"/>`;
        racks += `<path d="M${X1} ${yb1} L${X2} ${yb2} L${X2} ${yb2 + 10 * (1 - t2)} L${X1} ${yb1 + 10 * (1 - t)} Z" fill="#e07a2f"/>`;
      }
      racks += `<line x1="${X1}" y1="${top1}" x2="${X1}" y2="${bot1}" stroke="#2f5f8f" stroke-width="${10 * (1 - t) + 2}"/>`;
    }
  }
  let beams = "";
  for (let i = 0; i < 5; i++) {
    const x = 380 + i * 210;
    beams += `<path d="M${x - 30} 0 L${x + 30} 0 L${x + 160} ${H} L${x - 160} ${H} Z" fill="#fff6dc" opacity="0.06"/>`;
    beams += glow(d, x, 30, 90, "#fff6dc", 0.9);
  }
  const body =
    `<rect width="${W}" height="${H}" fill="url(#${wall})"/>` +
    `<rect x="${vx - 240}" y="${vy - 170}" width="480" height="230" fill="#f2e6c9" opacity="0.85"/>` +
    glow(d, vx, vy - 60, 420, "#fff1d0", 0.55) +
    `<path d="M0 ${H} L${vx - 240} ${vy + 60} L${vx + 240} ${vy + 60} L${W} ${H} Z" fill="url(#${g})"/>` +
    `<path d="M${vx - 40} ${vy + 60} L${vx - 300} ${H} L${vx - 270} ${H} L${vx - 30} ${vy + 60} Z" fill="#e0c34a" opacity="0.8"/>` +
    `<path d="M${vx + 40} ${vy + 60} L${vx + 300} ${H} L${vx + 270} ${H} L${vx + 30} ${vy + 60} Z" fill="#e0c34a" opacity="0.8"/>` +
    racks +
    beams +
    `<g transform="translate(${vx - 120} 700) scale(0.9)">${forklift(0, 260)}</g>` +
    boxesStack(vx + 80, 930) +
    vignette(d);
  return svg(body, d.join(""));
}

function sceneAirportNight() {
  const p = P.night;
  const d = [];
  let runway = "";
  for (let i = 0; i < 26; i++) {
    runway += glow(d, i * 64, 860, 26, i % 2 ? "#7ab8ff" : "#ffd27a", 0.9);
    runway += `<circle cx="${i * 64}" cy="860" r="4" fill="${i % 2 ? "#cfe6ff" : "#ffeab8"}"/>`;
  }
  const body =
    sky(p, d) +
    stars(180) +
    glow(d, 300, 520, 500, "#3a5fa8", 0.35) +
    city("#121735", 700, 0.9) +
    `<rect y="700" width="${W}" height="300" fill="#1a1d2e"/>` +
    `<rect y="700" width="${W}" height="6" fill="#ffd27a" opacity="0.5"/>` +
    // terminal with lit windows
    `<rect x="1040" y="520" width="560" height="190" fill="#20253f"/>` +
    Array.from({ length: 12 }, (_, i) => `<rect x="${1060 + i * 44}" y="550" width="34" height="120" fill="#ffd9a0" opacity="0.55"/>`).join("") +
    `<rect x="1300" y="380" width="40" height="140" fill="#20253f"/><rect x="1270" y="350" width="100" height="40" rx="6" fill="#2f3a66"/><rect x="1280" y="360" width="80" height="20" fill="#7ab8ff" opacity="0.8"/>` +
    glow(d, 200, 640, 260, "#fff6d0", 0.5) +
    glow(d, 900, 640, 260, "#fff6d0", 0.5) +
    plane({ x: 120, y: 540, s: 1.15, rot: 0 }) +
    `<path d="M1000 610 L1060 610 L1100 740 L960 740 Z" fill="#e0a33a" opacity="0.9"/>` +
    container(860, 680, 150, 60, "#5a0a26") +
    container(1180, 740, 150, 60, "#2f6f8f") +
    runway +
    van({ x: 1180, y: 620, s: 0.55, color: "#e3ddd4" }) +
    vignette(d);
  return svg(body, d.join(""));
}

// ---------- logo ----------
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 80" width="220" height="80">
  <rect width="220" height="80" rx="4" fill="#ffffff"/>
  <path d="M14 66 L40 14 L44 14 L28 50 L62 34 L66 36 L30 66 Z" fill="#3a0a1a"/>
  <path d="M14 66 L30 66 L64 66 L64 62 L36 62 Z" fill="#3a0a1a"/>
  <text x="80" y="36" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#2a1a1f" letter-spacing="-0.5">Vector</text>
  <text x="80" y="64" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#2a1a1f" letter-spacing="-0.5">Transit</text>
</svg>\n`;

const logoMark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <rect width="80" height="80" rx="16" fill="#5a0a26"/>
  <path d="M14 66 L40 14 L44 14 L28 50 L62 34 L66 36 L30 66 Z" fill="#fff"/>
  <path d="M14 66 L64 66 L64 62 L36 62 Z" fill="#fff"/>
</svg>\n`;

// ---------- write ----------
const files = {
  "logo.svg": logo,
  "logo-mark.svg": logoMark,
  "hero.svg": sceneCoastalTruck(P.sunset),
  "service-road.svg": sceneHighway(P.dusk),
  "service-ocean.svg": scenePort(P.dawn),
  "service-air.svg": sceneAir(P.day),
  "service-warehouse.svg": sceneWarehouse(P.day),
  "service-rail.svg": sceneRail(P.sunset),
  "service-lastmile.svg": sceneCity(P.dusk),
  "banner-night.svg": sceneHighway(P.night),
  "about.svg": sceneYard(P.day),
  "why-choose.svg": sceneCoastalTruck(P.dawn, { tx: 300, ty: 430, ts: 1.15 }),
  "quote-bg.svg": scenePort(P.dusk),
  "gallery-1.svg": sceneCoastalTruck(P.night),
  "gallery-2.svg": scenePort(P.day),
  "gallery-3.svg": sceneAir(P.sunset),
  "gallery-4.svg": sceneWarehouse(P.dawn),
  "gallery-5.svg": sceneRail(P.dawn),
  "gallery-6.svg": sceneCity(P.night),
  "gallery-7.svg": sceneYard(P.dawn),
  "gallery-8.svg": sceneHighway(P.sunset),
  "gallery-9.svg": sceneAir(P.dusk),
  "hero-bridge.svg": sceneBridge(),
  "hero-port-night.svg": scenePortNight(),
  "hero-convoy.svg": sceneConvoy(),
  "hero-warehouse.svg": sceneWarehouseInterior(),
  "hero-airport.svg": sceneAirportNight(),
};

for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);
console.log(`Wrote ${Object.keys(files).length} files to public/image`);
