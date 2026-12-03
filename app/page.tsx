import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Membership } from "@/components/landing/Membership";
import { ReadingBenefits } from "@/components/landing/ReadingBenefits";
import { EventSection } from "@/components/landing/event/EventSection";
import { LearningResult } from "@/components/landing/learning-result/LearningResult";
import { LandingMain } from "@/components/layout/LandingMain";

export default function Home() {
  return (
    <LandingMain>
      <Hero />
      <ReadingBenefits />
      <LearningResult />
      <Features />
      <Membership />
      <Faq />
      <EventSection />
    </LandingMain>
  );
}
