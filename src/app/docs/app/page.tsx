import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";
import { Topics } from "@/components/docs/page-bits";
import { APP_MENUS, appToolHref, toolsIn } from "@/content/app/tools";

export const metadata: Metadata = {
  title: "VeraTracer Desktop",
  description: "Using VeraTracer Desktop: projects, tools, steps, the result table and evidence, with screenshots of each.",
};

export default function AppOverviewPage() {
  return (
    <>
      <h1>VeraTracer Desktop</h1>
      <p className="lede">
        Open your data, apply a tool, look at the result, and carry on. Each tool you apply becomes a step you can
        change, re-run on new data, and prove to a reviewer.
      </p>

      <AppShot
        id="window"
        labels={false}
        priority
        alt="VeraTracer Desktop showing the Duplicate payments test: the project and its steps on the left, the six duplicate invoices in the table on the right."
        caption="The sample project's Duplicate payments test: three steps, and the six invoices it found."
      />

      <h2 id="how-it-works">How it works</h2>
      <p>
        You work in a <strong>project</strong>: a folder holding your data, your analyses, what you export, and the
        evidence of each run. An <strong>analysis</strong> is a list of steps. You add a step by choosing a tool from the{" "}
        <strong>Data</strong>, <strong>Prepare</strong> or <strong>Analyze</strong> menu and filling in its form; the table
        then shows that step&apos;s result. Click any earlier step to see its result again.
      </p>
      <p>
        Behind each step is one line of VeraScript, the language the{" "}
        <Link href="/docs/script">Script documentation</Link> describes. You never have to read it. If you want to,{" "}
        <Link href="/docs/app/script-mode">Script mode</Link> shows the whole analysis as text, and the two views always
        agree.
      </p>

      <h2 id="start">Start here</h2>
      <Topics
        prose
        items={[
          {
            href: "/docs/app/first-analysis",
            name: "Your first analysis",
            summary: "Run a duplicate-payments test on the sample project, change it, and export the result. About ten minutes.",
          },
          { href: "/docs/app/interface", name: "Tour of the window", summary: "What each part of the window is for." },
          { href: "/docs/app/guided-tests", name: "Guided audit tests", summary: "Five classic tests, ready to run on planted data." },
        ]}
      />

      <h2 id="topics">Topics</h2>
      <Topics
        prose
        items={[
          { href: "/docs/app/projects", name: "Projects", summary: "Create, open and close a project, and what its four places hold." },
          { href: "/docs/app/data", name: "Importing data", summary: "Bring CSV, Excel and Parquet files in, and look at them before you start." },
          { href: "/docs/app/tools", name: "Applying a tool", summary: "Open a tool, fill in its form, and add its step." },
          { href: "/docs/app/steps", name: "Steps", summary: "Choose, change, remove and re-run steps, and undo a change." },
          { href: "/docs/app/results", name: "The result table", summary: "Totals, find, copy, and filtering by a value you can see." },
          { href: "/docs/app/evidence", name: "Evidence and Verify", summary: "Seal a run, re-perform it, and give a reviewer a workpaper." },
          { href: "/docs/app/packages", name: "Packages and new data", summary: "Send an analysis in one file, and run it on next quarter's data." },
          { href: "/docs/app/script-mode", name: "Script mode", summary: "The same analysis as VeraScript text." },
          { href: "/docs/app/settings", name: "Settings and commands", summary: "Theme, editor and workspace settings, and the command palette." },
          { href: "/docs/app/shortcuts", name: "Keyboard shortcuts", summary: "Every shortcut, for macOS, Windows and Linux." },
        ]}
      />

      <h2 id="tools">Every tool</h2>
      <p>Each tool has a page with its form, what every field does, and the step it writes.</p>
      {APP_MENUS.map((menu) => (
        <section key={menu}>
          <h3 id={`menu-${menu.toLowerCase()}`}>{menu} menu</h3>
          <p>
            {toolsIn(menu).map((v, at) => (
              <span key={v.verb}>
                {at > 0 ? " · " : ""}
                <Link href={appToolHref(v.verb)}>{v.label}</Link>
              </span>
            ))}
          </p>
        </section>
      ))}
    </>
  );
}
