import { Link } from "@tanstack/react-router";

import { useAuth } from "@/hooks/use-auth";

export function SiteHeader() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    const signedOut = await signOut();
    if (!signedOut) window.alert("We couldn't sign you out. Please try again.");
  };

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="brand" aria-label="Nexus Digital home">
          <span>NEXUS</span>
          <span>DIGITAL</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/opportunities" className="nav-link">
            Opportunities
          </Link>
          <Link to="/" hash="how-it-works" className="nav-link">
            How It Works
          </Link>
          <Link to="/" hash="about" className="nav-link">
            About Us
          </Link>
          <Link to="/" hash="affiliate" className="nav-link">
            Affiliate Programme
          </Link>
          <Link to="/" hash="contact" className="nav-link">
            Contact
          </Link>
        </nav>
        <div className="header-actions">
          {user ? (
            <button type="button" className="header-login" onClick={() => void handleSignOut()}>
              Sign out
            </button>
          ) : (
            <Link to="/auth" className="nav-link">
              Log in
            </Link>
          )}
          <Link to="/" hash="fee" className="action-link button-primary">
            Apply Now
          </Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">Menu</summary>
          <nav aria-label="Mobile navigation">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/opportunities" className="nav-link">
              Opportunities
            </Link>
            <Link to="/" hash="how-it-works" className="nav-link">
              How It Works
            </Link>
            <Link to="/" hash="about" className="nav-link">
              About Us
            </Link>
            <Link to="/" hash="affiliate" className="nav-link">
              Affiliate Programme
            </Link>
            <Link to="/" hash="contact" className="nav-link">
              Contact
            </Link>
            {user ? (
              <button type="button" className="header-login" onClick={() => void handleSignOut()}>
                Sign out
              </button>
            ) : (
              <Link to="/auth" className="nav-link">
                Log in
              </Link>
            )}
            <Link to="/" hash="fee" className="action-link button-primary">
              Apply Now
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function FeeNotice() {
  return (
    <section className="fee-section shell" id="fee" aria-labelledby="fee-title">
      <div className="fee-card">
        <div>
          <span className="eyebrow">Before you continue</span>
          <h2 id="fee-title">Processing &amp; Verification Fee</h2>
          <p>
            This payment link is for the Processing and Verification Fee. Payment does not guarantee
            an interview, job offer, or employment. Applications and candidate progress are not
            collected or stored on this website yet.
          </p>
        </div>
        <a
          href="https://makamescopay.com/pay/57a26aa88b986c85"
          target="_blank"
          rel="noopener noreferrer"
          className="action-link"
        >
          Continue to payment <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Link to="/" className="brand" aria-label="Nexus Digital home">
            <span>NEXUS</span>
            <span>DIGITAL</span>
          </Link>
          <p className="footer-copy">Real Opportunities. Global Careers.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/opportunities">Opportunities</Link>
          <Link to="/" hash="about">
            About
          </Link>
          <Link to="/" hash="affiliate">
            Affiliate Programme
          </Link>
          <Link to="/" hash="contact">
            Contact
          </Link>
          <Link to="/auth">Log in</Link>
        </nav>
      </div>
    </footer>
  );
}