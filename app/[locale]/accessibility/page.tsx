import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { LegalPage } from '@/components/ui/Legal';
import { pageMeta } from '@/lib/seo';

const T = {
  en: { metaTitle: 'Accessibility Statement', metaDesc: 'Rank Sniper HQ’s accessibility commitment: our WCAG 2.2 AA target, features supported on this website, known limitations and how to report a barrier.', title: 'Accessibility statement', eyebrow: 'Commitment', intro: 'We want everyone to be able to use this website. Our target is conformance with the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.', h1: 'What we have built in', items: ['Semantic, server-rendered HTML that works without WebGL or animation.', 'Keyboard access to every menu, dialog, demo and form, with visible focus indicators and a skip link.', 'Dialogs that trap and restore focus and close with Escape.', 'Reduced-motion support: animation is minimized when your system requests it.', 'Text alternatives for meaningful images; decorative scenes are hidden from assistive technology.', 'Form fields with labels, error messages linked to inputs, and status announcements.'], h2: 'Known limitations', lim: 'Some interactive demonstrations present visual comparisons; each has a text equivalent nearby. We are completing an independent audit and will publish the results here.', h3: 'Report a barrier', rb1: 'If something doesn’t work for you, please', rb2: 'tell us', rb3: '. Include the page and what you were trying to do; we aim to respond within five business days.' },
  fr: { metaTitle: 'Déclaration d’accessibilité', metaDesc: 'L’engagement de Rank Sniper HQ en matière d’accessibilité : notre cible WCAG 2.2 AA, les fonctions prises en charge, les limites connues et comment signaler un obstacle.', title: 'Déclaration d’accessibilité', eyebrow: 'Engagement', intro: 'Nous voulons que tout le monde puisse utiliser ce site Web. Notre objectif est la conformité aux Règles pour l’accessibilité des contenus Web (WCAG) 2.2, niveau AA.', h1: 'Ce que nous avons intégré', items: ['Un HTML sémantique, rendu côté serveur, qui fonctionne sans WebGL ni animation.', 'Un accès au clavier à chaque menu, boîte de dialogue, démonstration et formulaire, avec des indicateurs de focus visibles et un lien d’évitement.', 'Des boîtes de dialogue qui retiennent et rétablissent le focus et se ferment avec la touche Échap.', 'La prise en charge de la réduction des animations : elles sont minimisées lorsque votre système le demande.', 'Des textes de remplacement pour les images significatives; les scènes décoratives sont masquées aux technologies d’assistance.', 'Des champs de formulaire étiquetés, des messages d’erreur liés aux champs et des annonces d’état.'], h2: 'Limites connues', lim: 'Certaines démonstrations interactives présentent des comparaisons visuelles; chacune est accompagnée d’un équivalent textuel à proximité. Nous terminons un audit indépendant et en publierons les résultats ici.', h3: 'Signaler un obstacle', rb1: 'Si quelque chose ne fonctionne pas pour vous, veuillez', rb2: 'nous en informer', rb3: '. Indiquez la page et ce que vous tentiez de faire; nous visons une réponse dans les cinq jours ouvrables.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/accessibility', locale: locale === 'fr' ? 'fr' : 'en' });
}
export default async function A11y({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const t = T[locale];
  return (
    <LegalPage locale={locale} title={t.title} eyebrow={t.eyebrow} path="/accessibility" updated="2026-12-14">
      <p>{t.intro}</p>
      <h2>{t.h1}</h2>
      <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>{t.h2}</h2><p>{t.lim}</p>
      <h2>{t.h3}</h2><p>{t.rb1} <Link href="/contact">{t.rb2}</Link>{t.rb3}</p>
    </LegalPage>
  );
}
