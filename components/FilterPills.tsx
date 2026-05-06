import Link from "next/link";

export function FilterPills({
  base,
  current,
  options,
  paramKey = "kategorie",
}: {
  base: string;
  current: string;
  options: { slug: string; label: string }[];
  paramKey?: string;
}) {
  return (
    <nav
      aria-label="Filtr"
      className="flex flex-wrap gap-2 px-6 lg:px-16 py-6 border-b border-[var(--color-line)]"
    >
      {options.map((opt) => {
        const isActive = current === opt.slug;
        const href =
          opt.slug === "vse" ? base : `${base}?${paramKey}=${opt.slug}`;
        return (
          <Link
            key={opt.slug}
            href={href}
            className={`inline-flex items-center px-[16px] py-[12px] min-h-[44px] font-mono uppercase tracking-[0.18em] transition-colors duration-200 border ${
              isActive
                ? "bg-copper text-paper border-copper"
                : "bg-transparent text-paper-soft border-[var(--color-line)] hover:text-paper hover:border-[var(--color-line-strong)]"
            }`}
            style={{ fontSize: "var(--text-mono-sm)" }}
            aria-current={isActive ? "page" : undefined}
          >
            {opt.label}
          </Link>
        );
      })}
    </nav>
  );
}
