import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description: `Learn more about ${SITE.name}, a digital designer based in Porto, Portugal.`,
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <p className="creative-space__eyebrow" style={{ textAlign: "center" }}>
        {SITE.name} · {SITE.location}
      </p>

      <h1 className="about-statement">
        Turning ideas into <em>digital products</em> and brand systems that
        actually <em>stick.</em>
      </h1>

      <p className="about-sub">
        Digital Designer based in Porto — crafting websites, mobile apps, and
        visual identities with clarity and restraint.
      </p>

      <section className="about-grid">
        <div>
          <img
            src={SITE.avatar}
            alt={SITE.name}
            className="about-avatar"
            width={180}
            height={180}
          />
        </div>
        <div className="about-bio">
          <p>
            I’m Henrique Azeredo, a digital designer based in Porto, Portugal. I
            work at the intersection of product design, web experiences, and
            visual identity — helping teams turn complex problems into simple,
            memorable interfaces.
          </p>
          <p>
            Whether shaping an end-to-end mobile product like SnapMeal,
            rethinking retail storytelling for Pingo Doce, building a scalable
            identity system for Arqolo, or designing conversion-focused web
            experiences like Dotmoovs, my focus stays the same: clarity,
            craft, and purposeful detail.
          </p>
        </div>
      </section>

      <section className="capabilities-grid" aria-label="Capabilities">
        <div>
          <h2 className="capability__title">Digital Design</h2>
          <ul className="capability__list">
            <li>Websites &amp; Landing Pages</li>
            <li>Interactive Portfolios</li>
            <li>Design Systems</li>
            <li>Responsive Interfaces</li>
          </ul>
        </div>
        <div>
          <h2 className="capability__title">Product &amp; UX/UI</h2>
          <ul className="capability__list">
            <li>Mobile Applications</li>
            <li>User Research &amp; Flows</li>
            <li>Prototyping</li>
            <li>Conversion Optimization</li>
          </ul>
        </div>
        <div>
          <h2 className="capability__title">Brand &amp; Visual</h2>
          <ul className="capability__list">
            <li>Visual Identity</li>
            <li>Art Direction</li>
            <li>Editorial Typography</li>
            <li>Design Strategy</li>
          </ul>
        </div>
      </section>

      <section className="contact-box">
        <div>
          <div className="contact-box__label">Get in touch</div>
          <div className="contact-box__email">{SITE.email}</div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <CopyEmailButton className="btn-primary" label="Copy Email" />
          <a href={`mailto:${SITE.email}`} className="btn-secondary">
            Send Email →
          </a>
        </div>
      </section>
    </main>
  );
}
