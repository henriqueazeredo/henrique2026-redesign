"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROJECTS, SITE } from "@/data/portfolio";

interface ToolItem {
  name: string;
  abbr: string;
  bg: string;
  fg: string;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const TOOLKIT: ToolItem[] = [
  { name: "Figma", abbr: "Fg", bg: "#1e1e1e", fg: "#ffffff", x: -168, y: -12, r: -14, delay: 0 },
  { name: "Framer", abbr: "Fr", bg: "#0055ff", fg: "#ffffff", x: -112, y: -28, r: -9, delay: 30 },
  { name: "Next.js", abbr: "Nx", bg: "#0d0d0d", fg: "#ffffff", x: -56, y: -40, r: -4, delay: 60 },
  { name: "After Effects", abbr: "Ae", bg: "#00005b", fg: "#9999ff", x: 0, y: -46, r: 0, delay: 90 },
  { name: "Illustrator", abbr: "Ai", bg: "#330000", fg: "#ff9a00", x: 56, y: -40, r: 4, delay: 120 },
  { name: "Photoshop", abbr: "Ps", bg: "#001e36", fg: "#31a8ff", x: 112, y: -28, r: 9, delay: 150 },
  { name: "Notion", abbr: "N", bg: "#ffffff", fg: "#0d0d0d", x: 168, y: -12, r: 14, delay: 180 },
];

export function AboutClient() {
  const [time, setTime] = useState<string>("--:--");
  const [copied, setCopied] = useState(false);
  const [folderOpen, setFolderOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("pt-PT", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: SITE.timezone,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("22:20");
      }
    };

    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <main className="qb2-page">
      <div className="qb2-about">
        {/* A. INTRO (165px empty spacer + 400px right column dead-center) */}
        <section className="qb2-intro">
          <div className="qb2-intro__spacer" aria-hidden="true" />
          <div className="qb2-col">
            <img
              src={SITE.avatar}
              alt={SITE.name}
              className="qb2-avatar"
              width={40}
              height={40}
            />
            <h1 className="qb2-chip">About</h1>
            <p className="qb2-claim">
              Digital Designer{" "}
              <span
                className="qb2-hdash"
                tabIndex={0}
                data-tip="Human double dash"
              >
                —
              </span>{" "}
              Web &amp; Product.
            </p>
            <p className="qb2-lede">
              I’m Henrique Azeredo, a digital designer based in Porto, Portugal.
              I work at the intersection of product design, web experiences, and
              visual identity — turning complex problems into clear, memorable
              interfaces.
            </p>
            <p className="qb2-lede">
              Whether shaping an end-to-end mobile app like SnapMeal, rethinking
              retail storytelling for Pingo Doce, building a scalable identity
              system for Arqolo, or designing conversion-focused landing pages
              like Dotmoovs, my focus stays the same: clarity, craft, and
              purposeful detail.
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="qb2-glossy-email"
            >
              {copied ? "Copied to clipboard" : SITE.email}
            </button>
          </div>
        </section>

        {/* B. NOW */}
        <section className="qb2-row">
          <h2 className="qb2-label">Now</h2>
          <div className="qb2-col">
            <div className="qb2-now-card">
              <div className="qb2-now-head">
                <div className="qb2-now-who">
                  <img
                    src={SITE.avatar}
                    alt={SITE.name}
                    width={28}
                    height={28}
                  />
                  <span className="qb2-now-dot" aria-hidden="true" />
                </div>
                <div className="qb2-now-state">
                  <b>Available</b>
                  <span>Open to select projects</span>
                </div>
                <time className="qb2-now-clock">{time}</time>
              </div>
              <div className="qb2-now-body">
                <p className="qb2-now-where">
                  <b>Based in Porto</b>, Portugal
                </p>
                <p className="qb2-now-sub">
                  Product design, web experiences, and brand systems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* C. MY TOOLKIT (Interactive macOS-style blue 3D folder) */}
        <section className="qb2-row qb2-row--toolkit">
          <h2 className="qb2-label">My toolkit</h2>
          <div className="qb2-col">
            <div
              className={`qb2-folder${folderOpen ? " is-open" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="Toggle toolkit folder"
              aria-expanded={folderOpen}
              onClick={() => setFolderOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFolderOpen((v) => !v);
                }
              }}
            >
              <div className="qb2-folder__back" aria-hidden="true" />
              <div className="qb2-folder__items">
                {TOOLKIT.map((tool, i) => (
                  <figure
                    key={tool.name}
                    className={`qb2-folder__item${i % 2 === 1 ? " is-alt" : ""}`}
                    style={
                      {
                        "--x": `${tool.x}px`,
                        "--y": `${tool.y}px`,
                        "--r": `${tool.r}deg`,
                        "--d": `${tool.delay}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className="qb2-tool-icon"
                      style={{ background: tool.bg, color: tool.fg }}
                    >
                      {tool.abbr}
                    </div>
                    <figcaption>{tool.name}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="qb2-folder__front">
                <span className="qb2-folder__name">Toolkit</span>
                <span className="qb2-folder__count">
                  {TOOLKIT.length} items
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* D. SELECTED WORK (Quentin Experience row anatomy) */}
        <section className="qb2-row">
          <h2 className="qb2-label">Selected work</h2>
          <div className="qb2-col">
            <ol className="qb2-xp">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="qb2-xp__item"
                  >
                    <img
                      src={project.cover}
                      alt=""
                      className="qb2-xp__logo"
                      width={24}
                      height={24}
                    />
                    <span className="qb2-xp__co">{project.title}</span>
                    <i className="qb2-xp__line" aria-hidden="true" />
                    <span className="qb2-xp__years">{project.year}</span>
                    <span className="qb2-xp__role">{project.discipline}</span>
                    <p className="qb2-xp__body">{project.shortDescription}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* E. CAPABILITIES */}
        <section className="qb2-row">
          <h2 className="qb2-label">Capabilities</h2>
          <div className="qb2-col">
            <div className="qb2-caps">
              <div>
                <h3 className="qb2-cap__title">Digital Design</h3>
                <p className="qb2-cap__desc">
                  Websites, landing pages, interactive portfolios, and design
                  systems.
                </p>
              </div>
              <div>
                <h3 className="qb2-cap__title">Product &amp; UX/UI</h3>
                <p className="qb2-cap__desc">
                  Mobile applications, user flows, prototyping, and visual
                  direction.
                </p>
              </div>
              <div>
                <h3 className="qb2-cap__title">Brand &amp; Visual</h3>
                <p className="qb2-cap__desc">
                  Visual identity, art direction, typography, and design
                  strategy.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
