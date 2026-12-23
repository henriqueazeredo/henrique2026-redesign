"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Project, Shot } from "@/data/portfolio";

interface HomeClientProps {
  projects: Project[];
  shots: Shot[];
}

interface CloudItem {
  id: string;
  kind: "project" | "shot";
  title: string;
  subtitle: string;
  description: string;
  src: string;
  href?: string;
  aspect: number; // width / height
  // unit sphere position
  bx: number;
  by: number;
  bz: number;
}

/**
 * Generates evenly distributed 3D spherical coordinates (Fibonacci sphere)
 * pushed outward so the center stays airy on pure white like gionatannese.com.
 */
function fibonacciSphere(index: number, total: number) {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi) * 0.78,
    z: Math.sin(phi) * Math.sin(theta),
  };
}

export function HomeClient({ projects, shots }: HomeClientProps) {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showOverview, setShowOverview] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Rotation & interaction physics stored in refs for silky 60fps
  const rotRef = useRef({
    yaw: 0.25,
    pitch: -0.06,
    velYaw: 0.0012,
    velPitch: 0,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    dragDist: 0,
  });

  const selectedRef = useRef<string | null>(null);
  const hoveredRef = useRef<string | null>(null);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  // 18 floating items: all 4 Case Studies + 14 curated Shots
  const items = useMemo<CloudItem[]>(() => {
    const projectItems = projects.map((p) => ({
      id: `project-${p.slug}`,
      kind: "project" as const,
      title: p.title,
      subtitle: p.discipline,
      description: p.shortDescription,
      src: p.cover,
      href: `/projects/${p.slug}`,
      aspect: p.coverWidth / p.coverHeight,
    }));

    const pickedShots = shots.slice(0, 14).map((s) => ({
      id: s.id,
      kind: "shot" as const,
      title: s.title,
      subtitle: s.category,
      description:
        "Selected visual exploration from Henrique Azeredo's digital design archive — focusing on composition, typography, and interface clarity.",
      src: s.src,
      aspect: s.width / s.height,
    }));

    const combined = [...projectItems, ...pickedShots];
    return combined.map((item, idx) => {
      const pos = fibonacciSphere(idx, combined.length);
      return {
        ...item,
        bx: pos.x,
        by: pos.y,
        bz: pos.z,
      };
    });
  }, [projects, shots]);

  const activeItem = useMemo(() => {
    const id = selectedId ?? hoveredId;
    if (!id) return null;
    return items.find((i) => i.id === id) ?? null;
  }, [items, selectedId, hoveredId]);

  const selectedItem = useMemo(() => {
    if (!selectedId) return null;
    return items.find((i) => i.id === selectedId) ?? null;
  }, [items, selectedId]);

  // Lock body scroll on the Creative Space homepage
  useEffect(() => {
    document.body.classList.add("is-creative-space");
    return () => {
      document.body.classList.remove("is-creative-space");
    };
  }, []);

  // Escape dismisses zoom / overview
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showOverview) {
          setShowOverview(false);
        } else if (selectedId) {
          setSelectedId(null);
          setCursorVisible(false);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, showOverview]);

  // Main 3D spherical cloud animation loop with center-cluster load expansion
  useEffect(() => {
    let raf = 0;
    let expand = 0;
    let isReady = false;
    let expandDelay: ReturnType<typeof setTimeout> | undefined;

    const triggerExpand = () => {
      if (isReady) return;
      // Short beat so the user clearly sees the tight cluster before it blooms outward
      expandDelay = setTimeout(() => {
        isReady = true;
        rotRef.current.velYaw = 0.016;
      }, 220);
    };

    const imgs = cardRefs.current
      .map((el) => el?.querySelector("img"))
      .filter((img): img is HTMLImageElement => Boolean(img));

    const checkImages = () => {
      if (imgs.length === 0 || imgs.every((img) => img.complete)) {
        triggerExpand();
      }
    };

    if (document.readyState === "complete") {
      checkImages();
    } else {
      window.addEventListener("load", checkImages, { once: true });
    }

    const onImgLoad = () => checkImages();
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", onImgLoad, { once: true });
        img.addEventListener("error", onImgLoad, { once: true });
      }
    });

    // Safety fallback so slow networks never stall expansion
    const fallbackTimer = setTimeout(triggerExpand, 1400);

    const animate = () => {
      const r = rotRef.current;
      const stage = stageRef.current;
      const w = stage?.clientWidth ?? window.innerWidth;
      const h = stage?.clientHeight ?? window.innerHeight;
      const minDim = Math.min(w, h);

      if (isReady && expand < 1) {
        expand += (1 - expand) * 0.055;
        if (expand > 0.998) expand = 1;
      }

      // 0.045 keeps all cards tightly clustered at center until loaded, then blooms to 1.0
      const spread = 0.045 + 0.955 * expand;

      // Radius scales nicely across desktop/laptop/mobile
      const rx = Math.min(w * 0.36, 440) * spread;
      const ry = Math.min(h * 0.32, 275) * spread;
      const rz = Math.min(minDim * 0.42, 340) * spread;

      // Gentle cursor tilt easing
      r.mouseX += (r.targetMouseX - r.mouseX) * 0.06;
      r.mouseY += (r.targetMouseY - r.mouseY) * 0.06;

      // Apply inertia when nothing is zoomed
      if (!selectedRef.current && !r.isDragging) {
        r.yaw += r.velYaw;
        r.pitch += r.velPitch;
        // Blend velocity softly back toward gentle ambient drift
        r.velYaw += (0.0014 - r.velYaw) * 0.025;
        r.velPitch *= 0.94;
        // Keep pitch gently bounded
        r.pitch = Math.max(-0.55, Math.min(0.55, r.pitch));
      }

      const yaw = r.yaw + r.mouseX * 0.18 * expand;
      const pitch = r.pitch - r.mouseY * 0.14 * expand;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      for (let i = 0; i < items.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const item = items[i];

        if (selectedRef.current === item.id) {
          // Zoomed card is handled smoothly by CSS class (.is-selected)
          el.style.transform = `translate3d(-50%, -50%, 0) scale(1)`;
          el.style.zIndex = "80";
          el.style.opacity = "1";
          continue;
        }

        // Rotate unit vector around Y then X
        const x1 = item.bx * cosY - item.bz * sinY;
        const z1 = item.bx * sinY + item.bz * cosY;
        const y2 = item.by * cosP - z1 * sinP;
        const z2 = item.by * sinP + z1 * cosP;

        // Perspective projection
        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const perspective = 680 / (680 - z2 * rz * 0.65);
        const px = x1 * rx * perspective;
        const py = y2 * ry * perspective;

        const isHovered = hoveredRef.current === item.id;
        const scale =
          (0.82 * (1 - expand) + (0.58 + depth * 0.56) * expand) *
          (isHovered ? 1.18 : 1);

        const opacity = selectedRef.current ? 0 : 1;

        el.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), calc(-50% + ${py.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(isHovered ? 60 : Math.round(depth * 40) + 1);
        el.style.opacity = String(opacity);
      }

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(raf);
      if (expandDelay) clearTimeout(expandDelay);
      clearTimeout(fallbackTimer);
      window.removeEventListener("load", checkImages);
      imgs.forEach((img) => {
        img.removeEventListener("load", onImgLoad);
        img.removeEventListener("error", onImgLoad);
      });
    };
  }, [items]);

  // Wheel orbits the 3D cloud with inertia
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (selectedId) return;
    const r = rotRef.current;
    r.velYaw += e.deltaY * 0.00018 + e.deltaX * 0.00018;
    r.velPitch += e.deltaY * 0.00004;
    // clamp max speed
    r.velYaw = Math.max(-0.045, Math.min(0.045, r.velYaw));
    r.velPitch = Math.max(-0.02, Math.min(0.02, r.velPitch));
  };

  // Drag to orbit + cursor-follow label position
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = rotRef.current;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    r.targetMouseX = nx;
    r.targetMouseY = ny;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 12}px, 0)`;
    }

    if (r.isDragging && !selectedId) {
      const dx = e.clientX - r.lastX;
      const dy = e.clientY - r.lastY;
      r.lastX = e.clientX;
      r.lastY = e.clientY;
      r.dragDist += Math.hypot(dx, dy);
      r.yaw += dx * 0.0065;
      r.pitch = Math.max(-0.6, Math.min(0.6, r.pitch + dy * 0.005));
      r.velYaw = dx * 0.0012;
      r.velPitch = dy * 0.0008;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = rotRef.current;
    r.isDragging = true;
    r.lastX = e.clientX;
    r.lastY = e.clientY;
    r.dragDist = 0;
  };

  const handlePointerUp = () => {
    rotRef.current.isDragging = false;
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && selectedId) {
      setSelectedId(null);
      setShowOverview(false);
      setCursorVisible(false);
    }
  };

  const handleCardClick = (item: CloudItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (rotRef.current.dragDist > 8) return;

    if (selectedId !== item.id) {
      setSelectedId(item.id);
      setShowOverview(false);
      setCursorVisible(true);
      return;
    }

    // Second click on zoomed card:
    if (item.kind === "project" && item.href) {
      router.push(item.href);
    } else {
      setShowOverview((v) => !v);
    }
  };

  const cursorLabel =
    selectedItem?.kind === "project"
      ? "View"
      : showOverview
        ? "Close Overview"
        : "Overview";

  return (
    <main
      ref={stageRef}
      className={`gn-space${selectedId ? " has-selection" : ""}`}
      onWheel={handleWheel}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        rotRef.current.isDragging = false;
        setHoveredId(null);
        setCursorVisible(false);
      }}
      onClick={handleBackgroundClick}
      aria-label="Creative Space"
    >
      <div className="gn-cloud">
        {items.map((item, idx) => {
          const isSelected = selectedId === item.id;
          const maxSide = 128;
          const baseWidth =
            item.aspect >= 1 ? maxSide : Math.round(maxSide * item.aspect);
          const baseHeight =
            item.aspect >= 1 ? Math.round(maxSide / item.aspect) : maxSide;

          return (
            <button
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              className={`gn-card${isSelected ? " is-selected" : ""}${
                isSelected && showOverview ? " is-overview-open" : ""
              }`}
              style={
                isSelected
                  ? undefined
                  : {
                      width: `${baseWidth}px`,
                      height: `${baseHeight}px`,
                    }
              }
              onMouseEnter={() => {
                setHoveredId(item.id);
                if (isSelected) setCursorVisible(true);
              }}
              onMouseLeave={() => {
                setHoveredId((curr) => (curr === item.id ? null : curr));
                if (isSelected) setCursorVisible(false);
              }}
              onClick={(e) => handleCardClick(item, e)}
              aria-label={item.title}
            >
              <img src={item.src} alt={item.title} draggable={false} />
            </button>
          );
        })}
      </div>

      {/* Overview text revealed on 2nd click of a shot */}
      {selectedItem && showOverview && (
        <div
          className="gn-overview-panel"
          onClick={(e) => {
            e.stopPropagation();
            setShowOverview(false);
          }}
        >
          <p>{selectedItem.description}</p>
        </div>
      )}

      {/* Transient bottom-center caption (Gionatan style) */}
      <div
        className={`gn-caption${activeItem ? " is-visible" : ""}`}
        aria-live="polite"
      >
        {activeItem && (
          <>
            <span className="gn-caption__title">{activeItem.title}</span>
            {activeItem.subtitle && (
              <span className="gn-caption__sub">{activeItem.subtitle}</span>
            )}
          </>
        )}
      </div>

      {/* Cursor-following mix-blend label when zoomed */}
      <div
        ref={cursorRef}
        className={`gn-cursor-label${selectedItem && cursorVisible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        {cursorLabel}
      </div>
    </main>
  );
}
