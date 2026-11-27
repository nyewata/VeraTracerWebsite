"use client";

import { useState, useSyncExternalStore } from "react";
import {
  keysFor,
  osLabel,
  shortcutGroups,
  type OS,
} from "./shortcuts-data";

const order: OS[] = ["mac", "windows", "linux"];

function detectOS(): OS {
  const ua = navigator.userAgent;
  if (/Mac|iPhone|iPad|iPod/i.test(ua)) return "mac";
  if (/Win/i.test(ua)) return "windows";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return "mac";
}

/** The platform never changes mid-session, so there is nothing to subscribe to. */
const noopSubscribe = () => () => {};
const serverSnapshot = (): OS => "mac";

export function ShortcutsTable() {
  // Read through useSyncExternalStore rather than an effect: the server
  // renders the "mac" snapshot and the client swaps to the detected one
  // during hydration, without a mismatch or a cascading re-render.
  const detected = useSyncExternalStore(
    noopSubscribe,
    detectOS,
    serverSnapshot,
  );
  const [override, setOverride] = useState<OS | null>(null);
  const os = override ?? detected;

  return (
    <div className="not-prose">
      <div
        role="tablist"
        aria-label="Operating system"
        className="mb-8 inline-flex rounded-xl border border-brand-line bg-brand-bg-2 p-1"
      >
        {order.map((key) => {
          const active = os === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              onClick={() => setOverride(key)}
              className={`rounded-lg px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                active
                  ? "bg-white text-foreground shadow-[0_1px_2px_rgba(11,31,63,0.14)]"
                  : "text-brand-muted hover:text-foreground"
              }`}
            >
              {osLabel[key]}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-10">
        {shortcutGroups.map((group) => (
          <section key={group.title}>
            <h2 className="!mt-0 !mb-1 font-heading text-[18px] font-semibold">
              {group.title}
            </h2>
            <p className="mb-4 text-[14px] leading-relaxed text-brand-muted">
              {group.blurb}
            </p>

            <div className="overflow-hidden rounded-xl border border-brand-line">
              {group.items.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-3 transition-colors hover:bg-brand-surface-2 ${
                    i > 0 ? "border-t border-brand-line" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[14.5px] text-foreground">
                      {item.label}
                    </span>
                    {item.note && (
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-brand-muted-2">
                        {item.note}
                      </span>
                    )}
                  </div>
                  <span className="flex shrink-0 items-center gap-1">
                    {keysFor(item, os).map((k, j) => (
                      <kbd
                        key={`${k}-${j}`}
                        className="min-w-[26px] rounded-md border border-brand-line bg-brand-bg-2 px-2 py-1 text-center font-mono text-[12px] text-foreground"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
