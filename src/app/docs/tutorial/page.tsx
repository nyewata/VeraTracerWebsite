import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Worked example" };

export default function TutorialPage() {
  return (
    <>
      <h1>Worked example: why did Q3 churn spike?</h1>
      <p className="lede">
        The mechanics are covered elsewhere. This walks through an actual
        investigation, including the part where the first answer is wrong —
        which is the part checkpoints exist for.
      </p>

      <h2>The question</h2>
      <p>
        Churn looked worse in Q3 than Q2 and nobody knows why. You have{" "}
        <code>data/customers.csv</code>, one row per account, with{" "}
        <code>status</code>, <code>region</code>, <code>plan</code> and a signup
        cohort.
      </p>
      <p>
        The plan: get to a clean base table, then test hypotheses against it.
        The base table is the thing worth protecting — it is the expensive part,
        and every hypothesis will start from it.
      </p>

      <h2>Step 1 — build the base</h2>
      <pre>
        <code>{`let raw = load.csv("data/customers.csv")
let active = filter(raw, status, "active")
let report = select(active, [id, name, region, plan, cohort])`}</code>
      </pre>
      <p>
        Three steps, three checkpoints. Watch the row count in the inspector as
        you go — <code>raw</code> is 12,480 rows and <code>active</code> is
        4,210. That drop is expected here, but it is exactly the kind of number
        worth noticing: if a filter removes far more than you thought, you have
        found a data problem rather than an answer.
      </p>
      <p>
        Name the last one deliberately. <code>report</code> is the checkpoint
        every branch below forks from, and its name is what you will see in the
        graph.
      </p>

      <h2>Step 2 — first hypothesis: it is a pricing problem</h2>
      <p>
        The obvious guess is that the Q3 price change drove people away. Test
        it by branching from <code>report</code> rather than editing it — that
        keeps the base intact whatever happens.
      </p>
      <pre>
        <code>{`let priced = apply(report, pricing_test)
export.csv(priced, "data/pricing-test.csv")`}</code>
      </pre>
      <p>
        The result does not support it. Churn is flat across plans, and the
        accounts that left were not disproportionately on the new price.
      </p>
      <p>
        <strong>This is the moment that matters.</strong> In a notebook you
        would now edit those cells away and lose the evidence that the
        hypothesis was tested. Here you rewind to <code>report</code> and the
        branch stays where it is, labelled, with its results attached. If
        someone asks in three weeks whether it was pricing, the answer is on
        screen.
      </p>

      <h2>Step 3 — rewind and try again</h2>
      <p>
        Select the <code>report</code> checkpoint. State is restored — the
        12,480-row load does not run again, which is the whole point. Now branch
        a second time on a different idea: a cohort effect.
      </p>
      <pre>
        <code>{`let windowed = window(report, days, 90)
let cohort = filter(windowed, cohort, "q3_signups")
export.csv(cohort, "data/cohort-test.csv")`}</code>
      </pre>
      <p>
        This one moves. Accounts that signed up in Q3 retain 12% better over 90
        days than the overall base — meaning the spike is not new customers
        leaving. Something is happening to older accounts.
      </p>

      <h2>Step 4 — narrow it</h2>
      <p>
        Branch again, this time from the cohort step rather than the base, and
        split by region:
      </p>
      <pre>
        <code>{`let byRegion = group(cohort, region)
export.csv(byRegion, "data/region-split.csv")`}</code>
      </pre>
      <p>
        EU accounts are up 4% while the rest are flat. Now you have something
        specific enough to act on, and a graph showing exactly how you got
        there.
      </p>

      <h2>What the history looks like at the end</h2>
      <p>Four branches off one base:</p>
      <ul>
        <li>
          <strong>main</strong> — load, filter, select, export
        </li>
        <li>
          <strong>pricing_test</strong> — tested, discarded, still on record
        </li>
        <li>
          <strong>cohort_test</strong> — +12% retention
        </li>
        <li>
          <strong>region_split</strong> — +4% in EU
        </li>
      </ul>
      <p>
        Nothing was overwritten and nothing was recomputed twice. The discarded
        branch is as much a part of the answer as the one that worked — it is
        the reason you can say pricing was ruled out rather than never checked.
      </p>

      <h2>The habits worth taking from this</h2>
      <ol>
        <li>
          <strong>Get to a clean base first, and name it.</strong> Everything
          forks from it, so a good name pays for itself in the graph.
        </li>
        <li>
          <strong>Branch per hypothesis, not per edit.</strong> One idea, one
          branch, one exported result.
        </li>
        <li>
          <strong>Watch row counts between checkpoints.</strong> The inspector
          comparison catches bad filters long before the results table does.
        </li>
        <li>
          <strong>Keep the branches that failed.</strong> They cost nothing and
          they answer &ldquo;did you check…?&rdquo;.
        </li>
      </ol>

      <hr />
      <p>
        Next: the statements used here are in the{" "}
        <Link href="/docs/verascript/statements">VeraScript reference</Link>,
        and the range and branching mechanics are in{" "}
        <Link href="/docs/checkpoints">Checkpoints</Link>.
      </p>
    </>
  );
}
