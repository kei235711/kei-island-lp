import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  AiForecastSection,
  CompanySection,
  FaqSection,
  FinalCtaSection,
  FlowSection,
  HeroSection,
  ProblemSection,
  ResultsSection,
  ServicesSection,
  TestimonialsSection
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white text-ink">
        <HeroSection />
        <ProblemSection />
        <ServicesSection />
        <AiForecastSection />
        <ResultsSection />
        <TestimonialsSection />
        <FlowSection />
        <FaqSection />
        <CompanySection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
