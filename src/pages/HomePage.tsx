import { Hero } from '../components/Hero.tsx';
import { MarqueeTicker } from '../components/MarqueeTicker.tsx';
import { Manifesto } from '../components/Manifesto.tsx';
import { WorkSection } from '../components/WorkSection.tsx';
import { ServicesSection } from '../components/ServicesSection.tsx';
import { ProcessSection } from '../components/ProcessSection.tsx';
import { TestimonialsSection } from '../components/TestimonialsSection.tsx';
import { ContactSection } from '../components/ContactSection.tsx';

export function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <Manifesto />
      <WorkSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
