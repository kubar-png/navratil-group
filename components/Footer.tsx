import { Flame } from "./Flame";
import { SITE } from "@/lib/site";

const COLS = [
  {
    label: "Kontakt",
    items: [
      { label: SITE.address.street, href: undefined },
      { label: `${SITE.address.zip} ${SITE.address.city}`, href: undefined },
      { label: SITE.phones[0].value, href: `tel:${SITE.phones[0].tel}` },
      { label: SITE.phones[2].value, href: `tel:${SITE.phones[2].tel}` },
      { label: SITE.email, href: `mailto:${SITE.email}` },
    ],
  },
  {
    label: "Služby",
    items: [
      { label: "Zdroje tepla", href: "/sluzby/zdroje" },
      { label: "Měření a regulace", href: "/sluzby/regulace" },
      { label: "Servis a údržba", href: "/sluzby/servis" },
      { label: "Úprava vody", href: "/sluzby/uprava-vody" },
      { label: "Značky", href: "/znacky" },
    ],
  },
  {
    label: "Firma",
    items: [
      { label: "O nás", href: "/o-nas" },
      { label: "Historie", href: "/o-nas/historie" },
      { label: "Reference", href: "/reference" },
      { label: "FAQ", href: "/faq" },
      { label: "Aktuální akce", href: "/akce" },
    ],
  },
  {
    label: "Právní",
    items: [
      { label: SITE.ico ?? "IČO · připravujeme", href: undefined },
      { label: SITE.dic ?? "DIČ · připravujeme", href: undefined },
      { label: `© ${SITE.founded}–${new Date().getFullYear()}`, href: undefined },
      { label: SITE.legal, href: undefined },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] bg-[var(--color-ink)] mt-[96px] max-lg:mt-[64px]">
      {/* identity row */}
      <div className="px-6 lg:px-16 pt-[64px] pb-[40px] flex items-center gap-4 border-b border-[var(--color-line)]">
        <Flame size="sm" />
        <div className="flex flex-col">
          <span
            className="font-display font-black tracking-[0.04em] uppercase leading-none text-paper"
            style={{ fontSize: "20px" }}
          >
            Navrátil Group
            <sup className="font-mono text-[11px] text-copper ml-[6px] tracking-[0.18em] font-normal align-top">
              1996
            </sup>
          </span>
          <span className="font-mono text-[var(--text-mono-sm)] tracking-[0.20em] uppercase text-paper-soft mt-2">
            Tepelná technika · Brno · od 1996
          </span>
        </div>
      </div>

      {/* columns */}
      <div className="px-6 lg:px-16 py-[56px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-b border-[var(--color-line)]">
        {COLS.map((col) => (
          <div key={col.label}>
            <h3 className="font-mono uppercase tracking-[0.22em] text-copper mb-5"
              style={{ fontSize: "var(--text-mono-sm)" }}
            >
              {col.label}
            </h3>
            <ul className="flex flex-col gap-2">
              {col.items.map((item, idx) => (
                <li key={idx}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block py-[10px] min-h-[44px] flex items-center text-paper hover:text-copper transition-colors"
                      style={{
                        fontSize: "var(--text-body-sm)",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span
                      className="block py-[10px] flex items-center text-paper-soft"
                      style={{
                        fontSize: "var(--text-body-sm)",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* stats band */}
      <FooterStats />

      {/* base line */}
      <div className="px-6 lg:px-16 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono uppercase tracking-[0.22em] text-paper-soft"
        style={{ fontSize: "var(--text-mono-sm)" }}
      >
        <span>© {SITE.legal}</span>
        <span>Made in Brno</span>
      </div>
    </footer>
  );
}

function FooterStats() {
  const items = [
    { label: "Let na trhu", value: SITE.stats.yearsOnMarket.toString() },
    { label: "Značek", value: SITE.stats.brandsServiced, accent: true },
    { label: "Techniků", value: SITE.stats.technicians.toString() },
    { label: "Reakce", value: `${SITE.stats.responseHours}`, unit: "hod" },
  ];
  return (
    <dl className="px-6 lg:px-16 py-6 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 border-b border-[var(--color-line)]">
      {items.map((it) => (
        <div key={it.label} className="flex flex-col gap-[6px]">
          <dt
            className="font-mono uppercase text-copper"
            style={{ fontSize: "var(--text-mono-sm)", letterSpacing: "0.20em" }}
          >
            {it.label}
          </dt>
          <dd
            className="font-display font-black text-paper leading-none"
            style={{ fontSize: "var(--text-stat-sm)", letterSpacing: "-0.005em" }}
          >
            {it.value}
            {it.accent && <span className="text-copper">+</span>}
            {it.unit && (
              <span
                className="text-paper-soft ml-1"
                style={{ fontSize: "0.55em" }}
              >
                {" "}
                {it.unit}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
