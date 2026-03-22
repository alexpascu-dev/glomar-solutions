import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StickyScrollGallery } from '@/components/sections/StickyScrollGallery';
import { ProiecteSection } from '@/components/sections/ProiecteSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { DarkCTA } from '@/components/sections/DarkCTA';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StickyScrollGallery />
      <ProiecteSection />
      <ProcessSection />
      <DarkCTA />
      <ContactSection />
    </>
  );
}
