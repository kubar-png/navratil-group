import { FlameStage } from "./FlameStage";
import { StatsBand } from "./StatsBand";
import { Button, ArrowRight } from "./Button";
import { Flame } from "./Flame";

/**
 * Hero — two layouts in one component:
 *
 * Mobile (< lg):  vertical flow — eyebrow → H1 → inline Flame → lede → CTAs → stats.
 *                 The flame is a ~200 px decorative break, NOT a 60 vh stage. The
 *                 H1 is the first thing the user sees above the fold on a phone.
 *
 * Desktop (lg+):  V11 split layout — text on the left, full FlameStage on the right.
 */
export function Hero() {
  return (
    <section className="relative pt-16 lg:pt-16 lg:grid lg:grid-cols-[1.15fr_1fr] lg:min-h-screen">
      {/* TEXT PANE */}
      <section className="flex flex-col gap-10 lg:gap-6 relative z-[5] py-10 lg:py-14 px-6 lg:pl-16 lg:pr-8 lg:justify-between">
        <div>
          <div className="eyebrow reveal d2">Tepelná technika · Brno · od 1996</div>

          <h1 className="hero reveal d3 mt-7 lg:mt-[44px]">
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

          {/* INLINE FLAME — visible only on mobile, between H1 and lede */}
          <div
            className="lg:hidden relative flex items-center justify-center my-10"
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
              <Flame size="md" />
            </div>
          </div>

          <p
            className="reveal d4 mt-8 lg:mt-[52px] max-w-[46ch] text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
          >
            <strong className="text-paper font-semibold">
              Autorizovaný servis a montáž
            </strong>{" "}
            plynových kotlů 25+ značek. Měření, regulace, úprava vody. Brno a celá ČR.
          </p>

          <div className="reveal d5 mt-8 lg:mt-[56px] flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href="#porucha"
              rightIcon={<ArrowRight />}
              className="w-full sm:w-auto justify-center sm:justify-start"
            >
              Nahlásit poruchu
            </Button>
            <Button
              href="#audit"
              variant="ghost"
              className="w-full sm:w-auto justify-center sm:justify-start"
            >
              Vyžádat audit
            </Button>
          </div>
        </div>

        <StatsBand className="reveal d6 mt-10 lg:mt-0" />
      </section>

      {/* FLAME STAGE — desktop only */}
      <FlameStage className="hidden lg:block" />
    </section>
  );
}
