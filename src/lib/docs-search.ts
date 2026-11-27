// The documentation's search index, built on the server when the site builds
// and handed to the search box: no search service, and nothing to keep in step
// by hand. Operations carry the catalog's synonyms, so a reader who types the
// word they already know — "vlookup", "classify", "aging" — lands on the
// VeraScript operation that does it.

import { areas, functionHref, operationHref, recipeHref } from "@/components/docs/docs-nav";
import { catalog, fnSignature, fnSummary, functions } from "@/content/script/language";
import { recipes } from "@/content/script/recipes";
import { functionDocs } from "@/content/script/functions-doc";
import { APP_MENUS, appToolHref, toolsIn } from "@/content/app/tools";
import type { SearchEntry } from "./docs-search-match";

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const seen = new Set<string>();
  const add = (entry: SearchEntry) => {
    if (seen.has(entry.href)) return;
    seen.add(entry.href);
    entries.push(entry);
  };

  for (const v of catalog) {
    add({
      title: v.verb,
      href: operationHref(v.verb),
      where: `Script · ${v.label}`,
      summary: v.summary,
      keywords: [v.label, ...v.synonyms, ...v.args.map((a) => a.name)].join(" "),
      code: true,
    });
  }
  for (const f of functions) {
    add({
      title: f.name,
      href: functionHref(f.name),
      where: `Script · ${functionDocs[f.name]?.group ?? "Function"} function`,
      summary: `${fnSignature(f)}: ${fnSummary(f)}`,
      keywords: "",
      code: true,
    });
  }
  for (const r of recipes) {
    add({ title: r.title, href: recipeHref(r.slug), where: "Script · Recipe", summary: r.summary, keywords: r.keywords ?? "", code: false });
  }
  for (const menu of APP_MENUS) {
    for (const v of toolsIn(menu)) {
      add({
        title: v.label,
        href: appToolHref(v.verb),
        where: `Visual · ${menu} menu`,
        summary: v.summary,
        keywords: [v.verb, ...v.synonyms].join(" "),
        code: false,
      });
    }
  }
  for (const area of areas) {
    for (const group of area.groups) {
      for (const link of group.links) {
        add({ title: link.label, href: link.href, where: `${area.label} · ${group.title}`, summary: "", keywords: "", code: !!link.code });
      }
    }
  }
  return entries;
}

