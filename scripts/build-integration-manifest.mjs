// Builds assets/asset-integration-manifest.json and qa/asset-slots/SLOTS.md from
// (1) the per-asset specification below and (2) measured slot geometry
// (qa/asset-slots/measured-slots.json, produced by scripts/measure-slots.mjs).
// Documentation only: changes nothing in the rendered site.
import fs from 'node:fs';

const measured = JSON.parse(fs.readFileSync('qa/asset-slots/measured-slots.json', 'utf8'));
const heroMenu = JSON.parse(fs.readFileSync('qa/asset-slots/measured-hero-menu.json', 'utf8'));

const PIPE = ['components/ui/Media.tsx (<picture> AVIF/WebP srcset, LQIP, skipQuery)', 'content/media-manifest.json (generated)', 'assets/delivery-jobs.json (variant widths, per-job quality)', 'scripts/optimize-assets.mjs (masters → public/media)'];
const FORMATS_STILL = { masterAccepted: ['TIFF 16-bit', 'PNG 16-bit', 'EXR (linear, with ACES/sRGB transform noted)', 'PSD/PSB layered (for layer assets)'], colour: 'sRGB or Display P3 with embedded ICC profile', delivery: ['AVIF', 'WebP', 'JPEG fallback (to be added if required)'] };
const FORMATS_ALPHA = { ...FORMATS_STILL, masterAccepted: ['PNG 16-bit with straight alpha', 'EXR with alpha', 'PSD/PSB layered'], delivery: ['AVIF with alpha', 'WebP with alpha', 'PNG fallback'] };
const FORMATS_VIDEO = { masterAccepted: ['ProRes 4444 / 422 HQ', 'EXR/PNG image sequence'], delivery: ['AV1 (MP4/WebM)', 'H.265 (MP4)', 'H.264 fallback', 'poster still (same as plate)'], colour: 'Rec.709 / sRGB' };

const ASSETS = [
  {
    id: 'HERO-01-D', family: 'HERO-01', status: 'replace',
    current: { master: 'assets/masters/HERO-01-desktop-3840x2161.png', delivery: 'public/media/hero-01-d/hero-01-d-{1280,1672,1920,2560,3840}.{avif,webp}' },
    placements: [{ page: '/ and /fr', section: 'Hero (§2), viewports ≥901px wide AND aspect ≥1.45' }, { page: 'All pages', section: 'Default Open Graph / Twitter share image (lib/seo.ts)' }],
    desktop: { min: '3840×2161', recommended: '5120×2882 (sharp at 2560 CSS px @2x)' }, mobile: 'see HERO-01-M',
    aspect: '1672:941 (1.7768:1) — fixed; the slot is this exact ratio',
    composition: 'Must reproduce 00-master-hero.png composition: globe centre x 67.4% / y 33.8%, radius ≈25% of frame height; five entity panels with centres at x ≈ 50.5, 59.7, 71.4, 82.2, 90.5% and y 52–65%; figure x 36–40%, y 55–78%; light path toward x 45%, y 80%. HTML platform labels are drawn at the master positions listed in components/home/HeroOverlay.tsx (PLATFORMS), so the plate must leave those card areas visually compatible (cables may be baked into the art; see decision D4).',
    textSafe: 'Headline/support/CTA block measured at 1672×941: x 4–47%, y 19–69%. Eyebrow y 19–20%. Navigation band y 0–8% across full width. Service strip y 87–100% full width (its background is a UI panel). Crop rule: when the viewport is narrower than 1.7768:1 the plate is cropped 75% from the left / 25% from the right (1440×900 → plate 1599 px wide, 119 px cut on the left).',
    transparency: 'None for the composite plate. Separate depth layers are HERO-02/HERO-03.',
    animation: 'Currently: CSS entrance on the <img> (scale 1.025→1 and brightness 0.55→1, 1.6 s) — FLAGGED for removal (D3). No video slot exists yet (D7).',
    formats: FORMATS_STILL,
    variants: 'Widths 1280, 1672, 1920, 2560, 3840 (+5120 if supplied). Served by <picture> with sizes "(max-aspect-ratio: 16/9) 178vh, 100vw"; priority/eager, fetchpriority=high; LCP image.',
    overlaysApplied: ['.hero-scrim (globals.css L146–148): left-to-right 62%→0% black over x 0–40%, top 55%→0% over y 0–14%, bottom 0→92% over y 78–92%', '@keyframes scene-in brightness filter (L144–145)', 'SVG connector cables + animated pulses (.hero-connectors, L149–152)', 'HTML platform labels and entity labels (L153–164)'],
    files: { components: ['components/home/Hero.tsx', 'components/home/HeroOverlay.tsx', 'app/[locale]/page.tsx'], css: ['app/globals.css L140–216 (.hero … .service-strip, stacked-mode media query L195–209)', 'app/globals.css L482–499 (large-format + landscape-tablet scrim)'], data: ['content/hero-anchors.json (entity label boxes — must be re-measured from the supplied plate)', 'content/home.en.ts / home.fr.ts → hero copy & tooltip text', 'lib/seo.ts L5 (default OG image path)'], pipeline: PIPE },
  },
  {
    id: 'HERO-01-M', family: 'HERO-01', status: 'replace',
    current: { master: 'assets/masters/HERO-01-mobile-1440x2560.png', delivery: 'public/media/hero-01-m/hero-01-m-{480,720,1080,1440}.{avif,webp}' },
    placements: [{ page: '/ and /fr', section: 'Hero on portrait viewports (<901px or aspect <1.45 in portrait orientation); landscape tablets currently use HERO-01-D object-fit:cover at 72% 100%' }],
    desktop: { min: 'n/a' }, mobile: { min: '1290×2796 (iPhone Pro Max @3x width)', recommended: '1440×3120', note: 'Measured slot at 390×844: 390×1346 CSS px (0.29:1) → 1170×4038 device px at 3×. Slot height is content-driven; see D2/D9 before final dimensions are locked.' },
    aspect: 'Current file 9:16. Rendered slot 0.29–0.59:1 depending on device (content-driven height) — decision D9 required',
    composition: 'Art-directed portrait recomposition of the master (not a crop): dark architectural headroom for the headline in the top ≈55%, globe + platform in the lower half, figure lower-left.',
    textSafe: 'At 390×844 the copy (eyebrow → CTAs) occupies y 7–60% of the slot, the platform chips y ≈60–83%, the service strip y 84–100%. Text spans x 5–95%.',
    transparency: 'None.', animation: 'Same entrance animation as desktop (flagged D3).', formats: FORMATS_STILL,
    variants: 'Widths 480, 720, 1080, 1440 (+ 1290/2160 if supplied). <source media="(orientation: portrait)">.',
    overlaysApplied: ['.hero-scrim mobile override (globals.css L200): top 70%→35%→0, bottom 0→85%', 'landscape-tablet scrim (L497–499)'],
    files: { components: ['components/home/Hero.tsx (hero-mobile-scene)', 'components/home/HeroOverlay.tsx (MobilePlatforms chips)'], css: ['app/globals.css L193–212'], data: [], pipeline: PIPE },
  },
  {
    id: 'HERO-02', family: 'HERO-02', status: 'new (not implemented)',
    current: { master: 'none', delivery: 'none' },
    placements: [{ page: '/', section: 'Optional parallax/motion layer: segmented globe + orbital band isolated' }],
    desktop: { min: '4096×4096 square canvas, globe centred' }, mobile: 'same asset, scaled',
    aspect: '1:1', composition: 'Globe, metal shell tiles, emissive crimson geography and orbital band only; lighting identical to HERO-01 so it registers exactly over the plate.',
    textSafe: 'n/a (layer)', transparency: 'REQUIRED: straight alpha, plus a registration mark/offset relative to HERO-01-D.',
    animation: 'If supplied as motion: seamless loop 8–12 s, rotation ≤6°, no camera move; needs a motion-layer component (not implemented, D7).', formats: { still: FORMATS_ALPHA, video: FORMATS_VIDEO },
    variants: '2048, 3072, 4096 px', overlaysApplied: [],
    files: { components: ['to be created: components/home/HeroLayers.tsx'], css: ['to be added in globals.css hero block'], data: ['registration offsets in content/hero-anchors.json'], pipeline: PIPE },
  },
  {
    id: 'HERO-03', family: 'HERO-03', status: 'new (not implemented)',
    current: { master: 'none', delivery: 'none' },
    placements: [{ page: '/', section: 'Optional depth layers: architecture background, floor/reflection, foreground figure' }],
    desktop: { min: '3840×2161 per layer, same registration as HERO-01-D' }, mobile: 'portrait equivalents if motion is used on mobile',
    aspect: '1672:941', composition: 'Exact decomposition of HERO-01-D (layers must recombine to the approved plate).', textSafe: 'as HERO-01-D',
    transparency: 'REQUIRED for foreground/figure and reflection layers (straight alpha).', animation: 'Parallax ≤ 8 px at 1672 width, disabled under prefers-reduced-motion.', formats: FORMATS_ALPHA,
    variants: '1920, 2560, 3840', overlaysApplied: [],
    files: { components: ['to be created: components/home/HeroLayers.tsx'], css: ['globals.css hero block'], data: [], pipeline: PIPE },
  },
  {
    id: 'HERO-VIDEO', family: 'HERO-01', status: 'optional (not implemented)',
    current: { master: 'none', delivery: 'none' }, placements: [{ page: '/', section: 'Hero motion loop replacing/over HERO-01-D' }],
    desktop: { min: '3840×2160 master; delivery 1920×1080 and 2560×1440 only' }, mobile: { min: '1080×1920 master; delivery 720×1280' },
    aspect: '1672:941 desktop (or 16:9 with documented crop); 9:16 mobile', composition: 'Starts and ends on the exact HERO-01-D frame (poster).',
    textSafe: 'as HERO-01-D / HERO-01-M', transparency: 'None', animation: 'Seamless 8–12 s loop, ≤ 6 Mbps at 1080p, muted, playsinline, paused under prefers-reduced-motion and Save-Data; poster = HERO-01-D.',
    formats: FORMATS_VIDEO, variants: '720p (mobile), 1080p, 1440p — never 4K to all visitors', overlaysApplied: [],
    files: { components: ['to be created: components/ui/SceneVideo.tsx'], css: ['globals.css hero block'], data: [], pipeline: ['to be added: scripts/encode-video.mjs (requires ffmpeg — not installed on this machine)'] },
  },
];

// Section scene assets (same structure)
const SECTION = (id, ref, placements, composition, extra = {}) => ({
  id: `${id}-01`, family: `${id}-01`, status: 'replace',
  current: { master: `assets/masters/${id}-01-2400x1350.png + ${id}-01-portrait-1080x1350.png`, delivery: `public/media/${id.toLowerCase()}-01/…-{640,960,1280,1600,2400}.{avif,webp}; public/media/${id.toLowerCase()}-01-p/…-{540,810,1080}` },
  reference: ref, placements,
  desktop: { min: '3840×2160', note: 'current masters are only 2400×1350 — insufficient for full-bleed at ≥1920 CSS px' },
  mobile: { min: '1080×1350 (4:5)', recommended: '1440×1800', note: 'Mobile slot geometry depends on decision D2 (currently tall content-driven slivers).' },
  aspect: 'Delivered 16:9 desktop + 4:5 mobile. Rendered slots vary with content height — see measured slots below and decision D1.',
  composition, transparency: 'None', animation: 'None currently (only the scroll-reveal fade of the text column). Optional subtle loop requires D7.',
  formats: FORMATS_STILL, variants: 'Desktop widths 640–2400 today → to become 960, 1280, 1920, 2560, 3840. Mobile 540, 810, 1080 (+1440).',
  ...extra,
});
const SVC_FILES = (extraCss = []) => ({ components: ['components/home/Sections.tsx (ServiceScene L28–43 and section blocks)', 'components/ui/Page.tsx (PageHero L28–41)', 'app/[locale]/services/[slug]/page.tsx (hero + deliverables band L51–52)'], css: ['app/globals.css L219–235 (.section, .scene-bg, .scene-bg img, .scene-bg::after scrim, .split)', 'app/globals.css L427–430 (.page-hero + .page-hero .scene-bg::after scrim)', 'app/globals.css L503 (content-visibility)', ...extraCss], data: ['content/services.ts → media field', 'content/industries.ts → media field'], pipeline: PIPE });

ASSETS.push(
  SECTION('ECO', 'Boards 01/02/04 "discovery ecosystem" panels', [{ page: '/', section: '§3 Discovery ecosystem (full-bleed, scrim override Sections.tsx L51)' }, { page: '/services (+/fr)', section: 'Page hero' }, { page: '/services/international-seo', section: 'Page hero + deliverables band' }, { page: '/industries/rv-dealerships', section: 'Page hero (stand-in for missing INDUSTRY-RV)' }, { page: '/solutions#bilingual', section: '16:9 figure' }, { page: '/services, /industries, / §15', section: 'Card thumbnails (16:7, 16:8)' }], 'Channels of discovery as an architectural environment (search, maps/local, AI answers), per boards 01/02. No fake results or UI text.', { files: SVC_FILES() }),
  SECTION('SEO', 'Board 04 SEO panel (layered results, ascending forms)', [{ page: '/', section: '§5 SEO (reversed: text right, demo left)' }, { page: '/services/seo, /services/technical-seo', section: 'Page hero + deliverables band' }, { page: '/industries/manufacturing', section: 'Page hero (stand-in)' }, { page: '/services, /industries, / §15', section: 'Card thumbnails' }], 'Layered search-result planes and ascending forms; result planes must be blank (no fake listings).', { files: SVC_FILES() }),
  SECTION('GEO', 'Boards 01/04 GEO panel (red core, cited sources)', [{ page: '/', section: '§6 GEO (text left, demo right)' }, { page: '/services/geo', section: 'Page hero + deliverables band' }, { page: '/industries/healthcare', section: 'Page hero (stand-in)' }, { page: 'cards', section: 'thumbnails' }], 'Crimson generative core with surrounding source/citation planes; source planes blank.', { files: SVC_FILES() }),
  SECTION('AEO', 'Boards 01/04 AEO panel (question → answer layers)', [{ page: '/', section: '§7 AEO (reversed)' }, { page: '/services/aeo, /services/content-optimization', section: 'Page hero + deliverables band' }, { page: 'cards', section: 'thumbnails' }], 'Question and answer glass layers; any question text must be HTML, not baked.', { files: SVC_FILES() }),
  SECTION('AIO', 'Boards 01/04 AIO panel (multi-platform orbit)', [{ page: '/', section: '§8 AIO' }, { page: '/services/aio', section: 'Page hero + deliverables band' }, { page: '/solutions#ai-readiness', section: 'figure' }, { page: 'cards', section: 'thumbnails' }], 'Central core with orbiting platform pedestals. Pedestal faces left blank: platform names/logos are HTML (and subject to decision on third-party logos).', { files: SVC_FILES() }),
  SECTION('SCHEMA', 'Board 04 schema panel (exploded knowledge graph)', [{ page: '/', section: '§9 Schema — background at opacity 0.55 (Sections.tsx L84), with JSON-LD demo panel over it' }, { page: '/services/schema, /services/entity-optimization', section: 'Page hero + deliverables band' }, { page: 'cards', section: 'thumbnails' }], 'Exploded cube/knowledge-graph; node labels (Organization, Service…) are HTML.', { files: SVC_FILES() }),
  SECTION('CIT', 'Board 04 citations panel (location/entity network)', [{ page: '/', section: '§10 Citations (reversed)' }, { page: '/services/citation-management', section: 'Page hero + deliverables band' }, { page: '/solutions#multi-location', section: 'figure' }, { page: 'cards', section: 'thumbnails' }], 'Globe/terrain with connected location pins and pathways.', { files: SVC_FILES() }),
  SECTION('LOCAL', 'Boards 03/04 local panel (city map with pin)', [{ page: '/', section: '§11 Local SEO (geo-grid demo panel over it)' }, { page: '/services/local-seo', section: 'Page hero + deliverables band' }, { page: '/industries', section: 'Page hero' }, { page: '/industries/home-services', section: 'Page hero (stand-in)' }, { page: '/solutions#local', section: 'figure' }, { page: 'cards', section: 'thumbnails' }], 'Night city/terrain from above with a single crimson location marker and heat falloff.', { files: SVC_FILES() }),
  SECTION('AUTH', 'Boards 03/04 authority panel (architectural forms)', [{ page: '/', section: '§12 Authority (custom scrim Sections.tsx L101; text on the right)' }, { page: '/services/digital-authority, /services/reputation-management', section: 'Page hero + deliverables band' }, { page: '/plans, /solutions', section: 'Page hero' }, { page: '/industries/legal', section: 'Page hero (stand-in)' }, { page: 'cards', section: 'thumbnails' }], 'Monumental stepped/architectural authority form; no crowns, flags or trophies unless in the approved boards.', { files: SVC_FILES() }),
  SECTION('COMP', 'Board 04 competitive panel', [{ page: '/', section: '§14 Competitive — background at opacity 0.7 (Sections.tsx L130)' }, { page: '/services/competitive-intelligence', section: 'Page hero + deliverables band' }, { page: '/industries/automotive', section: 'Page hero (stand-in)' }, { page: '/solutions#competitive', section: 'figure' }, { page: 'cards', section: 'thumbnails' }], 'Comparative monoliths/bars; values and names are HTML (fictional, labelled).', { files: SVC_FILES() }),
  SECTION('PLATFORM', 'Board 04 platform panel (product preview frame)', [{ page: '/', section: '§13 Platform — interactive HTML dashboard sits centred over the image (scrim Sections.tsx L119)' }, { page: '/services/ai-visibility-monitoring', section: 'Page hero + deliverables band' }, { page: '/visibility-audit (+/fr), /tools', section: 'Page hero' }, { page: '/solutions#managed', section: 'figure' }], 'Device/display environment whose screen area is EMPTY (the dashboard is live HTML). Supplier must provide the screen corner coordinates (4 points) so the HTML can be fitted; see D6.', { files: SVC_FILES(), transparency: 'Screen area either solid black or provided as an alpha mask (preferred) so the live dashboard sits inside the device.' }),
  SECTION('CTA', 'Boards 01/02 closing CTA (globe/architecture)', [{ page: '/', section: '§20 Final conversion (scrim Sections.tsx L240; text left x 8.7–51.8%)' }, { page: 'All inner pages', section: 'CtaBand — image wrapper at opacity 0.85 (components/ui/Page.tsx L47)' }, { page: '/about', section: 'Page hero' }], 'Cinematic globe/architecture with dark left half for the CTA copy.', { files: { ...SVC_FILES(), components: ['components/home/Sections.tsx L240–256', 'components/ui/Page.tsx (CtaBand L43–60, PageHero L28–41)'] } }),
);
ASSETS.push({
  id: 'MENU-01', family: 'MENU-01', status: 'replace',
  current: { master: 'assets/masters/MENU-01-editorial-3360x1440.png', delivery: 'public/media/menu-01/menu-01-{800,1200,1680,2400,3360}.{avif,webp}' },
  reference: 'Board 04 menu feature panel ("A complete visibility strategy" globe crop) and footer band',
  placements: [{ page: 'All pages', section: 'Desktop hamburger overlay — feature panel (MegaMenu.tsx)' }, { page: 'All pages', section: 'Footer brand band (Footer.tsx L18)' }],
  desktop: { min: 'Menu panel: 1260×2040 (420×680 CSS px @3x; tall portrait slot); Footer band: 3840×1100 (21:6)', note: 'These are two different shapes; one 21:9 editorial file currently serves both (D5).' },
  mobile: { min: 'Menu panel at 390: 350×334 CSS px → 1050×1002; at 1024: 950×260 CSS px → 1900×520', note: 'Footer band at 390: 390×501 CSS px → 1170×1503' },
  aspect: 'Menu panel 0.6:1 (desktop) / ~1:1 (phone) / 3.6:1 (tablet); footer band 3.1–3.5:1 desktop, 0.78:1 phone',
  composition: 'Editorial close crop of the segmented globe, per board 04 menu panel.',
  textSafe: 'Menu panel: feature copy occupies the bottom 32–39% of the panel on desktop (text starts at 61–68% of panel height). Footer band: copy x 8.7–91% (left column headline, right column CTAs), y 17–83%.',
  transparency: 'None', animation: 'Menu open: clip-path reveal of the whole overlay (0.45 s) — not applied to the image itself.', formats: FORMATS_STILL,
  variants: '800–3360 widths; separate portrait/tablet crops needed (D5).',
  overlaysApplied: ['.mega-feature::before gradient 0→92% black from 20% to 78% height (globals.css L315)', '.footer-hero .scene-bg::after horizontal 96%→20% + vertical edge fades (L405)'],
  files: { components: ['app/[locale]/layout.tsx L45 (menuImage prop)', 'components/layout/MegaMenu.tsx L98–104 (feature aside)', 'components/layout/Footer.tsx L17–30'], css: ['app/globals.css L294–324 (.mega …, .mega-feature L313–315, responsive L318–324)', 'app/globals.css L404–405 (.footer-hero)'], data: [], pipeline: PIPE },
});
for (const [k, name, stand] of [['RV', 'RV dealerships', 'ECO-01'], ['AUTO', 'Automotive dealerships', 'COMP-01'], ['HOME', 'Home services', 'LOCAL-01'], ['HEALTH', 'Healthcare & clinics', 'GEO-01'], ['LEGAL', 'Legal & professional services', 'AUTH-01'], ['MFG', 'Manufacturing & industrial', 'SEO-01']]) {
  ASSETS.push({
    id: `INDUSTRY-${k}`, family: 'INDUSTRY', status: 'new (BLOCKED — currently stands in with ' + stand + ')',
    current: { master: 'none', delivery: `uses ${stand}` },
    reference: 'Boards 01–04 industry strip (vehicle/building photography with crimson accents)',
    placements: [{ page: `/industries/${{ RV: 'rv-dealerships', AUTO: 'automotive', HOME: 'home-services', HEALTH: 'healthcare', LEGAL: 'legal', MFG: 'manufacturing' }[k]}`, section: 'Page hero' }, { page: '/industries', section: 'Card (16:7)' }, { page: '/', section: '§15 Industry card (16:8)' }],
    desktop: { min: '3840×2160 (hero)', note: 'card thumbnails derived from the same master if composition allows' }, mobile: { min: '1080×1350' },
    aspect: '16:9 hero; cards render 2.0–2.29:1 (measured)',
    composition: `${name}: original photography/photoreal render, obsidian grade with crimson accents; no logos, licence plates, signage text or identifiable people without releases.`,
    textSafe: 'Page hero copy measured at 1672: x 8.7–60%, y 19–88% of the hero; cards: no text over image.',
    transparency: 'None', animation: 'None', formats: FORMATS_STILL, variants: 'Hero 960–3840; card 480–1280; mobile 540–1080',
    overlaysApplied: ['.page-hero .scene-bg::after (globals.css L428)', '.figure-frame::after inset vignette (L239)'],
    files: { components: ['app/[locale]/industries/[slug]/page.tsx (PageHero media prop)', 'app/[locale]/industries/page.tsx L21', 'components/home/Sections.tsx L143–165'], css: ['app/globals.css L236–239 (.figure-frame)', 'L427–430 (.page-hero)'], data: ['content/industries.ts → media field (change to INDUSTRY-* ids)'], pipeline: PIPE },
  });
}

// attach measured slots per media id
const slots = {};
for (const [k, list] of Object.entries(measured)) {
  const [vp, path] = k.split(' ');
  for (const s of list) {
    const id = (s.mediaId || '').toUpperCase();
    (slots[id] ||= []).push({ viewport: vp, page: path, section: s.section, cssBox: s.box, aspect: s.aspect, wrapperOpacity: s.wrapperOpacity, textOverlapPct: s.textUnion });
  }
}
for (const a of ASSETS) {
  const key = a.id === 'HERO-01-D' || a.id === 'HERO-01-M' ? 'HERO-01-D' : a.id;
  a.measuredSlots = (slots[key] || []).filter((x, i, arr) => arr.findIndex((y) => y.viewport === x.viewport && y.page === x.page && y.section === x.section) === i);
}
const out = { generated: new Date().toISOString(), authority: 'references/00-master-hero.png and boards 01–04 (approved). Supplied assets replace all current procedural plates.', heroAndMenuGeometry: heroMenu, assets: ASSETS };
fs.writeFileSync('assets/asset-integration-manifest.json', JSON.stringify(out, null, 2));

// measured slot appendix
let md = '# Measured image slots (CSS px) — appendix to ASSET-INTEGRATION-MANIFEST.md\n\nMeasured on the current build at four viewports with `scripts/measure-slots.mjs`. **Text overlap** is the union of headings, copy, forms, demo panels and buttons that sit on top of the image, expressed as % of the image box (x range, y range). It is empty when no UI covers the image.\n\n';
for (const [id, list] of Object.entries(slots).sort()) {
  md += `## ${id}\n\n| Viewport | Page | Section | Slot (CSS px) | Aspect | Wrapper opacity | Text overlap (x% / y%) |\n|---|---|---|---|---|---|---|\n`;
  const seen = new Set();
  for (const s of list) { const key = s.viewport + s.page + s.section + s.cssBox; if (seen.has(key)) continue; seen.add(key); md += `| ${s.viewport} | \`${s.page}\` | ${s.section} | ${s.cssBox.join('×')} | ${s.aspect} | ${s.wrapperOpacity} | ${s.textOverlapPct ? `${s.textOverlapPct.left}–${s.textOverlapPct.right} / ${s.textOverlapPct.top}–${s.textOverlapPct.bottom}` : '—'} |\n`; }
  md += '\n';
}
fs.writeFileSync('qa/asset-slots/SLOTS.md', md);
console.log('assets', ASSETS.length, 'slot ids', Object.keys(slots).length);
