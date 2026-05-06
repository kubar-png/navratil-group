import type { ReactNode } from "react";

/**
 * Highlighted statement — copper rule + label + body. Used inside service
 * pages to surface a single load-bearing fact (e.g. "−20 % nákladů").
 */
export function Callout({
  label,
  big,
  body,
  className = "",
}: {
  label: string;
  big: ReactNode;
  body?: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={`relative pl-6 lg:pl-7 border-l border-copper py-2 ${className}`}
    >
      <span
        className="font-mono uppercase tracking-[0.24em] text-copper"
        style={{ fontSize: "var(--text-mono)" }}
      >
        {label}
      </span>
      <div
        className="mt-3 font-display font-extrabold uppercase text-paper leading-[0.96] tracking-[-0.005em]"
        style={{ fontSize: "clamp(48px, 6vw, 96px)" }}
      >
        {big}
      </div>
      {body && (
        <p
          className="mt-4 max-w-[44ch] text-paper-soft"
          style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
        >
          {body}
        </p>
      )}
    </aside>
  );
}
