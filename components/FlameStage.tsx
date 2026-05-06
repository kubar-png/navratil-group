import { Flame } from "./Flame";

/**
 * The dark right-side stage that holds the flame surrounded by
 * subtle technical drawing chrome (corner crops, dimensions, callouts,
 * FIG. tag, burner). Used in hero on every primary page.
 */
export function FlameStage({ className = "" }: { className?: string }) {
  return (
    <section
      className={`relative block h-full w-full overflow-hidden border-l border-[var(--color-line)] ${className}`}
      style={{
        background:
          "radial-gradient(110% 80% at 70% 100%, #0E1530 0%, var(--color-ink) 60%)",
      }}
    >
      {/* secondary glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 60% 70%, rgba(30,91,255,0.12) 0%, transparent 60%)",
        }}
      />

      {/* corner crops */}
      <span className="absolute top-6 left-6 w-[18px] h-[18px] border border-paper-soft opacity-30 border-r-0 border-b-0 z-[7]" />
      <span className="absolute top-6 right-6 w-[18px] h-[18px] border border-paper-soft opacity-30 border-l-0 border-b-0 z-[7]" />
      <span className="absolute bottom-6 left-6 w-[18px] h-[18px] border border-paper-soft opacity-30 border-r-0 border-t-0 z-[7]" />
      <span className="absolute bottom-6 right-6 w-[18px] h-[18px] border border-paper-soft opacity-30 border-l-0 border-t-0 z-[7]" />

      {/* schematic overlay (svg) — hidden under 900px to keep mobile clean */}
      <div className="absolute inset-y-[54px] inset-x-[36px] pointer-events-none z-[2] max-lg:hidden">
        {/* center crosshair */}
        <span
          aria-hidden
          className="absolute left-0 right-0 top-1/2 h-px"
          style={{ background: "rgba(241,236,226,0.10)" }}
        />
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-1/2 w-px"
          style={{ background: "rgba(241,236,226,0.10)" }}
        />

        <svg
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 w-full h-full"
        >
          {/* dimensions */}
          <g style={{ stroke: "rgba(241,236,226,0.25)", strokeWidth: 0.6, fill: "none" }}>
            <line x1="40" y1="120" x2="40" y2="500" />
            <line x1="36" y1="120" x2="44" y2="120" />
            <line x1="36" y1="500" x2="44" y2="500" />
            <line x1="360" y1="120" x2="360" y2="500" />
            <line x1="356" y1="120" x2="364" y2="120" />
            <line x1="356" y1="500" x2="364" y2="500" />
            <line x1="140" y1="540" x2="260" y2="540" />
            <line x1="140" y1="536" x2="140" y2="544" />
            <line x1="260" y1="536" x2="260" y2="544" />
          </g>
          <text
            transform="translate(28 320) rotate(-90)"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              fill: "rgba(241,236,226,0.45)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            370 mm · h_max
          </text>
          <text
            transform="translate(372 320) rotate(90)"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              fill: "rgba(241,236,226,0.45)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            ∅ 280 mm
          </text>
          <text
            x="200"
            y="556"
            textAnchor="middle"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              fill: "rgba(241,236,226,0.45)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            ∅ 120 mm · hořák
          </text>

          {/* callouts */}
          <g style={{ stroke: "var(--color-copper)", strokeWidth: 0.8, fill: "none", opacity: 0.55 }}>
            <line x1="200" y1="170" x2="270" y2="140" />
            <line x1="232" y1="320" x2="290" y2="305" />
            <line x1="200" y1="498" x2="125" y2="472" />
          </g>
          <circle cx="200" cy="170" r="2.4" style={{ fill: "var(--color-copper)", opacity: 0.75 }} />
          <circle cx="232" cy="320" r="2.4" style={{ fill: "var(--color-copper)", opacity: 0.75 }} />
          <circle cx="200" cy="498" r="2.4" style={{ fill: "var(--color-copper)", opacity: 0.75 }} />

          {[
            { x: 394, y: 138, anchor: "end" as const, text: "A · 1300 °C · jádro" },
            { x: 394, y: 303, anchor: "end" as const, text: "B · modrý plamen" },
            { x: 6, y: 470, anchor: "start" as const, text: "C · hořák G20" },
          ].map((c, i) => (
            <text
              key={i}
              x={c.x}
              y={c.y}
              textAnchor={c.anchor}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9.5px",
                fill: "var(--color-copper)",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                opacity: 0.7,
              }}
            >
              {c.text}
            </text>
          ))}
        </svg>
      </div>

      {/* the flame */}
      <div className="absolute inset-0 flex items-end justify-center pb-[13%] z-[3] reveal d3">
        <Flame size="lg" />
      </div>

      {/* burner */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 z-[4]"
        style={{
          bottom: "13%",
          width: "30%",
          height: "6px",
          background: "linear-gradient(180deg, #2a2a30 0%, #0e0e10 100%)",
          boxShadow: "0 0 0 1px rgba(241,236,226,0.08)",
        }}
      >
        <span
          className="absolute inset-x-[14%] -top-3 h-2"
          style={{
            background:
              "repeating-linear-gradient(90deg, #1a1a1f 0 6px, transparent 6px 14px)",
          }}
        />
      </div>
    </section>
  );
}
