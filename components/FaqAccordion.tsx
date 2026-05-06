"use client";

import { useEffect, useState } from "react";
import type { FaqItem } from "@/lib/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && items.some((it) => it.slug === hash)) {
        setOpenSlug(hash);
        // smooth scroll into view
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);

  return (
    <ul className="border-t border-[var(--color-line)]">
      {items.map((it) => {
        const open = openSlug === it.slug;
        return (
          <li
            key={it.slug}
            id={it.slug}
            className="border-b border-[var(--color-line)] scroll-mt-[120px]"
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`a-${it.slug}`}
              onClick={() => {
                const next = open ? null : it.slug;
                setOpenSlug(next);
                if (next) {
                  history.replaceState(null, "", `#${next}`);
                } else {
                  history.replaceState(null, "", window.location.pathname + window.location.search);
                }
              }}
              className="w-full flex items-start gap-6 py-7 lg:py-8 text-left group"
            >
              <span
                className="font-mono uppercase tracking-[0.20em] text-paper-soft min-w-[36px] mt-2"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {open ? "−" : "+"}
              </span>
              <h3
                className="flex-1 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em] group-hover:text-copper transition-colors"
                style={{ fontSize: "clamp(20px, 2.6vw, 28px)" }}
              >
                {it.q}
              </h3>
            </button>
            <div
              id={`a-${it.slug}`}
              role="region"
              aria-hidden={!open}
              className={`grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-out-quart)] ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pl-[60px] pb-8 pr-6 max-w-[64ch] flex flex-col gap-3">
                  {it.warn && (
                    <p
                      className="font-mono uppercase tracking-[0.18em] text-copper border border-copper p-3"
                      style={{ fontSize: "var(--text-mono-sm)" }}
                    >
                      ⚠ {it.warn}
                    </p>
                  )}
                  {it.a.map((para, i) => (
                    <p
                      key={i}
                      className="text-paper-soft"
                      style={{ fontSize: "var(--text-body)", lineHeight: 1.7 }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
