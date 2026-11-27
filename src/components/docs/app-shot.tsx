// A screenshot of VeraTracer Desktop, with numbered labels drawn by the page
// (so they stay sharp at any size) at the places the capture script found.

import Image from "next/image";
import { shot, shotSrc } from "@/content/app/shots";

export function AppShot({
  id,
  alt,
  caption,
  labels = true,
  only,
  priority = false,
}: {
  id: string;
  alt: string;
  caption?: React.ReactNode;
  /** Draw the shot's numbered labels; off when a page shows the same shot again. */
  labels?: boolean;
  /** Draw only these labels: the ones the page explains. */
  only?: number[];
  priority?: boolean;
}) {
  const { width, height, markers } = shot(id);
  // Wider than the column: the page shows it smaller, so offer it at full size.
  const shrunk = width > 720;
  return (
    <figure className="docs-shot">
      <div className="docs-shot-frame" style={{ maxWidth: width }}>
        <Image
          src={shotSrc(id)}
          width={width}
          height={height}
          alt={alt}
          sizes={`(max-width: 768px) 100vw, ${Math.min(width, 720)}px`}
          priority={priority}
        />
        {labels
          ? markers
              .filter((marker) => !only || only.includes(marker.n))
              .map((marker) => (
                <span
                  key={marker.n}
                  className="docs-shot-label"
                  data-side={marker.side}
                  style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  aria-hidden
                >
                  {marker.n}
                </span>
              ))
          : null}
      </div>
      {caption || shrunk ? (
        <figcaption>
          {caption}
          {shrunk ? (
            <>
              {caption ? " " : null}
              <a href={shotSrc(id)} target="_blank" rel="noopener">
                Open full size
              </a>
            </>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A label's number in running text, matching the one on the screenshot. */
export function Label({ n }: { n: number }) {
  return (
    <span className="docs-label" aria-label={`(${n})`}>
      {n}
    </span>
  );
}

/**
 * What each numbered label on a screenshot points at. Items are numbered 1, 2,
 * 3… in order unless one gives its label's own number (`n`), as it must beside
 * a shot drawn with `only`.
 */
export function Legend({ items }: { items: { name: string; text: React.ReactNode; n?: number }[] }) {
  return (
    <ol className="docs-legend">
      {items.map((item, at) => (
        <li key={item.name}>
          <Label n={item.n ?? at + 1} />
          <div>
            <strong>{item.name}</strong> {item.text}
          </div>
        </li>
      ))}
    </ol>
  );
}
