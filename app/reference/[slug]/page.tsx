import { Flame } from "@/components/Flame";
import { Button, ArrowRight } from "@/components/Button";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { REFERENCES } from "@/lib/references";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return REFERENCES.map((r) => ({ slug: r.slug }));
}

export default async function ReferenceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = REFERENCES.find((x) => x.slug === slug);
  if (!r) notFound();

  return (
    <>

      <section
        className="relative pt-[96px] lg:pt-[128px] pb-[96px] lg:pb-[120px] px-6 lg:px-16 overflow-hidden"
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(110% 80% at 90% 100%, rgba(14,21,48,0.85) 0%, transparent 60%)",
            maskImage:
              "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
          }}
        />
        <div className="relative">
        <Link
          href="/reference"
          className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.18em] text-paper-soft hover:text-paper transition-colors mb-8"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          ← Všechny reference
        </Link>
        <span
          className="font-mono uppercase tracking-[0.24em] text-copper"
          style={{ fontSize: "var(--text-mono)" }}
        >
          {r.type} · {r.location} · {r.year}
        </span>
        <h1
          className="reveal d3 mt-7 max-w-[24ch] font-display font-black uppercase text-paper leading-[0.96] tracking-[-0.005em]"
          style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
        >
          {r.scope}
        </h1>
        </div>
      </section>

      <section className="px-6 lg:px-16 py-[80px] grid lg:grid-cols-[1fr_1.4fr] gap-10">
        <dl className="grid grid-cols-2 gap-6 self-start border-t border-[var(--color-line)] pt-6">
          <div className="flex flex-col gap-2">
            <dt className="font-mono uppercase tracking-[0.20em] text-paper-soft" style={{ fontSize: "var(--text-mono-sm)" }}>Lokalita</dt>
            <dd className="font-display font-black text-paper" style={{ fontSize: "20px" }}>{r.location}</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className="font-mono uppercase tracking-[0.20em] text-paper-soft" style={{ fontSize: "var(--text-mono-sm)" }}>Rok</dt>
            <dd className="font-display font-black text-paper" style={{ fontSize: "20px" }}>{r.year}</dd>
          </div>
          {r.brand && (
            <div className="flex flex-col gap-2 col-span-2">
              <dt className="font-mono uppercase tracking-[0.20em] text-paper-soft" style={{ fontSize: "var(--text-mono-sm)" }}>Značka / zařízení</dt>
              <dd className="font-display font-black text-paper" style={{ fontSize: "20px" }}>{r.brand}</dd>
            </div>
          )}
          {r.scale && (
            <div className="flex flex-col gap-2 col-span-2">
              <dt className="font-mono uppercase tracking-[0.20em] text-paper-soft" style={{ fontSize: "var(--text-mono-sm)" }}>Měřítko</dt>
              <dd className="font-display font-black text-paper" style={{ fontSize: "20px" }}>{r.scale}</dd>
            </div>
          )}
        </dl>

        <div className="max-w-[58ch]">
          <p
            className="text-paper-soft"
            style={{ fontSize: "var(--text-lede)", lineHeight: 1.7 }}
          >
            {r.placeholder
              ? "Tato reference je zatím anonymizovaná ukázka. Konkrétní popis prací, fotografie z realizace a referenční kontakt sdílíme na vyžádání. Detailní reportáž doplníme po souhlasu klienta."
              : r.scope}
          </p>
          <p
            className="mt-6 text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.7 }}
          >
            Zajímá vás podrobnost — výpis prací, kalkulace, naměřené hodnoty po
            uvedení do provozu? Zavolejte na dispečink.
          </p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Button href="tel:+420543256327" rightIcon={<ArrowRight />}>Zeptat se na referenci</Button>
            <Button href="/reference" variant="ghost">Další realizace</Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[var(--color-line)] py-[80px] flex items-center justify-center">
        <Flame size="md" />
      </section>

      <FinalCtaBand />
    </>
  );
}
