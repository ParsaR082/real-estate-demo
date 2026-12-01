import { AnatomySection } from "@/components/AnatomySection";
import { DevelopmentsSection } from "@/components/DevelopmentsSection";
import { DifferenceSection } from "@/components/DifferenceSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InquireSection } from "@/components/InquireSection";
import { OfferSection } from "@/components/OfferSection";
import { ProcessSection } from "@/components/ProcessSection";
import { RenovationSection } from "@/components/RenovationSection";
import { RevealObserver } from "@/components/RevealObserver";
import { WalkthroughSection } from "@/components/WalkthroughSection";
import { WorkSection } from "@/components/WorkSection";

export default function HomePage() {
  return (
    <>
      <RevealObserver />
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <DevelopmentsSection />
        <WalkthroughSection />
        <RenovationSection />
        <AnatomySection />
        <DifferenceSection />
        <OfferSection />
        <ProcessSection />
        <FaqSection />
        <InquireSection />
      </main>
      <Footer />
    </>
  );
}
