import { createHash } from 'node:crypto';

export function clientIp(req: Request) {
  const xf = req.headers.get('x-forwarded-for');
  return (xf ? xf.split(',')[0] : req.headers.get('x-real-ip') || 'unknown').trim();
}
/** Salted hash so logs/storage never hold raw IP addresses. */
export function ipHash(ip: string) {
  return createHash('sha256').update((process.env.IP_HASH_SALT || 'rshq') + ip).digest('hex').slice(0, 16);
}
export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
}
/** Same-origin check for state-changing POSTs (CSRF defence in depth). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return true; // non-browser clients; rate limits still apply
  try { return new URL(origin).host === (req.headers.get('x-forwarded-host') || req.headers.get('host')); } catch { return false; }
}
export async function readJson(req: Request, maxBytes = 20_000): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error('payload-too-large');
  return JSON.parse(text);
}
