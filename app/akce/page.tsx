import { PageHero } from "@/components/PageHero";
import { EmptyState } from "@/components/EmptyState";

export const metadata = {
  title: "Aktuální akce — Navrátil Group",
  description:
    "Aktuální nabídky a akce na servis kotlů, montáže a tepelný audit.",
};

export default function Akce() {
  return (
    <>
      <PageHero
        eyebrow="Aktuální akce"
        title={
          <>
            Akce<span className="text-copper">.</span>
          </>
        }
        lede="Sezónní nabídky na roční servis, výměny zdrojů a tepelné audity. Aktuálně připravujeme — sledujte nebo zavolejte na dispečink."
      />

      <EmptyState
        eyebrow="Připravujeme"
        title={
          <>
            Akce právě <br />
            <span className="text-paper-soft">připravujeme.</span>
          </>
        }
        body="Sezónní akce vyhlašujeme dvakrát ročně — před začátkem topné sezóny v září a koncem zimy. Pokud vás zajímá něco konkrétního dřív, ozvěte se."
        primaryLabel="Zavolat dispečink"
        primaryHref="tel:+420543256327"
        secondaryLabel="Napsat e-mail"
        secondaryHref="mailto:info@mnavratil.cz"
      />
    </>
  );
}
