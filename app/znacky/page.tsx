import { PageHero } from "@/components/PageHero";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { BRANDS } from "@/lib/site";

export const metadata = {
  title: "Značky — Navrátil Group",
  description:
    "Autorizovaný servis pětadvaceti výrobců topné techniky: kotle, hořáky, regulace, expanzní zařízení.",
};

export default function Znacky() {
  return (
    <>
      <PageHero
        eyebrow="Autorizovaný servis · 25+ značek"
        title={
          <>
            Značky, které <br />
            <span className="text-copper">servisujeme.</span>
          </>
        }
        lede="Pracujeme jen se značkami, které dokážeme servisovat — máme na ně školení, certifikaci a originální díly. Žádné zkratky."
      />

      <section className="px-6 lg:px-16 py-[80px]">
        <ul
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-0 border border-[var(--color-line)]"
          aria-label="Servisované značky"
        >
          {BRANDS.map((b, i) => (
            <li
              key={b}
              className="px-5 py-7 border-b border-[var(--color-line)] flex items-center justify-between gap-3 hover:bg-[var(--color-ink-2)] transition-colors"
              style={{
                borderRight:
                  (i + 1) % 5 === 0
                    ? "0"
                    : "1px solid var(--color-line)",
              }}
            >
              <span
                className="font-display font-black uppercase tracking-[0.04em] text-paper"
                style={{ fontSize: "20px" }}
              >
                {b}
              </span>
              <span
                className="font-mono uppercase tracking-[0.18em] text-copper opacity-60"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>

        <p
          className="mt-8 max-w-[60ch] text-paper-soft"
          style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.6 }}
        >
          Pokud vaše značka v seznamu chybí, ozvěte se. Servisujeme i méně
          obvyklá zařízení — buď přímo, nebo po posouzení s výrobcem.
        </p>
      </section>

      <FinalCtaBand />
    </>
  );
}
