import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FilterPills } from "@/components/FilterPills";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { FAQ, FAQ_CATEGORIES } from "@/lib/faq";

export const metadata = {
  title: "Časté otázky — Navrátil Group",
  description:
    "Tlak, prodlužovačky, kódy poruch, roční servis, IRC regulace, dotace. Co řeší zákazníci nejčastěji.",
};

export default async function Faq({
  searchParams,
}: {
  searchParams: Promise<{ kategorie?: string }>;
}) {
  const { kategorie } = await searchParams;
  const current = kategorie ?? "vse";
  const filtered =
    current === "vse" ? FAQ : FAQ.filter((it) => it.category === current);

  return (
    <>
      <PageHero
        eyebrow="Časté otázky · co řeší zákazníci"
        title={
          <>
            Tlak, kontrolky,<br />
            <span className="text-paper-soft">hluk, zápach.</span>
            <br />
            <span className="text-copper">Kdy volat servis.</span>
          </>
        }
        lede="Než zavoláte na dispečink, mrkněte sem. Některé situace vyřešíte sami za dvě minuty."
      />

      <FilterPills
        base="/faq"
        current={current}
        options={[
          { slug: "vse", label: "Vše" },
          ...FAQ_CATEGORIES.map((c) => ({ slug: c.slug, label: c.label })),
        ]}
      />

      <section className="px-6 lg:px-16 py-[64px]">
        <FaqAccordion items={filtered} />
      </section>

      <FinalCtaBand />
    </>
  );
}
