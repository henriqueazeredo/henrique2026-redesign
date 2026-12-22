"use client";

import { useEffect } from "react";
import { Shot } from "@/data/portfolio";

interface LightboxProps {
  shots: Shot[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  shots,
  activeIndex,
  onClose,
  onChange,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChange((activeIndex + 1) % shots.length);
      }
      if (e.key === "ArrowLeft") {
        onChange((activeIndex - 1 + shots.length) % shots.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, shots.length, onClose, onChange]);

  if (activeIndex === null) return null;
  const shot = shots[activeIndex];
  if (!shot) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={shot.title}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close shot preview"
      >
        <span>Close</span>
        <span className="mono" style={{ fontSize: 10, opacity: 0.6 }}>
          ESC
        </span>
      </button>

      <div
        className="lightbox__frame"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={shot.src} alt={shot.title} className="lightbox__img" />
      </div>

      <div
        className="lightbox__bar"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginRight: 10 }}>
            #{shot.index}
          </span>
          <span className="lightbox__title">{shot.title}</span>
          <span className="lightbox__subtitle">{shot.category}</span>
        </div>

        <div className="lightbox__nav">
          <button
            type="button"
            className="lightbox__nav-btn"
            onClick={() => onChange((activeIndex - 1 + shots.length) % shots.length)}
            aria-label="Previous shot"
          >
            ← Prev
          </button>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>
            {activeIndex + 1} / {shots.length}
          </span>
          <button
            type="button"
            className="lightbox__nav-btn"
            onClick={() => onChange((activeIndex + 1) % shots.length)}
            aria-label="Next shot"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
