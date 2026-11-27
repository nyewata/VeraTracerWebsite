"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "./docs-nav";

export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-7">
      {docsNav.map((group) => (
        <div key={group.title}>
          <h4 className="mb-2.5 px-3 font-mono text-[11.5px] uppercase tracking-[0.08em] text-brand-muted-2">
            {group.title}
          </h4>
          <ul className="flex flex-col gap-0.5">
            {group.links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-lg px-3 py-1.5 text-[14px] transition-colors ${
                      active
                        ? "bg-brand-blue/8 font-medium text-brand-blue"
                        : "text-brand-muted hover:bg-brand-surface-2 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
