/**
 * Sticky bottom bar visible only on <lg viewports.
 * Single-tap access to the emergency phone.
 * Honors iOS safe area inset.
 */
export function EmergencyBar() {
  return (
    <a
      href="tel:+420543256327"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-copper text-paper flex items-center justify-between gap-3 px-6 hover:bg-copper-hot transition-colors duration-200"
      style={{
        paddingTop: "14px",
        paddingBottom: "max(14px, env(safe-area-inset-bottom))",
        minHeight: "56px",
      }}
      aria-label="Nahlásit poruchu — zavolat +420 543 256 327"
    >
      <span
        className="font-mono uppercase font-semibold tracking-[0.16em]"
        style={{ fontSize: "var(--text-mono-sm)" }}
      >
        <span
          className="inline-block w-[6px] h-[6px] bg-paper rounded-full mr-[8px]"
          style={{ animation: "pulse 1.6s ease-in-out infinite" }}
          aria-hidden
        />
        Nahlásit poruchu
      </span>
      <span
        className="font-display font-extrabold uppercase tracking-[0.04em]"
        style={{ fontSize: "16px" }}
      >
        +420 543 256 327
      </span>
    </a>
  );
}
