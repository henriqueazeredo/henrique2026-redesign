import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PROJECTS, SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description: `Learn more about ${SITE.name}, a digital designer based in Porto, Portugal.`,
};

const TOOLKIT = [
  "Figma",
  "Framer",
  "Next.js",
  "After Effects",
  "Illustrator",
  "Photoshop",
  "Notion",
];

export default function AboutPage() {
  return (
    <main className="qb-about">
      {/* 1. INTRO (Asymmetric 165px / 1fr) */}
      <section className="qb-about__row">
        <div className="qb-about__label">
          <img
            src={SITE.avatar}
            alt={SITE.name}
            className="qb-about__avatar"
            width={64}
            height={64}
          />
        </div>
        <div className="qb-about__content">
          <span className="qb-about__pill">About</span>
          <h1 className="qb-about__headline">
            Digital Designer —{" "}
            <span className="serif">Web, Product &amp; Brand Systems.</span>
          </h1>
          <div className="qb-about__prose">
            <p>
              I’m Henrique Azeredo, a digital designer based in Porto, Portugal.
              I work at the intersection of product design, web experiences, and
              visual identity — turning complex problems into clear, memorable
              interfaces.
            </p>
            <p>
              Whether shaping an end-to-end mobile app like SnapMeal, rethinking
              retail storytelling for Pingo Doce, building a scalable identity
              system for Arqolo, or designing conversion-focused landing pages
              like Dotmoovs, my focus stays the same: clarity, craft, and
              purposeful detail.
            </p>
          </div>
          <div className="qb-about__cta">
            <CopyEmailButton className="btn-primary" label={SITE.email} />
            <a href={`mailto:${SITE.email}`} className="btn-secondary">
              Send Email →
            </a>
          </div>
        </div>
      </section>

      {/* 2. NOW */}
      <section className="qb-about__row">
        <div className="qb-about__label">Now</div>
        <div className="qb-about__content">
          <div className="qb-now-card">
            <div className="qb-now-card__top">
              <span className="qb-now-card__title">Available for select projects</span>
              <span className="qb-now-card__meta">{SITE.location}</span>
            </div>
            <p className="qb-now-card__text">
              Currently focused on digital product design, brand systems, and
              building interactive web experiences from Porto.
            </p>
          </div>
        </div>
      </section>

      {/* 3. TOOLKIT */}
      <section className="qb-about__row">
        <div className="qb-about__label">My toolkit</div>
        <div className="qb-about__content">
          <div className="qb-toolkit">
            {TOOLKIT.map((tool) => (
              <span key={tool} className="qb-toolkit__chip">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK (Experience-style horizontal rows with 1px rule) */}
      <section className="qb-about__row">
        <div className="qb-about__label">Selected work</div>
        <div className="qb-about__content">
          <div className="qb-exp-list">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="qb-exp-item"
              >
                <div className="qb-exp-item__head">
                  <span className="qb-exp-item__title">{project.title}</span>
                  <span className="qb-exp-item__line" aria-hidden="true" />
                  <span className="qb-exp-item__year">{project.year}</span>
                </div>
                <div className="qb-exp-item__role">{project.discipline}</div>
                <p className="qb-exp-item__desc">{project.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CAPABILITIES */}
      <section className="qb-about__row">
        <div className="qb-about__label">Capabilities</div>
        <div className="qb-about__content">
          <div className="qb-cap-grid">
            <div>
              <h2 className="qb-cap__title">Digital Design</h2>
              <ul className="qb-cap__list">
                <li>Websites &amp; Landing Pages</li>
                <li>Interactive Portfolios</li>
                <li>Design Systems</li>
              </ul>
            </div>
            <div>
              <h2 className="qb-cap__title">Product &amp; UX/UI</h2>
              <ul className="qb-cap__list">
                <li>Mobile Applications</li>
                <li>User Research &amp; Flows</li>
                <li>Prototyping</li>
              </ul>
            </div>
            <div>
              <h2 className="qb-cap__title">Brand &amp; Visual</h2>
              <ul className="qb-cap__list">
                <li>Visual Identity</li>
                <li>Art Direction</li>
                <li>Design Strategy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
