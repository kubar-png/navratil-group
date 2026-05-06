import Link from "next/link";

export function HistoryExcerpt() {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 items-start">
        <div>
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            1996 — 2026
          </span>
          <h2
            className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
            style={{ fontSize: "var(--text-section)" }}
          >
            Třicet topných sezón.
          </h2>
        </div>
        <div className="lg:pt-2">
          <p
            className="text-paper-soft max-w-[58ch]"
            style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
          >
            Začali jsme v roce 1996 jako autorizovaný servis plynových kotlů
            v Brně. Každou další sezónou jsme přidali jednu disciplínu —
            montáž, regulaci, úpravu vody, projekty.
          </p>
          <p
            className="mt-4 text-paper-soft max-w-[58ch]"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.65 }}
          >
            Dnes pracujeme jako tým dvaceti techniků s autorizací na pětadvacet
            výrobců. Pevný proces, díly skladem, vlastní dispečink.
          </p>

          <Link
            href="/o-nas/historie"
            className="inline-block mt-7 font-mono uppercase tracking-[0.18em] text-paper border-b border-copper pb-[2px] hover:text-copper transition-colors"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Celá historie →
          </Link>
        </div>
      </div>
    </section>
  );
}
