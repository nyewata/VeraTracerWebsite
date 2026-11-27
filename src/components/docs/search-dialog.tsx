"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import { searchDocs, type SearchEntry } from "@/lib/docs-search-match";

/** Suggestions before anything is typed: the things people look up most. */
const STARTERS = ["load", "filter", "join", "summarize", "duplicates", "sample", "Conditions", "Your first script"];

/**
 * Search across the whole documentation. Opens with ⌘K / Ctrl+K or "/";
 * arrows move, Enter opens, Escape closes. Mounted only while open, so each
 * opening starts empty.
 */
export function SearchDialog({ index, onClose }: { index: SearchEntry[]; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    if (query.trim()) return searchDocs(index, query);
    return STARTERS.map((title) => index.find((entry) => entry.title === title)).filter((entry): entry is SearchEntry => !!entry);
  }, [index, query]);

  // While open the page behind stays still; on close, focus goes back to
  // whatever opened search.
  // Read before the search box takes focus.
  const [opener] = useState(() => (document.activeElement instanceof HTMLElement ? document.activeElement : null));
  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [opener]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function go(entry: SearchEntry | undefined) {
    if (!entry) return;
    onClose();
    router.push(entry.href);
  }

  return (
    <div className="docs-search-overlay" role="presentation" onMouseDown={onClose}>
      <div
        className="docs-search"
        role="dialog"
        aria-modal="true"
        aria-label="Search the documentation"
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            // The search box is the dialog's one stop; results are reached with the arrows.
            event.preventDefault();
            input.current?.focus();
          } else if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((at) => Math.min(results.length - 1, at + 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((at) => Math.max(0, at - 1));
          } else if (event.key === "Enter") {
            event.preventDefault();
            go(results[active]);
          }
        }}
      >
        <div className="docs-search-field">
          <Search className="size-4 text-brand-muted" aria-hidden />
          <input
            ref={input}
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Search operations, functions, guides… try “vlookup” or “aging”"
            aria-label="Search"
            aria-controls="docs-search-results"
            aria-activedescendant={results[active] ? `docs-search-${active}` : undefined}
            role="combobox"
            aria-expanded="true"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>esc</kbd>
        </div>
        {results.length === 0 ? (
          <p className="docs-search-empty">
            Nothing matches “{query}”. Try a shorter word, or the name of a column operation such as <code>filter</code>.
          </p>
        ) : (
          <>
            {!query.trim() ? <p className="docs-search-hint">Often looked up</p> : null}
            <ul id="docs-search-results" ref={list} role="listbox" className="docs-search-results">
              {results.map((entry, at) => (
                <li
                  key={entry.href}
                  id={`docs-search-${at}`}
                  role="option"
                  aria-selected={at === active}
                  data-index={at}
                  onMouseMove={() => setActive(at)}
                  onClick={() => go(entry)}
                >
                  <span className={entry.code ? "title code" : "title"}>{entry.title}</span>
                  <span className="where">{entry.where}</span>
                  {entry.summary ? <span className="summary">{entry.summary}</span> : null}
                  {at === active ? <CornerDownLeft className="enter size-3.5" aria-hidden /> : null}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
