import { LandingMain } from "@/components/landing/LandingMain";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { EventSection } from "@/components/landing/EventSection";
import { Footer } from "@/components/landing/Footer";
import { ReadingBenefits } from "@/components/landing/ReadingBenefits";
import { Features } from "@/components/landing/Features";
import { LearningResult } from "@/components/landing/LearningResult";
import { Membership } from "@/components/landing/Membership";
import { Faq } from "@/components/landing/Faq";

export default function Home() {
  return (
    <div id="top">
      <a
        className="absolute left-2 -top-20 z-10 bg-white p-3 focus:top-2"
        href="#main"
      >
        본문 바로가기
      </a>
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
