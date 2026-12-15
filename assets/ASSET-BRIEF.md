# Asset brief — photographic clean plates (blocking final visual acceptance)

The site currently ships **original CGI plates rendered from a Three.js production scene** (`scene/hero-scene.mjs`, `scene/section-scenes.mjs`). They match the master's composition and the HTML overlay anchors, but they do **not** reach the photographic fidelity of `00-master-hero.png`. This environment had no image-generation or offline path-tracing capability. The items below close that gap. Every deliverable must be **text-free** (no labels, logos, UI or lettering), because all text is live HTML.

## HERO-01 — master atrium clean plate (highest priority)

| Spec | Value |
|---|---|
| Files | `HERO-01-desktop-3840x2161.(exr\|tif\|png)` master, plus `HERO-01-mobile-1440x2560` portrait recomposition |
| Native resolution | ≥ 3840×2161 (aspect 1672:941 = 1.7768); no upscaling |
| Colour | Display P3 or sRGB, 16-bit master; graded to the master's blacks (#080808 floor) and crimson (#A71C2C → #FF2A36 emissive) |
| Must contain | Obsidian concrete atrium; sunlit board-formed concrete monolith upper-left (x 23–39%, y 0–24%); sweeping brushed-steel arches right (x 87–100%, y 40–69%) and left-rear; segmented dark-metal globe centred x 67.4%, y 33.8%, radius 25% of frame height, North America facing, fragmented tiles with crimson emissive geography and pathways; thick brushed-steel orbital band rising left→right across the lower hemisphere with thin crimson edge glow; circular business platform with glass city towers; five glass panels whose centres sit at x ≈ 50, 60, 71, 82, 90% (y 52–65%; centre panel larger, crimson-lit); glossy black stone floor with red streak reflections and a red light path curving from the centre panel toward x 45%, y 80%; a man in a dark suit at x 36–40%, y 55–78%, back three-quarter view |
| Must NOT contain | Platform labels, logos, panel text/icons, headline, nav, service strip |
| Safe areas | Left 0–45% stays dark enough for white text (luminance ≤ 12% behind the headline block, x 4–47%, y 19–70%); bottom 13% darkens into the service strip |
| Anchor check | After delivery: run `node scripts/compare.mjs` against the reference and re-export anchors so HTML labels still sit on the panels |

**Production route options:** (a) full 3D build in Blender/Unreal using `scene/hero-scene.mjs` as the layout and camera spec (camera: fov 40°, pos [0, 1.7, 0], look-at [0, 2.35, −20]; units are metres), path-traced at 4K; or (b) a photographic/CG composite by a retoucher, matched to the master and supplied as layered PSD/EXR (background architecture, globe + band, platform, floor reflection, figure) so depth layers can be parallaxed.

## HERO-02 / HERO-03 — separated depth layers (for parallax/live motion)
Globe + orbital band on transparent background (4096², PNG/EXR with alpha); floor/reflection layer; foreground figure with alpha. Optional: 8–12 s seamless loop (globe rotation ≤ 6°, light pulse along the path), delivered as ProRes 4444 master with H.265/AV1 1080p and 1440p web encodes plus a poster frame. Do not send 4K video to every visitor.

## Section plates (ECO, SEO, GEO, AEO, AIO, SCHEMA, CIT, LOCAL, AUTH, COMP, PLATFORM, CTA)
Each 3840×2160 + 1080×1350 portrait, text-free, same material language (concrete, black stone, brushed titanium, crimson emissive). Current CGI versions define composition and are acceptable as interim. Known defects in the interim plates: specular hotspots from red fill lights (GEO, SEO, COMP), an over-bright upper panel on the ECO centre portal, and peach-toned pins on CIT.

## INDUSTRY series (currently BLOCKED)
Six original photographs or photoreal renders, 3840×2160 + 1080×1350, no logos, plates or identifiable people without releases: RV dealership lot at dusk; automotive showroom; home-services technician van/heat-pump install; clinic reception; law office/boardroom; manufacturing floor. Grade to obsidian + crimson accents.

## Typography and logo
Inter Tight 800 approximates the master headline but runs about 5% wider. If the brand licenses the master's exact grotesk, swap `--font-display` and re-run `scripts/build-logo.mjs`. The current logo is an outlined vector (`public/brand/rank-sniper-hq-logo.svg`) recreated from the art direction, with no ™/® added.

