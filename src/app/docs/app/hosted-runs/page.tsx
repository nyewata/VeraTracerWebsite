import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Hosted runs" };

const sameOrDifferent = [
  {
    same: true,
    title: "Your script",
    body: "The same .verascript file, unchanged. There is no cloud dialect and no separate deployment format.",
  },
  {
    same: true,
    title: "Checkpoints and ranges",
    body: "Steps become checkpoints the same way, and a checkpoint range still scopes what re-runs.",
  },
  {
    same: true,
    title: "The interface",
    body: "Editor, gutter, inspector and results panels behave identically. Only the run target changes.",
  },
  {
    same: false,
    title: "Where your data sits",
    body: "A hosted run reads from sources the server can reach, not from your local disk. Local file paths do not resolve.",
  },
  {
    same: false,
    title: "How long you can walk away",
    body: "A run keeps going when you close the lid. Results are waiting when you reconnect.",
  },
  {
    same: false,
    title: "Who else can see it",
    body: "A hosted checkpoint can be shared with your team rather than living only in your copy of the project.",
  },
];

export default function HostedRunsPage() {
  return (
    <>
      <h1>Hosted runs</h1>
      <p className="lede">
        A hosted run executes your workflow on shared infrastructure instead of
        your laptop — the same script, producing the same checkpoints, without
        tying up your machine.
      </p>

      <div className="not-prose mb-10 rounded-xl border border-[#C2410C]/25 bg-[#C2410C]/8 px-5 py-4">
        <p className="mb-1 font-heading text-[14.5px] font-semibold text-[#C2410C]">
          In development
        </p>
        <p className="text-[14px] leading-relaxed text-brand-muted">
          Hosted runs are not available yet and there is no announced date. This
          page describes the intended behaviour so you can see where it fits.
          VeraTracer Desktop runs entirely on your own machine today and needs
          no account.
        </p>
      </div>

      <h2>Why move a run off your machine</h2>
      <p>
        Local runs are the right default — they are fast, private and need
        nothing but the app. Three situations are where they stop being
        comfortable:
      </p>
      <ul>
        <li>
          <strong>The source is bigger than your laptop.</strong> Pulling tens
          of millions of rows across a home connection to filter them down to
          thousands is mostly waiting on the network.
        </li>
        <li>
          <strong>The run outlives your session.</strong> Anything long enough
          that closing the lid cancels it is work you cannot schedule around.
        </li>
        <li>
          <strong>Someone else needs the result.</strong> A checkpoint that only
          exists in your copy of the project cannot be handed to a colleague.
        </li>
      </ul>

      <h2>What changes and what does not</h2>
      <p>
        The point of hosted runs is that almost nothing about how you work
        changes:
      </p>
      <div className="not-prose mb-10 grid gap-3 sm:grid-cols-2">
        {sameOrDifferent.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-brand-line bg-white p-4"
          >
            <span
              className={`mb-2 inline-block rounded-md border px-2 py-0.5 font-mono text-[11.5px] uppercase tracking-[0.06em] ${
                item.same
                  ? "border-[#047857]/25 bg-[#047857]/8 text-[#047857]"
                  : "border-[#C2410C]/25 bg-[#C2410C]/8 text-[#C2410C]"
              }`}
            >
              {item.same ? "Unchanged" : "Different"}
            </span>
            <h3 className="!mt-0 !mb-1 font-heading text-[15px] font-semibold">
              {item.title}
            </h3>
            <p className="text-[13.5px] leading-relaxed text-brand-muted">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <h2>Choosing where a run executes</h2>
      <p>
        The run target lives in the status bar at the bottom of the window. It
        reads <strong>Running locally</strong> by default; switching it to a
        server sends the next run there instead. Nothing else about the Run
        button or <code>⌘R</code> changes.
      </p>
      <p>
        Because the target is per-run rather than per-project, the normal
        pattern is to develop against a small local sample, then switch targets
        for the full pass — the same script either way.
      </p>

      <h2>Checkpoints across machines</h2>
      <p>
        A hosted run produces the same checkpoint graph you would get locally.
        That is what makes the two interchangeable: you can rewind to a hosted
        checkpoint, branch from it, and compare it against a local one, because
        they are the same kind of object.
      </p>
      <p>
        See <Link href="/docs/script/guide/checkpoints">Checkpoints</Link> for how ranges and
        branching work — none of it is specific to where the run happened.
      </p>

      <h2>Questions we have not answered yet</h2>
      <p>
        Being straight about the open ones, since they will decide whether this
        fits your setup:
      </p>
      <ul>
        <li>
          Which regions runs execute in, and what that means for data residency.
        </li>
        <li>
          How connectors authenticate to your warehouse without credentials
          sitting somewhere they should not.
        </li>
        <li>Concurrency limits, and how a queued run behaves.</li>
        <li>Pricing.</li>
      </ul>
      <p>
        If one of these is the deciding factor for you,{" "}
        <Link href="/contact">tell us</Link> — it is genuinely useful input
        while this is still being designed.
      </p>

      <hr />
      <p>
        In the meantime, <Link href="/desktop">VeraTracer Desktop</Link> runs
        locally with the full checkpoint model and no account.
      </p>
    </>
  );
}
