'use client';
import { useEffect, type RefObject } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Focus trap + Escape + focus restore + optional body scroll lock for modal surfaces. */
export function useDialog(ref: RefObject<HTMLElement | null>, open: boolean, onClose: () => void, { lockScroll = true, initial }: { lockScroll?: boolean; initial?: string } = {}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const node = ref.current;
    if (lockScroll) document.body.classList.add('scroll-locked');
    const t = window.setTimeout(() => {
      const first = (initial && node?.querySelector<HTMLElement>(initial)) || node?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !node) return;
      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      if (lockScroll) document.body.classList.remove('scroll-locked');
      prev?.focus?.();
    };
  }, [open, ref, onClose, lockScroll, initial]);
}

