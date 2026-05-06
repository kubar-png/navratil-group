import { PageHero } from "@/components/PageHero";
import { Timeline } from "@/components/Timeline";
import { FinalCtaBand } from "@/components/FinalCtaBand";

export const metadata = {
  title: "Historie — Navrátil Group",
  description:
    "1996—2026. Od jednoosobového autorizovaného servisu plynových kotlů ke kompletní tepelné technice s týmem dvaceti techniků.",
};

const TIMELINE = [
  {
    year: "1996",
    title: "Založení",
    body:
      "Začátky jako OSVČ — autorizovaný servis plynových kotlů, závěsných i stacionárních. Princip „vše pro zákazníka a jeho spokojenost“.",
  },
  {
    year: "2000+",
    title: "Rozšíření o montáže",
    body:
      "Reakce na poptávku trhu: kromě servisu i kompletní montáže zdrojů, hořáků a komínových vložek.",
    tbd: true,
  },
  {
    year: "2010+",
    title: "Měření a regulace",
    body:
      "Investice do měřicí techniky, IRC ventilů a hydraulického vyvážení. Tepelný audit jako samostatná služba.",
    tbd: true,
  },
  {
    year: "Aktuálně",
    title: "Zelená úsporám",
    body:
      "Účast v dotačním programu, projekty a podklady pro klienty.",
  },
  {
    year: "2026",
    title: "Třicáté výročí",
    body:
      "Třicet topných sezón, dvacet techniků, autorizace na pětadvacet značek. Brno a celá Česká republika.",
  },
];

export default function Historie() {
  return (
    <>
      <PageHero
        eyebrow="1996 — 2026"
        title={
          <>
            Třicet topných<br />
            <span className="text-paper-soft">sezón.</span>
          </>
        }
        lede="Časová osa firmy. Některé milníky doplníme po prošlapání archivu — datum přechodu na s.r.o., přesný rok vstupu do Zelené úsporám a další."
      />

      <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px]">
        <Timeline items={TIMELINE} />
      </section>

      <section className="px-6 lg:px-16 pb-[80px]">
        <p
          className="max-w-[58ch] text-paper-soft"
          style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
        >
          Začínali jsme s jedním kotlem v jedné kotelně. Pravidla byla
          jednoduchá: dělej, co umíš, přiznávej, co neumíš. Třicet sezón
          později to platí pořád.
        </p>
      </section>

      <FinalCtaBand />
    </>
  );
}
