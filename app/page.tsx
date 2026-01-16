import { Navbar } from '@/src/components/estate/layout/Navbar';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { HeroSection } from '@/src/components/estate/hero/HeroSection';
import { ServicesSection } from '@/src/components/estate/services/ServicesSection';
import { PropertyCategories } from '@/src/components/estate/properties/PropertyCategories';
import { PropertyGrid } from '@/src/components/estate/properties/PropertyGrid';
import { AgentsSection } from '@/src/components/estate/agents/AgentsSection';
import { FAQSection } from '@/src/components/estate/faq/FAQSection';
import { TeamSection } from '@/src/components/estate/team/TeamSection';
import { CTASection } from '@/src/components/estate/cta/CTASection';
import { Footer } from '@/src/components/estate/layout/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <MobileNav />
      <HeroSection />
      <ServicesSection />
      <PropertyCategories />
      <PropertyGrid />
      <AgentsSection />
      <FAQSection />
      <TeamSection />
      <CTASection />
      <Footer />
    </main>
  );
}
