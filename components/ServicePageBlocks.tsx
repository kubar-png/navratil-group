import type { ReactNode } from "react";

/**
 * Reusable two-column editorial pattern for service detail pages.
 * Left: kicker label + big paragraph. Right: long-form body.
 */
export function EditorialTwoCol({
  kicker,
  lead,
  body,
}: {
  kicker: string;
  lead: ReactNode;
  body: ReactNode;
}) {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
        <div>
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            {kicker}
          </span>
          <p
            className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
            style={{ fontSize: "clamp(28px, 3vw, 44px)" }}
          >
            {lead}
          </p>
        </div>
        <div className="lg:pt-2 max-w-[58ch]">
          <div
            className="text-paper-soft space-y-4"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.7 }}
          >
            {body}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Numbered checklist of bullet points (capabilities, what's included, etc.).
 * Each row is a mono number + Big Shoulders title + body.
 */
export function NumberedList({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: ReactNode;
  items: { num: string; head: string; body: string }[];
}) {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-[48px]">
        <div>
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            {eyebrow}
          </span>
          <h2
            className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
            style={{ fontSize: "var(--text-section)" }}
          >
            {title}
          </h2>
        </div>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[var(--color-line)]">
        {items.map((it, i) => (
          <li
            key={it.num}
            className={`p-6 lg:p-7 flex flex-col gap-3 ${
              i % 2 === 0 ? "md:border-r border-[var(--color-line)]" : ""
            } ${i < items.length - (items.length % 2 === 0 ? 2 : 1)
              ? "border-b border-[var(--color-line)]"
              : ""}`}
          >
            <span
              className="font-mono uppercase tracking-[0.22em] text-copper"
              style={{ fontSize: "var(--text-mono-sm)" }}
            >
              {it.num} —
            </span>
            <h3
              className="font-display font-black uppercase text-paper leading-none"
              style={{ fontSize: "24px", letterSpacing: "-0.005em" }}
            >
              {it.head}
            </h3>
            <p
              className="text-paper-soft"
              style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.6 }}
            >
              {it.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Pull-quote (large) — for editorial breaks. */
export function PullQuote({
  quote,
  cite,
}: {
  quote: ReactNode;
  cite?: string;
}) {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <blockquote className="max-w-[24ch]">
        <p
          className="font-display font-extrabold uppercase text-paper leading-[0.94] tracking-[-0.01em]"
          style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
        >
          „{quote}"
        </p>
        {cite && (
          <footer className="mt-6 font-mono uppercase tracking-[0.22em] text-paper-soft"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            — {cite}
          </footer>
        )}
      </blockquote>
    </section>
  );
}
