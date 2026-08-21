"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const springX = useSpring(x, { damping: 40, stiffness: 200, mass: 0.5 });
  const springY = useSpring(y, { damping: 40, stiffness: 200, mass: 0.5 });
  const background = useMotionTemplate`radial-gradient(560px circle at ${springX}px ${springY}px, rgba(40,108,255,0.06), transparent 70%)`;

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block"
      style={{ background }}
    />
  );
}
