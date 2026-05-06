import { BRANDS } from "@/lib/site";

/**
 * Continuous monochrome marquee of brand wordmarks.
 * Pauses on hover. Hidden under reduced-motion (replaced by static row).
 */
export function BrandMarquee() {
  const row = [...BRANDS, ...BRANDS]; // duplicate for seamless loop
  return (
    <section className="relative border-t border-b border-[var(--color-line)] py-[40px] overflow-hidden bg-[var(--color-ink-2)]">
      <div className="px-6 lg:px-16 flex items-center justify-between mb-[28px] gap-4 flex-wrap">
        <span
          className="font-mono uppercase tracking-[0.24em] text-copper"
          style={{ fontSize: "var(--text-mono)" }}
        >
          Autorizovaný servis · 25+ značek
        </span>
        <a
          href="/znacky"
          className="inline-flex items-center min-h-[44px] px-2 -mx-2 font-mono uppercase tracking-[0.18em] text-paper-soft hover:text-copper transition-colors border-b border-transparent hover:border-copper"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Všechny značky →
        </a>
      </div>

      <div className="relative motion-safe:[mask-image:linear-gradient(to_right,transparent_0,black_5%,black_95%,transparent_100%)]">
        <ul
          className="flex items-center gap-[40px] sm:gap-[64px] whitespace-nowrap motion-safe:[animation:marquee_50s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:flex-wrap motion-reduce:justify-center"
          aria-label="Servisované značky"
        >
          {row.map((b, i) => (
            <li
              key={`${b}-${i}`}
              className="font-display font-black uppercase tracking-[0.04em] text-paper-soft hover:text-paper transition-colors duration-300 cursor-default"
              style={{ fontSize: "26px" }}
            >
              {b}
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
