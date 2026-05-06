import { PageHero } from "@/components/PageHero";
import { Callout } from "@/components/Callout";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import {
  EditorialTwoCol,
  NumberedList,
} from "@/components/ServicePageBlocks";

export const metadata = {
  title: "Měření a regulace — Navrátil Group",
  description:
    "IRC, hydraulické vyvážení, tepelný audit dle zákona 406/2000. Až o pětinu nižší účet za topení při správně navržené regulaci.",
};

export default function Regulace() {
  return (
    <>
      <PageHero
        eyebrow="02 — Měření a regulace"
        title={
          <>
            Měříme.<br />
            <span className="text-copper">Šetříme.</span>
          </>
        }
        lede="IRC, hydraulické vyvážení, tepelný audit dle zákona 406/2000. Pokud vás topení stojí víc, než byste chtěli, začněte tady."
      />

      <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px]">
        <Callout
          label="Vhodně navržená regulace"
          big={
            <>
              až <span className="text-copper">−20 %</span>
            </>
          }
          body="…nákladů spojených s vytápěním. Stačí změřit, dimenzovat a vyvážit. Žádná magie, čistá inženýrská disciplína."
        />
      </section>

      <EditorialTwoCol
        kicker="Tepelný audit · Zákon 406/2000"
        lead={
          <>
            Audit nehledá jen problém.<br />Hledá řešení.
          </>
        }
        body={
          <>
            <p>
              Jdeme dál, než vyžaduje zákon. Změříme stávající stav, vyhodnotíme
              hydrauliku a regulaci a navrhneme konkrétní kroky — od výměny
              čerpadla až po doplnění termostatických hlavic a hydraulického
              vyvážení.
            </p>
            <p>
              Audit je podkladem pro investiční rozhodnutí: kolik by úprava
              stála, kolik ušetří a za jak dlouho se vrátí.
            </p>
            <p>
              Pokud podáváte žádost o dotaci Zelená úsporám, tepelný audit je
              často součástí podkladů. Pomůžeme s dokumentací.
            </p>
          </>
        }
      />

      <NumberedList
        eyebrow="Co měříme"
        title={
          <>
            Pět veličin, které <br />
            <span className="text-paper-soft">rozhodují o účtu.</span>
          </>
        }
        items={[
          {
            num: "01",
            head: "Teploty",
            body:
              "Vstup, výstup, prostor. Křivka topné vody, ekvitermní regulace.",
          },
          {
            num: "02",
            head: "Tlaky",
            body:
              "Statický tlak v soustavě, expanzní zařízení, přetlakové ventily.",
          },
          {
            num: "03",
            head: "Průtoky",
            body:
              "Hydraulické vyvážení, dimenzování čerpadel, IRC ventily na stoupačkách.",
          },
          {
            num: "04",
            head: "Spalování",
            body:
              "Analyzátorem spalin: účinnost, CO, CO₂, přebytek vzduchu.",
          },
          {
            num: "05",
            head: "Spotřeba",
            body:
              "Odečet plynu, fakturace, srovnání proti kalkulaci.",
          },
          {
            num: "06",
            head: "Komfort",
            body:
              "Subjektivní pocit klienta. Sebelepší výpočet selže, když je v koupelně chladno.",
          },
        ]}
      />

      <FinalCtaBand />
    </>
  );
}
