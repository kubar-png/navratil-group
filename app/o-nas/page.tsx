import { PageHero } from "@/components/PageHero";
import { StatsBand } from "@/components/StatsBand";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { EditorialTwoCol, PullQuote } from "@/components/ServicePageBlocks";
import Link from "next/link";

export const metadata = {
  title: "O nás — Navrátil Group",
  description:
    "Brněnské studio tepelné techniky. Od roku 1996. Dvacet techniků, autorizace na 25+ značek, vlastní dispečink.",
};

const TEAM_ROLES = [
  "Servisní technik",
  "Servisní technik",
  "Servisní technik",
  "Servisní technik",
  "Vedoucí dispečinku",
  "Vedoucí montáží",
];

export default function ONas() {
  return (
    <>
      <PageHero
        eyebrow="O nás · Brno · od 1996"
        title={
          <>
            Tepelná technika.<br />
            <span className="text-paper-soft">Brněnské</span>{" "}
            <span className="text-copper">studio.</span>
          </>
        }
        lede="Dvacet techniků, vlastní dispečink, autorizace na pětadvacet výrobců. Třicet let v jedné disciplíně."
      />

      <EditorialTwoCol
        kicker="Kdo jsme · čemu věříme"
        lead={<>Měříme. Dimenzujeme. Stojíme za tím, co jsme namontovali.</>}
        body={
          <>
            <p>
              Navrátil Group vznikl v roce 1996 jako jednoosobový autorizovaný
              servis plynových kotlů. Dnes pracujeme jako tým dvaceti techniků
              z vlastního zázemí v Brně.
            </p>
            <p>
              Investujeme do tří věcí: vybavení, vzdělávání techniků a otevřené
              komunikace se zákazníkem. Když pojmenujeme problém, popíšeme ho
              čísly — a navrhneme řešení s konkrétní cenou a termínem.
            </p>
            <p>
              Pracujeme jen se značkami, na které máme autorizaci a školení.
              Originální díly bereme oficiálními kanály, s plnou zárukou
              výrobce. Komponenty pochybného původu zásadně neinstalujeme.
            </p>
          </>
        }
      />

      <section className="px-6 lg:px-16 py-[64px] border-t border-[var(--color-line)]">
        <StatsBand />
      </section>

      <PullQuote
        quote="Vše pro zákazníka a jeho spokojenost."
        cite="Princip, se kterým jsme začali v roce 1996"
      />

      {/* team placeholder */}
      <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-[40px]">
          <div>
            <span
              className="font-mono uppercase tracking-[0.24em] text-copper"
              style={{ fontSize: "var(--text-mono)" }}
            >
              Tým · 20 techniků
            </span>
            <h2
              className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
              style={{ fontSize: "var(--text-section)" }}
            >
              Lidé za tím vším.
            </h2>
          </div>
          <p
            className="max-w-[40ch] text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
          >
            Galerii týmu připravujeme — jména, fotografie a certifikace
            doplníme po souhlasu kolegů.
          </p>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 gap-0 border border-[var(--color-line)]">
          {TEAM_ROLES.map((role, i) => (
            <li
              key={i}
              className={`p-6 lg:p-7 flex flex-col gap-3 ${
                (i + 1) % 3 !== 0 ? "md:border-r border-[var(--color-line)]" : ""
              } ${i < TEAM_ROLES.length - (TEAM_ROLES.length % 3 || 3) ? "border-b border-[var(--color-line)]" : ""}`}
            >
              <span
                className="font-mono uppercase tracking-[0.22em] text-copper"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {String(i + 1).padStart(2, "0")} —
              </span>
              <span
                className="font-display font-black uppercase text-paper-soft leading-none"
                style={{ fontSize: "20px", letterSpacing: "-0.005em" }}
              >
                Jméno · připravujeme
              </span>
              <span className="text-paper" style={{ fontSize: "var(--text-body-sm)" }}>{role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 lg:px-16 py-[80px] border-t border-[var(--color-line)]">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <div>
            <span
              className="font-mono uppercase tracking-[0.24em] text-copper"
              style={{ fontSize: "var(--text-mono)" }}
            >
              Třicet topných sezón
            </span>
            <h2
              className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
              style={{ fontSize: "var(--text-section)" }}
            >
              Historie<span className="text-paper-soft">.</span>
            </h2>
          </div>
          <Link
            href="/o-nas/historie"
            className="font-mono uppercase tracking-[0.18em] text-paper border-b border-copper pb-[2px] hover:text-copper transition-colors"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Celá časová osa →
          </Link>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
