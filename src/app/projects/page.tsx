import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${SITE.name}`,
  description: `A curated selection of branding and digital product design projects by ${SITE.name}.`,
};

export default function ProjectsPage() {
  return (
    <main className="gallery-section" style={{ paddingTop: 148 }}>
      <div className="section-header">
        <p className="creative-space__eyebrow">Selected Work · 01 — 0{PROJECTS.length}</p>
        <h1 className="section-heading">
          A Curated Selection of{" "}
          <span className="serif">Branding and Digital Projects</span>
        </h1>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="project-card"
          >
            <div className="project-card__media">
              <img
                src={project.cover}
                alt={`${project.title} cover`}
                className="project-card__img"
              />
              <span className="project-card__index">{project.index}</span>
            </div>
            <div className="project-card__info">
              <div className="project-card__row">
                <h2 className="project-card__title">{project.title}</h2>
                <span className="project-card__discipline">
                  {project.discipline}
                </span>
              </div>
              <p className="project-card__desc">{project.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
