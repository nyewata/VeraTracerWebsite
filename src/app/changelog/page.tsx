import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { LAUNCH_DATE_LONG } from "@/lib/launch";
import { CURRENT_VERSION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog — VeraTracer",
  description:
    "What has changed in VeraTracer Desktop, including the work still outstanding before launch.",
};

type Entry = {
  version: string;
  date: string;
  tag?: string;
  summary: string;
  added?: string[];
  changed?: string[];
  removed?: string[];
};

const entries: Entry[] = [
  {
    version: "1.0",
    date: LAUNCH_DATE_LONG,
    tag: "Planned",
    summary:
      "First public release, macOS only. Windows and Linux builds follow once the packaging and signing pipeline covers them.",
  },
  {
    version: CURRENT_VERSION,
    date: "August 2026",
    tag: "Pre-release",
    summary:
      "The build that turned the prototype into something you can do real work in. Before this, every file lived in browser state — nothing round-tripped to disk.",
    added: [
      "Real filesystem access: open a folder as a workspace, read and write files on disk, and save where you expect.",
      "Recent files and folders, surfaced in the empty state and the command palette.",
      "Project lifecycle: a welcome screen with New, Open, Recents and Sample, and the last project reopened on launch.",
      "Command palette (⌘⇧P) over every editor action, and quick open (⌘P) over workspace files.",
      "Find and replace in the editor.",
      "Settings that persist to disk — theme, editor font size, tab size, line wrapping, auto-save, default data folder and pane layout.",
      "Light, dark and system themes, including the editor's syntax colours.",
      "A stop button for a run in progress, and live diagnostics routed into the Problems panel.",
      "Unsaved-changes guards on tab close, file delete and window close.",
      "Window size and position restored between launches.",
    ],
    changed: [
      "Native menu items are wired to real actions instead of being decorative.",
      "Keyboard shortcuts are owned by the OS menu, so ⌘S, ⌘O, ⌘N and ⌘W behave as they do in any other app.",
      "Rename uses the inline editor already used by the explorer, replacing browser prompt dialogs.",
      "Run failures land in the Problems panel rather than an alert box.",
      "Result panels stay empty until a real run — sample numbers only appear in the sample workspace.",
    ],
    removed: [
      "“Open to Side”, which was a duplicate of Open rather than a split view.",
    ],
  },
];

const notBuilding = [
  "Split editor and multi-window",
  "Git integration",
  "Extensions and LSP",
  "External file-change watching",
];

const tagStyle: Record<string, string> = {
  Planned: "border-brand-line bg-brand-surface-2 text-brand-muted-2",
  "Pre-release": "border-brand-blue/25 bg-brand-blue/8 text-brand-blue",
};

export default function ChangelogPage() {
  return (
    <PageShell
      eyebrow="Changelog"
      title="What has changed"
      lede="VeraTracer Desktop is pre-release. This page tracks what has landed, what is planned, and what we have deliberately left out."
    >
      {entries.map((entry) => (
        <section key={entry.version} className="not-prose mb-14">
          <div className="mb-3 flex flex-wrap items-baseline gap-3">
            <h2 className="!mt-0 !mb-0 font-heading text-[22px] font-semibold">
              {entry.version}
            </h2>
            {entry.tag && (
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] ${tagStyle[entry.tag]}`}
              >
                {entry.tag}
              </span>
            )}
            <span className="font-mono text-[12.5px] text-brand-muted-2">
              {entry.date}
            </span>
          </div>

          <p className="mb-5 text-pretty text-[15.5px] leading-relaxed text-brand-muted">
            {entry.summary}
          </p>

          {(
            [
              ["Added", entry.added],
              ["Changed", entry.changed],
              ["Removed", entry.removed],
            ] as const
          ).map(([label, items]) =>
            items && items.length > 0 ? (
              <div key={label} className="mb-5">
                <h3 className="!mt-0 !mb-2 font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
                  {label}
                </h3>
                <ul className="flex flex-col gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[15px] leading-relaxed text-brand-muted"
                    >
                      <span className="mt-[9px] size-1 shrink-0 rounded-full bg-brand-blue/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null,
          )}
        </section>
      ))}

      <hr />

      <h2>Not on the roadmap yet</h2>
      <p>
        These come up often enough to be worth stating plainly. They are not
        being worked on, and we would rather say so than imply they are close:
      </p>
      <ul>
        {notBuilding.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>
        If one of these blocks you,{" "}
        <Link href="/contact">tell us</Link> — that is how things get
        reprioritised.
      </p>
    </PageShell>
  );
}
