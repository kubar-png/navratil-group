import { Flame } from "./Flame";

/**
 * Editorial section that explains why our visual identity is a blue flame:
 * blue = correct stoichiometric combustion, the engineer's signal that everything
 * is calibrated. Doubles as a brand-story moment without marketing fluff.
 */
export function BlueFlameOrigin() {
  return (
    <section className="px-6 lg:px-16 py-[96px] max-lg:py-[64px] border-t border-[var(--color-line)]">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
        <div className="relative h-[360px] flex items-center justify-center">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 60%, rgba(91,167,255,0.10) 0%, transparent 70%)",
            }}
          />
          <Flame size="md" />
        </div>

        <div>
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            Modrý plamen · 1300 °C jádro
          </span>
          <h2
            className="mt-6 font-display font-extrabold uppercase text-paper leading-[1.0] tracking-[-0.005em]"
            style={{ fontSize: "var(--text-section)" }}
          >
            Modrá je <span className="text-paper-soft">správně.</span>
          </h2>
          <p
            className="mt-7 max-w-[58ch] text-paper-soft"
            style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
          >
            Plamen plynového hořáku má být modrý, tichý a stabilní. Žluté, oranžové
            a olizující plameny znamenají nedokonalé spalování, ztrátu účinnosti a
            riziko sazí. Měříme. Seřizujeme. Dokumentujeme.
          </p>
          <p
            className="mt-4 max-w-[58ch] text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.65 }}
          >
            Proto je modrý plamen naším značkovým motivem — je to engineerův signál,
            že kotel hoří tak, jak má.
          </p>
        </div>
      </div>
    </section>
  );
}
