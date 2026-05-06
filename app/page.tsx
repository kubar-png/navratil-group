import { Hero } from "@/components/Hero";
import { ServicesStrip } from "@/components/ServicesStrip";
import { BlueFlameOrigin } from "@/components/BlueFlameOrigin";
import { Process } from "@/components/Process";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ReferencesTeaser } from "@/components/ReferencesTeaser";
import { HistoryExcerpt } from "@/components/HistoryExcerpt";
import { FinalCtaBand } from "@/components/FinalCtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <BlueFlameOrigin />
      <Process />
      <BrandMarquee />
      <ReferencesTeaser />
      <HistoryExcerpt />
      <FinalCtaBand />
    </>
  );
}
