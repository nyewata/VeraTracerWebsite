// Matching a query against the search index. Kept apart from the index's
// construction so the browser loads this, not the catalog behind it.

export type SearchEntry = {
  title: string;
  href: string;
  /** Where it sits: "Script · Analyze operation". */
  where: string;
  /** What it is, in one line. */
  summary: string;
  /** Other words that should find it. */
  keywords: string;
  code: boolean;
};

/** The entries that match `query`, best first. Every word must match somewhere. */
export function searchDocs(index: SearchEntry[], query: string, limit = 12): SearchEntry[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const whole = words.join(" ");
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of index) {
    const title = entry.title.toLowerCase();
    const keywords = entry.keywords.toLowerCase();
    const summary = entry.summary.toLowerCase();
    let score = 0;
    let all = true;
    for (const typed of words) {
      // "cheques" should find "cheque": try the word, then without a plural ending.
      const forms = [typed, typed.replace(/(es|s)$/, ""), typed.replace(/s$/, "")].filter((form, at, list) => form.length > 1 && list.indexOf(form) === at);
      const best = Math.max(
        ...forms.map((word) => {
          if (title === word) return 100;
          if (title.startsWith(word)) return 60;
          if (title.includes(word)) return 40;
          if (keywords.split(/\s+/).some((k) => k.startsWith(word))) return 25;
          if (keywords.includes(word)) return 18;
          if (summary.includes(word)) return 8;
          return 0;
        }),
      );
      if (best === 0) all = false;
      score += best;
    }
    if (!all) continue;
    if (keywords.includes(whole) && words.length > 1) score += 30;
    if (title === whole) score += 50;
    scored.push({ entry, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.entry.title.length - b.entry.title.length).slice(0, limit).map((s) => s.entry);
}
