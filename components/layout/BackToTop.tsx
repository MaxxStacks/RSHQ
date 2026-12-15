'use client';
import { useEffect, useState } from 'react';
import { ArrowUp } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';

export function BackToTop() {
  const [p, setP] = useState(0);
  const { assistantOpen } = useGlobalUI();
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const h = document.documentElement.scrollHeight - window.innerHeight; setP(h > 0 ? Math.min(1, window.scrollY / h) : 0); }); };
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  const show = p > 0.12 && !assistantOpen;
  const C = 2 * Math.PI * 24;
  const pct = Math.round(p * 100);
  return (
    <button className="to-top" hidden={!show} aria-hidden={!show} tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
      aria-label={`Back to top (page ${pct}% scrolled)`}>
      <svg className="ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
        <circle cx="26" cy="26" r="24" fill="none" stroke="#ec0010" strokeWidth="2.5" strokeDasharray={C} strokeDashoffset={C * (1 - p)} strokeLinecap="round" />
      </svg>
      <span className="bg" />
      <ArrowUp className="arrow" />
      <span className="pct" aria-hidden="true">{pct}% · Back to top</span>
    </button>
  );
}
