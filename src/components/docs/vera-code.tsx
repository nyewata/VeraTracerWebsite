// VeraScript, highlighted the way the app's editor reads it: operations in the
// brand blue, functions in navy, text, numbers and comments each their own
// colour, and argument names muted so the values stand out. Words are coloured
// by what the language says they are (the catalog), not by guessing.

import { catalog, functions } from "@/content/script/language";
import { CopyButton } from "./copy-button";

const VERBS = new Set(catalog.map((v) => v.verb));
const FUNCTIONS = new Set([...functions.map((f) => f.name), "date"]);
const KEYWORDS = new Set(["let", "and", "or", "not", "in", "between", "is", "null", "true", "false", "desc", "asc"]);

type Token = { text: string; kind: "plain" | "comment" | "string" | "number" | "keyword" | "verb" | "function" | "label" | "name" };

export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  const pattern =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*")|(`[^`\n]*`)|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*(?:\.[a-z]+)?)|(\s+|[^\sA-Za-z0-9_"`/]+|\/)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code))) {
    const [text, comment, string, quoted, number, word] = match;
    if (comment) tokens.push({ text, kind: "comment" });
    else if (string) tokens.push({ text, kind: "string" });
    else if (quoted) tokens.push({ text, kind: "name" });
    else if (number) tokens.push({ text, kind: "number" });
    else if (word) {
      const rest = code.slice(pattern.lastIndex);
      const base = word.split(".")[0];
      if (KEYWORDS.has(word)) tokens.push({ text, kind: "keyword" });
      else if (VERBS.has(base) && /^\s*\(/.test(rest)) tokens.push({ text, kind: "verb" });
      else if (FUNCTIONS.has(word) && /^\s*\(/.test(rest)) tokens.push({ text, kind: "function" });
      else if (/^\s*:(?!:)/.test(rest)) tokens.push({ text, kind: "label" });
      else tokens.push({ text, kind: "plain" });
    } else tokens.push({ text, kind: "plain" });
  }
  return tokens;
}

const CLASS: Record<Token["kind"], string> = {
  plain: "",
  comment: "text-brand-muted-2 italic",
  string: "text-[#0a6b4a]",
  number: "text-[#8a4b00]",
  keyword: "font-semibold text-brand-navy",
  verb: "font-semibold text-brand-blue-strong",
  function: "text-[#12376f] font-medium",
  label: "text-brand-muted",
  name: "text-[#12376f]",
};

export function VeraTokens({ code }: { code: string }) {
  return (
    <>
      {tokenize(code).map((token, at) =>
        token.kind === "plain" ? (
          token.text
        ) : (
          <span key={at} className={CLASS[token.kind]}>
            {token.text}
          </span>
        ),
      )}
    </>
  );
}

/** A block of VeraScript with a copy button. */
export function VeraCode({ code, label }: { code: string; label?: string }) {
  return (
    <div className="docs-code group relative">
      {label ? <div className="docs-code-label">{label}</div> : null}
      <pre>
        <code>
          <VeraTokens code={code} />
        </code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}
