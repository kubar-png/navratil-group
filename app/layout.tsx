import type { Metadata } from "next";
import { Big_Shoulders, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { EmergencyBar } from "@/components/EmergencyBar";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  weight: ["500", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.navratilgroup.cz"),
  title: {
    default: "Navrátil Group — Tepelná technika · Brno · od 1996",
    template: "%s · Navrátil Group",
  },
  description:
    "Autorizovaný servis a montáž plynových kotlů a hořáků 25+ značek. Měření, regulace, úprava vody. Brno a celá ČR. Od roku 1996.",
  applicationName: "Navrátil Group",
  authors: [{ name: "Navrátil Group s.r.o." }],
  keywords: [
    "servis kotlů Brno",
    "plynový kotel",
    "tepelná technika",
    "Viessmann servis",
    "Buderus servis",
    "měření a regulace",
    "tepelný audit",
    "úprava vody",
  ],
  openGraph: {
    title: "Navrátil Group — Tepelná technika · Brno",
    description:
      "Autorizovaný servis a montáž plynových kotlů 25+ značek. Měření, regulace, úprava vody. Brno a celá ČR.",
    locale: "cs_CZ",
    type: "website",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="cs"
      className={`${bigShoulders.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-full pb-[56px] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-copper focus:text-paper focus:px-4 focus:py-2 focus:font-mono focus:uppercase focus:tracking-[0.18em] focus:text-[10px]"
        >
          Přeskočit na obsah
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <EmergencyBar />
      </body>
    </html>
  );
}
