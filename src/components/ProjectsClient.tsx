"use client";

import Link from "next/link";
import { useState } from "react";
import { Project, Shot } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";

interface ProjectsClientProps {
  projects: Project[];
  shots: Shot[];
}

type Filter = "all" | "projects" | "shots";

export function ProjectsClient({ projects, shots }: ProjectsClientProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const showProjects = filter === "all" || filter === "projects";
  const showShots = filter === "all" || filter === "shots";

  return (
    <main className="qb-works">
      {/* Split intro header matching quentinbrivet.fr/work/ */}
      <header className="qb-works__intro">
        <div>
          <h1 className="qb-works__title">Selected work</h1>
          <div className="filter-bar" role="tablist" aria-label="Filter portfolio work" style={{ marginTop: 18 }}>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`filter-btn${filter === "all" ? " is-active" : ""}`}
              onClick={() => setFilter("all")}
            >
              <span>All</span>
              <span className="filter-btn__count">
                {projects.length + shots.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "projects"}
              className={`filter-btn${filter === "projects" ? " is-active" : ""}`}
              onClick={() => setFilter("projects")}
            >
              <span>Case Studies</span>
              <span className="filter-btn__count">{projects.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "shots"}
              className={`filter-btn${filter === "shots" ? " is-active" : ""}`}
              onClick={() => setFilter("shots")}
            >
              <span>Shots</span>
              <span className="filter-btn__count">{shots.length}</span>
            </button>
          </div>
        </div>
        <p className="qb-works__lede">
          Work I designed, shaped, and shipped. Different scales, different kinds of problems — across web, product, and brand.
        </p>
      </header>

      {showProjects && (
        <section className="qb-works__grid" aria-label="Case studies">
          {projects.map((project) => (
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
      )}

      {showShots && (
        <section style={{ marginTop: showProjects ? 84 : 0 }} aria-label="Visual shots">
          <div className="subsection-bar">
            <div className="subsection-bar__title">
              <span>Visual Shots</span>
              <span className="serif" style={{ fontSize: 15, color: "var(--ink-secondary)" }}>
                Explorations &amp; Archive
              </span>
            </div>
            <span className="subsection-bar__meta">
              {shots.length} frames · click to inspect
            </span>
          </div>

          <div className="shots-grid">
            {shots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                className="shot-card"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${shot.title}`}
              >
                <div className="shot-card__media">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="shot-card__img"
                  />
                </div>
                <div className="shot-card__meta">
                  <span className="shot-card__title">
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        color: "var(--ink-muted)",
                        marginRight: 7,
                      }}
                    >
                      {shot.index}
                    </span>
                    {shot.title}
                  </span>
                  <span className="shot-card__category">{shot.category}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <Lightbox
        shots={shots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </main>
  );
}
