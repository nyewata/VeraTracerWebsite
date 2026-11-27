import type { Metadata } from "next";
import { OPERATION_GROUPS, operationHref } from "@/components/docs/docs-nav";
import { Topics } from "@/components/docs/page-bits";
import { catalog, GROUP_OF_CATEGORY } from "@/content/script/language";

export const metadata: Metadata = {
  title: "All operations",
  description: "Every VeraScript operation, grouped as the app's menus are: Data, Prepare, Analyze and Sample.",
};

const INTRO: Record<string, string> = {
  Data: "Bring files in and write results out.",
  Prepare: "Shape a table before testing it: keep rows and columns, calculate, sort, combine tables.",
  Analyze: "The audit tests. Each gives a new table you can filter, export or test further.",
  Sample: "Choose items to test and evaluate the results.",
};

export default function OperationsIndexPage() {
  return (
    <>
      <h1>All operations</h1>
      <p className="lede">
        An operation is one step of a script: it reads a table and gives a new one. These are all {catalog.length},
        grouped as the app&apos;s menus are. Each page has the operation&apos;s parameters, examples with their real
        results, and the mistakes to avoid.
      </p>
      {OPERATION_GROUPS.map((group) => (
        <section key={group}>
          <h2 id={group.toLowerCase()}>{group}</h2>
          <p>{INTRO[group]}</p>
          <Topics
            items={catalog
              .filter((v) => GROUP_OF_CATEGORY[v.category] === group)
              .map((v) => ({ href: operationHref(v.verb), name: v.verb, summary: v.summary }))}
          />
        </section>
      ))}
    </>
  );
}
