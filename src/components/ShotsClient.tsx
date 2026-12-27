"use client";

import { useState } from "react";
import { Shot } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";

interface ShotsClientProps {
  shots: Shot[];
}

export function ShotsClient({ shots }: ShotsClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <main className="qb-works">
      <header className="qb-works__intro">
        <h1 className="qb-works__title">
          Shots <span className="qb-works__count">{shots.length}</span>
        </h1>
        <p className="qb-works__lede">
          A collection of visual explorations, interface details, and design
          studies across web, mobile, and brand.
        </p>
      </header>

      <section className="shots-grid" aria-label="Visual shots">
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
              <span className="shot-card__title">{shot.title}</span>
              <span className="shot-card__category">{shot.category}</span>
            </div>
          </button>
        ))}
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
