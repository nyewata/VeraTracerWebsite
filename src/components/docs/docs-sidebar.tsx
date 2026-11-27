"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, X } from "lucide-react";
import type { DocsArea } from "./docs-nav-helpers";

/** Groups open on arrival, besides the one holding the current page. */
const OPEN_BY_DEFAULT = new Set(["Start", "Language guide"]);

/**
 * The area's pages as a tree of groups, with a filter box. The group holding
 * the current page is open; filtering shows every match, in every group.
 */
export function DocsSidebar({ area, onNavigate }: { area: DocsArea; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [filter, setFilter] = useState("");
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const wanted = filter.trim().toLowerCase();

  const groups = useMemo(
    () =>
      area.groups
        .map((group) => ({ ...group, links: wanted ? group.links.filter((link) => link.label.toLowerCase().includes(wanted)) : group.links }))
        .filter((group) => group.links.length > 0),
    [area, wanted],
  );

  return (
    <nav aria-label={`${area.label} documentation`} className="docs-sidebar">
      <div className="docs-filter">
        <input
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Filter"
          aria-label={`Filter ${area.label} pages`}
          spellCheck={false}
        />
        {filter ? (
          <button type="button" aria-label="Clear the filter" onClick={() => setFilter("")}>
            <X className="size-3.5" aria-hidden />
          </button>
        ) : null}
      </div>
      {groups.length === 0 ? <p className="docs-filter-empty">No page title matches. Search (⌘K) looks inside pages too.</p> : null}
      {groups.map((group) => {
        const holdsCurrent = group.links.some((link) => link.href === pathname);
        const open = wanted ? true : (toggled[group.title] ?? (holdsCurrent || OPEN_BY_DEFAULT.has(group.title)));
        const id = `docs-group-${group.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <div key={group.title} className="docs-group">
            <button
              type="button"
              className="docs-group-title"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setToggled((current) => ({ ...current, [group.title]: !open }))}
            >
              <ChevronRight className={`size-3.5 transition-transform ${open ? "rotate-90" : ""}`} aria-hidden />
              {group.title}
              <span className="count">{group.links.length}</span>
            </button>
            {open ? (
              <ul id={id}>
                {group.links.map((link) => {
                  const current = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onNavigate}
                        aria-current={current ? "page" : undefined}
                        className={`${current ? "current" : ""} ${link.code ? "code" : ""}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
