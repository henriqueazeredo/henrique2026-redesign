"use client";

import { useRef, useState } from "react";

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
    xPct: 8,
    yPct: 16,
    widthPct: 16,
    rotateDeg: -6,
    hoverTiltDeg: 3.5,
    zIndex: 3,
    frame: "polaroid",
  },
  {
    id: "padel-racket",
    src: "/images/collage/padel_racket.png",
    alt: "Padel racket",
    xPct: 24,
    yPct: 4,
    widthPct: 16,
    rotateDeg: 14,
    hoverTiltDeg: -4,
    zIndex: 4,
    frame: "none",
  },
  {
    id: "padel-ball",
    src: "/images/padel-ball-3d.png",
    alt: "Padel ball",
    xPct: 40,
    yPct: 22,
    widthPct: 6.5,
    rotateDeg: -10,
    hoverTiltDeg: 5,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "vinyl",
    src: "/images/collage/vinyl.png",
    alt: "Vinyl record",
    xPct: 6,
    yPct: 50,
    widthPct: 18,
    rotateDeg: -8,
    hoverTiltDeg: 4,
    zIndex: 4,
    frame: "none",
  },
  {
    id: "player",
    src: "/images/collage/player.png",
    alt: "Turntable player",
    xPct: 42,
    yPct: 44,
    widthPct: 22,
    rotateDeg: 3,
    hoverTiltDeg: -3,
    zIndex: 5,
    frame: "none",
  },
  {
    id: "nb-sneaker",
    src: "/images/collage/nb.png",
    alt: "New Balance sneaker",
    xPct: 72,
    yPct: 52,
    widthPct: 20,
    rotateDeg: -6,
    hoverTiltDeg: 4,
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

export function PlayableCollage() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [items, setItems] = useState<CollageItem[]>(INITIAL_ITEMS);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origXPct: number;
    origYPct: number;
    rectW: number;
    rectH: number;
  } | null>(null);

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

    setItems((prev) =>
      prev.map((it) =>
        it.id === state.id
          ? { ...it, xPct: state.origXPct + dxPct, yPct: state.origYPct + dyPct }
          : it
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    dragStateRef.current = null;
    setDraggingId(null);
  };

  return (
    <section className="collage-banner" aria-label="Interactive playground collage">
      <div ref={boardRef} className="collage-board">
        {items.map((item) => {
          const isDragging = draggingId === item.id;
          return (
            <div
              key={item.id}
              className={`collage-item${item.frame === "polaroid" ? " is-polaroid" : ""}${
                isDragging ? " is-dragging" : ""
              }`}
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
              onPointerDown={(e) => handlePointerDown(e, item)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                style={{ borderRadius: item.frame === "polaroid" ? "4px" : item.radius }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
