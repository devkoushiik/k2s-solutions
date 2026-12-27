import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Introduction } from "@/components/sections/introduction";
import { ServicesSection } from "@/components/sections/services";
import { Marquee } from "@/components/sections/marquee";
import { CeoProfile } from "@/components/sections/ceo-profile";
import { ClosingCta } from "@/components/sections/closing-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Introduction />
      <ServicesSection />
      <Marquee />
      <CeoProfile />
      <ClosingCta />
    </>
  );
}
