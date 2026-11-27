// "See also" links: an operation or function by name, or a docs path.

import Link from "next/link";
import { functionHref, GUIDE, operationHref, recipeHref } from "./docs-nav";
import { catalog, functions } from "@/content/script/language";
import { recipes } from "@/content/script/recipes";

const PAGES: Record<string, string> = {
  "/docs/script/functions": "All functions",
  "/docs/script/operations": "All operations",
  "/docs/script/operators": "Operators",
  ...Object.fromEntries(GUIDE.map((link) => [link.href, link.label])),
  ...Object.fromEntries(recipes.map((r) => [recipeHref(r.slug), r.title])),
};

export function seeAlsoLink(target: string): { href: string; label: string; code: boolean } {
  if (target.startsWith("/")) {
    const label = PAGES[target];
    if (!label) throw new Error(`"See also" names ${target}, which is not a docs page`);
    return { href: target, label, code: false };
  }
  if (catalog.some((v) => v.verb === target)) return { href: operationHref(target), label: target, code: true };
  if (functions.some((f) => f.name === target)) return { href: functionHref(target), label: target, code: true };
  throw new Error(`"See also" names ${target}, which is neither an operation nor a function`);
}

export function SeeAlso({ targets }: { targets: string[] }) {
  if (targets.length === 0) return null;
  return (
    <>
      <h2 id="see-also">See also</h2>
      <ul>
        {targets.map((target) => {
          const link = seeAlsoLink(target);
          return (
            <li key={target}>
              <Link href={link.href}>{link.code ? <code>{link.label}</code> : link.label}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
