import Link from "next/link";

export function ServiceCard({
  num,
  name,
  description,
  href,
}: {
  num: string;
  name: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-4 p-6 bg-[var(--color-ink-2)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-[border-color,transform] duration-[250ms] ease-[var(--ease-out-quart)] hover:-translate-y-[2px]"
    >
      <span
        className="font-mono uppercase tracking-[0.22em] text-copper"
        style={{ fontSize: "var(--text-mono-sm)" }}
      >
        {num} —
      </span>
      <h3
        className="font-display font-black uppercase text-paper leading-none mt-1"
        style={{ fontSize: "28px", letterSpacing: "-0.005em" }}
      >
        {name}
      </h3>
      <p
        className="text-paper-soft mt-1"
        style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.55 }}
      >
        {description}
      </p>
      <span
        className="font-mono uppercase tracking-[0.18em] text-paper-soft mt-auto pt-4 group-hover:text-copper transition-colors"
        style={{ fontSize: "var(--text-mono-sm)" }}
      >
        Zjistit víc →
      </span>
    </Link>
  );
}
