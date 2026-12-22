"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Project, Shot, SITE } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";

interface HomeClientProps {
  projects: Project[];
  shots: Shot[];
}

type Filter = "all" | "projects" | "shots";

interface FloatingTileConfig {
  id: string;
  src: string;
  title: string;
  meta: string;
  href?: string;
  shotIndex?: number;
  style: React.CSSProperties;
  depth: number;
  outer?: boolean;
}

export function HomeClient({ projects, shots }: HomeClientProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const floatingTiles = useMemo<FloatingTileConfig[]>(
    () => [
      {
        id: "f-snapmeal",
        src: projects[0].cover,
        title: "SnapMeal",
        meta: "Case Study",
        href: `/projects/${projects[0].slug}`,
        style: { top: "14%", left: "3%", width: "160px", aspectRatio: "4 / 5", zIndex: 3 },
        depth: 22,
      },
      {
        id: "f-arqolo",
        src: projects[2].cover,
        title: "Arqolo",
        meta: "Case Study",
        href: `/projects/${projects[2].slug}`,
        style: { top: "14%", right: "3.5%", width: "205px", aspectRatio: "4 / 3", zIndex: 3 },
        depth: -20,
      },
      {
        id: "f-pingodoce",
        src: projects[1].cover,
        title: "Pingo Doce",
        meta: "Case Study",
        href: `/projects/${projects[1].slug}`,
        style: { bottom: "11%", right: "4%", width: "156px", aspectRatio: "4 / 5", zIndex: 3 },
        depth: 24,
      },
      {
        id: "f-dotmoovs",
        src: projects[3].cover,
        title: "Dotmoovs",
        meta: "Case Study",
        href: `/projects/${projects[3].slug}`,
        style: { bottom: "12%", left: "3.5%", width: "204px", aspectRatio: "4 / 3", zIndex: 3 },
        depth: -22,
      },
      {
        id: "f-shot-1",
        src: shots[0].src,
        title: shots[0].title,
        meta: "Shot #01",
        shotIndex: 0,
        style: { top: "48%", left: "2.5%", width: "132px", aspectRatio: "3 / 2", zIndex: 2 },
        depth: 14,
        outer: true,
      },
      {
        id: "f-shot-2",
        src: shots[1].src,
        title: shots[1].title,
        meta: "Shot #02",
        shotIndex: 1,
        style: { top: "44%", right: "2.5%", width: "136px", aspectRatio: "3 / 2", zIndex: 2 },
        depth: -16,
        outer: true,
      },
      {
        id: "f-shot-3",
        src: shots[7].src,
        title: shots[7].title,
        meta: "Shot #08",
        shotIndex: 7,
        style: { top: "10%", left: "19%", width: "128px", aspectRatio: "3 / 2", zIndex: 2 },
        depth: 16,
        outer: true,
      },
      {
        id: "f-shot-4",
        src: shots[14].src,
        title: shots[14].title,
        meta: "Shot #15",
        shotIndex: 14,
        style: { bottom: "8%", right: "19%", width: "132px", aspectRatio: "3 / 2", zIndex: 2 },
        depth: -14,
        outer: true,
      },
    ],
    [projects, shots]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x, y });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const showProjects = filter === "all" || filter === "projects";
  const showShots = filter === "all" || filter === "shots";

  return (
    <main>
      {/* 1. GIONATAN-INSPIRED CREATIVE SPACE HERO */}
      <section
        className="creative-space"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="Creative Space"
      >
        <div className="creative-space__constellation">
          {floatingTiles.map((tile) => {
            const tx = (parallax.x * tile.depth).toFixed(1);
            const ty = (parallax.y * tile.depth).toFixed(1);
            const transformStyle = {
              ...tile.style,
              transform: `translate3d(${tx}px, ${ty}px, 0)`,
            };
            const cls = `float-tile${tile.outer ? " float-tile--outer" : ""}`;

            if (tile.href) {
              return (
                <Link
                  key={tile.id}
                  href={tile.href}
                  className={cls}
                  style={transformStyle}
                >
                  <img src={tile.src} alt={tile.title} />
                  <div className="float-tile__caption">
                    <span>{tile.title}</span>
                    <span className="serif">{tile.meta}</span>
                  </div>
                </Link>
              );
            }

            return (
              <button
                key={tile.id}
                type="button"
                className={cls}
                style={transformStyle}
                onClick={() =>
                  typeof tile.shotIndex === "number" &&
                  setLightboxIndex(tile.shotIndex)
                }
              >
                <img src={tile.src} alt={tile.title} />
                <div className="float-tile__caption">
                  <span>{tile.title}</span>
                  <span className="mono" style={{ fontSize: 9.5, color: "var(--ink-muted)" }}>
                    {tile.meta}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="creative-space__center">
          <p className="creative-space__eyebrow">
            {SITE.name} · {SITE.location}
          </p>
          <h1 className="creative-space__title">
            Designer on the web building{" "}
            <span className="serif">websites and apps.</span>
          </h1>
          <p className="creative-space__subtitle">
            Digital Designer focused on clean interfaces, product craft, and brand systems — explore {projects.length} selected case studies and {shots.length} visual shots below.
          </p>
          <div className="creative-space__actions">
            <a href="#work" className="btn-primary">
              Explore Work
              <span aria-hidden="true">↓</span>
            </a>
            <Link href="/about" className="btn-secondary">
              About &amp; Contact
            </Link>
          </div>
        </div>

        <a href="#work" className="scroll-hint">
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      {/* 2. SELECTED PROJECTS + SHOTS GALLERY */}
      <section id="work" className="gallery-section">
        <div className="section-header">
          <h2 className="section-heading">
            A Curated Selection of{" "}
            <span className="serif">Projects and Visual Shots</span>
          </h2>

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
                      <h3 className="project-card__title">{project.title}</h3>
                      <span className="project-card__discipline">
                        {project.discipline}
                      </span>
                    </div>
                    <p className="project-card__desc">
                      {project.shortDescription}
                    </p>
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
      </section>

      <Lightbox
        shots={shots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </main>
  );
}
