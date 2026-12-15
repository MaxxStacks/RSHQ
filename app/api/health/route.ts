import { json } from '@/lib/request';
import { storageMode } from '@/lib/storage';
export const dynamic = 'force-dynamic';
// Configuration status only: never returns secrets.
export function GET() {
  return json({
    ok: true,
    storage: storageMode(),
    assistant: process.env.ANTHROPIC_API_KEY ? 'live' : 'local-navigator',
    leadEmail: process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_TO && process.env.MAIL_FROM ? 'configured' : 'not-configured',
    indexable: process.env.SITE_INDEXABLE === 'true',
  });
}
