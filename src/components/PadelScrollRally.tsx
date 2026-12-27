"use client";

import { useEffect, useRef } from "react";

const RALLIES = 4; // Left->Right, Right->Left, Left->Right, Right->Left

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
      currentProgress += (targetProgress - currentProgress) * 0.14;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const leftEl = leftRef.current;
      const rightEl = rightRef.current;
      const ballEl = ballRef.current;
      const leftRing = leftRingRef.current;
      const rightRing = rightRingRef.current;

      if (leftEl && rightEl && ballEl) {
        const racketW = vw >= 1280 ? 116 : 92;
        const racketH = Math.round(racketW * (560 / 307));
        const ballSize = 34;

        // Horizontal bounds between inner edges of both rackets
        const racketInset = vw >= 1360 ? Math.max(48, (vw - 1180) / 2) : 24;
        const leftHitX = racketInset + racketW * 0.78;
        const rightHitX = vw - racketInset - racketW * 0.78;

        // Staggered vertical levels: left racket sits higher, right racket sits lower
        const centerTrackY = vh * 0.34 + currentProgress * (vh * 0.32);
        const stagger = Math.min(115, vh * 0.14);
        const leftCenterY = centerTrackY - stagger;
        const rightCenterY = centerTrackY + stagger;

        // Rally segment calculation (0..RALLIES)
        const totalPos = currentProgress * RALLIES;
        const segIndex = Math.min(RALLIES - 1, Math.floor(totalPos));
        const localT = totalPos - segIndex; // 0..1 within current shot

        const goingRight = segIndex % 2 === 0;
        const xRatio = goingRight ? localT : 1 - localT;

        // Diagonal cross-court path between staggered rackets + parabolic arc
        const ballX = leftHitX + (rightHitX - leftHitX) * xRatio;
        const linearY = leftCenterY + (rightCenterY - leftCenterY) * xRatio;
        const arcLift = Math.sin(localT * Math.PI) * 72;
        const ballY = linearY - arcLift;

        // Continuous 3D spin proportional to scroll progress
        const spin = currentProgress * 1980 * (goingRight ? 1 : -1);

        // Hit proximity for racket swing/recoil (peaks when ball strikes racket face)
        const distToLeft = Math.max(0, 1 - Math.abs(xRatio) / 0.14);
        const distToRight = Math.max(0, 1 - Math.abs(1 - xRatio) / 0.14);

        // Slight 3D perspective angle & impact swing
        const leftRotateZ = -18 + distToLeft * 26;
        const rightRotateZ = 18 - distToRight * 26;
        const leftRotateY = 22 - distToLeft * 12;
        const rightRotateY = -22 + distToRight * 12;
        const leftScale = 1 + distToLeft * 0.07;
        const rightScale = 1 + distToRight * 0.07;

        const leftTop = leftCenterY - racketH * 0.34;
        const rightTop = rightCenterY - racketH * 0.34;

        leftEl.style.width = `${racketW}px`;
        leftEl.style.height = `${racketH}px`;
        leftEl.style.left = `${racketInset}px`;
        leftEl.style.transform = `translate3d(0, ${leftTop.toFixed(1)}px, 0) perspective(900px) rotateY(${leftRotateY.toFixed(1)}deg) rotateZ(${leftRotateZ.toFixed(1)}deg) scale(${leftScale.toFixed(3)})`;

        rightEl.style.width = `${racketW}px`;
        rightEl.style.height = `${racketH}px`;
        rightEl.style.right = `${racketInset}px`;
        rightEl.style.transform = `translate3d(0, ${rightTop.toFixed(1)}px, 0) perspective(900px) rotateY(${rightRotateY.toFixed(1)}deg) rotateZ(${rightRotateZ.toFixed(1)}deg) scale(${rightScale.toFixed(3)})`;

        // Ball flies cleanly on top of the page info
        const ballScale = 0.94 + Math.sin(localT * Math.PI) * 0.16;
        ballEl.style.transform = `translate3d(${(ballX - ballSize / 2).toFixed(1)}px, ${(ballY - ballSize / 2).toFixed(1)}px, 0) scale(${ballScale.toFixed(3)}) rotate(${spin.toFixed(1)}deg)`;

        if (leftRing) {
          leftRing.style.opacity = (distToLeft * 0.75).toFixed(2);
          leftRing.style.transform = `scale(${(0.7 + (1 - distToLeft) * 0.85).toFixed(2)})`;
        }
        if (rightRing) {
          rightRing.style.opacity = (distToRight * 0.75).toFixed(2);
          rightRing.style.transform = `scale(${(0.7 + (1 - distToRight) * 0.85).toFixed(2)})`;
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
    <>
      <div className="padel-rackets-layer" aria-hidden="true">
        <div ref={leftRef} className="padel-racket padel-racket--left">
          <img
            src="/images/padel-racket-3d.png"
            alt=""
            className="padel-racket__img"
            draggable={false}
          />
          <div ref={leftRingRef} className="padel-impact padel-impact--left" />
        </div>

        <div ref={rightRef} className="padel-racket padel-racket--right">
          <img
            src="/images/padel-racket-3d.png"
            alt=""
            className="padel-racket__img padel-racket__img--mirror"
            draggable={false}
          />
          <div ref={rightRingRef} className="padel-impact padel-impact--right" />
        </div>
      </div>

      {/* Separate top layer so the ball flies cleanly ON TOP of the page info */}
      <div className="padel-ball-layer" aria-hidden="true">
        <div ref={ballRef} className="padel-ball">
          <img
            src="/images/padel-ball-3d.png"
            alt=""
            className="padel-ball__img"
            draggable={false}
          />
        </div>
      </div>
    </>
  );
}
