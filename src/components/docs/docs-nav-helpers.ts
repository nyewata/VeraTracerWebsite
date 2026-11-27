// Navigation helpers over the built areas. Free of the catalog and the
// content modules, so client components can use them on data the server
// layout passes down.

export type DocsLink = { href: string; label: string; code?: boolean };
export type DocsGroup = { title: string; links: DocsLink[] };
export type DocsArea = { id: "script" | "app"; label: string; href: string; blurb: string; groups: DocsGroup[] };


export function areaOf(areas: DocsArea[], pathname: string): DocsArea | null {
  return areas.find((area) => pathname === area.href || pathname.startsWith(`${area.href}/`)) ?? null;
}

/** Every page of an area, in reading order. */
export function orderOf(area: DocsArea): DocsLink[] {
  const seen = new Set<string>();
  return area.groups.flatMap((g) => g.links).filter((l) => (seen.has(l.href) ? false : (seen.add(l.href), true)));
}

/** Docs › Script › Analyze operations › duplicates */
export function trailOf(areas: DocsArea[], pathname: string): DocsLink[] {
  const area = areaOf(areas, pathname);
  if (!area) return [];
  const trail: DocsLink[] = [{ href: "/docs", label: "Docs" }, { href: area.href, label: area.label }];
  if (pathname === area.href) return trail;
  const group = area.groups.find((g) => g.links.some((l) => l.href === pathname));
  if (group && group.title !== "Start" && group.title !== "Reference") {
    trail.push({ href: groupHref(group, area), label: group.title });
  }
  return trail;
}

/** Where a group's crumb leads: its index page, or the section of one. */
function groupHref(group: DocsGroup, area: DocsArea): string {
  const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");
  if (group.title.endsWith(" operations")) return `/docs/script/operations#${anchor(group.title.replace(" operations", ""))}`;
  if (group.title.endsWith(" functions")) return `/docs/script/functions#${anchor(group.title.replace(" functions", ""))}`;
  if (group.title === "Recipes") return "/docs/script/recipes";
  return group.links[0]?.href ?? area.href;
}
