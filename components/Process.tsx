import { SectionHeader } from "./SectionHeader";

const STEPS = [
  {
    num: "01",
    label: "Audit",
    body:
      "Změříme stávající stav: tlaky, teploty, spotřebu, účinnost. Žádné odhady.",
  },
  {
    num: "02",
    label: "Návrh",
    body:
      "Dimenzujeme zdroj, regulaci a hydrauliku. Spočítáme návratnost a dotaci.",
  },
  {
    num: "03",
    label: "Montáž",
    body:
      "Instalujeme, propojíme a zaškolíme obsluhu. Zaprotokolujeme nastavení.",
  },
  {
    num: "04",
    label: "Servis",
    body:
      "Roční prohlídka, díly skladem, dispečink. Třicet topných sezón v kuse.",
  },
];

export function Process() {
  return (
    <section
      id="proces"
      className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]"
    >
      <SectionHeader
        eyebrow="Postup · čtyři kroky"
        title={
          <>
            Měříme.<span className="text-paper-soft"> Navrhujeme.</span><br />
            Spouštíme.<span className="text-copper"> Servisujeme.</span>
          </>
        }
        kicker="Pevný proces, žádná improvizace. Každý krok pojmenovaný, zdokumentovaný a předaný klientovi."
      />

      <ol className="mt-[56px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-[var(--color-line)]">
        {STEPS.map((s, i) => (
          <li
            key={s.num}
            className={`p-6 lg:p-7 flex flex-col gap-3 relative ${
              i < STEPS.length - 1
                ? "lg:border-r border-[var(--color-line)] max-lg:border-b"
                : ""
            } ${i % 2 === 0 ? "max-sm:border-b" : ""}`}
          >
            <span
              className="font-mono uppercase tracking-[0.22em] text-copper"
              style={{ fontSize: "var(--text-mono-sm)" }}
            >
              {s.num} —
            </span>
            <h3
              className="font-display font-black uppercase text-paper leading-none"
              style={{ fontSize: "32px", letterSpacing: "-0.005em" }}
            >
              {s.label}
            </h3>
            <p
              className="text-paper-soft"
              style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.55 }}
            >
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
