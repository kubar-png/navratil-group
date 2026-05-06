import { Flame } from "./Flame";
import type { ReactNode } from "react";

/**
 * Smaller hero used on every non-home page.
 * Atmosphere is rendered as a masked overlay that fades to transparent at the
 * bottom — the body's dot-grid backdrop continues seamlessly underneath, so
 * there is no hard horizontal seam between the hero and the next section.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  showFlame = true,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  showFlame?: boolean;
}) {
  return (
    <section className="relative pt-[80px] lg:pt-[128px] pb-[48px] lg:pb-[96px] px-6 lg:px-16 overflow-hidden">
      {/* atmosphere — fades into the page below so there's no edge */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(110% 80% at 90% 100%, rgba(14,21,48,0.85) 0%, transparent 60%)",
          maskImage:
            "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
        }}
      />

      {showFlame && (
        <div
          aria-hidden
          className="absolute -right-4 -bottom-6 lg:-right-10 lg:-bottom-12 opacity-60 pointer-events-none lg:opacity-90"
        >
          <Flame size="md" />
        </div>
      )}

      <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-8 items-end">
        <div>
          <span className="eyebrow reveal d2">{eyebrow}</span>
          <h1
            className="reveal d3 mt-7 font-display font-black uppercase text-paper leading-[0.96] tracking-[-0.01em]"
            style={{ fontSize: "clamp(40px, 6vw, 84px)" }}
          >
            {title}
          </h1>
          {lede && (
            <p
              className="reveal d4 mt-7 max-w-[58ch] text-paper-soft"
              style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
            >
              {lede}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
