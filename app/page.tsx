import { Navbar } from "@/components/layout/navbar";
import { ForestDivider } from "@/components/ui/forest-divider";
import { FloatingElements } from "@/components/ui/floating-elements";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { DonationSection } from "@/components/sections/donation-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ImpactSection } from "@/components/sections/impact-section";
import { ProgramsSection } from "@/components/sections/programs-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

const C_LIGHT_TOP = "#eef6f1";
const C_LIGHT_BOT = "#dbece3";
const C_DEEP_TOP = "#1a5545";
const C_DEEP_BOT = "#0b3d2e";
const C_FOOTER = "#092c22";

export default function HomePage() {
  return (
    <>
      <FloatingElements />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ForestDivider from={C_LIGHT_TOP} to={C_LIGHT_TOP} />
        <AboutSection />
        <ProgramsSection />
        <ForestDivider from={C_LIGHT_BOT} to={C_DEEP_TOP} />
        <ImpactSection />
        <ForestDivider from={C_DEEP_BOT} to={C_LIGHT_TOP} flip />
        <GallerySection />
        <TestimonialsSection />
        <DonationSection />
        <ContactSection />
        <ForestDivider from={C_LIGHT_BOT} to={C_FOOTER} />
      </main>
      <SiteFooter />
    </>
  );
}
