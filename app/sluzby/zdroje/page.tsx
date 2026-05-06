import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { BrandMarquee } from "@/components/BrandMarquee";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import {
  EditorialTwoCol,
  NumberedList,
  PullQuote,
} from "@/components/ServicePageBlocks";

export const metadata = {
  title: "Zdroje tepla — Navrátil Group",
  description:
    "Plynové a kondenzační kotle, hořáky, komínové vložky. Návrh, montáž a uvedení do provozu pro Brno a okolí. Autorizovaný servis 25+ značek.",
};

export default function Zdroje() {
  return (
    <>
      <PageHero
        eyebrow="01 — Zdroje tepla"
        title={
          <>
            Kotle. Hořáky.<br />
            <span className="text-paper-soft">Komíny.</span>
          </>
        }
        lede="Návrh, montáž a uvedení do provozu plynových a kondenzačních kotlů, hořáků a plastových komínových vložek. 25+ autorizovaných výrobců, pevný proces, dokumentace ke každému zařízení."
      />

      <EditorialTwoCol
        kicker="Filozofie · řemeslo a technika"
        lead={<>I dobré komponenty selžou, když jsou špatně instalované.</>}
        body={
          <>
            <p>
              Moderní kotel není krabice — je to elektronika, která potřebuje
              seřídit podle stavby a způsobu provozu. Bez měření je každé
              nastavení odhad.
            </p>
            <p>
              Pracujeme jen se značkami, které máme v autorizaci. Díly bereme
              oficiálními kanály, s plnou zárukou výrobce. Neinstalujeme
              komponenty pochybného původu.
            </p>
            <p>
              Každou montáž zaprotokolujeme: vstupní hodnoty, nastavení
              regulace, kontrolní měření, předání obsluze. Ten papír je naší
              vstupenkou pro budoucí servis.
            </p>
          </>
        }
      />

      <NumberedList
        eyebrow="Co instalujeme"
        title={<>Pět skupin <span className="text-paper-soft">tepelné techniky.</span></>}
        items={[
          {
            num: "01",
            head: "Plynové kotle",
            body:
              "Stacionární i závěsné, kondenzační i klasické. Pro byty, domy, bytové domy a provozy.",
          },
          {
            num: "02",
            head: "Hořáky",
            body:
              "Plynové a tlakové olejové hořáky. Seřízení, výměna, autorizovaný servis.",
          },
          {
            num: "03",
            head: "Komínové vložky",
            body:
              "Plastové vložky pro kondenzační kotle. Revize, kontrola tahu, certifikace.",
          },
          {
            num: "04",
            head: "Expanzní nádoby a tlaková zařízení",
            body:
              "Návrh, výměna, nastavení tlaku. Reflex, Pneumatex.",
          },
          {
            num: "05",
            head: "Plastové potrubní systémy",
            body:
              "Rozvody topení a teplé vody, vyvažování soustavy.",
          },
          {
            num: "06",
            head: "Projekt a dokumentace",
            body:
              "Návrh zdroje, energetická bilance, podklady pro dotaci Zelená úsporám.",
          },
        ]}
      />

      <PullQuote
        quote="Dobrá montáž je spočítaná, ne odhadnutá."
        cite="Postup, který nikdy nezměníme"
      />

      <Process />
      <BrandMarquee />
      <FinalCtaBand />
    </>
  );
}
