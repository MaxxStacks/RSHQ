import type { Metadata } from 'next';
import Link from 'next/link';
import { englishOnly } from '@/components/ui/Page';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Privacy Notice', description: 'How Rank Sniper HQ collects, uses, stores and protects personal information submitted through this website, and how to exercise your privacy rights.', path: '/privacy' });
export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <LegalPage title="Privacy notice" eyebrow="Legal" path="/privacy" updated="2026-12-14">
      <p>Rank Sniper HQ (“we”) respects your privacy. This notice explains what personal information this website collects, why, and the choices you have. We aim to comply with Québec’s Act respecting the protection of personal information in the private sector (as amended by Law 25) and Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).</p>
      <h2>Person in charge of the protection of personal information</h2>
      <p>The title and contact details of the person in charge will be published here before launch. In the meantime, privacy requests can be sent through the <Link href="/contact">contact form</Link> with the topic “Other”.</p>
      <h2>What we collect and why</h2>
      <ul>
        <li><strong>Visibility audit:</strong> business name, website address, industry and city or market, and, only if you request a strategist review, your email address. We fetch the public website you submit (its homepage, robots.txt and XML sitemap) to produce the results you see. Purpose: to deliver the audit and, if requested, follow up.</li>
        <li><strong>Contact form:</strong> name, email, optional company and website, topic and message, with a record of your consent. Purpose: to answer your enquiry.</li>
        <li><strong>Newsletter:</strong> email address with a record of your express consent (wording, date and source). No newsletter is sent until you confirm your subscription, and every message includes an unsubscribe mechanism, consistent with Canada’s Anti-Spam Legislation (CASL).</li>
        <li><strong>Rank Sniper AI assistant:</strong> conversations are kept in your browser session. When live AI responses are enabled, your messages are sent to our AI service provider to generate a reply and are not stored on our servers. Do not share personal or confidential information in the assistant.</li>
        <li><strong>Security data:</strong> to prevent abuse we apply rate limits using a one-way salted hash of your IP address. We do not store raw IP addresses with submissions.</li>
      </ul>
      <h2>Cookies and tracking</h2>
      <p>This website does not use advertising or analytics cookies. It uses your browser’s session storage for the assistant conversation and to remember dismissed prompts. See <Link href="/cookies">Cookie preferences</Link>.</p>
      <h2>Service providers and location</h2>
      <p>We use service providers for hosting, storage and, where enabled, email delivery and AI responses. Some providers may process information outside Québec or Canada. Before any such communication we assess the protection afforded, as required by law. The list of providers will be published here before launch.</p>
      <h2>Retention</h2>
      <p>Enquiries and audit requests are kept for as long as needed to respond and for up to 24 months afterwards unless you become a client, then according to our contractual and legal obligations. Newsletter consent records are kept for as long as you are subscribed and for the period required to demonstrate consent.</p>
      <h2>Your rights</h2>
      <p>You may request access to, correction of, or deletion of your personal information, withdraw consent, and file a complaint with the Commission d’accès à l’information du Québec or the Office of the Privacy Commissioner of Canada. Contact us using the form above; we respond within 30 days.</p>
    </LegalPage>
  );
}
