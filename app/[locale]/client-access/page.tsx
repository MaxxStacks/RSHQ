import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { isLocale } from "@/lib/i18n";
import { user } from "@/lib/portal";
import Link from "@/components/ui/LocaleLink";
import { Arrow, Check, IcoShield } from "@/components/icons";
import "../dashboard/portal.css";

const T = {
  en: {
    metaTitle: "Client login", metaDesc: "Sign in to review visibility reports, approve deliverables and message your strategist.",
    eyebrow: "Client portal", title: "Your visibility workspace.", lede: "One secure place for your plan, deliverables and reporting, shared with your strategist.",
    list: ["Monthly reports with every figure sourced and dated", "Review and approve deliverables before they go live", "Request work and follow each order to completion", "Message your strategist and keep the history in one place"],
    hOwner: "Set up your admin account", hActivate: "Set your password", hReset: "Recover access", hSignIn: "Sign in",
    subOwner: "Use the owner code from your hosting settings to create the first admin account.", subActivate: "Enter the code your strategist sent you, then choose a password.",
    subReset: "We verify your identity before any password is changed.", subSignIn: "Use the email address your strategist invited.",
    resetBody: "Ask your strategist for a one-time reset code. Once your identity is verified, you can set a new password with your account email.",
    help: "Request help", haveCode: "I have a reset code →", email: "Email address", ownerCode: "Railway owner code", inviteCode: "Invitation or reset code",
    newPw: "New password · 12 characters minimum", pw: "Password", err: "Unable to sign in. Check your details or request a new code.", forgot: "Forgot password?",
    setPw: "Set password and sign in", signIn: "Sign in", back: "← Back to sign in", first: "First visit?", activateLink: "Activate your account", notClient: "Not a client yet?", book: "Book a strategy call",
    preview: "Preview a sample dashboard →", note: "We will never ask for your password by email or phone.",
  },
  fr: {
    metaTitle: "Connexion client", metaDesc: "Connectez-vous pour consulter vos rapports de visibilité, approuver les livrables et écrire à votre stratège.",
    eyebrow: "Portail client", title: "Votre espace de visibilité.", lede: "Un seul endroit sécurisé pour votre plan, vos livrables et vos rapports, partagé avec votre stratège.",
    list: ["Des rapports mensuels dont chaque chiffre est sourcé et daté", "Examinez et approuvez les livrables avant leur mise en ligne", "Demandez du travail et suivez chaque commande jusqu’à sa livraison", "Écrivez à votre stratège et gardez tout l’historique au même endroit"],
    hOwner: "Configurer votre compte administrateur", hActivate: "Définir votre mot de passe", hReset: "Récupérer l’accès", hSignIn: "Connexion",
    subOwner: "Utilisez le code propriétaire de vos paramètres d’hébergement pour créer le premier compte administrateur.", subActivate: "Entrez le code que votre stratège vous a envoyé, puis choisissez un mot de passe.",
    subReset: "Nous vérifions votre identité avant toute modification de mot de passe.", subSignIn: "Utilisez l’adresse courriel à laquelle votre stratège a envoyé l’invitation.",
    resetBody: "Demandez un code de réinitialisation à usage unique à votre stratège. Une fois votre identité vérifiée, vous pourrez définir un nouveau mot de passe avec le courriel de votre compte.",
    help: "Demander de l’aide", haveCode: "J’ai un code de réinitialisation →", email: "Adresse courriel", ownerCode: "Code propriétaire Railway", inviteCode: "Code d’invitation ou de réinitialisation",
    newPw: "Nouveau mot de passe · 12 caractères minimum", pw: "Mot de passe", err: "Connexion impossible. Vérifiez vos renseignements ou demandez un nouveau code.", forgot: "Mot de passe oublié?",
    setPw: "Définir le mot de passe et se connecter", signIn: "Se connecter", back: "← Retour à la connexion", first: "Première visite?", activateLink: "Activez votre compte", notClient: "Pas encore client?", book: "Réserver un appel stratégique",
    preview: "Aperçu d’un tableau de bord exemple →", note: "Nous ne vous demanderons jamais votre mot de passe par courriel ou par téléphone.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === "fr" ? "fr" : "en"];
  return { ...pageMeta({ title: t.metaTitle, description: t.metaDesc, path: "/client-access", locale: locale === "fr" ? "fr" : "en" }), robots: { index: false, follow: false } };
}

export default async function Login({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ mode?: string; error?: string }>;
}) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === "fr";
  const t = T[locale];
  if (await user()) redirect(fr ? "/fr/dashboard" : "/dashboard");
  const { mode, error } = await searchParams;
  const owner = mode === "owner",
    activate = mode === "activate",
    reset = mode === "reset";
  return (
    <section className="portal gate">
      <div className="container gate-grid">
        <div className="gate-art">
          <p className="eyebrow eyebrow--red">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p>{t.lede}</p>
          <ul className="gate-list">
            {t.list.map((x) => <li key={x}><Check width={18} height={18} /> {x}</li>)}
          </ul>
          <div className="gate-figure" aria-hidden="true" />
        </div>
        <div className="gate-form">
          <h2>{owner ? t.hOwner : activate ? t.hActivate : reset ? t.hReset : t.hSignIn}</h2>
          <p className="gate-sub">{owner ? t.subOwner : activate ? t.subActivate : reset ? t.subReset : t.subSignIn}</p>
          {reset ? (
            <>
              <p>{t.resetBody}</p>
              <Link href="/contact?topic=access" className="btn btn-primary">
                {t.help} <Arrow />
              </Link>
              <a href="?mode=activate">{t.haveCode}</a>
            </>
          ) : (
            <form method="post" action="/api/portal">
              <input type="hidden" name="action" value={owner ? "owner" : activate ? "activate" : "login"} />
              <label>
                {t.email}
                <input type="email" name="email" autoComplete="username" required />
              </label>
              {(owner || activate) && (
                <label>
                  {owner ? t.ownerCode : t.inviteCode}
                  <input name="code" type="password" autoComplete="one-time-code" required />
                </label>
              )}
              <label>
                {owner || activate ? t.newPw : t.pw}
                <input
                  type="password"
                  required
                  minLength={12}
                  maxLength={200}
                  name="password"
                  autoComplete={owner || activate ? "new-password" : "current-password"}
                />
              </label>
              {error && <p role="alert">{t.err}</p>}
              {!activate && !owner && (
                <a href="?mode=reset" className="gate-forgot">{t.forgot}</a>
              )}
              <button className="btn btn-primary">
                {activate || owner ? t.setPw : t.signIn}{" "}
                <Arrow />
              </button>
            </form>
          )}
          <div className="gate-foot">
            {activate || owner || reset ? (
              <Link href="/client-access">{t.back}</Link>
            ) : (
              <>
                <p>
                  {t.first} <a href="?mode=activate">{t.activateLink}</a>
                </p>
                <p>
                  {t.notClient} <Link href="/book">{t.book}</Link>
                </p>
                <Link className="preview-link" href="/client-access/preview">
                  {t.preview}
                </Link>
              </>
            )}
            <p className="gate-note">
              <IcoShield width={16} height={16} /> {t.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
