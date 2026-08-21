export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-brand-bg" />
      <div
        className="absolute -top-48 left-[-10%] h-[560px] w-[560px] rounded-full opacity-50 blur-[130px] animate-drift-slow"
        style={{
          background:
            "radial-gradient(closest-side, rgba(40,108,255,0.11), transparent)",
        }}
      />
      <div
        className="absolute top-[4%] right-[-15%] h-[520px] w-[520px] rounded-full opacity-45 blur-[140px] animate-drift-slower"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,169,255,0.13), transparent)",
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
