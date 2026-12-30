"use client";

import { useEffect, useRef, useState } from "react";
import { playVinylDropSfx, playVinylRemoveSfx } from "@/lib/vinylAudio";
import { playPadelBounceSfx, playPadelHitSfx } from "@/lib/padelAudio";

const YOUTUBE_VOLUME = 18;
const MAX_YOUTUBE_VOLUME = 8;

const YOUTUBE_VIDEO_ID = "ygdVEIrVnIk";
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;

const MAX_YOUTUBE_VIDEO_ID = "z2WLO-Akud4";
const MAX_YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${MAX_YOUTUBE_VIDEO_ID}`;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getIframe?: () => HTMLIFrameElement;
  destroy: () => void;
}

interface YTPlayerOptions {
  videoId: string;
  width?: string | number;
  height?: string | number;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (event: { target: YTPlayer }) => void;
  };
}

interface YTNamespace {
  Player: new (element: HTMLElement, options: YTPlayerOptions) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube IFrame API requires a browser"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function configureYouTubeIframe(player: YTPlayer, title: string) {
  const iframe = player.getIframe?.();
  if (!iframe) return;
  iframe.title = title;
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  );
  iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  iframe.setAttribute("allowfullscreen", "");
}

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
  const liveBallRef = useRef<HTMLImageElement | null>(null);
  const vinylFrameRef = useRef<HTMLDivElement | null>(null);
  const helmetFrameRef = useRef<HTMLDivElement | null>(null);
  const vinylPlayerRef = useRef<YTPlayer | null>(null);
  const helmetPlayerRef = useRef<YTPlayer | null>(null);
  const vinylReadyRef = useRef(false);
  const helmetReadyRef = useRef(false);
  const pendingVinylPlayRef = useRef(false);
  const pendingHelmetPlayRef = useRef(false);
  const [items, setItems] = useState<CollageItem[]>(INITIAL_ITEMS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isOverPlayer, setIsOverPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHelmetPlaying, setIsHelmetPlaying] = useState(false);
  const [ballActive, setBallActive] = useState(false);

  const racketTrackRef = useRef<{ x: number; y: number; t: number; vx: number; vy: number } | null>(null);
  const ballPhysicsRef = useRef<{
    active: boolean;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    rot: number;
    rafId: number;
    lastTime: number;
    startedAt: number;
    lastHitAt: number;
  }>({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 44,
    rot: 0,
    rafId: 0,
    lastTime: 0,
    startedAt: 0,
    lastHitAt: 0,
  });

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

  const stopBall = () => {
    const bp = ballPhysicsRef.current;
    if (bp.rafId) {
      cancelAnimationFrame(bp.rafId);
      bp.rafId = 0;
    }
    bp.active = false;
    setBallActive(false);
  };

  const startBallLoop = () => {
    const bp = ballPhysicsRef.current;
    if (bp.rafId) cancelAnimationFrame(bp.rafId);
    bp.lastTime = performance.now();

    const tick = (now: number) => {
      if (!bp.active) return;
      const dt = Math.min((now - bp.lastTime) / 1000, 0.04);
      bp.lastTime = now;

      // Gravity + light air resistance
      bp.vy += 1480 * dt;
      bp.vx *= Math.pow(0.992, dt * 60);
      bp.vy *= Math.pow(0.997, dt * 60);

      bp.x += bp.vx * dt;
      bp.y += bp.vy * dt;
      bp.rot += bp.vx * dt * 0.48;

      const maxX = window.innerWidth - bp.size;
      const maxY = window.innerHeight - bp.size;

      // Bounce off all 4 screen edges
      if (bp.x <= 0) {
        bp.x = 0;
        bp.vx = Math.abs(bp.vx) * 0.82;
        playPadelBounceSfx(Math.abs(bp.vx) / 950);
      } else if (bp.x >= maxX) {
        bp.x = maxX;
        bp.vx = -Math.abs(bp.vx) * 0.82;
        playPadelBounceSfx(Math.abs(bp.vx) / 950);
      }

      if (bp.y <= 0) {
        bp.y = 0;
        bp.vy = Math.abs(bp.vy) * 0.8;
        playPadelBounceSfx(Math.abs(bp.vy) / 950);
      } else if (bp.y >= maxY) {
        bp.y = maxY;
        const speed = Math.abs(bp.vy);
        bp.vy = -speed * 0.78;
        bp.vx *= 0.94;
        if (speed > 90) {
          playPadelBounceSfx(speed / 950);
        }
      }

      if (liveBallRef.current) {
        liveBallRef.current.style.transform = `translate3d(${bp.x}px, ${bp.y}px, 0) rotate(${bp.rot}deg)`;
        liveBallRef.current.style.width = `${bp.size}px`;
        liveBallRef.current.style.height = `${bp.size}px`;
      }

      const elapsed = now - bp.startedAt;
      const nearBottom = bp.y >= maxY - 2;
      const settled = nearBottom && Math.hypot(bp.vx, bp.vy) < 85 && elapsed > 1200;

      if (settled || elapsed > 7000) {
        stopBall();
        return;
      }

      bp.rafId = requestAnimationFrame(tick);
    };

    bp.rafId = requestAnimationFrame(tick);
  };

  const strikeBall = (
    startX: number,
    startY: number,
    size: number,
    racketVx: number,
    racketVy: number
  ) => {
    const bp = ballPhysicsRef.current;
    const now = performance.now();
    if (now - bp.lastHitAt < 220) return;
    bp.lastHitAt = now;

    // Dramatic speed curve: gentle tap = soft lob, fast swing = rocket SMASH
    const rawSpeed = Math.hypot(racketVx, racketVy);
    const hitIntensity = Math.max(0.1, Math.min(1, rawSpeed / 1500));

    // Scale transfer multiplier smoothly from 0.75x (tap) up to 1.65x (smash)
    const powerScale = 0.75 + hitIntensity * 0.9;
    let vx = racketVx * powerScale;
    let vy = racketVy * powerScale - (240 + hitIntensity * 260);
    const speed = Math.hypot(vx, vy);
    const minSpeed = 340;
    const maxSpeed = 3200;

    if (speed < minSpeed) {
      const dirX = Math.abs(vx) > 25 ? Math.sign(vx) : Math.random() > 0.5 ? 1 : -1;
      vx = dirX * (280 + Math.random() * 120);
      vy = -(360 + Math.random() * 120);
    } else if (speed > maxSpeed) {
      const s = maxSpeed / speed;
      vx *= s;
      vy *= s;
    }

    bp.active = true;
    bp.x = startX;
    bp.y = startY;
    bp.vx = vx;
    bp.vy = vy;
    bp.size = size;
    bp.startedAt = now;

    playPadelHitSfx(hitIntensity);
    setBallActive(true);
    startBallLoop();
  };

  const playVinylYouTube = () => {
    pendingVinylPlayRef.current = true;
    const player = vinylPlayerRef.current;
    if (!player || !vinylReadyRef.current) return;
    try {
      player.unMute();
      player.setVolume(YOUTUBE_VOLUME);
      player.playVideo();
    } catch {
      // ignore if iframe is still transitioning
    }
  };

  const pauseVinylYouTube = () => {
    pendingVinylPlayRef.current = false;
    const player = vinylPlayerRef.current;
    if (!player || !vinylReadyRef.current) return;
    try {
      player.pauseVideo();
    } catch {
      // ignore if iframe is still transitioning
    }
  };

  const playHelmetYouTube = () => {
    pendingHelmetPlayRef.current = true;
    const player = helmetPlayerRef.current;
    if (!player || !helmetReadyRef.current) return;
    try {
      player.unMute();
      player.setVolume(MAX_YOUTUBE_VOLUME);
      player.playVideo();
    } catch {
      // ignore if iframe is still transitioning
    }
  };

  const pauseHelmetYouTube = () => {
    pendingHelmetPlayRef.current = false;
    const player = helmetPlayerRef.current;
    if (!player || !helmetReadyRef.current) return;
    try {
      player.pauseVideo();
    } catch {
      // ignore if iframe is still transitioning
    }
  };

  useEffect(() => {
    let cancelled = false;

    const createPlayer = (
      YT: YTNamespace,
      container: HTMLDivElement | null,
      videoId: string,
      title: string,
      volume: number,
      readyRef: React.MutableRefObject<boolean>,
      pendingRef: React.MutableRefObject<boolean>
    ): YTPlayer | null => {
      if (!container) return null;
      const host = document.createElement("div");
      container.innerHTML = "";
      container.appendChild(host);

      const player = new YT.Player(host, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: ({ target }) => {
            if (cancelled) return;
            configureYouTubeIframe(target, title);
            readyRef.current = true;
            try {
              target.setVolume(volume);
              if (pendingRef.current) {
                target.unMute();
                target.setVolume(volume);
                target.playVideo();
              }
            } catch {
              // ignore transient API errors
            }
          },
        },
      });

      configureYouTubeIframe(player, title);
      return player;
    };

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled) return;
        vinylPlayerRef.current = createPlayer(
          YT,
          vinylFrameRef.current,
          YOUTUBE_VIDEO_ID,
          "The Black Keys - Weight of Love (Official Audio)",
          YOUTUBE_VOLUME,
          vinylReadyRef,
          pendingVinylPlayRef
        );
        helmetPlayerRef.current = createPlayer(
          YT,
          helmetFrameRef.current,
          MAX_YOUTUBE_VIDEO_ID,
          "Max Verstappen song",
          MAX_YOUTUBE_VOLUME,
          helmetReadyRef,
          pendingHelmetPlayRef
        );
      })
      .catch(() => {
        // ignore if script fails to load
      });

    return () => {
      cancelled = true;
      stopBall();
      vinylReadyRef.current = false;
      helmetReadyRef.current = false;
      try {
        vinylPlayerRef.current?.destroy();
      } catch {
        // ignore
      }
      try {
        helmetPlayerRef.current?.destroy();
      } catch {
        // ignore
      }
      vinylPlayerRef.current = null;
      helmetPlayerRef.current = null;
    };
  }, []);

  const ejectVinyl = () => {
    pauseVinylYouTube();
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
    pauseVinylYouTube();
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

    if (item.id === "padel-racket") {
      racketTrackRef.current = {
        x: e.clientX,
        y: e.clientY,
        t: performance.now(),
        vx: 0,
        vy: 0,
      };
    }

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

    if (state.id === "padel-racket") {
      const now = performance.now();
      const rt = racketTrackRef.current;
      let vx = 0;
      let vy = 0;
      if (rt) {
        const dt = Math.max((now - rt.t) / 1000, 0.008);
        vx = (e.clientX - rt.x) / dt;
        vy = (e.clientY - rt.y) / dt;
      }
      racketTrackRef.current = { x: e.clientX, y: e.clientY, t: now, vx, vy };

      // Check collision against live flying ball (mid-air volley!)
      const board = boardRef.current;
      const bp = ballPhysicsRef.current;
      if (board && bp.active) {
        const rect = board.getBoundingClientRect();
        const rItem = items.find((it) => it.id === "padel-racket");
        if (rItem) {
          const rx = rect.left + ((state.origXPct + dxPct) / 100) * rect.width;
          const ry = rect.top + ((state.origYPct + dyPct) / 100) * rect.height;
          const rw = (rItem.widthPct / 100) * rect.width;
          const rh = rw * 1.04;
          const bCx = bp.x + bp.size * 0.5;
          const bCy = bp.y + bp.size * 0.5;
          if (bCx >= rx && bCx <= rx + rw && bCy >= ry && bCy <= ry + rh * 0.85) {
            strikeBall(bp.x, bp.y, bp.size, vx, vy);
          }
        }
      }
    }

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

      if (state.id === "padel-racket" && !ballPhysicsRef.current.active) {
        const board = boardRef.current;
        const racket = next.find((it) => it.id === "padel-racket");
        const ball = next.find((it) => it.id === "padel-ball");
        if (board && racket && ball) {
          const rCx = racket.xPct + racket.widthPct * 0.5;
          const rCy = racket.yPct + racket.widthPct * 0.42;
          const bCx = ball.xPct + ball.widthPct * 0.5;
          const bCy = ball.yPct + ball.widthPct * 0.5;
          const hitDist = racket.widthPct * 0.46 + ball.widthPct * 0.5;
          if (Math.hypot(rCx - bCx, rCy - bCy) < hitDist) {
            const rect = board.getBoundingClientRect();
            const size = (ball.widthPct / 100) * rect.width;
            const startX = rect.left + (ball.xPct / 100) * rect.width;
            const startY = rect.top + (ball.yPct / 100) * rect.height;
            const rt = racketTrackRef.current;
            strikeBall(startX, startY, size, rt?.vx ?? 0, rt?.vy ?? -300);
          }
        }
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
          playVinylYouTube();
        }
        setIsOverPlayer(false);
        return prev;
      });
    }

    dragStateRef.current = null;
    setDraggingId(null);
  };

  const playerItem = items.find((it) => it.id === "player");
  const helmetItem = items.find((it) => it.id === "helmet-f1");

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
        {playerItem && (
          <div
            className={`vinyl-yt-dock${isPlaying ? "" : " is-hidden"}`}
            style={{
              left: `${playerItem.xPct + playerItem.widthPct * 0.5}%`,
              top: `${Math.max(playerItem.yPct - 4, 2)}%`,
            }}
            aria-hidden={!isPlaying}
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
            <div ref={vinylFrameRef} className="vinyl-yt-frame" />
          </div>
        )}

        {helmetItem && (
          <div
            className={`vinyl-yt-dock${isHelmetPlaying ? "" : " is-hidden"}`}
            style={{
              left: `${helmetItem.xPct + helmetItem.widthPct * 0.5}%`,
              top: `${Math.max(helmetItem.yPct - 2, 2)}%`,
            }}
            aria-hidden={!isHelmetPlaying}
          >
            <div className="vinyl-now-playing">
              <span className="vinyl-now-playing__dot" aria-hidden="true" />
              <span>Tu tu tu du · Max Verstappen</span>
              <a
                href={MAX_YOUTUBE_WATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="vinyl-now-playing__link"
                aria-label="Open Max Verstappen song on YouTube"
              >
                YouTube ↗
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsHelmetPlaying(false);
                  pauseHelmetYouTube();
                }}
                className="vinyl-now-playing__stop"
                aria-label="Close Max Verstappen player"
              >
                ×
              </button>
            </div>
            <div ref={helmetFrameRef} className="vinyl-yt-frame" />
          </div>
        )}

        {items.map((item) => {
          const isDragging = draggingId === item.id;
          const isVinyl = item.id === "vinyl";
          const isPlayer = item.id === "player";
          const isHelmet = item.id === "helmet-f1";
          const isBall = item.id === "padel-ball";

          // Hide standalone vinyl once it's loaded into the turntable player
          if (isVinyl && isPlaying) return null;
          // Hide static ball while it is bouncing around the screen
          if (isBall && ballActive) return null;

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
              onPointerEnter={
                isHelmet
                  ? () => {
                      setIsHelmetPlaying(true);
                      playHelmetYouTube();
                    }
                  : undefined
              }
              onPointerLeave={
                isHelmet
                  ? () => {
                      setIsHelmetPlaying(false);
                      pauseHelmetYouTube();
                    }
                  : undefined
              }
              onPointerDown={(e) => {
                if (isHelmet) {
                  setIsHelmetPlaying(true);
                  playHelmetYouTube();
                }
                handlePointerDown(e, item);
              }}
            >
              {isHelmet && !isHelmetPlaying && (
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

      {ballActive && (
        <img
          ref={liveBallRef}
          src="/images/padel-ball-3d.png"
          alt=""
          aria-hidden="true"
          className="padel-live-ball"
          draggable={false}
        />
      )}
    </section>
  );
}
