import type { Metadata } from "next";
import { Example } from "@/components/docs/example";
import { VeraCode } from "@/components/docs/vera-code";

export const metadata: Metadata = {
  title: "Comments and layout",
  description: "Notes for reviewers, and laying out long VeraScript steps over several lines.",
};

export default function CommentsPage() {
  return (
    <>
      <h1>Comments and layout</h1>
      <p className="lede">
        A script is evidence: someone else will read it to understand what was tested and why. Comments and a clear
        layout are how you tell them.
      </p>

      <h2 id="comments">Comments</h2>
      <p>
        Everything after <code>{"//"}</code> on a line is a comment, ignored when the script runs. For several lines, start
        with <code>{"/*"}</code> and end with <code>{"*/"}</code>.
      </p>
      <VeraCode
        code={[
          "/* Test 4.2 — duplicate payments, FY2025",
          "   Prepared by: A. Mwangi   Reviewed by: J. Carter */",
          "",
          "// Same vendor and same amount: candidates to check against the invoices",
          "let dupes = duplicates(invoices, by: [vendor_id, amount])",
        ].join("\n")}
      />
      <p>
        Good comments say why, not what: the line already says it filters by amount; the comment says the threshold is
        the approval limit in the delegation-of-authority policy.
      </p>

      <h2 id="long-steps">Long steps</h2>
      <p>
        A step can run over several lines. Inside the brackets, break wherever it reads best; the step ends at its
        closing bracket.
      </p>
      <Example id="guide-multiline" />

      <h2 id="blank-lines">Blank lines</h2>
      <p>
        Blank lines are ignored. Use them to separate the parts of an analysis — loading, preparing, testing, exporting
        — the way paragraphs separate a memo.
      </p>
    </>
  );
}
