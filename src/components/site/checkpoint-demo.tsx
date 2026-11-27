"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { GitGraph, rows } from "./git-graph";

type Kind = "cm" | "kw" | "fn" | "str" | "plain";
type Seg = { kind: Kind; text: string };

/**
 * One editor, rewritten in place. Every branch forks from cleaned_v2 (L6) and
 * overwrites the line after it, which is what `startsBranch` means: truncate
 * everything from this gutter line down, then type the new continuation.
 *
 * Order matches `rows` in git-graph exactly, so one index drives both panes.
 */
type Edit = {
  branch: string;
  gutter: number;
  code: Seg[];
  startsBranch?: boolean;
};

const kw = (text: string): Seg => ({ kind: "kw", text });
const fn = (text: string): Seg => ({ kind: "fn", text });
const str = (text: string): Seg => ({ kind: "str", text });
const p = (text: string): Seg => ({ kind: "plain", text });

const edits: Edit[] = [
  // main
  { branch: "main", gutter: 4, code: [kw("let"), p(" raw = "), fn("load.csv"), p("("), str('"data/customers.csv"'), p(")")] },
  { branch: "main", gutter: 5, code: [kw("let"), p(" active = "), fn("filter"), p("(raw, status, "), str('"active"'), p(")")] },
  { branch: "main", gutter: 6, code: [kw("let"), p(" report = "), fn("select"), p("(active, [id, name, region])")] },
  { branch: "main", gutter: 7, code: [fn("export.csv"), p("(report, "), str('"data/main.csv"'), p(")")] },

  // cohort_test — rewrites L7 onward
  { branch: "cohort_test", gutter: 7, startsBranch: true, code: [kw("let"), p(" windowed = "), fn("window"), p("(report, days, 90)")] },
  { branch: "cohort_test", gutter: 8, code: [kw("let"), p(" cohort = "), fn("filter"), p("(windowed, cohort, "), str('"q3_signups"'), p(")")] },
  { branch: "cohort_test", gutter: 9, code: [fn("export.csv"), p("(cohort, "), str('"data/cohort-test.csv"'), p(")")] },

  // region_split — rewrites L9 onward
  { branch: "region_split", gutter: 9, startsBranch: true, code: [kw("let"), p(" byRegion = "), fn("group"), p("(cohort, region)")] },
  { branch: "region_split", gutter: 10, code: [fn("export.csv"), p("(byRegion, "), str('"data/region-split.csv"'), p(")")] },

  // pricing_test — back to cleaned_v2, rewrites L7 onward
  { branch: "pricing_test", gutter: 7, startsBranch: true, code: [kw("let"), p(" priced = "), fn("apply"), p("(report, pricing_test)")] },
  { branch: "pricing_test", gutter: 8, code: [fn("export.csv"), p("(priced, "), str('"data/pricing-test.csv"'), p(")")] },
];

/** L1–L3 never change — the header the app's starter script opens with. */
const preamble: { gutter: number; code: Seg[] }[] = [
  { gutter: 1, code: [{ kind: "cm", text: "// Retention report." }] },
  { gutter: 2, code: [{ kind: "cm", text: "// Branch from cleaned_v2 to try a variant." }] },
  { gutter: 3, code: [] },
];

const codeColor: Record<Kind, string> = {
  cm: "text-brand-muted-2",
  kw: "text-[#315da8]",
  fn: "text-[#12376f] font-medium",
  str: "text-[#285287]",
  plain: "text-foreground",
};

const branchColor: Record<string, string> = {
  main: "#1D5FE0",
  cohort_test: "#047857",
  region_split: "#C2410C",
  pricing_test: "#881337",
};

const CHAR_MS = 20;
const LINE_PAUSE_MS = 320;
const BRANCH_PAUSE_MS = 750;

const len = (code: Seg[]) => code.reduce((n, s) => n + s.text.length, 0);

/** Slice a coloured line to its first `n` characters, keeping segment colours. */
function sliceCode(code: Seg[], n: number): Seg[] {
  if (n >= len(code)) return code;
  const out: Seg[] = [];
  let left = n;
  for (const seg of code) {
    if (left <= 0) break;
    out.push(left >= seg.text.length ? seg : { ...seg, text: seg.text.slice(0, left) });
    left -= seg.text.length;
  }
  return out;
}

type EditorLine = { gutter: number; code: Seg[]; branch: string; typing: boolean; ghost?: boolean };

/**
 * Editor contents are derived from the edit index rather than stored, so the
 * two panes can never fall out of sync with the graph.
 */
function linesAt(editIdx: number, charIdx: number): EditorLine[] {
  const map = new Map<number, EditorLine>();
  for (let i = 0; i <= editIdx && i < edits.length; i++) {
    const e = edits[i];
    const typing = i === editIdx;

    if (e.startsBranch) {
      const midRewrite = typing && charIdx < len(e.code);
      for (const g of [...map.keys()]) {
        if (g < e.gutter) continue;
        // While the replacement is still being typed, the lines it supersedes
        // stay on screen struck through, so the branch reads as *overwriting*
        // rather than the previous branch silently vanishing.
        const prev = map.get(g)!;
        if (midRewrite && g > e.gutter) map.set(g, { ...prev, ghost: true });
        else map.delete(g);
      }
    }

    map.set(e.gutter, {
      gutter: e.gutter,
      branch: e.branch,
      typing,
      code: typing ? sliceCode(e.code, charIdx) : e.code,
    });
  }
  return [...map.values()].sort((a, b) => a.gutter - b.gutter);
}

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedOnServer = () => false;

export function CheckpointDemo() {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedOnServer);
  const [editIdx, setEditIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const finished = editIdx >= edits.length;
  const done = reduced || finished;

  // Reduced motion jumps to the finished script.
  const effIdx = reduced ? edits.length - 1 : editIdx;
  // Once finished, editIdx has advanced past the end and charIdx reset to 0.
  // Without this the final line would be re-sliced to zero characters and
  // appear to erase itself the moment the demo completed.
  const effChar = reduced || finished ? Number.MAX_SAFE_INTEGER : charIdx;
  const lines = linesAt(Math.min(effIdx, edits.length - 1), effChar);
  const typedFull = charIdx >= len(edits[Math.min(editIdx, edits.length - 1)].code);
  const shown = reduced
    ? rows.length
    : Math.min(editIdx + (typedFull ? 1 : 0), rows.length);
  const current = edits[Math.min(editIdx, edits.length - 1)];

  useEffect(() => {
    if (done || !playing) return;
    const edit = edits[editIdx];
    const total = len(edit.code);

    if (charIdx < total) {
      // A longer beat before a branch rewrite, so the replacement reads as deliberate.
      const delay =
        charIdx === 0 ? (edit.startsBranch ? BRANCH_PAUSE_MS : LINE_PAUSE_MS) : CHAR_MS;
      const id = window.setTimeout(() => setCharIdx((c) => c + 1), delay);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setEditIdx((i) => i + 1);
      setCharIdx(0);
    }, LINE_PAUSE_MS);
    return () => window.clearTimeout(id);
  }, [done, playing, editIdx, charIdx]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [editIdx]);

  /** Clicking a checkpoint scrubs the editor to that step and stops playback. */
  const selectRow = (i: number) => {
    setPlaying(false);
    setEditIdx(i);
    setCharIdx(len(edits[i].code));
  };

  const replay = () => {
    setEditIdx(0);
    setCharIdx(0);
    setPlaying(true);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_1px_2px_rgba(11,31,63,0.04),0_8px_24px_rgba(11,31,63,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-line px-5 py-3.5">
        <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
          analysis.verascript · checkpoint graph
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11.5px] text-brand-muted-2">
            {Math.min(shown, rows.length)} / {rows.length} checkpoints
          </span>
          <button
            onClick={() => (done ? replay() : setPlaying((v) => !v))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-line px-2.5 py-1 font-mono text-[11px] text-brand-muted transition-colors hover:border-brand-blue/40 hover:text-foreground"
            aria-label={done ? "Replay demo" : playing ? "Pause demo" : "Play demo"}
          >
            {done ? <><RotateCcw className="size-3" /> Replay</>
              : playing ? <><Pause className="size-3" /> Pause</>
              : <><Play className="size-3" /> Play</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="overflow-x-auto border-b border-brand-line py-3 lg:border-b-0 lg:border-r">
          <div className="min-w-[430px]">
            <GitGraph
              revealed={shown}
              selected={typedFull && !playing ? editIdx : undefined}
              onSelectRow={selectRow}
            />
          </div>
        </div>

        <div className="flex flex-col bg-brand-bg-2/40">
          {/* active branch — changes the moment a rewrite begins */}
          <div className="flex items-center gap-2 border-b border-brand-line px-4 py-2">
            <span
              className="size-2 rounded-full transition-colors duration-500"
              style={{ background: branchColor[current.branch] }}
            />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.07em] transition-colors duration-500"
              style={{ color: branchColor[current.branch] }}
            >
              {current.branch}
            </span>
            {current.startsBranch && charIdx < len(current.code) && (
              <span className="font-mono text-[11px] text-brand-muted-2">
                rewriting from L{current.gutter}
              </span>
            )}
          </div>

          <div
            ref={scrollRef}
            className="max-h-[452px] min-h-[300px] overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-[1.95]"
          >
            {[...preamble, ...lines].map((line) => {
              const editorLine = "branch" in line ? (line as EditorLine) : null;
              const accent = editorLine ? branchColor[editorLine.branch] : undefined;
              return (
                <div
                  key={line.gutter}
                  className="group/line flex animate-line-in gap-3"
                  style={{ borderLeft: `2px solid ${accent ?? "transparent"}` }}
                >
                  <span className="w-7 shrink-0 select-none pl-2 text-right text-[11px] text-brand-muted-2">
                    {line.gutter}
                  </span>
                  <span
                    className={`min-w-0 whitespace-pre-wrap break-words ${
                      editorLine?.ghost ? "line-through opacity-40" : ""
                    }`}
                  >
                    {line.code.map((seg, j) => (
                      <span key={j} className={codeColor[seg.kind]}>
                        {seg.text}
                      </span>
                    ))}
                    {editorLine?.typing && !done && (
                      <span className="ml-px inline-block h-3.5 w-[2px] translate-y-[3px] bg-brand-blue animate-caret" />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-brand-line px-5 py-2.5 font-mono text-[11px] text-brand-muted-2">
        <span>
          {done ? "4 branches · 11 checkpoints" : `writing L${current.gutter}…`}
        </span>
        <span>VeraScript · UTF-8</span>
      </div>
    </div>
  );
}

/** The two lists must stay in lockstep — one index drives both panes. */
if (edits.length !== rows.length) {
  throw new Error(
    `checkpoint-demo: ${edits.length} edits vs ${rows.length} graph rows`,
  );
}
