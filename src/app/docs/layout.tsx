import type { Metadata } from "next";
import { DocsShell } from "@/components/docs/docs-shell";
import { areas } from "@/components/docs/docs-nav";
import { buildSearchIndex } from "@/lib/docs-search";

export const metadata: Metadata = {
  title: {
    default: "VeraTracer Docs",
    template: "%s — VeraTracer Docs",
  },
  description:
    "Documentation for VeraTracer: the VeraScript language, every operation and function, complete audit tests, and the desktop app.",
};

// Built once per build on the server; the shell gets plain data.
const index = buildSearchIndex();

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DocsShell areas={areas} index={index}>
      {children}
    </DocsShell>
  );
}
