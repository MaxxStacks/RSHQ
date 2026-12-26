import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';

const T = {
  en: {
    metaTitle: 'Privacy Notice', metaDesc: 'How Rank Sniper HQ collects, uses, stores and protects personal information submitted through this website, and how to exercise your privacy rights.', title: 'Privacy notice', eyebrow: 'Legal',
    intro: 'Rank Sniper HQ (“we”) respects your privacy. This notice explains what personal information this website collects, why, and the choices you have. We aim to comply with Québec’s Act respecting the protection of personal information in the private sector (as amended by Law 25) and Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).',
    h1: 'Person in charge of the protection of personal information', p1a: 'The title and contact details of the person in charge will be published here before launch. In the meantime, privacy requests can be sent through the', p1l: 'contact form', p1b: ' with the topic “Other”.',
    h2: 'What we collect and why',
    c: [['Visibility audit:', ' business name, website address, industry and city or market, and, only if you request a strategist review, your email address. We fetch the public website you submit (its homepage, robots.txt and XML sitemap) to produce the results you see. Purpose: to deliver the audit and, if requested, follow up.'], ['Contact form:', ' name, email, optional company and website, topic and message, with a record of your consent. Purpose: to answer your enquiry.'], ['Newsletter:', ' email address with a record of your express consent (wording, date and source). No newsletter is sent until you confirm your subscription, and every message includes an unsubscribe mechanism, consistent with Canada’s Anti-Spam Legislation (CASL).'], ['Site Guide:', ' conversations are kept in your browser session. When live AI responses are enabled, your messages are sent to our AI service provider to generate a reply and are not stored on our servers. Do not share personal or confidential information in the assistant.'], ['Security data:', ' to prevent abuse we apply rate limits using a one-way salted hash of your IP address. We do not store raw IP addresses with submissions.']],
    h3: 'Cookies and tracking', p3a: 'This website does not use advertising or analytics cookies. It uses your browser’s session storage for the assistant conversation and to remember dismissed prompts. See', p3l: 'Cookie preferences', p3b: '.',
    h4: 'Service providers and location', p4: 'We use service providers for hosting, storage and, where enabled, email delivery and AI responses. Some providers may process information outside Québec or Canada. Before any such communication we assess the protection afforded, as required by law. The list of providers will be published here before launch.',
    h5: 'Retention', p5: 'Enquiries and audit requests are kept for as long as needed to respond and for up to 24 months afterwards unless you become a client, then according to our contractual and legal obligations. Newsletter consent records are kept for as long as you are subscribed and for the period required to demonstrate consent.',
    h6: 'Your rights', p6: 'You may request access to, correction of, or deletion of your personal information, withdraw consent, and file a complaint with the Commission d’accès à l’information du Québec or the Office of the Privacy Commissioner of Canada. Contact us using the form above; we respond within 30 days.',
  },
  fr: {
    metaTitle: 'Avis de confidentialité', metaDesc: 'Comment Rank Sniper HQ recueille, utilise, conserve et protège les renseignements personnels transmis par ce site Web, et comment exercer vos droits.', title: 'Avis de confidentialité', eyebrow: 'Mentions légales',
    intro: 'Rank Sniper HQ (« nous ») respecte votre vie privée. Cet avis explique quels renseignements personnels ce site Web recueille, pourquoi, et les choix dont vous disposez. Nous visons la conformité à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec (telle que modifiée par la Loi 25) et à la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) du Canada.',
    h1: 'Responsable de la protection des renseignements personnels', p1a: 'Le titre et les coordonnées du responsable seront publiés ici avant le lancement. D’ici là, les demandes relatives à la vie privée peuvent être transmises par le', p1l: 'formulaire de contact', p1b: ' avec le sujet « Autre ».',
    h2: 'Ce que nous recueillons et pourquoi',
    c: [['Audit de visibilité :', ' nom de l’entreprise, adresse du site Web, secteur d’activité et ville ou marché et, seulement si vous demandez une révision par un stratège, votre adresse courriel. Nous consultons le site Web public que vous soumettez (sa page d’accueil, son fichier robots.txt et son plan de site XML) pour produire les résultats que vous voyez. Finalité : livrer l’audit et, sur demande, assurer un suivi.'], ['Formulaire de contact :', ' nom, courriel, entreprise et site Web (facultatifs), sujet et message, avec un enregistrement de votre consentement. Finalité : répondre à votre demande.'], ['Infolettre :', ' adresse courriel avec un enregistrement de votre consentement exprès (formulation, date et source). Aucune infolettre n’est envoyée avant que vous confirmiez votre abonnement, et chaque message comprend un mécanisme de désabonnement, conformément à la Loi canadienne anti-pourriel (LCAP).'], ['Guide du site :', ' les conversations sont conservées dans la session de votre navigateur. Lorsque les réponses IA en direct sont activées, vos messages sont transmis à notre fournisseur de services d’IA pour générer une réponse et ne sont pas conservés sur nos serveurs. Ne communiquez aucun renseignement personnel ou confidentiel à l’assistant.'], ['Données de sécurité :', ' pour prévenir les abus, nous appliquons des limites de fréquence à l’aide d’une empreinte salée à sens unique de votre adresse IP. Nous ne conservons pas les adresses IP brutes avec les envois.']],
    h3: 'Témoins et suivi', p3a: 'Ce site Web n’utilise aucun témoin (cookie) publicitaire ou d’analyse. Il utilise le stockage de session de votre navigateur pour la conversation avec l’assistant et pour mémoriser les invites fermées. Consultez les', p3l: 'préférences relatives aux témoins', p3b: '.',
    h4: 'Fournisseurs de services et lieu de traitement', p4: 'Nous faisons appel à des fournisseurs de services pour l’hébergement, le stockage et, lorsqu’ils sont activés, l’envoi de courriels et les réponses IA. Certains fournisseurs peuvent traiter des renseignements à l’extérieur du Québec ou du Canada. Avant toute communication de ce type, nous évaluons la protection offerte, comme l’exige la loi. La liste des fournisseurs sera publiée ici avant le lancement.',
    h5: 'Conservation', p5: 'Les demandes et les requêtes d’audit sont conservées le temps nécessaire pour y répondre, puis jusqu’à 24 mois par la suite, sauf si vous devenez client, auquel cas elles le sont selon nos obligations contractuelles et légales. Les enregistrements de consentement à l’infolettre sont conservés tant que vous êtes abonné et pendant la période requise pour démontrer le consentement.',
    h6: 'Vos droits', p6: 'Vous pouvez demander l’accès à vos renseignements personnels, leur rectification ou leur suppression, retirer votre consentement et déposer une plainte auprès de la Commission d’accès à l’information du Québec ou du Commissariat à la protection de la vie privée du Canada. Communiquez avec nous au moyen du formulaire ci-dessus; nous répondons dans un délai de 30 jours.',
  },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/privacy', locale: locale === 'fr' ? 'fr' : 'en' });
}
export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const t = T[locale];
  return (
    <LegalPage locale={locale} title={t.title} eyebrow={t.eyebrow} path="/privacy" updated="2026-12-14">
      <p>{t.intro}</p>
      <h2>{t.h1}</h2>
      <p>{t.p1a} <Link href="/contact">{t.p1l}</Link>{t.p1b}</p>
      <h2>{t.h2}</h2>
      <ul>{t.c.map(([a, b]) => <li key={a}><strong>{a}</strong>{b}</li>)}</ul>
      <h2>{t.h3}</h2>
      <p>{t.p3a} <Link href="/cookies">{t.p3l}</Link>{t.p3b}</p>
      <h2>{t.h4}</h2>
      <p>{t.p4}</p>
      <h2>{t.h5}</h2>
      <p>{t.p5}</p>
      <h2>{t.h6}</h2>
      <p>{t.p6}</p>
    </LegalPage>
  );
}
