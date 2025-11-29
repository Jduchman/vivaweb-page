import { HeroSection } from "@/components/sections/hero-section"
<<<<<<< HEAD
import { AboutSection } from "@/components/sections/about-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { WhyUsSection } from "@/components/sections/why-us-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { FaqSection } from "@/components/sections/faq-section"
import { ContactSection } from "@/components/sections/contact-section"
=======
import { FeaturesSection } from "@/components/sections/features-section"
import { ComponentLibraryShowcase } from "@/components/sections/component-library-showcase"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { FaqSection } from "@/components/sections/faq-section"
import { CtaSection } from "@/components/sections/cta-section"
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
import { MouseGlow } from "@/components/ui-library/effects/mouse-glow"

export default function HomePage() {
  return (
    <main className="flex flex-col items-center relative">
<<<<<<< HEAD
      {/* Enhanced global cursor effect with subtle blue glow */}
      <MouseGlow
        color="rgba(59, 130, 246, 0.12)"
=======
      {/* Enhanced global cursor effect with subtle red glow */}
      <MouseGlow
        color="rgba(220, 38, 38, 0.12)"
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
        size={600}
        blur={150}
        opacity={0.6}
        followSpeed={0.05}
        pulseEffect={true}
        pulseSpeed={4}
        pulseScale={1.05}
      />

      <HeroSection />
<<<<<<< HEAD
      <AboutSection />
      <FeaturesSection />
      <WhyUsSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <ContactSection />
=======
      <FeaturesSection />
      <ComponentLibraryShowcase />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CtaSection />
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
    </main>
  )
}
