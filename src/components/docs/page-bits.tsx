// Small pieces the documentation pages share.

import Link from "next/link";
import { Code2, Info, Monitor } from "lucide-react";
import { Rich } from "./rich";

/** Where the same thing is in the app: "Analyze › Find duplicates…", linked to its Visual guide page. */
export function InTheApp({ path, href }: { path: string; href?: string }) {
  return (
    <p className="docs-app">
      <Monitor className="size-3.5 shrink-0 translate-y-[2px]" aria-hidden />
      <span>
        In the app: {href ? <Link href={href}>{path}</Link> : <strong>{path}</strong>}
      </span>
    </p>
  );
}

/** The same operation written as a step: the Visual guide's link back to the Script reference. */
export function AsScript({ verb, href }: { verb: string; href: string }) {
  return (
    <p className="docs-app">
      <Code2 className="size-3.5 shrink-0 translate-y-[2px]" aria-hidden />
      <span>
        As script:{" "}
        <Link href={href} className="code-link">
          <code>{verb}</code>
        </Link>
      </span>
    </p>
  );
}

/** A list of pages, each with a one-line description (an index page's topics). */
export function Topics({ items, prose = false }: { items: { href: string; name: string; summary: string }[]; prose?: boolean }) {
  return (
    <div className="docs-topics">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="no-underline">
          <span className={prose ? "name prose" : "name"}>{item.name}</span>
          <span>
            <Rich text={item.summary} />
          </span>
        </Link>
      ))}
    </div>
  );
}

/** A point the reader should not miss. */
export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-callout">
      <Info className="size-4" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

/** The sample project the examples run on, with download links. */
export const SAMPLE_FILES = [
  { file: "invoices.csv", table: "invoices", what: "55 supplier invoices for 2025: number, vendor, dates, amount, status, approver and when each was posted." },
  { file: "vendors.csv", table: "vendors", what: "The vendor master file: ID, name, bank account, country, date created." },
  { file: "receivables.csv", table: "receivables", what: "25 customer invoices with due dates, for aging." },
  { file: "cheques.csv", table: "cheques", what: "The cheque register for two bank accounts." },
  { file: "payroll.csv", table: "payroll", what: "A year of monthly salaries for six employees." },
  { file: "tested_sample.csv", table: "tested", what: "The 25 invoices the sampling recipe picks, with the amount found correct on testing, and pass or fail." },
];
