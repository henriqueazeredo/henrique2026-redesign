"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";
import { PlayableCollage } from "./PlayableCollage";
import { BioPeekLink } from "./BioPeekLink";

interface ToolItem {
  name: string;
  icon: string;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const TOOLKIT: ToolItem[] = [
  { name: "Figma", icon: "/images/toolkit/figma.png", x: -172, y: -104, r: -12, delay: 0 },
  { name: "Notion", icon: "/images/toolkit/notion.png", x: -210, y: 0, r: -6, delay: 40 },
  { name: "Creative Cloud", icon: "/images/toolkit/creative-cloud.png", x: -172, y: 104, r: -10, delay: 80 },
  { name: "Claude", icon: "/images/toolkit/claude.png", x: 166, y: -136, r: 10, delay: 120 },
  { name: "Gemini", icon: "/images/toolkit/gemini.png", x: 212, y: -45, r: 8, delay: 160 },
  { name: "ChatGPT", icon: "/images/toolkit/chatgpt.png", x: 212, y: 46, r: 6, delay: 200 },
  { name: "Vercel", icon: "/images/toolkit/vercel.png", x: 166, y: 136, r: -8, delay: 240 },
];

const EDUCATION = [
  {
    icon: "/images/education/edit.png",
    school: "EDIT.",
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
    highlights: [
      "Designing responsive web platforms, digital products, and the studio’s design system in Figma, Figma Make, and Claude Code.",
    ],
  },
  {
    icon: "/images/experience/cesae.png",
    company: "CESAE / ISTEC",
    role: "3D Instructor",
    years: "Jan 2023 – Dec 2025",
    highlights: [
      "Taught 3D modeling, sculpting, animation, and real-time rendering through hands-on, narrative-driven multimedia projects.",
    ],
  },
  {
    icon: "/images/experience/digitalspirit.png",
    company: "Digital Spirit",
    role: "Web & UX/UI Designer",
    years: "Jan 2020 – Aug 2022",
    highlights: [
      "Designed e-commerce platforms, interactive prototypes, and cross-platform brand guidelines to streamline checkout flows and developer handoff.",
    ],
  },
  {
    icon: "/images/experience/self-employed.png",
    company: "Self-Employed",
    role: "Visual & Brand Designer (Freelance)",
    years: "Nov 2017 – Dec 2023",
    highlights: [
      "Created brand identities, custom 3D artwork, cover art, and motion graphics for international artists and independent brands.",
    ],
  },
  {
    icon: "/images/experience/covetgroup.png",
    company: "Covet Group",
    role: "Graphic Designer",
    years: "Jan 2017 – Nov 2017",
    highlights: [
      "Produced multi-channel campaign visuals, newsletters, and trade fair assets across physical and digital touchpoints.",
    ],
  },
];

export function AboutClient() {
  const [folderOpen, setFolderOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "c") {
        void copyEmail();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [copyEmail]);

  return (
    <main className="qb2-page">
      <div className="qb2-about">
        {/* A. INTRO */}
        <section className="qb2-intro">
          <div className="qb2-col">
            <img
              src={SITE.avatar}
              alt={SITE.name}
              className="ks-avatar"
              width={48}
              height={48}
            />

            <h1 className="ks-name">{SITE.name}</h1>

            <p className="ks-bio">
              Currently Product, Web &amp; UX/UI Designer at{" "}
              <BioPeekLink
                href="https://www.dopastudio.pt/en"
                className="ks-inline-brand"
                mediaType="video"
                mediaSrc="https://stream.mux.com/Ig1ptM97o3i3oa1qbjbz02bGIImnEk3oiIUYgbvVy4iA/1080p.mp4"
                poster="https://image.mux.com/Ig1ptM97o3i3oa1qbjbz02bGIImnEk3oiIUYgbvVy4iA/thumbnail.webp?time=0"
                mediaAlt="Dopa Studio showreel preview"
                title="Dopa Studio"
                subtitle="Product, Web & UX/UI"
              >
                <img
                  src="/images/experience/dopastudio.png"
                  alt=""
                  width={15}
                  height={15}
                />
                <span>Dopa Studio</span>
              </BioPeekLink>
              , designing responsive web platforms, landing pages, and digital
              products while evolving the studio’s design system and
              streamlining developer handoff.
            </p>

            <p className="ks-bio">
              Previously 3D Instructor at{" "}
              <BioPeekLink
                href="https://cesaedigital.pt/fldrSite/default.aspx"
                className="ks-inline-brand"
                mediaSrc="/images/bio-preview/cesae-istec.jpg"
                mediaAlt="CESAE / ISTEC 3D modeling preview"
                title="CESAE / ISTEC"
                subtitle="3D Modeling & Animation"
              >
                <img
                  src="/images/experience/cesae.png"
                  alt=""
                  width={15}
                  height={15}
                />
                <span>CESAE / ISTEC</span>
              </BioPeekLink>{" "}
              and Web &amp; UX/UI Designer at Digital Spirit, plus end-to-end
              product and brand work across SnapMeal, Arqolo, and retail
              strategy for Pingo Doce.
            </p>

            <p className="ks-bio">
              Based in Porto, Portugal. Always curious about bridging design,
              3D, and AI-assisted code to ship thoughtful digital experiences.
            </p>

            <p className="ks-cta">
              <span>Press</span>
              <button
                type="button"
                onClick={copyEmail}
                className={`ks-kbd${copied ? " is-copied" : ""}`}
                aria-label="Copy email address"
              >
                {copied ? "✓" : "C"}
              </button>
              <span>{copied ? "email copied or" : "to copy my email or"}</span>
              <a
                href={`mailto:${SITE.email}`}
                className="ks-inline-link"
                title={SITE.email}
              >
                send me a message
              </a>
            </p>
          </div>
        </section>

        {/* C. MY TOOLKIT (Floating 3D character; hovering reveals orbiting 3D app icons) */}
        <section className="qb2-row qb2-row--toolkit">
          <h2 className="qb2-label">My toolkit</h2>
          <div className="qb2-col">
            <div
              className={`qb2-char-toolkit${folderOpen ? " is-open" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="Toggle toolkit apps around character"
              aria-expanded={folderOpen}
              onClick={() => setFolderOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFolderOpen((v) => !v);
                }
              }}
            >
              <div className="qb2-char-toolkit__items" aria-hidden={!folderOpen}>
                {TOOLKIT.map((tool) => (
                  <figure
                    key={tool.name}
                    className="qb2-char-toolkit__item"
                    style={
                      {
                        "--x": `${tool.x}px`,
                        "--y": `${tool.y}px`,
                        "--r": `${tool.r}deg`,
                        "--d": `${tool.delay}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="qb2-char-toolkit__icon"
                      width={64}
                      height={64}
                      draggable={false}
                    />
                    <figcaption>{tool.name}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="qb2-char-toolkit__stage">
                <img
                  src="/images/toolkit-character-default.png"
                  alt="3D character of Henrique Azeredo standing with arms crossed"
                  className="qb2-char-toolkit__figure qb2-char-toolkit__figure--default"
                  width={260}
                  height={260}
                  draggable={false}
                />
                <img
                  src="/images/toolkit-character-hover.png"
                  alt="3D character of Henrique Azeredo jumping"
                  className="qb2-char-toolkit__figure qb2-char-toolkit__figure--hover"
                  width={260}
                  height={260}
                  draggable={false}
                />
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
                  <span className="qb2-xp__role">{item.role}</span>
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

        {/* F. OFF THE CLOCK */}
        <section className="qb2-row">
          <h2 className="qb2-label">Off the clock</h2>
          <div className="qb2-col">
            <p className="qb2-offc__text">
              Outside work, I’m usually{" "}
              <span className="qb2-offc__word">playing padel</span> around
              Porto, going for a <span className="qb2-offc__word">run</span>,{" "}
              <span className="qb2-offc__word">cooking</span>,{" "}
              <span className="qb2-offc__word">listening to vinyl</span>, or{" "}
              <span className="qb2-offc__word">watching Formula 1</span>.
            </p>
          </div>
        </section>
      </div>

      {/* Interactive draggable collage canvas inspired by shedsgns.me */}
      <PlayableCollage />
    </main>
  );
}
