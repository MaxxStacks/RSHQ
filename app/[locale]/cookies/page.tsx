import type { Metadata } from 'next';
import { englishOnly } from '@/components/ui/Page';
import { LegalPage } from '@/components/ui/Legal';
import { CookiePrefs } from '@/components/ui/CookiePrefs';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Cookie Preferences', description: 'What this website stores in your browser, why, and how to clear it. Rank Sniper HQ does not use advertising or analytics cookies on this website.', path: '/cookies' });
export default async function Cookies({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <LegalPage title="Cookie preferences" eyebrow="Your choices" path="/cookies" updated="2026-12-14">
      <p>This website does not set advertising or analytics cookies, and no third-party tracking scripts are loaded. If analytics are introduced in future, they will be off by default and you will be able to opt in here.</p>
      <h2>What is stored in your browser</h2>
      <ul><li><strong>Assistant conversation</strong> (session storage, cleared when you close the tab): lets you continue a conversation across pages.</li><li><strong>Dismissed prompts</strong> (session storage): remembers that you closed the audit suggestion.</li></ul>
      <CookiePrefs />
    </LegalPage>
  );
}
