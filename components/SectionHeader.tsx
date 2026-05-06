import type { ReactNode } from "react";

/**
 * Consistent section header — eyebrow (with copper rule) + H2 + optional kicker line.
 * Used at the top of every page section to enforce vertical rhythm and brand voice.
 */
export function SectionHeader({
  eyebrow,
  title,
  kicker,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  kicker?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start";
  return (
    <header className={`flex flex-col ${alignCls} ${className}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2
        className="font-display font-extrabold uppercase text-paper mt-[24px] max-w-[20ch]"
        style={{
          fontSize: "var(--text-section)",
          lineHeight: 1.0,
          letterSpacing: "-0.005em",
        }}
      >
        {title}
      </h2>
      {kicker && (
        <p
          className="mt-[20px] max-w-[58ch] text-paper-soft"
          style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
        >
          {kicker}
        </p>
      )}
    </header>
  );
}
