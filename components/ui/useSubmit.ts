'use client';
import { useRef, useState } from 'react';

export type SubmitState = { status: 'idle' | 'sending' | 'ok' | 'error'; message?: string; fields: Record<string, string>; data?: unknown };

export function useSubmit(endpoint: string) {
  const startedAt = useRef(Date.now());
  const [state, setState] = useState<SubmitState>({ status: 'idle', fields: {} });
  async function submit(payload: Record<string, unknown>) {
    setState({ status: 'sending', fields: {} });
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...payload, t: startedAt.current }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) { setState({ status: 'error', message: d.error || 'Something went wrong.', fields: d.fields || {} }); return null; }
      setState({ status: 'ok', fields: {}, data: d });
      return d;
    } catch {
      setState({ status: 'error', message: 'Network error. Please check your connection and try again.', fields: {} });
      return null;
    }
  }
  return { state, submit, setState };
}

export function formValues(form: HTMLFormElement) {
  const fd = new FormData(form); const o: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) o[k] = v;
  form.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((c) => { o[c.name] = c.checked; });
  return o;
}
