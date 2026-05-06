import type { ReactNode } from "react";

const BASE =
  "inline-flex items-center px-[16px] py-[12px] min-h-[44px] bg-copper text-paper font-mono uppercase font-semibold no-underline transition-colors duration-200 hover:bg-copper-hot";
const SIZE = "text-[var(--text-mono-sm)] tracking-[0.16em]";

export function Pill({
  href,
  children,
  live = false,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  live?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      {live && (
        <span
          className="inline-block w-[6px] h-[6px] bg-paper rounded-full mr-[8px]"
          style={{ animation: "pulse 1.6s ease-in-out infinite" }}
          aria-hidden
        />
      )}
      {children}
    </>
  );
  const cls = `${BASE} ${SIZE} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return <span className={cls}>{inner}</span>;
}
