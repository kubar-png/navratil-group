import { MobileDrawer } from "./MobileDrawer";

const LINKS = [
  { href: "/sluzby", label: "Služby" },
  { href: "/reference", label: "Reference" },
  { href: "/znacky", label: "Značky" },
  { href: "/o-nas", label: "O nás" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
];

/**
 * Sticky top navigation. Brand is absolute-centered to viewport so it
 * stays in the optical middle regardless of how wide the side groups become.
 */
export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-6 lg:px-8 py-[14px] lg:py-[18px] backdrop-blur-md border-b border-[var(--color-line)] bg-[rgba(10,10,11,0.72)]">
      <div className="relative flex items-center justify-between gap-4">
        {/* LEFT — links on lg+, hamburger on <lg */}
        <div className="flex items-center gap-5 lg:gap-7 font-mono uppercase tracking-[0.16em] text-paper-soft"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          <MobileDrawer />
          <div className="hidden lg:flex gap-5 xl:gap-6">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border-b border-transparent pb-[2px] transition-colors duration-200 hover:text-paper hover:border-copper"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* CENTER — absolute-positioned brand */}
        <a
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-display font-black tracking-[0.04em] uppercase leading-none text-paper text-[18px] lg:text-[22px] whitespace-nowrap"
        >
          NAVRÁTIL GROUP
          <sup
            className="font-mono text-copper ml-[6px] tracking-[0.18em] font-normal align-top"
            style={{ fontSize: "10px" }}
          >
            1996
          </sup>
        </a>

        {/* RIGHT */}
        <div className="flex items-center gap-3 lg:gap-4 font-mono uppercase tracking-[0.16em] text-paper-soft"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          <a
            href="tel:+420543256327"
            className="hidden md:inline hover:text-paper transition-colors"
          >
            +420 543 256 327
          </a>
          <a href="tel:+420543256327" className="pill max-md:hidden">
            <span className="dot" />
            NAHLÁSIT PORUCHU
          </a>
        </div>
      </div>
    </nav>
  );
}
