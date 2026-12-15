# Rank Sniper HQ | Overhaul build

This is a runnable source snapshot of the private Next.js app, assembled from the repository at 3d3ee3f7462105629a03a72b467b451b52daf43e and the visual work in this session. The local overhaul branch has a reconstructed base. It is not a clone of the remote history. Use the included source or apply the separate patch to a clean checkout after reviewing the diff. Preserve any deployment secrets, unrelated assets and infrastructure in the destination.

## Run
Use Node 24, npm ci, npm run build, then PORT=3100 npm start. Visit http://localhost:3100. The default Next.js host binding was tested. An explicit --hostname 127.0.0.1 caused redirect loops in this environment. Set SITE_URL to the actual origin before building for a different destination. Keep SITE_INDEXABLE disabled while reviewing. Never expose this source archive as part of the public app.

## Rendering
The live implementation loads local WebP art from public/art. The earlier offline scene generator and media manifest remain historical tools and are no longer needed for the build. Hero.tsx places real links, text and buttons above atrium.webp. Signals.tsx draws connector paths and samples only the label faces from atlas.webp, which contains the archived reference. Motion.tsx animates a constrained sphere projection of the visible side using WebGL and a foreground mask. No reverse hemisphere exists. Reduced motion starts paused, and unsupported browsers retain the still plate.

The homepage keeps the original bilingual content structure and the existing API routes. Service examples are interactive dialogs. Dashboard and competitor figures are illustrative. Prices are hidden until verified. Legal drafts, contact details, client access, analytics and online services still need owner configuration as described in the existing README. The four existing French routes are preserved. Some data-driven blocks and the artwork labels remain in English.

## Checks
npm run typecheck and npm run build verify the app. For a disposable test instance, use an isolated DATA_DIR, no production database or mail credentials, AUDIT_HOURLY_LIMIT=100 and AUDIT_DOMAIN_HOURLY_LIMIT=20. Run npm test and node scripts/crawl.mjs against that local instance. Tests write example submissions. Direct outbound connections are needed for the external homepage audit.
