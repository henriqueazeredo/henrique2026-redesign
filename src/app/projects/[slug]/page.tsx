import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SITE } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: SITE.name };

  return {
    title: `${project.title} — ${SITE.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  // Pair middle gallery images into Kura-style 2-up split grids when there are enough frames
  const firstFrame = project.gallery[0];
  const splitPair =
    project.gallery.length >= 3 ? project.gallery.slice(1, 3) : [];
  const restFrames =
    project.gallery.length >= 3
      ? project.gallery.slice(3)
      : project.gallery.slice(1);

  return (
    <main className="kura-page">
      {/* Kura-style fixed close button returning to /projects */}
      <Link
        href="/projects"
        className="kura-close"
        aria-label="Back to projects"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
        <span className="kura-close__tip" aria-hidden="true">
          Back to projects
        </span>
      </Link>

      {/* HERO */}
      <header className="kura-hero">
        <div className="kura-hero__head">
          <div className="kura-hero__top-row">
            <span className="kura-tag">
              <img
                src={project.logo ?? project.cover}
                alt=""
                className="kura-tag__icon"
                width={20}
                height={20}
              />
              <span>{project.title}</span>
            </span>
          </div>
          <h1 className="kura-title">{project.shortDescription}</h1>
        </div>

        <p className="kura-lede">{project.overview[0]}</p>

        <dl className="kura-facts">
          <div className="kura-fact">
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className="kura-fact">
            <dt>Team</dt>
            <dd>{project.team}</dd>
          </div>
          <div className="kura-fact">
            <dt>Year</dt>
            <dd className="kura-num">{project.year}</dd>
          </div>
          <div className="kura-fact">
            <dt>Discipline</dt>
            <dd>{project.discipline}</dd>
          </div>
        </dl>
      </header>

      {/* HERO COVER */}
      <div className="kura-cover">
        <img src={project.cover} alt={`${project.title} cover`} />
      </div>

      {/* EDITORIAL BODY */}
      <article className="kura-body">
        {/* 1. CONTEXT */}
        <section className="kura-section">
          <div className="kura-text kura-text--lead">
            <div className="kura-chapter">
              <span className="kura-chapter__eyebrow">Context</span>
              <h2 className="kura-chapter__title">
                About {project.title}
              </h2>
            </div>
            {project.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* 2. PROBLEM (Kura gray callout card) */}
        {project.problem && (
          <section className="kura-section">
            <div className="kura-text kura-text--lead">
              <div className="kura-chapter">
                <span className="kura-chapter__eyebrow">Problem</span>
                <h2 className="kura-chapter__title">
                  The challenge we set out to solve
                </h2>
              </div>
              <div className="kura-quote">
                <p>{project.problem}</p>
              </div>
            </div>
          </section>
        )}

        {/* 3. SOLUTION / VISUALS */}
        <section className="kura-section">
          {project.outcome && (
            <div className="kura-text kura-text--lead">
              <div className="kura-chapter">
                <span className="kura-chapter__eyebrow">Outcome</span>
                <h2 className="kura-chapter__title">
                  Design direction &amp; result
                </h2>
              </div>
              <p>{project.outcome}</p>
            </div>
          )}

          {firstFrame && (
            <figure className="kura-asset">
              <div className="kura-asset__frame">
                <img src={firstFrame} alt={`${project.title} screen 1`} />
              </div>
            </figure>
          )}

          {splitPair.length === 2 && (
            <figure className="kura-asset">
              <div className="kura-asset__grid">
                {splitPair.map((src, idx) => (
                  <div key={src} className="kura-asset__cell">
                    <img
                      src={src}
                      alt={`${project.title} detail ${idx + 2}`}
                    />
                  </div>
                ))}
              </div>
            </figure>
          )}

          {restFrames.map((src, idx) => (
            <figure key={src} className="kura-asset">
              <div className="kura-asset__frame">
                <img
                  src={src}
                  alt={`${project.title} screen ${idx + (splitPair.length === 2 ? 4 : 2)}`}
                />
              </div>
            </figure>
          ))}
        </section>

        {/* 4. IMPACT LEDGER */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="kura-section">
            <div className="kura-text kura-text--lead">
              <div className="kura-chapter">
                <span className="kura-chapter__eyebrow">Impact</span>
                <h2 className="kura-chapter__title">Key takeaways</h2>
              </div>
              <ul className="kura-ledger">
                {project.highlights.map((item) => (
                  <li key={item.label}>
                    <b>{item.value}</b>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      {/* NEXT CASE STUDY CARD */}
      <nav className="kura-next-wrap" aria-label="Next case study">
        <span className="kura-next-wrap__label">Next case study</span>
        <Link href={`/projects/${nextProject.slug}`} className="qb-work kura-next">
          <div className="qb-work__media">
            <img
              src={nextProject.cover}
              alt={nextProject.title}
              className="qb-work__img"
            />
          </div>
          <div className="qb-work__meta">
            <b>{nextProject.title}</b>
            <em>{nextProject.year}</em>
            <span className="qb-work__role">{nextProject.discipline}</span>
          </div>
        </Link>
      </nav>
    </main>
  );
}
