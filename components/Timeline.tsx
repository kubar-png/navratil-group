"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type TimelineItem = {
  year: string;
  title: string;
  body?: ReactNode;
  tbd?: boolean;
};

/**
 * Scroll-driven editorial timeline.
 *
 * Smoothness model:
 *   - Native CSS `scroll-behavior: smooth` is enabled site-wide (globals.css).
 *   - The progress line is animated via an independent rAF lerp loop:
 *       target  → updated on each scroll event
 *       current → eases toward target at 10 % per frame (≈ 150 ms half-life)
 *     The DOM is mutated directly (no React re-render, no CSS transition),
 *     so the line glides like the page scroll itself rather than stepping.
 *   - Active item is React state with CSS transitions for the year / title /
 *     body grow effect (480 ms ease-out-quart).
 *   - Honors `prefers-reduced-motion: reduce`: no scroll bindings, no rAF
 *     loop, all items rendered at their resting size.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const olRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  // detect reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // scroll listener — sets target progress and active item
  useEffect(() => {
    if (reduceMotion) return;
    const ol = olRef.current;
    if (!ol) return;

    const compute = () => {
      const rect = ol.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // optical scan line at 40 % of viewport
      const scanY = vh * 0.4;

      // progress: how much of the list has passed the scan line?
      const olHeight = rect.height;
      const passed = Math.max(0, Math.min(olHeight, scanY - rect.top));
      targetProgress.current = olHeight > 0 ? passed / olHeight : 0;

      // active item: closest anchor (top + 36 px) to the scan line
      const lis = ol.querySelectorAll<HTMLLIElement>("li[data-i]");
      let bestIdx = 0;
      let bestDist = Infinity;
      lis.forEach((li) => {
        const r = li.getBoundingClientRect();
        const anchor = r.top + Math.min(36, r.height / 2);
        const d = Math.abs(anchor - scanY);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = parseInt(li.dataset.i || "0", 10);
        }
      });
      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [reduceMotion]);

  // continuous lerp loop — drives the line height directly via DOM
  useEffect(() => {
    if (reduceMotion) return;
    let raf = 0;
    const tick = () => {
      const diff = targetProgress.current - currentProgress.current;
      if (Math.abs(diff) > 0.0004) {
        currentProgress.current += diff * 0.1; // 10 % per frame
      } else if (currentProgress.current !== targetProgress.current) {
        currentProgress.current = targetProgress.current;
      }
      if (lineRef.current) {
        const pct = currentProgress.current * 100;
        lineRef.current.style.height = `${pct}%`;
        // glow scales with progress (from 0 to full)
        const glow = Math.min(1, currentProgress.current * 2);
        lineRef.current.style.boxShadow = `0 0 ${10 + glow * 6}px rgba(196,107,42,${0.25 + glow * 0.25})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <ol ref={olRef} className="relative">
      {/* base line — runs through everything */}
      <span
        aria-hidden
        className="absolute top-0 bottom-0 w-px"
        style={{
          left: "12px",
          background: "rgba(241,236,226,0.18)",
        }}
      />
      {/* progress line — height mutated via rAF, no CSS transition */}
      <span
        ref={lineRef}
        aria-hidden
        className="absolute top-0 w-px bg-copper"
        style={{
          left: "12px",
          height: "0%",
          willChange: "height",
        }}
      />

      {items.map((it, i) => {
        const active = !reduceMotion && i === activeIdx;
        return (
          <li
            key={i}
            data-i={i}
            className="relative pl-[44px] lg:pl-[60px] pb-14 last:pb-0"
          >
            {/* dot */}
            <span
              aria-hidden
              className="absolute rounded-full"
              style={{
                top: active ? "10px" : "12px",
                left: active ? "5px" : "7px",
                width: active ? "14px" : "10px",
                height: active ? "14px" : "10px",
                background: active
                  ? "var(--color-copper-hot)"
                  : "var(--color-copper)",
                boxShadow: active
                  ? "0 0 0 5px rgba(196,107,42,0.18), 0 0 18px rgba(196,107,42,0.45)"
                  : "0 0 0 0 rgba(196,107,42,0)",
                transition: reduceMotion
                  ? "none"
                  : "all 480ms cubic-bezier(0.165, 0.84, 0.44, 1)",
              }}
            />

            {/* year */}
            <span
              className="block font-mono uppercase text-copper"
              style={{
                fontSize: active ? "17px" : "12px",
                letterSpacing: active ? "0.20em" : "0.22em",
                fontWeight: active ? 600 : 500,
                opacity: active ? 1 : 0.55,
                marginBottom: active ? "12px" : "6px",
                transition: reduceMotion
                  ? "none"
                  : "all 480ms cubic-bezier(0.165, 0.84, 0.44, 1)",
              }}
            >
              {it.year}
              {it.tbd && (
                <span
                  className="ml-2 text-paper-soft tracking-[0.18em] font-normal"
                  style={{ fontSize: "0.78em" }}
                >
                  · připravujeme
                </span>
              )}
            </span>

            {/* title */}
            <h3
              className="font-display font-black uppercase text-paper leading-none tracking-[-0.005em]"
              style={{
                fontSize: active ? "32px" : "24px",
                opacity: active ? 1 : 0.7,
                transition: reduceMotion
                  ? "none"
                  : "all 480ms cubic-bezier(0.165, 0.84, 0.44, 1)",
              }}
            >
              {it.title}
            </h3>

            {/* body */}
            {it.body && (
              <p
                className="mt-4 max-w-[58ch] text-paper-soft"
                style={{
                  fontSize: "var(--text-body)",
                  lineHeight: 1.65,
                  opacity: active ? 1 : 0.55,
                  transition: reduceMotion
                    ? "none"
                    : "opacity 480ms cubic-bezier(0.165, 0.84, 0.44, 1)",
                }}
              >
                {it.body}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
