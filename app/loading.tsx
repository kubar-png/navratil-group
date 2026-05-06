import { Flame } from "@/components/Flame";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--color-ink)]"
    >
      <div className="flex flex-col items-center gap-6">
        <Flame size="md" />
        <span
          className="font-mono uppercase tracking-[0.24em] text-copper"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Načítání…
        </span>
      </div>
    </div>
  );
}
