// Original line icon set (24px grid, 1.6 stroke). Platform glyphs are neutral,
// non-replica marks: official third-party logos are intentionally not reproduced.
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, focusable: false, ...p });

export const Arrow = (p: P) => <svg {...base(p)}><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
export const ArrowUp = (p: P) => <svg {...base(p)}><path d="M12 20V5M6 11l6-6 6 6" /></svg>;
export const Chevron = (p: P) => <svg {...base(p)} strokeWidth={2}><path d="M5 9l7 7 7-7" /></svg>;
export const ChevronRight = (p: P) => <svg {...base(p)} strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg>;
export const Search = (p: P) => <svg {...base(p)}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>;
export const Close = (p: P) => <svg {...base(p)}><path d="M5 5l14 14M19 5L5 19" /></svg>;
export const Play = (p: P) => <svg {...base(p)} fill="currentColor" stroke="none"><path d="M7 4.5v15l12-7.5z" /></svg>;
export const Send = (p: P) => <svg {...base(p)}><path d="M4 12l16-8-6 16-2.5-6.5z" /><path d="M11.5 13.5L20 4" /></svg>;
export const Expand = (p: P) => <svg {...base(p)}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>;
export const Collapse = (p: P) => <svg {...base(p)}><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7" /></svg>;
export const Minus = (p: P) => <svg {...base(p)}><path d="M5 12h14" /></svg>;
export const Globe = (p: P) => <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>;
export const User = (p: P) => <svg {...base(p)}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>;
export const Mail = (p: P) => <svg {...base(p)}><rect x="3" y="5" width="18" height="14" /><path d="M3 6l9 7 9-7" /></svg>;
export const Phone = (p: P) => <svg {...base(p)}><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A18 18 0 013 5a2 2 0 012-2z" /></svg>;
export const Spark = (p: P) => <svg {...base(p)} fill="currentColor" stroke="none"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>;
export const Check = (p: P) => <svg {...base(p)} strokeWidth={2}><path d="M4 12.5l5 5L20 6.5" /></svg>;
export const Alert = (p: P) => <svg {...base(p)}><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.01" /></svg>;
export const Info = (p: P) => <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.01" /></svg>;

// service strip glyphs
export const IcoSEO = (p: P) => <svg {...base(p)}><circle cx="10" cy="10" r="7" /><path d="M15.2 15.2L21.5 21.5" /></svg>;
export const IcoGEO = (p: P) => <svg {...base(p)}><rect x="5" y="5" width="14" height="14" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /><path d="M8.5 15l1.8-6h.4l1.8 6M9.2 13h2.6M14.5 9v6" /></svg>;
export const IcoAEO = (p: P) => <svg {...base(p)}><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" /></svg>;
export const IcoAIO = (p: P) => <svg {...base(p)}><path d="M9.5 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 003 3h1V4z" /><path d="M14.5 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-3 3h-1V4z" /><path d="M7.5 10h3M13.5 14h3M8 14.5h2.5M13.5 9.5H16" /></svg>;
export const IcoSchema = (p: P) => <svg {...base(p)}><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" /></svg>;
export const IcoCitation = (p: P) => <svg {...base(p)}><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></svg>;
export const IcoLocal = (p: P) => <svg {...base(p)}><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></svg>;
export const IcoAuthority = (p: P) => <svg {...base(p)}><path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-7 10 7z" /></svg>;
export const IcoChart = (p: P) => <svg {...base(p)}><path d="M3 21h18" /><path d="M5 17l5-6 4 3 6-8" /><path d="M16 6h4v4" /></svg>;
export const IcoRadar = (p: P) => <svg {...base(p)}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12l6-6" /></svg>;
export const IcoTech = (p: P) => <svg {...base(p)}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></svg>;
export const IcoContent = (p: P) => <svg {...base(p)}><path d="M5 3h10l4 4v14H5z" /><path d="M15 3v4h4M8 11h8M8 15h8M8 19h5" /></svg>;
export const IcoEntity = (p: P) => <svg {...base(p)}><circle cx="12" cy="12" r="2.4" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M6.5 6.5l3.8 3.8M17.5 6.5l-3.8 3.8M6.5 17.5l3.8-3.8M17.5 17.5l-3.8-3.8" /></svg>;
export const IcoStar = (p: P) => <svg {...base(p)}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>;
export const IcoLanguages = (p: P) => <svg {...base(p)}><path d="M3 5h10M8 3v2M5 5c1 4 4 7 7 8M11 5c-1 4-4 7-7 8" /><path d="M13 21l4-9 4 9M14.5 18h5" /></svg>;
export const IcoWebsite = (p: P) => <svg {...base(p)}><rect x="3" y="4" width="18" height="16" /><path d="M3 8h18M7 12h6M7 16h10M16 12h1" /></svg>;
export const IcoLayers = IcoAEO;
export const IcoBuilding = (p: P) => <svg {...base(p)}><path d="M4 21V8l8-4 8 4v13M2 21h20" /><path d="M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></svg>;
export const IcoShield = (p: P) => <svg {...base(p)}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>;
export const IcoTool = (p: P) => <svg {...base(p)}><path d="M14.5 6.5a4 4 0 015.3 5.3l-8.6 8.6a2.2 2.2 0 01-3.1-3.1l8.6-8.6" /><path d="M14.5 6.5L17 9" /></svg>;
export const IcoBook = (p: P) => <svg {...base(p)}><path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z" /></svg>;

// industry glyphs
export const IcoRV = (p: P) => <svg {...base(p)}><path d="M2 17V7h14l4 4v6z" /><path d="M5 10h3v3H5zM11 10h4M16 7v4h4" /><circle cx="7" cy="18" r="2" /><circle cx="16" cy="18" r="2" /></svg>;
export const IcoCar = (p: P) => <svg {...base(p)}><path d="M3 16v-4l2-5h14l2 5v4z" /><path d="M3 12h18" /><circle cx="7.5" cy="16.5" r="1.8" /><circle cx="16.5" cy="16.5" r="1.8" /></svg>;
export const IcoHome = (p: P) => <svg {...base(p)}><path d="M3 11l9-7 9 7M5 9.5V20h14V9.5" /><path d="M10 20v-5h4v5" /></svg>;
export const IcoHealth = (p: P) => <svg {...base(p)}><rect x="3" y="3" width="18" height="18" /><path d="M12 8v8M8 12h8" /></svg>;
export const IcoLegal = (p: P) => <svg {...base(p)}><path d="M12 3v18M6 21h12M4 7h16" /><path d="M4 7l-2.5 6a3 3 0 005 0zM20 7l-2.5 6a3 3 0 005 0z" /></svg>;
export const IcoFactory = (p: P) => <svg {...base(p)}><path d="M2 21V11l6 3v-3l6 3V5h4l1 16z" /><path d="M2 21h20" /></svg>;

// neutral platform glyphs (not official marks)
export const PGoogle = (p: P) => <svg {...base(p)} strokeWidth={2.2}><circle cx="12" cy="12" r="8" stroke="#e8eaed" /><path d="M12 12h7.6" stroke="#ff3640" /></svg>;
export const PMaps = (p: P) => <svg {...base(p)} strokeWidth={1.8}><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" stroke="#ff3640" /><circle cx="12" cy="10" r="2.6" fill="#e8eaed" stroke="none" /></svg>;
export const POverviews = (p: P) => <svg {...base(p)} fill="#c9d4ff" stroke="none"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>;
export const PChat = (p: P) => <svg {...base(p)} strokeWidth={1.7}><path d="M12 3.5a8.5 8.5 0 00-7.4 12.7L3.5 20.5l4.3-1.1A8.5 8.5 0 1012 3.5z" stroke="#e8eaed" /><path d="M8.5 11h7M8.5 14h4.5" stroke="#e8eaed" /></svg>;
export const PGemini = (p: P) => <svg {...base(p)} fill="#9db4ff" stroke="none"><path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" /></svg>;
export const PPerplexity = (p: P) => <svg {...base(p)} strokeWidth={1.6} stroke="#e8eaed"><path d="M12 2v20M4 7l8 5 8-5M4 7v10l8-5 8 5V7M6 3l6 4 6-4" /></svg>;
export const PCopilot = (p: P) => <svg {...base(p)} stroke="none"><rect x="3" y="3" width="8.2" height="8.2" fill="#ff5a4a" /><rect x="12.8" y="3" width="8.2" height="8.2" fill="#e8eaed" /><rect x="3" y="12.8" width="8.2" height="8.2" fill="#c9ccd2" /><rect x="12.8" y="12.8" width="8.2" height="8.2" fill="#ff9298" /></svg>;
export const PClaude = (p: P) => <svg {...base(p)} stroke="#ff8a5a" strokeWidth={2}><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" /></svg>;
export const PBing = (p: P) => <svg {...base(p)}><path d="M6 3v15l5 3 7-4v-4l-7-3 2 5" /></svg>;

