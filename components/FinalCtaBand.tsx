import { Button, ArrowRight } from "./Button";
import { Flame } from "./Flame";

export function FinalCtaBand() {
  return (
    <section
      id="porucha"
      className="relative px-6 lg:px-16 py-[120px] max-lg:py-[80px] border-t border-[var(--color-line)] overflow-hidden"
    >
      {/* atmosphere — fades in from the section above so there's no hard edge */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 80% at 30% 50%, rgba(14,21,48,0.7) 0%, transparent 70%)",
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 30%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 30%, black 100%)",
        }}
      />

      {/* decorative flame in the background */}
      <div
        aria-hidden
        className="absolute -right-4 lg:right-0 -bottom-6 lg:-bottom-8 opacity-50 pointer-events-none"
      >
        <Flame size="md" />
      </div>

      <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <div>
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            Pomoc · 365 dní v roce
          </span>
          <h2
            className="mt-6 font-display font-extrabold uppercase text-paper leading-[0.94] tracking-[-0.01em]"
            style={{ fontSize: "var(--text-section)" }}
          >
            Kotel zlobí?<br />
            <span className="text-paper-soft">Volejte.</span> Jsme blízko.
          </h2>
          <p
            className="mt-7 max-w-[52ch] text-paper-soft"
            style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
          >
            Dispečink přijme hlášení, technik se ozve do hodiny v provozní době.
            Díly skladem. Brno a okolí.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:items-end">
          <Button href="tel:+420543256327" rightIcon={<ArrowRight />}>
            Nahlásit poruchu
          </Button>
          <Button href="/sluzby/regulace" variant="ghost">
            Vyžádat audit
          </Button>
          <a
            href={`mailto:info@mnavratil.cz`}
            className="font-mono uppercase tracking-[0.18em] text-paper-soft hover:text-paper transition-colors mt-2"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            info@mnavratil.cz
          </a>
        </div>
      </div>
    </section>
  );
}
