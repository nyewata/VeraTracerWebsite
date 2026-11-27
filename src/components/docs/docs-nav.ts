// What the documentation contains and in what order: the sidebar, the
// previous/next links, the breadcrumbs and search all read this one list.
//
// The Script area's reference sections are generated from the language
// catalog, so an operation or function added to VeraScript appears here (and
// the build fails until its page is written — see content/script).

import { catalog, functions, GROUP_OF_CATEGORY } from "@/content/script/language";
import { functionDocs } from "@/content/script/functions-doc";
import { recipes } from "@/content/script/recipes";
import type { FunctionGroup, OperationGroup } from "@/content/script/types";
import { APP_MENUS, appToolHref, toolsIn } from "@/content/app/tools";

import type { DocsArea, DocsGroup, DocsLink } from "./docs-nav-helpers";

export type { DocsArea, DocsGroup, DocsLink };

export const OPERATION_GROUPS: OperationGroup[] = ["Data", "Prepare", "Analyze", "Sample"];
export const FUNCTION_GROUPS: FunctionGroup[] = ["Dates and times", "Numbers", "Text", "Logic", "Conversion"];

export const GUIDE: DocsLink[] = [
  { href: "/docs/script/guide/steps", label: "Steps and names" },
  { href: "/docs/script/guide/tables-and-columns", label: "Tables and columns" },
  { href: "/docs/script/guide/values", label: "Values" },
  { href: "/docs/script/guide/conditions", label: "Conditions" },
  { href: "/docs/script/guide/calculations", label: "Calculations" },
  { href: "/docs/script/guide/comments", label: "Comments and layout" },
  { href: "/docs/script/guide/errors", label: "Reading errors" },
  { href: "/docs/script/guide/checkpoints", label: "Checkpoints and re-running" },
];

export const operationHref = (verb: string) => `/docs/script/operations/${verb}`;
export const functionHref = (name: string) => `/docs/script/functions/${name}`;
export const recipeHref = (slug: string) => `/docs/script/recipes/${slug}`;

const script: DocsArea = {
  id: "script",
  label: "Script",
  href: "/docs/script",
  blurb: "Write analyses in VeraScript: the language guide, every operation and function, and complete audit tests.",
  groups: [
    {
      title: "Start",
      links: [
        { href: "/docs/script", label: "Overview" },
        { href: "/docs/script/first-script", label: "Your first script" },
      ],
    },
    { title: "Language guide", links: GUIDE },
    ...OPERATION_GROUPS.map((group) => ({
      title: `${group} operations`,
      links: catalog
        .filter((v) => GROUP_OF_CATEGORY[v.category] === group)
        .map((v) => ({ href: operationHref(v.verb), label: v.verb, code: true })),
    })),
    ...FUNCTION_GROUPS.map((group) => ({
      title: `${group} functions`,
      links: functions
        .filter((f) => functionDocs[f.name]?.group === group)
        .map((f) => ({ href: functionHref(f.name), label: f.name, code: true })),
    })),
    {
      title: "Reference",
      links: [
        { href: "/docs/script/operations", label: "All operations" },
        { href: "/docs/script/functions", label: "All functions" },
        { href: "/docs/script/operators", label: "Operators" },
      ],
    },
    {
      title: "Recipes",
      links: [{ href: "/docs/script/recipes", label: "All recipes" }, ...recipes.map((r) => ({ href: recipeHref(r.slug), label: r.title }))],
    },
  ],
};

const app: DocsArea = {
  id: "app",
  label: "Visual",
  href: "/docs/app",
  blurb: "Work in VeraTracer Desktop: the window, every tool's form, and the evidence features, with screenshots.",
  groups: [
    {
      title: "Start",
      links: [
        { href: "/docs/app", label: "Overview" },
        { href: "/docs/app/first-analysis", label: "Your first analysis" },
      ],
    },
    {
      title: "The window",
      links: [
        { href: "/docs/app/interface", label: "Tour of the window" },
        { href: "/docs/app/script-mode", label: "Script mode" },
        { href: "/docs/app/settings", label: "Settings and commands" },
        { href: "/docs/app/shortcuts", label: "Keyboard shortcuts" },
      ],
    },
    {
      title: "Projects and data",
      links: [
        { href: "/docs/app/projects", label: "Projects" },
        { href: "/docs/app/data", label: "Importing data" },
      ],
    },
    {
      title: "Working with steps",
      links: [
        { href: "/docs/app/tools", label: "Applying a tool" },
        { href: "/docs/app/steps", label: "Steps" },
        { href: "/docs/app/results", label: "The result table" },
        { href: "/docs/app/guided-tests", label: "Guided audit tests" },
      ],
    },
    ...APP_MENUS.map((menu) => ({
      title: `${menu} menu`,
      links: toolsIn(menu).map((v) => ({ href: appToolHref(v.verb), label: v.label })),
    })),
    {
      title: "Evidence",
      links: [
        { href: "/docs/app/evidence", label: "Evidence and Verify" },
        { href: "/docs/app/packages", label: "Packages and new data" },
      ],
    },
    { title: "Cloud", links: [{ href: "/docs/app/hosted-runs", label: "Hosted runs" }] },
  ],
};

export const areas: DocsArea[] = [script, app];

