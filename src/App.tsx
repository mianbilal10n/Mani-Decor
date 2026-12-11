import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ServiceItem } from './config/BusinessConfig';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DecorationStyles } from './components/DecorationStyles';
import { DecorationPlanner, PlannerPrefill } from './components/DecorationPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DecorationProcess } from './components/DecorationProcess';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

const SERVICE_TO_EVENT_TYPE: Record<string, string> = {
  'wedding-stage': 'Wedding',
  mehndi: 'Mehndi',
  mayun: 'Mayun',
  nikkah: 'Nikkah',
  barat: 'Barat',
  walima: 'Walima',
  engagement: 'Engagement',
  birthday: 'Birthday',
  'bridal-shower': 'Bridal Shower',
  'baby-shower': 'Baby Shower',
};

export function App() {
  const [plannerPrefill, setPlannerPrefill] = useState<PlannerPrefill | undefined>(undefined);

  const handleSelectService = (service: ServiceItem) => {
    const mappedType = SERVICE_TO_EVENT_TYPE[service.id] || 'Other';
    setPlannerPrefill({ eventType: mappedType });
  };

  const handleSelectStyle = (styleNameEn: string) => {
    setPlannerPrefill((prev) => ({ ...prev, style: styleNameEn }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A]">
          {/* Section 01: Navigation */}
          <Navbar />

          <main className="flex-1">
            {/* Section 02: Cinematic Centered Hero */}
            <HeroSection />

            {/* Section 03: Occasion Marquee */}
            <MarqueeSection />

            {/* Section 04: About Mani Decor */}
            <AboutSection />

            {/* Section 05: Decoration Services */}
            <ServicesSection onSelectService={handleSelectService} />

            {/* Section 06: Signature Decoration Styles */}
            <DecorationStyles onSelectStyle={handleSelectStyle} />

            {/* Section 07: Decoration Inquiry Planner */}
            <DecorationPlanner prefill={plannerPrefill} />

            {/* Section 08: Decoration Portfolio */}
            <PortfolioGallery />

            {/* Section 09: Before and After Transformation */}
            <BeforeAfterSlider />

            {/* Section 10: Why Choose Mani Decor */}
            <WhyChooseUs />

            {/* Section 11: Our Decoration Process */}
            <DecorationProcess />

            {/* Section 12: Decoration Packages (hidden until confirmed by owner) */}
            <PackagesSection />

            {/* Section 13: Client Testimonials (hidden until genuine reviews supplied) */}
            <Testimonials />

            {/* Section 14: FAQ */}
            <FAQSection />

            {/* Section 15: Instagram Showcase (hidden unless account configured) */}
            <InstagramSection />

            {/* Section 16: Contact and Location */}
            <ContactSection />
          </main>

          {/* Premium Footer */}
          <Footer />

          {/* Floating WhatsApp CTA (hidden until valid WhatsApp number configured) */}
          <FloatingWhatsAppButton />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
