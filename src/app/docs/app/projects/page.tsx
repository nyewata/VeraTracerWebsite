import type { Metadata } from "next";
import Link from "next/link";
import { AppShot } from "@/components/docs/app-shot";
import { Callout } from "@/components/docs/page-bits";

export const metadata: Metadata = {
  title: "Projects",
  description: "Create, open and close a VeraTracer project, and what its Data, Analyses, Outputs and Evidence places hold.",
};

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <p className="lede">
        A project is a folder: the data for one engagement or one recurring test, the analyses run on it, and everything
        they produce. Move or copy the folder and it still works.
      </p>

      <h2 id="start">The start screen</h2>
      <p>With no project open, VeraTracer shows its start screen.</p>
      <AppShot
        id="welcome"
        alt="The VeraTracer Desktop start screen with New project, Open project and Explore the sample workspace, and a list of recent projects."
      />
      <ul>
        <li>
          <strong>New project</strong> (⇧⌘N) makes a project folder where you choose, with a small customer file and an
          analysis that runs on it, so the first Run works.
        </li>
        <li>
          <strong>Open project</strong> (⇧⌘O) opens a folder you made before. <strong>Recent</strong> lists the last
          ones; click one to open it.
        </li>
        <li>
          <strong>Explore the sample workspace</strong> opens a read-only tour, with nothing written to disk.
        </li>
      </ul>
      <p>
        To learn on data with known answers, choose <strong>File › New Sample Project…</strong> instead: see{" "}
        <Link href="/docs/app/guided-tests">Guided audit tests</Link>.
      </p>

      <h2 id="file-menu">The File menu</h2>
      <AppShot id="file-menu" alt="The File menu: New Project, Open Project, Open File, Import Data, New Analysis, New Sample Project, Open Package, Save as Package and Save." />
      <p>
        The same commands are in the <strong>File</strong> menu at any time. Opening another project closes the one you
        had open; if an analysis has unsaved changes, VeraTracer asks first. <strong>File › Close Project</strong> goes
        back to the start screen.
      </p>

      <h2 id="places">The four places</h2>
      <p>
        Every project has the same four folders. The project pane shows them as <em>places</em>, each with how many files
        it holds.
      </p>
      <AppShot
        id="tour-project"
        alt="The project pane with its four places numbered: Data, Analyses, Outputs and Evidence."
      />
      <dl className="docs-params">
        <div>
          <dt>
            <code>data/</code>
            <span>Data</span>
          </dt>
          <dd>
            The files you imported. VeraTracer reads them and never changes them; an analysis that filters or corrects
            data makes a new result, not a new copy of the file. Click a file to look at it.
          </dd>
        </div>
        <div>
          <dt>
            <code>analyses/</code>
            <span>Analyses</span>
          </dt>
          <dd>
            One <code>.verascript</code> file per analysis. Click one to open it. The <strong>+</strong> beside the place
            starts a new, empty analysis (<strong>File › New Analysis</strong>, ⌥⌘N).
          </dd>
        </div>
        <div>
          <dt>
            <code>outputs/</code>
            <span>Outputs</span>
          </dt>
          <dd>
            What your analyses export. Click an export to open the analysis that made it. Excel files carry a hidden
            note of the analysis they came from, so this works even after the file has been emailed back to you.
          </dd>
        </div>
        <div>
          <dt>
            <code>evidence/</code>
            <span>Evidence</span>
          </dt>
          <dd>
            Sealed records of evidence runs and the workpaper reports made from them, listed by analysis and date. See{" "}
            <Link href="/docs/app/evidence">Evidence and Verify</Link>.
          </dd>
        </div>
      </dl>
      <p>
        The folder also holds two that the pane does not show: <code>checkpoints/</code>, each step&apos;s saved result,
        and <code>runs/</code>, the log of every run. Leave them in place: they are how a project reopens with its results
        and how its run history stays complete.
      </p>

      <h2 id="start-page">The project&apos;s start page</h2>
      <p>With a project open and no analysis chosen, the window shows what you can do next.</p>
      <AppShot
        id="project-start"
        alt="The project start page: Continue an analysis, listing five analyses, and Or start from data, listing four data files with View and Analyze."
      />
      <p>
        <strong>Continue an analysis</strong> lists the project&apos;s analyses. Under <strong>Or start from data</strong>,{" "}
        <strong>View</strong> shows a data file without changing anything, and <strong>Analyze</strong> starts a new
        analysis that loads it. <strong>New analysis</strong> and <strong>Open package…</strong> are at the bottom, after{" "}
        <strong>Import data…</strong> in a project you can import into.
      </p>

      <Callout>
        <p>
          Paths inside a project are relative: an analysis loads <code>data/ap_invoices.csv</code>, not a path on your
          disk. That is why a project still runs after you move it, copy it to a colleague, or unpack it from a{" "}
          <Link href="/docs/app/packages">package</Link>.
        </p>
      </Callout>
    </>
  );
}
