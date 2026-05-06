import { FlameStage } from "./FlameStage";
import { StatsBand } from "./StatsBand";
import { Button, ArrowRight } from "./Button";

export function Hero() {
  return (
    <section className="grid lg:grid-cols-[1.15fr_1fr] grid-cols-1 grid-rows-[60vh_auto] lg:grid-rows-1 pt-16 min-h-screen">
      {/* LEFT — text */}
      <section className="flex flex-col justify-between gap-6 relative z-[5] py-14 lg:py-14 px-6 lg:pl-16 lg:pr-8 max-lg:order-2 max-lg:py-12">
        <div>
          <div className="eyebrow reveal d2">Tepelná technika · Brno · od 1996</div>

          <h1 className="hero reveal d3 mt-[44px]">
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

          <p
            className="reveal d4 mt-[52px] max-w-[46ch] text-paper-soft"
            style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}
          >
            <strong className="text-paper font-semibold">
              Autorizovaný servis a montáž
            </strong>{" "}
            plynových kotlů 25+ značek. Měření, regulace, úprava vody. Brno a celá ČR.
          </p>

          <div className="reveal d5 mt-[56px] flex gap-3 flex-wrap items-center">
            <Button href="#porucha" rightIcon={<ArrowRight />}>
              Nahlásit poruchu
            </Button>
            <Button href="#audit" variant="ghost">
              Vyžádat audit
            </Button>
          </div>
        </div>

        <StatsBand className="reveal d6" />
      </section>

      {/* RIGHT — flame stage */}
      <FlameStage className="max-lg:order-1" />
    </section>
  );
}
