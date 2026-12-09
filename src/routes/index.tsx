import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Globe, Laptop, Sparkles } from "lucide-react";

import { FeeNotice, SiteFooter, SiteHeader } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus Digital | Real Opportunities. Global Careers." },
      {
        name: "description",
        content:
          "Connect your skills to remote career opportunities with leading US companies. Explore the Nexus Digital approach for Kenyan talent.",
      },
      { property: "og:title", content: "Nexus Digital | Real Opportunities. Global Careers." },
      {
        property: "og:description",
        content: "Global opportunities. Local talent. Explore remote career pathways with Nexus Digital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const strengths = [
  {
    title: "Global opportunities",
    description: "Explore remote opportunities connected to leading US companies.",
    icon: Globe,
  },
  {
    title: "Skills-based recruitment",
    description: "Demonstrate your capabilities through structured, role-relevant assessments.",
    icon: Sparkles,
  },
  {
    title: "Remote careers",
    description: "Discover pathways that help Kenyan talent work across borders.",
    icon: Laptop,
  },
];

const pathways = [
  "Customer experience",
  "Operations & coordination",
  "Digital & creative",
  "Technology & data",
];

const process = [
  { title: "Explore", text: "Review opportunity areas and role requirements." },
  { title: "Apply", text: "Share your interest when a suitable opportunity is open." },
  { title: "Demonstrate", text: "Show your strengths through a relevant skills assessment." },
  { title: "Progress", text: "Receive updates as the recruitment process moves forward." },
];

function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Global careers, local talent
              </p>
              <h1>
                Your next opportunity could be <span>global.</span>
              </h1>
              <p>
                Connect your skills to remote career opportunities with leading Fortune 500
                companies in the United States. Nexus Digital helps ambitious Kenyan professionals
                access international opportunities through a structured application and assessment
                process.
              </p>
              <div className="hero-actions">
                <Link to="/opportunities" className="action-link button-primary">
                  Explore Opportunities <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/" hash="how-it-works" className="action-link button-secondary">
                  How It Works <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-caption-line">
                <Check aria-hidden="true" />
                Skills first. Talent everywhere.
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo-wrap">
                <img
                  className="hero-photo"
                  src="/nexus-remote-work.jpg"
                  alt="A Kenyan professional working remotely at a laptop in a bright home workspace"
                  width={1792}
                  height={1008}
                  fetchPriority="high"
                />
                <div className="photo-label">
                  <strong>Real opportunities. Global careers.</strong>
                  <span>Built around skills, not geography.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section shell" aria-labelledby="global-title">
          <div className="section-heading">
            <p className="eyebrow">A wider world of work</p>
            <h2 id="global-title">Global opportunities. Local talent.</h2>
            <p>
              We believe talent has no geographical boundaries. Nexus Digital connects capable
              Kenyan professionals with international opportunities, helping bridge the gap between
              global employers and emerging African talent.
            </p>
          </div>
          <div className="feature-grid">
            {strengths.map(({ title, description, icon: Icon }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section pathways-section" aria-labelledby="pathways-title">
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Opportunity areas</p>
              <h2 id="pathways-title">Work that can travel with you.</h2>
              <p>
                Explore the kinds of remote career paths Nexus Digital is focused on. These are
                illustrative areas, not current job openings.
              </p>
            </div>
            <div className="pathway-grid">
              {pathways.map((pathway, index) => (
                <article className="pathway-card" key={pathway}>
                  <span className="pathway-index">AREA 0{index + 1}</span>
                  <h3>{pathway}</h3>
                  <p>Remote-ready skills can open doors across borders.</p>
                </article>
              ))}
            </div>
            <div className="section-note">
              <Sparkles aria-hidden="true" />
              <span>
                This website currently presents opportunity areas only; no live roles or application
                submissions are listed here yet.
              </span>
            </div>
            <div className="opportunity-cta">
              <Link to="/opportunities" className="action-link button-primary">
                Explore opportunity areas <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="section shell" id="how-it-works" aria-labelledby="process-title">
          <div className="section-heading">
            <p className="eyebrow">A structured approach</p>
            <h2 id="process-title">A clearer path from skills to opportunity.</h2>
            <p>
              When opportunities are open, the intended journey is designed to help candidates
              understand the role, demonstrate their skills, and move through a considered review.
            </p>
          </div>
          <div className="process-grid">
            {process.map(({ title, text }, index) => (
              <article className="process-step" key={title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="section-note">
            <Check aria-hidden="true" />
            <span>
              Candidate sign-in is available. This website does not currently collect applications
              or save candidate progress.
            </span>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="shell about-grid">
            <div className="about-copy">
              <p className="eyebrow about-label">About Nexus Digital</p>
              <h2 id="about-title">Talent has no borders.</h2>
              <p>
                Nexus Digital is built around a simple belief: capable Kenyan professionals should
                be able to explore international remote opportunities through a credible,
                skills-focused process.
              </p>
            </div>
            <div className="about-points">
              <div className="about-point">
                <Check aria-hidden="true" />
                <span>Professional development and international career exposure.</span>
              </div>
              <div className="about-point">
                <Check aria-hidden="true" />
                <span>Role-relevant assessments that give candidates room to demonstrate capability.</span>
              </div>
              <div className="about-point">
                <Check aria-hidden="true" />
                <span>Clear communication without promising that every applicant will be hired.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section affiliate-section" id="affiliate" aria-labelledby="affiliate-title">
          <div className="shell affiliate-panel">
            <div className="affiliate-copy">
              <p className="eyebrow">Affiliate programme</p>
              <h2 id="affiliate-title">Help opportunity find more talent.</h2>
              <p>
                Interested in sharing Nexus Digital with your community? Contact our team to learn
                about the affiliate programme. Programme terms and referral details will be shared
                directly; no commission or earnings are promised on this page.
              </p>
            </div>
            <Link to="/" hash="contact" className="action-link button-secondary">
              Get in touch <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="contact-section shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Questions about the process?</h2>
              <p>
                Reach out to Nexus Digital for questions about opportunities, the fee, or the
                affiliate programme.
              </p>
            </div>
            <span className="action-link button-secondary" aria-label="Contact details pending">
              Contact details pending
            </span>
          </div>
        </section>

        <FeeNotice />
      </main>
      <SiteFooter />
    </>
  );
}