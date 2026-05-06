import { ReferenceCard } from "./ReferenceCard";
import { SectionHeader } from "./SectionHeader";
import { REFERENCES } from "@/lib/references";

export function ReferencesTeaser() {
  const featured = REFERENCES.slice(0, 3);
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <SectionHeader
          eyebrow="Reference · vybrané realizace"
          title={
            <>
              Brno a okolí.<br />
              <span className="text-paper-soft">Bytové domy,</span> rodinné, provozy.
            </>
          }
        />
        <a
          href="/reference"
          className="self-start lg:self-end font-mono uppercase tracking-[0.18em] text-paper-soft hover:text-copper transition-colors border-b border-transparent hover:border-copper pb-[2px]"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Všechny reference →
        </a>
      </div>

      <div className="mt-[56px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((r) => (
          <ReferenceCard key={r.slug} r={r} />
        ))}
      </div>
    </section>
  );
}
