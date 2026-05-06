import { PageHero } from "@/components/PageHero";
import { ContactCard } from "@/components/ContactCard";
import { MapEmbed } from "@/components/MapEmbed";
import { Button, ArrowRight } from "@/components/Button";

export const metadata = {
  title: "Kontakt — Navrátil Group",
  description:
    "Selská 86, Brno 614 00. Telefon, e-mail, mapa. Servisní dispečink + 4 telefonní linky.",
};

export default function Kontakt() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt · Brno · Selská 86"
        title={
          <>
            Brno.<br />
            <span className="text-paper-soft">Telefon,</span>
            <br />
            <span className="text-copper">mail, osobně.</span>
          </>
        }
        lede="Pokud kotel zlobí, volejte rovnou. Pro nezávazný dotaz e-mail. Online formulář aktuálně připravujeme."
      />

      {/* emergency band — phone-as-hero */}
      <section className="px-6 lg:px-16 py-[64px] border-b border-[var(--color-line)] bg-[var(--color-ink-2)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span
              className="font-mono uppercase tracking-[0.24em] text-copper"
              style={{ fontSize: "var(--text-mono)" }}
            >
              Dispečink · do 1 hodiny
            </span>
            <a
              href="tel:+420543256327"
              className="block mt-4 font-display font-black uppercase text-paper hover:text-copper transition-colors tracking-[0.02em] leading-none"
              style={{ fontSize: "clamp(40px, 7vw, 96px)" }}
            >
              +420 543 256 327
            </a>
          </div>
          <Button href="tel:+420543256327" rightIcon={<ArrowRight />}>
            Nahlásit poruchu
          </Button>
        </div>
      </section>

      {/* contact + map */}
      <section className="px-6 lg:px-16 py-[80px] grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <ContactCard />
        <MapEmbed />
      </section>

      {/* coming soon form */}
      <section className="px-6 lg:px-16 py-[80px] border-t border-[var(--color-line)]">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
          <div>
            <span
              className="font-mono uppercase tracking-[0.24em] text-copper"
              style={{ fontSize: "var(--text-mono)" }}
            >
              Online formulář · připravujeme
            </span>
            <h2
              className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
              style={{ fontSize: "var(--text-section)" }}
            >
              Píšete radši než voláte?
            </h2>
          </div>
          <div className="max-w-[58ch]">
            <p
              className="text-paper-soft"
              style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
            >
              Online formulář spustíme v nejbližších týdnech. Do té doby
              napište přímo na{" "}
              <a
                href="mailto:info@mnavratil.cz"
                className="text-paper border-b border-copper hover:text-copper transition-colors"
              >
                info@mnavratil.cz
              </a>{" "}
              — odpovídáme do druhého pracovního dne.
            </p>
            <p
              className="mt-4 text-paper-soft"
              style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
            >
              Do zprávy uveďte: kde se zařízení nachází, značku a typ kotle a
              čeho se dotaz týká (porucha, servis, montáž, audit). Děkujeme.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
