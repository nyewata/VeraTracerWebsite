export type DocsLink = { href: string; label: string };
export type DocsGroup = { title: string; links: DocsLink[] };

export const docsNav: DocsGroup[] = [
  {
    title: "Start here",
    links: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/getting-started", label: "Getting started" },
      { href: "/docs/tutorial", label: "Worked example" },
    ],
  },
  {
    title: "The desktop app",
    links: [
      { href: "/docs/interface", label: "Interface tour" },
      { href: "/docs/shortcuts", label: "Keyboard shortcuts" },
    ],
  },
  {
    title: "Cloud",
    links: [{ href: "/docs/hosted-runs", label: "Hosted runs" }],
  },
  {
    title: "Core concepts",
    links: [{ href: "/docs/checkpoints", label: "Checkpoints" }],
  },
  {
    title: "VeraScript",
    links: [
      { href: "/docs/verascript", label: "Language overview" },
      { href: "/docs/verascript/statements", label: "Statements" },
      { href: "/docs/verascript/conventions", label: "Conventions" },
    ],
  },
];

/** Flat, in-reading-order list — powers the prev/next footer links. */
export const docsOrder: DocsLink[] = docsNav.flatMap((g) => g.links);
