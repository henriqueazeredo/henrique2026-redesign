"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface BioPeekLinkProps {
  href: string;
  className?: string;
  mediaSrc: string;
  mediaType?: "image" | "video";
  mediaAlt?: string;
  poster?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

const CARD_WIDTH = 216;
const MEDIA_HEIGHT = 144;
const GAP = 12;
const VIEWPORT_MARGIN = 8;

export function BioPeekLink({
  href,
  className = "",
  mediaSrc,
  mediaType = "image",
  mediaAlt = "",
  poster,
  title,
  subtitle,
  children,
}: BioPeekLinkProps) {
  const triggerRef = useRef<HTMLAnchorElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastXRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{
    left: number;
    top: number;
    placement: "above" | "below";
    originX: number;
  }>({ left: 0, top: 0, placement: "above", originX: CARD_WIDTH / 2 });
  const [driftX, setDriftX] = useState(0);
  const [tiltDeg, setTiltDeg] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const estHeight = title || subtitle ? MEDIA_HEIGHT + 54 : MEDIA_HEIGHT;

  const updateAnchor = () => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const middle = r.left + r.width / 2;
    const rawLeft = middle - CARD_WIDTH / 2;
    const maxLeft = Math.max(VIEWPORT_MARGIN, window.innerWidth - CARD_WIDTH - VIEWPORT_MARGIN);
    const left = Math.min(Math.max(rawLeft, VIEWPORT_MARGIN), maxLeft);
    const placement: "above" | "below" =
      r.top - estHeight - GAP >= VIEWPORT_MARGIN ? "above" : "below";
    const top = placement === "above" ? r.top - estHeight - GAP : r.bottom + GAP;
    const originX = Math.min(Math.max(middle - left, 16), CARD_WIDTH - 16);
    setPos({ left, top, placement, originX });
  };

  const handleOpen = () => {
    updateAnchor();
    setDriftX(0);
    setTiltDeg(0);
    lastXRef.current = null;
    setOpen(true);
  };

  const handleClose = () => {
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    setOpen(false);
    setDriftX(0);
    setTiltDeg(0);
    lastXRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const middle = r.left + r.width / 2;

    // Subtle horizontal drift toward cursor, clamped to ±12px
    const nextDrift = Math.max(-12, Math.min(12, (e.clientX - middle) * 0.5));
    setDriftX(nextDrift);

    // Velocity-driven subtle tilt, clamped to ±1.5deg
    if (lastXRef.current !== null) {
      const dx = e.clientX - lastXRef.current;
      const nextTilt = Math.max(-1.5, Math.min(1.5, dx * 0.15));
      setTiltDeg(nextTilt);
    }
    lastXRef.current = e.clientX;

    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setTiltDeg(0);
    }, 80);
  };

  useEffect(() => {
    if (!open) return;
    const onScroll = () => handleClose();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  const transformOrigin =
    pos.placement === "above" ? `${pos.originX}px 100%` : `${pos.originX}px 0%`;
  const riseY = open ? 0 : pos.placement === "above" ? 10 : -10;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mediaType !== "video") return;
    if (open) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [open, mediaType]);

  return (
    <>
      <a
        ref={triggerRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`bio-peek-trigger ${className}`.trim()}
        onPointerEnter={handleOpen}
        onPointerMove={handlePointerMove}
        onPointerLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
      >
        {children}
      </a>

      {mounted &&
        createPortal(
          <div
            className={`bio-peek-preview${open ? " is-open" : ""}`}
            style={{
              left: `${pos.left}px`,
              top: `${pos.top}px`,
              width: `${CARD_WIDTH}px`,
              transformOrigin,
              transform: `translate3d(${driftX.toFixed(1)}px, ${riseY}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`,
            }}
            aria-hidden="true"
          >
            <div className="bio-peek-card">
              <div className="bio-peek-media">
                {mediaType === "video" ? (
                  <video
                    ref={videoRef}
                    src={mediaSrc}
                    poster={poster}
                    preload="metadata"
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <img src={mediaSrc} alt={mediaAlt} />
                )}
              </div>
              {(title || subtitle) && (
                <div className="bio-peek-caption">
                  {title && <span className="bio-peek-caption__title">{title}</span>}
                  {subtitle && (
                    <span className="bio-peek-caption__sub">{subtitle}</span>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
