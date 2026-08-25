import type { ReactNode } from "react";

/**
 * Scroll-reveal wrappers. These ship no JavaScript at all — the animation is a
 * CSS scroll-driven timeline (see `.reveal` in globals.css), and the base state
 * is visible, so content is never gated on a bundle arriving. They replace the
 * framer-motion `whileInView` variants these components used to render.
 */
export function Reveal({
  children,
  y = 22,
  className,
}: {
  children: ReactNode;
  y?: number;
  className?: string;
}) {
  return (
    <div
      className={className ? `reveal ${className}` : "reveal"}
      style={{ "--rise-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/** Children animate in sequence via `[data-stagger]` rules in globals.css. */
export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className} data-stagger="">
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className ? `reveal ${className}` : "reveal"}>
      {children}
    </div>
  );
}
