import { pageMeta } from "@/lib/seo";
import { redirect } from "next/navigation";
import { user } from "@/lib/portal";
import { Arrow } from "@/components/icons";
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
          <div>
            <p className="eyebrow eyebrow--red">Rank Sniper HQ</p>
            <h1>
              Your visibility.
              <br />
              In focus.
            </h1>
            <p>
              Track your rankings, see where AI mentions your business and
              review work from your strategist.
            </p>
          </div>
        </div>
        <div className="gate-form">
          <p className="eyebrow eyebrow--red">Client portal</p>
          <h2>
            {owner
              ? "Set up your admin account"
              : activate
                ? "Set your password"
                : reset
                  ? "Recover access"
                  : "Welcome back"}
          </h2>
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
                <a href="?mode=reset">Forgot password?</a>
              )}
              <button className="btn btn-primary">
                {activate || owner ? "Set password and sign in" : "Sign in"}{" "}
                <Arrow />
              </button>
            </form>
          )}
          {activate || owner || reset ? (
            <a href="/client-access">← Back to login</a>
          ) : (
            <>
              <p>
                First visit? <a href="?mode=activate">Activate your account</a>
              </p>
              <a className="preview-link" href="/client-access/preview">
                Preview a sample dashboard →
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
