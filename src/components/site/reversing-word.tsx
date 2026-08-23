"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The letters flip in reverse order — last character first — so the word
 * appears to rewind itself. Fires on hover, and on a slow timer otherwise.
 *
 * The headline paints its text with `bg-clip-text` + `text-transparent`, i.e.
 * the glyphs are transparent and coloured by an ancestor's clipped gradient.
 * A transformed child becomes its own stacking context and is no longer
 * painted by that ancestor, so a rotating letter would vanish. Each letter
 * therefore paints its own colour while it animates, sampled along the same
 * blue→indigo ramp so the swap is not visible. Nothing is applied at rest,
 * which hands the glyphs back to the gradient.
 */
const RAMP_FROM = [0x63, 0x5b, 0xff]; // #635BFF
const RAMP_TO = [0x4f, 0x46, 0xe5]; // #4F46E5

function rampColor(t: number) {
  const c = RAMP_FROM.map((from, i) =>
    Math.round(from + (RAMP_TO[i] - from) * t),
  );
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

const STAGGER_MS = 70;
/** One letter's flip-away-and-back; matches @keyframes letter-flip. */
const FLIP_MS = 620;
/** A round is two sweeps: last→first, then first→last. One round per trigger. */
const ROUNDS = 1;

/**
 * Delays for one letter across the whole sequence. A round is two sweeps: the
 * wave runs from the final letter back to the first, then forward again. Each
 * sweep is a separate delayed instance of the same keyframe, because a single
 * animation-delay cannot express a wave that changes direction.
 */
function sweepDelays(index: number, count: number) {
  const span = (count - 1) * STAGGER_MS;
  const sweep = span + FLIP_MS;
  const backwards = (count - 1 - index) * STAGGER_MS; // last letter leads
  const forwards = index * STAGGER_MS; // first letter leads
  const delays: number[] = [];
  for (let r = 0; r < ROUNDS; r++) {
    delays.push(r * 2 * sweep + backwards);
    delays.push((r * 2 + 1) * sweep + forwards);
  }
  return { delays, total: ROUNDS * 2 * sweep };
}

export function ReversingWord({
  word,
  intervalMs = 30000,
  firstDelayMs = 6000,
}: {
  word: string;
  intervalMs?: number;
  firstDelayMs?: number;
}) {
  // runId remounts the letters so the CSS animation restarts cleanly.
  const [runId, setRunId] = useState(0);
  const [animating, setAnimating] = useState(false);
  const settleRef = useRef<number | undefined>(undefined);
  // Mirrors `animating` for the guard, so `trigger` needs no state dependency.
  const busyRef = useRef(false);

  const letters = [...word];
  const letterCount = letters.length;
  const settleMs = sweepDelays(0, letterCount).total + 200;

  const trigger = useCallback(() => {
    // Ignore retriggers mid-flip so repeated hovering cannot stutter it.
    if (busyRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busyRef.current = true;
    setRunId((n) => n + 1);
    setAnimating(true);
    // Cleared on a timer rather than `animationend`: if the tab is
    // backgrounded mid-flip the event never arrives, and the word would stay
    // solid-coloured instead of returning to the headline gradient.
    window.clearTimeout(settleRef.current);
    settleRef.current = window.setTimeout(() => {
      busyRef.current = false;
      setAnimating(false);
    }, settleMs);
  }, [settleMs]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let interval: number | undefined;
    const first = window.setTimeout(() => {
      trigger();
      interval = window.setInterval(trigger, intervalMs);
    }, firstDelayMs);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(settleRef.current);
      if (interval) window.clearInterval(interval);
    };
  }, [intervalMs, firstDelayMs, trigger]);

  return (
    // No perspective or transform on this wrapper: either would create a
    // containing block and stop the headline's clipped gradient from painting
    // these glyphs, leaving the word invisible at rest.
    <span aria-label={word} className="inline-block" onMouseEnter={trigger}>
      {letters.map((ch, i) => (
        <span
          key={`${runId}-${i}`}
          aria-hidden
          className={`inline-block ${animating ? "animate-letter-rewind" : ""}`}
          style={
            animating
              ? {
                  // one delayed instance per sweep, so the wave can reverse
                  animation: sweepDelays(i, letterCount)
                    .delays.map(
                      (d) => `letter-flip ${FLIP_MS}ms ease-in-out ${d}ms`,
                    )
                    .join(", "),
                  // paint itself — the ancestor's clipped gradient cannot
                  // reach a transformed child
                  color: rampColor(i / Math.max(letterCount - 1, 1)),
                  WebkitTextFillColor: rampColor(
                    i / Math.max(letterCount - 1, 1),
                  ),
                }
              : undefined
          }
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
