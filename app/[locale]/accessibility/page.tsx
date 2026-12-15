import type { Metadata } from 'next';
import Link from 'next/link';
import { englishOnly } from '@/components/ui/Page';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Accessibility Statement', description: 'Rank Sniper HQ’s accessibility commitment: our WCAG 2.2 AA target, features supported on this website, known limitations and how to report a barrier.', path: '/accessibility' });
export default async function A11y({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <LegalPage title="Accessibility statement" eyebrow="Commitment" path="/accessibility" updated="2026-12-14">
      <p>We want everyone to be able to use this website. Our target is conformance with the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
      <h2>What we have built in</h2>
      <ul><li>Semantic, server-rendered HTML that works without WebGL or animation.</li><li>Keyboard access to every menu, dialog, demo and form, with visible focus indicators and a skip link.</li><li>Dialogs that trap and restore focus and close with Escape.</li><li>Reduced-motion support: animation is minimized when your system requests it.</li><li>Text alternatives for meaningful images; decorative scenes are hidden from assistive technology.</li><li>Form fields with labels, error messages linked to inputs, and status announcements.</li></ul>
      <h2>Known limitations</h2><p>Some interactive demonstrations present visual comparisons; each has a text equivalent nearby. We are completing an independent audit and will publish the results here.</p>
      <h2>Report a barrier</h2><p>If something doesn’t work for you, please <Link href="/contact">tell us</Link>. Include the page and what you were trying to do; we aim to respond within five business days.</p>
    </LegalPage>
  );
}
