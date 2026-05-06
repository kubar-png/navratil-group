/**
 * Local-only breakpoint inspector.
 * Renders the live site at multiple widths simultaneously
 * so you can review responsive layout without resizing the browser.
 */

const PRESETS = [
  { width: 320,  label: "320 — small mobile" },
  { width: 375,  label: "375 — iPhone SE" },
  { width: 414,  label: "414 — iPhone Pro Max" },
  { width: 768,  label: "768 — iPad portrait" },
  { width: 900,  label: "900 — chrome simplifies" },
  { width: 1100, label: "1100 — desktop split kicks in" },
  { width: 1280, label: "1280 — laptop" },
  { width: 1440, label: "1440 — typical desktop" },
  { width: 1600, label: "1600 — wide" },
  { width: 1920, label: "1920 — Full HD" },
  { width: 2560, label: "2560 — 2K / wide-screen" },
];

const ROUTES = [
  "/",
  "/sluzby/zdroje",
  "/sluzby/regulace",
  "/sluzby/servis",
  "/sluzby/uprava-vody",
  "/reference",
  "/reference/bytovy-dum-lesna",
  "/znacky",
  "/o-nas",
  "/o-nas/historie",
  "/faq",
  "/akce",
  "/kontakt",
];

export const metadata = {
  title: "Dev · Breakpoints",
  robots: { index: false, follow: false },
};

export default async function Breakpoints({
  searchParams,
}: {
  searchParams: Promise<{ route?: string; height?: string }>;
}) {
  const { route = "/", height = "900" } = await searchParams;
  const heightNum = Math.max(400, Math.min(parseInt(height, 10) || 900, 4000));

  return (
    <div className="min-h-screen pt-24 lg:pt-28 pb-24 px-6 lg:px-12 bg-[var(--color-ink)] text-paper">
      <header className="mb-10 flex flex-col gap-4">
        <span
          className="font-mono uppercase tracking-[0.24em] text-copper"
          style={{ fontSize: "var(--text-mono)" }}
        >
          Dev · breakpoint inspector
        </span>
        <h1
          className="font-display font-black uppercase leading-[0.96] tracking-[-0.005em]"
          style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
        >
          {ROUTES.length} routes × {PRESETS.length} widths
        </h1>
        <p className="text-paper-soft max-w-[64ch]" style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}>
          Vyber stránku a procházej její renderování v různých šířkách. Každý
          iframe zobrazuje skutečný produkční layout. Tip: Cmd-klik na náhled
          otevře tu šířku v plné kartě.
        </p>

        <nav aria-label="Trasa" className="flex flex-wrap gap-2 mt-4">
          {ROUTES.map((r) => {
            const active = r === route;
            return (
              <a
                key={r}
                href={`/dev/breakpoints?route=${encodeURIComponent(r)}&height=${heightNum}`}
                className={`inline-flex items-center px-3 py-2 font-mono uppercase tracking-[0.16em] border transition-colors ${
                  active
                    ? "bg-copper text-paper border-copper"
                    : "bg-transparent text-paper-soft border-[var(--color-line)] hover:text-paper hover:border-[var(--color-line-strong)]"
                }`}
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {r}
              </a>
            );
          })}
        </nav>

        <form className="flex items-center gap-3 mt-2" action="/dev/breakpoints">
          <input type="hidden" name="route" value={route} />
          <label
            className="font-mono uppercase tracking-[0.18em] text-paper-soft"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Frame height
          </label>
          <input
            type="number"
            name="height"
            defaultValue={heightNum}
            min={400}
            max={4000}
            step={100}
            className="bg-[var(--color-ink-2)] border border-[var(--color-line)] px-3 py-2 font-mono text-paper w-[120px]"
            style={{ fontSize: "var(--text-mono-sm)" }}
          />
          <button
            type="submit"
            className="px-3 py-2 bg-copper text-paper font-mono uppercase tracking-[0.16em] hover:bg-copper-hot"
            style={{ fontSize: "var(--text-mono-sm)" }}
          >
            Použít
          </button>
        </form>
      </header>

      <section className="grid grid-cols-1 gap-12">
        {PRESETS.map((p) => (
          <article
            key={p.width}
            className="border border-[var(--color-line)] bg-[var(--color-ink-2)]"
          >
            <header className="flex items-baseline justify-between px-5 py-3 border-b border-[var(--color-line)] gap-4">
              <span
                className="font-display font-black uppercase tracking-[0.04em]"
                style={{ fontSize: "20px" }}
              >
                {p.width}
                <span className="text-paper-soft text-[14px] tracking-[0.2em] ml-2">
                  PX
                </span>
              </span>
              <span
                className="font-mono uppercase tracking-[0.2em] text-paper-soft"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                {p.label}
              </span>
              <a
                href={`http://localhost:3000${route}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono uppercase tracking-[0.18em] text-copper hover:text-copper-hot"
                style={{ fontSize: "var(--text-mono-sm)" }}
              >
                Otevřít →
              </a>
            </header>
            <div className="overflow-x-auto bg-[var(--color-ink)]">
              <iframe
                src={route}
                title={`${route} · ${p.width}px`}
                width={p.width}
                height={heightNum}
                className="block bg-[var(--color-ink)]"
                style={{
                  border: 0,
                  width: `${p.width}px`,
                  height: `${heightNum}px`,
                  maxWidth: "none",
                }}
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </section>

      <footer className="mt-14 pt-8 border-t border-[var(--color-line)] text-paper-soft" style={{ fontSize: "var(--text-mono-sm)" }}>
        <p>
          Tip: Pro side-by-side srovnání více zařízení doporučuji{" "}
          <a
            href="https://responsively.app/"
            target="_blank"
            rel="noreferrer"
            className="text-paper border-b border-copper hover:text-copper"
          >
            Responsively App
          </a>
          {" "}— otevřená, zdarma, multi-device s hot reloadem. Nebo Chrome DevTools{" "}
          <kbd className="px-2 py-1 bg-[var(--color-ink-2)] border border-[var(--color-line)] font-mono">⌘ ⇧ M</kbd>.
        </p>
      </footer>
    </div>
  );
}
