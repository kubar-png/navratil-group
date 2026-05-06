import { FlameStage } from "./FlameStage";
import { StatsBand } from "./StatsBand";
import { Button, ArrowRight } from "./Button";
import { Flame } from "./Flame";

/**
 * Hero — two layouts in one component.
 *
 * Mobile (<lg): vertical flow — eyebrow → H1 → small inline Flame (~120 px) →
 *               lede → full-width CTAs → stats. The H1 is the first thing
 *               above the fold on a phone; flame is a small editorial mark.
 *
 * Desktop (lg+): V11 split layout — text left, full FlameStage right.
 */
export function Hero() {
  return (
    <section className="relative pt-14 lg:pt-16 lg:grid lg:grid-cols-[1.15fr_1fr] lg:min-h-screen">
      {/* TEXT PANE */}
      <section className="flex flex-col gap-6 lg:gap-6 relative z-[5] py-7 lg:py-14 px-6 lg:pl-16 lg:pr-8 lg:justify-between">
        <div>
          <div className="eyebrow reveal d2">Tepelná technika · Brno · od 1996</div>

          <h1 className="hero reveal d3 mt-5 lg:mt-[44px]">
            <span className="l">
              Teplo, <span className="whisper">které</span>
            </span>
            <span className="l">
              <span className="num">01</span>Navrhneme,
            </span>
            <span className="l l-acc">
              <span className="num">02</span>spočítáme
            </span>
            <span className="l">
              <span className="num">03</span>a&nbsp;spustíme.
            </span>
          </h1>

          {/* INLINE FLAME — visible only on mobile, small editorial break */}
          <div
            className="lg:hidden relative flex items-center justify-center my-6"
            aria-hidden
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 60%, rgba(91,167,255,0.12) 0%, transparent 70%)",
              }}
            />
            <div className="relative reveal d3">
              <Flame size="md" width="110px" />
            </div>
          </div>

          <p
            className="reveal d4 mt-6 lg:mt-[52px] max-w-[46ch] text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
          >
            <strong className="text-paper font-semibold">
              Autorizovaný servis a montáž
            </strong>{" "}
            plynových kotlů 25+ značek. Měření, regulace, úprava vody. Brno a celá ČR.
          </p>

          <div className="reveal d5 mt-6 lg:mt-[56px] flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href="#porucha"
              rightIcon={<ArrowRight />}
              className="w-full sm:w-auto justify-center sm:justify-start min-h-[52px] px-6"
            >
              Nahlásit poruchu
            </Button>
            <Button
              href="#audit"
              variant="ghost"
              className="w-full sm:w-auto justify-center sm:justify-start min-h-[52px] px-6"
            >
              Vyžádat audit
            </Button>
          </div>
        </div>

        <StatsBand className="reveal d6 mt-7 lg:mt-0" />
      </section>

      {/* FLAME STAGE — desktop only */}
      <FlameStage className="hidden lg:block" />
    </section>
  );
}
