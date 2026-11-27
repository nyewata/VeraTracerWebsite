import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // The documentation was reorganised into Script and App areas; old links
  // keep working.
  async redirects() {
    return [
      ["/docs/getting-started", "/docs/script/first-script"],
      ["/docs/tutorial", "/docs/script/recipes"],
      ["/docs/checkpoints", "/docs/script/guide/checkpoints"],
      ["/docs/verascript", "/docs/script"],
      ["/docs/verascript/statements", "/docs/script/operations"],
      ["/docs/verascript/conventions", "/docs/script/guide/steps"],
      ["/docs/interface", "/docs/app/interface"],
      ["/docs/shortcuts", "/docs/app/shortcuts"],
      ["/docs/hosted-runs", "/docs/app/hosted-runs"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
