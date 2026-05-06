const STATS = [
  { label: "Let na trhu", value: "30" },
  { label: "Servis značek", value: "25", suffix: "+" },
  { label: "Techniků", value: "20" },
  { label: "Reakce", value: "1", unit: "hod" },
];

export function StatsBand({ className = "" }: { className?: string }) {
  return (
    <dl
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-10 mt-auto border-t border-[var(--color-line)] ${className}`}
    >
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col gap-[6px]">
          <dt
            className="font-mono uppercase text-copper"
            style={{
              fontSize: "var(--text-mono-sm)",
              letterSpacing: "0.20em",
            }}
          >
            {s.label}
          </dt>
          <dd
            className="font-display font-black text-paper leading-none"
            style={{
              fontSize: "var(--text-stat)",
              letterSpacing: "-0.005em",
            }}
          >
            {s.value}
            {s.suffix && <span className="text-copper">{s.suffix}</span>}
            {s.unit && (
              <span
                className="text-paper-soft ml-1"
                style={{ fontSize: "0.55em" }}
              >
                {" "}
                {s.unit}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
