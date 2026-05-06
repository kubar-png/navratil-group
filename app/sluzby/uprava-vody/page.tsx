import { PageHero } from "@/components/PageHero";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import {
  EditorialTwoCol,
  NumberedList,
} from "@/components/ServicePageBlocks";

export const metadata = {
  title: "Úprava vody — Navrátil Group",
  description:
    "Změkčování, filtrace, hydraulické rozdělovače. Delší životnost výměníků, čerpadel a ventilů.",
};

export default function UpravaVody() {
  return (
    <>
      <PageHero
        eyebrow="04 — Úprava vody"
        title={
          <>
            Voda. <span className="text-paper-soft">Tichý</span>
            <br />
            <span className="text-copper">zabiják</span> kotlů.
          </>
        }
        lede="Tvrdá voda usazuje minerály ve výměnících, ventilech a čerpadlech. Po pár sezónách je z drahé techniky problém. Měkká, čistá voda je cesta zpět."
      />

      <EditorialTwoCol
        kicker="Proč vodu upravovat"
        lead={
          <>
            Moderní kotle jsou citlivé.<br />A drahé.
          </>
        }
        body={
          <>
            <p>
              Tvrdá voda obsahuje vápník a hořčík, které se při zahřátí
              vysrážejí na stěnách výměníku, na ventilech i v tlakových
              cestách. Po pár letech klesá účinnost, výměník se začne
              přehřívat, čerpadla pracují proti vyšším odporům.
            </p>
            <p>
              Změkčování, filtrace a správně dopouštěné medium prodlužují
              život celé soustavy. U bytových domů se investice do úpravy
              vody vrátí v jednom havarijním zásahu, kterému jste se vyhnuli.
            </p>
            <p>
              Pro každou montáž navrhujeme úpravu vody jako samozřejmou
              součást. Nejde o doplněk — je to ochrana investice.
            </p>
          </>
        }
      />

      <NumberedList
        eyebrow="Co dodáváme"
        title={
          <>
            Vybavení od ochrany <br />
            <span className="text-paper-soft">po regulaci průtoku.</span>
          </>
        }
        items={[
          {
            num: "01",
            head: "Změkčovače",
            body:
              "Iontoměničové stanice na hlavním přívodu. Pro byty i celé domy.",
          },
          {
            num: "02",
            head: "Filtrace",
            body:
              "Mechanické filtry, magnetické a vysokotlaké. Záchyt nečistot a kalu.",
          },
          {
            num: "03",
            head: "Hydraulické rozdělovače",
            body:
              "Termo-hydraulické rozdělovače pro kaskády a vícezdrojové soustavy.",
          },
          {
            num: "04",
            head: "Doplnění média",
            body:
              "Automatické doplňovací stanice s kontrolou tlaku a kvality vody.",
          },
        ]}
      />

      <FinalCtaBand />
    </>
  );
}
