"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Shot } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";

type ViewMode = "grid" | "shelf";

interface ShotsClientProps {
  shots: Shot[];
}

function wrapOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function ShotsClient({ shots }: ShotsClientProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [columns, setColumns] = useState<number>(3);
  const [shelfIndex, setShelfIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const total = shots.length;

  const stepShelf = useCallback(
    (delta: number) => {
      if (!total) return;
      setShelfIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  // Keyboard navigation in Shelf view (when lightbox is closed)
  useEffect(() => {
    if (viewMode !== "shelf" || lightboxIndex !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepShelf(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepShelf(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        setLightboxIndex(shelfIndex);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, lightboxIndex, shelfIndex, stepShelf]);

  const handleShelfWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(dominant) < 12) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 160) return;
    wheelLockRef.current = now;
    e.preventDefault();
    stepShelf(dominant > 0 ? 1 : -1);
  };

  const activeShelfShot = shots[shelfIndex];

  return (
    <main className="qb-works shots-page">
      {/* Centered Toolbar: Grid / Shelf switcher + Grid column slider */}
      <div className="shots-toolbar">
        <div
          className="shots-segmented"
          role="radiogroup"
          aria-label="Shots view mode"
        >
          {(["grid", "shelf"] as ViewMode[]).map((mode) => {
            const active = viewMode === mode;
            const label = mode === "grid" ? "Grid" : "Shelf";
            return (
              <button
                key={mode}
                type="button"
                role="radio"
                aria-checked={active}
                className={`shots-segmented__btn${active ? " is-active" : ""}`}
                onClick={() => setViewMode(mode)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {viewMode === "grid" && (
          <div className="shots-slider">
            <div className="shots-slider__track-wrap">
              <input
                id="shots-cols-range"
                type="range"
                min={2}
                max={6}
                step={1}
                value={columns}
                onChange={(e) => setColumns(Number(e.target.value))}
                className="shots-slider__input"
                aria-label="Number of columns"
              />
              <div className="shots-slider__ticks" aria-hidden="true">
                {[2, 3, 4, 5, 6].map((n) => (
                  <span
                    key={n}
                    className={`shots-slider__tick${columns === n ? " is-active" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* GRID VIEW: Quiet borderless sharp cards with hover frosted pills */}
      {viewMode === "grid" && (
        <section
          className="shots-dt-grid"
          style={{ "--shots-cols": columns } as React.CSSProperties}
          aria-label="Visual shots grid"
        >
          {shots.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              className="shots-dt-card"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${shot.title}`}
            >
              <img
                src={shot.src}
                alt={shot.title}
                className="shots-dt-card__img"
              />
              <span className="shots-dt-card__hud" aria-hidden="true">
                <span className="shots-dt-pill">{shot.title}</span>
                <span className="shots-dt-pill shots-dt-pill--muted">
                  {shot.category}
                </span>
              </span>
            </button>
          ))}
        </section>
      )}

      {/* SHELF VIEW: 3D Cover-Flow bookshelf with full opacity cards */}
      {viewMode === "shelf" && activeShelfShot && (
        <section
          className="shots-shelf"
          aria-label="3D shelf view"
          onWheel={handleShelfWheel}
        >
          <div className="shots-shelf__header">
            <h2 className="shots-shelf__title">{activeShelfShot.title}</h2>
          </div>

          <div className="shots-shelf__stage">
            <button
              type="button"
              className="shots-shelf__arrow shots-shelf__arrow--prev"
              onClick={() => stepShelf(-1)}
              aria-label="Previous shot"
            >
              ←
            </button>

            <div className="shots-shelf__track">
              {shots.map((shot, idx) => {
                const offset = wrapOffset(idx, shelfIndex, total);
                const abs = Math.abs(offset);
                if (abs > 5) return null;

                const isCenter = offset === 0;
                const sign = offset < 0 ? -1 : 1;
                const translateX = isCenter
                  ? 0
                  : sign * (300 + (abs - 1) * 74);
                const translateZ = isCenter ? 60 : -140 - abs * 42;
                const rotateY = isCenter ? 0 : sign * -46;
                const scale = isCenter ? 1 : Math.max(0.72, 0.86 - abs * 0.04);
                const zIndex = 20 - abs;

                return (
                  <button
                    key={shot.id}
                    type="button"
                    className={`shots-shelf__card${isCenter ? " is-active" : ""}`}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity: 1,
                      zIndex,
                    }}
                    onClick={() => {
                      if (isCenter) {
                        setLightboxIndex(idx);
                      } else {
                        setShelfIndex(idx);
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Inspect ${shot.title}`
                        : `Focus ${shot.title}`
                    }
                  >
                    <img
                      src={shot.src}
                      alt={shot.title}
                      className="shots-shelf__img"
                      draggable={false}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="shots-shelf__arrow shots-shelf__arrow--next"
              onClick={() => stepShelf(1)}
              aria-label="Next shot"
            >
              →
            </button>
          </div>

          <div className="shots-shelf__footer">
            <span className="shots-shelf__category">
              {activeShelfShot.category}
            </span>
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
