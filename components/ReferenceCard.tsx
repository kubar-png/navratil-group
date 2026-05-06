import Link from "next/link";
import type { Reference } from "@/lib/references";

export function ReferenceCard({ r }: { r: Reference }) {
  return (
    <Link
      href={`/reference/${r.slug}`}
      className="group flex flex-col gap-4 bg-[var(--color-ink-2)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-[border-color,transform] duration-[250ms] ease-[var(--ease-out-quart)] hover:-translate-y-[2px]"
    >
      {/* image / schematic placeholder */}
      <div
        className="relative aspect-[4/3] overflow-hidden border-b border-[var(--color-line)]"
        style={{
          background:
            "radial-gradient(110% 80% at 70% 90%, #0E1530 0%, var(--color-ink) 60%)",
        }}
      >
        {/* corner crops (chrome) */}
        <span className="absolute top-3 left-3 w-[14px] h-[14px] border border-paper-soft opacity-30 border-r-0 border-b-0" />
        <span className="absolute top-3 right-3 w-[14px] h-[14px] border border-paper-soft opacity-30 border-l-0 border-b-0" />
        <span className="absolute bottom-3 left-3 w-[14px] h-[14px] border border-paper-soft opacity-30 border-r-0 border-t-0" />
        <span className="absolute bottom-3 right-3 w-[14px] h-[14px] border border-paper-soft opacity-30 border-l-0 border-t-0" />

        {r.placeholder && (
          <span
            className="absolute top-3 right-6 font-mono uppercase tracking-[0.20em] text-paper-soft opacity-60"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Ukázka
          </span>
        )}

        {/* huge mono index — visual filler in lieu of photo */}
        <span
          className="absolute inset-0 flex items-center justify-center font-display font-black tracking-[-0.005em] text-paper-soft uppercase opacity-15 select-none"
          style={{ fontSize: "120px", lineHeight: 1 }}
          aria-hidden
        >
          {r.year}
        </span>
      </div>

      <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
        <span
          className="font-mono uppercase tracking-[0.20em] text-paper-soft"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          {r.type} · {r.location} · {r.year}
        </span>
        <h3
          className="font-display font-black uppercase text-paper leading-[1.05] mt-1 group-hover:text-copper transition-colors"
          style={{ fontSize: "20px", letterSpacing: "-0.005em" }}
        >
          {r.scope}
        </h3>
        {(r.brand || r.scale) && (
          <p
            className="font-mono uppercase tracking-[0.16em] text-paper-soft mt-2"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            {[r.brand, r.scale].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </Link>
  );
}
