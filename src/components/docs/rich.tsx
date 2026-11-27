// The small inline markup the documentation's data is written in:
// `code`, **bold** and [link text](/docs/...). Nothing else is interpreted,
// so a stray character in prose can never turn into markup.

import Link from "next/link";
import { VeraTokens } from "./vera-code";

const PATTERN = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = PATTERN.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [whole, code, bold, link] = match;
    if (code) {
      parts.push(
        <code key={key++} className={code.length <= 26 ? "short" : undefined}>
          <VeraTokens code={code.slice(1, -1)} />
        </code>,
      );
    } else if (bold) {
      parts.push(<strong key={key++}>{bold.slice(2, -2)}</strong>);
    } else if (link) {
      const [, label, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(whole) ?? [];
      parts.push(
        <Link key={key++} href={href}>
          {label}
        </Link>,
      );
    }
    last = match.index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Paragraphs of rich text. */
export function RichParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((paragraph, at) => (
        <p key={at}>
          <Rich text={paragraph} />
        </p>
      ))}
    </>
  );
}
