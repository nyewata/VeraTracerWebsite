import Link from "next/link";
import { BookOpen, GitBranch, Rocket } from "lucide-react";

const cards = [
  {
    href: "/docs/getting-started",
    icon: Rocket,
    title: "Getting started",
    body: "Install VeraTracer Desktop, open a project, and run your first workflow end to end.",
  },
  {
    href: "/docs/checkpoints",
    icon: GitBranch,
    title: "Checkpoints",
    body: "How VeraTracer turns each step into a restore point, and how to re-run just a range.",
  },
  {
    href: "/docs/verascript",
    icon: BookOpen,
    title: "VeraScript reference",
    body: "The statements available today — load.csv, filter, select and export.csv.",
  },
];

export default function DocsIndexPage() {
  return (
    <>
      <h1>VeraTracer documentation</h1>
      <p className="lede">
        VeraTracer is a checkpoint-based platform for data work. You describe a
        workflow in VeraScript, run it, and every step becomes a point you can
        inspect, branch from, or return to without recomputing the rest.
      </p>

      <div className="not-prose mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map(({ href, icon: Icon, title, body }) => (
          <Link
            key={href}
            href={href}
            className="group no-underline rounded-xl border border-brand-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-[0_12px_32px_rgba(11,31,63,0.07)]"
          >
            <span className="mb-3.5 flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo">
              <Icon className="size-[18px] text-white" strokeWidth={2.25} />
            </span>
            <span className="mb-1.5 block font-heading text-[15.5px] font-semibold text-foreground">
              {title}
            </span>
            <span className="block text-[14px] leading-relaxed text-brand-muted">
              {body}
            </span>
          </Link>
        ))}
      </div>

      <h2>How the pieces fit</h2>
      <p>
        There are three things to know about, and they stack in this order:
      </p>
      <ul>
        <li>
          <strong>VeraScript</strong> is the language. One statement per step,
          each step producing a named value.
        </li>
        <li>
          <strong>Checkpoints</strong> are what VeraTracer records as those
          steps run, so state can be restored rather than recomputed.
        </li>
        <li>
          <strong>A runtime</strong> executes the script — today that is
          VeraTracer Desktop on your own machine.
        </li>
      </ul>

      <h2>A workflow in full</h2>
      <p>
        This is the script a new project opens with. It runs as-is against the
        sample data that ships with the app:
      </p>
      <pre>
        <code>{`// Welcome to VeraTracer Desktop.
// Press Run (Cmd/Ctrl+R) — this workflow works as-is against
// data/customers.csv.

let raw = load.csv("data/customers.csv")
let active = filter(raw, status, "active")
let report = select(active, [id, name, region])
export.csv(report, "data/active-customers.csv")`}</code>
      </pre>
      <p>
        Four statements, four checkpoints. Read{" "}
        <Link href="/docs/getting-started">Getting started</Link> to run it
        yourself.
      </p>

      <h2>Status of this documentation</h2>
      <p>
        These pages cover what VeraTracer Desktop does today. Hosted runs and
        the connector library are still in development, and their reference
        pages will land as those surfaces ship.
      </p>
    </>
  );
}
