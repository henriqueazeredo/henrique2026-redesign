"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [count, setCount] = useState(1);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("ha_preloaded") === "1") {
        return;
      }
    } catch {
      return;
    }

    setVisible(true);
    const duration = 680;
    const start = performance.now();
    let frame = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.max(1, Math.round(eased * 100)));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem("ha_preloaded", "1");
        } catch {
          // ignore
        }
        fadeTimer = setTimeout(() => setFading(true), 80);
        hideTimer = setTimeout(() => setVisible(false), 580);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`preloader${fading ? " is-hidden" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader__count">{String(count).padStart(3, "0")}</div>
      <div className="preloader__label">Henrique Azeredo — Portfolio</div>
    </div>
  );
}
