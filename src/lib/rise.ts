import type { CSSProperties } from "react";

/**
 * Inline custom properties for the `rise-in` / `reveal` keyframes in
 * globals.css. These entrance animations used to be framer-motion
 * `initial`/`animate` pairs, which rendered the markup at opacity:0 in the
 * prerendered HTML and left the page blank until the bundle hydrated.
 */
type RiseStyle = CSSProperties &
  Record<
    "--rise-y" | "--rise-delay" | "--rise-duration" | "--rise-scale",
    string
  >;

export function rise(y = 22, delay = 0, duration = 0.7, scale = 1): RiseStyle {
  return {
    "--rise-y": `${y}px`,
    "--rise-delay": `${delay}s`,
    "--rise-duration": `${duration}s`,
    "--rise-scale": `${scale}`,
  } as RiseStyle;
}
