import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, englishOnly } from '@/components/ui/Page';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
export const metadata: Metadata = pageMeta({ title: 'Client Access', description: 'How Rank Sniper HQ clients access reports, approvals and shared workspaces, and how to request access for a colleague.', path: '/client-access' });
export default async function ClientAccess({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero short eyebrow="Client access" title="Your reports and approvals." lede="Active clients receive access to their reporting workspace during onboarding. Access is personal and tied to your organization." crumbs={[{ name: 'Home', path: '/' }, { name: 'Client access', path: '/client-access' }]} />
      <section className="section section--tight"><div className="container prose">
        {site.clientPortalUrl ? <p><a className="btn btn-primary" href={site.clientPortalUrl} rel="noopener">Open the client portal</a></p> : <p className="notice">The online client portal link will appear here once it is configured for this website. Existing clients continue to receive reports and approval requests through the channels set up during onboarding.</p>}
        <h2>Need access for a colleague?</h2><p>Ask your strategist, or <Link href="/contact?topic=service">send us a message</Link> with the colleague’s name and role. We grant access only on request from an authorized contact at your organization.</p>
        <h2>Lost access</h2><p>For security, we never send credentials by email. Contact us and we will verify your identity before restoring access.</p>
      </div></section>
    </>
  );
}
