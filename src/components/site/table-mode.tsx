"use client";

import { useState } from "react";
import { Download, Filter, RotateCcw, Columns3, Table2 } from "lucide-react";

type Row = { id: string; name: string; region: string; status: string; plan: string };

const SOURCE: Row[] = [
  { id: "C-1042", name: "A. Novak", region: "us-east", status: "active", plan: "Growth" },
  { id: "C-1043", name: "J. Bakker", region: "eu-west", status: "past_due", plan: "Starter" },
  { id: "C-1044", name: "R. Iyer", region: "us-west", status: "active", plan: "Scale" },
  { id: "C-1045", name: "L. Marsh", region: "eu-west", status: "churned", plan: "Starter" },
  { id: "C-1051", name: "M. Chen", region: "eu-west", status: "active", plan: "Growth" },
  { id: "C-1058", name: "T. Okafor", region: "us-east", status: "active", plan: "Scale" },
];

const ALL_FIELDS: (keyof Row)[] = ["id", "name", "region", "status", "plan"];

/** A step the builder has added. The script is generated from this list. */
type Step =
  | { kind: "filter"; field: keyof Row; value: string }
  | { kind: "select"; fields: (keyof Row)[] }
  | { kind: "export"; path: string };

const STATUS_VALUES = ["active", "past_due", "churned"];

function apply(steps: Step[]) {
  let rows = SOURCE;
  let fields = ALL_FIELDS;
  for (const s of steps) {
    if (s.kind === "filter") rows = rows.filter((r) => r[s.field] === s.value);
    if (s.kind === "select") fields = s.fields;
  }
  return { rows, fields };
}

function scriptFor(steps: Step[]) {
  const lines: { n: number; segs: { k: string; t: string }[] }[] = [];
  let n = 1;
  let last = "raw";
  lines.push({
    n: n++,
    segs: [
      { k: "kw", t: "let" },
      { k: "pl", t: " raw = " },
      { k: "fn", t: "load.csv" },
      { k: "pl", t: "(" },
      { k: "st", t: '"data/customers.csv"' },
      { k: "pl", t: ")" },
    ],
  });
  for (const s of steps) {
    if (s.kind === "filter") {
      const name = "active";
      lines.push({
        n: n++,
        segs: [
          { k: "kw", t: "let" }, { k: "pl", t: ` ${name} = ` }, { k: "fn", t: "filter" },
          { k: "pl", t: `(${last}, ${s.field}, ` }, { k: "st", t: `"${s.value}"` }, { k: "pl", t: ")" },
        ],
      });
      last = name;
    }
    if (s.kind === "select") {
      const name = "report";
      lines.push({
        n: n++,
        segs: [
          { k: "kw", t: "let" }, { k: "pl", t: ` ${name} = ` }, { k: "fn", t: "select" },
          { k: "pl", t: `(${last}, [${s.fields.join(", ")}])` },
        ],
      });
      last = name;
    }
    if (s.kind === "export") {
      lines.push({
        n: n++,
        segs: [
          { k: "fn", t: "export.csv" }, { k: "pl", t: `(${last}, ` },
          { k: "st", t: `"${s.path}"` }, { k: "pl", t: ")" },
        ],
      });
    }
  }
  return lines;
}

const segColor: Record<string, string> = {
  kw: "text-[#315da8]",
  fn: "text-[#12376f] font-medium",
  st: "text-[#285287]",
  pl: "text-foreground",
};

export function TableMode() {
  const [steps, setSteps] = useState<Step[]>([]);
  const { rows, fields } = apply(steps);
  const script = scriptFor(steps);

  const hasFilter = steps.some((s) => s.kind === "filter");
  const hasSelect = steps.some((s) => s.kind === "select");
  const hasExport = steps.some((s) => s.kind === "export");

  const add = (s: Step) => setSteps((prev) => [...prev, s]);

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_1px_2px_rgba(11,31,63,0.04),0_8px_24px_rgba(11,31,63,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-line px-5 py-3.5">
        <span className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
          <Table2 className="size-3.5" /> Table mode
        </span>
        <button
          onClick={() => setSteps([])}
          disabled={steps.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-line px-2.5 py-1 font-mono text-[11px] text-brand-muted transition-colors enabled:hover:border-brand-blue/40 enabled:hover:text-foreground disabled:opacity-40"
        >
          <RotateCcw className="size-3" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
        {/* graphical side */}
        <div className="border-b border-brand-line p-5 lg:border-b-0 lg:border-r">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
            Commands
          </p>
          <div className="mb-5 flex flex-wrap gap-2">
            <Cmd
              icon={Filter}
              label="Filter status = active"
              done={hasFilter}
              onClick={() => add({ kind: "filter", field: "status", value: STATUS_VALUES[0] })}
            />
            <Cmd
              icon={Columns3}
              label="Select id, name, region"
              done={hasSelect}
              onClick={() => add({ kind: "select", fields: ["id", "name", "region"] })}
            />
            <Cmd
              icon={Download}
              label="Export CSV"
              done={hasExport}
              onClick={() => add({ kind: "export", path: "data/active-customers.csv" })}
            />
          </div>

          <div className="mb-2 flex items-baseline justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
              Result
            </p>
            <p className="font-mono text-[11px] text-brand-muted-2">
              {rows.length} rows · {fields.length} columns
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-brand-line">
            <table className="w-full border-collapse font-mono text-[11.5px]">
              <thead>
                <tr className="bg-brand-bg-2">
                  {fields.map((f) => (
                    <th key={f} className="px-2.5 py-1.5 text-left font-medium text-brand-muted-2">
                      {f}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-brand-line">
                    {fields.map((f) => (
                      <td key={f} className="whitespace-nowrap px-2.5 py-1.5 text-foreground">
                        {r[f]}
                      </td>
                    ))}
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={fields.length} className="px-2.5 py-4 text-center text-brand-muted-2">
                      No rows match
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* generated code */}
        <div className="flex flex-col bg-brand-bg-2/40">
          <div className="border-b border-brand-line px-4 py-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
              Written for you
            </span>
          </div>
          <div className="flex-1 px-4 py-3 font-mono text-[12.5px] leading-[1.95]">
            {script.map((l) => (
              <div key={l.n} className="flex animate-line-in gap-3">
                <span className="w-4 shrink-0 select-none text-right text-[11px] text-brand-muted-2">
                  {l.n}
                </span>
                <span className="min-w-0 whitespace-pre-wrap break-words">
                  {l.segs.map((s, i) => (
                    <span key={i} className={segColor[s.k]}>
                      {s.t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
            {steps.length === 0 && (
              <p className="mt-3 max-w-[34ch] font-sans text-[12.5px] leading-relaxed text-brand-muted-2">
                Add a command on the left. Every click appends a real VeraScript
                statement here — the file stays the source of truth, so you can
                keep editing it by hand.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-brand-line px-5 py-2.5 font-mono text-[11px] text-brand-muted-2">
        <span>{steps.length} command{steps.length === 1 ? "" : "s"} · {script.length} lines</span>
        <span>VeraScript · UTF-8</span>
      </div>
    </div>
  );
}

function Cmd({
  icon: Icon,
  label,
  done,
  onClick,
}: {
  icon: typeof Filter;
  label: string;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={done}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] transition-all ${
        done
          ? "border-brand-line bg-brand-surface-2 text-brand-muted-2"
          : "border-brand-blue/30 bg-brand-blue/8 text-brand-blue hover:-translate-y-px hover:border-brand-blue/50"
      }`}
    >
      <Icon className="size-3.5" />
      {label}
      {done && <span className="font-mono text-[11px]">added</span>}
    </button>
  );
}
