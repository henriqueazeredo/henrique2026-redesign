"use client";

import { useEffect, useRef, useState } from "react";
import { playVinylDropSfx, playVinylRemoveSfx } from "@/lib/vinylAudio";
import { playHelmetChant } from "@/lib/helmetAudio";

const YOUTUBE_VIDEO_ID = "ygdVEIrVnIk";
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;

export interface CollageItem {
  id: string;
  src: string;
  alt: string;
  xPct: number;
  yPct: number;
  widthPct: number;
  rotateDeg: number;
  hoverTiltDeg: number;
  zIndex: number;
  radius?: string;
  frame?: "polaroid" | "none";
}

/**
 * Data-driven starter collage — append new objects here (and drop files in
 * public/images/collage/) anytime to add more draggable stickers, photos, or cards.
 */
const INITIAL_ITEMS: CollageItem[] = [
  {
    id: "avatar-polaroid",
    src: "/images/avatar.png",
    alt: "Henrique Azeredo",
    xPct: 6,
    yPct: 18,
    widthPct: 13,
    rotateDeg: -6,
    hoverTiltDeg: 3.5,
    zIndex: 3,
    frame: "polaroid",
  },
  {
    id: "padel-racket",
    src: "/images/collage/padel_racket.png",
    alt: "Padel racket",
    xPct: 21,
    yPct: 4,
    widthPct: 19,
    rotateDeg: 14,
    hoverTiltDeg: -4,
    zIndex: 4,
    frame: "none",
  },
  {
    id: "padel-ball",
    src: "/images/padel-ball-3d.png",
    alt: "Padel ball",
    xPct: 39,
    yPct: 26,
    widthPct: 4.2,
    rotateDeg: -10,
    hoverTiltDeg: 5,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "vinyl",
    src: "/images/collage/vinyl_black.png",
    alt: "Black vinyl record (drag onto player to play music)",
    xPct: 8,
    yPct: 62,
    widthPct: 14,
    rotateDeg: -6,
    hoverTiltDeg: 4,
    zIndex: 6,
    frame: "none",
  },
  {
    id: "player",
    src: "/images/collage/player.png",
    alt: "Turntable player",
    xPct: 42,
    yPct: 42,
    widthPct: 24,
    rotateDeg: 3,
    hoverTiltDeg: -3,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "nb-sneaker",
    src: "/images/collage/nb.png",
    alt: "New Balance sneaker",
    xPct: 74,
    yPct: 54,
    widthPct: 15.5,
    rotateDeg: -6,
    hoverTiltDeg: 4,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "lapras",
    src: "/images/collage/lapras.png",
    alt: "Lapras 3D figurine",
    xPct: 78,
    yPct: 8,
    widthPct: 12,
    rotateDeg: 4,
    hoverTiltDeg: -4,
    zIndex: 4,
    frame: "none",
  },
  {
    id: "helmet-f1",
    src: "/images/collage/helmet_f1.png",
    alt: "Max Verstappen F1 helmet (hover to play chant)",
    xPct: 60,
    yPct: 6,
    widthPct: 13.5,
    rotateDeg: -6,
    hoverTiltDeg: 5,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "shot-01",
    src: "/images/shots/01.png",
    alt: "Design exploration",
    xPct: 47,
    yPct: 8,
    widthPct: 23,
    rotateDeg: 3,
    hoverTiltDeg: -3,
    zIndex: 2,
    radius: "8px",
    frame: "none",
  },
  {
    id: "shot-08",
    src: "/images/shots/08.png",
    alt: "Visual study",
    xPct: 68,
    yPct: 20,
    widthPct: 22,
    rotateDeg: -4,
    hoverTiltDeg: 3,
    zIndex: 3,
    radius: "8px",
    frame: "none",
  },
  {
    id: "shot-15",
    src: "/images/shots/15.png",
    alt: "Interface concept",
    xPct: 22,
    yPct: 56,
    widthPct: 20,
    rotateDeg: -3,
    hoverTiltDeg: 3.5,
    zIndex: 2,
    radius: "8px",
    frame: "none",
  },
];

const VINYL_HOME = { xPct: 8, yPct: 62 };

function isVinylNearPlayer(list: CollageItem[]): boolean {
  const vinyl = list.find((it) => it.id === "vinyl");
  const player = list.find((it) => it.id === "player");
  if (!vinyl || !player) return false;

  const vCx = vinyl.xPct + vinyl.widthPct * 0.5;
  const vCy = vinyl.yPct + vinyl.widthPct * 0.3;
  const pCx = player.xPct + player.widthPct * 0.5;
  const pCy = player.yPct + player.widthPct * 0.45;

  const dist = Math.hypot(vCx - pCx, vCy - pCy);
  return dist < 17;
}

export function PlayableCollage() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [items, setItems] = useState<CollageItem[]>(INITIAL_ITEMS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isOverPlayer, setIsOverPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origXPct: number;
    origYPct: number;
    rectW: number;
    rectH: number;
    ejectedFromPlayer?: boolean;
    hasLeftPlayer?: boolean;
  } | null>(null);

  useEffect(() => {
    return () => {
      // Unmounting automatically stops the YouTube iframe
    };
  }, []);

  const ejectVinyl = () => {
    playVinylRemoveSfx();
    setIsPlaying(false);
    setIsOverPlayer(false);
    setItems((prev) =>
      prev.map((it) =>
        it.id === "vinyl"
          ? { ...it, xPct: VINYL_HOME.xPct, yPct: VINYL_HOME.yPct }
          : it
      )
    );
  };

  const handlePlatterPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    player: CollageItem
  ) => {
    e.stopPropagation();
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();

    // Capture on board so move/up keep firing seamlessly as vinyl mounts
    board.setPointerCapture(e.pointerId);

    const startXPct = ((e.clientX - rect.left) / rect.width) * 100 - 7;
    const startYPct = ((e.clientY - rect.top) / rect.height) * 100 - 4.2;

    // Play crisp needle-lift + vinyl slide-off + motor wind-down sound
    playVinylRemoveSfx();
    setIsPlaying(false);
    setIsOverPlayer(false);
    setDraggingId("vinyl");

    setItems((prev) =>
      prev.map((it) =>
        it.id === "vinyl"
          ? { ...it, xPct: startXPct, yPct: startYPct }
          : it
      )
    );

    dragStateRef.current = {
      id: "vinyl",
      startX: e.clientX,
      startY: e.clientY,
      origXPct: startXPct,
      origYPct: startYPct,
      rectW: rect.width,
      rectH: rect.height,
      ejectedFromPlayer: true,
      hasLeftPlayer: !player,
    };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    item: CollageItem
  ) => {
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();

    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(item.id);

    dragStateRef.current = {
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origXPct: item.xPct,
      origYPct: item.yPct,
      rectW: rect.width,
      rectH: rect.height,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state) return;

    const dxPct = ((e.clientX - state.startX) / state.rectW) * 100;
    const dyPct = ((e.clientY - state.startY) / state.rectH) * 100;

    setItems((prev) => {
      const next = prev.map((it) =>
        it.id === state.id
          ? { ...it, xPct: state.origXPct + dxPct, yPct: state.origYPct + dyPct }
          : it
      );

      if (state.id === "vinyl") {
        const near = isVinylNearPlayer(next);
        if (state.ejectedFromPlayer && !near) {
          state.hasLeftPlayer = true;
        }
        setIsOverPlayer(near && (!state.ejectedFromPlayer || !!state.hasLeftPlayer));
      }

      return next;
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }

    if (state.id === "vinyl") {
      setItems((prev) => {
        const canSnap = !state.ejectedFromPlayer || !!state.hasLeftPlayer;
        if (canSnap && isVinylNearPlayer(prev)) {
          playVinylDropSfx();
          setIsPlaying(true);
        }
        setIsOverPlayer(false);
        return prev;
      });
    }

    dragStateRef.current = null;
    setDraggingId(null);
  };

  const playerItem = items.find((it) => it.id === "player");

  return (
    <section
      className="collage-banner"
      aria-label="Interactive playground collage"
    >
      <div
        ref={boardRef}
        className="collage-board"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {isPlaying && playerItem && (
          <div
            className="vinyl-yt-dock"
            style={{
              left: `${playerItem.xPct + playerItem.widthPct * 0.5}%`,
              top: `${Math.max(playerItem.yPct - 4, 2)}%`,
            }}
          >
            <div className="vinyl-now-playing">
              <span className="vinyl-now-playing__dot" aria-hidden="true" />
              <span>Weight of Love · The Black Keys</span>
              <a
                href={YOUTUBE_WATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="vinyl-now-playing__link"
                aria-label="Open Weight of Love on YouTube"
              >
                YouTube ↗
              </a>
              <button
                type="button"
                onClick={ejectVinyl}
                className="vinyl-now-playing__stop"
                aria-label="Stop and eject vinyl"
              >
                ×
              </button>
            </div>
            <div className="vinyl-yt-frame">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="The Black Keys - Weight of Love (Official Audio)"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {items.map((item) => {
          const isDragging = draggingId === item.id;
          const isVinyl = item.id === "vinyl";
          const isPlayer = item.id === "player";
          const isHelmet = item.id === "helmet-f1";

          // Hide standalone vinyl once it's loaded into the turntable player
          if (isVinyl && isPlaying) return null;

          const imgSrc =
            isPlayer && isPlaying
              ? "/images/collage/player_with_vinyl.png"
              : item.src;

          return (
            <div
              key={item.id}
              className={[
                "collage-item",
                item.frame === "polaroid" ? "is-polaroid" : "",
                isDragging ? "is-dragging" : "",
                isVinyl ? "is-vinyl" : "",
                isHelmet ? "is-helmet" : "",
                isPlayer && isOverPlayer ? "is-drop-target" : "",
                isPlayer && isPlaying ? "is-player-playing" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={
                {
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                  width: `${item.widthPct}%`,
                  zIndex: isDragging ? 999 : item.zIndex,
                  "--base-rot": `${item.rotateDeg}deg`,
                  "--tilt": `${item.hoverTiltDeg}deg`,
                  borderRadius: item.radius,
                } as React.CSSProperties
              }
              onPointerEnter={isHelmet ? () => playHelmetChant() : undefined}
              onPointerDown={(e) => {
                if (isHelmet) playHelmetChant();
                handlePointerDown(e, item);
              }}
            >
              {isHelmet && (
                <span className="helmet-chant-pill" aria-hidden="true">
                  Tu tu tu du · Max Verstappen
                </span>
              )}
              <img
                src={imgSrc}
                alt={item.alt}
                draggable={false}
                style={{
                  borderRadius: item.frame === "polaroid" ? "4px" : item.radius,
                }}
              />

              {isPlayer && isPlaying && (
                <>
                  {/* Isometric spinning vinyl groove sheen (under label, over black disc) */}
                  <span className="turntable-disc-iso" aria-hidden="true">
                    <span className="turntable-disc-spin" />
                  </span>

                  {/* Isometric spinning red smiley label */}
                  <span className="turntable-label-iso" aria-hidden="true">
                    <svg
                      viewBox="0 0 100 100"
                      className="turntable-label-spin"
                    >
                      <circle cx="50" cy="50" r="49" fill="#d9402c" />
                      <circle
                        cx="50"
                        cy="50"
                        r="44.5"
                        fill="none"
                        stroke="#231c1a"
                        strokeWidth="1.6"
                        opacity="0.82"
                      />
                      {/* Eyes */}
                      <ellipse cx="38" cy="39" rx="5.2" ry="6.8" fill="#231c1a" />
                      <ellipse cx="62" cy="39" rx="5.2" ry="6.8" fill="#231c1a" />
                      {/* Smile */}
                      <path
                        d="M 27 57 Q 50 81 73 57"
                        fill="none"
                        stroke="#231c1a"
                        strokeWidth="4.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>

                  {/* Stationary chrome center spindle pin */}
                  <span className="turntable-spindle" aria-hidden="true" />

                  {/* Interactive drag-off hit zone over the vinyl platter */}
                  <div
                    className="turntable-eject-zone"
                    role="button"
                    aria-label="Drag vinyl off player to stop music"
                    title="Drag to remove vinyl"
                    onPointerDown={(e) => handlePlatterPointerDown(e, item)}
                  />

                  <span className="music-note music-note--1" aria-hidden="true">♪</span>
                  <span className="music-note music-note--2" aria-hidden="true">♫</span>
                  <span className="music-note music-note--3" aria-hidden="true">♪</span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
