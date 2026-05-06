import { PageHero } from "@/components/PageHero";
import { Button, ArrowRight } from "@/components/Button";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import {
  EditorialTwoCol,
  NumberedList,
  PullQuote,
} from "@/components/ServicePageBlocks";

export const metadata = {
  title: "Servis a údržba — Navrátil Group",
  description:
    "Pravidelný, pohotovostní a havarijní servis kotlů a hořáků. Vlastní dispečink, díly skladem, certifikovaní technici. Brno a okolí.",
};

export default function Servis() {
  return (
    <>
      <PageHero
        eyebrow="03 — Servis a údržba"
        title={
          <>
            Servis.<br />
            <span className="text-paper-soft">Roční · pohotovostní ·</span>
            <br />
            <span className="text-copper">havarijní.</span>
          </>
        }
        lede="Vlastní dispečink, díly skladem, certifikovaní technici od výrobců. Třicet topných sezón v kuse — víme, co se ve vašem kotli zlomí dřív, než to přijde."
      />

      {/* emergency strip */}
      <section className="px-6 lg:px-16 py-[40px] border-b border-[var(--color-line)] bg-[var(--color-ink-2)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <span
              className="font-mono uppercase tracking-[0.24em] text-copper"
              style={{ fontSize: "var(--text-mono)" }}
            >
              Dispečink · v provozní době do 1 hodiny
            </span>
            <h2
              className="mt-3 font-display font-extrabold uppercase text-paper leading-none tracking-[-0.005em]"
              style={{ fontSize: "clamp(28px, 3vw, 48px)" }}
            >
              Volejte. Jsme blízko.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="tel:+420543256327" rightIcon={<ArrowRight />}>
              Nahlásit poruchu
            </Button>
            <Button href="mailto:info@mnavratil.cz" variant="ghost">
              Sjednat roční servis
            </Button>
          </div>
        </div>
      </section>

      <EditorialTwoCol
        kicker="Roční servis · doporučeno výrobcem"
        lead={
          <>
            Plynové zařízení potřebuje servis každý rok.
          </>
        }
        body={
          <>
            <p>
              Roční prohlídka prodlouží životnost kotle, zachytí opotřebení dřív,
              než se z něj stane porucha, a odhalí drobné netěsnosti — plynové
              i spalinové.
            </p>
            <p>
              Servis vykonáváme v autorizaci výrobce. Po prohlídce dostanete
              protokol, který slouží jako doklad u pojistné události i při
              prodeji nemovitosti.
            </p>
            <p>
              Klienti, které servisujeme dlouhodobě, mají přednost při
              havarijních zásazích. Záznamy z minulých prohlídek máme v
              databázi, takže technik přijíždí připravený.
            </p>
          </>
        }
      />

      <NumberedList
        eyebrow="Co kontrolujeme"
        title={
          <>
            Šest okruhů,<br />
            <span className="text-paper-soft">které prohlížíme.</span>
          </>
        }
        items={[
          {
            num: "01",
            head: "Těsnost",
            body:
              "Plynová cesta, spaliny, hydraulika. Žádný únik nezůstane skrytý.",
          },
          {
            num: "02",
            head: "Spalování",
            body:
              "Analyzátorem: CO, CO₂, účinnost, přebytek vzduchu. Seřízení dle hodnot.",
          },
          {
            num: "03",
            head: "Účinnost",
            body:
              "Porovnání naměřené účinnosti s tabulkovou. Zjištění poklesu v čase.",
          },
          {
            num: "04",
            head: "Opotřebení",
            body:
              "Hořák, výměník, čerpadla, ventily. Co se brzy zlomí, vyměníme teď.",
          },
          {
            num: "05",
            head: "Regulační prvky",
            body:
              "Termostaty, ekvitermika, IRC. Funkční test, kalibrace.",
          },
          {
            num: "06",
            head: "Bezpečnost",
            body:
              "Pojistné ventily, expanzní nádoba, snímače plamene a tahu.",
          },
        ]}
      />

      <PullQuote
        quote="Každé plynové zařízení potřebuje pravidelný roční servis doporučený výrobcem."
        cite="Pravidlo, které platí 30 let"
      />

      <FinalCtaBand />
    </>
  );
}
