import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { FeeNotice, SiteFooter, SiteHeader } from "@/components/site-shell";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "Opportunity Areas | Nexus Digital" },
      {
        name: "description",
        content: "Explore the remote career areas Nexus Digital focuses on for Kenyan talent.",
      },
      { property: "og:title", content: "Opportunity Areas | Nexus Digital" },
      {
        property: "og:description",
        content: "Explore remote career pathways for Kenyan talent with Nexus Digital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OpportunitiesPage,
});

const areas = [
  {
    number: "01",
    title: "Customer experience",
    description: "Communication, support, and service skills for distributed teams.",
    skills: ["Communication", "Problem solving", "Customer care"],
  },
  {
    number: "02",
    title: "Operations & coordination",
    description: "Organized, detail-focused work that helps teams move smoothly.",
    skills: ["Coordination", "Planning", "Attention to detail"],
  },
  {
    number: "03",
    title: "Digital & creative",
    description: "Digital production and creative support for global teams.",
    skills: ["Digital tools", "Creative thinking", "Adaptability"],
  },
  {
    number: "04",
    title: "Technology & data",
    description: "Technical and analytical strengths applied to remote work.",
    skills: ["Analysis", "Technical fluency", "Continuous learning"],
  },
];

function OpportunitiesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="opportunity-hero">
          <div className="shell">
            <p className="eyebrow">Nexus Digital opportunities</p>
            <h1>Find a path that takes your skills further.</h1>
            <p>
              Nexus Digital focuses on remote career opportunities connected to leading US
              companies, with a skills-based approach for Kenyan graduates and early-career
              professionals.
            </p>
            <div className="opportunity-tags" aria-label="Opportunity focus">
              <span className="opportunity-tag">Remote-first</span>
              <span className="opportunity-tag">Kenyan talent</span>
              <span className="opportunity-tag">Skills-based</span>
            </div>
            <div className="opportunity-listing-note">
              These categories are illustrative focus areas, not confirmed vacancies. No live roles
              or application submissions are listed on this website yet.
            </div>
            <div className="opportunity-cta">
              <Link to="/" hash="how-it-works" className="action-link button-primary">
                See how the process works <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/" hash="fee" className="action-link button-secondary">
                Processing fee details
              </Link>
            </div>
          </div>
        </section>

        <section className="section shell" aria-labelledby="areas-title">
          <div className="section-heading">
            <p className="eyebrow">Areas of focus</p>
            <h2 id="areas-title">Where transferable skills can take you.</h2>
            <p>
              The areas below are examples of the kinds of remote work Nexus Digital may focus on.
              They are not active job listings, and specific openings will be shared when confirmed.
            </p>
          </div>
          <div className="pathway-grid">
            {areas.map((area) => (
              <article className="pathway-card" key={area.number}>
                <span className="pathway-index">AREA {area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="opportunity-tags" aria-label={`${area.title} skills`}>
                  {area.skills.map((skill) => (
                    <span className="opportunity-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <FeeNotice />
      </main>
      <SiteFooter />
    </>
  );
}