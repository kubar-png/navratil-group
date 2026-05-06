import { SITE } from "@/lib/site";

/**
 * Mapy.cz embed (Czech-first). Static iframe — no JS required.
 * Falls back to a stylized link if the iframe doesn't render.
 */
export function MapEmbed() {
  const { lat, lon } = SITE.coords;
  const src = `https://frame.mapy.cz/s/${encodeURIComponent("")}?source=coor&id=${lon}%2C${lat}&x=${lon}&y=${lat}&z=17`;
  // Mapy.cz frame URL accepts coor source; using the public embed URL.
  const fallbackHref = `https://en.mapy.cz/zakladni?source=coor&id=${lon}%2C${lat}&x=${lon}&y=${lat}&z=17`;

  return (
    <figure className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full border border-[var(--color-line)] overflow-hidden bg-[var(--color-ink-2)]">
      {/* corner crops */}
      <span className="absolute top-3 left-3 w-[16px] h-[16px] border border-paper-soft opacity-30 border-r-0 border-b-0 z-[2]" />
      <span className="absolute top-3 right-3 w-[16px] h-[16px] border border-paper-soft opacity-30 border-l-0 border-b-0 z-[2]" />
      <span className="absolute bottom-3 left-3 w-[16px] h-[16px] border border-paper-soft opacity-30 border-r-0 border-t-0 z-[2]" />
      <span className="absolute bottom-3 right-3 w-[16px] h-[16px] border border-paper-soft opacity-30 border-l-0 border-t-0 z-[2]" />

      <iframe
        src={src}
        title={`Mapa — ${SITE.address.street}, ${SITE.address.city}`}
        loading="lazy"
        className="absolute inset-0 w-full h-full filter grayscale-[20%] contrast-[110%]"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <figcaption className="absolute bottom-4 left-4 right-4 z-[3] flex items-center justify-between gap-3 px-4 py-3 bg-[rgba(10,10,11,0.8)] backdrop-blur-md border border-[var(--color-line)]">
        <span
          className="font-mono uppercase tracking-[0.18em] text-paper-soft"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          {SITE.address.street} · {SITE.address.zip} {SITE.address.city}
        </span>
        <a
          href={fallbackHref}
          target="_blank"
          rel="noreferrer"
          className="font-mono uppercase tracking-[0.18em] text-copper hover:text-copper-hot transition-colors"
          style={{ fontSize: "var(--text-mono-sm)" }}
        >
          Otevřít →
        </a>
      </figcaption>
    </figure>
  );
}
