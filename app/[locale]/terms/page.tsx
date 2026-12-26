import type { Metadata } from 'next';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';
import { commercialTermsL } from '@/content/i18n';

const T = {
  en: { metaTitle: 'Terms of Use', metaDesc: 'Terms governing use of the Rank Sniper HQ website, its free visibility audit, tools and assistant, including acceptable use and limitations.', title: 'Terms of use', eyebrow: 'Legal',
    s: [['Use of this website', 'You may use this website and its free tools for lawful purposes. You may only submit websites to the visibility audit that you own or are authorized to assess. Automated or bulk use of the audit, assistant or forms is not permitted and is rate-limited.'], ['Information, not guarantees', 'Content, audit results, tool output and assistant responses are provided for general information. Automated checks reflect the submitted page at the moment it was fetched. Nothing on this website guarantees any ranking, placement, citation, recommendation, rich result, traffic or revenue. Illustrative examples and demo data are labelled as such and use fictional businesses.'], ['Site Guide', 'Responses from the Site Guide may be incomplete or incorrect. They do not constitute legal, financial, medical or other professional advice and do not create an agreement.'], ['Trademarks', 'Third-party names such as Google, ChatGPT, Gemini, Perplexity, Copilot and Claude are trademarks of their respective owners and are used only to identify discovery channels. Rank Sniper HQ is not affiliated with or endorsed by these companies.']],
    bh: 'Services, prices and billing', bp: 'Paid services are provided only under a separate written proposal or agreement, which prevails over these terms. Prices published on this website are starting prices in Canadian dollars, before applicable taxes; the final scope and price are those stated in your signed proposal. Estimates shown by the pricing calculator are indicative only.', call: 'Booking a strategy call through this website does not create an agreement or any obligation to buy.', gh: 'Governing law', gp: 'These terms are governed by the laws of the Province of Québec and the federal laws of Canada applicable there.' },
  fr: { metaTitle: 'Conditions d’utilisation', metaDesc: 'Conditions régissant l’utilisation du site Web de Rank Sniper HQ, de son audit de visibilité gratuit, de ses outils et de son assistant, y compris l’utilisation acceptable et les limites.', title: 'Conditions d’utilisation', eyebrow: 'Mentions légales',
    s: [['Utilisation de ce site Web', 'Vous pouvez utiliser ce site Web et ses outils gratuits à des fins licites. Vous ne pouvez soumettre à l’audit de visibilité que des sites Web dont vous êtes propriétaire ou que vous êtes autorisé à évaluer. L’utilisation automatisée ou en masse de l’audit, de l’assistant ou des formulaires n’est pas permise et fait l’objet de limites de fréquence.'], ['De l’information, pas des garanties', 'Le contenu, les résultats d’audit, les résultats des outils et les réponses de l’assistant sont fournis à titre d’information générale. Les vérifications automatisées reflètent la page soumise au moment où elle a été consultée. Rien sur ce site Web ne garantit un classement, un positionnement, une citation, une recommandation, un résultat enrichi, du trafic ou des revenus. Les exemples illustratifs et les données de démonstration sont identifiés comme tels et mettent en scène des entreprises fictives.'], ['Guide du site', 'Les réponses du Guide du site peuvent être incomplètes ou inexactes. Elles ne constituent pas des conseils juridiques, financiers, médicaux ou professionnels d’un autre ordre et ne créent aucune entente.'], ['Marques de commerce', 'Les noms de tiers tels que Google, ChatGPT, Gemini, Perplexity, Copilot et Claude sont des marques de commerce de leurs propriétaires respectifs et ne servent qu’à désigner des canaux de découverte. Rank Sniper HQ n’est ni affiliée à ces entreprises ni approuvée par elles.']],
    bh: 'Services, prix et facturation', bp: 'Les services payants sont fournis uniquement dans le cadre d’une proposition ou d’une entente écrite distincte, qui prévaut sur les présentes conditions. Les prix publiés sur ce site Web sont des prix de départ en dollars canadiens, avant taxes applicables; la portée et le prix finaux sont ceux indiqués dans votre proposition signée. Les estimations du calculateur de prix sont fournies à titre indicatif seulement.', call: 'La réservation d’un appel stratégique par l’entremise de ce site Web ne crée aucune entente ni aucune obligation d’achat.', gh: 'Droit applicable', gp: 'Les présentes conditions sont régies par les lois de la province de Québec et les lois fédérales du Canada qui s’y appliquent.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/terms', locale: locale === 'fr' ? 'fr' : 'en' });
}
export default async function Terms({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const t = T[locale];
  return (
    <LegalPage locale={locale} title={t.title} eyebrow={t.eyebrow} path="/terms" updated="2026-12-26">
      {t.s.map(([h, p]) => <Fragment key={h}><h2>{h}</h2><p>{p}</p></Fragment>)}
      <h2>{t.bh}</h2><p>{t.bp}</p>
      <ul>{commercialTermsL(locale).map((x) => <li key={x}>{x}</li>)}</ul>
      <p>{t.call}</p>
      <h2>{t.gh}</h2><p>{t.gp}</p>
    </LegalPage>
  );
}
