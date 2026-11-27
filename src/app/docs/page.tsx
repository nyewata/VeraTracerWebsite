import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { operationHref } from "@/components/docs/docs-nav";
import { VeraCode } from "@/components/docs/vera-code";

export const metadata: Metadata = {
  title: { absolute: "VeraTracer Docs" },
  description: "Learn VeraTracer: write analyses in VeraScript, or use the desktop app's tools. Every example runs.",
};

const POPULAR = ["load", "filter", "join", "summarize", "duplicates", "gaps", "age", "sample"];

export default function DocsHomePage() {
  return (
    <>
      <h1>VeraTracer documentation</h1>
      <p className="lede">
        Two ways to do the same analysis: write it as a script, or build it with the app&apos;s tools — each tool you
        apply writes one line of the script. Start with whichever suits you; the two always agree.
      </p>

      <div className="docs-doors">
        <Link href="/docs/script" className="no-underline">
          <span className="door-title">
            Script <ArrowRight className="size-4" aria-hidden />
          </span>
          <span>
            The VeraScript language: a guide for people who have never coded, every operation and function with examples
            and their real results, and complete audit tests.
          </span>
        </Link>
        <Link href="/docs/app" className="no-underline">
          <span className="door-title">
            Visual <ArrowRight className="size-4" aria-hidden />
          </span>
          <span>
            Build the same analyses with menus and forms in VeraTracer Desktop, step by step with screenshots: every
            tool, the result table, and the evidence features.
          </span>
        </Link>
      </div>

      <h2 id="new">New to VeraTracer?</h2>
      <p>
        <Link href="/docs/script/first-script">Your first script</Link> takes about ten minutes and covers most of what
        every analysis uses. It runs on a <Link href="/docs/script#sample-project">sample project</Link> you can
        download, so your results will match the page.
      </p>
      <VeraCode
        code={[
          'let invoices = load.csv("data/invoices.csv")',
          'let paid = filter(invoices, status == "PAID")',
          "let dupes = duplicates(paid, by: [vendor_id, amount])",
        ].join("\n")}
      />

      <h2 id="looking-something-up">Looking something up?</h2>
      <p>
        Press <kbd className="docs-kbd">⌘K</kbd> (or <kbd className="docs-kbd">Ctrl K</kbd>) to search. Search knows the
        words you may already use — <em>vlookup</em>, <em>classify</em>, <em>aging</em>, <em>sample size</em> — and
        finds the operation that does it. The ones people look up most:
      </p>
      <p className="docs-chips">
        {POPULAR.map((verb) => (
          <Link key={verb} href={operationHref(verb)}>
            <code>{verb}</code>
          </Link>
        ))}
      </p>
    </>
  );
}
