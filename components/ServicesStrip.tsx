import { ServiceCard } from "./ServiceCard";
import { SectionHeader } from "./SectionHeader";

const SERVICES = [
  {
    num: "01",
    name: "Zdroje",
    description:
      "Návrh, montáž a uvedení kotlů a hořáků do provozu. 25+ autorizovaných značek.",
    href: "/sluzby/zdroje",
  },
  {
    num: "02",
    name: "Regulace",
    description:
      "Měření, IRC, hydraulické vyvážení a tepelný audit. Až o pětinu nižší účet.",
    href: "/sluzby/regulace",
  },
  {
    num: "03",
    name: "Servis",
    description:
      "Pravidelný, pohotovostní a havarijní servis. Dispečink, díly skladem.",
    href: "/sluzby/servis",
  },
  {
    num: "04",
    name: "Voda",
    description:
      "Změkčování a filtrace. Delší životnost výměníků, čerpadel a ventilů.",
    href: "/sluzby/uprava-vody",
  },
];

export function ServicesStrip() {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px]">
      <SectionHeader
        eyebrow="Co děláme · čtyři disciplíny"
        title={
          <>
            Tepelná technika <br />
            <span className="text-paper-soft">od auditu</span> po servis.
          </>
        }
        kicker="Pracujeme jako technické studio. Každý projekt řešíme od měření přes návrh až po roční prohlídku — bez subdodavatelů na kritické práce."
      />

      <div className="mt-[56px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((s) => (
          <ServiceCard key={s.num} {...s} />
        ))}
      </div>
    </section>
  );
}
