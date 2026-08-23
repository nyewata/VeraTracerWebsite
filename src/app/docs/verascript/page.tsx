import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Language overview" };

export default function VeraScriptOverviewPage() {
  return (
    <>
      <h1>VeraScript</h1>
      <p className="lede">
        VeraScript describes a data workflow as a short list of steps. It has no
        control flow, no orchestration layer and no configuration file — a
        script is the pipeline.
      </p>

      <h2>Shape of a script</h2>
      <p>
        Every line is one step. Steps that produce a value bind it with{" "}
        <code>let</code>, and later steps refer to it by name:
      </p>
      <pre>
        <code>{`// Comments start with two slashes.
let raw = load.csv("data/customers.csv")
let active = filter(raw, status, "active")
let report = select(active, [id, name, region])
export.csv(report, "data/active-customers.csv")`}</code>
      </pre>
      <p>
        Four statements, read top to bottom: load something, narrow it, shape
        it, write it out. There is no separate pipeline definition — this file
        is the whole thing.
      </p>

      <h2>Values and steps</h2>
      <p>
        A statement that produces data binds it to a name with <code>let</code>.
        That name is how the next step refers to it, which is what gives a
        script its order — <code>active</code> cannot exist before{" "}
        <code>raw</code> does.
      </p>
      <p>
        Because each named value corresponds to a step, it also corresponds to a{" "}
        <Link href="/docs/checkpoints">checkpoint</Link>. Naming things well is
        the whole of checkpoint management: there is no separate bookkeeping to
        maintain.
      </p>

      <h2>Where scripts live</h2>
      <p>
        Workflows are <code>.verascript</code> files inside a project folder.
        Paths in <code>load.csv</code> and <code>export.csv</code> are relative
        to that folder, so a project stays portable — move it, and the script
        still resolves.
      </p>

      <h2>What is in this section</h2>
      <ul>
        <li>
          <strong>
            <Link href="/docs/verascript/statements">Statements</Link>
          </strong>{" "}
          — every statement available today, with its arguments.
        </li>
        <li>
          <strong>
            <Link href="/docs/verascript/conventions">Conventions</Link>
          </strong>{" "}
          — quoting, comments, formatting, and how to validate a script.
        </li>
      </ul>
    </>
  );
}
