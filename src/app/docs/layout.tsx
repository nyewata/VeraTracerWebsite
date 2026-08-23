import type { Metadata } from "next";
import { DocsShell } from "@/components/docs/docs-shell";

export const metadata: Metadata = {
  title: {
    default: "VeraTracer Docs",
    template: "%s — VeraTracer Docs",
  },
  description:
    "Documentation and guides for VeraTracer: VeraScript, checkpoints, and running workflows on the desktop or in the cloud.",
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell>{children}</DocsShell>;
}
