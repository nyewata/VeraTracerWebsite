import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";

export const metadata: Metadata = {
  title: "Settings and commands",
  description: "VeraTracer Desktop's settings, the command palette, and Go to File.",
};

const SECTIONS: { title: string; rows: [string, string][] }[] = [
  {
    title: "Appearance",
    rows: [["Theme", "System, Light or Dark. System follows your computer's setting."]],
  },
  {
    title: "Editor",
    rows: [
      ["Font size", "The size of the script in Script mode and its margin."],
      ["Tab size", "How many spaces the Tab key inserts: 2, 4 or 8."],
      ["Line wrapping", "Wrap long lines of a script instead of scrolling sideways."],
      ["Format on save", "Remove spaces left at the ends of lines when a script is saved."],
    ],
  },
  {
    title: "Workspace",
    rows: [
      ["Auto save", "Save a script one second after you stop typing."],
      ["Data folder", "The folder that relative load and export paths are read from and written to."],
    ],
  },
  {
    title: "Runs",
    rows: [
      [
        "Threads",
        "How many processor cores a run may use; 0 uses all of them. Fewer need less memory on very large files. Takes effect after a restart.",
      ],
      [
        "Checkpoint folder",
        "Where each step's saved results go, inside the project. VeraTracer only ever removes results it saved itself, and will not use a folder that holds anything else.",
      ],
    ],
  },
  {
    title: "Layout",
    rows: [["Sidebar width, Inspector width, Bottom panel height", "The sizes of the panes. Dragging a pane's edge sets them too."]],
  },
];

export default function SettingsPage() {
  return (
    <>
      <h1>Settings and commands</h1>
      <p className="lede">
        Settings belong to your copy of VeraTracer, not to a project: they stay the same whichever project you open.
      </p>

      <h2 id="settings">Settings</h2>
      <p>
        Choose <strong>VeraTracer Desktop › Settings…</strong> on macOS, or <strong>Edit › Settings…</strong> on Windows
        and Linux (⌘, or Ctrl+,). The gear at the bottom of the bar on the far left opens them too.
      </p>
      <AppShot
        id="settings"
        alt="The Settings window with Appearance (Theme: System, Light, Dark), Editor (font size, tab size, line wrapping, format on save) and Workspace (auto save, data folder)."
      />
      {SECTIONS.map((section) => (
        <section key={section.title}>
          <h3 id={section.title.toLowerCase()}>{section.title}</h3>
          <dl className="docs-params">
            {section.rows.map(([name, text]) => (
              <div key={name}>
                <dt>
                  <strong className="docs-field-name">{name}</strong>
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p>
        <strong>Reset</strong>, at the top of the window, puts every setting back to how it was when VeraTracer was
        installed.
      </p>

      <h2 id="command-palette">The command palette</h2>
      <p>
        Every menu command, searchable: choose <strong>View › Command Palette…</strong> (⇧⌘P), type a few letters of what
        you want, and press Return.
      </p>
      <AppShot
        id="command-palette"
        alt="The command palette with run typed: Run Analysis, Run for Evidence, Validate, Export Results CSV, Verify Evidence Record and others, each with its shortcut."
      />
      <p>
        <strong>View › Go to File…</strong> (⌘P) works the same way for the project&apos;s files. All the shortcuts are on{" "}
        <Link href="/docs/app/shortcuts">Keyboard shortcuts</Link>.
      </p>
    </>
  );
}
