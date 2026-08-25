"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Pointer-tracking tilt and glow. This was five framer-motion springs; it is
 * now one rAF loop writing CSS custom properties, so the card never re-renders
 * while the pointer moves and the library stays out of the bundle.
 */
const SMOOTHING = 0.16;
const MAX_TILT = 10;

export function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No cursor to track on touch, and nothing to animate under reduced motion.
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce), (hover: none)",
    );
    if (media.matches) return;

    const target = { rx: 0, ry: 0, gx: 0.5, gy: 0.5 };
    const current = { ...target };
    let frame = 0;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      target.gx = px;
      target.gy = py;
      target.ry = (px - 0.5) * MAX_TILT;
      target.rx = (0.5 - py) * MAX_TILT;
    };

    const handleLeave = () => {
      target.rx = 0;
      target.ry = 0;
    };

    const tick = () => {
      for (const k of ["rx", "ry", "gx", "gy"] as const) {
        current[k] += (target[k] - current[k]) * SMOOTHING;
      }
      el.style.setProperty("--tilt-x", `${current.rx}deg`);
      el.style.setProperty("--tilt-y", `${current.ry}deg`);
      el.style.setProperty("--glow-x", `${current.gx * 100}%`);
      el.style.setProperty("--glow-y", `${current.gy * 100}%`);
      frame = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform:
          "perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(40,108,255,0.08), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}
