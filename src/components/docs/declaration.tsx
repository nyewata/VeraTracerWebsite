// An operation's shape, one argument per line, generated from the catalog.

import type { CatalogVerb } from "@/content/script/types";
import { declaration } from "@/content/script/language";
import { VeraTokens } from "./vera-code";

export function Declaration({ verb }: { verb: CatalogVerb }) {
  const { name, lines } = declaration(verb);
  const call = verb.binds ? `let result = ${name}(` : `${name}(`;
  return (
    <div className="docs-declaration" aria-label="Declaration">
      <pre>
        <code>
          <VeraTokens code={call} />
          {lines.map((line, at) => (
            <span key={at} className={line.optional ? "arg optional" : "arg"}>
              <VeraTokens code={line.text} />
              {at < lines.length - 1 ? "," : ""}
              {line.optional ? <span className="docs-optional"> optional</span> : null}
            </span>
          ))}
          {")"}
        </code>
      </pre>
    </div>
  );
}
