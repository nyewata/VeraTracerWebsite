"use client";

import { useEffect, useRef } from "react";

/**
 * A cursor-following glow, previously built on framer-motion springs. It is
 * purely decorative and hidden below `lg`, so it was a poor reason to put an
 * animation library on the homepage's critical path.
 *
 * The spring is replaced by exponential smoothing on a rAF loop, and the
 * result is written to a CSS custom property so the paint happens entirely in
 * the compositor without a React render per frame.
 */
const SMOOTHING = 0.12;

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip the whole loop for anyone who has asked for less motion, and for
    // touch/coarse pointers where there is no cursor to follow.
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce), (hover: none)",
    );
    if (media.matches) return;

    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let frame = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * SMOOTHING;
      currentY += (targetY - currentY) * SMOOTHING;
      el.style.setProperty("--glow-x", `${currentX}px`);
      el.style.setProperty("--glow-y", `${currentY}px`);
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block"
      style={{
        background:
          "radial-gradient(560px circle at var(--glow-x, -500px) var(--glow-y, -500px), rgba(40,108,255,0.06), transparent 70%)",
      }}
    />
  );
}
