import { EventSection } from "@/components/landing/EventSection";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { LandingMain } from "@/components/landing/LandingMain";
import { LearningResult } from "@/components/landing/LearningResult";
import { Membership } from "@/components/landing/Membership";
import { ReadingBenefits } from "@/components/landing/ReadingBenefits";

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
    </div>
  );
}
