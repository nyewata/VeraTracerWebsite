"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const ROW_H = 46;
const LANE_X = [18, 48, 78];
const GRAPH_W = 96;

const LANE_COLOR = ["#286CFF", "#635BFF", "#94A3B8"];

type Row = {
  lane: 0 | 1 | 2;
  line: string;
  label: string;
  /** ring node — a checkpoint or a branch tip */
  ring?: boolean;
  muted?: boolean;
  /** emphasised row — reads as the outcome of its lane */
  strong?: boolean;
  badge?: { text: string; tone: "blue" | "indigo" | "grey" };
};

const rows: Row[] = [
  { lane: 0, line: "L4", label: "Load data as raw" },
  { lane: 0, line: "L5", label: "Filter rows as active" },
  {
    lane: 0,
    line: "L6",
    label: "Select fields as report",
    ring: true,
    badge: { text: "cleaned_v2", tone: "blue" },
  },
  {
    lane: 0,
    line: "L7",
    label: "Export report",
    ring: true,
    badge: { text: "main", tone: "blue" },
  },
  { lane: 1, line: "L8", label: "Window 90 days" },
  { lane: 1, line: "L9", label: "Filter cohort q3_signups" },
  {
    lane: 1,
    line: "L10",
    label: "Result: +12% retention",
    ring: true,
    badge: { text: "cohort_test", tone: "indigo" },
  },
  { lane: 2, line: "L8", label: "Apply pricing_test", muted: true },
  {
    lane: 2,
    line: "L9",
    label: "Discarded — rewound to cleaned_v2",
    ring: true,
    strong: true,
    badge: { text: "pricing_test", tone: "grey" },
  },
];

const badgeTone = {
  blue: "border-brand-blue/25 bg-brand-blue/8 text-brand-blue",
  indigo: "border-brand-indigo/25 bg-brand-indigo/8 text-brand-indigo",
  grey: "border-brand-line bg-brand-surface-2 text-brand-muted-2",
};

const rowY = (i: number) => ROW_H / 2 + i * ROW_H;

/** Branch point is the row every branch forks from. */
const FORK = 2;
const MAIN_TIP = 3;
const LANE1_TIP = 6;
const LANE2_TIP = 8;

export function GitGraph() {
  const height = rows.length * ROW_H;

  // Sharp orthogonal routing: run along the fork row, turn once, then straight down.
  const mainPath = `M ${LANE_X[0]} ${rowY(0)} V ${rowY(MAIN_TIP)}`;
  const lane1Path = `M ${LANE_X[0]} ${rowY(FORK)} H ${LANE_X[1] - 10} Q ${LANE_X[1]} ${rowY(FORK)} ${LANE_X[1]} ${rowY(FORK) + 10} V ${rowY(LANE1_TIP)}`;
  const lane2Path = `M ${LANE_X[0]} ${rowY(FORK)} H ${LANE_X[2] - 10} Q ${LANE_X[2]} ${rowY(FORK)} ${LANE_X[2]} ${rowY(FORK) + 10} V ${rowY(LANE2_TIP)}`;

  return (
    <div className="relative">
      <svg
        aria-hidden
        className="pointer-events-none absolute left-0 top-0"
        width={GRAPH_W}
        height={height}
        viewBox={`0 0 ${GRAPH_W} ${height}`}
        fill="none"
      >
        <motion.path
          d={mainPath}
          stroke={LANE_COLOR[0]}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <motion.path
          d={lane1Path}
          stroke={LANE_COLOR[1]}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        />
        <motion.path
          d={lane2Path}
          stroke={LANE_COLOR[2]}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
        />

        {rows.map((row, i) => {
          const cx = LANE_X[row.lane];
          const cy = rowY(i);
          const color = LANE_COLOR[row.lane];
          return (
            <motion.g
              key={`${row.line}-${row.label}`}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: 0.25 + i * 0.07,
                type: "spring",
                stiffness: 420,
                damping: 20,
              }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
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
            </motion.g>
          );
        })}
      </svg>

      <div>
        {rows.map((row, i) => (
          <motion.div
            key={`${row.line}-${row.label}`}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.25 + i * 0.07, ease: EASE }}
            className="flex items-center gap-3 pr-4 transition-colors hover:bg-brand-surface-2"
            style={{ height: ROW_H, paddingLeft: GRAPH_W }}
          >
            <span className="w-9 shrink-0 font-mono text-[12px] text-brand-muted-2">
              {row.line}
            </span>
            <span
              className={`min-w-0 flex-1 truncate text-[14.5px] ${
                row.strong
                  ? "font-semibold text-foreground"
                  : row.muted
                    ? "text-brand-muted-2"
                    : row.ring
                      ? "font-medium text-foreground"
                      : "text-brand-muted"
              }`}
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}
