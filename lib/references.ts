/**
 * Anonymized but realistic placeholder references.
 * No fabricated client names — only generic project descriptors and
 * factual locations in greater Brno. Real cases will replace these once
 * the client provides them.
 */

export type ReferenceCategory =
  | "kotelny"
  | "bytove-domy"
  | "rodinne-domy"
  | "provozovny";

export const REFERENCE_CATEGORIES: { slug: ReferenceCategory | "vse"; label: string }[] = [
  { slug: "vse", label: "Vše" },
  { slug: "kotelny", label: "Kotelny" },
  { slug: "bytove-domy", label: "Bytové domy" },
  { slug: "rodinne-domy", label: "Rodinné domy" },
  { slug: "provozovny", label: "Provozovny" },
];

export type Reference = {
  slug: string;
  type: string;
  location: string;
  year: number;
  scope: string;
  brand?: string;
  scale?: string;
  category: ReferenceCategory;
  placeholder?: boolean;
};

export const REFERENCES: Reference[] = [
  {
    slug: "bytovy-dum-lesna",
    type: "Bytový dům",
    location: "Brno-Lesná",
    year: 2024,
    scope: "Výměna zdroje tepla, hydraulické vyvážení, regulace IRC.",
    brand: "Viessmann Vitodens 200",
    scale: "14 bytů · 120 kW",
    category: "bytove-domy",
    placeholder: true,
  },
  {
    slug: "rodinny-dum-bystrc",
    type: "Rodinný dům",
    location: "Brno-Bystrc",
    year: 2023,
    scope: "Kompletní topný systém, úprava vody, projekt a montáž.",
    brand: "Buderus",
    scale: "180 m² · podlahové vytápění",
    category: "rodinne-domy",
    placeholder: true,
  },
  {
    slug: "provozovna-slapanice",
    type: "Provozovna",
    location: "Šlapanice",
    year: 2024,
    scope: "Dva kondenzační kotle v kaskádě, regulace IRC.",
    brand: "Wolf",
    scale: "2 × 80 kW",
    category: "provozovny",
    placeholder: true,
  },
  {
    slug: "bytovy-dum-zidenice",
    type: "Bytový dům",
    location: "Brno-Židenice",
    year: 2022,
    scope: "Servis a roční prohlídka, hydraulické vyvážení 24 stoupaček.",
    brand: "BAXI",
    scale: "24 bytů",
    category: "bytove-domy",
    placeholder: true,
  },
];
