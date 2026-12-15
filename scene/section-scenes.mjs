// RANK SNIPER HQ — section scene library (ECO/SEO/GEO/AEO/AIO/SCHEMA/CIT/LOCAL/AUTH/COMP/PLATFORM/CTA).
// Shares the hero's material language: board-formed concrete, polished black stone,
// brushed titanium, emissive crimson. No text is baked into any plate; labels are
// HTML positioned with the exported anchors.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  mulberry32, canvas, concreteTexture, brushedMetalTexture, stoneFloorTexture, glassTowerTexture,
  emissiveGlobeTexture, buildGlobeTiles, bandGeometry, HUBS,
} from './hero-scene.mjs';

const RED = new THREE.Color('#ff2a36');
const CRIMSON = new THREE.Color('#d0142c');

function radialTex(inner, outer) {
  const c = canvas(256, 256); const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, inner); grd.addColorStop(1, outer);
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function makeMaterials() {
  const brushed = brushedMetalTexture(5);
  const concreteMap = concreteTexture(11);
  return {
    brushed,
    concrete: (s = 2, t = 2) => { const m = concreteMap.clone(); m.repeat.set(s, t); m.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: m, color: '#9c9c9c', roughness: 0.84, metalness: 0.04, bumpMap: m, bumpScale: 0.5 }); },
    steel: new THREE.MeshStandardMaterial({ map: brushed, color: '#a7abb2', metalness: 0.95, roughness: 0.3, envMapIntensity: 1.5 }),
    darkSteel: new THREE.MeshStandardMaterial({ map: brushed, color: '#3e4046', metalness: 0.9, roughness: 0.36 }),
    obsidian: new THREE.MeshStandardMaterial({ color: '#0d0e10', metalness: 0.55, roughness: 0.16, envMapIntensity: 1.2 }),
    glass: new THREE.MeshStandardMaterial({ color: '#1a1c21', metalness: 0.4, roughness: 0.08, transparent: true, opacity: 0.55, envMapIntensity: 1.8 }),
    glassRed: new THREE.MeshStandardMaterial({ color: '#2a0306', emissive: '#a50c18', emissiveIntensity: 0.38, metalness: 0.3, roughness: 0.12, transparent: true, opacity: 0.85 }),
    hot: new THREE.MeshStandardMaterial({ color: '#200000', emissive: RED, emissiveIntensity: 3 }),
    soft: new THREE.MeshStandardMaterial({ color: '#120000', emissive: CRIMSON, emissiveIntensity: 1.4 }),
    edgeRed: new THREE.LineBasicMaterial({ color: '#ff4652', transparent: true, opacity: 0.9 }),
    edgeWhite: new THREE.LineBasicMaterial({ color: '#d8dde5', transparent: true, opacity: 0.45 }),
  };
}

function edges(mesh, mat) {
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 20), mat);
  e.position.copy(mesh.position); e.rotation.copy(mesh.rotation); e.scale.copy(mesh.scale);
  return e;
}

function glowLine(points, color = '#ff2a36', radius = 0.02, intensity = 2.5) {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 64, radius, 8, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false }));
}

function pinGeometry(r = 0.5) {
  // Map pin: sphere head tapering to a point, with a hollow ring.
  const pts = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push(new THREE.Vector2(Math.sin(a) * r, r * 1.6 + Math.cos(a) * r)); }
  pts.push(new THREE.Vector2(0.001, 0));
  pts.sort((a, b) => b.y - a.y);
  const prof = [new THREE.Vector2(0, r * 2.6)];
  for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 0.62; prof.push(new THREE.Vector2(Math.sin(a) * r, r * 1.6 + Math.cos(a) * r)); }
  prof.push(new THREE.Vector2(0.001, 0));
  return new THREE.LatheGeometry(prof, 48);
}

function starGeometry(r = 1, inner = 0.28, depth = 0.25) {
  const s = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * inner;
    const p = [Math.cos(a) * rr, Math.sin(a) * rr];
    i === 0 ? s.moveTo(...p) : s.lineTo(...p);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
  g.center();
  return g;
}

// ---------------------------------------------------------------------------
export async function createSectionScene({ canvas: cv, width, height, kind, landmaskUrl = '/scene/landmask-4096.png', pixelRatio = 1 }) {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#040405');
  scene.fog = new THREE.FogExp2('#050405', 0.03);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.42;

  const aspect = width / height;
  const camera = new THREE.PerspectiveCamera(aspect < 1 ? 52 : 36, aspect, 0.1, 200);
  const M = makeMaterials();
  const anchors = {};
  const rnd = mulberry32(kind.length * 977 + kind.charCodeAt(0));

  // ---- shared stage ----
  const stage = new THREE.Group(); scene.add(stage);
  const back = new THREE.Mesh(new THREE.BoxGeometry(80, 30, 1), M.concrete(6, 2.5)); back.position.set(0, 15, -16); back.receiveShadow = true; stage.add(back);
  for (const x of [-13, -7, 7, 13]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, 30, 1.6), M.concrete(0.5, 4)); p.position.set(x, 15, -12 + Math.abs(x) * 0.2); p.rotation.y = 0.785; p.castShadow = true; stage.add(p);
  }
  const refl = new Reflector(new THREE.PlaneGeometry(120, 120), { textureWidth: Math.round(width / 2.5), textureHeight: Math.round(height / 2.5), color: 0x555555, clipBias: 0.003 });
  refl.rotation.x = -Math.PI / 2; refl.position.y = -0.002; scene.add(refl);
  const fm = stoneFloorTexture(31); fm.repeat.set(8, 8);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: fm, color: '#3a3a3c', roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.76 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  scene.add(new THREE.HemisphereLight('#5a6070', '#120607', 0.35));
  const key = new THREE.DirectionalLight('#f4efe8', 1.6);
  key.position.set(-10, 18, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 });
  scene.add(key);
  const sky = new THREE.SpotLight('#f2f0ea', 380, 30, 0.4, 0.8, 1.4); sky.position.set(-9, 20, -8); sky.target.position.set(-9, 4, -15); scene.add(sky, sky.target);
  const redFill = new THREE.PointLight('#ff1e2d', 8, 14, 2); redFill.position.set(0, 0.4, 4.5); scene.add(redFill);
  const redBack = new THREE.PointLight('#ff1428', 18, 22, 1.8); redBack.position.set(2, 5, -9); scene.add(redBack);
  const cool = new THREE.PointLight('#b8c4dc', 10, 30, 1.5); cool.position.set(9, 8, 4); scene.add(cool);

  const add = (o) => { scene.add(o); return o; };
  const pool = (x, z, w, d, op = 0.5) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: radialTex('rgba(255,40,50,0.9)', 'rgba(255,0,20,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: op }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02, z); m.renderOrder = 5; return add(m);
  };
  const project = (v) => { const p = v.clone().project(camera); return { x: +(p.x * 0.5 + 0.5).toFixed(4), y: +(-p.y * 0.5 + 0.5).toFixed(4) }; };
  const anchorLater = [];
  const anchor = (id, v) => anchorLater.push([id, v]);
  let camPos = [0, 2.0, 9], camLook = [0, 1.8, 0];
  const portrait = aspect < 1;

  // ---- kind-specific centrepieces ----
  switch (kind) {
    case 'eco': { // ECO-01: three discovery channels as monumental portals
      const defs = [[-4.2, 'search'], [0, 'ai'], [4.2, 'maps']];
      for (const [x, id] of defs) {
        const g = new THREE.Group(); g.position.set(x, 0, -3 - Math.abs(x) * 0.25); g.rotation.y = -x * 0.08; add(g);
        const slab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 6.2, 0.6), M.obsidian); slab.position.y = 3.1; slab.castShadow = true; g.add(slab);
        g.add(edges(slab, M.edgeRed));
        const inset = new THREE.Mesh(new THREE.BoxGeometry(2.2, 5.6, 0.05), M.glassRed); inset.position.set(0, 3.1, 0.31); g.add(inset);
        let glyph;
        if (id === 'search') {
          glyph = new THREE.Group();
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.09, 16, 64), M.hot); glyph.add(ring);
          const h = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 16), M.hot); h.position.set(0.5, -0.5, 0); h.rotation.z = Math.PI / 4; glyph.add(h);
        } else if (id === 'ai') {
          glyph = new THREE.Mesh(starGeometry(0.75, 0.22, 0.15), M.hot);
        } else {
          glyph = new THREE.Mesh(pinGeometry(0.38), M.hot);
          glyph.position.y = -0.5;
        }
        const gg = new THREE.Group(); gg.add(glyph); gg.position.set(0, 3.6, 0.45); g.add(gg);
        anchor(id, new THREE.Vector3(x, 0.2, -3 - Math.abs(x) * 0.25 + 0.6));
        pool(x, -2.2, 3.5, 2.2, 0.35);
      }
      // walkway light and figure-scale reference: a polished plinth line
      add(glowLine([new THREE.Vector3(-8, 0.03, 2), new THREE.Vector3(0, 0.03, -1.5), new THREE.Vector3(8, 0.03, 2)], '#ff2a36', 0.025, 2.2));
      camPos = portrait ? [0, 2.2, 13] : [0, 2.1, 9.5]; camLook = [0, 2.9, -3];
      break;
    }
    case 'seo': { // SEO-01: ascending forms + layered blank result planes
      for (let i = 0; i < 9; i++) {
        const h = 0.4 + i * 0.42;
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.75, h, 1.4), i === 8 ? M.glassRed : M.obsidian);
        b.position.set(-3.4 + i * 0.86, h / 2, -1.5 - i * 0.12); b.castShadow = true; add(b);
        add(edges(b, i > 5 ? M.edgeRed : M.edgeWhite));
      }
      add(glowLine([new THREE.Vector3(-3.6, 0.7, -0.6), new THREE.Vector3(-1, 1.4, -0.7), new THREE.Vector3(1.5, 2.6, -1.0), new THREE.Vector3(3.8, 4.4, -1.6), new THREE.Vector3(4.6, 5.3, -1.9)], '#ff2a36', 0.035, 2.6));
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 24), M.hot); tip.position.set(4.65, 5.4, -1.95); tip.rotation.z = -0.75; add(tip);
      for (let k = 0; k < 4; k++) {
        const p = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.62, 0.05, 2, 0.02), k === 0 ? M.glassRed : M.glass);
        p.position.set(-3.2 + k * 0.15, 4.4 - k * 0.78, -3.4 + k * 0.1); p.rotation.y = 0.32; add(p); add(edges(p, k === 0 ? M.edgeRed : M.edgeWhite));
        anchor('row' + k, p.position.clone());
      }
      pool(1.5, -1.4, 7, 3, 0.4);
      camPos = portrait ? [0.3, 2.4, 12.5] : [0.6, 2.4, 9.5]; camLook = [0.4, 2.6, -1.5];
      break;
    }
    case 'geo': { // GEO-01: red core cube with cited-source planes
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.9, 0.5, 64), M.darkSteel); ped.position.y = 0.25; ped.castShadow = true; add(ped);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.02, 8, 128), M.hot); rim.rotation.x = Math.PI / 2; rim.position.y = 0.5; add(rim);
      const cube = new THREE.Mesh(new RoundedBoxGeometry(2.1, 2.1, 2.1, 3, 0.06), M.glass); cube.position.y = 1.85; cube.rotation.y = 0.6; add(cube); add(edges(cube, M.edgeRed));
      const core = new THREE.Mesh(new RoundedBoxGeometry(1.1, 1.1, 1.1, 3, 0.05), M.hot); core.position.copy(cube.position); core.rotation.y = 0.6; add(core);
      add(new THREE.PointLight('#ff2030', 20, 8, 2)).position.set(0, 1.9, 0);
      anchor('core', new THREE.Vector3(0, 1.85, 0));
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI * 0.85 + (i / 5) * Math.PI * 1.7;
        const pos = new THREE.Vector3(Math.sin(a) * 4.4, 1.6 + (i % 2) * 1.6, -Math.cos(a) * 2.2 - 1);
        const card = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.95, 0.05, 2, 0.02), M.glass); card.position.copy(pos); card.lookAt(0, pos.y, 6); add(card); add(edges(card, M.edgeWhite));
        add(glowLine([pos, pos.clone().lerp(new THREE.Vector3(0, 1.85, 0), 0.5).add(new THREE.Vector3(0, 0.4, 0)), new THREE.Vector3(0, 1.85, 0)], '#ff3542', 0.012, 2));
        anchor('src' + i, pos);
      }
      pool(0, 0.8, 6, 3.5, 0.45);
      camPos = portrait ? [0, 2.6, 12.5] : [0, 2.5, 9]; camLook = [0, 2.0, -0.5];
      break;
    }
    case 'aeo': { // AEO-01: question → answer glass layers
      const q = new THREE.Mesh(new RoundedBoxGeometry(4.2, 1.2, 0.08, 2, 0.04), M.glass); q.position.set(-1.0, 4.1, -2); q.rotation.set(0, 0.28, 0.06); add(q); add(edges(q, M.edgeWhite));
      const a = new THREE.Mesh(new RoundedBoxGeometry(4.8, 2.0, 0.08, 2, 0.04), M.glassRed); a.position.set(0.6, 2.3, -1.2); a.rotation.set(0, 0.22, 0.04); add(a); add(edges(a, M.edgeRed));
      for (let k = 0; k < 3; k++) {
        const l = new THREE.Mesh(new RoundedBoxGeometry(4.4 - k * 0.3, 0.06, 2.4 - k * 0.3, 2, 0.02), M.obsidian); l.position.set(0.6, 0.35 + k * 0.32, -1.4); add(l); add(edges(l, k === 2 ? M.edgeRed : M.edgeWhite));
      }
      add(glowLine([new THREE.Vector3(-2.6, 3.5, -1.8), new THREE.Vector3(-2.9, 2.8, -1.5), new THREE.Vector3(-1.6, 2.4, -1.2)], '#ff2a36', 0.02, 2.4));
      anchor('question', q.position.clone()); anchor('answer', a.position.clone());
      pool(0.6, -0.6, 6, 3, 0.4);
      camPos = portrait ? [0.2, 2.6, 12] : [0.4, 2.5, 9]; camLook = [0, 2.5, -1.5];
      break;
    }
    case 'aio': { // AIO-01: multi-platform orbit around a central core
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, 0.6, 64), M.darkSteel); base.position.y = 0.3; add(base);
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), M.hot); core.position.y = 1.8; add(core);
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), new THREE.MeshStandardMaterial({ color: '#111', metalness: 0.9, roughness: 0.3, wireframe: false, transparent: true, opacity: 0.35 })); shell.position.y = 1.8; add(shell); add(edges(shell, M.edgeRed));
      add(new THREE.PointLight('#ff2030', 18, 8, 2)).position.set(0, 1.8, 0.5);
      anchor('core', new THREE.Vector3(0, 1.8, 0));
      const ringG = new THREE.Group(); ringG.position.y = 1.8; ringG.rotation.x = Math.PI / 2 - 0.2; add(ringG);
      ringG.add(new THREE.Mesh(bandGeometry(3.9, 4.05, 0.05, 0, Math.PI * 2), M.steel));
      ringG.add(new THREE.Mesh(bandGeometry(4.05, 4.07, 0.06, 0, Math.PI * 2), M.soft));
      const n = 6;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.3;
        const pos = new THREE.Vector3(Math.cos(a) * 4.0, 1.8 + Math.sin(a) * 4.0 * Math.sin(0.2) * -1, Math.sin(a) * 4.0 * Math.cos(0.2));
        const ped = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.9, 0.18, 2, 0.04), M.glass); ped.position.copy(pos); ped.lookAt(camera.position.x, pos.y, 20); add(ped); add(edges(ped, M.edgeWhite));
        anchor('p' + i, pos);
      }
      pool(0, 0.5, 8, 5, 0.45);
      camPos = portrait ? [0, 3.0, 13.5] : [0, 3.0, 10.5]; camLook = [0, 1.9, 0];
      break;
    }
    case 'schema': { // SCHEMA-01: exploded knowledge graph
      const hub = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 1.5, 3, 0.05), M.glassRed); hub.position.set(0, 2.4, -1); hub.rotation.set(0.3, 0.6, 0); add(hub); add(edges(hub, M.edgeRed));
      const hc = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), M.hot); hc.position.copy(hub.position); hc.rotation.copy(hub.rotation); add(hc);
      anchor('hub', hub.position.clone());
      const nodes = [[-3.6, 4.0, -2], [3.4, 4.2, -2.4], [-4.0, 1.4, -0.5], [4.0, 1.6, -0.8], [-1.8, 0.7, 1.0], [1.9, 0.8, 1.0], [0.2, 4.9, -3], [-2.2, 3.3, -3.6]];
      nodes.forEach((p, i) => {
        const v = new THREE.Vector3(...p);
        const s = 0.7 + rnd() * 0.25;
        const c = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 2, 0.03), M.glass); c.position.copy(v); c.rotation.set(rnd(), rnd(), rnd() * 0.3); add(c); add(edges(c, i % 3 === 0 ? M.edgeRed : M.edgeWhite));
        add(glowLine([v, v.clone().lerp(hub.position, 0.5).add(new THREE.Vector3(0, 0.2, 0)), hub.position.clone()], '#ff3542', 0.012, 2));
        anchor('n' + i, v);
      });
      pool(0, 0, 7, 4, 0.35);
      camPos = portrait ? [0, 2.8, 12.5] : [0, 2.8, 9.5]; camLook = [0, 2.5, -1];
      break;
    }
    case 'cit': case 'cta': { // CIT-01 / CTA-01: globe crop with location network
      const img = await new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = landmaskUrl; });
      const R = 4.2;
      const em = emissiveGlobeTexture(img, 77);
      const g = new THREE.Group(); g.position.set(kind === 'cta' ? 3.2 : 1.8, 3.4, -5); add(g);
      const spin = new THREE.Group(); spin.rotation.set(0.5, 1.55, 0.05); g.add(spin);
      spin.add(new THREE.Mesh(buildGlobeTiles(R, 101), new THREE.MeshStandardMaterial({ color: '#3b3d42', vertexColors: true, metalness: 0.88, roughness: 0.36, map: M.brushed, emissive: '#ffffff', emissiveMap: em, emissiveIntensity: 1.7 })));
      spin.add(new THREE.Mesh(new THREE.SphereGeometry(R - 0.2, 64, 48), new THREE.MeshBasicMaterial({ color: '#4d0309' })));
      if (kind === 'cit') {
        const hubs = [[45.5, -73.6], [46.8, -71.2], [43.7, -79.4], [40.7, -74.0], [41.9, -87.6], [49.3, -123.1], [34.0, -118.2], [29.8, -95.4]];
        hubs.forEach(([la, lo], i) => {
          const lat = THREE.MathUtils.degToRad(la), lon = THREE.MathUtils.degToRad(lo);
          const n = new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
          const pin = new THREE.Mesh(pinGeometry(i < 2 ? 0.2 : 0.13), M.hot);
          pin.position.copy(n.clone().multiplyScalar(R + 0.02));
          pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
          spin.add(pin);
        });
      } else {
        const ring = new THREE.Group(); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-0.45, 0.85, 0.27).normalize()); g.add(ring);
        ring.add(new THREE.Mesh(bandGeometry(R * 1.26, R * 1.42, 0.3, 0, Math.PI * 2), M.steel));
        ring.add(new THREE.Mesh(bandGeometry(R * 1.419, R * 1.423, 0.26, 0, Math.PI * 2), M.soft));
      }
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex('rgba(255,30,45,0.0)', 'rgba(255,0,20,0)'), transparent: true }));
      g.add(halo);
      add(new THREE.PointLight('#ff1428', 30, 20, 1.6)).position.set(g.position.x, g.position.y + 1, g.position.z - 6);
      pool(g.position.x, g.position.z + 2, 10, 5, 0.4);
      if (kind === 'cta') {
        camPos = portrait ? [2.6, 1.8, 11] : [-1.0, 1.7, 9]; camLook = portrait ? [2.8, 3.6, -5] : [0.6, 3.2, -5];
      } else {
        camPos = portrait ? [1.8, 3.4, 9] : [0, 3.6, 6]; camLook = [1.2, 3.4, -5];
      }
      break;
    }
    case 'local': { // LOCAL-01: geographic city composition with map pin
      const blocks = new THREE.Group(); add(blocks);
      const city = glassTowerTexture(42);
      for (let x = -12; x <= 12; x += 1.1) for (let z = -12; z <= 4; z += 1.1) {
        if (Math.abs(x % 4.4) < 0.6 || Math.abs(z % 3.3) < 0.6) continue; // street grid
        const d = Math.hypot(x - 0.5, z + 3);
        const h = 0.08 + Math.max(0, 1.6 - d * 0.15) * rnd() * 2.2 + rnd() * 0.25;
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, h, 0.9), new THREE.MeshStandardMaterial({ color: '#141518', metalness: 0.5, roughness: 0.35, emissive: '#ffffff', emissiveMap: city, emissiveIntensity: d < 5 ? 0.9 : 0.35 }));
        b.position.set(x, h / 2, z); b.castShadow = true; blocks.add(b);
      }
      // heat glow rings centred on the business location
      for (let k = 0; k < 4; k++) {
        const r = new THREE.Mesh(new THREE.RingGeometry(1.2 + k * 1.5, 1.24 + k * 1.5, 128), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a36').multiplyScalar(1.6 - k * 0.3), transparent: true, opacity: 0.8 - k * 0.15, toneMapped: false }));
        r.rotation.x = -Math.PI / 2; r.position.set(0.5, 0.05, -3); add(r);
      }
      pool(0.5, -3, 12, 12, 0.6);
      const pin = new THREE.Mesh(pinGeometry(0.75), M.glassRed); pin.position.set(0.5, 1.0, -3); add(pin); add(edges(pin, M.edgeRed));
      const pinCore = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 32), M.hot); pinCore.position.set(0.5, 2.2, -3); add(pinCore);
      add(new THREE.PointLight('#ff2030', 25, 10, 2)).position.set(0.5, 2.5, -2);
      anchor('pin', new THREE.Vector3(0.5, 3.2, -3));
      back.visible = false; scene.fog.density = 0.05;
      camPos = portrait ? [0.5, 11, 10] : [0.5, 9.5, 10.5]; camLook = [0.5, 0.5, -4];
      break;
    }
    case 'auth': { // AUTH-01: monumental stepped authority architecture
      for (let i = 0; i < 7; i++) {
        const w = 9 - i * 1.15, d = 6 - i * 0.7, h = 0.55;
        const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M.concrete(w / 3, 0.4)); s.position.set(0, h / 2 + i * h, -3); s.castShadow = s.receiveShadow = true; add(s);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, 0.02), i > 3 ? M.hot : M.soft); strip.position.set(0, (i + 1) * h - 0.01, -3 + d / 2 + 0.01); add(strip);
      }
      const mono = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 1.1), M.obsidian); mono.position.set(0, 3.85 + 1.8, -3); mono.castShadow = true; add(mono); add(edges(mono, M.edgeRed));
      const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.7), M.hot); beacon.position.set(0, 3.85 + 3.62, -3); add(beacon);
      add(new THREE.PointLight('#ff2030', 16, 8, 2)).position.set(0, 7.8, -2.5);
      for (const x of [-5.5, 5.5]) { const c = new THREE.Mesh(new THREE.BoxGeometry(1.4, 9, 1.4), M.concrete(0.5, 3)); c.position.set(x, 4.5, -5); c.castShadow = true; add(c); }
      anchor('summit', new THREE.Vector3(0, 7.5, -3));
      camPos = portrait ? [0, 3.0, 13] : [2.2, 2.6, 10]; camLook = [0, 3.4, -3];
      break;
    }
    case 'comp': { // COMP-01: comparative visibility monoliths
      const hs = [5.2, 4.1, 3.3, 2.6];
      hs.forEach((h, i) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, h, 1.2), i === 0 ? M.glassRed : M.obsidian); b.position.set(-2.7 + i * 1.8, h / 2, -2 - i * 0.2); b.castShadow = true; add(b); add(edges(b, i === 0 ? M.edgeRed : M.edgeWhite));
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.04, 1.22), i === 0 ? M.hot : M.soft); cap.position.set(b.position.x, h + 0.02, b.position.z); add(cap);
        anchor('bar' + i, new THREE.Vector3(b.position.x, h + 0.4, b.position.z));
      });
      pool(-2.7, -0.8, 3, 2, 0.5);
      camPos = portrait ? [0, 2.6, 12] : [1.5, 2.4, 9]; camLook = [-0.2, 2.4, -2];
      break;
    }
    case 'platform': { // PLATFORM-01: product display stage (dashboard is live HTML on top)
      const screen = new THREE.Mesh(new RoundedBoxGeometry(7.2, 4.2, 0.18, 3, 0.06), M.obsidian); screen.position.set(0, 3.1, -2.5); screen.castShadow = true; add(screen); add(edges(screen, M.edgeRed));
      const face = new THREE.Mesh(new THREE.PlaneGeometry(6.9, 3.9), new THREE.MeshBasicMaterial({ color: '#060607' })); face.position.set(0, 3.1, -2.4); add(face);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.0, 0.3), M.darkSteel); stand.position.set(0, 0.5, -2.6); add(stand);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.2), M.darkSteel); foot.position.set(0, 0.04, -2.6); add(foot);
      const glowBar = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.03, 0.03), M.hot); glowBar.position.set(0, 1.0, -2.38); add(glowBar);
      pool(0, -1.4, 9, 3, 0.45);
      ['tl', 'br'].forEach((id, i) => anchor('screen-' + id, new THREE.Vector3(i ? 3.45 : -3.45, i ? 1.15 : 5.05, -2.4)));
      camPos = portrait ? [0, 3.1, 12] : [0, 3.1, 9.2]; camLook = [0, 3.0, -2.5];
      break;
    }
    default: throw new Error('unknown kind ' + kind);
  }

  camera.position.set(...camPos); camera.lookAt(new THREE.Vector3(...camLook));
  camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
  for (const [id, v] of anchorLater) anchors[id] = project(v);

  const rt = new THREE.WebGLRenderTarget(width * pixelRatio, height * pixelRatio, { type: THREE.HalfFloatType, samples: 8 });
  const composer = new EffectComposer(renderer, rt);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.45, 0.45, 0.9));
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uAspect: { value: aspect } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uAspect; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ vec4 c = texture2D(tDiffuse, vUv);
        c.rgb = c.rgb * c.rgb * (3.0 - 2.0 * c.rgb) * 0.5 + c.rgb * 0.5;
        vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
        c.rgb *= mix(1.0, 0.45, smoothstep(0.35, 1.2, length(q)));
        c.rgb += (h(vUv * 1000.0) - 0.5) * 0.02;
        gl_FragColor = vec4(max(c.rgb, 0.0), 1.0); }`,
  }));
  return { render: () => composer.render(), anchors: () => anchors, dispose: () => { renderer.dispose(); rt.dispose(); pmrem.dispose(); } };
}
