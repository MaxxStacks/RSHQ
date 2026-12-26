import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { LegalPage } from '@/components/ui/Legal';
import { CookiePrefs } from '@/components/ui/CookiePrefs';
import { pageMeta } from '@/lib/seo';

const T = {
  en: { metaTitle: 'Cookie Preferences', metaDesc: 'What this website stores in your browser, why, and how to clear it. Rank Sniper HQ does not use advertising or analytics cookies on this website.', title: 'Cookie preferences', eyebrow: 'Your choices', intro: 'This website does not set advertising or analytics cookies, and no third-party tracking scripts are loaded. If analytics are introduced in future, they will be off by default and you will be able to opt in here.', h: 'What is stored in your browser', a1: 'Assistant conversation', a2: ' (session storage, cleared when you close the tab): lets you continue a conversation across pages.', d1: 'Dismissed prompts', d2: ' (session storage): remembers that you closed the audit suggestion.' },
  fr: { metaTitle: 'Préférences relatives aux témoins', metaDesc: 'Ce que ce site Web stocke dans votre navigateur, pourquoi, et comment l’effacer. Rank Sniper HQ n’utilise aucun témoin publicitaire ou d’analyse sur ce site.', title: 'Préférences relatives aux témoins', eyebrow: 'Vos choix', intro: 'Ce site Web n’installe aucun témoin (cookie) publicitaire ou d’analyse, et aucun script de suivi tiers n’est chargé. Si des outils d’analyse sont ajoutés à l’avenir, ils seront désactivés par défaut et vous pourrez les activer ici.', h: 'Ce qui est stocké dans votre navigateur', a1: 'Conversation avec l’assistant', a2: ' (stockage de session, effacé à la fermeture de l’onglet) : vous permet de poursuivre une conversation d’une page à l’autre.', d1: 'Invites fermées', d2: ' (stockage de session) : mémorise que vous avez fermé la suggestion d’audit.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/cookies', locale: locale === 'fr' ? 'fr' : 'en' });
}
export default async function Cookies({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const t = T[locale];
  return (
    <LegalPage locale={locale} title={t.title} eyebrow={t.eyebrow} path="/cookies" updated="2026-12-14">
      <p>{t.intro}</p>
      <h2>{t.h}</h2>
      <ul><li><strong>{t.a1}</strong>{t.a2}</li><li><strong>{t.d1}</strong>{t.d2}</li></ul>
      <CookiePrefs />
    </LegalPage>
  );
}
