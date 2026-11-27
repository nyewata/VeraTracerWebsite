"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Heading = { id: string; text: string; level: 2 | 3 };

/**
 * "On this page": the article's headings that carry an id, with the one being
 * read marked. Read from the page after it renders, so no page has to list its
 * own sections.
 */
export function DocsToc() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    // The article is the DOM's to read; it is read once it has painted.
    let observer: IntersectionObserver | null = null;
    const frame = requestAnimationFrame(() => {
      const found = [...document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]")].map((element) => ({
        id: element.id,
        text: element.textContent ?? "",
        level: element.tagName === "H2" ? 2 : 3,
      })) as Heading[];
      setHeadings(found);
      setCurrent(found[0]?.id ?? null);
      if (found.length === 0) return;
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible[0]) setCurrent(visible[0].target.id);
        },
        { rootMargin: "-80px 0px -70% 0px" },
      );
      found.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) observer?.observe(element);
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label="On this page" className="docs-toc">
      <p>On this page</p>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "sub" : undefined}>
            <a href={`#${heading.id}`} aria-current={current === heading.id ? "location" : undefined}>
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
