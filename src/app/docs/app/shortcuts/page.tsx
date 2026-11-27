import type { Metadata } from "next";
import Link from "next/link";
import { ShortcutsTable } from "@/components/docs/shortcuts-table";

export const metadata: Metadata = { title: "Keyboard shortcuts" };

export default function ShortcutsPage() {
  return (
    <>
      <h1>Keyboard shortcuts</h1>
      <p className="lede">
        Every binding in VeraTracer Desktop, grouped by what it does. Pick your
        platform below — the list starts on whichever one you appear to be
        using.
      </p>

      <ShortcutsTable />

      <h2 id="how-registered">How these are registered</h2>
      <p>
        Shortcuts come from the application&apos;s native menu rather than being
        captured by the page, which means they behave like shortcuts in any
        other app on your system: they show next to their menu item, they
        respect your platform&apos;s conventions, and the OS resolves conflicts
        rather than the app swallowing them.
      </p>
      <p>
        The editing bindings — undo, copy, paste and friends — are the standard
        system ones. VeraTracer does not override them.
      </p>

      <h2 id="learn-one">If you only learn one</h2>
      <p>
        Make it the command palette (⇧⌘P; Ctrl+Shift+P on Windows and Linux). Every action listed here is in it, searchable
        by name, so it works as a lookup table for the rest of this page.
      </p>

      <hr />
      <p>
        For where these controls actually live in the window, see the{" "}
        <Link href="/docs/app/interface">interface tour</Link>.
      </p>
    </>
  );
}
