"use client";

import { useId } from "react";

type FlameSize = "lg" | "md" | "sm" | "xs";

const SIZES: Record<FlameSize, { width: string; aspect: string }> = {
  lg: { width: "min(54%, 400px)", aspect: "1 / 1.7" },
  md: { width: "180px", aspect: "1 / 1.7" },
  sm: { width: "48px", aspect: "1 / 1.7" },
  xs: { width: "20px", aspect: "1 / 1.7" },
};

/**
 * The brand flame. Layered SVG with animated turbulence.
 * Always rises. Always animates. Honors prefers-reduced-motion.
 */
export function Flame({
  size = "lg",
  width: widthOverride,
  glow = true,
  className = "",
}: {
  size?: FlameSize;
  width?: string;          // explicit width override (any CSS length)
  glow?: boolean;
  className?: string;
}) {
  const preset = SIZES[size];
  const width = widthOverride ?? preset.width;
  const { aspect } = preset;
  const uid = useId().replace(/:/g, "");
  const idCore = `flame-core-${uid}`;
  const idMantle = `flame-mantle-${uid}`;
  const idFlicker = `flame-flicker-${uid}`;
  const idSoft = `flame-soft-${uid}`;
  return (
    <div
      className={`flame-rise relative ${className}`}
      style={{ width, aspectRatio: aspect }}
      aria-hidden="true"
    >
      {glow && <span className="flame-glow" />}
      <svg
        viewBox="0 0 200 340"
        preserveAspectRatio="xMidYMax meet"
        className="block w-full h-full"
      >
        <defs>
          <radialGradient id={idCore} cx="50%" cy="78%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="22%" stopColor="#E8F6FF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#5BA7FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1E5BFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={idMantle} cx="50%" cy="80%" r="65%">
            <stop offset="0%" stopColor="#1E5BFF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#0A1F66" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0A1F66" stopOpacity="0" />
          </radialGradient>
          <filter id={idFlicker} x="-20%" y="-10%" width="140%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.04"
              numOctaves={2}
              seed={3}
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.018 0.04;0.022 0.05;0.018 0.04"
                dur="3s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
          </filter>
          <filter id={idSoft}>
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        <path
          d="M 100 330 C 50 290 40 220 70 160 C 90 120 80 70 100 20 C 120 70 110 120 130 160 C 160 220 150 290 100 330 Z"
          fill={`url(#${idMantle})`}
          filter={`url(#${idFlicker})`}
          opacity="0.95"
        />
        <path
          d="M 100 320 C 65 285 60 225 82 175 C 95 145 90 100 100 50 C 110 100 105 145 118 175 C 140 225 135 285 100 320 Z"
          fill={`url(#${idCore})`}
          filter={`url(#${idFlicker})`}
        />
        <path
          d="M 100 300 C 82 280 80 240 92 205 C 100 180 96 150 100 120 C 104 150 100 180 108 205 C 120 240 118 280 100 300 Z"
          fill="#FFFFFF"
          filter={`url(#${idSoft})`}
          opacity="0.85"
        />
        <ellipse
          cx="100"
          cy="135"
          rx="6"
          ry="32"
          fill="#FFFFFF"
          opacity="0.7"
          filter={`url(#${idSoft})`}
        />
      </svg>
    </div>
  );
}
