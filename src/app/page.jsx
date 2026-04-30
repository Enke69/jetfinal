import {
  AcceptedWorldwideSection,
  FooterSection,
  FaqSection,
  GradientBandSection,
  HeroSection,
  StudentSuccessSection,
  VisitCentreSection,
} from "@/components/sections";
import SectionReveal from "@/components/SectionReveal";
import { heroContent } from "@/data/sections/hero";

export default function Home() {
  return (
    <main className="flex-fill d-flex flex-column min-vh-0">
      <HeroSection {...heroContent} />
      <SectionReveal>
        <GradientBandSection />
      </SectionReveal>
      <SectionReveal>
        <AcceptedWorldwideSection />
      </SectionReveal>
      <SectionReveal>
        <FaqSection />
      </SectionReveal>
      <SectionReveal>
        <StudentSuccessSection />
      </SectionReveal>
      <SectionReveal>
        <VisitCentreSection />
      </SectionReveal>
      <SectionReveal>
        <FooterSection />
      </SectionReveal>
    </main>
  );
}
