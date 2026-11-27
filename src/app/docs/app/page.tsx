import type { Metadata } from "next";
import Link from "next/link";
import { Callout, Topics } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "VeraTracer Desktop",
  description: "Using VeraTracer Desktop: the window, the tools and the evidence features.",
};

export default function AppOverviewPage() {
  return (
    <>
      <h1>VeraTracer Desktop</h1>
      <p className="lede">
        VeraTracer Desktop is where you run analyses: open a project, apply tools from the Data, Prepare and Analyze
        menus, and every tool becomes a step you can inspect, change and re-run.
      </p>
      <Callout>
        <p>
          A step-by-step guide to the app, with screenshots of each tool, is being written. Until it is here, every
          tool in the app has a matching page in the <Link href="/docs/script/operations">Script reference</Link> — the
          app&apos;s menus and the reference are grouped the same way, and each operation&apos;s page says where its tool
          is in the app.
        </p>
      </Callout>
      <h2 id="pages">In this section</h2>
      <Topics
        prose
        items={[
          { href: "/docs/app/interface", name: "Interface tour", summary: "The parts of the window and what each is for." },
          { href: "/docs/app/shortcuts", name: "Keyboard shortcuts", summary: "Every shortcut, for macOS, Windows and Linux." },
          { href: "/docs/app/hosted-runs", name: "Hosted runs", summary: "Running analyses in the cloud, which is in development." },
        ]}
      />
    </>
  );
}
