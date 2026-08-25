/**
 * The soft colour wash behind every page.
 *
 * These glows used to be `blur-[130px]` / `blur-[140px]` over a radial
 * gradient. A CSS blur expands its layer bounds by roughly 3σ on every side,
 * so a 560px circle at σ=130 rasterises into a ~1345px buffer — about 62MB of
 * texture at an iPhone's DPR of 3, and the pair of them came to ~126MB. Worse,
 * both sit on infinite `scale()` animations, so the result cannot be cached
 * and gets re-blurred as they drift. Desktop GPUs absorb that; iOS Safari,
 * which caps how much a tab may hold, stalled for many seconds before it
 * could present a first frame.
 *
 * The blur was close to redundant anyway: `radial-gradient(closest-side, …,
 * transparent)` is already a smooth falloff to nothing. Widening the gradient
 * to cover the footprint the blur used to spread into reproduces the look with
 * no filter, no offscreen buffer, and no re-rasterisation while it drifts.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-brand-bg" />
      <div
        className="animate-drift-slow absolute -top-[420px] left-[-32%] h-[1340px] w-[1340px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, rgba(40,108,255,0.13), rgba(40,108,255,0.07) 45%, transparent 72%)",
        }}
      />
      <div
        className="animate-drift-slower absolute -top-[300px] right-[-38%] h-[1360px] w-[1360px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,169,255,0.15), rgba(99,169,255,0.08) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,31,63,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(11,31,63,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(70% 45% at 50% 0%, black, transparent 80%)",
        }}
      />
    </div>
  );
}
