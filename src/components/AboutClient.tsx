"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";
import { PadelScrollRally } from "./PadelScrollRally";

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

const EDUCATION = [
  {
    icon: "/images/education/edit.png",
    school: "EDIT. - Disruptive Digital Education",
    degree: "Postgraduate Specialization in UX/UI Design",
    years: "Oct 2024 – Feb 2025",
  },
  {
    icon: "/images/education/istec.png",
    school: "ISTEC",
    degree: "Bachelor's Degree in Multimedia Engineering",
    years: "Oct 2017 – Dec 2020",
  },
  {
    icon: "/images/education/istec.png",
    school: "ISTEC",
    degree: "CTeSP in Development of Multimedia Products",
    years: "Oct 2015 – Jul 2017",
  },
];

const EXPERIENCE = [
  {
    icon: "/images/experience/dopastudio.png",
    company: "Dopa Studio",
    role: "Product, Web & UX/UI Designer",
    years: "Feb 2026 – Present",
    location: "Paredes, Portugal",
    highlights: [
      "Designed responsive web platforms, landing pages, and digital product experiences, translating requirements into wireframes, UX audits, component libraries, and high-fidelity UI in Figma, Figma Make, and Claude Code.",
      "Collaborated closely with developers and marketing teams to evolve the studio's design system, streamline developer handoff, and improve usability across client launches.",
    ],
  },
  {
    icon: "/images/experience/cesae.png",
    company: "CESAE / ISTEC",
    role: "3D Instructor",
    years: "Jan 2023 – Dec 2025",
    location: "Porto, Portugal",
    highlights: [
      "Taught 3D modeling, digital sculpting, animation, and real-time rendering workflows through hands-on instruction, helping students build technical precision, structured problem-solving, and clear visual communication across multimedia projects.",
      "Integrated storyboarding, research methods, and structured ideation frameworks to guide narrative-driven multimedia work.",
    ],
  },
  {
    icon: "/images/experience/digitalspirit.png",
    company: "Digital Spirit",
    role: "Web & UX/UI Designer",
    years: "Jan 2020 – Aug 2022",
    location: "Portugal",
    highlights: [
      "Designed and optimized e-commerce platforms using UX/UI best practices to streamline navigation, checkout flows, and user journeys.",
      "Created wireframes, style guides, interactive prototypes, and cross-platform brand guidelines to support smooth developer handoff and visual consistency.",
    ],
  },
  {
    icon: "/images/experience/self-employed.png",
    company: "Self-Employed",
    role: "Visual & Brand Designer (Freelance)",
    years: "Nov 2017 – Dec 2023",
    location: "Remote",
    highlights: [
      "Delivered brand identities, custom 3D artwork, album and single cover art, motion graphics, and digital visual systems for international artists and independent brands across web and print.",
    ],
  },
  {
    icon: "/images/experience/covetgroup.png",
    company: "Covet Group",
    role: "Graphic Designer",
    years: "Jan 2017 – Nov 2017",
    location: "Portugal",
    highlights: [
      "Produced multi-channel campaign visuals, newsletters, and international trade fair assets, collaborating with marketing teams to maintain cohesive brand presentation across physical and digital touchpoints.",
    ],
  },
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
      <PadelScrollRally />
      <div className="qb2-about">
        {/* A. INTRO (Quentin Brivet hero layout from reference image, light mode) */}
        <section className="qb2-intro">
          <div className="qb2-intro__spacer" aria-hidden="true" />
          <div className="qb2-col">
            <img
              src={SITE.avatar}
              alt={SITE.name}
              className="qb2-avatar qb2-avatar--lg"
              width={48}
              height={48}
            />

            <h1 className="qb2-name-row">
              <span>I’m</span>
              <span className="qb2-select-box">
                <span>{SITE.name}</span>
                <i className="qb2-handle qb2-handle--tl" aria-hidden="true" />
                <i className="qb2-handle qb2-handle--tr" aria-hidden="true" />
                <i className="qb2-handle qb2-handle--bl" aria-hidden="true" />
                <i className="qb2-handle qb2-handle--br" aria-hidden="true" />
              </span>
            </h1>

            <div className="qb2-currently">
              <span>Currently at</span>
              <span className="qb2-currently__pill">
                <img
                  src="/images/experience/dopastudio.png"
                  alt=""
                  className="qb2-currently__logo"
                  width={16}
                  height={16}
                />
                <span>Dopa Studio</span>
              </span>
            </div>

            <p className="qb2-hero-claim">
              I design products, websites
              <br />
              and brand systems.
            </p>

            <p className="qb2-lede">
              Digital designer based in Porto, Portugal. Working across product
              design, web experiences, and visual identity.
            </p>
            <p className="qb2-lede">
              From end-to-end apps like SnapMeal to brand systems like Arqolo
              and retail strategy for Pingo Doce.
            </p>

            <div className="qb2-hero-actions">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="qb2-btn qb2-btn--light"
              >
                {copied ? "Copied ✓" : "Get in touch"}
              </button>
              <Link href="/projects" className="qb2-btn qb2-btn--blue">
                Projects
              </Link>
            </div>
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

        {/* D. EXPERIENCE (Quentin Experience row anatomy) */}
        <section className="qb2-row">
          <h2 className="qb2-label">Experience</h2>
          <div className="qb2-col">
            <ol className="qb2-xp">
              {EXPERIENCE.map((item) => (
                <li key={`${item.company}-${item.years}`} className="qb2-xp__item">
                  <img
                    src={item.icon}
                    alt={`${item.company} logo`}
                    className="qb2-xp__logo qb2-xp__logo--contain"
                    width={24}
                    height={24}
                  />
                  <span className="qb2-xp__co">{item.company}</span>
                  <i className="qb2-xp__line" aria-hidden="true" />
                  <span className="qb2-xp__years">{item.years}</span>
                  <span className="qb2-xp__role">
                    {item.role} · {item.location}
                  </span>
                  <div className="qb2-xp__body">
                    {item.highlights.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* E. EDUCATION (Quentin 2-track compact Experience row anatomy) */}
        <section className="qb2-row">
          <h2 className="qb2-label">Education</h2>
          <div className="qb2-col">
            <ol className="qb2-xp">
              {EDUCATION.map((item) => (
                <li key={item.degree} className="qb2-xp__item qb2-edu__item">
                  <img
                    src={item.icon}
                    alt={`${item.school} logo`}
                    className="qb2-xp__logo qb2-edu__logo-img"
                    width={24}
                    height={24}
                  />
                  <span className="qb2-xp__co">{item.school}</span>
                  <i className="qb2-xp__line" aria-hidden="true" />
                  <span className="qb2-xp__years">{item.years}</span>
                  <span className="qb2-xp__role">{item.degree}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* F. CAPABILITIES */}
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
