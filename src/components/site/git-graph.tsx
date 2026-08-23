const ROW_H = 46;
const LANE_X = [16, 38, 60, 82];
const GRAPH_W = 98;
const CORNER = 8;

/**
 * One hue per lane — blue 220°, green 163°, orange 17°, crimson 344°. Orange
 * and crimson are the closest pair, so they are separated by lightness too
 * (mid vs very dark) to stay apart in greyscale and for red-green CVD.
 *
 * All four clear 4.5:1 on white, and each drives its lane's line, node, label
 * and badge. Colour is redundant rather than load-bearing here: lanes are also
 * set apart by column, by the discarded lane's dashed stroke, and by badges.
 */
const LANE_COLOR = ["#1D5FE0", "#047857", "#C2410C", "#881337"];

export type Row = {
  lane: 0 | 1 | 2 | 3;
  line: string;
  label: string;
  /** ring node — a checkpoint or a branch tip */
  ring?: boolean;
  /** emphasised row — reads as the outcome of its lane */
  strong?: boolean;
  badge?: { text: string; tone: "main" | "cohort" | "region" | "discarded" };
};

export const rows: Row[] = [
  // main — L4-L7. Every branch forks off cleaned_v2 (L6) and writes its own
  // L7 onward, replacing main's export with its own continuation.
  { lane: 0, line: "L4", label: "Load data as raw" },
  { lane: 0, line: "L5", label: "Filter rows as active" },
  {
    lane: 0,
    line: "L6",
    label: "Select fields as report",
    ring: true,
    badge: { text: "cleaned_v2", tone: "main" },
  },
  {
    lane: 0,
    line: "L7",
    label: "Export report",
    ring: true,
    badge: { text: "main", tone: "main" },
  },

  // cohort_test — forks from cleaned_v2, so its own numbering resumes at L7.
  { lane: 1, line: "L7", label: "Window 90 days" },
  { lane: 1, line: "L8", label: "Filter cohort q3_signups" },
  {
    lane: 1,
    line: "L9",
    label: "Export report",
    ring: true,
    badge: { text: "cohort_test", tone: "cohort" },
  },

  // region_split — forks from cohort_test's last value (L8), resumes at L9.
  { lane: 2, line: "L9", label: "Split by region" },
  {
    lane: 2,
    line: "L10",
    label: "Export report",
    ring: true,
    badge: { text: "region_split", tone: "region" },
  },

  // pricing_test — also forks from cleaned_v2, so it resumes at L7 too.
  { lane: 3, line: "L7", label: "Apply pricing_test" },
  {
    lane: 3,
    line: "L8",
    label: "Export report",
    ring: true,
    badge: { text: "pricing_test", tone: "discarded" },
  },
];

/** Badge tints derived from the lane colours above. */
const badgeTone = {
  main: "border-[#1D5FE0]/25 bg-[#1D5FE0]/8 text-[#1D5FE0]",
  cohort: "border-[#047857]/25 bg-[#047857]/8 text-[#047857]",
  region: "border-[#C2410C]/25 bg-[#C2410C]/8 text-[#C2410C]",
  discarded: "border-[#881337]/25 bg-[#881337]/8 text-[#881337]",
};

const rowY = (i: number) => ROW_H / 2 + i * ROW_H;

/** First row belonging to each lane — a lane's line reveals with its first node. */
const laneStart = [0, 1, 2, 3].map((lane) =>
  rows.findIndex((r) => r.lane === lane),
);

/** Where each lane leaves its parent, and where each lane ends. */
const FORK_MAIN = 2; // cleaned_v2 → cohort_test and pricing_test
const FORK_COHORT = 5; // cohort_test's last value → region_split
const MAIN_TIP = 3;
const COHORT_TIP = 6;
const REGION_TIP = 8;
const DISCARD_TIP = 10;

/** Run along the fork row, turn once, then straight down. */
function branch(fromX: number, toX: number, forkRow: number, tipRow: number) {
  const y = rowY(forkRow);
  return `M ${fromX} ${y} H ${toX - CORNER} Q ${toX} ${y} ${toX} ${y + CORNER} V ${rowY(tipRow)}`;
}

export function GitGraph({
  revealed,
  selected,
  onSelectRow,
}: {
  revealed?: number;
  /** Row index whose checkpoint is currently shown in the editor. */
  selected?: number;
  /** When provided, rows become buttons that jump the editor to that step. */
  onSelectRow?: (index: number) => void;
} = {}) {
  const height = rows.length * ROW_H;
  // undefined = show everything (the static case on marketing pages)
  const shown = revealed ?? rows.length;

  const mainPath = `M ${LANE_X[0]} ${rowY(0)} V ${rowY(MAIN_TIP)}`;
  const cohortPath = branch(LANE_X[0], LANE_X[1], FORK_MAIN, COHORT_TIP);
  const regionPath = branch(LANE_X[1], LANE_X[2], FORK_COHORT, REGION_TIP);
  const discardPath = branch(LANE_X[0], LANE_X[3], FORK_MAIN, DISCARD_TIP);

  return (
    <div className="relative">
      <svg
        aria-hidden
        // z-10 keeps the lanes above the rows. The rows carry a transform,
        // which creates a stacking context, so their hover background would
        // otherwise paint over the graph and slice the lines apart.
        className="pointer-events-none absolute left-0 top-0 z-10"
        width={GRAPH_W}
        height={height}
        viewBox={`0 0 ${GRAPH_W} ${height}`}
        fill="none"
      >
        {shown > laneStart[0] && (
          <path
            d={mainPath}
            stroke={LANE_COLOR[0]}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1}
            className="draw-line"
          />
        )}
        {shown > laneStart[1] && (
          <path
            d={cohortPath}
            stroke={LANE_COLOR[1]}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1}
            className="draw-line"
          />
        )}
        {shown > laneStart[2] && (
          <path
            d={regionPath}
            stroke={LANE_COLOR[2]}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1}
            className="draw-line"
          />
        )}
        {/* This lane must stay visibly dashed, so it cannot use the
            dashoffset draw — it fades in instead. */}
        {shown > laneStart[3] && (
          <path
            d={discardPath}
            stroke={LANE_COLOR[3]}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 5"
            className="fade-in-line"
          />
        )}

        {rows.map((row, i) => {
          // Nodes are rendered conditionally rather than hidden with a style:
          // styling the <g> proved unreliable — its inline opacity was not what
          // the element actually computed to.
          if (i >= shown) return null;
          const cx = LANE_X[row.lane];
          const cy = rowY(i);
          const color = LANE_COLOR[row.lane];
          return (
            <g key={`${row.line}-${row.label}`}>
              {row.ring ? (
                <>
                  <circle cx={cx} cy={cy} r="6.5" fill="#fff" stroke={color} strokeWidth="2.5" />
                  <circle cx={cx} cy={cy} r="2.75" fill={color} />
                </>
              ) : (
                <>
                  <circle cx={cx} cy={cy} r="6" fill="#fff" />
                  <circle cx={cx} cy={cy} r="4" fill={color} />
                </>
              )}
            </g>
          );
        })}
      </svg>

      <div>
        {rows.map((row, i) => {
          const isSelected = selected === i;
          const interactive = Boolean(onSelectRow);
          const Tag = interactive ? "button" : "div";
          return (
          <Tag
            key={`${row.line}-${row.label}`}
            {...(interactive
              ? {
                  type: "button" as const,
                  onClick: () => onSelectRow?.(i),
                  "aria-pressed": isSelected,
                  title: `Show ${row.label} (${row.line})`,
                }
              : {})}
            className={`flex w-full items-center gap-3 pr-4 text-left ${
              interactive ? "cursor-pointer hover:bg-brand-surface-2" : ""
            } ${isSelected ? "bg-brand-blue/8" : ""}`}
            style={{
              height: ROW_H,
              paddingLeft: GRAPH_W,
              opacity: i < shown ? 1 : 0,
              transform: i < shown ? "translateX(0)" : "translateX(-6px)",
              transition: "opacity 300ms ease, transform 300ms ease, background-color 150ms ease",
              pointerEvents: i < shown ? "auto" : "none",
            }}
          >
            <span className="w-9 shrink-0 font-mono text-[12px] text-brand-muted-2">
              {row.line}
            </span>
            <span
              className={`min-w-0 flex-1 truncate text-[14.5px] ${
                row.strong
                  ? "font-semibold"
                  : row.ring
                    ? "font-medium"
                    : "font-normal"
              }`}
              style={{ color: LANE_COLOR[row.lane] }}
            >
              {row.label}
            </span>
            {row.badge && (
              <span
                className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] ${badgeTone[row.badge.tone]}`}
              >
                {row.badge.text}
              </span>
            )}
          </Tag>
          );
        })}
      </div>
    </div>
  );
}
