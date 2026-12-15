// Generates assets/asset-register.json from delivery jobs + media manifest.
import fs from 'node:fs';
const jobs = JSON.parse(fs.readFileSync('assets/delivery-jobs.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync('content/media-manifest.json', 'utf8'));
const META = {
  'HERO-01': { ref: 'references/00-master-hero.png (full frame)', placement: 'Homepage hero (desktop ≥901px & aspect ≥1.45)', kind: 'desktop', scene: 'hero-scene.mjs preset "desktop"' },
  'HERO-01-M': { ref: '00-master-hero.png (art-directed portrait recomposition)', placement: 'Homepage hero, portrait phones/tablets', scene: 'preset "mobile"' },
  'MENU-01': { ref: '04 board, menu feature panel', placement: 'Desktop hamburger feature panel; footer hero band', scene: 'preset "editorial"' },
  ECO: { ref: '01/02 boards “discovery ecosystem” scene', placement: 'Homepage §3, /services hero, /industries/rv-dealerships, /solutions#bilingual' },
  SEO: { ref: '04 board SEO panel (ascending forms)', placement: 'Homepage §5, /services/seo, /services/technical-seo, manufacturing' },
  GEO: { ref: '01/04 board GEO panel (red core)', placement: 'Homepage §6, /services/geo, healthcare' },
  AEO: { ref: '01/04 board AEO panel (question/answer layers)', placement: 'Homepage §7, /services/aeo, /services/content-optimization' },
  AIO: { ref: '01/04 board AIO panel (multi-platform orbit)', placement: 'Homepage §8, /services/aio, /solutions#ai-readiness' },
  SCHEMA: { ref: '04 board schema panel (exploded graph)', placement: 'Homepage §9, /services/schema, /services/entity-optimization' },
  CIT: { ref: '04 board citations panel (location network)', placement: 'Homepage §10, /services/citation-management' },
  LOCAL: { ref: '03/04 board local panel (city map)', placement: 'Homepage §11, /services/local-seo, /industries, home services' },
  AUTH: { ref: '03/04 board authority panel', placement: 'Homepage §12, /services/digital-authority, /services/reputation-management, /plans, legal' },
  COMP: { ref: '04 board competitive panel', placement: 'Homepage §14, /services/competitive-intelligence, automotive' },
  PLATFORM: { ref: '04 board platform panel (dashboard frame)', placement: 'Homepage §13 (live HTML dashboard demo over scene), /visibility-audit, /tools' },
  CTA: { ref: '01/02 board closing CTA (globe)', placement: 'Homepage §20, CTA bands on inner pages' },
};
const assets = jobs.map((j) => {
  const isP = j.id.endsWith('-P') || j.id === 'HERO-01-M';
  const key = j.id === 'HERO-01-D' ? 'HERO-01' : j.id === 'HERO-01-M' ? 'HERO-01-M' : j.id === 'MENU-01' ? 'MENU-01' : j.id.split('-')[0];
  const m = manifest[j.id]; const meta = META[key] || {};
  return {
    id: j.id,
    family: key,
    source: `Original real-time 3D scene (Three.js r0.187) — scene/${j.id.startsWith('HERO') || j.id === 'MENU-01' ? 'hero-scene.mjs' : 'section-scenes.mjs'}; rendered offline in headless Chromium by scripts/render-assets.mjs. Deterministic (seeded) — re-renderable.`,
    ownership: 'Original work commissioned for Rank Sniper HQ. Land geometry: Natural Earth 1:50m (public domain). Fonts: Inter / Inter Tight (SIL OFL 1.1). No third-party imagery, no reference boards used as content.',
    reference: meta.ref,
    master: { file: `assets/masters/${j.master}`, width: m.width, height: m.height, native: true, note: 'Rendered natively at this resolution (not upscaled). Masters are git-ignored (≈120 MB) and reproducible.' },
    aspect: m.aspect,
    crop: isP ? 'Art-directed portrait camera (separate render), not a crop of the desktop plate' : 'Full frame; desktop hero crops ≥75% of overflow from the left (dark architecture) to protect the globe',
    placement: meta.placement || 'Mobile/portrait variant of ' + key,
    responsiveVariants: m.variants.map((w) => ({ width: w, avif: `${m.base}-${w}.avif`, webp: `${m.base}-${w}.webp` })),
    lqip: 'inline 24px WebP blur placeholder',
    bakedText: false,
    optimizationStatus: 'optimized — AVIF q52 (4:4:4) + WebP q80, immutable cache headers',
    acceptanceStatus: j.id.startsWith('HERO') || j.id === 'MENU-01'
      ? 'INTERIM — composition and anchors verified against master; photographic fidelity BELOW master (architecture lighting, floor reflections, figure, glass city). Visual gate OPEN pending photographic clean plate (see assets/ASSET-BRIEF.md).'
      : 'INTERIM — on-brand CGI centrepiece; not photographic. Replace or approve per assets/ASSET-BRIEF.md.',
  };
});
const blocked = [
  { id: 'INDUSTRY-RV/AUTO/HOME/HEALTH/LEGAL/MFG', status: 'BLOCKED — no photographic generation capability in this environment; industry cards currently reuse section scenes. Required: 6 original photographic images, 3840×2160 + 1080×1350, no logos/people likenesses without releases.' },
  { id: 'HERO-01 photographic clean plate', status: 'BLOCKED — required for final acceptance; specification in assets/ASSET-BRIEF.md.' },
  { id: 'HERO video loop', status: 'NOT IMPLEMENTED — optional; poster-first architecture is in place.' },
];
fs.writeFileSync('assets/asset-register.json', JSON.stringify({ generated: new Date().toISOString(), pipeline: 'scene/*.mjs → scripts/render-assets.mjs → assets/masters → scripts/optimize-assets.mjs → public/media + content/media-manifest.json', assets, blocked }, null, 2));
console.log('register entries', assets.length);
