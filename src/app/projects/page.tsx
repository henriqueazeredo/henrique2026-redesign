import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${SITE.name}`,
  description: `Selected case studies by ${SITE.name} — across web, product, and brand.`,
};

export default function ProjectsPage() {
  return (
    <main className="qb-works">
      <header className="qb-works__intro">
        <h1 className="qb-works__title">Selected work</h1>
        <p className="qb-works__lede">
          Work I designed, shaped, and shipped. Different scales, different kinds
          of problems — across web, product, and brand.
        </p>
      </header>

      <section className="qb-works__grid" aria-label="Case studies">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="qb-work"
          >
            <div className="qb-work__media">
              <img
                src={project.cover}
                alt={`${project.title} preview`}
                className="qb-work__img"
              />
            </div>
            <div className="qb-work__meta">
              <b>{project.title}</b>
              <em>{project.year}</em>
              <span className="qb-work__role">{project.discipline}</span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
