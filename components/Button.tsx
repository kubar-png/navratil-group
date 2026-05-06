import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";
type Size = "default" | "lg";

const VARIANT: Record<Variant, string> = {
  primary: "bg-copper text-paper hover:bg-copper-hot hover:-translate-y-px",
  ghost:
    "text-paper border border-[var(--color-line-strong)] bg-transparent hover:border-paper hover:bg-[rgba(241,236,226,0.04)]",
};

const SIZE: Record<Size, string> = {
  default: "px-[22px] py-[14px] text-[var(--text-cta)]",
  lg: "px-[22px] py-[16px] text-[var(--text-cta-lg)]",
};

const BASE =
  "inline-flex items-center gap-[10px] font-display font-extrabold uppercase tracking-[0.10em] no-underline cursor-pointer border-0 transition-[background,transform,border-color] duration-[250ms] ease-[var(--ease-out-quart)]";

export function Button({
  href,
  variant = "primary",
  size = "lg",
  children,
  rightIcon,
  className = "",
  type,
  onClick,
  ...rest
}: {
  href?: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const cls = `${BASE} ${SIZE[size]} ${VARIANT[variant]} ${className}`;

  const inner = (
    <>
      {children}
      {rightIcon ?? null}
    </>
  );

  if (href) {
    const isExternal = /^(https?:|tel:|mailto:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={cls} {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

export function ArrowRight() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="w-[14px] h-[14px]"
      aria-hidden
    >
      <path d="M2 7h10M8 3l4 4-4 4" />
    </svg>
  );
}
