"use client";

import { useEffect, useRef } from "react";

const RALLIES = 4; // Left->Right, Right->Left, Left->Right, Right->Left

function PadelRacketSvg({ side }: { side: "left" | "right" }) {
  const holes = [
    // Row 1
    [26, 20], [34, 20], [42, 20],
    // Row 2
    [21, 28], [29, 28], [37, 28], [45, 28],
    // Row 3
    [19, 36], [27, 36], [35, 36], [43, 36], [49, 36],
    // Row 4
    [22, 44], [30, 44], [38, 44], [46, 44],
    // Row 5
    [26, 52], [34, 52], [42, 52],
  ];

  return (
    <svg
      width="68"
      height="136"
      viewBox="0 0 68 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`padel-racket-svg padel-racket-svg--${side}`}
      aria-hidden="true"
    >
      {/* Head outer frame */}
      <path
        d="M34 6C18 6 8 18.5 8 36C8 52 17 65 26 71C28.5 72.6 29.5 75.5 29.5 78.5V82H38.5V78.5C38.5 75.5 39.5 72.6 42 71C51 65 60 52 60 36C60 18.5 50 6 34 6Z"
        fill="#161618"
        stroke="#0d0d0d"
        strokeWidth="2"
      />
      {/* Subtle face highlight */}
      <path
        d="M34 11C21.5 11 13 21.5 13 36C13 49 20.5 60.5 28.5 65.5H39.5C47.5 60.5 55 49 55 36C55 21.5 46.5 11 34 11Z"
        fill="#232327"
      />
      {/* Throat bridge cutout */}
      <path
        d="M28 69.5H40L36.5 77.5H31.5L28 69.5Z"
        fill="#ffffff"
      />
      {/* Perforated padel holes */}
      {holes.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#f1f1f1" />
      ))}
      {/* Subtle optic lime accent stripe */}
      <rect x="29" y="81" width="10" height="4" rx="2" fill="#d8f538" />
      {/* Handle grip */}
      <rect x="29" y="85" width="10" height="36" rx="3" fill="#2c2c2c" />
      {/* Grip tape lines */}
      <path
        d="M29.5 92L38.5 89M29.5 99L38.5 96M29.5 106L38.5 103M29.5 113L38.5 110"
        stroke="#3f3f44"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Butt cap */}
      <rect x="27.5" y="119" width="13" height="5" rx="2" fill="#161618" />
      {/* Wrist strap */}
      <path
        d="M34 124C34 130 39 132 42 128"
        stroke="#8a8a84"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PadelScrollRally() {
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);
  const leftRingRef = useRef<HTMLDivElement | null>(null);
  const rightRingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let currentProgress = 0;
    let targetProgress = 0;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onScroll = () => {
      targetProgress = getScrollProgress();
    };

    targetProgress = getScrollProgress();
    currentProgress = targetProgress;

    const tick = () => {
      // Smooth spring lerp toward scroll progress
      currentProgress += (targetProgress - currentProgress) * 0.14;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const leftEl = leftRef.current;
      const rightEl = rightRef.current;
      const ballEl = ballRef.current;
      const leftRing = leftRingRef.current;
      const rightRing = rightRingRef.current;

      if (leftEl && rightEl && ballEl) {
        // Horizontal bounds between inner edges of both rackets
        const racketInset = vw >= 1360 ? Math.max(56, (vw - 1140) / 2) : 28;
        const leftHitX = racketInset + 64;
        const rightHitX = vw - racketInset - 64;

        // Rally segment calculation (0..RALLIES)
        const totalPos = currentProgress * RALLIES;
        const segIndex = Math.min(RALLIES - 1, Math.floor(totalPos));
        const localT = totalPos - segIndex; // 0..1 within current shot

        // Smooth ease-in-out horizontal trajectory
        const goingRight = segIndex % 2 === 0;
        const xRatio = goingRight ? localT : 1 - localT;
        const ballX = leftHitX + (rightHitX - leftHitX) * xRatio;

        // Vertical travel down the viewport + playful parabolic shot arc
        const baseViewportY = vh * 0.24 + currentProgress * (vh * 0.52);
        const arcHeight = Math.sin(localT * Math.PI) * 58;
        const ballY = baseViewportY - arcHeight;

        // Continuous spin proportional to scroll progress
        const spin = currentProgress * 1800 * (goingRight ? 1 : -1);

        // Hit proximity for racket swing/recoil (peaks when ball touches racket)
        const distToLeft = Math.max(0, 1 - Math.abs(xRatio) / 0.14);
        const distToRight = Math.max(0, 1 - Math.abs(1 - xRatio) / 0.14);

        // Both rackets smoothly track vertical height near their side
        const leftBaseY = vh * 0.24 + currentProgress * (vh * 0.52) - 68;
        const rightBaseY = vh * 0.24 + currentProgress * (vh * 0.52) - 68;

        const leftSwing = -14 + distToLeft * 26;
        const rightSwing = 14 - distToRight * 26;
        const leftScale = 1 + distToLeft * 0.05;
        const rightScale = 1 + distToRight * 0.05;

        leftEl.style.left = `${racketInset}px`;
        leftEl.style.transform = `translate3d(0, ${leftBaseY.toFixed(1)}px, 0) rotate(${leftSwing.toFixed(1)}deg) scale(${leftScale.toFixed(3)})`;

        rightEl.style.right = `${racketInset}px`;
        rightEl.style.transform = `translate3d(0, ${rightBaseY.toFixed(1)}px, 0) rotate(${rightSwing.toFixed(1)}deg) scale(${rightScale.toFixed(3)})`;

        ballEl.style.transform = `translate3d(${(ballX - 11).toFixed(1)}px, ${(ballY - 11).toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg)`;

        if (leftRing) {
          leftRing.style.opacity = (distToLeft * 0.7).toFixed(2);
          leftRing.style.transform = `scale(${(0.7 + (1 - distToLeft) * 0.8).toFixed(2)})`;
        }
        if (rightRing) {
          rightRing.style.opacity = (distToRight * 0.7).toFixed(2);
          rightRing.style.transform = `scale(${(0.7 + (1 - distToRight) * 0.8).toFixed(2)})`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="padel-layer" aria-hidden="true">
      <div ref={leftRef} className="padel-racket padel-racket--left">
        <PadelRacketSvg side="left" />
        <div ref={leftRingRef} className="padel-impact padel-impact--left" />
      </div>

      <div ref={rightRef} className="padel-racket padel-racket--right">
        <PadelRacketSvg side="right" />
        <div ref={rightRingRef} className="padel-impact padel-impact--right" />
      </div>

      <div ref={ballRef} className="padel-ball">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="11" cy="11" r="10" fill="#d8f538" stroke="#c3de25" strokeWidth="1" />
          <path
            d="M4.2 5.4C7.2 8.2 7.2 13.8 4.2 16.6M17.8 5.4C14.8 8.2 14.8 13.8 17.8 16.6"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
