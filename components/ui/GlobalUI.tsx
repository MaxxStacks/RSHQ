'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

type Surface = 'menu' | 'search' | null;
interface Ctx {
  surface: Surface;
  open: (s: Exclude<Surface, null>) => void;
  close: () => void;
  assistantOpen: boolean;
  setAssistantOpen: (v: boolean) => void;
  assistantSeed: string | null;
  askAssistant: (q: string) => void;
}
const C = createContext<Ctx | null>(null);
export const useGlobalUI = () => {
  const c = useContext(C);
  if (!c) throw new Error('GlobalUI missing');
  return c;
};

export function GlobalUIProvider({ children }: { children: ReactNode }) {
  const [surface, setSurface] = useState<Surface>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantSeed, setSeed] = useState<string | null>(null);
  const pathname = usePathname();
  const open = useCallback((s: Exclude<Surface, null>) => setSurface(s), []);
  const close = useCallback(() => setSurface(null), []);
  const askAssistant = useCallback((q: string) => { setSeed(q + '\u0000' + Date.now()); setAssistantOpen(true); }, []);

  // route change closes overlays
  useEffect(() => { setSurface(null); }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.add('js');
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSurface((s) => (s === 'search' ? null : 'search')); }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || (e.target as HTMLElement)?.isContentEditable)) { e.preventDefault(); setSurface('search'); }
    };
    window.addEventListener('keydown', onKey);
    // scroll reveal
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    const scan = () => document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { window.removeEventListener('keydown', onKey); io.disconnect(); mo.disconnect(); };
  }, []);

  const value = useMemo(() => ({ surface, open, close, assistantOpen, setAssistantOpen, assistantSeed, askAssistant }), [surface, open, close, assistantOpen, assistantSeed, askAssistant]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

