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

  return (
    <main className="case-study">
      <Link href="/#work" className="case-back">
        <span aria-hidden="true">←</span>
        <span>Back to Creative Space</span>
      </Link>

      <header className="case-hero">
        <div className="case-hero__top">
          <div>
            <p className="creative-space__eyebrow" style={{ marginBottom: 12 }}>
              Case Study {project.index} · {project.year}
            </p>
            <h1 className="case-title">
              {project.title}
            </h1>
            <p className="case-tagline">{project.shortDescription}</p>
          </div>

          <div className="case-meta-grid">
            <div>
              <div className="case-meta__label">Discipline</div>
              <div className="case-meta__value">{project.discipline}</div>
            </div>
            <div>
              <div className="case-meta__label">Year</div>
              <div className="case-meta__value">{project.year}</div>
            </div>
            <div>
              <div className="case-meta__label">Role</div>
              <div className="case-meta__value">{project.role}</div>
            </div>
            <div>
              <div className="case-meta__label">Team</div>
              <div className="case-meta__value">{project.team}</div>
            </div>
          </div>
        </div>

        <div className="case-cover">
          <img src={project.cover} alt={`${project.title} hero visual`} />
        </div>
      </header>

      <section className="case-body">
        <div className="case-body__label">Overview</div>
        <div className="case-body__text">
          {project.overview.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {project.highlights && project.highlights.length > 0 && (
        <section className="case-highlights" aria-label="Project highlights">
          {project.highlights.map((item) => (
            <div key={item.label} className="highlight-card">
              <div className="highlight-card__value">{item.value}</div>
              <div className="highlight-card__label">{item.label}</div>
            </div>
          ))}
        </section>
      )}

      {(project.problem || project.outcome) && (
        <section className="case-two-col">
          {project.problem && (
            <div>
              <h3>Problem</h3>
              <p>{project.problem}</p>
            </div>
          )}
          {project.outcome && (
            <div>
              <h3>Outcome</h3>
              <p>{project.outcome}</p>
            </div>
          )}
        </section>
      )}

      <section className="case-gallery" aria-label={`${project.title} visuals`}>
        {project.gallery.map((src, idx) => (
          <div key={src} className="case-gallery__item">
            <img
              src={src}
              alt={`${project.title} screen ${idx + 1}`}
            />
          </div>
        ))}
      </section>

      <Link href={`/projects/${nextProject.slug}`} className="next-project">
        <div>
          <div className="next-project__label">
            Next Case Study · {nextProject.index}
          </div>
          <div className="next-project__title">
            {nextProject.title}{" "}
            <span className="serif" style={{ color: "var(--ink-secondary)" }}>
              →
            </span>
          </div>
          <p
            style={{
              fontSize: 13.5,
              color: "var(--ink-secondary)",
              marginTop: 6,
            }}
          >
            {nextProject.shortDescription}
          </p>
        </div>
        <div className="next-project__thumb">
          <img src={nextProject.cover} alt={nextProject.title} />
        </div>
      </Link>
    </main>
  );
}
