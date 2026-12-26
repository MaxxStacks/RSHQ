import { pageMeta } from "@/lib/seo";
import { redirect } from "next/navigation";
import { user } from "@/lib/portal";
import { Arrow, Check, IcoShield } from "@/components/icons";
import "../dashboard/portal.css";
export const metadata = {
  ...pageMeta({
    title: "Client login",
    description:
      "Sign in to review visibility reports, approve deliverables and message your strategist.",
    path: "/client-access",
  }),
  robots: { index: false, follow: false },
};
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; error?: string }>;
}) {
  if (await user()) redirect("/dashboard");
  const { mode, error } = await searchParams;
  const owner = mode === "owner",
    activate = mode === "activate",
    reset = mode === "reset";
  return (
    <section className="portal gate">
      <div className="container gate-grid">
        <div className="gate-art">
          <p className="eyebrow eyebrow--red">Client portal</p>
          <h1>Your visibility workspace.</h1>
          <p>
            One secure place for your plan, deliverables and reporting, shared
            with your strategist.
          </p>
          <ul className="gate-list">
            <li><Check width={18} height={18} /> Monthly reports with every figure sourced and dated</li>
            <li><Check width={18} height={18} /> Review and approve deliverables before they go live</li>
            <li><Check width={18} height={18} /> Request work and follow each order to completion</li>
            <li><Check width={18} height={18} /> Message your strategist and keep the history in one place</li>
          </ul>
          <div className="gate-figure" aria-hidden="true" />
        </div>
        <div className="gate-form">
          <h2>
            {owner
              ? "Set up your admin account"
              : activate
                ? "Set your password"
                : reset
                  ? "Recover access"
                  : "Sign in"}
          </h2>
          <p className="gate-sub">
            {owner
              ? "Use the owner code from your hosting settings to create the first admin account."
              : activate
                ? "Enter the code your strategist sent you, then choose a password."
                : reset
                  ? "We verify your identity before any password is changed."
                  : "Use the email address your strategist invited."}
          </p>
          {reset ? (
            <>
              <p>
                Ask your strategist for a one-time reset code. Once your
                identity is verified, you can set a new password with your
                account email.
              </p>
              <a href="/contact?topic=access" className="btn btn-primary">
                Request help <Arrow />
              </a>
              <a href="?mode=activate">I have a reset code →</a>
            </>
          ) : (
            <form method="post" action="/api/portal">
              <input
                type="hidden"
                name="action"
                value={owner ? "owner" : activate ? "activate" : "login"}
              />
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  required
                />
              </label>
              {(owner || activate) && (
                <label>
                  {owner ? "Railway owner code" : "Invitation or reset code"}
                  <input
                    name="code"
                    type="password"
                    autoComplete="one-time-code"
                    required
                  />
                </label>
              )}
              <label>
                {owner || activate
                  ? "New password · 12 characters minimum"
                  : "Password"}
                <input
                  type="password"
                  required
                  minLength={12}
                  maxLength={200}
                  name="password"
                  autoComplete={
                    owner || activate ? "new-password" : "current-password"
                  }
                />
              </label>
              {error && (
                <p role="alert">
                  Unable to sign in. Check your details or request a new code.
                </p>
              )}
              {!activate && !owner && (
                <a href="?mode=reset" className="gate-forgot">Forgot password?</a>
              )}
              <button className="btn btn-primary">
                {activate || owner ? "Set password and sign in" : "Sign in"}{" "}
                <Arrow />
              </button>
            </form>
          )}
          <div className="gate-foot">
            {activate || owner || reset ? (
              <a href="/client-access">← Back to sign in</a>
            ) : (
              <>
                <p>
                  First visit? <a href="?mode=activate">Activate your account</a>
                </p>
                <p>
                  Not a client yet? <a href="/book">Book a strategy call</a>
                </p>
                <a className="preview-link" href="/client-access/preview">
                  Preview a sample dashboard →
                </a>
              </>
            )}
            <p className="gate-note">
              <IcoShield width={16} height={16} /> We will never ask for your
              password by email or phone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
