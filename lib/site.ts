/**
 * Single source of truth for site-wide facts (NAP, brand list, etc.).
 * Anything we don't know is marked as undefined and rendered as TBD.
 */

export const SITE = {
  name: "Navrátil Group",
  legal: "Navrátil Group s.r.o.",
  founded: 1996,
  city: "Brno",
  country: "Česká republika",
  address: {
    street: "Selská 86",
    city: "Brno",
    zip: "614 00",
  },
  // All four phone numbers from the old site (verbatim).
  phones: [
    { label: "Dispečink", value: "+420 543 256 327", tel: "+420543256327" },
    { label: "Pevná linka", value: "+420 543 254 869", tel: "+420543254869" },
    { label: "Mobil", value: "+420 608 454 570", tel: "+420608454570" },
    { label: "Mobil", value: "+420 602 545 195", tel: "+420602545195" },
  ],
  email: "info@mnavratil.cz",
  // Coordinates for Mapy.cz embed (from old site).
  coords: { lat: 49.21984660523299, lon: 16.643611192703247 },
  // Stats — load-bearing trust signals.
  stats: {
    yearsOnMarket: 30,
    brandsServiced: "25+",
    technicians: 20,
    responseHours: 1,
  },
  // Legal placeholders — client to fill.
  ico: undefined as string | undefined,
  dic: undefined as string | undefined,
  hours: undefined as string | undefined,
};

/** Brands serviced — verbatim from old site, alphabetical. */
export const BRANDS = [
  "ACV",
  "BAXI",
  "brilon",
  "Buderus",
  "DAKON",
  "De Dietrich",
  "DESTILA",
  "Elco",
  "Ferroli",
  "Geminox",
  "Hamworthy",
  "Hermann",
  "Hoval",
  "HydroTherm",
  "IMMERGAS",
  "John Wood",
  "Junkers",
  "Pneumatex",
  "ProTherm",
  "QUADRIGA",
  "Quantum",
  "reflex",
  "RIELLO Burners",
  "SIEMENS",
  "Thermona",
  "VIADRUS",
  "VIESSMANN",
  "weishaupt",
  "WOLF",
] as const;

/** Service categories used for filters and brand tagging. */
export const SERVICES = [
  { slug: "zdroje", label: "Zdroje tepla", short: "Zdroje" },
  { slug: "regulace", label: "Měření a regulace", short: "Regulace" },
  { slug: "servis", label: "Servis a údržba", short: "Servis" },
  { slug: "uprava-vody", label: "Úprava vody", short: "Voda" },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];
