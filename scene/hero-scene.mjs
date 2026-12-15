// RANK SNIPER HQ — HERO-01/02/03 production scene.
// Real-time Three.js scene used (a) offline to render native-resolution
// clean plates (no baked text) and (b) optionally live on capable desktops.
// All UI text/labels are rendered as HTML on top using exported anchors.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---------- deterministic randomness (identical plates on every render) ----------
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- composition presets ----------
export const PRESETS = {
  desktop: {
    aspect: 1672 / 941,
    fov: 40,
    cam: [0, 1.7, 0],
    look: [0, 2.35, -20],
    globe: { c: [5.1, 5.1, -22.5], r: 4.15, rotY: 1.43 },
    dais: { c: [4.3, 0, -21.4], r: 6.9, h: 0.45 },
    figure: { p: [-1.75, 0, -10.6], rotY: 0.55 },
  },
  // Art-directed portrait plate: globe and platform centred, room for copy above.
  mobile: {
    aspect: 9 / 16,
    fov: 50,
    cam: [3.4, 1.8, 3.5],
    look: [4.7, 7.2, -22],
    globe: { c: [5.1, 5.1, -22.5], r: 4.15, rotY: 1.5 },
    dais: { c: [4.3, 0, -21.4], r: 6.9, h: 0.45 },
    figure: { p: [0.9, 0, -8.5], rotY: 0.35 },
  },
  // Editorial crop used by MENU-01 / CTA-01 (globe dominant, low angle).
  editorial: {
    aspect: 21 / 9,
    fov: 30,
    cam: [-2.5, 2.2, -4],
    look: [5.1, 5.0, -22.5],
    globe: { c: [5.1, 5.1, -22.5], r: 4.15, rotY: 1.2 },
    dais: { c: [4.3, 0, -21.4], r: 6.9, h: 0.45 },
    figure: null,
  },
};

const CRIMSON = new THREE.Color('#d0142c');
const HOT_RED = new THREE.Color('#ff2a36');

// ---------- procedural textures ----------
export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function valueNoiseCanvas(size, seed, octaves = 5, base = 128, contrast = 70, startOctave = 0) {
  const rnd = mulberry32(seed);
  const c = canvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = `rgb(${base},${base},${base})`;
  g.fillRect(0, 0, size, size);
  for (let o = startOctave; o < octaves; o++) {
    const cells = 4 << o;
    const small = canvas(cells, cells);
    const sg = small.getContext('2d');
    const img = sg.createImageData(cells, cells);
    for (let i = 0; i < cells * cells; i++) {
      const v = Math.floor(rnd() * 255);
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    sg.putImageData(img, 0, 0);
    g.globalAlpha = (contrast / 255) / (o - startOctave + 1) * 1.6;
    g.globalCompositeOperation = 'overlay';
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(small, 0, 0, size, size);
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  return c;
}

export function concreteTexture(seed, tint = 1) {
  // Board-formed architectural concrete: smooth low-frequency staining,
  // fine aggregate grain, horizontal form-board joints and tie holes.
  const size = 1024;
  const rnd = mulberry32(seed);
  const coarse = canvas(24, 24);
  const cg = coarse.getContext('2d');
  const ci = cg.createImageData(24, 24);
  for (let i = 0; i < 24 * 24; i++) { const v = 110 + rnd() * 40; ci.data[i * 4] = ci.data[i * 4 + 1] = ci.data[i * 4 + 2] = v; ci.data[i * 4 + 3] = 255; }
  cg.putImageData(ci, 0, 0);
  const c = canvas(size, size);
  const g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.filter = 'blur(18px)';
  g.drawImage(coarse, -40, -40, size + 80, size + 80);
  g.filter = 'none';
  const img = g.getImageData(0, 0, size, size);
  const d = img.data;
  const board = size / 8;
  for (let y = 0; y < size; y++) {
    const by = Math.floor(y / board);
    const boardShade = ((by * 9301 + seed * 49297) % 233) / 233 * 14 - 7;
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const grain = (rnd() - 0.5) * 26 + (rnd() < 0.006 ? -60 * rnd() : 0);
      const v = (d[i] - 128) * 0.9 + 128 + grain + boardShade;
      const out = Math.max(0, Math.min(255, v * tint * 0.78));
      d[i] = out; d[i + 1] = out; d[i + 2] = Math.min(255, out * 1.02);
    }
  }
  g.putImageData(img, 0, 0);
  // form-board joints
  for (let k = 0; k <= 8; k++) {
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, k * board - 1, size, 2);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(0, k * board + 1, size, 1);
  }
  // vertical panel joint + tie holes
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(size / 2 - 1, 0, 2, size);
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
    const x = size / 8 + (a * size) / 4, y = board / 2 + b * board * 2;
    g.fillStyle = 'rgba(0,0,0,0.55)'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.arc(x + 1, y + 1, 5, 0, Math.PI); g.fill();
  }
  // rain staining streaks
  for (let i = 0; i < 26; i++) {
    const x = rnd() * size, w = 3 + rnd() * 20;
    const grd = g.createLinearGradient(0, 0, 0, size);
    grd.addColorStop(0, `rgba(0,0,0,${0.05 + rnd() * 0.12})`); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(x, 0, w, size * (0.3 + rnd() * 0.7));
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function brushedMetalTexture(seed) {
  const size = 1024;
  const c = canvas(size, size);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = '#8a8d92';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 1600; i++) {
    const y = rnd() * size;
    const v = Math.floor(100 + rnd() * 90);
    g.strokeStyle = `rgba(${v},${v},${v + 4},${0.08 + rnd() * 0.25})`;
    g.lineWidth = rnd() * 1.4 + 0.2;
    g.beginPath(); g.moveTo(0, y); g.lineTo(size, y + (rnd() - 0.5) * 4); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function stoneFloorTexture(seed) {
  const size = 2048;
  const c = valueNoiseCanvas(size, seed, 8, 16, 34, 3);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed + 3);
  // marble-ish veining
  for (let i = 0; i < 90; i++) {
    let x = rnd() * size, y = rnd() * size;
    g.strokeStyle = `rgba(255,255,255,${0.015 + rnd() * 0.04})`;
    g.lineWidth = 0.6 + rnd() * 1.6;
    g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 18; s++) { x += (rnd() - 0.3) * 60; y += (rnd() - 0.5) * 40; g.lineTo(x, y); }
    g.stroke();
  }
  // large-format slab joints
  g.strokeStyle = 'rgba(0,0,0,0.9)';
  g.lineWidth = 3;
  const n = 4;
  for (let k = 0; k <= n; k++) {
    g.beginPath(); g.moveTo(0, (k * size) / n); g.lineTo(size, (k * size) / n); g.stroke();
    g.beginPath(); g.moveTo((k * size) / n, 0); g.lineTo((k * size) / n, size); g.stroke();
  }
  g.strokeStyle = 'rgba(255,255,255,0.05)';
  g.lineWidth = 1;
  for (let k = 0; k <= n; k++) {
    g.beginPath(); g.moveTo(0, (k * size) / n + 2); g.lineTo(size, (k * size) / n + 2); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

export function glassTowerTexture(seed) {
  const w = 256, h = 1024;
  const c = canvas(w, h);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = '#0b0c0e';
  g.fillRect(0, 0, w, h);
  const cols = 8, rows = 48;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const lit = rnd();
    const x = (i * w) / cols + 2, y = (j * h) / rows + 2;
    const v = lit > 0.965 ? `rgba(255,${60 + rnd() * 60},${60 + rnd() * 40},${0.5 + rnd() * 0.5})`
      : `rgba(${170 + rnd() * 50},${175 + rnd() * 50},${185 + rnd() * 50},${0.06 + rnd() * 0.16})`;
    g.fillStyle = v;
    g.fillRect(x, y, w / cols - 4, h / rows - 4);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// City anchors (lat, lon) used for emissive "pathways" between hubs.
export const HUBS = [
  [45.5, -73.6], [46.8, -71.2], [43.7, -79.4], [40.7, -74.0], [41.9, -87.6], [34.0, -118.2], [37.8, -122.4],
  [47.6, -122.3], [49.3, -123.1], [29.8, -95.4], [33.7, -84.4], [25.8, -80.2], [19.4, -99.1], [39.7, -105.0],
  [51.0, -114.1], [53.5, -113.5], [44.6, -63.6], [32.8, -96.8], [-23.5, -46.6], [-34.6, -58.4], [4.7, -74.1],
  [-12.0, -77.0], [51.5, -0.1], [48.9, 2.35], [52.5, 13.4], [40.4, -3.7], [41.9, 12.5], [55.8, 37.6],
  [59.3, 18.1], [30.0, 31.2], [6.5, 3.4], [-26.2, 28.0], [-1.3, 36.8], [25.2, 55.3], [19.1, 72.9],
  [28.6, 77.2], [13.1, 80.3], [1.35, 103.8], [13.8, 100.5], [22.3, 114.2], [31.2, 121.5], [39.9, 116.4],
  [37.6, 127.0], [35.7, 139.7], [-33.9, 151.2], [-37.8, 145.0], [64.1, -21.9], [61.2, -149.9],
];

export function emissiveGlobeTexture(landImg, seed) {
  const W = 4096, H = 2048;
  const rnd = mulberry32(seed);
  const mask = canvas(W, H);
  const mg = mask.getContext('2d', { willReadFrequently: true });
  mg.drawImage(landImg, 0, 0, W, H);
  const imgData = mg.getImageData(0, 0, W, H);
  const md = new Uint8ClampedArray(imgData.data);
  for (let i = 0; i < imgData.data.length; i += 4) { imgData.data[i + 3] = imgData.data[i]; imgData.data[i] = imgData.data[i + 1] = imgData.data[i + 2] = 255; }
  mg.putImageData(imgData, 0, 0);
  const isLand = (x, y) => md[((Math.floor(y) * W + Math.floor(x)) << 2)] > 127;

  const out = canvas(W, H);
  const g = out.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);

  // 1) dim smouldering landmass
  g.globalAlpha = 0.75;
  g.filter = 'blur(1.5px)';
  g.drawImage(tint(mask, '#7a0a14'), 0, 0);
  g.filter = 'none';
  // 2) incandescent coastlines (mask minus eroded mask)
  const edge = canvas(W, H);
  const eg = edge.getContext('2d');
  eg.drawImage(mask, 0, 0);
  eg.globalCompositeOperation = 'destination-out';
  eg.filter = 'blur(3px)';
  eg.drawImage(mask, 0, 0);
  eg.filter = 'none';
  eg.globalCompositeOperation = 'source-over';
  g.globalAlpha = 0.85;
  g.globalCompositeOperation = 'lighter';
  g.drawImage(tint(edge, '#ff2030'), 0, 0);
  g.globalAlpha = 1;

  // 3) settlement lights — dense clusters biased toward hubs
  const dot = (x, y, r, a) => {
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(255,${120 + Math.floor(rnd() * 70)},${110},${a})`);
    grd.addColorStop(0.35, `rgba(255,40,48,${a * 0.6})`);
    grd.addColorStop(1, 'rgba(255,0,20,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  const toXY = ([lat, lon]) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];
  for (const h of HUBS) {
    const [hx, hy] = toXY(h);
    for (let i = 0; i < 520; i++) {
      const d = Math.pow(rnd(), 2.2) * 150;
      const a = rnd() * Math.PI * 2;
      const x = hx + Math.cos(a) * d, y = hy + Math.sin(a) * d * 0.8;
      if (x < 0 || y < 0 || x >= W || y >= H || !isLand(x, y)) continue;
      dot(x, y, 1.5 + rnd() * 4, 0.35 + rnd() * 0.6);
    }
    dot(hx, hy, 14, 0.9);
  }
  for (let i = 0; i < 26000; i++) {
    const x = rnd() * W, y = H * 0.08 + rnd() * H * 0.72;
    if (!isLand(x, y)) continue;
    dot(x, y, 0.8 + rnd() * 2.4, 0.15 + rnd() * 0.45);
  }

  // 4) pathways — glowing great-circle-ish links between hubs
  g.lineCap = 'round';
  for (let i = 0; i < HUBS.length; i++) {
    const links = 1 + Math.floor(rnd() * 2);
    for (let k = 0; k < links; k++) {
      const j = Math.floor(rnd() * HUBS.length);
      if (j === i) continue;
      const [x1, y1] = toXY(HUBS[i]);
      const [x2, y2] = toXY(HUBS[j]);
      if (Math.abs(x2 - x1) > W / 2) continue;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.12;
      for (const [lw, a] of [[5, 0.08], [1.6, 0.35], [0.7, 0.7]]) {
        g.strokeStyle = `rgba(255,${lw < 1 ? 150 : 40},${lw < 1 ? 140 : 50},${a})`;
        g.lineWidth = lw;
        g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx, my, x2, y2); g.stroke();
      }
    }
  }
  g.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(out);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

export function tint(src, color) {
  const c = canvas(src.width, src.height);
  const g = c.getContext('2d');
  g.drawImage(src, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = color;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

// ---------- geometry builders ----------
export function buildGlobeTiles(R, seed) {
  const rnd = mulberry32(seed);
  const geos = [];
  const latStep = 6, lonStep = 6, gap = 0.5;
  for (let lat = -82.5; lat < 82.5; lat += latStep) {
    // widen tiles toward the poles so they stay roughly square
    const scale = Math.max(1, Math.round(1 / Math.max(0.25, Math.cos(THREE.MathUtils.degToRad(lat + latStep / 2)))));
    const step = lonStep * scale;
    for (let lon = -180; lon < 180; lon += step) {
      const roll = rnd();
      if (roll < 0.025) continue; // missing shard reveals the molten core
      const lift = roll > 0.93 ? 0.18 + rnd() * 0.3 : rnd() * 0.07;
      const depth = 0.16 + rnd() * 0.1;
      geos.push(tileGeometry(R + lift, depth, lat + gap / 2, lat + latStep - gap / 2, lon + gap / 2, lon + step - gap / 2, 0.55 + rnd() * 0.45));
    }
  }
  return mergeGeometries(geos);
}

function sph(r, latDeg, lonDeg) {
  const lat = THREE.MathUtils.degToRad(latDeg), lon = THREE.MathUtils.degToRad(lonDeg);
  return new THREE.Vector3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon));
}

function tileGeometry(r, depth, lat0, lat1, lon0, lon1, shade) {
  const N = 4;
  const pos = [], uv = [], col = [], idx = [];
  const push = (v, u, w) => { pos.push(v.x, v.y, v.z); uv.push(u, w); col.push(shade, shade, shade); return pos.length / 3 - 1; };
  const uvOf = (lat, lon) => [(lon + 180) / 360, (lat + 90) / 180];
  // front face grid
  const front = [];
  for (let i = 0; i <= N; i++) {
    front.push([]);
    for (let j = 0; j <= N; j++) {
      const la = lat0 + ((lat1 - lat0) * i) / N, lo = lon0 + ((lon1 - lon0) * j) / N;
      const [u, w] = uvOf(la, lo);
      front[i].push(push(sph(r, la, lo), u, w));
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const a = front[i][j], b = front[i][j + 1], c = front[i + 1][j], d = front[i + 1][j + 1];
    idx.push(a, b, d, a, d, c);
  }
  // side walls (bevelled edge catches specular light)
  const ring = [];
  for (let j = 0; j <= N; j++) ring.push([lat0, lon0 + ((lon1 - lon0) * j) / N]);
  for (let i = 1; i <= N; i++) ring.push([lat0 + ((lat1 - lat0) * i) / N, lon1]);
  for (let j = N - 1; j >= 0; j--) ring.push([lat1, lon0 + ((lon1 - lon0) * j) / N]);
  for (let i = N - 1; i >= 1; i--) ring.push([lat0 + ((lat1 - lat0) * i) / N, lon0]);
  for (let k = 0; k < ring.length; k++) {
    const [la1, lo1] = ring[k], [la2, lo2] = ring[(k + 1) % ring.length];
    const [u1, w1] = uvOf(la1, lo1), [u2, w2] = uvOf(la2, lo2);
    const a = push(sph(r, la1, lo1), u1, w1), b = push(sph(r, la2, lo2), u2, w2);
    const c = push(sph(r - depth, la1, lo1), u1, w1), d = push(sph(r - depth, la2, lo2), u2, w2);
    idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export function bandGeometry(rIn, rOut, thick, arcStart, arcLen) {
  const shape = new THREE.Shape();
  const seg = 220;
  for (let i = 0; i <= seg; i++) {
    const a = arcStart + (arcLen * i) / seg;
    const p = [Math.cos(a) * rOut, Math.sin(a) * rOut];
    i === 0 ? shape.moveTo(...p) : shape.lineTo(...p);
  }
  for (let i = seg; i >= 0; i--) {
    const a = arcStart + (arcLen * i) / seg;
    shape.lineTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 64 });
  g.translate(0, 0, -thick / 2);
  return g;
}

function buildFigure(mat, skin, hair) {
  // Human figure in a tailored dark suit, three-quarter view from behind.
  const g = new THREE.Group();
  const lathe = (pts, segs = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
  const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
    o.castShadow = true; g.add(o); return o;
  };
  const legGeo = lathe([[0.0, 0.0], [0.062, 0.02], [0.064, 0.12], [0.07, 0.45], [0.088, 0.75], [0.098, 0.9], [0.0, 0.92]]);
  add(legGeo, mat, -0.1, 0.03, 0, 0, 0, 0.025); add(legGeo, mat, 0.1, 0.03, 0.03, 0, 0, -0.02);
  const shoe = new RoundedBoxGeometry(0.1, 0.07, 0.28, 3, 0.035);
  add(shoe, mat, -0.105, 0.035, 0.05); add(shoe, mat, 0.105, 0.035, 0.08);
  const jacket = add(lathe([[0.0, 0.0], [0.195, 0.0], [0.19, 0.12], [0.172, 0.26], [0.19, 0.42], [0.21, 0.54], [0.205, 0.6], [0.15, 0.66], [0.07, 0.7], [0.0, 0.7]], 48), mat, 0, 0.86, 0);
  jacket.scale.set(1.18, 1, 0.66);
  const armGeo = new THREE.CapsuleGeometry(0.052, 0.52, 8, 16);
  add(armGeo, mat, -0.255, 1.15, 0.0, 0.05, 0, 0.09); add(armGeo, mat, 0.255, 1.15, 0.02, -0.05, 0, -0.09);
  const handGeo = new THREE.SphereGeometry(0.042, 16, 16);
  add(handGeo, skin, -0.29, 0.83, 0.0).scale.set(0.8, 1.25, 1); add(handGeo, skin, 0.29, 0.83, 0.03).scale.set(0.8, 1.25, 1);
  add(new THREE.CylinderGeometry(0.048, 0.055, 0.1, 16), skin, 0, 1.6, -0.01);
  add(new THREE.CylinderGeometry(0.066, 0.07, 0.04, 20), new THREE.MeshStandardMaterial({ color: '#d8d6d2', roughness: 0.6 }), 0, 1.565, -0.005).scale.set(1, 1, 0.9);
  add(new THREE.SphereGeometry(0.098, 32, 32), skin, 0, 1.73, 0.0).scale.set(0.9, 1.15, 1.02);
  add(new THREE.SphereGeometry(0.103, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 1.745, -0.006).scale.set(0.92, 1.12, 1.04);
  return g;
}

// ---------- the scene ----------
export async function createHeroScene({ canvas: cv, width, height, preset = 'desktop', pixelRatio = 1, landmaskUrl = '/scene/landmask-4096.png', quality = 'high', onProgress, tune = {} } = {}) {
  const P = PRESETS[preset];
  const T = (k, d) => (tune[k] !== undefined ? tune[k] : d);
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#040405');
  scene.fog = new THREE.FogExp2('#060506', 0.014);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(P.fov, width / height, 0.1, 200);
  camera.position.set(...P.cam);
  camera.lookAt(new THREE.Vector3(...P.look));

  const landImg = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = landmaskUrl; });
  onProgress?.('textures');

  // ---- materials ----
  const concreteMap = concreteTexture(11);
  const concrete = new THREE.MeshStandardMaterial({ map: concreteMap, color: '#a4a4a4', roughness: 0.82, metalness: 0.04, bumpMap: concreteMap, bumpScale: 0.6 });
  const concreteDark = new THREE.MeshStandardMaterial({ map: concreteTexture(23, 0.7), color: '#555', roughness: 0.9, metalness: 0.05 });
  const brushed = brushedMetalTexture(5);
  const steel = new THREE.MeshStandardMaterial({ map: brushed, color: '#c9ccd2', metalness: 0.95, roughness: 0.32, envMapIntensity: 1.4 });
  const darkSteel = new THREE.MeshStandardMaterial({ map: brushed, color: '#4a4c52', metalness: 0.92, roughness: 0.38 });
  const redGlow = new THREE.MeshStandardMaterial({ color: '#200000', emissive: HOT_RED, emissiveIntensity: 3 });
  const redSoft = new THREE.MeshStandardMaterial({ color: '#120000', emissive: CRIMSON, emissiveIntensity: 2.2 });

  // ---- room / architecture (HERO-03) ----
  const room = new THREE.Group();
  scene.add(room);
  const box = (w, h, d, mat, x, y, z, ry = 0, rx = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true;
    room.add(m); return m;
  };
  const cm = (s, t) => { const m = concrete.clone(); m.map = concreteMap.clone(); m.map.repeat.set(s, t); m.map.needsUpdate = true; return m; };
  // back wall + ceiling
  box(140, 50, 1, cm(8, 3), 0, 25, -52);
  box(140, 1, 120, concreteDark, 0, 30, -20);
  // left monumental architecture — positions derived from master frame anchors
  // (screen x/y → world at depth via 1292px/m @ 1m for the 40° desktop camera)
  box(1, 40, 60, cm(4, 3), -11.5, 20, -22, 0.38);                 // dark atrium wall, frame left
  box(5.2, 9, 3.2, cm(1.4, 2), -5.6, 11.2, -23, 0.52);            // sunlit monolith, upper left
  box(9.5, 1.6, 7, cm(2, 1), -7.2, 8.0, -21, 0.52, 0, -0.05);     // cantilevered lintel
  box(1.0, 30, 1.0, cm(0.4, 4), -3.3, 15, -20.5, 0.785);          // lit pillar behind the figure
  box(2.2, 30, 2.2, cm(0.8, 4), -8.2, 15, -14.5, 0.6);            // foreground pillar, left
  box(3.6, 0.9, 26, cm(1, 4), -6.4, 9.6, -12, 0.0, 0, 0.32);      // raking roof beam
  // deep concrete pillars receding behind the platform
  for (let i = 0; i < 6; i++) box(2.4, 34, 2.4, concreteDark, -4 + i * 6.2, 17, -40 - (i % 2) * 3, 0.785);
  // right-hand colonnade
  box(3.6, 34, 3.6, cm(1, 4), 22, 17, -30, 0.6);
  box(3.6, 34, 3.6, cm(1, 4), 26, 17, -18, 0.3);

  // sweeping metal arches flanking the platform
  const archMat = steel.clone();
  archMat.map = brushed.clone(); archMat.map.repeat.set(6, 1); archMat.map.needsUpdate = true;
  const arch = (r, w, x, y, z, ry, rz, start, len) => {
    const g = bandGeometry(r, r + w, 0.55, start, len);
    const m = new THREE.Mesh(g, archMat); m.position.set(x, y, z); m.rotation.set(0, ry, rz); m.castShadow = true; room.add(m); return m;
  };
  arch(6.5, 0.9, 13.0, 0, -17, -0.6, 0, 0.0, Math.PI * 0.75);
  arch(8.0, 0.7, 15.0, 0, -21, -0.55, 0, 0.0, Math.PI * 0.75);
  arch(6.5, 0.5, 0.5, 0, -33, 0.95, 0, Math.PI * 0.3, Math.PI * 0.7);
  arch(8.0, 0.4, -0.5, 0, -37, 0.9, 0, Math.PI * 0.3, Math.PI * 0.7);

  // volumetric light shafts (additive) from upper-left skylights
  const shaftTex = (() => {
    const c = canvas(64, 512); const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, 'rgba(255,255,255,0.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 512);
    const hg = g.createLinearGradient(0, 0, 64, 0);
    hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(0.5, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = hg; g.fillRect(0, 0, 64, 512);
    return new THREE.CanvasTexture(c);
  })();
  const shaftMat = new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, color: '#dfe6ff', side: THREE.DoubleSide, fog: false });
  for (const [x, z, w, rot] of [[-4.5, -17, 3.2, -0.42], [-2.0, -21, 2.4, -0.4], [12, -28, 4, 0.35]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 34), shaftMat);
    m.position.set(x, 13, z); m.rotation.set(0, 0.3, rot); room.add(m);
  }

  // ---- floor: polished black stone + mirror (HERO-03) ----
  const reflector = new Reflector(new THREE.PlaneGeometry(160, 160), {
    textureWidth: Math.round(width * pixelRatio / 2.5), textureHeight: Math.round(height * pixelRatio / 2.5),
    color: 0x5a5a5a, clipBias: 0.003,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = -0.002;
  scene.add(reflector);
  const floorMap = stoneFloorTexture(31);
  floorMap.repeat.set(10, 10);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({
    map: floorMap, color: '#3a3a3c', roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.74, envMapIntensity: 0.7,
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // ---- globe (HERO-02) ----
  const globe = new THREE.Group();
  globe.position.set(...P.globe.c);
  scene.add(globe);
  const R = P.globe.r;
  const emissive = emissiveGlobeTexture(landImg, 77);
  onProgress?.('globe-texture');
  const tileMat = new THREE.MeshStandardMaterial({
    color: '#3b3d42', vertexColors: true, metalness: 0.88, roughness: 0.36, map: brushed,
    emissive: '#ffffff', emissiveMap: emissive, emissiveIntensity: 1.7, envMapIntensity: 1.15,
  });
  const tiles = new THREE.Mesh(buildGlobeTiles(R, 101), tileMat);
  tiles.castShadow = true;
  const globeSpin = new THREE.Group();
  globeSpin.rotation.set(0.32, P.globe.rotY, 0.06);
  globeSpin.add(tiles);
  // molten core glowing through the seams
  const core = new THREE.Mesh(new THREE.SphereGeometry(R - 0.2, 96, 64), new THREE.MeshBasicMaterial({ color: '#4d0309' }));
  globeSpin.add(core);
  globe.add(globeSpin);
  // rim/backlight halo
  const haloTex = (() => {
    const c = canvas(512, 512); const g = c.getContext('2d');
    const grd = g.createRadialGradient(256, 256, 150, 256, 256, 256);
    grd.addColorStop(0, 'rgba(255,40,50,0)'); grd.addColorStop(0.55, 'rgba(255,30,45,0.32)'); grd.addColorStop(1, 'rgba(255,0,20,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 512, 512); return new THREE.CanvasTexture(c);
  })();
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 }));
  halo.scale.set(R * 3.0, R * 3.0, 1);
  halo.position.set(0, 0, -1.5);
  globe.add(halo);

  // orbital bands
  const bandMat = new THREE.MeshStandardMaterial({ map: brushed, color: '#b4b8bf', metalness: 0.97, roughness: 0.24, envMapIntensity: 2.2 });
  const _unused = steel.clone(); bandMat.map = brushed.clone(); bandMat.map.repeat.set(20, 1); bandMat.map.needsUpdate = true;
  const orbit = new THREE.Group();
  const ringNormal = (b, a) => { const B = THREE.MathUtils.degToRad(b), A = THREE.MathUtils.degToRad(a); return new THREE.Vector3(-Math.sin(B), Math.cos(B) * Math.cos(A), Math.cos(B) * Math.sin(A)).normalize(); };
  const [ob, oa] = T('orbit', [28, 15]);
  orbit.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ringNormal(ob, oa));
  globe.add(orbit);
  const mainBand = new THREE.Mesh(bandGeometry(R * 1.26, R * 1.42, 0.36, -0.2, Math.PI * 2), bandMat);
  mainBand.castShadow = true;
  orbit.add(mainBand);
  const edgeGlow = new THREE.Mesh(bandGeometry(R * 1.419, R * 1.423, 0.26, -0.2, Math.PI * 2), new THREE.MeshStandardMaterial({ color: '#100', emissive: CRIMSON, emissiveIntensity: 0.32 }));
  orbit.add(edgeGlow);
  const orbit2 = new THREE.Group();
  const [o2b, o2a] = T('orbit2', [16, -8]);
  orbit2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ringNormal(o2b, o2a));
  globe.add(orbit2);
  orbit2.add(new THREE.Mesh(bandGeometry(R * 1.52, R * 1.56, 0.12, 0.8, Math.PI * 1.25), darkSteel));
  orbit2.add(new THREE.Mesh(bandGeometry(R * 1.562, R * 1.568, 0.015, 0.8, Math.PI * 1.25), new THREE.MeshStandardMaterial({ color: '#100', emissive: CRIMSON, emissiveIntensity: 1.2 })));

  // ---- business platform (dais + glass city + entity panels) ----
  const dais = new THREE.Group();
  dais.position.set(...P.dais.c);
  scene.add(dais);
  const DR = P.dais.r, DH = P.dais.h;
  const daisMat = darkSteel.clone(); daisMat.map = brushed.clone(); daisMat.map.repeat.set(12, 1); daisMat.map.needsUpdate = true;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(DR, DR + 0.15, DH, 128, 1), daisMat);
  base.position.y = DH / 2; base.castShadow = base.receiveShadow = true; dais.add(base);
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(DR + 0.9, DR + 1.0, 0.16, 128), daisMat);
  step2.position.y = 0.08; dais.add(step2);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(DR - 0.05, DR - 0.05, 0.02, 128), new THREE.MeshStandardMaterial({ color: '#101113', metalness: 0.7, roughness: 0.22 }));
  top.position.y = DH + 0.01; dais.add(top);
  // emissive rim + vertical light slits
  const rim = new THREE.Mesh(new THREE.TorusGeometry(DR + 0.01, 0.025, 8, 180), redGlow);
  rim.rotation.x = Math.PI / 2; rim.position.y = DH; dais.add(rim);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(DR - 1.2, 0.018, 8, 180), redSoft);
  inner.rotation.x = Math.PI / 2; inner.position.y = DH + 0.03; dais.add(inner);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, DH * 0.62, 0.02), redGlow);
    s.position.set(Math.sin(a) * (DR + 0.02), DH * 0.5, Math.cos(a) * (DR + 0.02)); s.rotation.y = a; dais.add(s);
  }

  // glass city towers around the globe's base
  const rndC = mulberry32(404);
  const towerEdges = new THREE.LineBasicMaterial({ color: '#ff5a64', transparent: true, opacity: 0.55 });
  const towerEdgesW = new THREE.LineBasicMaterial({ color: '#cfd5dd', transparent: true, opacity: 0.35 });
  for (let i = 0; i < 46; i++) {
    const a = -Math.PI * 0.95 + rndC() * Math.PI * 1.9;
    const rr = 1.6 + rndC() * (DR - 2.2);
    const x = Math.sin(a) * rr, z = Math.cos(a) * rr * 0.9 - 0.6;
    if (z > 2.2 && Math.abs(x) < 4.5) continue; // keep the entity panels clear
    const w = 0.5 + rndC() * 0.8, d = 0.5 + rndC() * 0.8, h = 0.6 + rndC() * (z < -1 ? 4.2 : 2.2);
    const tex = glassTowerTexture(900 + i); tex.repeat.set(1, h / 3);
    tex.wrapT = THREE.RepeatWrapping;
    const mat = new THREE.MeshStandardMaterial({ color: '#16181c', metalness: 0.6, roughness: 0.12, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.3, transparent: true, opacity: 0.82, envMapIntensity: 1.6 });
    const t = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    t.position.set(x, DH + h / 2, z); t.rotation.y = rndC() * 0.5;
    dais.add(t);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(t.geometry), rndC() > 0.5 ? towerEdges : towerEdgesW);
    e.position.copy(t.position); e.rotation.copy(t.rotation); dais.add(e);
  }

  // entity panels (text is HTML — these are clean glass slabs)
  const panelDefs = [
    { id: 'websites', a: -1.06, w: 1.45, h: 1.45 },
    { id: 'citations', a: -0.55, w: 1.45, h: 1.5 },
    { id: 'business', a: 0.0, w: 1.95, h: 1.7, hero: true },
    { id: 'schema', a: 0.55, w: 1.45, h: 1.5 },
    { id: 'entities', a: 1.06, w: 1.45, h: 1.45 },
  ];
  const panelGlass = new THREE.MeshStandardMaterial({ color: '#0c0d10', metalness: 0.5, roughness: 0.18, transparent: true, opacity: 0.9, envMapIntensity: 1.3 });
  const heroFace = (() => { const c = canvas(256, 256); const g = c.getContext('2d'); const grd = g.createRadialGradient(128, 150, 10, 128, 128, 190); grd.addColorStop(0, '#2a0306'); grd.addColorStop(0.55, '#4a050c'); grd.addColorStop(0.85, '#a00c1a'); grd.addColorStop(1, '#ff3a44'); g.fillStyle = grd; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const panelHeroMat = new THREE.MeshStandardMaterial({ color: '#1a0003', emissive: '#ffffff', emissiveMap: heroFace, emissiveIntensity: 0.85, metalness: 0.3, roughness: 0.25 });
  const frameMat = new THREE.MeshStandardMaterial({ color: '#2a0000', emissive: HOT_RED, emissiveIntensity: 2.2 });
  const frameMatSoft = new THREE.MeshStandardMaterial({ color: '#111', emissive: '#ff4a55', emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
  const panels = [];
  for (const p of panelDefs) {
    const g = new THREE.Group();
    // Panels sit on a shallow chord across the dais front, each turned to face the camera,
    // so they read as evenly spaced in frame (as in the master) despite perspective.
    const lx = p.a * 4.1, lz = DR - 1.05 - Math.abs(p.a) * Math.abs(p.a) * 0.9;
    g.position.set(lx, DH, lz);
    const wx = P.dais.c[0] + lx, wz = P.dais.c[2] + lz;
    g.rotation.y = Math.atan2(P.cam[0] - wx, P.cam[2] - wz) * 0.85;
    const slab = new THREE.Mesh(new RoundedBoxGeometry(p.w, p.h, 0.12, 2, 0.03), p.hero ? panelHeroMat : panelGlass);
    slab.position.y = p.h / 2 + 0.08; slab.castShadow = true; g.add(slab);
    const fm = p.hero ? frameMat : frameMatSoft;
    const ft = 0.035;
    for (const [w, h, x, y] of [[p.w, ft, 0, p.h + 0.08], [p.w, ft, 0, 0.08], [ft, p.h, -p.w / 2, p.h / 2 + 0.08], [ft, p.h, p.w / 2, p.h / 2 + 0.08]]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), fm); f.position.set(x, y, 0.01); g.add(f);
    }
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.2, 0.08, 0.5), daisMat); plinth.position.y = 0.04; g.add(plinth);
    dais.add(g);
    panels.push({ ...p, group: g });
  }
  // glow pool beneath the business panel
  const poolTex = (() => {
    const c = canvas(256, 256); const g = c.getContext('2d');
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,40,50,0.9)'); grd.addColorStop(1, 'rgba(255,0,20,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
  })();
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(0, DH + 0.025, DR - 1.4); dais.add(pool);

  // ---- light trail across the floor from the platform toward the viewer ----
  const trailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(P.dais.c[0] + 0.1, 0.03, P.dais.c[2] + DR + 0.3),
    new THREE.Vector3(P.dais.c[0] - 0.6, 0.03, P.dais.c[2] + DR + 1.6),
    new THREE.Vector3(1.6, 0.03, -11.6),
    new THREE.Vector3(-0.6, 0.03, -10.0),
    new THREE.Vector3(-3.2, 0.03, -8.6),
  ]);
  const trailTex = (() => {
    const c = canvas(512, 16); const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 512, 0);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.65, 'rgba(255,255,255,0.7)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 512, 16); return new THREE.CanvasTexture(c);
  })();
  const ribbon = (width, color, intensity, opacity) => {
    const pts = trailCurve.getSpacedPoints(240);
    const pos = [], uv = [], idx = [];
    for (let i = 0; i < pts.length; i++) {
      const t = trailCurve.getTangentAt(i / (pts.length - 1));
      const n = new THREE.Vector3(-t.z, 0, t.x).normalize();
      const w = width * (1 - (i / pts.length) * 0.55);
      const a = pts[i].clone().addScaledVector(n, w / 2), b = pts[i].clone().addScaledVector(n, -w / 2);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      uv.push(i / (pts.length - 1), 0, i / (pts.length - 1), 1);
      if (i < pts.length - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), map: trailTex, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    m.renderOrder = 10; scene.add(m); return m;
  };
  ribbon(2.2, '#ff1a2a', 0.8, 0.28);
  ribbon(0.42, '#ff2a36', 2.0, 0.85);
  ribbon(0.1, '#ffd2d2', 2.4, 1);

  // ---- figure ----
  if (P.figure) {
    const suit = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.62, metalness: 0.08, envMapIntensity: 0.6 });
    const fig = buildFigure(suit, new THREE.MeshStandardMaterial({ color: '#5a4038', roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: '#0b0908', roughness: 0.8 }));
    fig.position.set(...P.figure.p); fig.rotation.y = Math.PI + P.figure.rotY;
    fig.scale.setScalar(1.04);
    scene.add(fig);
  }

  // ---- lighting ----
  scene.add(new THREE.HemisphereLight('#5a6070', '#120607', 0.35));
  const key = new THREE.DirectionalLight('#f4efe8', 2.0);
  key.position.set(-18, 30, 6); key.target.position.set(4, 0, -20);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 });
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const rimL = new THREE.SpotLight('#ffffff', 90, 60, 0.5, 0.6, 1.6);
  rimL.position.set(-6, 16, -34); rimL.target.position.set(5, 5, -22); scene.add(rimL, rimL.target);
  const redKey = new THREE.PointLight('#ff1e2d', 0, 10, 2);
  redKey.position.set(P.dais.c[0], 2.6, P.dais.c[2] + DR - 1.6); scene.add(redKey);
  const redUnder = new THREE.PointLight('#ff2030', 1.5, 8, 2);
  redUnder.position.set(P.globe.c[0], 1.2, P.globe.c[2] + 1.5); scene.add(redUnder);
  const redBack = new THREE.PointLight('#ff1428', 2.5, 30, 1.8);
  redBack.position.set(P.globe.c[0] + 2, P.globe.c[1] + 2, P.globe.c[2] - 9); scene.add(redBack);
  const figKey = new THREE.SpotLight('#ffffff', 60, 14, 0.25, 0.6, 1.5);
  if (P.figure) { figKey.position.set(P.figure.p[0] + 3.5, 4.5, P.figure.p[2] - 4.5); figKey.target.position.set(P.figure.p[0], 1.1, P.figure.p[2]); scene.add(figKey, figKey.target); }
  const figRim = new THREE.PointLight('#ff3040', 6, 6, 2);
  figRim.position.set(P.figure ? P.figure.p[0] + 1.4 : 0, 1.6, P.figure ? P.figure.p[2] - 2.4 : -10); scene.add(figRim);
  const sky = new THREE.SpotLight('#f2f0ea', 1400, 36, 0.38, 0.75, 1.3);
  sky.position.set(-1, 30, -4); sky.target.position.set(-5.2, 9, -22); scene.add(sky, sky.target);
  const cool = new THREE.PointLight('#b8c4dc', 14, 40, 1.5);
  cool.position.set(18, 14, -12); scene.add(cool);

  // ---- post-processing ----
  const rt = new THREE.WebGLRenderTarget(width * pixelRatio, height * pixelRatio, { type: THREE.HalfFloatType, samples: quality === 'high' ? 8 : 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.42, 0.45, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uAspect: { value: width / height } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uTime; uniform float uAspect; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        // split-tone: cool graphite shadows, warm highlights, protect crimson saturation
        float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
        c.rgb = mix(c.rgb, c.rgb * vec3(0.94,0.97,1.04), smoothstep(0.35,0.0,l));
        // gentle S-curve for photographic contrast
        c.rgb = c.rgb * c.rgb * (3.0 - 2.0 * c.rgb) * 0.5 + c.rgb * 0.5;
        // lens vignette
        vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
        c.rgb *= mix(1.0, 0.42, smoothstep(0.35, 1.25, length(q)));
        // fine film grain
        c.rgb += (h(vUv * 1000.0) - 0.5) * 0.022;
        gl_FragColor = vec4(max(c.rgb, 0.0), 1.0);
      }`,
  });
  composer.addPass(grade);

  // ---- anchors for HTML overlays (normalised 0..1 in frame) ----
  function project(v) {
    const p = v.clone().project(camera);
    return { x: +(p.x * 0.5 + 0.5).toFixed(4), y: +(-p.y * 0.5 + 0.5).toFixed(4) };
  }
  function anchors() {
    scene.updateMatrixWorld(true);
    const out = { globe: {}, panels: {} };
    const gc = new THREE.Vector3(...P.globe.c);
    out.globe.center = project(gc);
    const edge = project(gc.clone().add(new THREE.Vector3(0, R, 0)));
    out.globe.radiusY = +(out.globe.center.y - edge.y).toFixed(4);
    for (const p of panels) {
      const slab = p.group.children[0];
      const bb = new THREE.Box3().setFromObject(slab);
      const corners = [];
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) corners.push(project(new THREE.Vector3(x, y, z)));
      const xs = corners.map((c) => c.x), ys = corners.map((c) => c.y);
      out.panels[p.id] = { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
    }
    return out;
  }

  let t0 = performance.now();
  function render(time = 0, { spin = 0 } = {}) {
    globeSpin.rotation.y = P.globe.rotY + spin;
    grade.uniforms.uTime.value = time * 0.001;
    composer.render();
  }
  function resize(w, h) {
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false); composer.setSize(w, h);
    grade.uniforms.uAspect.value = w / h;
  }
  function dispose() {
    renderer.dispose(); pmrem.dispose(); rt.dispose();
    scene.traverse((o) => { o.geometry?.dispose?.(); });
  }
  onProgress?.('ready');
  return { renderer, scene, camera, render, resize, anchors, dispose, t0 };
}
