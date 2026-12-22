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
    <main className="gallery-section" style={{ paddingTop: 120 }}>
      <div className="section-header">
        <h1 className="section-heading">
          A Curated Selection of{" "}
          <span className="serif">Branding and Digital Projects</span>
        </h1>

        <div className="filter-bar" role="tablist" aria-label="Filter portfolio work">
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

      {showProjects && (
        <div>
          <div className="subsection-bar">
            <div className="subsection-bar__title">
              <span>Selected Case Studies</span>
              <span className="serif" style={{ fontSize: 15, color: "var(--ink-secondary)" }}>
                Featured Work
              </span>
            </div>
            <span className="subsection-bar__meta">01 — 0{projects.length}</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="project-card"
              >
                <div className="project-card__media">
                  <img
                    src={project.cover}
                    alt={`${project.title} cover preview`}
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
        </div>
      )}

      {showShots && (
        <div>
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
        </div>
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
