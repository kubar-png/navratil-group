import { SITE } from "@/lib/site";

export function ContactCard() {
  return (
    <div className="flex flex-col gap-8">
      {/* address */}
      <div>
        <span
          className="font-mono uppercase tracking-[0.22em] text-copper"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Sídlo
        </span>
        <address
          className="not-italic mt-3 font-display font-extrabold uppercase text-paper leading-tight tracking-[-0.005em]"
          style={{ fontSize: "clamp(28px, 3.4vw, 44px)" }}
        >
          {SITE.address.street}
          <br />
          <span className="text-paper-soft">
            {SITE.address.zip} {SITE.address.city}
          </span>
        </address>
      </div>

      {/* phones */}
      <div>
        <span
          className="font-mono uppercase tracking-[0.22em] text-copper"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Telefony
        </span>
        <ul className="mt-3 flex flex-col">
          {SITE.phones.map((p, i) => (
            <li
              key={p.tel}
              className={`flex items-baseline justify-between gap-4 py-3 ${
                i < SITE.phones.length - 1
                  ? "border-b border-[var(--color-line)]"
                  : ""
              }`}
            >
              <a
                href={`tel:${p.tel}`}
                className="font-display font-black uppercase text-paper hover:text-copper transition-colors leading-none tracking-[0.04em]"
                style={{ fontSize: "20px" }}
              >
                {p.value}
              </a>
              <span
                className="font-mono uppercase tracking-[0.18em] text-paper-soft"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {p.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* email */}
      <div>
        <span
          className="font-mono uppercase tracking-[0.22em] text-copper"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          E-mail
        </span>
        <a
          href={`mailto:${SITE.email}`}
          className="block mt-3 font-display font-black uppercase text-paper hover:text-copper transition-colors leading-none tracking-[0.04em]"
          style={{ fontSize: "20px" }}
        >
          {SITE.email}
        </a>
      </div>

      {/* hours / legal */}
      <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[var(--color-line)]">
        <div>
          <span
            className="font-mono uppercase tracking-[0.22em] text-copper"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Otvírací doba
          </span>
          <p
            className="mt-2 text-paper-soft"
            style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.6 }}
          >
            {SITE.hours ?? "Po dohodě · připravujeme"}
          </p>
        </div>
        <div>
          <span
            className="font-mono uppercase tracking-[0.22em] text-copper"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            IČO / DIČ
          </span>
          <p
            className="mt-2 text-paper-soft"
            style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.6 }}
          >
            {SITE.ico ? `${SITE.ico}` : "připravujeme"}
            <br />
            {SITE.dic ? `${SITE.dic}` : "připravujeme"}
          </p>
        </div>
      </div>
    </div>
  );
}
