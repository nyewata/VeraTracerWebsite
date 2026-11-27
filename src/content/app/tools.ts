// The app's tools: the same operations as the Script reference, as the
// desktop app's menus show them. Menu order follows the app's menu bar.

import { catalog } from "@/content/script/language";
import { operationDocs } from "@/content/script/operations";
import type { CatalogVerb } from "@/content/script/types";

export const APP_MENUS = ["Data", "Prepare", "Analyze"] as const;
export type AppMenu = (typeof APP_MENUS)[number];

/** Each menu's tools in the app's order (menu-bar.tsx in VeraTracerDesktop). */
const MENU_ORDER: Record<AppMenu, string[]> = {
  Data: ["load", "join", "append", "export"],
  Prepare: ["filter", "compute", "sort", "select", "rename", "drop", "distinct", "top"],
  Analyze: ["summarize", "pivot", "stratify", "age", "duplicates", "gaps", "benford", "statistics", "changes", "sample", "evaluate"],
};

export const appToolHref = (verb: string) => `/docs/app/tools/${verb}`;

/** "Analyze › Find duplicates…", as the Script reference records it. */
export const menuPath = (verb: string) => operationDocs[verb].app;

export function toolsIn(menu: AppMenu): CatalogVerb[] {
  return MENU_ORDER[menu].map((name) => {
    const found = catalog.find((v) => v.verb === name);
    if (!found) throw new Error(`The app's ${menu} menu lists ${name}, which the catalog does not have`);
    return found;
  });
}

export function menuOf(verb: string): AppMenu {
  const menu = APP_MENUS.find((each) => MENU_ORDER[each].includes(verb));
  if (!menu) throw new Error(`${verb} is in no menu`);
  return menu;
}

// Every operation has a tool, and every tool an operation.
for (const v of catalog) menuOf(v.verb);
