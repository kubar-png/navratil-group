import { Flame } from "./Flame";
import { Button, ArrowRight } from "./Button";
import type { ReactNode } from "react";

/**
 * Graceful "připravujeme" pattern. Used on /akce and /reference when
 * no real data is published yet. Centers a flame, says what's coming,
 * and gives the user a real action to take.
 */
export function EmptyState({
  eyebrow,
  title,
  body,
  primaryHref = "tel:+420543256327",
  primaryLabel = "Zavolat",
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="px-6 lg:px-16 py-[120px] max-lg:py-[80px] flex items-center justify-center">
      <div className="max-w-[640px] flex flex-col items-center text-center">
        <Flame size="md" />
        <span
          className="mt-10 font-mono uppercase tracking-[0.24em] text-copper"
          style={{ fontSize: "var(--text-mono)" }}
        >
          {eyebrow}
        </span>
        <h2
          className="mt-6 font-display font-extrabold uppercase text-paper leading-[0.96] tracking-[-0.005em]"
          style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
        >
          {title}
        </h2>
        <p
          className="mt-6 max-w-[48ch] text-paper-soft"
          style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
        >
          {body}
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Button href={primaryHref} rightIcon={<ArrowRight />}>
            {primaryLabel}
          </Button>
          {secondaryHref && secondaryLabel && (
            <Button href={secondaryHref} variant="ghost">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
