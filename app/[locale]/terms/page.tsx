import type { Metadata } from 'next';
import { englishOnly } from '@/components/ui/Page';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';
import { commercialTerms } from '@/content/plans';
export const metadata: Metadata = pageMeta({ title: 'Terms of Use', description: 'Terms governing use of the Rank Sniper HQ website, its free visibility audit, tools and assistant, including acceptable use and limitations.', path: '/terms' });
export default async function Terms({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <LegalPage title="Terms of use" eyebrow="Legal" path="/terms" updated="2026-12-26">
      <h2>Use of this website</h2><p>You may use this website and its free tools for lawful purposes. You may only submit websites to the visibility audit that you own or are authorized to assess. Automated or bulk use of the audit, assistant or forms is not permitted and is rate-limited.</p>
      <h2>Information, not guarantees</h2><p>Content, audit results, tool output and assistant responses are provided for general information. Automated checks reflect the submitted page at the moment it was fetched. Nothing on this website guarantees any ranking, placement, citation, recommendation, rich result, traffic or revenue. Illustrative examples and demo data are labelled as such and use fictional businesses.</p>
      <h2>Site Guide</h2><p>Responses from the Site Guide may be incomplete or incorrect. They do not constitute legal, financial, medical or other professional advice and do not create an agreement.</p>
      <h2>Trademarks</h2><p>Third-party names such as Google, ChatGPT, Gemini, Perplexity, Copilot and Claude are trademarks of their respective owners and are used only to identify discovery channels. Rank Sniper HQ is not affiliated with or endorsed by these companies.</p>
      <h2>Services, prices and billing</h2><p>Paid services are provided only under a separate written proposal or agreement, which prevails over these terms. Prices published on this website are starting prices in Canadian dollars, before applicable taxes; the final scope and price are those stated in your signed proposal. Estimates shown by the pricing calculator are indicative only.</p>
      <ul>{commercialTerms.map((t) => <li key={t}>{t}</li>)}</ul>
      <p>Booking a strategy call through this website does not create an agreement or any obligation to buy.</p>
      <h2>Governing law</h2><p>These terms are governed by the laws of the Province of Québec and the federal laws of Canada applicable there.</p>
    </LegalPage>
  );
}
