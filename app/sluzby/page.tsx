import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { FinalCtaBand } from "@/components/FinalCtaBand";

const SERVICES = [
  {
    num: "01",
    name: "Zdroje tepla",
    description:
      "Plynové a kondenzační kotle, hořáky, komínové vložky. Návrh, montáž, uvedení do provozu, dokumentace.",
    href: "/sluzby/zdroje",
  },
  {
    num: "02",
    name: "Měření a regulace",
    description:
      "IRC, hydraulické vyvážení, tepelný audit dle zákona 406/2000. Až o pětinu nižší účet za topení.",
    href: "/sluzby/regulace",
  },
  {
    num: "03",
    name: "Servis a údržba",
    description:
      "Pravidelný, pohotovostní a havarijní servis. Vlastní dispečink, díly skladem, certifikovaní technici.",
    href: "/sluzby/servis",
  },
  {
    num: "04",
    name: "Úprava vody",
    description:
      "Změkčování, filtrace, hydraulické rozdělovače. Delší životnost výměníků, čerpadel a ventilů.",
    href: "/sluzby/uprava-vody",
  },
];

export const metadata = {
  title: "Služby — Navrátil Group",
  description:
    "Audit, návrh, montáž, regulace, servis. Pro byty, rodinné domy, bytové domy a provozy v Brně a okolí.",
};

export default function SluzbyIndex() {
  return (
    <>
      <PageHero
        eyebrow="Co děláme · čtyři disciplíny"
        title={
          <>
            Služby<span className="text-copper">.</span>
          </>
        }
        lede="Audit, návrh, montáž, regulace, servis. Pro byty, rodinné domy, bytové domy a provozy. Brno a okolí, 30 let v kuse."
      />

      <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map((s) => (
            <ServiceCard key={s.num} {...s} />
          ))}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
