import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useAuth } from "@/hooks/use-auth";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in | Nexus Digital" },
      {
        name: "description",
        content: "Sign in or create a Nexus Digital account.",
      },
      { property: "og:title", content: "Sign in | Nexus Digital" },
      { property: "og:description", content: "Sign in or create a Nexus Digital account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

type AuthMode = "sign-in" | "sign-up";

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const { user, ready, signOut } = useAuth();
  const navigate = Route.useNavigate();

  const clearFeedback = () => {
    setMessage("");
    setErrorMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearFeedback();
    setPending(true);

    try {
      if (mode === "sign-up") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) {
          setErrorMessage("We couldn't create your account. Check your details and try again.");
          return;
        }
        if (!data.session) {
          setMessage("Check your email to confirm your account. You won't be signed in until you confirm.");
          return;
        }
        await navigate({ to: "/" });
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMessage("We couldn't sign you in. Check your email and password, then try again.");
        return;
      }
      await navigate({ to: "/" });
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  const handleOAuth = async (provider: "google" | "lovable") => {
    clearFeedback();
    setPending(true);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.error) {
        setErrorMessage("We couldn't start that sign-in option. Please try again.");
        return;
      }
      if (!result.redirected) await navigate({ to: "/" });
    } catch {
      setErrorMessage("We couldn't start that sign-in option. Please try again.");
    } finally {
      setPending(false);
    }
  };

  const handleSignOut = async () => {
    const signedOut = await signOut();
    if (!signedOut) setErrorMessage("We couldn't sign you out. Please try again.");
  };

  return (
    <>
      <SiteHeader />
      <main className="auth-page shell">
        <div className="auth-layout">
          <section className="auth-intro" aria-label="Nexus Digital account access">
            <div>
              <p className="eyebrow about-label">Nexus Digital account</p>
              <h1>Your next chapter starts with a sign-in.</h1>
              <p>
                Keep access simple. Create an account or sign in to Nexus Digital. This site does not
                store candidate profiles, applications, or progress yet.
              </p>
            </div>
            <Link to="/opportunities" className="action-link button-secondary">
              Explore opportunity areas <span aria-hidden="true">→</span>
            </Link>
          </section>

          <section className="auth-card-wrap" aria-labelledby="auth-title">
            <div className="auth-card">
              <h2 id="auth-title">{user ? "Account access" : mode === "sign-in" ? "Welcome back" : "Create your account"}</h2>
              <p className="auth-card-intro">
                {user
                  ? "Your account is signed in. Candidate details and applications are not saved here yet."
                  : mode === "sign-in"
                    ? "Sign in to your Nexus Digital account."
                    : "Create a sign-in account to continue."}
              </p>

              {!ready ? (
                <div className="signed-in-card" role="status">
                  Checking account status…
                </div>
              ) : user ? (
                <div className="signed-in-card">
                  <span>
                    Signed in as <strong>{user.email ?? "your account"}</strong>.
                  </span>
                  <div className="signed-in-actions">
                    <Link to="/" className="action-link button-primary">
                      Return home <ArrowRight aria-hidden="true" />
                    </Link>
                    <Button type="button" variant="outline" onClick={() => void handleSignOut()}>
                      Sign out
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <form className="auth-form" onSubmit={(event) => void handleSubmit(event)}>
                    <label className="auth-field" htmlFor="auth-email">
                      Email address
                      <input
                        className="auth-input"
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.currentTarget.value)}
                      />
                    </label>
                    <label className="auth-field" htmlFor="auth-password">
                      Password
                      <input
                        className="auth-input"
                        id="auth-password"
                        type="password"
                        autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
                        minLength={8}
                        required
                        value={password}
                        onChange={(event) => setPassword(event.currentTarget.value)}
                      />
                    </label>
                    <Button className="action-link button-primary auth-submit" type="submit" disabled={pending}>
                      {pending ? "Please wait…" : mode === "sign-in" ? "Sign in" : "Create account"}
                    </Button>
                  </form>

                  <div className="auth-divider">or continue with</div>
                  <div className="oauth-stack">
                    <Button
                      type="button"
                      variant="outline"
                      className="oauth-button oauth-google"
                      disabled={pending}
                      onClick={() => void handleOAuth("google")}
                    >
                      <GoogleLogo />
                      Continue with Google
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="oauth-button oauth-lovable"
                      disabled={pending}
                      onClick={() => void handleOAuth("lovable")}
                    >
                      <LovableMark className="oauth-lovable-mark" />
                      Continue with Lovable
                    </Button>
                  </div>

                  {message ? <p className="auth-message" role="status">{message}</p> : null}
                  {errorMessage ? (
                    <p className="auth-message auth-message-error" role="alert">
                      {errorMessage}
                    </p>
                  ) : null}

                  <p className="auth-toggle">
                    {mode === "sign-in" ? "New to Nexus Digital?" : "Already have an account?"}
                    <button
                      type="button"
                      onClick={() => {
                        clearFeedback();
                        setMode(mode === "sign-in" ? "sign-up" : "sign-in");
                      }}
                    >
                      {mode === "sign-in" ? "Create an account" : "Sign in"}
                    </button>
                  </p>
                </>
              )}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}