import { PageHero } from "@/components/PageHero";
import { ReferenceCard } from "@/components/ReferenceCard";
import { FilterPills } from "@/components/FilterPills";
import { EmptyState } from "@/components/EmptyState";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { REFERENCES, REFERENCE_CATEGORIES } from "@/lib/references";

export const metadata = {
  title: "Reference — Navrátil Group",
  description:
    "Vybrané realizace v Brně a okolí: bytové domy, rodinné domy, provozovny, kotelny.",
};

export default async function Reference({
  searchParams,
}: {
  searchParams: Promise<{ kategorie?: string }>;
}) {
  const { kategorie } = await searchParams;
  const current = kategorie ?? "vse";
  const filtered =
    current === "vse"
      ? REFERENCES
      : REFERENCES.filter((r) => r.category === current);

  return (
    <>
      <PageHero
        eyebrow="Reference · vybrané realizace"
        title={
          <>
            Reference<span className="text-copper">.</span>
          </>
        }
        lede="Anonymizované realizace pro přehled rozsahu a značek, se kterými pracujeme. Konkrétní reference s referenčním kontaktem rádi sdělíme na vyžádání."
      />

      <FilterPills
        base="/reference"
        current={current}
        options={REFERENCE_CATEGORIES.map((c) => ({
          slug: c.slug,
          label: c.label,
        }))}
      />

      {filtered.length === 0 ? (
        <EmptyState
          eyebrow="Připravujeme"
          title={<>Reference v této kategorii</>}
          body="V této kategorii zatím nic nemáme připravené. Pokud vás něco konkrétního zajímá, ozvěte se."
          primaryLabel="Napsat e-mail"
          primaryHref="mailto:info@mnavratil.cz"
        />
      ) : (
        <section className="px-6 lg:px-16 py-[64px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r) => (
            <ReferenceCard key={r.slug} r={r} />
          ))}
        </section>
      )}

      <FinalCtaBand />
    </>
  );
}
