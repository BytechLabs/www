import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection_Glass } from "@/components/sections/ServicesSection_Glass";
import { ServicesSection_Illustrated } from "@/components/sections/ServicesSection_Illustrated";
import { WorkSection } from "@/components/sections/WorkSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection_Letter } from "@/components/sections/ContactSection_Letter";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />

      {/* PHASE 2: Services Variants */}
      {/* Option A: Glass Codex (Retained) */}
      <ServicesSection_Glass />

      {/* Option D: Illustrated Codex (Retained) */}
      <ServicesSection_Illustrated />

      {/* PHASE 3: Our Work */}
      <WorkSection />

      {/* PHASE 4: Common Inquiries */}
      <FaqSection />

      {/* PHASE 5: The Correspondence (Option A) */}
      <ContactSection_Letter />

      {/* PHASE 6: The Codex Footer (Moved to Global Layout) */}
    </main>
  );
}
