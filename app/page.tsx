import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Membership } from "@/components/landing/Membership";
import { ReadingBenefits } from "@/components/landing/ReadingBenefits";
import { EventSection } from "@/components/landing/event/EventSection";
import { LearningResult } from "@/components/landing/learning-result/LearningResult";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LandingMain } from "@/components/layout/LandingMain";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <LandingMain>
        <Hero />
        <ReadingBenefits />
        <LearningResult />
        <Features />
        <Membership />
        <Faq />
        <EventSection />
      </LandingMain>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
